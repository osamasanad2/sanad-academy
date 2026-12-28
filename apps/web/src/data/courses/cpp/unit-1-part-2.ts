import type { CourseLesson } from "@/data/course-types";

export const cppUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "cpp-strings-vectors-arrays",
    titleAr:
      "السلاسل والحاويات: `std::string` و`std::vector` و`std::array`، والحدود والمكررات، وخوارزميات `sort` و`find`",
    titleEn:
      "Strings and containers: std::string, std::vector and std::array, bounds and iterators, and the sort and find algorithms",
    summaryAr:
      "الحاويات القياسية هي ذاكرة `C++` الحديثة الآمنة: `std::string` نص مالك يعرف طوله ويُقارن بمحتواه، و`std::vector` مصفوفة ديناميكية متصلة الذاكرة تنمو وتتقلص وتملك عناصرها على الكومة بينما مقبضها على المكدّس، و`std::array` مصفوفة ثابتة الحجم وقت الترجمة بلا كلفة كومة ولا فقدان حجم. نتعلم عمليات كل منها اليومية — إضافة وحذف وبحث وفرز — وفرق الوصول السريع غير المفحوص `operator[]` عن المفحوص `at()` الذي يرمي استثناء عند التجاوز، ولماذا تجاوز الحدود سلوك غير معرّف لا خطأ مهذب. نقدّم المكررات (`Iterators`) بوصفها تعميم المؤشرات الذي تفهمه الخوارزميات، وتجوال `range-for` بالمراجع دون نسخ، ومعاينة خوارزميات `<algorithm>` مثل `std::sort` و`std::find` و`std::count_if` التي تعمل على أي حاوية بمكرراتها. ونختم بمخاطر مصفوفات `C` الخام: فقدان الحجم عند التمرير، وغياب فحص الحدود، وسلاسل منتهية بصفر تنكسر بصمت وتفتح أبواب ثغرات ذاكرة خطيرة في الإنتاج.",
    summaryEn:
      "Standard containers are modern C++'s safe memory: std::string is owning text knowing its length and comparing by content, std::vector is a contiguous dynamic array that grows and shrinks and owns its elements on the heap while its handle sits on the stack, and std::array is a compile-time fixed-size array with no heap cost and no size loss. We learn each one's daily operations—adding, removing, searching, sorting—and the difference between fast unchecked operator[] access and checked at() that throws on overrun, and why out-of-bounds is undefined behavior, not a polite error. We introduce iterators as the pointer generalization algorithms understand, range-for traversal by reference without copies, and a preview of <algorithm> algorithms such as std::sort, std::find, and std::count_if working on any container through its iterators. We close with raw C array hazards: size decay when passed, absent bounds checking, and null-terminated strings breaking silently.",
    duration: "125 دقيقة",
    source: "https://en.cppreference.com/w/cpp/container/vector",
    prerequisitesAr: [
      "الدروس السابقة: دلالات القيمة والملكية، والمراجع والمؤشرات، وقرار التمرير والتجوال بالمرجع الثابت.",
      "بناء صارم بالتحذيرات والمعقّمات؛ تجاوز حدود الحاويات سيُكشف بها عمليًا في هذا الدرس.",
      "لا خبرة حاويات سابقة مطلوبة؛ `vector` و`array` و`string` تُبنى هنا من الصفر.",
    ],
    prerequisitesEn: [
      "Previous lessons: value semantics and ownership, references and pointers, and the passing and const-reference iteration decisions.",
      "Strict building with warnings and sanitizers; container out-of-bounds will be caught by them practically in this lesson.",
      "No prior container experience required; vector, array, and string are built here from zero.",
    ],
    objectivesAr: [
      "استخدام `std::string` عملياتيًا: إنشاء ولصق ومقارنة محتوى وبحث وقص، وفهم أنها مالكة لذاكرتها تعرف طولها.",
      "استخدام `std::vector` ديناميكيًا: إضافة وحذف وحجم وسعة، وفهم نمو السعة وإبطال المكررات والمراجع عند إعادة التخصيص.",
      "اختيار `std::array` للحجم الثابت وقت الترجمة وتمريره بلا فقدان حجم، وتمييزه من مصفوفة `C` الخام.",
      "التمييز بين وصول `operator[]` غير المفحوص و`at()` المفحوص، واختيار كل بحسب مصدر المؤشر وثقتك بحدوده.",
      "التجوال بالمكررات و`range-for` بالمراجع، واستخدام `std::sort` و`std::find` و`std::count_if` من `<algorithm>`.",
    ],
    objectivesEn: [
      "Use std::string operationally: creation, concatenation, content comparison, search, and substring, understanding it owns its memory and knows its length.",
      "Use std::vector dynamically: adding, removing, size and capacity, understanding capacity growth and iterator/reference invalidation on reallocation.",
      "Choose std::array for compile-time fixed size and pass it without size loss, distinguishing it from a raw C array.",
      "Distinguish unchecked operator[] access from checked at(), choosing each by the index's source and your confidence in its bounds.",
      "Traverse with iterators and range-for by reference, and use std::sort, std::find, and std::count_if from <algorithm>.",
    ],
    explanationAr: [
      "`std::string` ليست مصفوفة حروف متنكرة بل **كائن مالك**: يعرف طوله بـ`size()`، ويقارن محتواه بـ`==` لا عناوينه، ويُلصق بـ`+` و`+=`، ويُبحث فيه بـ`find`، ويُقص منه بـ`substr`، ويدير ذاكرته نموًا وتحريرًا بلا تدخل منك. قارن سلسلة `C` المنتهية بصفر: طولها يُحسب بمسح حتى الصفر، ونسخها قد يفيض مخزن الوجهة، ومقارنتها بالمؤشرات تخدع، وغياب صفرها النهائي قراءة خارج الحدود. لهذا قاعدة الدورة صارمة: نصوصك `std::string` دائمًا، ولا تنزل إلى `c_str()` إلا عند حدود واجهة `C` تتطلبها، وبوعي أن المؤشر المُعار يموت بموت السلسلة أو تعديلها. وحين تمرر سلسلة للقراءة فبمرجع ثابت، وحين تحتفظ بها فبالقيمة ثم نقل، كما تعلمت في قرار التمرير.",
      "`std::vector<T>` هو حصان العمل الأول في `C++` الحديثة: عناصر متصلة الذاكرة كالمصفوفة فيسرع التجوال والوصول العشوائي، وحجم ديناميكي ينمو بـ`push_back` وينقص بـ`pop_back` ويُمسح بـ`clear`، وملكية كاملة تحرر الكومة عند التدمير. مفهومان يحكمان أداءه وسلامته: **الحجم** (`size`) عدد العناصر الحالية، و**السعة** (`capacity`) الذاكرة المحجوزة فعلًا؛ حين يمتلئ الحجم يخصص `vector` كتلة أكبر — غالبًا ضعفًا — وينقل العناصر ويحرر القديمة، فتُبطل (`Invalidate`) كل المكررات والمراجع والمؤشرات إلى عناصره القديمة، واستخدامها بعدها سلوك غير معرّف. حجز مسبق بـ`reserve` حين تعرف الحجم التقريبي يلغي إعادة التخصيص المتكررة ويحفظ المراجع. و`std::array<T, N>` أخوه الثابت: حجم معروف وقت الترجمة، ذاكرة داخل الكائن نفسه بلا كومة، يعرف حجمه عند التمرير، وهو بديل مصفوفة `C` الآمن كلما ثبت الحجم.",
      "الوصول إلى عنصر قرار أمان: `v[i]` سريع غير مفحوص، وتجاوزه سلوك غير معرّف قد يقرأ ذاكرة غريبة أو ينهار أو يُستغل؛ و`v.at(i)` يفحص ويرمي `std::out_of_range` عند التجاوز، كلفة فحص تافهة غالبًا مقابل خطأ مهذب قابل للمعالجة. القاعدة العملية: مؤشر من حسابك الداخلي المثبت حدوده يستحق `[]` في شيفرة أداء حساسة، ومؤشر من مستخدم أو ملف أو شبكة يستحق `at()` أو فحصًا صريحًا قبل الوصول. والمعقّمات تكشف تجاوز الكومة في التطوير، لكنها ليست بديل تصميم حدود صحيح. وتذكّر أن `size()` نوعه غير موقّع `std::size_t`، فمقارنته بعدد موقّع سالب أو طرحه منه فخاخ التفاف تعلمتها في درس الأنواع؛ قارن بأنواع متسقة وحوّل بوعي.",
      "**المكررات** (`Iterators`) تعميم المؤشر: كائن يشير إلى عنصر، يتقدم بـ`++`، ويُفك بـ`*`، ومدى الحاوية من `begin()` إلى `end()` حيث الأخير علامة ما بعد النهاية لا عنصر يُقرأ. بهذا التجريد تعمل خوارزميات `<algorithm>` على أي حاوية: `std::sort` يفرز بمقارن تختاره، و`std::find` يبحث ويعيد مكررًا أو `end()` عند الغياب، و`std::count_if` يعدّ بمحمول (`Predicate`)، وكلها متخصصة قالبيًا بسرعة شيفرة يدوية كما رأيت في التجريد بلا كلفة. و`range-for` بالمرجع الثابت هو التجوال اليومي المقروء فوق هذا كله. أما مصفوفات `C` الخام فتضمحل (`Decay`) عند تمريرها إلى مؤشر يفقد الحجم، فلا تعرف الدالة حدودها ولا يفحص أحد وصولها؛ هي إرث تتعامل معه عند حدود قديمة، لا أداة تصميم جديد أبدًا.",
    ],
    explanationEn: [
      "std::string is not a disguised char array but an **owning object**: it knows its length via size(), compares content with == not addresses, concatenates with + and +=, is searched with find, sliced with substr, and manages its memory growing and freeing without your intervention. Compare a null-terminated C string: its length is computed by scanning to the zero, copying it may overflow the destination buffer, comparing it by pointers deceives, and a missing terminator means reading out of bounds. Hence the course rule is strict: your text is always std::string, dropping to c_str() only at C interface boundaries requiring it, aware that the borrowed pointer dies with the string's death or mutation. When passing a string to read, by const reference; when keeping it, by value then move, as you learned in the passing decision.",
      "std::vector<T> is modern C++'s first workhorse: elements contiguous in memory like an array, so traversal and random access are fast, dynamic size growing with push_back, shrinking with pop_back, clearing with clear, and full ownership freeing the heap at destruction. Two concepts govern its performance and safety: **size**, the current element count, and **capacity**, the memory actually reserved; when size fills capacity, vector allocates a larger block—often double—moves elements, and frees the old, invalidating all iterators, references, and pointers to its old elements, whose later use is undefined behavior. Reserving ahead with reserve when you know the approximate size eliminates repeated reallocation and preserves references. std::array<T, N> is its fixed sibling: size known at compile time, memory inside the object itself with no heap, knowing its size when passed, and the safe replacement for a C array whenever size is fixed.",
      "Element access is a safety decision: v[i] is fast and unchecked, and overrunning it is undefined behavior that may read foreign memory, crash, or be exploited; v.at(i) checks and throws std::out_of_range on overrun, a usually trivial check cost for a polite handleable error. The practical rule: an index from your own bounds-proven computation deserves [] in performance-sensitive code, and an index from a user, file, or network deserves at() or an explicit check before access. Sanitizers catch heap overrun in development, but they are no substitute for correct bounds design. Remember size() has unsigned type std::size_t, so comparing it with a negative signed number or subtracting from it are wraparound traps you learned in the types lesson; compare in consistent types and convert consciously.",
      "**Iterators** are the pointer generalization: an object pointing at an element, advancing with ++, dereferenced with *, and a container's range runs from begin() to end() where the latter is a past-the-end marker, not an element to read. Through this abstraction <algorithm> algorithms work on any container: std::sort sorts with a comparator you choose, std::find searches returning an iterator or end() when absent, and std::count_if counts with a predicate, all template-specialized at hand-written speed as you saw in zero-overhead abstraction. Range-for by const reference is the readable daily traversal above all this. Raw C arrays, by contrast, decay when passed into a pointer losing size, so the function knows no bounds and nobody checks its access; they are legacy you handle at old boundaries, never a new design tool.",
    ],
    sections: [
      {
        title: {
          ar: "`std::string` عمليًا: مالكة تعرف طولها وتقارن محتواها",
          en: "std::string in practice: an owner knowing its length, comparing its content",
        },
        paragraphs: {
          ar: [
            "عمليات السلسلة اليومية آمنة ومباشرة: إنشاء من نص، ولصق بـ`+` ينتج سلسلة جديدة أو `+=` يعدّل في المكان، ومقارنة `==` و`<` بالمحتوى المعجمي، وبحث `find` يعيد موضعًا أو `std::string::npos` عند الغياب، وقص `substr(pos, len)`، وفحص فراغ `empty()`. لاحظ أن `find` يعيد نوعًا غير موقّع و`npos` قيمة قصوى خاصة، فمقارنته بعدد موقّع فخ؛ قارن دائمًا بـ`npos` نفسه. وطول `size()` بايتات لا حروف بشرية بالضرورة: نص عربي بـ`UTF-8` كل حرف فيه بايتان غالبًا، فلا تخلط بين طول التخزين وعدد الحروف المعروضة، وهو درس ترميز ستقابله في كل نظام حقيقي.",
            "وتمرير السلاسل يخضع لقرارك المعهود: قراءة بمرجع ثابت، وتعديل عند المستدعي بمرجع، واحتفاظ بالقيمة ثم نقل. أما `std::string_view` في `C++17` فمنظر خفيف غير مالك على نص موجود، ممتاز لوسائط قراءة لا تحتاج ملكية، لكنه يموت بموت صاحبه فلا تخزّنه طويلًا دون ضمان عمر. وحدود `C` وحدها تستدعي `c_str()`، مؤشرًا مُعارًا صالحًا ما دامت السلسلة حية غير معدّلة. بهذه القواعد تختفي فئة كاملة من أخطاء الفيض والنسخ التي عذبت مبرمجي `C` عقودًا.",
          ],
          en: [
            "Daily string operations are safe and direct: creation from text, concatenation with + producing a new string or += mutating in place, == and < comparison by lexicographic content, find search returning a position or std::string::npos when absent, substr(pos, len) slicing, and empty() checking. Note find returns an unsigned type and npos is a special maximum value, so comparing it with a signed number is a trap; always compare against npos itself. And size() length is bytes, not necessarily human characters: Arabic text in UTF-8 is usually two bytes per character, so never confuse storage length with displayed character count, an encoding lesson you will meet in every real system.",
            "Passing strings obeys your familiar decision: reading by const reference, mutating at the caller by reference, keeping by value then move. std::string_view in C++17 is a light non-owning view over existing text, excellent for read parameters needing no ownership, but it dies with its owner so never store it long without a lifetime guarantee. Only C boundaries call for c_str(), a borrowed pointer valid while the string lives unmutated. With these rules a whole class of overflow and copying bugs that tortured C programmers for decades disappears.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <iostream>
#include <string>

int main() {
    std::string course = "C++";
    course += "20";                       // mutate in place
    std::string title = course + " course";  // new string
    std::cout << title << " size=" << title.size() << '\\n';

    if (title == "C++20 course") {
        std::cout << "content comparison works\\n";
    }
    std::size_t pos = title.find("course");
    if (pos != std::string::npos) {
        std::cout << "found at " << pos
                  << ": " << title.substr(pos) << '\\n';
    }
    if (title.find("Rust") == std::string::npos) {
        std::cout << "Rust absent, npos handled\\n";
    }
}`,
          explanation: {
            ar: "لصق ومقارنة محتوى وبحث بقيمة `npos` وقص آمن، وكلها على كائن مالك يعرف طوله؛ لا مسح حتى صفر ولا فيض مخزن ولا مقارنة عناوين خادعة.",
            en: "Concatenation, content comparison, search with npos, and safe slicing, all on an owning object knowing its length; no scanning to zero, no buffer overflow, no deceiving address comparison.",
          },
          expectedOutput:
            `C++20 course size=12
content comparison works
found at 6: course
Rust absent, npos handled`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: `size()` بايتات لا حروف معروضة",
            en: "Note: size() is bytes, not displayed characters",
          },
          body: {
            ar: "نص عربي بـ`UTF-8` طوله بالبايتات ضعف عدد حروفه غالبًا، وقصه بمواضع بايتية قد يقطع حرفًا منتصفه. عامل `std::string` مخزن بايتات نصية، واستخدم مكتبات ترميز حين تحتاج حروفًا بشرية حقيقية.",
            en: "Arabic UTF-8 text's byte length is usually double its character count, and slicing by byte positions may cut a character in half. Treat std::string as a text-byte store, and use encoding libraries when you need true human characters.",
          },
        },
      },
      {
        title: {
          ar: "`vector` و`array` والحدود: حجم وسعة وإبطال ووصول مفحوص",
          en: "vector, array, and bounds: size, capacity, invalidation, and checked access",
        },
        paragraphs: {
          ar: [
            "راقب `vector` ينمو: كل `push_back` يزيد الحجم، وحين يتجاوز السعة يعيد التخصيص مضاعفًا غالبًا فينقل العناصر. إعادة التخصيص هذه تبطل كل مرجع ومكرر ومؤشر سابق إلى العناصر، فاحتفاظك بمرجع لعنصر ثم دفع عناصر جديدة ثم استخدام المرجع سلوك غير معرّف كلاسيكي تكشفه المعقّمات. العلاج `reserve` مسبق حين تعرف العدد التقريبي، أو إعادة أخذ المرجع بعد النمو، أو تخزين مؤشرات مواضع لا عناوين. و`std::array` لا يعرف هذا كله: حجمه ثابت وذاكرته داخل الكائن، فلا نمو ولا إبطال ولا كومة، مقابل عدم مرونة الحجم. اختيارك بينهما سؤال واحد: هل الحجم معروف وقت الترجمة وثابت؟",
            "ووصول الحدود قرار مصدر المؤشر: حساب داخلي مثبت يستحق `[]` السريع، ومدخل خارجي يستحق `at()` أو فحصًا صريحًا. الجدول التالي يقارن الحاويات الثلاث وأدوات الوصول لتختار بوعي في كل تصميم، وهو مرجع وحدة كاملة لا درس واحد. وتذكّر أن حذف عنصر من وسط `vector` ينقل ما بعده ويبطل مكرراته، بينما الحذف من النهاية رخيص؛ بنية البيانات قرار أداء بقدر ما هي قرار صحة.",
          ],
          en: [
            "Watch vector grow: each push_back increases size, and when it exceeds capacity it reallocates, usually doubling, moving elements. This reallocation invalidates every prior reference, iterator, and pointer to elements, so keeping a reference to an element, pushing new elements, then using the reference is classic undefined behavior sanitizers catch. The cure is reserving ahead when you know the approximate count, re-taking the reference after growth, or storing positions not addresses. std::array knows none of this: fixed size, memory inside the object, no growth, no invalidation, no heap, in exchange for size inflexibility. Your choice between them is one question: is the size known at compile time and fixed?",
            "Bounds access is an index-source decision: proven internal computation deserves fast [], external input deserves at() or an explicit check. The table below compares the three containers and access tools so you choose consciously in every design, and it is a whole-unit reference, not one lesson's. Remember deleting an element from vector's middle shifts what follows and invalidates its iterators, while deleting from the end is cheap; data structure choice is a performance decision as much as a correctness one.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <array>
#include <iostream>
#include <stdexcept>
#include <vector>

int main() {
    std::vector<int> values;
    values.reserve(4);  // no reallocation while filling these
    for (int i = 1; i <= 4; ++i) values.push_back(i * 10);
    std::cout << "size=" << values.size()
              << " capacity=" << values.capacity() << '\\n';
    std::cout << "values[1]=" << values[1]
              << " values.at(2)=" << values.at(2) << '\\n';
    try {
        std::cout << values.at(99) << '\\n';  // checked: throws
    } catch (const std::out_of_range& e) {
        std::cout << "at(99) safely rejected\\n";
    }

    std::array<int, 3> fixed{7, 8, 9};  // compile-time size, no heap
    std::cout << "array size=" << fixed.size()
              << " first=" << fixed.front() << '\\n';
}`,
          explanation: {
            ar: "حجز مسبق يمنع إعادة التخصيص، ووصول سريع ومفحوص جنبًا إلى جنب، ومصفوفة ثابتة بلا كومة؛ ثلاث أدوات ذاكرة آمنة بعقود واضحة.",
            en: "Reserving ahead prevents reallocation, fast and checked access side by side, and a fixed array with no heap; three safe memory tools with clear contracts.",
          },
          expectedOutput:
            `size=4 capacity=4
values[1]=20 values.at(2)=30
at(99) safely rejected
array size=3 first=7`,
        },
        table: {
          title: {
            ar: "جدول قرار: أي حاوية وأي وصول؟",
            en: "Decision table: which container and which access?",
          },
          headers: {
            ar: ["الأداة", "الحجم والذاكرة", "الخطر الرئيس", "متى تختارها"],
            en: [
              "Tool",
              "Size and memory",
              "Main hazard",
              "When you choose it",
            ],
          },
          rows: [
            {
              cellsAr: [
                "`std::string`",
                "نص ديناميكي مالك على الكومة غالبًا",
                "منظر أو `c_str()` يموت بموت صاحبه",
                "كل نص في برنامجك افتراضيًا",
              ],
              cellsEn: [
                "std::string",
                "Dynamic owning text, usually on heap",
                "A view or c_str() dying with its owner",
                "All text in your program by default",
              ],
            },
            {
              cellsAr: [
                "`std::vector<T>`",
                "ديناميكي متصل، مقبض مكدّس وعناصر كومة",
                "إعادة تخصيص تبطل المراجع والمكررات",
                "قائمة تنمو وتتقلص؛ الافتراضي الأول",
              ],
              cellsEn: [
                "std::vector<T>",
                "Dynamic contiguous, stack handle, heap elements",
                "Reallocation invalidating references and iterators",
                "A growing/shrinking list; the first default",
              ],
            },
            {
              cellsAr: [
                "`std::array<T,N>`",
                "ثابت وقت الترجمة داخل الكائن",
                "لا مرونة حجم إطلاقًا",
                "حجم معروف ثابت: إحداثيات، أيام أسبوع",
              ],
              cellsEn: [
                "std::array<T,N>",
                "Compile-time fixed inside the object",
                "No size flexibility at all",
                "Known fixed size: coordinates, weekdays",
              ],
            },
            {
              cellsAr: [
                "وصول `v[i]`",
                "سريع غير مفحوص",
                "تجاوز = سلوك غير معرّف صامت",
                "مؤشر داخلي مثبت الحدود وأداء حساس",
              ],
              cellsEn: [
                "Access v[i]",
                "Fast, unchecked",
                "Overrun = silent undefined behavior",
                "Internally bounds-proven index, sensitive performance",
              ],
            },
            {
              cellsAr: [
                "وصول `v.at(i)`",
                "مفحوص يرمي `out_of_range`",
                "كلفة فحص واستثناء يجب معالجته",
                "مؤشر من مستخدم أو ملف أو شبكة",
              ],
              cellsEn: [
                "Access v.at(i)",
                "Checked, throws out_of_range",
                "Check cost and an exception to handle",
                "Index from user, file, or network",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مرجع عنصر قبل `push_back` قد يموت بعدها",
            en: "Warning: an element reference before push_back may die after it",
          },
          body: {
            ar: "إن أعاد `vector` التخصيص أثناء النمو انتقلت العناصر لذاكرة جديدة، فصار مرجعك القديم يشير لمحرَّرة واستخدامه سلوك غير معرّف. احجز بـ`reserve` أو أعد أخذ المرجع بعد النمو أو خزّن موضعًا لا عنوانًا.",
            en: "If vector reallocates while growing, elements move to new memory, so your old reference points at freed memory and using it is undefined behavior. Reserve ahead, re-take the reference after growth, or store a position not an address.",
          },
        },
      },
      {
        title: {
          ar: "المكررات وخوارزميات `<algorithm>`: فرز وبحث وعدّ بلا حلقات يدوية",
          en: "Iterators and <algorithm>: sorting, searching, counting without hand loops",
        },
        paragraphs: {
          ar: [
            "المكرر واجهة موحدة بين الحاوية والخوارزمية: `begin()` أول عنصر، و`end()` علامة ما بعد الأخير، والتقدم `++` وفك الإحالة `*` والمقارنة `!=`. خوارزميات `<algorithm>` تستقبل مدى مكررات فتعمل على `vector` و`array` وسلسلة بلا معرفة نوع الحاوية، وتتخصص قالبيًا بسرعة يدوية. `std::sort` بمقارن افتراضي تصاعدي أو مقارن مخصص تنازلي أو بحقل، و`std::find` يعيد مكرر العنصر أو `end()`، و`std::count_if` يعدّ بمحمول لامبدا، و`std::max_element` يعيد مكرر الأكبر. كتابة حلقة يدوية لما توفره المكتبة مختبرة ومضبوطة إعادة اختراع أبطأ وأخطر، وقاعدة التجريد بلا كلفة تحكم هنا أيضًا.",
            "وانتبه لعقود الخوارزميات: `sort` يحتاج مكررات وصول عشوائي فلا يعمل على كل حاوية، ومقارنه يجب أن يكون ترتيبًا صارمًا متسقًا وإلا سلوك غير معرّف، و`find` خطي البحث بينما مرتبة البيانات تسمح ببحث ثنائي أسرع. وحذف عناصر بشرط نمطه الشهير `erase-remove` سنعمقه لاحقًا. أما مصفوفة `C` الخام فتضمحل لمؤشر فاقد الحجم عند التمرير، فلا `size()` ولا حدود ولا خوارزميات آمنة بلا تمرير طول منفصل ينساه أحدهم يومًا. الحاويات القياسية ليست رفاهية حديثة بل إلغاء فئة أخطاء كاملة من تصميمك.",
          ],
          en: [
            "The iterator is a unified interface between container and algorithm: begin() is the first element, end() the past-the-end marker, advancing ++, dereferencing *, comparing !=. <algorithm> algorithms receive an iterator range and work on vector, array, and string without knowing the container type, template-specializing at hand-written speed. std::sort with a default ascending comparator or a custom descending or by-field one, std::find returning the element's iterator or end(), std::count_if counting with a lambda predicate, and std::max_element returning the largest's iterator. Hand-writing a loop for what the tested, tuned library provides is slower, more dangerous reinvention, and the zero-overhead rule governs here too.",
            "Mind algorithm contracts: sort needs random-access iterators so it does not work on every container, its comparator must be a consistent strict ordering or behavior is undefined, and find is linear search while sorted data allows faster binary search. Deleting elements by condition has the famous erase-remove pattern we deepen later. A raw C array decays to a size-losing pointer when passed, so no size(), no bounds, and no safe algorithms without a separately passed length someone forgets one day. Standard containers are not modern luxury but the elimination of a whole bug class from your design.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <algorithm>
#include <iostream>
#include <string>
#include <vector>

int main() {
    std::vector<int> scores{72, 95, 61, 88, 95, 40};
    std::sort(scores.begin(), scores.end(), std::greater{});
    for (const int& s : scores) std::cout << s << ' ';
    std::cout << '\\n';

    auto it = std::find(scores.begin(), scores.end(), 88);
    if (it != scores.end()) {
        std::cout << "found 88 at index "
                  << (it - scores.begin()) << '\\n';
    }
    auto excellent = std::count_if(
        scores.begin(), scores.end(), [](int s) { return s >= 90; });
    auto top = std::max_element(scores.begin(), scores.end());
    std::cout << "excellent=" << excellent << " top=" << *top << '\\n';

    std::vector<std::string> names{"Sara", "Omar", "Lina"};
    std::sort(names.begin(), names.end());
    for (const std::string& n : names) std::cout << n << ' ';
    std::cout << '\\n';
}`,
          explanation: {
            ar: "فرز تنازلي وبحث بمكرر وعدّ بمحمول وأكبر عنصر وفرز سلاسل، كلها خوارزميات مكتبة على مدى مكررات بلا حلقة حدود يدوية واحدة.",
            en: "Descending sort, iterator search, predicate counting, maximum element, and string sorting, all library algorithms over iterator ranges with not one manual bounds loop.",
          },
          expectedOutput:
            `95 95 88 72 61 40 
found 88 at index 2
excellent=2 top=95
Lina Omar Sara `,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابحث في `<algorithm>` قبل كتابة حلقة",
            en: "Tip: search <algorithm> before writing a loop",
          },
          body: {
            ar: "فرز وبحث وعدّ وجمع وتحويل وتصفية كلها خوارزميات مكتبة مختبرة متخصصة قالبيًا. الحلقة اليدوية لما توفره المكتبة أطول وأخطر وأبطأ غالبًا؛ اكتب النية باسم الخوارزمية.",
            en: "Sorting, searching, counting, summing, transforming, and filtering are all tested template-specialized library algorithms. A hand loop for what the library provides is longer, more dangerous, and usually slower; write intent as the algorithm's name.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: تجاوز حدود بـ`[]` واثقًا أن «المؤشر صحيح غالبًا»",
          en: "Pitfall: overrunning bounds with [] trusting the index is 'usually right'",
        },
        body: {
          ar: "وصول واحد خارج الحدود سلوك غير معرّف قد يقرأ ذاكرة غريبة أو يفسد بيانات أو يُستغل، ولا رسالة خطأ تنقذك. مؤشر خارجي المصدر يفحص صراحة أو بـ`at()`، وداخلي يثبت حدوده بتصميم واختبار ومعقّمات.",
          en: "One out-of-bounds access is undefined behavior that may read foreign memory, corrupt data, or be exploited, with no error message saving you. An externally sourced index is checked explicitly or with at(); an internal one proves its bounds by design, tests, and sanitizers.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: مرجع أو مكرر محفوظ عبر نمو `vector` أو حذف منه",
          en: "Pitfall: a reference or iterator kept across vector growth or deletion",
        },
        body: {
          ar: "إعادة التخصيص عند النمو ونقل العناصر عند الحذف الوسطي يبطلان المراجع والمكررات السابقة، واستخدامها بعدها سلوك غير معرّف صامت. احجز مسبقًا، أو أعد الأخذ بعد التعديل، أو خزّن مواضع لا عناوين.",
          en: "Reallocation on growth and element shifting on middle deletion invalidate prior references and iterators, and using them afterward is silent undefined behavior. Reserve ahead, re-take after mutation, or store positions not addresses.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: مصفوفات `C` وسلاسل صفرية في شيفرة جديدة",
          en: "Security pitfall: C arrays and null-terminated strings in new code",
        },
        body: {
          ar: "مصفوفة خام تضمحل فاقدة الحجم وسلسلة صفرية تفيض مخزنها عند النسخ، وهما تاريخيًا بابا فيض مخزن (`Buffer Overflow`) واستغلال. شيفرة جديدة تعني `std::array` و`std::vector` و`std::string`، والخام عند حدود قديمة فقط بحذر موثق.",
          en: "A raw array decays losing size and a null-terminated string overflows its buffer when copied; historically both are doors to buffer overflow and exploitation. New code means std::array, std::vector, and std::string, raw only at legacy boundaries with documented care.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: دفتر درجات بفرز وبحث وعدّ مكتبي",
          en: "Exercise 1: a grade book with library sort, search, and count",
        },
        prompt: {
          ar: "خزّن درجات في `vector` محجوز السعة مسبقًا، وافرزها تنازليًا، وابحث عن درجة بمكرر، وعدّ المتفوقين بمحمول، واطبع الأكبر والأصغر والمتوسط، دون حلقة حدود يدوية واحدة.",
          en: "Store scores in a capacity-reserved vector, sort descending, search for a score by iterator, count excellent scores by predicate, and print maximum, minimum, and average, without a single manual bounds loop.",
        },
        requirements: {
          ar: [
            "`reserve` قبل الدفع بعدد تقريبي معروف، وطباعة حجم وسعة لإثبات غياب إعادة تخصيص مفاجئة.",
            "فرز وبحث وعدّ وأكبر/أصغر كلها من `<algorithm>`، وتجوال طباعة بمرجع ثابت.",
            "بحث غائب يعالج بمقارنة `end()` صريحة، وحاوية فارغة لا تكسر أكبر/أصغر أو متوسطًا.",
          ],
          en: [
            "reserve before pushing with a known approximate count, printing size and capacity to prove no surprise reallocation.",
            "Sort, search, count, and max/min all from <algorithm>, printing traversal by const reference.",
            "Absent search handled by explicit end() comparison, and an empty container breaks neither max/min nor average.",
          ],
        },
        hint: {
          ar: "`std::min_element` و`max_element` يعيدان مكررين يجب فحصهما ضد `end()` قبل فك الإحالة في حاوية قد تفرغ.",
          en: "std::min_element and max_element return iterators that must be checked against end() before dereferencing in a possibly empty container.",
        },
        solution: {
          language: "cpp",
          code: `#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>

int main() {
    std::vector<int> scores;
    scores.reserve(6);
    for (int s : {72, 95, 61, 88, 95, 40}) scores.push_back(s);
    std::cout << "size=" << scores.size()
              << " capacity=" << scores.capacity() << '\\n';

    std::sort(scores.begin(), scores.end(), std::greater{});
    for (const int& s : scores) std::cout << s << ' ';
    std::cout << '\\n';

    auto it = std::find(scores.begin(), scores.end(), 61);
    std::cout << (it != scores.end() ? "61 found\\n" : "61 absent\\n");
    auto excellent = std::count_if(
        scores.begin(), scores.end(), [](int s) { return s >= 90; });
    long long sum = std::accumulate(scores.begin(), scores.end(), 0LL);
    std::cout << "excellent=" << excellent
              << " top=" << *std::max_element(scores.begin(), scores.end())
              << " low=" << *std::min_element(scores.begin(), scores.end())
              << " avg=" << (static_cast<double>(sum) / scores.size())
              << '\\n';
}`,
          explanation: {
            ar: "حجز مسبق وخوارزميات مكتبة كاملة وفحص غياب صريح؛ دفتر درجات بلا مؤشر حدود يدوي ولا نسخ عنصر واحد زائد.",
            en: "Reserving ahead, complete library algorithms, and explicit absence checking; a grade book with no manual index and no extra element copy.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: وصول آمن لمؤشر مستخدم وسلسلة بحث",
          en: "Exercise 2: safe access for a user index and string search",
        },
        prompt: {
          ar: "اقرأ مؤشرًا من مستخدم واعرض عنصر `vector` به بأمان كامل، وابحث عن كلمة في سلسلة عنوان واعرض موضعها أو غيابها، مع معالجة إدخال غير عددي ومؤشر سالب أو متجاوز دون أي سلوك غير معرّف.",
          en: "Read an index from the user and display a vector element with complete safety, and search for a word in a title string displaying its position or absence, handling non-numeric input and negative or overrunning indexes with no undefined behavior.",
        },
        requirements: {
          ar: [
            "فحص نجاح قراءة المؤشر ورفض السالب والمتجاوز قبل أي وصول، أو `at()` مع معالجة استثناء.",
            "بحث سلسلة بمقارنة `npos` صريحة، وقص ما بعد الكلمة عند وجودها فقط.",
            "تشغيل بمعقّمات نظيف على مدخلات عدائية: حروف، وسالب، وضخم متجاوز.",
          ],
          en: [
            "Check index read success and reject negative and overrunning before any access, or at() with exception handling.",
            "String search with explicit npos comparison, slicing after the word only when present.",
            "Clean sanitizer run on hostile inputs: letters, negative, and huge overrunning.",
          ],
        },
        hint: {
          ar: "اقرأ المؤشر في `long long` موقّع أولًا لتكشف السالب، ثم قارن بحدود الحاوية قبل تحويله لنوع الحجم غير الموقّع.",
          en: "Read the index into a signed long long first to detect negatives, then compare against container bounds before converting to the unsigned size type.",
        },
        solution: {
          language: "cpp",
          code: `#include <iostream>
#include <string>
#include <vector>

int main() {
    std::vector<std::string> lessons{"model", "toolchain", "types",
                                     "control", "containers"};
    std::cout << "Index 0-" << (lessons.size() - 1) << ": ";
    long long index = -1;
    if (!(std::cin >> index) || index < 0 ||
        index >= static_cast<long long>(lessons.size())) {
        std::cout << "Invalid index.\\n";
        return 1;
    }
    std::cout << "Lesson: " << lessons.at(static_cast<std::size_t>(index))
              << '\\n';

    std::string title = "modern C++ containers course";
    std::size_t pos = title.find("containers");
    if (pos != std::string::npos) {
        std::cout << "found at " << pos << ": "
                  << title.substr(pos) << '\\n';
    } else {
        std::cout << "word absent\\n";
    }
    return 0;
}`,
          explanation: {
            ar: "مؤشر خارجي يُفحص موقّعًا قبل التحويل والوصول المفحوص، وبحث سلسلة بعقد `npos`؛ مدخلات عدائية تُرفض بأدب لا بسلوك غير معرّف.",
            en: "An external index checked signed before conversion and checked access, and string search by the npos contract; hostile inputs are politely rejected, not undefined behavior.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`std::string` مالكة تعرف طولها وتقارن محتواها؛ نصوصك بها دائمًا والخام عند حدود `C` فقط.",
      "`std::vector` الافتراضي الديناميكي المتصل، وحجمه وسعته وإبطال مراجع إعادة التخصيص عقود سلامته وأدائه.",
      "`std::array` للحجم الثابت وقت الترجمة بلا كومة ولا فقدان حجم، بديل مصفوفة `C` الآمن.",
      "وصول `[]` سريع غير مفحوص لمؤشر مثبت، و`at()` مفحوص لمؤشر خارجي؛ التجاوز سلوك غير معرّف لا خطأ مهذب.",
      "المكررات واجهة الخوارزميات الموحدة: فرز وبحث وعدّ من `<algorithm>` وتجوال `range-for` بمرجع ثابت افتراضيًا.",
    ],
    takeawaysEn: [
      "std::string owns, knows its length, and compares content; your text always uses it, raw only at C boundaries.",
      "std::vector is the dynamic contiguous default, and its size, capacity, and reallocation invalidation are its safety and performance contracts.",
      "std::array for compile-time fixed size with no heap and no size loss, the safe C array replacement.",
      "[] access is fast unchecked for a proven index, at() is checked for an external index; overrun is undefined behavior, not a polite error.",
      "Iterators are the unified algorithm interface: sort, find, and count from <algorithm>, and range-for by const reference by default.",
    ],
    glossary: [
      {
        term: "std::vector / Capacity",
        definition: {
          ar: "حاوية ديناميكية متصلة الذاكرة مالكة لعناصرها؛ حجمها عدد العناصر وسعتها الذاكرة المحجوزة، وتجاوز السعة يعيد التخصيص ويبطل المراجع.",
          en: "A dynamic contiguous container owning its elements; size is element count and capacity reserved memory, and exceeding capacity reallocates and invalidates references.",
        },
      },
      {
        term: "std::array",
        definition: {
          ar: "مصفوفة حجمها ثابت وقت الترجمة وذاكرتها داخل الكائن بلا كومة، تعرف حجمها عند التمرير فهي بديل مصفوفة `C` الآمن.",
          en: "An array whose size is compile-time fixed with memory inside the object and no heap, knowing its size when passed; the safe C array replacement.",
        },
      },
      {
        term: "Iterator Invalidation",
        definition: {
          ar: "بطلان مكرر أو مرجع أو مؤشر لعنصر بعد إعادة تخصيص حاوية أو حذف وسطي، واستخدامه بعدها سلوك غير معرّف صامت.",
          en: "An iterator, reference, or pointer to an element becoming invalid after container reallocation or middle deletion; later use is silent undefined behavior.",
        },
      },
      {
        term: "at() / operator[]",
        definition: {
          ar: "وصول `at()` مفحوص يرمي `std::out_of_range` عند التجاوز، ووصول `[]` سريع غير مفحوص تجاوزه سلوك غير معرّف.",
          en: "at() access is checked and throws std::out_of_range on overrun; [] access is fast unchecked and overrunning it is undefined behavior.",
        },
      },
      {
        term: "Array Decay",
        definition: {
          ar: "اضمحلال مصفوفة `C` الخام عند تمريرها إلى مؤشر يفقد معلومة الحجم، فلا حدود معروفة ولا فحص وصول ممكنًا بثقة.",
          en: "A raw C array decaying when passed into a pointer losing size information, so no known bounds and no trustworthy access checking.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// cpp-strings-vectors-arrays-demo.js
// Simulates vector growth, checked access, and library algorithms.

// Vector size vs capacity: growth doubles capacity, moves elements.
let size = 0;
let capacity = 0;
const elements = [];
function pushBack(value) {
  if (size === capacity) {
    capacity = capacity === 0 ? 1 : capacity * 2;
    console.log("reallocate: capacity ->", capacity,
                "(old references/iterators invalidated)");
  }
  elements[size] = value;
  size++;
}
[10, 20, 30, 40, 50].forEach(pushBack);
console.log("size:", size, "capacity:", capacity,
            "elements:", elements.join(" "));

// Checked at() vs unchecked []: external index deserves a check.
function at(index) {
  if (index < 0 || index >= size) return "throws out_of_range";
  return elements[index];
}
console.log("at(2) =", at(2), "| at(99) =", at(99), "| at(-1) =", at(-1));

// Library algorithms over a range: sort, find, count_if.
const scores = [72, 95, 61, 88, 95, 40];
const sorted = scores.slice().sort(function (a, b) { return b - a; });
console.log("sorted desc:", sorted.join(" "));
console.log("find 88 at index:", sorted.indexOf(88));
console.log("count >= 90:", sorted.filter(function (s) { return s >= 90; }).length);

// String find returns npos-like sentinel when absent.
const title = "modern C++ containers course";
const pos = title.indexOf("containers");
console.log("find containers at:", pos, "| absent check:", title.indexOf("Rust") === -1);`,
    quiz: [
      {
        questionAr:
          "احتفظ مطور بمرجع لعنصر أول في `vector` ثم دفع مئة عنصر جديد واستخدم المرجع فقرأ قيمًا غريبة أحيانًا. ما التشخيص والعلاج؟",
        questionEn:
          "A developer kept a reference to a vector's first element, pushed a hundred new elements, then used the reference and sometimes read strange values. What is the diagnosis and cure?",
        optionsAr: [
          "إبطال مرجع بإعادة تخصيص النمو؛ احجز بـ`reserve` أو أعد أخذ المرجع أو خزّن موضعًا",
          "المرجع انتهت صلاحيته زمنيًا بعد مئة عملية فقط",
          "`vector` لا يقبل أكثر من مئة عنصر بمرجع محفوظ",
          "العنصر الأول تغيّر بالفرز الضمني عند الدفع",
        ],
        optionsEn: [
          "Reference invalidation by growth reallocation; reserve ahead, re-take the reference, or store a position",
          "The reference expired temporally after exactly a hundred operations",
          "vector accepts no more than a hundred elements with a kept reference",
          "The first element changed by implicit sorting on push",
        ],
        answer: 0,
        explanationAr:
          "النمو فوق السعة ينقل العناصر لذاكرة جديدة فيموت المرجع القديم واستخدامه سلوك غير معرّف؛ الحجز المسبق أو إعادة الأخذ أو الموضع علاجات صحيحة.",
        explanationEn:
          "Growth beyond capacity moves elements to new memory, killing the old reference whose use is undefined behavior; reserving ahead, re-taking, or storing a position are correct cures.",
      },
      {
        questionAr:
          "مؤشر عنصر يأتي من إدخال مستخدم غير موثوق لعرض درس من `vector`. ما الوصول المهني الصحيح؟",
        questionEn:
          "An element index comes from untrusted user input to display a lesson from a vector. What is the correct professional access?",
        optionsAr: [
          "`v[index]` مباشرة؛ السرعة أولًا والمستخدم مسؤول",
          "فحص حدود صريح أو `v.at(index)` مع معالجة، ورفض السالب والمتجاوز بأدب",
          "تحويل المؤشر إلى غير موقّع فورًا فيختفي السالب",
          "قراءة العنصر قبل الفحص ثم الاعتذار عند الانهيار",
        ],
        optionsEn: [
          "v[index] directly; speed first and the user is responsible",
          "Explicit bounds check or v.at(index) with handling, politely rejecting negative and overrunning",
          "Convert the index to unsigned immediately so negatives vanish",
          "Read the element before checking, then apologize on crash",
        ],
        answer: 1,
        explanationAr:
          "مؤشر خارجي غير موثوق يستحق فحصًا أو وصولًا مفحوصًا؛ التجاوز بـ`[]` سلوك غير معرّف قد يُستغل، وتحويل السالب لغير موقّع يضخمه لا يصلحه.",
        explanationEn:
          "An untrusted external index deserves checking or checked access; overrunning with [] is exploitable undefined behavior, and converting negative to unsigned inflates it, not fixes it.",
      },
      {
        questionAr:
          "إحداثيات نقطة ثلاثية الأبعاد حجمها ثابت معروف وقت الترجمة ولا تنمو أبدًا. ما الحاوية الصحيحة ولماذا؟",
        questionEn:
          "A 3D point's coordinates have fixed size known at compile time and never grow. What is the correct container and why?",
        optionsAr: [
          "`std::vector<double>`؛ الديناميكية أأمن دائمًا",
          "مصفوفة `C` خام `double[3]`؛ الأبسط تاريخيًا",
          "`std::array<double, 3>`؛ حجم ثابت بلا كومة ويعرف حجمه عند التمرير",
          "`std::string`؛ تخزن الأرقام نصًا مرنًا",
        ],
        optionsEn: [
          "std::vector<double>; dynamic is always safer",
          "A raw C array double[3]; historically simplest",
          "std::array<double, 3>; fixed size with no heap, knowing its size when passed",
          "std::string; storing numbers as flexible text",
        ],
        answer: 2,
        explanationAr:
          "حجم ثابت وقت الترجمة هو مجال `std::array`: ذاكرة داخل الكائن، لا تخصيص كومة، ولا اضمحلال حجم عند التمرير كما في مصفوفة `C`.",
        explanationEn:
          "Compile-time fixed size is std::array's domain: memory inside the object, no heap allocation, and no size decay when passed as with a C array.",
      },
      {
        questionAr:
          'بحث `title.find("containers")` في سلسلة لا تحتوي الكلمة. ماذا يعيد وكيف يُفحص صحيحًا؟',
        questionEn:
          'Searching title.find("containers") in a string not containing the word. What does it return and how is it checked correctly?',
        optionsAr: [
          "يعيد صفرًا ويُفحص بمقارنته بصفر",
          "يعيد سالب واحد موقّعًا ويُفحص بـ`< 0`",
          "يرمي استثناء دائمًا عند الغياب",
          "يعيد `std::string::npos` ويُفحص بمقارنته بـ`npos` نفسه لا بعدد موقّع",
        ],
        optionsEn: [
          "Returns zero and is checked against zero",
          "Returns signed negative one and is checked with < 0",
          "Always throws an exception when absent",
          "Returns std::string::npos and is checked against npos itself, not a signed number",
        ],
        answer: 3,
        explanationAr:
          "غياب البحث عقد `npos`، قيمة قصوى غير موقعة خاصة؛ مقارنتها بسالب أو صفر فخ تحويلات، والفحص الصحيح مساواتها بـ`std::string::npos`.",
        explanationEn:
          "Search absence is the npos contract, a special unsigned maximum value; comparing it with negative or zero is a conversion trap, and correct checking is equality with std::string::npos.",
      },
    ],
  },
  {
    slug: "cpp-classes-raii",
    titleAr:
      "الأصناف و`RAII`: البناة والمدمّرات، والتغليف، وقوائم التهيئة، والطرق الثابتة، وقاعدة الصفر، وملكية الموارد",
    titleEn:
      "Classes and RAII: constructors and destructors, encapsulation, member initializer lists, const methods, the Rule of Zero, and resource ownership",
    summaryAr:
      "الصنف (`Class`) في `C++` ليس قالب كائنات فحسب بل وحدة ملكية وعقد: بيانات خاصة محمية بتغليف (`Encapsulation`)، وواجهة عامة تعد بسلوك، وبانٍ (`Constructor`) يولّد كائنًا صالحًا دائمًا، ومدمّر (`Destructor`) يحرر موارده حتميًا عند انتهاء عمره. قلب الدرس نمط `RAII` — اكتساب المورد في الباني وتحريره في المدمّر — الذي يجعل إغلاق الملفات وتحرير الذاكرة وفك الأقفال تلقائيًا حتى عند الاستثناءات، وهو أهم فكرة في `C++` الحديثة كلها. نتعلم قوائم تهيئة الأعضاء (`Member Initializer Lists`) ولماذا هي الأصل لا الإسناد داخل جسم الباني، والطرق الثابتة (`Const Methods`) التي تعد بعدم التعديل فتعمل على الكائنات الثابتة والمراجع الثابتة، و`explicit` لمنع تحويلات ضمنية خادعة. ونختم بقاعدة الصفر (`Rule of Zero`): صمّم أصنافك من أعضاء يديرون أنفسهم كـ`string` و`vector` فلا تكتب مدمّرًا ولا نسخًا يدويًا أصلًا، وملكية الموارد تصبح تركيبًا آمنًا لا إدارة يدوية خطرة.",
    summaryEn:
      "A class in C++ is not merely an object template but a unit of ownership and contract: private data protected by encapsulation, a public interface promising behavior, a constructor birthing an always-valid object, and a destructor deterministically releasing its resources at lifetime's end. The lesson's heart is the RAII pattern—acquiring the resource in the constructor and releasing it in the destructor—which makes closing files, freeing memory, and unlocking locks automatic even under exceptions, and is the most important idea in all of modern C++. We learn member initializer lists and why they are the default rather than assignment inside the constructor body, const methods promising no mutation so they work on const objects and const references, and explicit preventing deceptive implicit conversions. We close with the Rule of Zero: design your classes from self-managing members like string and vector so you write no destructor or manual copying at all, and resource ownership becomes safe composition, not dangerous manual management.",
    duration: "130 دقيقة",
    source: "https://en.cppreference.com/w/cpp/language/raii",
    prerequisitesAr: [
      "الدروس السابقة: دلالات القيمة والتدمير الحتمي، والحاويات المالكة، و`const` وقرار التمرير بالمرجع الثابت.",
      "خبرة أصناف من `Python` أو `Java` للمقارنة؛ هنا الملكية والعمر والمدمّر أجزاء صريحة من التصميم.",
      "بناء صارم بالتحذيرات والمعقّمات لكشف تسريبات الموارد عمليًا.",
    ],
    prerequisitesEn: [
      "Previous lessons: value semantics and deterministic destruction, owning containers, and const with the const-reference passing decision.",
      "Class experience from Python or Java for comparison; here ownership, lifetime, and the destructor are explicit design parts.",
      "Strict building with warnings and sanitizers to catch resource leaks practically.",
    ],
    objectivesAr: [
      "تصميم صنف مغلف: أعضاء خاصة وواجهة عامة صغيرة تعد بثوابت (`Invariants`) يحميها الباني والطرق.",
      "كتابة بانٍ بقائمة تهيئة أعضاء يولّد كائنًا صالحًا دائمًا، و`explicit` لمنع تحويل ضمني خادع من وسيط واحد.",
      "تطبيق `RAII`: اكتساب مورد في الباني وتحريره في المدمّر، وضمان التحرير عند الخروج الطبيعي والاستثناء معًا.",
      "كتابة طرق ثابتة (`Const Methods`) للقراءة تعمل على `const` ومراجع ثابتة، وتمييزها من طرق معدّلة.",
      "تطبيق قاعدة الصفر (`Rule of Zero`): تركيب أصناف من أعضاء مالكين ذاتيًا بلا مدمّر أو نسخ يدوي، ومعرفة متى تحتاج قاعدة الخمسة لاحقًا.",
    ],
    objectivesEn: [
      "Design an encapsulated class: private members and a small public interface promising invariants protected by constructor and methods.",
      "Write a constructor with a member initializer list birthing an always-valid object, and explicit preventing a deceptive one-argument implicit conversion.",
      "Apply RAII: acquire a resource in the constructor and release it in the destructor, guaranteeing release on both normal exit and exception.",
      "Write const methods for reading that work on const objects and const references, distinguishing them from mutating methods.",
      "Apply the Rule of Zero: compose classes from self-owning members with no manual destructor or copying, knowing when you later need the Rule of Five.",
    ],
    explanationAr: [
      "الصنف عقد قبل أن يكون بيانات: أعضاء خاصة (`private`) لا يلمسها الخارج، وواجهة عامة (`public`) صغيرة تعد بسلوك وثوابت (`Invariants`) — حساب بنكي رصيده لا يسال بلا حد ائتمان، وكسر مقامه لا يصفر، ودرجة بين صفر ومئة. التغليف (`Encapsulation`) ليس إخفاءً شكليًا بل حماية هذه الثوابت من عبث خارجي يكسرها صامتًا؛ كل تعديل يمر بطريقة تتحقق. والباني (`Constructor`) بوابة الولادة: يستقبل ما يلزم لصلاح الكائن، ويتحقق منه، فلا يوجد كائن نصف صالح ينتظر تهيئة لاحقة ينساها أحدهم. كائن يُولد صالحًا ويبقى صالحًا حتى موته هو تعريف التصميم السليم، وكل واجهة تسمح بحالة مكسورة وسيطة دين تصميم سيدفع لاحقًا أخطاء غامضة.",
      "قائمة تهيئة الأعضاء (`Member Initializer List`) — الصياغة بعد نقطتين رأسيتين في الباني — هي طريقة الولادة الصحيحة: كل عضو يُبنى مباشرة بقيمته النهائية، لا يُبنى افتراضيًا ثم يُسند إليه داخل الجسم بكلفة وفرصة نسيان. بعض الأعضاء لا يقبلون غيرها: عضو ثابت `const` ومرجع يجب تهيئتهما في القائمة حتمًا. وترتيب التهيئة الفعلي هو ترتيب إعلان الأعضاء في الصنف لا ترتيب القائمة، فاعتماد عضو على آخر قبله في الإعلان فقط آمن، والمترجم يحذّر من ترتيب قائمة مضلل. وبانٍ بوسيط واحد قد يتحول ضمنيًا من نوع الوسيط إلى الصنف في مواضع لا تقصدها، فكلمة `explicit` تمنع هذا التحويل الخفي وتجعل البناء قرارًا مكتوبًا؛ اجعلها افتراضك في كل بانٍ أحادي الوسيط ما لم يكن التحويل مقصودًا وموثقًا.",
      "قلب `C++` الحديثة النابض هو **`RAII`**: اكتساب المورد (`Resource Acquisition`) في الباني وربط تحريره بالمدمّر (`Destructor`) الذي يعمل حتميًا عند انتهاء عمر الكائن، خروجًا طبيعيًا كان أو استثناءً يفك المكدّس (`Stack Unwinding`). ملف يُفتح في بانٍ ويُغلق في مدمّر، وقفل يُؤخذ ويُحرر، وذاكرة تُخصص وتُعاد، واتصال شبكي يُفتح ويُغلق، كلها بلا `close` يدوي ينساه مسار خطأ. قارن إدارة يدوية تتطلب تذكر التحرير في كل مخرج وكل استثناء: تسريب واحد ينتظر. المكتبة القياسية كلها `RAII`: `std::string` و`std::vector` وتيارات الملفات والمؤشرات الذكية، ولهذا لا تكتب `new` و`delete` يدويين في شيفرة حديثة. من يفهم `RAII` يفهم لماذا `C++` بلا جامع قمامة آمنة عمليًا: الملكية مربوطة بالأعمار، والأعمار حتمية.",
      "الطريقة الثابتة (`Const Method`) — `const` بعد وسائطها — وعد بأنها لا تعدّل الكائن، فيسمح المترجم باستدعائها على كائن ثابت ومرجع ثابت، ويمنع تعديلًا عرضيًا داخلها. كل طريقة قراءة يجب أن تكون ثابتة، وإلا رفضها كل مستدعٍ يملك مرجعًا ثابتًا وهو الافتراضي في واجهاتك، فتصبح واجهتك غير قابلة للاستخدام الصحيح. و**قاعدة الصفر** (`Rule of Zero`) تتويج الدرس: إن ركّبت صنفك من أعضاء يديرون أنفسهم — `std::string` و`std::vector` ومؤشرات ذكية — فالمترجم يولّد نسخًا ونقلًا ومدمّرًا صحيحين تلقائيًا، فلا تكتب أيًا منها يدويًا. كتابة مدمّر يدوي أو نسخ يدوي علامة أنك تدير موردًا خامًا، وحينها تحكمك قاعدة الخمسة لاحقًا بصرامة؛ لكن التصميم الأذكى يتجنب الخام أصلًا بالتركيب. ملكية الموارد في `C++` الحديثة تركيب مالكين، لا إدارة يدوية.",
    ],
    explanationEn: [
      "A class is a contract before it is data: private members the outside never touches, and a small public interface promising behavior and invariants—a bank account whose balance never goes negative without a credit limit, a fraction whose denominator is never zero, a grade between zero and a hundred. Encapsulation is not formal hiding but protecting these invariants from external tampering that silently breaks them; every mutation passes through a validating method. The constructor is the birth gate: it receives what the object's validity requires and validates it, so no half-valid object waits for later initialization someone forgets. An object born valid and staying valid until death defines sound design, and every interface allowing a broken intermediate state is design debt paid later in mysterious bugs.",
      "The member initializer list—the syntax after a colon in the constructor—is the correct birth method: each member is built directly with its final value, not default-built then assigned inside the body at extra cost and forgetting risk. Some members accept nothing else: a const member and a reference must be initialized in the list, necessarily. Actual initialization order is member declaration order in the class, not list order, so a member may safely depend only on members declared before it, and the compiler warns about misleading list order. A one-argument constructor may implicitly convert from the argument's type to the class in places you do not intend, so the explicit keyword prevents this hidden conversion and makes construction a written decision; make it your default in every one-argument constructor unless conversion is intended and documented.",
      "The beating heart of modern C++ is **RAII**: resource acquisition in the constructor and tying its release to the destructor, which runs deterministically at the object's lifetime end, whether normal exit or an exception unwinding the stack. A file opened in a constructor and closed in a destructor, a lock taken and released, memory allocated and returned, a network connection opened and closed, all with no manual close an error path forgets. Compare manual management requiring remembering release at every exit and every exception: a leak is always waiting. The whole standard library is RAII: std::string, std::vector, file streams, and smart pointers, which is why you write no manual new and delete in modern code. Whoever understands RAII understands why C++ without a garbage collector is practically safe: ownership is tied to lifetimes, and lifetimes are deterministic.",
      "A const method—const after its parameters—promises it does not mutate the object, so the compiler allows calling it on a const object and const reference, and prevents accidental mutation inside it. Every reading method must be const, or every caller holding a const reference, the default in your interfaces, will be refused, making your interface unusable correctly. The **Rule of Zero** crowns the lesson: if you compose your class from self-managing members—std::string, std::vector, smart pointers—the compiler generates correct copying, moving, and destruction automatically, so you write none of them manually. Writing a manual destructor or manual copying signals you manage a raw resource, and then the Rule of Five later governs you strictly; but smarter design avoids raw entirely through composition. Resource ownership in modern C++ is composing owners, not manual management.",
    ],
    sections: [
      {
        title: {
          ar: "صنف مغلف يولد صالحًا: ثوابت وقائمة تهيئة وطرق ثابتة",
          en: "An encapsulated class born valid: invariants, initializer list, const methods",
        },
        paragraphs: {
          ar: [
            "صمّم حسابًا بنكيًا مصغرًا: رصيد خاص لا يسال، وبانٍ يتحقق من رصيد افتتاحي غير سالب فيرمي استثناء إن كُسر الثابت، وطرق إيداع وسحب تتحقق قبل التعديل، وطريقة قراءة ثابتة تعمل على مرجع ثابت. لاحظ أن لا طريقة تسمح بحالة مكسورة ولو لحظيًا، وأن الأعضاء تُهيأ في قائمة التهيئة لا بإسناد جسمي، وأن `explicit` على بانٍ أحادي يمنع تحويل عدد إلى حساب ضمنيًا في استدعاء دالة. هذا هو التغليف وهو يعمل: الخارج يطلب عمليات ذات معنى، والداخل يحمي ثوابته، والمترجم يفحص العقود الثابتة.",
            "وتسمية الأعضاء بلاحقة شرطة سفلية `balance_` عادة شائعة تميز العضو من الوسيط المحلي فتمنع إخفاء الاسم (`Shadowing`) وأخطاء إسناد النفس. وطرق القراءة الثابتة ليست زينة: مرجع ثابت لحساب — وهو تمريرك الافتراضي — لا يستدعي إلا ثابتة، فغياب `const` عن قارئ يكسر واجهتك عند أول استخدام صحيح. اجعل كل قارئ ثابتًا وكل معدّل غير ثابت، فيقرأ التوقيع وحده نية الطريقة قبل جسمها.",
          ],
          en: [
            "Design a miniature bank account: a private balance never negative, a constructor validating a non-negative opening balance and throwing if the invariant is broken, deposit and withdraw methods validating before mutating, and a const reading method working on a const reference. Notice no method allows a broken state even momentarily, members are initialized in the initializer list not body assignment, and explicit on a one-argument constructor prevents implicitly converting a number into an account in a function call. This is encapsulation at work: the outside requests meaningful operations, the inside protects its invariants, and the compiler checks const contracts.",
            "Naming members with a trailing underscore balance_ is a common habit distinguishing member from local parameter, preventing name shadowing and self-assignment bugs. Const reading methods are not decoration: a const reference to an account—your default passing—calls only const methods, so a missing const on a reader breaks your interface at its first correct use. Make every reader const and every mutator non-const, so the signature alone reads the method's intent before its body.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <iostream>
#include <stdexcept>
#include <string>

class Account {
public:
    Account(std::string owner, long long openingCents)
        : owner_(std::move(owner)), balanceCents_(openingCents) {
        if (balanceCents_ < 0) {
            throw std::invalid_argument("opening balance cannot be negative");
        }
    }
    void deposit(long long cents) {
        if (cents <= 0) throw std::invalid_argument("deposit must be positive");
        balanceCents_ += cents;
    }
    bool withdraw(long long cents) {
        if (cents <= 0 || cents > balanceCents_) return false;
        balanceCents_ -= cents;
        return true;
    }
    long long balanceCents() const { return balanceCents_; }
    const std::string& owner() const { return owner_; }

private:
    std::string owner_;
    long long balanceCents_;
};

void printAccount(const Account& account) {  // const ref: const methods only
    std::cout << account.owner() << ": " << account.balanceCents()
              << " cents\\n";
}

int main() {
    Account account{"Sara", 10'000};
    account.deposit(2'500);
    std::cout << "withdraw 3000: " << account.withdraw(3'000) << '\\n';
    std::cout << "withdraw 99999: " << account.withdraw(99'999) << '\\n';
    printAccount(account);
}`,
          explanation: {
            ar: "ثابت رصيد غير سالب يحميه الباني والطرق، وتهيئة أعضاء بقائمة، وقارئات ثابتة تعمل على مرجع ثابت؛ صنف يولد صالحًا ويبقى صالحًا.",
            en: "A non-negative balance invariant protected by constructor and methods, member initialization by list, and const readers working on a const reference; a class born valid and staying valid.",
          },
          expectedOutput:
            `withdraw 3000: 1
withdraw 99999: 0
Sara: 9500 cents`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: كل قارئ `const` وكل بانٍ أحادي `explicit`",
            en: "Tip: every reader const, every one-argument constructor explicit",
          },
          body: {
            ar: "قارئ غير ثابت يكسر الاستخدام بمرجع ثابت وهو افتراضي واجهاتك، وبانٍ أحادي بلا `explicit` يحوّل ضمنيًا في مواضع تخدع. اجعلهما عادة تلقائية لا قرارًا تفكر فيه كل مرة.",
            en: "A non-const reader breaks use through a const reference, your interface default, and a one-argument constructor without explicit converts implicitly in deceptive places. Make both automatic habits, not decisions you rethink each time.",
          },
        },
      },
      {
        title: {
          ar: "`RAII` عمليًا: مورد يُكتسب في الباني ويُحرر في المدمّر دائمًا",
          en: "RAII in practice: a resource acquired in the constructor, always released in the destructor",
        },
        paragraphs: {
          ar: [
            "ابنِ حارس ملف مصغرًا يحاكي فتح مورد وإغلاقه: الباني يكتسب ويطبع، والمدمّر يحرر ويطبع، ثم ضعه في نطاق واخرج منه طبيعيًا مرة وباستثناء مرة، وراقب التحرير يحدث في الحالتين بلا سطر إغلاق يدوي واحد. هذا هو ضمان `RAII` الذي لا تستطيع الإدارة اليدوية مجاراته: كل مخرج — عودة، كسر حلقة، استثناء — يمر بالمدمّرات بترتيب عكسي للإنشاء أثناء فك المكدّس. تيارات ملفات المكتبة `std::ofstream` تعمل هكذا فعلًا: خروجها من النطاق يغلق الملف ويفرّغ مخزنه، فلا تنسَ إغلاقًا أبدًا لأنك لا تكتبه أصلًا.",
            "وملكية المورد قرار تصميم: مالك واحد يحرر، ومستعير لا يحرر، ونقل ملكية ينقل واجب التحرير. المؤشرات الذكية لاحقًا تجسد هذا: `unique_ptr` مالك وحيد، و`shared_ptr` ملكية مشتركة بعدّاد. لكن قاعدة الصفر تسبق كل ذلك: ركّب من مالكين جاهزين — سلاسل وحاويات وتيارات ومؤشرات ذكية — فلا مورد خام في صنفك ولا مدمّر يدوي. الجدول التالي يقارن أنماط الملكية والإدارة لتختار بوعي ولا تدير يدويًا ما يديره تركيب آمن.",
          ],
          en: [
            "Build a miniature file guard simulating opening and closing a resource: the constructor acquires and prints, the destructor releases and prints, then place it in a scope and exit normally once and by exception once, watching release happen in both cases with not one manual close line. This is RAII's guarantee manual management cannot match: every exit—return, loop break, exception—passes through destructors in reverse construction order during stack unwinding. The library's file streams std::ofstream truly work this way: leaving scope closes the file and flushes its buffer, so you never forget a close because you never write it.",
            "Resource ownership is a design decision: one owner releases, a borrower does not, and transferring ownership transfers the release duty. Smart pointers later embody this: unique_ptr a sole owner, shared_ptr shared ownership by counter. But the Rule of Zero precedes all that: compose from ready owners—strings, containers, streams, smart pointers—so no raw resource lives in your class and no manual destructor. The table below compares ownership and management patterns so you choose consciously and never manually manage what safe composition manages.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <iostream>
#include <stdexcept>
#include <string>

class FileGuard {
public:
    explicit FileGuard(std::string path) : path_(std::move(path)) {
        std::cout << "acquire: open " << path_ << '\\n';
    }
    ~FileGuard() { std::cout << "release: close " << path_ << '\\n'; }
    FileGuard(const FileGuard&) = delete;             // one owner only
    FileGuard& operator=(const FileGuard&) = delete;  // no copying owner

private:
    std::string path_;
};

void riskyWork(bool fail) {
    FileGuard guard{"report.txt"};
    std::cout << "working with the file\\n";
    if (fail) throw std::runtime_error("simulated failure");
    std::cout << "work finished normally\\n";
}  // guard released here on BOTH paths

int main() {
    riskyWork(false);
    try {
        riskyWork(true);
    } catch (const std::exception& e) {
        std::cout << "caught: " << e.what() << '\\n';
    }
}`,
          explanation: {
            ar: "اكتساب في الباني وتحرير في المدمّر ونسخ مالك محذوف، والتحرير يحدث عند العودة الطبيعية والاستثناء معًا بلا إغلاق يدوي واحد.",
            en: "Acquisition in the constructor, release in the destructor, owner copying deleted, and release happening on both normal return and exception with no manual close.",
          },
          expectedOutput:
            `acquire: open report.txt
working with the file
work finished normally
release: close report.txt
acquire: open report.txt
working with the file
release: close report.txt
caught: simulated failure`,
        },
        table: {
          title: {
            ar: "جدول قرار: كيف تملك موردًا وتديره؟",
            en: "Decision table: how do you own and manage a resource?",
          },
          headers: {
            ar: ["النمط", "من يحرر؟", "الخطر", "متى تختاره"],
            en: ["Pattern", "Who releases?", "Hazard", "When you choose it"],
          },
          rows: [
            {
              cellsAr: [
                "تركيب قاعدة صفر (`string`/`vector`)",
                "الأعضاء أنفسهم تلقائيًا",
                "شبه معدوم بتصميم صحيح",
                "الافتراضي الأول لكل صنف جديد",
              ],
              cellsEn: [
                "Rule of Zero composition (string/vector)",
                "The members themselves automatically",
                "Near zero with correct design",
                "The first default for every new class",
              ],
            },
            {
              cellsAr: [
                "حارس `RAII` مخصص",
                "مدمّر الحارس حتميًا",
                "نسخ مالك مزدوج إن لم يُحذف",
                "مورد لا مالك مكتبة له: قفل، مقبض نظام",
              ],
              cellsEn: [
                "Custom RAII guard",
                "The guard's destructor deterministically",
                "Double-owner copying if not deleted",
                "A resource with no library owner: lock, system handle",
              ],
            },
            {
              cellsAr: [
                "مالك وحيد (`unique_ptr` لاحقًا)",
                "المالك الوحيد عند موته",
                "استخدام بعد نقل ملكية",
                "كومة بمالك واحد واضح العمر",
              ],
              cellsEn: [
                "Sole owner (unique_ptr later)",
                "The sole owner at its death",
                "Use after ownership transfer",
                "Heap with one clear-lifetime owner",
              ],
            },
            {
              cellsAr: [
                "ملكية مشتركة (`shared_ptr` لاحقًا)",
                "آخر مالك عند صفر العدّاد",
                "دورات مرجعية لا تحرر أبدًا",
                "عمر مشترك حقيقي لا مالك وحيد له",
              ],
              cellsEn: [
                "Shared ownership (shared_ptr later)",
                "The last owner at zero count",
                "Reference cycles never releasing",
                "Truly shared lifetime with no sole owner",
              ],
            },
            {
              cellsAr: [
                "إدارة يدوية `new`/`delete` و`close`",
                "أنت، في كل مخرج واستثناء",
                "تسريب وتحرير مزدوج واستخدام بعد تحرير",
                "أبدًا في شيفرة جديدة؛ إرث يُغلَّف بحارس",
              ],
              cellsEn: [
                "Manual new/delete and close",
                "You, at every exit and exception",
                "Leak, double free, use after free",
                "Never in new code; legacy gets wrapped in a guard",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مدمّر لا يرمي استثناء أبدًا",
            en: "Warning: a destructor never throws an exception",
          },
          body: {
            ar: "المدمّر يعمل أثناء فك المكدّس لاستثناء قائم، ورميه استثناء ثانيًا ينهي البرنامج فورًا بـ`terminate`. حرّر في المدمّر بصمت وابتلع أخطاء التحرير أو سجّلها، ولا تجعل التحرير نفسه مصدر انهيار.",
            en: "The destructor runs during stack unwinding for an active exception, and throwing a second one terminates the program immediately. Release silently in the destructor, swallow or log release errors, and never make release itself a crash source.",
          },
        },
      },
      {
        title: {
          ar: "قاعدة الصفر: ركّب مالكين ولا تكتب مدمّرًا ولا نسخًا",
          en: "The Rule of Zero: compose owners, write no destructor or copying",
        },
        paragraphs: {
          ar: [
            "صنف طالب يركّب اسمًا `std::string` ودرجات `std::vector<int>` لا يحتاج مدمّرًا ولا بانٍ نسخ ولا إسنادًا يدويًا: المترجم يولّدها كلها صحيحة من الأعضاء، فنسخ الطالب ينسخ اسمه ودرجاته عميقًا مستقلًا، وتدميره يحرر ذاكرتهما. هذه قاعدة الصفر: صفر دوال خاصة مكتوبة يدويًا لأن التركيب تولى الملكية. كل مدمّر يدوي تكتبه إعلان أنك تدير موردًا خامًا وتتحمل قاعدة الخمسة كاملة: مدمّر ونسخ ونقل وإسناداهما، وأخطاؤها التحرير المزدوج والتسريب. التصميم الأذكى يهرب من الخام إلى مالك مكتبة أو حارس `RAII` صغير متخصص، فيبقى صنفك الكبير قاعدة صفر نظيفة.",
            "ولاحظ أن قاعدة الصفر لا تعني غياب التصميم: ما زلت تختار الأعضاء والثوابت والواجهة والطرق الثابتة، لكنك لا تعيد اختراع إدارة الذاكرة. وحين تحتاج منع النسخ لمالك وحيد احذفه صراحة بـ`= delete` فيفشل النسخ ترجمة لا تشغيلًا، كما فعل حارس الملف. وحين تحتاج نقلًا فعالًا لحاوية ضخمة فالمولّد تلقائيًا من الأعضاء يعمل غالبًا. راجع كل صنف تكتبه بسؤال واحد: هل فيه مورد خام؟ إن لا فأنت قاعدة صفر، وإن نعم فغلّفه فورًا قبل أن يتكاثر الخطر.",
          ],
          en: [
            "A student class composing a std::string name and std::vector<int> grades needs no destructor, copy constructor, or manual assignment: the compiler generates them all correctly from the members, so copying the student deeply and independently copies name and grades, and destroying it frees their memory. This is the Rule of Zero: zero hand-written special functions because composition handled ownership. Every manual destructor you write declares you manage a raw resource and bear the full Rule of Five: destructor, copy, move, and both assignments, whose bugs are double free and leaks. Smarter design escapes raw into a library owner or a small specialized RAII guard, keeping your large class clean Rule of Zero.",
            "Note the Rule of Zero does not mean absent design: you still choose members, invariants, interface, and const methods, but you do not reinvent memory management. When you need to forbid copying for a sole owner, delete it explicitly with = delete so copying fails at compile time, not runtime, as the file guard did. When you need efficient moving of a huge container, the automatically generated one from members usually works. Review every class you write with one question: does it contain a raw resource? If no, you are Rule of Zero; if yes, wrap it immediately before danger multiplies.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <iostream>
#include <string>
#include <vector>

class Student {
public:
    Student(std::string name, std::vector<int> grades)
        : name_(std::move(name)), grades_(std::move(grades)) {}

    const std::string& name() const { return name_; }
    double average() const {
        if (grades_.empty()) return 0.0;
        long long sum = 0;
        for (int g : grades_) sum += g;
        return static_cast<double>(sum) / grades_.size();
    }
    void addGrade(int grade) { grades_.push_back(grade); }
    // No destructor, no copy, no assignment written:
    // Rule of Zero -- members manage themselves.

private:
    std::string name_;
    std::vector<int> grades_;
};

int main() {
    Student sara{"Sara", {95, 88, 100}};
    Student copy = sara;       // deep independent copy, generated
    copy.addGrade(40);         // mutates only the copy
    std::cout << sara.name() << " avg=" << sara.average() << '\\n';
    std::cout << copy.name() << " avg=" << copy.average() << '\\n';
}`,
          explanation: {
            ar: "تركيب مالكين ذاتيًا يعطي نسخًا عميقًا مستقلًا وتدميرًا صحيحًا مولّدين تلقائيًا؛ صفر دوال خاصة مكتوبة وصفر إدارة ذاكرة يدوية.",
            en: "Composing self-owning members gives deep independent copying and correct destruction generated automatically; zero hand-written special functions and zero manual memory management.",
          },
          expectedOutput:
            `Sara avg=94.3333
Sara avg=80.75`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مدمّر يدوي في مراجعة شيفرة سؤال فوري",
            en: "Tip: a manual destructor in code review is an immediate question",
          },
          body: {
            ar: "اسأل كاتبه: ما المورد الخام الذي تديره، ولماذا لا مالك مكتبة أو حارس متخصص؟ غالبًا الجواب تركيب قاعدة صفر يلغي المدمّر وخمسة أخطاء محتملة معه دفعة واحدة.",
            en: "Ask its author: what raw resource are you managing, and why no library owner or specialized guard? Usually the answer is Rule of Zero composition eliminating the destructor and five potential bugs with it at once.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: أعضاء عامة تكسر الثوابت بصمت",
          en: "Pitfall: public members silently breaking invariants",
        },
        body: {
          ar: "رصيد عام يعدّله أي كود لأي قيمة فينهار ثابت عدم السالب دون أن تعرف الطرق. اجعل الأعضاء خاصة والتعديل عبر طرق تتحقق، والقراءة بطرق ثابتة؛ التغليف حماية ثوابت لا إخفاء شكلي.",
          en: "A public balance mutated by any code to any value collapses the non-negative invariant without methods knowing. Make members private, mutation through validating methods, reading through const methods; encapsulation protects invariants, not formal hiding.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: إسناد داخل جسم الباني بدل قائمة التهيئة",
          en: "Pitfall: assignment inside the constructor body instead of the initializer list",
        },
        body: {
          ar: "الأعضاء تُبنى افتراضيًا ثم تُسند، كلفة مضاعفة ونسيان محتمل، وعضو ثابت أو مرجع يستحيل إسناده أصلًا. هيّئ في القائمة دائمًا، وتذكّر أن ترتيب التنفيذ ترتيب الإعلان لا ترتيب القائمة.",
          en: "Members are default-built then assigned, double cost and possible forgetting, and a const member or reference cannot be assigned at all. Always initialize in the list, remembering execution order is declaration order, not list order.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: إدارة مورد يدوية تتسرب عند الاستثناء",
          en: "Security pitfall: manual resource management leaking on exception",
        },
        body: {
          ar: "فتح ملف أو قفل أو ذاكرة ثم استثناء قبل سطر الإغلاق اليدوي يعني تسريبًا أو قفلًا ميتًا أو استنزاف موارد قابلًا للاستغلال بتكرار الطلبات. `RAII` وحده يضمن التحرير في كل مخرج؛ لا مورد بلا مالك مدمّره يحرره.",
          en: "Opening a file, lock, or memory then an exception before the manual close line means a leak, dead lock, or resource exhaustion exploitable by repeated requests. Only RAII guarantees release at every exit; no resource without an owner whose destructor releases it.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: صنف كسر بثابت مقام لا يصفر",
          en: "Exercise 1: a fraction class with a non-zero denominator invariant",
        },
        prompt: {
          ar: "صمّم صنف كسر `Fraction` ببسط ومقام خاصين، وبانٍ يرفض مقامًا صفريًا ويطبّع الإشارة للمقام الموجب، وطرق قراءة ثابتة، وجمع كسرين يعيد كسرًا جديدًا، وطباعة، دون أي عضو عام.",
          en: "Design a Fraction class with private numerator and denominator, a constructor rejecting a zero denominator and normalizing sign to a positive denominator, const reading methods, addition of two fractions returning a new fraction, and printing, with no public member.",
        },
        requirements: {
          ar: [
            "ثابت مقام غير صفري وموجب الإشارة يحميه الباني، ورفض صريح باستثناء عند كسره.",
            "تهيئة أعضاء بقائمة، وقارئات ثابتة، وجمع بمرجع ثابت يعيد قيمة جديدة لا يعدّل الطرفين.",
            "لا مدمّر ولا نسخ يدوي؛ قاعدة صفر لأن الأعضاء أعداد بسيطة يديرها المترجم.",
          ],
          en: [
            "A non-zero, positive-sign denominator invariant protected by the constructor, explicitly rejected by exception when broken.",
            "Member initialization by list, const readers, and addition by const reference returning a new value mutating neither operand.",
            "No manual destructor or copying; Rule of Zero because members are simple numbers the compiler manages.",
          ],
        },
        hint: {
          ar: "طبّع الإشارة في الباني: إن سال المقام اقلب إشارتي البسط والمقام معًا، فيبقى الثابت واحدًا بسيطًا في كل الطرق.",
          en: "Normalize sign in the constructor: if the denominator is negative flip both numerator and denominator signs, keeping one simple invariant in every method.",
        },
        solution: {
          language: "cpp",
          code: `#include <iostream>
#include <stdexcept>

class Fraction {
public:
    Fraction(long long numerator, long long denominator)
        : numerator_(numerator), denominator_(denominator) {
        if (denominator_ == 0) {
            throw std::invalid_argument("denominator cannot be zero");
        }
        if (denominator_ < 0) {
            numerator_ = -numerator_;
            denominator_ = -denominator_;
        }
    }
    long long numerator() const { return numerator_; }
    long long denominator() const { return denominator_; }
    Fraction add(const Fraction& other) const {
        return Fraction{
            numerator_ * other.denominator_ +
                other.numerator_ * denominator_,
            denominator_ * other.denominator_};
    }
    void print() const {
        std::cout << numerator_ << '/' << denominator_ << '\\n';
    }

private:
    long long numerator_;
    long long denominator_;
};

int main() {
    Fraction a{1, 2};
    Fraction b{1, -3};  // normalized to -1/3
    a.print();
    b.print();
    a.add(b).print();   // 1/6
}`,
          explanation: {
            ar: "ثابت مقام موجب غير صفري يولد مع الكائن ويبقى، وجمع ثابت لا يعدّل طرفيه، وقاعدة صفر بلا إدارة يدوية؛ تغليف كامل في صنف صغير.",
            en: "A positive non-zero denominator invariant born with the object and persisting, const addition mutating neither operand, and Rule of Zero with no manual management; complete encapsulation in a small class.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: حارس مؤقّت `RAII` يقيس نطاقًا ويحرر دائمًا",
          en: "Exercise 2: an RAII timer guard measuring a scope, always releasing",
        },
        prompt: {
          ar: "ابنِ حارسًا يطبع بدء نطاق مسمى في بانيه ونهايته في مدمّره، واستخدمه في نطاقات متداخلة وخروج باستثناء، وأثبت ترتيب التحرير العكسي وحدوثه في كل مخرج، مع حذف نسخ الحارس.",
          en: "Build a guard printing a named scope's start in its constructor and end in its destructor, use it in nested scopes and exception exit, prove reverse release order and its occurrence at every exit, with guard copying deleted.",
        },
        requirements: {
          ar: [
            "اسم النطاق عضو `std::string` خاص يهيأ بقائمة، وبانٍ `explicit`، ونسخ وإسناد محذوفان.",
            "نطاقان متداخلان يظهران تحريرًا عكسيًا للإنشاء، واستثناء يحرر الحارس قبل وصوله للمعالج.",
            "لا سطر تحرير يدوي في أي مكان؛ المدمّر وحده مسؤول الإنهاء.",
          ],
          en: [
            "The scope name is a private std::string member initialized by list, explicit constructor, copying and assignment deleted.",
            "Two nested scopes showing reverse-of-construction release, and an exception releasing the guard before reaching the handler.",
            "No manual release line anywhere; the destructor alone owns ending.",
          ],
        },
        hint: {
          ar: "المدمّرات تعمل عكس ترتيب الإنشاء دائمًا؛ راقب الحارس الداخلي يحرر قبل الخارجي حتى في مسار الاستثناء.",
          en: "Destructors always run in reverse construction order; watch the inner guard release before the outer even on the exception path.",
        },
        solution: {
          language: "cpp",
          code: `#include <iostream>
#include <stdexcept>
#include <string>

class ScopeTimer {
public:
    explicit ScopeTimer(std::string name) : name_(std::move(name)) {
        std::cout << "start: " << name_ << '\\n';
    }
    ~ScopeTimer() { std::cout << "end:   " << name_ << '\\n'; }
    ScopeTimer(const ScopeTimer&) = delete;
    ScopeTimer& operator=(const ScopeTimer&) = delete;

private:
    std::string name_;
};

int main() {
    ScopeTimer outer{"outer"};
    {
        ScopeTimer inner{"inner"};
        std::cout << "inside both scopes\\n";
    }  // inner ends here, before outer
    try {
        ScopeTimer risky{"risky"};
        throw std::runtime_error("boom");
    } catch (const std::exception& e) {
        std::cout << "caught after guard release: " << e.what() << '\\n';
    }
}`,
          explanation: {
            ar: "تحرير عكسي الترتيب في التداخل، وتحرير قبل معالج الاستثناء في مسار الفشل، بلا سطر إنهاء يدوي؛ `RAII` ضمان مخرج شامل.",
            en: "Reverse-order release in nesting, and release before the exception handler on the failure path, with no manual ending line; RAII is an all-exit guarantee.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الصنف عقد ثوابت: أعضاء خاصة وواجهة صغيرة وبانٍ يولّد كائنًا صالحًا دائمًا لا نصف صالح أبدًا.",
      "قائمة تهيئة الأعضاء هي الولادة الصحيحة، و`explicit` افتراض الباني الأحادي، وترتيب التهيئة ترتيب الإعلان.",
      "`RAII` أهم فكرة في `C++` الحديثة: اكتساب في الباني وتحرير حتمي في المدمّر عند كل مخرج واستثناء.",
      "كل قارئ طريقة ثابتة تعمل على مرجع ثابت، وكل معدّل غير ثابت؛ التوقيع يعلن النية قبل الجسم.",
      "قاعدة الصفر: ركّب مالكين ذاتيًا فلا مدمّر ولا نسخ يدوي، والمورد الخام يُغلَّف بحارس متخصص فورًا.",
    ],
    takeawaysEn: [
      "A class is an invariant contract: private members, a small interface, and a constructor birthing an always-valid object, never half-valid.",
      "The member initializer list is correct birth, explicit is the one-argument constructor default, and initialization order is declaration order.",
      "RAII is modern C++'s most important idea: acquisition in the constructor, deterministic release in the destructor at every exit and exception.",
      "Every reader is a const method working on a const reference, every mutator non-const; the signature declares intent before the body.",
      "Rule of Zero: compose self-owners so no manual destructor or copying, and wrap any raw resource in a specialized guard immediately.",
    ],
    glossary: [
      {
        term: "RAII",
        definition: {
          ar: "اكتساب المورد في باني كائن وتحريره في مدمّره الحتمي، فيُضمن التحرير عند كل مخرج واستثناء بلا إدارة يدوية.",
          en: "Acquiring a resource in an object's constructor and releasing it in its deterministic destructor, guaranteeing release at every exit and exception with no manual management.",
        },
      },
      {
        term: "Encapsulation / Invariant",
        definition: {
          ar: "التغليف إخفاء الأعضاء خلف واجهة تتحقق، والثابت شرط صحة يبقى دائمًا كرصيد غير سالب أو مقام غير صفري.",
          en: "Encapsulation hides members behind a validating interface; an invariant is an always-true validity condition such as non-negative balance or non-zero denominator.",
        },
      },
      {
        term: "Member Initializer List",
        definition: {
          ar: "تهيئة الأعضاء بعد نقطتين في الباني مباشرة بقيمها النهائية، إلزامية للثابت والمرجع، وترتيب تنفيذها ترتيب الإعلان.",
          en: "Initializing members after a colon in the constructor directly with final values, mandatory for const and reference members, executing in declaration order.",
        },
      },
      {
        term: "Const Method",
        definition: {
          ar: "طريقة وعدها `const` بعد وسائطها أنها لا تعدّل الكائن، فتعمل على كائن ثابت ومرجع ثابت وتمنع تعديلًا عرضيًا.",
          en: "A method whose const after its parameters promises no object mutation, so it works on const objects and const references and prevents accidental mutation.",
        },
      },
      {
        term: "Rule of Zero",
        definition: {
          ar: "تركيب الصنف من أعضاء مالكين ذاتيًا فلا تكتب مدمّرًا ولا نسخًا ولا نقلًا يدويًا، والمترجم يولّدها صحيحة من الأعضاء.",
          en: "Composing a class from self-owning members so you write no manual destructor, copying, or moving; the compiler generates them correctly from members.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// cpp-classes-raii-demo.js
// Simulates RAII acquisition/release, invariants, and Rule of Zero.

// RAII guard: constructor acquires, destructor (scope exit) releases.
function makeGuard(name) {
  console.log("acquire:", name);
  return {
    release: function () { console.log("release:", name); }
  };
}
function riskyWork(fail) {
  const guard = makeGuard("report.txt");
  try {
    console.log("working with the file");
    if (fail) throw new Error("simulated failure");
    console.log("work finished normally");
  } finally {
    guard.release(); // C++ destructor does this automatically
  }
}
riskyWork(false);
try { riskyWork(true); } catch (e) { console.log("caught:", e.message); }

// Encapsulated account: invariant balance never negative.
function makeAccount(owner, openingCents) {
  if (openingCents < 0) throw new Error("negative opening balance");
  let balance = openingCents;
  return {
    deposit: function (cents) {
      if (cents <= 0) throw new Error("deposit must be positive");
      balance += cents;
    },
    withdraw: function (cents) {
      if (cents <= 0 || cents > balance) return false;
      balance -= cents;
      return true;
    },
    balanceCents: function () { return balance; },
    owner: function () { return owner; }
  };
}
const account = makeAccount("Sara", 10000);
account.deposit(2500);
console.log("withdraw 99999:", account.withdraw(99999));
console.log(account.owner(), "balance:", account.balanceCents());

// Rule of Zero: composing self-owning members copies deeply.
const student = { name: "Sara", grades: [95, 88, 100] };
const copy = { name: student.name, grades: student.grades.slice() };
copy.grades.push(40);
console.log("original grades:", student.grades.join(","));
console.log("copy grades:    ", copy.grades.join(","), "(independent)");`,
    quiz: [
      {
        questionAr:
          "دالة تفتح ملفًا يدويًا ثم قد ترمي استثناء قبل سطر الإغلاق، فيتسرب مقبض الملف عند كل فشل. ما الإصلاح الجذري؟",
        questionEn:
          "A function opens a file manually then may throw before the close line, leaking the file handle on every failure. What is the root fix?",
        optionsAr: [
          "تكرار سطر الإغلاق قبل كل رمي محتمل يدويًا",
          "`RAII`: مالك يفتح في الباني ويغلق في المدمّر، كتيار ملف مكتبة، فيُحرر عند كل مخرج واستثناء",
          "تجاهل التسريب لأن نظام التشغيل يغلق عند انتهاء البرنامج",
          "فتح الملف مرة واحدة عالميًا وعدم إغلاقه أبدًا",
        ],
        optionsEn: [
          "Manually repeating the close line before every possible throw",
          "RAII: an owner opening in the constructor and closing in the destructor, like a library file stream, releasing at every exit and exception",
          "Ignoring the leak because the operating system closes at program end",
          "Opening the file once globally and never closing it",
        ],
        answer: 1,
        explanationAr:
          "الإدارة اليدوية تنسى مخرجًا دائمًا، و`RAII` يربط التحرير بالمدمّر الحتمي أثناء فك المكدّس فيغطي العودة والاستثناء معًا بلا تكرار.",
        explanationEn:
          "Manual management always forgets an exit, while RAII ties release to the deterministic destructor during stack unwinding, covering return and exception together with no repetition.",
      },
      {
        questionAr:
          "صنف طالب أعضاؤه `std::string` و`std::vector<int>` فقط، وكتب مطوره مدمّرًا ونسخًا يدويين «للاحتياط». ما الحكم المهني؟",
        questionEn:
          "A student class whose members are only std::string and std::vector<int>, and its developer wrote a manual destructor and copying 'just in case'. What is the professional verdict?",
        optionsAr: [
          "احتياط سليم؛ اليدوي دائمًا أأمن من المولّد",
          "يحتاج أيضًا نقلًا يدويًا ليكتمل الاحتياط",
          "قاعدة صفر: احذف اليدوي كله، فالأعضاء يديرون أنفسهم والمولّد صحيح عميق مستقل",
          "حوّل الأعضاء لمؤشرات خام لتبرير المدمّر اليدوي",
        ],
        optionsEn: [
          "Sound caution; manual is always safer than generated",
          "It also needs manual moving to complete the caution",
          "Rule of Zero: delete all manual code; members manage themselves and the generated operations are correct, deep, and independent",
          "Convert members to raw pointers to justify the manual destructor",
        ],
        answer: 2,
        explanationAr:
          "تركيب مالكين ذاتيًا يجعل المولّد تلقائيًا صحيحًا، واليدوي هنا خطر تحرير مزدوج وتسريب بلا مقابل؛ قاعدة الصفر تحذفه كله.",
        explanationEn:
          "Composing self-owners makes the automatically generated operations correct, and manual code here is double-free and leak risk with no return; the Rule of Zero deletes it all.",
      },
      {
        questionAr:
          "طريقة قراءة رصيد بلا `const` ترفض العمل حين يُمرر الحساب بمرجع ثابت، وهو تمرير الواجهات الافتراضي. ما السبب والإصلاح؟",
        questionEn:
          "A balance-reading method without const refuses to work when the account is passed by const reference, the interface default. What is the cause and fix?",
        optionsAr: [
          "المرجع الثابت لا يستدعي أي طرق إطلاقًا",
          "الحساب يحتاج نسخًا قبل القراءة دائمًا",
          "الطريقة تحتاج أن تكون خاصة لا عامة",
          "مرجع ثابت يستدعي طرقًا ثابتة فقط؛ اجعل كل قارئ `const` وعدًا بعدم التعديل",
        ],
        optionsEn: [
          "A const reference calls no methods at all",
          "The account always needs copying before reading",
          "The method needs to be private, not public",
          "A const reference calls only const methods; make every reader const, promising no mutation",
        ],
        answer: 3,
        explanationAr:
          "وعد الثبات في التمرير يحتاج وعدًا مقابلًا في الطريقة؛ قارئ ثابت يعمل على ثابت ومرجع ثابت ويمنع تعديلًا عرضيًا داخله.",
        explanationEn:
          "The immutability promise in passing needs a matching promise in the method; a const reader works on const and const reference and prevents accidental internal mutation.",
      },
      {
        questionAr:
          "بانٍ صنف يهيئ أعضاءه بإسناد داخل جسمه، وأحد الأعضاء `const` ففشل البناء. ما القاعدة والعلاج الشامل؟",
        questionEn:
          "A class constructor initializes members by assignment inside its body, and one member is const so the build fails. What is the rule and complete cure?",
        optionsAr: [
          "العضو الثابت والمرجع يُهيآن في قائمة التهيئة حتمًا، وهي الأصل لكل الأعضاء لا الإسناد الجسمي",
          "احذف `const` من العضو ليقبل الإسناد",
          "هيّئ العضو الثابت بعد إنشاء الكائن من الخارج",
          "اجعل كل الأعضاء عامة فتُسند بحرية",
        ],
        optionsEn: [
          "Const and reference members are necessarily initialized in the initializer list, which is the default for all members, not body assignment",
          "Remove const from the member so it accepts assignment",
          "Initialize the const member after object creation from outside",
          "Make all members public so they assign freely",
        ],
        answer: 0,
        explanationAr:
          "الولادة بقيم نهائية في قائمة التهيئة هي الأصل، والثابت والمرجع لا يقبلان إسنادًا لاحقًا أصلًا؛ حذف الثبات هرب من العقد لا إصلاح له.",
        explanationEn:
          "Birth with final values in the initializer list is the default, and const and reference members accept no later assignment at all; removing immutability escapes the contract, not fixes it.",
      },
    ],
  },
  {
    slug: "cpp-unit-1-project",
    titleAr:
      "مشروع الوحدة: دفتر درجات ومخزون بسطر أوامر — معايير قبول قابلة للقياس تدمج مهارات الوحدة كلها",
    titleEn:
      "Unit project: a command-line gradebook and inventory—measurable acceptance criteria integrating the whole unit",
    summaryAr:
      "مشروع تتويج الوحدة الأولى: تطبيق سطر أوامر (`CLI`) لدفتر درجات ومخزون صغير يدمج كل مهارة بنيتها — نموذج ذهني وملكية، وسلسلة أدوات و`CMake` بأعلام صارمة ومعقّمات، وأنواع وتهيئة بالأقواس وثبات، وتحكم ودوال بقرار تمرير صحيح، وسلاسل وحاويات وخوارزميات مكتبة، وأصناف مغلفة بـ`RAII` وقاعدة صفر. لا مشروع بلا معايير قبول قابلة للقياس مكتوبة هنا صراحة: بناء نظيف بلا تحذيرات، وتشغيل معقّمات نظيف على مدخلات عدائية، وعمليات إضافة وبحث وفرز وتقرير بنتائج متوقعة محددة، ورفض مهذب لكل إدخال غير صالح دون انهيار أو سلوك غير معرّف. ستصمم صنف طالب مغلفًا بثوابت، وحاوية طلاب مالكة، وقائمة أوامر تفاعلية بتحقق كامل، وتقريرًا مرتبًا بخوارزميات مكتبة، وتوثق قرارات الملكية والتمرير. إتمام هذا المشروع بمعاييره هو بوابة الانتقال للوحدة التالية بثقة مهنية حقيقية لا شعور إنجاز وهمي.",
    summaryEn:
      "The first unit's crowning project: a command-line gradebook and small inventory application integrating every skill you built—mental model and ownership, toolchain and CMake with strict flags and sanitizers, types with brace initialization and immutability, control and functions with a correct passing decision, strings, containers, and library algorithms, and encapsulated RAII Rule-of-Zero classes. No project without measurable acceptance criteria written explicitly here: a clean build with zero warnings, a clean sanitizer run on hostile inputs, add, search, sort, and report operations with specified expected results, and polite rejection of every invalid input with no crash or undefined behavior. You will design an encapsulated student class with invariants, an owning student container, an interactive command menu with full validation, and a sorted report via library algorithms, documenting ownership and passing decisions. Completing this project by its criteria is the gate to the next unit with real professional confidence, not an illusory sense of achievement.",
    duration: "130 دقيقة",
    source: "https://isocpp.org/wiki/faq",
    prerequisitesAr: [
      "دروس الوحدة الستة كلها: النموذج الذهني، وسلسلة الأدوات و`CMake`، والأنواع والثبات، والتحكم والدوال، والحاويات والخوارزميات، والأصناف و`RAII`.",
      "مشروع `CMake` صارم الأعلام بمعقّمات جاهز من درس سلسلة الأدوات ليكون هيكل هذا المشروع.",
      "لا مكتبات خارجية؛ مكتبة `std` وحدها تكفي المشروع كاملًا بتصميم صحيح.",
    ],
    prerequisitesEn: [
      "All six unit lessons: mental model, toolchain and CMake, types and immutability, control and functions, containers and algorithms, classes and RAII.",
      "A strict-flag CMake project with sanitizers ready from the toolchain lesson to serve as this project's skeleton.",
      "No external libraries; the std library alone suffices for the whole project with correct design.",
    ],
    objectivesAr: [
      "تصميم صنف طالب أو منتج مغلف بثوابت وقاعدة صفر، وحاوية مالكة له بلا إدارة ذاكرة يدوية واحدة.",
      "بناء قائمة أوامر تفاعلية بتحقق كامل من كل إدخال، ورفض مهذب للعدائي منه دون انهيار أو سلوك غير معرّف.",
      "تنفيذ إضافة وبحث وفرز وتقرير بخوارزميات `<algorithm>` وتجوال مرجع ثابت وقرار تمرير موثق.",
      "تحقيق معايير قبول قابلة للقياس: بناء بلا تحذيرات، ومعقّمات نظيفة، ونتائج متوقعة محددة لسيناريوهات اختبار مكتوبة.",
      "توثيق قرارات الملكية والتمرير والحدود في ملف مشروع قصير يقرؤه مراجع فيفهم العقود دون تخمين.",
    ],
    objectivesEn: [
      "Design an encapsulated student or product class with invariants and Rule of Zero, and an owning container for it with no manual memory management.",
      "Build an interactive command menu with full validation of every input, politely rejecting hostile input with no crash or undefined behavior.",
      "Implement add, search, sort, and report with <algorithm> algorithms, const-reference traversal, and a documented passing decision.",
      "Meet measurable acceptance criteria: zero-warning build, clean sanitizers, and specified expected results for written test scenarios.",
      "Document ownership, passing, and bounds decisions in a short project file a reviewer reads to understand contracts without guessing.",
    ],
    explanationAr: [
      "مشروع الوحدة دفتر درجات بسطر أوامر — أو مخزون صغير إن فضلت منتجات وكميات وأسعار قروش — بعمليات أربع: إضافة طالب بدرجاته، وبحث بالاسم، وفرز بالتقرير تنازليًا بالمتوسط، وعرض تقرير شامل بعدد الطلاب ومتوسط عام ومتفوقين. البنية ثلاث طبقات واضحة: صنف `Student` مغلف بثوابت وقاعدة صفر يركّب اسمًا ودرجات، وحاوية `std::vector<Student>` مالكة في كائن دفتر أو في `main` بمنطق دوال واضحة التوقيعات، وواجهة أوامر تقرأ وتتحقق وتستدعي. لا طبقة تعرف تفاصيل أخرى الداخلية، وكل تمرير بقراره الموثق: قراءة بمرجع ثابت، وتعديل بمرجع، وملكية بالقيمة ثم نقل. هذا المشروع الصغير بتصميمه الصحيح أثقل مهنيًا من برنامج ضخم بفوضى ملكية.",
      "**معايير القبول القابلة للقياس** مكتوبة هنا وهي حكم الإتمام لا انطباعك: أولًا بناء `CMake` بـ`C++20` وأعلام `-Wall -Wextra -Wpedantic` نظيف بصفر تحذيرات. ثانيًا تشغيل بمعقّمي `ASan`/`UBSan` نظيف بصفر تقارير على سيناريوهات الاختبار كلها بما فيها العدائية. ثالثًا سيناريو وظيفي محدد: إضافة ثلاثة طلاب بدرجات معلومة، وبحث موجود وغائب، وتقرير مرتب تنازليًا بمتوسطات محسوبة يدويًا تطابق الخرج رقمًا رقمًا. رابعًا مدخلات عدائية مرفوضة بأدب دون انهيار: درجة فوق مئة أو سالبة، واسم فارغ، وأمر غير معروف، وحروف مكان عدد، ومؤشر متجاوز إن وجد. خامسًا لا `new` ولا `delete` ولا مصفوفة خام ولا `using namespace std;` في الشيفرة كلها، يتحقق منه بحث نصي بسيط. مشروع لا يحقق الخمسة لم يكتمل مهما بدا يعمل.",
      "قرارات التصميم التي توثقها قبل الشيفرة: ثوابت الطالب — اسم غير فارغ ودرجات بين صفر ومئة يرفض الباني وطريقة الإضافة كسرها — وملكية الحاوية للطلاب نسخًا عميقًا مستقلًا بقاعدة صفر، وحدود الوصول كلها مفحوصة أو مثبتة، ومصدر كل مؤشر خارجي يفحص قبل استخدامه. خوارزميات التقرير من المكتبة: فرز بمقارن متوسط تنازلي، وبحث بـ`find_if` بمحمول اسم، وعدّ متفوقين بـ`count_if`، وأكبر متوسط بـ`max_element`، فلا حلقة حدود يدوية إلا حيث المعنى يتطلبها. وواجهة الأوامر حلقة قراءة أمر نصي كامل بسطر، وتفرّع واضح، وكل قراءة عددية مفحوصة النجاح والنطاق. التوثيق القصير يذكر هذه القرارات وأسبابها، فيقرأ المراجع عقودك لا يخمنها من الشيفرة.",
      "أخطاء المشروع المتوقعة هي دروس الوحدة متنكرة: نسخ حاوية طلاب ضخمة بتمرير قيمة في تقرير، ومرجع طالب محفوظ عبر إضافة طلاب جدد فيبطل بإعادة تخصيص، ودرجة غير مفحوصة تكسر ثابتًا، وقراءة عدد بحروف تنهار الواجهة، وفرز بمقارن غير متسق سلوك غير معرّف. كل خطأ منها له أداة كشف تعلمتها: تحذيرات، ومعقّمات، وفحص حدود، وتوقيعات عقود. اعمل بترتيب طبقات: صنف واختباره أولًا، ثم حاوية وعملياتها، ثم واجهة أوامر، ثم سيناريوهات قبول كاملة، ولا تنتقل لطبقة قبل نظافة سابقتها بناءً ومعقّمات. بهذا الانضباط يتحول المشروع من تجميع شيفرة إلى ممارسة مهنية مصغرة كاملة، وهي بوابتك الحقيقية لوحدات الذاكرة والقوالب والتزامن القادمة.",
    ],
    explanationEn: [
      "The unit project is a command-line gradebook—or a small inventory if you prefer products, quantities, and cent prices—with four operations: adding a student with grades, searching by name, sorting the report descending by average, and displaying a full report with student count, overall average, and excellent count. The structure is three clear layers: an encapsulated Student class with invariants and Rule of Zero composing a name and grades, an owning std::vector<Student> container in a gradebook object or in main with clearly signed function logic, and a command interface that reads, validates, and calls. No layer knows another's internal details, and every passing follows its documented decision: reading by const reference, mutation by reference, ownership by value then move. This small project with correct design outweighs professionally a huge program with ownership chaos.",
      "The **measurable acceptance criteria** are written here and are the completion judge, not your impression: first, a CMake C++20 build with -Wall -Wextra -Wpedantic flags clean with zero warnings. Second, an ASan/UBSan run clean with zero reports across all test scenarios including hostile ones. Third, a specified functional scenario: adding three students with known grades, searching present and absent, and a descending sorted report with hand-computed averages matching output number by number. Fourth, hostile inputs politely rejected with no crash: a grade above a hundred or negative, an empty name, an unknown command, letters where a number belongs, and an overrunning index if any. Fifth, no new, no delete, no raw array, and no using namespace std; anywhere in the code, verified by a simple text search. A project not meeting all five is not complete however well it seems to work.",
      "Design decisions you document before code: student invariants—a non-empty name and grades between zero and a hundred whose breaking the constructor and add method reject—container ownership of students as deep independent copies by Rule of Zero, all bounds access checked or proven, and every externally sourced index checked before use. Report algorithms from the library: sorting with a descending-average comparator, searching with find_if by name predicate, counting excellent with count_if, and largest average with max_element, so no manual bounds loop except where meaning requires it. The command interface is a loop reading a full text command line, clear branching, and every numeric read checked for success and range. Short documentation states these decisions and reasons, so a reviewer reads your contracts instead of guessing them from code.",
      "The project's expected bugs are the unit's lessons in disguise: copying a huge student container by value passing in a report, a student reference kept across adding new students invalidated by reallocation, an unchecked grade breaking an invariant, reading a number with letters collapsing the interface, and sorting with an inconsistent comparator as undefined behavior. Each has a detection tool you learned: warnings, sanitizers, bounds checking, and contract signatures. Work in layer order: class and its test first, then container and operations, then command interface, then full acceptance scenarios, never moving to a layer before the previous is clean in build and sanitizers. With this discipline the project turns from code assembly into complete miniature professional practice, your real gate to coming units on memory, templates, and concurrency.",
    ],
    sections: [
      {
        title: {
          ar: "الطبقة الأولى: صنف طالب مغلف بثوابت وقاعدة صفر",
          en: "Layer one: an encapsulated student class with invariants and Rule of Zero",
        },
        paragraphs: {
          ar: [
            "ابدأ بالصنف وحده واختبره قبل أي واجهة: اسم غير فارغ ودرجات محصورة بين صفر ومئة ثوابت يفرضها الباني وطريقة إضافة الدرجة، وقارئات ثابتة للاسم والمتوسط وعدد الدرجات، وتركيب `string` و`vector` يعطي قاعدة صفر كاملة. بانٍ يرفض اسمًا فارغًا أو درجة كاسرة باستثناء واضح، فلا كائن طالب مكسور يوجد أصلًا في برنامجك. ومتوسط حاوية فارغة قيمة متفق موثقة صفر، لا قسمة على صفر تخدع. اختبر الصنف ببرنامج صغير يضيف ويرفض ويحسب قبل أن تبني فوقه، فخطأ الطبقة الأولى إن تسلل صعد لكل ما فوقها.",
            "وتمرير الاسم والدرجات للباني بالقيمة ثم نقل إلى الأعضاء نمط ملكية حديث: المستدعي ينسخ أو ينقل، والباني يمتلك نهائيًا بلا نسخ إضافي عند النقل. أما قارئ الاسم فيعيد مرجعًا ثابتًا لا نسخة، بشرط أن يفهم المستدعي أن المرجع يعيش بعمر الطالب. وثّق هذه العقود في تعليقات واجهة قصيرة أو ملف مشروع، فالعقد غير الموثق تخمين عند أول مراجع أو عندك بعد شهر.",
          ],
          en: [
            "Start with the class alone and test it before any interface: a non-empty name and grades confined between zero and a hundred are invariants enforced by the constructor and grade-adding method, const readers for name, average, and grade count, and string plus vector composition giving complete Rule of Zero. A constructor rejecting an empty name or breaking grade with a clear exception means no broken student object exists in your program at all. An empty-container average is a documented agreed zero, not a deceiving division by zero. Test the class with a small program adding, rejecting, and computing before building above it, because a first-layer bug leaking upward infects everything above.",
            "Passing name and grades to the constructor by value then moving into members is the modern ownership pattern: the caller copies or moves, and the constructor finally owns with no extra copy when moved. The name reader returns a const reference, not a copy, provided the caller understands the reference lives with the student's lifetime. Document these contracts in short interface comments or a project file, because an undocumented contract is guesswork for the first reviewer or for you in a month.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <iostream>
#include <stdexcept>
#include <string>
#include <vector>

class Student {
public:
    Student(std::string name, std::vector<int> grades)
        : name_(std::move(name)), grades_(std::move(grades)) {
        if (name_.empty()) {
            throw std::invalid_argument("student name cannot be empty");
        }
        for (int g : grades_) validateGrade(g);
    }
    void addGrade(int grade) {
        validateGrade(grade);
        grades_.push_back(grade);
    }
    const std::string& name() const { return name_; }
    std::size_t gradeCount() const { return grades_.size(); }
    double average() const {
        if (grades_.empty()) return 0.0;
        long long sum = 0;
        for (int g : grades_) sum += g;
        return static_cast<double>(sum) / grades_.size();
    }
    // قاعدة الصفر: لا مدمّر أو نسخ أو نقل مكتوب يدويًا.

private:
    static void validateGrade(int grade) {
        if (grade < 0 || grade > 100) {
            throw std::invalid_argument("grade must be 0..100");
        }
    }
    std::string name_;
    std::vector<int> grades_;
};

int main() {
    Student sara{"Sara", {95, 88, 100}};
    std::cout << sara.name() << " avg=" << sara.average()
              << " grades=" << sara.gradeCount() << '\\n';
    try {
        Student bad{"", {50}};
    } catch (const std::exception& e) {
        std::cout << "rejected: " << e.what() << '\\n';
    }
}`,
          explanation: {
            ar: "ثوابت اسم ودرجات يفرضها الباني والإضافة، وقارئات ثابتة، وقاعدة صفر كاملة؛ طبقة أولى مختبرة وحدها قبل بناء واجهة فوقها.",
            en: "Name and grade invariants enforced by constructor and addition, const readers, and complete Rule of Zero; a first layer tested alone before building an interface above it.",
          },
          expectedOutput:
            `Sara avg=94.3333 grades=3
rejected: student name cannot be empty`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر الطبقة قبل بناء ما فوقها دائمًا",
            en: "Tip: always test a layer before building above it",
          },
          body: {
            ar: "صنف مختبر وحده بناءً ومعقّمات يجعل أخطاء الواجهة لاحقًا محصورة في الواجهة. بناء كل شيء ثم التنقيح دفعة واحدة يخلط الطبقات ويضاعف زمن التشخيص بلا رحمة.",
            en: "A class tested alone in build and sanitizers confines later interface bugs to the interface. Building everything then debugging at once mixes layers and mercilessly multiplies diagnosis time.",
          },
        },
      },
      {
        title: {
          ar: "الطبقتان الثانية والثالثة: دفتر مالك وواجهة أوامر متحقق منها",
          en: "Layers two and three: an owning gradebook and a validated command interface",
        },
        paragraphs: {
          ar: [
            "الدفتر حاوية طلاب مالكة بعمليات ذات معنى: إضافة طالب بالقيمة ثم نقل، وبحث بالاسم يعيد مؤشرًا ثابتًا أو عدمًا، وتقرير مرتب يفرز نسخة مؤشرات أو نسخة طلاب دون تدمير ترتيب الإدخال الأصلي إن كان يهم. انتبه لفخ المرجع المحفوظ: بحث يعيد مرجع طالب ثم إضافة طالب جديد قد تعيد تخصيص الحاوية فتبطل المرجع؛ إما استخدمه فورًا، أو احجز سعة، أو أعد موضعًا. وفرز التقرير بمقارن متوسط تنازلي متسق صارم، وعدّ متفوقين بمحمول، وكل تجوال قراءة بمرجع ثابت. هذه الطبقة قلب المشروع المنطقي، وواجهة الأوامر مجرد مترجم إدخال متحقق منه إلى عملياتها.",
            "واجهة الأوامر حلقة تقرأ أمرًا بسطر كامل — إضافة، بحث، تقرير، خروج — وتفرّع واضح، وكل قراءة عددية مفحوصة نجاحًا ونطاقًا، وكل اسم فارغ أو درجة كاسرة مرفوضة برسالة وعودة للقائمة لا انهيار. أمر غير معروف رسالة مساعدة لا خروج صامت. الجدول التالي معايير قبولك القابلة للقياس بسيناريوهاتها ونتائجها المتوقعة، نفّذها واحدًا واحدًا وسجّل نتيجته؛ مشروع بلا سجل قبول مكتوب ادعاء لا إتمام.",
          ],
          en: [
            "The gradebook is an owning student container with meaningful operations: adding a student by value then move, searching by name returning a const pointer or null, and a sorted report sorting a copy of pointers or students without destroying original insertion order if it matters. Mind the kept-reference trap: a search returning a student reference then adding a new student may reallocate the container invalidating the reference; either use it immediately, reserve capacity, or return a position. Report sorting uses a consistent strict descending-average comparator, excellent counting a predicate, and every reading traversal a const reference. This layer is the project's logical heart, and the command interface merely a validated input translator into its operations.",
            "The command interface is a loop reading a full-line command—add, search, report, quit—with clear branching, every numeric read checked for success and range, and every empty name or breaking grade rejected with a message and return to the menu, not a crash. An unknown command gets a help message, not silent exit. The table below is your measurable acceptance criteria with scenarios and expected results; execute them one by one and record each result; a project with no written acceptance record is a claim, not completion.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <algorithm>
#include <iostream>
#include <string>
#include <vector>

// صنف Student من الطبقة الأولى أعلاه؛ والمقطع الأخير في الدرس يجمع الطبقات الثلاث في ملف واحد مكتمل بذاته.
class Gradebook {
public:
    void add(Student student) { students_.push_back(std::move(student)); }

    const Student* findByName(const std::string& name) const {
        auto it = std::find_if(
            students_.begin(), students_.end(),
            [&name](const Student& s) { return s.name() == name; });
        return it == students_.end() ? nullptr : &*it;
    }

    void printReport() const {
        std::vector<const Student*> order;
        order.reserve(students_.size());
        for (const Student& s : students_) order.push_back(&s);
        std::sort(order.begin(), order.end(),
                  [](const Student* a, const Student* b) {
                      return a->average() > b->average();
                  });
        for (const Student* s : order) {
            std::cout << s->name() << " avg=" << s->average() << '\\n';
        }
        auto excellent = std::count_if(
            students_.begin(), students_.end(),
            [](const Student& s) { return s.average() >= 90.0; });
        std::cout << "students=" << students_.size()
                  << " excellent=" << excellent << '\\n';
    }

private:
    std::vector<Student> students_;  // حاوية مالكة، قاعدة الصفر
};`,
          explanation: {
            ar: "حاوية مالكة وبحث بمحمول يعيد مؤشرًا أو عدمًا وتقرير مرتب بمؤشرات دون نسخ طلاب أو تدمير ترتيب إدخال؛ طبقة منطق بعقود واضحة.",
            en: "An owning container, predicate search returning pointer or null, and a pointer-sorted report without copying students or destroying insertion order; a logic layer with clear contracts.",
          },
          expectedOutput:
            "Report lines sorted descending by average, then students count and excellent count matching hand computation.",
        },
        table: {
          title: {
            ar: "جدول قرار: معايير قبول المشروع القابلة للقياس",
            en: "Decision table: the project's measurable acceptance criteria",
          },
          headers: {
            ar: ["المعيار", "السيناريو", "النتيجة المتوقعة", "دليل الإتمام"],
            en: [
              "Criterion",
              "Scenario",
              "Expected result",
              "Completion evidence",
            ],
          },
          rows: [
            {
              cellsAr: [
                "بناء نظيف",
                "`CMake` بـ`C++20` وأعلام صارمة",
                "صفر تحذيرات وصفر أخطاء",
                "سجل بناء محفوظ بلا تحذير",
              ],
              cellsEn: [
                "Clean build",
                "CMake C++20 with strict flags",
                "Zero warnings and zero errors",
                "Saved build log with no warning",
              ],
            },
            {
              cellsAr: [
                "معقّمات نظيفة",
                "تشغيل كل السيناريوهات بـ`ASan`/`UBSan`",
                "صفر تقارير ذاكرة أو سلوك غير معرّف",
                "سجل تشغيل معقّم نظيف",
              ],
              cellsEn: [
                "Clean sanitizers",
                "Running all scenarios with ASan/UBSan",
                "Zero memory or undefined-behavior reports",
                "Clean sanitized run log",
              ],
            },
            {
              cellsAr: [
                "وظيفة محددة",
                "ثلاثة طلاب معلومو الدرجات وتقرير مرتب",
                "متوسطات وترتيب يطابقان حسابًا يدويًا",
                "خرج محفوظ مقارن بالمتوقع رقمًا رقمًا",
              ],
              cellsEn: [
                "Specified function",
                "Three known-grade students and sorted report",
                "Averages and order matching hand computation",
                "Saved output compared number by number",
              ],
            },
            {
              cellsAr: [
                "بحث موجود وغائب",
                "بحث اسم حاضر واسم غائب",
                "حاضر بمتوسطه وغائب برسالة واضحة",
                "خرج الحالتين في سجل الاختبار",
              ],
              cellsEn: [
                "Present and absent search",
                "Searching a present and an absent name",
                "Present with average, absent with clear message",
                "Both outputs in the test record",
              ],
            },
            {
              cellsAr: [
                "مدخلات عدائية",
                "درجة 150 وسالبة واسم فارغ وحروف مكان عدد وأمر مجهول",
                "رفض مهذب وعودة للقائمة بلا انهيار",
                "سجل عدائي نظيف معقّمات وبلا انهيار",
              ],
              cellsEn: [
                "Hostile inputs",
                "Grade 150, negative, empty name, letters for number, unknown command",
                "Polite rejection and menu return, no crash",
                "Clean hostile log, sanitizers, no crash",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مرجع بحث محفوظ عبر إضافة طالب جديد",
            en: "Warning: a search reference kept across adding a new student",
          },
          body: {
            ar: "إضافة طالب قد تعيد تخصيص حاوية الدفتر فتبطل مرجع أو مؤشر بحث سابق، واستخدامه سلوك غير معرّف. استخدم نتيجة البحث فورًا، أو احجز سعة كافية، أو خزّن اسمًا وموضعًا وأعد البحث عند الحاجة.",
            en: "Adding a student may reallocate the gradebook container invalidating a prior search reference or pointer, whose use is undefined behavior. Use the search result immediately, reserve enough capacity, or store a name and position and search again when needed.",
          },
        },
      },
      {
        title: {
          ar: "التجميع والتوثيق: واجهة أوامر كاملة وسجل قبول مكتوب",
          en: "Assembly and documentation: a complete command interface and written acceptance record",
        },
        paragraphs: {
          ar: [
            "واجهة الأوامر تجمع الطبقات: حلقة قائمة تقرأ أمرًا بسطر، وإضافة تقرأ اسمًا ودرجات بتحقق كل قيمة، وبحث وتقرير وخروج، وكل استثناء ثوابت يُمسك عند الواجهة فيتحول رسالة رفض مهذبة لا انهيار برنامج. قراءة الدرجات عددًا ثم قيمًا مفحوصة النجاح والنطاق، وبقايا نهاية سطر بعد قراءة عددية تُدار بوعي قبل قراءة سطر تالية. لا منطق دفتر داخل الواجهة ولا قراءة إدخال داخل الصنف؛ فصل الطبقات يجعل كل طبقة قابلة اختبار وحدها ويجعل الخطأ محصور العنوان.",
            "والتوثيق خاتمة مهنية لا زينة: ملف قصير يذكر هدف المشروع وعملياته، وقرارات الملكية والتمرير والحدود وأسبابها، وأوامر بناء التطوير والإصدار، وسجل معايير قبول بنتائجها الفعلية. مراجع يقرأه فيفهم عقودك ويعيد إنتاج بنائك واختبارك دون تخمين أو أسئلة. مشروع بهذا التوثيق والسجل محفظة عمل حقيقية تريها صاحب عمل أو زميلًا، ومشروع شيفرة صامتة بلا سجل قبول تمرين منسي. اختم الوحدة بمراجعة ذاتية صريحة: ما أصعب خطأ، وأي أداة كشفته، وما قرار تصميم ستغيره في الوحدة التالية؟",
          ],
          en: [
            "The command interface assembles the layers: a menu loop reading a line command, addition reading a name and grades with every value validated, search, report, and quit, and every invariant exception caught at the interface turning into a polite rejection message, not a program crash. Reading grades as a count then values checked for success and range, and leftover line ends after numeric reads managed consciously before a next line read. No gradebook logic inside the interface and no input reading inside the class; layer separation makes each layer testable alone and every bug's address confined.",
            "Documentation is a professional conclusion, not decoration: a short file stating the project's goal and operations, ownership, passing, and bounds decisions with reasons, development and release build commands, and an acceptance-criteria record with actual results. A reviewer reads it, understands your contracts, and reproduces your build and tests without guessing or questions. A project with this documentation and record is a real work portfolio to show an employer or colleague; silent code with no acceptance record is a forgotten exercise. Close the unit with explicit self-review: what was the hardest bug, which tool caught it, and what design decision will you change in the next unit?",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <algorithm>
#include <iostream>
#include <stdexcept>
#include <string>
#include <utility>
#include <vector>

// الطبقة الأولى: طالب مغلف بثوابت — اسم غير فارغ ودرجات بين صفر ومئة
class Student {
public:
    Student(std::string name, std::vector<int> grades)
        : name_(std::move(name)), grades_(std::move(grades)) {
        if (name_.empty()) {
            throw std::invalid_argument("student name cannot be empty");
        }
        for (int g : grades_) validateGrade(g);
    }
    const std::string& name() const { return name_; }
    double average() const {
        if (grades_.empty()) return 0.0;
        long long sum = 0;
        for (int g : grades_) sum += g;
        return static_cast<double>(sum) / static_cast<double>(grades_.size());
    }

private:
    static void validateGrade(int grade) {
        if (grade < 0 || grade > 100) {
            throw std::invalid_argument("grade must be 0..100");
        }
    }
    std::string name_;
    std::vector<int> grades_;  // قاعدة الصفر: لا إدارة ذاكرة يدوية
};

// الطبقة الثانية: دفتر مالك للطلاب بعمليات إضافة وبحث وتقرير
class Gradebook {
public:
    void add(Student student) { students_.push_back(std::move(student)); }

    const Student* findByName(const std::string& name) const {
        auto it = std::find_if(
            students_.begin(), students_.end(),
            [&name](const Student& s) { return s.name() == name; });
        return it == students_.end() ? nullptr : &*it;
    }

    void printReport() const {
        std::vector<const Student*> order;
        order.reserve(students_.size());
        for (const Student& s : students_) order.push_back(&s);
        std::sort(order.begin(), order.end(),
                  [](const Student* a, const Student* b) {
                      return a->average() > b->average();
                  });
        for (const Student* s : order) {
            std::cout << s->name() << " avg=" << s->average() << '\\n';
        }
        auto excellent = std::count_if(
            students_.begin(), students_.end(),
            [](const Student& s) { return s.average() >= 90.0; });
        std::cout << "students=" << students_.size()
                  << " excellent=" << excellent << '\\n';
    }

private:
    std::vector<Student> students_;  // حاوية مالكة، قاعدة الصفر
};

// الطبقة الثالثة: واجهة أوامر متحقق منها — كل إدخال عدائي يُرفض بأدب
int main() {
    Gradebook book;
    std::string command;
    while (true) {
        std::cout << "command (add/search/report/quit): ";
        if (!std::getline(std::cin, command)) break;
        try {
            if (command == "quit") {
                break;
            } else if (command == "report") {
                book.printReport();
            } else if (command == "search") {
                std::cout << "name: ";
                std::string name;
                std::getline(std::cin, name);
                const Student* found = book.findByName(name);
                if (found) {
                    std::cout << found->name()
                              << " avg=" << found->average() << '\\n';
                } else {
                    std::cout << "not found: " << name << '\\n';
                }
            } else if (command == "add") {
                std::cout << "name: ";
                std::string name;
                std::getline(std::cin, name);
                std::cout << "grade count: ";
                long long count = -1;
                if (!(std::cin >> count) || count < 0 || count > 100) {
                    std::cout << "invalid grade count\\n";
                    std::cin.clear();
                    std::cin.ignore(10000, '\\n');
                    continue;
                }
                std::vector<int> grades;
                bool ok = true;
                for (long long i = 0; i < count; ++i) {
                    int grade = -1;
                    if (!(std::cin >> grade)) { ok = false; break; }
                    grades.push_back(grade);
                }
                std::cin.ignore(10000, '\\n');
                if (!ok) {
                    std::cout << "invalid grade input\\n";
                    std::cin.clear();
                    continue;
                }
                book.add(Student{name, grades});  // الثوابت تتحقق هنا
                std::cout << "added: " << name << '\\n';
            } else {
                std::cout << "unknown command; use add/search/report/quit\\n";
            }
        } catch (const std::exception& e) {
            std::cout << "rejected: " << e.what() << '\\n';
        }
    }
    return 0;
}`,
          explanation: {
            ar: "واجهة أوامر بسطر كامل وتحقق عددي ونطاقي واستثناءات ثوابت تتحول رفضًا مهذبًا؛ منطق الدفتر منفصل عن الإدخال وكل طبقة مختبرة وحدها.",
            en: "A full-line command interface with numeric and range validation and invariant exceptions turning into polite rejection; gradebook logic separated from input and each layer tested alone.",
          },
          expectedOutput: `command (add/search/report/quit): name: grade count: added: Sara
command (add/search/report/quit): name: grade count: rejected: grade must be 0..100
command (add/search/report/quit): Sara avg=94.3333
students=1 excellent=1`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير أمني: واجهة أوامر بلا تحقق باب انهيار واستغلال",
            en: "Security warning: an unvalidated command interface is a crash and exploitation door",
          },
          body: {
            ar: "كل إدخال خارجي عدائي حتى يثبت العكس: أعداد ضخمة، وسالبة، وحروف، وأسماء فارغة، وأوامر مجهولة. تحقق نجاح ونطاق وحدود عند الواجهة، وامسك استثناءات الثوابت، وشغّل سيناريو عدائيًا معقّمًا قبل ادعاء الإتمام.",
            en: "Every external input is hostile until proven otherwise: huge numbers, negatives, letters, empty names, unknown commands. Validate success, range, and bounds at the interface, catch invariant exceptions, and run a sanitized hostile scenario before claiming completion.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: إعلان الإتمام لأنه «يعمل عندي» بلا معايير",
          en: "Pitfall: declaring completion because it 'works for me' with no criteria",
        },
        body: {
          ar: "تشغيل سعيد واحد لا يثبت بناء نظيفًا ولا معقّمات نظيفة ولا رفضًا عدائيًا ولا نتائج صحيحة. نفّذ معايير القبول الخمسة المكتوبة وسجّل نتائجها؛ الإتمام سجل أدلة لا شعور.",
          en: "One happy run proves neither a clean build, clean sanitizers, hostile rejection, nor correct results. Execute the five written acceptance criteria and record their results; completion is an evidence record, not a feeling.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: خلط الطبقات — إدخال داخل الصنف ومنطق داخل الواجهة",
          en: "Pitfall: mixing layers—input inside the class, logic inside the interface",
        },
        body: {
          ar: "صنف يقرأ من `std::cin` لا يُختبر وحده، وواجهة تحسب متوسطات تكرر منطق الدفتر وتتناقض معه يومًا. افصل: صنف ثوابت، ودفتر عمليات، وواجهة إدخال متحقق منه، وكل طبقة مختبرة بحدودها.",
          en: "A class reading from std::cin cannot be tested alone, and an interface computing averages duplicates gradebook logic and contradicts it one day. Separate: invariant class, operations gradebook, validated-input interface, each layer tested at its boundaries.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: تقرير ينسخ حاوية الطلاب كلها أو يدمر ترتيب الإدخال",
          en: "Pitfall: a report copying the whole student container or destroying insertion order",
        },
        body: {
          ar: "فرز الحاوية الأصلية يفقد ترتيب الإدخال، ونسخها طلابًا كاملين كلفة خفية. افرز مؤشرات ثابتة إلى الطلاب أو مواضعهم، واعرض بمرجع ثابت، فيبقى الأصل سليمًا والتقرير رخيصًا.",
          en: "Sorting the original container loses insertion order, and copying it as whole students is hidden cost. Sort const pointers to students or their positions, and display by const reference, keeping the original intact and the report cheap.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: نفّذ المشروع كاملًا بمعايير قبوله الخمسة",
          en: "Exercise 1: implement the full project by its five acceptance criteria",
        },
        prompt: {
          ar: "ابنِ دفتر الدرجات كاملًا بطبقاته الثلاث في مشروع `CMake` صارم، ونفّذ معايير القبول الخمسة المكتوبة في الدرس واحدًا واحدًا، وسلّم شيفرة وسجل قبول بنتائج فعلية لا ادعاءات.",
          en: "Build the complete gradebook in its three layers in a strict CMake project, execute the lesson's five written acceptance criteria one by one, and deliver code plus an acceptance record with actual results, not claims.",
        },
        requirements: {
          ar: [
            "بناء `C++20` صارم بصفر تحذيرات وتشغيل معقّمات بصفر تقارير على كل السيناريوهات.",
            "سيناريو ثلاثة طلاب معلومين يطابق حسابًا يدويًا، وبحث موجود وغائب، وتقرير مرتب تنازليًا.",
            "مدخلات عدائية خمسة على الأقل مرفوضة بأدب، ولا `new`/`delete`/مصفوفة خام/`using namespace std;` في الشيفرة.",
          ],
          en: [
            "Strict C++20 build with zero warnings and sanitizer run with zero reports across all scenarios.",
            "A three known-student scenario matching hand computation, present and absent search, and descending sorted report.",
            "At least five hostile inputs politely rejected, and no new/delete/raw array/using namespace std; in the code.",
          ],
        },
        hint: {
          ar: "اعمل طبقة طبقة بسجل قبول يمتلئ تدريجيًا؛ لا تبدأ الواجهة قبل نظافة الصنف والدفتر بناءً ومعقّمات واختبارًا.",
          en: "Work layer by layer with an acceptance record filling gradually; do not start the interface before class and gradebook are clean in build, sanitizers, and tests.",
        },
        solution: {
          language: "cpp",
          code: `// Acceptance record (fill with ACTUAL results, not claims):
// [ ] Build: cmake -S . -B build-dev -DSANITIZE=ON
//     cmake --build build-dev  -> zero warnings (paste log tail)
// [ ] Sanitizers: run all scenarios -> zero ASan/UBSan reports
// [ ] Functional: Sara{95,88,100} avg 94.3333,
//     Omar{72,80} avg 76, Lina{60,55,70} avg 61.6667
//     Report order: Sara, Omar, Lina. Excellent count: 1.
// [ ] Search: Sara found with avg; Nobody -> not found message
// [ ] Hostile: grade 150 rejected, grade -5 rejected,
//     empty name rejected, letters for count rejected,
//     unknown command -> help, menu continues, no crash
// [ ] Code search: no new, no delete, no raw array,
//     no using namespace std; anywhere
// Project structure: Student (invariants, Rule of Zero),
// Gradebook (owning vector, algorithm operations),
// main (validated command interface only).`,
          explanation: {
            ar: "سجل قبول بسيناريوهات ونتائج متوقعة محددة يحوّل الإتمام من انطباع إلى أدلة قابلة إعادة الإنتاج؛ املأه بنتائج فعلية من تشغيلك أنت.",
            en: "An acceptance record with specified scenarios and expected results turns completion from impression into reproducible evidence; fill it with actual results from your own runs.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: حوّل المشروع لمخزون أو وسّعه بعملية حذف آمنة",
          en: "Exercise 2: convert the project to inventory or extend it with safe deletion",
        },
        prompt: {
          ar: "إما حوّل دفتر الدرجات لمخزون منتجات بكمية وسعر قروش وثوابت غير سالبة، أو أضف حذف طالب بالاسم بعملية آمنة، مع الحفاظ على معايير القبول الخمسة وإضافة سيناريو قبول جديد للعملية المضافة.",
          en: "Either convert the gradebook to a product inventory with quantity and cent price and non-negative invariants, or add delete-student-by-name as a safe operation, preserving the five acceptance criteria and adding a new acceptance scenario for the added operation.",
        },
        requirements: {
          ar: [
            "ثوابت جديدة موثقة ومفروضة في الباني والعمليات، ومال بالقرش الصحيح إن اخترت المخزون.",
            "حذف غائب رسالة واضحة لا انهيار، وحذف موجود يزيل واحدًا فقط ويثبت بتقرير قبل وبعد.",
            "معايير القبول الخمسة ما زالت نظيفة بناءً ومعقّمات وعدائيًا بعد التوسعة، بسجل محدّث.",
          ],
          en: [
            "New documented invariants enforced in constructor and operations, money in integer cents if you chose inventory.",
            "Deleting absent gives a clear message, not a crash; deleting present removes exactly one, proven by before/after report.",
            "The five acceptance criteria still clean in build, sanitizers, and hostile runs after extension, with an updated record.",
          ],
        },
        hint: {
          ar: "حذف من `vector` بنمط بحث ثم مسح مكرر واحد، وانتبه إبطال أي مرجع محفوظ بعد الحذف فلا تستخدمه أبدًا.",
          en: "Delete from vector by searching then erasing one iterator, minding invalidation of any kept reference after deletion and never using it.",
        },
        solution: {
          language: "cpp",
          code: `#include <algorithm>
#include <string>
#include <vector>

// Extension: safe delete-by-name on the owning gradebook.
bool Gradebook::removeByName(const std::string& name) {
    auto it = std::find_if(
        students_.begin(), students_.end(),
        [&name](const Student& s) { return s.name() == name; });
    if (it == students_.end()) return false;  // absent: clear result
    students_.erase(it);  // removes exactly one; later refs invalid
    return true;
}
// New acceptance scenario:
// add Sara, Omar -> report shows both
// delete Omar -> true; report shows Sara only
// delete Omar again -> false with not-found message, no crash
// delete with empty name -> rejected, menu continues
// Re-run: zero-warning build + clean ASan/UBSan hostile suite.`,
          explanation: {
            ar: "حذف ببحث ومكرر واحد ونتيجة منطقية واضحة للغائب، وسيناريو قبول جديد يثبت قبل وبعد؛ توسعة بعقود لا بكسر معايير سابقة.",
            en: "Deletion by search and one iterator with a clear boolean result for absent, and a new acceptance scenario proving before and after; extension by contracts, not by breaking prior criteria.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع الوحدة يدمج كل مهارة: ملكية وأدوات وأنواع وتحكم وحاويات وأصناف `RAII` في تطبيق واحد متماسك.",
      "معايير القبول القابلة للقياس خمسة مكتوبة: بناء نظيف، ومعقّمات نظيفة، ووظيفة محددة، وبحثا موجود وغائب، ورفض عدائي.",
      "طبقات منفصلة: صنف ثوابت قاعدة صفر، ودفتر مالك بخوارزميات مكتبة، وواجهة إدخال متحقق منه فقط.",
      "أخطاء المشروع دروس الوحدة متنكرة، ولكل منها أداة كشف: تحذير أو معقّم أو فحص حدود أو عقد توقيع.",
      "الإتمام سجل أدلة قابل إعادة الإنتاج وتوثيق عقود، لا تشغيل سعيد واحد وشعور إنجاز.",
    ],
    takeawaysEn: [
      "The unit project integrates every skill: ownership, toolchain, types, control, containers, and RAII classes in one coherent application.",
      "Measurable acceptance criteria are five and written: clean build, clean sanitizers, specified function, present and absent search, hostile rejection.",
      "Separated layers: an invariant Rule-of-Zero class, an owning gradebook with library algorithms, and a validated-input-only interface.",
      "Project bugs are the unit's lessons in disguise, each with a detection tool: warning, sanitizer, bounds check, or signature contract.",
      "Completion is a reproducible evidence record and documented contracts, not one happy run and a feeling of achievement.",
    ],
    glossary: [
      {
        term: "Acceptance Criteria",
        definition: {
          ar: "شروط إتمام قابلة للقياس مكتوبة قبل الحكم: بناء ومعقّمات ووظيفة ورفض عدائي بنتائج متوقعة محددة وسجل أدلة.",
          en: "Measurable completion conditions written before judging: build, sanitizers, function, and hostile rejection with specified expected results and an evidence record.",
        },
      },
      {
        term: "CLI (Command-Line Interface)",
        definition: {
          ar: "واجهة أوامر نصية بسطر أوامر تقرأ أوامر وقيمًا وتتحقق منها وتعرض نتائج، وهي واجهة مشروع الوحدة وكل أدوات الأنظمة.",
          en: "A textual command interface reading commands and values, validating them, and displaying results; the unit project's interface and that of all systems tools.",
        },
      },
      {
        term: "Layered Design",
        definition: {
          ar: "فصل صنف الثوابت عن حاوية العمليات عن واجهة الإدخال، فكل طبقة مختبرة وحدها وخطؤها محصور العنوان.",
          en: "Separating the invariant class from the operations container from the input interface, so each layer is tested alone and its bugs have a confined address.",
        },
      },
      {
        term: "Hostile Input Testing",
        definition: {
          ar: "اختبار بمدخلات عدائية متعمدة — ضخمة وسالبة وحروف وفارغة ومجهولة — لإثبات رفض مهذب بلا انهيار أو سلوك غير معرّف.",
          en: "Testing with deliberately hostile inputs—huge, negative, letters, empty, unknown—to prove polite rejection with no crash or undefined behavior.",
        },
      },
      {
        term: "Gradebook / Inventory Project",
        definition: {
          ar: "تطبيق تتويج الوحدة: طلاب ودرجات أو منتجات وكميات وأسعار، بعمليات إضافة وبحث وفرز وتقرير ومعايير قبول مكتوبة.",
          en: "The unit's crowning application: students and grades or products, quantities, and prices, with add, search, sort, and report operations and written acceptance criteria.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// cpp-unit-1-project-demo.js
// Simulates the gradebook project: invariants, report, acceptance.

// Student with invariants: non-empty name, grades 0..100.
function makeStudent(name, grades) {
  if (!name) throw new Error("student name cannot be empty");
  for (const g of grades) {
    if (g < 0 || g > 100) throw new Error("grade must be 0..100");
  }
  return {
    name: name,
    grades: grades.slice(),
    average: function () {
      if (this.grades.length === 0) return 0;
      let sum = 0;
      for (const g of this.grades) sum += g;
      return sum / this.grades.length;
    }
  };
}

// Owning gradebook: add, search, sorted report, excellent count.
const book = [];
function addStudent(student) { book.push(student); }
function findByName(name) {
  for (const s of book) if (s.name === name) return s;
  return null;
}
addStudent(makeStudent("Sara", [95, 88, 100]));
addStudent(makeStudent("Omar", [72, 80]));
addStudent(makeStudent("Lina", [60, 55, 70]));

const order = book.slice().sort(function (a, b) {
  return b.average() - a.average();
});
for (const s of order) {
  console.log(s.name, "avg=" + s.average().toFixed(4));
}
const excellent = book.filter(function (s) {
  return s.average() >= 90;
}).length;
console.log("students=" + book.length, "excellent=" + excellent);
console.log("search Sara:", findByName("Sara") ? "found" : "absent");
console.log("search Nobody:", findByName("Nobody") ? "found" : "absent");

// Hostile inputs rejected politely, no crash.
for (const bad of [["", [50]], ["Eve", [150]], ["Eve", [-5]]]) {
  try {
    makeStudent(bad[0], bad[1]);
    console.log("ERROR: hostile input accepted");
  } catch (e) {
    console.log("rejected:", e.message);
  }
}
console.log("acceptance: clean build + sanitizers + hostile suite");`,
    quiz: [
      {
        questionAr:
          "مشروع دفتر يعمل في تشغيل سعيد واحد، لكن بناؤه فيه تحذيرات ولم يُشغَّل بمعقّمات ولا مدخلات عدائية. ما الحكم بمعايير قبول الدرس؟",
        questionEn:
          "A gradebook project works in one happy run, but its build has warnings and it was never run with sanitizers or hostile inputs. What is the verdict by the lesson's acceptance criteria?",
        optionsAr: [
          "مكتمل؛ العمل الظاهر هو المعيار الحقيقي",
          "مكتمل إن أعجب المستخدم شكله",
          "غير مكتمل؛ معايير القبول خمسة مكتوبة والتشغيل السعيد واحد منها فقط جزئيًا",
          "مكتمل بشرط توثيق التحذيرات دون إصلاحها",
        ],
        optionsEn: [
          "Complete; visible working is the real criterion",
          "Complete if the user likes its look",
          "Incomplete; acceptance criteria are five written ones and the happy run is only partially one of them",
          "Complete provided warnings are documented without fixing",
        ],
        answer: 2,
        explanationAr:
          "الإتمام سجل أدلة: بناء نظيف ومعقّمات نظيفة ووظيفة محددة وبحثان ورفض عدائي؛ غياب أي منها يعني مشروعًا لم يثبت سلامته بعد.",
        explanationEn:
          "Completion is an evidence record: clean build, clean sanitizers, specified function, both searches, and hostile rejection; missing any means a project not yet proven sound.",
      },
      {
        questionAr:
          "تقرير دفتر يفرز حاوية الطلاب الأصلية نفسها فيفقد ترتيب الإدخال، وينسخها كاملة في دالة تقرير بالقيمة. ما الإصلاح المزدوج؟",
        questionEn:
          "A gradebook report sorts the original student container itself losing insertion order, and copies it wholly into a report function by value. What is the double fix?",
        optionsAr: [
          "فرز أسرع ونسخ أكبر لتعويض الترتيب",
          "حذف التقرير من المشروع",
          "تخزين الطلاب في مصفوفة خام ثابتة",
          "تمرير بمرجع ثابت وفرز مؤشرات ثابتة إلى الطلاب، فيبقى الأصل سليمًا والتقرير بلا نسخ طلاب",
        ],
        optionsEn: [
          "Faster sorting and bigger copying to compensate order",
          "Deleting the report from the project",
          "Storing students in a fixed raw array",
          "Passing by const reference and sorting const pointers to students, keeping the original intact and the report copy-free",
        ],
        answer: 3,
        explanationAr:
          "مرجع ثابت يلغي نسخ الحاوية، وفرز مؤشرات يلغي نسخ الطلاب وتدمير ترتيب الإدخال؛ عقدا تمرير وملكية صحيحان في إصلاح واحد.",
        explanationEn:
          "Const reference eliminates container copying, and sorting pointers eliminates student copying and insertion-order destruction; correct passing and ownership contracts in one fix.",
      },
      {
        questionAr:
          "واجهة أوامر تنهار حين يكتب مستخدم حروفًا مكان عدد الدرجات، وتقبل درجة 150 صامتة. أين الخلل الطبقي والإصلاح؟",
        questionEn:
          "A command interface crashes when a user types letters for grade count, and silently accepts grade 150. Where is the layer fault and fix?",
        optionsAr: [
          "الواجهة لا تتحقق نجاحًا ونطاقًا، والثابت لا يُفرض؛ تحقق عند الواجهة وافرض الثابت في الصنف وامسك الاستثناء رفضًا مهذبًا",
          "الصنف يجب أن يقرأ من الطرفية بنفسه",
          "المستخدم مخطئ ولا إصلاح برمجيًا مطلوبًا",
          "استبدال الأعداد بسلاسل في كل مكان",
        ],
        optionsEn: [
          "The interface validates neither success nor range and the invariant is unenforced; validate at the interface, enforce the invariant in the class, catch the exception as polite rejection",
          "The class should read from the terminal itself",
          "The user is at fault and no programmatic fix is required",
          "Replacing numbers with strings everywhere",
        ],
        answer: 0,
        explanationAr:
          "دفاع طبقي مزدوج: واجهة تتحقق إدخالًا خارجيًا، وصنف يفرض ثوابته مهما كان المستدعي، واستثناء يتحول رفضًا مهذبًا لا انهيارًا.",
        explanationEn:
          "Double layered defense: an interface validating external input, a class enforcing invariants whoever the caller is, and an exception turning into polite rejection, not a crash.",
      },
      {
        questionAr:
          "بحث أعاد مرجع طالب، ثم أُضيف طالب جديد، ثم استُخدم المرجع فظهرت بيانات غريبة تحت المعقّمات. ما التشخيص والحل التصميمي؟",
        questionEn:
          "A search returned a student reference, then a new student was added, then the reference was used and strange data appeared under sanitizers. What is the diagnosis and design solution?",
        optionsAr: [
          "الطالب الجديد كتب فوق القديم منطقيًا؛ أعد تسميته",
          "إبطال مرجع بإعادة تخصيص حاوية؛ استخدم فورًا أو احجز سعة أو خزّن موضعًا وأعد البحث",
          "المعقّمات تخطئ مع المراجع دائمًا؛ عطّلها",
          "البحث يجب أن ينسخ الدفتر كله احتياطًا",
        ],
        optionsEn: [
          "The new student logically overwrote the old; rename it",
          "Reference invalidation by container reallocation; use immediately, reserve capacity, or store a position and search again",
          "Sanitizers always err with references; disable them",
          "Search should copy the whole gradebook as precaution",
        ],
        answer: 1,
        explanationAr:
          "نمو الحاوية ينقل عناصرها فيبطل المراجع السابقة واستخدامها سلوك غير معرّف كشفته المعقّمات؛ الاستخدام الفوري أو الحجز أو الموضع حلول تصميم صحيحة.",
        explanationEn:
          "Container growth moves its elements invalidating prior references whose use is undefined behavior the sanitizers caught; immediate use, reserving, or storing a position are correct design solutions.",
      },
    ],
  },
];
