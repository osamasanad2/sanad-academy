import type { CourseLesson } from "@/data/course-types";

export const cppUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "cpp-memory-performance",
    titleAr:
      "الذاكرة والأداء في `C++`: موضعية الذاكرة المخبئية، والتصميم الموجّه بالبيانات، وكلفة التخصيص، والقياس قبل التحسين",
    titleEn:
      "Memory and performance in C++: cache locality, data-oriented design, allocation cost, and profiling before optimizing",
    summaryAr:
      "تفتح الوحدة الثالثة من دورة `C++` باب الأنظمة والإنتاج، وأول دروسها هو الأداء بلا خرافات. المعالج الحديث لا ينتظر العمليات الحسابية غالبًا، بل ينتظر البيانات: خط ذاكرة مخبئية واحد بحجم أربعة وستين بايتًا يصل كاملًا عند كل وصول، فترتيب بياناتك في الذاكرة يقرر كم من ذلك الخط يُستخدم فعلًا وكم يُهدر. ندرس موضعية الذاكرة المخبئية زمنيًا ومكانيًا، ولماذا تتفوق المصفوفات المتصلة مثل `std::vector` على العقد المتناثرة في القوائم المرتبطة والأشجار المؤشرية، ومدخلًا إلى التصميم الموجّه بالبيانات حيث تُنظّم البنى حول نمط الوصول لا حول تشابه الكائنات. ثم كلفة التخصيص الديناميكي الخفية: كل `new` رحلة إلى مدير ذاكرة وقفل محتمل وتفتيت، وعلاجها بـ`reserve` والتخزين الصغير المدمج وإعادة استخدام المخازن. ونختم بقاعدة المهنة: قِس بالمحلّل قبل أن تحسّن، وابنِ معايير قياس صادقة تقاوم خداع المترجم والضجيج، لأن تحسينًا بلا قياس تخمين متنكر في زي هندسة.",
    summaryEn:
      "Unit three of the C++ course opens the systems and production door, and its first lesson is performance without myths. A modern processor rarely waits for arithmetic; it waits for data: one sixty-four-byte cache line arrives whole on every access, so how your data is laid out in memory decides how much of that line is actually used and how much is wasted. We study temporal and spatial cache locality, why contiguous arrays such as std::vector beat scattered nodes in linked lists and pointer trees, and an introduction to data-oriented design, where structures are organized around access patterns rather than object resemblance. Then the hidden cost of dynamic allocation: every new is a trip to a memory manager, a possible lock, and fragmentation, treated with reserve, small-buffer storage, and buffer reuse. We close with the profession's rule: profile before you optimize, and build honest benchmarks that resist compiler tricks and noise, because optimization without measurement is guessing dressed as engineering.",
    duration: "75 دقيقة",
    source: "https://en.cppreference.com/w/cpp/container/vector",
    prerequisitesAr: [
      "إتقان الحاويات الأساسية من الوحدتين السابقتين: `std::vector` و`std::string` و`std::unordered_map`، وفهم الفرق بين التخزين المتصل والتخزين بالعقد.",
      "فهم الملكية وعمر الكائنات: `RAII` والمؤشرات الذكية ودلالات النقل، لأن إعادة تنظيم البيانات تمسّ الملكية أولًا.",
      "قدرة على بناء برنامج بتحسينات المترجم (`-O2`) وتشغيله من الطرفية؛ قياس نسخة تصحيح بطيئة لا يعني شيئًا.",
    ],
    prerequisitesEn: [
      "Mastery of the basic containers from the earlier units: std::vector, std::string and std::unordered_map, and the difference between contiguous and node-based storage.",
      "Understanding of ownership and object lifetime: RAII, smart pointers and move semantics, because reorganizing data touches ownership first.",
      "Ability to build a program with compiler optimization (-O2) and run it from the terminal; timing a slow debug build means nothing.",
    ],
    objectivesAr: [
      "شرح كيف يجلب المعالج خطوط ذاكرة مخبئية كاملة، وحساب نسبة الهدر حين تلمس حقلًا صغيرًا في بنية كبيرة متناثرة.",
      "المقارنة العملية بين تخطيط مصفوفة البنى (`AoS`) وبنية المصفوفات (`SoA`) واختيار الأنسب لنمط وصول معين.",
      "تقدير كلفة التخصيص الديناميكي المتكرر وعلاجها بـ`reserve` وإعادة استخدام المخازن والتخزين الصغير المدمج.",
      "استخدام محلّل أداء (`Profiler`) لتحديد البقعة الساخنة الحقيقية قبل كتابة أي تحسين، وقراءة نسبه بوعي.",
      "بناء معيار قياس صادق: إحماء، وتكرار، ومنع حذف المترجم للعمل، والإبلاغ عن الوسيط والتشتت لا أفضل رقم.",
    ],
    objectivesEn: [
      "Explain how the processor fetches whole cache lines, and compute the waste when you touch a small field in a large scattered structure.",
      "Compare array-of-structures (AoS) and structure-of-arrays (SoA) layouts in practice, and choose the right one for a given access pattern.",
      "Estimate the cost of repeated dynamic allocation and treat it with reserve, buffer reuse and small-buffer storage.",
      "Use a profiler to find the real hot spot before writing any optimization, and read its percentages critically.",
      "Build an honest benchmark: warm-up, repetition, preventing the compiler from deleting the work, and reporting median and spread, not the best number.",
    ],
    explanationAr: [
      "الصورة الذهنية التي تحكم أداء `C++` الحديث ليست سرعة التعليمات بل رحلة البيانات. ذاكرة الوصول العشوائي أبطأ من المعالج بمئات الدورات، فتوجد بينهما طبقات ذاكرة مخبئية (`Cache`) صغيرة سريعة تُجلب إليها البيانات في خطوط (`Cache Lines`) بحجم أربعة وستين بايتًا عادة. حين تقرأ عددًا صحيحًا واحدًا من عنوان ما، يصل الخط كله؛ فإن كانت بياناتك التالية في الخط نفسه ربحت وصولات شبه مجانية، وإن كانت متناثرة في عناوين بعيدة دفعت رحلة ذاكرة كاملة مقابل كل قيمة صغيرة. لهذا **موضعية الذاكرة** — أن تكون البيانات المستخدمة معًا قريبة في الذاكرة والزمن — هي العملة الحقيقية للأداء، ولهذا تتفوق `std::vector` المتصلة على قائمة مرتبطة عقدها مبعثرة رغم تساوي التعقيد النظري للعبور في كليهما: العبور نفسه، لكن رحلات الذاكرة مختلفة جذريًا.",
      "من هنا يولد التصميم الموجّه بالبيانات (`Data-Oriented Design`): بدل تنظيم البنى كما تشبه الكائنات في العالم، نظّمها كما يلمسها برنامجك. المثال الكلاسيكي جسيمات محاكاة: مصفوفة بنى (`AoS`) فيها لكل جسيم موضع وسرعة ولون واسم، بينما حلقة التحديث تلمس الموضع والسرعة فقط، فتجرّ كل خط ذاكرة مخبئية ألوانًا وأسماء لا تحتاجها. بنية المصفوفات (`SoA`) تفصل كل حقل في مصفوفة متصلة خاصة، فتقرأ حلقة التحديث خطوطًا مليئة بالمواضع وحدها. ليست `SoA` أفضل دائمًا: إن كنت تلمس كل حقول كائن واحد معًا فـ`AoS` أنسب وأوضح. السؤال المهني ليس «أي تخطيط أسرع؟» بل «ما نمط وصولي الفعلي، وأي تخطيط يخدمه؟» والإجابة تُقاس ولا تُفترض، لأن المترجم والمعالج والبيانات الحقيقية شركاء في النتيجة.",
      "العدو الثاني الصامت هو التخصيص الديناميكي المتكرر. كل `new` أو نموّ حاوية بلا حجز مسبق رحلة إلى مدير ذاكرة عام يبحث عن كتلة مناسبة، وقد يقفل في بيئة متعددة الخيوط، ويفتّت الذاكرة مع الزمن، ويبعثر الكائنات فتضيع الموضعية. نموّ `std::vector` دون `reserve` يعيد التخصيص والنسخ مرات لوغاريتمية؛ حلقة تبني سلاسل مؤقتة لكل سجل تدفع تخصيصًا لكل سجل. العلاجات مملة وفعالة: احجز بـ`reserve` حين تعرف الحجم أو تقدّره، وأعد استخدام مخزن واحد عبر التكرارات بدل إنشائه داخل الحلقة، وفضّل التخزين الصغير المدمج (`Small Buffer Optimization`) الذي تفعله `std::string` عادة للسلاسل القصيرة فلا تخصّص أصلًا، وانقل بدل أن تنسخ. قاعدة عملية: التخصيص داخل حلقة ساخنة تهمة تحتاج تبريرًا وقياسًا، لا عادة بريئة.",
      "لكن كل ما سبق ينهار إن حسّنت بلا قياس. حدس المبرمجين في مواضع البطء سيئ تاريخيًا: البقعة الساخنة غالبًا دالة مكتبة أو تخصيص خفي أو وصول ذاكرة لا الحلقة التي حدّقت فيها. الترتيب المهني ثابت: شغّل محلّل أداء على حمل واقعي وبناء محسّن، واقرأ أين يذهب الوقت فعلًا، وعالج أكبر بقعة، ثم أعد القياس لإثبات أن العلاج عمل ولم ينقل البطء لمكان آخر. وحين تبني معيار قياس (`Benchmark`) فكن صادقًا مع نفسك: أحمِ الذاكرة المخبئية، وكرّر بما يكفي، وامنع المترجم من حذف حساب لا يستخدم نتيجته أحد، وقارن على البيانات والأحجام الحقيقية لا على مثال لعبة، وأبلغ الوسيط والتشتت. معيار يكذب أخطر من غياب المعيار، لأنه يمنح قرارًا خاطئًا ثقة زائفة.",
    ],
    explanationEn: [
      "The mental image governing modern C++ performance is not instruction speed but the journey of data. RAM is hundreds of cycles slower than the processor, so between them sit small fast cache layers into which data is fetched in lines, usually sixty-four bytes. When you read one integer from an address, the whole line arrives; if your next data sits in that same line you win nearly free accesses, and if it is scattered at distant addresses you pay a full memory trip for every small value. That is why **memory locality**—data used together being close in memory and in time—is the real currency of performance, and why a contiguous std::vector beats a linked list with scattered nodes despite equal theoretical traversal complexity: the traversal is the same, but the memory trips differ radically.",
      "From this is born data-oriented design: instead of organizing structures as objects resemble the world, organize them as your program touches them. The classic example is simulation particles: an array of structures (AoS) where each particle has position, velocity, color and name, while the update loop touches only position and velocity, dragging colors and names it does not need into every cache line. A structure of arrays (SoA) separates each field into its own contiguous array, so the update loop reads lines full of positions alone. SoA is not always better: if you touch all fields of one object together, AoS is more suitable and clearer. The professional question is not 'which layout is faster?' but 'what is my actual access pattern, and which layout serves it?'—and the answer is measured, not assumed, because compiler, processor and real data are partners in the result.",
      "The second silent enemy is repeated dynamic allocation. Every new, or container growth without prior reservation, is a trip to a general memory manager searching for a suitable block, possibly locking in a multithreaded environment, fragmenting memory over time, and scattering objects so locality dies. A std::vector growing without reserve reallocates and copies logarithmically many times; a loop building temporary strings per record pays an allocation per record. The treatments are boring and effective: reserve when you know or can estimate the size, reuse one buffer across iterations instead of creating it inside the loop, prefer the small-buffer optimization std::string typically applies to short strings so they never allocate, and move instead of copying. A practical rule: allocation inside a hot loop is an accusation needing justification and measurement, not an innocent habit.",
      "But all of this collapses if you optimize without measuring. Programmer intuition about where slowness lives is historically bad: the hot spot is often a library function, a hidden allocation, or a memory access, not the loop you stared at. The professional order is fixed: run a profiler on a realistic workload with an optimized build, read where time actually goes, treat the largest spot, then re-measure to prove the treatment worked and did not merely move the slowness elsewhere. And when you build a benchmark, be honest with yourself: warm the caches, repeat enough, stop the compiler from deleting a computation nobody uses, compare on real data and sizes not a toy example, and report median and spread. A lying benchmark is more dangerous than no benchmark, because it gives a wrong decision false confidence.",
    ],
    sections: [
      {
        title: {
          ar: "خط الذاكرة المخبئية بيدك: متصل مقابل متناثر",
          en: "The cache line in your hands: contiguous versus scattered",
        },
        paragraphs: {
          ar: [
            "جرّب بنفسك الفرق الذي تخفيه رموز التعقيد: اجمع مليون عدد صحيح في `std::vector` متصلة، ثم اجمع القيم نفسها عبر عقد قائمة مرتبطة خُصّصت واحدة واحدة. الحساب متطابق والتعقيد النظري متطابق، لكن زمن القائمة أضعاف غالبًا، لأن كل عقدة رحلة ذاكرة محتملة بينما المتجه يجلب ستة عشر عددًا في خط واحد. ولاحظ أثر ترتيب التخصيص: عقد خُصّصت متتالية قد تقع قريبة مصادفة فتبدو القائمة سريعة في تجربة صغيرة، ثم تنهار في إنتاج طويل العمر حيث تفتّتت الذاكرة وتداخلت تخصيصات أخرى. لهذا لا تثق بمعيار صغير نظيف يمثل نظامًا حيًا؛ الموضعية خاصية للبيانات وعمر العملية معًا.",
            "القاعدة التصميمية المستخرجة: ابدأ دائمًا بالحاوية المتصلة (`std::vector` غالبًا) حتى يثبت قياس أو متطلب حقيقي — إدراج وحذف وسطي متكرر بلا نقل، أو استقرار عناوين العناصر — أنك تحتاج غيرها. حتى الإدراج الوسطي في متجه، الذي يخيف المبتدئين بنقله العناصر، أسرع عمليًا من عقد متناثرة في أحجام كثيرة لأن النقل نفسه عملية ذاكرة متصلة سريعة جدًا. واسأل عن كل مؤشر في بنيتك: هل يشير إلى بيانات ستُلمس مع هذه؟ إن نعم فادمجها أو قرّبها؛ وإن كان مؤشرًا لبيانات باردة نادرًا ما تُلمس فإبعادها عن البنية الساخنة مكسب بحد ذاته، لأن كل بايت بارد في خط ساخن يطرد بايتًا مفيدًا.",
          ],
          en: [
            "Try yourself the difference complexity notation hides: sum a million integers in a contiguous std::vector, then sum the same values through linked-list nodes allocated one by one. The arithmetic is identical and the theoretical complexity identical, yet the list's time is often multiples, because each node is a potential memory trip while the vector fetches sixteen integers in one line. Notice the allocation-order effect: consecutively allocated nodes may happen to lie nearby, making the list look fast in a small experiment, then collapse in long-lived production where memory fragmented and other allocations interleaved. That is why you never trust a small clean benchmark representing a living system; locality is a property of the data and the process lifetime together.",
            "The design rule extracted: always start with the contiguous container (usually std::vector) until measurement or a real requirement—frequent middle insertion without moving, or stable element addresses—proves you need otherwise. Even middle insertion in a vector, which frightens beginners with its element moves, is practically faster than scattered nodes at many sizes because the move itself is a very fast contiguous memory operation. And ask of every pointer in your structure: does it point to data touched together with this? If yes, merge or move it close; if it points to cold rarely-touched data, removing it from the hot structure is itself a gain, because every cold byte in a hot line evicts a useful byte.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <cstdint>
#include <iostream>
#include <numeric>
#include <vector>

struct Node {
    std::int64_t value;
    Node* next;
};

int main() {
    const std::size_t n = 1'000'000;
    std::vector<std::int64_t> flat;
    flat.reserve(n);                       // one allocation, contiguous
    for (std::size_t i = 0; i < n; ++i) flat.push_back(i);

    Node* head = nullptr;                  // n allocations, scattered
    for (std::size_t i = n; i-- > 0;) head = new Node{static_cast<std::int64_t>(i), head};

    std::int64_t sumFlat = std::accumulate(flat.begin(), flat.end(), std::int64_t{0});
    std::int64_t sumList = 0;
    for (Node* p = head; p; p = p->next) sumList += p->value;

    std::cout << sumFlat << " " << sumList << "\\n";  // equal sums, unequal times
    // Time both loops separately with a benchmark harness (section 3).
    // Expect the flat loop to win by multiples at this size.
    return sumFlat == sumList ? 0 : 1;
}`,
          explanation: {
            ar: "المجموعان متساويان والحساب متطابق؛ الفرق الوحيد تخطيط الذاكرة: متصل يجلب ستة عشر قيمة بخط واحد، وعقد متناثرة تدفع رحلة لكل قيمة.",
            en: "The sums are equal and the arithmetic identical; the only difference is memory layout: contiguous fetching sixteen values per line versus scattered nodes paying a trip per value.",
          },
          expectedOutput:
            "499999500000 499999500000, with the flat loop measurably faster when timed separately at this size.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: التعقيد النظري لا يرى الذاكرة",
            en: "Note: theoretical complexity does not see memory",
          },
          body: {
            ar: "رمز `O(n)` يصف نمو العمليات لا كلفة كل عملية؛ عملية تجلب خط ذاكرة من `RAM` أغلى بمئات المرات من عملية على بيانات في الذاكرة المخبئية. اقرأ التعقيد والموضعية معًا دائمًا.",
            en: "O(n) describes operation growth, not each operation's cost; an operation fetching a line from RAM is hundreds of times pricier than one on cached data. Always read complexity and locality together.",
          },
        },
      },
      {
        title: {
          ar: "التصميم الموجّه بالبيانات: `AoS` مقابل `SoA` وكلفة التخصيص",
          en: "Data-oriented design: AoS versus SoA and the cost of allocation",
        },
        paragraphs: {
          ar: [
            "حين تعرف نمط الوصول تستطيع إعادة تشكيل البيانات لخدمته. حلقة تحدّث مواضع جسيمات من سرعاتها تلمس حقلين من ستة؛ في تخطيط `AoS` تجرّ كل خط ذاكرة حقولًا باردة، وفي `SoA` تقرأ مصفوفتين متصلتين نظيفتين وتفتح الباب لتوجيهات متجهية (`SIMD`) يولّدها المترجم. لكن الثمن حقيقي: كود أقل طبيعية، وإضافة جسيم تمس مصفوفات كثيرة، ووصول عشوائي لكائن كامل يصبح قفزات بين مصفوفات. لذلك القرار جدول لا عقيدة: نمط وصول متدفق على حقول قليلة يميل إلى `SoA`، ووصول لكائنات كاملة متفرقة يميل إلى `AoS`، وبينهما حلول هجينة مثل فصل الحقول الباردة في بنية جانبية بمؤشر أو فهرس. ومهما اخترت، احتفظ بواجهة تخفي التخطيط حتى تستطيع تبديله حين يتغير نمط الوصول أو يثبت القياس خطأ اختيارك.",
            "وبالتوازي هاجم التخصيصات في المسار الساخن. احجز `reserve` قبل ملء حاوية تعرف حجمها، وأعد استخدام مخزن خارج الحلقة مع `clear` بدل إنشاء حاوية جديدة كل تكرار، ومرّر `std::string_view` و`std::span` بدل نسخ سلاسل ومصفوفات للقراءة فقط، واعتمد على التخزين الصغير المدمج للسلاسل القصيرة دون افتراض حجمه الدقيق لأنه تفصيل تنفيذ. وإن بقي تخصيص لا مفر منه في مسار حار جدًا، فمجمعات ذاكرة (`Memory Pools`) أو مخصّصات مخصصة أدوات متقدمة تُدخل بقياس يثبت الحاجة، لا بذوق. تذكّر أن كل تخصيص محذوف مكسب مزدوج: زمن مدير الذاكرة، وموضعية أفضل لأن البيانات بقيت حيث وضعتها.",
          ],
          en: [
            "Once you know the access pattern you can reshape data to serve it. A loop updating particle positions from velocities touches two fields of six; in AoS layout every cache line drags cold fields, while in SoA it reads two clean contiguous arrays and opens the door to vectorized SIMD instructions the compiler generates. But the price is real: less natural code, adding a particle touches many arrays, and random access to a whole object becomes jumps between arrays. So the decision is a table, not a doctrine: streaming access over few fields leans SoA, scattered whole-object access leans AoS, and between them hybrid solutions like splitting cold fields into a side structure by pointer or index. Whatever you choose, keep an interface hiding the layout so you can swap it when the access pattern changes or measurement proves your choice wrong.",
            "In parallel, attack allocations on the hot path. Reserve before filling a container whose size you know, reuse a buffer outside the loop with clear instead of creating a new container each iteration, pass std::string_view and std::span instead of copying strings and arrays for read-only use, and rely on small-buffer storage for short strings without assuming its exact size, since that is an implementation detail. If an unavoidable allocation remains on a very hot path, memory pools or custom allocators are advanced tools introduced by measurement proving need, not by taste. Remember every removed allocation is a double gain: memory-manager time saved, and better locality because data stayed where you put it.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <cstddef>
#include <string>
#include <string_view>
#include <vector>

// AoS: natural objects, but update() drags name/color through cache.
struct Particle {
    float x, y, vx, vy;
    std::string name;      // cold for physics, hot for nothing here
    unsigned color;
};

// SoA: physics reads two clean streams; cold data lives elsewhere.
struct Particles {
    std::vector<float> x, y, vx, vy;
    std::vector<std::string> names;   // touched rarely, kept apart

    void reserve(std::size_t n) {     // one allocation per stream
        x.reserve(n); y.reserve(n); vx.reserve(n); vy.reserve(n);
        names.reserve(n);
    }
    void step(float dt) {
        for (std::size_t i = 0; i < x.size(); ++i) {
            x[i] += vx[i] * dt;       // contiguous, vectorizable
            y[i] += vy[i] * dt;
        }
    }
};

std::size_t countPrefix(const std::vector<std::string>& names,
                        std::string_view prefix) {  // view: no copy
    std::size_t hits = 0;
    for (const auto& name : names)
        if (name.starts_with(prefix)) ++hits;
    return hits;
}`,
          explanation: {
            ar: "التخطيطان للبيانات نفسها: `SoA` يعزل الحقول الساخنة في تدفقات متصلة محجوزة مسبقًا، و`string_view` يمنع نسخًا وتخصيصًا عند القراءة فقط.",
            en: "Two layouts for the same data: SoA isolates hot fields in pre-reserved contiguous streams, and string_view prevents copying and allocation for read-only use.",
          },
          expectedOutput:
            "Compiles as a header-style unit; step() streams only positions and velocities, with no allocation after reserve.",
        },
        table: {
          title: {
            ar: "جدول قرار: أي تخطيط وأي علاج تخصيص لنمط وصولك؟",
            en: "Decision table: which layout and allocation treatment for your access pattern?",
          },
          headers: {
            ar: [
              "نمط الوصول أو العرض",
              "الاختيار الأول",
              "لماذا",
              "متى تراجع القرار",
            ],
            en: [
              "Access pattern or symptom",
              "First choice",
              "Why",
              "When to revisit",
            ],
          },
          rows: [
            {
              cellsAr: [
                "تدفق على حقلين من بنية كبيرة",
                "`SoA` أو فصل الحقول الباردة",
                "خطوط ذاكرة مليئة بالمفيد فقط وقابلية `SIMD`",
                "إن صار الوصول لكائنات كاملة غالبًا",
              ],
              cellsEn: [
                "Streaming two fields of a large struct",
                "SoA or split cold fields out",
                "Cache lines full of only the useful, SIMD-friendly",
                "If whole-object access becomes dominant",
              ],
            },
            {
              cellsAr: [
                "وصول عشوائي لكائنات كاملة",
                "`AoS` في `std::vector`",
                "كل حقول الكائن في خط أو خطين متجاورين",
                "إن ظهرت حلقة تدفق ساخنة على حقل واحد",
              ],
              cellsEn: [
                "Random access to whole objects",
                "AoS in std::vector",
                "All object fields in one or two adjacent lines",
                "If a hot streaming loop over one field appears",
              ],
            },
            {
              cellsAr: [
                "حاوية تنمو داخل حلقة ساخنة",
                "`reserve` أو إعادة استخدام مخزن",
                "يلغي إعادة التخصيص والنسخ المتكرر",
                "إن كان الحجم مجهولًا تمامًا ومتقلبًا بعنف",
              ],
              cellsEn: [
                "Container growing in a hot loop",
                "reserve or reuse a buffer",
                "Removes repeated reallocation and copying",
                "If size is wholly unknown and wildly variable",
              ],
            },
            {
              cellsAr: [
                "سلاسل قصيرة كثيرة مؤقتة",
                "تخزين صغير مدمج و`string_view`",
                "لا تخصيص للقصير ولا نسخ للقراءة",
                "إن طالت السلاسل أو احتجت ملكية دائمة",
              ],
              cellsEn: [
                "Many short temporary strings",
                "Small-buffer storage and string_view",
                "No allocation for short, no copy for reading",
                "If strings grow long or need lasting ownership",
              ],
            },
            {
              cellsAr: [
                "عقد متناثرة وبطء عبور مثبت",
                "متجه متصل بفهارس بدل مؤشرات",
                "موضعية كاملة وفهارس ثابتة المعنى",
                "إن احتجت استقرار عناوين أو حذفًا وسطيًا دائمًا",
              ],
              cellsEn: [
                "Scattered nodes, proven slow traversal",
                "Contiguous vector with indices, not pointers",
                "Full locality and stable-meaning indices",
                "If you need address stability or constant middle deletion",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: افصل البارد عن الساخن قبل إعادة البناء الكاملة",
            en: "Tip: split cold from hot before a full rebuild",
          },
          body: {
            ar: "أرخص مكسب غالبًا نقل الحقول نادرة اللمس — أسماء ووصف وإعدادات — خارج البنية الساخنة إلى بنية جانبية، دون قلب التصميم كله إلى `SoA`. قِس بعدها؛ قد يكفي.",
            en: "The cheapest gain is often moving rarely-touched fields—names, descriptions, settings—out of the hot structure into a side structure, without flipping the whole design to SoA. Measure after; it may suffice.",
          },
        },
      },
      {
        title: {
          ar: "القياس قبل التحسين: محلّل أداء ومعيار صادق",
          en: "Profiling before optimizing: a profiler and an honest benchmark",
        },
        paragraphs: {
          ar: [
            "ابدأ دائمًا من المحلّل لا من الحدس: شغّل بناءً محسّنًا برموز تصحيح (`-O2 -g`) على حمل يشبه الإنتاج حجمًا وبيانات، واقرأ قائمة الدوال الأعلى استهلاكًا. أدوات مثل `perf` على لينكس و`Instruments` على ماك ومحلّلات بيئات التطوير ترسم أين ذهب الوقت فعلًا، وكثيرًا ما تفاجئك: دالة تجزئة، أو تخصيص داخل مكتبة، أو نسخ سلسلة خفي. عالج أكبر بقعة واحدة، ثم أعد القياس بالحمل نفسه؛ تحسين لم يُقَس بعده ادعاء، وتحسين قِيس على حمل لعبة قد يضر الإنتاج. واحتفظ بسجل قياسات قبل وبعد في وصف تغييرك، فالأداء قرار هندسي يراجعه الفريق لا انطباع شخصي.",
            "وحين تحتاج معيار قياس دقيقًا لبديلين، احترم قواعد الصدق: أحمِ بتشغيلات أولى لا تُحسب، وكرّر بما يكفي لتجاوز ضجيج النظام، وامنع المترجم من حذف العمل بجعل النتيجة مستخدمة فعلًا أو بأدوات مكتبة قياس معروفة مثل `Google Benchmark` بأمر `DoNotOptimize`، وقارن البديلين على البيانات والأحجام نفسها وفي الجلسة نفسها، وأبلغ الوسيط ومدى التشتت لا أسرع تشغيلة محظوظة. وانتبه لخدع شائعة: بيانات صغيرة تسكن الذاكرة المخبئية كلها فتخفي فرق التخطيط، ومدخلات مرتبة مصادفة تخدم خوارزمية، وبناء تصحيح يقيس فحوصًا لا توجد في الإنتاج. المعيار الصادق ممل الشكل؛ هذا بالضبط ما يجعله جديرًا بالثقة.",
          ],
          en: [
            "Always start from the profiler, not intuition: run an optimized build with debug symbols (-O2 -g) on a workload resembling production in size and data, and read the top-consuming functions. Tools like perf on Linux, Instruments on macOS, and IDE profilers draw where time actually went, and often surprise you: a hash function, an allocation inside a library, a hidden string copy. Treat the single largest spot, then re-measure with the same workload; an optimization not measured afterward is a claim, and one measured on a toy workload may harm production. Keep a before-and-after measurement record in your change description, because performance is an engineering decision the team reviews, not a personal impression.",
            "When you need a precise benchmark of two alternatives, respect the honesty rules: warm up with uncounted first runs, repeat enough to rise above system noise, stop the compiler deleting the work by making the result genuinely used or with known benchmark library tools such as Google Benchmark's DoNotOptimize, compare both alternatives on the same data and sizes in the same session, and report the median and spread, not the luckiest fastest run. Beware common tricks: small data residing entirely in cache hiding layout differences, accidentally sorted inputs flattering an algorithm, and a debug build measuring checks absent in production. An honest benchmark looks boring; that is exactly what makes it trustworthy.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <algorithm>
#include <chrono>
#include <cstddef>
#include <iostream>
#include <numeric>
#include <vector>

// Minimal honest timing: warm-up, repeats, median, used result.
template <typename F>
double medianMillis(F&& work, int repeats = 9) {
    volatile std::size_t sink = 0;
    sink += work();                       // warm-up, not timed
    std::vector<double> times;
    for (int r = 0; r < repeats; ++r) {
        auto start = std::chrono::steady_clock::now();
        sink += work();                   // result used: not deletable
        auto stop = std::chrono::steady_clock::now();
        times.push_back(
            std::chrono::duration<double, std::milli>(stop - start).count());
    }
    std::sort(times.begin(), times.end());
    std::cout << "sink=" << sink << " ";  // proves work really ran
    return times[times.size() / 2];       // median, not the luckiest run
}

int main() {
    std::vector<int> data(1'000'000, 3);
    double ms = medianMillis([&] {
        return static_cast<std::size_t>(
            std::accumulate(data.begin(), data.end(), 0LL));
    });
    std::cout << "median " << ms << " ms\\n";
    // Profile first (perf / Instruments), benchmark second,
    // and only for the hot spot the profiler actually named.
    return 0;
}`,
          explanation: {
            ar: "قياس بسيط صادق: إحماء غير محسوب، وتكرار، ووسيط لا أفضل رقم، ونتيجة مستخدمة تمنع المترجم من حذف العمل المقاس.",
            en: "Simple honest timing: uncounted warm-up, repetition, median not best number, and a used result preventing the compiler from deleting the measured work.",
          },
          expectedOutput:
            "sink=<nonzero> median <small> ms; reruns cluster near the median instead of scattering wildly.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تحسين بلا بقعة ساخنة مقاسة تخمين",
            en: "Warning: optimizing without a measured hot spot is guessing",
          },
          body: {
            ar: "إعادة كتابة كود بارد بصورة أسرع نظريًا تكلف وضوحًا وصيانة ولا تغير زمن البرنامج. إن لم يسمِّ المحلّل البقعة ولم يثبت القياس التحسن، فالتحسين عبء لا إنجاز.",
            en: "Rewriting cold code to be theoretically faster costs clarity and maintenance and does not change program time. If the profiler did not name the spot and measurement did not prove the gain, the optimization is a burden, not an achievement.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "قياس بناء التصحيح ثم تحسينه",
          en: "Timing a debug build, then optimizing it",
        },
        body: {
          ar: "بناء بلا تحسينات مليء بفحوص ونداءات تختفي في `-O2`؛ بقعه الساخنة وهمية. قِس دائمًا بناءً محسّنًا برموز تصحيح، وإلا حسّنت برنامجًا لا يشحنه أحد.",
          en: "An unoptimized build is full of checks and calls that vanish at -O2; its hot spots are fictional. Always measure an optimized build with debug symbols, or you optimize a program nobody ships.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "معيار يحذفه المترجم فيقيس الفراغ",
          en: "A benchmark the compiler deletes, timing emptiness",
        },
        body: {
          ar: "حساب لا يستخدم نتيجته أحد قد يُحذف كليًا فتقرأ زمنًا صفريًا مذهلًا. اجعل النتيجة مستخدمة أو استخدم `DoNotOptimize`، وشكّ في أي رقم أسرع من أن يكون معقولًا.",
          en: "A computation whose result nobody uses may be deleted entirely, so you read an amazing zero time. Make the result used or use DoNotOptimize, and distrust any number too fast to be plausible.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "افتراض أن `SoA` أو المجمعات واجبة دائمًا",
          en: "Assuming SoA or pools are always mandatory",
        },
        body: {
          ar: "التخطيطات المتقدمة ثمنها وضوح وصيانة؛ في كود بارد أو صغير البيانات لا تربح شيئًا. ابدأ بالبسيط المتصل، ودع المحلّل وحده يطلب التعقيد.",
          en: "Advanced layouts cost clarity and maintenance; in cold code or small data they win nothing. Start simple and contiguous, and let the profiler alone demand complexity.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: قِس المتصل مقابل المتناثر بصدق",
          en: "Exercise 1: measure contiguous versus scattered honestly",
        },
        prompt: {
          ar: "ابنِ مجموع مليون قيمة في `std::vector` وفي عقد قائمة مرتبطة، وقِس كلًا منهما بأداة القياس الصادقة من الدرس، ثم بدّل ترتيب القياس وأعد، وسجّل الوسيطين ونسبتهما.",
          en: "Build the sum of a million values in a std::vector and in linked-list nodes, time each with the lesson's honest timing tool, then swap measurement order and repeat, recording both medians and their ratio.",
        },
        requirements: {
          ar: [
            "بناء محسّن `-O2`، وإحماء وتكرار ووسيط، ونتيجة مستخدمة تمنع الحذف.",
            "القيم والأحجام متطابقة بين البديلين، والفرق الوحيد تخطيط الذاكرة.",
            "تقرير قصير: الوسيطان، والنسبة، وتفسير بخطوط الذاكرة المخبئية لا بالتعقيد النظري.",
          ],
          en: [
            "Optimized -O2 build, warm-up, repetition and median, with a used result preventing deletion.",
            "Values and sizes identical between alternatives; the only difference is memory layout.",
            "A short report: both medians, the ratio, and an explanation via cache lines, not theoretical complexity.",
          ],
        },
        hint: {
          ar: "إن تقارب الزمنان فكبّر الحجم حتى تتجاوز البيانات الذاكرة المخبئية، وخصّص العقد بترتيب مخلوط حتى لا تقع متجاورة مصادفة.",
          en: "If times are close, grow the size until data exceeds cache, and allocate nodes in shuffled order so they do not lie adjacent by chance.",
        },
        solution: {
          language: "cpp",
          code: `#include <cstdint>
#include <numeric>
#include <vector>

struct Node { std::int64_t value; Node* next; };

// Reuse medianMillis from the lesson for both sums:
//   auto flatWork = [&] { return (std::size_t)
//       std::accumulate(flat.begin(), flat.end(), std::int64_t{0}); };
//   auto listWork = [&] { std::int64_t s = 0;
//       for (Node* p = head; p; p = p->next) s += p->value;
//       return (std::size_t)s; };
// Report medians and ratio. Typical finding at 1e6 elements:
// flat wins by several times, because 16 values share one
// 64-byte cache line while each node risks a fresh memory trip.
// If your ratio is near 1, your data still fits in cache:
// increase n and shuffle node allocation order, then re-measure.`,
          explanation: {
            ar: "التمرين يثبت بالقياس أن التعقيد المتساوي يخفي كلفة ذاكرة مختلفة جذريًا، وأن حجم البيانات وترتيب التخصيص جزء من صدق المعيار.",
            en: "The exercise proves by measurement that equal complexity hides radically different memory cost, and that data size and allocation order are part of benchmark honesty.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: أزل تخصيصات حلقة ساخنة وقِس",
          en: "Exercise 2: remove hot-loop allocations and measure",
        },
        prompt: {
          ar: "اكتب دالة تعالج مئة ألف سجل نصي وتبني داخل الحلقة سلسلة ومتجهًا مؤقتين كل تكرار، ثم أعد كتابتها بمخزن معاد استخدامه وحجز مسبق و`string_view`، وقارن الوسيطين.",
          en: "Write a function processing a hundred thousand text records that builds a temporary string and vector inside the loop each iteration, then rewrite it with a reused buffer, prior reservation and string_view, and compare medians.",
        },
        requirements: {
          ar: [
            "النتيجة النهائية متطابقة حرفيًا بين النسختين، مثبتة بفحص أو طباعة تجزئة.",
            "النسخة المحسّنة بلا تخصيص داخل الحلقة بعد الإحماء، وتبرير لكل تغيير.",
            "قياس صادق بوسيط وتكرار على البيانات نفسها، وتقرير نسبة التحسن أو غيابها بصدق.",
          ],
          en: [
            "Final result byte-identical between versions, proven by a check or printed hash.",
            "The improved version allocates nothing inside the loop after warm-up, with justification per change.",
            "Honest median-and-repeat measurement on the same data, reporting the improvement ratio or its absence truthfully.",
          ],
        },
        hint: {
          ar: "انقل تعريف المخزن خارج الحلقة واستخدم `clear`، واحجز سعته مرة واحدة، ومرّر أجزاء السجل بـ`string_view` بدل نسخها.",
          en: "Move the buffer definition outside the loop and use clear, reserve its capacity once, and pass record parts as string_view instead of copying them.",
        },
        solution: {
          language: "cpp",
          code: `#include <string>
#include <string_view>
#include <vector>

// Before: allocates a string and a vector every record.
// After: one reused buffer, reserved once, views instead of copies.
std::size_t process(const std::vector<std::string>& records) {
    std::string scratch;
    scratch.reserve(256);              // capacity survives clear()
    std::size_t total = 0;
    for (const std::string& record : records) {
        scratch.clear();               // reuse, do not reallocate
        std::string_view view(record); // read-only, no copy
        scratch.append(view.substr(0, 32));
        total += scratch.size();
    }
    return total;                      // used result: not deletable
}
// Measure both versions with medianMillis on identical records.
// Expect the reused-buffer version to win clearly once records
// are long enough that the temporary string outgrows its
// small internal buffer and truly allocates each iteration.`,
          explanation: {
            ar: "ثلاثة علاجات مملة — إعادة استخدام وحجز مسبق ومنظر بلا نسخ — تزيل تخصيصات الحلقة كلها، والقياس وحده يقرر حجم المكسب الحقيقي.",
            en: "Three boring treatments—reuse, prior reservation, and copy-free views—remove all loop allocations, and measurement alone decides the real gain's size.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المعالج ينتظر البيانات لا الحساب: خط ذاكرة مخبئية من أربعة وستين بايتًا يصل كاملًا، فالموضعية هي عملة الأداء الحقيقية.",
      "ابدأ بالحاوية المتصلة دائمًا؛ العقد المتناثرة تخسر رحلات ذاكرة مهما تساوى التعقيد النظري.",
      "التصميم الموجّه بالبيانات ينظّم البنى حول نمط الوصول: `SoA` للتدفق على حقول قليلة، و`AoS` للكائنات الكاملة، وفصل البارد عن الساخن أرخص بداية.",
      "التخصيص داخل حلقة ساخنة تهمة: احجز بـ`reserve`، وأعد استخدام المخازن، ومرّر المناظر بدل النسخ.",
      "قِس قبل أن تحسّن وبعده: محلّل على حمل واقعي وبناء محسّن، ومعيار صادق بإحماء ووسيط ونتيجة مستخدمة.",
    ],
    takeawaysEn: [
      "The processor waits for data, not arithmetic: a sixty-four-byte cache line arrives whole, so locality is the real currency of performance.",
      "Always start with the contiguous container; scattered nodes lose memory trips however equal the theoretical complexity.",
      "Data-oriented design organizes structures around access patterns: SoA for streaming few fields, AoS for whole objects, and splitting cold from hot is the cheapest start.",
      "Allocation inside a hot loop is an accusation: reserve, reuse buffers, and pass views instead of copies.",
      "Measure before and after optimizing: a profiler on a realistic workload with an optimized build, and an honest benchmark with warm-up, median and a used result.",
    ],
    glossary: [
      {
        term: "Cache Line",
        definition: {
          ar: "خط الذاكرة المخبئية: وحدة جلب البيانات من الذاكرة، أربعة وستون بايتًا عادة، تصل كاملة عند لمس أي بايت فيها.",
          en: "Cache line: the unit of data fetched from memory, usually sixty-four bytes, arriving whole when any byte in it is touched.",
        },
      },
      {
        term: "Locality",
        definition: {
          ar: "الموضعية: قرب البيانات المستخدمة معًا في الذاكرة والزمن، فتخدمها خطوط مخبئية قليلة بدل رحلات كثيرة.",
          en: "Locality: data used together being close in memory and time, so few cache lines serve it instead of many trips.",
        },
      },
      {
        term: "AoS / SoA",
        definition: {
          ar: "مصفوفة بنى مقابل بنية مصفوفات: تخطيط كائنات كاملة متجاورة، أو فصل كل حقل في مصفوفة متصلة خاصة به.",
          en: "Array of structures versus structure of arrays: whole adjacent objects, or each field separated into its own contiguous array.",
        },
      },
      {
        term: "Profiler",
        definition: {
          ar: "محلّل أداء: أداة تقيس أين يذهب زمن البرنامج فعلًا أثناء تشغيل حمل واقعي، فتسمّي البقعة الساخنة بالدليل.",
          en: "Profiler: a tool measuring where program time actually goes during a realistic workload, naming the hot spot with evidence.",
        },
      },
      {
        term: "Benchmark",
        definition: {
          ar: "معيار قياس: تجربة زمن مضبوطة بإحماء وتكرار ووسيط تقارن بديلين على بيانات واحدة دون خداع مترجم أو ضجيج.",
          en: "Benchmark: a controlled timing experiment with warm-up, repetition and median comparing two alternatives on one data set without compiler or noise deception.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// cpp-memory-performance-demo.js
// Simulates cache-line fetching: contiguous vs scattered layout,
// and AoS vs SoA field waste. Plain JS model of the C++ lesson.

const LINE = 64;              // bytes per cache line
const INT64 = 8;              // bytes per value

function linesTouched(addresses) {
  const lines = new Set();
  for (const addr of addresses) lines.add(Math.floor(addr / LINE));
  return lines.size;
}

const n = 100000;
// Contiguous vector: values packed back to back.
const flat = [];
for (let i = 0; i < n; i++) flat.push(i * INT64);
// Scattered nodes: each node alone in a far-apart region.
const scattered = [];
for (let i = 0; i < n; i++) scattered.push(i * 4096 + 128);

const flatLines = linesTouched(flat);
const scatteredLines = linesTouched(scattered);
console.log("values:", n);
console.log("contiguous cache lines fetched:", flatLines);
console.log("scattered cache lines fetched:", scatteredLines);
console.log("memory trips ratio:", (scatteredLines / flatLines).toFixed(1) + "x");

// AoS particle = 6 fields x 8 bytes = 48 bytes; physics uses 2 fields.
const aosBytesPerParticle = 48;
const usefulBytes = 16;
const aosLines = Math.ceil((n * aosBytesPerParticle) / LINE);
const soaLines = Math.ceil((n * usefulBytes) / LINE);
console.log("AoS lines for physics step:", aosLines);
console.log("SoA lines for physics step:", soaLines);
console.log("wasted fraction in AoS lines:",
  ((1 - usefulBytes / aosBytesPerParticle) * 100).toFixed(0) + "%");

// Allocation growth: push_back without reserve reallocates O(log n).
let capacity = 0;
let reallocations = 0;
for (let size = 1; size <= n; size++) {
  if (size > capacity) {
    capacity = capacity === 0 ? 1 : capacity * 2;
    reallocations++;
  }
}
console.log("vector growth reallocations to", n + ":", reallocations);
console.log("with reserve(n): reallocations = 1");
console.log("Lesson: locality and allocation discipline are measured,");
console.log("never assumed. Profile first, then optimize the hot spot.");`,
    quiz: [
      {
        questionAr:
          "حلقة تجمع حقل `price` من مليون بنية `Order` كبيرة فيها وصف نصي وحقول كثيرة، وهي أبطأ بكثير من المتوقع. ما التشخيص الأرجح والعلاج الأول؟",
        questionEn:
          "A loop sums the price field from a million large Order structs containing text descriptions and many fields, and it is far slower than expected. What is the likeliest diagnosis and first treatment?",
        optionsAr: [
          "الحساب نفسه بطيء؛ استخدم نوعًا أصغر للسعر",
          "كل خط ذاكرة مخبئية يجرّ حقولًا باردة لا تحتاجها الحلقة؛ افصل الحقول الساخنة أو انتقل إلى تخطيط `SoA` ثم قِس",
          "المترجم يحتاج مستوى تحسين أعلى فقط",
          "عدد العناصر كبير بطبيعته ولا علاج إلا تقليله",
        ],
        optionsEn: [
          "The arithmetic itself is slow; use a smaller price type",
          "Every cache line drags cold fields the loop does not need; split hot fields out or move to SoA layout, then measure",
          "The compiler only needs a higher optimization level",
          "The element count is inherently large and the only cure is reducing it",
        ],
        answer: 1,
        explanationAr:
          "المشكلة موضعية لا حساب: الحلقة تدفع رحلات ذاكرة مقابل بايتات باردة. فصل الساخن عن البارد يجعل الخطوط مليئة بالأسعار وحدها، والقياس يثبت المكسب.",
        explanationEn:
          "The problem is locality, not arithmetic: the loop pays memory trips for cold bytes. Splitting hot from cold fills lines with prices alone, and measurement proves the gain.",
      },
      {
        questionAr:
          "زميل يقترح إعادة كتابة وحدة تقارير تعمل مرة يوميًا بتخطيط `SoA` ومجمع ذاكرة «لأنها أسرع». ما الرد المهني؟",
        questionEn:
          "A colleague proposes rewriting a once-daily report module with SoA layout and a memory pool 'because it is faster'. What is the professional reply?",
        optionsAr: [
          "وافق فورًا؛ الأسرع نظريًا أفضل دائمًا",
          "ارفض لأن `SoA` أبطأ دائمًا من `AoS`",
          "اطلب دليل المحلّل أن الوحدة بقعة ساخنة وقياسًا قبل وبعد؛ كود بارد معقّد عبء صيانة بلا مكسب زمني",
          "وافق بشرط إعادة كتابة المشروع كله بالتخطيط نفسه",
        ],
        optionsEn: [
          "Approve immediately; theoretically faster is always better",
          "Refuse because SoA is always slower than AoS",
          "Ask for profiler evidence the module is a hot spot and before/after measurement; complex cold code is maintenance burden with no time gain",
          "Approve provided the whole project is rewritten in the same layout",
        ],
        answer: 2,
        explanationAr:
          "التعقيد يُشترى بالقياس فقط. وحدة يومية باردة لا تربح من تخطيط متقدم شيئًا يذكر، لكنها تخسر وضوحًا كل يوم صيانة.",
        explanationEn:
          "Complexity is bought only with measurement. A cold daily module gains nothing meaningful from advanced layout, but loses clarity every maintenance day.",
      },
      {
        questionAr:
          "معيار قياسك يظهر أن دالة حسابية تستغرق صفر نانوثانية تقريبًا، أسرع ألف مرة من بديلها. ما التفسير الأرجح؟",
        questionEn:
          "Your benchmark shows a computation taking nearly zero nanoseconds, a thousand times faster than its alternative. What is the likeliest explanation?",
        optionsAr: [
          "اكتشفت خوارزمية ثورية ويجب نشرها",
          "المعالج دخل وضعًا خاصًا فائق السرعة",
          "البيانات صغيرة فقط، والرقم صادق كما هو",
          "المترجم حذف الحساب لأن نتيجته غير مستخدمة؛ المعيار يقيس الفراغ ويحتاج نتيجة مستخدمة أو `DoNotOptimize`",
        ],
        optionsEn: [
          "You discovered a revolutionary algorithm and should publish it",
          "The processor entered a special ultra-fast mode",
          "The data is merely small, and the number is honest as-is",
          "The compiler deleted the computation because its result is unused; the benchmark times emptiness and needs a used result or DoNotOptimize",
        ],
        answer: 3,
        explanationAr:
          "رقم أسرع من المعقول علامة حذف لا عبقرية. صدق المعيار يبدأ من إثبات أن العمل المقاس حدث فعلًا.",
        explanationEn:
          "A number faster than plausible signals deletion, not genius. Benchmark honesty starts with proving the measured work actually happened.",
      },
      {
        questionAr:
          "دالة تبني `std::vector` بملء مئة ألف عنصر داخل حلقة ساخنة دون حجز، والمحلّل يسمّي إعادة التخصيص بقعة ساخنة. ما العلاج الأبسط؟",
        questionEn:
          "A function builds a std::vector filling a hundred thousand elements inside a hot loop without reservation, and the profiler names reallocation as the hot spot. What is the simplest treatment?",
        optionsAr: [
          "`reserve` بالحجم المعروف قبل الملء، أو إعادة استخدام مخزن خارج الحلقة مع `clear`",
          "استبدال المتجه بقائمة مرتبطة عقدها متناثرة",
          "إضافة خيوط متوازية فوق التخصيص نفسه",
          "تصغير العناصر حتى لا يحتاج المتجه نموًا",
        ],
        optionsEn: [
          "reserve with the known size before filling, or reuse a buffer outside the loop with clear",
          "Replace the vector with a scattered-node linked list",
          "Add parallel threads on top of the same allocation",
          "Shrink elements so the vector never needs to grow",
        ],
        answer: 0,
        explanationAr:
          "النمو بلا حجز يعيد التخصيص والنسخ مرارًا. حجز واحد مسبق أو مخزن معاد استخدامه يلغي البقعة كلها بلا تغيير خوارزمي.",
        explanationEn:
          "Growth without reservation reallocates and copies repeatedly. One prior reservation or a reused buffer removes the whole spot with no algorithmic change.",
      },
    ],
  },
  {
    slug: "cpp-concurrency-threads",
    titleAr:
      "التزامن والخيوط في `C++`: `std::thread` والأقفال والذرّيات وسباقات البيانات و`async` وتصميم السلامة الخيطية",
    titleEn:
      "Concurrency and threads in C++: std::thread, locks, atomics, data races, async, and thread-safety design",
    summaryAr:
      "الخيوط في `C++` قوة خام بلا شبكة أمان: خيطان يلمسان البيانات نفسها دون تنسيق لا ينتجان نتيجة خاطئة أحيانًا فحسب، بل سلوكًا غير معرّف يبيح للمترجم والمعالج أي شيء. نبني الدرس على هذه الحقيقة: إطلاق الخيوط بـ`std::thread` و`std::jthread` وضمّها بانضباط `RAII`، وحماية الحالة المشتركة بـ`std::mutex` و`lock_guard` و`scoped_lock` لقفل أقفال متعددة دون جمود، ومتغيرات الشرط لانتظار الأحداث دون دوران محموم. ثم الذرّيات مدخلًا: عمليات لا تتجزأ وترتيب ذاكرة يكفي منه غالبًا الافتراضي الآمن، ومتى تكون الذرّية أبسط من قفل ومتى تكون فخًا. ونميّز سباق البيانات بوصفه سلوكًا غير معرّف عن سباق منطقي في التصميم، ونستخدم `std::async` و`future` لمهام تعيد نتائج واستثناءات عبر الخيوط. ونختم بتصميم السلامة الخيطية: ملكية واضحة، وحالة مشتركة قليلة موثقة، وواجهات تعلن ضماناتها بوضوح كامل لكل مستخدم، بلا استثناءات صامتة خطيرة في أي مسار تنفيذي حقيقي أبدًا.",
    summaryEn:
      "Threads in C++ are raw power with no safety net: two threads touching the same data without coordination do not merely produce a wrong result sometimes, but undefined behavior licensing compiler and processor to do anything. We build the lesson on that truth: launching threads with std::thread and std::jthread and joining them with RAII discipline, protecting shared state with std::mutex, lock_guard and scoped_lock for locking several mutexes without deadlock, and condition variables for waiting on events without busy spinning. Then atomics as an introduction: indivisible operations and memory ordering where the safe default usually suffices, and when an atomic is simpler than a lock and when it is a trap. We distinguish a data race as undefined behavior from a logical race in design, and use std::async and future for tasks returning results and exceptions across threads. We close with thread-safety design: clear ownership, little documented shared state, and interfaces declaring their guarantees.",
    duration: "80 دقيقة",
    source: "https://en.cppreference.com/w/cpp/thread/thread",
    prerequisitesAr: [
      "إتقان `RAII` ودلالات النقل والملكية من الوحدات السابقة؛ عمر الخيط وبياناته مسألة ملكية قبل أن تكون مسألة تزامن.",
      "فهم الاستثناءات وانتشارها، لأن نتيجة مهمة خيطية وخطأها يعودان عبر `future` لا عبر متغيرات مشتركة.",
      "درس الأداء السابق: الموضعية والتخصيص، لأن التنازع على قفل أو خط ذاكرة واحد قد يلغي مكسب التوازي كله.",
    ],
    prerequisitesEn: [
      "Mastery of RAII, move semantics and ownership from earlier units; a thread's lifetime and its data are an ownership question before a concurrency one.",
      "Understanding of exceptions and their propagation, because a threaded task's result and error return through a future, not shared variables.",
      "The previous performance lesson: locality and allocation, because contention on one lock or cache line can erase the whole parallelism gain.",
    ],
    objectivesAr: [
      "إطلاق خيوط بـ`std::jthread` وضمّها بأمان، وتمرير البيانات بملكية واضحة لا بمراجع معلقة.",
      "حماية حالة مشتركة بـ`mutex` و`lock_guard`، وقفل أقفال متعددة بـ`scoped_lock` دون جمود ترتيبي.",
      "تعريف سباق البيانات وتمييزه سلوكًا غير معرّف، وكشف أمثلته في كود يبدو بريئًا.",
      "استخدام ذرّيات بسيطة بترتيب الذاكرة الافتراضي، ومعرفة حدودها مقابل الأقفال.",
      "تشغيل مهام بـ`std::async` واستلام نتائجها واستثناءاتها بـ`future`، وتصميم واجهة تعلن ضمانات سلامتها الخيطية.",
    ],
    objectivesEn: [
      "Launch threads with std::jthread and join them safely, passing data with clear ownership, not dangling references.",
      "Protect shared state with mutex and lock_guard, and lock several mutexes with scoped_lock without ordering deadlock.",
      "Define a data race and distinguish it as undefined behavior, spotting its instances in innocent-looking code.",
      "Use simple atomics with default memory ordering, and know their limits against locks.",
      "Run tasks with std::async, receive their results and exceptions via future, and design an interface declaring its thread-safety guarantees.",
    ],
    explanationAr: [
      "نموذج ذاكرة `C++` يرسم خطًا قاسيًا يجب أن يحفظه كل من يلمس خيوطًا: إذا كتب خيطان — أو كتب أحدهما وقرأ الآخر — الموقع نفسه في الذاكرة دون تنسيق، فهذا **سباق بيانات** (`Data Race`) وسلوكه غير معرّف (`Undefined Behavior`)، لا «نتيجة قديمة أحيانًا». غير المعرّف يعني أن المترجم بنى تحسيناته على افتراض أن السباق لا يحدث أبدًا، فقد يعيد ترتيب الوصولات أو يحتفظ بقيم في مسجلات أو يحذف فحوصًا بدت لك حماية. لذلك لا يُصلح سباق البيانات باختبار مرّ مئة مرة؛ يصلح بإزالة السباق بنيويًا: إما بيانات لا تُشارك أصلًا، أو مشاركة محمية بقفل، أو عمليات ذرّية مصممة لهذا. وكل تصميم خيطي سليم يبدأ بسؤال الملكية: من يملك هذه البيانات، ومن يلمسها، وبأي تنسيق؟",
      "أداة التنسيق اليومية هي القفل: `std::mutex` يحمي حالة مشتركة، و`std::lock_guard` يقفله عند الإنشاء ويفتحه عند الخروج من النطاق مهما حدث من استثناءات أو عودات مبكرة، فلا يبقى قفل منسي ممسوكًا. القاعدة أن تحمي القفلُ البياناتِ لا مقاطع الكود: كل وصول للحالة المشتركة — قراءة وكتابة — داخل القفل نفسه، وأصغر نطاق ممكن حتى لا يتحول القفل عنق زجاجة يلغي التوازي. وحين تحتاج قفلين معًا، كتحويل بين حسابين، فالترتيب اليدوي المختلف بين مسارين وصفة جمود (`Deadlock`) كلاسيكية؛ `std::scoped_lock` يقفل أقفالًا متعددة بخوارزمية تتجنب الجمود. ولانتظار حدث — عنصر في طابور، إشارة إغلاق — متغير الشرط (`condition_variable`) ينام بكفاءة بدل دوران يحرق معالجًا، مع فحص شرطه في حلقة أو بصيغة المسند الجاهزة.",
      "الذرّيات (`std::atomic`) عمليات على قيمة واحدة لا تتجزأ ولا تتنازع بمعنى سباق البيانات، وهي مثالية لعدادات وأعلام وحالات بسيطة: عدّاد طلبات، علم إيقاف، مؤشر جاهزية. ترتيب الذاكرة الافتراضي المتسق تسلسليًا (`seq_cst`) هو الأقوى والأسهل فهمًا، ولا تنزل عنه إلى ترتيبات أضعف إلا بقياس يثبت الحاجة وفهم دقيق، لأن أخطاء الترتيب من أصعب الأخطاء إعادة إنتاج. لكن الذرّية ليست قفلًا مصغرًا لكل شيء: تحديث حقلين يجب أن يبدوا معًا، أو فحص ثم تصرف بناء عليه، يحتاج قفلًا أو تصميمًا ذرّيًا مدروسًا بعناية، وإلا حصلت على قيم فردية سليمة وحالة مركبة ممزقة. اسأل دائمًا: هل الثابت الذي أحميه قيمة واحدة أم علاقة بين قيم؟ العلاقات للأقفال غالبًا.",
      "فوق الخيوط الخام طبقة مهام ألطف: `std::async` يشغّل دالة ويرجع `std::future` تحمل نتيجتها أو استثناءها، فيعود الخطأ عبر القناة نفسها بدل ضياعه في خيط صامت، و`future::get` ينتظر ويستلم. لكن `async` ليس مجمع خيوط إنتاجيًا بحد ذاته؛ سياسة الإطلاق وعدد الخيوط قرارات تنفيذ، والأنظمة الجادة تبني أو تستخدم مجمع مهام محدودًا يمنع انفجار الخيوط تحت الحمل. والتصميم الآمن خيطيًا يوثق ضماناته في الواجهة: هل الكائن آمن للقراءة المتزامنة؟ هل كل دالة آمنة من أي خيط؟ أم يلزم قفل خارجي؟ واجهة صامتة عن ضماناتها تجبر كل مستخدم على التخمين، والتخمين في التزامن يعني سباقات. قلّل الحالة المشتركة أصلًا — رسائل وملكية منقولة وبيانات ثابتة — فأسهل سباق يُصلح هو الذي لا يوجد.",
    ],
    explanationEn: [
      "The C++ memory model draws a harsh line everyone touching threads must memorize: if two threads write—or one writes and the other reads—the same memory location without coordination, that is a **data race** and its behavior is undefined, not 'a stale result sometimes'. Undefined means the compiler built its optimizations on the assumption the race never happens, so it may reorder accesses, keep values in registers, or delete checks that looked like protection to you. Therefore a data race is not fixed by a test passing a hundred times; it is fixed by removing the race structurally: data not shared at all, sharing protected by a lock, or atomic operations designed for this. Every sound threaded design starts with the ownership question: who owns this data, who touches it, and with what coordination?",
      "The everyday coordination tool is the lock: std::mutex protects shared state, and std::lock_guard locks it on construction and unlocks on scope exit whatever exceptions or early returns occur, so no forgotten lock stays held. The rule is that the lock protects data, not code regions: every access to the shared state—read and write—inside the same lock, with the smallest possible scope so the lock does not become a bottleneck erasing parallelism. When you need two locks together, like a transfer between accounts, differing manual order between two paths is a classic deadlock recipe; std::scoped_lock locks several mutexes with a deadlock-avoiding algorithm. And for waiting on an event—an item in a queue, a shutdown signal—a condition variable sleeps efficiently instead of spinning burning a processor, with its predicate checked in a loop or the ready predicate form.",
      "Atomics (std::atomic) are operations on a single value that are indivisible and do not race in the data-race sense, ideal for counters, flags and simple states: a request counter, a stop flag, a readiness indicator. The default sequentially consistent memory ordering (seq_cst) is the strongest and easiest to reason about, and you descend to weaker orderings only with measurement proving need and precise understanding, because ordering bugs are among the hardest to reproduce. But an atomic is not a miniature lock for everything: updating two fields that must appear together, or checking then acting on the check, needs a lock or a carefully designed atomic scheme, otherwise you get individually sound values and a torn composite state. Always ask: is the invariant I protect one value or a relation between values? Relations usually belong to locks.",
      "Above raw threads sits a gentler task layer: std::async runs a function and returns a std::future carrying its result or its exception, so errors return through the same channel instead of vanishing in a silent thread, and future::get waits and receives. But async is not by itself a production thread pool; launch policy and thread count are implementation decisions, and serious systems build or use a bounded task pool preventing thread explosion under load. Thread-safe design documents its guarantees in the interface: is the object safe for concurrent reads? Is every function safe from any thread? Or is an external lock required? An interface silent about its guarantees forces every user to guess, and guessing in concurrency means races. Reduce shared state in the first place—messages, moved ownership, immutable data—because the easiest race to fix is the one that does not exist.",
    ],
    sections: [
      {
        title: {
          ar: "خيوط بملكية واضحة: `jthread` وقفل يحمي البيانات",
          en: "Threads with clear ownership: jthread and a lock protecting data",
        },
        paragraphs: {
          ar: [
            "ابدأ بـ`std::jthread` من `C++20` بدل `std::thread` الخام: يضمّ خيطه تلقائيًا عند تدميره فلا ينهي البرنامجَ خيطٌ منسي قابل للضم، ويحمل رمز إيقاف تعاونيًا تطلبه بأدب بدل قتل قسري لا وجود له بأمان. مرّر البيانات للخيط بملكية منقولة أو نسخ مقصود، واحذر المراجع إلى متغيرات محلية قد تموت قبل الخيط؛ مرجع معلق في خيط آخر قنبلة توقيت لا يراها اختبار سريع. واجمع النتائج الجزئية في بنى خاصة بكل خيط ثم ادمجها بعد الضم، بدل تنازع الجميع على مجموع واحد بقفل عند كل خطوة؛ تقليل المشاركة أسرع وأسلم من حمايتها ببراعة.",
            "وحين توجد حالة مشتركة حقيقية، كطابور مهام أو سجل إحصاءات، فالقفل يحميها كلها باتساق: كل قراءة وكل كتابة تحت القفل نفسه، ولا تسريب مرجع أو مؤشر إلى الداخل يسمح بلمسها خارجه. خطأ شائع أن تحمي الكتابة وتترك القراءة «لأنها قراءة فقط»؛ قراءة أثناء كتابة سباق بيانات كامل. وخطأ آخر أن تعيد مرجعًا لعنصر داخل حاوية محمية ثم يستخدمه المستدعي بلا قفل. صمّم واجهة الحالة المشتركة صغيرة ومغلقة: دوال تنفذ العملية كاملة تحت القفل وتعيد قيمًا منسوخة، فيستحيل على المستدعي نسيان الحماية لأنه لا يرى البيانات أصلًا.",
          ],
          en: [
            "Start with std::jthread from C++20 instead of raw std::thread: it joins its thread automatically on destruction, so no forgotten joinable thread terminates the program, and it carries a cooperative stop token you request politely instead of a forcible kill that does not safely exist. Pass data to the thread by moved ownership or deliberate copy, and beware references to locals that may die before the thread; a dangling reference in another thread is a time bomb a quick test will not see. Collect partial results in per-thread structures and merge after joining, instead of everyone contending on one sum with a lock at every step; reducing sharing is faster and safer than protecting it cleverly.",
            "When genuinely shared state exists, like a task queue or statistics registry, the lock protects all of it consistently: every read and every write under the same lock, with no leaked reference or pointer to the inside allowing touch outside it. A common error is protecting writes and leaving reads 'because they are only reads'; reading during a write is a full data race. Another is returning a reference to an element inside a protected container which the caller then uses unlocked. Design the shared state's interface small and closed: functions performing the whole operation under the lock and returning copied values, making it impossible for the caller to forget protection because they never see the data at all.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <mutex>
#include <string>
#include <thread>
#include <unordered_map>
#include <vector>

// Shared state with a closed interface: callers never see the map,
// so they cannot forget the lock. Every access is protected.
class Stats {
public:
    void record(const std::string& key) {
        std::lock_guard lock(mutex_);       // RAII: unlocks on any exit
        ++counts_[key];
    }
    std::size_t get(const std::string& key) const {
        std::lock_guard lock(mutex_);       // reads need the lock too
        auto it = counts_.find(key);
        return it == counts_.end() ? 0 : it->second;
    }
private:
    mutable std::mutex mutex_;
    std::unordered_map<std::string, std::size_t> counts_;
};

int main() {
    Stats stats;
    std::vector<std::jthread> workers;      // joins automatically
    for (int t = 0; t < 4; ++t) {
        workers.emplace_back([&stats, t] {  // stats outlives workers
            for (int i = 0; i < 25000; ++i)
                stats.record(t % 2 ? "odd" : "even");
        });
    }
    workers.clear();                        // join all before reading
    // stats.get("even") == 50000, stats.get("odd") == 50000, always.
    return stats.get("even") == 50000 ? 0 : 1;
}`,
          explanation: {
            ar: "واجهة مغلقة تجعل نسيان القفل مستحيلًا، و`jthread` يضم تلقائيًا، والقراءة محمية كالكتابة؛ النتيجة حتمية رغم أربعة خيوط متنازعة.",
            en: "A closed interface makes forgetting the lock impossible, jthread joins automatically, and reads are protected like writes; the result is deterministic despite four contending threads.",
          },
          expectedOutput:
            "Exit code 0 on every run: even and odd counts are exactly 50000 each, with no lost increments.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قراءة بلا قفل أثناء كتابة سباق كامل",
            en: "Warning: an unlocked read during a write is a full race",
          },
          body: {
            ar: "لا توجد قراءة بريئة لحالة تُكتب بالتزامن. إما القفل نفسه للقراءة والكتابة، أو ذرّية مصممة، أو نسخة ثابتة لا تتغير؛ غير ذلك سلوك غير معرّف مهما بدا يعمل.",
            en: "There is no innocent read of state being written concurrently. Either the same lock for read and write, a designed atomic, or an immutable copy; anything else is undefined behavior however well it seems to work.",
          },
        },
      },
      {
        title: {
          ar: "جمود وذرّيات: قفلان معًا وقيمة واحدة بلا قفل",
          en: "Deadlock and atomics: two locks together and one value lock-free",
        },
        paragraphs: {
          ar: [
            "الجمود يولد من ترتيب قفل مختلف: مسار يقفل الحساب الأول ثم الثاني، ومسار معاكس يقفل الثاني ثم الأول، فينتظر كل منهما الآخر إلى الأبد. الحلول مرتبة بالأفضلية: صمّم بحيث لا تحتاج قفلين معًا أصلًا، أو افرض ترتيبًا عالميًا واحدًا موثقًا يلتزمه الجميع، أو استخدم `std::scoped_lock` الذي يقفل مجموعة أقفال بخوارزمية تتجنب الجمود مهما كان ترتيب الوسائط. وانتبه لأقفال خفية: نداء دالة غريبة أو رد نداء (`Callback`) وأنت ممسك بقفل قد يعيد الدخول إلى حالتك أو يقفل بترتيب معاكس؛ أطلق القفل قبل نداء كود لا تملكه، أو وثّق عقد النداء بوضوح. كثير من جمود الإنتاج ليس في كودك بل عند حدوده.",
            "في المقابل، عدّاد أو علم واحد لا يحتاج قفلًا: `std::atomic` بعمليات مثل `fetch_add` و`store` و`load` يعطي تحديثًا لا يتجزأ بلا سباق، وغالبًا أرخص من قفل متنازع عليه. لكن حدوده صارمة: ذرّيتان منفصلتان لا تصنعان عملية مركبة ذرّية؛ فحص علم ثم تصرف، أو تحديث رصيد وعدد عمليات معًا، قد يرى خيط آخر حالة وسطى ممزقة رغم سلامة كل قيمة وحدها. وحين تتجاوز عدّادًا بسيطًا إلى بروتوكول ذرّي معقد بترتيبات ذاكرة ضعيفة، فأنت تكتب أصعب كود في المهنة؛ اشترِ ذلك بقياس يثبت أن القفل عنق زجاجة فعلًا، واختبر بأدوات كشف سباقات من درس لاحق، ولا تبدأ به أبدًا.",
          ],
          en: [
            "Deadlock is born from differing lock order: one path locks the first account then the second, a reverse path locks second then first, and each waits for the other forever. Solutions in order of preference: design so you never need two locks together at all, impose one documented global order everyone obeys, or use std::scoped_lock which locks a set of mutexes with a deadlock-avoiding algorithm regardless of argument order. Beware hidden locks: calling foreign code or a callback while holding a lock may re-enter your state or lock in reverse order; release the lock before calling code you do not own, or document the calling contract clearly. Much production deadlock is not in your code but at its boundaries.",
            "Conversely, a single counter or flag needs no lock: std::atomic with operations like fetch_add, store and load gives indivisible update without racing, usually cheaper than a contended lock. But its limits are strict: two separate atomics do not make a composite atomic operation; checking a flag then acting, or updating balance and operation count together, may let another thread see a torn intermediate state despite each value alone being sound. And when you go beyond a simple counter to a complex atomic protocol with weak memory orderings, you are writing the hardest code in the profession; buy that with measurement proving the lock is truly the bottleneck, test with race-detection tools from a later lesson, and never start there.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <atomic>
#include <mutex>

struct Account {
    std::mutex mutex;
    long balance = 0;
};

// Transfer needs both locks: scoped_lock avoids ordering deadlock
// no matter which direction the transfer runs.
void transfer(Account& from, Account& to, long amount) {
    if (&from == &to) return;
    std::scoped_lock lock(from.mutex, to.mutex);
    from.balance -= amount;      // both updates appear together
    to.balance += amount;        // invariant protected as a relation
}

// One value, no relation: an atomic counter needs no lock.
class RequestCounter {
public:
    void hit() { count_.fetch_add(1); }        // indivisible
    long total() const { return count_.load(); }
    void requestStop() { stop_.store(true); }
    bool stopping() const { return stop_.load(); }
private:
    std::atomic<long> count_{0};   // default seq_cst ordering
    std::atomic<bool> stop_{false};
};
// Rule: one value -> atomic candidate; relation between
// values -> lock. Never two atomics pretending to be a lock.`,
          explanation: {
            ar: "التحويل علاقة بين قيمتين فيحميه قفلان بـ`scoped_lock`، والعدّاد قيمة واحدة فتحميه ذرّية؛ التمييز بينهما قلب التصميم الخيطي.",
            en: "A transfer is a relation between two values, protected by two locks via scoped_lock, while a counter is one value protected by an atomic; distinguishing them is the heart of threaded design.",
          },
          expectedOutput:
            "Compiles as a unit; concurrent opposite transfers never deadlock, and the counter never loses an increment.",
        },
        table: {
          title: {
            ar: "جدول قرار: أي أداة تنسيق لأي حالة مشتركة؟",
            en: "Decision table: which coordination tool for which shared state?",
          },
          headers: {
            ar: ["الحالة المشتركة", "الأداة الأولى", "لماذا", "الفخ الشائع"],
            en: ["Shared state", "First tool", "Why", "Common trap"],
          },
          rows: [
            {
              cellsAr: [
                "عدّاد أو علم واحد",
                "`std::atomic` افتراضي الترتيب",
                "تحديث لا يتجزأ بلا قفل متنازع",
                "بناء بروتوكول مركب من ذرّيات منفصلة",
              ],
              cellsEn: [
                "One counter or flag",
                "std::atomic, default ordering",
                "Indivisible update, no contended lock",
                "Building a composite protocol from separate atomics",
              ],
            },
            {
              cellsAr: [
                "بنية أو حاوية بحقول مترابطة",
                "`mutex` و`lock_guard` وواجهة مغلقة",
                "الثابت علاقة بين قيم يحميها قفل واحد",
                "حماية الكتابة وترك القراءة بلا قفل",
              ],
              cellsEn: [
                "Struct or container with related fields",
                "mutex, lock_guard, closed interface",
                "The invariant is a relation one lock protects",
                "Protecting writes, leaving reads unlocked",
              ],
            },
            {
              cellsAr: [
                "كائنان يقفلان معًا كتحويل",
                "`std::scoped_lock`",
                "قفل مجموعة دون جمود ترتيبي",
                "ترتيب يدوي مختلف بين مسارين",
              ],
              cellsEn: [
                "Two objects locked together, like transfer",
                "std::scoped_lock",
                "Locks a set without ordering deadlock",
                "Differing manual order between two paths",
              ],
            },
            {
              cellsAr: [
                "انتظار عنصر أو حدث",
                "`condition_variable` بمسند",
                "نوم كفء بدل دوران يحرق معالجًا",
                "فحص الشرط مرة واحدة دون حلقة مسند",
              ],
              cellsEn: [
                "Waiting for an item or event",
                "condition_variable with predicate",
                "Efficient sleep instead of processor-burning spin",
                "Checking the condition once without predicate loop",
              ],
            },
            {
              cellsAr: [
                "مهمة تعيد نتيجة أو خطأ",
                "`std::async` و`future` أو مجمع مهام",
                "النتيجة والاستثناء يعودان بقناة واحدة",
                "متغيرات مشتركة لتمرير النتيجة والخطأ يدويًا",
              ],
              cellsEn: [
                "Task returning a result or error",
                "std::async and future, or a task pool",
                "Result and exception return through one channel",
                "Shared variables passing result and error by hand",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ابقَ على ترتيب الذاكرة الافتراضي",
            en: "Note: stay on the default memory ordering",
          },
          body: {
            ar: "ترتيب `seq_cst` الافتراضي الأقوى والأسهل استدلالًا، وكلفته غالبًا مقبولة. الترتيبات الأضعف تحسين متخصص يحتاج قياسًا وفهمًا عميقًا واختبار سباقات، لا ذوقًا.",
            en: "The default seq_cst ordering is strongest and easiest to reason about, and its cost is usually acceptable. Weaker orderings are a specialist optimization needing measurement, deep understanding and race testing, not taste.",
          },
        },
      },
      {
        title: {
          ar: "مهام تعيد نتائج: `async` و`future` وحدود مجمع الخيوط",
          en: "Tasks returning results: async, future, and thread-pool limits",
        },
        paragraphs: {
          ar: [
            "حين تكون الوحدة مهمة مستقلة تعيد قيمة — تحليل ملف، حساب جزء، طلب شبكة متزامن الواجهة — فـ`std::async` مع `std::future` أنظف من خيط خام ومتغيرات مشتركة: النتيجة والاستثناء يسافران معًا، و`get` نقطة استلام واحدة واضحة، ونسيان الاستلام لا يترك حالة ممزقة. لكن اعرف حدوده بصدق: سياسة الإطلاق الافتراضية قد تنفذ مؤجلًا أو بخيط جديد بقرار تنفيذ، وكل مهمة خيط محتمل بلا سقف، فعشرة آلاف مهمة تعني عشرة آلاف خيط تنهار بها الذاكرة والجدولة. أنظمة الإنتاج تستخدم مجمع خيوط محدودًا بطابور مهام وضغط عكسي عند الامتلاء، سواء بنيته بعناية أو أخذته من مكتبة ناضجة؛ `async` أداة مهام قليلة، لا بنية خادم كاملة.",
            "ووثّق ضمانات السلامة الخيطية في واجهاتك كما توثق الملكية: عبارات صريحة مثل «آمن للقراءة المتزامنة، والكتابة تحتاج قفلًا خارجيًا» أو «كل الدوال آمنة من أي خيط» أو «غير آمن خيطيًا: كائن لكل خيط». هذا التوثيق عقد يمنع سباقات مستقبلية أكثر مما تمنعها أي أداة، لأن أغلب السباقات تولد من افتراض مستخدم لم يجد إجابة مكتوبة. وراجع عند كل تغيير: هل أضفت حالة مشتركة جديدة؟ هل وسّعت نطاق قفل حتى صار عنق زجاجة؟ هل ناديت كودًا غريبًا وأنت ممسك بقفل؟ أسئلة مراجعة ثابتة في فريقك أرخص من مطاردة جمود نادر في إنتاج بعد أشهر.",
          ],
          en: [
            "When the unit is an independent task returning a value—parsing a file, computing a part, a synchronous-interface network request—std::async with std::future is cleaner than a raw thread and shared variables: result and exception travel together, get is one clear receiving point, and forgetting to receive leaves no torn state. But know its limits honestly: the default launch policy may execute deferred or on a new thread by implementation decision, and every task is a potential thread with no ceiling, so ten thousand tasks mean ten thousand threads collapsing memory and scheduling. Production systems use a bounded thread pool with a task queue and backpressure when full, whether carefully built or taken from a mature library; async is a few-tasks tool, not a complete server architecture.",
            "Document thread-safety guarantees in your interfaces as you document ownership: explicit statements like 'safe for concurrent reads; writes need an external lock' or 'all functions safe from any thread' or 'not thread-safe: one object per thread'. This documentation is a contract preventing more future races than any tool, because most races are born from a user's assumption finding no written answer. And review at every change: did I add new shared state? Did I widen a lock's scope until it became a bottleneck? Did I call foreign code while holding a lock? Fixed review questions in your team are cheaper than chasing a rare deadlock in production months later.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <future>
#include <stdexcept>
#include <string>
#include <vector>

long parseAmount(const std::string& text) {
    if (text.empty()) throw std::invalid_argument("empty amount");
    return std::stol(text);
}

int main() {
    // Few independent tasks: async + future is clean and safe.
    std::vector<std::future<long>> pending;
    for (const char* text : {"120", "30", "7"}) {
        pending.push_back(std::async(std::launch::async,
                                     parseAmount, std::string(text)));
    }
    long total = 0;
    try {
        for (auto& future : pending) total += future.get();
    } catch (const std::exception&) {
        // The task's exception rethrows here, in the receiving
        // thread, instead of vanishing inside a silent worker.
        return 1;
    }
    // total == 157. For thousands of tasks, replace async with a
    // bounded thread pool: queue + backpressure, not thread flood.
    return total == 157 ? 0 : 1;
}`,
          explanation: {
            ar: "المهام القليلة المستقلة تعيد نتائجها واستثناءاتها عبر `future` بقناة واحدة؛ آلاف المهام تحتاج مجمعًا محدودًا لا فيضان خيوط.",
            en: "Few independent tasks return results and exceptions through future in one channel; thousands of tasks need a bounded pool, not a thread flood.",
          },
          expectedOutput:
            "Exit code 0 with total 157; an empty input would rethrow invalid_argument at future.get() in the main thread.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: قلّل المشاركة قبل حمايتها ببراعة",
            en: "Tip: reduce sharing before protecting it cleverly",
          },
          body: {
            ar: "نتائج جزئية خاصة بكل خيط تُدمج بعد الضم، وبيانات ثابتة تُشارك بحرية، وملكية تنتقل بالرسائل: كلها تلغي أقفالًا وسباقات قبل أن تولد. أذكى قفل هو الذي لا تحتاجه.",
            en: "Per-thread partial results merged after joining, immutable data shared freely, ownership moved by messages: all remove locks and races before they are born. The smartest lock is the one you do not need.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "اعتبار سباق البيانات نتيجة قديمة مقبولة",
          en: "Treating a data race as an acceptable stale result",
        },
        body: {
          ar: "سباق البيانات سلوك غير معرّف: المترجم افترض غيابه وبنى تحسيناته عليه. اختبار مرّ اليوم لا يثبت شيئًا عن بناء الغد أو معالج آخر؛ أزل السباق بنيويًا.",
          en: "A data race is undefined behavior: the compiler assumed its absence and built optimizations on that. A test passing today proves nothing about tomorrow's build or another processor; remove the race structurally.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تمرير مراجع لمتغيرات محلية إلى خيوط",
          en: "Passing references to locals into threads",
        },
        body: {
          ar: "مرجع لمتغير قد يموت قبل انتهاء الخيط قنبلة توقيت. انقل الملكية أو انسخ مقصودًا أو اضمن عمرًا أطول من الخيط ووثّقه؛ العمر عقد لا مصادفة.",
          en: "A reference to a variable that may die before the thread ends is a time bomb. Move ownership, copy deliberately, or guarantee a lifetime longer than the thread and document it; lifetime is a contract, not coincidence.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "فيضان خيوط من مهام غير محدودة",
          en: "Thread flood from unbounded tasks",
        },
        body: {
          ar: "كل مهمة بخيط جديد بلا سقف تنهار تحت حمل حقيقي ذاكرة وجدولة. الأنظمة الجادة مجمع محدود بطابور وضغط عكسي؛ `async` وحده ليس بنية خادم.",
          en: "Every task on a new thread with no ceiling collapses under real load in memory and scheduling. Serious systems use a bounded pool with queue and backpressure; async alone is not server architecture.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: طابور مهام آمن خيطيًا بمتغير شرط",
          en: "Exercise 1: a thread-safe task queue with a condition variable",
        },
        prompt: {
          ar: "ابنِ طابورًا محدودًا أو غير محدود بواجهة مغلقة: منتجون يدفعون مهام نصية ومستهلكون يسحبونها بانتظار متغير شرط، مع إغلاق نظيف يوقظ الجميع وينهي الخيوط دون جمود أو دوران.",
          en: "Build a bounded or unbounded queue with a closed interface: producers push text tasks and consumers pop them waiting on a condition variable, with clean shutdown waking everyone and ending threads without deadlock or spinning.",
        },
        requirements: {
          ar: [
            "كل وصول للطابور تحت قفل واحد، وانتظار بصيغة مسند تتحمل الاستيقاظ الزائف والإغلاق.",
            "إغلاق معلن يوقظ كل المنتظرين، وخيوط تنتهي وتُضم كلها قبل قراءة النتائج.",
            "اختبار ضغط: منتجون ومستهلكون متعددون، وعدد مهام معالج حتمي يساوي المدفوع بالضبط.",
          ],
          en: [
            "Every queue access under one lock, waiting with a predicate form tolerating spurious wakeups and shutdown.",
            "Declared shutdown waking all waiters, with threads ending and all joined before reading results.",
            "A stress test: multiple producers and consumers, with processed task count deterministically equal to pushed.",
          ],
        },
        hint: {
          ar: "المسند شرط مركب: الطابور غير فارغ أو الإغلاق معلن؛ وبعد الاستيقاظ ميّز بين مهمة حقيقية وإشارة إنهاء فارغة.",
          en: "The predicate is composite: queue non-empty or shutdown declared; after waking, distinguish a real task from an empty termination signal.",
        },
        solution: {
          language: "cpp",
          code: `#include <condition_variable>
#include <mutex>
#include <optional>
#include <queue>
#include <string>

class TaskQueue {
public:
    void push(std::string task) {
        {
            std::lock_guard lock(mutex_);
            queue_.push(std::move(task));
        }
        ready_.notify_one();          // wake one consumer
    }
    std::optional<std::string> pop() {
        std::unique_lock lock(mutex_);
        ready_.wait(lock, [this] {    // predicate: no lost wakeup
            return closed_ || !queue_.empty();
        });
        if (queue_.empty()) return std::nullopt;  // shutdown
        std::string task = std::move(queue_.front());
        queue_.pop();
        return task;
    }
    void close() {
        {
            std::lock_guard lock(mutex_);
            closed_ = true;
        }
        ready_.notify_all();          // wake everyone to exit
    }
private:
    std::mutex mutex_;
    std::condition_variable ready_;
    std::queue<std::string> queue_;
    bool closed_ = false;
};`,
          explanation: {
            ar: "قفل واحد يحمي الطابور وعلم الإغلاق، ومسند انتظار يمنع ضياع الإيقاظ، وإغلاق يوقظ الجميع؛ نمط الطابور الذي تبنى عليه مجمعات الخيوط.",
            en: "One lock protects queue and shutdown flag, a wait predicate prevents lost wakeups, and shutdown wakes everyone; the queue pattern thread pools are built on.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: شخّص سباقات وجمودًا في كود معطى",
          en: "Exercise 2: diagnose races and deadlock in given code",
        },
        prompt: {
          ar: "اكتب بنفسك ثلاث قطع كود خاطئة مقصودة — عدّاد مشترك بلا حماية، وقراءة بلا قفل أثناء كتابة، وتحويلان بقفلين بترتيب معاكس — ثم أصلح كلًا منها بالأداة المناسبة واشرح لماذا الإصلاح بنيوي لا تجميلي.",
          en: "Write three deliberately faulty code pieces yourself—an unprotected shared counter, an unlocked read during a write, and two transfers locking in reverse order—then fix each with the right tool and explain why the fix is structural, not cosmetic.",
        },
        requirements: {
          ar: [
            "تسمية كل خطأ بدقة: سباق بيانات سلوك غير معرّف، أو جمود ترتيبي، لا وصف عام «مشكلة خيوط».",
            "إصلاح العدّاد بذرّية أو قفل مع تبرير، والقراءة بقفل نفسه أو نسخة ثابتة، والتحويل بـ`scoped_lock`.",
            "اختبار ضغط لكل إصلاح بنتيجة حتمية، وتشغيل متكرر لا مرة واحدة محظوظة.",
          ],
          en: [
            "Naming each fault precisely: data race as undefined behavior, or ordering deadlock, not a vague 'thread problem'.",
            "Fixing the counter with atomic or lock with justification, the read with the same lock or immutable copy, and the transfer with scoped_lock.",
            "A stress test per fix with deterministic result, run repeatedly, not one lucky run.",
          ],
        },
        hint: {
          ar: "اسأل عن كل حالة مشتركة: قيمة واحدة أم علاقة بين قيم؟ الإجابة تختار الذرّية أو القفل، وسؤال الترتيب يكشف الجمود قبل حدوثه.",
          en: "Ask of each shared state: one value or a relation between values? The answer chooses atomic or lock, and the ordering question exposes deadlock before it happens.",
        },
        solution: {
          language: "cpp",
          code: `#include <atomic>
#include <mutex>

// Fault 1: plain long counter incremented by many threads
//   -> data race, undefined behavior, lost increments.
// Fix: one value, so an atomic is the honest tool.
std::atomic<long> hits{0};
void hit() { hits.fetch_add(1); }

// Fault 2: balance read unlocked while transfers write it
//   -> data race even though it is 'only a read'.
// Fix: read under the same mutex that protects writes,
// or publish an immutable snapshot for lock-free readers.

// Fault 3: transfer A->B locks A then B; B->A locks B then A
//   -> ordering deadlock under concurrency.
// Fix: std::scoped_lock(a.mutex, b.mutex) in both directions,
// which locks the set with a deadlock-avoiding algorithm.
// Each fix removes the fault structurally: no test luck,
// no timing hope, no 'it worked on my machine'.`,
          explanation: {
            ar: "ثلاثة أخطاء بثلاث أدوات: ذرّية لقيمة واحدة، وقفل نفسه للقراءة والكتابة، و`scoped_lock` لجمود الترتيب؛ التشخيص الدقيق نصف الإصلاح.",
            en: "Three faults, three tools: atomic for one value, the same lock for read and write, scoped_lock for ordering deadlock; precise diagnosis is half the fix.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سباق البيانات سلوك غير معرّف لا نتيجة قديمة؛ يزال بنيويًا بإلغاء المشاركة أو قفل أو ذرّية مصممة.",
      "القفل يحمي البيانات كلها قراءة وكتابة بواجهة مغلقة، و`lock_guard` يضمن الفتح، و`scoped_lock` يمنع جمود القفلين.",
      "قيمة واحدة مرشحة لذرّية بترتيب افتراضي؛ علاقة بين قيم تحتاج قفلًا، وذرّيتان لا تصنعان عملية مركبة.",
      "`async` و`future` لمهام قليلة تعيد نتيجة واستثناء؛ آلاف المهام تحتاج مجمعًا محدودًا بضغط عكسي.",
      "وثّق ضمانات السلامة الخيطية في الواجهة، وقلّل الحالة المشتركة أصلًا؛ أذكى قفل الذي لا تحتاجه.",
    ],
    takeawaysEn: [
      "A data race is undefined behavior, not a stale result; it is removed structurally by eliminating sharing, a lock, or a designed atomic.",
      "The lock protects all the data, read and write, behind a closed interface; lock_guard guarantees unlocking, and scoped_lock prevents two-lock deadlock.",
      "One value is an atomic candidate with default ordering; a relation between values needs a lock, and two atomics do not make a composite operation.",
      "async and future suit few tasks returning result and exception; thousands of tasks need a bounded pool with backpressure.",
      "Document thread-safety guarantees in the interface, and reduce shared state first; the smartest lock is the one you do not need.",
    ],
    glossary: [
      {
        term: "Data Race",
        definition: {
          ar: "سباق بيانات: وصولان متزامنان لموقع واحد أحدهما كتابة دون تنسيق، وسلوكه غير معرّف في نموذج ذاكرة `C++`.",
          en: "Data race: two concurrent accesses to one location, one a write, without coordination; its behavior is undefined in the C++ memory model.",
        },
      },
      {
        term: "Mutex",
        definition: {
          ar: "قفل استبعاد متبادل: يملكه خيط واحد في كل مرة، فيحمي حالة مشتركة من اللمس المتزامن غير المنسق.",
          en: "Mutex: a mutual-exclusion lock owned by one thread at a time, protecting shared state from uncoordinated concurrent touch.",
        },
      },
      {
        term: "Deadlock",
        definition: {
          ar: "جمود: خيوط ينتظر كل منها قفلًا يمسكه الآخر إلى الأبد، وسببه الشائع ترتيب قفل مختلف بين مسارين.",
          en: "Deadlock: threads each waiting forever for a lock the other holds, commonly caused by differing lock order between two paths.",
        },
      },
      {
        term: "Atomic",
        definition: {
          ar: "ذرّية: عملية على قيمة واحدة لا تتجزأ ولا تتنازع كسباق بيانات، بترتيب ذاكرة افتراضي متسق تسلسليًا.",
          en: "Atomic: an operation on one value that is indivisible and does not race as a data race, with default sequentially consistent ordering.",
        },
      },
      {
        term: "Future",
        definition: {
          ar: "مستقبل: قناة استلام نتيجة مهمة خيطية أو استثنائها، ينتظرها `get` في الخيط المستلم مرة واحدة.",
          en: "Future: a channel receiving a threaded task's result or exception, waited on once by get in the receiving thread.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// cpp-concurrency-threads-demo.js
// Simulates lost increments from an unprotected counter versus
// an atomic counter, by interleaving read-modify-write steps.

// Each increment = read, add, write. Interleaving two threads
// at step granularity shows how updates vanish without a lock.
function simulate(threads, increments, atomic) {
  let counter = 0;
  if (atomic) {
    counter = threads * increments; // indivisible: nothing lost
    return counter;
  }
  // Deterministic bad interleaving: all threads read the same
  // value, then all write value+1, once per round.
  for (let round = 0; round < increments; round++) {
    const seen = [];
    for (let t = 0; t < threads; t++) seen.push(counter);
    for (let t = 0; t < threads; t++) counter = seen[t] + 1;
  }
  return counter;
}

const threads = 4;
const increments = 25000;
const expected = threads * increments;
const racy = simulate(threads, increments, false);
const safe = simulate(threads, increments, true);
console.log("expected total:", expected);
console.log("unprotected counter:", racy, "(lost", expected - racy + ")");
console.log("atomic counter:", safe, "(lost", expected - safe + ")");

// Deadlock shape: two paths locking in opposite order.
console.log("path 1 locks: accountA -> accountB");
console.log("path 2 locks: accountB -> accountA");
console.log("result: each waits forever. Fix: scoped_lock both,");
console.log("or one documented global lock order for everyone.");
console.log("In C++ a data race is undefined behavior, not merely");
console.log("a lost update: this simulation shows the mildest face.");`,
    quiz: [
      {
        questionAr:
          "عدّاد طلبات `long` عادي تزيده ثمانية خيوط، والاختبار يمر غالبًا لكن المجموع ينقص أحيانًا. ما الحكم والإصلاح؟",
        questionEn:
          "A plain long request counter is incremented by eight threads; tests usually pass but the total sometimes falls short. What is the verdict and fix?",
        optionsAr: [
          "عيب عتاد نادر؛ أعد تشغيل الاختبار حتى يمر",
          "زيادة برمجية صحيحة لكن الجدولة غير عادلة؛ زد أولوية الخيوط",
          "سباق بيانات وسلوك غير معرّف؛ اجعله `std::atomic` أو احمه بقفل، فالقيمة الواحدة مرشحة ذرّية مثالية",
          "المشكلة في طباعة المجموع لا في العدّاد نفسه",
        ],
        optionsEn: [
          "A rare hardware fault; rerun the test until it passes",
          "The increment is correct but scheduling is unfair; raise thread priorities",
          "A data race and undefined behavior; make it std::atomic or guard it with a lock, as one value is an ideal atomic candidate",
          "The problem is printing the total, not the counter itself",
        ],
        answer: 2,
        explanationAr:
          "الزيادة قراءة وتعديل وكتابة؛ تزامنها بلا تنسيق سباق بيانات. ذرّية واحدة تزيله بنيويًا، ومرور الاختبار غالبًا لا يبرئ الكود.",
        explanationEn:
          "Increment is read, modify, write; concurrent without coordination it is a data race. One atomic removes it structurally, and tests usually passing does not acquit the code.",
      },
      {
        questionAr:
          "تحويلات بين حسابين تتجمد نادرًا تحت الحمل، وكل تحويل يقفل حساب المصدر ثم الهدف. ما السبب والعلاج؟",
        questionEn:
          "Transfers between two accounts rarely freeze under load, and each transfer locks source account then target. What is the cause and cure?",
        optionsAr: [
          "الذاكرة تنفد؛ زد حجم الكومة",
          "الأقفال بطيئة؛ احذفها واعتمد على الحظ",
          "الخيوط كثيرة؛ قلّلها إلى خيط واحد دائمًا",
          "جمود ترتيبي: اتجاهان يقفلان بترتيب معاكس؛ استخدم `scoped_lock` للقفلين معًا أو ترتيبًا عالميًا موثقًا",
        ],
        optionsEn: [
          "Memory runs out; grow the heap",
          "Locks are slow; delete them and rely on luck",
          "Too many threads; always reduce to one thread",
          "Ordering deadlock: two directions lock in reverse order; use scoped_lock for both together or one documented global order",
        ],
        answer: 3,
        explanationAr:
          "تحويل من الأول للثاني وآخر معاكس قد يمسك كل منهما قفلًا وينتظر الآخر. قفل المجموعة دفعة واحدة يلغي الانتظار الدائري بنيويًا.",
        explanationEn:
          "A transfer one way and another reverse may each hold one lock and wait for the other. Locking the set at once removes circular waiting structurally.",
      },
      {
        questionAr:
          "فريق يستخدم ذرّيتين منفصلتين لرصيد وعدد عمليات، ويقرأهما معًا لعرض حالة الحساب، فتظهر حالات وسطى مستحيلة. ما الخلل؟",
        questionEn:
          "A team uses two separate atomics for balance and operation count, reading them together to display account state, and impossible intermediate states appear. What is the flaw?",
        optionsAr: [
          "الثابت علاقة بين قيمتين، وذرّيتان منفصلتان لا تصنعان عملية مركبة؛ يلزم قفل يحمي العلاقة كلها",
          "الذرّيات معطلة في هذا المترجم ويجب استبدالها بمتغيرات عادية",
          "ترتيب الذاكرة الافتراضي ضعيف ويحتاج تقوية",
          "العرض يحتاج خيطًا ثالثًا ليتوسط القراءتين",
        ],
        optionsEn: [
          "The invariant is a relation between two values, and two separate atomics do not make a composite operation; a lock protecting the whole relation is needed",
          "Atomics are broken in this compiler and must be replaced with plain variables",
          "Default memory ordering is too weak and needs strengthening",
          "Display needs a third thread mediating the two reads",
        ],
        answer: 0,
        explanationAr:
          "كل قيمة سليمة وحدها والحالة المركبة ممزقة. العلاقات بين القيم للأقفال؛ الذرّية تحمي قيمتها فقط لا اتساق جارتها.",
        explanationEn:
          "Each value is sound alone and the composite state is torn. Relations between values belong to locks; an atomic protects only its value, not its neighbor's consistency.",
      },
      {
        questionAr:
          "خدمة تطلق `std::async` لكل طلب وارد بلا سقف، وتنهار ذاكرة وجدولة عند ذروة الحمل. ما التصميم الصحيح؟",
        questionEn:
          "A service launches std::async for every incoming request with no ceiling, and collapses in memory and scheduling at peak load. What is the right design?",
        optionsAr: [
          "خيوط أكثر حتى لا ينتظر أي طلب",
          "مجمع خيوط محدود بطابور مهام وضغط عكسي عند الامتلاء، فالطلبات الزائدة تنتظر أو تُرفض بسياسة معلنة",
          "حذف `future` حتى لا تتراكم النتائج",
          "تشغيل كل طلب في عملية منفصلة دائمًا",
        ],
        optionsEn: [
          "More threads so no request ever waits",
          "A bounded thread pool with a task queue and backpressure when full, so excess requests wait or are rejected by declared policy",
          "Deleting the futures so results do not accumulate",
          "Running every request in a separate process always",
        ],
        answer: 1,
        explanationAr:
          "خيط لكل طلب بلا سقف فيضان موارد. المجمع المحدود يطابق التوازي مع العتاد ويحوّل الذروة إلى انتظار أو رفض معلن بدل انهيار.",
        explanationEn:
          "A thread per request with no ceiling is a resource flood. A bounded pool matches parallelism to hardware and turns peaks into waiting or declared rejection instead of collapse.",
      },
    ],
  },
  {
    slug: "cpp-files-io-serialization",
    titleAr:
      "الملفات والإدخال والإخراج والتسلسل في `C++`: `fstream` والثنائي مقابل النصي و`filesystem` والتحليل الدفاعي وقرار صيغة التسلسل",
    titleEn:
      "Files, I/O and serialization in C++: fstream, binary versus text, filesystem, defensive parsing, and the serialization format decision",
    summaryAr:
      "البرنامج الذي لا يلمس ملفات لعبة؛ برنامج الإنتاج يقرأ إعدادات وسجلات وبيانات مستخدم، وكلها مدخلات لا يملكها ولا يثق بها. نبني الدرس على انضباط الإدخال والإخراج في `C++`: تيارات `fstream` بفتح صريح الوضع وفحص نجاح قبل أي استخدام، والفرق الجوهري بين النصي الذي يترجم نهايات الأسطر ويصلح للبشر والثنائي الذي يحفظ البايتات كما هي ويصلح للبيانات، مع تحذير أن كتابة بنية خام إلى ملف ليست تسلسلًا بل رهان على الحشو وترتيب البايتات وإصدار المترجم. ثم مكتبة `filesystem` من `C++17` للمسارات والأحجام والتكرار الآمن على المجلدات دون تجميع سلاسل يدوي هش. ونعالج التحليل الدفاعي: حدود أحجام، وفحص كل قراءة، ورفض مدخلات فاسدة برسائل واضحة لا انهيار. ونختم بقرار صيغة التسلسل بين نصي مقروء وثنائي مدمج ومكتبات `JSON` ناضجة، ومعالجة أخطاء الإدخال والإخراج بلا صمت.",
    summaryEn:
      "A program touching no files is a toy; a production program reads configuration, logs and user data, all inputs it neither owns nor trusts. We build the lesson on I/O discipline in C++: fstream streams with explicit open mode and success checked before any use, and the essential difference between text mode translating line endings and suiting humans, and binary mode preserving bytes as-is and suiting data, with the warning that writing a raw struct to a file is not serialization but a bet on padding, byte order and compiler version. Then the C++17 filesystem library for paths, sizes and safe directory iteration without fragile manual string assembly. We treat defensive parsing: size limits, checking every read, and rejecting corrupt input with clear messages, not crashes. We close with the serialization format decision between readable text, compact binary and mature JSON libraries, and handling I/O errors without silence.",
    duration: "75 دقيقة",
    source: "https://en.cppreference.com/w/cpp/filesystem",
    prerequisitesAr: [
      "إتقان التيارات الأساسية والسلاسل والحاويات من الوحدات السابقة، وفهم الاستثناءات وقيم الإرجاع لمعالجة الأخطاء.",
      "فهم تمثيل البيانات في الذاكرة: أحجام الأنواع وحشو البنى (`Padding`)، لأن كتابة البايتات الخام تكشف هذه التفاصيل كلها.",
      "درس الأداء السابق عن التخصيص والمخازن، لأن قراءة ملفات كبيرة سطرًا سطرًا أو دفعة واحدة قرار أداء وذاكرة.",
    ],
    prerequisitesEn: [
      "Mastery of basic streams, strings and containers from earlier units, and understanding of exceptions and return values for error handling.",
      "Understanding of data representation in memory: type sizes and struct padding, because writing raw bytes exposes all these details.",
      "The previous performance lesson on allocation and buffers, because reading large files line by line or all at once is a performance and memory decision.",
    ],
    objectivesAr: [
      "فتح ملفات بـ`fstream` بوضع صريح وفحص النجاح، وإغلاقها بـ`RAII` دون فقدان بيانات مخزنة مؤقتًا.",
      "التمييز بين الوضعين النصي والثنائي واختيار الصحيح، وشرح لماذا كتابة بنية خام ليست صيغة ملف مستقرة.",
      "استخدام `std::filesystem` للمسارات والأحجام وإنشاء المجلدات والتكرار عليها مع معالجة أخطائها.",
      "تحليل مدخلات ملفات دفاعيًا: حدود وفحص كل قراءة ورفض الفاسد برسالة موضعية واضحة.",
      "اتخاذ قرار صيغة تسلسل موثق بين نصي وثنائي ومكتبة `JSON`، مع إصدار صيغة يسمح بالتطور.",
    ],
    objectivesEn: [
      "Open files with fstream in explicit mode, check success, and close via RAII without losing buffered data.",
      "Distinguish text and binary modes and choose correctly, explaining why writing a raw struct is not a stable file format.",
      "Use std::filesystem for paths, sizes, creating directories and iterating them, handling its errors.",
      "Parse file input defensively: limits, checking every read, and rejecting the corrupt with a clear located message.",
      "Make a documented serialization format decision between text, binary and a JSON library, with format versioning allowing evolution.",
    ],
    explanationAr: [
      "أول انضباط في إدخال وإخراج `C++` أن الفتح قد يفشل صامتًا إن لم تسأل: تيار `std::ifstream` على مسار غير موجود لا يرمي استثناء افتراضيًا، بل يدخل حالة فشل تجعل كل قراءة لاحقة فارغة، فيبدو البرنامج وكأن الملف خالٍ. لذلك افحص نجاح الفتح فورًا، وافحص كل قراءة تعتمد عليها، وميّز نهاية الملف الطبيعية عن خطأ قراءة حقيقي. واختر وضع الفتح صراحة: نصي (`ios::text` ضمنيًا) يترجم نهايات الأسطر بين الأنظمة ويصلح لملفات يقرأها بشر، وثنائي (`ios::binary`) يحفظ البايتات كما هي ويصلح لبيانات وصور وأي محتوى لا معنى لترجمته. خلط الوضعين يفسد بيانات ثنائية على أنظمة تترجم، ويزرع فروق أسطر غامضة في نصوص. و`RAII` يغلق التيار عند الخروج من النطاق، لكن الإغلاق الضمني يخفي فشل الكتابة الأخيرة؛ حين تهم البيانات افحص حالة التيار بعد الكتابة والإغلاق الصريح.",
      "الفخ الأشهر أن كتابة بنية خام بذاكرتها إلى ملف — `write` على عنوان بنية وحجمها — تبدو تسلسلًا سريعًا وهي رهان خاسر: حشو البنية يختلف بالمترجم والأعلام، وترتيب بايتات الأعداد يختلف بالمعالج، وأحجام الأنواع قد تتغير، والمؤشرات داخل البنية عناوين بلا معنى بعد إعادة التشغيل. صيغة ملف حقيقية قرار موثق: حقول مرتبة بأنواع ثابتة الحجم مثل `uint32_t`، وترتيب بايتات معلن، ورقم إصدار في الترويسة يسمح بقراءة القديم أو رفضه بوضوح، وأطوال مفحوصة قبل التخصيص. كل ما دون ذلك ملف يقرأه برنامجك اليوم على جهازك اليوم فقط، وينهار صامتًا عند أول ترقية أو نقل. التسلسل عقد مع المستقبل، لا تفريغ ذاكرة.",
      "مكتبة `std::filesystem` من `C++17` أنهت عصر تجميع المسارات بالسلاسل: نوع `path` يركّب المكونات بمشغل القسمة، ويسأل عن الوجود والحجم ونوع العنصر، وينشئ مجلدات، ويكرر على محتويات مجلد بمرور آمن. لكنها واجهة نظام تشغيل حقيقية بأخطاء حقيقية: صلاحيات مرفوضة، ومسارات تختفي بين الفحص والاستخدام، وروابط رمزية تقود خارج ما ظننت. استخدم صيغ `error_code` حين يكون الفشل متوقعًا تريد معالجته محليًا، وصيغ الاستثناء حين يكون الفشل استثنائيًا فعلًا، ولا تفترض أن فحص الوجود ثم الفتح خطوة ذرّية واحدة؛ افتح وعالج فشل الفتح نفسه. والمسارات القادمة من مستخدم مدخل غير موثوق: طبّعها وقيّدها داخل جذر مسموح قبل أن تفتح بها ملفات، وإلا صار برنامجك باب قراءة لأي ملف على الجهاز.",
      "التحليل الدفاعي يفترض أن الملف فاسد أو عدائي حتى يثبت العكس: حدّد حجمًا أقصى قبل قراءة ملف كامل في الذاكرة حتى لا يبتلع ملف عملاق عمليتك، وافحص كل طول معلن داخل الصيغة قبل التخصيص بناء عليه، وتحقق من كل قيمة في نطاقها المعقول، وارفض برسالة تذكر الموضع والسبب بدل انهيار أو قبول صامت لبيانات ممزقة. وقرار صيغة التسلسل نفسه موازنة موثقة: نصي مقروء كـ`JSON` أو `CSV` يصلح للإعدادات والتبادل والتصحيح البشري بكلفة حجم وتحليل، وثنائي مدمج يصلح لحجم وسرعة بكلفة أدوات وفحص، ومكتبات `JSON` ناضجة في منظومة `C++` — مثل مكتبات معروفة واسعة الاستخدام — توفر تحليلًا مختبرًا بدل كتابة محلل يدوي يلد ثغرات. لا تكتب محلل صيغة معقدة بيدك في إنتاج؛ اختر مكتبة، وثبّت إصدار صيغتك، واختبر ملفات فاسدة عمدًا كما تختبر السليمة.",
    ],
    explanationEn: [
      "The first discipline in C++ I/O is that opening may fail silently if you do not ask: an std::ifstream on a nonexistent path throws no exception by default, but enters a fail state making every later read empty, so the program looks as if the file were blank. Therefore check open success immediately, check every read you depend on, and distinguish natural end-of-file from a real read error. Choose the open mode explicitly: text (ios::text implicitly) translates line endings between systems and suits files humans read, binary (ios::binary) preserves bytes as-is and suits data, images and any content translation makes no sense for. Mixing modes corrupts binary data on translating systems and plants mysterious line differences in text. RAII closes the stream at scope exit, but implicit closing hides final write failure; when data matters, check stream state after writing and explicit close.",
      "The most famous trap is that writing a raw struct's memory to a file—write on a struct's address and size—looks like fast serialization and is a losing bet: struct padding differs by compiler and flags, number byte order differs by processor, type sizes may change, and pointers inside the struct are meaningless addresses after restart. A real file format is a documented decision: fields ordered with fixed-size types like uint32_t, declared byte order, a version number in the header allowing old files to be read or clearly rejected, and lengths checked before allocation. Anything less is a file only your program today on your machine today can read, collapsing silently at the first upgrade or move. Serialization is a contract with the future, not a memory dump.",
      "The std::filesystem library from C++17 ended the era of assembling paths with strings: the path type composes components with the division operator, asks about existence, size and entry type, creates directories, and iterates directory contents safely. But it is a real operating-system interface with real errors: denied permissions, paths vanishing between check and use, and symbolic links leading outside what you assumed. Use error_code forms when failure is expected and handled locally, exception forms when failure is truly exceptional, and never assume checking existence then opening is one atomic step; open and handle the open failure itself. And user-supplied paths are untrusted input: normalize and confine them inside an allowed root before opening files with them, or your program becomes a reading door to any file on the machine.",
      "Defensive parsing assumes the file is corrupt or hostile until proven otherwise: set a maximum size before reading a whole file into memory so a giant file does not swallow your process, check every declared length inside the format before allocating based on it, validate every value in its sane range, and reject with a message naming position and reason instead of crashing or silently accepting torn data. The serialization format decision itself is a documented balance: readable text like JSON or CSV suits configuration, exchange and human debugging at size and parsing cost, compact binary suits size and speed at tooling and inspection cost, and mature JSON libraries in the C++ ecosystem—well-known widely used ones—provide tested parsing instead of a hand-written parser breeding vulnerabilities. Never hand-write a complex format parser in production; choose a library, version your format, and test deliberately corrupt files as you test sound ones.",
    ],
    sections: [
      {
        title: {
          ar: "فتح صريح وفحص فوري: نصي للبشر وثنائي للبيانات",
          en: "Explicit open and immediate check: text for humans, binary for data",
        },
        paragraphs: {
          ar: [
            "اكتب كل فتح ملف بثلاث خطوات لا تنفصل: وضع صريح، وفحص نجاح فوري برسالة تذكر المسار، وقراءات مفحوصة تميز نهاية الملف عن الفشل. قراءة الأسطر بـ`std::getline` في حلقة شرطها القراءة نفسها نمط سليم، بينما فحص `eof` قبل القراءة يولّد سطرًا أخيرًا مكررًا أو فارغًا كلاسيكيًا. وللكتابة، افحص حالة التيار بعد الكتابة وقبل اعتبار البيانات محفوظة؛ قرص ممتلئ أو صلاحية منتهية أثناء الكتابة فشل صامت إن لم تسأل، وبرنامج يعلن «حُفظ» دون فحص يكذب على مستخدمه. وحين تكون الكتابة تحديثًا لملف مهم، اكتب إلى ملف مؤقت ثم أعد تسميته فوق الأصلي، فيبقى الأصلي سليمًا إن انهار البرنامج أو انقطعت الطاقة وسط الكتابة.",
            "اختيار الوضع قرار محتوى لا ذوق: إعدادات وسجلات وتقارير يقرأها بشر ويحررونها نصية، وصور وبيانات مدمجة وصيغ ثنائية مصممة ثنائية دائمًا. على أنظمة لا تترجم نهايات الأسطر قد لا يظهر الفرق في اختبارك، ثم يفسد ملف منقول إلى نظام يترجم؛ الصراحة في الوضع تحميك من بيئة لم تختبرها. وانتبه لترميز النص: `C++` لا يفرض ترميزًا على السلاسل، فاتفق على `UTF-8` ووثّقه في صيغتك، وعامل البايتات غير الصالحة في مدخل نصي كفساد يرفض أو يستبدل بسياسة معلنة لا كسلوك عشوائي يختلف بالمكتبة.",
          ],
          en: [
            "Write every file open in three inseparable steps: explicit mode, immediate success check with a message naming the path, and checked reads distinguishing end-of-file from failure. Reading lines with std::getline in a loop conditioned on the read itself is the sound pattern, while checking eof before reading breeds the classic duplicated or empty last line. For writing, check stream state after writing before considering data saved; a full disk or expired permission mid-write is silent failure if you do not ask, and a program announcing 'saved' without checking lies to its user. When writing updates an important file, write to a temporary file then rename over the original, so the original stays sound if the program crashes or power cuts mid-write.",
            "Mode choice is a content decision, not taste: configuration, logs and reports humans read and edit are text; images, compact data and designed binary formats are always binary. On systems not translating line endings the difference may not show in your test, then corrupt a file moved to a translating system; explicitness in mode protects you from an environment you did not test. Mind text encoding: C++ imposes no encoding on strings, so agree on UTF-8, document it in your format, and treat invalid bytes in text input as corruption rejected or replaced by declared policy, not random behavior differing by library.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <filesystem>
#include <fstream>
#include <iostream>
#include <string>
#include <vector>

bool readLines(const std::filesystem::path& path,
               std::vector<std::string>& lines) {
    std::ifstream in(path, std::ios::binary);  // explicit mode
    if (!in) {                                  // check immediately
        std::cerr << "cannot open " << path << "\\n";
        return false;
    }
    std::string line;
    while (std::getline(in, line)) {            // read is the condition
        if (!line.empty() && line.back() == '\\r') line.pop_back();
        lines.push_back(line);
    }
    if (in.bad()) {                             // real error, not EOF
        std::cerr << "read error in " << path << "\\n";
        return false;
    }
    return true;
}

bool writeAtomically(const std::filesystem::path& path,
                     const std::string& content) {
    auto tmp = path;
    tmp += ".tmp";
    {
        std::ofstream out(tmp, std::ios::binary | std::ios::trunc);
        if (!out) return false;
        out << content;
        out.flush();
        if (!out) return false;                 // disk full is silent
    }                                           // RAII close here
    std::error_code ec;
    std::filesystem::rename(tmp, path, ec);     // atomic replacement
    return !ec;
}`,
          explanation: {
            ar: "وضع صريح وفحص فتح وقراءة وكتابة، وكتابة ذرّية بملف مؤقت وإعادة تسمية؛ لا فشل صامت ولا ملف أصلي ممزق عند الانهيار.",
            en: "Explicit mode and checked open, read and write, with atomic writing via temporary file and rename; no silent failure and no torn original on crash.",
          },
          expectedOutput:
            "Missing files report cannot open with the path; successful writes replace the target atomically or leave it untouched.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تيار فاشل يبدو ملفًا فارغًا",
            en: "Warning: a failed stream looks like an empty file",
          },
          body: {
            ar: "فتح فاشل بلا فحص يجعل كل قراءة فارغة فيُعالج غياب الملف كبيانات خالية. افحص الفتح فورًا وفرّق في رسائلك بين غير موجود وفارغ وفاسد؛ ثلاثة أسباب بثلاثة علاجات.",
            en: "An unchecked failed open makes every read empty, so a missing file is processed as blank data. Check opening immediately and distinguish in messages between missing, empty and corrupt; three causes, three treatments.",
          },
        },
      },
      {
        title: {
          ar: "`filesystem` والتحليل الدفاعي: مسارات آمنة ومدخلات لا تثق بها",
          en: "filesystem and defensive parsing: safe paths and untrusted input",
        },
        paragraphs: {
          ar: [
            "استخدم `std::filesystem::path` لتركيب المسارات بدل لصق السلاسل بفواصل يدوية تنكسر بين الأنظمة، واسأل عن الحجم والنوع قبل القراءة، وكرر على مجلد بمرور يعالج أخطاء العناصر الفردية دون إسقاط المسح كله. لكن تذكّر أن كل سؤال عن نظام الملفات إجابته لحظية: ملف موجود عند الفحص قد يختفي أو يتبدل قبل الفتح، فالفحص المسبق تحسين رسائل لا ضمان؛ الضمان الوحيد معالجة فشل العملية نفسها. وللمسارات القادمة من مستخدم أو شبكة، طبّع المسار وارفعه إلى مطلق ثم تحقق أنه داخل الجذر المسموح قبل الفتح، وإلا تسللت مكونات صعود المجلدات إلى ملفات النظام. هذه ليست مبالغة أمنية؛ ثغرات عبور المسارات من أقدم ثغرات البرامج وأكثرها تكرارًا.",
            "وعلى مستوى المحتوى، حلّل دفاعيًا بحدود معلنة: حجم ملف أقصى قبل القراءة الكاملة، وعدد سجلات أقصى، وطول حقل أقصى، وقيم في نطاقات معقولة، وكل طول معلن داخل صيغة ثنائية يفحص مقابل ما تبقى فعلًا من بايتات قبل أي تخصيص. ملف يعلن مليار سجل في ترويسته يجب أن يرفض في سطر، لا أن يخصص ذاكرة حتى ينهار. واجعل رسائل الرفض موضعية: رقم سطر أو إزاحة بايت وسبب محدد، فيصلح المستخدم أو المشغل المدخل بدل تخمين. واختبر محلّلك بملفات فاسدة مصنوعة عمدًا — مقطوعة، وأطوال كاذبة، وقيم خارج النطاق — فالمحلل الذي لم ير فسادًا في اختبار سيراه أول مرة في إنتاج.",
          ],
          en: [
            "Use std::filesystem::path to compose paths instead of gluing strings with manual separators breaking between systems, ask about size and type before reading, and iterate a directory handling individual entry errors without dropping the whole scan. But remember every filesystem question's answer is momentary: a file existing at check may vanish or change before opening, so pre-checking improves messages, not guarantees; the only guarantee is handling the operation's own failure. For paths coming from a user or network, normalize the path, make it absolute, and verify it lies inside the allowed root before opening, or parent-directory components will sneak to system files. This is not security exaggeration; path traversal is among the oldest and most repeated program vulnerabilities.",
            "At content level, parse defensively with declared limits: maximum file size before whole reading, maximum record count, maximum field length, values in sane ranges, and every declared length inside a binary format checked against bytes actually remaining before any allocation. A file declaring a billion records in its header must be rejected in one line, not allocate memory until collapse. Make rejection messages located: line number or byte offset and specific reason, so user or operator fixes the input instead of guessing. Test your parser with deliberately corrupt files—truncated, lying lengths, out-of-range values—because a parser that never saw corruption in testing will see it first in production.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <cstdint>
#include <filesystem>
#include <fstream>
#include <iostream>
#include <string>
#include <vector>

namespace fs = std::filesystem;

// Confine a user-supplied name inside an allowed root directory.
std::optional<fs::path> safeJoin(const fs::path& root,
                                 const fs::path& userName) {
    std::error_code ec;
    fs::path base = fs::weakly_canonical(root, ec);
    if (ec) return std::nullopt;
    fs::path joined = fs::weakly_canonical(base / userName, ec);
    if (ec) return std::nullopt;
    auto baseStr = base.string();
    auto joinedStr = joined.string();
    if (joinedStr.rfind(baseStr, 0) != 0) return std::nullopt;
    return joined;  // inside root: no parent-directory escape
}

// Defensive read: size limit first, then content.
bool readLimited(const fs::path& path, std::size_t maxBytes,
                 std::string& content) {
    std::error_code ec;
    auto size = fs::file_size(path, ec);
    if (ec || size > maxBytes) {
        std::cerr << "refusing " << path << ": size check failed\\n";
        return false;
    }
    std::ifstream in(path, std::ios::binary);
    if (!in) return false;
    content.resize(static_cast<std::size_t>(size));
    in.read(content.data(), static_cast<std::streamsize>(size));
    return in.gcount() == static_cast<std::streamsize>(size);
}`,
          explanation: {
            ar: "تقييد مسار المستخدم داخل جذر مسموح يمنع عبور المجلدات، وحد حجم قبل القراءة يمنع ملفًا عملاقًا من ابتلاع الذاكرة؛ دفاع قبل الفتح وبعده.",
            en: "Confining the user path inside an allowed root prevents directory traversal, and a size limit before reading stops a giant file swallowing memory; defense before and after opening.",
          },
          expectedOutput:
            "Names escaping the root are rejected; oversized files are refused before allocation, with the path named in the message.",
        },
        table: {
          title: {
            ar: "جدول قرار: أي صيغة تسلسل وأي وضع ملف؟",
            en: "Decision table: which serialization format and file mode?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار الأول", "لماذا", "الثمن أو الفخ"],
            en: ["Need", "First choice", "Why", "Price or trap"],
          },
          rows: [
            {
              cellsAr: [
                "إعدادات يحررها بشر",
                "نصي مقروء بمكتبة `JSON` ناضجة",
                "قابل للفحص والتحرير والمراجعة",
                "حجم أكبر وتحليل أبطأ من الثنائي",
              ],
              cellsEn: [
                "Human-edited configuration",
                "Readable text via a mature JSON library",
                "Inspectable, editable and reviewable",
                "Larger size and slower parsing than binary",
              ],
            },
            {
              cellsAr: [
                "بيانات ضخمة سريعة داخلية",
                "ثنائي مصمم بإصدار وترتيب بايتات معلن",
                "مدمج وسريع وقابل للتطور بإصدار",
                "غير مقروء بشريًا ويحتاج أدوات فحص",
              ],
              cellsEn: [
                "Large fast internal data",
                "Designed binary with version and declared byte order",
                "Compact, fast and evolvable by version",
                "Not human-readable; needs inspection tools",
              ],
            },
            {
              cellsAr: [
                "تبادل بين أنظمة وفرق",
                "صيغة معيارية موثقة بمكتبة مختبرة",
                "عقد مشترك لا يخترعه كل فريق",
                "كتابة محلل يدوي لصيغة معقدة ثغرات مؤكدة",
              ],
              cellsEn: [
                "Exchange between systems and teams",
                "Standard documented format, tested library",
                "A shared contract no team reinvents",
                "Hand-writing a complex format parser guarantees holes",
              ],
            },
            {
              cellsAr: [
                "تفريغ بنية خام بذاكرتها",
                "ممنوع كصيغة ملف",
                "حشو وترتيب بايتات ومؤشرات غير مستقرة",
                "ينهار عند ترقية مترجم أو نقل معالج",
              ],
              cellsEn: [
                "Dumping a raw struct's memory",
                "Forbidden as a file format",
                "Padding, byte order and pointers are unstable",
                "Collapses at compiler upgrade or processor move",
              ],
            },
            {
              cellsAr: [
                "سجلات تُضاف وتُقرأ متدفقة",
                "نصي سطر لكل سجل بوضع إلحاق",
                "إضافة رخيصة وقراءة متدفقة بلا تحميل كامل",
                "سطر أخير ممزق عند انهيار يجب تحمله",
              ],
              cellsEn: [
                "Append-only streamed records",
                "Text, one line per record, append mode",
                "Cheap appends and streaming reads, no full load",
                "A torn last line on crash must be tolerated",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: مسار المستخدم مدخل عدائي محتمل",
            en: "Security: a user path is potentially hostile input",
          },
          body: {
            ar: "اسم ملف من مستخدم أو شبكة قد يحمل صعود مجلدات يصل لملفات النظام. طبّع وقيّد داخل جذر مسموح قبل أي فتح، واختبر محاولات هروب صريحة في اختباراتك.",
            en: "A file name from a user or network may carry parent-directory climbs reaching system files. Normalize and confine inside an allowed root before any open, and test explicit escape attempts in your tests.",
          },
        },
      },
      {
        title: {
          ar: "صيغة بإصدار: ترويسة تحمي مستقبل ملفاتك",
          en: "A versioned format: a header protecting your files' future",
        },
        paragraphs: {
          ar: [
            "كل صيغة ملف ستحتاج تغييرًا يومًا: حقل جديد، أو معنى موسع، أو إصلاح خطأ تصميم. بلا رقم إصدار في الترويسة، يقرأ برنامجك الجديد ملفات قديمة بتفسير خاطئ صامت، أو يرفضها بلا سبب مفهوم. الترويسة المهنية صغيرة وصريحة: بصمة تعريف (`Magic`) تميز صيغتك من ملف غريب، ورقم إصدار يقرر مسار القراءة أو الرفض الواضح، وربما عدد سجلات مفحوص مقابل حجم الملف. واكتب الحقول بأنواع ثابتة الحجم وترتيب بايتات واحد معلن تفرضه بتحويل صريح، لا بافتراض معالجك الحالي. هذه الأسطر القليلة في أول ملف هي الفرق بين صيغة تتطور عشر سنوات وملفات يتيمة عند أول تعديل.",
            "واختبر الصيغة ذهابًا وإيابًا: اكتب بيانات معروفة واقرأها وقارن حقلًا حقلًا، واحتفظ بملفات عينة من كل إصدار مدعوم في مستودع اختباراتك حتى لا يكسر تعديل اليوم قراءة ملفات الأمس، واصنع ملفات فاسدة لكل فحص دفاعي عندك. وحين تختار مكتبة `JSON` أو تسلسل جاهزة، عاملها كاعتماد إنتاجي: إصدار مثبت، وترخيص معروف، وصيانة نشطة، وحدود حجم وعمق تفرضها على مدخلاتها لأن مكتبة تحليل بلا حدود قد تبتلع ذاكرة بمدخل عدائي مصمم. الصيغة والمكتبة والاختبارات منظومة واحدة؛ إهمال أي ضلع يظهر في إنتاج عند أسوأ لحظة.",
          ],
          en: [
            "Every file format will need change someday: a new field, an expanded meaning, a design error fixed. Without a version number in the header, your new program reads old files with silently wrong interpretation, or rejects them without an understandable reason. The professional header is small and explicit: a magic identifier distinguishing your format from a foreign file, a version number deciding the reading path or clear rejection, and perhaps a record count checked against file size. Write fields with fixed-size types and one declared byte order enforced by explicit conversion, not assumed from your current processor. These few lines at a file's start are the difference between a format evolving for ten years and orphaned files at the first modification.",
            "Test the format round-trip: write known data, read it back, compare field by field, keep sample files from every supported version in your test repository so today's change does not break reading yesterday's files, and craft corrupt files for every defensive check you have. When you choose a ready JSON or serialization library, treat it as a production dependency: pinned version, known license, active maintenance, and size and depth limits you impose on its inputs, because an unbounded parsing library can swallow memory on crafted hostile input. Format, library and tests are one system; neglecting any side appears in production at the worst moment.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <cstdint>
#include <fstream>
#include <iostream>
#include <vector>

// Designed binary format, not a memory dump:
// magic (4) | version (u32 LE) | count (u32 LE) | records...
// Each record: id (u32 LE) | value (i64 LE). Declared byte
// order, fixed sizes, versioned header: evolvable for years.
constexpr char kMagic[4] = {'S', 'A', 'N', 'D'};
constexpr std::uint32_t kVersion = 1;
constexpr std::uint32_t kMaxRecords = 1'000'000;

void writeU32LE(std::ofstream& out, std::uint32_t v) {
    char bytes[4] = {static_cast<char>(v & 0xFF),
                     static_cast<char>((v >> 8) & 0xFF),
                     static_cast<char>((v >> 16) & 0xFF),
                     static_cast<char>((v >> 24) & 0xFF)};
    out.write(bytes, 4);
}

bool readHeader(std::ifstream& in, std::uint32_t& count) {
    char magic[4];
    if (!in.read(magic, 4)) return false;
    for (int i = 0; i < 4; ++i)
        if (magic[i] != kMagic[i]) return false;   // foreign file
    auto readU32 = [&in](std::uint32_t& v) {
        unsigned char b[4];
        if (!in.read(reinterpret_cast<char*>(b), 4)) return false;
        v = b[0] | (b[1] << 8) | (b[2] << 16) |
            (static_cast<std::uint32_t>(b[3]) << 24);
        return true;
    };
    std::uint32_t version = 0;
    if (!readU32(version) || version != kVersion) {
        std::cerr << "unsupported format version " << version << "\\n";
        return false;
    }
    if (!readU32(count) || count > kMaxRecords) return false;
    return true;  // count checked before any allocation
}`,
          explanation: {
            ar: "ترويسة ببصمة وإصدار وعدد مفحوص قبل التخصيص، وحقول ثابتة الحجم بترتيب بايتات معلن؛ صيغة تتطور بدل تفريغ ذاكرة ينهار.",
            en: "A header with magic, version and count checked before allocation, and fixed-size fields in declared byte order; an evolvable format instead of a collapsing memory dump.",
          },
          expectedOutput:
            "Foreign files and unsupported versions are rejected with clear messages; absurd record counts never reach allocation.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: احتفظ بعينات ملفات كل إصدار",
            en: "Tip: keep sample files from every version",
          },
          body: {
            ar: "ملفات عينة صغيرة من كل إصدار صيغة مدعوم داخل اختباراتك تثبت أن تعديل اليوم لم يكسر قراءة الأمس. ذاكرة الصيغة في المستودع لا في رؤوس الفريق.",
            en: "Small sample files from every supported format version inside your tests prove today's change did not break reading yesterday's. The format's memory lives in the repository, not team heads.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "كتابة بنية خام واعتبارها تسلسلًا",
          en: "Writing a raw struct and calling it serialization",
        },
        body: {
          ar: "حشو وترتيب بايتات وأحجام ومؤشرات كلها غير مستقرة عبر مترجم ومعالج وإصدار. صمّم صيغة بحقول ثابتة وإصدار، أو استخدم مكتبة تسلسل ناضجة.",
          en: "Padding, byte order, sizes and pointers are all unstable across compiler, processor and version. Design a format with fixed fields and versioning, or use a mature serialization library.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "قراءة ملف كامل بلا حد حجم",
          en: "Reading a whole file with no size limit",
        },
        body: {
          ar: "ملف عملاق أو طول معلن كاذب يبتلع الذاكرة وينهار بالعملية. حد حجم وعدد وطول قبل التخصيص، ورفض موضعي واضح عند التجاوز.",
          en: "A giant file or lying declared length swallows memory and collapses the process. Limit size, count and length before allocation, with clear located rejection on excess.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فتح مسارات مستخدم دون تقييد جذر",
          en: "Opening user paths without root confinement",
        },
        body: {
          ar: "صعود المجلدات في اسم قادم من مستخدم يفتح ملفات النظام بصلاحيات برنامجك. طبّع وقيّد داخل جذر مسموح واختبر محاولات الهروب صراحة.",
          en: "Parent-directory climbs in a user-supplied name open system files with your program's permissions. Normalize, confine inside an allowed root, and explicitly test escape attempts.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: صيغة ثنائية بإصدار واختبار ذهاب وإياب",
          en: "Exercise 1: a versioned binary format with round-trip test",
        },
        prompt: {
          ar: "صمّم صيغة ملف لسجلات بسيطة بترويسة بصمة وإصدار وعدد مفحوص، واكتب كاتبًا وقارئًا دفاعيًا، واختبر ذهابًا وإيابًا وملفات فاسدة: بصمة خاطئة وإصدار غريب وعدد كاذب وملف مقطوع.",
          en: "Design a file format for simple records with magic, version and checked count header, write a writer and defensive reader, and test round-trip plus corrupt files: wrong magic, foreign version, lying count and truncated file.",
        },
        requirements: {
          ar: [
            "حقول ثابتة الحجم بترتيب بايتات معلن وتحويل صريح، لا كتابة بنية خام أبدًا.",
            "كل فحص دفاعي يرفض برسالة موضعية، ولا تخصيص قبل فحص العدد مقابل حد وحجم متبقٍ.",
            "اختبار ذهاب وإياب بمقارنة حقل حقل، وعينة ملف محفوظة في الاختبارات لإصدارك الأول.",
          ],
          en: [
            "Fixed-size fields in declared byte order with explicit conversion, never raw struct writing.",
            "Every defensive check rejects with a located message, and no allocation before checking count against limit and remaining size.",
            "Round-trip test comparing field by field, and a saved sample file in tests for your first version.",
          ],
        },
        hint: {
          ar: "ابدأ من ترويسة الدرس ووسّعها بسجل واحد بسيط؛ أغلب العمل في فحوص القارئ لا في الكاتب، وهذا مقصود.",
          en: "Start from the lesson header and extend with one simple record; most work is in reader checks, not the writer, and that is intended.",
        },
        solution: {
          language: "cpp",
          code: `#include <cstdint>
#include <fstream>
#include <vector>

struct Record { std::uint32_t id; std::int64_t value; };

// Writer: magic, version, count, then fixed-size LE fields.
// Reader: verify magic, accept known versions only, check
// count against limit AND remaining file bytes before
// allocating, then read each field with checked reads.
// Any failure returns an error naming offset and reason.
//
// Round-trip test sketch:
//   records = {{1, 100}, {2, -50}, {3, 0}}
//   write(path, records); auto back = read(path);
//   assert(back == records field by field);
// Corrupt tests: flip magic, bump version, inflate count,
// truncate mid-record. Each must reject cleanly, never crash,
// never allocate based on the lying header.`,
          explanation: {
            ar: "الصيغة عقد موثق بترويسة وفحوص، والاختبارات تغطي السليم والفاسد معًا؛ هذا هو التسلسل المهني لا تفريغ الذاكرة.",
            en: "The format is a documented contract with header and checks, and tests cover sound and corrupt together; that is professional serialization, not memory dumping.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: محلل إعدادات نصي دفاعي",
          en: "Exercise 2: a defensive text configuration parser",
        },
        prompt: {
          ar: "اكتب محلل ملف إعدادات بصيغة مفتاح وقيمة، بحد حجم وطول سطر، ورسائل خطأ برقم سطر، ورفض مفاتيح مكررة وقيم خارج نطاق، واختبارات لملفات سليمة وفاسدة متعددة.",
          en: "Write a key-value configuration file parser with size and line-length limits, line-numbered error messages, rejection of duplicate keys and out-of-range values, and tests for several sound and corrupt files.",
        },
        requirements: {
          ar: [
            "فتح مفحوص يميز غير موجود عن فارغ عن فاسد في رسائل مختلفة واضحة.",
            "كل سطر فاسد يرفض برقم سطره وسببه، ولا قبول صامت لقيم ممزقة أو مكررة.",
            "حدود حجم وطول معلنة ترفض المدخلات العملاقة قبل استهلاك ذاكرة كبيرة.",
          ],
          en: [
            "Checked opening distinguishing missing, empty and corrupt in different clear messages.",
            "Every corrupt line rejected with its line number and reason, with no silent acceptance of torn or duplicate values.",
            "Declared size and length limits rejecting giant input before consuming large memory.",
          ],
        },
        hint: {
          ar: "عالج سطرًا سطرًا برقم متزايد، وافصل المفتاح عن القيمة عند أول علامة مساواة، وتحقق من كل قيمة حسب نوع مفتاحها المعروف.",
          en: "Process line by line with an increasing number, split key from value at the first equals sign, and validate each value by its known key's type.",
        },
        solution: {
          language: "cpp",
          code: `#include <fstream>
#include <iostream>
#include <string>
#include <unordered_map>

bool parseConfig(const std::string& path,
                 std::unordered_map<std::string, std::string>& out) {
    std::ifstream in(path, std::ios::binary);
    if (!in) {
        std::cerr << "config not found: " << path << "\\n";
        return false;
    }
    std::string line;
    std::size_t number = 0;
    while (std::getline(in, line)) {
        ++number;
        if (line.size() > 4096) {
            std::cerr << path << ":" << number << " line too long\\n";
            return false;
        }
        if (line.empty() || line[0] == '#') continue;
        auto eq = line.find('=');
        if (eq == std::string::npos) {
            std::cerr << path << ":" << number << " missing '='\\n";
            return false;
        }
        std::string key = line.substr(0, eq);
        if (out.count(key)) {
            std::cerr << path << ":" << number
                      << " duplicate key " << key << "\\n";
            return false;
        }
        out[key] = line.substr(eq + 1);
    }
    return !in.bad();
}`,
          explanation: {
            ar: "محلل صغير بانضباط كامل: حدود ورسائل موضعية ورفض تكرار، نموذج لأي تحليل مدخلات لا تملكها ولا تثق بها.",
            en: "A small parser with full discipline: limits, located messages and duplicate rejection, a model for parsing any input you neither own nor trust.",
          },
        },
      },
    ],
    takeawaysAr: [
      "افحص الفتح وكل قراءة وكتابة فورًا؛ تيار فاشل صامت يبدو ملفًا فارغًا ويخفي السبب الحقيقي.",
      "نصي للبشر وثنائي للبيانات بوضع صريح دائمًا، وكتابة بنية خام ليست صيغة ملف بل رهان خاسر.",
      "`filesystem` للمسارات والمجلدات، مع تقييد مسارات المستخدم داخل جذر مسموح ضد عبور المجلدات.",
      "حلّل دفاعيًا بحدود حجم وعدد وطول وفحص قبل التخصيص، وارفض برسائل موضعية لا انهيار.",
      "صيغة التسلسل قرار موثق بإصدار وبصمة ومكتبة ناضجة للصيغ المعقدة، واختبارات سليم وفاسد معًا.",
    ],
    takeawaysEn: [
      "Check opening and every read and write immediately; a silent failed stream looks like an empty file and hides the real cause.",
      "Text for humans and binary for data, always in explicit mode, and writing a raw struct is not a file format but a losing bet.",
      "filesystem for paths and directories, with user paths confined inside an allowed root against directory traversal.",
      "Parse defensively with size, count and length limits checked before allocation, rejecting with located messages, not crashes.",
      "Serialization format is a documented decision with version, magic and a mature library for complex formats, tested sound and corrupt together.",
    ],
    glossary: [
      {
        term: "Binary Mode",
        definition: {
          ar: "الوضع الثنائي: فتح ملف يحفظ البايتات كما هي دون ترجمة نهايات أسطر، واجب للبيانات والصور والصيغ المصممة.",
          en: "Binary mode: opening a file preserving bytes as-is without line-ending translation, mandatory for data, images and designed formats.",
        },
      },
      {
        term: "Serialization",
        definition: {
          ar: "التسلسل: تحويل بيانات إلى صيغة ملف أو نقل موثقة بإصدار، قابلة للقراءة لاحقًا وعلى أنظمة أخرى بأمان.",
          en: "Serialization: converting data to a documented versioned file or transfer format, safely readable later and on other systems.",
        },
      },
      {
        term: "Padding",
        definition: {
          ar: "حشو البنية: بايتات فراغ يضيفها المترجم لمحاذاة الحقول، تختلف بالمترجم والأعلام فتكسر صيغ التفريغ الخام.",
          en: "Struct padding: gap bytes the compiler adds to align fields, differing by compiler and flags and breaking raw-dump formats.",
        },
      },
      {
        term: "Path Traversal",
        definition: {
          ar: "عبور المسارات: هروب اسم ملف من جذر مسموح بمكونات صعود مجلدات للوصول لملفات خارج ما قصد البرنامج.",
          en: "Path traversal: a file name escaping an allowed root via parent-directory components to reach files outside the program's intent.",
        },
      },
      {
        term: "Magic Number",
        definition: {
          ar: "بصمة تعريف: بايتات ثابتة في ترويسة ملف تميز صيغته من ملف غريب قبل أي تفسير لمحتواه.",
          en: "Magic number: fixed bytes in a file header distinguishing its format from a foreign file before any content interpretation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// cpp-files-io-serialization-demo.js
// Simulates defensive parsing: a lying header count must be
// rejected before allocation, and raw struct dumps are unstable.

// A designed format header: magic, version, declared count.
function parseHeader(bytes, fileSize) {
  const magic = String.fromCharCode(...bytes.slice(0, 4));
  if (magic !== "SAND") return { ok: false, reason: "foreign file" };
  const version = bytes[4];
  if (version !== 1) return { ok: false, reason: "bad version " + version };
  const count = bytes[5] | (bytes[6] << 8) | (bytes[7] << 16);
  const maxRecords = 1000000;
  const recordBytes = 12;
  const needed = 8 + count * recordBytes;
  if (count > maxRecords) return { ok: false, reason: "count over limit" };
  if (needed > fileSize) {
    return { ok: false, reason: "count lies: needs " + needed +
      " bytes, file has " + fileSize };
  }
  return { ok: true, count };
}

function header(count, version) {
  return [83, 65, 78, 68, version,
    count & 255, (count >> 8) & 255, (count >> 16) & 255];
}

console.log(parseHeader(header(3, 1), 8 + 3 * 12));
console.log(parseHeader(header(900000, 1), 100));
console.log(parseHeader(header(3, 99), 1000));
console.log(parseHeader([1, 2, 3, 4, 1, 0, 0, 0], 1000));

// Why raw struct dumps fail: padding differs by compiler.
console.log("struct { char c; int64 x; } size with padding: 16");
console.log("same struct packed or another compiler: may differ");
console.log("file written as raw memory breaks on the next build.");
console.log("Designed format: fixed fields, declared byte order,");
console.log("magic + version header, counts checked pre-allocation.");`,
    quiz: [
      {
        questionAr:
          "برنامج يفتح ملف إعدادات غير موجود فيعالجه كإعدادات فارغة ويعمل بقيم افتراضية صامتة خطيرة. ما الخلل والإصلاح؟",
        questionEn:
          "A program opens a nonexistent configuration file, treats it as empty configuration, and runs with dangerous silent defaults. What is the flaw and fix?",
        optionsAr: [
          "الملف يجب أن يوجد دائمًا؛ لا إصلاح برمجيًا",
          "القيم الافتراضية خطأ تصميم فقط",
          "التيار يدخل حالة فشل صامتة دون فحص فتح؛ افحص نجاح الفتح فورًا وميّز غير موجود عن فارغ برسالة وتصرف معلنين",
          "المسار يحتاج فواصل مختلفة بين الأنظمة فقط",
        ],
        optionsEn: [
          "The file must always exist; no programmatic fix",
          "The defaults are only a design error",
          "The stream enters silent fail state without an open check; check open success immediately and distinguish missing from empty with declared message and behavior",
          "The path only needs different separators between systems",
        ],
        answer: 3,
        explanationAr:
          "فتح فاشل غير مفحوص يجعل القراءات فارغة فيبدو الغياب فراغًا. فحص الفتح الفوري يحول الفشل الصامت إلى قرار معلن آمن.",
        explanationEn:
          "An unchecked failed open makes reads empty so absence looks like blankness. Immediate open checking turns silent failure into a declared safe decision.",
      },
      {
        questionAr:
          "فريق يحفظ حالة لعبة بكتابة بنية خام بذاكرتها إلى ملف، وتنكسر الحفظات بعد ترقية المترجم. لماذا، وما البديل؟",
        questionEn:
          "A team saves game state by writing a raw struct's memory to a file, and saves break after a compiler upgrade. Why, and what is the alternative?",
        optionsAr: [
          "حشو البنية وأحجام الأنواع وترتيب البايتات غير مستقرة؛ صمّم صيغة بحقول ثابتة الحجم وإصدار وترتيب بايتات معلن",
          "المترجم الجديد معيب ويجب الرجوع عنه دائمًا",
          "الملفات الثنائية ممنوعة ويجب أن تكون كلها نصية",
          "الحفظ يحتاج ضغطًا فقط ليستقر",
        ],
        optionsEn: [
          "Struct padding, type sizes and byte order are unstable; design a format with fixed-size fields, versioning and declared byte order",
          "The new compiler is defective and must always be rolled back",
          "Binary files are forbidden and everything must be text",
          "The save only needs compression to stabilize",
        ],
        answer: 0,
        explanationAr:
          "تفريغ الذاكرة يجمّد تفاصيل تنفيذ مؤقتة في ملف دائم. الصيغة المصممة عقد مستقر ينجو من ترقية مترجم ونقل معالج.",
        explanationEn:
          "Memory dumping freezes temporary implementation details into a permanent file. A designed format is a stable contract surviving compiler upgrades and processor moves.",
      },
      {
        questionAr:
          "خدمة تفتح ملفًا باسمه القادم من مستخدم مباشرة، فاكتشف مختبر أنه يقرأ ملفات نظام بصعود المجلدات. ما الإصلاح؟",
        questionEn:
          "A service opens a file by its user-supplied name directly, and a tester discovers it reads system files via parent-directory climbs. What is the fix?",
        optionsAr: [
          "حظر حرف النقطة في كل الأسماء نهائيًا",
          "تطبيع المسار وتقييده داخل جذر مسموح قبل الفتح، مع اختبارات محاولات هروب صريحة",
          "تشغيل الخدمة بصلاحيات أعلى حتى لا تفشل القراءة",
          "إخفاء رسائل الخطأ عن المستخدم فقط",
        ],
        optionsEn: [
          "Ban the dot character in all names forever",
          "Normalize the path and confine it inside an allowed root before opening, with explicit escape-attempt tests",
          "Run the service with higher permissions so reads never fail",
          "Only hide error messages from the user",
        ],
        answer: 1,
        explanationAr:
          "عبور المسارات ثغرة كلاسيكية علاجها تقييد الجذر بعد التطبيع، لا حظر أحرف عشوائي ولا إخفاء أعراض.",
        explanationEn:
          "Path traversal is a classic vulnerability cured by root confinement after normalization, not random character bans or hiding symptoms.",
      },
      {
        questionAr:
          "ملف ثنائي يعلن في ترويسته مليار سجل وحجمه الفعلي صغير، وبرنامجك يخصص ذاكرة بناء على العدد فينهار. ما القاعدة المنتهكة؟",
        questionEn:
          "A binary file declares a billion records in its header while its actual size is small, and your program allocates based on the count and collapses. What rule was violated?",
        optionsAr: [
          "الملفات الثنائية يجب أن تكون صغيرة دائمًا",
          "الترويسة يجب أن تكون نصية مقروءة",
          "كل طول معلن يفحص مقابل حد أقصى وبايتات متبقية فعلًا قبل أي تخصيص؛ المدخل فاسد أو عدائي حتى يثبت العكس",
          "التخصيص يجب أن يكون على المكدس لا الكومة",
        ],
        optionsEn: [
          "Binary files must always be small",
          "The header must be readable text",
          "Every declared length is checked against a maximum and bytes actually remaining before any allocation; input is corrupt or hostile until proven otherwise",
          "Allocation must be on the stack, not the heap",
        ],
        answer: 2,
        explanationAr:
          "الثقة بعدد معلن من ملف غير موثوق وصفة انهيار. الفحص قبل التخصيص يرفض الكذبة في سطر بدل دفع ثمنها ذاكرة.",
        explanationEn:
          "Trusting a declared count from an untrusted file is a collapse recipe. Checking before allocation rejects the lie in one line instead of paying for it in memory.",
      },
    ],
  },
  {
    slug: "cpp-testing-debugging-sanitizers",
    titleAr:
      "الاختبار والتصحيح والمعقّمات في `C++`: اختبارات وحدة، و`ASan` و`UBSan` و`TSan`، ومصحّحات، وتأكيدات، ومدخل إلى التجريب العشوائي",
    titleEn:
      "Testing, debugging and sanitizers in C++: unit tests, ASan, UBSan and TSan, debuggers, assertions, and a fuzzing introduction",
    summaryAr:
      "في `C++` لا يحميك زمن تشغيل من ذاكرة فاسدة أو سلوك غير معرّف؛ أدواتك هي التي تحميك إن بنيتها في سير عملك لا إن تذكرتها بعد الكارثة. نبني الدرس على طبقات دفاع متكاملة: اختبارات وحدة بمفاهيم أطر ناضجة مثل `Catch2` و`GoogleTest` — حالات وأقسام وتأكيدات ورسائل فشل مقروءة — دون إضافة تبعيات إلى هذا المستودع، فالأمثلة مقاطع تعليمية فقط. ثم المعقّمات التي تغير قواعد اللعبة: `AddressSanitizer` يكشف تجاوزات الذاكرة والاستخدام بعد التحرير، و`UndefinedBehaviorSanitizer` يصيد التجاوزات الحسابية والإزاحات غير المشروعة، و`ThreadSanitizer` يفضح سباقات البيانات، وكلها بكلفة أداء تناسب الاختبار لا الإنتاج. ونستخدم المصحّحات `gdb` و`lldb` بوعي: نقاط توقف وفحص حالة وتتبع مكدس بدل طباعات عشوائية. ونختم بالتأكيدات لثوابت البرنامج الداخلية، ومدخل التجريب العشوائي (`Fuzzing`) الذي يغذي محلّلاتك بمدخلات مشوهة حتى تنكسر في مختبرك لا عند مستخدمك.",
    summaryEn:
      "In C++ no runtime protects you from corrupt memory or undefined behavior; your tools protect you if you build them into your workflow, not if you remember them after disaster. We build the lesson on integrated defense layers: unit tests with mature framework concepts like Catch2 and GoogleTest—cases, sections, assertions and readable failure messages—without adding dependencies to this repository, so examples are teaching snippets only. Then the sanitizers that change the game: AddressSanitizer detects memory overflows and use-after-free, UndefinedBehaviorSanitizer catches arithmetic overflows and illegal shifts, and ThreadSanitizer exposes data races, all at a performance cost fitting testing, not production. We use gdb and lldb debuggers consciously: breakpoints, state inspection and stack traces instead of random prints. We close with assertions for internal program invariants, and a fuzzing introduction feeding your parsers malformed inputs so they break in your lab, not at your user.",
    duration: "80 دقيقة",
    source: "https://en.cppreference.com/w/cpp/error/assert",
    prerequisitesAr: [
      "إتقان الذاكرة والملكية والسلوك غير المعرّف من الوحدات السابقة ودرس التزامن؛ المعقّمات تكشف ما فهمته نظريًا هنا عمليًا.",
      "قدرة على بناء برامج بأعلام مترجم مختلفة من الطرفية، لأن المعقّمات أعلام بناء لا مكتبات تستوردها في الكود.",
      "درس الملفات والتحليل الدفاعي السابق، لأن التجريب العشوائي يستهدف المحلّلات والمدخلات غير الموثوقة أولًا.",
    ],
    prerequisitesEn: [
      "Mastery of memory, ownership and undefined behavior from earlier units and the concurrency lesson; sanitizers reveal practically what you understood theoretically.",
      "Ability to build programs with different compiler flags from the terminal, because sanitizers are build flags, not libraries imported in code.",
      "The previous files and defensive parsing lesson, because fuzzing targets parsers and untrusted inputs first.",
    ],
    objectivesAr: [
      "كتابة اختبارات وحدة بحالات وأقسام وتأكيدات مقروءة الفشل بمفاهيم `Catch2` و`GoogleTest` دون تبعيات جديدة هنا.",
      "بناء نسخ اختبار بـ`ASan` و`UBSan` و`TSan` وقراءة تقاريرها وتحديد سطر الخطأ الأصلي لا أعراضه.",
      "استخدام مصحّح بنقاط توقف وفحص متغيرات وتتبع مكدس لتشخيص عطل بدل طباعات متناثرة.",
      "توظيف التأكيدات لثوابت داخلية لا لفحص مدخلات مستخدم، ومعرفة متى تختفي في بناء الإنتاج.",
      "تشغيل مدخل تجريب عشوائي على محلّل مدخلات وتحويل كل انهيار مكتشف إلى اختبار انحدار دائم.",
    ],
    objectivesEn: [
      "Write unit tests with cases, sections and readable-failure assertions in Catch2 and GoogleTest concepts, with no new dependencies here.",
      "Build test versions with ASan, UBSan and TSan, read their reports, and locate the original fault line, not its symptoms.",
      "Use a debugger with breakpoints, variable inspection and stack traces to diagnose a fault instead of scattered prints.",
      "Employ assertions for internal invariants, not user-input checking, knowing when they vanish in production builds.",
      "Run an introductory fuzzing pass on an input parser and turn every discovered crash into a permanent regression test.",
    ],
    explanationAr: [
      "اختبار الوحدة في `C++` ليس رفاهية فرق كبيرة؛ هو الطريقة الوحيدة تقريبًا لإثبات أن دالة ذاكرة يدوية لا تفسد صامتًا عند حافة لم تجربها يدويًا. أطر ناضجة مثل `Catch2` و`GoogleTest` تقدم المفاهيم نفسها بأسماء مختلفة: حالة اختبار مسماة تصف سلوكًا، وأقسام أو تجهيزات تعيد بناء الحالة لكل فرع، وتأكيدات تقارن وتطبع القيم الفعلية والمتوقعة عند الفشل بدل رقم سطر أعمى. في هذا الدرس نعرض المقاطع تعليميًا فقط ولا نضيف تبعية إلى مستودع المنصة؛ في مشروعك الحقيقي تختار إطارًا واحدًا وتثبته بمدير حزم من درس لاحق. واكتب اختباراتك حول السلوك والحدود: فارغ، وعنصر واحد، وحد أقصى، ومدخل فاسد، وحالة خطأ موثقة؛ اختبار الطريق السعيد وحده شهادة زور بأنه لا أخطاء.",
      "المعقّمات (`Sanitizers`) أدوات مترجم تبني نسخة اختبار مراقبة تصرخ عند أول خطأ ذاكرة أو سلوك غير معرّف بدل فساد صامت ينفجر بعيدًا عن سببه. `AddressSanitizer` بعلم `-fsanitize=address` يكشف تجاوز حدود المخازن والاستخدام بعد التحرير والتسريبات، بتقرير يسمي نوع الخطأ وسطر الوصول وسطر التخصيص والتحرير. و`UndefinedBehaviorSanitizer` بعلم `-fsanitize=undefined` يصيد تجاوز الأعداد الصحيحة الموقعة والإزاحات غير المشروعة وفك مؤشر فارغ وأشباهها. و`ThreadSanitizer` بعلم `-fsanitize=thread` يراقب الوصولات المتزامنة ويفضح سباقات البيانات بتتبعي الخيطين المتنازعين. كلفتها أداء وذاكرة أضعاف، فمكانها اختبارات وتكامل مستمر لا بناء إنتاج، وقاعدتها الذهبية: تقرير معقّم خطأ حقيقي حتى يثبت العكس، لا ضجيج يتجاهل حتى يصمت.",
      "المصحّح (`Debugger`) مثل `gdb` على لينكس و`lldb` على ماك وبيئات التطوير الحديثة يوقف البرنامج الحي عند نقطة توقف، ويفحص المتغيرات والمكدس، ويخطو سطرًا سطرًا داخل الدوال وخارجها. استخدامه المهني فرضية لا تجوال: صِف ما تتوقع أن تكون عليه قيمة عند نقطة ما، أوقف هناك، وقارن؛ الفرق بين التوقع والواقع هو موضع الخطأ أو موضع فهمك الخاطئ، وكلاهما مكسب. ابنِ نسخة تصحيح برموز (`-g`) دون تحسينات عدوانية تشوه ترتيب الأسطر، أو بتحسينات خفيفة مع قبول قفزات. وطباعات التصحيح ليست عارًا لكنها أداة أخيرة مؤقتة تحذف قبل الدمج؛ مصحّح يريك حالة كاملة أسرع من عشر طباعات تخمن بها ما تسأل عنه. وحين ينهار برنامج إنتاج، تتبع المكدس من تقرير انهيار أو ملف لبّي بداية التشخيص لا نهايته.",
      "التأكيدات (`assert`) حراس ثوابت داخلية: شرط يجب أن يكون صادقًا دائمًا إن كان منطق برنامجك سليمًا، كفهرس داخل حدود بعد فحصه، أو حالة آلة لا تصل قيمة مستحيلة. عند فشلها في بناء التصحيح تتوقف فورًا عند سطر الخطأ بدل انتشار فساد، وتختفي عادة في بناء الإنتاج بتعريف `NDEBUG` فلا تضع فيها أثرًا جانبيًا يعتمد عليه البرنامج أبدًا. وهي ليست فحص مدخلات مستخدم؛ المدخل الفاسد خطأ متوقع يعالج برسالة، لا انهيار تأكيد. ويكمل التجريب العشوائي (`Fuzzing`) الصورة: أداة تولّد مدخلات مشوهة ومتحولة من بذور سليمة وتغذي محلّلك ملايين المرات تحت المعقّمات، فتكتشف انهيارات لم تخطر ببال اختباراتك اليدوية. كل انهيار مكتشف يصغّر إلى مثال أدنى ويتحول اختبار انحدار دائمًا في مستودعك، فيتحول اكتشاف عشوائي إلى حماية أبدية.",
    ],
    explanationEn: [
      "Unit testing in C++ is not a large-team luxury; it is nearly the only way to prove a manual-memory function does not corrupt silently at an edge you never tried by hand. Mature frameworks like Catch2 and GoogleTest offer the same concepts under different names: a named test case describing behavior, sections or fixtures rebuilding state for each branch, and assertions comparing and printing actual and expected values on failure instead of a blind line number. In this lesson we show snippets educationally only and add no dependency to the platform repository; in your real project you choose one framework and pin it with a package manager from a later lesson. Write tests around behavior and boundaries: empty, one element, maximum limit, corrupt input, and documented error cases; a happy-path-only test is false testimony that no errors exist.",
      "Sanitizers are compiler tools building an instrumented test version that screams at the first memory error or undefined behavior instead of silent corruption exploding far from its cause. AddressSanitizer with -fsanitize=address detects buffer overflows, use-after-free and leaks, with a report naming error type, access line, and allocation and free lines. UndefinedBehaviorSanitizer with -fsanitize=undefined catches signed integer overflow, illegal shifts, null dereference and their kin. ThreadSanitizer with -fsanitize=thread watches concurrent accesses and exposes data races with both contending threads' traces. Their cost is multiples in performance and memory, so their place is tests and continuous integration, not production builds, and their golden rule: a sanitizer report is a real bug until proven otherwise, not noise ignored until it quiets.",
      "A debugger like gdb on Linux, lldb on macOS and modern IDEs stops the live program at a breakpoint, inspects variables and stack, and steps line by line into and out of functions. Its professional use is hypothesis, not wandering: state what you expect a value to be at some point, stop there, and compare; the difference between expectation and reality is the fault's location or your misunderstanding's, and both are gains. Build a debug version with symbols (-g) without aggressive optimizations distorting line order, or light optimization accepting jumps. Debug prints are no shame but a temporary last tool deleted before merging; a debugger showing complete state is faster than ten prints guessing what to ask. When a production program crashes, the stack trace from a crash report or core file is diagnosis's beginning, not its end.",
      "Assertions (assert) guard internal invariants: a condition that must always hold if your program logic is sound, like an index in bounds after checking, or a state machine never reaching an impossible value. On failure in a debug build they stop immediately at the fault line instead of spreading corruption, and they usually vanish in production builds via NDEBUG, so never put a side effect the program depends on inside one. They are not user-input checking; corrupt input is an expected error handled with a message, not an assertion crash. Fuzzing completes the picture: a tool generating malformed mutated inputs from sound seeds, feeding your parser millions of times under sanitizers, discovering crashes your manual tests never imagined. Every discovered crash is minimized to a smallest example and becomes a permanent regression test in your repository, turning a random discovery into eternal protection.",
    ],
    sections: [
      {
        title: {
          ar: "اختبارات وحدة تقرأ فشلها: حالات وحدود لا طريق سعيد فقط",
          en: "Unit tests whose failure you can read: cases and boundaries, not only the happy path",
        },
        paragraphs: {
          ar: [
            "اختر إطار اختبار واحدًا في مشروعك — `Catch2` خفيف البداية و`GoogleTest` واسع الانتشار في الشركات — والتزم مفاهيمه: حالة مسماة بسلوك متوقع، وتجهيز حالة نظيفة لكل اختبار حتى لا يتسرب ترتيب التنفيذ، وتأكيدات تطبع القيم عند الفشل. في مقاطع هذا الدرس لا نضيف تبعية للمستودع؛ تعلّم الشكل هنا وطبّقه في مشروعك بمكتبة مثبّتة الإصدار. واكتب الاختبار قبل الإصلاح عند كل عطل: اختبار أحمر يعيد إنتاج العطل، ثم إصلاح أخضر، ثم بقاء الاختبار حارس انحدار إلى الأبد. هذه الحلقة وحدها تمنع عودة أخطاء دفعت ثمنها مرة من الظهور متنكرة بعد أشهر.",
            "غطِّ الحدود لا المتوسطات: مدخل فارغ، وعنصر وحيد، وحجم عند الحد المعلن وفوقه بواحد، وقيم سالبة وصفرية حيث تهم، ومدخل فاسد يجب رفضه، ومسار خطأ موثق يعيد قيمة أو استثناء متوقعًا. وسمِّ الاختبارات بجمل سلوك يقرأها مراجع فيفهم القصد دون فتح الكود، واجعل كل اختبار يفشل لسبب واحد واضح؛ اختبار عملاق بعشرين تأكيدًا يفشل فيقول «شيء ما انكسر» ويسكت عن ماذا. وشغّل الاختبارات في تكامل مستمر عند كل تغيير، لأن مجموعة اختبارات لا تعمل آليًا تتعفن حتى يخاف الفريق لمسها، فتتحول من شبكة أمان إلى أثاث.",
          ],
          en: [
            "Choose one test framework in your project—Catch2 light to start, GoogleTest widespread in companies—and commit to its concepts: a case named by expected behavior, clean state setup per test so execution order does not leak, and assertions printing values on failure. In this lesson's snippets we add no dependency to the repository; learn the shape here and apply it in your project with a version-pinned library. Write the test before the fix for every bug: a red test reproducing the fault, then a green fix, then the test remaining an eternal regression guard. This loop alone prevents bugs you paid for once returning disguised months later.",
            "Cover boundaries, not averages: empty input, a single element, size at the declared limit and one above, negative and zero values where they matter, corrupt input that must be rejected, and a documented error path returning an expected value or exception. Name tests as behavior sentences a reviewer reads to understand intent without opening code, and make each test fail for one clear reason; a giant test with twenty assertions fails saying 'something broke' and stays silent about what. Run tests in continuous integration at every change, because a test suite not running automatically rots until the team fears touching it, turning from safety net into furniture.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `// Teaching snippet in Catch2 style. No dependency is added to
// this repository; in your project, pin Catch2 or GoogleTest
// with your package manager and include its header here.
// #include <catch2/catch_test_macros.hpp>
#include <stdexcept>
#include <vector>

// Function under test: average, rejecting empty input.
double average(const std::vector<double>& values) {
    if (values.empty())
        throw std::invalid_argument("average of empty input");
    double sum = 0;
    for (double v : values) sum += v;
    return sum / static_cast<double>(values.size());
}

// TEST_CASE("average rejects empty input", "[stats]") {
//     REQUIRE_THROWS_AS(average({}), std::invalid_argument);
// }
// TEST_CASE("average of one element is the element", "[stats]") {
//     REQUIRE(average({42.0}) == 42.0);
// }
// TEST_CASE("average handles negatives and zero", "[stats]") {
//     REQUIRE(average({-10.0, 0.0, 10.0}) == 0.0);
// }
// Boundary thinking: empty, single, sign mix, error path.
// A happy-path-only test would miss the empty-input contract.`,
          explanation: {
            ar: "مقطع تعليمي بأسلوب `Catch2` دون تبعية جديدة: حالات مسماة بسلوك وحدود فارغ ومفرد وإشارات ومسار خطأ موثق.",
            en: "A teaching snippet in Catch2 style with no new dependency: behavior-named cases covering empty, single, sign mix and documented error path boundaries.",
          },
          expectedOutput:
            "In a real project with the framework pinned, all three cases pass; removing the empty check turns the first case red with a readable message.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: اختبار قبل إصلاح كل عطل",
            en: "Note: a test before fixing every bug",
          },
          body: {
            ar: "اختبار أحمر يعيد إنتاج العطل يثبت فهمك سببه، ويتحول بعد الإصلاح حارس انحدار دائمًا. إصلاح بلا اختبار إعادة إنتاج تخمين قد يصلح العرض ويبقي المرض.",
            en: "A red test reproducing the bug proves you understand its cause, and becomes a permanent regression guard after the fix. A fix without a reproduction test is guessing that may cure the symptom and keep the disease.",
          },
        },
      },
      {
        title: {
          ar: "المعقّمات تصرخ عند السبب: ذاكرة وسلوك غير معرّف وسباقات",
          en: "Sanitizers scream at the cause: memory, undefined behavior and races",
        },
        paragraphs: {
          ar: [
            "ابنِ نسخة اختبار منفصلة بأعلام المعقّمات وشغّل اختباراتك كلها تحتها في تكامل مستمر: `-fsanitize=address,undefined` مع رموز تصحيح وإيقاف عند أول تقرير، ونسخة `thread` منفصلة لاختبارات التزامن لأنها لا تجتمع مع معقّم العناوين في بناء واحد عادة. اقرأ التقرير من أعلاه: نوع الخطأ، وسطر الوصول المخالف، وتتبع التخصيص والتحرير إن وجدا؛ غالبًا يسمي التقرير سطرك الخاطئ بدقة كانت ستكلفك ساعات مطاردة فساد صامت. وعالج السبب لا العرض: تجاوز مخزن يصلح بحدود وملكية سليمة لا بتكبير المخزن حتى يصمت التقرير، لأن الصمت المؤقت فساد مؤجل أكبر.",
            "واعرف حدود المعقّمات بصدق: هي تراقب المسارات التي نفذتها اختباراتك فقط، فمسار غير مختبر خطأه غير مرئي مهما قويت الأداة؛ تغطية اختبار ومدخلات متنوعة وتجريب عشوائي شركاؤها لا بدائلها. وكلفتها أداء وذاكرة تجعلها غير مناسبة لبناء إنتاج، لكنها مثالية لاختبارات وتشغيلات ليلية طويلة وحمل تجريبي. واجعل تقاريرها فشل بناء في التكامل المستمر لا تحذيرات اختيارية، وإلا تراكمت حتى صار تجاهلها ثقافة. فريق يعامل تقرير معقّم كخطأ حقيقي فوري يوفر على نفسه فئة كاملة من انهيارات الإنتاج الغامضة.",
          ],
          en: [
            "Build a separate test version with sanitizer flags and run all your tests under it in continuous integration: -fsanitize=address,undefined with debug symbols and halt on first report, and a separate thread version for concurrency tests since it usually does not combine with the address sanitizer in one build. Read the report from the top: error type, offending access line, and allocation and free traces if present; the report usually names your faulty line with precision that would have cost hours chasing silent corruption. Treat the cause, not the symptom: a buffer overflow is fixed by sound bounds and ownership, not enlarging the buffer until the report quiets, because temporary silence is larger deferred corruption.",
            "Know sanitizers' limits honestly: they watch only paths your tests executed, so an untested path's bug is invisible however strong the tool; test coverage, varied inputs and fuzzing are its partners, not alternatives. Their performance and memory cost makes them unsuitable for production builds, but ideal for tests, long nightly runs and experimental workloads. Make their reports build failures in continuous integration, not optional warnings, or they accumulate until ignoring them becomes culture. A team treating a sanitizer report as an immediate real bug saves itself a whole class of mysterious production crashes.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <cstddef>
#include <iostream>
#include <vector>

// Build variants (terminal, not code):
//   g++ -std=c++20 -g -O1 -fsanitize=address,undefined tests.cpp
//   g++ -std=c++20 -g -O1 -fsanitize=thread concurrency_tests.cpp
// Sanitizers are build flags for test versions, never shipped
// in production builds: cost is multiples in time and memory.

int sumFirst(const std::vector<int>& values, std::size_t count) {
    int total = 0;
    for (std::size_t i = 0; i < count; ++i) {
        // Bug if count > values.size(): plain build may read
        // garbage silently; ASan reports heap-buffer-overflow
        // naming this line and the allocation site precisely.
        total += values[i];
    }
    return total;
}

int main() {
    std::vector<int> values{1, 2, 3};
    std::cout << sumFirst(values, 3) << "\\n";   // sound: prints 6
    // sumFirst(values, 5) would be undefined behavior. Under
    // ASan it aborts with a precise report instead of quietly
    // corrupting or printing plausible garbage. Fix the caller
    // contract or clamp count; never enlarge and hope.
    return 0;
}`,
          explanation: {
            ar: "تجاوز حدود صامت في بناء عادي يتحول تحت `ASan` إلى تقرير دقيق يسمي سطر الوصول والتخصيص؛ أعلام بناء للاختبار لا للإنتاج.",
            en: "A silent bounds overflow in a plain build becomes under ASan a precise report naming access and allocation lines; build flags for testing, not production.",
          },
          expectedOutput:
            "Prints 6; calling with count 5 under ASan aborts with heap-buffer-overflow report instead of printing garbage.",
        },
        table: {
          title: {
            ar: "جدول قرار: أي أداة دفاع لأي فئة خطأ؟",
            en: "Decision table: which defense tool for which bug class?",
          },
          headers: {
            ar: ["فئة الخطأ", "الأداة الأولى", "ماذا تكشف", "حدّها الصادق"],
            en: [
              "Bug class",
              "First tool",
              "What it reveals",
              "Its honest limit",
            ],
          },
          rows: [
            {
              cellsAr: [
                "تجاوز مخزن واستخدام بعد تحرير",
                "`AddressSanitizer`",
                "سطر الوصول والتخصيص والتحرير",
                "المسارات المنفذة في الاختبار فقط",
              ],
              cellsEn: [
                "Buffer overflow and use-after-free",
                "AddressSanitizer",
                "Access, allocation and free lines",
                "Only paths executed in testing",
              ],
            },
            {
              cellsAr: [
                "تجاوز حسابي وإزاحة غير مشروعة",
                "`UndefinedBehaviorSanitizer`",
                "سلوك غير معرّف لحظة حدوثه",
                "ما لم ينفذ لا يراقب",
              ],
              cellsEn: [
                "Arithmetic overflow and illegal shift",
                "UndefinedBehaviorSanitizer",
                "Undefined behavior at the moment it happens",
                "What never executes is never watched",
              ],
            },
            {
              cellsAr: [
                "سباق بيانات بين خيوط",
                "`ThreadSanitizer`",
                "تتبعا الخيطين المتنازعين",
                "بناء منفصل وكلفة أداء عالية",
              ],
              cellsEn: [
                "Data race between threads",
                "ThreadSanitizer",
                "Both contending threads' traces",
                "Separate build and high performance cost",
              ],
            },
            {
              cellsAr: [
                "منطق خاطئ بقيم سليمة الذاكرة",
                "اختبارات وحدة بحدود",
                "سلوك مخالف للعقد الموثق",
                "ما لم تتخيله من حالات لا يختبر",
              ],
              cellsEn: [
                "Wrong logic with memory-sound values",
                "Boundary unit tests",
                "Behavior violating the documented contract",
                "Cases you never imagined go untested",
              ],
            },
            {
              cellsAr: [
                "انهيار على مدخل مشوه غريب",
                "تجريب عشوائي تحت معقّمات",
                "مدخلات منهارة لم تخطر ببالك",
                "يحتاج بذورًا وواجهة محلّل قابلة للقيادة",
              ],
              cellsEn: [
                "Crash on strange malformed input",
                "Fuzzing under sanitizers",
                "Crashing inputs you never imagined",
                "Needs seeds and a drivable parser interface",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إسكات تقرير معقّم ليس إصلاحًا",
            en: "Warning: silencing a sanitizer report is not a fix",
          },
          body: {
            ar: "تكبير مخزن أو حذف فحص حتى يصمت التقرير يخفي فسادًا حقيقيًا سيظهر أكبر لاحقًا. عالج الملكية والحدود والسبب، واجعل التقرير فشل بناء لا تحذيرًا اختياريًا.",
            en: "Enlarging a buffer or deleting a check until the report quiets hides real corruption that will appear larger later. Treat ownership, bounds and cause, and make reports build failures, not optional warnings.",
          },
        },
      },
      {
        title: {
          ar: "مصحّح بفرضية وتأكيدات وتجريب عشوائي",
          en: "Debugger with a hypothesis, assertions, and fuzzing",
        },
        paragraphs: {
          ar: [
            "استخدم المصحّح كتجربة علمية: فرضية عن قيمة أو مسار، ونقطة توقف عند موضع الحسم، وفحص متغيرات ومكدس استدعاءات، وخطو داخل الدالة المشبوهة أو فوقها بحسب الفرضية. بناء برموز تصحيح وتحسينات خفيفة يجعل الأسطر والمتغيرات صادقة؛ بناء إنتاج محسّن بعنف يعيد ترتيب ويحذف فيريك عالمًا مشوهًا. ووثّق في وصف إصلاحك ما وجدته: موضع الفرق بين التوقع والواقع، فيتعلم الفريق نمط الخطأ لا إصلاحه فقط. وحين يتكرر نمط أعطال، حوّل درسه إلى تأكيد ثابت داخلي أو اختبار حد أو فحص معقّم في التكامل، فالتشخيص الجيد يترك وراءه حارسًا آليًا لا ذاكرة بشرية فقط.",
            "التأكيدات تحرس ثوابتك الداخلية في بناء التصحيح وتختفي في الإنتاج، فلا تضع فيها أثرًا جانبيًا ولا فحص مدخل مستخدم. والتجريب العشوائي يكمل الدفاع عن المحلّلات: واجهة صغيرة تأخذ بايتات وتعيد نتيجة أو رفضًا نظيفًا، وبذور ملفات سليمة تتحول وتتشوه ملايين المرات تحت المعقّمات، وكل انهيار يصغّر ويتحول اختبار انحدار. ابدأ بمحلّل واحد أخطر مدخلاتك — ملف مستخدم أو بروتوكول شبكة — ولا تنتظر منظومة كاملة؛ ساعة تجريب عشوائي على محلّل حقيقي تجد غالبًا ما فاتته شهور اختبارات يدوية، بشرط معالجة كل اكتشاف كخطأ حقيقي لا كضجيج أداة.",
          ],
          en: [
            "Use the debugger as a scientific experiment: a hypothesis about a value or path, a breakpoint at the deciding point, inspection of variables and call stack, and stepping into or over the suspect function per the hypothesis. A build with debug symbols and light optimization makes lines and variables honest; a violently optimized production build reorders and deletes, showing you a distorted world. Document in your fix description what you found: where expectation and reality diverged, so the team learns the bug pattern, not only its fix. When a fault pattern repeats, turn its lesson into an internal invariant assertion, a boundary test, or a sanitizer check in integration, because good diagnosis leaves an automated guard behind, not only human memory.",
            "Assertions guard your internal invariants in debug builds and vanish in production, so put no side effect and no user-input checking in them. Fuzzing completes parser defense: a small interface taking bytes and returning a result or clean rejection, sound seed files mutated and malformed millions of times under sanitizers, and every crash minimized and turned into a regression test. Start with the one parser facing your most dangerous input—a user file or network protocol—and do not wait for a complete system; an hour of fuzzing on a real parser usually finds what months of manual tests missed, provided every discovery is treated as a real bug, not tool noise.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <cassert>
#include <cstddef>
#include <cstdint>
#include <string_view>

// Fuzzable parser interface: bytes in, clean accept or reject.
// A fuzzer mutates seed inputs millions of times under ASan;
// every crash becomes a minimized regression test forever.
bool parseHeader(std::string_view input, std::uint32_t& count) {
    if (input.size() < 8) return false;          // truncated
    if (input.substr(0, 4) != "SAND") return false;
    count = static_cast<unsigned char>(input[4]) |
            (static_cast<unsigned char>(input[5]) << 8);
    if (count > 1'000'000) return false;         // lying length
    std::size_t needed = 8 + static_cast<std::size_t>(count) * 12;
    return needed <= input.size();               // fits reality
}

std::size_t checkedIndex(std::size_t index, std::size_t size) {
    // Internal invariant: caller already validated the range.
    // assert guards our logic in debug builds, vanishes in
    // production (NDEBUG), and must never carry a side effect
    // or validate user input. User errors get messages instead.
    assert(index < size && "index invariant broken by caller");
    return index;
}
// Debugger habit: hypothesis, breakpoint at the deciding line,
// inspect variables and stack, compare expectation vs reality.
// Build with -g and light optimization so lines stay honest.`,
          explanation: {
            ar: "واجهة محلّل قابلة للتجريب العشوائي ترفض الفاسد نظيفًا، وتأكيد يحرس ثابتًا داخليًا فقط؛ دفاعان متكاملان لا بديلان.",
            en: "A fuzzable parser interface rejecting corruption cleanly, and an assertion guarding only an internal invariant; two complementary defenses, not alternatives.",
          },
          expectedOutput:
            "Truncated, foreign and lying-length inputs return false cleanly under fuzzing; assertion fires only on internal logic breakage in debug builds.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: كل انهيار تجريب يصبح اختبار انحدار",
            en: "Tip: every fuzz crash becomes a regression test",
          },
          body: {
            ar: "صغّر مدخل الانهيار لأدنى مثال، وأصلح السبب، واحفظ المثال اختبارًا دائمًا في المستودع. هكذا يتحول اكتشاف عشوائي واحد إلى حماية أبدية من فئة خطأ كاملة.",
            en: "Minimize the crashing input to the smallest example, fix the cause, and keep the example as a permanent repository test. One random discovery becomes eternal protection from a whole bug class.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "اختبارات طريق سعيد فقط",
          en: "Happy-path-only tests",
        },
        body: {
          ar: "اختبار مدخل نموذجي واحد يثبت أن البرنامج يعمل حين لا شيء غريب، وهو ما كنت تعرفه. الحدود والفارغ والفاسد ومسارات الخطأ هي حيث تسكن الأخطاء.",
          en: "Testing one typical input proves the program works when nothing is strange, which you already knew. Boundaries, empty, corrupt and error paths are where bugs live.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تأكيدات تفحص مدخلات مستخدم أو تحمل آثارًا جانبية",
          en: "Assertions checking user input or carrying side effects",
        },
        body: {
          ar: "التأكيد يختفي في بناء الإنتاج، ففحص مدخل داخله يختفي معه، وأثر جانبي داخله يغير سلوك البرنامج بين البناءين. المدخل يعالج برسائل، والتأكيد للثوابت الداخلية فقط.",
          en: "Assertions vanish in production builds, so input checking inside them vanishes too, and a side effect inside changes program behavior between builds. Input gets messages; assertions are for internal invariants only.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "شحن بناء معقّمات إلى إنتاج أو تجاهل تقاريرها",
          en: "Shipping a sanitizer build to production or ignoring its reports",
        },
        body: {
          ar: "كلفة المعقّمات أداء وذاكرة للإنتاج، وتجاهل تقاريرها في الاختبار إهدار لأقوى كاشف أخطاء عندك. مكانها تكامل مستمر بفشل بناء صارم، لا إنتاج ولا تحذير اختياري.",
          en: "Sanitizer cost in performance and memory is wrong for production, and ignoring their reports in testing wastes your strongest bug detector. Their place is continuous integration with strict build failure, not production or optional warning.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: اصطد ثلاثة أخطاء بالمعقّمات",
          en: "Exercise 1: catch three bugs with sanitizers",
        },
        prompt: {
          ar: "اكتب ثلاث قطع صغيرة خاطئة عمدًا — تجاوز مخزن، وتجاوز عدد صحيح موقع، وسباق عدّاد خيوط — وابنِ كلًا بالمعقّم المناسب، وسجّل تقريره، ثم أصلح السبب وأثبت صمت المعقّم ونجاح اختبار انحدار.",
          en: "Write three small deliberately faulty pieces—buffer overflow, signed integer overflow, and a threaded counter race—build each with the right sanitizer, record its report, then fix the cause and prove sanitizer silence plus a passing regression test.",
        },
        requirements: {
          ar: [
            "كل خطأ في برنامج صغير معزول، وبناء معقّم موثق الأعلام لكل فئة: عناوين وسلوك غير معرّف وخيوط.",
            "تقرير مسجل يسمي نوع الخطأ وسطر السبب قبل الإصلاح، لا وصف ذاكرة بعدي.",
            "إصلاح سببي لا إسكاتي، واختبار انحدار يبقى في مجموعتك بعد صمت المعقّم.",
          ],
          en: [
            "Each bug in a small isolated program, with documented sanitizer build flags per class: address, undefined behavior, and thread.",
            "A recorded report naming error type and cause line before the fix, not an after-the-fact memory description.",
            "A causal, not silencing, fix, and a regression test remaining in your suite after sanitizer silence.",
          ],
        },
        hint: {
          ar: "ابدأ بتجاوز مخزن متجه بفهرس واحد فوق الحد؛ تقرير `ASan` الأوضح تعليميًا، ثم قارن شكل تقارير المعقّمين الآخرين به.",
          en: "Start with a vector buffer overflow one index past the bound; the ASan report is the clearest teaching example, then compare the other sanitizers' report shapes to it.",
        },
        solution: {
          language: "cpp",
          code: `#include <atomic>
#include <cstddef>
#include <vector>

// Bug 1 (ASan): values[3] on a 3-element vector.
//   Build: -fsanitize=address,undefined -g
//   Report: heap-buffer-overflow at the access line.
//   Fix: bound the index by values.size() in the contract.
// Bug 2 (UBSan): signed overflow, e.g. INT_MAX + 1.
//   Build: -fsanitize=undefined -g
//   Report: signed integer overflow at the arithmetic line.
//   Fix: check range before adding, or use a wider type.
// Bug 3 (TSan): plain counter incremented by two threads.
//   Build: -fsanitize=thread -g (separate build)
//   Report: data race with both threads' stack traces.
//   Fix: std::atomic counter, as below.
std::atomic<long> counter{0};
void hit() { counter.fetch_add(1); }

// After each fix: rerun the same sanitizer build (silence),
// keep the reproducing case as a regression test forever.`,
          explanation: {
            ar: "ثلاث فئات خطأ بثلاثة معقّمات وتقارير مسماة السبب، وإصلاحات سببية تبقي اختبارات انحدار؛ هكذا تبنى مناعة فريق ضد فئات كاملة.",
            en: "Three bug classes with three sanitizers and cause-naming reports, and causal fixes keeping regression tests; that is how a team builds immunity against whole classes.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: جرّب محلّلك عشوائيًا ساعة",
          en: "Exercise 2: fuzz your parser for an hour",
        },
        prompt: {
          ar: "خذ محلّل إعدادات أو ترويسة من الدرس السابق، واعزله بواجهة بايتات صغيرة، وشغّل عليه تجريبًا عشوائيًا بأداة متاحة في بيئتك أو مولّد تحويلات بسيط تحت المعقّمات، وعالج كل اكتشاف باختبار انحدار.",
          en: "Take a configuration or header parser from the previous lesson, isolate it behind a small byte interface, run fuzzing with a tool available in your environment or a simple mutation generator under sanitizers, and treat every discovery with a regression test.",
        },
        requirements: {
          ar: [
            "واجهة محلّل تأخذ بايتات وتعيد قبولًا أو رفضًا نظيفًا بلا انهيار مهما كان المدخل.",
            "بذور سليمة متعددة وتشغيل تحت `ASan` و`UBSan` بعدد مدخلات موثق وزمن محدد.",
            "كل انهيار يصغّر ويصلح سببيًا ويحفظ اختبار انحدار؛ وإن لم يوجد انهيار وثّق التغطية والحدود بصدق.",
          ],
          en: [
            "A parser interface taking bytes and returning clean acceptance or rejection with no crash whatever the input.",
            "Multiple sound seeds and a run under ASan and UBSan with documented input count and duration.",
            "Every crash minimized, causally fixed and kept as a regression test; if none found, coverage and limits documented honestly.",
          ],
        },
        hint: {
          ar: "ابدأ ببذور صغيرة سليمة وحوّل بايتات عشوائية واقطع وأطل؛ أغلب الانهيارات الأولى أطوال كاذبة وحدود منسية في أول سطور المحلّل.",
          en: "Start with small sound seeds and mutate random bytes, truncate and extend; most first crashes are lying lengths and forgotten bounds in the parser's first lines.",
        },
        solution: {
          language: "cpp",
          code: `#include <cstddef>
#include <cstdint>
#include <string_view>

// Fuzz target shape (libFuzzer style; adapt to your tool):
// extern "C" int LLVMFuzzerTestOneInput(
//     const std::uint8_t* data, std::size_t size) {
//     std::uint32_t count = 0;
//     parseHeader(std::string_view(
//         reinterpret_cast<const char*>(data), size), count);
//     return 0;  // clean reject is success; crash is the bug
// }
// Build: -fsanitize=fuzzer,address,undefined -g
// Seeds: a few valid headers plus empty and truncated files.
// Run bounded time, save every crashing input, minimize it,
// fix the parser cause, add the input as a regression test.
// No crash in an hour is evidence, not proof: report seeds,
// executions and coverage limits honestly in your summary.`,
          explanation: {
            ar: "واجهة بايتات صغيرة وبذور سليمة ومعقّمات مرافقة تحول التجريب العشوائي من فكرة مخيفة إلى عادة ساعة واحدة بعائد اكتشاف عالٍ.",
            en: "A small byte interface, sound seeds and accompanying sanitizers turn fuzzing from a frightening idea into a one-hour habit with high discovery yield.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اختبارات وحدة بحدود ومسارات خطأ وفشل مقروء، واختبار إعادة إنتاج قبل إصلاح كل عطل يبقى حارس انحدار.",
      "`ASan` للذاكرة و`UBSan` للسلوك غير المعرّف و`TSan` للسباقات: بناء اختبار بفشل صارم في تكامل مستمر، لا إنتاج ولا تحذير اختياري.",
      "المصحّح تجربة بفرضية ونقطة توقف وفحص حالة، ببناء رموز وتحسينات خفيفة تجعل الأسطر صادقة.",
      "التأكيدات لثوابت داخلية تختفي في الإنتاج؛ مدخلات المستخدم تعالج برسائل لا انهيار تأكيد.",
      "التجريب العشوائي على محلّلاتك تحت المعقّمات يكتشف ما فات الاختبارات اليدوية، وكل انهيار يصبح اختبار انحدار دائمًا.",
    ],
    takeawaysEn: [
      "Unit tests with boundaries, error paths and readable failure, and a reproduction test before every bug fix remaining as regression guard.",
      "ASan for memory, UBSan for undefined behavior, TSan for races: a test build with strict failure in continuous integration, not production or optional warning.",
      "The debugger is an experiment with hypothesis, breakpoint and state inspection, in a symbol build with light optimization keeping lines honest.",
      "Assertions guard internal invariants and vanish in production; user input is handled with messages, not assertion crashes.",
      "Fuzzing your parsers under sanitizers discovers what manual tests missed, and every crash becomes a permanent regression test.",
    ],
    glossary: [
      {
        term: "Sanitizer",
        definition: {
          ar: "معقّم: أداة مترجم تبني نسخة اختبار مراقبة تصرخ عند أول خطأ ذاكرة أو سلوك غير معرّف أو سباق بتقرير مسمى السبب.",
          en: "Sanitizer: a compiler tool building an instrumented test version screaming at the first memory error, undefined behavior or race with a cause-naming report.",
        },
      },
      {
        term: "Unit Test",
        definition: {
          ar: "اختبار وحدة: حالة صغيرة معزولة تثبت سلوك دالة أو مكوّن عند حدوده ومسارات خطئه، بفشل يطبع القيم الفعلية والمتوقعة.",
          en: "Unit test: a small isolated case proving a function or component's behavior at its boundaries and error paths, failing with actual and expected values printed.",
        },
      },
      {
        term: "Assertion",
        definition: {
          ar: "تأكيد: فحص ثابت داخلي يجب أن يصدق دائمًا في منطق سليم، يوقف بناء التصحيح عند كسره ويختفي في الإنتاج.",
          en: "Assertion: a check of an internal invariant that must always hold in sound logic, stopping debug builds when broken and vanishing in production.",
        },
      },
      {
        term: "Fuzzing",
        definition: {
          ar: "تجريب عشوائي: تغذية محلّل بمدخلات مشوهة متحولة من بذور سليمة ملايين المرات تحت معقّمات لاكتشاف انهيارات غير متخيلة.",
          en: "Fuzzing: feeding a parser malformed inputs mutated from sound seeds millions of times under sanitizers to discover unimagined crashes.",
        },
      },
      {
        term: "Regression Test",
        definition: {
          ar: "اختبار انحدار: حالة محفوظة تعيد إنتاج عطل سابق، تبقى في المجموعة للأبد حتى لا يعود العطل متنكرًا بعد إصلاحه.",
          en: "Regression test: a kept case reproducing a past bug, remaining in the suite forever so the bug never returns disguised after its fix.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// cpp-testing-debugging-sanitizers-demo.js
// Simulates a sanitizer catching a buffer overflow at the cause,
// versus a plain build corrupting silently and crashing later.

function runPlain(values, count) {
  let total = 0;
  const memory = values.concat([9999, -7777]); // garbage beyond
  for (let i = 0; i < count; i++) total += memory[i];
  return total; // plausible garbage, no error, bug hidden
}

function runSanitized(values, count) {
  let total = 0;
  for (let i = 0; i < count; i++) {
    if (i >= values.length) {
      throw new Error(
        "AddressSanitizer: heap-buffer-overflow at index " + i +
        " (size " + values.length + "), access line named, " +
        "allocation site named. Fix the cause, not the symptom.");
    }
    total += values[i];
  }
  return total;
}

const values = [1, 2, 3];
console.log("sound call, plain:", runPlain(values, 3));
console.log("sound call, sanitized:", runSanitized(values, 3));
console.log("buggy call, plain:", runPlain(values, 5),
  "(garbage sum, silent corruption)");
try {
  runSanitized(values, 5);
} catch (error) {
  console.log("buggy call, sanitized:", error.message);
}
console.log("UBSan catches signed overflow and illegal shifts;");
console.log("TSan catches data races with both thread traces.");
console.log("Sanitizers: test builds with strict CI failure,");
console.log("never production, never ignored warnings.");`,
    quiz: [
      {
        questionAr:
          "تقرير `ASan` يسمي تجاوز مخزن في دالة تحليل، وزميل يقترح تكبير المخزن حتى يصمت التقرير ويدمج بسرعة. ما الحكم؟",
        questionEn:
          "An ASan report names a buffer overflow in a parsing function, and a colleague proposes enlarging the buffer until the report quiets and merging quickly. What is the verdict?",
        optionsAr: [
          "مقبول إن مرت الاختبارات بعد التكبير",
          "مرفوض: إسكات التقرير ليس إصلاحًا؛ عالج الحدود والملكية السببية وابقِ حالة إعادة الإنتاج اختبار انحدار",
          "مقبول بشرط تعليق يشرح التكبير",
          "الأفضل حذف بناء المعقّمات من التكامل المستمر",
        ],
        optionsEn: [
          "Acceptable if tests pass after enlarging",
          "Rejected: silencing the report is not a fix; treat bounds and ownership causally and keep the reproduction case as a regression test",
          "Acceptable provided a comment explains the enlargement",
          "Better to delete the sanitizer build from continuous integration",
        ],
        answer: 1,
        explanationAr:
          "المعقّم وجد فسادًا حقيقيًا عند سببه. تكبير المخزن يؤجل الانفجار ويكبره؛ الإصلاح السببي وحده يغلق فئة الخطأ.",
        explanationEn:
          "The sanitizer found real corruption at its cause. Enlarging the buffer postpones and enlarges the explosion; only a causal fix closes the bug class.",
      },
      {
        questionAr:
          "فريق يفحص مدخلات مستخدم داخل `assert`، فيعمل الفحص في التطوير ويختفي في الإنتاج فيدخل فساد. ما القاعدة المنتهكة؟",
        questionEn:
          "A team checks user input inside assert, so the check works in development and vanishes in production, admitting corruption. What rule was violated?",
        optionsAr: [
          "التأكيدات يجب أن تكون أطول وأكثر تفصيلًا",
          "بناء الإنتاج يجب أن يحتفظ بكل التأكيدات دائمًا",
          "التأكيدات لثوابت داخلية تختفي مع `NDEBUG`؛ مدخلات المستخدم أخطاء متوقعة تعالج بفحص حقيقي ورسائل في كل بناء",
          "المستخدم يجب ألا يرسل مدخلات فاسدة أصلًا",
        ],
        optionsEn: [
          "Assertions must be longer and more detailed",
          "Production builds must always keep all assertions",
          "Assertions guard internal invariants and vanish with NDEBUG; user input is expected error handled by real checks and messages in every build",
          "Users must simply never send corrupt input",
        ],
        answer: 2,
        explanationAr:
          "خلط حراس المنطق الداخلي بفحص مدخلات خارجية يجعل الحماية تختفي حيث تهم أكثر: الإنتاج. لكل منهما أداته ومكانه.",
        explanationEn:
          "Mixing internal logic guards with external input checking makes protection vanish where it matters most: production. Each has its tool and place.",
      },
      {
        questionAr:
          "محلّل ملفات اجتاز اختبارات يدوية كثيرة ثم انهار عند مستخدم بملف مشوه غريب. ما الدفاع الناقص الأرجح؟",
        questionEn:
          "A file parser passed many manual tests then crashed at a user with a strange malformed file. What defense is likeliest missing?",
        optionsAr: [
          "اختبارات طريق سعيد إضافية بالملفات نفسها",
          "طباعات تصحيح أكثر في بناء الإنتاج",
          "تأكيدات على كل سطر من المحلّل",
          "تجريب عشوائي ببذور سليمة تحت المعقّمات، وتحويل كل انهيار مكتشف إلى اختبار انحدار دائم",
        ],
        optionsEn: [
          "More happy-path tests with the same files",
          "More debug prints in the production build",
          "Assertions on every parser line",
          "Fuzzing with sound seeds under sanitizers, turning every discovered crash into a permanent regression test",
        ],
        answer: 3,
        explanationAr:
          "الاختبارات اليدوية تغطي ما تخيلته؛ التجريب العشوائي يستكشف ما لم تتخيله من تشوهات، فينكسر المحلّل في مختبرك لا عند مستخدمك.",
        explanationEn:
          "Manual tests cover what you imagined; fuzzing explores malformations you did not imagine, so the parser breaks in your lab, not at your user.",
      },
      {
        questionAr:
          "عطل نادر بلا إعادة إنتاج واضحة، وفريق يضيف طباعات متناثرة ويعيد التشغيل أملًا. ما الأسلوب المهني؟",
        questionEn:
          "A rare bug with no clear reproduction, and the team adds scattered prints and reruns hoping. What is the professional approach?",
        optionsAr: [
          "فرضية محددة ونقطة توقف مصحّح عند موضع الحسم وفحص حالة ومكدس، وبناء معقّمات واختبار إعادة إنتاج قبل الإصلاح",
          "طباعات أكثر حتى يظهر العطل مصادفة",
          "إعادة كتابة الوحدة كلها من الصفر فورًا",
          "تجاهله ما دام نادرًا ولا يشتكي منه أحد بعد",
        ],
        optionsEn: [
          "A specific hypothesis, a debugger breakpoint at the deciding point, state and stack inspection, a sanitizer build, and a reproduction test before fixing",
          "More prints until the bug appears by chance",
          "Rewriting the whole module from scratch immediately",
          "Ignoring it while it is rare and nobody complains yet",
        ],
        answer: 0,
        explanationAr:
          "التشخيص تجربة بفرضية وأدوات ترى الحالة كاملة، لا صيد مصادفات بطباعات. واختبار إعادة الإنتاج يحول الاكتشاف إلى حماية دائمة.",
        explanationEn:
          "Diagnosis is an experiment with a hypothesis and tools seeing complete state, not chance-hunting with prints. A reproduction test turns discovery into permanent protection.",
      },
    ],
  },
];
