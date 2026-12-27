import type { CourseLesson } from "@/data/course-types";

export const csharpUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "csharp-performance-memory",
    titleAr:
      "الأداء والذاكرة في `.NET`: جامع القمامة وأجياله و`Span<T>` وتجنب التخصيصات و`BenchmarkDotNet` والقياس قبل التحسين",
    titleEn:
      "Performance and memory in .NET: the garbage collector and its generations, Span<T>, avoiding allocations, BenchmarkDotNet, and measuring before optimizing",
    summaryAr:
      "أسرع شيفرة هي التي لا تعمل أصلًا، وثاني أسرعها التي لا تخصّص ذاكرة بلا داعٍ. في هذا الدرس نفهم محرك الأداء الخفي في `.NET`: جامع القمامة (`Garbage Collector`) بأجياله الثلاثة وكيف تحوّل التخصيصات قصيرة العمر رخيصة والباقية طويلًا مكلفة، وكيف تقرأ ضغط الذاكرة من مؤشرات التشغيل بدل التخمين. ثم أدوات تجنب التخصيص الحديثة: `Span<T>` و`Memory<T>` لمعالجة شرائح ذاكرة دون نسخ، و`ArrayPool<T>` لإعادة استخدام المخازن، و`StringBuilder` وبناء السلاسل بوعي، وتجنب الإغلاقات والتعبيرات المخصّصة في المسارات الساخنة. ونختم بمنهج القياس الصارم: `BenchmarkDotNet` لمحة عملية، وملفات تعريف (`Profiling`) في الإنتاج، وقاعدة لا تُكسر: قِس قبل التحسين وبعده، فالتحسين بلا قياس تخمين متنكر في زي هندسة، وقد يجعل الشيفرة أبطأ وأقبح معًا.",
    summaryEn:
      "The fastest code is code that does not run at all, and the second fastest allocates no memory needlessly. In this lesson we understand .NET's hidden performance engine: the garbage collector with its three generations and how short-lived allocations are cheap while long-surviving ones are expensive, and how to read memory pressure from runtime indicators instead of guessing. Then the modern allocation-avoidance tools: Span<T> and Memory<T> for processing memory slices without copying, ArrayPool<T> for reusing buffers, StringBuilder and conscious string building, and avoiding closures and allocating expressions in hot paths. We close with the strict measurement method: a practical BenchmarkDotNet outline, profiling in production, and the unbreakable rule: measure before and after optimizing, because optimization without measurement is guessing disguised as engineering, and can make code slower and uglier at once.",
    duration: "75 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/dotnet/standard/garbage-collection/fundamentals",
    prerequisitesAr: [
      "وحدتا `C#` السابقتان: أنواع القيمة والمرجع والمكدّس والكومة، و`async`/`await`، لأن التخصيصات تختبئ في الإغلاقات وآلات حالة الأساليب غير المتزامنة.",
      "دروس الوحدة السابقة خاصة `EF Core` والاستعلامات، فأغلب بطء الواجهات استعلامات وتخصيصات كيانات لا حسابات خام.",
      "قدرة على تشغيل تطبيق وتحميله بطلبات متكررة وقراءة مؤشرات ذاكرة وزمن استجابة أساسية من أدوات النظام.",
    ],
    prerequisitesEn: [
      "The two previous C# units: value and reference types, stack and heap, and async/await, because allocations hide in closures and async method state machines.",
      "This unit's previous lessons, especially EF Core queries, since most API slowness is queries and entity allocations, not raw computation.",
      "Ability to run an application under repeated requests and read basic memory and response-time indicators from system tools.",
    ],
    objectivesAr: [
      "شرح أجيال جامع القمامة الثلاثة والكومة كبيرة الكائنات، ولماذا التخصيص قصير العمر رخيص والباقي طويلًا ضريبة متكررة.",
      "استخدام `Span<T>` و`Memory<T>` و`stackalloc` لمعالجة البيانات دون نسخ أو تخصيص كومة في المسارات الساخنة.",
      "إعادة استخدام المخازن بـ`ArrayPool<T>` وبناء السلاسل بـ`StringBuilder` وتجنب تخصيصات خفية في الإغلاقات والتكرارات.",
      "قياس الأداء بـ`BenchmarkDotNet` قياسًا صحيحًا: إحماء وتكرارات وتخصيصات مُبلَّغة، لا مؤقّت يدوي مضلل.",
      "تطبيق منهج القياس قبل التحسين: تحديد عنق الزجاجة بالملف التعريفي، وتحسينه وحده، وإثبات الفرق برقم قبل وبعد.",
    ],
    objectivesEn: [
      "Explain the garbage collector's three generations and the large object heap, and why short-lived allocation is cheap while long-surviving allocation is a recurring tax.",
      "Use Span<T>, Memory<T>, and stackalloc to process data without copying or heap allocation in hot paths.",
      "Reuse buffers with ArrayPool<T>, build strings with StringBuilder, and avoid hidden allocations in closures and iterations.",
      "Measure performance correctly with BenchmarkDotNet: warmup, iterations, and reported allocations, not a misleading hand timer.",
      "Apply the measure-before-optimizing method: find the bottleneck by profiling, optimize only it, and prove the difference with before-and-after numbers.",
    ],
    explanationAr: [
      "**جامع القمامة** يدير ذاكرة الكومة تلقائيًا بفرضية إحصائية ذكية: أغلب الكائنات تموت صغيرة. لذلك يقسم الكومة أجيالًا: الجيل صفر (`Gen 0`) للكائنات حديثة التخصيص يُجمع كثيرًا وبسرعة لأن أغلب محتواه قمامة، ومن نجا من جمع يترقى للجيل الأول ثم الثاني (`Gen 2`) الذي يُجمع نادرًا وبكلفة عالية لأنه يفحص كائنات طويلة العمر. الكائنات الضخمة (85 كيلوبايت فأكثر) تذهب لكومة الكائنات الكبيرة (`LOH`) التي تُجمع مع الجيل الثاني وتتجزأ بسهولة. الدرس العملي: تخصيص كائنات صغيرة قصيرة العمر رخيص فعلًا في `.NET` الحديث، والعدو الحقيقي كائنات تتوسط العمر فتنجو لجمعات متكررة، ومخازن ضخمة تُخصَّص وتُترك فتجزئ الكومة الكبيرة، وتسريبات منطقية تبقي مراجع حية لأشياء ميتة منطقيًا كذاكرات مؤقتة بلا حدود وأحداث لا يُلغى اشتراكها. ووضع الخادم (`Server GC`) في الواجهات يوازي الجمع على الأنوية فيقلل التوقفات تحت الحمل.",
      "**`Span<T>`** نافذة آمنة على ذاكرة متصلة — مصفوفة أو سلسلة أو مكدّس — تتيح تقطيعها ومعالجتها دون نسخ ودون تخصيص، مع فحص حدود يحميك من التجاوز. تحليل نص بفصل حقوله بـ`AsSpan` وتقطيعه بدل `Split` الذي يخصص مصفوفة وسلاسل لكل حقل، هو الفرق بين تخصيصات كثيرة وصفر. قيودها مقصودة: نوع قيمة مرجعي (`ref struct`) يعيش على المكدّس فقط فلا يُخزن في حقل ولا يعبر حدود `await`، وهنا يأتي **`Memory<T>`** شقيقها القابل للتخزين والعبور غير المتزامن مع تحويله إلى `Span` عند الاستخدام الفعلي. و`stackalloc` يخصص مخزنًا صغيرًا على المكدّس نفسه فيموت بخروج النطاق دون لمس الكومة. هذه الأدوات ليست لكل شيفرة، بل للمسارات الساخنة المُقاسة: تحليل بروتوكولات ومعالجة نصوص ضخمة وحلقات داخلية ملايين المرات.",
      "التخصيصات الخفية تسكن أماكن بريئة: دمج سلاسل في حلقة يخصص سلسلة جديدة كل دورة فيتحول عمل خطي إلى تربيعي، وعلاجها `StringBuilder` أو `string.Create` أو تجميع بـ`Join`. وإغلاق لامبدا يلتقط متغيرات يخصص كائن عرض، ومكرّرات `LINQ` في حلقة ساخنة تخصص آلات حالة، و`async` بلا حاجة في مسار متزامن فعليًا تخصص آلة حالة ومهام. و**`ArrayPool<T>`** يعيد استخدام مخازن كبيرة مستأجرة ومُعادة بدل تخصيصها كل طلب فتتجزأ كومة الكائنات الكبيرة. لكن الحذر واجب: تجنب التخصيص في شيفرة باردة تُستدعى مرة يوميًا تعقيد بلا عائد يضر القراءة والصيانة. القاعدة: الوضوح افتراضيًا، والتحسين الدقيق حيث يثبت القياس حرارة المسار، مع تعليق يشرح لماذا هذه الشيفرة بهذا الشكل غير المألوف.",
      "القياس الصحيح علم لا انطباع: مؤقّت يدوي حول استدعاء واحد يقيس تجميع `JIT` الأول وتدخل جامع القمامة وضجيج النظام أكثر مما يقيس شيفرتك. **`BenchmarkDotNet`** المعيار العملي: يبني نسخة إصدار، ويحمّي، ويكرر بذكاء حتى يستقر القياس، ويبلّغ المتوسط والانحراف والتخصيصات لكل عملية، ويقارن نسخًا جنبًا لجنب. وفي الإنتاج ملفات تعريف (`Profiling`) ومؤشرات تشغيل — زمن استجابة عند المئوي 95 و99، ومعدل جمعات كل جيل، وحجم الكومة — تكشف عنق الزجاجة الحقيقي الذي غالبًا استعلام قاعدة بيانات أو انتظار شبكة لا حلقة حسابية. المنهج الكامل: لاحظ بطئًا مُقاسًا، حدّد موضعه بالملف التعريفي، ضع فرضية، غيّر شيئًا واحدًا، قِس مجددًا، واحتفظ بالتغيير فقط إن ثبت رقميًا. تحسين بلا هذه الدورة مقامرة قد تسرّع ما لا يهم وتبطئ ما يهم.",
    ],
    explanationEn: [
      "The **garbage collector** manages heap memory automatically on a clever statistical hypothesis: most objects die young. So it divides the heap into generations: generation 0 for newly allocated objects, collected often and quickly because most of its content is garbage; survivors promote to generation 1 then generation 2, collected rarely at high cost because it scans long-lived objects. Huge objects (85 KB and above) go to the large object heap (LOH), collected with generation 2 and easily fragmented. The practical lesson: allocating small short-lived objects is genuinely cheap in modern .NET, and the real enemies are mid-lived objects surviving into repeated collections, huge buffers allocated and abandoned fragmenting the large heap, and logical leaks keeping references alive to logically dead things, like unbounded caches and events never unsubscribed. Server GC mode in APIs parallelizes collection across cores, reducing pauses under load.",
      "**Span<T>** is a safe window over contiguous memory—array, string, or stack—letting you slice and process it without copying or allocating, with bounds checking protecting you from overruns. Parsing text by viewing it AsSpan and slicing fields, instead of Split allocating an array and strings per field, is the difference between many allocations and zero. Its restrictions are deliberate: a ref struct living only on the stack, so it cannot be stored in a field or cross an await boundary; here **Memory<T>** is its sibling that can be stored and cross async boundaries, converting to Span at actual use. And stackalloc allocates a small buffer on the stack itself, dying at scope exit without touching the heap. These tools are not for all code, but for measured hot paths: protocol parsing, huge text processing, and inner loops running millions of times.",
      "Hidden allocations live in innocent places: concatenating strings in a loop allocates a new string each iteration, turning linear work quadratic; the cure is StringBuilder, string.Create, or Join. A lambda closure capturing variables allocates a display object, LINQ iterators in a hot loop allocate state machines, and needless async on an effectively synchronous path allocates state machines and tasks. **ArrayPool<T>** reuses large rented-and-returned buffers instead of allocating them per request and fragmenting the large object heap. But caution is due: avoiding allocation in cold code called once a day is complexity without return, harming readability and maintenance. The rule: clarity by default, precise optimization where measurement proves path heat, with a comment explaining why this code takes an unfamiliar shape.",
      "Correct measurement is science, not impression: a hand timer around one call measures first JIT compilation, garbage collector intervention, and system noise more than your code. **BenchmarkDotNet** is the practical standard: it builds a release version, warms up, iterates intelligently until measurement stabilizes, reports mean, deviation, and allocations per operation, and compares versions side by side. In production, profiling and runtime indicators—response time at the 95th and 99th percentile, collection rates per generation, heap size—reveal the real bottleneck, which is usually a database query or network wait, not a computational loop. The full method: observe measured slowness, locate it by profiling, hypothesize, change one thing, measure again, and keep the change only if numerically proven. Optimization without this cycle is gambling that may speed what does not matter and slow what does.",
    ],
    sections: [
      {
        title: {
          ar: "`Span<T>` عمليًا: تحليل نص بلا نسخ وبلا تخصيص",
          en: "Span<T> in practice: parsing text with no copying and no allocation",
        },
        paragraphs: {
          ar: [
            "قارن التحليلين: `Split` يخصص مصفوفة وأربع سلاسل جديدة لكل سطر، فمليون سطر يعني خمسة ملايين تخصيص يطاردها جامع القمامة. نسخة `Span` تقطّع السطر الأصلي نوافذ على ذاكرته نفسها وتحلّل الأعداد من الشرائح مباشرة، فصفر تخصيص كومة لنفس النتيجة. فحص الحدود مدمج فلا تضحي بالأمان مقابل السرعة كما في مؤشرات خام. هذا هو التجريد بلا كلفة في `.NET` الحديث: تعبير آمن مقروء وأداء قريب من شيفرة يدوية منخفضة المستوى.",
            "واعرف حدود الأداة: `Span` لا يعيش في حقل ولا يعبر `await` لأنه مرتبط بالمكدّس، فحين تحتاج تخزينًا أو عبورًا غير متزامن استخدم `Memory<T>` وحوّله إلى `Span` لحظة المعالجة. و`stackalloc` لمخازن صغيرة معلومة الحجم فقط، فالمكدّس محدود والإفراط فيه فيض مكدّس قاتل. الأدوات الدقيقة في المسارات المُقاسة الساخنة فقط، وتعليق يشرح قصدها يحميها من تبسيط لاحق يعيد التخصيصات صامتًا.",
          ],
          en: [
            "Compare the two parsers: Split allocates an array and four new strings per line, so a million lines mean five million allocations for the garbage collector to chase. The Span version slices the original line into windows over its own memory and parses numbers directly from the slices: zero heap allocation for the same result. Bounds checking is built in, so you do not sacrifice safety for speed as with raw pointers. This is zero-overhead abstraction in modern .NET: safe readable expression with performance near hand-written low-level code.",
            "Know the tool's limits: Span cannot live in a field or cross await because it is stack-bound, so when you need storage or async crossing use Memory<T> and convert to Span at processing time. And stackalloc is only for small known-size buffers, since the stack is limited and excess is a fatal stack overflow. Precise tools belong in measured hot paths only, and a comment explaining their intent protects them from later simplification silently reintroducing allocations.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `// SLOW PATH: Split allocates an array + a string per field, per line.
static (int Id, decimal Price) ParseSlow(string line)
{
    var parts = line.Split(',');            // array + 3 strings allocated
    return (int.Parse(parts[0]), decimal.Parse(parts[2]));
}

// HOT PATH: Span slices the original memory. Zero heap allocation.
static (int Id, decimal Price) ParseFast(ReadOnlySpan<char> line)
{
    var firstComma = line.IndexOf(',');
    var id = int.Parse(line[..firstComma]);
    var rest = line[(firstComma + 1)..];
    var secondComma = rest.IndexOf(',');
    var price = decimal.Parse(rest[(secondComma + 1)..]);
    return (id, price);
}

// stackalloc: small scratch buffer on the stack, dies with the scope.
static int SumDigits(ReadOnlySpan<char> text)
{
    Span<int> digits = stackalloc int[16];
    var count = 0;
    foreach (var ch in text)
        if (char.IsAsciiDigit(ch) && count < digits.Length)
            digits[count++] = ch - '0';
    var sum = 0;
    for (var i = 0; i < count; i++) sum += digits[i];
    return sum;
}

var line = "42,Widget,19.99";
Console.WriteLine(ParseSlow(line));          // (42, 19.99), allocations galore
Console.WriteLine(ParseFast(line.AsSpan())); // (42, 19.99), zero allocation
Console.WriteLine(SumDigits("a1b2c3"));      // 6`,
          explanation: {
            ar: "النتيجة نفسها بلا أي تخصيص كومة: شرائح على الذاكرة الأصلية ومخزن مكدّس صغير، مع فحص حدود آمن مدمج في كل وصول.",
            en: "The same result with zero heap allocation: slices over the original memory and a small stack buffer, with safe bounds checking built into every access.",
          },
          expectedOutput:
            "Both parsers print (42, 19.99) and SumDigits prints 6; BenchmarkDotNet would show ParseFast allocating 0 B versus ParseSlow allocating per call.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: `Span` للمكدّس و`Memory` للعبور والتخزين",
            en: "Note: Span for the stack, Memory for crossing and storage",
          },
          body: {
            ar: "حين يمنعك المترجم من تخزين `Span` في حقل أو تمريره عبر `await` فهو يحميك من نافذة على ذاكرة ميتة؛ الحل `Memory<T>` يُحوَّل إلى `Span` لحظة الاستخدام.",
            en: "When the compiler forbids storing Span in a field or passing it across await, it protects you from a window over dead memory; the solution is Memory<T> converted to Span at use time.",
          },
        },
      },
      {
        title: {
          ar: "مخازن معاد استخدامها وسلاسل واعية: قتل ضغط جامع القمامة",
          en: "Reused buffers and conscious strings: killing garbage-collector pressure",
        },
        paragraphs: {
          ar: [
            "مخزن بايتات ضخم يُخصَّص لكل طلب واجهة يذهب لكومة الكائنات الكبيرة ويجزئها، فيدفع التطبيق جمعات جيل ثانٍ مكلفة وتوقفات تحت الحمل. `ArrayPool` يستأجر المخزن ويعيده فيدور بين الطلبات بلا تخصيص جديد، بشرط إعادته دائمًا حتى عند الاستثناءات عبر `try/finally` وعدم لمسه بعد الإعادة. وبناء تقرير نصي بدمج سلاسل في حلقة عمل تربيعي خفي: كل دمج ينسخ ما قبله كاملًا، بينما `StringBuilder` يجمع في مخزن ينمو بكفاءة وينتج سلسلة واحدة أخيرة.",
            "وراقب ضغط الذاكرة بمؤشرات لا انطباعات: معدل جمعات الجيل صفر والثاني، وحجم الكومة، وزمن التوقف، عبر أدوات تشغيل `.NET` وعداداتها. ارتفاع جمعات الجيل الثاني علامة كائنات تتوسط أو تطول عمرها بلا داعٍ أو مخازن ضخمة متكررة، وانخفاضها بعد إصلاحك دليل رقمي على نجاحه. الجدول التالي مرجع قرار التخصيص اليومي: أين الوضوح يكفي وأين الدقة واجبة.",
          ],
          en: [
            "A huge byte buffer allocated per API request lands on the large object heap and fragments it, so the application pays expensive generation-2 collections and pauses under load. ArrayPool rents and returns the buffer so it circulates between requests with no new allocation, provided it is always returned even on exceptions via try/finally and never touched after return. And building a text report by concatenating strings in a loop is hidden quadratic work: each concatenation copies everything before it, while StringBuilder gathers into an efficiently growing buffer and produces one final string.",
            "Watch memory pressure with indicators, not impressions: generation-0 and generation-2 collection rates, heap size, and pause time, via .NET runtime tools and counters. Rising generation-2 collections signal objects living mid or long lives needlessly or repeated huge buffers, and their fall after your fix is numeric proof of success. The table below is your daily allocation decision reference: where clarity suffices and where precision is obligatory.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `using System.Buffers;
using System.Text;

// ArrayPool: rent a large buffer, ALWAYS return it, never touch after.
static async Task ProcessRequestAsync(Stream input, CancellationToken ct)
{
    var buffer = ArrayPool<byte>.Shared.Rent(64 * 1024);
    try
    {
        int read;
        while ((read = await input.ReadAsync(buffer, ct)) > 0)
        {
            Process(buffer.AsSpan(0, read));   // slice, no copy
        }
    }
    finally
    {
        ArrayPool<byte>.Shared.Return(buffer); // even on exception
    }
}

// StringBuilder: linear building instead of quadratic concatenation.
static string BuildReport(IEnumerable<(string Title, int Lessons)> courses)
{
    var builder = new StringBuilder(capacity: 1024);
    foreach (var (title, lessons) in courses)
    {
        builder.Append(title).Append(": ").Append(lessons)
               .AppendLine(" lessons");
    }
    return builder.ToString();   // one final string allocation
}

// BAD for comparison: string report = ""; report += line; in a loop
// copies the whole accumulated text on every iteration (quadratic).`,
          explanation: {
            ar: "مخزن ضخم يدور بين الطلبات بلا تخصيص متكرر ولا تجزئة كومة كبيرة، وبناء نص خطي بمخزن واحد بدل نسخ تربيعي خفي.",
            en: "A huge buffer circulating between requests with no repeated allocation or large-heap fragmentation, and linear text building with one buffer instead of hidden quadratic copying.",
          },
          expectedOutput:
            "Under load, generation-2 collections and large-object-heap growth drop sharply versus per-request buffer allocation; report building scales linearly with course count.",
        },
        table: {
          title: {
            ar: "جدول قرار: متى الوضوح ومتى دقة التخصيص؟",
            en: "Decision table: when clarity, when allocation precision?",
          },
          headers: {
            ar: ["الموقف", "الاختيار الصحيح", "لماذا", "خطأ شائع وعاقبته"],
            en: [
              "Situation",
              "Correct choice",
              "Why",
              "Common mistake and its consequence",
            ],
          },
          rows: [
            {
              cellsAr: [
                "شيفرة عادية غير ساخنة",
                "الوضوح: كائنات وسلاسل و`LINQ` مقروء",
                "تخصيص قصير العمر رخيص والقراءة أثمن",
                "تحسين دقيق مبكر يعقّد الصيانة بلا عائد مُقاس",
              ],
              cellsEn: [
                "Ordinary non-hot code",
                "Clarity: objects, strings, readable LINQ",
                "Short-lived allocation is cheap and readability is worth more",
                "Premature micro-optimization complicating maintenance with no measured return",
              ],
            },
            {
              cellsAr: [
                "تحليل نص أو بروتوكول ملايين المرات",
                "`Span<T>` وتقطيع بلا نسخ",
                "صفر تخصيص بدل مصفوفات وسلاسل لكل حقل",
                "`Split` ودمج سلاسل في الحلقة الداخلية فيخنق جامع القمامة",
              ],
              cellsEn: [
                "Parsing text or protocol millions of times",
                "Span<T> slicing without copying",
                "Zero allocation instead of arrays and strings per field",
                "Split and string concatenation in the inner loop choking the garbage collector",
              ],
            },
            {
              cellsAr: [
                "مخزن ضخم لكل طلب",
                "`ArrayPool<T>` استئجار وإعادة دائمة",
                "يمنع تجزئة كومة الكائنات الكبيرة وجمعات الجيل الثاني",
                "تخصيص جديد كل طلب فيتجزأ ويتوقف التطبيق تحت الحمل",
              ],
              cellsEn: [
                "Huge buffer per request",
                "ArrayPool<T> rent and always return",
                "Prevents large-object-heap fragmentation and generation-2 collections",
                "Fresh allocation per request fragmenting and pausing the app under load",
              ],
            },
            {
              cellsAr: [
                "بناء نص طويل في حلقة",
                "`StringBuilder` بسعة مبدئية معقولة",
                "بناء خطي وسلسلة أخيرة واحدة",
                "دمج `+=` متكرر ينسخ المتراكم كل مرة فيصير تربيعيًا",
              ],
              cellsEn: [
                "Building long text in a loop",
                "StringBuilder with sane initial capacity",
                "Linear building and one final string",
                "Repeated += copying the accumulation each time, turning quadratic",
              ],
            },
            {
              cellsAr: [
                "ذاكرة مؤقتة تنمو بلا حد",
                "حد حجم وانتهاء وإخلاء مدروس",
                "يمنع تسربًا منطقيًا يبقي كائنات حية للجيل الثاني",
                "قاموس ثابت يضيف ولا يحذف فيلتهم الذاكرة حتى الانهيار",
              ],
              cellsEn: [
                "A cache growing without limit",
                "Size limit, expiry, and deliberate eviction",
                "Prevents a logical leak keeping objects alive into generation 2",
                "A static dictionary adding never deleting, devouring memory until collapse",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مخزن مستأجر لا يُلمس بعد إعادته",
            en: "Warning: a rented buffer must never be touched after return",
          },
          body: {
            ar: "بعد `Return` قد يستأجر طلب آخر المخزن نفسه فورًا؛ لمسك له بعدها فساد بيانات متزامن صامت. الإعادة آخر عملية دائمًا، وفي `finally` حتى لا يضيع عند استثناء.",
            en: "After Return another request may rent the same buffer immediately; touching it afterwards is silent concurrent data corruption. Return is always the last operation, in finally so exceptions never lose it.",
          },
        },
      },
      {
        title: {
          ar: "القياس قبل التحسين: `BenchmarkDotNet` ومنهج عنق الزجاجة",
          en: "Measure before optimizing: BenchmarkDotNet and the bottleneck method",
        },
        paragraphs: {
          ar: [
            "قياس صحيح يبدأ بعزل المتغير: نسختان من العملية نفسها، مدخلات واقعية الحجم، بناء إصدار لا تصحيح، إحماء يتجاوز تجميع `JIT`، وتكرارات حتى الاستقرار، وتقرير تخصيصات بجانب الزمن لأن تقليل التخصيص هدف بحد ذاته تحت الحمل. `BenchmarkDotNet` يفعل هذا كله بسمات بسيطة ويقارن النسخ إحصائيًا، فلا تخدعك فروق ضجيج. ومؤقّت يدوي حول استدعاء واحد في بناء تصحيح أسوأ من لا قياس، لأنه يمنح ثقة كاذبة بأرقام لا معنى لها.",
            "وفي النظام الكامل عنق الزجاجة غالبًا ليس حسابًا: استعلام `N+1` من درس البيانات، أو انتظار خدمة خارجية بلا مهلة، أو تزامن مقفل، أو تخصيصات كيانات ضخمة. ملف تعريفي تحت حمل واقعي يرتب أين يذهب الزمن فعلًا، فتحسّن الأعلى أثرًا أولًا وتعيد القياس. تحسين حلقة تمثل واحدًا بالمئة من الزمن إلى الصفر يكسب واحدًا بالمئة؛ إصلاح استعلام يمثل ستين بالمئة يكسب النظام كله. الرياضيات بسيطة والانضباط في اتباعها هو المهارة.",
          ],
          en: [
            "Correct measurement starts by isolating the variable: two versions of the same operation, realistically sized inputs, a release build not debug, warmup beyond JIT compilation, iterations until stability, and an allocation report beside time because reducing allocation is itself a goal under load. BenchmarkDotNet does all this with simple attributes and compares versions statistically, so noise differences do not deceive you. A hand timer around one call in a debug build is worse than no measurement, because it grants false confidence in meaningless numbers.",
            "In the complete system the bottleneck is usually not computation: an N+1 query from the data lesson, waiting on an external service without timeout, locked concurrency, or huge entity allocations. A profile under realistic load ranks where time actually goes, so you optimize the highest impact first and re-measure. Optimizing a loop representing one percent of time to zero gains one percent; fixing a query representing sixty percent gains the whole system. The mathematics is simple; the discipline of following it is the skill.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `using BenchmarkDotNet.Attributes;
using BenchmarkDotNet.Running;

// Run in Release: dotnet run -c Release
// BenchmarkDotNet warms up past JIT, iterates to stability,
// and reports time AND allocations per operation.
[MemoryDiagnoser]
public class ParsingBenchmarks
{
    private readonly string _line = "42,Widget,19.99";

    [Benchmark(Baseline = true)]
    public (int, decimal) SplitParsing()
    {
        var parts = _line.Split(',');
        return (int.Parse(parts[0]), decimal.Parse(parts[2]));
    }

    [Benchmark]
    public (int, decimal) SpanParsing()
    {
        var line = _line.AsSpan();
        var first = line.IndexOf(',');
        var rest = line[(first + 1)..];
        var second = rest.IndexOf(',');
        return (int.Parse(line[..first]), decimal.Parse(rest[(second + 1)..]));
    }
}

// Program entry for the benchmark project:
// BenchmarkRunner.Run<ParsingBenchmarks>();
//
// Typical report shape:
// | Method       | Mean     | Allocated |
// | SplitParsing | 180.0 ns |     120 B |
// | SpanParsing  |  65.0 ns |       0 B |
// Decision rule: keep the optimization only if the measured
// difference matters on a proven hot path.`,
          explanation: {
            ar: "مقارنة إحصائية محمّاة بتقرير زمن وتخصيصات معًا، فقرار الاحتفاظ بالتحسين رقمي مثبت لا انطباع سرعة عابر.",
            en: "A warmed statistical comparison reporting time and allocations together, so keeping the optimization is a proven numeric decision, not a passing speed impression.",
          },
          expectedOutput:
            "BenchmarkDotNet table shows SpanParsing faster with 0 B allocated versus SplitParsing allocating per call; exact numbers vary by machine, the allocation gap does not.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: حسّن الأعلى أثرًا في الملف التعريفي أولًا",
            en: "Tip: optimize the profile's highest impact first",
          },
          body: {
            ar: "زمن النظام مجموع أجزائه؛ مضاعفة سرعة جزء صغير لا تغير المجموع. رتّب بالملف التعريفي، وهاجم القمة، وأعد القياس قبل النزول لما بعدها.",
            en: "System time is the sum of its parts; doubling a small part's speed barely moves the total. Rank by profile, attack the top, and re-measure before descending further.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: تحسين دقيق بلا قياس يعقّد ويبطئ",
          en: "Pitfall: micro-optimization without measurement complicating and slowing",
        },
        body: {
          ar: "شيفرة غامضة بحجة السرعة في مسار بارد تضحي بالقراءة والصيانة مقابل لا شيء، وقد تكون أبطأ فعلًا من الواضحة. قِس الحرارة والأثر أولًا، وعلّق سبب أي شكل غير مألوف.",
          en: "Obscure code justified by speed on a cold path sacrifices readability and maintenance for nothing, and may actually be slower than the clear version. Measure heat and impact first, and comment any unfamiliar shape's reason.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: تسرب منطقي يبقي الكائنات حية للجيل الثاني",
          en: "Pitfall: a logical leak keeping objects alive into generation 2",
        },
        body: {
          ar: "ذاكرة مؤقتة بلا حدود وأحداث لا يُلغى اشتراكها ومراجع ثابتة متنامية تمنع الجمع فتلتهم الذاكرة ببطء. حدود وانتهاء وإلغاء اشتراك، ومراقبة حجم الكومة عبر الزمن تكشف النمو الصامت.",
          en: "Unbounded caches, never-unsubscribed events, and growing static references prevent collection and slowly devour memory. Limits, expiry, unsubscription, and watching heap size over time expose silent growth.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: قياس مضلل بمؤقّت يدوي وبناء تصحيح",
          en: "Pitfall: misleading measurement with a hand timer and debug build",
        },
        body: {
          ar: "أول استدعاء يقيس تجميع `JIT`، وبناء التصحيح يعطّل تحسينات، واستدعاء واحد يغرق في الضجيج. بناء إصدار وإحماء وتكرارات وتقرير تخصيصات عبر `BenchmarkDotNet` أو لا قرار.",
          en: "The first call measures JIT compilation, a debug build disables optimizations, and one call drowns in noise. Release build, warmup, iterations, and allocation reporting via BenchmarkDotNet, or no decision.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: إزالة تخصيصات من محلل سجلات ساخن وإثباتها بالقياس",
          en: "Exercise 1: remove allocations from a hot log parser and prove it by measurement",
        },
        prompt: {
          ar: "محلل سطور سجل بصيغة `id,level,message` يستخدم `Split` ودمج سلاسل ويعالج ملايين السطور. أعد كتابته بـ`Span` و`StringBuilder` حيث يلزم، وقارن النسختين بـ`BenchmarkDotNet` زمنًا وتخصيصًا ووثّق القرار.",
          en: "A log-line parser in id,level,message format uses Split and string concatenation processing millions of lines. Rewrite it with Span and StringBuilder where needed, compare both versions with BenchmarkDotNet in time and allocation, and document the decision.",
        },
        requirements: {
          ar: [
            "نسخة `Span` بلا `Split` وبلا سلاسل وسيطة للحقول المحللة عدديًا.",
            "قياس إصدار محمّى بتقرير تخصيصات، لا مؤقّت يدوي ولا بناء تصحيح.",
            "قرار موثق بالأرقام: هل المسار ساخن بما يبرر الشكل الدقيق أم الوضوح يكفي؟",
          ],
          en: [
            "A Span version with no Split and no intermediate strings for numerically parsed fields.",
            "Release warmed measurement with allocation reporting, no hand timer or debug build.",
            "A numerically documented decision: is the path hot enough to justify the precise shape, or does clarity suffice?",
          ],
        },
        hint: {
          ar: "انسخ هيكل قياس الدرس وبدّل الحقول؛ صفر بايت مخصصة في التقرير هو إثبات إزالة التخصيص الأقوى.",
          en: "Copy the lesson's benchmark skeleton and swap fields; zero allocated bytes in the report is the strongest proof of allocation removal.",
        },
        solution: {
          language: "csharp",
          code: `using BenchmarkDotNet.Attributes;

[MemoryDiagnoser]
public class LogParsingBenchmarks
{
    private readonly string _line = "1042,WARN,Disk usage above threshold";

    [Benchmark(Baseline = true)]
    public (int Id, int LevelLength) SplitParsing()
    {
        var parts = _line.Split(',');          // array + 3 strings
        return (int.Parse(parts[0]), parts[1].Length);
    }

    [Benchmark]
    public (int Id, int LevelLength) SpanParsing()
    {
        var line = _line.AsSpan();             // zero allocation
        var first = line.IndexOf(',');
        var rest = line[(first + 1)..];
        var second = rest.IndexOf(',');
        return (int.Parse(line[..first]), rest[..second].Length);
    }
}

// Decision documentation example (fill with YOUR measured numbers):
// SplitParsing: ~190 ns, 144 B allocated per line.
// SpanParsing:  ~70 ns, 0 B allocated per line.
// At 5M lines/day on a proven hot path, allocation removal is
// justified; the Span shape stays with this comment as its reason.`,
          explanation: {
            ar: "إزالة تخصيص مثبتة بتقرير قياس محمّى وقرار موثق بحرارة المسار، لا تحسين ذوقي بلا دليل رقمي.",
            en: "Allocation removal proven by a warmed benchmark report and a decision documented by path heat, not taste-based optimization without numeric evidence.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تشخيص بطء واجهة بالملف التعريفي لا بالتخمين",
          en: "Exercise 2: diagnose API slowness by profiling, not guessing",
        },
        prompt: {
          ar: "واجهة بطيئة تحت الحمل وزميل يقترح إعادة كتابة حلقة حسابية بـ`Span`. اكتب خطة تشخيص: مؤشرات تجمعها، وملف تعريفي يرتب الأسباب، وفرضيات مرتبة بالأثر، وتحسين واحد تقيسه قبل وبعد.",
          en: "An API is slow under load and a colleague proposes rewriting a computational loop with Span. Write a diagnosis plan: indicators to collect, a profile ranking causes, hypotheses ordered by impact, and one optimization measured before and after.",
        },
        requirements: {
          ar: [
            "مؤشرات قبل أي تغيير: زمن مئوي 95/99 ومعدل جمعات الأجيال وعدد استعلامات لكل طلب.",
            "ترتيب فرضيات بالأثر المتوقع: استعلامات وانتظار خارجي وتخصيصات قبل حساب خام.",
            "تغيير واحد مقاس قبل وبعد برقم، والاحتفاظ به مشروط بثبوت الفرق.",
          ],
          en: [
            "Indicators before any change: 95th/99th percentile time, generation collection rates, queries per request.",
            "Hypotheses ordered by expected impact: queries, external waiting, allocations before raw computation.",
            "One change measured before and after numerically, kept only if the difference is proven.",
          ],
        },
        hint: {
          ar: "الحلقة الحسابية بريئة حتى يثبت الملف التعريفي إدانتها؛ أغلب بطء الواجهات بيانات وانتظار لا حساب.",
          en: "The computational loop is innocent until the profile proves guilt; most API slowness is data and waiting, not computation.",
        },
        solution: {
          language: "csharp",
          code: `// Diagnosis plan (no code changed until step 4):
// 1. Baseline indicators under realistic load:
//    - p95/p99 response time per endpoint
//    - GC collection rates (Gen0/Gen1/Gen2) and heap size
//    - SQL query count per request (N+1 check from data lesson)
//    - time split: database vs external calls vs own CPU (profile)
// 2. Rank hypotheses by measured share of total time, e.g.:
//    - 62% database queries (likely N+1 or missing projection)
//    - 25% external HTTP wait (timeout / no caching?)
//    - 10% allocations (entity materialization, buffers)
//    -  3% computational loop (Span rewrite gains at most 3%)
// 3. Attack the top hypothesis only: fix the query with projection
//    + AsNoTracking + paging, exactly as the EF Core lesson taught.
// 4. Re-measure the same indicators under the same load.
//    Keep the change only if p95 and query count provably drop.
//
// Example measured outcome format:
//   Before: p95 840 ms, 101 queries/request, Gen2 12/min
//   After:  p95  95 ms,   1 query/request,  Gen2  1/min
// The loop rewrite is deferred: proven cold, clarity wins.`,
          explanation: {
            ar: "الملف التعريفي رتّب الأسباب بالأثر فهُوجم الاستعلام المهيمن لا الحلقة البريئة، والفرق مثبت بمؤشرات قبل وبعد تحت الحمل نفسه.",
            en: "The profile ranked causes by impact, so the dominant query was attacked, not the innocent loop, with the difference proven by before-and-after indicators under the same load.",
          },
        },
      },
    ],
    takeawaysAr: [
      "جامع القمامة يكافئ الموت الصغير: تخصيص قصير العمر رخيص، والباقي للجيل الثاني والمخازن الضخمة المتكررة ضريبة توقفات.",
      "`Span<T>` تقطيع بلا نسخ ولا تخصيص للمسارات الساخنة، و`Memory<T>` للعبور والتخزين، و`stackalloc` لمخازن مكدّس صغيرة.",
      "`ArrayPool` و`StringBuilder` يقتلان تخصيصات خفية تربيعية ومجزئة، والوضوح يبقى افتراضيًا في الشيفرة الباردة.",
      "القياس الصحيح إصدار محمّى مكرر بتقرير تخصيصات عبر `BenchmarkDotNet`، والمؤقّت اليدوي في التصحيح ثقة كاذبة.",
      "قِس قبل التحسين وبعده وهاجم قمة الملف التعريفي وحدها؛ تحسين بلا رقم تخمين متنكر في زي هندسة.",
    ],
    takeawaysEn: [
      "The garbage collector rewards dying young: short-lived allocation is cheap, while surviving to generation 2 and repeated huge buffers are a pause tax.",
      "Span<T> slices without copying or allocating on hot paths, Memory<T> crosses and stores, and stackalloc serves small stack buffers.",
      "ArrayPool and StringBuilder kill hidden quadratic and fragmenting allocations, while clarity remains the default in cold code.",
      "Correct measurement is a warmed repeated release run with allocation reporting via BenchmarkDotNet; a hand timer in debug is false confidence.",
      "Measure before and after optimizing and attack only the profile's top; optimization without numbers is guessing disguised as engineering.",
    ],
    glossary: [
      {
        term: "Garbage Collector Generations",
        definition: {
          ar: "تقسيم الكومة أجيالًا بفرضية موت أغلب الكائنات صغيرة: جيل صفر يُجمع كثيرًا بسرعة، وناجوه يترقون لجيل ثانٍ يُجمع نادرًا بكلفة عالية.",
          en: "Dividing the heap into generations on the hypothesis most objects die young: generation 0 collected often and fast, survivors promoted to generation 2 collected rarely at high cost.",
        },
      },
      {
        term: "Span<T>",
        definition: {
          ar: "نافذة آمنة مفحوصة الحدود على ذاكرة متصلة تتيح التقطيع والمعالجة دون نسخ أو تخصيص، تعيش على المكدّس فلا تُخزن ولا تعبر `await`.",
          en: "A safe bounds-checked window over contiguous memory enabling slicing and processing without copying or allocation, living on the stack so it cannot be stored or cross await.",
        },
      },
      {
        term: "ArrayPool<T>",
        definition: {
          ar: "مجمع مخازن مستأجرة ومُعادة يعيد استخدام مصفوفات كبيرة بين الطلبات بدل تخصيصها متكررًا وتجزئة كومة الكائنات الكبيرة.",
          en: "A pool of rented and returned buffers reusing large arrays between requests instead of repeatedly allocating them and fragmenting the large object heap.",
        },
      },
      {
        term: "Hot Path",
        definition: {
          ar: "شيفرة تُنفذ بتكرار هائل أو تهيمن على زمن النظام بقياس الملف التعريفي، وهي وحدها ما يبرر تحسينًا دقيقًا على حساب الوضوح.",
          en: "Code executed at huge frequency or dominating system time by profile measurement, the only code justifying precise optimization at clarity's expense.",
        },
      },
      {
        term: "BenchmarkDotNet",
        definition: {
          ar: "أداة قياس أداء معيارية في `.NET` تبني إصدارًا وتحمّي وتكرر حتى الاستقرار وتبلّغ الزمن والتخصيصات بمقارنة إحصائية موثوقة.",
          en: "The standard .NET performance measurement tool building release, warming up, iterating to stability, and reporting time and allocations with reliable statistical comparison.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// csharp-performance-memory-demo.js
// Simulates GC generations, allocation counting, and measure-first method.

// --- Generational GC simulation ---
const heap = { gen0: [], gen1: [], gen2: [], loh: [] };
let nextId = 0;
function allocate(sizeKb, livesLong) {
  const obj = { id: ++nextId, sizeKb, livesLong };
  if (sizeKb >= 85) heap.loh.push(obj);       // large object heap
  else heap.gen0.push(obj);
  return obj;
}
function collectGen0() {
  const survivors = heap.gen0.filter((o) => o.livesLong);
  const died = heap.gen0.length - survivors.length;
  heap.gen1.push(...survivors);
  heap.gen0 = [];
  console.log("Gen0 collection: " + died + " died young (cheap), " +
    survivors.length + " promoted to Gen1");
}
for (let i = 0; i < 100; i++) allocate(1, i % 20 === 0); // mostly short-lived
allocate(200, true);                                        // huge buffer -> LOH
collectGen0();
console.log("Gen1 size:", heap.gen1.length, "| LOH size:", heap.loh.length,
  "(LOH collected with Gen2: expensive, fragmenting)");

// --- Allocation counting: Split vs Span-style slicing ---
function parseSplit(line) {
  const parts = line.split(",");              // array + strings allocated
  return { id: Number(parts[0]), price: Number(parts[2]), allocations: 4 };
}
function parseSpanStyle(line) {
  const first = line.indexOf(",");
  const rest = line.slice(first + 1);         // JS slices copy; C# Span does not
  const second = rest.indexOf(",");
  return {
    id: Number(line.slice(0, first)),
    price: Number(rest.slice(second + 1)),
    allocations: 0,                           // in C# Span<T>: truly zero
  };
}
console.log("Split parse:", JSON.stringify(parseSplit("42,Widget,19.99")));
console.log("Span parse: ", JSON.stringify(parseSpanStyle("42,Widget,19.99")));

// --- Quadratic string building vs builder ---
function buildSlow(n) { let s = ""; for (let i = 0; i < n; i++) s += "line;"; return s; }
function buildFast(n) { const p = []; for (let i = 0; i < n; i++) p.push("line;"); return p.join(""); }
for (const [label, fn] of [["concat loop", buildSlow], ["builder", buildFast]]) {
  const start = process.hrtime.bigint();
  fn(20000);
  const ms = Number(process.hrtime.bigint() - start) / 1e6;
  console.log(label, "20000 lines:", ms.toFixed(2), "ms (illustrative; real decisions need BenchmarkDotNet)");
}
console.log("rule: profile first, optimize the top, prove with before/after numbers.");`,
    quiz: [
      {
        questionAr:
          "تطبيق يخصص ملايين الكائنات الصغيرة قصيرة العمر ويعمل بسلاسة، لكن مخازن بايتات ضخمة لكل طلب تسبب توقفات متزايدة. ما التفسير بمنطق الأجيال؟",
        questionEn:
          "An application allocates millions of small short-lived objects and runs smoothly, but huge byte buffers per request cause growing pauses. What is the generational explanation?",
        optionsAr: [
          "الكائنات الصغيرة تموت في الجيل صفر بجمع رخيص متكرر، والمخازن الضخمة تذهب لكومة الكائنات الكبيرة فتتجزأ وتُجمع مع الجيل الثاني بكلفة عالية",
          "الكائنات الصغيرة لا تُجمع أبدًا فلا تكلف شيئًا",
          "المخازن الضخمة أسرع دائمًا لأنها أقل عددًا",
          "التوقفات من الشبكة حتمًا لا من الذاكرة",
        ],
        optionsEn: [
          "Small objects die in generation 0 with cheap frequent collection, while huge buffers land on the large object heap, fragmenting it and collecting with generation 2 at high cost",
          "Small objects are never collected so they cost nothing",
          "Huge buffers are always faster because they are fewer",
          "Pauses necessarily come from the network, not memory",
        ],
        answer: 0,
        explanationAr:
          "فرضية الموت الصغير تجعل قصير العمر رخيصًا، والضخم المتكرر يجزئ كومة كبيرة تُجمع نادرًا بكلفة، وعلاجه إعادة استخدام المخازن بـ`ArrayPool`.",
        explanationEn:
          "The die-young hypothesis makes short-lived cheap, while repeated huge buffers fragment a large heap collected rarely at cost; the cure is buffer reuse via ArrayPool.",
      },
      {
        questionAr:
          "محلل نص ساخن يستخدم `Split` لكل سطر من ملايين السطور. ما إعادة الكتابة الصحيحة ولماذا؟",
        questionEn:
          "A hot text parser uses Split for each of millions of lines. What is the correct rewrite and why?",
        optionsAr: [
          "تخزين نتائج `Split` في ذاكرة مؤقتة بلا حدود",
          "تشغيل `Split` على خيوط متوازية أكثر",
          "`Span<T>` يقطّع السطر الأصلي نوافذ بلا نسخ فيلغي مصفوفة وسلاسل كل حقل، صفر تخصيص لنفس النتيجة وبفحص حدود آمن",
          "استبدال `Split` بتعبير نمطي أعقد",
        ],
        optionsEn: [
          "Caching Split results in an unbounded cache",
          "Running Split on more parallel threads",
          "Span<T> slicing the original line into windows without copying, eliminating the array and per-field strings: zero allocation for the same result with safe bounds checking",
          "Replacing Split with a more complex regular expression",
        ],
        answer: 2,
        explanationAr:
          "المشكلة تخصيصات لكل حقل لا سرعة حساب؛ الشرائح على الذاكرة الأصلية تلغيها بنيويًا دون التضحية بالأمان كما في المؤشرات الخام.",
        explanationEn:
          "The problem is per-field allocations, not computation speed; slices over the original memory eliminate them structurally without sacrificing safety as raw pointers would.",
      },
      {
        questionAr:
          "زميل قاس دالة بمؤقّت يدوي مرة واحدة في بناء تصحيح وأعلنها أسرع بثلاث مرات. لماذا لا يُعتد بالقياس وما الصحيح؟",
        questionEn:
          "A colleague timed a function once with a hand timer in a debug build and declared it three times faster. Why is the measurement invalid and what is correct?",
        optionsAr: [
          "المؤقّت اليدوي دقيق دائمًا والتصحيح أسرع من الإصدار",
          "أول استدعاء يقيس تجميع `JIT` والتصحيح يعطّل التحسينات واستدعاء واحد يغرق في الضجيج؛ الصحيح `BenchmarkDotNet` بإصدار محمّى مكرر وتقرير تخصيصات",
          "القياس يحتاج جهازًا أسرع فقط",
          "ثلاث مرات فرق كبير يكفي دليلًا مهما كانت الطريقة",
        ],
        optionsEn: [
          "Hand timers are always accurate and debug is faster than release",
          "The first call measures JIT compilation, debug disables optimizations, and one call drowns in noise; correct is BenchmarkDotNet with warmed repeated release runs and allocation reporting",
          "Measurement only needs a faster machine",
          "A threefold difference is proof enough whatever the method",
        ],
        answer: 1,
        explanationAr:
          "قياس بلا إحماء ولا تكرار ولا إصدار يقيس بيئة القياس لا الشيفرة؛ القرار الهندسي يحتاج أرقامًا مستقرة إحصائيًا وتخصيصات مُبلَّغة.",
        explanationEn:
          "Measurement without warmup, repetition, or release build measures the measuring environment, not the code; engineering decisions need statistically stable numbers and reported allocations.",
      },
      {
        questionAr:
          "ملف تعريفي يظهر: استعلامات قاعدة بيانات 62% من الزمن، انتظار خارجي 25%، حلقة حسابية 3%. زميل يقترح تحسين الحلقة بـ`Span` أولًا. ما الرد الهندسي؟",
        questionEn:
          "A profile shows: database queries 62% of time, external waiting 25%, a computational loop 3%. A colleague proposes optimizing the loop with Span first. What is the engineering response?",
        optionsAr: [
          "ابدأ بالحلقة لأنها الأسهل تنفيذًا",
          "حسّن كل شيء معًا في تغيير واحد كبير",
          "انتظر حتى يصبح البطء أشد ثم قرر",
          "هاجم قمة الملف التعريفي أولًا: إصلاح الاستعلامات يكسب أضعاف ما تكسبه الحلقة حتى لو صارت صفرًا، ثم أعد القياس قبل أي خطوة تالية",
        ],
        optionsEn: [
          "Start with the loop because it is easiest to implement",
          "Optimize everything together in one big change",
          "Wait until slowness worsens, then decide",
          "Attack the profile's top first: fixing queries gains multiples of what the loop gains even at zero, then re-measure before any next step",
        ],
        answer: 3,
        explanationAr:
          "زمن النظام مجموع أجزائه؛ تصفير 3% يكسب 3%، وخفض 62% إلى النصف يكسب 31%. القياس يرتب الأولويات لا سهولة التنفيذ.",
        explanationEn:
          "System time is the sum of its parts; zeroing 3% gains 3%, halving 62% gains 31%. Measurement ranks priorities, not implementation ease.",
      },
    ],
  },
  {
    slug: "csharp-deployment-docker-ci",
    titleAr:
      "نشر تطبيقات `.NET` إنتاجيًا: `dotnet publish` و`Docker` والإعدادات والأسرار عبر البيئة و`CI/CD` وفحوص الصحة والمراقبة و`Native AOT`",
    titleEn:
      "Deploying .NET applications to production: dotnet publish, Docker, configuration and secrets via environment, CI/CD, health checks and monitoring, and Native AOT",
    summaryAr:
      "شيفرة تعمل على جهازك ليست منتجًا؛ المنتج ما يعمل عند المستخدمين بثبات وقابلية تراجع ومراقبة. في هذا الدرس ننقل واجهة الوحدة إلى الإنتاج باحتراف: نشر بـ`dotnet publish` بإعداد إصدار مضبوط، وحاوية `Docker` متعددة المراحل صغيرة تعمل بمستخدم غير جذري وصورة أساس محدثة، وإعدادات وأسرار تأتي من البيئة لا من الشيفرة فتتنقل الصورة نفسها بين البيئات دون إعادة بناء، وخط `CI/CD` يبني ويختبر ويفحص وينشر تلقائيًا عند كل دمج بدل خطوات يدوية تنسى، وفحوص صحة (`Health Checks`) تميز الحي من الجاهز لموازن الحمل، ومراقبة وسجلات منظمة تكشف العطل قبل شكوى المستخدم، ولمحة `Native AOT` لبدء فوري وبصمة صغيرة حيث يناسب. القاعدة الحاكمة: النشر عملية مملة متكررة مؤتمتة قابلة للتراجع، لا حدث بطولي يدوي يرتجف له الفريق.",
    summaryEn:
      "Code working on your machine is not a product; the product is what runs for users stably, reversibly, and observably. In this lesson we take the unit's API to production professionally: publishing with dotnet publish in a tuned release configuration, a small multi-stage Docker container running as a non-root user on an updated base image, configuration and secrets coming from the environment not code so the same image moves between environments without rebuilding, a CI/CD pipeline building, testing, scanning, and deploying automatically at every merge instead of forgettable manual steps, health checks distinguishing alive from ready for the load balancer, and monitoring with structured logs revealing failure before user complaints, plus a Native AOT outline for instant startup and small footprint where it fits. The governing rule: deployment is a boring, repeated, automated, reversible process, not a heroic manual event the team trembles at.",
    duration: "75 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/dotnet/core/docker/build-container",
    prerequisitesAr: [
      "دروس الوحدة السابقة: واجهة تعمل باختبارات تكامل وأسرار خارج الشيفرة، لأن خط النشر يبني ويختبر وينشر هذا البناء بعينه.",
      "أساسيات `Docker` المفاهيمية: صورة وحاوية وطبقات وسجل صور، وقدرة على بناء صورة وتشغيلها محليًا.",
      "أساسيات `Git` وفروع وطلبات سحب، لأن خط `CI/CD` ينطلق من دمج ويرتبط بمراجعة الشيفرة.",
    ],
    prerequisitesEn: [
      "The unit's previous lessons: a working API with integration tests and secrets outside code, because the deployment pipeline builds, tests, and ships exactly this construction.",
      "Conceptual Docker basics: image, container, layers, and image registry, and the ability to build and run an image locally.",
      "Git basics with branches and pull requests, because the CI/CD pipeline triggers from merges and ties into code review.",
    ],
    objectivesAr: [
      "نشر التطبيق بـ`dotnet publish` بإعداد إصدار وفهم خيارات الاعتماد على الإطار مقابل الاكتفاء الذاتي وحجم الناتج.",
      "كتابة `Dockerfile` متعدد المراحل بصورة نهائية صغيرة ومستخدم غير جذري وطبقات تخزين مؤقت ذكية لسرعة البناء.",
      "حقن الإعدادات والأسرار عبر متغيرات البيئة ومخزن أسرار، بحيث تعمل الصورة نفسها في كل بيئة دون إعادة بناء.",
      "بناء خط `CI/CD` يبني ويختبر ويفحص الثغرات وينشر بصورة موسومة قابلة للتراجع عند كل دمج ناجح.",
      "إضافة فحوص صحة حيوية وجاهزية ومراقبة وسجلات منظمة، وتقييم `Native AOT` لمحة لمتى يناسب ومتى لا.",
    ],
    objectivesEn: [
      "Publish the application with dotnet publish in release configuration, understanding framework-dependent versus self-contained options and output size.",
      "Write a multi-stage Dockerfile with a small final image, non-root user, and smart layer caching for build speed.",
      "Inject configuration and secrets via environment variables and a secret store, so the same image runs in every environment without rebuilding.",
      "Build a CI/CD pipeline that builds, tests, scans vulnerabilities, and deploys a tagged reversible image at every successful merge.",
      "Add liveness and readiness health checks plus monitoring and structured logs, and evaluate Native AOT in outline for when it fits and when it does not.",
    ],
    explanationAr: [
      "**`dotnet publish`** يحوّل مشروعك إلى ناتج قابل للتشغيل في بيئة الهدف: بناء إصدار محسن، وتجميع التبعيات، وتهيئة ملفات الإعداد. قراران أساسيان: النشر المعتمد على الإطار (`Framework-Dependent`) صغير ويفترض وجود وقت تشغيل `.NET` في البيئة أو الصورة، والاكتفاء الذاتي (`Self-Contained`) يحمل وقت التشغيل معه فيكبر الحجم ويستقل عن البيئة، وبينهما قصّ (`Trimming`) يزيل شيفرة غير مستخدمة فيصغر الناتج بشرط توافق المكتبات معه. في الحاويات غالبًا المعتمد على الإطار مع صورة وقت تشغيل رسمية هو التوازن الأفضل: صورة صغيرة وتحديثات أمنية من صورة الأساس. ووسم كل ناتج برقم إصدار أو بصمة التزام (`Commit SHA`) يجعل ما يعمل في الإنتاج معروفًا بدقة وقابلًا للتراجع لنسخة بعينها لا تخمينًا.",
      "**`Dockerfile` متعدد المراحل** يفصل بيئة البناء عن بيئة التشغيل: مرحلة بناء بصورة `SDK` كاملة تستعيد الحزم وتبني وتنشر، ومرحلة نهائية بصورة وقت تشغيل نحيلة تنسخ الناتج فقط، فلا أدوات بناء ولا شيفرة مصدرية في صورة الإنتاج. ترتيب الطبقات لسرعة التخزين المؤقت: انسخ ملفات المشروع واستعد الحزم أولًا فتُخزن طبقة الاستعادة، ثم انسخ الشيفرة وابنِ، فتغيير سطر لا يعيد استعادة كل الحزم. وأمن الصورة: مستخدم غير جذري يشغّل التطبيق، وصورة أساس محدثة بوسم محدد لا `latest` المتحرك، وفحص ثغرات في الخط، ولا أسرار في طبقات الصورة لأن كل طبقة قابلة للاستخراج والقراءة. صورة صغيرة محدثة غير جذرية سطح هجوم أصغر وبدء أسرع ونشر أخف.",
      "**الإعدادات والأسرار من البيئة** مبدأ الصورة الواحدة: الصورة نفسها تختبر في بيئة الاختبار وتنشر للإنتاج، والفرق متغيرات بيئة فقط — سلسلة اتصال ومفتاح توقيع وعناوين خدمات — تأتي من منصة التشغيل أو مخزن أسرار مدار، لا من ملفات داخل الصورة ولا إعادة بناء لكل بيئة. إعدادات `ASP.NET Core` تقرأ متغيرات البيئة طبيعيًا بتسمية مزدوجة الشرطة السفلية (`Jwt__Key`) فلا شيفرة خاصة لازمة. وسر يُحقن وقت التشغيل لا يسكن طبقات الصورة ولا تاريخ المستودع، وتدويره لا يتطلب صورة جديدة. بيئة تختلف بالشيفرة المبنية بيئة لم تُختبر فعلًا، مهما تشابهت الأسماء.",
      "**خط `CI/CD`** يؤتمت الرحلة من الدمج إلى الإنتاج: عند كل طلب سحب بناء واختبارات وفحص ثغرات وتبعيات، وعند الدمج بناء صورة موسومة ودفعها لسجل ونشرها بتراجع جاهز. النشر الآمن تدريجي: نسخة جديدة تستقبل حركة قليلة أو تقف بجانب القديمة حتى تثبت صحتها بفحوص جاهزية، ثم تتحول الحركة، وأي فشل يعيد النسخة السابقة تلقائيًا أو بضغطة. و**فحوص الصحة** نوعان لا يختلطان: حيوية (`Liveness`) تقول العملية حية فلا تُقتل، وجاهزية (`Readiness`) تقول مستعدة لحركة فعلية بقاعدة بياناتها وتبعياتها فتستقبل طلبات. و**المراقبة** سجلات منظمة بمستويات ومعرفات تتبع، ومؤشرات زمن وأخطاء وتشبع، وتنبيهات على أعراض المستخدم لا على كل تذبذب. ولمحة **`Native AOT`**: ترجمة مسبقة لشيفرة أصلية ببدء شبه فوري وبصمة صغيرة تناسب أدوات وخدمات صغيرة، مقابل قيود انعكاس وتوليد ديناميكي يجب التحقق من توافق مكتباتك معها قبل اعتمادها.",
    ],
    explanationEn: [
      "**dotnet publish** turns your project into output runnable in the target environment: optimized release build, gathered dependencies, prepared configuration files. Two core decisions: framework-dependent publishing is small and assumes a .NET runtime in the environment or image, self-contained carries the runtime with it growing size and independence, and between them trimming removes unused code shrinking output conditional on library compatibility. In containers, framework-dependent with an official runtime image is usually the best balance: small image and security updates from the base image. Tagging every output with a version number or commit SHA makes what runs in production precisely known and reversible to a specific version, not a guess.",
      "A **multi-stage Dockerfile** separates build environment from runtime environment: a build stage with the full SDK image restoring packages, building, and publishing, and a final stage with a lean runtime image copying only the output, so no build tools or source code live in the production image. Layer ordering serves cache speed: copy project files and restore packages first so the restore layer caches, then copy code and build, so changing one line does not re-restore every package. Image security: a non-root user running the application, an updated base image with a pinned tag not moving latest, vulnerability scanning in the pipeline, and no secrets in image layers because every layer is extractable and readable. A small updated non-root image is a smaller attack surface, faster startup, and lighter deployment.",
      "**Configuration and secrets from the environment** is the one-image principle: the same image tested in staging deploys to production, the difference being environment variables only—connection string, signing key, service addresses—from the runtime platform or a managed secret store, not files inside the image or rebuilding per environment. ASP.NET Core configuration reads environment variables naturally with double-underscore naming (Jwt__Key), so no special code is needed. A secret injected at runtime lives in no image layer and no repository history, and rotating it needs no new image. An environment differing by built code is an environment never actually tested, however similar the names.",
      "A **CI/CD pipeline** automates the journey from merge to production: at every pull request, build, tests, and vulnerability and dependency scanning; at merge, build a tagged image, push it to a registry, and deploy it with rollback ready. Safe deployment is gradual: the new version receives little traffic or stands beside the old until readiness checks prove its health, then traffic shifts, and any failure restores the previous version automatically or at a click. **Health checks** are two kinds never to confuse: liveness says the process is alive so it is not killed, readiness says it is prepared for real traffic with its database and dependencies so it receives requests. **Monitoring** is structured logs with levels and trace ids, latency, error, and saturation indicators, and alerts on user symptoms, not every fluctuation. And a **Native AOT** outline: ahead-of-time compilation to native code with near-instant startup and small footprint suiting tools and small services, against reflection and dynamic-generation restrictions whose library compatibility must be verified before adoption.",
    ],
    sections: [
      {
        title: {
          ar: "`Dockerfile` متعدد المراحل: بناء كامل وتشغيل نحيل غير جذري",
          en: "Multi-stage Dockerfile: full build, lean non-root runtime",
        },
        paragraphs: {
          ar: [
            "اقرأ المراحل كفصل مسؤوليات: مرحلة البناء تحمل `SDK` وأدواته وتبقى خلف الستار، والمرحلة النهائية تحمل وقت التشغيل وناتج النشر فقط فتصغر الصورة ويضيق سطح هجومها. ترتيب النسخ مقصود للتخزين المؤقت: ملفات المشروع والاستعادة أولًا في طبقة مستقرة، والشيفرة بعدها في طبقة متغيرة، فبناء تغيير صغير ثوانٍ لا دقائق. والمستخدم غير الجذري المدمج في صور `.NET` الحديثة يعني أن اختراق التطبيق لا يمنح جذور الحاوية.",
            "ووسم صورة الأساس برقم إصدار محدد لا `latest`، فبناء اليوم وبناء الغد من الشيفرة نفسها يعطيان الصورة نفسها، وتحديث الأساس قرار مراجع مختبر لا مفاجأة صامتة. ولا سر في أي مرحلة: أسرار البناء إن لزمت تمر بآليات سرية للخط لا بوسائط بناء تسكن تاريخ الصورة. صورة تُبنى حتميًا وتُفحص ثغراتها وتُوسم ببصمة التزام هي وحدة النشر والتراجع الموثوقة.",
          ],
          en: [
            "Read the stages as separation of responsibilities: the build stage carries the SDK and its tools and stays behind the curtain, the final stage carries only runtime and publish output, so the image shrinks and its attack surface narrows. Copy ordering is deliberate for caching: project files and restore first in a stable layer, code after in a changing layer, so building a small change takes seconds, not minutes. And the non-root user built into modern .NET images means compromising the application does not grant container root.",
            "Pin the base image tag to a specific version, not latest, so today's build and tomorrow's from the same code yield the same image, and base updates are a reviewed tested decision, not a silent surprise. And no secret in any stage: build secrets if needed pass through pipeline secret mechanisms, not build arguments living in image history. An image built deterministically, scanned for vulnerabilities, and tagged by commit fingerprint is the trusted unit of deployment and rollback.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `# Dockerfile — multi-stage: SDK builds, lean runtime ships.
# Stage 1: build with the full SDK (never reaches production).
FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
WORKDIR /src

# Copy project files first: restore layer caches across code changes.
COPY ["src/Api/Api.csproj", "src/Api/"]
RUN dotnet restore "src/Api/Api.csproj"

COPY . .
RUN dotnet publish "src/Api/Api.csproj" -c Release -o /app/publish \\
    --no-restore

# Stage 2: runtime only. No SDK, no source, small attack surface.
FROM mcr.microsoft.com/dotnet/aspnet:9.0 AS final
WORKDIR /app
COPY --from=build /app/publish .

# Run as the built-in non-root user; expose the app port.
USER app
EXPOSE 8080
ENV ASPNETCORE_HTTP_PORTS=8080
ENTRYPOINT ["dotnet", "Api.dll"]

# Build and run locally:
#   docker build -t sanad-api:local .
#   docker run -p 8080:8080 \\
#     -e ConnectionStrings__Default="Server=...;Database=Sanad;..." \\
#     -e Jwt__Key="injected-at-runtime-never-in-image" \\
#     sanad-api:local`,
          explanation: {
            ar: "مرحلة بناء كاملة خلف الستار وصورة نهائية نحيلة غير جذرية بطبقات مخزنة ذكيًا، وأسرار تُحقن وقت التشغيل لا تسكن الصورة.",
            en: "A full build stage behind the curtain and a lean non-root final image with smart cached layers, and secrets injected at runtime never living in the image.",
          },
          expectedOutput:
            "Final image is a few hundred MB smaller than the SDK stage, starts as non-root on port 8080, and fails loudly if required environment secrets are missing.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمني: لا سر في طبقات الصورة أبدًا",
            en: "Security: never a secret in image layers",
          },
          body: {
            ar: "كل طبقة صورة قابلة للاستخراج والقراءة من أي حامل للصورة، ووسائط البناء تسكن تاريخها. الأسرار تُحقن وقت التشغيل من البيئة أو مخزن أسرار فقط.",
            en: "Every image layer is extractable and readable by any image holder, and build arguments live in its history. Secrets are injected at runtime from environment or secret store only.",
          },
        },
      },
      {
        title: {
          ar: "خط `CI/CD` وفحوص الصحة: نشر ممل مؤتمت قابل للتراجع",
          en: "CI/CD pipeline and health checks: boring automated reversible deployment",
        },
        paragraphs: {
          ar: [
            "خط النشر الجيد يحوّل كل دمج إلى رحلة ثابتة: بناء واختبارات وحدة وتكامل وفحص ثغرات وتبعيات، ثم صورة موسومة ببصمة الالتزام تُدفع لسجل، ثم نشر تدريجي يراقب فحوص الجاهزية والأخطاء قبل تحويل الحركة كاملة. أي مرحلة حمراء توقف الرحلة قبل المستخدمين، وأي تدهور بعد النشر يعيد الصورة السابقة المعروفة. هكذا يصبح النشر حدثًا يوميًا صغيرًا آمنًا بدل إطلاق ربع سنوي ضخم مرعب تتراكم فيه المخاطر.",
            "وفحوص الصحة عقد بين تطبيقك ومنصة التشغيل: الحيوية تجيب هل العملية حية أم تُعاد، والجاهزية تجيب هل تستقبل حركة الآن بتبعياتها السليمة أم تُحجب مؤقتًا دون قتل. خلطهما يقتل تطبيقًا ينتظر قاعدة بيانات أو يرسل حركة لتطبيق غير جاهز. افحص في الجاهزية تبعيات حقيقية بمهلات قصيرة، واجعل الحيوية خفيفة لا تعتمد خارجيًا، فإعادة التشغيل لا تصلح قاعدة بيانات واقعة بل تزيد الحمل عليها.",
          ],
          en: [
            "A good deployment pipeline turns every merge into a fixed journey: build, unit and integration tests, vulnerability and dependency scanning, then an image tagged by commit fingerprint pushed to a registry, then gradual deployment watching readiness checks and errors before shifting traffic fully. Any red stage stops the journey before users, and any post-deployment degradation restores the known previous image. Deployment thus becomes a small safe daily event instead of a terrifying quarterly big-bang launch where risks accumulate.",
            "Health checks are a contract between your application and the runtime platform: liveness answers whether the process is alive or should restart, readiness whether it receives traffic now with healthy dependencies or is temporarily withheld without killing. Confusing them kills an application waiting on a database or sends traffic to an unready one. Check real dependencies with short timeouts in readiness, and keep liveness light with no external dependence, because restarting does not fix a down database; it adds load to it.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `// Health checks in Program.cs: liveness vs readiness are different.
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddHealthChecks()
    .AddDbContextCheck<AppDbContext>("database", tags: ["ready"]);

var app = builder.Build();

// Liveness: process alive only. No external dependencies,
// so a down database never triggers a useless restart loop.
app.MapHealthChecks("/health/live", new HealthCheckOptions
{
    Predicate = _ => false,   // no checks: just "I am running"
});

// Readiness: real dependencies healthy, safe to receive traffic.
app.MapHealthChecks("/health/ready", new HealthCheckOptions
{
    Predicate = check => check.Tags.Contains("ready"),
});
app.Run();

// CI/CD pipeline outline (e.g. GitHub Actions):
// on: [pull_request] -> restore, build, unit+integration tests,
//                        vulnerability scan; red stops the merge.
// on: push to main   -> build image tagged with commit SHA,
//                        push to registry, deploy gradually,
//                        watch /health/ready + error rate,
//                        auto-rollback to previous image on failure.
// Secrets come from the platform secret store at runtime,
// never from the repository or image layers.`,
          explanation: {
            ar: "حيوية خفيفة بلا تبعيات وجاهزية تفحص قاعدة البيانات فعلًا، وخط يؤتمت البناء والاختبار والفحص والنشر التدريجي والتراجع.",
            en: "Light liveness with no dependencies and readiness truly checking the database, and a pipeline automating build, test, scan, gradual deployment, and rollback.",
          },
          expectedOutput:
            "With the database down, /health/live stays 200 while /health/ready returns 503 and traffic is withheld; recovery restores readiness without restart.",
        },
        table: {
          title: {
            ar: "جدول قرار: قرارات نشر إنتاجية وبدائلها الخطرة",
            en: "Decision table: production deployment decisions and their dangerous alternatives",
          },
          headers: {
            ar: ["القرار", "الاختيار الصحيح", "لماذا", "بديل خطر وعاقبته"],
            en: [
              "Decision",
              "Correct choice",
              "Why",
              "Dangerous alternative and its consequence",
            ],
          },
          rows: [
            {
              cellsAr: [
                "صورة الحاوية",
                "متعددة المراحل نحيلة غير جذرية بوسم محدد",
                "سطح هجوم صغير وبناء حتمي قابل للتكرار",
                "`SDK` كامل بجذور و`latest` متحرك فيتضخم الخطر وتتغير الصورة صامتًا",
              ],
              cellsEn: [
                "Container image",
                "Multi-stage lean non-root with pinned tag",
                "Small attack surface and deterministic repeatable builds",
                "Full SDK as root with moving latest, inflating risk and silently changing the image",
              ],
            },
            {
              cellsAr: [
                "الإعدادات والأسرار",
                "متغيرات بيئة ومخزن أسرار وقت التشغيل",
                "صورة واحدة لكل البيئات وتدوير بلا إعادة بناء",
                "أسرار في الشيفرة أو الصورة فتتسرب مع كل نسخة وتاريخ",
              ],
              cellsEn: [
                "Configuration and secrets",
                "Environment variables and secret store at runtime",
                "One image for all environments and rotation without rebuilding",
                "Secrets in code or image leaking with every copy and history",
              ],
            },
            {
              cellsAr: [
                "طريقة النشر",
                "خط مؤتمت تدريجي بتراجع جاهز",
                "أخطاء تُكتشف قبل المستخدمين وتُعاد بسرعة",
                "نشر يدوي ضخم نادر يتراكم خطره ويرتجف له الفريق",
              ],
              cellsEn: [
                "Deployment method",
                "Automated gradual pipeline with ready rollback",
                "Errors caught before users and reversed quickly",
                "Rare huge manual deployment accumulating risk and team dread",
              ],
            },
            {
              cellsAr: [
                "فحوص الصحة",
                "حيوية خفيفة وجاهزية بتبعيات حقيقية",
                "منصة تقرر قتلًا أو حجب حركة بصواب",
                "فحص واحد مخلوط يقتل منتظر قاعدة أو يغرق غير جاهز بحركة",
              ],
              cellsEn: [
                "Health checks",
                "Light liveness and readiness with real dependencies",
                "The platform correctly decides killing versus withholding traffic",
                "One confused check killing a database-waiter or flooding an unready app",
              ],
            },
            {
              cellsAr: [
                "وسم النسخ",
                "بصمة التزام أو رقم إصدار دقيق لكل صورة",
                "معرفة ما يعمل فعلًا وتراجع لنسخة بعينها",
                "`latest` وحده فلا أحد يعرف أي شيفرة في الإنتاج",
              ],
              cellsEn: [
                "Version tagging",
                "Commit fingerprint or precise version per image",
                "Knowing exactly what runs and rolling back to a specific version",
                "latest alone, so nobody knows which code is in production",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: النشر الممل هو النشر الناجح",
            en: "Note: boring deployment is successful deployment",
          },
          body: {
            ar: "حين يصبح النشر حدثًا يوميًا صغيرًا مؤتمتًا بلا بطولة، تنكمش المخاطر وتتسارع الإصلاحات. الإثارة في النشر علامة عملية هشة لا فريق شجاع.",
            en: "When deployment becomes a small daily automated event without heroism, risks shrink and fixes accelerate. Excitement in deployment signals a fragile process, not a brave team.",
          },
        },
      },
      {
        title: {
          ar: "المراقبة و`Native AOT` لمحة: رؤية الإنتاج وبدء فوري حيث يناسب",
          en: "Monitoring and a Native AOT outline: seeing production and instant startup where it fits",
        },
        paragraphs: {
          ar: [
            "مراقبة الإنتاج ثلاث طبقات: سجلات منظمة تحمل معرف تتبع يربط طلبًا عبر خدماتك ومستوى خطورة واضحًا دون أسرار، ومؤشرات زمن استجابة عند المئويات العليا ومعدل أخطاء وتشبع موارد، وتنبيهات على أعراض يراها المستخدم كارتفاع أخطاء الخادم لا على كل تذبذب داخلي. سجل يقول «حدث خطأ» بلا سياق ضجيج، وسجل منظم بمعرف طلب ومسار ومدة ونتيجة تحقيق يبدأ من أول سطر. والهدف اكتشاف العطل من لوحتك قبل شكوى مستخدم، وتشخيصه بدقائق لا بساعات تخمين.",
            "و`Native AOT` يترجم التطبيق مسبقًا لشيفرة أصلية فبدء شبه فوري وبصمة ذاكرة وحجم أصغر، مغرٍ لأدوات سطر أوامر وخدمات صغيرة وبيئات بلا وقت تشغيل. ثمنه قيود: انعكاس محدود وتوليد ديناميكي مقيد ومكتبات يجب أن تدعمه صراحة، وبناء أبطأ وتصحيح أصعب. القرار بقياس وتوافق: جرّبه حيث البدء البارد مؤلم فعلًا وتحقق من مكتباتك، وابقَ على النشر القياسي حيث المرونة والتوافق أهم. أداة متخصصة ممتازة في موضعها، لا ترقية إلزامية لكل تطبيق.",
          ],
          en: [
            "Production monitoring has three layers: structured logs carrying a trace id linking a request across your services and a clear severity level without secrets, indicators for response time at upper percentiles, error rate, and resource saturation, and alerts on symptoms users see, like rising server errors, not every internal fluctuation. A log saying 'an error occurred' without context is noise; a structured log with request id, path, duration, and outcome is an investigation starting from its first line. The goal is discovering failure from your dashboard before a user complaint, and diagnosing it in minutes, not hours of guessing.",
            "Native AOT compiles the application ahead of time to native code, giving near-instant startup and smaller memory and size footprint, attractive for command-line tools, small services, and runtime-free environments. Its price is restrictions: limited reflection, constrained dynamic generation, libraries that must explicitly support it, slower builds, and harder debugging. The decision is by measurement and compatibility: try it where cold startup truly hurts and verify your libraries, and stay on standard publishing where flexibility and compatibility matter more. An excellent specialized tool in its place, not a mandatory upgrade for every application.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `// Structured logging: context-rich, secret-free, traceable.
app.Use(async (context, next) =>
{
    var stopwatch = System.Diagnostics.Stopwatch.StartNew();
    try
    {
        await next(context);
        app.Logger.LogInformation(
            "Request {Method} {Path} -> {StatusCode} in {ElapsedMs} ms TraceId={TraceId}",
            context.Request.Method, context.Request.Path,
            context.Response.StatusCode, stopwatch.ElapsedMilliseconds,
            context.TraceIdentifier);
    }
    catch (Exception ex)
    {
        // Full detail in logs, safe ProblemDetails to the client.
        app.Logger.LogError(ex,
            "Request {Method} {Path} failed TraceId={TraceId}",
            context.Request.Method, context.Request.Path,
            context.TraceIdentifier);
        throw;
    }
});

// Native AOT outline (project file opt-in, verify library support):
// <PropertyGroup>
//   <PublishAot>true</PublishAot>
// </PropertyGroup>
// dotnet publish -c Release -r linux-x64
// Gains: near-instant startup, small footprint, no runtime needed.
// Costs: limited reflection/dynamic code, slower builds,
//        every library must explicitly support AOT trimming.`,
          explanation: {
            ar: "سجلات منظمة بمعرف تتبع وسياق كامل دون أسرار، و`Native AOT` خيار مقاس بتوافق مكتبات لا ترقية عمياء لكل تطبيق.",
            en: "Structured logs with trace id and full context without secrets, and Native AOT as a measured option with library compatibility, not a blind upgrade for every application.",
          },
          expectedOutput:
            "Each request emits one structured log line with method, path, status, duration, and trace id; an AOT-published build starts near-instantly where libraries support it.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: نبّه على أعراض المستخدم لا ضجيج الداخل",
            en: "Tip: alert on user symptoms, not internal noise",
          },
          body: {
            ar: "تنبيه لكل تذبذب يعلّم الفريق تجاهل التنبيهات كلها. نبّه على ارتفاع أخطاء وزمن يراه المستخدم، واجعل التفاصيل الداخلية للوحات التحقيق لا لإيقاظ البشر.",
            en: "Alerting on every fluctuation teaches the team to ignore all alerts. Alert on error and latency rises users see, and keep internal details for investigation dashboards, not waking humans.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "فخ أمني: صورة بجذور وأسرار ووسم `latest`",
          en: "Security pitfall: an image with root, secrets, and latest tag",
        },
        body: {
          ar: "اختراق تطبيق جذري يمنح الحاوية كلها، وسر في الطبقات يقرأه كل حامل صورة، و`latest` يخفي أي شيفرة تعمل. مستخدم غير جذري وأسرار وقت تشغيل ووسم دقيق ببصمة التزام.",
          en: "Compromising a root application grants the whole container, a secret in layers is read by every image holder, and latest hides which code runs. Non-root user, runtime secrets, and a precise commit-fingerprint tag.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: نشر يدوي ضخم بلا تراجع مجرّب",
          en: "Pitfall: huge manual deployment with untested rollback",
        },
        body: {
          ar: "خطوات يدوية تُنسى، وإطلاق نادر يراكم مئات التغييرات، وتراجع لم يُجرَّب قط يفشل وقت الحاجة. خط مؤتمت ونشر تدريجي صغير متكرر وتراجع يمارس دوريًا كتمرين إطفاء.",
          en: "Manual steps get forgotten, rare launches accumulate hundreds of changes, and never-tested rollback fails when needed. An automated pipeline, small frequent gradual deployment, and rollback practiced periodically like a fire drill.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: خلط الحيوية بالجاهزية في فحص صحة واحد",
          en: "Pitfall: confusing liveness with readiness in one health check",
        },
        body: {
          ar: "فحص يقتل تطبيقًا ينتظر قاعدة واقعة يزيد الحمل عليها بحلقة إعادة، وفحص يمرر حركة لغير جاهز يصنع أخطاء مستخدمين. حيوية خفيفة للعملية وجاهزية حقيقية للحركة منفصلتين دائمًا.",
          en: "A check killing an application waiting on a down database adds load in a restart loop, and one passing traffic to the unready creates user errors. Light process liveness and real traffic readiness, always separate.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: حاوية إنتاج وخط نشر لواجهة الوحدة",
          en: "Exercise 1: production container and deployment pipeline for the unit API",
        },
        prompt: {
          ar: "اكتب `Dockerfile` متعدد المراحل لواجهة الدورات بمستخدم غير جذري وطبقات مخزنة، وأضف فحصي حيوية وجاهزية، وخط `CI/CD` يختبر ويفحص وينشر صورة موسومة ببصمة التزام مع تراجع.",
          en: "Write a multi-stage Dockerfile for the courses API with non-root user and cached layers, add liveness and readiness checks, and a CI/CD pipeline testing, scanning, and deploying a commit-tagged image with rollback.",
        },
        requirements: {
          ar: [
            "صورة نهائية بلا `SDK` ولا شيفرة مصدرية ولا أسرار، ووسم أساس محدد لا `latest`.",
            "أسرار وإعدادات من متغيرات بيئة فقط، والصورة نفسها لكل بيئة دون إعادة بناء.",
            "خط يوقف الدمج عند اختبار أحمر وينشر تدريجيًا بمراقبة جاهزية وتراجع جاهز.",
          ],
          en: [
            "Final image with no SDK, no source code, no secrets, and a pinned base tag, not latest.",
            "Secrets and configuration from environment variables only, same image for every environment without rebuilding.",
            "A pipeline stopping merges on red tests and deploying gradually with readiness watching and ready rollback.",
          ],
        },
        hint: {
          ar: "اجمع هيكلَي الدرس: مراحل الحاوية وفحوص الصحة، وخطوات الخط بترتيب بناء فاختبار ففحص فنشر فتراجع.",
          en: "Combine the lesson's two skeletons: container stages and health checks, and pipeline steps in build, test, scan, deploy, rollback order.",
        },
        solution: {
          language: "csharp",
          code: `# Dockerfile
FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
WORKDIR /src
COPY ["src/Api/Api.csproj", "src/Api/"]
RUN dotnet restore "src/Api/Api.csproj"
COPY . .
RUN dotnet publish "src/Api/Api.csproj" -c Release -o /app/publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:9.0 AS final
WORKDIR /app
COPY --from=build /app/publish .
USER app
EXPOSE 8080
ENV ASPNETCORE_HTTP_PORTS=8080
ENTRYPOINT ["dotnet", "Api.dll"]

# Program.cs health checks:
# builder.Services.AddHealthChecks()
#     .AddDbContextCheck<AppDbContext>("database", tags: ["ready"]);
# app.MapHealthChecks("/health/live",
#     new HealthCheckOptions { Predicate = _ => false });
# app.MapHealthChecks("/health/ready",
#     new HealthCheckOptions {
#         Predicate = c => c.Tags.Contains("ready") });
#
# CI/CD outline:
# pull_request: restore -> build -> unit+integration tests
#               -> vulnerability scan. Any red blocks merge.
# push main:    build image sanad-api:<commit-sha> -> push registry
#               -> deploy gradually -> watch /health/ready + errors
#               -> auto-rollback to previous tagged image on failure.
# Runtime secrets injected by platform: Jwt__Key,
# ConnectionStrings__Default. Image identical across environments.`,
          explanation: {
            ar: "حاوية نحيلة غير جذرية وفحوص منفصلة وخط مؤتمت موسوم قابل للتراجع وأسرار وقت تشغيل: نشر ممل متكرر آمن كما يجب.",
            en: "A lean non-root container, separate health checks, an automated tagged reversible pipeline, and runtime secrets: boring repeated safe deployment as it should be.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: خطة تراجع ومراقبة لنشر فاشل",
          en: "Exercise 2: rollback and monitoring plan for a failing deployment",
        },
        prompt: {
          ar: "نشر جديد رفع أخطاء الخادم إلى 8% وزمن المئوي 99 تضاعف. اكتب خطة استجابة: كشف بالمراقبة، وقرار تراجع بمعايير رقمية، وتنفيذ تراجع لصورة موسومة، وتحقيق لاحق بلا لوم يولد اختبار تراجع.",
          en: "A new deployment raised server errors to 8% and doubled 99th-percentile latency. Write a response plan: monitoring detection, rollback decision by numeric criteria, rollback execution to a tagged image, and a blameless post-incident investigation birthing a regression test.",
        },
        requirements: {
          ar: [
            "معايير تراجع رقمية معلنة قبل النشر لا مرتجلة أثناء العطل.",
            "تراجع لصورة سابقة موسومة معروفة مع التحقق من فحوص الجاهزية والأخطاء بعده.",
            "تحقيق لاحق بسجلات منظمة ومعرفات تتبع ينتهي باختبار تراجع وإصلاح خط لا لوم أفراد.",
          ],
          en: [
            "Numeric rollback criteria declared before deployment, not improvised during the incident.",
            "Rollback to a known previous tagged image with readiness and error verification afterwards.",
            "Post-incident investigation with structured logs and trace ids ending in a regression test and pipeline fix, not individual blame.",
          ],
        },
        hint: {
          ar: "قرار التراجع يجب أن يكون مملًا ومحسومًا بالأرقام قبل أن يبدأ النشر، لا نقاشًا أثناء احتراق المستخدمين.",
          en: "The rollback decision must be boring and numerically settled before deployment begins, not a debate while users burn.",
        },
        solution: {
          language: "csharp",
          code: `// Incident response plan (criteria declared BEFORE deployment):
// DETECT: alerts on user symptoms — server error rate > 2% for
//   5 minutes OR p99 latency > 2x baseline for 10 minutes.
//   Current: 8% errors, p99 doubled -> criteria met, no debate.
// DECIDE: rollback is the default; fixing forward only if the
//   cause is proven trivial and rollback itself is riskier.
// EXECUTE: redeploy previous tagged image sanad-api:<prev-sha>
//   (same image, environment secrets unchanged, no rebuild).
//   Watch /health/ready turn green, error rate return to baseline,
//   p99 recover. Announce status with timestamps.
// INVESTIGATE (blameless, after stability):
//   - Structured logs + trace ids reconstruct the failing path.
//   - Which test should have caught this? Add it as regression.
//   - Which pipeline stage let it through? Strengthen that stage.
//   - Database migrations in the bad release? Verify the old
//     image tolerates the new schema (staged-change discipline).
// CLOSE: incident note with timeline, impact, root cause,
//   regression test link, and pipeline change. No individual blame:
//   the system allowed it, the system gets fixed.`,
          explanation: {
            ar: "معايير رقمية سابقة حسمت قرار التراجع، وصورة موسومة جعلت التنفيذ فوريًا، وتحقيق بلا لوم حوّل العطل إلى اختبار وإصلاح نظام دائمين.",
            en: "Predeclared numeric criteria settled the rollback decision, a tagged image made execution immediate, and blameless investigation turned the incident into a permanent test and system fix.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النشر منتج يعمل عند المستخدمين بثبات وتراجع ومراقبة، لا شيفرة تعمل على جهاز مطور واحد.",
      "حاوية متعددة المراحل نحيلة غير جذرية بوسم محدد وطبقات مخزنة، ولا أسرار في طبقاتها أبدًا.",
      "صورة واحدة لكل البيئات وإعدادات وأسرار من البيئة وقت التشغيل، فما اختُبر هو ما يُنشر فعلًا.",
      "خط `CI/CD` يؤتمت بناء واختبارًا وفحصًا ونشرًا تدريجيًا موسومًا بتراجع جاهز، فيصبح النشر مملًا يوميًا آمنًا.",
      "حيوية وجاهزية منفصلتان ومراقبة بسجلات منظمة وتنبيه أعراض مستخدم، و`Native AOT` خيار مقاس حيث يناسب.",
    ],
    takeawaysEn: [
      "Deployment is a product running for users with stability, rollback, and observability, not code working on one developer's machine.",
      "A multi-stage lean non-root container with pinned tag and cached layers, and never secrets in its layers.",
      "One image for all environments with configuration and secrets from the environment at runtime, so what was tested is what actually ships.",
      "A CI/CD pipeline automates build, test, scan, and gradual tagged deployment with ready rollback, making deployment boring, daily, and safe.",
      "Separate liveness and readiness, monitoring with structured logs and user-symptom alerts, and Native AOT as a measured option where it fits.",
    ],
    glossary: [
      {
        term: "Multi-Stage Docker Build",
        definition: {
          ar: "بناء حاوية بمراحل منفصلة: مرحلة `SDK` كاملة للبناء والنشر ومرحلة وقت تشغيل نحيلة تحمل الناتج فقط، فتصغر الصورة ويضيق سطح هجومها.",
          en: "Building a container in separate stages: a full SDK stage for building and publishing and a lean runtime stage carrying only output, shrinking the image and its attack surface.",
        },
      },
      {
        term: "CI/CD Pipeline",
        definition: {
          ar: "خط مؤتمت من الدمج إلى الإنتاج يبني ويختبر ويفحص وينشر صورة موسومة تدريجيًا بتراجع جاهز، فيحل محل خطوات يدوية تُنسى.",
          en: "An automated path from merge to production that builds, tests, scans, and gradually deploys a tagged image with ready rollback, replacing forgettable manual steps.",
        },
      },
      {
        term: "Liveness vs Readiness",
        definition: {
          ar: "الحيوية تقول العملية حية فلا تُقتل، والجاهزية تقول مستعدة لحركة فعلية بتبعيات سليمة فتستقبل طلبات؛ خلطهما يقتل أو يغرق خطأً.",
          en: "Liveness says the process is alive so it is not killed; readiness says it is prepared for real traffic with healthy dependencies so it receives requests; confusing them kills or floods wrongly.",
        },
      },
      {
        term: "Structured Logging",
        definition: {
          ar: "سجلات بحقول مسماة قابلة للبحث والربط بمعرف تتبع، تحمل سياق طلب كاملًا دون أسرار، فتحول التحقيق من تخمين إلى استعلام.",
          en: "Logs with named searchable fields linkable by trace id, carrying full request context without secrets, turning investigation from guessing into querying.",
        },
      },
      {
        term: "Native AOT",
        definition: {
          ar: "ترجمة مسبقة للتطبيق إلى شيفرة أصلية ببدء شبه فوري وبصمة صغيرة، مقابل قيود انعكاس وتوليد ديناميكي تتطلب دعم مكتبات صريحًا.",
          en: "Ahead-of-time compilation of the application to native code with near-instant startup and small footprint, against reflection and dynamic-generation restrictions requiring explicit library support.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// csharp-deployment-docker-ci-demo.js
// Simulates image layers, environment config, health checks, rollback.

// --- One image, many environments: config from environment ---
function startApp(image, env) {
  const required = ["ConnectionStrings__Default", "Jwt__Key"];
  for (const key of required)
    if (!env[key]) throw new Error("missing secret " + key + ": refusing to start");
  return { image, environment: env.ASPNETCORE_ENVIRONMENT, status: "running" };
}
const image = "sanad-api:a1b2c3d";   // tagged by commit SHA, never only latest
console.log(JSON.stringify(startApp(image, {
  ASPNETCORE_ENVIRONMENT: "Staging",
  ConnectionStrings__Default: "staging-db", Jwt__Key: "staging-secret",
})));
console.log(JSON.stringify(startApp(image, {
  ASPNETCORE_ENVIRONMENT: "Production",
  ConnectionStrings__Default: "prod-db", Jwt__Key: "prod-secret",
})));
try { startApp(image, { ASPNETCORE_ENVIRONMENT: "Production" }); }
catch (e) { console.log("loud failure:", e.message); }

// --- Health checks: liveness vs readiness ---
let databaseUp = true;
const health = {
  live: () => ({ status: 200, meaning: "process alive, do not kill" }),
  ready: () => databaseUp
    ? { status: 200, meaning: "dependencies healthy, send traffic" }
    : { status: 503, meaning: "withhold traffic, do not restart" },
};
console.log("db up:  ", JSON.stringify(health.live()), JSON.stringify(health.ready()));
databaseUp = false;
console.log("db down:", JSON.stringify(health.live()), JSON.stringify(health.ready()));
databaseUp = true;
console.log("db back:", JSON.stringify(health.ready()), "(recovered, no restart needed)");

// --- Gradual deployment with numeric rollback criteria ---
function deploy(newVersion, errorRate, p99Ratio) {
  const criteria = { maxErrorRate: 0.02, maxP99Ratio: 2.0 };
  if (errorRate > criteria.maxErrorRate || p99Ratio > criteria.maxP99Ratio)
    return "ROLLBACK to previous tagged image (criteria met: errors " +
      (errorRate * 100) + "%, p99 x" + p99Ratio + ")";
  return "PROMOTE " + newVersion + " to full traffic";
}
console.log(deploy("sanad-api:d4e5f6a", 0.08, 2.1));
console.log(deploy("sanad-api:d4e5f6a", 0.001, 1.05));
console.log("deployment should be boring: automated, tagged, reversible.");`,
    quiz: [
      {
        questionAr:
          "صورة إنتاج تحمل `SDK` كاملًا وتعمل بجذور ومفتاح توقيع مضمّن في طبقاتها ووسمها `latest`. ما حزمة الإصلاحات الصحيحة؟",
        questionEn:
          "A production image carries the full SDK, runs as root, has a signing key embedded in its layers, and is tagged latest. What is the correct fix bundle?",
        optionsAr: [
          "إبقاؤها ما دامت تعمل وتحديثها عند الحاجة فقط",
          "بناء متعدد المراحل بصورة وقت تشغيل نحيلة ومستخدم غير جذري وأسرار تُحقن وقت التشغيل ووسم دقيق ببصمة التزام مع تدوير المفتاح المضمّن",
          "ضغط الصورة فقط لتقليل حجمها",
          "إعادة تسمية الوسم إلى `production` مع بقاء الباقي",
        ],
        optionsEn: [
          "Keep it while it works and update only when needed",
          "Multi-stage build with lean runtime image, non-root user, runtime-injected secrets, precise commit-fingerprint tag, and rotation of the embedded key",
          "Only compress the image to reduce its size",
          "Rename the tag to production, keeping the rest",
        ],
        answer: 1,
        explanationAr:
          "كل عيب طبقة خطر مستقلة: سطح هجوم ضخم وجذور وسر قابل للاستخراج ونسخة مجهولة؛ الإصلاح بنيوي شامل والمفتاح المسرّب يُدوَّر لا يُخفى.",
        explanationEn:
          "Each flaw is an independent risk layer: huge attack surface, root, extractable secret, unknown version; the fix is structural and complete, and the leaked key is rotated, not hidden.",
      },
      {
        questionAr:
          "قاعدة البيانات واقعة مؤقتًا. فحص صحة واحد يفشل فتقتل المنصة التطبيق وتعيد تشغيله في حلقة تزيد الحمل. ما التصميم الصحيح؟",
        questionEn:
          "The database is temporarily down. One health check fails so the platform kills and restarts the application in a loop adding load. What is the correct design?",
        optionsAr: [
          "حذف فحوص الصحة كلها",
          "فحص واحد أسرع تكرارًا",
          "إعادة تشغيل قاعدة البيانات مع التطبيق دائمًا",
          "فصل الحيوية الخفيفة بلا تبعيات عن الجاهزية الفاحصة لقاعدة البيانات: تُحجب الحركة دون قتل، وتعود تلقائيًا عند شفاء القاعدة",
        ],
        optionsEn: [
          "Delete all health checks",
          "One health check repeated faster",
          "Always restart the database with the application",
          "Separate light dependency-free liveness from database-checking readiness: traffic is withheld without killing, and returns automatically when the database heals",
        ],
        answer: 3,
        explanationAr:
          "إعادة تشغيل التطبيق لا تصلح قاعدة واقعة؛ الحيوية للعملية والجاهزية للحركة، وخلطهما يحوّل عطل تبعية إلى حلقة قتل ذاتية.",
        explanationEn:
          "Restarting the application does not fix a down database; liveness is for the process, readiness for traffic, and confusing them turns a dependency outage into a self-killing loop.",
      },
      {
        questionAr:
          "لماذا الصورة نفسها لكل البيئات مع إعدادات من متغيرات البيئة أفضل من بناء صورة خاصة لكل بيئة بإعدادات مضمّنة؟",
        questionEn:
          "Why is the same image for all environments with configuration from environment variables better than building a special image per environment with embedded configuration?",
        optionsAr: [
          "لأن ما اختُبر في بيئة الاختبار هو حرفيًا ما يُنشر للإنتاج، والأسرار لا تسكن الصورة وتدويرها بلا إعادة بناء",
          "لأن متغيرات البيئة أسرع قراءة من الملفات دائمًا",
          "لأن الصور الخاصة ممنوعة تقنيًا في `Docker`",
          "لأن الإعدادات المضمّنة لا تعمل في الإنتاج أبدًا",
        ],
        optionsEn: [
          "Because what was tested in staging is literally what ships to production, secrets never live in the image, and rotation needs no rebuild",
          "Because environment variables always read faster than files",
          "Because special images are technically forbidden in Docker",
          "Because embedded configuration never works in production",
        ],
        answer: 0,
        explanationAr:
          "بيئة تختلف بالبناء بيئة لم تُختبر فعلًا؛ وحدة الصورة تجعل الاختبار دليلًا صادقًا والأسرار خارج كل طبقة وتاريخ.",
        explanationEn:
          "An environment differing by build is an environment never actually tested; image unity makes testing honest evidence and keeps secrets outside every layer and history.",
      },
      {
        questionAr:
          "نشر رفع أخطاء الخادم إلى 8% وتضاعف زمن المئوي 99، ومعايير تراجع معلنة مسبقًا حدها 2% أخطاء. ما التصرف المهني؟",
        questionEn:
          "A deployment raised server errors to 8% and doubled 99th-percentile latency, with predeclared rollback criteria capped at 2% errors. What is the professional action?",
        optionsAr: [
          "الانتظار ساعات لعل الأرقام تتحسن وحدها",
          "إصلاح سريع مباشر في الإنتاج دون تراجع مهما كان",
          "تراجع فوري للصورة السابقة الموسومة لأن المعايير تحققت بلا نقاش، ثم تحقيق بلا لوم ينتهي باختبار تراجع وإصلاح خط",
          "إخفاء التنبيهات حتى ينتهي الدوام",
        ],
        optionsEn: [
          "Wait hours hoping numbers improve alone",
          "Quick fix directly in production without rollback whatever happens",
          "Immediate rollback to the previous tagged image because criteria are met without debate, then blameless investigation ending in a regression test and pipeline fix",
          "Silence alerts until the workday ends",
        ],
        answer: 2,
        explanationAr:
          "معايير سابقة وُضعت لحسم القرار تحت الضغط؛ التراجع يعيد الاستقرار أولًا، والتحقيق والاختبار يمنعان التكرار بعدها.",
        explanationEn:
          "Predeclared criteria exist to settle decisions under pressure; rollback restores stability first, investigation and testing prevent recurrence after.",
      },
    ],
  },
  {
    slug: "csharp-capstone-project",
    titleAr:
      "المشروع الختامي: خدمة `API` إنتاجية كاملة بـ`ASP.NET Core` و`EF Core` ومصادقة واختبارات و`Docker` بمعايير قبول وسلّم تقييم 100 نقطة",
    titleEn:
      "Capstone project: a complete production API service with ASP.NET Core, EF Core, authentication, tests, and Docker, with acceptance criteria and a 100-point rubric",
    summaryAr:
      "تتويج الوحدة والكورس كله: تبني خدمة `API` إنتاجية كاملة من الصفر إلى النشر، تجمع كل ما تعلمته في منظومة واحدة متماسكة لا تمارين متفرقة. المشروع منصة دورات مصغرة: واجهة `Minimal APIs` بمسارات مجمعة ونتائج مكتوبة الأنواع وتحقق و`ProblemDetails` ووثيقة `OpenAPI`، وطبقة `EF Core` بنموذج صريح وعلاقات وترحيلات مراجعة واستعلامات بلا `N+1`، ومصادقة `JWT` قصيرة العمر وتفويض سياسات وفلترة ملكية تغلق `BOLA` وأسرار خارج الشيفرة، واختبارات وحدة وتكامل تثبت العقود والأمن، وحاوية `Docker` متعددة المراحل وخط `CI/CD` وفحوص صحة ومراقبة. معايير القبول قابلة للقياس بأرقام واختبارات لا انطباعات، وسلّم التقييم 100 نقطة موزع صراحة على بنود معلنة قبل أن تبدأ، فتعرف أين تقف نقاطك وكيف تكسب كل نقطة. من يسلّم هذا المشروع بمعاييره يملك دليلًا عمليًا على جاهزية مهنية، لا شهادة حضور.",
    summaryEn:
      "The culmination of the unit and the whole course: you build a complete production API service from zero to deployment, gathering everything you learned into one coherent system, not scattered exercises. The project is a mini course platform: a minimal API with grouped routes, typed results, validation, ProblemDetails, and an OpenAPI document; an EF Core layer with explicit model, relationships, reviewed migrations, and N+1-free queries; short-lived JWT authentication, policy authorization, ownership filtering closing BOLA, and secrets outside code; unit and integration tests proving contracts and security; and a multi-stage Docker container, CI/CD pipeline, health checks, and monitoring. Acceptance criteria are measurable in numbers and tests, not impressions, and the grading rubric is 100 points explicitly distributed over declared items before you start, so you know where your points stand and how to earn each one. Whoever delivers this project to its criteria owns practical proof of professional readiness, not a certificate of attendance.",
    duration: "مشروع 10-14 ساعة",
    source:
      "https://learn.microsoft.com/en-us/aspnet/core/tutorials/first-web-api",
    prerequisitesAr: [
      "دروس الوحدة الستة كلها: واجهات وحقن تبعيات، و`EF Core`، ومصادقة وأمن، واختبار، وأداء، ونشر؛ المشروع يجمعها ولا يعيد شرحها.",
      "وحدتا `C#` السابقتان بثقة: أنواع وسجلات و`async` و`LINQ` ومعالجة أخطاء، فهي أدوات البناء اليومية للمشروع.",
      "بيئة كاملة: `.NET SDK 9` و`Docker` وقاعدة بيانات محلية أو حاوية ومستودع `Git` بخط تكامل يعمل.",
    ],
    prerequisitesEn: [
      "All six lessons of this unit: APIs and dependency injection, EF Core, authentication and security, testing, performance, and deployment; the project combines them without re-teaching.",
      "The two previous C# units confidently: types, records, async, LINQ, and error handling, as the project's daily building tools.",
      "A complete environment: .NET SDK 9, Docker, a local or container database, and a Git repository with a working integration pipeline.",
    ],
    objectivesAr: [
      "تصميم وبناء خدمة `API` كاملة بمعمارية طبقات نظيفة: واجهة ومنطق وبيانات منفصلة المسؤوليات قابلة للاختبار.",
      "تطبيق معايير قبول قابلة للقياس: عقود ورموز حالة وأمن وأداء واختبارات تثبت كل معيار برقم أو اختبار أخضر.",
      "تسليم مشروع منشور بحاوية وخط `CI/CD` وفحوص صحة ومراقبة، قابل للتراجع لنسخة موسومة معروفة.",
      "توثيق المشروع كمنتج: وثيقة `OpenAPI` وملف قراءة يشرح التشغيل والإعدادات والقرارات المعمارية.",
      "تقييم عملك ذاتيًا بسلّم 100 نقطة معلن البنود والأوزان قبل التسليم، وإصلاح فجواتك بترتيب النقاط والأثر.",
    ],
    objectivesEn: [
      "Design and build a complete API service with clean layered architecture: interface, logic, and data with separated testable responsibilities.",
      "Apply measurable acceptance criteria: contracts, status codes, security, performance, and tests proving each criterion with a number or green test.",
      "Deliver a deployed project with container, CI/CD pipeline, health checks, and monitoring, reversible to a known tagged version.",
      "Document the project as a product: an OpenAPI document and a readme explaining running, configuration, and architectural decisions.",
      "Self-assess your work with a declared 100-point rubric of items and weights before delivery, fixing gaps in order of points and impact.",
    ],
    explanationAr: [
      "المشروع **منصة دورات مصغرة إنتاجية**: مستخدمون يسجلون ويدخلون، ودورات تُنشأ وتُعرض وتُبحث مرقّمة، ودروس داخل دورات، وتسجيلات طلاب في دورات بدرجات، ولوحة إدارية بسيطة بإحصاءات. المعمارية طبقات نظيفة: نقاط نهاية `Minimal APIs` رقيقة تستقبل وتتحقق وتحوّل، وخدمات منطق تحمل قواعد العمل، و`DbContext` وحدة عمل بعلاقات صريحة وترحيلات مراجعة. كل قرار من دروس الوحدة يجد موضعه: حيوات خدمات مدروسة، و`DTO` عقود معلنة، وإسقاطات بلا `N+1`، و`JWT` قصير مع تحديث دوّار، وفلترة ملكية في كل استعلام كائن، وأسرار بيئة، واختبارات وحدة للمنطق وتكامل للعقود والأمن، وحاوية نحيلة وخط نشر وفحوص صحة. لا ميزة زائدة عن الحاجة ولا طبقة ناقصة عن الإنتاج.",
      "**معايير القبول قابلة للقياس** لا عبارات إنشائية: كل نقطة نهاية بعقد ورموز حالة مثبتة باختبار تكامل، ومدخل فاسد يرجع `400` بأخطاء حقول، وبلا رمز `401` وبصلاحية ناقصة `403` وكائن الغير لا يظهر أبدًا، وقائمة دورات مرقّمة باستعلام `SQL` واحد مثبت بسجل أو اختبار عدّ، وزمن استجابة مئوي 95 تحت حد معلن بحمل اختبار محدد، وخط تكامل أخضر يبني ويختبر ويفحص وينشر صورة موسومة، وفحصا حيوية وجاهزية يستجيبان بصواب عند إيقاف قاعدة البيانات وتشغيلها. معيار لا يُقاس لا يُقبل، وميزة بلا اختبار يثبتها ادعاء لا تسليم. اكتب معاييرك قبل شيفرتك وراجعها عند كل مرحلة، فهي عقدك مع نفسك قبل أن تكون عقد تقييم.",
      "**سلّم التقييم 100 نقطة** موزع صراحة هكذا: تصميم الواجهة وعقودها ونتائجها المكتوبة 15 نقطة، وطبقة البيانات وعلاقاتها وترحيلاتها واستعلاماتها 15 نقطة، والمصادقة والتفويض والأمن الشامل 20 نقطة، والتحقق ومعالجة الأخطاء ووثيقة `OpenAPI` 10 نقاط، والاختبارات وحدة وتكاملًا وتغطية منطق حرج 15 نقطة، والأداء المقاس وتجنب التخصيصات في المسارات الساخنة 5 نقاط، والحاوية وخط `CI/CD` وفحوص الصحة 10 نقاط، والتوثيق والمراقبة والسجلات المنظمة 10 نقاط. المجموع 100 بالضبط، وكل بند بمعايير فرعية في جدول الدرس. الأمن أعلى وزنًا لأنه أغلى فشل، والأداء أدناها لأنه يُقاس ويُحسَّن بعد سلامة البناء لا قبلها. قيّم نفسك بصدق قبل التسليم: نقطة لا تستطيع إثباتها باختبار أو رقم أو تشغيل فعلي نقطة لم تكسبها بعد.",
      "خطة التنفيذ مراحل صغيرة منشورة تباعًا لا انفجارًا أخيرًا: هيكل ومشروع وخط تكامل أخضر أولًا، ثم نموذج بيانات وترحيل وبذور، ثم نقاط قراءة بعقود واختبارات، ثم كتابة وتحقق، ثم مصادقة وتفويض وملكية، ثم اختبارات أمن وتكامل شاملة، ثم حاوية وفحوص ومراقبة، ثم قياس أداء وتحسين مثبت، ثم توثيق وتقييم ذاتي بالسلّم وإصلاح فجوات. كل مرحلة تنتهي بشيء يعمل ومختبر ومنشور، فلا تتراكم مخاطر تكتشف في الليلة الأخيرة. ووثّق قراراتك المعمارية باختصار أثناء البناء: لماذا هذه الحياة، ولماذا هذا سلوك الحذف، ولماذا هذا الحد للأداء؛ وثيقة قرارات قصيرة تميز مهندسًا يفهم من منفّذ ينسخ، وهي جزء من نقاط التوثيق لا ترف بعد التسليم.",
    ],
    explanationEn: [
      "The project is a **production mini course platform**: users register and sign in, courses are created, listed, and searched with paging, lessons live inside courses, student enrollments carry grades, and a simple admin view shows statistics. Architecture is clean layers: thin minimal API endpoints receiving, validating, and converting; logic services carrying business rules; and a DbContext unit of work with explicit relationships and reviewed migrations. Every unit decision finds its place: deliberate service lifetimes, declared DTO contracts, N+1-free projections, short JWT with rotating refresh, ownership filtering in every object query, environment secrets, unit tests for logic and integration for contracts and security, a lean container, deployment pipeline, and health checks. No feature beyond need and no layer short of production.",
      "**Acceptance criteria are measurable**, not essay phrases: every endpoint with contract and status codes proven by an integration test, invalid input returning 400 with field errors, no token 401, missing permission 403, others' objects never appearing, a paged course list in one SQL query proven by log or count test, 95th-percentile response time under a declared limit at a specified test load, a green integration pipeline building, testing, scanning, and deploying a tagged image, and liveness and readiness checks responding correctly when the database stops and starts. An unmeasurable criterion is not accepted, and a feature without a proving test is a claim, not a delivery. Write your criteria before your code and review them at each stage; they are your contract with yourself before being a grading contract.",
      "The **100-point rubric** is explicitly distributed as follows: API design, contracts, and typed results 15 points; data layer, relationships, migrations, and queries 15 points; authentication, authorization, and comprehensive security 20 points; validation, error handling, and the OpenAPI document 10 points; tests, unit and integration, with critical-logic coverage 15 points; measured performance and allocation avoidance on hot paths 5 points; container, CI/CD pipeline, and health checks 10 points; documentation, monitoring, and structured logs 10 points. The total is exactly 100, each item with sub-criteria in the lesson table. Security weighs most because it is the costliest failure, performance least because it is measured and improved after construction soundness, not before. Assess yourself honestly before delivery: a point you cannot prove with a test, a number, or actual running is a point not yet earned.",
      "The execution plan is small stages deployed successively, not a final explosion: skeleton, project, and green integration pipeline first; then data model, migration, and seeds; then read endpoints with contracts and tests; then writing and validation; then authentication, authorization, and ownership; then comprehensive security and integration tests; then container, checks, and monitoring; then performance measurement and proven optimization; then documentation, rubric self-assessment, and gap fixing. Each stage ends with something working, tested, and deployed, so risks never accumulate to be discovered on the last night. Document your architectural decisions briefly while building: why this lifetime, why this delete behavior, why this performance limit; a short decisions document distinguishes an engineer who understands from an implementer who copies, and it is part of the documentation points, not a luxury after delivery.",
    ],
    sections: [
      {
        title: {
          ar: "هيكل المشروع ومعايير القبول: عقد قياس قبل أول سطر",
          en: "Project structure and acceptance criteria: a measurement contract before the first line",
        },
        paragraphs: {
          ar: [
            "ابدأ بالهيكل والخط الأخضر قبل الميزات: مشاريع واجهة واختبار، وخط تكامل يبني ويختبر عند كل دفع، وحاوية تعمل بفحص صحة، فكل ميزة لاحقة تدخل منظومة تثبت سلامتها فورًا. ثم اكتب معايير قبولك قائمة قابلة للتحقق بندًا بندًا وعلّقها مرجعًا يوميًا؛ معيار مثل «قائمة الدورات مرقّمة باستعلام واحد وزمن مئوي 95 تحت 200 مللي ثانية بحمل 50 طلبًا متزامنًا» قابل للحسم، بينما «أداء جيد» رأي لا يُسلَّم. الهيكل النظيف بطبقات منفصلة يجعل كل معيار قابلًا للاختبار في مستواه الصحيح.",
            "ونطاق المشروع مقصود الحجم: كبير بما يكفي ليلمس كل دروس الوحدة بعمق، وصغير بما يكفي ليُنهى بجودة في ساعات المشروع المعلنة. مقاومة إضافة ميزات لامعة خارج المعايير مهارة مهنية: كل ميزة زائدة سطح اختبار وأمن وصيانة يسرق نقاط بنود أساسية. أنجز النواة بمعاييرها كاملة أولًا، ثم وسّع إن بقي وقت بعد تقييم ذاتي أخضر، فمشروع مكتمل صغير يتفوق تقييمًا ومهنيًا على مشروع ضخم نصف مكسور.",
          ],
          en: [
            "Start with structure and a green pipeline before features: API and test projects, an integration pipeline building and testing at every push, and a container running with a health check, so every later feature enters a system proving its soundness immediately. Then write your acceptance criteria as a checkable item-by-item list and keep it as a daily reference; a criterion like 'course list paged in one query with 95th-percentile time under 200 ms at 50 concurrent requests' is decidable, while 'good performance' is an opinion that cannot be delivered. Clean layered structure makes each criterion testable at its correct level.",
            "Project scope is deliberately sized: large enough to touch every unit lesson in depth, small enough to finish with quality in the declared project hours. Resisting shiny features outside the criteria is a professional skill: every extra feature is test, security, and maintenance surface stealing points from core items. Complete the core to its criteria first, then expand if time remains after a green self-assessment, because a small complete project beats a huge half-broken one in grading and professionally.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `// Capstone structure (solution layout):
//   src/Api/            Minimal APIs, middleware, Program.cs
//   src/Api/Data/       DbContext, entities, Fluent configuration
//   src/Api/Services/   business logic, injected interfaces
//   src/Api/Contracts/  DTO records (the public API contract)
//   tests/Api.Tests/    xUnit unit + WebApplicationFactory integration
//   Dockerfile          multi-stage, non-root, pinned base
//   .github/workflows/  CI: build, test, scan; CD: tagged deploy
//
// Acceptance criteria (measurable, written before code):
// [ ] Every endpoint contract + status codes proven by integration test
// [ ] Invalid body -> 400 ProblemDetails with field errors
// [ ] No token -> 401; missing permission -> 403; others' objects hidden
// [ ] Course list paged, ONE SQL query, p95 < 200 ms at 50 concurrent
// [ ] Migrations reviewed; deleting course with enrollments restricted
// [ ] Secrets from environment only; startup fails loudly when missing
// [ ] CI green: build + tests + vulnerability scan on every push
// [ ] Docker image non-root, tagged by commit SHA, rollback proven
// [ ] /health/live and /health/ready correct with database down/up
// [ ] Structured logs with trace ids; OpenAPI document generated
//
// Program.cs skeleton wiring the whole unit together:
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(
        builder.Configuration.GetConnectionString("Default")));
builder.Services.AddScoped<CourseService>();
builder.Services.AddSingleton<IClock, SystemClock>();
builder.Services.AddProblemDetails();
builder.Services.AddOpenApi();
builder.Services.AddHealthChecks()
    .AddDbContextCheck<AppDbContext>("database", tags: ["ready"]);
// Authentication (JWT), authorization policies, CORS allow-list,
// and rate limiting registered here exactly as lesson 17 taught.

var app = builder.Build();
app.UseExceptionHandler();
app.UseHttpsRedirection();
app.UseAuthentication();
app.UseAuthorization();
app.MapOpenApi();
app.MapHealthChecks("/health/live",
    new HealthCheckOptions { Predicate = _ => false });
app.MapHealthChecks("/health/ready",
    new HealthCheckOptions { Predicate = c => c.Tags.Contains("ready") });
// Course, lesson, enrollment, and admin endpoint groups mapped here.
app.Run();`,
          explanation: {
            ar: "هيكل طبقات نظيف ومعايير قبول قابلة للحسم مكتوبة قبل الشيفرة، وهيكل إقلاع يجمع قطع الوحدة كلها في منظومة واحدة.",
            en: "Clean layered structure and decidable acceptance criteria written before code, with a startup skeleton gathering all the unit's pieces into one system.",
          },
          expectedOutput:
            "Skeleton builds, pipeline is green, container answers health checks, and every acceptance criterion is a checkbox provable by test or number.",
        },
        table: {
          title: {
            ar: "جدول قرار: ترتيب مراحل المشروع ودليل خروج كل مرحلة",
            en: "Decision table: project stage order and each stage's exit proof",
          },
          headers: {
            ar: ["المرحلة", "ما يُبنى", "دليل الخروج", "خطأ تخطيها"],
            en: ["Stage", "What is built", "Exit proof", "Cost of skipping it"],
          },
          rows: [
            {
              cellsAr: [
                "الهيكل والخط",
                "مشاريع وخط تكامل وحاوية وفحص صحة",
                "خط أخضر ونقطة صحة حية",
                "أعطال تكامل تنفجر ليلة التسليم",
              ],
              cellsEn: [
                "Skeleton and pipeline",
                "Projects, CI pipeline, container, health check",
                "Green pipeline and live health endpoint",
                "Integration faults exploding on delivery night",
              ],
            },
            {
              cellsAr: [
                "البيانات والقراءة",
                "نموذج صريح وترحيل وبذور ونقاط قراءة بعقود",
                "SQL مراجع واختبارات عقود خضراء",
                "عقود تتغير بعد بناء الواجهة عليها",
              ],
              cellsEn: [
                "Data and reading",
                "Explicit model, migration, seeds, contract read endpoints",
                "Reviewed SQL and green contract tests",
                "Contracts changing after the interface builds on them",
              ],
            },
            {
              cellsAr: [
                "الكتابة والأمن",
                "تحقق ومصادقة وتفويض وفلترة ملكية",
                "اختبارات 400 و401 و403 وBOLA ناجحة",
                "ثغرات تُركَّب أخيرًا على بناء لم يُصمم لها",
              ],
              cellsEn: [
                "Writing and security",
                "Validation, authentication, authorization, ownership filtering",
                "Passing 400, 401, 403, and BOLA tests",
                "Vulnerabilities bolted last onto an undesigned construction",
              ],
            },
            {
              cellsAr: [
                "النشر والمراقبة",
                "صورة موسومة ونشر تدريجي وسجلات منظمة",
                "تراجع مجرّب وسجل منظم فعلي",
                "نشر أول مرعب بلا تراجع معروف",
              ],
              cellsEn: [
                "Deployment and monitoring",
                "Tagged image, gradual deployment, structured logs",
                "Tested rollback and actual structured log",
                "A terrifying first deployment with no known rollback",
              ],
            },
            {
              cellsAr: [
                "الأداء والتسليم",
                "قياس وتحسين مثبت وتوثيق وتقييم ذاتي",
                "أرقام قبل وبعد وجدول نقاط بأدلة",
                "ادعاءات بلا دليل ونقاط تُفقد صامتًا",
              ],
              cellsEn: [
                "Performance and delivery",
                "Measurement, proven optimization, documentation, self-assessment",
                "Before-and-after numbers and evidence points table",
                "Claims without proof and silently lost points",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: معيار لا يُقاس لا يُسلَّم",
            en: "Note: an unmeasurable criterion cannot be delivered",
          },
          body: {
            ar: "حوّل كل وعد في مشروعك إلى اختبار أخضر أو رقم مُقاس أو تشغيل فعلي يراه المقيّم؛ ما لا دليل عليه نقطة لم تُكسب مهما بدت الشيفرة جميلة.",
            en: "Turn every promise in your project into a green test, a measured number, or actual running the grader can see; what has no proof is a point unearned however beautiful the code looks.",
          },
        },
      },
      {
        title: {
          ar: "سلّم التقييم 100 نقطة: بنود وأوزان ومعايير فرعية معلنة",
          en: "The 100-point rubric: declared items, weights, and sub-criteria",
        },
        paragraphs: {
          ar: [
            "السلّم عقد عدالة قبل أن يكون أداة درجات: تعرف قبل البدء أين النقاط وكيف تُكسب، فتوزع جهدك على الأوزان لا على ذوقك. الأمن عشرون نقطة لأنه فشل لا يُعوَّض بميزات، والواجهة والبيانات والاختبارات خمس عشرة لكل منها لأنها قلب الخدمة ودليلها، والتحقق والنشر والتوثيق عشر لكل منها لأنها ما يجعل الخدمة منتجًا، والأداء خمس لأنه تحسين مقاس بعد سلامة البناء. اقرأ الجدول بندًا بندًا وحوّل كل معيار فرعي إلى اختبار أو رقم في قائمة قبولك، فيصبح تقييمك الذاتي حسابًا لا انطباعًا.",
            "واستخدم السلّم أداة إدارة وقت أثناء البناء لا مفاجأة أخيرة: بعد كل مرحلة قيّم بنودها المنجزة بصدق، ورتّب الفجوات بنقاطها مقسومة على جهد إصلاحها، واهجم الأعلى عائدًا أولًا. بند أمني ناقص بعشر نقاط يسبق تجميل واجهة بنقطتين مهما كان التجميل ممتعًا. وفي التسليم أرفق تقييمك الذاتي بجدول نقاط وأدلة: اختبار كذا يثبت بند كذا، ورقم كذا يثبت معيار كذا؛ مقيّم يرى أدلتك يمنح نقاطك بثقة، ومهندس يعرف أين يقف بالضبط جاهز لسوق العمل.",
          ],
          en: [
            "The rubric is a fairness contract before being a grading tool: you know before starting where points are and how they are earned, so you distribute effort by weights, not taste. Security is twenty points because its failure is not compensated by features; API, data, and tests fifteen each because they are the service's heart and its proof; validation, deployment, and documentation ten each because they make the service a product; performance five because it is measured improvement after construction soundness. Read the table item by item and turn each sub-criterion into a test or number on your acceptance list, making self-assessment arithmetic, not impression.",
            "Use the rubric as a time-management tool during building, not a final surprise: after each stage honestly score its completed items, rank gaps by points divided by fixing effort, and attack the highest return first. A missing ten-point security item precedes two-point interface polish however enjoyable the polish is. At delivery attach your self-assessment as a points-and-evidence table: this test proves this item, this number proves this criterion; a grader seeing your evidence awards points confidently, and an engineer knowing exactly where they stand is ready for the job market.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `// Self-assessment ledger: score only what you can prove.
// Item                                   Max   Proof required
// -------------------------------------  ---   --------------------------
// API design, contracts, typed results    15   integration tests green
// Data layer, relations, migrations       15   reviewed SQL, no N+1 log
// Auth, authorization, security           20   401/403/BOLA tests pass
// Validation, errors, OpenAPI             10   400 field-error tests
// Tests unit+integration, coverage        15   pipeline report + break test
// Measured performance                    5    before/after numbers
// Container, CI/CD, health checks         10   deployed tagged image
// Documentation, monitoring, logs         10   readme + structured log
// -------------------------------------  ---
// TOTAL                                  100   exactly, by construction

public sealed record RubricItem(string Name, int MaxPoints, string Proof);

public static class CapstoneRubric
{
    public static readonly RubricItem[] Items =
    [
        new("API design and contracts", 15, "integration tests"),
        new("Data layer and migrations", 15, "reviewed SQL, query count"),
        new("Authentication and security", 20, "401/403/BOLA tests"),
        new("Validation, errors, OpenAPI", 10, "400 field-error tests"),
        new("Tests and meaningful coverage", 15, "pipeline + break test"),
        new("Measured performance", 5, "before/after benchmark"),
        new("Container, CI/CD, health", 10, "tagged deployed image"),
        new("Documentation and monitoring", 10, "readme, structured logs"),
    ];

    public static int TotalMax => Items.Sum(i => i.MaxPoints); // 100
}`,
          explanation: {
            ar: "سلّم معلن البنود والأوزان والأدلة المطلوبة مجموعه 100 بالضبط، يحوّل التقييم الذاتي حسابًا مثبتًا لا انطباعًا ذاتيًا.",
            en: "A rubric with declared items, weights, and required proof totaling exactly 100, turning self-assessment into proven arithmetic, not subjective impression.",
          },
          expectedOutput:
            "Rubric total computes to exactly 100; each item's proof is a test, number, or running artifact the grader can verify.",
        },
        table: {
          title: {
            ar: "سلّم تقييم المشروع الختامي: 100 نقطة موزعة صراحة",
            en: "Capstone grading rubric: 100 points explicitly distributed",
          },
          headers: {
            ar: ["البند", "النقاط", "معايير كسبها", "دليل الإثبات"],
            en: ["Item", "Points", "Criteria to earn them", "Proof evidence"],
          },
          rows: [
            {
              cellsAr: [
                "تصميم الواجهة وعقودها",
                "15",
                "مسارات مجمعة ونتائج مكتوبة و`DTO` معلن ورموز حالة دلالية صحيحة وحيوات خدمات مدروسة",
                "اختبارات تكامل عقود خضراء لكل نقطة نهاية",
              ],
              cellsEn: [
                "API design and contracts",
                "15",
                "Grouped routes, typed results, declared DTOs, semantically correct status codes, deliberate service lifetimes",
                "Green contract integration tests for every endpoint",
              ],
            },
            {
              cellsAr: [
                "طبقة البيانات و`EF Core`",
                "15",
                "نموذج `Fluent` صريح وعلاقات وسلوك حذف مدروس وترحيلات مراجعة واستعلامات إسقاط بلا `N+1`",
                "SQL ترحيل مراجع وسجل استعلامات بعدّ مثبت",
              ],
              cellsEn: [
                "Data layer and EF Core",
                "15",
                "Explicit Fluent model, relationships, deliberate delete behavior, reviewed migrations, projection queries without N+1",
                "Reviewed migration SQL and query log with proven count",
              ],
            },
            {
              cellsAr: [
                "المصادقة والتفويض والأمن",
                "20",
                "`JWT` قصير وتحديث دوّار وسياسات وفلترة ملكية وأسرار بيئة و`CORS` مسمى و`HTTPS` وتحديد معدل",
                "اختبارات `401` و`403` و`BOLA` ناجحة وفشل إقلاع بلا سر",
              ],
              cellsEn: [
                "Authentication, authorization, security",
                "20",
                "Short JWT, rotating refresh, policies, ownership filtering, environment secrets, named CORS, HTTPS, rate limiting",
                "Passing 401, 403, and BOLA tests and loud startup failure without secret",
              ],
            },
            {
              cellsAr: [
                "التحقق والأخطاء و`OpenAPI`",
                "10",
                "تحقق خادمي عند الباب و`ProblemDetails` بأخطاء حقول ولا تسريب استثناءات ووثيقة مولدة دقيقة",
                "اختبارات `400` حقول ووثيقة `OpenAPI` منشورة",
              ],
              cellsEn: [
                "Validation, errors, OpenAPI",
                "10",
                "Server validation at the door, ProblemDetails with field errors, no exception leakage, accurate generated document",
                "400 field-error tests and published OpenAPI document",
              ],
            },
            {
              cellsAr: [
                "الاختبارات والتغطية ذات المعنى",
                "15",
                "وحدات `AAA` بحدود وتكامل عقود وأمن وبيانات معزولة حتمية وتغطية منطق حرج مثبتة بكسر متعمد",
                "تقرير خط أخضر واختبار كسر يحوّل الأحمر فعلًا",
              ],
              cellsEn: [
                "Tests and meaningful coverage",
                "15",
                "AAA units with boundaries, contract and security integration, isolated deterministic data, critical-logic coverage proven by deliberate breakage",
                "Green pipeline report and a break test actually turning red",
              ],
            },
            {
              cellsAr: [
                "الأداء المقاس",
                "5",
                "عنق زجاجة محدد بملف تعريفي وتحسين مثبت قبل وبعد وتجنب تخصيص في مسار ساخن واحد على الأقل",
                "أرقام قياس قبل وبعد وتقرير تخصيصات",
              ],
              cellsEn: [
                "Measured performance",
                "5",
                "Bottleneck located by profiling, optimization proven before and after, allocation avoidance on at least one hot path",
                "Before-and-after measurement numbers and allocation report",
              ],
            },
            {
              cellsAr: [
                "الحاوية و`CI/CD` والصحة",
                "10",
                "صورة متعددة المراحل غير جذرية موسومة وخط بناء واختبار وفحص ونشر تدريجي وفحصا حيوية وجاهزية وتراجع مثبت",
                "صورة منشورة موسومة وتراجع مجرّب موثق",
              ],
              cellsEn: [
                "Container, CI/CD, health",
                "10",
                "Multi-stage non-root tagged image, build-test-scan pipeline, gradual deployment, liveness and readiness checks, proven rollback",
                "Deployed tagged image and documented tested rollback",
              ],
            },
            {
              cellsAr: [
                "التوثيق والمراقبة",
                "10",
                "ملف قراءة تشغيل وإعدادات وقرارات معمارية وسجلات منظمة بمعرفات تتبع وتنبيه أعراض مستخدم",
                "وثائق مقروءة وسجل منظم فعلي من تشغيل حقيقي",
              ],
              cellsEn: [
                "Documentation and monitoring",
                "10",
                "Readme with running, configuration, architectural decisions, structured logs with trace ids, user-symptom alerting",
                "Readable documentation and actual structured log from real running",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نقطة بلا دليل نقطة لم تُكسب",
            en: "Warning: a point without proof is a point unearned",
          },
          body: {
            ar: "قيّم نفسك بصدق المقيّم لا بحماس الباني: كل بند يحتاج اختبارًا أخضر أو رقمًا مقاسًا أو تشغيلًا يراه غيرك، وإلا فهو فجوة تصلحها قبل التسليم لا ادعاء تدافع عنه بعده.",
            en: "Assess yourself with a grader's honesty, not a builder's enthusiasm: every item needs a green test, a measured number, or running others can see, otherwise it is a gap to fix before delivery, not a claim to defend after.",
          },
        },
      },
      {
        title: {
          ar: "خطة التنفيذ والتسليم: مراحل منشورة تباعًا وتقييم ذاتي أخير",
          en: "Execution and delivery plan: successively deployed stages and final self-assessment",
        },
        paragraphs: {
          ar: [
            "نفّذ بمراحل قصيرة كل منها تنتهي بمنشور يعمل: هيكل وخط أخضر، فنموذج وترحيل وبذور، فقراءة بعقود، فكتابة وتحقق، فمصادقة وملكية، فاختبارات شاملة، فحاوية ومراقبة، فأداء مقاس، فتوثيق وتقييم. لا تبدأ مرحلة قبل إغلاق معايير سابقتها باختبار أو رقم، فالديون المتراكمة في مشروع ختامي تنفجر في التسليم. واحتفظ بسجل قرارات وفجوات محدّث: ما أُنجز بدليله، وما بقي بنقاطه وجهده، فإدارة المشروع نفسها مهارة تُقيَّم ضمنيًا في جودة التسليم.",
            "والتسليم حزمة أدلة لا رابط شيفرة فقط: مستودع بخط أخضر، وصورة منشورة موسومة تعمل، ووثيقة `OpenAPI` حية، وملف قراءة يشغّل المشروع من الصفر بخطوات مجربة، وجدول تقييم ذاتي بالنقاط والأدلة، وسجل قرارات معمارية قصير. جرّب تشغيل مشروعك من نسخة نظيفة كأنك مقيّم غريب: أي خطوة تحتاج معرفة سرية من رأسك فجوة توثيق تخسر نقاطًا. مشروع يُسلَّم هكذا قطعة محفظة مهنية تفتح أبواب مقابلات، لا واجب يُنسى بعد الدرجة.",
          ],
          en: [
            "Execute in short stages each ending deployed and working: skeleton and green pipeline, then model, migration, and seeds, then reading with contracts, then writing and validation, then authentication and ownership, then comprehensive tests, then container and monitoring, then measured performance, then documentation and assessment. Never start a stage before closing its predecessor's criteria with a test or number, because accumulated debt in a capstone explodes at delivery. Keep an updated decisions and gaps log: what is done with its proof, what remains with its points and effort; project management itself is a skill implicitly graded in delivery quality.",
            "Delivery is an evidence bundle, not just a code link: a repository with green pipeline, a deployed tagged image running, a live OpenAPI document, a readme running the project from zero in tested steps, a self-assessment table with points and proof, and a short architectural decisions log. Try running your project from a clean copy as a stranger grader: any step needing secret knowledge from your head is a documentation gap losing points. A project delivered this way is a professional portfolio piece opening interview doors, not homework forgotten after the grade.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `// Delivery checklist (every box needs proof, not intention):
// [ ] Repository: green CI on main, no secrets in history
// [ ] Deployed tagged image running, rollback tested once
// [ ] Live OpenAPI document matching actual contracts
// [ ] README: run-from-zero steps tested on a clean clone,
//     configuration table (env vars, no real secret values),
//     architectural decisions with reasons
// [ ] Self-assessment table: item, points claimed, proof link
//     (test name / benchmark number / running URL / log sample)
// [ ] Acceptance criteria list: every box checked with evidence
//
// Stage plan with exit proof per stage:
// 1 Skeleton + pipeline      -> green CI, health endpoint live
// 2 Model + migration        -> reviewed SQL, seeded database
// 3 Read endpoints           -> contract integration tests green
// 4 Write + validation       -> 400 field-error tests green
// 5 Auth + ownership         -> 401/403/BOLA tests green
// 6 Full test suite          -> break-test turns red, coverage read
// 7 Container + monitoring   -> tagged image, structured logs seen
// 8 Performance              -> before/after numbers documented
// 9 Docs + self-assessment   -> clean-clone run succeeds, rubric scored
//
// Rule: no stage starts before the previous stage's proof exists.`,
          explanation: {
            ar: "تسليم حزمة أدلة بمراحل لكل منها دليل خروج، فلا ديون متراكمة تنفجر أخيرًا ولا نقاط تُدّعى بلا إثبات يراه المقيّم.",
            en: "Delivery as an evidence bundle with exit proof per stage, so no accumulated debt explodes at the end and no points are claimed without proof a grader can see.",
          },
          expectedOutput:
            "Clean-clone run from README succeeds, pipeline green, deployed image healthy, and self-assessment table maps every claimed point to verifiable proof.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سلّم كمهندس يعرض منتجًا لا طالبًا يسلّم واجبًا",
            en: "Tip: deliver as an engineer presenting a product, not a student submitting homework",
          },
          body: {
            ar: "رابط يعمل وأدلة مرتبة وقرارات مبررة وتقييم ذاتي صادق يحوّل المشروع قطعة محفظة تفتح مقابلات؛ شيفرة وحدها بلا أدلة نصف القصة فقط.",
            en: "A working link, organized evidence, justified decisions, and honest self-assessment turn the project into a portfolio piece opening interviews; code alone without evidence is only half the story.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: بناء كل شيء ثم اختبار ونشر في النهاية",
          en: "Pitfall: building everything, then testing and deploying at the end",
        },
        body: {
          ar: "تكامل مؤجل يكتشف أعطال طبقات كاملة ليلة التسليم حين لا وقت لإصلاحها. مراحل صغيرة منشورة مختبرة تباعًا تجعل كل عطل صغيرًا مبكرًا رخيص الإصلاح.",
          en: "Deferred integration discovers whole-layer faults on delivery night with no time to fix them. Small successively deployed tested stages make every fault small, early, and cheap to fix.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: ميزات لامعة تسرق نقاط البنود الأساسية",
          en: "Pitfall: shiny features stealing core-item points",
        },
        body: {
          ar: "كل ميزة خارج المعايير سطح أمن واختبار وصيانة يستهلك وقت بنود بثقل عشرين نقطة. أنجز النواة بمعاييرها كاملة وقيّم ذاتيًا أخضر قبل أي توسع اختياري.",
          en: "Every feature outside the criteria is security, test, and maintenance surface consuming time from twenty-point items. Complete the core to its criteria and self-assess green before any optional expansion.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: تأجيل الأمن لما بعد اكتمال الميزات",
          en: "Security pitfall: postponing security until after features complete",
        },
        body: {
          ar: "مصادقة وملكية وأسرار تُركَّب أخيرًا على بناء لم يُصمم لها فتتسرب ثغرات `BOLA` وأسرار شيفرة. الأمن أعلى بنود السلّم وزنًا ويُبنى مع كل مرحلة لا بعدها.",
          en: "Authentication, ownership, and secrets bolted last onto a construction not designed for them leak BOLA flaws and code secrets. Security is the rubric's heaviest item and is built with every stage, not after.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تنفيذ المشروع الختامي بمراحله التسع",
          en: "Exercise 1: execute the capstone project in its nine stages",
        },
        prompt: {
          ar: "نفّذ منصة الدورات المصغرة كاملة بمراحل الدرس التسع، كل مرحلة بدليل خروج مثبت، وسلّم حزمة الأدلة: مستودع أخضر وصورة منشورة موسومة ووثيقة `OpenAPI` وملف قراءة وتقييم ذاتي بالسلّم.",
          en: "Execute the complete mini course platform in the lesson's nine stages, each with proven exit evidence, and deliver the evidence bundle: green repository, deployed tagged image, OpenAPI document, readme, and rubric self-assessment.",
        },
        requirements: {
          ar: [
            "كل معيار قبول مثبت باختبار أخضر أو رقم مقاس أو تشغيل فعلي، لا ادعاء بلا دليل.",
            "أمن كامل: `JWT` قصير وتحديث دوّار وسياسات وفلترة ملكية وأسرار بيئة واختبارات `401` و`403` و`BOLA`.",
            "نشر حقيقي بصورة موسومة وفحصي صحة وتراجع مجرّب وخط تكامل أخضر على الفرع الرئيسي.",
          ],
          en: [
            "Every acceptance criterion proven by a green test, measured number, or actual running, no claim without proof.",
            "Complete security: short JWT, rotating refresh, policies, ownership filtering, environment secrets, and 401/403/BOLA tests.",
            "Real deployment with tagged image, both health checks, tested rollback, and green integration pipeline on the main branch.",
          ],
        },
        hint: {
          ar: "ابدأ بالهيكل والخط الأخضر وعلّق معايير القبول والسلّم أمامك؛ كل مرحلة تغلق بدليل قبل أن تبدأ التالية.",
          en: "Start with skeleton and green pipeline and keep acceptance criteria and rubric in front of you; each stage closes with proof before the next begins.",
        },
        solution: {
          language: "csharp",
          code: `// Capstone execution map: each stage closes with proof.
// Stage 1 Skeleton: solution + CI + health endpoint -> green pipeline
// Stage 2 Data: entities, Fluent model, reviewed migration, seeds
// Stage 3 Reads: course list/detail, lessons -> contract tests
// Stage 4 Writes: create/update + validation -> 400 field tests
// Stage 5 Auth: JWT + refresh rotation + policies + ownership
//               -> 401/403/BOLA tests green, secrets from env
// Stage 6 Tests: unit boundaries + integration + break-test red
// Stage 7 Deploy: multi-stage Docker, tagged image, health checks,
//               structured logs, rollback practiced once
// Stage 8 Performance: profile, fix top bottleneck, before/after
// Stage 9 Deliver: README clean-clone run, OpenAPI live,
//               self-assessment table with proof per point
//
// Core endpoint groups (thin endpoints, logic in services):
//   /api/auth        register, login, refresh (rate limited)
//   /api/courses     list (paged, projected), detail, create, update
//   /api/courses/{id}/lessons   nested lessons, ownership checked
//   /api/my-enrollments         owner-filtered, BOLA closed
//   /api/admin       statistics, AdminOnly policy
//   /health/live, /health/ready, /openapi
//
// Example thin endpoint delegating to a scoped service:
app.MapGet("/api/courses", async (
    int page, int size, CourseService service, CancellationToken ct) =>
{
    var result = await service.ListAsync(
        Math.Max(page, 1), Math.Clamp(size, 1, 100), ct);
    return TypedResults.Ok(result);   // projected DTOs, one SQL query
}).WithSummary("List courses, paged").WithTags("Courses");`,
          explanation: {
            ar: "خريطة تنفيذ بمراحل مغلقة الأدلة ونقاط نهاية رقيقة تفوض منطقًا مختبرًا، فيتراكم مشروع إنتاجي مثبت طبقة فوق طبقة.",
            en: "An execution map of proof-closed stages and thin endpoints delegating to tested logic, accumulating a proven production project layer upon layer.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تقييم ذاتي بالسلّم وإصلاح الفجوات بالأولوية",
          en: "Exercise 2: rubric self-assessment and gap fixing by priority",
        },
        prompt: {
          ar: "قيّم مشروعك بسلّم المئة نقطة بندًا بندًا مع دليل كل نقطة، ورتّب الفجوات بنقاطها على جهد إصلاحها، وأصلح الأعلى عائدًا، ثم أعد التقييم ووثّق الفرق قبل وبعد.",
          en: "Assess your project with the 100-point rubric item by item with proof for each point, rank gaps by points over fixing effort, fix the highest return, then re-assess and document the before-and-after difference.",
        },
        requirements: {
          ar: [
            "جدول نقاط لكل بند بدليل قابل للتحقق: اختبار أو رقم أو تشغيل فعلي.",
            "ترتيب فجوات بعائد النقاط على الجهد، والأمن أولًا عند التساوي لثقل فشله.",
            "إعادة تقييم بعد الإصلاح بفرق موثق، ولا نقطة تُدّعى بلا دليل جديد.",
          ],
          en: [
            "A points table per item with verifiable proof: test, number, or actual running.",
            "Gaps ranked by point return over effort, security first on ties for its failure weight.",
            "Re-assessment after fixing with documented difference, and no point claimed without new proof.",
          ],
        },
        hint: {
          ar: "كن مقيّمًا غريبًا قاسيًا: ما لا تراه بعينك في اختبار أو رقم أو تشغيل فهو صفر حتى تثبته.",
          en: "Be a harsh stranger grader: what you cannot see in a test, number, or running is zero until you prove it.",
        },
        solution: {
          language: "csharp",
          code: `// Self-assessment example (replace with YOUR proven scores):
// Item                              Max  Claimed  Proof
// API design and contracts           15     14    contract tests green
// Data layer and migrations          15     13    reviewed SQL, 1-query log
// Authentication and security        20     16    401/403/BOLA tests pass
// Validation, errors, OpenAPI        10      9    400 field tests, live doc
// Tests and meaningful coverage      15     12    pipeline, break-test red
// Measured performance                5      3    p95 before/after numbers
// Container, CI/CD, health           10      9    tagged image, rollback done
// Documentation and monitoring       10      8    README clean run, logs
// TOTAL                             100     84
//
// Gap ranking by points-per-effort (security first on ties):
// 1. Refresh-token rotation missing        +3 pts, half day  -> fix first
// 2. Enrollment N+1 in admin stats         +2 pts, one hour  -> fix second
// 3. README configuration table incomplete +1 pt,  30 min    -> fix third
// 4. Extra shiny feature (not in rubric)   +0 pts, two days  -> skip
//
// After fixes: re-score only with NEW proof (tests/numbers/running).
// Documented delta: 84 -> 90, each gained point tied to evidence.`,
          explanation: {
            ar: "تقييم صادق بأدلة وترتيب فجوات بالعائد حوّل الوقت المتبقي إلى نقاط حقيقية، وتوسع بلا نقاط رُفض بوعي مهني.",
            en: "Honest evidence-based assessment and return-ranked gaps turned remaining time into real points, and expansion without points was consciously refused with professional awareness.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المشروع الختامي منظومة إنتاجية واحدة تجمع الوحدة كلها: واجهة وبيانات وأمن واختبارات ونشر بمعايير قبول قابلة للقياس.",
      "سلّم 100 نقطة معلن: أمن 20، وواجهة وبيانات واختبارات 15 لكل منها، وتحقق ونشر وتوثيق 10 لكل منها، وأداء مقاس 5.",
      "كل نقطة بدليل اختبار أو رقم أو تشغيل فعلي؛ ما لا دليل عليه فجوة تُصلح قبل التسليم لا ادعاء بعده.",
      "تنفيذ بمراحل صغيرة منشورة مختبرة تباعًا يمنع انفجار تكامل أخير، والأمن يُبنى مع كل مرحلة لا بعدها.",
      "تسليم حزمة أدلة بملف قراءة وتقييم ذاتي وقرارات مبررة يحوّل المشروع قطعة محفظة مهنية تفتح أبوابًا.",
    ],
    takeawaysEn: [
      "The capstone is one production system gathering the whole unit: API, data, security, tests, and deployment with measurable acceptance criteria.",
      "A declared 100-point rubric: security 20; API, data, and tests 15 each; validation, deployment, and documentation 10 each; measured performance 5.",
      "Every point needs test, number, or actual-running proof; what lacks proof is a gap to fix before delivery, not a claim after.",
      "Execution in small successively deployed tested stages prevents a final integration explosion, and security is built with each stage, not after.",
      "Delivering an evidence bundle with readme, self-assessment, and justified decisions turns the project into a professional portfolio piece opening doors.",
    ],
    glossary: [
      {
        term: "Acceptance Criteria",
        definition: {
          ar: "شروط قبول قابلة للقياس والحسم باختبار أو رقم أو تشغيل فعلي، تُكتب قبل البناء وتراجع عند كل مرحلة حتى التسليم.",
          en: "Acceptance conditions measurable and decidable by test, number, or actual running, written before building and reviewed at each stage until delivery.",
        },
      },
      {
        term: "Grading Rubric",
        definition: {
          ar: "سلّم تقييم ببنود وأوزان ومعايير معلنة قبل البدء مجموعه 100 نقطة، يوزع الجهد بعدالة ويحوّل التقييم الذاتي حسابًا مثبتًا بالأدلة.",
          en: "A grading scale with items, weights, and criteria declared before starting, totaling 100 points, distributing effort fairly and turning self-assessment into evidence-proven arithmetic.",
        },
      },
      {
        term: "Layered Architecture",
        definition: {
          ar: "فصل المسؤوليات طبقات: واجهة رقيقة تستقبل وتتحقق، ومنطق يحمل قواعد العمل، وبيانات وحدة عمل، فتُختبر كل طبقة وتتطور مستقلة.",
          en: "Separating responsibilities into layers: a thin interface receiving and validating, logic carrying business rules, and data as unit of work, so each layer tests and evolves independently.",
        },
      },
      {
        term: "Evidence Bundle",
        definition: {
          ar: "حزمة تسليم بأدلة قابلة للتحقق: خط أخضر وصورة منشورة ووثائق وجدول نقاط مربوط باختبارات وأرقام وتشغيل فعلي.",
          en: "A delivery bundle of verifiable evidence: green pipeline, deployed image, documentation, and a points table tied to tests, numbers, and actual running.",
        },
      },
      {
        term: "Self-Assessment",
        definition: {
          ar: "تقييم الباني عمله بسلّم معلن وصدق مقيّم غريب، لا يدّعي نقطة بلا دليل ويرتب فجواته بعائد نقاطها على جهد إصلاحها.",
          en: "The builder assessing their work with a declared rubric and a stranger grader's honesty, claiming no point without proof and ranking gaps by point return over fixing effort.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// csharp-capstone-project-demo.js
// Simulates the rubric total, acceptance checks, and gap ranking.

// --- Rubric: exactly 100 points, explicitly distributed ---
const rubric = [
  { item: "API design and contracts", max: 15 },
  { item: "Data layer and migrations", max: 15 },
  { item: "Authentication and security", max: 20 },
  { item: "Validation, errors, OpenAPI", max: 10 },
  { item: "Tests and meaningful coverage", max: 15 },
  { item: "Measured performance", max: 5 },
  { item: "Container, CI/CD, health", max: 10 },
  { item: "Documentation and monitoring", max: 10 },
];
const total = rubric.reduce((sum, r) => sum + r.max, 0);
for (const r of rubric) console.log(r.item + ":", r.max, "points");
console.log("rubric total:", total, total === 100 ? "(exactly 100)" : "(ERROR)");

// --- Acceptance criteria: measurable checks, not impressions ---
const checks = [
  { name: "invalid body returns 400 with field errors", pass: true },
  { name: "no token returns 401", pass: true },
  { name: "missing permission returns 403", pass: true },
  { name: "others' objects never appear (BOLA closed)", pass: true },
  { name: "course list paged in one SQL query", pass: true },
  { name: "p95 under 200 ms at 50 concurrent", pass: false },
  { name: "health ready correct with database down/up", pass: true },
];
for (const c of checks)
  console.log((c.pass ? "[x]" : "[ ]"), c.name);

// --- Gap ranking: points per effort, security first on ties ---
const gaps = [
  { name: "refresh-token rotation missing", points: 3, effortHours: 4, security: true },
  { name: "enrollment N+1 in admin stats", points: 2, effortHours: 1, security: false },
  { name: "README config table incomplete", points: 1, effortHours: 0.5, security: false },
  { name: "shiny feature outside rubric", points: 0, effortHours: 16, security: false },
];
gaps.sort((a, b) =>
  (b.points / b.effortHours) - (a.points / a.effortHours) ||
  (b.security - a.security));
console.log("fix order by point return:");
for (const g of gaps)
  console.log("-", g.name, "(+" + g.points + " pts / " + g.effortHours + "h)");
console.log("rule: a point without proof is a point unearned.");`,
    quiz: [
      {
        questionAr:
          "مشروعك يعمل محليًا بميزات كثيرة لكن بلا اختبارات أمن ولا نشر ولا توثيق، وبقي يوم واحد. كيف توزع اليوم بمنطق السلّم؟",
        questionEn:
          "Your project works locally with many features but no security tests, no deployment, and no documentation, with one day left. How do you allocate the day by rubric logic?",
        optionsAr: [
          "إضافة ميزات لامعة جديدة تثير المقيّم",
          "تجميل الشيفرة وإعادة تسمية المتغيرات",
          "الأعلى نقاطًا أولًا: إثبات الأمن باختبارات `401` و`403` و`BOLA` ضمن بند 20، ثم نشر موسوم وفحوص صحة، ثم توثيق وتقييم ذاتي بأدلة",
          "كتابة تقرير طويل يصف ما كنت ستفعله لو توفر وقت",
        ],
        optionsEn: [
          "Adding new shiny features to impress the grader",
          "Beautifying code and renaming variables",
          "Highest points first: proving security with 401/403/BOLA tests within the 20-point item, then tagged deployment and health checks, then documentation and evidence-based self-assessment",
          "Writing a long report describing what you would have done with more time",
        ],
        answer: 2,
        explanationAr:
          "السلّم يرتب الجهد بالأوزان والأدلة: أمن غير مثبت ونشر غائب وتوثيق مفقود فجوات بعشرات النقاط، وميزة جديدة خارج السلّم صفر نقاط مهما لمعت.",
        explanationEn:
          "The rubric ranks effort by weights and proof: unproven security, absent deployment, and missing documentation are tens-of-points gaps, while a new feature outside the rubric is zero points however shiny.",
      },
      {
        questionAr:
          "معيار قبول كتبته: «أداء الواجهة جيد وسريع». لماذا يرفضه منطق المشروع وما صياغته الصحيحة؟",
        questionEn:
          "An acceptance criterion you wrote: 'API performance is good and fast.' Why does project logic reject it and what is its correct form?",
        optionsAr: [
          "لأنه غير قابل للقياس والحسم؛ الصحيح رقم وشرط: قائمة مرقّمة باستعلام واحد وزمن مئوي 95 تحت 200 مللي ثانية بحمل 50 طلبًا متزامنًا مثبت بقياس",
          "لأنه قصير جدًا ويحتاج فقرة أطول",
          "لأن الأداء لا يهم في المشاريع الختامية إطلاقًا",
          "لأنه يجب أن يُكتب بالإنجليزية فقط",
        ],
        optionsEn: [
          "Because it is unmeasurable and undecidable; correct is a number and condition: paged list in one query with 95th-percentile time under 200 ms at 50 concurrent requests, proven by measurement",
          "Because it is too short and needs a longer paragraph",
          "Because performance never matters in capstone projects",
          "Because it must be written in English only",
        ],
        answer: 0,
        explanationAr:
          "معيار بلا رقم وشرط ودليل رأي لا يُسلَّم ولا يُقيَّم؛ القياس والحمل والحد المعلن يحولونه عقدًا قابلًا للحسم والتحقق.",
        explanationEn:
          "A criterion without number, condition, and proof is an opinion that cannot be delivered or graded; measurement, load, and a declared limit turn it into a decidable verifiable contract.",
      },
      {
        questionAr:
          "بنيت كل الميزات ثلاثة أسابيع دون نشر أو اختبار تكامل، وفي ليلة التسليم اكتشفت أن الوسائط مرتبة خطأ وقاعدة البيانات لا تتصل في الحاوية. ما الدرس المنهجي؟",
        questionEn:
          "You built all features for three weeks without deployment or integration testing, and on delivery night discovered middleware misordered and the database unreachable in the container. What is the method lesson?",
        optionsAr: [
          "العمل أسرع في الأسابيع الأولى",
          "حذف الحاوية والاختبارات من المشروع",
          "الاعتماد على الحظ في التكامل الأخير",
          "مراحل صغيرة منشورة مختبرة تباعًا من اليوم الأول: هيكل وخط أخضر وحاوية وفحص صحة قبل الميزات، فتظهر أعطال التكامل صغيرة مبكرة رخيصة",
        ],
        optionsEn: [
          "Work faster in the first weeks",
          "Delete the container and tests from the project",
          "Rely on luck in final integration",
          "Small successively deployed tested stages from day one: skeleton, green pipeline, container, and health check before features, so integration faults appear small, early, and cheap",
        ],
        answer: 3,
        explanationAr:
          "التكامل المؤجل يراكم مخاطر طبقات كاملة حتى تنفجر بلا وقت؛ النشر والاختبار المبكران المتكرران يحولان كل عطل درسًا صغيرًا فوريًا.",
        explanationEn:
          "Deferred integration accumulates whole-layer risks until they explode with no time; early repeated deployment and testing turn every fault into a small immediate lesson.",
      },
      {
        questionAr:
          "تقييمك الذاتي يدّعي 95 نقطة لكن نصف البنود بلا اختبار أو رقم أو تشغيل يراه المقيّم. ما الحكم الصحيح؟",
        questionEn:
          "Your self-assessment claims 95 points but half the items have no test, number, or running a grader can see. What is the correct verdict?",
        optionsAr: [
          "النقاط مستحقة ما دامت الشيفرة موجودة في المستودع",
          "نقطة بلا دليل نقطة لم تُكسب؛ قيّم بصدق مقيّم غريب، وأصلح الفجوات بترتيب عائد النقاط، وأعد التقييم بأدلة جديدة فقط",
          "المقيّم سيكتشف الجودة وحده دون أدلة مرتبة",
          "ارفع الادعاء إلى 100 لأن الثقة تقنع",
        ],
        optionsEn: [
          "Points are deserved while code exists in the repository",
          "A point without proof is unearned; assess with a stranger grader's honesty, fix gaps by point return, and re-assess only with new proof",
          "The grader will discover quality alone without organized evidence",
          "Raise the claim to 100 because confidence persuades",
        ],
        answer: 1,
        explanationAr:
          "السلّم عقد أدلة لا ادعاءات: ما لا يُثبت باختبار أو رقم أو تشغيل فجوة تُصلح قبل التسليم، والتقييم الصادق نفسه علامة جاهزية مهنية.",
        explanationEn:
          "The rubric is a proof contract, not claims: what is not proven by test, number, or running is a gap to fix before delivery, and honest assessment itself signals professional readiness.",
      },
    ],
  },
];
