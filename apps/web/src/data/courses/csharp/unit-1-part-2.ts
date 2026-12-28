import type { CourseLesson } from "@/data/course-types";

export const csharpUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "csharp-methods-parameters-tuples",
    titleAr:
      "الدوال والمعاملات والصفوف: المعاملات الاختيارية والمسماة، و`ref` و`out` و`in`، والصفوف والتفكيك، والدوال المحلية، ولمحة طرق الامتداد",
    titleEn:
      "Methods, parameters, and tuples: optional and named parameters, ref, out, and in, tuples and deconstruction, local functions, and a first look at extension methods",
    summaryAr:
      "الدالة في `C#` عقد توقيع قبل أن تكون جسمًا: اسم يعبّر عن قصد، ومعاملات بأنواع واتجاهات واضحة، وقيمة إرجاع صادقة عن النجاح والفشل. نتقن المعاملات الاختيارية (`Optional Parameters`) بقيم افتراضية وحدودها مع الإصدارات، والمعاملات المسماة (`Named Arguments`) التي توثّق الاستدعاءات ذات القيم المنطقية الغامضة. ثم اتجاهات التمرير الثلاثة: `ref` للإحالة القابلة للتعديل، و`out` للإخراج الإلزامي كما في `TryParse`، و`in` للقراءة فقط الكفؤة مع أنواع القيمة الكبيرة، ومتى يكون كل منها تصميمًا سليمًا أو رائحة كود. والصفوف (`Tuples`) بأسماء عناصر وتفكيك (`Deconstruction`) لإرجاع قيم متعددة دون أصناف مؤقتة، وحدودها حين تستحق البيانات صنفًا مسمى. والدوال المحلية (`Local Functions`) لتغليف مساعدات داخل دالة دون تلوث الصنف، ولمحة طرق الامتداد (`Extension Methods`) التي تضيف سلوكًا لأنواع لا تملكها كما يفعل `LINQ`. ونختم بذوق توقيع مهني: قلة معاملات، وصدق أسماء، ولا آثار جانبية خفية.",
    summaryEn:
      "A method in C# is a signature contract before it is a body: a name expressing intent, parameters with clear types and directions, and a return value honest about success and failure. We master optional parameters with default values and their versioning limits, and named arguments documenting calls with ambiguous boolean values. Then the three passing directions: ref for mutable reference, out for mandatory output as in TryParse, and in for efficient read-only passing of large value types, and when each is sound design or a code smell. Tuples with element names and deconstruction return multiple values without throwaway classes, and their limits when data deserves a named class. Local functions encapsulate helpers inside a method without polluting the class, plus a first look at extension methods adding behavior to types you do not own, as LINQ does. We close with professional signature taste: few parameters, honest names, and no hidden side effects.",
    duration: "135 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/methods",
    prerequisitesAr: [
      "الدروس السابقة: الأنواع و`nullable` والتحكم والأنماط، خاصة نمط `TryParse` الذي سنفهم آلية `out` خلفه اليوم.",
      "إلمام بمفهوم الدالة والاستدعاء والإرجاع من أي لغة سابقة، وراحة مع فكرة أن التوقيع واجهة يستهلكها آخرون.",
      "لا حاجة لخبرة سابقة بالصفوف أو طرق الامتداد؛ تبدآن هنا من الصفر وتتعمقان مع `LINQ` لاحقًا.",
    ],
    prerequisitesEn: [
      "Previous lessons: types, nullable, control flow, and patterns, especially the TryParse pattern whose out mechanism we understand today.",
      "Familiarity with methods, calls, and returns from any prior language, and comfort with a signature being an interface others consume.",
      "No prior tuple or extension-method experience needed; both start here from zero and deepen with LINQ later.",
    ],
    objectivesAr: [
      "تصميم توقيعات دوال مقروءة: أسماء قصدية، ومعاملات قليلة، وقيم إرجاع صادقة، وفصل الاستعلام عن الأمر.",
      "استخدام المعاملات الاختيارية والمسماة بذوق، وفهم خطر تغيير القيم الافتراضية على مستهلكين مترجمين سابقًا.",
      "التمييز العملي بين `ref` و`out` و`in`: اتجاه كل منها، وإلزامية التهيئة، ومتى يبرر كل منها وجوده.",
      "إرجاع قيم متعددة بصفوف مسماة العناصر وتفكيكها، ومعرفة حدّ الصف الذي يستحق صنفًا أو `record` مسمى.",
      "تغليف مساعدات بدوال محلية، وقراءة وكتابة طريقة امتداد بسيطة بفهم أنها دالة ثابتة متنكرة.",
    ],
    objectivesEn: [
      "Design readable method signatures: intentional names, few parameters, honest returns, and separation of query from command.",
      "Use optional and named parameters with taste, understanding the danger of changing default values for previously compiled consumers.",
      "Distinguish ref, out, and in practically: each one's direction, initialization requirements, and when each justifies itself.",
      "Return multiple values with named-element tuples and deconstruct them, knowing the limit where a tuple deserves a named class or record.",
      "Encapsulate helpers with local functions, and read and write a simple extension method understanding it as a static method in disguise.",
    ],
    explanationAr: [
      "توقيع الدالة عقد يقرأه المستدعي قبل جسمها: الاسم فعل يعبّر عن قصد (`CalculateTotal` لا `Process`)، والمعاملات مدخلات بأنواع تصف مجالها، والإرجاع نتيجة صادقة لا تخفي فشلًا في قيمة سحرية كـ`-1`. قاعدة المعاملات: كلما زادت عن ثلاثة أو أربعة صعُب الاستدعاء الصحيح وترتيبها، فاجمع المترابطة في كائن معاملات أو `record` مسمى يوثّق نفسه. وفصل الاستعلام عن الأمر (`Command-Query Separation`) ذوق محوري: دالة تسأل لا تعدّل حالة، ودالة تأمر لا تخفي سؤالًا في أثرها الجانبي، فيصبح الاستدعاء آمنًا قابلًا للتكرار والاختبار. التحميل الزائد (`Overloading`) بتوقيعات مختلفة الأنواع مشروع حين المعنى واحد والمدخلات تتنوع، وخطر حين تختلف الدلالة فيفاجأ المستدعي. وتعبير الجسم المختصر (`Expression-Bodied`) بسهم `=>` لدالة سطر واحد مقروء، لا لضغط منطق متعدد الخطوات في سطر ملتوٍ.",
      "المعامل الاختياري قيمة افتراضية وقت الترجمة ينسخها المترجم في موقع الاستدعاء، وهنا فخ الإصدارات: تغيير القيمة الافتراضية في مكتبة لا يصل مستهلكين مترجمين سابقًا حتى يعيدوا البناء، فتتعايش سلوكيات مختلفة بصمت. لهذا المكتبات العامة الحذرة تتجنب الاختيارية أو توثّق تغييرها كسرًا. والمعاملات المسماة علاج غموض الاستدعاء: `SendEmail(to, isHtml: true, retry: false)` يوثّق معنى كل قيمة منطقية في موقعها، بينما `SendEmail(to, true, false)` لغز ترتيب. استخدم التسمية مع القيم المنطقية والعددية الغامضة، واترك الواضح بلا تسمية حتى لا يتحول الكود إلى ضجيج. وترتيب المعاملات ذوق ثابت: الإلزامي قبل الاختياري قاعدة لغة، والأهم والأكثر استخدامًا أولًا عادة فريق، واتساق الترتيب عبر دوال متشابهة يقلل أخطاء التبديل الصامتة بين معاملات من النوع نفسه.",
      "اتجاهات التمرير الثلاثة عقد دقيق. الأصل تمرير بالقيمة: نسخة من المرجع أو القيمة، فتعديل معامل مرجعي داخل الدالة لا يبدّل مرجع المستدعي وإن عدّل الكائن المشترك. **`ref`** إحالة حقيقية لمتغير المستدعي: الدالة تقرأ وتكتب مكانه، ويشترط تهيئته قبل الاستدعاء، ومواضعه المشروعة ضيقة كتبادل قيمتين أو واجهات أداء حرجة؛ انتشارها رائحة تصميم يخفي آثارًا جانبية. **`out`** إخراج إلزامي: لا يشترط تهيئة قبل، وتتعهد الدالة بإسناده قبل العودة في كل مسار، وهو قلب نمط `TryParse` حيث النجاح منطقي والقيمة خارجة. **`in`** إحالة قراءة فقط: تمرير نوع قيمة كبير بلا نسخ وبلا حق تعديل، أداة أداء لمكتبات حساسة لا حاجة يومية غالبًا. القاعدة: أعد قيمة أو صفًا افتراضيًا، و`out` لنمط المحاولة، و`ref` و`in` باستثناء مبرر موثق لا عادة.",
      "الصف (`Tuple`) قيم متعددة بأسماء عناصر في إرجاع واحد: `(bool Success, decimal Total)` يوثّق نفسه ويفكَّك عند الاستدعاء `var (ok, total) = ...` مع تجاهل ما لا يلزم بشرطة سفلية `_`. مثالي لنتائج داخلية مؤقتة وحسابات وسيطة، وخطر حين يعبر حدودًا عامة أو يتكرر في توقيعات كثيرة أو يحمل دلالة مجال؛ عندها `record` مسمى يوثّق ويتحقق ويتطور بأمان. والدالة المحلية مساعد معرّف داخل دالة يلتقط متغيراتها ويخفي تفاصيلها عن الصنف، مثالية لخطوات متكررة داخل خوارزمية واحدة. وطريقة الامتداد دالة ثابتة في صنف ثابت معاملها الأول مسبوق بـ`this`، تظهر كأنها عضو في النوع الممتد؛ بها بنى `LINQ` واجهته الانسيابية على كل المجموعات. قوتها خطورتها: امتداد يخفي سلوكًا مفاجئًا أو يصادم عضوًا مستقبليًا في النوع الأصلي مصدر ارتباك، فامتد بذوق وفضاء أسماء واضح لا يفرض نفسه على الجميع.",
    ],
    explanationEn: [
      "A method signature is a contract the caller reads before the body: the name is a verb expressing intent (CalculateTotal, not Process), parameters are inputs with types describing their domain, and the return is an honest result hiding no failure in a magic value like -1. The parameter rule: beyond three or four, correct calling and ordering get hard, so group related ones into a parameter object or named record documenting itself. Command-query separation is core taste: a querying method does not mutate state, and a commanding method hides no question in its side effect, making calls safe, repeatable, and testable. Overloading with differently typed signatures is legitimate when meaning is one and inputs vary, dangerous when semantics differ and surprise the caller. The expression-bodied form with => suits a readable one-line method, not compressing multi-step logic into a twisted line.",
      "An optional parameter's default value is compile-time, copied by the compiler into the call site, and here lies the versioning trap: changing a library's default does not reach previously compiled consumers until they rebuild, so different behaviors silently coexist. Cautious public libraries therefore avoid optionals or document changing them as breaking. Named arguments cure call ambiguity: SendEmail(to, isHtml: true, retry: false) documents each boolean's meaning in place, while SendEmail(to, true, false) is an ordering puzzle. Use naming with ambiguous boolean and numeric values, leave the obvious unnamed so code does not become noise. Parameter order is fixed taste: required before optional is a language rule, most important and frequent first is team habit, and consistent ordering across similar methods reduces silent swap errors between same-typed parameters.",
      "The three passing directions are a precise contract. The default is pass by value: a copy of the reference or value, so reassigning a reference parameter inside does not change the caller's reference, though mutating the shared object does show. **ref** is a true alias to the caller's variable: the method reads and writes its place, initialization before the call is required, and its legitimate spots are narrow such as swapping two values or critical performance APIs; its spread is a design smell hiding side effects. **out** is mandatory output: no prior initialization required, and the method promises assignment before return on every path—the heart of the TryParse pattern where success is boolean and the value comes out. **in** is read-only reference: passing a large value type without copying and without mutation rights, a performance tool for sensitive libraries, rarely a daily need. The rule: return a value or tuple by default, out for the try-pattern, and ref and in by justified documented exception, not habit.",
      "A tuple is multiple values with element names in one return: (bool Success, decimal Total) documents itself and deconstructs at the call site var (ok, total) = ..., discarding unneeded parts with underscore _. Ideal for temporary internal results and intermediate calculations, dangerous when crossing public boundaries, repeating across many signatures, or carrying domain meaning; then a named record documents, validates, and evolves safely. A local function is a helper defined inside a method capturing its variables and hiding details from the class, ideal for repeated steps within one algorithm. An extension method is a static method in a static class whose first parameter is prefixed with this, appearing as if a member of the extended type; LINQ built its fluent interface on all collections with it. Its power is its danger: an extension hiding surprising behavior or colliding with a future member of the original type confuses, so extend with taste and a clear namespace that does not impose itself on everyone.",
    ],
    sections: [
      {
        title: {
          ar: "توقيعات تقرأ نفسها: اختيارية ومسماة وصدق إرجاع",
          en: "Signatures that read themselves: optional, named, and honest returns",
        },
        paragraphs: {
          ar: [
            "قارن استدعاءين لإرسال بريد: الأول قيم منطقية متتالية لا يعرف قارئها أيها للتنسيق وأيها لإعادة المحاولة، والثاني مسمى المعاملات يوثّق كل قرار في موقعه. التسمية لا تكلف شيئًا وقت التشغيل وتشتري وضوحًا دائمًا، وهي واجبة عمليًا مع أي قيمتين منطقيتين متجاورتين. والمعامل الاختياري يختصر استدعاءات شائعة بقيمة افتراضية معقولة، بشرط أن تكون الافتراضية هي السلوك الآمن المتوقع لا مفاجأة. وحين تتكاثر الاختيارية حتى تصبح الدالة لوحة مفاتيح، فهذا إشارة تجميعها في كائن خيارات مسمى بخصائص موثقة وقيم افتراضية مركزية.",
            "وصدق الإرجاع يمنع أخطاء صامتة: دالة بحث تعيد `null` عند الغياب بنوع `Student?` صريح خير من استثناء لنتيجة متوقعة أو كائن فارغ وهمي ينهار لاحقًا بعيدًا عن السبب. ودالة عملية قد تفشل لسبب متوقع تعيد صف نجاح وسبب أو نتيجة مسماة، فيتعامل المستدعي مع الفشل كبيانات لا كانهيار. راجع توقيعاتك بسؤال المستدعي: هل أعرف من الاسم والمعاملات والإرجاع وحدهم ماذا سيحدث ومتى يفشل وكيف أعالج؟ إن احتجت قراءة الجسم لتعرف العقد، فالتوقيع فاشل مهما كان الجسم أنيقًا.",
          ],
          en: [
            "Compare two email-sending calls: the first has consecutive booleans whose reader cannot tell which is formatting and which is retry; the second names parameters documenting each decision in place. Naming costs nothing at runtime and buys permanent clarity, practically mandatory with any two adjacent booleans. An optional parameter shortens common calls with a sensible default, provided the default is the expected safe behavior, not a surprise. When optionals multiply until the method is a control panel, that signals grouping them into a named options object with documented properties and central defaults.",
            "Honest returns prevent silent errors: a search method returning null on absence with explicit Student? type beats an exception for an expected outcome or a fake empty object crashing later far from the cause. An operation that may fail for an expected reason returns a success-and-reason tuple or named result, so the caller handles failure as data, not collapse. Review your signatures with the caller's question: do I know from name, parameters, and return alone what will happen, when it fails, and how I handle it? If you must read the body to know the contract, the signature has failed however elegant the body.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `void SendEmail(string to, string subject, bool isHtml = false,
               bool retryOnFailure = true, int timeoutSeconds = 30)
{
    Console.WriteLine(
        $"to={to} subject={subject} html={isHtml} " +
        $"retry={retryOnFailure} timeout={timeoutSeconds}s");
}

// Named arguments document every ambiguous value in place.
SendEmail("sara@example.com", "Welcome");
SendEmail("omar@example.com", "Report", isHtml: true, timeoutSeconds: 60);
SendEmail(to: "team@example.com", subject: "Alert", retryOnFailure: false);

// Honest return: absence is explicit in the type.
Student? FindStudent(int id) =>
    id == 1 ? new Student(1, "Sara") : null;

var found = FindStudent(2);
Console.WriteLine(found?.Name ?? "student not found");

record Student(int Id, string Name);`,
          explanation: {
            ar: "معاملات اختيارية تختصر الشائع، ومسماة توثّق الغامض، وإرجاع `Student?` يعلن الغياب احتمالًا يعالجه المستدعي لا انهيارًا يفاجئه.",
            en: "Optional parameters shorten the common case, named ones document the ambiguous, and a Student? return declares absence as a possibility the caller handles, not a surprising crash.",
          },
          expectedOutput:
            "Three sending lines with documented options, then student not found.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: القيمة الافتراضية تُنسخ في موقع الاستدعاء",
            en: "Note: default values are copied into the call site",
          },
          body: {
            ar: "تغيير قيمة افتراضية في مكتبة منشورة لا يغيّر سلوك مستهلكين مترجمين سابقًا حتى إعادة بنائهم، فتتعايش نسختا سلوك بصمت. عامل تغيير الافتراضية كتغيير كاسر موثق، وفكّر مرتين قبل اختيارية في واجهة عامة.",
            en: "Changing a default value in a published library does not change previously compiled consumers' behavior until they rebuild, so two behavior versions silently coexist. Treat a default change as a documented breaking change, and think twice before optionals in a public API.",
          },
        },
      },
      {
        title: {
          ar: "اتجاهات التمرير والصفوف: إخراج صريح بلا آثار خفية",
          en: "Passing directions and tuples: explicit output without hidden effects",
        },
        paragraphs: {
          ar: [
            "جرّب الاتجاهات الثلاثة بيدك: دالة تبدّل قيمتين بـ`ref` فترى متغيري المستدعي يتبادلان فعلًا، ودالة تحليل بـ`out` تعيد نجاحًا وقيمة كما تعلمت في `TryParse`، ودالة حساب على بنية كبيرة بـ`in` تقرأ بلا نسخ وبلا حق تعديل يفرضه المترجم. لاحظ أن كلمة الاتجاه تظهر في الاستدعاء نفسه `Swap(ref a, ref b)` فلا أثر جانبي خفي على قارئ موقع الاستدعاء، وهو تصميم مقصود في اللغة. ومع ذلك انتشار `ref` في كود أعمال علامة دوال تفعل أكثر مما يجب؛ الإرجاع الصريح بقيمة أو صف أوضح وأسهل اختبارًا وتوازيًا.",
            "والصف المسمى بديل نظيف لمعاملات إخراج متعددة: دالة إحصاء تعيد `(int Count, decimal Average, decimal Max)` فيفكّكها المستدعي بأسماء واضحة ويتجاهل ما لا يحتاجه. لكن راقب حدّ التحول: صف يعبر طبقات كثيرة أو يتكرر توقيعه أو يحتاج تحققًا وسلوكًا فقد نضج ليصبح `record` مسمى بوثائق واختبارات خاصة. القاعدة العملية: صف داخل حدود دالة أو صنف واحد، ونوع مسمى عند عبور حدود عامة أو حمل معنى مجال. الجدول التالي يجمع قرارات التمرير والإرجاع اليومية في مرجع واحد.",
          ],
          en: [
            "Try the three directions by hand: a swap method with ref where the caller's variables truly exchange, a parsing method with out returning success and value as you learned in TryParse, and a computation over a large struct with in reading without copying and without mutation rights enforced by the compiler. Notice the direction keyword appears at the call site itself, Swap(ref a, ref b), so no side effect hides from the call-site reader—a deliberate language design. Yet ref spreading through business code signals methods doing more than they should; explicit return by value or tuple is clearer and easier to test and parallelize.",
            "The named tuple is a clean alternative to multiple output parameters: a statistics method returning (int Count, decimal Average, decimal Max) that the caller deconstructs with clear names, discarding what it does not need. But watch the transformation limit: a tuple crossing many layers, repeating its signature, or needing validation and behavior has matured into a named record with its own documentation and tests. The practical rule: tuple inside one method or class boundary, named type when crossing public boundaries or carrying domain meaning. The table below gathers daily passing and returning decisions in one reference.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `void Swap(ref int a, ref int b) => (a, b) = (b, a);

int x = 1, y = 2;
Swap(ref x, ref y);
Console.WriteLine($"after swap: x={x} y={y}");

// out: the TryParse pattern, success plus mandatory output.
bool TryDivide(decimal a, decimal b, out decimal result)
{
    result = 0m;
    if (b == 0m) return false;
    result = a / b;
    return true;
}
Console.WriteLine(TryDivide(10m, 4m, out decimal q) ? $"quotient={q}" : "no divide");
Console.WriteLine(TryDivide(10m, 0m, out _) ? "ok" : "division by zero handled");

// Named tuple return with deconstruction and discard.
(int Count, decimal Average, decimal Max) Stats(decimal[] values) =>
    (values.Length, values.Average(), values.Max());

var (count, average, _) = Stats(new[] { 10m, 20m, 60m });
Console.WriteLine($"count={count} average={average}");`,
          explanation: {
            ar: "`ref` يبدّل متغيري المستدعي صراحة في موقع الاستدعاء، و`out` يفرض إسنادًا في كل مسار، والصف المسمى يفكَّك بأسماء وتجاهل واعٍ.",
            en: "ref swaps the caller's variables explicitly at the call site, out enforces assignment on every path, and the named tuple deconstructs with names and conscious discard.",
          },
          expectedOutput:
            "after swap: x=2 y=1, quotient=2.5, division by zero handled, count=3 average=30.",
        },
        table: {
          title: {
            ar: "جدول قرار: اتجاه التمرير وشكل الإرجاع",
            en: "Decision table: passing direction and return shape",
          },
          headers: {
            ar: ["الموقف", "الأداة", "العقد", "احذر"],
            en: ["Situation", "Tool", "Contract", "Beware"],
          },
          rows: [
            {
              cellsAr: [
                "مدخل عادي لا يعدّل متغير المستدعي",
                "تمرير بالقيمة (الأصل)",
                "نسخة مرجع أو قيمة، آمن وواضح",
                "تعديل كائن مرجعي مشترك يراه المستدعي",
              ],
              cellsEn: [
                "Ordinary input not modifying caller's variable",
                "Pass by value (default)",
                "Copy of reference or value, safe and clear",
                "Mutating a shared reference object is seen by caller",
              ],
            },
            {
              cellsAr: [
                "محاولة قد تفشل بنتيجة متوقعة",
                "`bool` + `out` كما في `TryParse`",
                "نجاح منطقي وقيمة إلزامية الإسناد",
                "تجاهل قيمة النجاح واستخدام مخرج فاسد",
              ],
              cellsEn: [
                "Attempt that may fail expectedly",
                "bool + out as in TryParse",
                "Boolean success and mandatory-assignment value",
                "Ignoring the success value and using a bad output",
              ],
            },
            {
              cellsAr: [
                "نتيجتان أو ثلاث مترابطة داخليًا",
                "صف مسمى العناصر",
                "إرجاع واحد يفكَّك بأسماء واضحة",
                "عبور حدود عامة بلا نوع مسمى يوثّق المعنى",
              ],
              cellsEn: [
                "Two or three internally related results",
                "Named-element tuple",
                "One return deconstructed with clear names",
                "Crossing public boundaries without a named type documenting meaning",
              ],
            },
            {
              cellsAr: [
                "تبادل أو واجهة أداء حرجة مبررة",
                "`ref` صريح في الاستدعاء",
                "إحالة حقيقية لمتغير المستدعي قراءة وكتابة",
                "انتشاره في منطق أعمال يخفي آثارًا جانبية",
              ],
              cellsEn: [
                "Swap or justified critical performance API",
                "Explicit ref at call site",
                "True alias to caller's variable, read and write",
                "Its spread in business logic hides side effects",
              ],
            },
            {
              cellsAr: [
                "بنية قيمة كبيرة للقراءة فقط",
                "`in` بلا نسخ",
                "إحالة قراءة يفرض المترجم عدم تعديلها",
                "استخدامه افتراضيًا يعقّد بلا مكسب مقاس",
              ],
              cellsEn: [
                "Large value struct for reading only",
                "in without copying",
                "Read-only reference the compiler protects from mutation",
                "Using it by default complicates without measured gain",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: `ref` المنتشر رائحة آثار جانبية مخفية",
            en: "Warning: spreading ref is the smell of hidden side effects",
          },
          body: {
            ar: "دالة تعدّل ثلاثة متغيرات للمستدعي عبر `ref` عقدها الحقيقي غير مرئي في إرجاعها، واختبارها وتوازيها مؤلمان. أعد قيمة أو صفًا أو نتيجة مسماة، واحتفظ بـ`ref` لتبادل وواجهات أداء موثقة القياس.",
            en: "A method modifying three caller variables via ref has its real contract invisible in its return, and testing and parallelizing it hurt. Return a value, tuple, or named result, reserving ref for swaps and measurement-documented performance APIs.",
          },
        },
      },
      {
        title: {
          ar: "دوال محلية وطرق امتداد: تغليف داخلي وتوسيع خارجي",
          en: "Local functions and extension methods: inner encapsulation and outer extension",
        },
        paragraphs: {
          ar: [
            "الدالة المحلية مساعد يعيش داخل دالته الأم: يلتقط متغيراتها المحلية، ويرى سياقها، ولا يلوّث واجهة الصنف بدالة خاصة لا يستخدمها غير موضع واحد. مثالية لخطوة حساب متكررة داخل خوارزمية، أو تحقق مركب داخل عملية، أو توليد كسول داخلي كما رأيت في تمرين الصفحات. قارنها بتعبير لامدا محفوظ في متغير: الدالة المحلية تدعم العودية (`Recursion`) وتظهر باسمها في أثر التتبع، واللامدا أخف لتمرير سلوك كقيمة. حدّها الحجم: مساعد محلي تجاوز شاشة أو احتاج اختبارًا مستقلًا فقد نضج ليصبح دالة صنف خاصة أو عامة موثقة.",
            "وطريقة الامتداد توسّع نوعًا لا تملكه: صنف ثابت ودالة ثابتة أول معاملها `this`، فتظهر في الاستدعاء كعضو أصلي وتتيح سلاسل انسيابية كما في `LINQ`. اكتب امتدادًا يحسب كلمات سلسلة أو يتحقق من بريد، ولاحظ أنه لا يصل إلى أعضاء النوع الخاصة ولا يغيّر النوع فعلًا؛ سكر صياغي فوق استدعاء ثابت. فضاء الأسماء الذي تعيش فيه الامتدادات قرار انتشار: امتدادات في فضاء عام تفرض نفسها على كل ملف يستورده، فضعها في فضاء محدد يستورده من يحتاجها قصدًا. وحين يضيف النوع الأصلي عضوًا بالاسم نفسه لاحقًا يفوز العضو الأصلي صامتًا، وهو سبب آخر لتسمية امتداداتك بأسماء مميزة لا عامة.",
          ],
          en: [
            "A local function is a helper living inside its parent method: it captures local variables, sees their context, and does not pollute the class interface with a private method used in only one place. Ideal for a repeated computation step inside an algorithm, a compound validation inside an operation, or inner lazy generation as you saw in the pages exercise. Compare it with a lambda stored in a variable: the local function supports recursion and appears by name in stack traces, while a lambda is lighter for passing behavior as a value. Its limit is size: a local helper exceeding a screen or needing independent tests has matured into a documented private or public class method.",
            "An extension method extends a type you do not own: a static class and static method whose first parameter carries this, appearing at the call site as a native member and enabling fluent chains as in LINQ. Write an extension counting a string's words or validating an email, noting it cannot reach the type's private members nor truly change the type; it is syntactic sugar over a static call. The namespace extensions live in is a spread decision: extensions in a general namespace impose themselves on every importing file, so place them in a specific namespace imported intentionally by whoever needs them. When the original type later adds a member with the same name, the native member silently wins—another reason to name extensions distinctly, not generically.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `decimal InvoiceTotal(decimal[] prices, decimal taxRate)
{
    // Local function: captures taxRate, hidden from the class.
    decimal WithTax(decimal price) => price * (1 + taxRate);

    decimal total = 0m;
    foreach (decimal price in prices)
        total += WithTax(price);
    return Math.Round(total, 2);
}

Console.WriteLine($"total with tax: {InvoiceTotal(new[] { 100m, 50m }, 0.14m):C}");

// Extension method in use (defined in the static class below).
string text = "  sanad academy teaches csharp  ";
Console.WriteLine($"words: {text.WordCount()}");
Console.WriteLine($"trimmed upper: {text.Trim().ToUpperInvariant()}");

static class StringExtensions
{
    public static int WordCount(this string value) =>
        string.IsNullOrWhiteSpace(value)
            ? 0
            : value.Split(' ', StringSplitOptions.RemoveEmptyEntries).Length;
}`,
          explanation: {
            ar: "دالة محلية تلتقط معدل الضريبة وتخفي خطوة الحساب، وامتداد `WordCount` يظهر كعضو سلسلة وهو دالة ثابتة في صنف ثابت.",
            en: "A local function captures the tax rate and hides the computation step, and the WordCount extension appears as a string member while being a static method in a static class.",
          },
          expectedOutput:
            "total with tax formatted as currency (171.00), words: 4, trimmed upper: SANAD ACADEMY TEACHES CSHARP.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: امتد بفضاء أسماء مقصود وأسماء مميزة",
            en: "Tip: extend in an intentional namespace with distinctive names",
          },
          body: {
            ar: "ضع امتداداتك في فضاء مثل `Sanad.Extensions` يستورده المحتاج قصدًا، وسمّها بأسماء لا تصادم أعضاء مستقبلية محتملة في النوع الأصلي. الامتداد الجيد يبدو طبيعيًا في الاستدعاء ولا يفاجئ أحدًا في الانتشار.",
            en: "Place extensions in a namespace like Sanad.Extensions imported intentionally by whoever needs them, and name them to avoid colliding with likely future members of the original type. A good extension feels natural at the call site and surprises no one in spread.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: قيم منطقية متجاورة بلا أسماء في الاستدعاء",
          en: "Pitfall: adjacent booleans without names at the call site",
        },
        body: {
          ar: "`Process(true, false, true)` لغز لا يحله إلا فتح التوقيع، وتبديل قيمتين صامت يغيّر السلوك دون خطأ ترجمة. سمِّ المعاملات المنطقية والعددية الغامضة، أو اجمعها في كائن خيارات موثق الخصائص.",
          en: "Process(true, false, true) is a puzzle solved only by opening the signature, and silently swapping two values changes behavior with no compile error. Name ambiguous boolean and numeric parameters, or group them into a documented options object.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: دالة تخفي أثرًا جانبيًا أمنيًا خلف اسم بريء",
          en: "Security pitfall: a method hiding a security side effect behind an innocent name",
        },
        body: {
          ar: "دالة اسمها `GetUser` تحذف جلسات أو تعدّل صلاحيات أثناء «الجلب» تفاجئ المستدعين وتكسر افتراضات الأمان والتدقيق. فصل الاستعلام عن الأمر واجب أمني: القراءة لا تعدّل، والتعديل يعلن نفسه باسم أمر صريح وسجل تدقيق.",
          en: "A method named GetUser that deletes sessions or changes permissions while 'fetching' surprises callers and breaks security and audit assumptions. Command-query separation is a security duty: reading does not mutate, and mutation announces itself with an explicit command name and audit log.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: صف مجهول يعبر حدودًا عامة ويتكرر توقيعه",
          en: "Pitfall: an anonymous tuple crossing public boundaries with a repeating signature",
        },
        body: {
          ar: "صف بلا أسماء عناصر أو بأسماء تتغير بين المواضع يفقد معناه عند أول حدود طبقة، وتعديله يكسر مستدعين صامتين. سمِّ العناصر دائمًا، ورقِّ الصف المتكرر العابر للحدود إلى `record` موثق قابل للتحقق والتطور.",
          en: "A tuple without element names, or with names changing between sites, loses meaning at the first layer boundary, and changing it breaks silent callers. Always name elements, and promote a recurring boundary-crossing tuple to a documented record that can validate and evolve.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: واجهة تحويل عملات بتوقيع مهني كامل",
          en: "Exercise 1: a currency conversion API with a fully professional signature",
        },
        prompt: {
          ar: "صمّم دالة تحويل عملات بمعاملات اختيارية للتقريب والرسوم، واستدعها بمعاملات مسماة في ثلاثة سيناريوهات، وأعد صفًا مسمى فيه الناتج والرسوم والصافي، مع رفض مبلغ سالب بنتيجة فشل صريحة لا استثناء ولا قيمة سحرية.",
          en: "Design a currency conversion method with optional rounding and fee parameters, call it with named arguments in three scenarios, return a named tuple of result, fee, and net, rejecting negative amounts with an explicit failure result—no exception and no magic value.",
        },
        requirements: {
          ar: [
            "لا قيم منطقية أو عددية غامضة في أي استدعاء؛ التسمية توثّق كل اختيار غير بديهي.",
            "الصف المرجع مسمى العناصر كله ويفكَّك عند الاستدعاء مع تجاهل واعٍ لما لا يلزم.",
            "مبلغ سالب أو سعر صفر يعيد فشلًا صريحًا بسبب مكتوب يعالجه المستدعي كبيانات.",
          ],
          en: [
            "No ambiguous boolean or numeric values in any call; naming documents every non-obvious choice.",
            "The returned tuple has all elements named and is deconstructed at call sites with conscious discard of the unneeded.",
            "A negative amount or zero rate returns explicit failure with a written reason the caller handles as data.",
          ],
        },
        hint: {
          ar: "اجعل الصف `(bool Success, decimal Gross, decimal Fee, decimal Net, string? Error)` فيكون الفشل والنجاح شكلًا واحدًا صادقًا يفحصه المستدعي قبل استخدام الأرقام.",
          en: "Make the tuple (bool Success, decimal Gross, decimal Fee, decimal Net, string? Error) so failure and success share one honest shape the caller checks before using numbers.",
        },
        solution: {
          language: "csharp",
          code: `(bool Success, decimal Gross, decimal Fee, decimal Net, string? Error)
    ConvertCurrency(decimal amount, decimal rate,
                    decimal feePercent = 0m, int roundingDigits = 2)
{
    if (amount < 0m) return (false, 0m, 0m, 0m, "amount cannot be negative");
    if (rate <= 0m) return (false, 0m, 0m, 0m, "rate must be positive");

    decimal gross = Math.Round(amount * rate, roundingDigits);
    decimal fee = Math.Round(gross * feePercent / 100m, roundingDigits);
    return (true, gross, fee, gross - fee, null);
}

var basic = ConvertCurrency(100m, 48.5m);
Console.WriteLine($"net={basic.Net} fee={basic.Fee}");

var (ok, _, fee, net, _) = ConvertCurrency(
    amount: 200m, rate: 48.5m, feePercent: 1.5m, roundingDigits: 2);
Console.WriteLine($"ok={ok} fee={fee} net={net}");

var bad = ConvertCurrency(-5m, 48.5m);
Console.WriteLine(bad.Success ? "converted" : $"failed: {bad.Error}");`,
          explanation: {
            ar: "اختيارية تختصر الشائع ومسماة توثّق القرار وصف مسمى يحمل النجاح والفشل بصدق واحد، فلا استثناء لمتوقع ولا قيمة سحرية تخفي سببًا.",
            en: "Optionals shorten the common case, named arguments document decisions, and a named tuple carries success and failure with one honesty—no exception for the expected, no magic value hiding a reason.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: امتدادات سلسلة ودالة محلية عودية",
          en: "Exercise 2: string extensions and a recursive local function",
        },
        prompt: {
          ar: "اكتب صنف امتدادات ثابتًا في فضاء أسماء محدد فيه طريقتان: عدّ كلمات وتحقق بريد مبسط، واستخدمهما بسلاسل انسيابية، ثم اكتب دالة محلية عودية تحسب مجموع مجلدات شجرة بسيطة ملتقطة عداد زيارات من محيطها.",
          en: "Write a static extensions class in a specific namespace with two methods—word counting and simplified email validation—use them in fluent chains, then write a recursive local function summing a simple folder tree while capturing a visit counter from its surroundings.",
        },
        requirements: {
          ar: [
            "الامتدادات في فضاء أسماء مقصود لا عام، وأسماؤها مميزة لا تصادم أعضاء سلسلة محتملة.",
            "الدالة المحلية عودية فعلًا وتلتقط متغيرًا من الدالة الأم وتعدّله، مع إثبات بالخرج.",
            "تحقق البريد مبسط موثق الحدود: فحص شكل أساسي لا ادعاء تحقق كامل من وجود العنوان.",
          ],
          en: [
            "Extensions in an intentional, non-general namespace with distinctive names not colliding with likely string members.",
            "The local function is genuinely recursive and captures and mutates a variable from the parent method, proven by output.",
            "Email validation is simplified with documented limits: basic shape check, no claim of verifying the address exists.",
          ],
        },
        hint: {
          ar: "العودية في دالة محلية تعمل لأن اسمها معروف داخل جسمها، والتقاط المتغيرات يجعل العداد مشتركًا بين كل الاستدعاءات العودية دون معامل إضافي يلوّث التوقيع.",
          en: "Recursion in a local function works because its name is known inside its body, and variable capture makes the counter shared across all recursive calls without an extra parameter polluting the signature.",
        },
        solution: {
          language: "csharp",
          code: `using Sanad.Extensions;

string bio = "csharp developer at sanad academy";
Console.WriteLine($"words={bio.WordCount()}");
Console.WriteLine($"valid email: {"sara@example.com".IsPlausibleEmail()}");
Console.WriteLine($"valid email: {"not-an-email".IsPlausibleEmail()}");

// Recursive local function capturing a counter.
var tree = new Folder("root", 10, new[]
{
    new Folder("docs", 5, Array.Empty<Folder>()),
    new Folder("code", 20, new[] { new Folder("tests", 3, Array.Empty<Folder>()) }),
});

int visits = 0;
long TotalSize(Folder folder)
{
    visits++;
    long sum = folder.Size;
    foreach (var child in folder.Children)
        sum += TotalSize(child);   // recursion by name
    return sum;
}
Console.WriteLine($"total={TotalSize(tree)} visits={visits}");

record Folder(string Name, long Size, Folder[] Children);

namespace Sanad.Extensions
{
    static class StringExtensions
    {
        public static int WordCount(this string value) =>
            string.IsNullOrWhiteSpace(value)
                ? 0
                : value.Split(' ', StringSplitOptions.RemoveEmptyEntries).Length;

        // Simplified shape check only; existence needs confirmation mail.
        public static bool IsPlausibleEmail(this string value) =>
            value.Contains('@') && value.Contains('.') &&
            !value.StartsWith('@') && !value.EndsWith('.');
    }
}`,
          explanation: {
            ar: "امتدادات بفضاء مقصود تظهر طبيعية في الاستدعاء، ودالة محلية عودية تلتقط العداد وتخفي تفاصيل التجول عن واجهة الصنف.",
            en: "Extensions in an intentional namespace feel natural at call sites, and a recursive local function captures the counter while hiding traversal details from the class interface.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التوقيع عقد: اسم قصدي ومعاملات قليلة وإرجاع صادق وفصل استعلام عن أمر بلا آثار خفية.",
      "الاختيارية تختصر الشائع وقيمتها الافتراضية تنسخ في الاستدعاء، والمسماة توثّق الغامض في موقعه.",
      "`out` لنمط المحاولة، و`ref` و`in` لاستثناءات مبررة، والإرجاع الصريح هو الأصل الأوضح.",
      "الصف المسمى لنتائج داخلية مترابطة، ويرقّى إلى `record` عند عبور حدود أو حمل معنى مجال.",
      "الدالة المحلية تغلّف مساعدًا داخل أمّه، وطريقة الامتداد دالة ثابتة توسّع نوعًا لا تملكه بفضاء مقصود.",
    ],
    takeawaysEn: [
      "The signature is a contract: intentional name, few parameters, honest return, and query separated from command with no hidden effects.",
      "Optionals shorten the common case with defaults copied into call sites, and named arguments document the ambiguous in place.",
      "out is for the try-pattern, ref and in for justified exceptions, and explicit return is the clearest default.",
      "Named tuples serve internally related results and are promoted to records when crossing boundaries or carrying domain meaning.",
      "Local functions encapsulate a helper inside its parent, and extension methods are static methods extending types you do not own, in an intentional namespace.",
    ],
    glossary: [
      {
        term: "Optional / Named Parameters",
        definition: {
          ar: "الاختياري له قيمة افتراضية وقت ترجمة تنسخ في الاستدعاء، والمسمى يذكر اسم المعامل في الاستدعاء توثيقًا وترتيبًا حرًا.",
          en: "An optional parameter has a compile-time default copied into the call site; a named argument states the parameter name at the call for documentation and free ordering.",
        },
      },
      {
        term: "ref / out / in",
        definition: {
          ar: "اتجاهات تمرير صريحة: `ref` إحالة قراءة وكتابة لمتغير المستدعي، و`out` إخراج إلزامي الإسناد، و`in` إحالة قراءة فقط بلا نسخ.",
          en: "Explicit passing directions: ref is a read-write alias to the caller's variable, out is mandatory-assignment output, and in is a read-only reference without copying.",
        },
      },
      {
        term: "Tuple / Deconstruction",
        definition: {
          ar: "قيم متعددة مسماة العناصر في إرجاع واحد، تفكَّك عند الاستدعاء إلى متغيرات منفصلة مع تجاهل ما لا يلزم بشرطة سفلية.",
          en: "Multiple named-element values in one return, deconstructed at the call site into separate variables with underscore discarding the unneeded.",
        },
      },
      {
        term: "Local Function",
        definition: {
          ar: "دالة معرّفة داخل دالة أخرى تلتقط متغيراتها وتدعم العودية، تغلّف مساعدًا دون تلوّث واجهة الصنف.",
          en: "A method defined inside another method, capturing its variables and supporting recursion, encapsulating a helper without polluting the class interface.",
        },
      },
      {
        term: "Extension Method",
        definition: {
          ar: "دالة ثابتة في صنف ثابت أول معاملها `this`، تظهر كعضو في النوع الممتد وتتيح سلاسل انسيابية دون تعديل النوع الأصلي.",
          en: "A static method in a static class whose first parameter carries this, appearing as a member of the extended type and enabling fluent chains without modifying the original type.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// csharp-methods-parameters-tuples-demo.js
// Simulates named arguments, out-pattern, tuples, and extensions.

// Named arguments: an options object documents every choice.
function sendEmail(to, subject, options) {
  const opts = Object.assign({ isHtml: false, retry: true, timeout: 30 }, options);
  return "to=" + to + " html=" + opts.isHtml + " retry=" + opts.retry +
         " timeout=" + opts.timeout + "s";
}
console.log(sendEmail("sara@example.com", "Welcome"));
console.log(sendEmail("omar@example.com", "Report", { isHtml: true, timeout: 60 }));

// out pattern: success boolean plus output value, no exception.
function tryDivide(a, b) {
  if (b === 0) return { ok: false, result: 0 };
  return { ok: true, result: a / b };
}
const division = tryDivide(10, 4);
console.log(division.ok ? "quotient=" + division.result : "no divide");
console.log(tryDivide(10, 0).ok ? "ok" : "division by zero handled");

// Tuple return with deconstruction and discard.
function stats(values) {
  const sum = values.reduce(function (acc, v) { return acc + v; }, 0);
  return { count: values.length, average: sum / values.length,
           max: Math.max.apply(null, values) };
}
const result = stats([10, 20, 60]);
console.log("count=" + result.count + " average=" + result.average);

// Extension-method idea: behavior attached fluently to a value.
function wordCount(text) {
  const trimmed = text.trim();
  return trimmed === "" ? 0 : trimmed.split(/\\s+/).length;
}
console.log("words=" + wordCount("  sanad academy teaches csharp  "));

// Local recursive function capturing a counter.
let visits = 0;
function totalSize(folder) {
  visits++;
  let sum = folder.size;
  for (const child of folder.children) sum += totalSize(child);
  return sum;
}
const tree = { size: 10, children: [
  { size: 5, children: [] },
  { size: 20, children: [{ size: 3, children: [] }] },
]};
console.log("total=" + totalSize(tree) + " visits=" + visits);`,
    quiz: [
      {
        questionAr:
          "استدعاء `Configure(true, false, 30, true)` لا يعرف قارئه معنى أي قيمة، وتبديل قيمتين منطقيتين مرّ دون خطأ ترجمة وغيّر السلوك. ما الإصلاح الأصح؟",
        questionEn:
          "A call Configure(true, false, 30, true) tells its reader nothing, and swapping two booleans passed compilation while changing behavior. What is the soundest fix?",
        optionsAr: [
          "تعليق فوق كل استدعاء يشرح ترتيب القيم",
          "معاملات مسماة في الاستدعاء توثّق كل قيمة، أو كائن خيارات بخصائص موثقة إن كثرت المعاملات",
          "تحويل القيم المنطقية إلى أعداد 0 و1 لتمييزها",
          "تقصير اسم الدالة لتوفير مساحة للتعليقات",
        ],
        optionsEn: [
          "A comment above every call explaining value order",
          "Named arguments at the call documenting each value, or an options object with documented properties if parameters are many",
          "Converting booleans to 0 and 1 numbers to distinguish them",
          "Shortening the method name to make room for comments",
        ],
        answer: 1,
        explanationAr:
          "التسمية تنقل التوثيق إلى موقع الاستدعاء نفسه وتمنع تبديلًا صامتًا، وكائن الخيارات يعالج تضخم المعاملات من جذره.",
        explanationEn:
          "Naming moves documentation into the call site itself and prevents silent swapping, while an options object treats parameter bloat at its root.",
      },
      {
        questionAr:
          "دالة أعمال تعدّل أربعة متغيرات للمستدعي عبر `ref` وإرجاعها `void`، واختبارها يتطلب تجهيز متغيرات وفحصها بعد كل استدعاء. ما الحكم التصميمي؟",
        questionEn:
          "A business method modifies four caller variables via ref and returns void; testing it requires preparing variables and inspecting them after each call. What is the design verdict?",
        optionsAr: [
          "إرجاع صريح بقيمة أو صف مسمى أو نتيجة مجال أوضح وأسهل اختبارًا؛ `ref` المنتشر رائحة آثار جانبية مخفية",
          "تصميم سليم؛ `ref` أسرع دائمًا من الإرجاع",
          "المشكلة في الاختبارات لا في الدالة",
          "إضافة `ref` خامس لتوحيد الأسلوب",
        ],
        optionsEn: [
          "Explicit return by value, named tuple, or domain result is clearer and easier to test; spreading ref is the smell of hidden side effects",
          "Sound design; ref is always faster than returning",
          "The problem is in the tests, not the method",
          "Add a fifth ref to unify the style",
        ],
        answer: 0,
        explanationAr:
          "عقد الدالة الحقيقي يجب أن يظهر في إرجاعها؛ آثار جانبية متعددة عبر إحالات تخفي العقد وتعقّد الاختبار والتوازي والصيانة.",
        explanationEn:
          "A method's real contract should appear in its return; multiple side effects through aliases hide the contract and complicate testing, parallelism, and maintenance.",
      },
      {
        questionAr:
          "غيّرت مكتبة قيمة افتراضية لمعامل اختياري من 30 إلى 60 ثانية، فبقي مستهلكون قدامى على 30 دون أن يعلم أحد. ما التفسير والدرس؟",
        questionEn:
          "A library changes an optional parameter's default from 30 to 60 seconds, yet old consumers stay on 30 unnoticed. What is the explanation and lesson?",
        optionsAr: [
          "ذاكرة تخزين مؤقت في وقت التشغيل تحتاج مسحًا",
          "المستهلكون يتجاهلون تحديثات المكتبة عمدًا",
          "القيمة الافتراضية وقت ترجمة تنسخ في موقع استدعاء المستهلك، فلا تتحدث إلا بإعادة بنائه؛ تغييرها تغيير كاسر موثق",
          "المعاملات الاختيارية لا تعمل عبر حدود التجميعات",
        ],
        optionsEn: [
          "A runtime cache needs clearing",
          "Consumers deliberately ignore library updates",
          "The default is compile-time, copied into the consumer's call site, updating only on their rebuild; changing it is a documented breaking change",
          "Optional parameters do not work across assembly boundaries",
        ],
        answer: 2,
        explanationAr:
          "الافتراضية ليست قيمة مكتبة حية بل نص منسوخ في كود المستدعي المترجم؛ لهذا حذّر مصممو الواجهات العامة من الاختيارية وتغييرها الصامت.",
        explanationEn:
          "The default is not a live library value but text copied into the caller's compiled code; hence public API designers warn against optionals and silently changing them.",
      },
      {
        questionAr:
          "صف `(bool, decimal, decimal, string?)` بلا أسماء يعبر ثلاث طبقات ويتكرر في تسع دوال، وكل طبقة تفسّر عناصره بترتيب مختلف أحيانًا. ما الترقية الصحيحة؟",
        questionEn:
          "An unnamed tuple (bool, decimal, decimal, string?) crosses three layers, repeats in nine methods, and layers sometimes interpret its elements in different orders. What is the correct promotion?",
        optionsAr: [
          "إضافة تعليق ترتيب في كل دالة من التسع",
          "تقصير الصف بحذف عنصر الخطأ",
          "تحويله إلى مصفوفة `object` مرنة",
          "`record` نتيجة مسمى بخصائص موثقة وتحقق مركزي، فيصبح المعنى نوعًا يفحصه المترجم لا اتفاق ترتيب هشًا",
        ],
        optionsEn: [
          "Adding an order comment in each of the nine methods",
          "Shortening the tuple by removing the error element",
          "Converting it to a flexible object array",
          "A named result record with documented properties and central validation, making meaning a compiler-checked type, not a fragile ordering agreement",
        ],
        answer: 3,
        explanationAr:
          "الصف أداة داخلية مؤقتة؛ عبوره حدودًا وتكراره وحمله معنى مجال يجعله نوعًا مسمى مستحقًا لوثائق وتحقق وتطور آمن.",
        explanationEn:
          "A tuple is a temporary internal tool; crossing boundaries, repeating, and carrying domain meaning make it a named type deserving documentation, validation, and safe evolution.",
      },
    ],
  },
  {
    slug: "csharp-collections-arrays-lists",
    titleAr:
      "المجموعات: المصفوفات، و`List` و`Dictionary` و`HashSet`، وواجهة `IEnumerable`، ولمحة `Span` و`Memory`، واختيار المجموعة الصحيحة",
    titleEn:
      "Collections: arrays, List, Dictionary, and HashSet, the IEnumerable interface, a first look at Span and Memory, and choosing the right collection",
    summaryAr:
      "المجموعة الصحيحة قرار أداء ودلالة معًا: مصفوفة (`Array`) ثابتة الحجم متجاورة الذاكرة، وقائمة (`List<T>`) ديناميكية النمو، وقاموس (`Dictionary<TKey,TValue>`) بحث بمفتاح بزمن ثابت تقريبًا، ومجموعة تجزئة (`HashSet<T>`) عضوية وتفرد بلا ترتيب. نتقن عمليات كل منها اليومية وكلفتها الخفية: نمو القائمة المضاعف، وإعادة تجزئة القاموس، وبحث خطي يتسلل حيث يجب بحث تجزئة. وواجهة `IEnumerable<T>` عقد التجول الكسول الذي تبنى عليه `LINQ`، وفرقها عن `ICollection` و`IList` ومتى تعيد أيًا منها في واجهاتك حتى لا تسرّب قابلية تعديل لا تقصدها. ولمحة `Span<T>` و`Memory<T>` نوافذ ذاكرة بلا نسخ لأداء حديث، وحدودها مع الكومة والمكدّس. ونختم بجدول اختيار عملي: سؤال الوصول والترتيب والتفرد والمفتاح يحسم المجموعة قبل كتابة سطر، وبأخطاء شائعة كتعديل أثناء تجول وبحث `Contains` خطي في حلقة.",
    summaryEn:
      "The right collection is a performance and semantics decision together: an array of fixed size with contiguous memory, a dynamically growing List<T>, a Dictionary<TKey,TValue> with near-constant-time key lookup, and a HashSet<T> for membership and uniqueness without order. We master each one's daily operations and hidden costs: list doubling growth, dictionary rehashing, and linear search sneaking in where hash lookup belongs. The IEnumerable<T> interface is the lazy traversal contract LINQ builds on, distinct from ICollection and IList, and we cover which to return from your APIs so you do not leak unintended mutability. A glimpse of Span<T> and Memory<T> as copy-free memory windows for modern performance, with their heap and stack limits. We close with a practical choice table: questions of access, order, uniqueness, and keys settle the collection before writing a line, plus common errors like modifying during traversal and linear Contains inside a loop.",
    duration: "135 دقيقة",
    source: "https://learn.microsoft.com/en-us/dotnet/standard/collections/",
    prerequisitesAr: [
      "الدروس السابقة: الأنواع والدوال والصفوف والحلقات والأنماط؛ سنخزن بيانات حقيقية ونتجولها ونبحث فيها.",
      "إلمام بمفهوم القائمة والقاموس من أي لغة سابقة، وراحة أولية مع فكرة أن العمليات لها كلف زمنية مختلفة.",
      "لا حاجة لخبرة سابقة بتعقيد الخوارزميات أو التجزئة؛ نشرح الكلف بلغة عملية وأمثلة مقاسة.",
    ],
    prerequisitesEn: [
      "Previous lessons: types, methods, tuples, loops, and patterns; we store real data, traverse it, and search it.",
      "Familiarity with list and dictionary concepts from any prior language, and initial comfort with operations having different time costs.",
      "No prior algorithm-complexity or hashing experience needed; we explain costs in practical language with measured examples.",
    ],
    objectivesAr: [
      "استخدام المصفوفات والقوائم بوعي: حجم ثابت مقابل نمو مضاعف، وفهرسة وفرز وبحث وكلفة كل عملية.",
      "بناء قواميس بحث بمفتاح واستخدام `TryGetValue` الآمن، وفهم التجزئة وشرط مساواة المفتاح وثباته.",
      "توظيف `HashSet` للعضوية والتفرد وعمليات المجموعات، والتمييز بين بحث تجزئة ثابت وبحث خطي متنامٍ.",
      "تصميم واجهات تعيد `IEnumerable` أو قراءة فقط مناسبة دون تسريب قائمة داخلية قابلة للتعديل من الخارج.",
      "قراءة `Span` و`Memory` كنوافذ بلا نسخ واختيار المجموعة بجدول قرار الوصول والترتيب والتفرد والمفتاح.",
    ],
    objectivesEn: [
      "Use arrays and lists with awareness: fixed size versus doubling growth, indexing, sorting, searching, and each operation's cost.",
      "Build key-lookup dictionaries using safe TryGetValue, understanding hashing and the key equality and immutability requirement.",
      "Employ HashSet for membership, uniqueness, and set operations, distinguishing constant hash lookup from growing linear search.",
      "Design APIs returning IEnumerable or suitable read-only views without leaking an externally mutable internal list.",
      "Read Span and Memory as copy-free windows and choose collections by the access, order, uniqueness, and key decision table.",
    ],
    explanationAr: [
      "المصفوفة (`Array`) أبسط مجموعة: حجم ثابت عند الإنشاء، عناصر متجاورة في الذاكرة، فهرسة فورية بزمن ثابت، وتجول سريع صديق لذاكرة المعالج المخبأة. ثمن الثبات أن الإضافة تعني مصفوفة جديدة ونسخًا، فهي مثالية لبيانات معلومة الحجم لا تتغير بنيتها: أيام الأسبوع، إعدادات ثابتة، مخازن مؤقتة. والقائمة (`List<T>`) مصفوفة داخلية تنمو تلقائيًا: عند الامتلاء تخصص ضعف الحجم وتنسخ، فتكون الإضافة المتوسطة رخيصة رغم نسخ متقطع، وتعيين سعة ابتدائية معلومة يلغي نسخ النمو كله. فهرسة القائمة ثابتة الزمن، وإدخالها في المنتصف يزيح ما بعده بكلفة خطية، وبحثها بـ`Contains` خطي يفحص عنصرًا عنصرًا. القاعدة: قائمة للتجميع والترتيب والفهرسة، ولا بحث عضوية متكرر فيها على بيانات كبيرة.",
      "القاموس (`Dictionary<TKey,TValue>`) يحوّل المفتاح بتجزئة (`Hash`) إلى موضع داخلي فيكون البحث والإضافة بزمن ثابت تقريبًا مهما كبر، وهو علاج كل بحث خطي متكرر بمفتاح: طالب برقمه، منتج برمزه، إعداد باسمه. عقد المفتاح صارم: مساواة وتجزئة متسقتان وثبات أثناء وجوده في القاموس، فمفتاح قابل للتعديل يغيّر تجزئته يضيع في موضع لا يجده البحث أبدًا. الوصول الآمن بـ`TryGetValue` نمط المحاولة الذي تعلمته: نجاح منطقي وقيمة خارجة بلا استثناء غياب ولا بحث مزدوج. ومجموعة التجزئة (`HashSet<T>`) قاموس بلا قيم: عضوية فورية وتفرد مضمون وعمليات اتحاد وتقاطع وفرق جاهزة، بلا ترتيب مضمون للتجول. تحويل قائمة فيها تكرار إلى مجموعة لإزالته، وفحص عضوية آلاف العناصر بمجموعة بدل قائمة، فرق أداء قد يكون آلاف الأضعاف يقاس ولا يخمّن.",
      "واجهة `IEnumerable<T>` عقد تجول فقط: منتج يعطي عناصر عند الطلب كسولًا، ومستهلك يسحب بـ`foreach` دون معرفة بنية التخزين أو حتى وجودها، فتسلسل مولّد بـ`yield` وقائمة ومصفوفة ونتيجة استعلام كلها `IEnumerable`. هذا التجريد أساس `LINQ` وقابلية تركيب العمليات. لكنه أضعف العقود: لا عدد معلوم دون تجول، ولا فهرسة، وإعادة التجول قد تعيد الحساب أو تختلف النتائج إن تغير المصدر. واجهات أقوى تضيف وعودًا: `IReadOnlyList<T>` عدد وفهرسة بلا تعديل، و`ICollection<T>` إضافة وحذف، و`IList<T>` فهرسة وتعديل كامل. ذوق الواجهات: اقبل أضعف عقد يكفيك مدخلًا فتتسع قابلية الاستدعاء، وأعد أضعف عقد يفي بوعدك مخرجًا فلا تسرّب قائمتك الداخلية قابلة للتعديل والحذف من أي مستدعٍ؛ إعادة `List` داخلية مباشرة ثغرة تصميم تسمح بفساد حالتك من الخارج.",
      "نوافذ الذاكرة الحديثة `Span<T>` و`Memory<T>` رؤية على ذاكرة موجودة بلا نسخ ولا تخصيص: شريحة مصفوفة أو سلسلة أو مخزن مكدّس تعالج في مكانها، فتقطع نصًا وتحلّل أرقامًا دون سلاسل وسيطة تضغط الجامع. `Span` بنية مرجعية (`ref struct`) تعيش على المكدّس فقط ولا تخزن في حقول أو تعبر `await`، و`Memory` نظيرها القابل للتخزين والعبور غير المتزامن. لن تكتب بهما يوميًا في منطق أعمال، لكن قراءتهما في واجهات مكتبات حديثة واجبة، وفهمهما يفسر كيف حقق `.NET` الحديث قفزات أداء في تحليل النصوص والشبكات. والاختيار النهائي للمجموعة أسئلة أربعة: هل أحتاج فهرسة وترتيبًا؟ هل البحث بمفتاح؟ هل التفرد والعضوية جوهر؟ هل الحجم ثابت معلوم؟ إجاباتها تحسم بين مصفوفة وقائمة وقاموس ومجموعة قبل أي كود، والقياس عند الشك لا الحدس.",
    ],
    explanationEn: [
      "The array is the simplest collection: fixed size at creation, elements contiguous in memory, instant constant-time indexing, and fast cache-friendly traversal. The price of fixedness is that adding means a new array and copying, so it suits known-size data whose structure does not change: days of the week, fixed settings, buffers. List<T> is an internal array growing automatically: when full it allocates double and copies, making average addition cheap despite intermittent copying, and setting a known initial capacity eliminates growth copying entirely. List indexing is constant-time, inserting in the middle shifts what follows at linear cost, and searching with Contains is linear, checking element by element. The rule: list for accumulation, order, and indexing, and no repeated membership search in it over large data.",
      "Dictionary<TKey,TValue> turns the key by hashing into an internal position, making lookup and addition near-constant-time however large it grows—the cure for every repeated linear key search: student by id, product by code, setting by name. The key contract is strict: consistent equality and hashing, and immutability while in the dictionary, because a mutable key changing its hash gets lost in a position lookup never finds. Safe access via TryGetValue is the try-pattern you learned: boolean success and an output value with no absence exception and no double lookup. HashSet<T> is a dictionary without values: instant membership, guaranteed uniqueness, and ready union, intersection, and difference operations, with no guaranteed traversal order. Converting a duplicate-bearing list to a set to deduplicate, and checking membership of thousands of items with a set instead of a list, is a performance difference that can be thousands of times—measured, not guessed.",
      "The IEnumerable<T> interface is a traversal-only contract: a producer gives items on demand lazily, and a consumer pulls with foreach without knowing the storage structure or even its existence, so a yield-generated sequence, a list, an array, and a query result are all IEnumerable. This abstraction is LINQ's foundation and operation composability. But it is the weakest contract: no known count without traversing, no indexing, and re-traversal may recompute or yield different results if the source changed. Stronger interfaces add promises: IReadOnlyList<T> count and indexing without mutation, ICollection<T> addition and removal, IList<T> indexing and full mutation. API taste: accept the weakest sufficient contract as input to widen callability, and return the weakest contract fulfilling your promise as output so you do not leak your internal list mutable and deletable by any caller; returning an internal List directly is a design hole letting your state be corrupted from outside.",
      "Modern memory windows Span<T> and Memory<T> are views over existing memory without copying or allocation: a slice of array, string, or stack buffer processed in place, so you cut text and parse numbers without intermediate strings pressuring the GC. Span is a ref struct living only on the stack, not stored in fields or crossing await, and Memory is its storable, async-crossing counterpart. You will not write with them daily in business logic, but reading them in modern library APIs is mandatory, and understanding them explains how modern .NET achieved performance leaps in text parsing and networking. Final collection choice is four questions: do I need indexing and order? Is lookup by key? Are uniqueness and membership the essence? Is size fixed and known? Their answers settle array vs list vs dictionary vs set before any code, with measurement on doubt, not intuition.",
    ],
    sections: [
      {
        title: {
          ar: "مصفوفة وقائمة: ثبات متجاور ونمو مضاعف",
          en: "Array and list: contiguous fixedness and doubling growth",
        },
        paragraphs: {
          ar: [
            "أنشئ مصفوفة درجات بحجم معلوم وفهرسها وفرزها واعكسها، ولاحظ أن كل عملية على ذاكرة متجاورة سريعة متوقعة. ثم اجمع درجات واردة تدريجيًا في قائمة بسعة ابتدائية مقدرة، فلا نسخ نمو مهدر ولا حد حجم مسبق. الفرق الجوهري بنيوي: المصفوفة وعد حجم، والقائمة وعد نمو؛ اختيار الخاطئة يكلف إما نسخًا يدويًا متكررًا أو مرونة لا تحتاجها تخفي قصد الثبات. تعبيرات المجموعة الحديثة `[1, 2, 3]` تنشئ مصفوفة أو قائمة بحسب النوع المستهدف، وعامل الانتشار `..` يدمج مجموعات في مجموعة جديدة أنيقة.",
            "وكلف العمليات خريطة ذهنية واجبة: فهرسة ثابتة، وإضافة نهاية قائمة رخيصة متوسطًا، وإدخال أو حذف منتصف خطي الإزاحة، وبحث قيمة خطي الفحص، وفرز بكلفة مقارنة لوغاريتمية مضروبة. بحث ثنائي (`BinarySearch`) على قائمة مرتبة يجد بزمن لوغاريتمي لكنه يشترط ترتيبًا محفوظًا بعد كل تعديل. وحين تجمع آلاف العناصر في حلقة، سعة ابتدائية أو تجميع ثم تحويل يوفران نسخ نمو متكررًا؛ قياس بسيط بـ`Stopwatch` يجعل الفرق مرئيًا ويحوّل الحدس إلى قرار مهندس. ولا تعدّل مجموعة أثناء `foreach` عليها؛ اجمع التعديلات أو تجوّل نسخة.",
          ],
          en: [
            "Create a grades array of known size, index, sort, and reverse it, noting every operation on contiguous memory is fast and predictable. Then accumulate incoming grades gradually in a list with estimated initial capacity, so no wasted growth copying and no prior size limit. The essential difference is structural: the array is a size promise, the list a growth promise; choosing wrong costs either repeated manual copying or unneeded flexibility hiding fixedness intent. Modern collection expressions [1, 2, 3] create an array or list by target type, and the spread operator .. merges collections into an elegant new one.",
            "Operation costs are a mandatory mental map: constant indexing, cheap average end-addition to a list, linear-shifting middle insert or delete, linear-scanning value search, and sorting at comparison cost times logarithmic factor. BinarySearch on a sorted list finds in logarithmic time but requires order preserved after every change. When accumulating thousands of items in a loop, initial capacity or batch-then-convert saves repeated growth copying; a simple Stopwatch measurement makes the difference visible and turns intuition into an engineer's decision. And never modify a collection during foreach over it; collect changes or traverse a copy.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `int[] fixedScores = { 72, 95, 61, 88 };
Array.Sort(fixedScores);
Console.WriteLine($"sorted: {string.Join(", ", fixedScores)}");
Console.WriteLine($"highest: {fixedScores[^1]}");   // index from end

var incoming = new List<int>(capacity: 1000);       // no growth copies
incoming.AddRange(new[] { 40, 95, 77 });
incoming.Add(88);
incoming.Remove(40);
Console.WriteLine($"count={incoming.Count} first={incoming[0]}");
Console.WriteLine($"contains 95: {incoming.Contains(95)}");

// Collection expressions and spread: modern, readable construction.
int[] merged = [.. fixedScores, .. incoming, 100];
Console.WriteLine($"merged length: {merged.Length}");
foreach (int score in merged)
{
    if (score >= 90) Console.Write($"{score} ");
}
Console.WriteLine();`,
          explanation: {
            ar: "مصفوفة ثابتة تفرز وتفهرس من النهاية، وقائمة بسعة مقدرة تنمو بلا نسخ مهدر، وتعبيرات مجموعة وانتشار يدمجان بقراءة حديثة.",
            en: "A fixed array sorted and indexed from the end, a list with estimated capacity growing without wasted copying, and collection expressions with spread merging readably.",
          },
          expectedOutput:
            "sorted: 61, 72, 88, 95, highest 95, count=3 first=95, contains 95 True, merged length 8, then scores at least 90 listed.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: `Count` و`Capacity` شيئان مختلفان في القائمة",
            en: "Note: Count and Capacity are different things in a list",
          },
          body: {
            ar: "`Count` عدد العناصر الفعلي، و`Capacity` حجم المصفوفة الداخلية المحجوزة. نمو السعة مضاعفة عند الامتلاء؛ تعيينها ابتدائيًا عند معرفة الحجم التقريبي يلغي نسخًا متكررًا، وتقليصها بعد حذف ضخم يحرر ذاكرة محتجزة.",
            en: "Count is the actual element number; Capacity is the reserved internal array size. Capacity doubles when full; setting it initially when size is roughly known eliminates repeated copying, and trimming after huge deletion frees retained memory.",
          },
        },
      },
      {
        title: {
          ar: "قاموس ومجموعة تجزئة: بحث فوري وتفرد مضمون",
          en: "Dictionary and hash set: instant lookup and guaranteed uniqueness",
        },
        paragraphs: {
          ar: [
            "ابنِ فهرس طلاب برقمهم في قاموس، وابحث بـ`TryGetValue` فلا استثناء غياب ولا بحث مزدوج كما في فحص `ContainsKey` ثم فهرسة. عدّ تكرار كلمات نص بقاموس عدّاد نمط يومي في تحليل البيانات، وجمّع عناصر بمفتاح فئة قاموس قوائم. عقد المفتاح لا يرحم: نوع بمساواة وتجزئة متسقتين — السلاسل والأعداد و`record` جاهزة — وثبات كامل أثناء الإقامة في القاموس. ومقارنة مفاتيح سلاسل بقرار واعٍ: حساسية حالة افتراضيًا، و`StringComparer.OrdinalIgnoreCase` حين تعني الأسماء بلا حالة، واختيار خاطئ هنا أخطاء بحث صامتة.",
            "ومجموعة التجزئة تحسم العضوية والتفرد: وسوم فريدة، ومعرفات معالجة لمنع تكرار، وعمليات اتحاد وتقاطع بين مجموعتي صلاحيات. قارن بحث عضوية ألف عنصر في قائمة من مئة ألف ببحثه في مجموعة: الأول خطي لكل فحص فيتراكم تربيعيًا، والثاني ثابت تقريبًا. هذه ليست تحسينات دقيقة بل فرق خوارزمي يحوّل ثواني إلى أجزاء ثانية. احذر ترتيب تجول المجموعة والقاموس: غير مضمون تعاقديًا مهما بدا ثابتًا في تجربة، فمن يحتاج ترتيبًا يفرز صراحة أو يستخدم بنية مرتبة مخصصة. الجدول التالي مرجع اختيارك اليومي.",
          ],
          en: [
            "Build a student index by id in a dictionary, and look up with TryGetValue so no absence exception and no double lookup as in ContainsKey-then-index. Counting word frequencies with a counter dictionary is a daily data-analysis pattern, and grouping items by category key is a dictionary of lists. The key contract is unforgiving: a type with consistent equality and hashing—strings, numbers, and records are ready—and full immutability while residing in the dictionary. String-key comparison is a conscious decision: case-sensitive by default, StringComparer.OrdinalIgnoreCase when names mean case-insensitively, and a wrong choice here is silent lookup bugs.",
            "The hash set settles membership and uniqueness: unique tags, processed ids preventing duplicates, and union and intersection between permission sets. Compare membership checking a thousand items in a hundred-thousand list versus a set: the first is linear per check accumulating quadratically, the second near-constant. These are not micro-optimizations but an algorithmic difference turning seconds into fractions. Beware set and dictionary traversal order: contractually unguaranteed however stable it looks in a trial, so whoever needs order sorts explicitly or uses a dedicated sorted structure. The table below is your daily choice reference.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `var students = new Dictionary<int, string>
{
    [1] = "Sara",
    [2] = "Omar",
    [3] = "Lina",
};

if (students.TryGetValue(2, out string? name))
    Console.WriteLine($"student 2: {name}");
Console.WriteLine(students.TryGetValue(99, out _)
    ? "found" : "student 99 not found, handled without exception");

// Word counting: the counter-dictionary pattern.
var counts = new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase);
foreach (string word in "CSharp dotnet csharp Unity dotnet".Split(' '))
    counts[word] = counts.GetValueOrDefault(word) + 1;
foreach (var (word, count) in counts)
    Console.WriteLine($"{word}: {count}");

// HashSet: uniqueness and instant membership.
var tags = new HashSet<string> { "csharp", "dotnet", "csharp", "unity" };
Console.WriteLine($"unique tags: {tags.Count}, has unity: {tags.Contains("unity")}");
var required = new HashSet<string> { "csharp", "sql" };
Console.WriteLine($"missing: {string.Join(", ", required.Except(tags))}");`,
          explanation: {
            ar: "بحث قاموس آمن بـ`TryGetValue` وعدّ كلمات بمقارنة غير حساسة للحالة ومجموعة تفرد وعضوية وفرق مجموعات؛ كل بنية في جوهرها.",
            en: "Safe dictionary lookup with TryGetValue, case-insensitive word counting, and set uniqueness, membership, and difference; each structure at its essence.",
          },
          expectedOutput:
            "student 2: Omar, student 99 handled, word counts csharp 2 dotnet 2 unity 1 in some order, unique tags 3 has unity True, missing sql.",
        },
        table: {
          title: {
            ar: "جدول قرار: اختيار المجموعة بسؤال الحاجة",
            en: "Decision table: choosing the collection by need question",
          },
          headers: {
            ar: [
              "حاجتك الجوهرية",
              "المجموعة",
              "كلفة العملية المفتاحية",
              "احذر",
            ],
            en: [
              "Your essential need",
              "Collection",
              "Key operation cost",
              "Beware",
            ],
          },
          rows: [
            {
              cellsAr: [
                "حجم ثابت معلوم وفهرسة سريعة",
                "مصفوفة `Array`",
                "فهرسة وتجول بزمن ثابت وخطي متجاور",
                "إضافة تعني مصفوفة جديدة ونسخًا كاملًا",
              ],
              cellsEn: [
                "Known fixed size and fast indexing",
                "Array",
                "Constant indexing, contiguous linear traversal",
                "Adding means a new array and full copying",
              ],
            },
            {
              cellsAr: [
                "تجميع مترتب ينمو تدريجيًا",
                "`List<T>` بسعة مقدرة",
                "إضافة نهاية رخيصة متوسطًا وفهرسة ثابتة",
                "بحث عضوية خطي وإدخال منتصف مزيح",
              ],
              cellsEn: [
                "Ordered accumulation growing gradually",
                "List<T> with estimated capacity",
                "Cheap average end-add, constant indexing",
                "Linear membership search, shifting middle insert",
              ],
            },
            {
              cellsAr: [
                "بحث متكرر بمفتاح معلوم",
                "`Dictionary<TKey,TValue>`",
                "بحث وإضافة بزمن ثابت تقريبًا بالتجزئة",
                "مفتاح قابل للتعديل يضيع بتغير تجزئته",
              ],
              cellsEn: [
                "Repeated lookup by known key",
                "Dictionary<TKey,TValue>",
                "Near-constant lookup and add via hashing",
                "A mutable key gets lost when its hash changes",
              ],
            },
            {
              cellsAr: [
                "عضوية وتفرد وعمليات مجموعات",
                "`HashSet<T>`",
                "عضوية ثابتة تقريبًا واتحاد وتقاطع جاهزان",
                "ترتيب تجول غير مضمون تعاقديًا",
              ],
              cellsEn: [
                "Membership, uniqueness, set operations",
                "HashSet<T>",
                "Near-constant membership, ready union/intersection",
                "Traversal order contractually unguaranteed",
              ],
            },
            {
              cellsAr: [
                "تسلسل كسول أو عقد تجول فقط",
                "`IEnumerable<T>`",
                "سحب عند الطلب بلا تخزين وسيط",
                "لا عدد ولا فهرسة وإعادة تجول تعيد الحساب",
              ],
              cellsEn: [
                "Lazy sequence or traversal-only contract",
                "IEnumerable<T>",
                "Pull on demand with no intermediate storage",
                "No count or indexing; re-traversal recomputes",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: بحث `Contains` الخطي داخل حلقة فخ تربيعي صامت",
            en: "Warning: linear Contains inside a loop is a silent quadratic trap",
          },
          body: {
            ar: "فحص عضوية كل عنصر في قائمة كبيرة داخل حلقة يضرب حجمين في بعضهما؛ بيانات تجربة صغيرة تخفيه وبيانات إنتاج تفجّره ثواني ودقائق. حوّل جهة العضوية إلى `HashSet` أو فهرس قاموس قبل الحلقة، وقِس على حجم واقعي.",
            en: "Checking each item's membership in a large list inside a loop multiplies two sizes together; small trial data hides it and production data explodes it into seconds and minutes. Convert the membership side to a HashSet or dictionary index before the loop, and measure at realistic size.",
          },
        },
      },
      {
        title: {
          ar: "عقود الواجهات ونوافذ الذاكرة: لا تسرّب ولا تنسخ",
          en: "Interface contracts and memory windows: do not leak, do not copy",
        },
        paragraphs: {
          ar: [
            "صنف يدير قائمة داخلية ويعيدها مباشرة من خاصية يسلّم مفاتيح حالته لكل مستدعٍ: حذف وإضافة وفرز من الخارج يكسر ثوابت الصنف بصمت. العلاج إعادة واجهة قراءة فقط `IReadOnlyList<T>` أو نسخة دفاعية عند الحاجة لعزل كامل، وقبول `IEnumerable<T>` مدخلًا حتى يستطيع المستدعي تمرير أي تسلسل. هذا ذوق واجهات مكتبات ناضجة: مدخل واسع القبول، ومخرج ضيق الوعد، وحالة داخلية محمية. وحين تحتاج عددًا وفهرسة في المخرج فـ`IReadOnlyList` وعد كافٍ، وحين يكفي التجول فـ`IEnumerable` أضعف وأصدق. توثيق إعادة التجول وإمكان تغير المصدر جزء من عقد أي تسلسل كسول تعيده.",
            "ونوافذ `Span` تعالج شرائح بلا نسخ: اقطع أول كلمة من سلسلة بـ`AsSpan` وابحث وحلّل في مكانها، فلا سلاسل وسيطة ولا ضغط جامع. حدودها صارمة مقصودة: لا تخزين في حقول، ولا عبور حدود غير متزامنة، وعمر مرتبط بالمصدر؛ `Memory<T>` نظيرها القابل للتخزين حين تحتاج بقاء النافذة. في منطق أعمال يومي قد لا تكتبها، لكن واجهات تحليل حديثة تعيدها وتقبلها، وقراءتها بثقة مهارة واجبة. واجمع الخيوط: مجموعة صحيحة البنية، وعقد واجهة ضيق الوعد، ونافذة بلا نسخ عند حساسية الأداء؛ هذا مثلث بيانات `.NET` الحديث الناضج.",
          ],
          en: [
            "A class managing an internal list and returning it directly from a property hands keys to its state to every caller: external deletion, addition, and sorting silently break the class's invariants. The cure is returning a read-only IReadOnlyList<T> interface or a defensive copy when full isolation is needed, and accepting IEnumerable<T> as input so callers can pass any sequence. This is mature library API taste: wide-accepting input, narrow-promising output, protected internal state. When output needs count and indexing, IReadOnlyList is a sufficient promise; when traversal suffices, IEnumerable is weaker and honester. Documenting re-traversal and possible source change is part of any lazy sequence contract you return.",
            "Span windows process slices without copying: cut a string's first word with AsSpan, search and parse in place, with no intermediate strings or GC pressure. Its limits are deliberately strict: no field storage, no crossing async boundaries, lifetime tied to the source; Memory<T> is its storable counterpart when the window must persist. In daily business logic you may not write it, but modern parsing APIs return and accept it, and reading it confidently is a mandatory skill. Gather the threads: a correctly structured collection, a narrow-promise interface contract, and a copy-free window under performance sensitivity; this is modern .NET's mature data triangle.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `var roster = new Roster();
roster.Add("Sara");
roster.Add("Omar");

// Read-only view: callers can read, never mutate internal state.
IReadOnlyList<string> view = roster.Students;
Console.WriteLine($"students={view.Count} first={view[0]}");

// Span: slice and parse without allocating substrings.
string line = "Sara;95;active";
ReadOnlySpan<char> span = line.AsSpan();
int firstSep = span.IndexOf(';');
ReadOnlySpan<char> namePart = span[..firstSep];
ReadOnlySpan<char> rest = span[(firstSep + 1)..];
int secondSep = rest.IndexOf(';');
int score = int.Parse(rest[..secondSep]);
Console.WriteLine($"name={namePart.ToString()} score={score}");

class Roster
{
    private readonly List<string> _students = new();
    public IReadOnlyList<string> Students => _students;
    public void Add(string name)
    {
        if (string.IsNullOrWhiteSpace(name))
            throw new ArgumentException("Name required.", nameof(name));
        _students.Add(name.Trim());
    }
}`,
          explanation: {
            ar: "قائمة داخلية محمية خلف واجهة قراءة فقط وإضافة متحقق منها، وشريحة `Span` تحلّل سطرًا بلا سلاسل وسيطة مخصصة.",
            en: "An internal list protected behind a read-only interface with validated addition, and a Span slice parsing a line with no allocated intermediate strings.",
          },
          expectedOutput: "students=2 first=Sara, then name=Sara score=95.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اقبل واسعًا وأعد ضيقًا في واجهاتك",
            en: "Tip: accept wide and return narrow in your APIs",
          },
          body: {
            ar: "مدخل `IEnumerable<T>` يقبل قائمة ومصفوفة وتسلسلًا كسولًا، ومخرج `IReadOnlyList<T>` يعد بالقراءة والفهرسة دون تسريب تعديل. كل وعد إضافي في واجهة التزام صيانة؛ لا تعد بما لا يحتاجه المستدعي فعلًا.",
            en: "An IEnumerable<T> input accepts list, array, and lazy sequence, while an IReadOnlyList<T> output promises reading and indexing without leaking mutation. Every extra promise in an API is a maintenance commitment; do not promise what callers do not actually need.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: تعديل مجموعة أثناء تجولها بـ`foreach`",
          en: "Pitfall: modifying a collection during foreach traversal",
        },
        body: {
          ar: "إضافة أو حذف أثناء التجول يرمي استثناء تعديل صريحًا لأن المكرر يكتشف تغير البنية. اجمع التعديلات وطبّقها بعد الحلقة، أو تجوّل نسخة `ToList()`، أو احذف بحلقة عكسية بالفهرس حين يناسب.",
          en: "Adding or removing during traversal throws an explicit modification exception because the iterator detects structural change. Collect changes and apply them after the loop, traverse a ToList() copy, or delete with a reverse index loop when fitting.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: تسريب قائمة داخلية قابلة للتعديل من واجهة عامة",
          en: "Security pitfall: leaking a mutable internal list from a public API",
        },
        body: {
          ar: "إعادة قائمة صلاحيات أو جلسات داخلية مباشرة تتيح لمستدعٍ إضافة صلاحية أو حذف قيد أمان دون المرور بتحقق الصنف. أعد واجهة قراءة فقط أو نسخة دفاعية، واجعل كل تعديل يمر بدالة متحقق منها ومدققة.",
          en: "Returning an internal permissions or sessions list directly lets a caller add a permission or delete a security constraint bypassing class validation. Return a read-only interface or defensive copy, and route every mutation through a validated, audited method.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: مفتاح قاموس قابل للتعديل يضيع بتغير تجزئته",
          en: "Pitfall: a mutable dictionary key lost when its hash changes",
        },
        body: {
          ar: "كائن مفتاح تُعدَّل خصائصه الداخلة في التجزئة بعد إدخاله يبقى في موضع قديم بينما يبحث عنه البحث في موضع جديد فلا يجده أبدًا. مفاتيح غير قابلة للتعديل دائمًا: سلاسل وأعداد و`record` ثابتة الخصائص.",
          en: "A key object whose hash-relevant properties mutate after insertion stays in the old position while lookup searches the new one and never finds it. Keys are always immutable: strings, numbers, and records with fixed properties.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: فهرس مكتبة بقاموس ومجموعة وقياس فرق البحث",
          en: "Exercise 1: a library index with dictionary and set, measuring lookup difference",
        },
        prompt: {
          ar: "ولّد عشرة آلاف كتاب بمعرف ووسوم، وابنِ قاموس بحث بالمعرف ومجموعة وسوم فريدة، وقارن زمن ألف عملية بحث عضوية في قائمة مقابل مجموعة، واطبع الأزمنة والفرق، ثم ابحث عن كتاب غائب بـ`TryGetValue` وعالجه بلا استثناء.",
          en: "Generate ten thousand books with ids and tags, build a dictionary index by id and a unique-tag set, compare the time of a thousand membership lookups in a list versus a set, print times and difference, then look up an absent book with TryGetValue handling it without exception.",
        },
        requirements: {
          ar: [
            "قياس بـ`Stopwatch` على حجم واقعي لا عينة صغيرة تخفي الفرق الخوارزمي.",
            "بحث القاموس بـ`TryGetValue` فقط، وغياب معالج كبيانات لا استثناء.",
            "وسوم فريدة بمجموعة تجزئة وعددها مطبوع يثبت إزالة التكرار.",
          ],
          en: [
            "Stopwatch measurement at realistic size, not a small sample hiding the algorithmic difference.",
            "Dictionary lookup via TryGetValue only, absence handled as data not exception.",
            "Unique tags via hash set with printed count proving deduplication.",
          ],
        },
        hint: {
          ar: "ابحث عن عناصر في نهاية القائمة أو غائبة عنها لتظهر كلفة الفحص الخطي كاملة، وكرر البحث ألف مرة حتى يتجاوز زمن القياس ضجيج المؤقت.",
          en: "Search for items at the list's end or absent from it so full linear scan cost shows, and repeat lookup a thousand times so timing exceeds timer noise.",
        },
        solution: {
          language: "csharp",
          code: `using System.Diagnostics;

var books = new List<(int Id, string Tag)>(capacity: 10_000);
for (int i = 1; i <= 10_000; i++)
    books.Add((i, $"tag-{i % 50}"));

var byId = books.ToDictionary(b => b.Id);
var uniqueTags = new HashSet<string>(books.Select(b => b.Tag));
Console.WriteLine($"books={byId.Count} unique tags={uniqueTags.Count}");

var idList = books.Select(b => b.Id).ToList();
var idSet = new HashSet<int>(idList);

var watch = Stopwatch.StartNew();
int foundList = 0;
for (int probe = 9_001; probe <= 10_000; probe++)
    if (idList.Contains(probe)) foundList++;
watch.Stop();
Console.WriteLine($"list lookup: {watch.ElapsedMilliseconds} ms found={foundList}");

watch.Restart();
int foundSet = 0;
for (int probe = 9_001; probe <= 10_000; probe++)
    if (idSet.Contains(probe)) foundSet++;
watch.Stop();
Console.WriteLine($"set lookup: {watch.ElapsedMilliseconds} ms found={foundSet}");

Console.WriteLine(byId.TryGetValue(99_999, out _)
    ? "found" : "book 99999 absent, handled as data");`,
          explanation: {
            ar: "فهرس قاموس ومجموعة تجزئة يحوّلان بحثًا خطيًا متراكمًا إلى بحث ثابت، والقياس على حجم واقعي يجعل الفرق الخوارزمي مرئيًا بالأرقام.",
            en: "A dictionary index and hash set turn accumulating linear search into constant lookup, and measurement at realistic size makes the algorithmic difference visible in numbers.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: صنف مخزون بواجهة محمية وعقد قراءة فقط",
          en: "Exercise 2: an inventory class with protected interface and read-only contract",
        },
        prompt: {
          ar: "صمّم صنف مخزون بقاموس داخلي من رمز منتج إلى كمية، ودوال إضافة وسحب متحقق منها ترفض الكميات السالبة والسحب الزائد بنتائج صريحة، وخاصية تعيد واجهة قراءة فقط، ودالة تقبل `IEnumerable` رموز وتعيد المتوفر منها، مع إثبات أن المستدعي لا يستطيع تعديل الحالة الداخلية مباشرة.",
          en: "Design an inventory class with an internal dictionary from product code to quantity, validated add and withdraw methods rejecting negative quantities and over-withdrawal with explicit results, a property returning a read-only interface, and a method accepting an IEnumerable of codes returning those available, proving callers cannot mutate internal state directly.",
        },
        requirements: {
          ar: [
            "لا خاصية تعيد القاموس أو قائمة داخلية قابلة للتعديل؛ القراءة فقط أو نسخة دفاعية.",
            "كل تعديل عبر دالة متحقق منها تعيد نجاحًا وسببًا صريحين عند الرفض.",
            "دالة التوفر تقبل أي `IEnumerable<string>` وتعمل على قائمة ومصفوفة وتسلسل كسول دون تغيير.",
          ],
          en: [
            "No property returns the dictionary or a mutable internal list; read-only or defensive copy only.",
            "Every mutation through a validated method returning explicit success and reason on rejection.",
            "The availability method accepts any IEnumerable<string> and works on list, array, and lazy sequence unchanged.",
          ],
        },
        hint: {
          ar: "أعد `IReadOnlyDictionary<string,int>` من الخاصية فيقرأ المستدعي ويفهرس دون إضافة أو حذف، واجعل السحب يفحص التوفر بـ`TryGetValue` قبل أي تعديل حتى لا تفسد حالة جزئية عند الرفض.",
          en: "Return IReadOnlyDictionary<string,int> from the property so callers read and index without adding or removing, and make withdrawal check availability with TryGetValue before any mutation so rejection leaves no partial state.",
        },
        solution: {
          language: "csharp",
          code: `var inventory = new Inventory();
Console.WriteLine(inventory.Add("SKU-1", 50).Message);
Console.WriteLine(inventory.Withdraw("SKU-1", 20).Message);
Console.WriteLine(inventory.Withdraw("SKU-1", 999).Message);
Console.WriteLine(inventory.Add("SKU-2", -5).Message);

IReadOnlyDictionary<string, int> view = inventory.Stock;
Console.WriteLine($"SKU-1 in stock: {view["SKU-1"]}");

var wanted = new[] { "SKU-1", "SKU-9", "SKU-2" };
Console.WriteLine($"available: {string.Join(", ", inventory.Available(wanted))}");

class Inventory
{
    private readonly Dictionary<string, int> _stock = new();
    public IReadOnlyDictionary<string, int> Stock => _stock;

    public (bool Success, string Message) Add(string code, int quantity)
    {
        if (quantity <= 0) return (false, "rejected: quantity must be positive");
        _stock[code] = _stock.GetValueOrDefault(code) + quantity;
        return (true, $"added {quantity} of {code}");
    }

    public (bool Success, string Message) Withdraw(string code, int quantity)
    {
        if (quantity <= 0) return (false, "rejected: quantity must be positive");
        if (!_stock.TryGetValue(code, out int available) || available < quantity)
            return (false, "rejected: insufficient stock");
        _stock[code] = available - quantity;
        return (true, $"withdrew {quantity} of {code}");
    }

    public IEnumerable<string> Available(IEnumerable<string> codes) =>
        codes.Where(code => _stock.GetValueOrDefault(code) > 0);
}`,
          explanation: {
            ar: "حالة داخلية محمية خلف قراءة فقط وتعديل متحقق منه بنتائج صريحة، ومدخل `IEnumerable` واسع القبول؛ واجهة ناضجة لا تسرّب ولا تفرض بنية على مستدعيها.",
            en: "Internal state protected behind read-only access and validated mutation with explicit results, plus a wide-accepting IEnumerable input; a mature API that neither leaks nor imposes structure on callers.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مصفوفة لحجم ثابت متجاور، وقائمة بسعة مقدرة لتجميع مترتب ينمو، وفهرسة ثابتة في الاثنتين.",
      "قاموس لبحث مفتاح ثابت الزمن بـ`TryGetValue`، ومجموعة تجزئة لعضوية وتفرد وعمليات مجموعات.",
      "بحث خطي داخل حلقة فخ تربيعي؛ فهرس تجزئة قبل الحلقة وقياس على حجم واقعي يحسمان.",
      "اقبل `IEnumerable` واسعًا وأعد قراءة فقط ضيقة، ولا تسرّب مجموعة داخلية قابلة للتعديل أبدًا.",
      "`Span` و`Memory` نوافذ بلا نسخ لأداء حديث، واختيار المجموعة بأسئلة الوصول والترتيب والتفرد والمفتاح.",
    ],
    takeawaysEn: [
      "Array for fixed contiguous size, list with estimated capacity for growing ordered accumulation, constant indexing in both.",
      "Dictionary for constant-time key lookup via TryGetValue, hash set for membership, uniqueness, and set operations.",
      "Linear search inside a loop is a quadratic trap; a hash index before the loop and realistic-size measurement settle it.",
      "Accept IEnumerable widely and return narrow read-only views, never leaking a mutable internal collection.",
      "Span and Memory are copy-free windows for modern performance, and collection choice follows access, order, uniqueness, and key questions.",
    ],
    glossary: [
      {
        term: "List<T> / Array",
        definition: {
          ar: "المصفوفة حجم ثابت متجاور الذاكرة بفهرسة فورية، والقائمة مصفوفة داخلية تنمو مضاعفة لتجميع مترتب بلا حد مسبق.",
          en: "An array is fixed-size contiguous memory with instant indexing; a list is an internal doubling-growth array for ordered accumulation without a prior limit.",
        },
      },
      {
        term: "Dictionary / HashSet",
        definition: {
          ar: "بنيتا تجزئة: القاموس بحث قيمة بمفتاح بزمن ثابت تقريبًا، والمجموعة عضوية وتفرد وعمليات اتحاد وتقاطع بلا ترتيب مضمون.",
          en: "Hash structures: the dictionary looks up values by key in near-constant time; the set gives membership, uniqueness, and union/intersection without guaranteed order.",
        },
      },
      {
        term: "IEnumerable<T>",
        definition: {
          ar: "عقد تجول كسول فقط: عناصر تُسحب عند الطلب دون عدد أو فهرسة مضمونين، وهو أساس تركيب عمليات `LINQ`.",
          en: "A lazy traversal-only contract: items pulled on demand with no guaranteed count or indexing, the foundation of LINQ operation composition.",
        },
      },
      {
        term: "Hashing",
        definition: {
          ar: "تحويل مفتاح إلى موضع داخلي بدالة تجزئة متسقة مع المساواة، فيكون البحث ثابت الزمن تقريبًا مهما كبرت المجموعة.",
          en: "Turning a key into an internal position via a hash function consistent with equality, making lookup near-constant-time however large the collection.",
        },
      },
      {
        term: "Span<T> / Memory<T>",
        definition: {
          ar: "نوافذ على ذاكرة موجودة بلا نسخ أو تخصيص: `Span` على المكدّس فقط لمعالجة فورية، و`Memory` قابلة للتخزين والعبور غير المتزامن.",
          en: "Copy-free, allocation-free windows over existing memory: Span is stack-only for immediate processing; Memory is storable and crosses async boundaries.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// csharp-collections-arrays-lists-demo.js
// Simulates list growth, dictionary lookup, set membership, and spans.

// List with capacity thinking: doubling growth copies.
let capacity = 4;
let count = 0;
let copies = 0;
for (let i = 0; i < 100; i++) {
  if (count === capacity) { copies += count; capacity *= 2; }
  count++;
}
console.log("list count=" + count + " capacity=" + capacity + " growth copies=" + copies);

// Dictionary: key lookup without scanning.
const students = new Map([[1, "Sara"], [2, "Omar"], [3, "Lina"]]);
console.log("student 2: " + students.get(2));
console.log(students.has(99) ? "found" : "student 99 absent, handled as data");

// Word counting with a counter map.
const counts = new Map();
for (const word of "csharp dotnet csharp unity dotnet".split(" ")) {
  counts.set(word, (counts.get(word) || 0) + 1);
}
for (const entry of counts) console.log(entry[0] + ": " + entry[1]);

// HashSet vs list membership: operations counted, not guessed.
const bigList = [];
for (let i = 1; i <= 10000; i++) bigList.push(i);
const bigSet = new Set(bigList);
let listChecks = 0;
for (let probe = 9001; probe <= 10000; probe++) {
  for (const value of bigList) { listChecks++; if (value === probe) break; }
}
let setChecks = 0;
for (let probe = 9001; probe <= 10000; probe++) {
  setChecks++;
  bigSet.has(probe);
}
console.log("membership checks: list=" + listChecks + " set=" + setChecks);

// Span idea: slice a line without building many substrings.
const line = "Sara;95;active";
const firstSep = line.indexOf(";");
const name = line.slice(0, firstSep);
const score = Number(line.slice(firstSep + 1, line.indexOf(";", firstSep + 1)));
console.log("name=" + name + " score=" + score);`,
    quiz: [
      {
        questionAr:
          "فحص عضوية كل عنصر وارد في قائمة معرفات من مئتي ألف عنصر داخل حلقة، فتدهور الأداء تربيعيًا مع نمو البيانات. ما الإصلاح الخوارزمي؟",
        questionEn:
          "Checking each incoming item's membership in a two-hundred-thousand id list inside a loop degrades performance quadratically as data grows. What is the algorithmic fix?",
        optionsAr: [
          "فرز القائمة قبل الحلقة مع بقاء بحث `Contains` الخطي",
          "زيادة ذاكرة العملية لتسريع الفحص الخطي",
          "تحويل جهة العضوية إلى `HashSet` قبل الحلقة فيصبح كل فحص ثابت الزمن تقريبًا",
          "تقسيم الحلقة على خيوط متوازية مع البحث الخطي نفسه",
        ],
        optionsEn: [
          "Sorting the list before the loop while keeping linear Contains search",
          "Increasing process memory to speed linear scanning",
          "Converting the membership side to a HashSet before the loop so each check is near-constant-time",
          "Splitting the loop across parallel threads with the same linear search",
        ],
        answer: 2,
        explanationAr:
          "المشكلة ضرب حجمين خطيين؛ التجزئة تلغي الفحص المتنامي من جذره، بينما الفرز والتوازي والذاكرة تخفف ثابتًا ولا تغيّر طبيعة النمو.",
        explanationEn:
          "The problem is two linear sizes multiplied; hashing eliminates the growing scan at its root, while sorting, parallelism, and memory only ease a constant without changing growth nature.",
      },
      {
        questionAr:
          "كائن مفتاح في قاموس عُدّلت خاصية داخلة في تجزئته بعد إدخاله، فأصبح البحث عنه يفشل رغم وجوده في التجول. ما التفسير والقاعدة؟",
        questionEn:
          "A dictionary key object had a hash-relevant property mutated after insertion, so lookup fails despite it appearing in traversal. What is the explanation and rule?",
        optionsAr: [
          "القاموس يحتاج إعادة بناء دورية لتصحيح المواضع",
          "البحث حساس لحالة الأحرف في كل أنواع المفاتيح",
          "التجول يعرض نسخة قديمة محفوظة لا العناصر الفعلية",
          "الكائن بقي في موضع تجزئته القديمة والبحث يفتش في موضع الجديدة؛ مفاتيح القاموس غير قابلة للتعديل دائمًا",
        ],
        optionsEn: [
          "The dictionary needs periodic rebuilding to fix positions",
          "Lookup is case-sensitive for all key types",
          "Traversal shows a saved old copy, not actual elements",
          "The object stayed in its old hash position while lookup searches the new one; dictionary keys are always immutable",
        ],
        answer: 3,
        explanationAr:
          "موضع التخزين حُسب بالتجزئة وقت الإدخال؛ تغييرها لاحقًا يفصل العنصر عن بحثه نهائيًا، فالثبات عقد مفتاح لا تفضيل أسلوبي.",
        explanationEn:
          "Storage position was computed from the hash at insertion; changing it later permanently separates the element from its lookup, so immutability is a key contract, not a style preference.",
      },
      {
        questionAr:
          "صنف يعيد قائمته الداخلية مباشرة من خاصية عامة، فحذف مستدعٍ عناصر كسرت ثوابت الصنف وانهار لاحقًا بعيدًا عن السبب. ما التصميم الصحيح؟",
        questionEn:
          "A class returns its internal list directly from a public property; a caller deletes items breaking class invariants, crashing later far from the cause. What is the correct design?",
        optionsAr: [
          "توثيق تحذير في تعليق الخاصية بعدم التعديل",
          "إعادة واجهة قراءة فقط أو نسخة دفاعية، ومرور كل تعديل بدالة متحقق منها تحفظ الثوابت",
          "جعل القائمة ثابتة الحجم كمصفوفة تعاد مباشرة",
          "إخفاء الخاصية وجعل القائمة عامة الحقل لصدق الواجهة",
        ],
        optionsEn: [
          "Documenting a warning in the property comment against mutation",
          "Returning a read-only interface or defensive copy, routing every mutation through a validated method preserving invariants",
          "Making the list a fixed-size array returned directly",
          "Hiding the property and making the list a public field for API honesty",
        ],
        answer: 1,
        explanationAr:
          "التعليق لا يفرض شيئًا؛ عقد النوع نفسه يجب أن يمنع التعديل الخارجي، فتبقى الحالة تحت سيطرة دوال الصنف المتحقق منها وحدها.",
        explanationEn:
          "A comment enforces nothing; the type contract itself must prevent external mutation, keeping state under the class's validated methods alone.",
      },
      {
        questionAr:
          "دالة تقبل `List<string>` مدخلًا فيضطر مستدعون يملكون مصفوفة أو تسلسلًا كسولًا لتحويل بياناتهم قسرًا قبل الاستدعاء. ما توسيع العقد الصحيح؟",
        questionEn:
          "A method accepts List<string> input, forcing callers with an array or lazy sequence to convert their data before calling. What is the correct contract widening?",
        optionsAr: [
          "قبول `IEnumerable<string>` أضعف عقد يكفي للتجول، فيمر أي تسلسل دون تحويل أو نسخ",
          "إضافة تحميل زائد لكل نوع مجموعة ممكن",
          "قبول `object` وتحويله داخليًا بحسب نوعه",
          "طلب قائمة دائمًا وتوثيق التحويل واجبًا على المستدعي",
        ],
        optionsEn: [
          "Accept IEnumerable<string>, the weakest contract sufficient for traversal, so any sequence passes without conversion or copying",
          "Adding an overload for every possible collection type",
          "Accepting object and converting internally by its type",
          "Always requiring a list and documenting conversion as the caller's duty",
        ],
        answer: 0,
        explanationAr:
          "المدخل الواسع القبول مبدأ واجهات ناضجة: اطلب أقل وعد تحتاجه فعلًا، فيتسع الاستدعاء وتقل النسخ ويبقى التنفيذ حرًا داخليًا.",
        explanationEn:
          "Wide-accepting input is a mature API principle: request the least promise you actually need, widening callability, reducing copies, and keeping implementation free internally.",
      },
    ],
  },
  {
    slug: "csharp-unit-1-project",
    titleAr:
      "مشروع الوحدة الأولى: تطبيق وحدة تحكم لإدارة المصروفات بمعايير قبول قابلة للقياس، وبنية ملفات نظيفة، واختبارات يدوية وآلية",
    titleEn:
      "Unit 1 project: a console expense-manager application with measurable acceptance criteria, clean file structure, and manual and automated tests",
    summaryAr:
      "نختم الوحدة ببناء منتج كامل صغير يجمع كل ما تعلمته: تطبيق وحدة تحكم (`Console`) لإدارة المصروفات الشخصية يضيف مصروفًا بفئة ومبلغ وتاريخ ووصف، ويعرض قائمة مرتبة، ويحسب مجاميع شهرية وبحسب الفئة، ويبحث ويصفّي، ويحفظ البيانات في ملف `JSON` ويسترجعها عند الإقلاع. المشروع ليس تمرين صياغة بل محاكاة عمل مهني: معايير قبول قابلة للقياس بأرقام محددة تتحقق منها بنفسك، وبنية حل بثلاثة مشاريع (تطبيق ومكتبة منطق واختبارات)، وفصل منطق الأعمال عن واجهة وحدة التحكم حتى يُختبر دون طرفية. تطبّق فيه الأنواع الصحيحة (`decimal` للمال و`DateOnly` للتاريخ)، و`nullable` الصادق، وتعبيرات `switch` والأنماط، والدوال والصفوف، والقواميس والمجموعات، ومعالجة إدخال فاسد بـ`TryParse` دون انهيار واحد. وتختم باختبارات آلية تغطي المنطق الحرج وسيناريوهات يدوية موثقة، وبناء نظيف بلا تحذيرات جاهز للنشر كملف تنفيذي واحد.",
    summaryEn:
      "We close the unit by building a complete small product gathering everything you learned: a console application for personal expense management that adds an expense with category, amount, date, and description, displays a sorted list, computes monthly and per-category totals, searches and filters, and persists data to a JSON file restored at startup. The project is not a syntax exercise but a professional work simulation: measurable acceptance criteria with specific numbers you verify yourself, a three-project solution structure (application, logic library, tests), and business logic separated from the console interface so it is testable without a terminal. You apply correct types (decimal for money, DateOnly for dates), honest nullable, switch expressions and patterns, methods and tuples, dictionaries and sets, and bad-input handling with TryParse without a single crash. You finish with automated tests covering critical logic, documented manual scenarios, and a warning-free build ready to publish as a single executable.",
    duration: "135 دقيقة",
    source: "https://learn.microsoft.com/en-us/dotnet/core/testing/",
    prerequisitesAr: [
      "دروس الوحدة الستة كلها: النموذج الذهني والأدوات والأنواع والتحكم والدوال والمجموعات؛ المشروع يجمعها في منتج واحد.",
      "مشروع وحدة تحكم يعمل على جهازك وقدرة على إنشاء حل ومشاريع ومراجع بأوامر `dotnet CLI` دون مساعدة.",
      "لا حاجة لخبرة اختبارات سابقة؛ ننشئ مشروع اختبار أولًا هنا ونكتب اختباراتنا الأولى بقيادة معايير القبول.",
    ],
    prerequisitesEn: [
      "All six unit lessons: mental model, toolchain, types, control flow, methods, and collections; the project gathers them into one product.",
      "A working console project on your machine and the ability to create a solution, projects, and references with dotnet CLI commands unaided.",
      "No prior testing experience needed; we create a first test project here and write our first tests guided by acceptance criteria.",
    ],
    objectivesAr: [
      "بناء حل بثلاثة مشاريع: مكتبة منطق أعمال، وتطبيق وحدة تحكم رقيق، ومشروع اختبارات آلية، بمراجع صحيحة الاتجاه.",
      "تنفيذ إدارة مصروفات كاملة: إضافة وعرض وبحث وتصفية ومجاميع شهرية وفئوية وحفظ واسترجاع `JSON`.",
      "تحقيق معايير قبول قابلة للقياس بأرقام محددة في الدقة والسرعة والمتانة وتغطية الاختبارات.",
      "معالجة كل إدخال فاسد دون انهيار: مبالغ سالبة وتواريخ مستحيلة وفئات مجهولة وملف بيانات تالف.",
      "نشر التطبيق ملفًا تنفيذيًا واحدًا وبناء نظيف بلا تحذيرات مع توثيق تشغيل وسيناريوهات تحقق يدوية.",
    ],
    objectivesEn: [
      "Build a three-project solution: business-logic library, thin console application, and automated test project, with correctly directed references.",
      "Implement complete expense management: add, display, search, filter, monthly and category totals, and JSON persistence and restore.",
      "Meet measurable acceptance criteria with specific numbers for accuracy, speed, robustness, and test coverage.",
      "Handle every bad input without crashing: negative amounts, impossible dates, unknown categories, and a corrupt data file.",
      "Publish the application as a single executable with a warning-free build, run documentation, and manual verification scenarios.",
    ],
    explanationAr: [
      "بنية المشروع أول قرار مهني: حل واحد بثلاثة مشاريع واتجاه مراجع صارم. مكتبة المنطق (`ExpenseTracker.Core`) تحمل نموذج المصروف وخدمة الإدارة والحسابات والحفظ، ولا تعرف شيئًا عن وحدة التحكم أو الطرفية. تطبيق وحدة التحكم (`ExpenseTracker.Cli`) طبقة رقيقة تقرأ الأوامر وتعرض النتائج وتستدعي المنطق، فيمكن استبدالها غدًا بواجهة ويب أو هاتف دون لمس قلب النظام. مشروع الاختبارات (`ExpenseTracker.Tests`) يرجع إلى المكتبة وحدها ويختبر المنطق مباشرة دون محاكاة طرفية. هذا الفصل ليس ترفًا معماريًا: منطق مخلوط بقراءة وحدة تحكم لا يُختبر آليًا، وكل تغيير واجهة يهدد الحسابات. اتجاه المراجع سهم واحد: التطبيق والاختبارات يشيران إلى المكتبة، والمكتبة لا تشير إلى شيء من عائلتها.",
      "نموذج البيانات يطبّق درس الأنواع حرفيًا: المصروف `record` بمعرف `Guid` ومبلغ `decimal` موجب وتاريخ `DateOnly` وفئة تعداد (`enum`) مغلق ووصف `string` وملاحظة اختيارية `string?`. الفئة تعداد لا نص حر، فيمنع المترجم فئات إملائية متناثرة ويفرض شمولية تعبيرات `switch` على كل فئة جديدة. التحقق عند حدود الإنشاء: مبلغ موجب لا يتجاوز حدًا معقولًا، وتاريخ لا يتجاوز اليوم بسنة مستقبلية، ووصف غير فارغ بطول محدد؛ بيانات فاسدة لا تدخل النظام أصلًا فلا تحتاج دفاعًا في كل حساب لاحق. الخدمة تدير قائمة داخلية محمية خلف واجهة قراءة فقط، وفهرس قاموس بالمعرف لبحث فوري، وحسابات مجاميع بقواميس تجميع بحسب الفئة والشهر. كل عملية تعديل تعيد نتيجة صريحة نجاحًا وسببًا، فلا استثناء لمتوقع ولا قيمة سحرية.",
      "**معايير القبول القابلة للقياس** قلب المشروع المهني، وكلها أرقام تتحقق منها لا انطباعات: دقة مالية تامة بجمع 1000 مصروف قيمته 0.10 فيكون المجموع 100.00 بالضبط لا 99.999، وأداء بتحميل 10000 مصروف وحساب مجاميع الفئات في أقل من ثانية واحدة على جهاز عادي، ومتانة بعشرين إدخالًا فاسدًا متنوعًا لا ينهار معها التطبيق ولا يفقد بيانات سليمة، وحفظ واسترجاع بلا فقد لعنصر واحد من 10000 بعد إعادة تشغيل، وتغطية اختبارات آلية لا تقل عن 15 اختبارًا تغطي الإضافة والرفض والحسابات والبحث والحفظ، وبناء بلا أي تحذير مع `TreatWarningsAsErrors`. اكتب هذه المعايير قبل الكود وحوّل كلًا منها اختبارًا آليًا أو سيناريو يدويًا موثقًا بخطوات ونتائج متوقعة؛ مشروع بلا معايير قبول مشروع لا يعرف صاحبه متى انتهى.",
      "الحفظ في ملف `JSON` بمكتبة `System.Text.Json` المدمجة: تسلسل قائمة المصروفات عند كل تعديل أو عند الإغلاق النظيف، واسترجاع عند الإقلاع مع معالجة ملف غائب كبداية فارغة مشروعة وملف تالف كخطأ يُبلَّغ ويُحفظ نسخة احتياطية منه قبل البدء فارغًا، فلا ضياع صامت لبيانات مستخدم. الكتابة الآمنة بملف مؤقت ثم استبدال ذري تحمي من انقطاع أثناء الحفظ يترك ملفًا نصف مكتوب. واجهة الأوامر أوامر نصية واضحة: إضافة وعرض ومجموع وبحث وخروج، تُحلَّل بأنماط قوائم كما تعلمت، وكل إدخال رقمي وتاريخي يمر بـ`TryParse` بثقافة ثابتة ورسائل خطأ ترشد للإصلاح. الاختبارات الآلية بإطار `xUnit` من قالب `dotnet new xunit` تختبر المنطق بوحدات صغيرة مسماة بسيناريو ونتيجة، وسيناريوهات يدوية موثقة تغطي تجربة الطرفية الكاملة من الإقلاع إلى النشر.",
    ],
    explanationEn: [
      "Project structure is the first professional decision: one solution, three projects, strict reference direction. The logic library (ExpenseTracker.Core) holds the expense model, management service, calculations, and persistence, knowing nothing of console or terminal. The console application (ExpenseTracker.Cli) is a thin layer reading commands, displaying results, and calling logic, replaceable tomorrow by a web or mobile interface without touching the system's heart. The test project (ExpenseTracker.Tests) references the library alone and tests logic directly without terminal simulation. This separation is not architectural luxury: logic mixed with console reading cannot be automated-tested, and every interface change threatens calculations. Reference direction is one arrow: application and tests point to the library; the library points to nothing in its family.",
      "The data model applies the types lesson literally: an expense record with Guid identifier, positive decimal amount, DateOnly date, closed enum category, string description, and optional string? note. Category is an enum, not free text, so the compiler prevents scattered spelling variants and enforces switch-expression exhaustiveness over every new category. Validation at creation boundaries: a positive amount not exceeding a sane limit, a date not beyond one future year, a non-empty description of bounded length; corrupt data never enters the system, so no defense is needed in every later calculation. The service manages an internal list protected behind a read-only interface, a dictionary index by identifier for instant lookup, and total calculations via grouping dictionaries by category and month. Every mutating operation returns an explicit success-and-reason result—no exception for the expected, no magic value.",
      "**Measurable acceptance criteria** are the professional project's heart, all numbers you verify, not impressions: exact financial accuracy summing 1000 expenses of 0.10 to exactly 100.00, not 99.999; performance loading 10000 expenses and computing category totals in under one second on an ordinary machine; robustness across twenty varied bad inputs with no crash and no loss of sound data; persistence without losing one of 10000 items after restart; automated test coverage of at least 15 tests covering addition, rejection, calculations, search, and persistence; and a build with zero warnings under TreatWarningsAsErrors. Write these criteria before code and turn each into an automated test or documented manual scenario with steps and expected results; a project without acceptance criteria is one whose owner does not know when it is done.",
      "Persistence uses a JSON file with the built-in System.Text.Json library: serializing the expense list on every change or clean shutdown, restoring at startup while treating a missing file as a legitimate empty start and a corrupt file as a reported error backed up before starting empty, so no silent user-data loss. Safe writing via a temporary file then atomic replacement protects against interruption mid-save leaving a half-written file. The command interface is clear text commands—add, list, total, search, exit—parsed by list patterns as you learned, with every numeric and date input passing TryParse in invariant culture and error messages guiding correction. Automated tests with the xUnit framework from the dotnet new xunit template test logic in small scenario-and-result-named units, and documented manual scenarios cover the full terminal experience from startup to publishing.",
    ],
    sections: [
      {
        title: {
          ar: "النموذج والخدمة: قلب منطق لا يعرف الطرفية",
          en: "Model and service: a logic heart that does not know the terminal",
        },
        paragraphs: {
          ar: [
            "ابدأ بالمكتبة: تعداد فئات مغلق، وسجل مصروف غير قابل للتعديل بعد الإنشاء، وخدمة تدير قائمة محمية وفهرس معرفات وحسابات تجميع. التحقق في دالة إنشاء واحدة يعيد نتيجة صريحة، فلا مصروف فاسد يوجد في النظام أصلًا. المجاميع بحسب الفئة قاموس تجميع يبنى في مرور واحد، والمجموع الشهري تصفية بسنة وشهر ثم جمع عشري تام. لاحظ غياب أي `Console` عن المكتبة كلها؛ هذا الغياب هو قابلية الاختبار والاستبدال معًا. وكل دالة عامة عقدها في توقيعها: مدخلات بأنواع صادقة وإرجاع يعلن النجاح والفشل والغياب صراحة.",
            "معايير هذه الطبقة قابلة للقياس مباشرة: جمع ألف مصروف بعشرة قروش يعطي مئة بالضبط، ورفض مبلغ صفر وسالب وفوق الحد، وبحث معرف موجود وغائب، ومجاميع فئات تطابق حسابًا يدويًا على عينة معلومة. اكتب هذه كاختبارات قبل الواجهة أو معها، فهي شبكة أمان كل تعديل لاحق. وسرعة التجميع على عشرة آلاف عنصر تقاس وتوثق؛ قاموس التجميع مرور واحد خطي فيتوقع أجزاء ثانية، وأي تدهور مستقبلي يظهر رقمًا لا شعورًا. هكذا يبنى قلب يثق به التطبيق والاختبارات والمستقبل معًا.",
          ],
          en: [
            "Start with the library: a closed category enum, an immutable-after-creation expense record, and a service managing a protected list, identifier index, and grouping calculations. Validation in one creation method returns an explicit result, so no corrupt expense exists in the system at all. Per-category totals are a grouping dictionary built in one pass; the monthly total filters by year and month then sums in exact decimal. Notice the absence of any Console from the whole library; that absence is testability and replaceability together. Every public method's contract is in its signature: honestly typed inputs and returns declaring success, failure, and absence explicitly.",
            "This layer's criteria are directly measurable: summing a thousand ten-cent expenses gives exactly one hundred, rejecting zero, negative, and over-limit amounts, looking up present and absent identifiers, and category totals matching hand calculation on a known sample. Write these as tests before or with the interface; they are the safety net for every later change. Grouping speed over ten thousand items is measured and documented; dictionary grouping is one linear pass expecting fractions of a second, and any future degradation shows as a number, not a feeling. Thus a heart is built that application, tests, and future all trust.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `namespace ExpenseTracker.Core;

public enum Category { Food, Transport, Housing, Health, Education, Other }

public record Expense(Guid Id, decimal Amount, DateOnly Date,
                      Category Category, string Description, string? Note);

public class ExpenseService
{
    private readonly List<Expense> _expenses = new();
    private readonly Dictionary<Guid, Expense> _byId = new();

    public IReadOnlyList<Expense> All => _expenses;
    public decimal GrandTotal => _expenses.Sum(e => e.Amount);

    public (bool Success, string Message) Add(
        decimal amount, DateOnly date, Category category,
        string description, string? note = null)
    {
        if (amount <= 0m) return (false, "amount must be positive");
        if (amount > 1_000_000m) return (false, "amount exceeds sane limit");
        if (string.IsNullOrWhiteSpace(description))
            return (false, "description required");
        if (date > DateOnly.FromDateTime(DateTime.Today).AddYears(1))
            return (false, "date too far in the future");

        var expense = new Expense(Guid.NewGuid(), amount, date,
                                  category, description.Trim(), note);
        _expenses.Add(expense);
        _byId[expense.Id] = expense;
        return (true, $"added {amount:C} {category}");
    }

    public IReadOnlyDictionary<Category, decimal> TotalsByCategory()
    {
        var totals = new Dictionary<Category, decimal>();
        foreach (var expense in _expenses)
            totals[expense.Category] =
                totals.GetValueOrDefault(expense.Category) + expense.Amount;
        return totals;
    }

    public decimal MonthlyTotal(int year, int month) =>
        _expenses.Where(e => e.Date.Year == year && e.Date.Month == month)
                 .Sum(e => e.Amount);
}`,
          explanation: {
            ar: "نموذج بأنواع صادقة وخدمة محمية الحالة وتحقق حدودي ونتائج صريحة وتجميع قاموسي؛ قلب منطق كامل بلا سطر وحدة تحكم واحد.",
            en: "A model with honest types, a state-protected service with boundary validation, explicit results, and dictionary grouping; a complete logic heart without one console line.",
          },
          expectedOutput:
            "Library code compiling warning-free; behavior proven by the automated tests in the third section.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: التحقق عند الباب يغني عن الدفاع في كل غرفة",
            en: "Note: validation at the door spares defense in every room",
          },
          body: {
            ar: "مصروف لا يولد إلا صحيحًا يعني حسابات لا تفحص إشارة مبلغ ولا فراغ وصف في كل مرة. ركّز التحقق في نقاط الإنشاء والتعديل، وافترض الصحة داخل النظام بثقة موثقة بالاختبارات.",
            en: "An expense born only valid means calculations never recheck amount sign or empty description each time. Concentrate validation at creation and mutation points, and assume soundness inside the system with test-documented confidence.",
          },
        },
      },
      {
        title: {
          ar: "واجهة الأوامر والحفظ: طبقة رقيقة وبيانات لا تضيع",
          en: "Command interface and persistence: a thin layer and data that does not vanish",
        },
        paragraphs: {
          ar: [
            "تطبيق وحدة التحكم حلقة أوامر تُحلَّل بأنماط قوائم: إضافة تطلب حقولًا وتحوّلها بـ`TryParse` بثقافة ثابتة ورسائل إصلاح واضحة، وعرض يطبع جدولًا محاذى الأعمدة مرتبًا بالتاريخ، ومجموع يعرض فئات وشهرًا، وبحث يصفّي بوصف أو فئة، وخروج يحفظ وينهي نظيفًا. كل منطق قرار وحساب يستدعى من المكتبة؛ الواجهة تترجم نصًا إلى استدعاءات ونتائج إلى نص فقط. إدخال فاسد في أي حقل يعيد الطلب أو يلغي العملية برسالة، ولا ينهار التطبيق ولا يفقد ما سبق. عشرون إدخالًا فاسدًا في معيار المتانة سيناريو يدوي موثق تنفذه وتسجل نتيجته.",
            "الحفظ ملف `JSON` بجانب التطبيق أو في مجلد بيانات مستخدم، يكتب بملف مؤقت واستبدال ذري عند كل تعديل ناجح، ويسترجع عند الإقلاع بمعالجة ثلاثية: غائب بداية فارغة، وسليم استرجاع كامل بعدّ عناصر يطابق المحفوظ، وتالف نسخة احتياطية وبلاغ واضح وبداية فارغة بقرار مستخدم لا صمت. معيار الاسترجاع رقم: عشرة آلاف عنصر تحفظ ويعاد تشغيل التطبيق فيظهر العدد والمجموع مطابقين قبل الحفظ بالضبط. وسرعة الإقلاع والتحميل على هذا الحجم أقل من ثانية معيار أداء يقاس بمؤقت ويوثق في ملف المشروع.",
          ],
          en: [
            "The console application is a command loop parsed by list patterns: add prompts for fields and converts them with TryParse in invariant culture and clear correction messages, list prints a column-aligned table sorted by date, total shows categories and month, search filters by description or category, and exit saves and ends cleanly. Every decision and calculation logic is called from the library; the interface only translates text into calls and results into text. Bad input in any field re-prompts or cancels the operation with a message, never crashing the application or losing what came before. Twenty bad inputs in the robustness criterion are a documented manual scenario you execute and record.",
            "Persistence is a JSON file beside the application or in a user data folder, written via temporary file and atomic replacement on every successful change, restored at startup with three-way handling: missing means empty start, sound means full restore with item count matching what was saved, corrupt means backup copy, clear report, and empty start by user decision, not silence. The restore criterion is a number: ten thousand items saved, application restarted, count and total appearing exactly matching pre-save values. Startup and load speed at this size under one second is a performance criterion measured with a timer and documented in the project file.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `using System.Globalization;
using System.Text.Json;
using ExpenseTracker.Core;

var service = new ExpenseService();
string dataPath = "expenses.json";

// Restore: missing = empty start, corrupt = backup + report.
if (File.Exists(dataPath))
{
    try
    {
        var saved = JsonSerializer.Deserialize<List<Expense>>(
            File.ReadAllText(dataPath)) ?? new();
        foreach (var e in saved)
            service.Add(e.Amount, e.Date, e.Category, e.Description, e.Note);
        Console.WriteLine($"restored {service.All.Count} expenses");
    }
    catch (JsonException)
    {
        File.Copy(dataPath, dataPath + ".corrupt.bak", overwrite: true);
        Console.WriteLine("data file corrupt; backup saved, starting empty");
    }
}

void Save()
{
    string temp = dataPath + ".tmp";
    File.WriteAllText(temp, JsonSerializer.Serialize(service.All));
    File.Move(temp, dataPath, overwrite: true);   // atomic replacement
}

// Command loop parsed by list patterns.
while (true)
{
    Console.Write("> ");
    string[] parts = (Console.ReadLine() ?? "exit")
        .Split(' ', StringSplitOptions.RemoveEmptyEntries);
    string outcome = parts switch
    {
        [] => "commands: add <amount> <category> <description> | list | total | exit",
        ["exit"] => "bye",
        ["list"] => string.Join("\\n", service.All
            .OrderBy(e => e.Date)
            .Select(e => $"{e.Date:yyyy-MM-dd} {e.Category,-10} {e.Amount,10:C} {e.Description}")),
        ["total"] => $"grand total: {service.GrandTotal:C}",
        ["add", var amountText, var categoryText, .. var words] =>
            AddCommand(amountText, categoryText, string.Join(' ', words)),
        _ => "unknown command; type list, total, add, or exit",
    };
    Console.WriteLine(outcome);
    if (parts is ["exit"]) break;
}

string AddCommand(string amountText, string categoryText, string description)
{
    if (!decimal.TryParse(amountText, NumberStyles.Number,
                          CultureInfo.InvariantCulture, out decimal amount))
        return "error: amount must be a number like 125.50";
    if (!Enum.TryParse<Category>(categoryText, ignoreCase: true, out var category))
        return "error: category must be Food, Transport, Housing, Health, Education, or Other";
    var (ok, message) = service.Add(amount,
        DateOnly.FromDateTime(DateTime.Today), category, description);
    if (ok) Save();
    return message;
}`,
          explanation: {
            ar: "استرجاع ثلاثي المعالجة وحفظ ذري وحلقة أوامر بأنماط قوائم وتحويل آمن؛ واجهة رقيقة تترجم نصًا ولا تملك منطقًا.",
            en: "Three-way restore handling, atomic saving, a list-pattern command loop, and safe conversion; a thin interface translating text and owning no logic.",
          },
          expectedOutput:
            "Restored count at startup, then an interactive prompt where add, list, total, and exit work, bad amounts and categories produce clear errors, and data survives restart.",
        },
        table: {
          title: {
            ar: "جدول معايير قبول قابلة للقياس للمشروع",
            en: "Measurable acceptance criteria table for the project",
          },
          headers: {
            ar: ["المعيار", "الرقم المطلوب", "طريقة التحقق", "نوع التحقق"],
            en: [
              "Criterion",
              "Required number",
              "Verification method",
              "Verification kind",
            ],
          },
          rows: [
            {
              cellsAr: [
                "دقة مالية عشرية",
                "1000 × 0.10 = 100.00 بالضبط",
                "اختبار آلي يجمع ويقارن مساواة تامة",
                "آلي",
              ],
              cellsEn: [
                "Decimal financial accuracy",
                "1000 x 0.10 = exactly 100.00",
                "Automated test summing and comparing exact equality",
                "Automated",
              ],
            },
            {
              cellsAr: [
                "أداء تحميل وتجميع",
                "10000 عنصر ومجاميع فئات في أقل من ثانية",
                "قياس مؤقت موثق على جهاز عادي",
                "آلي أو يدوي مقاس",
              ],
              cellsEn: [
                "Load and grouping performance",
                "10000 items and category totals under one second",
                "Documented timer measurement on an ordinary machine",
                "Automated or measured manual",
              ],
            },
            {
              cellsAr: [
                "متانة إدخال فاسد",
                "20 إدخالًا فاسدًا بلا انهيار ولا فقد بيانات",
                "سيناريو يدوي موثق بخطوات ونتائج متوقعة",
                "يدوي موثق",
              ],
              cellsEn: [
                "Bad-input robustness",
                "20 bad inputs with no crash and no data loss",
                "Documented manual scenario with steps and expected results",
                "Documented manual",
              ],
            },
            {
              cellsAr: [
                "حفظ واسترجاع بلا فقد",
                "10000 عنصر بعد إعادة تشغيل بعدد ومجموع مطابقين",
                "حفظ وإعادة تشغيل ومقارنة عدد ومجموع",
                "آلي ويدوي",
              ],
              cellsEn: [
                "Lossless persistence and restore",
                "10000 items after restart with matching count and total",
                "Save, restart, compare count and total",
                "Automated and manual",
              ],
            },
            {
              cellsAr: [
                "تغطية اختبارات وبناء نظيف",
                "15 اختبارًا آليًا ناجحًا وصفر تحذيرات بناء",
                "`dotnet test` و`dotnet build` بخرج موثق",
                "آلي",
              ],
              cellsEn: [
                "Test coverage and clean build",
                "15 passing automated tests and zero build warnings",
                "dotnet test and dotnet build with documented output",
                "Automated",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ملف بيانات تالف لا يعني بداية صامتة فارغة",
            en: "Warning: a corrupt data file does not mean a silent empty start",
          },
          body: {
            ar: "ابتلاع خطأ تحليل `JSON` والبدء فارغًا يمحو تاريخ مصروفات مستخدم بلا علمه عند أول حفظ تالٍ. انسخ التالف احتياطيًا، وبلّغ بوضوح، واترك قرار البدء الفارغ للمستخدم؛ بيانات الناس أمانة لا تفصيلة تنفيذ.",
            en: "Swallowing a JSON parse error and starting empty erases a user's expense history unknowingly at the next save. Back up the corrupt file, report clearly, and leave the empty-start decision to the user; people's data is a trust, not an implementation detail.",
          },
        },
      },
      {
        title: {
          ar: "اختبارات آلية ونشر: إثبات أن المشروع انتهى فعلًا",
          en: "Automated tests and publishing: proving the project is truly done",
        },
        paragraphs: {
          ar: [
            "مشروع اختبار `xUnit` يرجع إلى المكتبة وحدها، وكل اختبار سيناريو مسمى بوضوح: إضافة صحيحة تنجح، ومبلغ سالب يرفض، ومجموع ألف عشرة قروش دقيق، ومجاميع فئات تطابق عينة، وبحث غائب يعيد غيابًا صريحًا. نمط الاختبار ثلاثي: تجهيز (`Arrange`) وفعل (`Act`) وتأكيد (`Assert`)، واختبار واحد يتحقق من سلوك واحد حتى يدل فشله على سببه مباشرة. خمسة عشر اختبارًا حد أدنى معيار قبول، وتشغيلها `dotnet test` قبل كل حفظ عادة لا احتفال نهاية مشروع. اختبار أداء العشرة آلاف عنصر بحد زمني سخي يوثق الرقم دون هشاشة تقلب أجهزة.",
            "والنشر خاتمة مهنية: `dotnet publish` بنمط إصدار وملف تنفيذي واحد لمنصة هدفك، وتجربة تشغيله من مجلد نظيف بلا ملف بيانات ثم ببيانات محفوظة، وتوثيق `README` فيه أوامر البناء والتشغيل والاختبار ومعايير القبول ونتائج تحققها الفعلية بأرقامها. سيناريوهات يدوية موثقة تغطي ما لا تغطيه الآلية: تجربة أوامر كاملة، وعشرون إدخالًا فاسدًا، وملف تالف، وإعادة تشغيل. مشروع تنتهي معاييره موثقة محققة بالأرقام مشروع تستطيع عرضه في مقابلة أو ملف أعمال بثقة، وهو بوابتك لوحدة الكائنات التالية حيث يتحول هذا النموذج إلى تصميم أصناف ووراثة وواجهات أعمق.",
          ],
          en: [
            "The xUnit test project references the library alone, and each test is a clearly named scenario: valid addition succeeds, negative amount is rejected, a thousand ten-cent sum is exact, category totals match a sample, absent lookup returns explicit absence. The test pattern is threefold: arrange, act, assert, with one test verifying one behavior so its failure points directly at its cause. Fifteen tests are the acceptance-criterion minimum, and running dotnet test before every commit is a habit, not an end-of-project celebration. A ten-thousand-item performance test with a generous time bound documents the number without device-fluctuation fragility.",
            "Publishing is the professional finale: dotnet publish in release mode as a single executable for your target platform, a trial run from a clean folder with no data file then with saved data, and README documentation with build, run, and test commands, acceptance criteria, and their actual verified results in numbers. Documented manual scenarios cover what automation does not: a full command experience, twenty bad inputs, a corrupt file, and restart. A project whose criteria end documented and met in numbers is one you can present in an interview or portfolio with confidence, and your gateway to the next objects unit where this model becomes deeper class, inheritance, and interface design.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `using ExpenseTracker.Core;
using Xunit;

public class ExpenseServiceTests
{
    private static ExpenseService Seeded()
    {
        var service = new ExpenseService();
        service.Add(100m, new DateOnly(2026, 12, 1), Category.Food, "groceries");
        service.Add(50m, new DateOnly(2026, 12, 2), Category.Transport, "metro");
        service.Add(25m, new DateOnly(2026, 12, 3), Category.Food, "coffee");
        return service;
    }

    [Fact]
    public void Add_ValidExpense_Succeeds()
    {
        var service = new ExpenseService();
        var (ok, _) = service.Add(10m, DateOnly.FromDateTime(DateTime.Today),
                                  Category.Food, "snack");
        Assert.True(ok);
        Assert.Equal(1, service.All.Count);
    }

    [Fact]
    public void Add_NegativeAmount_IsRejected()
    {
        var service = new ExpenseService();
        var (ok, message) = service.Add(-5m, DateOnly.FromDateTime(DateTime.Today),
                                        Category.Food, "bad");
        Assert.False(ok);
        Assert.Contains("positive", message);
        Assert.Empty(service.All);
    }

    [Fact]
    public void GrandTotal_ThousandDimes_IsExactlyOneHundred()
    {
        var service = new ExpenseService();
        for (int i = 0; i < 1000; i++)
            service.Add(0.10m, new DateOnly(2026, 12, 1), Category.Other, "dime");
        Assert.Equal(100.00m, service.GrandTotal);   // decimal exactness
    }

    [Fact]
    public void TotalsByCategory_MatchesHandCalculation()
    {
        var totals = Seeded().TotalsByCategory();
        Assert.Equal(125m, totals[Category.Food]);
        Assert.Equal(50m, totals[Category.Transport]);
    }

    [Fact]
    public void MonthlyTotal_FiltersByYearAndMonth()
    {
        var service = Seeded();
        Assert.Equal(175m, service.MonthlyTotal(2026, 12));
        Assert.Equal(0m, service.MonthlyTotal(2026, 11));
    }
}`,
          explanation: {
            ar: "اختبارات سيناريو مسماة بتجهيز وفعل وتأكيد تثبت الدقة العشرية والرفض والتجميع والتصفية؛ معايير قبول تحولت كودًا يحرس المشروع دائمًا.",
            en: "Scenario-named tests with arrange, act, and assert proving decimal exactness, rejection, grouping, and filtering; acceptance criteria turned into code guarding the project permanently.",
          },
          expectedOutput:
            "dotnet test reports all tests passing, including exact 100.00 total for a thousand dimes.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سمِّ الاختبار بسيناريو ونتيجة يقرأهما غير المبرمج",
            en: "Tip: name tests by scenario and result a non-programmer can read",
          },
          body: {
            ar: "اسم مثل `Add_NegativeAmount_IsRejected` وثيقة سلوك وبلاغ فشل واضح معًا. قائمة أسماء اختبارات مشروعك يجب أن تقرأ كمواصفة منتج؛ إن لم تقرأ كذلك فتغطيتك ناقصة أو تسميتك غامضة.",
            en: "A name like Add_NegativeAmount_IsRejected is behavior documentation and a clear failure report together. Your project's test-name list should read like a product specification; if it does not, coverage is missing or naming is obscure.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: منطق أعمال مخلوط بقراءة وحدة تحكم لا يُختبر",
          en: "Pitfall: business logic mixed with console reading cannot be tested",
        },
        body: {
          ar: "حساب داخل حلقة قراءة طرفية يعني اختبارًا يدويًا بطيئًا لكل تغيير وخوفًا من لمس الكود. افصل مكتبة منطق نقية من أول يوم، واجعل الواجهة ترجمة نص فقط؛ الفصل المتأخر بعد نمو المشروع جراحة مؤلمة.",
          en: "Calculation inside a terminal reading loop means slow manual testing for every change and fear of touching code. Separate a pure logic library from day one and make the interface text translation only; late separation after growth is painful surgery.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: ملف بيانات بلا حدود حجم أو تحقق عند الاسترجاع",
          en: "Security pitfall: a data file with no size limit or restore validation",
        },
        body: {
          ar: "ملف `JSON` ضخم أو مصمم خبيثًا قد يستنزف ذاكرة الاسترجاع، وعناصر مسترجعة تتجاوز تحقق الإنشاء تدخل بيانات فاسدة من باب خلفي. حدّد حجم ملف معقولًا، ومرّر كل عنصر مسترجع عبر تحقق الإنشاء نفسه، وارفض وبلّغ عن الفاسد بدل قبوله صامتًا.",
          en: "A huge or maliciously crafted JSON file can exhaust restore memory, and restored items bypassing creation validation enter corrupt data through a back door. Set a sane file-size limit, pass every restored item through the same creation validation, and reject and report the corrupt instead of silently accepting it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: معايير قبول انطباعية لا يعرف صاحبها متى انتهى",
          en: "Pitfall: impressionistic acceptance criteria where the owner never knows when done",
        },
        body: {
          ar: "«يعمل جيدًا وسريع بما يكفي» معايير لا تتحقق ولا تفشل، فيمتد المشروع بلا نهاية أو يُسلَّم ناقصًا بثقة زائفة. أرقام محددة وطريقة تحقق لكل معيار قبل الكود، وتوثيق نتائج فعلية عند التسليم لا وعود.",
          en: "'Works well and fast enough' are criteria that neither pass nor fail, so the project stretches endlessly or ships incomplete with false confidence. Specific numbers and a verification method per criterion before code, and documented actual results at delivery, not promises.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: أكمل المشروع حتى معايير القبول الخمسة كلها",
          en: "Exercise 1: complete the project through all five acceptance criteria",
        },
        prompt: {
          ar: "ابنِ الحل بثلاثة مشاريع ونفّذ النموذج والخدمة والواجهة والحفظ كما في الدرس، ثم حقق معايير القبول الخمسة في الجدول ووثّق نتيجة كل معيار برقمها الفعلي في ملف المشروع، مع بناء بلا تحذيرات و15 اختبارًا آليًا ناجحًا على الأقل.",
          en: "Build the three-project solution and implement model, service, interface, and persistence as in the lesson, then meet all five acceptance criteria in the table and document each criterion's actual numeric result in the project file, with a warning-free build and at least 15 passing automated tests.",
        },
        requirements: {
          ar: [
            "اتجاه مراجع صحيح: التطبيق والاختبارات إلى المكتبة فقط، ولا `Console` في المكتبة إطلاقًا.",
            "كل معيار قبول موثق برقم فعلي مقاس لا ادعاء: دقة وأداء ومتانة واسترجاع وتغطية.",
            "بناء `Release` بلا تحذير واحد ونشر ملف تنفيذي واحد مجرّب من مجلد نظيف.",
          ],
          en: [
            "Correct reference direction: application and tests to the library only, and no Console anywhere in the library.",
            "Every acceptance criterion documented with an actually measured number, not a claim: accuracy, performance, robustness, restore, coverage.",
            "Release build with zero warnings and a single-executable publish tried from a clean folder.",
          ],
        },
        hint: {
          ar: "ابدأ بالمكتبة واختباراتها حتى تستقر المعايير الآلية، ثم الواجهة والحفظ، واترك النشر والتوثيق للنهاية؛ ترتيب يمنع واجهة جميلة فوق منطق غير مثبت.",
          en: "Start with the library and its tests until automated criteria settle, then interface and persistence, leaving publishing and documentation last; an order preventing a pretty interface over unproven logic.",
        },
        solution: {
          language: "csharp",
          code: `// Solution layout and command sequence:
//   dotnet new sln -n ExpenseTracker
//   dotnet new classlib -n ExpenseTracker.Core
//   dotnet new console -n ExpenseTracker.Cli
//   dotnet new xunit -n ExpenseTracker.Tests
//   dotnet sln add ExpenseTracker.Core ExpenseTracker.Cli ExpenseTracker.Tests
//   dotnet add ExpenseTracker.Cli reference ExpenseTracker.Core
//   dotnet add ExpenseTracker.Tests reference ExpenseTracker.Core
//   dotnet test
//   dotnet publish ExpenseTracker.Cli -c Release -p:PublishSingleFile=true

// Acceptance evidence to document with real numbers, for example:
//   accuracy: 1000 x 0.10 = 100.00 exact (automated test)
//   performance: 10000 items grouped in 42 ms (measured)
//   robustness: 20 bad inputs, 0 crashes, 0 data loss (manual log)
//   restore: 10000 items, count and total identical after restart
//   coverage: 17 automated tests passing, 0 build warnings

Console.WriteLine("Project done when criteria are met in numbers,");
Console.WriteLine("not when the code merely looks finished.");`,
          explanation: {
            ar: "بنية ثلاثية واتجاه مراجع صارم ومعايير موثقة بأرقام فعلية؛ مشروع يثبت اكتماله بدليل قابل للفحص لا بانطباع صاحبه.",
            en: "A three-project structure, strict reference direction, and criteria documented in actual numbers; a project proving completion with checkable evidence, not owner impression.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: وسّع المشروع ببحث وتصفية وميزانية فئة",
          en: "Exercise 2: extend the project with search, filtering, and category budgets",
        },
        prompt: {
          ar: "أضف إلى المشروع بحثًا نصيًا في الوصف غير حساس للحالة، وتصفية بفئة ومدى تاريخ، وميزانية شهرية لكل فئة مع تنبيه تجاوز عند الإضافة، واختبارات آلية لكل إضافة، مع الحفاظ على معايير القبول الأصلية كلها محققة وموثقة بعد التوسع.",
          en: "Add to the project case-insensitive description search, filtering by category and date range, and a monthly budget per category with overrun warning on addition, plus automated tests for each addition, keeping all original acceptance criteria met and documented after extension.",
        },
        requirements: {
          ar: [
            "البحث والتصفية في مكتبة المنطق لا الواجهة، ومختبَرة آليًا بحالات حدية للمدى والحالة.",
            "تنبيه تجاوز الميزانية نتيجة صريحة من الخدمة تعرضها الواجهة، لا طباعة داخل المنطق.",
            "إعادة تشغيل الاختبارات كلها ومعايير القبول الخمسة بعد التوسع وتوثيق أرقامها الجديدة.",
          ],
          en: [
            "Search and filtering in the logic library, not the interface, automated-tested with range and case edge cases.",
            "Budget-overrun warning as an explicit service result the interface displays, no printing inside logic.",
            "Re-running all tests and the five acceptance criteria after extension, documenting their new numbers.",
          ],
        },
        hint: {
          ar: "ميزانية الفئة قاموس من فئة إلى حد شهري في الخدمة، وفحص التجاوز يقارن مجموع الشهر الحالي زائد المصروف الجديد بالحد قبل الإضافة فيعيد تحذيرًا مع نجاح أو رفض بحسب قرار منتج توثقه.",
          en: "Category budget is a category-to-monthly-limit dictionary in the service; overrun checking compares current month total plus the new expense against the limit before adding, returning a warning with success or rejection per a documented product decision.",
        },
        solution: {
          language: "csharp",
          code: `// Additions to ExpenseService in the Core library:
public IEnumerable<Expense> Search(string text) =>
    _expenses.Where(e => e.Description.Contains(
        text, StringComparison.OrdinalIgnoreCase));

public IEnumerable<Expense> Filter(Category? category,
                                   DateOnly from, DateOnly to) =>
    _expenses.Where(e => e.Date >= from && e.Date <= to &&
                         (category is null || e.Category == category));

private readonly Dictionary<Category, decimal> _monthlyBudgets = new();

public void SetBudget(Category category, decimal monthlyLimit) =>
    _monthlyBudgets[category] = monthlyLimit;

public string? BudgetWarning(Category category, DateOnly date,
                             decimal newAmount)
{
    if (!_monthlyBudgets.TryGetValue(category, out decimal limit))
        return null;
    decimal projected = MonthlyTotal(date.Year, date.Month) + newAmount;
    // Note: refine MonthlyTotal to category scope in full implementation.
    return projected > limit
        ? $"warning: {category} budget {limit:C} exceeded"
        : null;
}

// Tests to add: search case-insensitivity, filter boundary dates,
// budget warning at exact limit and one cent above it.`,
          explanation: {
            ar: "بحث وتصفية وميزانية في طبقة المنطق مختبَرة حديًا، وتنبيه تجاوز نتيجة صريحة؛ توسع يحافظ على البنية والمعايير بدل كسرهما.",
            en: "Search, filtering, and budgets in the logic layer, edge-tested, with overrun warning as an explicit result; extension preserving structure and criteria instead of breaking them.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حل بثلاثة مشاريع واتجاه مراجع واحد: منطق نقي يختبر، وواجهة رقيقة تترجم، واختبارات تحرس.",
      "نموذج بأنواع صادقة وتحقق حدودي ونتائج صريحة يجعل بيانات فاسدة مستحيلة داخل النظام.",
      "معايير قبول بأرقام محددة قبل الكود: دقة وأداء ومتانة واسترجاع وتغطية، توثق بنتائج فعلية.",
      "حفظ ذري واسترجاع ثلاثي المعالجة يحمي بيانات مستخدم من تلف وانقطاع وضياع صامت.",
      "مشروع مكتمل بدليل مقاس وبناء نظيف ونشر مجرّب هو بوابة الوحدة التالية وملف أعمالك الأول.",
    ],
    takeawaysEn: [
      "A three-project solution with one reference direction: pure testable logic, thin translating interface, guarding tests.",
      "A model with honest types, boundary validation, and explicit results makes corrupt data impossible inside the system.",
      "Acceptance criteria in specific numbers before code: accuracy, performance, robustness, restore, coverage, documented with actual results.",
      "Atomic saving and three-way restore handling protect user data from corruption, interruption, and silent loss.",
      "A project completed with measured evidence, clean build, and tried publishing is the next unit's gateway and your first portfolio piece.",
    ],
    glossary: [
      {
        term: "Acceptance Criteria",
        definition: {
          ar: "شروط إتمام قابلة للقياس بأرقام محددة وطريقة تحقق لكل منها، تكتب قبل الكود وتوثق نتائجها الفعلية عند التسليم.",
          en: "Completion conditions measurable in specific numbers with a verification method each, written before code and documented with actual results at delivery.",
        },
      },
      {
        term: "Separation of Concerns",
        definition: {
          ar: "فصل منطق الأعمال عن واجهة العرض والحفظ في طبقات باتجاه مراجع واحد، فيختبر المنطق ويستبدل العرض دون كسر القلب.",
          en: "Separating business logic from presentation and persistence into layers with one reference direction, so logic is tested and presentation replaced without breaking the heart.",
        },
      },
      {
        term: "Unit Test (xUnit)",
        definition: {
          ar: "اختبار آلي صغير لسيناريو واحد بتجهيز وفعل وتأكيد، اسمه يوثق السلوك وفشله يدل على سببه مباشرة.",
          en: "A small automated test for one scenario with arrange, act, and assert; its name documents behavior and its failure points directly at its cause.",
        },
      },
      {
        term: "Atomic Save",
        definition: {
          ar: "كتابة بيانات في ملف مؤقت ثم استبدال الأصلي دفعة واحدة، فيبقى الملف سليمًا قديمًا أو جديدًا كاملًا عند أي انقطاع.",
          en: "Writing data to a temporary file then replacing the original in one move, so the file stays sound—old or fully new—under any interruption.",
        },
      },
      {
        term: "Publish (Single File)",
        definition: {
          ar: "نشر تطبيق `dotnet publish` بنمط إصدار ملفًا تنفيذيًا واحدًا لمنصة هدف، مجرّبًا من مجلد نظيف قبل تسليمه للمستخدمين.",
          en: "Publishing with dotnet publish in release mode as a single executable for a target platform, tried from a clean folder before delivering to users.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// csharp-unit-1-project-demo.js
// Simulates the expense tracker core and its acceptance criteria.

// Money in exact minor units here mirrors decimal exactness in C#.
const expenses = [];
function addExpense(amountCents, category, description) {
  if (amountCents <= 0) return { ok: false, message: "amount must be positive" };
  if (!description || description.trim() === "") {
    return { ok: false, message: "description required" };
  }
  expenses.push({ amountCents: amountCents, category: category,
                  description: description.trim() });
  return { ok: true, message: "added " + category };
}

console.log(addExpense(10000, "Food", "groceries").message);
console.log(addExpense(5000, "Transport", "metro").message);
console.log(addExpense(-5, "Food", "bad").message);

// Acceptance: 1000 x 0.10 = exactly 100.00.
let dimeTotalCents = 0;
for (let i = 0; i < 1000; i++) dimeTotalCents += 10;
console.log("1000 dimes total = " + (dimeTotalCents / 100).toFixed(2) + " exact");

// Category totals via grouping map, one linear pass.
const totals = new Map();
for (const expense of expenses) {
  totals.set(expense.category,
    (totals.get(expense.category) || 0) + expense.amountCents);
}
for (const entry of totals) {
  console.log(entry[0] + ": " + (entry[1] / 100).toFixed(2));
}

// Robustness: bad inputs handled as data, never a crash.
const badInputs = ["abc", "", "-10", "0", "999999999999999999999"];
let handled = 0;
for (const raw of badInputs) {
  const value = Number(raw);
  if (!Number.isFinite(value) || value <= 0) handled++;
}
console.log("bad inputs handled without crash: " + handled + "/" + badInputs.length);

// Persistence round-trip simulation with count and total check.
const saved = JSON.stringify(expenses);
const restored = JSON.parse(saved);
const restoredTotal = restored.reduce(function (sum, e) {
  return sum + e.amountCents;
}, 0);
console.log("restored count=" + restored.length +
            " total=" + (restoredTotal / 100).toFixed(2));`,
    quiz: [
      {
        questionAr:
          "منطق حسابات مخلوط بقراءة وحدة تحكم داخل حلقة الأوامر، وكل تغيير يتطلب تجربة يدوية كاملة ويخاف الفريق لمس الكود. ما إعادة الهيكلة الجذرية؟",
        questionEn:
          "Calculation logic is mixed with console reading inside the command loop; every change requires full manual trial and the team fears touching the code. What is the root restructuring?",
        optionsAr: [
          "توثيق خطوات التجربة اليدوية بدقة أكبر",
          "نسخ المنطق إلى مشروع اختبارات منفصل",
          "إضافة ألوان وتنسيق لواجهة وحدة التحكم",
          "فصل مكتبة منطق نقية بلا وحدة تحكم ترجع إليها الواجهة والاختبارات، فيختبر المنطق آليًا ويستبدل العرض بأمان",
        ],
        optionsEn: [
          "Documenting manual trial steps more precisely",
          "Copying the logic into a separate test project",
          "Adding colors and formatting to the console interface",
          "Separating a pure logic library without console that interface and tests reference, so logic is automated-tested and presentation safely replaced",
        ],
        answer: 3,
        explanationAr:
          "الخلط نفسه هو العطل: منطق لا ينفصل عن طرفية لا يختبر آليًا؛ الفصل الطبقي باتجاه مراجع واحد علاج جذري لا توثيق أعراض.",
        explanationEn:
          "The mixing itself is the fault: logic inseparable from a terminal cannot be automated-tested; layered separation with one reference direction is the root cure, not symptom documentation.",
      },
      {
        questionAr:
          "معيار قبول مشروع مكتوب: «التطبيق سريع ويعمل جيدًا». لماذا يفشل هذا المعيار مهنيًا وما صياغته الصحيحة؟",
        questionEn:
          "A project acceptance criterion reads: 'the application is fast and works well'. Why does it fail professionally and what is its correct form?",
        optionsAr: [
          "لأنه قصير؛ المعايير يجب أن تكون فقرات طويلة",
          "لأنه غير قابل للقياس فلا يتحقق ولا يفشل؛ الصواب أرقام محددة كتحميل 10000 عنصر وتجميعها في أقل من ثانية بطريقة تحقق موثقة",
          "لأنه لا يذكر لغة البرمجة المستخدمة",
          "لأنه مكتوب قبل الكود لا بعده",
        ],
        optionsEn: [
          "Because it is short; criteria must be long paragraphs",
          "Because it is unmeasurable, neither passing nor failing; correct form is specific numbers such as loading 10000 items and grouping them under one second with a documented verification method",
          "Because it does not mention the programming language used",
          "Because it is written before code, not after",
        ],
        answer: 1,
        explanationAr:
          "المعيار المهني رقم وطريقة تحقق؛ الانطباع يمتد بالمشروع بلا نهاية أو يسلّمه ناقصًا بثقة زائفة لا دليل عليها.",
        explanationEn:
          "A professional criterion is a number plus verification method; impressions stretch projects endlessly or ship them incomplete with evidence-free false confidence.",
      },
      {
        questionAr:
          "ملف بيانات `JSON` تالف عند الإقلاع فابتلع التطبيق الخطأ وبدأ فارغًا، وعند أول حفظ ضاع تاريخ المصروفات كله. ما المعالجة الصحيحة؟",
        questionEn:
          "A JSON data file is corrupt at startup; the application swallows the error, starts empty, and at first save the whole expense history vanishes. What is the correct handling?",
        optionsAr: [
          "نسخ الملف التالف احتياطيًا وإبلاغ المستخدم بوضوح وترك قرار البدء الفارغ له، فلا ضياع صامت لبياناته",
          "حذف الملف التالف فورًا والبدء فارغًا بصمت أسرع",
          "إعادة محاولة التحليل حتى ينجح تلقائيًا",
          "منع المستخدم من إغلاق التطبيق أبدًا حتى لا يتلف الملف",
        ],
        optionsEn: [
          "Backing up the corrupt file, reporting clearly to the user, and leaving the empty-start decision to them, so no silent data loss",
          "Deleting the corrupt file immediately and starting empty silently, faster",
          "Retrying parsing until it succeeds automatically",
          "Preventing the user from ever closing the application so the file cannot corrupt",
        ],
        answer: 0,
        explanationAr:
          "بيانات المستخدم أمانة؛ التلف يبلَّغ ويحفظ دليله احتياطيًا، والقرار المدمر للبيانات لصاحبها وحده لا لابتلاع استثناء صامت.",
        explanationEn:
          "User data is a trust; corruption is reported with its evidence backed up, and the data-destroying decision belongs to its owner alone, not to a silently swallowed exception.",
      },
      {
        questionAr:
          "اختبار يجمع 1000 مصروف قيمة كل منها 0.10 بمبلغ `double` فيفشل بمجموع 99.999999998، واقترح مطوّر تقريب الناتج في الاختبار لإنجاحه. ما الحكم؟",
        questionEn:
          "A test sums 1000 expenses of 0.10 each with double amounts and fails at 99.999999998; a developer suggests rounding the result in the test to pass it. What is the verdict?",
        optionsAr: [
          "صحيح؛ التقريب في الاختبارات ممارسة قياسية للمال",
          "زيادة عدد المصروفات حتى يستقر المجموع",
          "خطأ؛ الاختبار كشف عيب تصميم حقيقيًا فالمال `decimal` بدقة تامة، وتقريب الاختبار يخفي عيبًا سيظهر في دفاتر حقيقية",
          "حذف الاختبار لأنه حساس أكثر من اللازم",
        ],
        optionsEn: [
          "Correct; rounding in tests is standard practice for money",
          "Increasing the expense count until the total stabilizes",
          "Wrong; the test exposed a real design defect—money is decimal with exact precision—and rounding the test hides a defect that will surface in real books",
          "Deleting the test because it is overly sensitive",
        ],
        answer: 2,
        explanationAr:
          "الاختبار الفاشل هنا حارس صادق لا عدو؛ إسكاته بالتقريب يمرّر عيب نوع بيانات إلى الإنتاج حيث فروق القرش مسؤولية محاسبية حقيقية.",
        explanationEn:
          "The failing test here is an honest guard, not an enemy; silencing it with rounding passes a data-type defect into production where penny differences are real accounting liability.",
      },
    ],
  },
];
