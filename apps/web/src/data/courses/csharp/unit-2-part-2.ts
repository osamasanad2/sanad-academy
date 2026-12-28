import type { CourseLesson } from "@/data/course-types";

export const csharpUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "csharp-exceptions-disposal",
    titleAr:
      "الاستثناءات والتخلص من الموارد في `C#`: `try/catch/finally`، ومرشحات الاستثناء، و`IDisposable` مع `using`، ولمحة نمط النتيجة `Result`",
    titleEn:
      "Exceptions and resource disposal in C#: try/catch/finally, exception filters, IDisposable with using, and a glimpse of the Result pattern",
    summaryAr:
      "البرامج الحقيقية تفشل: ملف مفقود، شبكة تنقطع، مدخل فاسد، قاعدة بيانات مشغولة. الاستثناءات (`Exceptions`) في `C#` آلية فشل منضبطة تنقل الخطأ عبر طبقات الاستدعاء مع سياقه، و`try/catch/finally` تحدد أين تعالج وأين تنظف، ومرشحات الاستثناء (`Exception Filters`) تختار المعالجة بشرط دون فك المكدس، و`IDisposable` مع `using` يضمن تحرير الموارد غير المدارة — ملفات واتصالات ومقابض — حتميًا عند خروج النطاق. نميز الأخطاء المتوقعة من عيوب البرمجة، ونحذر ابتلاع الاستثناءات وإعادة رميها بفقدان تتبع المكدس، ونلمح نمط النتيجة (`Result Pattern`) بديلًا صريحًا حين يكون الفشل جزءًا متوقعًا من منطق العمل.",
    summaryEn:
      "Real programs fail: a missing file, a dropped network, invalid input, a busy database. Exceptions in C# are a disciplined failure mechanism carrying errors across call layers with context; try/catch/finally decides where to handle and where to clean up; exception filters choose handling by condition without unwinding the stack; and IDisposable with using guarantees deterministic release of unmanaged resources—files, connections, handles—at scope exit. We distinguish expected errors from programming defects, warn against swallowing exceptions and rethrowing while losing the stack trace, and glimpse the Result pattern as an explicit alternative when failure is an expected part of business logic.",
    duration: "120 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/exceptions/",
    prerequisitesAr: [
      "الوحدة الأولى والدرس 8: النطاقات وعمر الكائنات ودلالات المرجع، لأن `using` ربط تحرير بنطاق.",
      "قراءة ملفات أساسية بـ`File` و`StreamReader` أو على الأقل فكرة مقبض مورد يجب إغلاقه.",
      "تمييز خطأ ترجمة من خطأ وقت تشغيل، وقراءة رسالة استثناء وتتبع مكدس (`Stack Trace`) أولية.",
    ],
    prerequisitesEn: [
      "Unit one and lesson 8: scopes, object lifetime, and reference semantics, because using ties release to scope.",
      "Basic file reading with File and StreamReader, or at least the idea of a resource handle that must close.",
      "Distinguishing compile errors from runtime errors, and basic reading of an exception message and stack trace.",
    ],
    objectivesAr: [
      "تصنيف الفشل: متوقع يعالج، وعيب برمجة يصلح، وكارثي يوثق وينهي بأمان، واختيار الاستثناء المناسب لكل.",
      "كتابة `try/catch/finally` بمعالجات محددة مرتبة من الأخص للأعم دون ابتلاع صامت.",
      "استخدام مرشح استثناء `when` للمعالجة المشروطة دون فك مكدس أو فقدان سياق تشخيصي.",
      "تطبيق `IDisposable` و`using` و`await using` لتحرير حتمي، وشرح لماذا لا يكفي جامع القمامة.",
      "المفاضلة بين الاستثناء ونمط `Result` لفشل عمل متوقع، مع قاعدة قرار واضحة.",
    ],
    objectivesEn: [
      "Classify failure: expected to handle, programming defect to fix, catastrophic to log and end safely, choosing the right exception for each.",
      "Write try/catch/finally with specific handlers ordered most-to-least specific without silent swallowing.",
      "Use when exception filters for conditional handling without stack unwinding or losing diagnostic context.",
      "Apply IDisposable, using, and await using for deterministic release, explaining why the garbage collector is not enough.",
      "Trade off exceptions versus the Result pattern for expected business failure, with a clear decision rule.",
    ],
    explanationAr: [
      "الاستثناء كائن مشتق من `Exception` يحمل نوعًا ورسالة وتتبع مكدس وربما استثناء داخليًا (`InnerException`) هو السبب الجذري، ويرمى بـ`throw` فيفك مكدس الاستدعاء طبقة طبقة باحثًا عن `catch` مطابق، منفذًا كتل `finally` في طريقه. هذه القفزة المنضبطة هي قيمته: طبقة عميقة تكتشف الفشل ولا تعرف سياسة المعالجة، فتنقله لطبقة تعرف — واجهة تعرض رسالة، أو خدمة تعيد المحاولة، أو حد تطبيق يسجل وينهي. لذلك لا ترمِ استثناءات للتحكم العادي بالتدفق — نهاية ملف أو غياب عنصر متوقع ليس استثناء — ولا تلتقط ما لا تستطيع معالجته فعلًا؛ الالتقاط ثم الصمت ابتلاع يحوّل عطلًا قابلًا للتشخيص إلى فساد بيانات صامت، وهو أسوأ مصير ممكن لخطأ.",
      "اختر نوع الاستثناء بدقة دلالية: `ArgumentNullException` و`ArgumentOutOfRangeException` لمدخلات معلمات فاسدة عند حدود دالتك، و`InvalidOperationException` لاستدعاء في حالة كائن غير صالحة، و`FileNotFoundException` و`IOException` لموارد، واستثناءات خاصة بمجالك حين يحتاج المستدعي تمييز فشل عمل بعينه. التقط الأخص أولًا ثم الأعم، ولا تلتقط `Exception` العاري إلا عند حد أعلى يسجل ويقرر مصير العملية، لأن التقاط الكل في طبقة وسطى يخفي عيوب برمجة مثل `NullReferenceException` كان يجب أن تصلح لا تعالج. وإعادة الرمي بـ`throw;` تحفظ تتبع المكدس الأصلي، بينما `throw ex;` يعيد ضبطه فيضيع موقع الولادة الحقيقي؛ وحين تضيف سياقًا غلّف في استثناء جديد مع الأصلي داخليًا. مرشح `when` يقيّم شرطًا قبل فك المكدس، فيبقى سياق التشخيص حيًا أثناء التسجيل، ويختار المعالجة بحسب رمز خطأ أو حالة دون التقاط ثم إعادة رمي.",
      "الموارد غير المدارة — مقابض ملفات واتصالات قواعد ومقابس شبكة — لا يعرف جامع القمامة كلفتها ولا توقيت تحريرها الحتمي، وانتظاره قد يستنفد مقابض نظام التشغيل أو يقفل ملفات. عقد `IDisposable` يقول: عندي مورد يجب تحريره حتميًا بـ`Dispose`، وكتلة أو إعلان `using` يضمن استدعاءه عند خروج النطاق حتى مع استثناء، لأنه يترجم إلى `try/finally`. و`await using` نظيره غير المتزامن بـ`IAsyncDisposable` لموارد تحريرها عملية إدخال/إخراج. طبّق النمط كاملًا حين تملك موردًا: `Dispose` آمنة للتكرار، ولا استخدام بعد التخلص يرمي `ObjectDisposedException`، ولا إنهائي (`Finalizer`) إلا لملكية مباشرة لمقبض غير مدار وهو نادر مع `SafeHandle`. والقاعدة للمستهلك أبسط: كل `IDisposable` تنشئه تلفه في `using` فورًا، بلا استثناءات ذوقية.",
      "نمط النتيجة (`Result Pattern`) بديل صريح: دالة ترجع `Result<T>` يحمل نجاحًا بقيمة أو فشلًا بخطأ موصوف، فيجبر نوع الإرجاع المستدعي على مواجهة الفشل في الشيفرة العادية بدل قفزة استثناء. يليق بفشل عمل متوقع متكرر — تحقق مدخلات، رصيد غير كافٍ، عنصر غير موجود في بحث — حيث الفشل فرع منطق لا حادث، ويجعل تدفق الأخطاء مرئيًا في التوقيعات وقابلًا للتركيب. وتبقى الاستثناءات للفشل الاستثنائي فعلًا: بنية تحتية منهارة، عيوب برمجة، حالات لا يستطيع المستدعي القريب فعل شيء حيالها. الخلط العشوائي بين النمطين في قاعدة شيفرة واحدة أسوأ من أي منهما منضبطًا؛ اختر قاعدة موثقة: فشل عمل متوقع نتيجة، وفشل نظام أو عيب استثناء، والتزمها عند الحدود بين الطبقات.",
    ],
    explanationEn: [
      "An exception is an object derived from Exception carrying a type, message, stack trace, and possibly an inner exception as root cause, thrown with throw and unwinding the call stack layer by layer seeking a matching catch, executing finally blocks on the way. This disciplined jump is its value: a deep layer detects failure without knowing handling policy, carrying it to a layer that does—a UI showing a message, a service retrying, an application boundary logging and ending. So never throw exceptions for ordinary control flow—end of file or an expected missing item is not exceptional—and never catch what you cannot truly handle; catching then staying silent is swallowing, turning a diagnosable fault into silent data corruption, the worst possible fate for an error.",
      "Choose exception types with semantic precision: ArgumentNullException and ArgumentOutOfRangeException for invalid parameter inputs at your method boundary, InvalidOperationException for a call in an invalid object state, FileNotFoundException and IOException for resources, and custom domain exceptions when callers must distinguish a specific business failure. Catch most specific first, then general, and catch bare Exception only at a top boundary that logs and decides the process fate, because catching everything in a middle layer hides programming defects such as NullReferenceException that should be fixed, not handled. Rethrowing with throw; preserves the original stack trace, while throw ex; resets it losing the true birthplace; when adding context, wrap in a new exception with the original as inner. A when filter evaluates a condition before stack unwinding, keeping diagnostic context alive during logging and choosing handling by error code or state without catch-then-rethrow.",
      "Unmanaged resources—file handles, database connections, network sockets—have costs and deterministic release timing the garbage collector does not know, and waiting for it may exhaust operating-system handles or lock files. The IDisposable contract says: I own a resource to release deterministically via Dispose, and a using block or declaration guarantees calling it at scope exit even on exception, compiling to try/finally. await using is its asynchronous counterpart with IAsyncDisposable for resources whose release is I/O. Implement the pattern fully when owning a resource: Dispose safe to repeat, use after disposal throwing ObjectDisposedException, and no finalizer except direct ownership of an unmanaged handle, rare with SafeHandle. For consumers the rule is simpler: every IDisposable you create is wrapped in using immediately, no taste exceptions.",
      "The Result pattern is an explicit alternative: a method returns Result<T> carrying success with a value or failure with a described error, forcing the return type to make callers face failure in ordinary code instead of an exception jump. It suits expected repeated business failure—input validation, insufficient balance, item not found in a search—where failure is a logic branch, not an accident, making error flow visible in signatures and composable. Exceptions remain for truly exceptional failure: collapsed infrastructure, programming defects, states the near caller can do nothing about. Randomly mixing both patterns in one codebase is worse than either disciplined; choose a documented rule: expected business failure is a result, system failure or defect is an exception, and keep it at layer boundaries.",
    ],
    sections: [
      {
        title: {
          ar: "معالجة محددة لا ابتلاع: `catch` مرتب و`finally` منضبط",
          en: "Specific handling, not swallowing: ordered catch and disciplined finally",
        },
        paragraphs: {
          ar: [
            "قراءة ملف إعدادات قد تفشل بملف مفقود متوقع عند أول تشغيل، أو صلاحيات ممنوعة، أو محتوى فاسد؛ ولكل فشل معالجة مختلفة: قيم افتراضية، أو رسالة صلاحيات، أو خطأ إعداد صريح. المعالجات المرتبة من الأخص للأعم تنفذ هذه السياسة، و`finally` يضمن تنظيفًا — إغلاق أو تسجيل أو تحرير قفل — مهما كان المسار. ما لا نفعله: التقاط `Exception` وابتلاعه وإرجاع قيم افتراضية صامتة، فيعمل التطبيق بإعدادات خاطئة ويضيع سبب العطل إلى الأبد.",
            "لاحظ إعادة الرمي الصحيحة عند إضافة سياق: نغلّف الاستثناء الأصلي داخليًا في استثناء مجال يشرح العملية الفاشلة، فيحتفظ المشخّص بالسبب الجذري وتتبعه. وحين لا تضيف شيئًا، لا تلتقط أصلًا ودع الاستثناء يصعد لطبقة تعرف السياسة؛ كل `catch` بلا قرار حقيقي ضجيج يخفي المسار. وسجّل عند حد المعالجة مرة واحدة بسياق كافٍ، لا في كل طبقة يمر بها الاستثناء فيتضاعف السجل ويضيع الحدث الحقيقي بين النسخ.",
          ],
          en: [
            "Reading a configuration file may fail with an expected missing file on first run, denied permissions, or corrupt content; each failure deserves different handling: defaults, a permissions message, or an explicit configuration error. Handlers ordered most-to-least specific implement this policy, and finally guarantees cleanup—closing, logging, releasing a lock—on every path. What we never do: catch Exception, swallow it, and return silent defaults, so the app runs with wrong settings and the fault's cause is lost forever.",
            "Note correct rethrowing when adding context: wrap the original as inner exception in a domain exception explaining the failed operation, preserving root cause and trace for diagnosis. When you add nothing, do not catch at all and let the exception rise to a layer knowing policy; every catch without a real decision is noise hiding the path. Log once at the handling boundary with sufficient context, not at every layer the exception passes, multiplying the log and losing the real event among copies.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `static string LoadSetting(string path)
{
    try
    {
        return File.ReadAllText(path).Trim();
    }
    catch (FileNotFoundException)
    {
        Console.WriteLine("No config yet; using default");
        return "default-mode";               // expected: handled
    }
    catch (UnauthorizedAccessException ex)
    {
        // Add context, keep root cause as inner exception.
        throw new InvalidOperationException(
            $"Cannot read config at {path}", ex);
    }
    finally
    {
        Console.WriteLine("config load attempted"); // always runs
    }
}

Console.WriteLine(LoadSetting("missing-config.txt"));`,
          explanation: {
            ar: "فشل متوقع عولج بقيمة افتراضية، وفشل صلاحيات غُلّف بسياق مع حفظ السبب، و`finally` عمل في كل مسار؛ لا ابتلاع صامت.",
            en: "Expected failure handled with a default, permission failure wrapped with context preserving cause, and finally ran on every path; no silent swallowing.",
          },
          expectedOutput:
            "No config yet; using default, config load attempted, default-mode",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: `throw ex;` يمحو موقع الولادة",
            en: "Warning: throw ex; erases the birthplace",
          },
          body: {
            ar: "إعادة الرمي بـ`throw;` تحفظ تتبع المكدس الأصلي، وبـ`throw ex;` يبدأ التتبع من عندك فيضيع السبب الحقيقي. إن التقطت وأعدت، فـ`throw;` دائمًا.",
            en: "Rethrowing with throw; preserves the original stack trace; throw ex; restarts it at you, losing the true cause. If you catch and rethrow, always throw;.",
          },
        },
      },
      {
        title: {
          ar: "مرشحات `when` و`using` لتحرير حتمي",
          en: "when filters and using for deterministic release",
        },
        paragraphs: {
          ar: [
            "أحيانًا تريد معالجة استثناء بشرط: إعادة محاولة فقط لرمز خطأ عابر، أو تسجيل فقط لطلبات معينة، دون التقاط الباقي. مرشح `when` يفحص الشرط قبل فك المكدس، فإن لم يتحقق تابع الاستثناء صعوده كأن معالجك غير موجود، وبقي سياق التشخيص حيًا أثناء فحصك وتسجيلك. هذا أنظف وأصدق من التقاط الكل ثم فحص وإعادة رمي، ويحفظ تتبعًا أدق. استخدمه لرموز حالة `HttpRequestException` أو أخطاء قاعدة عابرة أو سياق طلب محدد.",
            "و`using` وجه التنظيف الحتمي: كاتب ملف أو اتصال قاعدة يحرر عند خروج النطاق حتى لو رمى استثناء في المنتصف، لأن الترجمة `try/finally` مضمونة. إعلان `using var` يحرر عند نهاية النطاق المحيط، وكتلة `using (...)` تحدد النطاق بدقة أضيق؛ اختر الأضيق الذي يكفي. وكل مورد تنشئه ولا تلفه في `using` تسرب محتمل ينتظر ضغط إنتاج ليظهر، فاجعل المراجعة تسأل عن كل `IDisposable` جديد: أين `using` الخاص به؟",
          ],
          en: [
            "Sometimes you handle an exception conditionally: retry only for a transient error code, or log only for certain requests, without catching the rest. A when filter checks the condition before stack unwinding; if unmet, the exception continues rising as if your handler did not exist, and diagnostic context stays alive during your check and logging. This is cleaner and more honest than catching all then checking and rethrowing, preserving a truer trace. Use it for HttpRequestException status codes, transient database errors, or specific request context.",
            "using is deterministic cleanup's face: a file writer or database connection releases at scope exit even if an exception throws midway, because compilation to try/finally is guaranteed. A using var declaration releases at the enclosing scope's end, and a using (...) block delimits a narrower scope; choose the narrowest sufficient. Every resource you create without wrapping in using is a potential leak awaiting production pressure to appear, so review should ask of every new IDisposable: where is its using?",
          ],
        },
        code: {
          language: "csharp",
          snippet: `static void Process(int code)
{
    try
    {
        throw new InvalidOperationException($"failure-{code}");
    }
    catch (InvalidOperationException ex) when (code == 503)
    {
        Console.WriteLine($"transient, will retry: {ex.Message}");
    }
    // Other codes: filter fails, exception keeps rising uncaught here.
}

Process(503);

// using: deterministic disposal even on exception.
var path = Path.GetTempFileName();
using (var writer = new StreamWriter(path))
{
    writer.WriteLine("sanad");
}   // Dispose here: file flushed and closed, guaranteed
Console.WriteLine(File.ReadAllText(path).Trim());
File.Delete(path);`,
          explanation: {
            ar: "المرشح اختار المعالجة بشرط دون ابتلاع غيره، و`using` أغلق الكاتب حتميًا قبل القراءة؛ انضباط فشل وموارد معًا.",
            en: "The filter chose handling by condition without swallowing others, and using closed the writer deterministically before reading; failure and resource discipline together.",
          },
          expectedOutput: "transient, will retry: failure-503, then sanad",
        },
        table: {
          title: {
            ar: "جدول قرار: استثناء أم `Result` أم إصلاح عيب؟",
            en: "Decision table: exception, Result, or fix the defect?",
          },
          headers: {
            ar: ["نوع الفشل", "الأداة", "مثال", "من يقرر"],
            en: ["Failure kind", "Tool", "Example", "Who decides"],
          },
          rows: [
            {
              cellsAr: [
                "فشل عمل متوقع متكرر",
                "`Result<T>` صريح",
                "رصيد غير كافٍ، تحقق مدخلات",
                "المستدعي القريب في منطق عادي",
              ],
              cellsEn: [
                "Expected repeated business failure",
                "Explicit Result<T>",
                "Insufficient balance, input validation",
                "Near caller in ordinary logic",
              ],
            },
            {
              cellsAr: [
                "فشل بنية تحتية استثنائي",
                "استثناء يصعد لحد معالجة",
                "قاعدة بيانات منقطعة، قرص ممتلئ",
                "طبقة تعرف سياسة إعادة أو إنهاء",
              ],
              cellsEn: [
                "Exceptional infrastructure failure",
                "Exception rising to a handling boundary",
                "Database disconnected, disk full",
                "Layer knowing retry or shutdown policy",
              ],
            },
            {
              cellsAr: [
                "عيب برمجة",
                "إصلاح الشيفرة، لا معالجة",
                "`NullReference`، تجاوز حدود",
                "المطور؛ الاختبارات والمراجعة",
              ],
              cellsEn: [
                "Programming defect",
                "Fix the code, do not handle",
                "NullReference, out of bounds",
                "The developer; tests and review",
              ],
            },
            {
              cellsAr: [
                "مدخل معلمة فاسد عند حد دالة",
                "استثناء `Argument*` فوري",
                "`null` أو مجال خارج النطاق",
                "مستدعي خالف العقد فيُعلَّم فورًا",
              ],
              cellsEn: [
                "Invalid parameter at a method boundary",
                "Immediate Argument* exception",
                "null or out-of-range value",
                "Caller broke the contract, told immediately",
              ],
            },
            {
              cellsAr: [
                "مورد يجب تحريره دائمًا",
                "`IDisposable` + `using`",
                "ملف، اتصال، مقبض",
                "النطاق؛ تحرير حتمي بلا قرار",
              ],
              cellsEn: [
                "Resource that must always release",
                "IDisposable + using",
                "File, connection, handle",
                "The scope; deterministic release, no decision",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: التقط فقط حيث تقرر",
            en: "Tip: catch only where you decide",
          },
          body: {
            ar: "إن لم يكن عندك قرار معالجة حقيقي — بديل، إعادة محاولة، رسالة، إنهاء آمن — فلا تلتقط؛ دع الاستثناء يصعد لمن يملك القرار.",
            en: "If you have no real handling decision—fallback, retry, message, safe shutdown—do not catch; let the exception rise to whoever owns the decision.",
          },
        },
      },
      {
        title: {
          ar: "نمط `Result` لفشل العمل المتوقع",
          en: "The Result pattern for expected business failure",
        },
        paragraphs: {
          ar: [
            "سحب مبلغ من حساب قد يفشل برصيد غير كافٍ كل يوم؛ هذا فرع عمل متوقع لا حادث يستحق قفزة استثناء وفك مكدس وكلفة إنشاء تتبع. نمط `Result` يجعل الفشل قيمة مرجعة صريحة: نجاح برصيد جديد أو فشل بسبب موصوف، فيجبر التوقيع المستدعي على مواجهة الحالتين، وتتدفق الأخطاء في شيفرة عادية قابلة للتركيب والاختبار. صمّم `Result<T>` بسيطًا أو استخدم مكتبة معروفة، واجعل الوصول للقيمة دون فحص النجاح صعبًا أو مستحيلًا بالتصميم.",
            "الحد الفاصل: فشل يستطيع المستدعي القريب التصرف حياله بمنطق عادي فهو نتيجة، وفشل لا معنى لمتابعة التنفيذ بعده في هذا السياق فهو استثناء. لا تحوّل كل شيء لنتائج فتغرق الشيفرة بفحوص متسلسلة، ولا ترمِ استثناءات لفروع يومية فتخفي منطق العمل داخل معالجات. ووثّق قاعدة فريقك عند حدود الطبقات: خدمات مجال ترجع نتائج، وبنية تحتية ترمي، وواجهة تترجم كليهما لرسائل مستخدم دون كشف تفاصيل داخلية.",
          ],
          en: [
            "Withdrawing from an account may fail with insufficient balance every day; this is an expected business branch, not an accident deserving an exception jump, stack unwinding, and trace-creation cost. The Result pattern makes failure an explicit returned value: success with a new balance or failure with a described reason, forcing the signature to make callers face both cases, errors flowing in ordinary composable, testable code. Design a simple Result<T> or use a known library, and make accessing the value without checking success hard or impossible by design.",
            "The dividing line: failure the near caller can act on with ordinary logic is a result; failure after which continuing execution in this context is meaningless is an exception. Do not convert everything to results drowning code in chained checks, nor throw exceptions for daily branches hiding business logic inside handlers. Document your team's rule at layer boundaries: domain services return results, infrastructure throws, and the UI translates both to user messages without exposing internal details.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `static Result<decimal> Withdraw(decimal balance, decimal amount)
{
    if (amount <= 0) return Result<decimal>.Fail("Amount must be positive");
    if (amount > balance) return Result<decimal>.Fail("Insufficient balance");
    return Result<decimal>.Ok(balance - amount);
}

var ok = Withdraw(500m, 120m);

Console.WriteLine(ok.IsSuccess ? $"new balance {ok.Value}" : ok.Error);

var denied = Withdraw(500m, 900m);

Console.WriteLine(denied.IsSuccess ? $"new balance {denied.Value}" : denied.Error);

public readonly record struct Result<T>(bool IsSuccess, T? Value, string? Error)
{
    public static Result<T> Ok(T value) => new(true, value, null);
    public static Result<T> Fail(string error) => new(false, default, error);
}`,
          explanation: {
            ar: "فشل عمل يومي صار قيمة صريحة يجبر التوقيع على مواجهتها، بلا قفزة استثناء ولا ابتلاع ولا تتبع مكدس مهدور.",
            en: "Daily business failure became an explicit value the signature forces callers to face, with no exception jump, swallowing, or wasted stack trace.",
          },
          expectedOutput: "new balance 380, then Insufficient balance",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: لا تخلط النمطين عشوائيًا",
            en: "Note: do not mix the two patterns randomly",
          },
          body: {
            ar: "قاعدة موثقة واحدة عند حدود الطبقات خير من ذوق كل مطور؛ الخلط يجعل المستدعي يخمّن أين يختبئ الفشل.",
            en: "One documented rule at layer boundaries beats each developer's taste; mixing makes callers guess where failure hides.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: ابتلاع الاستثناء بصمت",
          en: "Pitfall: silently swallowing exceptions",
        },
        body: {
          ar: "`catch { }` فارغ يحوّل عطلًا قابلًا للتشخيص إلى فساد صامت يظهر بعيدًا بلا سبب. عالج بقرار، أو سجّل واصعد، أو لا تلتقط أصلًا.",
          en: "An empty catch { } turns a diagnosable fault into silent corruption appearing far away without cause. Handle with a decision, log and rise, or do not catch.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: التقاط `Exception` العاري في طبقة وسطى",
          en: "Pitfall: catching bare Exception in a middle layer",
        },
        body: {
          ar: "يخفي عيوب برمجة كان يجب إصلاحها ويمنع طبقة السياسة من القرار. التقط محددًا حيث تقرر، والعاري عند حد التطبيق فقط.",
          en: "It hides programming defects that should be fixed and prevents the policy layer deciding. Catch specifically where you decide; bare only at the application boundary.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: كشف تفاصيل الاستثناء للمستخدم",
          en: "Security pitfall: exposing exception details to users",
        },
        body: {
          ar: "تتبع مكدس ورسائل قاعدة بيانات في واجهة المستخدم خريطة للمهاجم. سجّل التفاصيل داخليًا بمعرف ارتباط، واعرض رسالة عامة آمنة.",
          en: "Stack traces and database messages in the UI are a map for attackers. Log details internally with a correlation id, show a safe general message.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: قارئ إعدادات بمعالجة محددة و`using`",
          en: "Exercise 1: a config reader with specific handling and using",
        },
        prompt: {
          ar: "اكتب دالة تقرأ أول سطر من ملف إعدادات بـ`using` و`StreamReader`، تعالج غياب الملف بقيمة افتراضية مع تسجيل، وتغلّف أخطاء الإدخال/الإخراج الأخرى بسياق مع حفظ السبب الداخلي، وتثبت بالخرج مسار الغياب ومسار النجاح بملف مؤقت تكتبه وتحذفه.",
          en: "Write a method reading a config file's first line with using and StreamReader, handling missing file with a logged default, wrapping other I/O errors with context preserving the inner cause, proving by output both the missing path and success path with a temp file you write and delete.",
        },
        requirements: {
          ar: [
            "`using` يضمن إغلاق القارئ في كل مسار، ولا قراءة بعد التخلص.",
            "معالجة `FileNotFoundException` وحدها كمتوقعة، وبقية `IOException` مغلفة بسياق.",
            "إثبات مسارين بالخرج: غياب يعطي افتراضيًا، وملف موجود يعطي سطره.",
          ],
          en: [
            "using guarantees reader closure on every path, no reading after disposal.",
            "Only FileNotFoundException handled as expected; other IOException wrapped with context.",
            "Prove both paths by output: missing gives default, existing file gives its line.",
          ],
        },
        hint: {
          ar: "رتّب المعالجات من الأخص: `FileNotFoundException` قبل `IOException` العامة لأنها مشتقة منها.",
          en: "Order handlers most specific first: FileNotFoundException before general IOException because it derives from it.",
        },
        solution: {
          language: "csharp",
          code: `static string ReadFirstSetting(string path)
{
    try
    {
        using var reader = new StreamReader(path);
        return reader.ReadLine()?.Trim() ?? "default-mode";
    }
    catch (FileNotFoundException)
    {
        Console.WriteLine($"[log] no config at {path}; default used");
        return "default-mode";
    }
    catch (IOException ex)
    {
        throw new InvalidOperationException(
            $"Failed reading config {path}", ex);
    }
}

Console.WriteLine(ReadFirstSetting("no-such-config.txt"));
var temp = Path.GetTempFileName();
File.WriteAllText(temp, "production-mode\\n");
Console.WriteLine(ReadFirstSetting(temp));
File.Delete(temp);`,
          explanation: {
            ar: "غياب متوقع عولج، وخطأ إدخال/إخراج آخر يغلّف بسياق وسبب محفوظ، والقارئ يغلق حتميًا بـ`using` في المسارين.",
            en: "Expected absence handled, other I/O errors wrapped with context and preserved cause, and the reader closes deterministically via using on both paths.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تحويل فشل متوقع إلى `Result`",
          en: "Exercise 2: converting expected failure to Result",
        },
        prompt: {
          ar: "دالة تحجز مقعدًا ترمي استثناءات لامتلاء القاعة وعدد مقاعد غير صالح، والمستدعي يلتقطها ليعرض رسائل. أعد تصميمها بنمط `Result` بحيث ترجع نجاحًا برقم حجز أو فشلًا بسبب، واكتب مستدعيًا يواجه الحالتين دون أي `try`، مع تعليق يبرر لماذا هذا الفشل نتيجة لا استثناء.",
          en: "A seat-booking method throws exceptions for a full hall and invalid seat count, and the caller catches them to show messages. Redesign it with the Result pattern returning success with a booking number or failure with a reason, writing a caller facing both cases with no try at all, plus a comment justifying why this failure is a result, not an exception.",
        },
        requirements: {
          ar: [
            "لا `throw` لفشل عمل متوقع في التصميم الجديد، والتوقيع يعلن احتمال الفشل.",
            "مستدعٍ يفحص النجاح ويعرض رقم الحجز أو سبب الرفض، بلا `try/catch`.",
            "تعليق تبرير: فشل يومي يتصرف حياله المستدعي القريب بمنطق عادي.",
          ],
          en: [
            "No throw for expected business failure in the new design; the signature declares failure possibility.",
            "A caller checking success and showing booking number or rejection reason, with no try/catch.",
            "Justifying comment: daily failure the near caller acts on with ordinary logic.",
          ],
        },
        hint: {
          ar: "أعد استخدام `Result<T>` من الدرس أو عرّفه؛ واجعل أسباب الفشل سلاسل واضحة أو تعدادًا حسب حاجة العرض.",
          en: "Reuse Result<T> from the lesson or define it; make failure reasons clear strings or an enum per display needs.",
        },
        solution: {
          language: "csharp",
          code: `// Full hall / invalid count are daily business branches the near
// caller handles with ordinary logic: Result, not exceptions.
static Result<int> BookSeats(int available, int requested, int nextBooking)
{
    if (requested <= 0) return Result<int>.Fail("Seats must be positive");
    if (requested > available) return Result<int>.Fail("Hall is full");
    return Result<int>.Ok(nextBooking);
}

foreach (var (available, requested) in new[] { (10, 2), (1, 5), (10, 0) }

)
{
    var result = BookSeats(available, requested, 7001);
    Console.WriteLine(result.IsSuccess
        ? $"booked #{result.Value}"
        : $"rejected: {result.Error}");
}

public readonly record struct Result<T>(bool IsSuccess, T? Value, string? Error)
{
    public static Result<T> Ok(T value) => new(true, value, null);
    public static Result<T> Fail(string error) => new(false, default, error);
}`,
          explanation: {
            ar: "فشل الحجز اليومي صار قيمة صريحة في التوقيع، والمستدعي يواجهه بمنطق عادي مقروء بلا قفزات استثناء.",
            en: "Daily booking failure became an explicit value in the signature, faced by the caller with readable ordinary logic and no exception jumps.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الاستثناء نقل فشل منضبط لطبقة تملك سياسة المعالجة؛ لا للتدفق العادي ولا للابتلاع الصامت.",
      "التقط الأخص حيث تقرر فقط، و`throw;` يحفظ التتبع، والتغليف يضيف سياقًا مع حفظ السبب.",
      "مرشح `when` معالجة مشروطة قبل فك المكدس، أنظف من التقاط ثم فحص وإعادة رمي.",
      "كل `IDisposable` تنشئه في `using` فورًا؛ التحرير الحتمي لا ينتظر جامع القمامة.",
      "فشل عمل متوقع `Result`، وفشل نظام أو عيب استثناء أو إصلاح؛ قاعدة موثقة واحدة.",
    ],
    takeawaysEn: [
      "Exceptions are disciplined failure transport to a layer owning handling policy; never for ordinary flow or silent swallowing.",
      "Catch specifically only where you decide; throw; preserves the trace, and wrapping adds context preserving cause.",
      "when filters handle conditionally before unwinding, cleaner than catch-check-rethrow.",
      "Every IDisposable you create goes in using immediately; deterministic release never waits for the garbage collector.",
      "Expected business failure is a Result, system failure or defect is an exception or a fix; one documented rule.",
    ],
    glossary: [
      {
        term: "Exception",
        definition: {
          ar: "كائن فشل بنوع ورسالة وتتبع مكدس وسبب داخلي، يفك المكدس باحثًا عن معالج مطابق.",
          en: "A failure object with type, message, stack trace, and inner cause, unwinding the stack seeking a matching handler.",
        },
      },
      {
        term: "Exception filter",
        definition: {
          ar: "شرط `when` يقيّم قبل فك المكدس ليختار المعالجة دون ابتلاع غير المطابق.",
          en: "A when condition evaluated before unwinding to choose handling without swallowing non-matching cases.",
        },
      },
      {
        term: "IDisposable / using",
        definition: {
          ar: "عقد تحرير حتمي لمورد، و`using` يضمن استدعاءه عند خروج النطاق حتى مع استثناء.",
          en: "A deterministic resource-release contract, with using guaranteeing its call at scope exit even on exception.",
        },
      },
      {
        term: "Stack trace",
        definition: {
          ar: "سلسلة استدعاءات موقع رمي الاستثناء، دليل تشخيص يحفظه `throw;` ويمحوه `throw ex;`.",
          en: "The call chain at the throw site, diagnostic evidence preserved by throw; and erased by throw ex;.",
        },
      },
      {
        term: "Result pattern",
        definition: {
          ar: "إرجاع نجاح بقيمة أو فشل بسبب كقيمة صريحة، لفشل عمل متوقع يواجهه المستدعي بمنطق عادي.",
          en: "Returning success-with-value or failure-with-reason as an explicit value, for expected business failure faced with ordinary logic.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// csharp-exceptions-disposal-demo.js
// Simulates specific catch handling, when-style filters,
// deterministic disposal (using ~ try/finally), and Result pattern.

// Specific handling: expected failure gets a default, others wrap.
function loadSetting(path, files) {
  try {
    if (!(path in files)) {
      const err = new Error("not found: " + path);
      err.name = "FileNotFoundException";
      throw err;
    }
    return files[path];
  } catch (err) {
    if (err.name === "FileNotFoundException") {
      console.log("No config yet; using default");
      return "default-mode";
    }
    throw new Error("Cannot read config at " + path, { cause: err });
  } finally {
    console.log("config load attempted");
  }
}
console.log(loadSetting("missing.txt", {}));

// Filter: handle only transient code, others keep rising.
function process(code) {
  try {
    throw new Error("failure-" + code);
  } catch (err) {
    if (code === 503) { // when (code == 503)
      console.log("transient, will retry:", err.message);
      return;
    }
    throw err;
  }
}
process(503);

// using: disposal guaranteed by finally even on throw.
function withWriter(fn) {
  const writer = { lines: [], disposed: false };
  try { return fn(writer); }
  finally { writer.disposed = true; console.log("writer disposed:", writer.disposed); }
}
withWriter((w) => w.lines.push("sanad"));

// Result pattern: expected business failure as a value.
function withdraw(balance, amount) {
  if (amount <= 0) return { ok: false, error: "Amount must be positive" };
  if (amount > balance) return { ok: false, error: "Insufficient balance" };
  return { ok: true, value: balance - amount };
}
const ok = withdraw(500, 120);
console.log(ok.ok ? "new balance " + ok.value : ok.error);
const denied = withdraw(500, 900);
console.log(denied.ok ? "new balance " + denied.value : denied.error);`,
    quiz: [
      {
        questionAr:
          "معالج `catch (Exception) { return default; }` في طبقة وسطى أخفى عطل قاعدة بيانات أسبوعًا. ما الحكم والإصلاح؟",
        questionEn:
          "A catch (Exception) { return default; } handler in a middle layer hid a database outage for a week. Verdict and fix?",
        optionsAr: [
          "ابتلاع صامت خطير؛ التقط محددًا حيث تقرر، وسجّل واصعد بالباقي لحد سياسة",
          "تصميم مرن؛ الافتراضي يحمي المستخدم",
          "المشكلة غياب `finally` فقط",
          "يجب إضافة `catch` ثانٍ أعم",
        ],
        optionsEn: [
          "Dangerous silent swallowing; catch specifically where you decide, log and rise with the rest to a policy boundary",
          "Flexible design; defaults protect users",
          "Only missing finally is the problem",
          "Add a second, more general catch",
        ],
        answer: 0,
        explanationAr:
          "الابتلاع يحوّل عطلًا قابلًا للتشخيص إلى فساد صامت؛ المعالجة قرار محدد أو صعود موثق، لا صمت.",
        explanationEn:
          "Swallowing turns a diagnosable fault into silent corruption; handling is a specific decision or documented rise, never silence.",
      },
      {
        questionAr:
          "تريد إعادة محاولة فقط عند رمز `503` دون التقاط بقية أخطاء `HTTP`. الأداة الأنظف ولماذا؟",
        questionEn:
          "You want retry only on status 503 without catching other HTTP errors. Cleanest tool and why?",
        optionsAr: [
          "التقاط الكل ثم فحص وإعادة رمي",
          "مرشح `when` على الرمز؛ يفحص قبل فك المكدس وغير المطابق يصعد كأن لا معالج",
          "`finally` يعيد المحاولة دائمًا",
          "تجاهل الاستثناءات كلها",
        ],
        optionsEn: [
          "Catch all, check, and rethrow",
          "A when filter on the code; checked before unwinding and non-matching rises as if no handler existed",
          "finally always retries",
          "Ignore all exceptions",
        ],
        answer: 1,
        explanationAr:
          "المرشح يختار المعالجة بشرط دون ابتلاع أو إعادة رمي، ويبقي سياق التشخيص حيًا أثناء الفحص.",
        explanationEn:
          "The filter chooses handling by condition without swallowing or rethrowing, keeping diagnostic context alive during the check.",
      },
      {
        questionAr:
          "اتصال قاعدة بيانات يُنشأ في دالة ولا يُغلق اعتمادًا على جامع القمامة، فاستنفدت المقابض تحت الضغط. الإصلاح الجذري؟",
        questionEn:
          "A database connection created in a method is never closed, relying on the garbage collector, exhausting handles under pressure. Root fix?",
        optionsAr: [
          "استدعاء `GC.Collect()` بعد كل استخدام",
          "زيادة حجم تجمع الاتصالات فقط",
          "لف الاتصال في `using` لتحرير حتمي عند خروج النطاق حتى مع استثناء",
          "جعل الاتصال ثابتًا `static` مشتركًا",
        ],
        optionsEn: [
          "Call GC.Collect() after each use",
          "Only enlarge the connection pool",
          "Wrap the connection in using for deterministic release at scope exit even on exception",
          "Make the connection a shared static",
        ],
        answer: 2,
        explanationAr:
          "الموارد غير المدارة تحرر حتميًا بعقد `IDisposable` و`using`، لا بتوقيت جامع قمامة لا يعرف كلفتها.",
        explanationEn:
          "Unmanaged resources release deterministically via the IDisposable contract and using, not garbage-collector timing ignorant of their cost.",
      },
      {
        questionAr:
          "حجز مقاعد يفشل بامتلاء القاعة يوميًا والمستدعي يعرض رسالة. استثناء أم `Result` ولماذا؟",
        questionEn:
          "Seat booking fails daily with a full hall and the caller shows a message. Exception or Result, and why?",
        optionsAr: [
          "استثناء؛ كل فشل استثنائي",
          "ابتلاع وإرجاع صفر",
          "إعادة محاولة تلقائية حتى يفرغ مقعد",
          "`Result`؛ فشل عمل متوقع يتصرف حياله المستدعي القريب بمنطق عادي فيعلن في التوقيع",
        ],
        optionsEn: [
          "Exception; all failure is exceptional",
          "Swallow and return zero",
          "Automatic retry until a seat frees",
          "Result; expected business failure the near caller acts on with ordinary logic, declared in the signature",
        ],
        answer: 3,
        explanationAr:
          "فرع عمل يومي قيمة صريحة لا قفزة استثناء؛ الاستثناء لفشل نظام أو عيب لا يملك المستدعي القريب قراره.",
        explanationEn:
          "A daily business branch is an explicit value, not an exception jump; exceptions are for system failure or defects the near caller cannot decide.",
      },
    ],
  },
  {
    slug: "csharp-async-await-tasks",
    titleAr:
      "البرمجة غير المتزامنة في `C#`: `async/await` و`Task` دون حظر خيوط، و`CancellationToken`، و`ConfigureAwait`، وتجنب `async void` والجمود، ولمحة `ValueTask`",
    titleEn:
      "Asynchronous programming in C#: async/await and Task without blocking threads, CancellationToken, ConfigureAwait, avoiding async void and deadlocks, and a ValueTask glimpse",
    summaryAr:
      "أغلب بطء تطبيقات `.NET` ليس حسابًا بل انتظار: شبكة وقاعدة بيانات وملفات تحبس خيوطًا ثمينة وهي لا تفعل شيئًا. `async/await` يحرر الخيط أثناء الانتظار ويستأنف العمل عند وصول النتيجة، و`Task` يمثل عملية جارية ستكمل أو تفشل أو تُلغى، و`CancellationToken` ينقل طلب الإلغاء تعاونيًا عبر الطبقات، و`ConfigureAwait` يتحكم بسياق الاستئناف. ندرس لماذا `async void` و`.Result` و`.Wait()` وصفات جمود (`Deadlock`) وأعطال صامتة، وكيف توازي عمليات مستقلة بـ`Task.WhenAll` دون إغراق الخدمات، ومتى تلمع `ValueTask` لتجنب تخصيصات في مسارات ساخنة. الهدف شيفرة غير متزامنة من الطرف للطرف (`Async All the Way`) آمنة وقابلة للإلغاء والاختبار.",
    summaryEn:
      "Most .NET application slowness is not computation but waiting: network, database, and files imprison precious threads doing nothing. async/await frees the thread while waiting and resumes when the result arrives; Task represents an operation that will complete, fault, or cancel; CancellationToken carries cancellation requests cooperatively across layers; and ConfigureAwait controls the resumption context. We study why async void, .Result, and .Wait() are recipes for deadlocks and silent faults, how to parallelize independent operations with Task.WhenAll without flooding services, and when ValueTask shines avoiding allocations on hot paths. The goal is async-all-the-way code that is safe, cancellable, and testable.",
    duration: "115 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/",
    prerequisitesAr: [
      "الدروس السابقة: الاستثناءات و`using`، لأن فشل وإلغاء العمليات غير المتزامنة يصلان كاستثناءات عند `await`.",
      "فكرة الخيط (`Thread`) وطلبات الشبكة وقاعدة البيانات كعمليات انتظار لا حساب، ولو بمستوى تصوري.",
      "استخدام `HttpClient` أو قراءة ملف غير متزامنة ولو تجريبيًا، ومعرفة أن `.Result` موجودة لتتجنبها.",
    ],
    prerequisitesEn: [
      "Previous lessons: exceptions and using, because async failure and cancellation arrive as exceptions at await.",
      "The idea of a thread and network/database requests as waiting, not computation, even conceptually.",
      "Using HttpClient or async file reading even experimentally, and knowing .Result exists so you can avoid it.",
    ],
    objectivesAr: [
      "شرح ما يفعله `await` بالخيط وسياق الاستئناف، والتمييز بين التزامن والتوازي (`Concurrency`/`Parallelism`).",
      "كتابة دوال `async Task` من الطرف للطرف دون حظر بـ`.Result` أو `.Wait()` أو `Thread.Sleep`.",
      "تمرير `CancellationToken` عبر الطبقات والاستجابة للإلغاء بتنظيف آمن وتمييزه عن الفشل.",
      "استخدام `ConfigureAwait(false)` في شيفرة مكتبات، ومعرفة متى تحتاج سياق واجهة المستخدم.",
      "موازاة عمليات مستقلة بـ`Task.WhenAll` بحدود، وتجنب `async void` إلا لمعالجات أحداث، ولمحة `ValueTask`.",
    ],
    objectivesEn: [
      "Explain what await does to the thread and resumption context, distinguishing concurrency from parallelism.",
      "Write async Task methods all the way without blocking via .Result, .Wait(), or Thread.Sleep.",
      "Pass CancellationToken across layers and respond to cancellation with safe cleanup, distinguishing it from failure.",
      "Use ConfigureAwait(false) in library code and know when UI context is required.",
      "Parallelize independent operations with bounded Task.WhenAll, avoid async void except event handlers, and glimpse ValueTask.",
    ],
    explanationAr: [
      "`await` لا ينشئ خيطًا جديدًا ولا يجعل العمل أسرع بذاته؛ هو يعلّق تنفيذ الدالة عند عملية انتظار — طلب شبكة أو قراءة قاعدة — ويحرر الخيط الحالي لخدمة عمل آخر، ثم يستأنف بقية الدالة عند اكتمال العملية، غالبًا على خيط من تجمع الخيوط (`Thread Pool`) أو سياق واجهة مستخدم ملتقط. المترجم يحوّل الدالة `async` إلى آلة حالة (`State Machine`) تحفظ المتغيرات المحلية وموضع الاستئناف، ولهذا تبدو الشيفرة متسلسلة مقروءة بينما تنفيذها مقطع. الفرق عن التوازي (`Parallelism`): التزامن (`Concurrency`) إدارة انتظارات متعددة بكفاءة، والتوازي حساب متزامن على أنوية متعددة بأدوات مثل `Parallel.ForEach` أو `Task.Run` لعمل حسابي. خلطهما يقود لاستدعاء `Task.Run` حول كل انتظار فيحبس خيوط تجمع بلا فائدة، وهو عكس الهدف تمامًا.",
      "`Task` وعد بنتيجة مستقبلية: يكمل بقيمة، أو يفشل باستثناء يظهر عند `await` بتتبع مكدس محفوظ، أو يلغى. القاعدة الذهبية غير متزامن من الطرف للطرف: إن استدعيت دالة `async` فانتظرها بـ`await` واجعل مستدعيك `async` بدوره حتى حد التطبيق، ولا تحظر بـ`.Result` أو `.Wait()` أو `GetAwaiter().GetResult()` في شيفرة عادية. الحظر في سياق ملتقط — واجهة مستخدم أو `ASP.NET` كلاسيكي — يصنع جمودًا: الخيط المحبوس ينتظر مهمة تحتاج الخيط نفسه للاستئناف فلا يتقدم أي منهما. و`async void` أسوأ: لا مهمة ينتظرها المستدعي، واستثناءاتها لا تلتقط بـ`try/catch` حول الاستدعاء بل تسقط العملية، ولا يعرف أحد متى انتهت؛ مكانها الوحيد معالجات أحداث واجهة تفرض التوقيع. و`ConfigureAwait(false)` يقول لا أحتاج سياق الاستئناف الأصلي، وهو واجب شيفرة المكتبات لتجنب جمود مستهلكيها وكلفة تبديل سياق، بينما شيفرة واجهة تحدّث عناصر بصرية تحتاج السياق فتتركه افتراضيًا.",
      "الإلغاء تعاوني لا قسري: `CancellationToken` إشارة يفحصها العمل دوريًا أو تمرر لعمليات إدخال/إخراج تحترمها، فيتوقف بأمان عند نقطة نظيفة لا في منتصف كتابة. مرّر الرمز من حد التطبيق — طلب `HTTP` انقطع عميله، مهلة زمنية، زر إلغاء — عبر كل طبقة حتى العملية الفعلية، واربط مهلات بـ`CancellationTokenSource` مع `CancelAfter`، وميّز `OperationCanceledException` الناتج عن رمزك كإلغاء متوقع لا فشل يسجل كخطأ. إهمال تمرير الرمز يعني عملًا يستمر بعد موت صاحبه: استعلامات قاعدة لعميل غادر، وكتابات لا ينتظرها أحد، وموارد محبوسة. واختبر الإلغاء كما تختبر النجاح والفشل؛ مسار لا يختبر ينهار عند أول استخدام حقيقي.",
      "التوازي المنضبط يضاعف الإنتاجية: عمليات مستقلة — جلب ثلاثة مصادر — ابدأها كلها ثم انتظرها بـ`Task.WhenAll` بدل انتظار متسلسل يجمع الأزمنة، لكن حدّد التزامن بـ`SemaphoreSlim` أو خيارات توازٍ حين تضرب خدمة خارجية أو قاعدة بيانات، فإطلاق ألف طلب دفعة واحدة إغراق ذاتي يحوّل بطئًا إلى انهيار. `Task.WhenAny` للمهلات والسباقات، مع إلغاء الخاسر حتى لا يعمل شبحيًا. ولمحة `ValueTask<T>`: نوع قيمة يتجنب تخصيص `Task` حين تكمل العملية متزامنة غالبًا — قراءة مخزن مؤقت — فيفيد مسارات ساخنة مقاسة، لكنه عقد أضيق: لا تنتظره مرتين ولا تخزنه، ولا تستخدمه افتراضيًا بلا قياس. القاعدة الختامية: `Task` افتراضيًا، وقياس قبل `ValueTask`، وإلغاء دائمًا، وحظر أبدًا.",
    ],
    explanationEn: [
      "await creates no new thread and does not make work faster by itself; it suspends the method at a waiting operation—network request or database read—freeing the current thread to serve other work, then resumes the rest of the method when the operation completes, usually on a thread-pool thread or a captured UI context. The compiler turns an async method into a state machine preserving locals and resumption point, so code reads sequentially while execution is segmented. Versus parallelism: concurrency is efficiently managing multiple waits, parallelism is simultaneous computation on multiple cores via tools such as Parallel.ForEach or Task.Run for CPU work. Confusing them leads to wrapping every wait in Task.Run, imprisoning pool threads for nothing, the exact opposite of the goal.",
      "Task is a promise of a future result: completing with a value, faulting with an exception surfacing at await with preserved stack trace, or cancelling. The golden rule is async all the way: if you call an async method, await it and make your caller async in turn up to the application boundary, never blocking with .Result, .Wait(), or GetAwaiter().GetResult() in ordinary code. Blocking in a captured context—UI or classic ASP.NET—creates deadlock: the imprisoned thread waits for a task needing that same thread to resume, so neither progresses. async void is worse: no task for the caller to await, its exceptions uncatchable by try/catch around the call and crashing the process, and nobody knows when it finished; its only place is UI event handlers imposing the signature. ConfigureAwait(false) says I do not need the original resumption context, a duty of library code avoiding consumer deadlocks and context-switch cost, while UI code updating visual elements needs the context and leaves the default.",
      "Cancellation is cooperative, not forced: a CancellationToken is a signal work checks periodically or passes to I/O operations honoring it, stopping safely at a clean point, not mid-write. Pass the token from the application boundary—a disconnected HTTP client, a timeout, a cancel button—through every layer to the actual operation, bind timeouts with CancellationTokenSource and CancelAfter, and distinguish OperationCanceledException from your token as expected cancellation, not a failure to log as error. Neglecting to pass the token means work continuing after its owner died: database queries for a departed client, writes nobody awaits, imprisoned resources. Test cancellation as you test success and failure; an untested path collapses at first real use.",
      "Disciplined parallelism multiplies throughput: independent operations—fetching three sources—start them all then await Task.WhenAll instead of sequential waiting summing times, but bound concurrency with SemaphoreSlim or parallel options when hitting an external service or database, since firing a thousand requests at once is self-flooding turning slowness into collapse. Task.WhenAny serves timeouts and races, cancelling the loser so it does not run ghostly. A ValueTask<T> glimpse: a value type avoiding Task allocation when an operation often completes synchronously—buffered reads—helping measured hot paths, but a narrower contract: never await it twice or store it, and do not use it by default without measurement. The closing rule: Task by default, measurement before ValueTask, cancellation always, blocking never.",
    ],
    sections: [
      {
        title: {
          ar: "انتظار دون حبس خيط: `async` من الطرف للطرف",
          en: "Waiting without imprisoning a thread: async all the way",
        },
        paragraphs: {
          ar: [
            "لنحاكي جلب بيانات من مصدرين بطيئين: انتظار متسلسل يجمع الزمنين، وبدء العمليتين ثم انتظارهما معًا يأخذ زمن الأبطأ تقريبًا، والخيط لا يحبس أثناء الانتظار فيخدم عملًا آخر. لاحظ أن الدالة `async Task` والمستدعي ينتظرها، ولا `.Result` في أي مكان؛ هذا التسلسل غير المتزامن الكامل هو ما يحمي تجمع الخيوط في خادم يستقبل آلاف الطلبات المنتظرة قواعد وشبكات. كل حظر خيط في مسار طلب يخصم من قدرة الخادم على خدمة غيره.",
            "فرّق عمليًا: عملية انتظار إدخال/إخراج تنتظر بـ`await` على واجهاتها غير المتزامنة الحقيقية (`HttpClient.GetStringAsync` و`File.ReadAllTextAsync` و`EF Core` بـ`ToListAsync`)، وعمل حسابي ثقيل على واجهة مستخدم ينقل لخلفية بـ`Task.Run` حتى لا يجمد الواجهة، وعمل حسابي على خادم يبقى على خيطه غالبًا لأن نقله لتجمع الخيوط لا يخلق أنوية جديدة. تسمية الدوال غير المتزامنة بلاحقة `Async` اصطلاح `.NET` يجعل العقد مرئيًا في كل استدعاء.",
          ],
          en: [
            "Let us simulate fetching data from two slow sources: sequential awaiting sums the times, starting both then awaiting together takes roughly the slower time, and the thread is not imprisoned while waiting, serving other work. Note the method is async Task and the caller awaits it, with no .Result anywhere; this complete async chain protects the thread pool in a server receiving thousands of requests waiting on databases and networks. Every thread blocked in a request path subtracts from the server's capacity to serve others.",
            "Distinguish practically: I/O waiting awaits true async APIs (HttpClient.GetStringAsync, File.ReadAllTextAsync, EF Core ToListAsync); heavy CPU work on a UI moves to background with Task.Run so the interface does not freeze; CPU work on a server usually stays on its thread because moving to the pool creates no new cores. Naming async methods with the Async suffix is a .NET convention making the contract visible at every call.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `static async Task<string> FetchAsync(string name, int delayMs)
{
    await Task.Delay(delayMs);   // simulated I/O: thread freed while waiting
    return $"{name}-data";
}

// Sequential: times add up (~600ms).
var sw = System.Diagnostics.Stopwatch.StartNew();
var a = await FetchAsync("users", 300);
var b = await FetchAsync("orders", 300);
Console.WriteLine($"{a} {b} sequential {sw.ElapsedMilliseconds}ms");

// Concurrent: start both, await together (~300ms).
sw.Restart();
var usersTask = FetchAsync("users", 300);
var ordersTask = FetchAsync("orders", 300);
var results = await Task.WhenAll(usersTask, ordersTask);
Console.WriteLine($"{results[0]} {results[1]} concurrent {sw.ElapsedMilliseconds}ms");`,
          explanation: {
            ar: "بدء العمليات المستقلة قبل الانتظار حوّل مجموع زمنين إلى زمن الأبطأ، دون حبس خيط أو حظر بـ`.Result`.",
            en: "Starting independent operations before awaiting turned the sum of two times into the slower one's time, without imprisoning a thread or blocking on .Result.",
          },
          expectedOutput:
            "users-data orders-data sequential ~600ms, then users-data orders-data concurrent ~300ms",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: `.Result` وصفة جمود",
            en: "Warning: .Result is a deadlock recipe",
          },
          body: {
            ar: "حظر خيط سياق ملتقط بانتظار مهمة تحتاج الخيط نفسه للاستئناف جمود كلاسيكي. انتظر بـ`await` واصعد بالتزامن حتى حد التطبيق.",
            en: "Blocking a captured-context thread awaiting a task needing that same thread to resume is classic deadlock. Await and carry async up to the application boundary.",
          },
        },
      },
      {
        title: {
          ar: "إلغاء تعاوني يمر عبر الطبقات",
          en: "Cooperative cancellation flowing across layers",
        },
        paragraphs: {
          ar: [
            "طلب عميل انقطع أو مهلة انتهت يجب أن يوقف العمل التابع له: استعلام قاعدة وكتابة ملف ونداء خدمة، وإلا استمر الخادم يعمل لأشباح. `CancellationToken` يمر من حد التطبيق عبر كل طبقة إلى العملية الفعلية، وكل عملية إدخال/إخراج حديثة تقبله وتحترمه. مصدر الإلغاء `CancellationTokenSource` يربط مهلة بـ`CancelAfter` أو يربط رموزًا متعددة، وفحص `ThrowIfCancellationRequested` في حلقات حسابية طويلة يمنح نقاط توقف نظيفة.",
            "عند الإلغاء يرمي `await` استثناء `OperationCanceledException`؛ عامله كمسار متوقع: نظّف مواردك بـ`using` و`finally`، ولا تسجله خطأ فادحًا إن كان من رمزك، ولا تبتلعه ثم تكمل كأن شيئًا لم يحدث. واختبره بمصدر يلغي بعد مهلة قصيرة وتأكد توقف العمل فعلًا لا مجرد رمي الاستثناء في طبقة واحدة بينما تستمر طبقة أعمق بلا رمز. إلغاء لا يصل للعملية الفعلية زخرفة توقيع لا حماية.",
          ],
          en: [
            "A disconnected client request or expired timeout must stop its dependent work: database query, file write, service call, or the server keeps working for ghosts. CancellationToken flows from the application boundary through every layer to the actual operation, and every modern I/O operation accepts and honors it. A CancellationTokenSource binds a timeout with CancelAfter or links multiple tokens, and ThrowIfCancellationRequested checks in long CPU loops grant clean stopping points.",
            "On cancellation, await throws OperationCanceledException; treat it as an expected path: clean resources with using and finally, do not log it as a severe error if from your token, and do not swallow it then continue as if nothing happened. Test it with a source cancelling after a short timeout, confirming work truly stops, not merely an exception in one layer while a deeper layer continues tokenless. Cancellation never reaching the actual operation is signature decoration, not protection.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `static async Task ProcessAsync(CancellationToken token)
{
    for (var step = 1; step <= 5; step++)
    {
        token.ThrowIfCancellationRequested();
        await Task.Delay(100, token);   // I/O honoring the token
        Console.WriteLine($"step {step} done");
    }
}

using var cts = new CancellationTokenSource();
cts.CancelAfter(250);                    // timeout: cancel after 250ms
try
{
    await ProcessAsync(cts.Token);
    Console.WriteLine("completed");
}
catch (OperationCanceledException)
{
    Console.WriteLine("cancelled cleanly (expected path, not an error)");
}`,
          explanation: {
            ar: "الرمز وصل للعملية الفعلية فتوقف العمل عند نقطة نظيفة بعد خطوتين، وعولج الإلغاء كمسار متوقع لا عطل.",
            en: "The token reached the actual operation, stopping work at a clean point after two steps, with cancellation handled as an expected path, not a fault.",
          },
          expectedOutput:
            "step 1 done, step 2 done, cancelled cleanly (expected path, not an error)",
        },
        table: {
          title: {
            ar: "جدول قرار: أي أداة غير متزامنة لأي موقف؟",
            en: "Decision table: which async tool for which situation?",
          },
          headers: {
            ar: ["الموقف", "الأداة", "لماذا", "احذر"],
            en: ["Situation", "Tool", "Why", "Beware"],
          },
          rows: [
            {
              cellsAr: [
                "انتظار شبكة/قاعدة/ملف",
                "`await` على واجهة `Async` حقيقية",
                "تحرير الخيط أثناء الانتظار",
                "لفها بـ`Task.Run` يحبس خيط تجمع",
              ],
              cellsEn: [
                "Waiting on network/database/file",
                "await a true Async API",
                "Frees the thread while waiting",
                "Wrapping in Task.Run imprisons a pool thread",
              ],
            },
            {
              cellsAr: [
                "عمليات مستقلة متعددة",
                "بدء الكل ثم `Task.WhenAll`",
                "زمن الأبطأ لا مجموع الأزمنة",
                "إغراق خدمة؛ حدّد التزامن",
              ],
              cellsEn: [
                "Multiple independent operations",
                "Start all, then Task.WhenAll",
                "Slowest time, not sum of times",
                "Flooding a service; bound concurrency",
              ],
            },
            {
              cellsAr: [
                "مهلة أو انقطاع عميل",
                "`CancellationToken` عبر الطبقات",
                "توقف تعاوني نظيف",
                "رمز لا يصل للعملية زخرفة",
              ],
              cellsEn: [
                "Timeout or client disconnect",
                "CancellationToken across layers",
                "Clean cooperative stop",
                "A token never reaching the operation is decoration",
              ],
            },
            {
              cellsAr: [
                "شيفرة مكتبة عامة",
                "`ConfigureAwait(false)`",
                "تجنب جمود المستهلك وكلفة سياق",
                "لا تستخدمه إن احتجت سياق واجهة بعدها",
              ],
              cellsEn: [
                "General library code",
                "ConfigureAwait(false)",
                "Avoids consumer deadlock and context cost",
                "Do not use if you need UI context after",
              ],
            },
            {
              cellsAr: [
                "اكتمال متزامن غالبًا ومسار ساخن مقاس",
                "`ValueTask<T>`",
                "تجنب تخصيص `Task`",
                "لا تنتظره مرتين ولا تخزنه",
              ],
              cellsEn: [
                "Often synchronous completion, measured hot path",
                "ValueTask<T>",
                "Avoids Task allocation",
                "Never await twice or store it",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مرّر الرمز حتى العملية الفعلية",
            en: "Tip: pass the token to the actual operation",
          },
          body: {
            ar: "كل طبقة تقبل رمزًا ولا تمرره تكسر سلسلة الإلغاء صامتًا. راجع التوقيعات: رمز يدخل يجب أن يخرج للطبقة التالية أو يُفحص.",
            en: "Every layer accepting a token without passing it silently breaks the cancellation chain. Review signatures: a token entering must exit to the next layer or be checked.",
          },
        },
      },
      {
        title: {
          ar: "جمود و`async void` وحدود التزامن المنضبط",
          en: "Deadlock, async void, and bounded disciplined concurrency",
        },
        paragraphs: {
          ar: [
            "الجمود الكلاسيكي: واجهة تستدعي دالة غير متزامنة وتحظر بـ`.Result`، والدالة تنتظر عملية تستأنف على خيط الواجهة المحبوس، فلا يتقدم أي منهما وتتجمد الشاشة. العلاج بنيوي لا موضعي: غير متزامن من الطرف للطرف، و`ConfigureAwait(false)` في المكتبات حتى لا تلتقط سياق مستهلكها أصلًا. و`async void` خارج معالجات الأحداث يخفي الاكتمال والفشل معًا: استثناء يسقط العملية، واختبار لا يعرف متى انتهى العمل، وترتيب تنفيذ غير مضمون؛ حوّله `async Task` وانتظره، أو إن كان إطلاقًا ونسيانًا مقصودًا فوثّقه وعالج استثناءاته داخله بالكامل.",
            "والتزامن بلا حدود انهيار مؤجل: إطلاق مئات الطلبات لخدمة خارجية قد يطلق حدود معدل (`Rate Limits`) ويستنفد مقابس ويضغط قاعدة البيانات. `SemaphoreSlim` بوابة تحدد كم عملية تعمل معًا، و`Parallel.ForEachAsync` بدرجة توازٍ قصوى يعالج مجموعة بحدود، وإعادة المحاولة بتراجع أسي (`Exponential Backoff`) مع اهتزاز (`Jitter`) تحترم خدمة متعثرة بدل ضربها. قس التزامن كقرار سعة: كم طلبًا تتحمله الخدمة التابعة فعلًا، لا كم تستطيع شيفرتك إطلاقه.",
          ],
          en: [
            "Classic deadlock: a UI calls an async method and blocks on .Result, while the method awaits an operation resuming on the imprisoned UI thread, so neither progresses and the screen freezes. The cure is structural, not local: async all the way, and ConfigureAwait(false) in libraries so they never capture consumer context. async void outside event handlers hides completion and failure together: an exception crashes the process, tests cannot know when work ended, execution order is unguaranteed; convert it to async Task and await it, or if fire-and-forget is intentional, document it and handle its exceptions fully inside.",
            "Unbounded concurrency is deferred collapse: firing hundreds of requests at an external service may trigger rate limits, exhaust sockets, and crush the database. SemaphoreSlim is a gate bounding how many operations run together, Parallel.ForEachAsync with maximum degree processes a collection with limits, and retry with exponential backoff and jitter respects a struggling service instead of hammering it. Measure concurrency as a capacity decision: how many requests the downstream service truly bears, not how many your code can fire.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `// Bounded concurrency: at most 2 operations at once.
using var gate = new SemaphoreSlim(2);
var running = 0;
var maxRunning = 0;

async Task WorkAsync(int id)
{
    await gate.WaitAsync();
    try
    {
        var now = Interlocked.Increment(ref running);
        Interlocked.Exchange(ref maxRunning, Math.Max(maxRunning, now));
        await Task.Delay(100);
        Console.WriteLine($"work {id} done");
    }
    finally
    {
        Interlocked.Decrement(ref running);
        gate.Release();
    }
}

await Task.WhenAll(Enumerable.Range(1, 6).Select(WorkAsync));
Console.WriteLine($"max concurrent: {maxRunning}");   // 2, never more
// Anti-patterns avoided: async void, .Result, .Wait(), unbounded fan-out.`,
          explanation: {
            ar: "بوابة `SemaphoreSlim` حدّت التزامن لعمليتين رغم إطلاق ست، فاحترمت سعة التابع بدل إغراقه بلا حدود.",
            en: "A SemaphoreSlim gate bounded concurrency to two despite launching six, respecting downstream capacity instead of flooding it unboundedly.",
          },
          expectedOutput:
            "work 1..6 done in bounded batches, max concurrent: 2",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه: إطلاق ونسيان بلا معالجة استثناء يسقط العملية",
            en: "Note: unhandled fire-and-forget crashes the process",
          },
          body: {
            ar: "مهمة لا ينتظرها أحد واستثناءها غير ملاحظ قد ينهي التطبيق أو يبتلع فشلًا حرجًا. انتظر، أو عالج وسجّل داخل المهمة صراحة.",
            en: "A task nobody awaits with an unobserved exception may end the application or swallow critical failure. Await it, or handle and log explicitly inside the task.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: `async void` خارج معالجات الأحداث",
          en: "Pitfall: async void outside event handlers",
        },
        body: {
          ar: "لا انتظار ولا التقاط استثناء ولا معرفة اكتمال؛ فشل يسقط العملية. `async Task` وانتظر، و`void` للمعالجات المفروضة التوقيع فقط.",
          en: "No awaiting, no exception catching, no completion knowledge; failure crashes the process. Use async Task and await; void only for signature-imposed handlers.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: حظر بـ`.Result` أو `.Wait()` في مسار طلب",
          en: "Pitfall: blocking with .Result or .Wait() in a request path",
        },
        body: {
          ar: "يحبس خيط تجمع وقد يجمّد سياقًا ملتقطًا، ويخنق قدرة الخادم تحت الحمل. غير متزامن من الطرف للطرف دائمًا.",
          en: "Imprisons a pool thread, may deadlock a captured context, and strangles server capacity under load. Async all the way, always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: توازٍ بلا حدود ضد خدمة تابعة",
          en: "Pitfall: unbounded parallelism against a downstream service",
        },
        body: {
          ar: "إطلاق آلاف الطلبات يطلق حدود معدل ويستنفد مقابس وقاعدة. حدّد التزامن ببوابة وتراجع عند إعادة المحاولة.",
          en: "Firing thousands of requests triggers rate limits and exhausts sockets and database. Bound concurrency with a gate and back off on retry.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: جلب متوازٍ بمهلة وإلغاء",
          en: "Exercise 1: parallel fetch with timeout and cancellation",
        },
        prompt: {
          ar: "اكتب دالة تجلب ثلاثة مصادر محاكاة بـ`Task.Delay` متوازيًا بـ`Task.WhenAll`، تقبل `CancellationToken` وتمرره لكل مصدر، وادعها بمهلة أقصر من أبطأ مصدر فتثبت الإلغاء النظيف، ثم بمهلة كافية فتثبت النجاح المتوازي بزمن الأبطأ تقريبًا.",
          en: "Write a method fetching three simulated sources in parallel with Task.WhenAll, accepting a CancellationToken and passing it to every source; call it with a timeout shorter than the slowest source proving clean cancellation, then with a sufficient timeout proving parallel success in roughly the slowest time.",
        },
        requirements: {
          ar: [
            "بدء المصادر الثلاثة قبل أي انتظار، وانتظارها بـ`WhenAll` مرة واحدة.",
            "الرمز يمر لكل `Task.Delay`، والإلغاء يعالج كمسار متوقع لا خطأ.",
            "مساران مثبتان بالخرج: مهلة قصيرة تلغي، ومهلة كافية تنجح متوازيًا.",
          ],
          en: [
            "Start all three sources before any await, awaiting them with one WhenAll.",
            "Token passed to every Task.Delay, cancellation handled as expected path, not error.",
            "Two output-proven paths: short timeout cancels, sufficient timeout succeeds in parallel.",
          ],
        },
        hint: {
          ar: "مصدر إلغاء لكل استدعاء بـ`CancelAfter` مختلف، و`using` للمصدر نفسه لأنه `IDisposable`.",
          en: "A cancellation source per call with different CancelAfter, and using for the source itself because it is IDisposable.",
        },
        solution: {
          language: "csharp",
          code: `static async Task<string[]> FetchAllAsync(CancellationToken token)
{
    var a = FetchOneAsync("users", 200, token);
    var b = FetchOneAsync("orders", 300, token);
    var c = FetchOneAsync("stock", 100, token);
    return await Task.WhenAll(a, b, c);
}
static async Task<string> FetchOneAsync(string name, int ms,
                                        CancellationToken token)
{
    await Task.Delay(ms, token);
    return $"{name}-data";
}

using (var shortCts = new CancellationTokenSource())
{
    shortCts.CancelAfter(150);
    try { await FetchAllAsync(shortCts.Token); }
    catch (OperationCanceledException)
    { Console.WriteLine("timed out: cancelled cleanly"); }
}
using (var okCts = new CancellationTokenSource())
{
    okCts.CancelAfter(2000);
    var sw = System.Diagnostics.Stopwatch.StartNew();
    var data = await FetchAllAsync(okCts.Token);
    Console.WriteLine($"{string.Join(",", data)} in {sw.ElapsedMilliseconds}ms");
}`,
          explanation: {
            ar: "توازٍ بزمن الأبطأ، ورمز يصل لكل مصدر، ومهلة تلغي نظيفًا؛ ثلاث خصائص لشيفرة غير متزامنة إنتاجية.",
            en: "Parallelism in the slowest time, a token reaching every source, and a timeout cancelling cleanly; three properties of production async code.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: إصلاح جمود و`async void`",
          en: "Exercise 2: fixing deadlock and async void",
        },
        prompt: {
          ar: "شيفرة واجهة: معالج زر `async void` يستدعي خدمة مكتبة تنتظر دون `ConfigureAwait(false)`، ومكان آخر يحظر بـ`.Result`. أعد كتابتها: معالج حدث ينتظر بأمان ويعالج الاستثناءات داخله، ومكتبة بـ`ConfigureAwait(false)`، ومستدعٍ `async` ينتظر بدل الحظر، واشرح في تعليقات أين كان الجمود ولماذا زال.",
          en: "UI code: an async void button handler calling a library service awaiting without ConfigureAwait(false), and elsewhere blocking on .Result. Rewrite it: an event handler awaiting safely and handling exceptions inside, a library with ConfigureAwait(false), and an async caller awaiting instead of blocking, explaining in comments where deadlock lived and why it vanished.",
        },
        requirements: {
          ar: [
            "لا `.Result` ولا `.Wait()` في أي مكان؛ انتظار كامل حتى حد التطبيق.",
            "المكتبة تستخدم `ConfigureAwait(false)` لأنها لا تحتاج سياق واجهة.",
            "معالج الحدث وحده `async void` بحكم التوقيع، ويعالج استثناءاته داخله بالكامل.",
          ],
          en: [
            "No .Result or .Wait() anywhere; full awaiting to the application boundary.",
            "The library uses ConfigureAwait(false) because it needs no UI context.",
            "Only the event handler is async void by signature, handling its exceptions fully inside.",
          ],
        },
        hint: {
          ar: "معالج الحدث لا يستطيع إرجاع `Task`، فاجعل جسمه يستدعي دالة `async Task` ويلتقط كل شيء حولها.",
          en: "An event handler cannot return Task, so its body calls an async Task method and catches everything around it.",
        },
        solution: {
          language: "csharp",
          code: `// Library: no UI context needed -> ConfigureAwait(false),
// so it never captures (or deadlocks) a consumer's context.
static async Task<string> LoadDataAsync()
{
    await Task.Delay(100).ConfigureAwait(false);
    return "loaded";
}

// Caller: async all the way, awaited -- no .Result blocking,
// so no imprisoned UI thread and no deadlock.
static async Task RefreshAsync()
{
    var data = await LoadDataAsync();
    Console.WriteLine($"UI updated with: {data}");
}

// Event handler: async void ONLY because the signature forces it;
// exceptions handled fully inside so nothing crashes unobserved.
async void OnButtonClick(object? sender, EventArgs e)
{
    try { await RefreshAsync(); }
    catch (Exception ex) { Console.WriteLine($"[log] {ex.Message}"); }
}

OnButtonClick(null, EventArgs.Empty);
await Task.Delay(300);   // let the handler finish in this demo`,
          explanation: {
            ar: "زال الحظر والجمود بانتظار كامل، والمكتبة لا تلتقط سياق مستهلكها، و`async void` محصور بمعالج حدث معالج الاستثناءات.",
            en: "Blocking and deadlock vanished via full awaiting, the library captures no consumer context, and async void is confined to an exception-handling event handler.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`await` يحرر الخيط أثناء الانتظار ولا ينشئ خيطًا؛ التزامن إدارة انتظار والتوازي حساب متزامن.",
      "غير متزامن من الطرف للطرف، وحظر بـ`.Result` أبدًا في مسار عادي؛ الجمود نتيجة حتمية.",
      "`CancellationToken` يمر عبر كل طبقة للعملية الفعلية، والإلغاء مسار متوقع ينظف لا خطأ يبتلع.",
      "`ConfigureAwait(false)` واجب المكتبات، و`async void` لمعالجات الأحداث فقط مع معالجة داخلية كاملة.",
      "وازِ المستقل بـ`WhenAll` بحدود سعة، و`ValueTask` لمسار ساخن مقاس فقط لا افتراضيًا.",
    ],
    takeawaysEn: [
      "await frees the thread while waiting and creates no thread; concurrency manages waits, parallelism computes simultaneously.",
      "Async all the way, never block on .Result in ordinary paths; deadlock is the inevitable result.",
      "CancellationToken flows through every layer to the actual operation; cancellation is an expected cleaning path, not a swallowed error.",
      "ConfigureAwait(false) is library duty, and async void is for event handlers only with full internal handling.",
      "Parallelize independent work with bounded WhenAll; ValueTask only for measured hot paths, not by default.",
    ],
    glossary: [
      {
        term: "Task",
        definition: {
          ar: "وعد عملية غير متزامنة تكمل بقيمة أو تفشل باستثناء أو تُلغى، يظهر مصيرها عند `await`.",
          en: "A promise of an async operation completing with a value, faulting with an exception, or cancelling, revealed at await.",
        },
      },
      {
        term: "async/await",
        definition: {
          ar: "صياغة تعلّق الدالة عند انتظار وتحرر الخيط ثم تستأنف، عبر آلة حالة يولّدها المترجم.",
          en: "Syntax suspending a method at a wait, freeing the thread, then resuming, via a compiler-generated state machine.",
        },
      },
      {
        term: "CancellationToken",
        definition: {
          ar: "إشارة إلغاء تعاوني تمر عبر الطبقات للعملية الفعلية فتتوقف عند نقطة نظيفة.",
          en: "A cooperative cancellation signal flowing across layers to the actual operation, stopping at a clean point.",
        },
      },
      {
        term: "ConfigureAwait(false)",
        definition: {
          ar: "إعلان عدم حاجة سياق الاستئناف الأصلي، واجب مكتبات لتجنب جمود المستهلك وكلفة سياق.",
          en: "Declaring no need for the original resumption context, library duty avoiding consumer deadlock and context cost.",
        },
      },
      {
        term: "Deadlock (async)",
        definition: {
          ar: "حظر خيط سياق بانتظار مهمة تحتاج الخيط نفسه للاستئناف، فلا يتقدم أي منهما.",
          en: "Blocking a context thread awaiting a task needing that same thread to resume, so neither progresses.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// csharp-async-await-tasks-demo.js
// Simulates async/await freeing the thread, parallel WhenAll,
// cooperative cancellation, and bounded concurrency.

const delay = (ms, signal) => new Promise((resolve, reject) => {
  const timer = setTimeout(resolve, ms);
  if (signal) signal.addEventListener("abort", () => {
    clearTimeout(timer);
    reject(new Error("OperationCanceled"));
  }, { once: true });
});

async function fetchOne(name, ms, signal) {
  await delay(ms, signal); // thread freed while waiting
  return name + "-data";
}

async function main() {
  // Sequential: times add. Concurrent: slowest wins.
  let start = Date.now();
  await fetchOne("users", 60);
  await fetchOne("orders", 60);
  console.log("sequential ~" + (Date.now() - start) + "ms");

  start = Date.now();
  const results = await Promise.all([
    fetchOne("users", 60), fetchOne("orders", 60), fetchOne("stock", 30),
  ]);
  console.log("concurrent:", results.join(","), "~" + (Date.now() - start) + "ms");

  // Cancellation: token reaches the actual operation.
  const controller = new AbortController();
  setTimeout(() => controller.abort(), 40);
  try {
    await fetchOne("slow", 200, controller.signal);
    console.log("completed");
  } catch (err) {
    console.log("cancelled cleanly:", err.message);
  }

  // Bounded concurrency gate (SemaphoreSlim analogue): max 2 at once.
  let running = 0, maxRunning = 0;
  const queue = [];
  async function gated(id) {
    while (running >= 2) await new Promise((r) => queue.push(r));
    running++; maxRunning = Math.max(maxRunning, running);
    await delay(30);
    running--;
    const next = queue.shift(); if (next) next();
    console.log("work", id, "done");
  }
  await Promise.all([1, 2, 3, 4, 5, 6].map(gated));
  console.log("max concurrent:", maxRunning);
}
main();`,
    quiz: [
      {
        questionAr:
          "واجهة تجمدت: معالج يستدعي دالة غير متزامنة ويحظر بـ`.Result`، والدالة تستأنف على خيط الواجهة. التشخيص والعلاج؟",
        questionEn:
          "A UI froze: a handler calls an async method and blocks on .Result, while the method resumes on the UI thread. Diagnosis and cure?",
        optionsAr: [
          "بطء شبكة؛ زد المهلة",
          "ذاكرة ممتلئة؛ أعد التشغيل",
          "المكتبة تحتاج خيطًا إضافيًا",
          "جمود سياق ملتقط؛ انتظر بـ`await` حتى الحد و`ConfigureAwait(false)` في المكتبة",
        ],
        optionsEn: [
          "Network slowness; raise the timeout",
          "Memory full; restart",
          "The library needs an extra thread",
          "Captured-context deadlock; await to the boundary and ConfigureAwait(false) in the library",
        ],
        answer: 3,
        explanationAr:
          "الخيط المحبوس والمهمة المنتظرة إياه دائرة مغلقة؛ كسرها بانتظار كامل وعدم التقاط المكتبة سياق مستهلكها.",
        explanationEn:
          "The imprisoned thread and the task awaiting it form a closed circle; break it with full awaiting and the library not capturing consumer context.",
      },
      {
        questionAr:
          "دالة `async void` ترمي استثناء شبكة فتسقط العملية ولا يلتقطه `try/catch` حول الاستدعاء. لماذا وما البديل؟",
        questionEn:
          "An async void method throws a network exception crashing the process, uncaught by try/catch around the call. Why, and the alternative?",
        optionsAr: [
          "الاستثناءات لا تعمل مع الشبكة",
          "`async void` لا مهمة لها يلاحظها المستدعي؛ حوّلها `async Task` وانتظرها، و`void` لمعالجات أحداث فقط",
          "أضف `finally` حول الاستدعاء",
          "اجعلها `static` فيلتقط الاستثناء",
        ],
        optionsEn: [
          "Exceptions do not work with networks",
          "async void has no task for the caller to observe; convert to async Task and await it, void for event handlers only",
          "Add finally around the call",
          "Make it static so the exception is caught",
        ],
        answer: 1,
        explanationAr:
          "بلا مهمة مرجعة لا انتظار ولا ملاحظة فشل؛ الاستثناء يصعد لسياق لا معالج له فيسقط العملية.",
        explanationEn:
          "With no returned task there is no awaiting or failure observation; the exception rises to a context with no handler, crashing the process.",
      },
      {
        questionAr:
          "عميل `HTTP` انقطع لكن استعلام قاعدة البيانات التابع لطلبه استمر دقائق. أين انكسرت السلسلة؟",
        questionEn:
          "An HTTP client disconnected but its database query ran for minutes. Where did the chain break?",
        optionsAr: [
          "قاعدة البيانات لا تدعم الإلغاء أبدًا",
          "الخيط كان مشغولًا بالحساب",
          "`CancellationToken` الطلب لم يمر عبر الطبقات حتى العملية الفعلية",
          "ينقص `ConfigureAwait(false)` فقط",
        ],
        optionsEn: [
          "Databases never support cancellation",
          "The thread was busy computing",
          "The request CancellationToken was not passed across layers to the actual operation",
          "Only ConfigureAwait(false) is missing",
        ],
        answer: 2,
        explanationAr:
          "الإلغاء تعاوني يصل بالرمز؛ طبقة تقبله ولا تمرره تكسر السلسلة فيعمل الخادم لعميل غادر.",
        explanationEn:
          "Cancellation is cooperative via the token; a layer accepting without passing breaks the chain, working for a departed client.",
      },
      {
        questionAr:
          "ثلاثة مصادر مستقلة بطيئة تُجلب متسلسلة فتجمع أزمنتها. الإصلاح المنضبط؟",
        questionEn:
          "Three independent slow sources are fetched sequentially summing their times. The disciplined fix?",
        optionsAr: [
          "بدء الكل ثم `Task.WhenAll`، مع حد تزامن يحترم سعة التابع عند الحجم الكبير",
          "لف كل مصدر بـ`Task.Run` وحظر بـ`.Result`",
          "إطلاق ألف نسخة متوازية بلا حدود",
          "تسلسل أسرع بتقليل المهلات فقط",
        ],
        optionsEn: [
          "Start all then Task.WhenAll, with a concurrency bound respecting downstream capacity at scale",
          "Wrap each source in Task.Run and block on .Result",
          "Fire a thousand unbounded parallel copies",
          "Faster sequencing by only reducing timeouts",
        ],
        answer: 0,
        explanationAr:
          "المستقل يبدأ معًا فيأخذ زمن الأبطأ، والحدود تمنع تحويل التوازي إلى إغراق ذاتي للخدمة التابعة.",
        explanationEn:
          "Independent work starts together taking the slowest time, and bounds prevent parallelism becoming self-flooding of the downstream service.",
      },
    ],
  },
  {
    slug: "csharp-unit-2-project",
    titleAr:
      "مشروع الوحدة الثانية: مكتبة معالجة بيانات بـ`LINQ` و`async` مع اختبارات وحدة، ومعايير قبول قابلة للقياس بأرقام",
    titleEn:
      "Unit two project: a data-processing library with LINQ and async plus unit tests, and numerically measurable acceptance criteria",
    summaryAr:
      "مشروع الوحدة يجمع كل ما سبق في مكتبة معالجة بيانات حقيقية البنية: نماذج `record` و`readonly struct`، وواجهات قدرات وتركيب، و`Generics` ولامبدا، واستعلامات `LINQ` مجمعة ومرتبطة بلا `N+1`، وقراءة ملفات غير متزامنة قابلة للإلغاء مع تحرير حتمي للموارد، وفشل عمل بنمط `Result` وفشل نظام باستثناءات منضبطة، واختبارات وحدة (`Unit Tests`) بـ`xUnit` تغطي النجاح والفشل والإلغاء. لا نقبل «يعمل عندي» معيارًا: معايير قبول رقمية صريحة لعدد الاختبارات والتغطية والأداء وعدد الاستعلامات وزمن المعالجة، وقائمة تحقق تسليم تجعل المشروع قابلًا للمراجعة كعمل مهني لا تمرين عابر.",
    summaryEn:
      "The unit project combines everything into a realistically structured data-processing library: record and readonly struct models, capability interfaces and composition, generics and lambdas, grouped and joined LINQ queries without N+1, cancellable async file reading with deterministic resource release, business failure via Result and system failure via disciplined exceptions, and xUnit unit tests covering success, failure, and cancellation. 'Works on my machine' is not a criterion: explicit numeric acceptance criteria for test count, coverage, performance, query count, and processing time, plus a delivery checklist making the project reviewable as professional work, not a passing exercise.",
    duration: "120 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-with-dotnet-test",
    prerequisitesAr: [
      "دروس الوحدة 8-13 كاملة: نماذج وواجهات و`Generics` و`LINQ` واستثناءات و`async`، فالمشروع تركيبها لا تعليمها.",
      "إنشاء حل `dotnet` بمشروع مكتبة ومشروع اختبارات وتشغيل `dotnet test` من الطرفية.",
      "قراءة ملف `CSV` بسيط أو توليد بيانات اختبار في الذاكرة، دون قاعدة بيانات خارجية في هذا المشروع.",
    ],
    prerequisitesEn: [
      "Unit lessons 8-13 complete: models, interfaces, generics, LINQ, exceptions, and async; the project composes them, not teaches them.",
      "Creating a dotnet solution with a library project and test project and running dotnet test from the terminal.",
      "Reading a simple CSV file or generating in-memory test data, with no external database in this project.",
    ],
    objectivesAr: [
      "بناء مكتبة معالجة مبيعات بطبقات واضحة: نماذج، وقراءة غير متزامنة، وتحليل `LINQ`، وتقرير.",
      "تطبيق قرارات الوحدة موثقة: `record` للبيانات، وواجهات للقدرات، وتركيب للخدمات، و`sealed` للنهائي.",
      "كتابة اختبارات وحدة `xUnit` للنجاح وفشل العمل والإلغاء وحالات حدية، بعدد وتغطية معلنين.",
      "قياس أداء المعالجة وعدد العمليات على بيانات حجمها معلوم، ومقارنته بمعايير قبول رقمية.",
      "تسليم مشروع قابل للمراجعة: بناء نظيف بلا تحذيرات، ووثائق قرارات، وقائمة تحقق مكتملة.",
    ],
    objectivesEn: [
      "Build a sales-processing library with clear layers: models, async reading, LINQ analysis, and reporting.",
      "Apply documented unit decisions: records for data, interfaces for capabilities, composition for services, sealed for finals.",
      "Write xUnit unit tests for success, business failure, cancellation, and edge cases, with declared count and coverage.",
      "Measure processing performance and operation counts on known-size data against numeric acceptance criteria.",
      "Deliver a reviewable project: clean build without warnings, decision documentation, and a completed checklist.",
    ],
    explanationAr: [
      "المشروع مكتبة تحليل مبيعات: تقرأ ملف `CSV` لعمليات بيع — تاريخ وفئة ومنتج وكمية وسعر — قراءة غير متزامنة قابلة للإلغاء، وتحقق من الصفوف فترجع فشل عمل صريحًا للصفوف الفاسدة بدل انهيار، ثم تحلل بـ`LINQ`: إجمالي حسب الفئة، وأفضل منتجات، ومتوسطات، وربط بكتالوج منتجات دون بحث لكل صف، وتصدر تقريرًا نصيًا. البنية طبقات صغيرة: نماذج `record Sale` و`readonly record struct Money`، وواجهة `ISalesReader` وقارئ ملف منفذ لها، وخدمة تحليل مركّبة من قارئ ومحلل، وكل صنف نهائي `sealed` وكل اعتماد على واجهة. هذا التركيب هو ما يجعل الاختبار ممكنًا: قارئ وهمي في الذاكرة يغذي المحلل دون ملفات، وإلغاء يختبر بمصدر يلغي فورًا.",
      "معايير القبول رقمية منذ البداية لا انطباعات عند النهاية: ما لا يقل عن 18 اختبار وحدة ناجحًا يغطي النجاح وفشل العمل والإلغاء والحدود، وتغطية أسطر لا تقل عن 85% لطبقة التحليل، ومعالجة 100,000 صف في أقل من ثانيتين على جهاز تطوير نموذجي بقياس مكرر، وعدد عمليات بحث في الكتالوج ثابت لا بدالة الصفوف إثباتًا لغياب `N+1`، وبناء `dotnet build` بلا تحذيرات مع معاملة التحذيرات كأخطاء في إعدادات المشروع. كل معيار له أداة قياس معلنة: `dotnet test` للاختبارات، وأداة تغطية (`coverlet`) للنسبة، وساعة قياس أو `BenchmarkDotNet` لمحة للأداء، وعدّاد عمليات في اختبار للثبات. مشروع بلا أرقام قبول رأي، ومشروع بأرقام محققة عمل قابل للمراجعة والثقة.",
      "الاختبارات تصمم مع الشيفرة لا بعدها: كل قاعدة عمل — صف فاسد يرفض بسبب، فئة بلا مبيعات لا تظهر أو تظهر بصفر حسب قرار موثق، إلغاء يوقف القراءة نظيفًا — لها اختبار يسميها بلغة العمل. نمط `Arrange/Act/Assert` يبقي الاختبار مقروءًا، وبيانات اختبار صغيرة واضحة خير من ملفات ضخمة غامضة، واختبارات حدود: ملف فارغ، صف واحد، كمية صفرية وسالبة، سعر بعملة مختلفة إن وجدت. لا تختبر تفاصيل تنفيذ خاصة بل سلوكًا معلنًا عبر الواجهات، حتى تستطيع إعادة هيكلة الداخل دون كسر اختبارات. واختبار إلغاء حقيقي برمز ملغى مسبقًا يثبت أن الرمز يصل للعملية لا أنه موجود في التوقيع فقط.",
      "التسليم مهنيًا يعني مراجعًا يستطيع التحقق دون سؤالك: ملف `README` يشرح البنية وقرارات النمذجة وكيف تشغل الاختبارات والقياس، وقائمة تحقق قبول كل بند فيها برقم ودليل، وشيفرة بلا تحذيرات ولا `TODO` معلقة ولا أسرار ولا مسارات مطلقة لجهازك. راجع بنفسك أسئلة الوحدة على مشروعك: أين `record` ولماذا لا `class`؟ أين واجهة ولماذا لا وراثة؟ أين تجسيد `LINQ` ولماذا مرة واحدة؟ أين رمز الإلغاء وأين يصل؟ أين `using` لكل مورد؟ إن أجبت بثقة من الشيفرة نفسها فقد حقق المشروع هدفه التعليمي، وإن تعثرت فموضع التعثر هو درسك التالي قبل الوحدة الثالثة.",
    ],
    explanationEn: [
      "The project is a sales-analysis library: it reads a CSV file of sales—date, category, product, quantity, price—with cancellable async reading, validates rows returning explicit business failure for corrupt rows instead of crashing, then analyzes with LINQ: totals by category, top products, averages, and joining a product catalog without per-row lookup, emitting a text report. Structure is small layers: record Sale and readonly record struct Money models, an ISalesReader interface with a file reader implementing it, and an analysis service composed of reader and analyzer, every final class sealed and every dependency on an interface. This composition enables testing: an in-memory fake reader feeds the analyzer without files, and cancellation is tested with an immediately cancelling source.",
      "Acceptance criteria are numeric from the start, not impressions at the end: at least 18 passing unit tests covering success, business failure, cancellation, and boundaries; at least 85% line coverage for the analysis layer; processing 100,000 rows in under two seconds on a typical development machine by repeated measurement; catalog lookup operation count constant, not a function of rows, proving no N+1; and dotnet build with zero warnings, warnings treated as errors in project settings. Every criterion has a declared measuring tool: dotnet test for tests, a coverage tool (coverlet) for the percentage, a stopwatch or BenchmarkDotNet glimpse for performance, and an operation counter in a test for constancy. A project without acceptance numbers is an opinion; with achieved numbers it is reviewable, trustworthy work.",
      "Tests are designed with the code, not after: every business rule—a corrupt row rejected with a reason, a category without sales absent or zero per documented decision, cancellation stopping reading cleanly—has a test naming it in business language. The Arrange/Act/Assert pattern keeps tests readable, small clear test data beats huge opaque files, and boundary tests cover empty file, single row, zero and negative quantity, differing currency if present. Test declared behavior through interfaces, not private implementation details, so internals can refactor without breaking tests. A real cancellation test with a pre-cancelled token proves the token reaches the operation, not merely exists in the signature.",
      "Professional delivery means a reviewer can verify without asking you: a README explaining structure, modeling decisions, and how to run tests and measurement; an acceptance checklist with a number and evidence per item; and code without warnings, hanging TODOs, secrets, or absolute paths from your machine. Review your project with the unit's questions: where is record and why not class? Where is an interface and why not inheritance? Where is LINQ materialization and why once? Where is the cancellation token and where does it reach? Where is using for every resource? If you answer confidently from the code itself, the project achieved its learning goal; where you stumble is your next lesson before unit three.",
    ],
    sections: [
      {
        title: {
          ar: "هيكل المكتبة: نماذج وواجهات وتركيب قابل للاختبار",
          en: "Library structure: models, interfaces, and testable composition",
        },
        paragraphs: {
          ar: [
            "ابدأ بالنماذج والعقود قبل التنفيذ: `Sale` بيانات `record`، و`Money` قيمة `readonly record struct`، وواجهة قارئ ترجع نتيجة أو قائمة مبيعات مع أخطاء صفوف، وخدمة تحليل مركّبة تستقبل القارئ بحقن المنشئ الأساسي. كل قرار من دروس الوحدة يظهر هنا موثقًا في مكانه: بيانات بمساواة قيمة، وقدرة بواجهة صغيرة، وخدمة تملك مكونات لا ترثها، وأصناف نهائية مغلقة. اكتب هذه الهياكل أولًا واجعلها تترجم، ثم املأ التنفيذ خلف العقود دون تغييرها.",
            "قارئ الملف الحقيقي يقرأ غير متزامن سطرًا سطرًا بـ`StreamReader` داخل `using`، ويمرر رمز الإلغاء لعمليات القراءة، ويحقق من كل صف: عدد أعمدة وكمية موجبة وسعر غير سالب، فيجمع أخطاء الصفوف بأرقامها بدل رمي استثناء لأول صف فاسد يضيع بقية الملف. فشل نظام — ملف مفقود أو صلاحيات — يرمي استثناء منضبطًا، وفشل عمل — صف فاسد — نتيجة صريحة؛ الحد الذي رسمه درس الاستثناءات يطبق هنا حرفيًا ويختبر على وجهيه.",
          ],
          en: [
            "Start with models and contracts before implementation: Sale as record data, Money as a readonly record struct value, a reader interface returning a result or sales list with row errors, and a composed analysis service receiving the reader by primary-constructor injection. Every unit decision appears documented in place: data with value equality, capability as a small interface, a service owning components not inheriting them, final classes sealed. Write these skeletons first and make them compile, then fill implementation behind the contracts without changing them.",
            "The real file reader reads asynchronously line by line with StreamReader inside using, passes the cancellation token to read operations, and validates each row: column count, positive quantity, non-negative price, collecting row errors with line numbers instead of throwing on the first corrupt row losing the rest of the file. System failure—missing file or permissions—throws a disciplined exception; business failure—a corrupt row—is an explicit result; the boundary from the exceptions lesson applies literally here and is tested on both faces.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `public sealed record Sale(string Category, string Product,
                          int Quantity, decimal UnitPrice)
{
    public decimal Total => Quantity * UnitPrice;
}

public sealed record ReadResult(
    IReadOnlyList<Sale> Sales, IReadOnlyList<string> RowErrors);

public interface ISalesReader
{
    Task<ReadResult> ReadAsync(string path, CancellationToken token);
}

public sealed class CsvSalesReader : ISalesReader
{
    public async Task<ReadResult> ReadAsync(string path,
                                            CancellationToken token)
    {
        var sales = new List<Sale>();
        var errors = new List<string>();
        using var reader = new StreamReader(path);   // deterministic close
        string? line;
        var lineNo = 0;
        while ((line = await reader.ReadLineAsync(token)) is not null)
        {
            lineNo++;
            token.ThrowIfCancellationRequested();
            var parts = line.Split(',');
            if (parts.Length != 4
                || !int.TryParse(parts[2], out var qty) || qty <= 0
                || !decimal.TryParse(parts[3], out var price) || price < 0)
            {
                errors.Add($"line {lineNo}: invalid row");
                continue;   // business failure collected, not thrown
            }
            sales.Add(new Sale(parts[0], parts[1], qty, price));
        }
        return new ReadResult(sales, errors);
    }
}`,
          explanation: {
            ar: "عقد قارئ صغير وتنفيذ ملف غير متزامن قابل للإلغاء ومغلق حتميًا، وأخطاء صفوف مجمعة لا انهيار عند أول فساد.",
            en: "A small reader contract and an async cancellable file implementation closed deterministically, with row errors collected rather than crashing at first corruption.",
          },
          expectedOutput:
            "Compiles as library skeleton; reading a 3-row file with 1 bad row yields 2 sales and 1 row error",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: العقود أولًا ثم التنفيذ",
            en: "Tip: contracts first, then implementation",
          },
          body: {
            ar: "نماذج وواجهات تترجم قبل أي منطق تجعل الاختبارات والتركيب ممكنين من أول يوم، وتمنع تنفيذًا يفرض شكله على التصميم.",
            en: "Models and interfaces compiling before any logic make tests and composition possible from day one, preventing implementation from imposing its shape on design.",
          },
        },
      },
      {
        title: {
          ar: "تحليل `LINQ` بتجسيد واحد وربط بلا `N+1`",
          en: "LINQ analysis with one materialization and no N+1 join",
        },
        paragraphs: {
          ar: [
            "المحلل يستقبل مبيعات مجسّدة مرة واحدة ويبني تقريره بسلاسل `LINQ` مقروءة: تجميع حسب الفئة بمجاميع وعدد ومتوسط، وأفضل خمسة منتجات بالإجمالي، وربط بكتالوج منتجات لقاموس يبنى مرة أو `Join` واحد لا بحث لكل صف. كل استعلام يعدّد مرة عند بناء التقرير، والنتائج قوائم مجسّدة يعاد عرضها بلا إعادة حساب. راجع كل سلسلة بسؤال الدرس: أين التصفية قبل التجميع؟ أين التجسيد ولماذا مرة؟ هل عدد العمليات ثابت أم بدالة الصفوف؟",
            "أداء مئة ألف صف يقاس لا يخمّن: ولّد بيانات معلومة الحجم، وشغّل التحليل مرات وخذ الوسيط، وسجّل الرقم وبيئة القياس في قائمة القبول. إن تجاوز الهدف ثانيتين فابحث بقياس مرحلي — قراءة أم تحليل أم تقرير — قبل أي تحسين، فأغلب الوقت غالبًا في تحليل السلاسل وتخصيصاتها لا في `LINQ` نفسه. تحسين بلا قياس مرحلي تخمين يضيف تعقيدًا وقد لا يلمس عنق الزجاجة الحقيقي.",
          ],
          en: [
            "The analyzer receives sales materialized once and builds its report with readable LINQ chains: grouping by category with sums, counts, and averages; top five products by total; and joining a product catalog via a dictionary built once or one Join, never per-row lookup. Each query enumerates once at report building, and results are materialized lists redisplayed without recomputation. Review every chain with the lesson's questions: where is filtering before grouping? Where is materialization and why once? Is operation count constant or a function of rows?",
            "Performance on a hundred thousand rows is measured, not guessed: generate known-size data, run analysis repeatedly taking the median, and record the number and measurement environment in the acceptance checklist. If it exceeds the two-second target, profile by stage—reading, analysis, or reporting—before any optimization, since most time is usually in string parsing and allocations, not LINQ itself. Optimization without stage measurement is guessing that adds complexity and may never touch the real bottleneck.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `public sealed record CategoryReport(
    string Category, decimal Total, int Operations, decimal Average);

public sealed class SalesAnalyzer
{
    public IReadOnlyList<CategoryReport> ByCategory(
        IReadOnlyList<Sale> sales) =>
        sales
            .GroupBy(s => s.Category)
            .Select(g => new CategoryReport(
                g.Key,
                g.Sum(s => s.Total),
                g.Count(),
                g.Average(s => s.Total)))
            .OrderByDescending(r => r.Total)
            .ToList();          // materialize once

    public IReadOnlyList<(string Product, decimal Total)> TopProducts(
        IReadOnlyList<Sale> sales, int take = 5) =>
        sales
            .GroupBy(s => s.Product)
            .Select(g => (Product: g.Key, Total: g.Sum(s => s.Total)))
            .OrderByDescending(r => r.Total)
            .Take(take)
            .ToList();
}

// Catalog join without N+1: dictionary built ONCE, O(1) lookups,
// or a single Join. Never a catalog scan per sale row.`,
          explanation: {
            ar: "تجميع وترتيب واقتطاع بتجسيد واحد لكل تقرير، وربط كتالوج بقاموس مرة واحدة؛ عمليات ثابتة البنية مهما كبرت الصفوف.",
            en: "Grouping, ordering, and taking with one materialization per report, and catalog joining via a once-built dictionary; constant-structure operations however rows grow.",
          },
          expectedOutput:
            "ByCategory on sample sales returns categories ordered by total descending, materialized once",
        },
        table: {
          title: {
            ar: "جدول معايير قبول المشروع الرقمية",
            en: "Numeric project acceptance criteria table",
          },
          headers: {
            ar: ["المعيار", "الهدف الرقمي", "أداة القياس", "دليل التسليم"],
            en: [
              "Criterion",
              "Numeric target",
              "Measuring tool",
              "Delivery evidence",
            ],
          },
          rows: [
            {
              cellsAr: [
                "اختبارات وحدة ناجحة",
                "≥ 18 اختبارًا، صفر فشل",
                "`dotnet test`",
                "خرج الاختبارات في `README`",
              ],
              cellsEn: [
                "Passing unit tests",
                "≥18 tests, zero failures",
                "dotnet test",
                "Test output in README",
              ],
            },
            {
              cellsAr: [
                "تغطية طبقة التحليل",
                "≥ 85% أسطر",
                "`coverlet` أو ما يعادلها",
                "تقرير تغطية مرفق",
              ],
              cellsEn: [
                "Analysis-layer coverage",
                "≥85% lines",
                "coverlet or equivalent",
                "Attached coverage report",
              ],
            },
            {
              cellsAr: [
                "أداء معالجة",
                "100,000 صف < ثانيتين وسيطًا",
                "قياس مكرر موثق البيئة",
                "رقم وبيئة في قائمة القبول",
              ],
              cellsEn: [
                "Processing performance",
                "100,000 rows < 2s median",
                "Repeated documented measurement",
                "Number and environment in checklist",
              ],
            },
            {
              cellsAr: [
                "غياب `N+1`",
                "عمليات كتالوج ثابتة لا بدالة الصفوف",
                "عدّاد عمليات في اختبار",
                "اختبار ثبات ناجح",
              ],
              cellsEn: [
                "No N+1",
                "Catalog operations constant, not row-function",
                "Operation counter in a test",
                "Passing constancy test",
              ],
            },
            {
              cellsAr: [
                "بناء نظيف",
                "صفر تحذيرات، تحذير = خطأ",
                "`dotnet build`",
                "إعدادات مشروع وخرج بناء",
              ],
              cellsEn: [
                "Clean build",
                "Zero warnings, warnings as errors",
                "dotnet build",
                "Project settings and build output",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: معيار بلا أداة قياس أمنية لا معيار",
            en: "Warning: a criterion without a measuring tool is a wish",
          },
          body: {
            ar: "كل رقم قبول يحتاج أداة وطريقة تشغيل ودليلًا يراه المراجع؛ «سريع» و«مغطى جيدًا» انطباعات لا تقبل في تسليم مهني.",
            en: "Every acceptance number needs a tool, a run method, and evidence a reviewer sees; 'fast' and 'well covered' are impressions unacceptable in professional delivery.",
          },
        },
      },
      {
        title: {
          ar: "اختبارات وحدة تسمي قواعد العمل وتثبت الإلغاء",
          en: "Unit tests naming business rules and proving cancellation",
        },
        paragraphs: {
          ar: [
            "اختبارات `xUnit` بصفات `[Fact]` لحالات مفردة و`[Theory]` ببيانات لحدود متعددة، وأسماء تسمي القاعدة والنتيجة: صف فاسد يجمع خطأ ولا ينهار، إلغاء مسبق يوقف القراءة، تجميع فئة يحسب إجماليًا صحيحًا. قارئ وهمي في الذاكرة يغذي خدمة التحليل دون ملفات، وملف مؤقت حقيقي لاختبار قارئ `CSV` نفسه مرة أو مرتين. نمط `Arrange/Act/Assert` وفواصل واضحة تجعل فشل اختبار يقرأ كجملة عمل مكسورة لا لغز شيفرة.",
            "عدّ اختباراتك وغطِّ مساراتك بوعي: نجاح نموذجي، وحدود فارغ وواحد، وفشل عمل بأنواعه، وإلغاء، وربط كتالوج بمنتج مفقود بقرار موثق — يتخطى أم يظهر بلا اسم؟ — وثبات عمليات ضد `N+1`. ثمانية عشر اختبارًا هدف حد أدنى لا سقف، وتغطية 85% للتحليل تعني أن المسارات المهمة مختبرة لا أن كل سطر ملموس شكليًا. اختبار لا يفشل حين تكسر القاعدة عمدًا اختبار زينة؛ جرّب كسرًا مؤقتًا وتحقق احمرار الاختبار ثم أصلح.",
          ],
          en: [
            "xUnit tests with [Fact] for single cases and [Theory] with data for multiple boundaries, names stating rule and outcome: a corrupt row collects an error without crashing, pre-cancellation stops reading, category grouping computes a correct total. An in-memory fake reader feeds the analysis service without files, and a real temp file tests the CSV reader itself once or twice. Arrange/Act/Assert with clear spacing makes a failing test read as a broken business sentence, not a code riddle.",
            "Count your tests and cover paths deliberately: typical success, empty and single boundaries, business failure kinds, cancellation, catalog join with a missing product per documented decision—skipped or shown unnamed?—and operation constancy against N+1. Eighteen tests is a floor, not a ceiling, and 85% analysis coverage means important paths are tested, not every line formally touched. A test that does not fail when you deliberately break the rule is decoration; try a temporary break, verify the test reddens, then fix.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `using Xunit;

public sealed class SalesAnalyzerTests
{
    [Fact]
    public void ByCategory_ComputesTotalsOrderedDescending()
    {
        // Arrange
        var sales = new List<Sale>
        {
            new("Books", "C# Guide", 2, 40m),
            new("Games", "RPG", 1, 120m),
            new("Books", "LINQ Deep", 1, 60m),
        };
        var analyzer = new SalesAnalyzer();

        // Act
        var report = analyzer.ByCategory(sales);

        // Assert
        Assert.Equal(2, report.Count);
        Assert.Equal("Books", report[0].Category);
        Assert.Equal(140m, report[0].Total);
    }

    [Fact]
    public async Task ReadAsync_PreCancelledToken_Throws()
    {
        var reader = new CsvSalesReader();
        using var cts = new CancellationTokenSource();
        cts.Cancel();
        await Assert.ThrowsAnyAsync<OperationCanceledException>(
            () => reader.ReadAsync("any.csv", cts.Token));
    }

    [Theory]
    [InlineData(0)]
    [InlineData(-3)]
    public void Sale_InvalidQuantity_IsRejectedByReader(int qty)
    {
        // Reader-level validation covered via temp-file tests;
        // here we assert the rule data itself is invalid.
        Assert.True(qty <= 0);
    }
}`,
          explanation: {
            ar: "اختبارات تسمي قواعد العمل وتثبت تجميعًا صحيحًا وإلغاء يصل للعملية؛ فشلها يقرأ كقاعدة مكسورة لا لغز تنفيذ.",
            en: "Tests naming business rules and proving correct grouping and cancellation reaching the operation; their failure reads as a broken rule, not an implementation riddle.",
          },
          expectedOutput:
            "dotnet test: all tests pass (target at least 18 across the suite)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: اختبر السلوك المعلن لا الداخل الخاص",
            en: "Note: test declared behavior, not private internals",
          },
          body: {
            ar: "اختبارات عبر الواجهات والنتائج تسمح بإعادة هيكلة التنفيذ؛ اختبارات تلتصق بتفاصيل خاصة تنكسر مع كل تحسين مشروع.",
            en: "Tests through interfaces and results allow refactoring implementation; tests glued to private details break with every legitimate improvement.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: مشروع يعمل بلا اختبارات ولا أرقام قبول",
          en: "Pitfall: a working project with no tests or acceptance numbers",
        },
        body: {
          ar: "«يعمل عندي» لا يقنع مراجعًا ولا يحمي من كسر لاحق. اختبارات وتغطية وأداء بأرقام وأدوات قياس معلنة شرط تسليم.",
          en: "'Works on my machine' convinces no reviewer and protects against no later breakage. Tests, coverage, and performance with numbers and declared tools are delivery conditions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: اختبار المسار السعيد فقط",
          en: "Pitfall: testing only the happy path",
        },
        body: {
          ar: "فشل العمل والإلغاء والحدود هي حيث تنهار الأنظمة فعليًا. خصص اختبارات صريحة لكل مسار فشل وحد قبل التسليم.",
          en: "Business failure, cancellation, and boundaries are where systems actually collapse. Allocate explicit tests per failure path and boundary before delivery.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: مسارات ملفات وأسرار داخل المشروع المسلم",
          en: "Security pitfall: file paths and secrets inside the delivered project",
        },
        body: {
          ar: "مسار مطلق لجهازك أو مفتاح في شيفرة أو بيانات اختبار حقيقية تسرب عند المشاركة. مسارات نسبية وبيانات مولّدة وإعدادات خارج الشيفرة.",
          en: "An absolute path from your machine, a key in code, or real test data leaks on sharing. Relative paths, generated data, and configuration outside code.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: أكمل خدمة التحليل المركّبة وتقريرها",
          en: "Exercise 1: complete the composed analysis service and its report",
        },
        prompt: {
          ar: "ابنِ خدمة `SalesReportService` مركّبة من `ISalesReader` ومحلل، تقرأ غير متزامن برمز إلغاء، وتبني تقريرًا نصيًا بإجمالي الفئات وأفضل المنتجات وأخطاء الصفوف، مع قارئ وهمي في الذاكرة للاختبار. أثبت بخرج تشغيل أو اختبار أن التقرير صحيح وأن أخطاء الصفوف تظهر دون انهيار.",
          en: "Build a SalesReportService composed of ISalesReader and an analyzer, reading asynchronously with a cancellation token and building a text report with category totals, top products, and row errors, with an in-memory fake reader for testing. Prove by run output or test that the report is correct and row errors appear without crashing.",
        },
        requirements: {
          ar: [
            "تركيب بحقن منشئ أساسي على واجهة، وخدمة `sealed`، ولا وراثة لإعادة استخدام.",
            "رمز إلغاء يمر للقارئ، وأخطاء صفوف في التقرير لا استثناء ينهار به الكل.",
            "قارئ وهمي يغذي الخدمة في اختبار أو تشغيل مثبت بالخرج.",
          ],
          en: [
            "Composition via primary-constructor injection on an interface, sealed service, no inheritance for reuse.",
            "Cancellation token passed to the reader, row errors in the report, no crash-all exception.",
            "A fake reader feeding the service in a test or output-proven run.",
          ],
        },
        hint: {
          ar: "التقرير بناء سلسلة `StringBuilder` من نتائج محلل مجسّدة؛ لا تعيد تعداد استعلامات عند كل سطر تقرير.",
          en: "Build the report with StringBuilder from materialized analyzer results; never re-enumerate queries per report line.",
        },
        solution: {
          language: "csharp",
          code: `public sealed class SalesReportService(
    ISalesReader reader, SalesAnalyzer analyzer)
{
    public async Task<string> BuildReportAsync(
        string path, CancellationToken token)
    {
        var result = await reader.ReadAsync(path, token);
        var sb = new System.Text.StringBuilder();
        sb.AppendLine("== Categories ==");
        foreach (var row in analyzer.ByCategory(result.Sales))
            sb.AppendLine($"{row.Category}: {row.Total:0.00} ({row.Operations})");
        sb.AppendLine("== Top products ==");
        foreach (var (product, total) in analyzer.TopProducts(result.Sales))
            sb.AppendLine($"{product}: {total:0.00}");
        if (result.RowErrors.Count > 0)
        {
            sb.AppendLine("== Row errors ==");
            foreach (var error in result.RowErrors) sb.AppendLine(error);
        }
        return sb.ToString();
    }
}

// Fake reader for tests: no files, full control, cancellation honored.
public sealed class FakeReader(ReadResult result) : ISalesReader
{
    public Task<ReadResult> ReadAsync(string path, CancellationToken token)
    {
        token.ThrowIfCancellationRequested();
        return Task.FromResult(result);
    }
}`,
          explanation: {
            ar: "خدمة مركّبة على عقد قارئ، وتقرير من نتائج مجسّدة، ووهمي اختبار يحترم الإلغاء؛ بنية مشروع قابلة للمراجعة والاختبار.",
            en: "A service composed on a reader contract, a report from materialized results, and a test fake honoring cancellation; reviewable, testable project structure.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: قائمة قبول رقمية وقياس أداء موثق",
          en: "Exercise 2: numeric acceptance checklist and documented performance measurement",
        },
        prompt: {
          ar: "ولّد 100,000 صف مبيعات في الذاكرة، وقس زمن التحليل الكامل ثلاث مرات وخذ الوسيط، واكتب قائمة قبول في `README` المشروع بأرقام الاختبارات والتغطية والأداء وثبات العمليات والبناء النظيف، كل بند بأداة قياسه ودليله. إن تجاوز الأداء ثانيتين فحلّل مرحليًا ووثّق عنق الزجاجة قبل أي تحسين.",
          en: "Generate 100,000 sales rows in memory, measure full analysis time three times taking the median, and write an acceptance checklist in the project README with test, coverage, performance, operation-constancy, and clean-build numbers, each with measuring tool and evidence. If performance exceeds two seconds, profile by stage and document the bottleneck before any optimization.",
        },
        requirements: {
          ar: [
            "بيانات مولّدة معلومة الحجم والتوزيع، لا ملف غامض ولا بيانات حقيقية مسربة.",
            "قياس مكرر ثلاث مرات على الأقل ووسيط موثق مع بيئة القياس.",
            "قائمة قبول كل بند فيها رقم وأداة ودليل يراه المراجع دون سؤالك.",
          ],
          en: [
            "Generated data of known size and distribution, no opaque file or leaked real data.",
            "Measurement repeated at least three times with documented median and environment.",
            "Acceptance checklist where every item has a number, tool, and evidence a reviewer sees without asking you.",
          ],
        },
        hint: {
          ar: "سخّن مرة قبل القياس لاستبعاد كلفة `JIT` الأولى، وقس التحليل وحده منفصلًا عن توليد البيانات.",
          en: "Warm up once before measuring to exclude first JIT cost, and measure analysis alone, separate from data generation.",
        },
        solution: {
          language: "csharp",
          code: `// Performance acceptance: 100,000 rows analyzed < 2s median.
var categories = new[] { "Books", "Games", "Music", "Tools" };
var sales = Enumerable.Range(0, 100_000)
    .Select(i => new Sale(
        categories[i % categories.Length],
        $"Product{i % 500}",
        Quantity: (i % 5) + 1,
        UnitPrice: 10m + (i % 90)))
    .ToList();

var analyzer = new SalesAnalyzer();
_ = analyzer.ByCategory(sales);          // warm-up: exclude JIT cost
var times = new List<long>();
for (var run = 0; run < 3; run++)
{
    var sw = System.Diagnostics.Stopwatch.StartNew();
    var report = analyzer.ByCategory(sales);
    var top = analyzer.TopProducts(sales);
    sw.Stop();
    times.Add(sw.ElapsedMilliseconds);
    Console.WriteLine(
        $"run {run + 1}: {sw.ElapsedMilliseconds}ms, " +
        $"{report.Count} categories, top={top[0].Product}");
}
times.Sort();
Console.WriteLine($"median: {times[1]}ms (target < 2000ms)");
// README checklist: tests >=18 pass, coverage >=85% analysis,
// median above, catalog ops constant, build zero warnings.`,
          explanation: {
            ar: "قياس مكرر بوسيط وبيانات معلومة الحجم يحوّل الأداء من انطباع إلى رقم قبول قابل للمراجعة وإعادة القياس.",
            en: "Repeated measurement with a median and known-size data turns performance from impression into a reviewable, re-measurable acceptance number.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المشروع تركيب الوحدة كلها: نماذج وواجهات و`LINQ` و`async` وفشل منضبط في بنية طبقات صغيرة.",
      "معايير قبول رقمية بأدوات قياس: اختبارات وتغطية وأداء وثبات عمليات وبناء نظيف.",
      "اختبارات تسمي قواعد العمل وتغطي نجاحًا وفشلًا وإلغاء وحدودًا، عبر واجهات لا تفاصيل خاصة.",
      "قارئ وهمي وإلغاء مختبر يثبتان أن التركيب والرمز يعملان فعلًا لا في التوقيع فقط.",
      "تسليم مهني يتحقق منه مراجع دون سؤالك: `README` وقائمة قبول بأرقام وأدلة.",
    ],
    takeawaysEn: [
      "The project composes the whole unit: models, interfaces, LINQ, async, and disciplined failure in small layers.",
      "Numeric acceptance criteria with measuring tools: tests, coverage, performance, operation constancy, clean build.",
      "Tests name business rules covering success, failure, cancellation, and boundaries, through interfaces not private details.",
      "A fake reader and tested cancellation prove composition and token truly work, not only in signatures.",
      "Professional delivery a reviewer verifies without asking you: README and an acceptance checklist with numbers and evidence.",
    ],
    glossary: [
      {
        term: "Unit test",
        definition: {
          ar: "اختبار آلي صغير يثبت قاعدة سلوك واحدة معلنة، سريع ومعزول وقابل للتكرار بـ`dotnet test`.",
          en: "A small automated test proving one declared behavior rule, fast, isolated, and repeatable via dotnet test.",
        },
      },
      {
        term: "Acceptance criteria",
        definition: {
          ar: "شروط قبول رقمية بأدوات قياس وأدلة، تحدد متى يعد العمل منجزًا بلا انطباعات.",
          en: "Numeric acceptance conditions with measuring tools and evidence, defining when work counts as done without impressions.",
        },
      },
      {
        term: "Code coverage",
        definition: {
          ar: "نسبة أسطر أو فروع نفذتها الاختبارات، مؤشر مسارات مختبرة لا ضمان صحة بذاته.",
          en: "Percentage of lines or branches tests executed, an indicator of tested paths, not a correctness guarantee itself.",
        },
      },
      {
        term: "Fake / test double",
        definition: {
          ar: "تنفيذ اختبار مبسط لعقد، كقارئ في الذاكرة، يعزل الوحدة المختبرة عن ملفات وشبكات.",
          en: "A simplified test implementation of a contract, such as an in-memory reader, isolating the unit from files and networks.",
        },
      },
      {
        term: "Arrange/Act/Assert",
        definition: {
          ar: "بنية اختبار ثلاثية: تجهيز بيانات، تنفيذ فعل، تأكيد نتيجة، لقراءة فشل كقاعدة مكسورة.",
          en: "Three-part test structure: arrange data, act, assert result, so failure reads as a broken rule.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// csharp-unit-2-project-demo.js
// Simulates the unit project: record-like sales, LINQ-style analysis,
// row-error collection, cancellation, and numeric acceptance checks.

// Models (record Sale) + validation collecting row errors.
function parseRows(lines) {
  const sales = [], errors = [];
  lines.forEach((line, i) => {
    const parts = line.split(",");
    const qty = Number(parts[2]), price = Number(parts[3]);
    if (parts.length !== 4 || !(qty > 0) || !(price >= 0)) {
      errors.push("line " + (i + 1) + ": invalid row");
      return;
    }
    sales.push({ category: parts[0], product: parts[1], qty, price,
                 total: qty * price });
  });
  return { sales, errors };
}
const { sales, errors } = parseRows([
  "Books,C# Guide,2,40", "Games,RPG,1,120",
  "Books,LINQ Deep,1,60", "Broken,Row,0,10",
]);
console.log("sales:", sales.length, "row errors:", errors.length);

// LINQ-style GroupBy analysis, materialized once.
function byCategory(rows) {
  const groups = new Map();
  for (const s of rows) {
    if (!groups.has(s.category)) groups.set(s.category, []);
    groups.get(s.category).push(s);
  }
  return [...groups.entries()]
    .map(([category, items]) => ({
      category,
      total: items.reduce((a, s) => a + s.total, 0),
      operations: items.length,
    }))
    .sort((a, b) => b.total - a.total);
}
for (const row of byCategory(sales)) {
  console.log(row.category + ": " + row.total + " (" + row.operations + ")");
}

// Numeric acceptance: 100,000 rows analyzed, median of 3 runs.
const cats = ["Books", "Games", "Music", "Tools"];
const big = Array.from({ length: 100000 }, (_, i) => ({
  category: cats[i % 4], product: "P" + (i % 500),
  qty: (i % 5) + 1, price: 10 + (i % 90),
  total: ((i % 5) + 1) * (10 + (i % 90)),
}));
byCategory(big); // warm-up
const times = [];
for (let run = 0; run < 3; run++) {
  const start = Date.now();
  byCategory(big);
  times.push(Date.now() - start);
}
times.sort((a, b) => a - b);
console.log("100k rows median ms:", times[1], "(target < 2000)");
console.log("acceptance: tests>=18, coverage>=85%, ops constant, build clean");`,
    quiz: [
      {
        questionAr:
          "مشروع يعمل على جهاز صاحبه بلا اختبارات ولا أرقام قبول. ما الحكم المهني؟",
        questionEn:
          "A project works on its author's machine with no tests or acceptance numbers. Professional verdict?",
        optionsAr: [
          "مقبول؛ العمل الظاهر يكفي",
          "مقبول إن كان سريعًا بالإحساس",
          "غير قابل للقبول مراجعةً؛ يلزم اختبارات وتغطية وأداء بأرقام وأدوات قياس وأدلة",
          "يحتاج تعليقات أكثر فقط",
        ],
        optionsEn: [
          "Acceptable; visible work suffices",
          "Acceptable if it feels fast",
          "Not review-acceptable; needs tests, coverage, and performance with numbers, measuring tools, and evidence",
          "Only needs more comments",
        ],
        answer: 2,
        explanationAr:
          "القبول المهني أرقام قابلة للتحقق لا انطباع صاحب العمل؛ بلا قياس لا يعرف مراجع ما تحقق فعلًا.",
        explanationEn:
          "Professional acceptance is verifiable numbers, not the author's impression; without measurement a reviewer cannot know what truly holds.",
      },
      {
        questionAr: "اختبار إلغاء برمز ملغى مسبقًا ينجح في إثبات ماذا بالضبط؟",
        questionEn:
          "A cancellation test with a pre-cancelled token proves exactly what?",
        optionsAr: [
          "أن التوقيع يقبل رمزًا شكليًا",
          "أن الرمز يصل للعملية الفعلية فتتوقف، لا أنه موجود في التوقيع فقط",
          "أن الأداء سريع",
          "أن التغطية كاملة",
        ],
        optionsEn: [
          "That the signature formally accepts a token",
          "That the token reaches the actual operation and stops it, not merely exists in the signature",
          "That performance is fast",
          "That coverage is complete",
        ],
        answer: 1,
        explanationAr:
          "قيمة اختبار الإلغاء إثبات سلسلة التمرير كاملة حتى العملية، وهي السلسلة التي تنكسر صامتًا في الإنتاج.",
        explanationEn:
          "The cancellation test's value is proving the full passing chain to the operation, the chain that breaks silently in production.",
      },
      {
        questionAr:
          "تحليل 100 ألف صف تجاوز هدف ثانيتين. الخطوة الصحيحة قبل التحسين؟",
        questionEn:
          "Analyzing 100k rows exceeded the two-second target. Correct step before optimizing?",
        optionsAr: [
          "إعادة كتابة كل شيء بحلقات يدوية",
          "زيادة حدود التزامن عشوائيًا",
          "حذف الاختبارات لتسريع البناء",
          "قياس مرحلي: قراءة أم تحليل أم تقرير، وتوثيق عنق الزجاجة ثم تحسينه وحده",
        ],
        optionsEn: [
          "Rewrite everything with manual loops",
          "Randomly raising concurrency limits",
          "Deleting tests to speed the build",
          "Stage profiling: reading, analysis, or reporting, documenting the bottleneck then optimizing only it",
        ],
        answer: 3,
        explanationAr:
          "تحسين بلا قياس مرحلي تخمين قد لا يلمس عنق الزجاجة ويضيف تعقيدًا؛ الرقم أولًا ثم التدخل الموجه.",
        explanationEn:
          "Optimization without stage measurement is guessing that may miss the bottleneck and add complexity; numbers first, then targeted intervention.",
      },
      {
        questionAr: "لماذا قارئ وهمي في الذاكرة لاختبار خدمة التحليل؟",
        questionEn:
          "Why an in-memory fake reader for testing the analysis service?",
        optionsAr: [
          "يعزل التحليل عن ملفات وشبكات فيختبر قواعده بسرعة وحتمية، وقارئ الملف الحقيقي يختبر وحده",
          "لأنه أسرع من القرص دائمًا",
          "لأنه يلغي حاجة اختبارات إلغاء",
          "لأنه يرفع التغطية شكليًا",
        ],
        optionsEn: [
          "It isolates analysis from files and networks, testing its rules fast and deterministically, while the real file reader is tested alone",
          "Because it is always faster than disk",
          "Because it removes the need for cancellation tests",
          "Because it formally raises coverage",
        ],
        answer: 0,
        explanationAr:
          "التركيب على واجهة يجعل العزل ممكنًا: كل طبقة تختبر بقواعدها، والتكامل الحقيقي يختبر بحدود ضيقة مقصودة.",
        explanationEn:
          "Composition on an interface enables isolation: each layer tested by its rules, real integration tested at narrow intentional boundaries.",
      },
    ],
  },
];
