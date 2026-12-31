import type { CourseLesson } from "@/data/course-types";

export const cppUnit4Part2Lessons: CourseLesson[] = [
  {
    slug: "cpp-iterators-ranges-cpp23",
    titleAr:
      "المكرّرات والنطاقات في C++20/23: فئات المكرّر وخوارزميات ranges والإسقاطات وعروض C++23",
    titleEn:
      "Iterators and ranges in C++20/23: iterator categories, ranges algorithms, projections, and C++23 views",
    summaryAr:
      "استخدمت المكرّرات (`Iterators`) وعروض النطاقات (`Views`) في دروس الحاويات والخوارزميات، لكن فئات المكرّر لم تُنظَّم ولم تُدرَّس خوارزميات `std::ranges` بإسقاطاتها (`Projections`) ولا عروض `C++23` الجديدة. هذا الدرس ينظم الصورة: فئات المكرّر من الإدخال إلى الوصول العشوائي والمتصل، ولماذا يرفض `sort` قائمة مرتبطة، وخوارزميات النطاقات التي تأخذ الحاوية كلها وتمنع عدم تطابق البداية والنهاية، والإسقاط الذي يفرز بأي عضو دون لامدا مقارنة، وعروض `zip` و`enumerate` و`chunk`، وحدود الصدق: ما وصل مكتباتك فعلًا وما ينتظر.",
    summaryEn:
      "You used iterators and range views in the containers and algorithms lessons, but iterator categories were never systematized, std::ranges algorithms with projections were never taught, and neither were the new C++23 views. This lesson organizes the picture: iterator categories from input to random-access and contiguous, why sort rejects a linked list, ranges algorithms taking the whole container and preventing begin/end mismatch, projections sorting by any member without a comparator lambda, the zip, enumerate, and chunk views, and the honesty boundary: what has actually reached your libraries and what still waits.",
    duration: "115 دقيقة",
    source: "https://en.cppreference.com/w/cpp/ranges",
    prerequisitesAr: [
      "حاويات STL وخوارزمياتها ولامبدا وعروض `filter/transform/take` من الوحدة الثانية.",
      "القوالب والمفاهيم بمدخلها، لأن فئات المكرّر مفاهيم (`concepts`) في `C++20`.",
    ],
    prerequisitesEn: [
      "STL containers, algorithms, lambdas, and the filter/transform/take views from unit two.",
      "Templates and concepts at entry level, because iterator categories are concepts in C++20.",
    ],
    objectivesAr: [
      "تصنيف المكرّرات: إدخال وأمامي وثنائي الاتجاه ووصول عشوائي ومتصل، وربط كل فئة بحاوياتها وعملياتها المضمونة.",
      "تفسير لماذا تطلب خوارزمية ما فئة بعينها، كرفض `sort` لقائمة مرتبطة وقبولها `vector`.",
      "استخدام خوارزميات `std::ranges` على الحاوية كلها مع إسقاط (`Projection`) بدل لامدا مقارنة متكررة.",
      "تركيب عروض `C++23`: `zip` و`enumerate` و`chunk`، مع وعي كسلها وعمر مصادرها.",
      "الحكم الصادق على نضج دعم المكتبات لميزات `C++20/23` والتحقق بمترجمك قبل الاعتماد.",
    ],
    objectivesEn: [
      "Classify iterators: input, forward, bidirectional, random-access, and contiguous, tying each category to its containers and guaranteed operations.",
      "Explain why an algorithm demands a specific category, as sort rejects a linked list and accepts a vector.",
      "Use std::ranges algorithms on the whole container with a projection instead of a repeated comparator lambda.",
      "Compose the C++23 views zip, enumerate, and chunk, aware of their laziness and source lifetimes.",
      "Judge library support maturity for C++20/23 features honestly and verify with your compiler before depending.",
    ],
    explanationAr: [
      "**المكرّر** (`Iterator`) تعميم المؤشر: كائن يشير إلى عنصر، يُفك بـ`*` ويتقدم بـ`++` ويُقارن بنهاية النطاق. لكن ليست كل المكرّرات سواء، و**فئاتها** (`Categories`) عقد عمليات مضمونة: مكرّر الإدخال (`Input`) يمر مرة واحدة كتيار قراءة، والأمامي (`Forward`) يمر مرات، وثنائي الاتجاه (`Bidirectional`) يرجع بـ`--` كمكرّرات `list` و`map`، والوصول العشوائي (`Random Access`) يقفز بأي مسافة ويطرح مكرّرين كـ`vector` و`deque`، والمتصل (`Contiguous`) يضمن عناصر متجاورة في الذاكرة كـ`vector` و`array` و`string` فيصلح تمريره لواجهات `C`. في `C++20` صارت الفئات مفاهيم (`std::forward_iterator` وأخواتها) فيتحقق المترجم من العقد ويرفض برسالة تسمّي الشرط الناقص.",
      "لهذا تطلب الخوارزميات فئات بعينها: `std::sort` يحتاج قفزًا وطرحًا فلا يعمل على `list`، وللقائمة فرزها العضو `list::sort` المصمم لعقدها. و`std::advance` على مكرّر أمامي يمشي خطوة خطوة بكلفة خطية بينما يقفز على العشوائي بثبات — الفئة ليست تصنيفًا نظريًا بل وعد كلفة. خوارزميات **`std::ranges`** في `C++20` تأخذ النطاق كله (`std::ranges::sort(cls)`) فتستحيل غلطة بداية من حاوية ونهاية من أخرى، وتعيد معلومات أغنى، وتقبل **إسقاطًا** (`Projection`): دالة أو عضو يُطبَّق قبل المقارنة، فتفرز الطلاب بدرجاتهم بـ`&Student::score` دون لامدا مقارنة تكتبها كل مرة وتخطئ فيها مرة.",
      "عروض `C++20` عرفتها: `filter` و`transform` و`take` خطوط كسولة لا تحسب إلا عند المرور ولا تملك مصدرها. `C++23` أضاف عروضًا عملية: **`zip`** يمشي على نطاقين معًا عنصرًا بعنصر فينهي عادة الفهارس المتوازية، و**`enumerate`** يرفق كل عنصر برقمه فينهي عدّادًا يدويًا منفصلًا، و**`chunk`** يقسم النطاق قطعًا متساوية لمعالجة دفعات، و`slide` نوافذ منزلقة. كلها كسولة وبنفس تحذير العمر: العرض وصفة تشير إلى مصدر يجب أن يبقى حيًا ثابتًا طوال المرور، وتجسيد الناتج في حاوية واجب حين يعيش أطول من مصدره أو يُقرأ مرات. وخوارزميات نطاقات جديدة كـ`ranges::fold_left` و`ranges::contains` تختصر حلقات يدوية متكررة.",
      "حد الصدق في الدعم: المعيار ينشر والمكتبات تلحق بفارق سنوات أحيانًا. `ranges` الأساسية وعروض `C++20` ناضجة في المترجمات الثلاثة الكبرى، وعروض `C++23` كـ`zip` و`enumerate` وصلت مكتبات حديثة وتغيب عن أقدم، و`std::print` يحتاج مكتبة أحدث من `std::format` نفسه. القاعدة المهنية: تحقق بمترجمك ومكتبتك الفعليين ببرنامج صغير قبل اعتماد ميزة في مشروع إنتاجي، وثبّت إصدار المعيار في `CMake` (`CMAKE_CXX_STANDARD`) حتى لا يبني زميلك بمعيار ويبني خادم CI بآخر. الميزة الموجودة في مقال ليست بالضرورة موجودة في سلسلة أدواتك.",
    ],
    explanationEn: [
      "An **iterator** generalizes the pointer: an object pointing at an element, dereferenced with *, advanced with ++, compared against the range end. But not all iterators are equal, and their **categories** are contracts of guaranteed operations: input iterators pass once like a read stream, forward pass repeatedly, bidirectional step back with -- like list and map iterators, random-access jump any distance and subtract like vector and deque, and contiguous guarantee adjacent elements in memory like vector, array, and string, fit to pass to C interfaces. In C++20 the categories became concepts (std::forward_iterator and siblings), so the compiler checks the contract and rejects with a message naming the missing requirement.",
      "That is why algorithms demand specific categories: std::sort needs jumping and subtraction, so it does not work on list, which has its own member list::sort designed for its contract. And std::advance on a forward iterator walks step by step at linear cost while jumping in constant time on random-access—the category is not theoretical classification but a cost promise. The **std::ranges** algorithms in C++20 take the whole range (std::ranges::sort(cls)), making the begin-from-one-container, end-from-another mistake impossible, return richer information, and accept a **projection**: a function or member applied before comparison, so you sort students by score with &Student::score and no comparator lambda rewritten every time and fumbled once.",
      "You know the C++20 views: filter, transform, and take are lazy pipelines computing only on traversal and owning nothing. C++23 added practical views: **zip** walks two ranges together element by element, ending the parallel-index habit; **enumerate** attaches each element's index, ending the separate manual counter; **chunk** splits a range into equal pieces for batch processing; slide gives sliding windows. All are lazy with the same lifetime warning: a view is a recipe pointing at a source that must stay alive and stable throughout traversal, and materializing into a container is mandatory when the result outlives its source or is read repeatedly. New ranges algorithms such as ranges::fold_left and ranges::contains shorten repeated hand loops.",
      "The honesty boundary on support: the standard publishes and libraries catch up, sometimes years apart. Core ranges and C++20 views are mature in the three major compilers; C++23 views like zip and enumerate have reached recent libraries and are absent from older ones; std::print needs a newer library than std::format itself. The professional rule: verify with your actual compiler and library in a small program before depending on a feature in a production project, and pin the standard version in CMake (CMAKE_CXX_STANDARD) so a teammate does not build with one standard and the CI server with another. A feature existing in an article does not mean it exists in your toolchain.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — فرز بإسقاط وترقيم وzip",
          en: "Start here: an easy example first—projection sort, enumerate, and zip",
        },
        paragraphs: {
          ar: [
            "شغّل المثال بـ `g++ -std=c++23 ranges.cpp -o ranges && ./ranges`. لاحظ غياب ثلاث عادات قديمة: لا `begin/end` مكررة، ولا لامدا مقارنة للفرز بالدرجة، ولا عدّاد يدوي للترقيم، ولا فهرس متوازٍ لأسماء ونقاطها. غيّر ترتيب الفرز بإزالة `std::greater{}` ولاحظ الانقلاب، ثم بدّل الإسقاط إلى `&Student::name` وافرز أبجديًا بسطر واحد. إن رفض مترجمك `zip` أو `enumerate` فهذه بذاتها نتيجة الدرس: مكتبتك أقدم من الميزة، وحدّث أو اكتب البديل بوعي.",
          ],
          en: [
            "Run the example with g++ -std=c++23 ranges.cpp -o ranges && ./ranges. Notice three old habits gone: no repeated begin/end, no comparator lambda for sorting by score, no manual counter for numbering, no parallel index for names and points. Remove std::greater{} and watch the order flip, then switch the projection to &Student::name and sort alphabetically in one line. If your compiler rejects zip or enumerate, that itself is the lesson's result: your library is older than the feature—upgrade or write the fallback deliberately.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <algorithm>
#include <format>
#include <iostream>
#include <ranges>
#include <string>
#include <vector>
struct Student { std::string name; int score; };
int main() {
  std::vector<Student> cls{{"sara", 90}, {"nour", 55},
                           {"sanad", 75}, {"omar", 95}};
  std::ranges::sort(cls, std::greater{}, &Student::score);
  for (auto [i, s] : std::views::enumerate(cls))
    std::cout << std::format("{}. {} {}\\n", i + 1, s.name, s.score);
  std::vector<std::string> names{"a", "b", "c"};
  std::vector<int> pts{10, 20, 30};
  for (auto [n, p] : std::views::zip(names, pts))
    std::cout << n << '=' << p << ' ';
  std::cout << '\\n';
  auto it = std::ranges::find(cls, 75, &Student::score);
  std::cout << "found: " << it->name << '\\n';
}`,
          explanation: {
            ar: "شرح سطرًا سطرًا: (1-6) الترويسات: خوارزميات وتنسيق وإخراج ونطاقات ونصوص وحاوية. (7) طالب باسم ودرجة. (9-10) أربعة طلاب في `vector`. (11) فرز نطاقات على الحاوية كلها تنازليًا بإسقاط الدرجة، بلا `begin/end` وبلا لامدا مقارنة. (12-13) `enumerate` يرفق رقمًا بكل طالب فلا عدّاد يدوي، و`std::format` يبني سطرًا منسقًا بأمان نوعي. (14-17) `zip` يمشي على الأسماء والنقاط معًا عنصرًا بعنصر فلا فهرس متوازٍ يخطئ حدوده. (19-20) بحث نطاقات بإسقاط الدرجة يعيد مكرّر الطالب صاحب 75 مباشرة.",
            en: "Line by line: (1-6) headers for algorithms, formatting, output, ranges, strings, and the container. (7) a student with name and score. (9-10) four students in a vector. (11) a ranges sort over the whole container, descending, projecting the score—no begin/end, no comparator lambda. (12-13) enumerate attaches an index to each student so no manual counter, and std::format builds a type-safe formatted line. (14-17) zip walks names and points together element by element, so no parallel index to overrun. (19-20) a ranges find projecting the score returns the iterator of the student with 75 directly.",
          },
          expectedOutput:
            "1. omar 95\n2. sara 90\n3. sanad 75\n4. nour 55\na=10 b=20 c=30 \nfound: sanad",
        },
      },
      {
        title: {
          ar: "الداخل: الفئات عقود كلفة والمفاهيم تحرسها",
          en: "Inside: categories are cost contracts and concepts guard them",
        },
        paragraphs: {
          ar: [
            "حين ترفض خوارزمية مكرّرك فهي تحميك من كلفة خفية: فرز قائمة مرتبطة بخوارزمية وصول عشوائي كان سيمشي خطوات خطية في كل قفزة فينهار التعقيد بصمت. المفاهيم في `C++20` تجعل الرفض رسالة تسمّي الشرط: جرّب `std::ranges::sort` على `std::list` واقرأ أول سطر خطأ فقط كما تعلمت في درس القوالب، ثم استخدم `list::sort` العضو. وحين تكتب خوارزمية قالبية بنفسك، قيّدها بأضعف فئة تكفيها (`std::forward_iterator` مثلًا) فتعمل على حاويات أكثر وتوثق عقدها في توقيعها.",
            "الإسقاط يطبق على كل عنصر قبل المقارنة أو البحث، وهو أرخص من لامدا تستخرج العضو يدويًا وأوضح نية. ويعمل مع خوارزميات كثيرة: `ranges::max_element` بأكبر درجة، و`ranges::count_if` يبقى للمحمولات. وانتبه أن خوارزميات النطاقات على نطاق مؤقت قد تعيد مكرّرًا معلّقًا يحرسه نوع `dangling` فيمنعك المترجم من استعماله — حماية عمر جديدة لم تكن في خوارزميات `begin/end`.",
          ],
          en: [
            "When an algorithm rejects your iterator it protects you from hidden cost: sorting a linked list with a random-access algorithm would walk linearly on every jump, collapsing complexity silently. Concepts in C++20 make the rejection a message naming the requirement: try std::ranges::sort on a std::list, read only the first error line as you learned in the templates lesson, then use the member list::sort. When writing your own template algorithm, constrain it with the weakest sufficient category (std::forward_iterator, say) so it works on more containers and documents its contract in its signature.",
            "A projection applies to each element before comparison or search, cheaper than a lambda extracting the member by hand and clearer in intent. It works across many algorithms: ranges::max_element by highest score, while ranges::count_if remains for predicates. Note that ranges algorithms on a temporary range may return a dangling iterator guarded by the dangling type, stopping you from using it—new lifetime protection the begin/end algorithms never had.",
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: العرض لا يملك مصدره أبدًا",
            en: "Note: a view never owns its source",
          },
          body: {
            ar: "`zip` و`enumerate` وكل عرض وصفة تشير إلى مصدرها؛ موت المصدر أو تغيير حجمه أثناء المرور يبطل العرض. جسّد في حاوية حين يجب أن يعيش الناتج مستقلًا.",
            en: "zip, enumerate, and every view is a recipe pointing at its source; the source dying or changing size during traversal invalidates the view. Materialize into a container when the result must live independently.",
          },
        },
      },
      {
        title: {
          ar: "جدول قرار: أي فئة مكرّر وأي أداة نطاقات؟",
          en: "Decision table: which iterator category and which ranges tool?",
        },
        paragraphs: {
          ar: [
            "اختر الحاوية بفئة مكرّرها وكلفة عملياتها معًا، واختر أداة النطاقات بأقل شيفرة يدوية تحقق النية بوضوح.",
          ],
          en: [
            "Choose the container by its iterator category and operation costs together, and the ranges tool by the least hand-written code expressing the intent clearly.",
          ],
        },
        table: {
          title: {
            ar: "فئات المكرّر وأدوات النطاقات",
            en: "Iterator categories and ranges tools",
          },
          headers: {
            ar: ["الحاجة", "الفئة أو الأداة", "المثال والكلفة"],
            en: ["Need", "Category or tool", "Example and cost"],
          },
          rows: [
            {
              cellsAr: [
                "فرز وقفز وطرح مكرّرات",
                "وصول عشوائي",
                "`vector` و`deque`؛ قفزة بثبات",
              ],
              cellsEn: [
                "Sorting, jumping, subtracting iterators",
                "Random access",
                "vector and deque; constant-time jump",
              ],
            },
            {
              cellsAr: [
                "إدخال وحذف وسطي بمكرّر ثابت ومرور عكسي",
                "ثنائي الاتجاه",
                "`list` و`map`؛ تقدم خطوة بخطوة",
              ],
              cellsEn: [
                "Middle insert/erase with stable iterators and reverse traversal",
                "Bidirectional",
                "list and map; step-by-step advance",
              ],
            },
            {
              cellsAr: [
                "تمرير لواجهة C أو `span`",
                "متصل",
                "`vector` و`array` و`string`؛ تجاور مضمون",
              ],
              cellsEn: [
                "Passing to a C interface or span",
                "Contiguous",
                "vector, array, string; guaranteed adjacency",
              ],
            },
            {
              cellsAr: [
                "فرز أو بحث بعضو دون لامدا مقارنة",
                "خوارزمية نطاقات + إسقاط",
                "`ranges::sort(cls, {}, &Student::score)`",
              ],
              cellsEn: [
                "Sorting or searching by a member with no comparator lambda",
                "Ranges algorithm + projection",
                "ranges::sort(cls, {}, &Student::score)",
              ],
            },
            {
              cellsAr: [
                "مشي متوازٍ أو ترقيم أو دفعات",
                "عروض `C++23`",
                "`zip` و`enumerate` و`chunk`؛ كسولة بلا نسخ",
              ],
              cellsEn: [
                "Parallel walk, numbering, or batches",
                "C++23 views",
                "zip, enumerate, chunk; lazy, no copies",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فرض خوارزمية وصول عشوائي على قائمة مرتبطة",
          en: "Forcing a random-access algorithm on a linked list",
        },
        body: {
          ar: "`sort` على `list` مرفوض لسبب كلفة لا عناد؛ استخدم `list::sort` العضو أو انقل البيانات إلى `vector` إن كان الفرز متكررًا.",
          en: "sort on list is rejected for cost, not stubbornness; use the member list::sort, or move the data to a vector if sorting is frequent.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "عرض يعيش أطول من مصدره أو يُمرَّر مرات مكلفًا",
          en: "A view outliving its source or traversed repeatedly at cost",
        },
        body: {
          ar: "العرض وصفة كسولة: كل مرور يعيد الحساب، وموت المصدر يبطله. جسّد الناتج في حاوية عند التكرار أو طول العمر.",
          en: "A view is a lazy recipe: every traversal recomputes, and source death invalidates it. Materialize the result when repeated or long-lived.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "اعتماد ميزة C++23 قبل التحقق من مكتبة سلسلة الأدوات",
          en: "Depending on a C++23 feature before verifying the toolchain library",
        },
        body: {
          ar: "ميزة في المعيار قد تغيب عن مكتبتك أو خادم CI فينكسر البناء عند النشر. برنامج تحقق صغير وتثبيت إصدار المعيار في `CMake` قبل الاعتماد.",
          en: "A standardized feature may be absent from your library or CI server, breaking the build at release. A small verification program and a pinned standard version in CMake before depending.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تقرير مبيعات بعروض C++23",
          en: "Exercise 1: a sales report with C++23 views",
        },
        prompt: {
          ar: "عندك أسماء منتجات ومبيعاتها في حاويتين متوازيتين. اطبع تقريرًا مرقّمًا بـ`zip` و`enumerate` معًا، ثم افرز نسخة من أزواج الاسم والمبيعات تنازليًا بإسقاط، دون أي فهرس يدوي في الحل كله.",
          en: "You have product names and their sales in two parallel containers. Print a numbered report with zip and enumerate together, then sort a copy of name-sales pairs descending by projection, with no manual index anywhere in the solution.",
        },
        requirements: {
          ar: [
            "لا متغير فهرس يدوي ولا `operator[]` في التقرير.",
            "الفرز بإسقاط على عضو المبيعات لا بلامدا مقارنة.",
            "إن غابت عروض `C++23` عن مكتبتك، وثّق البديل الذي استخدمته ولماذا.",
          ],
          en: [
            "No manual index variable and no operator[] in the report.",
            "Sorting by projection on the sales member, not a comparator lambda.",
            "If C++23 views are absent from your library, document the fallback you used and why.",
          ],
        },
        hint: {
          ar: "`enumerate(zip(names, sales))` يعطيك الرقم والزوج معًا في مرور واحد.",
          en: "enumerate(zip(names, sales)) gives you the index and the pair together in one traversal.",
        },
        solution: {
          language: "cpp",
          code: `#include <algorithm>
#include <format>
#include <iostream>
#include <ranges>
#include <string>
#include <utility>
#include <vector>
int main() {
  std::vector<std::string> names{"pen", "book", "bag"};
  std::vector<int> sales{120, 45, 80};
  for (auto [i, pair] : std::views::enumerate(
           std::views::zip(names, sales))) {
    auto [name, sold] = pair;
    std::cout << std::format("{}. {} sold {}\\n", i + 1, name, sold);
  }
  std::vector<std::pair<std::string, int>> ranked;
  for (auto [name, sold] : std::views::zip(names, sales))
    ranked.emplace_back(name, sold);
  std::ranges::sort(ranked, std::greater{},
                    &std::pair<std::string, int>::second);
  std::cout << "top: " << ranked.front().first << '\\n';
}`,
          explanation: {
            ar: "ترقيم ومشي متوازٍ بعرضين مركبين بلا فهرس، ثم تجسيد أزواج وفرزها تنازليًا بإسقاط العضو الثاني.",
            en: "Numbering and parallel walking with two composed views and no index, then materializing pairs and sorting them descending by projecting the second member.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: فئة المكرّر تحكم الخوارزمية",
          en: "Exercise 2: the iterator category governs the algorithm",
        },
        prompt: {
          ar: "خزّن الأعداد نفسها في `vector` و`list` و`forward_list`. افرز الأولى بخوارزمية نطاقات، والثانية بدالتها العضو، واشرح لماذا لا تصلح أيٌّ منهما للثالثة مباشرة وما بديلها العملي. وثّق فئة مكرّر كل حاوية بتعليق.",
          en: "Store the same numbers in a vector, a list, and a forward_list. Sort the first with a ranges algorithm, the second with its member function, and explain why neither suits the third directly and what its practical alternative is. Document each container's iterator category in a comment.",
        },
        requirements: {
          ar: [
            "المخرجات مرتبة تصاعديًا للحاويتين الأوليين.",
            "التعليقات تسمّي الفئات: وصول عشوائي/متصل، ثنائي الاتجاه، أمامي.",
            "البديل العملي للثالثة مبرر بكلفة لا بذوق.",
          ],
          en: [
            "Output sorted ascending for the first two containers.",
            "Comments name the categories: random-access/contiguous, bidirectional, forward.",
            "The practical alternative for the third is justified by cost, not taste.",
          ],
        },
        hint: {
          ar: "`forward_list` أمامية فقط: لا رجوع ولا قفز، فنقلها إلى `vector` للفرز ثم إعادتها غالبًا أرخص من فرز عقدي يدوي.",
          en: "forward_list is forward-only: no stepping back, no jumping, so moving it to a vector to sort and back is usually cheaper than a hand-written node sort.",
        },
        solution: {
          language: "cpp",
          code: `#include <algorithm>
#include <forward_list>
#include <iostream>
#include <list>
#include <ranges>
#include <vector>
int main() {
  // vector: وصول عشوائي ومتصل، فرز نطاقات مباشر.
  std::vector<int> v{5, 1, 4, 2, 3};
  std::ranges::sort(v);
  for (int x : v) std::cout << x << ' ';
  std::cout << '\\n';
  // list: ثنائي الاتجاه، فرزها العضو يعيد ربط العقد.
  std::list<int> l{5, 1, 4, 2, 3};
  l.sort();
  for (int x : l) std::cout << x << ' ';
  std::cout << '\\n';
  // forward_list: أمامي فقط، لا فرز عضو ولا قفز؛
  // النقل إلى vector أرخص عمليًا من فرز عقدي يدوي.
  std::forward_list<int> f{5, 1, 4, 2, 3};
  std::vector<int> tmp(f.begin(), f.end());
  std::ranges::sort(tmp);
  f.assign(tmp.begin(), tmp.end());
  for (int x : f) std::cout << x << ' ';
  std::cout << '\\n';
}`,
          explanation: {
            ar: "كل حاوية تُفرز بما يليق بفئة مكرّرها: نطاقات للعشوائي، وعضو لثنائي الاتجاه، ونقل مؤقت للأمامي فقط.",
            en: "Each container is sorted as its iterator category deserves: ranges for random-access, the member for bidirectional, and a temporary move for forward-only.",
          },
        },
      },
    ],
    takeawaysAr: [
      "فئة المكرّر عقد عمليات وكلفة: إدخال فأمامي فثنائي فعشوائي فمتصل.",
      "الخوارزمية تطلب فئة لتحميك من كلفة خفية، والمفاهيم تسمّي الشرط الناقص.",
      "خوارزميات `ranges` تأخذ الحاوية كلها والإسقاط يفرز بعضو بلا لامدا.",
      "`zip` و`enumerate` و`chunk` عروض `C++23` كسولة لا تملك مصادرها.",
      "تحقق من دعم مكتبتك فعليًا وثبّت إصدار المعيار قبل اعتماد أي ميزة.",
    ],
    takeawaysEn: [
      "An iterator category is an operations-and-cost contract: input, forward, bidirectional, random-access, contiguous.",
      "An algorithm demands a category to protect you from hidden cost, and concepts name the missing requirement.",
      "Ranges algorithms take the whole container, and a projection sorts by a member with no lambda.",
      "zip, enumerate, and chunk are lazy C++23 views owning nothing.",
      "Verify your library's actual support and pin the standard version before depending on any feature.",
    ],
    glossary: [
      {
        term: "Iterator Category",
        definition: {
          ar: "عقد عمليات مكرّر مضمونة وكلفتها: إدخال وأمامي وثنائي الاتجاه ووصول عشوائي ومتصل.",
          en: "The guaranteed-operations and cost contract of an iterator: input, forward, bidirectional, random-access, and contiguous.",
        },
      },
      {
        term: "Projection",
        definition: {
          ar: "دالة أو عضو يطبَّق على كل عنصر قبل مقارنة الخوارزمية أو بحثها، كالفرز بـ`&Student::score`.",
          en: "A function or member applied to each element before an algorithm's comparison or search, such as sorting by &Student::score.",
        },
      },
      {
        term: "Range / View",
        definition: {
          ar: "النطاق كل ما له بداية ونهاية، والعرض نطاق كسول رخيص لا يملك مصدره ويحسب عند المرور.",
          en: "A range is anything with a begin and end; a view is a cheap lazy range owning nothing and computing on traversal.",
        },
      },
      {
        term: "Contiguous Iterator",
        definition: {
          ar: "مكرّر وصول عشوائي عناصره متجاورة في الذاكرة كـ`vector`، فيصلح لواجهات `C` و`span`.",
          en: "A random-access iterator whose elements are adjacent in memory, like vector's, fit for C interfaces and span.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// cpp-iterators-ranges-cpp23-demo.cpp
// التشغيل: g++ -std=c++20 -Wall -Wextra demo.cpp -o demo && ./demo
#include <iostream>
#include <ranges>
#include <vector>

int main() {
  std::vector<int> nums{1, 2, 3, 4, 5, 6};
  // عروض كسولة: ترشيح ثم تحويل دون حاويات وسيطة
  auto evens_doubled = nums | std::views::filter([](int n) { return n % 2 == 0; })
                            | std::views::transform([](int n) { return n * 2; });
  std::cout << "evens doubled:";
  for (int n : evens_doubled) std::cout << " " << n;
  std::cout << "\\n";
  return 0;
}
// المخرج المتوقع:
// evens doubled: 4 8 12`,
    quiz: [
      {
        questionAr:
          "لماذا يرفض `std::ranges::sort` حاوية `std::list` بينما يقبل `std::vector`؟",
        questionEn:
          "Why does std::ranges::sort reject std::list while accepting std::vector?",
        optionsAr: [
          "لأن `list` أقدم من `C++20`",
          "لأن عناصر `list` لا تقبل المقارنة",
          "لأن الفرز يحتاج مكرّر وصول عشوائي يقفز ويطرح، ومكرّر `list` ثنائي الاتجاه فقط؛ وللقائمة فرزها العضو",
          "لأن `ranges` تعمل على الحاويات المتصلة فقط حصرًا",
        ],
        optionsEn: [
          "Because list predates C++20",
          "Because list elements cannot be compared",
          "Because sort needs a random-access iterator that jumps and subtracts, and list's iterator is only bidirectional; list has its own member sort",
          "Because ranges work exclusively on contiguous containers",
        ],
        answer: 2,
        explanationAr:
          "فئة المكرّر عقد كلفة: الفرز العام يقفز، والقائمة تمشي خطوة خطوة، ففرزها العضو يعيد ربط العقد بما يناسب عقدها.",
        explanationEn:
          "The iterator category is a cost contract: generic sort jumps, the list walks step by step, so its member sort relinks nodes as its contract suits.",
      },
      {
        questionAr:
          "تريد فرز طلاب بدرجاتهم تنازليًا بأقل شيفرة وأوضح نية. ما الصيغة الحديثة؟",
        questionEn:
          "You want students sorted by score descending with the least code and clearest intent. What is the modern form?",
        optionsAr: [
          "`std::sort` بلامدا مقارنة تستخرج الدرجة يدويًا",
          "حلقة فقاعية يدوية على الفهارس",
          "نسخ الدرجات وحدها وفرزها ثم إعادة ربط الأسماء",
          "`std::ranges::sort(cls, std::greater{}, &Student::score)` إسقاطًا على عضو الدرجة",
        ],
        optionsEn: [
          "std::sort with a comparator lambda extracting the score by hand",
          "A manual bubble loop over indexes",
          "Copying scores alone, sorting them, then reattaching names",
          "std::ranges::sort(cls, std::greater{}, &Student::score) projecting the score member",
        ],
        answer: 3,
        explanationAr:
          "الإسقاط يطبق العضو قبل المقارنة فيغني عن لامدا مقارنة متكررة وعرضة لخطأ الاتجاه.",
        explanationEn:
          "The projection applies the member before comparison, replacing a repeated, direction-error-prone comparator lambda.",
      },
      {
        questionAr:
          "عرض `zip` على حاويتين خزّنته ثم عدّلت حجم إحداهما ومررت عليه لاحقًا فانهار البرنامج. ما العلة؟",
        questionEn:
          "You stored a zip view over two containers, resized one of them, traversed later, and the program crashed. What is the flaw?",
        optionsAr: [
          "العرض لا يملك مصدره؛ تغيير حجم المصدر يبطل مكرّراته، وكان يجب تجسيد الناتج أو المرور قبل التعديل",
          "`zip` ينسخ مصدريه عند الإنشاء فلا علاقة للتعديل",
          "`zip` يحتاج ترتيب ذاكرة خاصًا",
          "الحاويتان يجب أن تكونا من النوع نفسه دائمًا",
        ],
        optionsEn: [
          "A view owns nothing; resizing the source invalidates its iterators, so the result should have been materialized or traversed before resizing",
          "zip copies its sources at creation, so resizing is unrelated",
          "zip needs a special memory ordering",
          "The two containers must always be the same type",
        ],
        answer: 0,
        explanationAr:
          "كل عرض وصفة تشير إلى مصدر حي ثابت؛ إعادة تخصيص المصدر تبطل الإشارة كما تبطل المكرّرات العادية.",
        explanationEn:
          "Every view is a recipe pointing at a live, stable source; reallocating the source invalidates the reference just as it invalidates ordinary iterators.",
      },
      {
        questionAr:
          "ميزة `C++23` تعمل على جهازك وتريد اعتمادها في مشروع يبنيه خادم CI بمكتبة أقدم. ما الخطوة المهنية قبل الدمج؟",
        questionEn:
          "A C++23 feature works on your machine and you want to depend on it in a project whose CI server builds with an older library. What is the professional step before merging?",
        optionsAr: [
          "الدمج فالمعيار نشر الميزة رسميًا",
          "التحقق ببرنامج صغير على سلسلة أدوات CI نفسها وتثبيت إصدار المعيار في `CMake`، أو بديل موثق حتى تتحدث المكتبة",
          "إخفاء الميزة خلف ماكرو دون اختبار",
          "طلب حذف خادم CI",
        ],
        optionsEn: [
          "Merge; the standard officially published the feature",
          "Verify with a small program on the CI toolchain itself and pin the standard version in CMake, or use a documented fallback until the library updates",
          "Hide the feature behind a macro without testing",
          "Ask to delete the CI server",
        ],
        answer: 1,
        explanationAr:
          "نشر المعيار لا يعني وصول الميزة مكتبتك؛ التحقق على سلسلة الأدوات الفعلية وتثبيت الإصدار يمنعان كسر بناء النشر.",
        explanationEn:
          "Standard publication does not mean the feature reached your library; verifying on the actual toolchain and pinning the version prevent a broken release build.",
      },
    ],
  },
  {
    slug: "cpp-why-cpp-ecosystem",
    titleAr:
      "لماذا C++ ومتى؟ نقاط القوة والضعف والنظام البيئي وقرار الاختيار الصادق",
    titleEn:
      "Why C++ and when? Strengths, weaknesses, the ecosystem, and the honest selection decision",
    summaryAr:
      "صفحة القرار التي يجب أن يملكها كل كورس لغة: لماذا توجد `C++` أصلًا، وأين تتفوق بلا منازع، وأين تخسر بصدق أمام `Rust` و`Go` و`Java` و`Python`، وما نظامها البيئي الفعلي من مترجمات وبناء وحزم ومكتبات وأدوات قياس وتصحيح، وكيف تتخذ قرار اختيارها لمشروع جديد بمعايير معلنة لا بحماس معسكر. من أنهى الكورس يستحق خريطة صادقة لمتى يستخدم ما تعلمه ومتى يختار غيره بلا شعور بالخيانة.",
    summaryEn:
      "The decision page every language course should own: why C++ exists at all, where it wins uncontested, where it honestly loses to Rust, Go, Java, and Python, what its actual ecosystem is across compilers, build, packages, libraries, profiling and debugging tools, and how to decide on it for a new project by declared criteria, not camp enthusiasm. Whoever finished the course deserves an honest map of when to use what they learned and when to choose something else without feeling like a traitor.",
    duration: "105 دقائق",
    source: "https://isocpp.org/get-started",
    prerequisitesAr: [
      "الكورس كله تقريبًا: النموذج الذهني والملكية والأداء والتزامن والبناء و`C++` الحديثة.",
      "مقارنة `Rust` في درس `C++` الحديثة والأمان، ستُبنى عليها هنا خريطة أوسع.",
    ],
    prerequisitesEn: [
      "Nearly the whole course: the mental model, ownership, performance, concurrency, builds, and modern C++.",
      "The Rust comparison in the modern C++ and safety lesson; a wider map is built on it here.",
    ],
    objectivesAr: [
      "سرد قصة `C++`: من صممها ومتى ولماذا، وكيف تطورت بمعايير ثلاثية إلى `C++20/23`.",
      "تحديد مجالات تفوقها: أنظمة ومحركات ألعاب ومتصفحات وتداول ومدمجة وبنية تحتية عالية الأداء.",
      "الاعتراف بضعفها الصادق: أمان ذاكرة غير افتراضي، وتعقيد لغة، وبناء وحزم أثقل من منافسيها.",
      "خريطة النظام البيئي: مترجمات و`CMake` وحزم ومكتبات كبرى وأدوات قياس وتصحيح ومعقّمات.",
      "اتخاذ قرار اختيار لغة لمشروع بمعايير معلنة: أداء وأمان وفريق ونظام بيئي وكلفة صيانة.",
    ],
    objectivesEn: [
      "Tell the C++ story: who designed it, when, and why, and how it evolved in three-year standards to C++20/23.",
      "Name its winning domains: systems, game engines, browsers, trading, embedded, and high-performance infrastructure.",
      "Admit its honest weaknesses: memory safety not by default, language complexity, and heavier builds and packaging than rivals.",
      "Map the ecosystem: compilers, CMake, package managers, major libraries, profiling, debugging, and sanitizer tools.",
      "Decide a language for a project by declared criteria: performance, safety, team, ecosystem, and maintenance cost.",
    ],
    explanationAr: [
      "وُلدت `C++` مطلع الثمانينيات بيد بيارن ستروستروب في مختبرات بل، من سؤال عملي: كيف نضيف تجريدات الأصناف إلى كفاءة `C` وقربها من العتاد دون دفع ثمن أداء؟ فجاء مبدأ التجريد بلا كلفة إضافية الذي بني عليه الكورس كله. توحّدت أول مرة `1998`، ثم قفزت `C++11` بالنقل والمؤشرات الذكية ولامبدا، و`C++17` و`C++20` بالمفاهيم والنطاقات والوحدات والكوروتينات، و`C++23` بـ`expected` وعروض جديدة، بمعايير كل ثلاث سنوات تديرها لجنة دولية. لغة عمرها أربعة عقود وما تزال تتطور هي في آن واحد أصلها وعبئها: شيفرة قديمة ضخمة تعمل بها، وطبقات تاريخية يجب أن تعرف أيها تتجنب.",
      "أين تتفوق بلا منازع؟ حيث الأداء الحتمي والتحكم بالذاكرة شرط لا رفاهية: محركات ألعاب، ومتصفحات، وأنظمة تشغيل وأدوات بنية تحتية، وتداول عالي التردد، وأنظمة مدمجة بذاكرة ضيقة، ومكتبات تعلم آلي ورسوميات تُستدعى من لغات أعلى. قوتها المركبة: تجريدات عالية المستوى تذوب وقت الترجمة، ومكتبة قياسية غنية، وتوافق مع مكتبات `C` وعتاد كل منصة تقريبًا، ولا جامع قمامة يوقف العالم. من يحتاج آخر قطرة أداء مع تجريد محترم لا يجد بديلًا أنضج، ولهذا تظل لغة الأنظمة الأولى في قطاعات كاملة رغم كل منافس جديد.",
      "وأين تخسر بصدق؟ أمان الذاكرة ليس افتراضيًا: السلوك غير المعرّف ممكن دائمًا، و`Rust` تمنع فئات كاملة منه وقت الترجمة فتتقدم حيث الأمان شرط تنظيمي أو شبكي مكشوف. تعقيد اللغة ضخم: قوالب ووراثة ونقل وترتيبات ذاكرة في لغة واحدة تعني منحنى تعلم أطول وأخطاء أعمق من `Go` البسيطة عمدًا. البناء والحزم أثقل: لا مدير حزم رسمي واحد كـ`cargo` أو `npm`، بل `vcpkg` و`Conan` و`CMake` بتعقيدها المعروف. وتطوير تطبيقات ويب أو أعمال سريعة أسرع إنتاجية في `Python` أو `Java` أو `TypeScript` بنظمها البيئية الجاهزة. الصدق هنا ليس ضعفًا تسويقيًا بل ما يجعل اختيارك حين تختارها مبررًا.",
      "نظامها البيئي عمليًا: مترجمات `GCC` و`Clang` و`MSVC`، وبناء `CMake` مع `Ninja` غالبًا، وحزم `vcpkg` و`Conan`، ومكتبات كبرى كـ`Boost` و`Qt` للواجهات و`absl` و`folly` من شركات كبرى، واختبار `Catch2` و`GoogleTest`، وقياس أداء `perf` على لينكس و`Instruments` على ماك و`VTune` من إنتل ورسوم لهب (`Flame Graphs`) لقراءة البقع الساخنة، وتصحيح `gdb` و`lldb`، ومعقّمات `ASan/UBSan/TSan` التي عرفتها. قرار الاختيار المهني يعلن معاييره: هل الأداء الحتمي شرط مقاس؟ هل الأمان الافتراضي مطلب تنظيمي؟ ما خبرة الفريق؟ ما مكتبات المجال الجاهزة؟ ما كلفة صيانة عشر سنوات؟ أجب كتابة قبل أول سطر، فاللغة قرار معماري لا ذوق شخصي.",
    ],
    explanationEn: [
      "C++ was born in the early 1980s at the hands of Bjarne Stroustrup at Bell Labs, from a practical question: how do we add class abstractions to C's efficiency and hardware closeness without paying a performance price? Hence the zero-overhead abstraction principle the whole course is built on. It was first standardized in 1998, then C++11 leapt with move semantics, smart pointers, and lambdas; C++17 and C++20 brought concepts, ranges, modules, and coroutines; C++23 brought expected and new views—standards every three years run by an international committee. A four-decade language still evolving is simultaneously its asset and its burden: a vast body of old code runs on it, and historical layers you must know which of to avoid.",
      "Where does it win uncontested? Where deterministic performance and memory control are a condition, not a luxury: game engines, browsers, operating systems and infrastructure tools, high-frequency trading, embedded systems with tight memory, and machine-learning and graphics libraries called from higher languages. Its compound strength: high-level abstractions dissolving at compile time, a rich standard library, compatibility with C libraries and nearly every platform's hardware, and no garbage collector stopping the world. Whoever needs the last drop of performance with respectable abstraction finds no maturer alternative, which is why it remains the first systems language across whole sectors despite every new rival.",
      "And where does it honestly lose? Memory safety is not the default: undefined behavior is always possible, and Rust prevents whole classes of it at compile time, advancing where safety is a regulatory or network-exposed requirement. The language's complexity is huge: templates, inheritance, move semantics, and memory orderings in one language mean a longer learning curve and deeper bugs than deliberately simple Go. Builds and packaging are heavier: no single official package manager like cargo or npm, but vcpkg, Conan, and CMake with its known complexity. And building web or business applications is more productive in Python, Java, or TypeScript with their ready ecosystems. Honesty here is not marketing weakness; it is what makes your choice, when you do choose it, justified.",
      "Its ecosystem in practice: GCC, Clang, and MSVC compilers; CMake builds, usually with Ninja; vcpkg and Conan packages; major libraries such as Boost, Qt for interfaces, and absl and folly from large companies; Catch2 and GoogleTest testing; perf on Linux, Instruments on Mac, and Intel VTune for profiling, with flame graphs for reading hot spots; gdb and lldb debugging; and the ASan/UBSan/TSan sanitizers you know. The professional selection decision declares its criteria: is deterministic performance a measured condition? Is default safety a regulatory demand? What is the team's experience? What domain libraries are ready? What is ten years of maintenance cost? Answer in writing before the first line, because language is an architectural decision, not personal taste.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — C++ الحديثة في برنامج صغير",
          en: "Start here: an easy example first—modern C++ in a small program",
        },
        paragraphs: {
          ar: [
            "شغّل المثال بـ `g++ -std=c++23 modern.cpp -o modern && ./modern`. في أسطر قليلة ترى وجه `C++` الحديثة الذي يبرر اختيارها اليوم: خطأ قيمة صريح في التوقيع بـ`expected` بدل استثناء أو رمز غامض، وعرض ذاكرة آمن الحدود بـ`span` بدل مؤشر وطول منفصلين، وتنسيق آمن النوع بـ`format`. غيّر المنفذ إلى قيمة صالحة أخرى ولاحظ أن معالجة الخطأ بقيت في التوقيع مرئية لكل مستدعٍ — هذه هي اللغة التي تعلمتها، لا `C` بامتداد ملف مختلف.",
          ],
          en: [
            "Run the example with g++ -std=c++23 modern.cpp -o modern && ./modern. In a few lines you see the modern C++ face justifying choosing it today: an explicit error value in the signature with expected instead of an exception or a vague code, a bounds-aware memory view with span instead of a separate pointer and length, and type-safe formatting with format. Change the port to another valid value and note error handling stayed visible in the signature to every caller—this is the language you learned, not C with a different file extension.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <expected>
#include <format>
#include <iostream>
#include <span>
#include <string>
std::expected<int, std::string> parsePort(int raw) {
  if (raw < 1 || raw > 65535)
    return std::unexpected("port out of range");
  return raw;
}
int sum(std::span<const int> xs) {
  int total = 0;
  for (int x : xs) total += x;
  return total;
}
int main() {
  auto ok = parsePort(8080);
  auto bad = parsePort(70000);
  std::cout << std::format("ok={} bad={}\\n", ok.value_or(-1),
                           bad ? "none" : bad.error());
  int arr[] = {1, 2, 3, 4};
  std::cout << "sum=" << sum(arr) << '\\n';
}`,
          explanation: {
            ar: "شرح سطرًا سطرًا: (1-5) الترويسات: قيمة خطأ وتنسيق وإخراج وعرض ذاكرة ونصوص. (6-10) دالة تحقق منفذ تعيد `expected`: إما منفذ صالح أو رسالة خطأ، والفشل جزء معلن من التوقيع. (11-15) جمع على `span` يعرف طوله بنفسه فلا مؤشر وطول منفصلان يختلفان. (17-20) استدعاءان صالح وفاشل يطبعان بتنسيق آمن النوع دون أكواد صيغة خطرة. (21-22) مصفوفة عادية تمر إلى `span` تلقائيًا فيحسب مجموعها بحدود معلومة.",
            en: "Line by line: (1-5) headers for error values, formatting, output, memory views, and strings. (6-10) a port-validation function returning expected: either a valid port or an error message, failure a declared part of the signature. (11-15) summation over a span that knows its own length, so no separate pointer and length to disagree. (17-20) a valid and a failing call printed with type-safe formatting, no dangerous format codes. (21-22) a plain array passes to span automatically and sums with known bounds.",
          },
          expectedOutput: "ok=8080 bad=port out of range\nsum=10",
        },
      },
      {
        title: {
          ar: "الداخل: أين تعيش C++ فعليًا في الصناعة",
          en: "Inside: where C++ actually lives in industry",
        },
        paragraphs: {
          ar: [
            "خريطة الاستخدام الحقيقية: محركات ألعاب (`Unreal`) وأدواتها، ومتصفحات (`Chrome` و`Firefox` أجزاء جوهرية)، وقواعد بيانات وبنية تحتية كبرى، وتداول مالي منخفض التأخير، وأنظمة مدمجة وسيارات وطيران بمعايير سلامة صارمة وأساليب مقيدة من اللغة، ومكتبات أداء تُستدعى من `Python` وغيرها فتكون `C++` محركها الخفي. في المقابل تتراجع حيث الإنتاجية والأمان الافتراضي أهم من آخر قطرة أداء: خدمات ويب جديدة، وأدوات داخلية، وبرمجيات أعمال. معرفة الخريطة توجه تعلمك التالي: من يستهدف الألعاب يتعلم محركًا، ومن يستهدف الأنظمة يتعلم شبكات وأنظمة تشغيل بعمق، ومن يستهدف المدمجة يتعلم عتادًا وقيودًا لحظية.",
            "سوق العمل يتبع الخريطة: وظائف `C++` أقل عددًا من وظائف الويب لكنها أعمق تخصصًا وأصعب استبدالًا، وغالبًا في شركات منتج طويل العمر. مهارتك التمييزية ليست صياغة اللغة بل ما بناه الكورس: ملكية واضحة، وقياس قبل تحسين، وتزامن مثبت، وبناء قابل للتكرار — هذه تنتقل معك لأي لغة أنظمة أخرى إن اخترتها لاحقًا.",
          ],
          en: [
            "The real usage map: game engines (Unreal) and their tools, browsers (core parts of Chrome and Firefox), databases and large infrastructure, low-latency financial trading, embedded, automotive, and aviation systems under strict safety standards and restricted language subsets, and performance libraries called from Python and others with C++ as their hidden engine. Conversely it recedes where productivity and default safety matter more than the last drop of performance: new web services, internal tools, business software. Knowing the map directs your next learning: games aspirants learn an engine, systems aspirants learn networking and operating systems deeply, embedded aspirants learn hardware and real-time constraints.",
            "The job market follows the map: C++ roles are fewer than web roles but deeper in specialization and harder to replace, usually in long-lived product companies. Your distinguishing skill is not the language's syntax but what the course built: clear ownership, measuring before optimizing, proven concurrency, reproducible builds—these travel with you to any other systems language you later choose.",
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: لا لغة تفوز بكل المعايير معًا",
            en: "Note: no language wins every criterion at once",
          },
          body: {
            ar: "كل لغة مقايضة معلنة: أداء مقابل أمان افتراضي، وبساطة مقابل تعبير، ونظام بيئي مقابل تحكم. من يعدك بلغة بلا مقايضة يبيعك شعارًا لا هندسة.",
            en: "Every language is a declared trade-off: performance against default safety, simplicity against expression, ecosystem against control. Whoever promises a language with no trade-off is selling a slogan, not engineering.",
          },
        },
      },
      {
        title: {
          ar: "جدول قرار: متى C++ ومتى غيرها؟",
          en: "Decision table: when C++ and when something else?",
        },
        paragraphs: {
          ar: [
            "طبّق الجدول على مشروعك بمعايير مكتوبة قبل الحماس: الأداء المقاس، والأمان المطلوب، والفريق، والمكتبات، وعمر الصيانة.",
          ],
          en: [
            "Apply the table to your project with written criteria before enthusiasm: measured performance, required safety, the team, libraries, and maintenance lifetime.",
          ],
        },
        table: {
          title: {
            ar: "اختيار لغة الأنظمة والتطبيقات",
            en: "Choosing a systems or application language",
          },
          headers: {
            ar: ["الحالة", "الاختيار الأرجح", "السبب المعلن"],
            en: ["Situation", "Likeliest choice", "Declared reason"],
          },
          rows: [
            {
              cellsAr: [
                "محرك لعبة أو تداول أو مدمجة بذاكرة ضيقة",
                "`C++`",
                "أداء حتمي وتحكم ذاكرة ونظام بيئي ناضج للمجال",
              ],
              cellsEn: [
                "Game engine, trading, or tight-memory embedded",
                "C++",
                "Deterministic performance, memory control, mature domain ecosystem",
              ],
            },
            {
              cellsAr: [
                "خدمة شبكية جديدة والأمان الافتراضي شرط",
                "`Rust`",
                "أمان ذاكرة وقت ترجمة بلا جامع قمامة",
              ],
              cellsEn: [
                "A new network service where default safety is a condition",
                "Rust",
                "Compile-time memory safety with no garbage collector",
              ],
            },
            {
              cellsAr: [
                "خدمات خلفية سريعة البناء وفريق كبير متنوع",
                "`Go` أو `Java`",
                "بساطة وتزامن مدمج ونظام بيئي خدمات ناضج",
              ],
              cellsEn: [
                "Fast-to-build backend services with a large varied team",
                "Go or Java",
                "Simplicity, built-in concurrency, mature services ecosystem",
              ],
            },
            {
              cellsAr: [
                "تحليل بيانات وأتمتة ونماذج أولية سريعة",
                "`Python`",
                "إنتاجية ومكتبات مجال جاهزة، والأداء عند الحاجة بمكتبات أصلية",
              ],
              cellsEn: [
                "Data analysis, automation, fast prototypes",
                "Python",
                "Productivity and ready domain libraries, performance via native libraries when needed",
              ],
            },
            {
              cellsAr: [
                "شيفرة `C++` قائمة ضخمة تعمل وتدر دخلًا",
                "البقاء على `C++` وتحديثها تدريجيًا",
                "كلفة إعادة الكتابة ومخاطرها تفوق مكسب أي لغة جديدة غالبًا",
              ],
              cellsEn: [
                "A huge existing C++ codebase that works and earns",
                "Stay on C++ and modernize gradually",
                "Rewrite cost and risk usually outweigh any new language's gain",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "اختيار C++ لمشروع ويب سريع بحجة الأداء غير المقاس",
          en: "Choosing C++ for a fast web project citing unmeasured performance",
        },
        body: {
          ar: "أداء لا تحتاجه بقياس يكلفك إنتاجية وأمانًا افتراضيًا. أثبت حاجة الأداء برقم قبل دفع ثمنها تعقيدًا.",
          en: "Performance you do not measurably need costs you productivity and default safety. Prove the performance need with a number before paying its complexity price.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "كتابة C بامتداد .cpp وتسميتها C++ حديثة",
          en: "Writing C with a .cpp extension and calling it modern C++",
        },
        body: {
          ar: "مؤشرات خام و`new/delete` يدوي ومصفوفات `C` تتخلى عن أمان الملكية والحاويات. الحديثة ملكية معلنة وحاويات ومعقّمات وتحذيرات صارمة.",
          en: "Raw pointers, manual new/delete, and C arrays surrender ownership and container safety. Modern means declared ownership, containers, sanitizers, and strict warnings.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "تجاهل المعقّمات والتحذيرات لأن البرنامج يعمل",
          en: "Ignoring sanitizers and warnings because the program works",
        },
        body: {
          ar: "في لغة بلا أمان افتراضي، المعقّمات والتحذيرات الصارمة ومراجعة الملكية هي شبكة الأمان التي تبنيها بنفسك؛ إسكاتها يفتح ثغرات صامتة.",
          en: "In a language without default safety, sanitizers, strict warnings, and ownership review are the safety net you build yourself; silencing them opens silent vulnerabilities.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: وثيقة قرار لغة لمشروع حقيقي",
          en: "Exercise 1: a language decision document for a real project",
        },
        prompt: {
          ar: "اختر مشروعًا تنوي بناءه فعلًا واكتب وثيقة قرار من صفحة: المشروع وقيوده، وخمسة معايير معلنة بأوزان، وتقييم `C++` وبديلين على الأقل لكل معيار، وقرار نهائي ومخاطره وخطة تخفيفها. لا قرار بلا معايير مكتوبة قبل التقييم.",
          en: "Choose a project you genuinely intend to build and write a one-page decision document: the project and its constraints, five declared weighted criteria, scoring C++ and at least two alternatives on each, a final decision with its risks and mitigation plan. No decision without criteria written before scoring.",
        },
        requirements: {
          ar: [
            "المعايير تشمل أداء مقاسًا وأمانًا وفريقًا ومكتبات وكلفة صيانة.",
            "كل درجة تقييم مبررة بجملة دليل لا بانطباع.",
            "القرار يذكر ما الذي لو تغيّر لانقلب الاختيار.",
          ],
          en: [
            "Criteria include measured performance, safety, team, libraries, and maintenance cost.",
            "Every score is justified by an evidence sentence, not an impression.",
            "The decision states what change would flip the choice.",
          ],
        },
        hint: {
          ar: "استخدم جدول قرار الدرس قالبًا وبدّل الحالات بحالة مشروعك؛ الصدق في ضعف اختيارك جزء من جودة الوثيقة.",
          en: "Use the lesson decision table as a template and replace its situations with your project's; honesty about your choice's weakness is part of the document's quality.",
        },
        solution: {
          language: "cpp",
          code: `// نموذج هيكل وثيقة القرار (نص توثيقي لا شيفرة تشغيل):
// المشروع: محرك محاكاة فيزياء لمتصفح ومدمجة لاحقًا.
// المعايير والأوزان: أداء حتمي 30، أمان 20، فريق 20،
//   مكتبات مجال 15، صيانة عشر سنوات 15.
// C++: أداء كامل ومكتبات ناضجة، أمان يحتاج معقّمات
//   ومراجعة ملكية صارمة، فريق يعرفها.
// Rust: أمان افتراضي أقوى، مكتبات محاكاة أضيق،
//   فريق بلا خبرة بها ومنحنى تعلم أطول.
// القرار: C++ حديثة بمعقّمات في CI وتحذيرات صارمة.
// ينقلب القرار لو صار الأمان شرطًا تنظيميًا ملزمًا.`,
          explanation: {
            ar: "هيكل وثيقة بمعايير موزونة وتقييم مبرر وقرار وشرط انقلاب؛ املأه بمشروعك وأدلتك أنت.",
            en: "A document skeleton with weighted criteria, justified scoring, a decision, and a flip condition; fill it with your project and your evidence.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: خريطة نظام بيئي لمشروعك",
          en: "Exercise 2: an ecosystem map for your project",
        },
        prompt: {
          ar: "لمشروع `C++` اخترته في التمرين الأول أو مشروع تدريبي، ارسم خريطة نظامه البيئي كاملة: مترجم وإصدار معيار، وبناء، ومدير حزم، ومكتبتان على الأقل بإصدارات مثبتة، واختبار، ومعقّمات، وأداة قياس أداء، وأداة تصحيح. تحقق أن كل عنصر موجود فعلًا على جهازك أو خادم CI بأمر إصدار موثق.",
          en: "For the C++ project you chose in exercise one, or a training project, draw its complete ecosystem map: compiler and standard version, build system, package manager, at least two libraries with pinned versions, testing, sanitizers, a profiling tool, and a debugger. Verify every element actually exists on your machine or CI server with a documented version command.",
        },
        requirements: {
          ar: [
            "كل عنصر بإصدار مثبت لا «الأحدث» الغامض.",
            "أمر تحقق واحد على الأقل منفذ وموثق ناتجه لكل طبقة.",
            "فجوة واحدة على الأقل معلنة صراحة وخطة سدها.",
          ],
          en: [
            "Every element with a pinned version, not a vague 'latest'.",
            "At least one verification command executed with documented output per layer.",
            "At least one explicitly declared gap with a plan to close it.",
          ],
        },
        hint: {
          ar: "ابدأ بـ `g++ --version` و`cmake --version` وبرنامج صغير يضمّن مكتبتيك؛ الخريطة التي لا تتحقق أوامرها أمنية لا خطة.",
          en: "Start with g++ --version, cmake --version, and a small program including your two libraries; a map whose commands are unverified is a wish, not a plan.",
        },
        solution: {
          language: "cpp",
          code: `// نموذج خريطة نظام بيئي موثقة (املأها بإصداراتك):
// مترجم: g++ --version  -> سجّل الناتج حرفيًا
// معيار: C++20 مثبت في CMake (CMAKE_CXX_STANDARD 20)
// بناء: CMake + Ninja، إصداران مثبتان في CI
// حزم: vcpkg ببيان vcpkg.json وإصدارات مقفلة
// مكتبات: fmt للتنسيق، Catch2 للاختبار (إصداران مثبتان)
// معقّمات: ASan+UBSan في بناء اختبار، TSan للمتزامن
// قياس: perf على لينكس أو Instruments على ماك
// تصحيح: gdb أو lldb مع بناء -O2 -g للقياس الواقعي
// فجوة معلنة: لا مدير حزم رسمي واحد؛ التخفيف قفل الإصدارات`,
          explanation: {
            ar: "خريطة طبقات كاملة بإصدارات مثبتة وأوامر تحقق وفجوة معلنة؛ قيمتها في التحقق الفعلي على سلسلة أدواتك.",
            en: "A complete layered map with pinned versions, verification commands, and a declared gap; its value is actual verification on your toolchain.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`C++` تجريد بلا كلفة منذ الثمانينيات، تتطور بمعايير ثلاثية إلى `C++20/23`.",
      "تتفوق حيث الأداء الحتمي والتحكم بالذاكرة شرط: ألعاب ومتصفحات وتداول ومدمجة.",
      "تخسر بصدق في الأمان الافتراضي والبساطة وسهولة الحزم أمام منافسيها.",
      "نظامها البيئي: مترجمات ثلاثة و`CMake` و`vcpkg/Conan` ومكتبات وأدوات قياس ومعقّمات.",
      "اختيار اللغة قرار معماري بمعايير معلنة مكتوبة، لا حماس معسكر ولا ذوق.",
    ],
    takeawaysEn: [
      "C++ is zero-overhead abstraction since the 1980s, evolving in three-year standards to C++20/23.",
      "It wins where deterministic performance and memory control are conditions: games, browsers, trading, embedded.",
      "It honestly loses on default safety, simplicity, and packaging ease to its rivals.",
      "Its ecosystem: three compilers, CMake, vcpkg/Conan, libraries, profiling tools, and sanitizers.",
      "Language selection is an architectural decision with declared written criteria, not camp enthusiasm or taste.",
    ],
    glossary: [
      {
        term: "Zero-Overhead Abstraction",
        definition: {
          ar: "مبدأ `C++`: ما لا تستخدمه لا تدفع ثمنه، وما تستخدمه لا تستطيع كتابته يدويًا بكفاءة أعلى جوهريًا.",
          en: "The C++ principle: what you do not use you do not pay for, and what you use you could not hand-write substantially more efficiently.",
        },
      },
      {
        term: "Ecosystem",
        definition: {
          ar: "مجموع مترجمات اللغة وبنائها وحزمها ومكتباتها وأدوات اختبارها وقياسها التي تحدد إنتاجيتها الفعلية.",
          en: "The sum of a language's compilers, build, packages, libraries, and testing and profiling tools determining its actual productivity.",
        },
      },
      {
        term: "Flame Graph",
        definition: {
          ar: "رسم لنتائج محلل أداء يعرض أكوام الاستدعاءات بعرض متناسب مع زمنها فيظهر البقع الساخنة بصريًا.",
          en: "A profiler-result visualization showing call stacks with width proportional to their time, making hot spots visible.",
        },
      },
      {
        term: "Sanitizers",
        definition: {
          ar: "أدوات بناء مجهّز تكشف وقت التشغيل أخطاء ذاكرة وسلوكًا غير معرّف وسباقات: `ASan` و`UBSan` و`TSan`.",
          en: "Instrumented-build tools detecting memory errors, undefined behavior, and races at runtime: ASan, UBSan, and TSan.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// cpp-why-cpp-ecosystem-demo.cpp
// التشغيل: g++ -std=c++20 -Wall -Wextra -O2 demo.cpp -o demo && ./demo
#include <chrono>
#include <iostream>
#include <numeric>
#include <vector>

int main() {
  std::vector<int> nums(1'000'000, 1);
  auto start = std::chrono::steady_clock::now();
  long long total = std::accumulate(nums.begin(), nums.end(), 0LL);
  auto end = std::chrono::steady_clock::now();
  auto ms = std::chrono::duration_cast<std::chrono::milliseconds>(end - start).count();
  std::cout << "sum of 1e6 ones=" << total << "\\n";
  std::cout << "elapsed ms (varies by machine): " << ms << "\\n";
  std::cout << "choose C++ when native speed and control matter most\\n";
  return 0;
}
// المخرج المتوقع (الزمن يتغير حسب الجهاز):
// sum of 1e6 ones=1000000
// elapsed ms (varies by machine): <رقم صغير>
// choose C++ when native speed and control matter most`,
    quiz: [
      {
        questionAr:
          "فريق يبني محرك لعبة بذاكرة ضيقة وأداء حتمي ومكتبات رسوميات ناضجة مطلوبة. أي اختيار تبرره المعايير المعلنة؟",
        questionEn:
          "A team builds a game engine with tight memory, deterministic performance, and mature graphics libraries required. Which choice do the declared criteria justify?",
        optionsAr: [
          "`C++`: أداء حتمي وتحكم ذاكرة ونظام بيئي ناضج لمجال الألعاب",
          "`Python` لإنتاجيتها العالية",
          "`Go` لبساطتها",
          "أي لغة فالأداء لا يهم في الألعاب",
        ],
        optionsEn: [
          "C++: deterministic performance, memory control, and a mature games ecosystem",
          "Python for its high productivity",
          "Go for its simplicity",
          "Any language; performance does not matter in games",
        ],
        answer: 0,
        explanationAr:
          "حيث الأداء الحتمي والتحكم بالذاكرة شرط مقاس تتفوق `C++` بنظامها البيئي الناضج للمجال.",
        explanationEn:
          "Where deterministic performance and memory control are measured conditions, C++ wins with its mature domain ecosystem.",
      },
      {
        questionAr:
          "خدمة شبكية جديدة مكشوفة للإنترنت والأمان الافتراضي شرط تنظيمي، ولا حاجة أداء قصوى مثبتة. ما الحكم الصادق؟",
        questionEn:
          "A new internet-exposed network service where default safety is a regulatory condition, with no proven extreme performance need. What is the honest verdict?",
        optionsAr: [
          "`C++` دائمًا فهي الأسرع",
          "لغة تجميع مباشرة",
          "`Rust` أرجح: أمان ذاكرة وقت ترجمة يمنع فئات كاملة من الثغرات التي تسمح بها `C++` افتراضيًا",
          "لا فرق بين اللغات في الأمان",
        ],
        optionsEn: [
          "Always C++, it is the fastest",
          "Direct assembly language",
          "Rust is likelier: compile-time memory safety preventing whole vulnerability classes C++ permits by default",
          "No difference between languages in safety",
        ],
        answer: 2,
        explanationAr:
          "حين الأمان الافتراضي شرط ولا أداء قصوى مثبت، تتقدم لغة تمنع أخطاء الذاكرة وقت الترجمة على لغة تطلب بناء شبكة الأمان بنفسك.",
        explanationEn:
          "When default safety is a condition and no extreme performance is proven, a language preventing memory errors at compile time beats one asking you to build the safety net yourself.",
      },
      {
        questionAr:
          "ما أضعف جوانب نظام `C++` البيئي مقارنة بمنافسيها الحديثين؟",
        questionEn:
          "What is the weakest side of the C++ ecosystem compared with its modern rivals?",
        optionsAr: [
          "غياب مترجمات ناضجة",
          "غياب مكتبات كبرى للمجالات",
          "لا أدوات قياس أداء أو تصحيح",
          "لا مدير حزم رسمي واحد كـ`cargo`، بل `vcpkg` و`Conan` و`CMake` بتعقيدها، فيثقل البناء والتوزيع",
        ],
        optionsEn: [
          "No mature compilers",
          "No major domain libraries",
          "No profiling or debugging tools",
          "No single official package manager like cargo, but vcpkg, Conan, and CMake with their complexity, weighing down builds and distribution",
        ],
        answer: 3,
        explanationAr:
          "المترجمات والمكتبات والأدوات ناضجة؛ الضعف الصادق في تجزؤ الحزم والبناء مقارنة بمدير رسمي واحد عند المنافسين.",
        explanationEn:
          "Compilers, libraries, and tools are mature; the honest weakness is fragmented packaging and builds versus rivals' single official manager.",
      },
      {
        questionAr:
          "شيفرة `C++` ضخمة تعمل وتدر دخلًا منذ سنوات، وفريق يقترح إعادة كتابتها كاملة بلغة أحدث حماسًا. ما الموقف المهني الأرجح؟",
        questionEn:
          "A huge C++ codebase has worked and earned for years, and a team proposes rewriting it entirely in a newer language out of enthusiasm. What is the likeliest professional stance?",
        optionsAr: [
          "إعادة كتابة فورية كاملة",
          "البقاء والتحديث التدريجي بمعقّمات وتحذيرات وملكية حديثة، فكلفة إعادة الكتابة ومخاطرها تفوق المكسب غالبًا ما لم تثبت معايير معلنة العكس",
          "تجميد الشيفرة وعدم لمسها أبدًا",
          "ترجمتها آليًا سطرًا بسطر",
        ],
        optionsEn: [
          "An immediate complete rewrite",
          "Stay and modernize gradually with sanitizers, warnings, and modern ownership; rewrite cost and risk usually outweigh the gain unless declared criteria prove otherwise",
          "Freeze the code and never touch it",
          "Machine-translate it line by line",
        ],
        answer: 1,
        explanationAr:
          "الشيفرة العاملة أصل مثبت؛ التحديث التدريجي يحصد أمان `C++` الحديثة دون مخاطرة إعادة كتابة كاملة غير مبررة بمعايير.",
        explanationEn:
          "Working code is a proven asset; gradual modernization harvests modern C++ safety without the risk of a complete rewrite unjustified by criteria.",
      },
    ],
  },
];
