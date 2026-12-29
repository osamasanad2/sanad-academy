import type { CourseLesson } from "@/data/course-types";

export const goUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "go-structs-methods-pointers",
    titleAr:
      "التراكيب والدوال والمؤشرات في `Go`: قيم ومؤشرات، ومستقبِلات قيمة ومؤشر، والتضمين والتركيب بدل الوراثة",
    titleEn:
      "Structs, methods, and pointers in Go: values and pointers, value and pointer receivers, and embedding and composition instead of inheritance",
    summaryAr:
      "التركيب (`struct`) هو نوع البيانات المركب الأساسي: حقول مسماة بقيمة صفرية مفيدة، وإسناده ينسخه كاملًا. الدوال (`Methods`) تلتصق بالأنواع بمستقبِل قيمة ينسخ أو مستقبِل مؤشر يعدّل الأصل، واختيار المستقبِل قرار تصميم يؤثر في مجموعة الدوال واستيفاء الواجهات. المؤشرات صريحة بـ`&` و`*` بلا حساب مؤشرات، والتضمين (`Embedding`) يركّب الأنواع ويرقّي دوالها وحقولها دون وراثة ولا تعدد أشكال ضمني. فهم متى تنسخ ومتى تشارك هو قلب كتابة `Go` صحيحة، ويمهد مباشرة لدرس الواجهات التالي.",
    summaryEn:
      "The struct is the core composite data type: named fields with a useful zero value, and assignment copies it whole. Methods attach to types with a value receiver that copies or a pointer receiver that mutates the original, and receiver choice is a design decision affecting method sets and interface satisfaction. Pointers are explicit with & and * and no pointer arithmetic, and embedding composes types promoting their methods and fields without inheritance or implicit polymorphism. Understanding when you copy and when you share is the heart of correct Go, leading directly into the next interfaces lesson.",
    duration: "110 دقيقة",
    source: "https://go.dev/ref/spec#Struct_types",
    prerequisitesAr: [
      "درس الشرائح والخرائط: نسخ الرأس ومشاركة المصفوفة، أساس فهم النسخ والمشاركة هنا.",
      "درس الدوال: التمرير بالقيمة دائمًا والإغلاقات.",
      "معرفة أصناف وكائنات من لغة سابقة للمقارنة بما حذفَته `Go`.",
    ],
    prerequisitesEn: [
      "The slices and maps lesson: header copying and array sharing, the base for copy-vs-share here.",
      "The functions lesson: everything passes by value, and closures.",
      "Class and object knowledge from a previous language to compare with what Go removed.",
    ],
    objectivesAr: [
      "تعريف تراكيب بقيم صفرية مفيدة وبنائها بحقول مسماة ودوالي بانية عند الحاجة.",
      "الاختيار بين مستقبِل قيمة ومؤشر بمعايير التعديل والحجم والاتساق.",
      "استخدام المؤشرات بأمان: أخذ عنوان، وفك إشارة، وفهم `nil` وغياب حساب المؤشرات.",
      "تركيب الأنواع بالتضمين وفهم ترقية الدوال وحدودها دون محاكاة وراثة.",
      "التنبؤ بأثر النسخ عند إسناد تركيب وتمريره وتخزينه في شريحة أو خريطة.",
    ],
    objectivesEn: [
      "Define structs with useful zero values, building them with named fields and constructors when needed.",
      "Choose between value and pointer receivers by mutation, size, and consistency criteria.",
      "Use pointers safely: taking addresses, dereferencing, and understanding nil and no pointer arithmetic.",
      "Compose types with embedding and understand method promotion and its limits without imitating inheritance.",
      "Predict copy effects when assigning, passing, and storing a struct in a slice or map.",
    ],
    explanationAr: [
      'التركيب قيمة: إسناده وتمريره ينسخ حقوله كلها، بما فيها رؤوس الشرائح والخرائط داخله فتشارك بياناتها الخلفية. القيمة الصفرية تركيب بحقول صفرية، وتصميم تركيب تكون قيمته الصفرية صالحة للاستخدام فورًا — كما `bytes.Buffer` و`sync.Mutex` — علامة مكتبة ناضجة. البناء بحقول مسماة `User{Name: "Sara"}` أوضح وأأمن من موضعي يكسره إضافة حقل، والباني `NewUser(...)` يفرض تحققًا وتهيئة حين لا تكفي الصفرية. الحقول بحرف صغير خاصة بالحزمة، وكبير مصدّرة؛ لا `private` ولا `public` بل حرف أول يحسم الرؤية.',
      "الدالة تلتصق بنوع بمستقبِل: قيمة `func (u User) Name()` تستلم نسخة فلا تعدّل الأصل وتناسب القراءة والقيم الصغيرة، ومؤشر `func (u *User) Rename()` يستلم عنوان الأصل فيعدّله ويناسب التعديل والتراكيب الكبيرة أو الحاوية أقفالًا. قاعدة الاتساق: إن احتاجت دالة واحدة مستقبِل مؤشر فاجعل الكل مؤشرًا غالبًا، لأن خلطهما يربك مجموعة الدوال. والمجموعة مهمة للواجهات: قيمة `User` تستوفي واجهات دوال القيمة فقط، بينما `*User` يستوفي الكل؛ خطأ «لا يستوفي الواجهة» الشهير سببه غالبًا تمرير قيمة حيث الدوال على المؤشر. و`Go` تأخذ العنوان تلقائيًا عند استدعاء دالة مؤشر على قيمة قابلة للعنونة، فلا تشعر بالفرق حتى تصطدم بواجهة أو خريطة.",
      "المؤشر عنوان صريح: `&x` يأخذ عنوانًا و`*p` يفكّه، و`nil` مؤشر لا يشير لشيء وفكّه انهيار. لا حساب مؤشرات ولا تحويلات خطرة؛ السلامة مضمونة من المترجم وجامع القمامة، فلا تحرر يدويًا ولا تخشى مؤشرًا معلقًا. تحليل الهروب (`Escape Analysis`) يقرر إن عاش المتغير على المكدّس أو الكومة؛ أخذ عنوان متغير محلي وإرجاعه آمن تمامًا لأن وقت التشغيل ينقله للكومة عند الحاجة، عكس `C`. متى تستخدم مؤشرًا؟ للتعديل، ولتجنب نسخ كبير، ولتمثيل غياب قيمة حيث الصفرية لا تكفي دلاليًا، ولمشاركة هوية واحدة. ومتى تتجنبه؟ قيم صغيرة للقراءة، وشرائح وخرائط وقنوات هي مراجع أصلًا فمؤشر إليها زائد غالبًا.",
      "التضمين تركيب لا وراثة: تركيب يضمّن آخر بلا اسم حقل فيرقّي دواله وحقولها كأنها له، لكن النوع الخارجي ليس نوعًا من الداخلي ولا يستوفي واجهاته بالنيابة ولا يرث تعدد أشكال؛ دالة داخلية تستدعي دالة أخرى على نفسها ترى الداخلي لا الخارجي، فلا إرسال افتراضي كما في الأصناف. استخدم التضمين لتركيب قدرات حقيقية — خادم يضمّن مسجلًا وعدادًا — واحذر تضمينًا لمحاكاة هرمية أصناف فينتج واجهة منتفخة ملتبسة. والبديل الصريح حقل مسمى بتفويض واضح غالبًا أوضح من ترقية سحرية، خاصة في واجهات عامة.",
    ],
    explanationEn: [
      'A struct is a value: assigning and passing it copies all fields, including slice and map headers inside, which then share their backing data. The zero value is a struct of zero fields, and designing a struct whose zero value is immediately usable—like bytes.Buffer and sync.Mutex—is a mark of a mature library. Building with named fields User{Name: "Sara"} is clearer and safer than positional, which adding a field breaks, and a constructor NewUser(...) enforces validation and initialization when zero is not enough. Lowercase fields are package-private, uppercase exported; no private or public keywords, just a first letter deciding visibility.',
      "A method attaches to a type with a receiver: a value receiver func (u User) Name() gets a copy, cannot mutate the original, and suits reading and small values; a pointer receiver func (u *User) Rename() gets the original's address, mutates it, and suits mutation, large structs, or lock-containing ones. Consistency rule: if one method needs a pointer receiver, usually make all pointer, because mixing confuses the method set. The set matters for interfaces: a User value satisfies only value-method interfaces, while *User satisfies all; the famous 'does not implement' error usually comes from passing a value where methods are on the pointer. Go auto-takes addresses when calling a pointer method on an addressable value, so you feel no difference until you hit an interface or a map.",
      "A pointer is an explicit address: &x takes it, *p dereferences, and nil points nowhere and panics if dereferenced. No pointer arithmetic and no dangerous casts; safety is guaranteed by compiler and garbage collector, so no manual freeing and no dangling-pointer fear. Escape analysis decides whether a variable lives on stack or heap; taking a local's address and returning it is fully safe because the runtime moves it to the heap when needed, unlike C. When use a pointer? For mutation, avoiding large copies, representing absence where zero is semantically insufficient, and sharing one identity. When avoid it? Small read-only values, and slices, maps, and channels are already references so pointers to them are usually redundant.",
      "Embedding is composition, not inheritance: a struct embeds another without a field name, promoting its methods and fields as if its own, but the outer type is not a kind of the inner, does not satisfy its interfaces by proxy, and inherits no polymorphism; an inner method calling another on itself sees the inner, not the outer, so no virtual dispatch as in classes. Use embedding to compose real capabilities—a server embedding a logger and counter—and beware embedding to imitate class hierarchies, producing a bloated ambiguous interface. The explicit alternative, a named field with clear delegation, is often clearer than magical promotion, especially in public APIs.",
    ],
    sections: [
      {
        title: {
          ar: "مستقبِل قيمة مقابل مؤشر بيدك",
          en: "Value vs pointer receiver in your hands",
        },
        paragraphs: {
          ar: [
            "المثال حساب بنكي: دالة قراءة بمستقبِل قيمة، وإيداع بمستقبِل مؤشر يعدّل الأصل، ونسخة تركيب مستقلة تثبت دلالة القيمة. لاحظ أن استدعاء دالة المؤشر على متغير عادي يعمل لأن `Go` تأخذ عنوانه تلقائيًا، لكن نسخ التركيب إلى متغير جديد يصنع حسابًا منفصلًا تمامًا؛ الهوية هنا قيمة لا مرجع.",
            "تركيب يحوي قفلًا أو حالة لا تُنسخ يجب ألا يُنسخ بعد أول استخدام؛ أداة `go vet` تحذر من نسخ الأقفال. صمّم أنواعك بحيث يكون النسخ إما آمنًا بوعي أو ممنوعًا بوضوح، لا مفاجأة صامتة.",
          ],
          en: [
            "The example is a bank account: a read method with value receiver, a deposit with pointer receiver mutating the original, and an independent struct copy proving value semantics. Note calling the pointer method on a plain variable works because Go auto-takes its address, but copying the struct to a new variable makes a fully separate account; identity here is value, not reference.",
            "A struct containing a lock or non-copyable state must not be copied after first use; go vet warns about copying locks. Design types so copying is either consciously safe or clearly forbidden, never a silent surprise.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import "fmt"

type Account struct {
	Owner   string
	balance int
}

func (a Account) Balance() int { return a.balance } // بالقيمة: نسخة للقراءة فقط
func (a *Account) Deposit(n int) { a.balance += n } // بالمؤشر: يعدّل الأصل

func main() {
	acc := Account{Owner: "Sara", balance: 100}
	acc.Deposit(50) // لغة Go تأخذ &acc تلقائيًا
	fmt.Println(acc.Owner, "balance:", acc.Balance())

	clone := acc // نسخة بنية كاملة: حساب مستقل
	clone.Deposit(1000)
	fmt.Println("original:", acc.Balance(), "clone:", clone.Balance())

	ptr := &acc
	ptr.Deposit(25)
	fmt.Println("via pointer, original now:", acc.Balance())
}`,
          explanation: {
            ar: "الإيداع على الأصل وعلى المؤشر يعدّل الرصيد نفسه، بينما النسخة حساب مستقل لا يؤثر إيداعه في الأصل.",
            en: "Deposits on the original and via pointer mutate the same balance, while the copy is an independent account whose deposit does not affect the original.",
          },
          expectedOutput:
            "Sara balance: 150; original: 150 clone: 1150; via pointer, original now: 175.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: اتسق في المستقبِلات لنوع واحد",
            en: "Note: be consistent with receivers for one type",
          },
          body: {
            ar: "خلط مستقبِل قيمة ومؤشر لنفس النوع يربك مجموعة الدوال واستيفاء الواجهات؛ إن احتجت مؤشرًا لواحدة فاجعلهن مؤشرًا غالبًا، إلا أنواع قيمة صغيرة خالصة كإحداثيات.",
            en: "Mixing value and pointer receivers on one type confuses method sets and interface satisfaction; if one needs pointer, usually make all pointer, except pure small value types like coordinates.",
          },
        },
      },
      {
        title: {
          ar: "قيمة صفرية مفيدة وبانٍ يتحقق",
          en: "A useful zero value and a validating constructor",
        },
        paragraphs: {
          ar: [
            "عدّاد بقيمة صفرية جاهز فورًا دون بانٍ، ومستخدم ببانٍ يتحقق من البريد ويرجع خطأ عند الفساد. القرار: إن كانت الصفرية حالة صالحة معنويًا فلا بانٍ، وإن وجدت ثوابت يجب فرضها — بريد صالح، مبلغ موجب — فبانٍ يرجع `(T, error)` وحقول خاصة تمنع تجاوزه. حقول خاصة مع بانٍ هي تغليف `Go` الحقيقي عبر حدود الحزم.",
            "احذر بانٍ يرجع مؤشرًا دائمًا بلا سبب؛ ارجع قيمة إن كان النوع قيمة، ومؤشرًا إن كانت الهوية والتعديل مقصودين. التوقيع يعلن الدلالة قبل قراءة الجسم.",
          ],
          en: [
            "A counter with an immediately ready zero value and no constructor, and a user with a constructor validating email and returning an error on invalid input. The decision: if zero is a semantically valid state, no constructor; if invariants must hold—valid email, positive amount—a constructor returning (T, error) with private fields preventing bypass. Private fields plus constructor is Go's real encapsulation across package boundaries.",
            "Beware constructors always returning pointers without reason; return a value if the type is a value, a pointer if identity and mutation are intended. The signature declares semantics before the body is read.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"errors"
	"fmt"
	"strings"
)

type Counter struct{ n int } // القيمة الصفرية جاهزة للاستخدام

func (c *Counter) Inc()   { c.n++ }
func (c *Counter) Value() int { return c.n }

type User struct {
	name  string
	email string
}

func NewUser(name, email string) (User, error) {
	if strings.TrimSpace(name) == "" {
		return User{}, errors.New("name required")
	}
	if !strings.Contains(email, "@") {
		return User{}, errors.New("invalid email")
	}
	return User{name: name, email: email}, nil
}

func main() {
	var c Counter
	c.Inc()
	c.Inc()
	fmt.Println("counter:", c.Value())
	u, err := NewUser("Sara", "sara@example.com")
	fmt.Println("user:", u.name, u.email, "err:", err)
	_, err = NewUser("Omar", "not-an-email")
	fmt.Println("rejected:", err)
}`,
          explanation: {
            ar: "العدّاد يعمل من قيمته الصفرية بلا تهيئة، والباني يرفض بريدًا فاسدًا بخطأ صريح قبل إنشاء مستخدم غير صالح.",
            en: "The counter works from its zero value uninitialized, and the constructor rejects a bad email with an explicit error before creating an invalid user.",
          },
          expectedOutput:
            "counter: 2; user: Sara sara@example.com err: <nil>; rejected: invalid email.",
        },
        table: {
          title: {
            ar: "جدول قرار: قيمة أم مؤشر أم بانٍ؟",
            en: "Decision table: value, pointer, or constructor?",
          },
          headers: {
            ar: ["الموقف", "الاختيار", "لماذا", "احذر"],
            en: ["Situation", "Choice", "Why", "Watch out"],
          },
          rows: [
            {
              cellsAr: [
                "قراءة قيمة صغيرة",
                "مستقبِل قيمة",
                "نسخ رخيص وآمن",
                "لا يعدّل الأصل",
              ],
              cellsEn: [
                "Reading a small value",
                "Value receiver",
                "Cheap safe copy",
                "Cannot mutate original",
              ],
            },
            {
              cellsAr: [
                "تعديل حالة أو تركيب كبير",
                "مستقبِل مؤشر",
                "يعدّل الأصل ويتجنب نسخًا",
                "مجموعة دوال على المؤشر فقط",
              ],
              cellsEn: [
                "Mutating state or large struct",
                "Pointer receiver",
                "Mutates original, avoids copy",
                "Method set on pointer only",
              ],
            },
            {
              cellsAr: [
                "صفرية صالحة معنويًا",
                "بلا بانٍ",
                "استخدام فوري بسيط",
                "وثّق أن الصفرية صالحة",
              ],
              cellsEn: [
                "Zero semantically valid",
                "No constructor",
                "Simple immediate use",
                "Document zero validity",
              ],
            },
            {
              cellsAr: [
                "ثوابت يجب فرضها",
                "بانٍ + حقول خاصة",
                "لا كائن غير صالح أصلًا",
                "لا تتجاوز الباني داخل الحزمة",
              ],
              cellsEn: [
                "Invariants must hold",
                "Constructor + private fields",
                "No invalid object exists",
                "Do not bypass constructor in-package",
              ],
            },
            {
              cellsAr: [
                "غياب قيمة دلالي",
                "مؤشر `nil` محتمل",
                "يفرّق الغياب عن الصفر",
                "افحص `nil` قبل فك الإشارة",
              ],
              cellsEn: [
                "Semantic absence",
                "Nullable pointer",
                "Distinguishes absence from zero",
                "Check nil before dereferencing",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قيمة خريطة غير قابلة للعنونة",
            en: "Warning: map values are not addressable",
          },
          body: {
            ar: "استدعاء دالة مؤشر على `m[k]` لا يعمل لأن قيمة الخريطة قد تنتقل عند النمو؛ انسخها لمتغير، عدّل، ثم أعد كتابتها، أو خزّن مؤشرات في الخريطة من البداية.",
            en: "Calling a pointer method on m[k] fails because map values may move on growth; copy to a variable, mutate, write back, or store pointers in the map from the start.",
          },
        },
      },
      {
        title: {
          ar: "تضمين يركّب قدرات لا هرمية أصناف",
          en: "Embedding composing capabilities, not class hierarchies",
        },
        paragraphs: {
          ar: [
            "خادم يضمّن مسجلًا وعدّاد طلبات فيرث دوالهما مرقّاة: يستدعي `srv.Log` و`srv.Inc` مباشرة. لكن الخادم ليس مسجلًا؛ لا يمرَّر حيث يُطلب مسجل، ودالة مسجل داخلية لا ترى الخادم. هذا تركيب قدرات صريح، لا وراثة متنكرة، وفهم الحد يمنع تصاميم هرمية تنهار عند أول واجهة.",
            "إن التبس اسمان مرقّيان من مضمّنين وجب التأهيل الصريح `srv.Logger.Log`؛ الالتباس المتكرر علامة أن التضمين زاد عن حده وأن حقولًا مسماة أوضح. التضمين أداة حادة: قدرة واحدة واضحة أو اثنتان، لا خمس.",
          ],
          en: [
            "A server embeds a logger and request counter, promoting their methods: it calls srv.Log and srv.Inc directly. But the server is not a logger; it cannot pass where a logger is required, and an inner logger method cannot see the server. This is explicit capability composition, not disguised inheritance, and understanding the boundary prevents hierarchical designs collapsing at the first interface.",
            "If two promoted names collide, explicit qualification srv.Logger.Log is required; repeated ambiguity signals embedding exceeded its limit and named fields are clearer. Embedding is a sharp tool: one or two clear capabilities, not five.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import "fmt"

type Logger struct{ prefix string }

func (l Logger) Log(msg string) { fmt.Println(l.prefix, msg) }

type Counter struct{ n int }

func (c *Counter) Inc()       { c.n++ }
func (c *Counter) Requests() int { return c.n }

type Server struct {
	Logger   // مضمّن: تُرقّى Log
	*Counter // مؤشر مضمّن: تُرقّى Inc وRequests
	Addr     string
}

func main() {
	srv := Server{
		Logger:  Logger{prefix: "[srv]"},
		Counter: &Counter{},
		Addr:    ":8080",
	}
	srv.Log("starting on " + srv.Addr)
	srv.Inc()
	srv.Inc()
	fmt.Println("requests:", srv.Requests())
}`,
          explanation: {
            ar: "دوال المسجل والعدّاد مرقّاة على الخادم فيستدعيها مباشرة، مع بقاء كل قدرة نوعًا مستقلًا مركّبًا لا موروثًا.",
            en: "Logger and counter methods are promoted onto the server for direct calls, while each capability remains an independent composed type, not inherited.",
          },
          expectedOutput: "[srv] starting on :8080; requests: 2.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: حقل مسمى أوضح من تضمين ملتبس",
            en: "Tip: a named field is clearer than ambiguous embedding",
          },
          body: {
            ar: "في الواجهات العامة فضّل حقلًا مسمى وتفويضًا صريحًا على ترقية سحرية؛ القارئ يرى التركيب ولا يخمن مصدر كل دالة.",
            en: "In public APIs prefer a named field and explicit delegation over magical promotion; the reader sees the composition and never guesses each method's source.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: تمرير قيمة حيث الدوال على المؤشر فلا تُستوفى الواجهة",
          en: "Trap: passing a value where methods are on the pointer, failing the interface",
        },
        body: {
          ar: "رسالة «لا يطبّق الواجهة» وسببها مجموعة دوال القيمة الناقصة؛ مرّر `&value` أو انقل الدوال لقيمة إن لم تعدّل. اقرأ رسالة المترجم كاملة فهي تسمي الدالة الناقصة.",
          en: "The 'does not implement' message caused by the value's incomplete method set; pass &value or move methods to value if they do not mutate. Read the full compiler message; it names the missing method.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: نسخ تركيب يحوي شريحة أو خريطة وتوقّع استقلال كامل",
          en: "Trap: copying a struct containing a slice or map expecting full independence",
        },
        body: {
          ar: "النسخ ينسخ الرؤوس فتشارك البيانات الخلفية؛ تعديل عنصر عبر النسخة يراه الأصل. انسخ بعمق صراحة عند الحاجة لاستقلال حقيقي.",
          en: "Copying copies headers sharing backing data; mutating an element via the copy is seen by the original. Deep-copy explicitly when true independence is needed.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: حقول مصدّرة تسمح بكسر ثوابت حساسة",
          en: "Security trap: exported fields letting invariants be broken",
        },
        body: {
          ar: "حقل رصيد أو دور مصدّر يستطيع أي مستدعٍ تعديله متجاوزًا التحقق. اجعل الحقول خاصة وعرّض دوال متحكمة، خاصة للمال والصلاحيات والحالة الأمنية.",
          en: "An exported balance or role field lets any caller mutate it bypassing validation. Keep fields private and expose controlled methods, especially for money, permissions, and security state.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: محفظة بحقول خاصة وبانٍ متحقق",
          en: "Exercise 1: a wallet with private fields and a validating constructor",
        },
        prompt: {
          ar: "صمّم محفظة برصيد خاص لا يُنشأ سالبًا، ودوال إيداع وسحب بمستقبِل مؤشر ترفض المبالغ غير الموجبة والسحب المتجاوز بأخطاء، وقراءة رصيد بمستقبِل قيمة، وأثبت أن نسخة المحفظة مستقلة.",
          en: "Design a wallet with a private balance never created negative, deposit and withdraw pointer methods rejecting non-positive amounts and overdrafts with errors, a value-receiver balance read, and prove a wallet copy is independent.",
        },
        requirements: {
          ar: [
            "بانٍ يرجع خطأ عند رصيد ابتدائي سالب، وحقل رصيد خاص.",
            "إيداع وسحب يتحققان قبل التعديل ولا يغيّران الرصيد عند الرفض.",
            "خرج يثبت استقلال النسخة عن الأصل.",
          ],
          en: [
            "Constructor errors on negative initial balance; balance field private.",
            "Deposit and withdraw validate before mutating and leave balance unchanged on rejection.",
            "Output proving copy independence from the original.",
          ],
        },
        hint: {
          ar: "التحقق قبل التعديل دائمًا؛ مسار الرفض يرجع خطأ والرصيد كما كان حرفيًا.",
          en: "Validate before mutating always; the rejection path returns an error with balance literally unchanged.",
        },
        solution: {
          language: "go",
          code: `package main

import (
	"errors"
	"fmt"
)

type Wallet struct{ balance int }

func NewWallet(initial int) (Wallet, error) {
	if initial < 0 {
		return Wallet{}, errors.New("initial balance cannot be negative")
	}
	return Wallet{balance: initial}, nil
}

func (w Wallet) Balance() int { return w.balance }

func (w *Wallet) Deposit(n int) error {
	if n <= 0 {
		return errors.New("deposit must be positive")
	}
	w.balance += n
	return nil
}

func (w *Wallet) Withdraw(n int) error {
	if n <= 0 {
		return errors.New("withdrawal must be positive")
	}
	if n > w.balance {
		return errors.New("insufficient funds")
	}
	w.balance -= n
	return nil
}

func main() {
	w, _ := NewWallet(100)
	_ = w.Deposit(50)
	fmt.Println("withdraw 200:", w.Withdraw(200), "balance:", w.Balance())
	clone := w
	_ = clone.Withdraw(150)
	fmt.Println("original:", w.Balance(), "clone:", clone.Balance())
}`,
          explanation: {
            ar: "التحقق قبل التعديل أبقى الرصيد عند الرفض، والنسخة محفظة مستقلة سحبها لا يمس الأصل.",
            en: "Validation before mutation preserved balance on rejection, and the copy is an independent wallet whose withdrawal does not touch the original.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: خدمة مركّبة بتضمين مسجل وعدّاد",
          en: "Exercise 2: a composed service embedding logger and counter",
        },
        prompt: {
          ar: "ابنِ خدمة مهام تضمّن مسجلًا وعدّادًا، ودالة معالجة تسجل و تعدّ كل مهمة وترفض اسمًا فارغًا، ثم عالج ثلاث مهام واطبع العدد، مع تأهيل صريح واحد يوضح مصدر دالة مرقّاة.",
          en: "Build a task service embedding a logger and counter, with a process method logging and counting each task and rejecting an empty name; process three tasks, print the count, with one explicit qualification showing a promoted method's source.",
        },
        requirements: {
          ar: [
            "تضمين نوعين وترقية دوالهما على الخدمة.",
            "رفض الاسم الفارغ بخطأ دون عدّ أو تسجيل نجاح.",
            "استدعاء مؤهل صراحة واحد على الأقل مثل `svc.Logger.Log`.",
          ],
          en: [
            "Embed two types promoting their methods onto the service.",
            "Reject empty name with an error, without counting or success logging.",
            "At least one explicitly qualified call such as svc.Logger.Log.",
          ],
        },
        hint: {
          ar: "العدّاد المضمّن بمؤشر حتى تعدّل دالته الحالة المشتركة نفسها لا نسخة.",
          en: "Embed the counter by pointer so its method mutates the same shared state, not a copy.",
        },
        solution: {
          language: "go",
          code: `package main

import (
	"errors"
	"fmt"
)

type Logger struct{ prefix string }

func (l Logger) Log(msg string) { fmt.Println(l.prefix, msg) }

type Counter struct{ n int }

func (c *Counter) Inc()          { c.n++ }
func (c *Counter) Count() int    { return c.n }

type TaskService struct {
	Logger
	*Counter
}

func (s *TaskService) Process(name string) error {
	if name == "" {
		return errors.New("task name required")
	}
	s.Inc()
	s.Logger.Log("processed " + name)
	return nil
}

func main() {
	svc := TaskService{Logger: Logger{prefix: "[tasks]"}, Counter: &Counter{}}
	for _, name := range []string{"email", "report", ""} {
		if err := svc.Process(name); err != nil {
			fmt.Println("rejected:", err)
		}
	}
	fmt.Println("processed count:", svc.Count())
}`,
          explanation: {
            ar: "التضمين رقّى التسجيل والعدّ على الخدمة، والتأهيل الصريح أظهر المصدر، والفارغ رُفض بلا عدّ.",
            en: "Embedding promoted logging and counting onto the service, explicit qualification showed the source, and the empty name was rejected uncounted.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التركيب قيمة تُنسخ كاملة، ورؤوس الشرائح والخرائط داخله تشارك بياناتها.",
      "مستقبِل المؤشر للتعديل والحجم، والقيمة للقراءة الصغيرة، والاتساق قاعدة.",
      "مجموعة دوال القيمة أضيق من المؤشر، وهذا مفتاح استيفاء الواجهات.",
      "قيمة صفرية مفيدة أو بانٍ متحقق بحقول خاصة؛ لا كائن غير صالح.",
      "التضمين تركيب قدرات بترقية دوال، لا وراثة ولا تعدد أشكال ضمني.",
    ],
    takeawaysEn: [
      "A struct is a value copied whole; slice and map headers inside share their data.",
      "Pointer receiver for mutation and size, value for small reads, consistency the rule.",
      "A value's method set is narrower than a pointer's; this is the key to interface satisfaction.",
      "A useful zero value or a validating constructor with private fields; no invalid objects.",
      "Embedding composes capabilities with method promotion, not inheritance or implicit polymorphism.",
    ],
    glossary: [
      {
        term: "Struct",
        definition: {
          ar: "نوع مركب بحقول مسماة وقيمة صفرية، إسناده ينسخه كاملًا.",
          en: "A composite type with named fields and a zero value; assignment copies it whole.",
        },
      },
      {
        term: "Receiver",
        definition: {
          ar: "المتغير الذي تلتصق به الدالة، قيمة ينسخ أو مؤشر يعدّل الأصل.",
          en: "The variable a method attaches to; value copies, pointer mutates the original.",
        },
      },
      {
        term: "Method Set",
        definition: {
          ar: "مجموعة دوال نوع ما؛ للمؤشر أوسع منها للقيمة، وتحدد استيفاء الواجهات.",
          en: "The set of a type's methods; wider for pointer than value, deciding interface satisfaction.",
        },
      },
      {
        term: "Embedding",
        definition: {
          ar: "تضمين نوع بلا اسم حقل داخل تركيب فتُرقّى دواله وحقوله تركيبًا لا وراثة.",
          en: "Including a type without a field name in a struct, promoting its methods and fields as composition, not inheritance.",
        },
      },
      {
        term: "Escape Analysis",
        definition: {
          ar: "تحليل المترجم الذي يقرر عيش المتغير على المكدّس أو الكومة بأمان تلقائي.",
          en: "Compiler analysis deciding whether a variable lives on stack or heap, safely and automatically.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// go-structs-methods-pointers-demo.js
// يحاكي نسخ قيمة وتعديل مؤشر وترقية تضمين.
const acc = { owner: "Sara", balance: 100 };
function deposit(account, n) { account.balance += n; } // تعديل شبيه مؤشر
deposit(acc, 50);
console.log(acc.owner, "balance:", acc.balance);
const clone = { ...acc }; // نسخ هيكل: مستقل
deposit(clone, 1000);
console.log("original:", acc.balance, "clone:", clone.balance);
const server = {
  prefix: "[srv]", requests: 0,
  log(m) { console.log(this.prefix, m); },   // Logger.Log مرقاة
  inc() { this.requests++; }                  // Counter.Inc مرقاة
};
server.log("starting on :8080");
server.inc(); server.inc();
console.log("requests:", server.requests);
console.log("embedding is composition, not inheritance");`,
    quiz: [
      {
        questionAr:
          "نوع دواله المعدّلة على مؤشر، ومرّرت قيمته لواجهة تتطلب تلك الدوال فرفض المترجم. ما السبب والحل؟",
        questionEn:
          "A type's mutating methods are on the pointer, and passing its value to an interface requiring them is rejected. Cause and fix?",
        optionsAr: [
          "الواجهة كبيرة أكثر من اللازم ويجب تقسيمها دائمًا",
          "الدوال الخاصة لا تُستوفى بها واجهات أبدًا",
          "مجموعة دوال القيمة لا تشمل دوال المؤشر؛ مرّر عنوان القيمة `&v`",
          "يجب إضافة إعلان `implements` صريح في النوع",
        ],
        optionsEn: [
          "The interface is too large and must always be split",
          "Private methods can never satisfy interfaces",
          "The value's method set excludes pointer methods; pass the value's address &v",
          "An explicit implements declaration must be added to the type",
        ],
        answer: 2,
        explanationAr:
          "المؤشر وحده يحمل مجموعة الدوال الكاملة؛ تمرير العنوان يجعل الاستيفاء ممكنًا، أو انقل الدوال لقيمة إن لم تعدّل.",
        explanationEn:
          "Only the pointer carries the full method set; passing the address enables satisfaction, or move methods to value if they do not mutate.",
      },
      {
        questionAr:
          "نسخت تركيب إعدادات يحوي شريحة صلاحيات ثم عدّلت عنصرًا عبر النسخة فتغير الأصل. لماذا؟",
        questionEn:
          "You copied a settings struct containing a permissions slice, mutated an element via the copy, and the original changed. Why?",
        optionsAr: [
          "نسخ التركيب ينسخ رأس الشريحة فتشارك المصفوفة الخلفية؛ الاستقلال يحتاج نسخًا عميقًا صريحًا",
          "التراكيب في `Go` مراجع دائمًا كأصناف `Java`",
          "الشريحة داخل تركيب تصبح خريطة عند النسخ",
          "جامع القمامة دمج النسختين لتوفير الذاكرة",
        ],
        optionsEn: [
          "Struct copying copies the slice header sharing the backing array; independence needs explicit deep copy",
          "Structs in Go are always references like Java classes",
          "A slice inside a struct becomes a map when copied",
          "The garbage collector merged the copies to save memory",
        ],
        answer: 0,
        explanationAr:
          "النسخ سطحي للحقول المرجعية الرأس؛ كل شريحة أو خريطة داخلية تحتاج نسخًا خاصًا بها لاستقلال حقيقي.",
        explanationEn:
          "Copying is shallow for header-reference fields; each inner slice or map needs its own copy for true independence.",
      },
      {
        questionAr:
          "تركيب خادم يضمّن مسجلًا، ومهندس يمرره حيث يُطلب مسجل متوقعًا وراثة. ما الحقيقة؟",
        questionEn:
          "A server struct embeds a logger, and an engineer passes it where a logger is required expecting inheritance. What is the truth?",
        optionsAr: [
          "يعمل إن كانت دوال المسجل على قيمة لا مؤشر",
          "التضمين تركيب وترقية دوال فقط؛ الخادم ليس مسجلًا ولا يستوفي مكانه",
          "يعمل بعد إضافة حقل اسم للمسجل المضمّن",
          "يعمل في نفس الحزمة فقط ويفشل عبر الحزم",
        ],
        optionsEn: [
          "It works if logger methods are on value, not pointer",
          "Embedding is composition and method promotion only; the server is not a logger and cannot substitute for one",
          "It works after adding a field name to the embedded logger",
          "It works only in the same package and fails across packages",
        ],
        answer: 1,
        explanationAr:
          "لا علاقة «نوع من» في التضمين؛ مرّر المسجل نفسه أو عرّف واجهة بدوال الخادم المرقّاة إن كانت هي العقد المطلوب.",
        explanationEn:
          "There is no is-a relation in embedding; pass the logger itself or define an interface over the server's promoted methods if that is the required contract.",
      },
      {
        questionAr:
          "حقل رصيد مصدّر في تركيب محفظة يستطيع أي مستدعٍ كتابته سالبًا متجاوزًا دوال التحقق. ما التصميم الصحيح؟",
        questionEn:
          "An exported balance field in a wallet struct lets any caller write it negative bypassing validation methods. What is the correct design?",
        optionsAr: [
          "تعليق تحذيري فوق الحقل يطلب عدم لمسه",
          "جعل الحقل مؤشرًا حتى يصعب الوصول إليه",
          "فحص الرصيد عند كل قراءة وإصلاحه بصمت",
          "حقل خاص وبانٍ متحقق ودوال معدّلة تتحقق قبل التغيير",
        ],
        optionsEn: [
          "A warning comment above the field asking not to touch it",
          "Making the field a pointer so it is harder to reach",
          "Checking balance on every read and silently fixing it",
          "A private field, validating constructor, and mutating methods that check before changing",
        ],
        answer: 3,
        explanationAr:
          "التغليف بحرف صغير عبر حدود الحزمة يمنع كسر الثوابت بنيويًا، لا بالاتفاق والتعليقات.",
        explanationEn:
          "Lowercase encapsulation across the package boundary prevents invariant-breaking structurally, not by convention and comments.",
      },
    ],
  },
  {
    slug: "go-interfaces",
    titleAr:
      "الواجهات في `Go`: الرضا الضمني، وعقدا `io.Reader` و`io.Writer`، والنوع `any`، وتأكيدات الأنواع ومبدّل الأنواع",
    titleEn:
      "Interfaces in Go: implicit satisfaction, the io.Reader and io.Writer contracts, the any type, type assertions, and type switches",
    summaryAr:
      "الواجهات هي قلب تصميم `Go` كله، وهي تختلف جذريًا عن واجهات `Java` و`C#`: لا توجد كلمة `implements`، ولا يعلن النوع أنه يحقق واجهة، بل يرضيها ضمنيًا بمجرد امتلاكه دوالها، وتُعرَّف الواجهة عند المستهلك لا عند المنفّذ. من هذا القرار الواحد تنبثق مكتبة قياسية كاملة قابلة للتركيب: عقد `io.Reader` بدالة واحدة يوحّد الملفات والشبكة والضغط والتشفير، و`io.Writer` يوحّد وجهات الكتابة، ودالة `io.Copy` تنقل بين أي مصدر وأي وجهة دون أن تعرف أيًا منهما. ندرس هنا الرضا الضمني ومجموعات الدوال (`Method Sets`) وفرق القيمة والمؤشر، ونبني خط أنابيب قراءة وكتابة حقيقيًا، ثم نهبط إلى النوع الفارغ `any` بوصفه أداة حدود لا أسلوب تصميم، ونختم بتأكيدات الأنواع (`Type Assertions`) بصيغة `comma-ok` ومبدّل الأنواع (`Type Switch`) وفخ الواجهة العدمية المكتوبة النوع (`Typed Nil`) الذي يصيد حتى المحترفين.",
    summaryEn:
      "Interfaces are the heart of all Go design, and they differ radically from Java and C# interfaces: there is no implements keyword, a type never declares that it satisfies an interface, it satisfies it implicitly by merely having its methods, and the interface is defined at the consumer, not the implementer. From this single decision springs an entire composable standard library: the one-method io.Reader contract unifies files, network, compression, and encryption, io.Writer unifies write destinations, and io.Copy moves data between any source and any destination knowing neither. Here we study implicit satisfaction, method sets, and the value-versus-pointer distinction, build a real read-write pipeline, then descend to the empty type any as a boundary tool rather than a design style, and finish with comma-ok type assertions, type switches, and the typed-nil interface trap that catches even professionals.",
    duration: "135 دقيقة",
    source: "https://go.dev/doc/effective_go#interfaces",
    prerequisitesAr: [
      "الوحدة الأولى كاملة: الأنواع والبنى (`struct`) والدوال والمستقبِلات (`Receivers`) بقيمتها ومؤشرها، لأن مجموعة الدوال تُبنى عليها مباشرة.",
      "راحة مع المؤشرات والفرق بين `T` و`*T`؛ نصف أخطاء الواجهات الأولى سببها مستقبِل مؤشر لا تراه قيمة.",
      "لا خبرة سابقة بواجهات لغات أخرى مطلوبة، بل سنفكك عمدًا حدس `implements` إن جئت من `Java` أو `C#`.",
    ],
    prerequisitesEn: [
      "Unit 1 complete: types, structs, functions, and value versus pointer receivers, because method sets build directly on them.",
      "Comfort with pointers and the difference between T and *T; half of first interface errors come from a pointer receiver a value cannot see.",
      "No prior interface experience from other languages required; we deliberately dismantle the implements intuition if you come from Java or C#.",
    ],
    objectivesAr: [
      "شرح الرضا الضمني (`Implicit Satisfaction`) ولماذا تُعرَّف الواجهة عند المستهلك صغيرةً بدالة أو دالتين، لا عند المنفّذ كبيرةً شاملة.",
      "التنبؤ بمجموعة دوال (`Method Set`) كل من `T` و`*T` وتفسير رسالة المترجم حين لا ترضي قيمةٌ واجهةً بسبب مستقبِل مؤشر.",
      "تركيب خطوط `io.Reader` و`io.Writer` حقيقية: ملف وذاكرة وضغط وعدّ بايتات، ونقلها بـ`io.Copy` دون معرفة الأنواع الخرسانية.",
      "استخدام `any` عند الحدود فقط، واسترداد الأنواع منه بتأكيد `comma-ok` ومبدّل أنواع شامل يتعامل مع الحالة غير المتوقعة صراحة.",
      "تشخيص فخ الواجهة العدمية مكتوبة النوع (`Typed Nil`) وتجنبه بإرجاع `nil` صريح لا مؤشرًا عدميًا داخل واجهة.",
    ],
    objectivesEn: [
      "Explain implicit satisfaction and why an interface is defined at the consumer, small with one or two methods, not at the implementer, large and all-encompassing.",
      "Predict the method set of both T and *T and explain the compiler message when a value fails to satisfy an interface due to a pointer receiver.",
      "Compose real io.Reader and io.Writer pipelines: file, memory, compression, and byte counting, moving data with io.Copy without knowing concrete types.",
      "Use any only at boundaries, recovering types from it with comma-ok assertions and an exhaustive type switch that handles the unexpected case explicitly.",
      "Diagnose the typed-nil interface trap and avoid it by returning explicit nil rather than a nil pointer inside an interface.",
    ],
    explanationAr: [
      "واجهة `Go` مجموعة دوال لا أكثر: نوع يعلن «من يملك هذه الدوال يصلح لي»، وأي نوع خرساني يملكها يرضيها **ضمنيًا** دون إعلان أو وراثة أو تسجيل. هذا الانقلاب — الواجهة عند المستهلك لا عند المنفّذ — يحرر التصميم من التخطيط المسبق الشامل: تكتب دالتك محتاجةً دالة `Read` واحدة، فتعرّف واجهة من دالة واحدة في حزمتك أنت، وفجأة كل ملف ومقبس ومخزن ذاكرة في العالم يصلح لها، حتى أنواع كُتبت قبل واجهتك بعشر سنوات ولم تسمع بها. في `Java` يجب أن يعلن الصنف `implements` فيرتبط بالواجهة منذ ولادته ولا يستطيع إرضاء واجهة لم يعرفها؛ في `Go` الارتباط يحدث عند الاستخدام، فتتأخر قرارات التجريد حتى تعرف حاجتك الفعلية، وتبقى الحزم مفكوكة الارتباط لأن المستهلك لا يستورد حزمة المنفّذ أصلًا. القاعدة الذهبية للمكتبة القياسية: **كلما صغرت الواجهة قويت**، وأقوى واجهات `Go` بدالة واحدة.",
      "الدليل الحي هو حزمة `io`: عقد `io.Reader` دالة واحدة `Read(p []byte) (n int, err error)`، وعقد `io.Writer` دالة واحدة `Write`. ملف مفتوح، واتصال شبكة، ومخزن `bytes.Buffer`، وسلسلة `strings.Reader`، وقارئ مضغوط `gzip`، وقارئ مشفّر — كلها قرّاء يتبادلون المواضع. ودالة `io.Copy(dst, src)` تنسخ من أي قارئ إلى أي كاتب بمخزن مؤقت ثابت، فلا تحمل ملفًا ضخمًا في الذاكرة ولا تعرف نوعيهما. والأجمل التركيب: تلفّ قارئًا بقارئ عدّاد، وتلفّ كاتبًا بكاتب ضاغط، وتصل خط أنابيب كاملًا من قطع صغيرة كل منها واجهة بدالة. وحين تحتاج قدرة إضافية اختيارية — كالإغلاق أو البحث — لا تكبّر الواجهة الأساسية، بل تعرّف واجهة صغيرة أخرى (`io.Closer` و`io.Seeker`) وتفحص وجودها بتأكيد نوع عند الحاجة، فيبقى العقد الأساسي صغيرًا والقدرات قابلة للاكتشاف.",
      "لكن الرضا الضمني له ميكانيكا دقيقة اسمها **مجموعة الدوال** (`Method Set`): دوال المستقبِل القيمي (`func (t T) M()`) تنتمي إلى مجموعة `T` و`*T` معًا، بينما دوال مستقبِل المؤشر (`func (t *T) M()`) تنتمي إلى مجموعة `*T` فقط. السبب منطقي: قيمة مخزنة داخل واجهة ليست قابلة للعنونة دائمًا، فلا يستطيع المترجم أخذ عنوانها لاستدعاء دالة تعدّلها. عمليًا: إن كانت دوال نوعك تعدّل حالته فمستقبِلاتها مؤشرات، ويجب أن تمرر `*T` لا `T` أينما طُلبت الواجهة، ورسالة المترجم ستقولها صراحة. والقاعدة الأسلوبية: اجعل مستقبِلات النوع كلها من جنس واحد — قيمة إن كان صغيرًا غير قابل للتعديل، ومؤشرًا إن كان يعدّل أو كبيرًا أو يحمل قفلًا — لأن الخلط يربك مجموعة الدوال ويصيدك عند أول إسناد لواجهة. وتذكّر أن قيمة الواجهة داخليًا زوج: نوع خرساني وقيمة، وهذه الحقيقة تفسر كل سلوك لاحق بما فيه فخ العدم.",
      "النوع الفارغ `any` — اسم مستعار لـ`interface{}` — واجهة بلا دوال يرضيها كل شيء، وهو مخرج الطوارئ عند الحدود: طباعة `fmt.Println`، وفك ترميز `JSON` مجهول البنية، وحاويات عامة قديمة قبل العموميات. لكنه يمحو معلومات النوع، فكل استرداد منه تأكيدٌ قد يفشل وقت التشغيل، وكل استخدام له داخل منطقك الأساسي دينٌ تصميمي. الأداتان المهذبتان للاسترداد: تأكيد `comma-ok` بصيغة `v, ok := x.(string)` الذي لا ينهار أبدًا، ومبدّل الأنواع `switch v := x.(type)` الذي يفرّع على النوع الخرساني ويمنحك متغيرًا مكتوب النوع في كل فرع. والفخ الأشهر: واجهة تحمل مؤشرًا عدميًا **ليست** عدمية، لأن زوجها الداخلي فيه نوع خرساني حاضر وقيمة عدمية، فمقارنتها بـ`nil` تعطي خطأً صامتًا؛ علاجه ألا ترجع مؤشرًا عدميًا مغلّفًا في واجهة أبدًا، بل `nil` الصريح. من فهم الزوج الداخلي فهم الواجهات كلها.",
    ],
    explanationEn: [
      "A Go interface is just a set of methods: a type declaring 'whoever has these methods works for me', and any concrete type that has them satisfies it **implicitly**, with no declaration, inheritance, or registration. This inversion—the interface at the consumer, not the implementer—frees design from comprehensive up-front planning: your function needs one Read method, so you define a one-method interface in your own package, and suddenly every file, socket, and memory buffer in the world fits it, even types written ten years before your interface existed and never heard of it. In Java a class must declare implements, binding itself to the interface from birth, unable to satisfy an interface it never knew; in Go the binding happens at the use site, so abstraction decisions wait until you know your real need, and packages stay decoupled because the consumer never imports the implementer's package. The standard library's golden rule: **the bigger the interface, the weaker the abstraction**, and Go's strongest interfaces have one method.",
      "The living proof is package io: the io.Reader contract is one method, Read(p []byte) (n int, err error), and io.Writer is one Write method. An open file, a network connection, a bytes.Buffer, a strings.Reader, a gzip reader, an encrypting reader—all are interchangeable readers. And io.Copy(dst, src) copies from any reader to any writer through a fixed buffer, never loading a huge file into memory and knowing neither type. Best of all is composition: wrap a reader in a counting reader, wrap a writer in a compressing writer, and assemble a whole pipeline from small one-method pieces. When you need an extra optional capability—closing, seeking—you do not enlarge the base interface; you define another small interface (io.Closer, io.Seeker) and probe for it with a type assertion when needed, keeping the core contract small and capabilities discoverable.",
      "But implicit satisfaction has precise mechanics called the **method set**: value-receiver methods (func (t T) M()) belong to the method sets of both T and *T, while pointer-receiver methods (func (t *T) M()) belong only to *T. The reason is logical: a value stored inside an interface is not always addressable, so the compiler cannot take its address to call a mutating method. Practically: if your type's methods mutate its state, their receivers are pointers, and you must pass *T, not T, wherever the interface is required—the compiler message will say so explicitly. The style rule: make all of a type's receivers one kind—value if it is small and immutable, pointer if it mutates, is large, or holds a lock—because mixing confuses the method set and traps you at the first interface assignment. Remember an interface value is internally a pair: a concrete type and a value, and that fact explains every later behavior, including the nil trap.",
      "The empty type any—an alias for interface{}—is a methodless interface everything satisfies, and it is the emergency exit at boundaries: fmt.Println printing, decoding JSON of unknown shape, and pre-generics generic containers. But it erases type information, so every recovery from it is an assertion that can fail at runtime, and every use inside your core logic is design debt. The two polite recovery tools: the comma-ok assertion v, ok := x.(string), which never panics, and the type switch switch v := x.(type), which branches on the concrete type and gives you a typed variable in each branch. And the most famous trap: an interface holding a nil pointer is **not** nil, because its internal pair has a present concrete type and a nil value, so comparing it to nil silently yields false; the cure is never returning a nil pointer wrapped in an interface, only explicit nil. Whoever understands the internal pair understands interfaces entirely.",
    ],
    sections: [
      {
        title: {
          ar: "الرضا الضمني ومجموعة الدوال: واجهة عند المستهلك لا عند المنفّذ",
          en: "Implicit satisfaction and method sets: the interface lives at the consumer",
        },
        paragraphs: {
          ar: [
            "عرّف واجهة `Notifier` بدالة واحدة في حزمة المستهلك، ثم اكتب نوعين خرسانيين — مرسِل بريد ومرسِل رسائل نصية — دون أن يذكر أي منهما الواجهة أصلًا؛ بمجرد امتلاكهما دالة `Notify` صارا صالحين أينما طُلبت. لاحظ مستقبِل المؤشر في عدّاد الإرسال: لأنه يعدّل حالة، مجموعة دوال القيمة وحدها لا ترضي الواجهة، وتمرير `&EmailNotifier{}` هو الصواب، وتمرير القيمة خطأ ترجمة صريح يشرح نفسه. هذه هي الميكانيكا التي ستصادفها كل يوم: رسالة «does not implement» تعني غالبًا «مررت قيمة ودوالها على المؤشر».",
            "والتصميم الجيد يبدأ من حاجة المستهلك لا من قدرات المنفّذ: دالة تنبيه تحتاج `Notify` فقط، فلا تطلب واجهة فيها إعدادات وقوالب وسجلات؛ كل دالة زائدة في الواجهة تستبعد منفّذين محتملين وتثقّل بدائل الاختبار الوهمية. اكتب الواجهة حيث تُستهلك، واجعلها أصغر ما يكفي، ودع الأنواع الخرسانية حرة لا تعرف عنك شيئًا. عندها يصبح استبدال منفّذ بآخر — أو بوهمي في الاختبار — تغيير سطر واحد عند نقطة التركيب لا جراحة في النظام.",
          ],
          en: [
            "Define a one-method Notifier interface in the consumer's package, then write two concrete types—an email sender and an SMS sender—neither of which mentions the interface at all; merely by having a Notify method they become valid wherever it is required. Notice the pointer receiver on the send counter: because it mutates state, the value's method set alone does not satisfy the interface, passing &EmailNotifier{} is correct, and passing the value is an explicit compile error that explains itself. This is the mechanics you will meet daily: a 'does not implement' message usually means 'you passed a value whose methods live on the pointer'.",
            "Good design starts from the consumer's need, not the implementer's capabilities: an alerting function needs only Notify, so do not demand an interface with configuration, templates, and logs; every extra method excludes potential implementers and burdens test doubles. Write the interface where it is consumed, make it as small as suffices, and leave concrete types free, knowing nothing about you. Then swapping one implementer for another—or for a test fake—becomes a one-line change at the composition point, not surgery across the system.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import "fmt"

// معرّفة عند المستهلك: فقط ما تحتاجه شيفرة التنبيه
type Notifier interface {
	Notify(msg string) error
}
type EmailNotifier struct{ sent int }
// مستقبِل مؤشر: يعدّل الحالة، لذا *EmailNotifier وحده
// يحمل Notify في مجموعة طرقه
func (e *EmailNotifier) Notify(msg string) error {
	e.sent++
	fmt.Printf("email #%d: %s\\n", e.sent, msg)
	return nil
}
type SMSNotifier struct{ number string }
// مستقبِل قيمة: ثابت، لذا SMSNotifier و
// *SMSNotifier يستوفيان Notifier دون أن يذكره أي منهما
func (s SMSNotifier) Notify(msg string) error {
	fmt.Printf("sms to %s: %s\\n", s.number, msg)
	return nil
}
func alertAll(ns []Notifier, msg string) {
	for _, n := range ns {
		if err := n.Notify(msg); err != nil {
			fmt.Println("notify failed:", err)
		}
	}
}
func main() {
	email := &EmailNotifier{} // مؤشر: تفرضه مجموعة الطرق
	sms := SMSNotifier{number: "+201000000000"}
	alertAll([]Notifier{email, sms}, "deploy finished")
	fmt.Println("emails sent:", email.sent)
}`,
          explanation: {
            ar: "لا نوع يعلن إرضاءه الواجهة؛ الرضا يحدث عند الإسناد، ومستقبِل المؤشر يفرض تمرير المؤشر بينما مستقبِل القيمة يقبل الاثنين.",
            en: "No type declares that it satisfies the interface; satisfaction happens at assignment, and the pointer receiver forces passing the pointer while the value receiver accepts both.",
          },
          expectedOutput:
            "email #1: deploy finished, then sms to +201000000000: deploy finished, then emails sent: 1.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: اقبل واجهات وأرجع أنواعًا خرسانية",
            en: "Note: accept interfaces, return concrete types",
          },
          body: {
            ar: "حكمة `Go` الشهيرة: دوالك تقبل واجهات صغيرة لتصلح لأكبر عدد من المنفّذين، وترجع أنواعًا خرسانية ليحتفظ المستدعي بكل القدرات ويقرر هو التجريد الذي يحتاجه. إرجاع واجهة مبكرًا يحبس المستدعي في عقدك الضيق بلا مقابل.",
            en: "The famous Go wisdom: your functions accept small interfaces to fit the most implementers, and return concrete types so the caller keeps every capability and chooses the abstraction it needs. Returning an interface early imprisons the caller in your narrow contract for no gain.",
          },
        },
      },
      {
        title: {
          ar: "خط أنابيب `io`: قراءة وضغط وعدّ ونسخ دون معرفة الأنواع",
          en: "The io pipeline: reading, compressing, counting, and copying without knowing types",
        },
        paragraphs: {
          ar: [
            "هنا تتجلى قوة العقدين الصغيرين: مصدر نصي في الذاكرة يمر عبر قارئ عدّاد يلفّه، ثم يُنسخ بـ`io.Copy` إلى كاتب `gzip` يلفّ مخزن ذاكرة، فتخرج بايتات مضغوطة وعدد بايتات مقروءة، دون أن تعرف أي قطعة نوع جارتها. العدّاد نفسه درس تصميم: بنية تحمل `io.Reader` مضمّنًا وتعيد تعريف `Read` لتعدّ ثم تفوّض، وهو نمط التغليف (`Decorator`) الذي تبنى به مكتبة `io` كلها. استبدل المصدر بملف أو اتصال شبكة وخط الأنابيب لا يتغير سطرًا؛ هذه قابلية التركيب التي وعدت بها الواجهات الصغيرة.",
            "انتبه لعقد `Read` الدقيق: قد يرجع بايتات وخطأ `io.EOF` في الاستدعاء نفسه، وقد يرجع أقل مما طلبت دون أن يكون ذلك نهاية، فلا تكتب حلقات قراءة يدوية إلا مضطرًا؛ أدوات مثل `io.Copy` و`io.ReadAll` و`bufio` تطبق العقد صحيحًا عنك. وانتبه لإغلاق كاتب `gzip` قبل قراءة المخزن، لأن الضاغط يحتفظ بذيل بيانات لا يُكتب إلا عند الإغلاق — خطأ كلاسيكي ينتج ملفات مضغوطة مقطوعة. الجدول التالي يلخص قرارات الواجهات اليومية ومتى تختار كل أداة.",
          ],
          en: [
            "Here the two small contracts show their power: an in-memory text source passes through a wrapping counting reader, then io.Copy streams it into a gzip writer wrapping a memory buffer, producing compressed bytes and a read-byte count, with no piece knowing its neighbor's type. The counter itself is a design lesson: a struct embedding an io.Reader and redefining Read to count then delegate—the decorator pattern the whole io library is built from. Swap the source for a file or a network connection and the pipeline does not change a line; this is the composability small interfaces promised.",
            "Mind the precise Read contract: it may return bytes and io.EOF in the same call, and may return fewer bytes than requested without that meaning the end, so do not hand-write read loops unless forced; tools like io.Copy, io.ReadAll, and bufio implement the contract correctly for you. And close the gzip writer before reading the buffer, because the compressor holds a data tail written only on close—a classic mistake producing truncated compressed files. The table below summarizes daily interface decisions and when to choose each tool.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"bytes"
	"compress/gzip"
	"fmt"
	"io"
	"strings"
)

// CountingReader يزيّن أي io.Reader: يعدّ ثم يفوّض
type CountingReader struct {
	r io.Reader
	n int64
}
func (c *CountingReader) Read(p []byte) (int, error) {
	n, err := c.r.Read(p)
	c.n += int64(n)
	return n, err
}
func main() {
	src := strings.NewReader(strings.Repeat("sanad academy ", 100))
	counted := &CountingReader{r: src}
	var buf bytes.Buffer
	gz := gzip.NewWriter(&buf) // كاتب يغلّف كاتبًا
	// io.Copy لا يعرف نوع المصدر ولا الوجهة
	written, err := io.Copy(gz, counted)
	if err != nil {
		panic(err)
	}
	if err := gz.Close(); err != nil { // تفريغ ذيل gzip
		panic(err)
	}
	fmt.Printf("read=%d copied=%d compressed=%d\\n",
		counted.n, written, buf.Len())
	// والعودة: فك الضغط عبر العقد الصغير نفسه
	zr, err := gzip.NewReader(&buf)
	if err != nil {
		panic(err)
	}
	plain, err := io.ReadAll(zr)
	if err != nil {
		panic(err)
	}
	fmt.Printf("round-trip bytes=%d ok=%v\\n",
		len(plain), int64(len(plain)) == counted.n)
}`,
          explanation: {
            ar: "كل قطعة تلفّ جارتها بعقد دالة واحدة: عدّاد حول مصدر، وضاغط حول مخزن، ونسخ أعمى عن الأنواع، وإغلاق واجب قبل قراءة الناتج المضغوط.",
            en: "Each piece wraps its neighbor through a one-method contract: a counter around a source, a compressor around a buffer, type-blind copying, and a mandatory close before reading compressed output.",
          },
          expectedOutput:
            "read=1400 copied=1400 compressed=50\nround-trip bytes=1400 ok=true",
        },
        table: {
          title: {
            ar: "جدول قرار: أدوات الواجهات ومتى تختار كلًا منها",
            en: "Decision table: interface tools and when to choose each",
          },
          headers: {
            ar: ["الموقف", "الأداة", "لماذا", "احذر"],
            en: ["Situation", "Tool", "Why", "Watch out"],
          },
          rows: [
            {
              cellsAr: [
                "دالة تحتاج قدرة واحدة من منفّذين كثيرين",
                "واجهة صغيرة عند المستهلك",
                "أكبر عدد من المنفّذين وبدائل اختبار سهلة",
                "تضخيم الواجهة بقدرات لا تحتاجها الدالة",
              ],
              cellsEn: [
                "A function needs one capability from many implementers",
                "Small interface at the consumer",
                "Most implementers fit; test doubles stay easy",
                "Bloating the interface with unneeded capabilities",
              ],
            },
            {
              cellsAr: [
                "نقل بيانات بين مصدر ووجهة مجهولين",
                "`io.Copy` فوق `Reader` و`Writer`",
                "بث بمخزن ثابت بلا تحميل كامل في الذاكرة",
                "نسيان إغلاق الكاتب المغلف كالضاغط قبل القراءة",
              ],
              cellsEn: [
                "Moving data between unknown source and destination",
                "io.Copy over Reader and Writer",
                "Streams through a fixed buffer, no full load",
                "Forgetting to close a wrapping writer like gzip",
              ],
            },
            {
              cellsAr: [
                "قدرة اختيارية كالإغلاق أو البحث",
                "واجهة صغيرة إضافية وتأكيد نوع",
                "العقد الأساسي يبقى صغيرًا والقدرة تُكتشف",
                "فرض القدرة على كل المنفّذين في الواجهة الأساسية",
              ],
              cellsEn: [
                "Optional capability such as close or seek",
                "Extra small interface plus type assertion",
                "Core contract stays small; capability is probed",
                "Forcing the capability on every implementer",
              ],
            },
            {
              cellsAr: [
                "بيانات مجهولة النوع عند حد خارجي",
                "`any` مع تأكيد `comma-ok` أو مبدّل أنواع",
                "مرونة عند الحدود كـ`JSON` والطباعة",
                "تسرّب `any` إلى منطقك الأساسي فيضيع فحص الأنواع",
              ],
              cellsEn: [
                "Unknown-typed data at an external boundary",
                "any with comma-ok assertion or type switch",
                "Flexibility at boundaries like JSON and printing",
                "Letting any leak into core logic, losing type checks",
              ],
            },
            {
              cellsAr: [
                "إرجاع «لا شيء» من دالة ترجع واجهة",
                "`return nil` صريح",
                "الواجهة العدمية الحقيقية زوجها فارغ تمامًا",
                "إرجاع مؤشر عدمي مغلّف فيبدو غير عدمي للمستدعي",
              ],
              cellsEn: [
                "Returning 'nothing' from an interface-returning function",
                "Explicit return nil",
                "A truly nil interface has a completely empty pair",
                "Returning a wrapped nil pointer that looks non-nil",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تكتب حلقة `Read` يدوية إلا مضطرًا",
            en: "Warning: do not hand-write a Read loop unless forced",
          },
          body: {
            ar: "عقد `Read` يسمح ببايتات مع `EOF` في استدعاء واحد وبقراءات قصيرة بلا نهاية؛ الحلقات اليدوية تنسى حالة فتقطع البيانات أو تدور بلا نهاية. استخدم `io.Copy` و`io.ReadAll` و`bufio.Scanner` فهي تطبق العقد عنك مختبرةً منذ عقود.",
            en: "The Read contract allows bytes together with EOF in one call and short reads that are not the end; hand-written loops forget a case and truncate data or spin forever. Use io.Copy, io.ReadAll, and bufio.Scanner—they implement the contract for you, battle-tested for decades.",
          },
        },
      },
      {
        title: {
          ar: "`any` وتأكيدات الأنواع ومبدّل الأنواع وفخ العدم المكتوب النوع",
          en: "any, type assertions, type switches, and the typed-nil trap",
        },
        paragraphs: {
          ar: [
            "حين تصل بيانات مجهولة النوع — قيم `JSON` مفكوكة، وسائط طباعة، إعدادات مرنة — تستقبلها في `any` ثم تسترد أنواعها بأدب: تأكيد `comma-ok` حين تتوقع نوعًا واحدًا، ومبدّل أنواع حين تتوقع عائلة أنواع، مع فرع `default` صريح يرفض أو يسجّل ما لم تتوقعه بدل ابتلاعه صامتًا. في كل فرع من مبدّل الأنواع يكون المتغير مكتوب النوع جاهزًا للاستخدام المباشر، وهي الصيغة التي ستراها في كل مكتبة تتعامل مع حدود مرنة. أما التأكيد المباشر بلا `ok` فينهار (`panic`) عند أول نوع غير متوقع، فلا يستخدم إلا حيث النوع مضمون ببنية برنامجك لا ببيانات خارجية.",
            "والفخ الذي يختم الدرس: دالة ترجع واجهة `error` وتعيد فيها مؤشر خطأ عدميًا مغلّفًا، فيجد المستدعي `err != nil` رغم عدم حدوث خطأ، لأن الواجهة تحمل نوعًا خرسانيًا حاضرًا وقيمة عدمية. العلاج انضباط بسيط: مسار النجاح يرجع `nil` الصريح دائمًا، ولا يمر المؤشر العدمي عبر واجهة أبدًا. وإن اضطررت لفحص واجهة مشبوهة، فتأكيد النوع ثم فحص المؤشر نفسه يكشف الحقيقة. احفظ صورة الزوج الداخلي — نوع وقيمة — وستتنبأ بسلوك كل واجهة تقابلها، من المقارنة إلى العدم إلى التأكيد.",
          ],
          en: [
            "When unknown-typed data arrives—decoded JSON values, print arguments, flexible configuration—you receive it in any and then recover its types politely: a comma-ok assertion when you expect one type, a type switch when you expect a family, with an explicit default branch that rejects or logs the unexpected instead of swallowing it silently. In each type-switch branch the variable is already typed and ready for direct use, the form you will see in every library handling flexible boundaries. A bare assertion without ok panics on the first unexpected type, so use it only where the type is guaranteed by your program's structure, not by external data.",
            "And the trap that closes the lesson: a function returning an error interface returns a wrapped nil error pointer, and the caller finds err != nil despite no error occurring, because the interface carries a present concrete type with a nil value. The cure is simple discipline: the success path always returns explicit nil, and a nil pointer never travels through an interface. If you must inspect a suspicious interface, a type assertion followed by checking the pointer itself reveals the truth. Keep the internal-pair picture—type and value—and you will predict the behavior of every interface you meet, from comparison to nil to assertion.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import "fmt"

func describe(v any) string {
	switch x := v.(type) {
	case nil:
		return "nil value"
	case string:
		return fmt.Sprintf("string of %d bytes: %q", len(x), x)
	case int:
		return fmt.Sprintf("int doubled: %d", x*2)
	case []string:
		return fmt.Sprintf("string slice of %d items", len(x))
	default:
		// لا تبتلع غير المتوقع بصمت أبدًا
		return fmt.Sprintf("unexpected type %T", v)
	}
}
type MyError struct{ msg string }
func (e *MyError) Error() string { return e.msg }
// خطأ: يعيد nil منمّطًا مغلّفًا في واجهة الخطأ
func buggy(ok bool) error {
	var e *MyError
	if !ok {
		e = &MyError{msg: "failed"}
	}
	return e // الواجهة تحمل (*MyError, nil): ليست nil!
}
// الإصلاح: مسار النجاح يعيد nil صراحة
func fixed(ok bool) error {
	if !ok {
		return &MyError{msg: "failed"}
	}
	return nil
}
func main() {
	values := []any{"sanad", 21, []string{"go", "interfaces"}, nil, 3.5}
	for _, v := range values {
		fmt.Println(describe(v))
	}
	// تأكيد comma-ok لا يسبب panic أبدًا
	if s, ok := values[0].(string); ok {
		fmt.Println("asserted string:", s)
	}
	fmt.Println("buggy err == nil?", buggy(true) == nil) // false!
	fmt.Println("fixed err == nil?", fixed(true) == nil) // true
	fmt.Println("fixed failure:", fixed(false))
}`,
          explanation: {
            ar: "مبدّل الأنواع يمنح متغيرًا مكتوب النوع في كل فرع وفرعًا افتراضيًا صريحًا، والمقارنة الأخيرة تثبت فخ العدم المكتوب النوع وعلاجه بـ`nil` الصريح.",
            en: "The type switch gives a typed variable in each branch plus an explicit default, and the final comparison proves the typed-nil trap and its explicit-nil cure.",
          },
          expectedOutput:
            "string of 5 bytes, int doubled: 42, string slice of 2 items, nil value, unexpected type float64, asserted string: sanad, buggy err == nil? false, fixed err == nil? true, fixed failure: failed.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني: التأكيد المباشر على بيانات خارجية انهيار قابل للاستغلال",
            en: "Security note: bare assertions on external data are an exploitable crash",
          },
          body: {
            ar: "قيمة `JSON` يتحكم بها مهاجم قد تأتي رقمًا حيث توقعت سلسلة؛ تأكيد بلا `comma-ok` يحوّلها إلى `panic` يوقف معالج الطلب أو العملية كلها. عند كل حد خارجي استخدم `comma-ok` أو مبدّل أنواع بفرع افتراضي يرفض، ولا تثق بنوع لم تتحقق منه.",
            en: "An attacker-controlled JSON value may arrive as a number where you expected a string; a bare assertion turns it into a panic that kills the request handler or the whole process. At every external boundary use comma-ok or a type switch with a rejecting default, and never trust a type you have not checked.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: واجهة كبيرة عند المنفّذ على طريقة `Java`",
          en: "Pitfall: a large interface at the implementer, Java-style",
        },
        body: {
          ar: "واجهة بعشر دوال تعرّفها حزمة المنفّذ وتفرضها على المستهلكين تستبعد بدائل وتثقّل الوهميات في الاختبار وتربط الحزم ببعضها. اعكس الاتجاه: واجهة صغيرة عند كل مستهلك بقدر حاجته فقط، وسيتكرر تعريف صغير أحيانًا وهو ثمن رخيص مقابل فك الارتباط.",
          en: "A ten-method interface defined by the implementer's package and imposed on consumers excludes alternatives, burdens test fakes, and couples packages together. Reverse the direction: a small interface at each consumer sized to its need; an occasional repeated small definition is a cheap price for decoupling.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: تمرير قيمة دوالها على المؤشر ثم لوم الواجهة",
          en: "Pitfall: passing a value whose methods live on the pointer, then blaming the interface",
        },
        body: {
          ar: "رسالة «does not implement ... (method has pointer receiver)» تعني أن مجموعة دوال القيمة ناقصة؛ مرّر `&T{}`. ولا تصلحها بتغيير المستقبِلات إلى قيم إن كانت الدوال تعدّل حالة، فستعمل الواجهة وتضيع التعديلات على نسخ صامتة.",
          en: "The message 'does not implement ... (method has pointer receiver)' means the value's method set is incomplete; pass &T{}. Do not fix it by switching receivers to values if the methods mutate state—the interface will work and mutations will silently land on copies.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: ابتلاع الأنواع غير المتوقعة في فرع افتراضي صامت",
          en: "Security pitfall: swallowing unexpected types in a silent default branch",
        },
        body: {
          ar: "مبدّل أنواع بلا `default` أو بفرع يتجاهل، يمرّر بيانات مهاجم مشوّهة النوع إلى منطقك كأنها سليمة أو يتخطى فحوصًا كاملة. اجعل الافتراضي يرفض ويسجّل النوع الفعلي، فالحدود المرنة بلا رفض صريح باب مفتوح.",
          en: "A type switch with no default, or one that ignores, passes an attacker's malformed-typed data into your logic as if valid or skips whole checks. Make the default reject and log the actual type; a flexible boundary without explicit rejection is an open door.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: كاتب عدّاد وكاتب محوّل يركّبان فوق أي وجهة",
          en: "Exercise 1: a counting writer and a transforming writer composing over any destination",
        },
        prompt: {
          ar: "اكتب نوعين يلفّان `io.Writer`: عدّاد بايتات وكلمات، ومحوّل يحوّل النص إلى أحرف كبيرة قبل الكتابة. ركّبهما فوق `bytes.Buffer` واكتب جملتين عبر `io.WriteString`، ثم أثبت أن التركيب يعمل بالترتيب نفسه فوق `os.Stdout` دون تغيير سطر في النوعين.",
          en: "Write two types wrapping io.Writer: a byte-and-word counter, and a transformer that uppercases text before writing. Compose them over a bytes.Buffer, write two sentences via io.WriteString, then prove the same composition works over os.Stdout without changing a line in either type.",
        },
        requirements: {
          ar: [
            "العدّاد مستقبِلاته مؤشرات لأنه يعدّل عدّاداته، ويعيد عدد البايتات الأصلي وخطأ الوجهة كما هما.",
            "المحوّل يكتب النسخة المحوّلة لكنه يرجع طول الإدخال الأصلي احترامًا لعقد `Writer` حتى لا يكسر `io.Copy`.",
            "التركيب بترتيبين مختلفين مع شرح أيهما يعدّ قبل التحويل وأيهما بعده، وخرج يثبت الأعداد.",
          ],
          en: [
            "The counter uses pointer receivers because it mutates its counts, and returns the original byte count and the destination's error unchanged.",
            "The transformer writes the transformed copy but returns the original input length, respecting the Writer contract so io.Copy does not break.",
            "Compose in both orders, explaining which counts before transformation and which after, with output proving the counts.",
          ],
        },
        hint: {
          ar: "عقد `Write` يلزمك بإرجاع عدد بايتات الإدخال المستهلكة لا المكتوبة فعليًا بعد التحويل؛ إرجاع طول مختلف يجعل `io.Copy` يظن الكتابة قصيرة ويرجع خطأ.",
          en: "The Write contract obliges you to return input bytes consumed, not bytes actually written after transformation; returning a different length makes io.Copy think the write was short and error out.",
        },
        solution: {
          language: "go",
          code: `type CountingWriter struct {
	w     io.Writer
	Bytes int
	Words int
}
func (c *CountingWriter) Write(p []byte) (int, error) {
	n, err := c.w.Write(p)
	c.Bytes += n
	c.Words += len(strings.Fields(string(p[:n])))
	return n, err
}
type UpperWriter struct{ w io.Writer }
func (u UpperWriter) Write(p []byte) (int, error) {
	if _, err := io.WriteString(u.w, strings.ToUpper(string(p))); err != nil {
		return 0, err
	}
	return len(p), nil // مدخل تقرير مستهلك، بحسب عقد
}
func main() {
	var buf bytes.Buffer
	counter := &CountingWriter{w: &buf}
	upper := UpperWriter{w: counter}
	io.WriteString(upper, "sanad academy teaches go. ")
	io.WriteString(upper, "interfaces compose.")
	fmt.Println("buffer:", buf.String())
	fmt.Printf("bytes=%d words=%d\\n", counter.Bytes, counter.Words)
	// نفس تركيب، وجهة مختلفة: صفر تغييرات.
	stdoutCounter := &CountingWriter{w: os.Stdout}
	io.WriteString(UpperWriter{w: stdoutCounter}, "to stdout too\\n")
	fmt.Printf("stdout bytes=%d words=%d\\n",
		stdoutCounter.Bytes, stdoutCounter.Words)
}`,
          explanation: {
            ar: "كل نوع يعرف عقد `Writer` فقط، فتبديل الوجهة من مخزن إلى مخرجات قياسية لا يلمس أيًا منهما، وإرجاع طول الإدخال يحفظ عقد النسخ سليمًا.",
            en: "Each type knows only the Writer contract, so swapping the destination from buffer to standard output touches neither, and returning the input length keeps the copying contract intact.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: فك ترميز إعدادات مرنة بمبدّل أنواع صارم",
          en: "Exercise 2: decode flexible configuration with a strict type switch",
        },
        prompt: {
          ar: "تصلك إعدادات كـ`map[string]any` من `JSON` مفكوك: منفذ قد يكون `float64`، واسم مضيف سلسلة، ووسوم قائمة واجهات. اكتب دالة تحوّلها إلى بنية مكتوبة النوع `Config`، ترفض أي نوع غير متوقع بخطأ يسمّي المفتاح والنوع الفعلي، وتعامل غياب المفتاح بقيم افتراضية موثقة.",
          en: "Configuration arrives as map[string]any from decoded JSON: a port that may be float64, a host string, and tags as a list of interfaces. Write a function converting it to a typed Config struct, rejecting any unexpected type with an error naming the key and actual type, and handling missing keys with افتراضيات موثقة.",
        },
        requirements: {
          ar: [
            "المنفذ يقبل `float64` الصحيح القيمة ضمن المدى 1-65535 ويرفض الكسور والخارج عن المدى.",
            "الوسوم تقبل `[]any` كل عناصره سلاسل، وأي عنصر غير سلسلة خطأ يسمّي موضعه.",
            "لا تأكيد مباشر واحد؛ كل الاسترداد بـ`comma-ok` أو مبدّل أنواع بفرع افتراضي رافض.",
          ],
          en: [
            "The port accepts an integral float64 within 1-65535 and rejects fractions and out-of-range values.",
            "Tags accept []any whose elements are all strings; any non-string element is an error naming its position.",
            "Not one bare assertion; all recovery via comma-ok or a type switch with a rejecting default.",
          ],
        },
        hint: {
          ar: "أرقام `JSON` المفكوكة في `any` تأتي `float64` دائمًا؛ تحقق من صحّتها بـ`f == float64(int(f))` قبل التحويل حتى لا تقصّ كسرًا صامتًا.",
          en: "Decoded JSON numbers in any always arrive as float64; verify integrality with f == float64(int(f)) before converting so you never silently truncate a fraction.",
        },
        solution: {
          language: "go",
          code: `type Config struct {
	Host string
	Port int
	Tags []string
}
func parseConfig(m map[string]any) (Config, error) {
	cfg := Config{Host: "localhost", Port: 8080} // افتراضيات موثقة
	for key, v := range m {
		switch key {
		case "host":
			s, ok := v.(string)
			if !ok || s == "" {
				return cfg, fmt.Errorf("host: want non-empty string, got %T", v)
			}
			cfg.Host = s
		case "port":
			f, ok := v.(float64)
			if !ok || f != float64(int(f)) || f < 1 || f > 65535 {
				return cfg, fmt.Errorf("port: want integer 1-65535, got %v (%T)", v, v)
			}
			cfg.Port = int(f)
		case "tags":
			list, ok := v.([]any)
			if !ok {
				return cfg, fmt.Errorf("tags: want list, got %T", v)
			}
			for i, item := range list {
				s, ok := item.(string)
				if !ok {
					return cfg, fmt.Errorf("tags[%d]: want string, got %T", i, item)
				}
				cfg.Tags = append(cfg.Tags, s)
			}
		default:
			return cfg, fmt.Errorf("unknown config key %q", key)
		}
	}
	return cfg, nil
}
func main() {
	good := map[string]any{
		"host": "api.sanad.example",
		"port": float64(9090),
		"tags": []any{"go", "backend"},
	}
	cfg, err := parseConfig(good)
	fmt.Println(cfg, err)
	bad := map[string]any{"port": "9090"} // سلسلة، لا رقم
	_, err = parseConfig(bad)
	fmt.Println("rejected:", err)
	empty, err := parseConfig(map[string]any{})
	fmt.Println("defaults:", empty, err)
}`,
          explanation: {
            ar: "الحد المرن `any` يُحسم مرة واحدة عند الباب إلى بنية مكتوبة النوع، وكل نوع مشوّه يُرفض برسالة تسمّي المفتاح والنوع بدل انهيار أو ابتلاع صامت.",
            en: "The flexible any boundary is settled once at the door into a typed struct, and every malformed type is rejected with a message naming key and type instead of a panic or silent swallow.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الواجهة في `Go` تُرضى ضمنيًا وتُعرَّف عند المستهلك صغيرة؛ كلما صغرت قويت، وأقواها بدالة واحدة كـ`io.Reader`.",
      "مجموعة دوال `T` تحمل مستقبِلات القيمة فقط، ومجموعة `*T` تحمل الجميع؛ مرّر المؤشر حين تعدّل الدوال حالة.",
      "عقدا `io.Reader` و`io.Writer` يجعلان الملفات والشبكة والضغط والذاكرة قطعًا قابلة للتركيب والتبديل عبر `io.Copy`.",
      "`any` أداة حدود لا أسلوب تصميم؛ استرد أنواعه بـ`comma-ok` ومبدّل أنواع بفرع افتراضي رافض، ولا تأكيد مباشر على بيانات خارجية.",
      "قيمة الواجهة زوج نوع وقيمة؛ مؤشر عدمي داخلها ليس عدميًا، فأرجع `nil` الصريح في مسار النجاح دائمًا.",
    ],
    takeawaysEn: [
      "A Go interface is satisfied implicitly and defined small at the consumer; the smaller it is, the stronger, and the strongest have one method like io.Reader.",
      "The method set of T holds value receivers only, that of *T holds all; pass the pointer when methods mutate state.",
      "The io.Reader and io.Writer contracts make files, network, compression, and memory composable, interchangeable pieces via io.Copy.",
      "any is a boundary tool, not a design style; recover its types with comma-ok and a type switch with a rejecting default, never bare assertions on external data.",
      "An interface value is a type-and-value pair; a nil pointer inside it is not nil, so always return explicit nil on the success path.",
    ],
    glossary: [
      {
        term: "Implicit Satisfaction",
        definition: {
          ar: "إرضاء نوع خرساني لواجهة بمجرد امتلاكه دوالها، دون إعلان `implements` أو ارتباط مسبق بين الحزم.",
          en: "A concrete type satisfying an interface merely by having its methods, with no implements declaration or prior coupling between packages.",
        },
      },
      {
        term: "Method Set",
        definition: {
          ar: "مجموعة الدوال المتاحة على نوع: مستقبِلات القيمة لـ`T` و`*T`، ومستقبِلات المؤشر لـ`*T` وحده، وهي ما يحدد إرضاء الواجهات.",
          en: "The methods available on a type: value receivers for both T and *T, pointer receivers for *T alone, determining interface satisfaction.",
        },
      },
      {
        term: "io.Reader / io.Writer",
        definition: {
          ar: "عقدا دالة واحدة للقراءة والكتابة يوحّدان الملفات والشبكة والضغط والذاكرة في قطع قابلة للتركيب والنسخ بينها.",
          en: "One-method read and write contracts unifying files, network, compression, and memory into composable pieces copyable between each other.",
        },
      },
      {
        term: "Type Assertion / Type Switch",
        definition: {
          ar: "استرداد النوع الخرساني من قيمة واجهة: تأكيد `comma-ok` لنوع واحد متوقع، ومبدّل أنواع لعائلة أنواع بفرع لكل منها.",
          en: "Recovering the concrete type from an interface value: a comma-ok assertion for one expected type, a type switch for a family with a branch each.",
        },
      },
      {
        term: "Typed Nil",
        definition: {
          ar: "واجهة تحمل نوعًا خرسانيًا حاضرًا وقيمة عدمية، فلا تساوي `nil` رغم فراغ قيمتها؛ فخ إرجاع المؤشرات العدمية مغلّفة.",
          en: "An interface carrying a present concrete type with a nil value, so it does not equal nil despite its empty value; the wrapped-nil-pointer trap.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// go-interfaces-demo.js
// يحاكي تحقيقًا ضمنيًا وخطوط io وnil مكتوب النوع.
// مستهلك يعرّف ما يحتاجه؛ منفذون أبدًا يعلنونه.
function alertAll(notifiers, msg) {
  for (const n of notifiers) {
    if (typeof n.notify !== "function") throw new Error("missing notify");
    n.notify(msg);
  }
}
const email = { sent: 0, notify(m) { this.sent++; console.log("email #" + this.sent + ": " + m); } };
const sms = { number: "+201000000000", notify(m) { console.log("sms to " + this.number + ": " + m); } };
alertAll([email, sms], "deploy finished");
console.log("emails sent:", email.sent);
// خط io: قارئ عدّاد -> نسخ -> كاتب ضاغط.
function countingReader(text) {
  return { text: text, pos: 0, n: 0,
    read(size) {
      const chunk = this.text.slice(this.pos, this.pos + size);
      this.pos += chunk.length;
      this.n += chunk.length;
      return chunk;
    } };
}
const src = countingReader("sanad academy ".repeat(100));
let compressed = 0, chunk = src.read(64);
while (chunk.length > 0) {
  compressed += Math.ceil(chunk.length / 20); // تظاهر بنسبة gzip
  chunk = src.read(64);
}
console.log("read=" + src.n + " compressed~=" + compressed);
// مفتاح نوع على any، بافتراضي رافض.
function describe(v) {
  if (v === null) return "nil value";
  if (typeof v === "string") return "string of " + v.length + " bytes";
  if (typeof v === "number" && Number.isInteger(v)) return "int doubled: " + v * 2;
  if (Array.isArray(v)) return "slice of " + v.length + " items";
  return "unexpected type " + typeof v;
}
for (const v of ["sanad", 21, ["go", "interfaces"], null, 3.5]) console.log(describe(v));
// nil مكتوب النوع: زوج واجهة (نوع، قيمة) ليس فارغًا.
const buggy = { type: "*MyError", value: null };
const fixed = null;
console.log("buggy err == nil?", buggy === null);
console.log("fixed err == nil?", fixed === null);`,
    quiz: [
      {
        questionAr:
          "دالة تحتاج فقط إغلاق مورد بعد الانتهاء، وزميلك يقترح قبول واجهة كبيرة فيها القراءة والكتابة والبحث والإغلاق «للمستقبل». ما الرد الأصح بمنطق `Go`؟",
        questionEn:
          "A function only needs to close a resource when done, and a colleague proposes accepting a large interface with read, write, seek, and close 'for the future'. What is the soundest Go response?",
        optionsAr: [
          "قبول الاقتراح؛ الواجهات الكبيرة توثّق القدرات وتمنع إعادة التصميم لاحقًا",
          "قبول `io.Closer` فقط؛ واجهة صغيرة عند المستهلك تقبل منفّذين أكثر وبدائل اختبار أبسط، وتكبر عند حاجة حقيقية لا متخيلة",
          "قبول النوع الخرساني `*os.File` مباشرة؛ الواجهات تعقيد بلا مقابل",
          "قبول `any` وفحص القدرات وقت التشغيل؛ أقصى مرونة ممكنة",
        ],
        optionsEn: [
          "Accept the proposal; large interfaces document capabilities and prevent later redesign",
          "Accept io.Closer only; a small consumer-side interface admits more implementers and simpler test doubles, and grows on real need, not imagined need",
          "Accept the concrete *os.File directly; interfaces are complexity without payoff",
          "Accept any and probe capabilities at runtime; maximum possible flexibility",
        ],
        answer: 1,
        explanationAr:
          "كل دالة زائدة في الواجهة تستبعد منفّذين وتثقّل الاختبار؛ الحاجة الفعلية دالة واحدة فالواجهة دالة واحدة، والتوسع لاحقًا عند المستهلك رخيص.",
        explanationEn:
          "Every extra interface method excludes implementers and burdens testing; the real need is one method so the interface is one method, and widening later at the consumer is cheap.",
      },
      {
        questionAr:
          "نوع `Counter` دواله بمستقبِلات مؤشر لأنه يعدّ، وتمرر `Counter{}` قيمةً إلى دالة تطلب واجهة `Incrementer` فيرفض المترجم. ما السبب والعلاج؟",
        questionEn:
          "A Counter type has pointer-receiver methods because it counts, and you pass a Counter{} value to a function requiring an Incrementer interface; the compiler refuses. What is the cause and cure?",
        optionsAr: [
          "مجموعة دوال القيمة لا تضم مستقبِلات المؤشر؛ مرّر `&Counter{}` ليكتمل الرضا",
          "الواجهة يجب أن تُعرَّف في حزمة النوع نفسه حتى يراها المترجم",
          "غيّر المستقبِلات إلى قيم؛ العدّ سيعمل لأن الواجهة تحتفظ بالنسخة",
          "أضف إعلان إرضاء صريحًا في النوع كما في `Java`",
        ],
        optionsEn: [
          "The value's method set excludes pointer receivers; pass &Counter{} to complete satisfaction",
          "The interface must be defined in the type's own package for the compiler to see it",
          "Change receivers to values; counting will work because the interface keeps the copy",
          "Add an explicit satisfaction declaration in the type, as in Java",
        ],
        answer: 0,
        explanationAr:
          "قيمة داخل واجهة ليست قابلة للعنونة دائمًا فلا تنادي دوال تعدّلها؛ المؤشر وحده مجموعته كاملة، وتغيير المستقبِلات لقيم يضيّع العدّ على نسخ.",
        explanationEn:
          "A value inside an interface is not always addressable, so it cannot call mutating methods; only the pointer's set is complete, and value receivers would lose counts on copies.",
      },
      {
        questionAr:
          "خدمة تنزّل ملفًا من الشبكة وتخزنه مضغوطًا، والتنفيذ الحالي يقرأ الاستجابة كلها في الذاكرة ثم يضغطها فينهار مع الملفات الكبيرة. ما إعادة التصميم الصحيحة؟",
        questionEn:
          "A service downloads a file from the network and stores it compressed; the current implementation reads the whole response into memory then compresses it, collapsing on large files. What is the correct redesign?",
        optionsAr: [
          "زيادة ذاكرة الخادم وتقسيم الملفات الكبيرة يدويًا قبل التنزيل",
          "قراءة الاستجابة في شرائح كبيرة متزايدة الحجم حتى تنتهي",
          "بث مباشر: `io.Copy` من جسم الاستجابة (`io.Reader`) إلى كاتب `gzip` فوق الملف، بمخزن ثابت مهما كبر الملف، مع إغلاق الضاغط قبل إنهاء الملف",
          "حفظ الملف خامًا أولًا ثم ضغطه في خطوة ثانية من القرص إلى القرص",
        ],
        optionsEn: [
          "Increase server memory and split large files manually before download",
          "Read the response in ever-larger chunks until it ends",
          "Stream directly: io.Copy from the response body (io.Reader) into a gzip writer over the file, with a fixed buffer however large the file, closing the compressor before finishing the file",
          "Save the file raw first, then compress it in a second disk-to-disk step",
        ],
        answer: 2,
        explanationAr:
          "عقدا القراءة والكتابة صُمما للبث: ذاكرة ثابتة، ولا ملف وسيط، وإغلاق الضاغط يكتب ذيله فلا يخرج أرشيف مقطوع.",
        explanationEn:
          "The read and write contracts were designed for streaming: constant memory, no intermediate file, and closing the compressor writes its tail so no truncated archive emerges.",
      },
      {
        questionAr:
          "دالة ترجع `error`، وفي مسار النجاح ترجع متغيرًا من نوع `*MyError` قيمته `nil`، فيشتكي المستدعي أن `err != nil` دائمًا رغم نجاح العمل. ما التفسير والعلاج؟",
        questionEn:
          "A function returns error, and on the success path returns a *MyError variable whose value is nil; the caller complains err != nil always despite success. What is the explanation and cure?",
        optionsAr: [
          "المقارنة مع `nil` غير موثوقة في `Go`؛ قارن بسلسلة الخطأ الفارغة بدلًا منها",
          "نوع الخطأ يجب أن يكون قيمة لا مؤشرًا حتى تعمل المقارنة",
          "المستدعي مخطئ؛ يجب أن يفحص `err.Error()` قبل الحكم",
          "الواجهة تحمل زوجًا فيه نوع خرساني حاضر وقيمة عدمية فليست عدمية؛ العلاج إرجاع `nil` الصريح في مسار النجاح",
        ],
        optionsEn: [
          "Comparison with nil is unreliable in Go; compare against the empty error string instead",
          "The error type must be a value, not a pointer, for comparison to work",
          "The caller is wrong; it should check err.Error() before judging",
          "The interface holds a pair with a present concrete type and nil value, so it is not nil; the cure is returning explicit nil on the success path",
        ],
        answer: 3,
        explanationAr:
          "هذا فخ العدم المكتوب النوع: حضور النوع في الزوج الداخلي يجعل الواجهة غير عدمية، ولا علاج إلا `nil` صريح لا يمر عبر مؤشر.",
        explanationEn:
          "This is the typed-nil trap: the type's presence in the internal pair makes the interface non-nil, and the only cure is explicit nil never passing through a pointer.",
      },
    ],
  },
  {
    slug: "go-errors",
    titleAr:
      "معالجة الأخطاء في `Go`: قيم لا استثناءات، والتغليف بـ`%w`، و`errors.Is` و`errors.As`، وأخطاء الحراسة، و`panic` و`recover` عند الحدود",
    titleEn:
      "Error handling in Go: values not exceptions, wrapping with %w, errors.Is and errors.As, sentinel errors, and panic/recover at boundaries",
    summaryAr:
      "في `Go` الخطأ قيمة عادية ترجعها الدالة وتفحصها فورًا، لا استثناء يقفز عبر المكدّس مخفيًا مسار الفشل. هذا القرار — الذي يبدو مملًا لقادم من `Java` أو `Python` — يجعل كل نقطة فشل مرئية في الكود، ويجبرك على قرار صريح عند كل حد: تعالج، أو تغلّف بسياق وتمرر، أو تحوّل إلى خطأ حراسة (`Sentinel`) يفحصه المستدعي بـ`errors.Is`. ندرس هنا عقد واجهة `error` ذات الدالة الواحدة، وبناء أخطاء مكتوبة النوع تحمل بيانات، وسلسلة التغليف بـ`%w` التي تحفظ السبب الجذري قابلًا للفحص بـ`errors.Is` و`errors.As` عبر طبقات كاملة، ومتى يكون خطأ الحراسة عقدًا عامًا ومتى يكون تسريبًا لتفاصيل داخلية. ثم نرسم الحد الفاصل الحاد: `panic` ليست بديلًا عن الخطأ بل إعلان استحالة برمجية، و`recover` أداة حدود تحوّل الانهيار إلى خطأ عند حافة الخادم، لا شبكة أمان داخل منطقك.",
    summaryEn:
      "In Go an error is an ordinary value a function returns and you check immediately, not an exception leaping across the stack hiding the failure path. This decision—dull-seeming to arrivals from Java or Python—makes every failure point visible in the code and forces an explicit decision at each boundary: handle it, wrap it with context and pass it on, or turn it into a sentinel error the caller tests with errors.Is. Here we study the one-method error interface contract, building typed errors carrying data, the %w wrapping chain that keeps the root cause inspectable via errors.Is and errors.As across whole layers, and when a sentinel error is a public contract versus a leak of internals. Then we draw the sharp line: panic is not an alternative to errors but a declaration of programmer impossibility, and recover is a boundary tool converting a crash into an error at the server's edge, not a safety net inside your logic.",
    duration: "135 دقيقة",
    source: "https://go.dev/blog/go1.13-errors",
    prerequisitesAr: [
      "الدرس السابق: الواجهات والرضا الضمني وفخ العدم المكتوب النوع؛ واجهة `error` تطبيقها الأول والأشهر.",
      "الوحدة الأولى: الدوال متعددة القيم المرجعة وبنى `struct` ودوالها، لأن نمط `value, err` هو العمود الفقري هنا.",
      "لا خبرة باستثناءات لغات أخرى مطلوبة؛ سنقارن بها بصدق لكن البناء من الصفر بمنطق القيم.",
    ],
    prerequisitesEn: [
      "The previous lesson: interfaces, implicit satisfaction, and the typed-nil trap; the error interface is their first and most famous application.",
      "Unit 1: multiple return values, structs, and their methods, because the value, err pattern is the backbone here.",
      "No exception experience from other languages required; we compare honestly but build from zero with value logic.",
    ],
    objectivesAr: [
      "تطبيق عقد `error` قيمةً مرجعة: فحص فوري، ومسار نجاح نظيف، وإرجاع `nil` صريح لا مؤشرًا عدميًا مغلّفًا.",
      "تغليف الأخطاء بسياق عبر `%w` وبناء سلسلة أسباب يفحصها `errors.Is` للهوية و`errors.As` للنوع والبيانات.",
      "تصميم أخطاء حراسة (`Sentinel`) وأخطاء مكتوبة النوع بوصفها عقودًا عامة مقصودة، وتمييزها عن تسريب التفاصيل الداخلية.",
      "التمييز الحاد بين خطأ متوقع يُرجَع و`panic` لاستحالة برمجية، واستخدام `recover` عند حدود الخادم فقط لتحويل الانهيار إلى خطأ.",
      "كتابة رسائل خطأ مهنية: سياق يضيف معلومة، بلا تكرار، وبلا أسرار أو بيانات حساسة في السلسلة.",
    ],
    objectivesEn: [
      "Apply the error contract as a returned value: immediate checking, a clean success path, and explicit nil rather than a wrapped nil pointer.",
      "Wrap errors with context via %w, building a cause chain that errors.Is tests for identity and errors.As for type and data.",
      "Design sentinel and typed errors as deliberate public contracts, distinguishing them from leaking internal details.",
      "Draw the sharp line between an expected returned error and panic for programmer impossibility, using recover only at server boundaries to convert a crash into an error.",
      "Write professional error messages: context that adds information, no repetition, and no secrets or sensitive data in the chain.",
    ],
    explanationAr: [
      "واجهة `error` في `Go` دالة واحدة: `Error() string`، وأي نوع يملكها خطأ صالح، من سلسلة بسيطة عبر `errors.New` إلى بنية غنية تحمل رمزًا وحقولًا. النمط الحاكم: الدالة ترجع `(value, error)`، والمستدعي يفحص `if err != nil` فورًا قبل لمس القيمة، فمسار الفشل مكتوب بجانب مسار النجاح لا مختبئ في كتلة `catch` بعيدة. منتقدو النمط يسمونه تكرارًا، ومدافعوه يسمونه **وضوحًا قسريًا**: لا خطأ يعبر طبقة دون قرار مرئي، ولا مفاجأة استثناء من دالة لم تعلن. الثمن الحقيقي انضباطك أنت: خطأ تتجاهله بـ`_` أو تفحصه متأخرًا بعد استخدام القيمة يحوّل الوضوح إلى فخ، وأدوات التحليل الثابت (`errcheck` و`staticcheck`) موجودة لتصيد هذا التجاهل آليًا في مراجعة الكود.",
      'حين يعبر خطأ طبقة معمارية، لا تمرره عاريًا ولا تستبدله برسالة جديدة تمحو أصله؛ **غلّفه** بسياق يضيف معلومة الطبقة: `fmt.Errorf("load user %d: %w", id, err)`. فعل `%w` تحديدًا — لا `%v` — يربط الخطأ الأصلي في سلسلة أسباب (`Error Chain`) قابلة للفحص برمجيًا، بينما `%v` يطبع نصه ويقطع السلسلة. عندها يستطيع المستدعي الأعلى أن يسأل `errors.Is(err, sql.ErrNoRows)` فيجد الحارس في أي عمق من السلسلة، أو `errors.As(err, &target)` فيستخرج أول خطأ مكتوب النوع ببياناته كرمز حالة أو مدة إعادة محاولة. هذه هي معادلة `Go` للاستثناءات المتسلسلة في `Java`، لكن بقيم صريحة وفحص اختياري لا قفز قسري. وقاعدة الرسائل: كل طبقة تضيف سياقها مرة واحدة — العملية والمعرّف — بلا تكرار «failed to» في كل طبقة حتى تصبح الرسالة رواية.',
      'أخطاء الحراسة (`Sentinel Errors`) متغيرات عامة معلنة كعقد: `var ErrNotFound = errors.New("not found")`، يفحصها المستدعي بـ`errors.Is` لا بمقارنة النص أبدًا. قوتها أنها عقد مستقر عبر التغليف، وخطرها أنها التزام عام دائم: كل حارس تنشره يربط مستدعيك بتفصيل قد تريد تغييره، فيُنشَر بحساب — حالات يتصرف المستدعي بناءً عليها فعلًا كعدم الوجود والتعارض وانتهاء المهلة — لا لكل فشل داخلي. وحين يحتاج المستدعي بيانات لا مجرد هوية، فالخطأ مكتوب النوع: بنية بحقول ودالة `Error()`، يستخرجها `errors.As`. وبينهما قاعدة حدود: طبقة التخزين ترجع حارسها أو خطأها المكتوب، وطبقة الخدمة تترجمه إلى حارس مجالها، فلا يتسرب `sql.ErrNoRows` إلى واجهة `HTTP` فيرتبط عملاؤك بمكتبة قاعدة بياناتك. الترجمة عند الحدود هي ما يجعل العقود نظيفة.',
      "أما `panic` فليست خطأً كبيرًا بل إعلان أن البرنامج في حالة مستحيلة برمجيًا: مؤشر عدمي لم يكن يجب أن يكون، أو ثابت داخلي انكسر، أو فهرس خارج النطاق بعيب منطقي. الانهيار يفك المكدّس مشغّلًا الدوال المؤجلة (`defer`) ثم يقتل العملية إن لم يُسترد، وهو السلوك الصحيح لعيب برمجي: الموت الصاخب أفضل من الاستمرار بحالة فاسدة. ودالة `recover` داخل `defer` توقف الانهيار وتعيد القيمة المنهارة، ومكانها الشرعي حدود النظام: معالج طلب `HTTP` يحوّل انهيار طلب واحد إلى خطأ `500` مسجل دون إسقاط الخادم كله، أو حد مهمة في مجمّع عمال. أما استخدام `panic` و`recover` كاستثناءات متنكرة داخل منطق العمل — رمي عند فشل تحقق والتقاط أعلى — فيعيد أسوأ ما في الاستثناءات بلا مزاياها: مسارات مخفية وأنواع غير معلنة. القاعدة: المتوقع خطأ يُرجَع، والمستحيل انهيار يُسترد عند الحد فقط.",
    ],
    explanationEn: [
      "Go's error interface is one method, Error() string, and any type having it is a valid error, from a simple errors.New string to a rich struct carrying a code and fields. The governing pattern: a function returns (value, error), and the caller checks if err != nil immediately before touching the value, so the failure path is written beside the success path, not hidden in a distant catch block. Critics call the pattern repetition; defenders call it **forced clarity**: no error crosses a layer without a visible decision, and no surprise exception from a function that never declared one. The real price is your own discipline: an error you ignore with _ or check late after using the value turns clarity into a trap, and static analysis tools (errcheck, staticcheck) exist to catch that ignoring automatically in code review.",
      "When an error crosses an architectural layer, do not pass it bare and do not replace it with a new message erasing its origin; **wrap** it with context adding the layer's information: fmt.Errorf(\"load user %d: %w\", id, err). The %w verb specifically—not %v—links the original error into a cause chain inspectable programmatically, while %v prints its text and cuts the chain. Then the top caller can ask errors.Is(err, sql.ErrNoRows) and find the sentinel at any depth, or errors.As(err, &target) to extract the first typed error with its data, such as a status code or retry delay. This is Go's equation for Java's chained exceptions, but with explicit values and optional checking instead of forced leaps. The message rule: each layer adds its context once—the operation and identifier—without repeating 'failed to' at every layer until the message becomes a novel.",
      'Sentinel errors are public variables declared as a contract: var ErrNotFound = errors.New("not found"), tested by callers with errors.Is, never by text comparison. Their strength is a stable contract surviving wrapping; their danger is a permanent public commitment: every sentinel you publish binds your callers to a detail you may want to change, so publish sparingly—cases callers genuinely act on, like not-found, conflict, and timeout—not every internal failure. When the caller needs data, not just identity, the error is typed: a struct with fields and an Error() method, extracted by errors.As. Between them stands a boundary rule: the storage layer returns its sentinel or typed error, the service layer translates it into its domain sentinel, so sql.ErrNoRows never leaks into the HTTP interface binding your clients to your database library. Translation at boundaries is what keeps contracts clean.',
      "Panic, meanwhile, is not a big error but a declaration that the program is in a programmer-impossible state: a nil pointer that should never be nil, a broken internal invariant, an out-of-range index from a logic bug. The panic unwinds the stack running deferred functions, then kills the process if unrecovered—and that is correct behavior for a خطأ مبرمج: loud death beats continuing in corrupt state. The recover function inside a defer stops the panic and returns its value, and its legitimate place is system boundaries: an HTTP request handler converting one request's crash into a logged 500 without dropping the whole server, or a task boundary in a worker pool. Using panic and recover as disguised exceptions inside business logic—throwing on validation failure, catching above—recreates the worst of exceptions without their benefits: hidden paths and undeclared types. The rule: the expected is a returned error; the impossible is a panic recovered only at the boundary.",
    ],
    sections: [
      {
        title: {
          ar: "التغليف بـ`%w` وسلسلة الأسباب: سياق كل طبقة دون محو الأصل",
          en: "Wrapping with %w and the cause chain: each layer's context without erasing the origin",
        },
        paragraphs: {
          ar: [
            "تتبّع خطأ يعبر ثلاث طبقات: مخزن يرجع حارس `ErrNotFound`، وخدمة تغلّفه بمعرّف المستخدم، ومعالج يغلّفه بعملية الطلب. الرسالة النهائية تقرأ كقصة من الخارج إلى الجذر، ومع ذلك يستطيع المعالج أن يسأل `errors.Is` فيجد الحارس في العمق ويترجمه إلى `404`، دون أن يقرأ حرفًا من نص الرسالة. هذا هو الفرق بين تغليف بـ`%w` يحفظ السلسلة وتغليف بـ`%v` أو رسالة جديدة يقطعها: الأول عقد برمجي، والثاني مجرد نص للبشر. ولاحظ أن كل طبقة أضافت معلومة جديدة — معرّفًا أو عملية — لا عبارة «فشل» مكررة.",
            "والخطأ مكتوب النوع يكمل الصورة حين يحتاج المستدعي بيانات: خطأ تحقق يحمل اسم الحقل، أو خطأ حد معدل يحمل مدة الانتظار. `errors.As` يمشي السلسلة ويستخرج أول مطابق للنوع الهدف، فتقرأ حقوله وتتصرف. احذر فخين: هدف `errors.As` يجب أن يكون مؤشرًا إلى مؤشر أو إلى واجهة، وتمريره خطأً ينهار وقت التشغيل؛ وحارس تنشره من حزمة داخلية يصبح عقدًا لا تستطيع سحبه، فانشر ما يتصرف المستدعي بناءً عليه فقط وترجم الباقي عند حدودك.",
          ],
          en: [
            "Trace an error crossing three layers: a store returns the ErrNotFound sentinel, a service wraps it with the user ID, and a handler wraps it with the request operation. The final message reads as a story from outside to root, yet the handler can ask errors.Is, find the sentinel at depth, and translate it to 404 without reading a character of message text. That is the difference between wrapping with %w, which preserves the chain, and %v or a fresh message, which cuts it: the first is a programmatic contract, the second mere text for humans. Notice each layer added new information—an ID or an operation—not a repeated 'failed'.",
            "The typed error completes the picture when the caller needs data: a validation error carrying the field name, or a rate-limit error carrying the wait duration. errors.As walks the chain and extracts the first match of the target type, so you read its fields and act. Mind two traps: the errors.As target must be a pointer to a pointer or to an interface, and passing it wrongly panics at runtime; and a sentinel you publish from an internal package becomes a contract you cannot withdraw, so publish only what callers act on and translate the rest at your boundaries.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"errors"
	"fmt"
)

// خطأ حارس (sentinel): عقد عام يفحصه المستدعون بـerrors.Is
var ErrNotFound = errors.New("not found")

// خطأ منمّط: يحمل بيانات يستخرجها المستدعون بـerrors.As
type ValidationError struct {
	Field string
	Issue string
}
func (e *ValidationError) Error() string {
	return fmt.Sprintf("validation: %s %s", e.Field, e.Issue)
}

func storeLoad(id int) error {
	if id <= 0 {
		return &ValidationError{Field: "id", Issue: "must be positive"}
	}
	return ErrNotFound // تظاهر بأن الصف غائب
}
func serviceLoad(id int) error {
	if err := storeLoad(id); err != nil {
		return fmt.Errorf("load user %d: %w", id, err) // %w يحفظ السلسلة
	}
	return nil
}
func main() {
	err := serviceLoad(42)
	fmt.Println("message:", err)
	fmt.Println("is not-found?", errors.Is(err, ErrNotFound))

	err = serviceLoad(-1)
	var ve *ValidationError
	if errors.As(err, &ve) { // الهدف: مؤشر إلى مؤشر
		fmt.Printf("validation field=%s issue=%s\\n", ve.Field, ve.Issue)
	}
	fmt.Println("is not-found?", errors.Is(err, ErrNotFound))
}`,
          explanation: {
            ar: "الرسالة تحمل سياق الطبقات، والسلسلة تحمل العقد: `errors.Is` يجد الحارس في العمق و`errors.As` يستخرج البيانات، دون قراءة نص الرسالة أبدًا.",
            en: "The message carries layer context and the chain carries the contract: errors.Is finds the sentinel at depth and errors.As extracts the data, never reading message text.",
          },
          expectedOutput:
            "message: load user 42: not found, is not-found? true, validation field=id issue=must be positive, is not-found? false.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: `%w` عقد و`%v` نص؛ اختر بوعي",
            en: "Note: %w is a contract, %v is text; choose deliberately",
          },
          body: {
            ar: "غلّف بـ`%w` حين تريد أن يفحص المستدعي السبب برمجيًا، وبـ`%v` حين تريد عمدًا قطع السلسلة حتى لا يرتبط المستدعي بتفصيل داخلي. القطع المتعمد عند حدود الحزم أحيانًا هو التصميم الصحيح، لكنه قرار لا سهو.",
            en: "Wrap with %w when you want callers to inspect the cause programmatically, and with %v when you deliberately cut the chain so callers do not bind to an internal detail. Deliberate cutting at package boundaries is sometimes the right design, but it is a decision, not an oversight.",
          },
        },
      },
      {
        title: {
          ar: "ترجمة الأخطاء عند الحدود: من حارس التخزين إلى حارس المجال إلى حالة `HTTP`",
          en: "Translating errors at boundaries: storage sentinel to domain sentinel to HTTP status",
        },
        paragraphs: {
          ar: [
            "النظام النظيف يترجم الخطأ عند كل حد معماري: قاعدة البيانات تتكلم حراسها، وطبقة الخدمة تترجم إلى حراس مجالها (`ErrUserNotFound` و`ErrEmailTaken`)، ومعالج `HTTP` يترجم حراس المجال إلى رموز حالة ورسائل عميل آمنة. بهذا لا يعرف العميل مكتبة قاعدة بياناتك، ولا تعرف طبقة المجال شيئًا عن `HTTP`، وتستطيع استبدال أي طبقة دون كسر عقود جيرانها. الترجمة تستخدم `errors.Is` على السلسلة المغلّفة، فتحتفظ بالسياق للسجلات وتقدّم للعميل رسالة مقصودة لا تسريبًا داخليًا.",
            "وهنا يظهر بُعد الأمان: رسالة الخطأ الداخلية الغنية بالسياق — استعلامات ومسارات ملفات ومعرّفات — كنز في سجلاتك وفضيحة إن وصلت العميل، لأنها ترسم خريطة نظامك للمهاجم. القاعدة: سجّل السلسلة كاملة داخليًا مع معرّف طلب، وأرجع للعميل رسالة عامة ورمزًا مستقرًا ومعرّف الطلب نفسه ليربط الدعم بينهما. الجدول التالي يلخص قرارات الأخطاء اليومية: متى تغلّف، ومتى تترجم، ومتى تنهار.",
          ],
          en: [
            "A clean system translates errors at every architectural boundary: the database speaks its sentinels, the service layer translates into domain sentinels (ErrUserNotFound, ErrEmailTaken), and the HTTP handler translates domain sentinels into status codes and safe client messages. The client never learns your database library, the domain layer knows nothing of HTTP, and you can replace any layer without breaking its neighbors' contracts. Translation uses errors.Is on the wrapped chain, keeping context for logs while presenting the client a deliberate message, not an internal leak.",
            "Here the security dimension appears: the context-rich internal error message—queries, file paths, identifiers—is treasure in your logs and scandal if it reaches the client, because it maps your system for an attacker. The rule: log the full chain internally with a request ID, and return the client a generic message, a stable code, and that same request ID so support can correlate them. The table below summarizes daily error decisions: when to wrap, when to translate, and when to panic.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"errors"
	"fmt"
)

var ErrUniqueViolation = errors.New("unique violation") // خطأ طبقة التخزين

// بديل تعليمي لقاعدة بيانات: البريد مسجل أصلًا
func insertUser(email string) error {
	return fmt.Errorf("insert %s: %w", email, ErrUniqueViolation)
}

var (
	ErrUserNotFound = errors.New("user not found")
	ErrEmailTaken   = errors.New("email already registered")
)

// طبقة الخدمة: ترجمة أخطاء التخزين إلى عقد النطاق
func registerUser(email string) error {
	err := insertUser(email) // طبقة التخزين تتكلم بأخطائها الخاصة
	switch {
	case err == nil:
		return nil
	case errors.Is(err, ErrUniqueViolation):
		return fmt.Errorf("register %s: %w", email, ErrEmailTaken)
	default:
		return fmt.Errorf("register %s: %w", email, err)
	}
}

// طبقة HTTP: ترجمة عقد النطاق إلى حالة ورسالة آمنة
func statusFor(err error) (int, string) {
	switch {
	case errors.Is(err, ErrUserNotFound):
		return 404, "user not found"
	case errors.Is(err, ErrEmailTaken):
		return 409, "email already registered"
	default:
		return 500, "internal error" // لا تسرّب التفاصيل الداخلية أبدًا
	}
}

func main() {
	err := registerUser("sara@example.com")
	code, msg := statusFor(err)
	fmt.Printf("status=%d client=%q\\n", code, msg)
	fmt.Println("internal log:", err) // السلسلة الكاملة تبقى في السجلات
}`,
          explanation: {
            ar: "كل طبقة تترجم إلى عقدها: التخزين لا يتسرب إلى العميل، والمجال لا يعرف `HTTP`، والسجل الداخلي يحتفظ بالسلسلة كاملة بينما العميل يرى رسالة آمنة.",
            en: "Each layer translates into its own contract: storage never leaks to the client, the domain knows no HTTP, and internal logs keep the full chain while the client sees a safe message.",
          },
          expectedOutput:
            'status=409 client="email already registered", then internal log: register sara@example.com: email already registered (assuming insertUser returns a wrapped ErrUniqueViolation).',
        },
        table: {
          title: {
            ar: "جدول قرار: ماذا تفعل بخطأ وصلك؟",
            en: "Decision table: what do you do with an error you received?",
          },
          headers: {
            ar: ["الموقف", "الفعل", "الأداة", "احذر"],
            en: ["Situation", "Action", "Tool", "Watch out"],
          },
          rows: [
            {
              cellsAr: [
                "تستطيع إصلاح الحالة هنا فعلًا",
                "عالج ووثّق، ولا تمرر خطأً عولج",
                "قيمة افتراضية أو إعادة محاولة محدودة",
                "ابتلاع صامت يخفي عطلًا يتفاقم",
              ],
              cellsEn: [
                "You can genuinely fix the situation here",
                "Handle and document; do not pass a handled error",
                "Default value or bounded retry",
                "Silent swallowing hiding a worsening fault",
              ],
            },
            {
              cellsAr: [
                "يعبر طبقة وتملك سياقًا جديدًا",
                "غلّف بسياقك ومرّر",
                "`fmt.Errorf` مع `%w`",
                "تكرار «فشل» بلا معلومة جديدة في كل طبقة",
              ],
              cellsEn: [
                "It crosses a layer and you own new context",
                "Wrap with your context and pass on",
                "fmt.Errorf with %w",
                "Repeating 'failed' with no new information per layer",
              ],
            },
            {
              cellsAr: [
                "يعبر حدًا معماريًا إلى عقد آخر",
                "ترجم إلى حارس مجالك",
                "`errors.Is` ثم حارس المجال",
                "تسريب حراس التخزين إلى العملاء فيرتبطون بها",
              ],
              cellsEn: [
                "It crosses an architectural boundary to another contract",
                "Translate into your domain sentinel",
                "errors.Is, then the domain sentinel",
                "Leaking storage sentinels to clients who bind to them",
              ],
            },
            {
              cellsAr: [
                "المستدعي يحتاج بيانات للتصرف",
                "خطأ مكتوب النوع بحقول",
                "`errors.As` لاستخراجه",
                "هدف `As` ليس مؤشرًا لمؤشر فينهار وقت التشغيل",
              ],
              cellsEn: [
                "The caller needs data to act",
                "Typed error with fields",
                "errors.As to extract it",
                "An As target that is not pointer-to-pointer panics",
              ],
            },
            {
              cellsAr: [
                "حالة مستحيلة برمجيًا كسرت ثابتًا داخليًا",
                "انهيار صاخب، واسترداد عند الحد فقط",
                "`panic` و`recover` في `defer` الحد",
                "استخدامهما استثناءات متنكرة داخل منطق العمل",
              ],
              cellsEn: [
                "Programmer-impossible state breaking an invariant",
                "Loud panic, recovered only at the boundary",
                "panic and recover in the boundary defer",
                "Using them as disguised exceptions in business logic",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني: سلسلة الخطأ للسجلات لا للعميل",
            en: "Security note: the error chain is for logs, not the client",
          },
          body: {
            ar: "رسائل داخلية فيها استعلامات ومسارات ومعرّفات ترسم خريطة نظامك للمهاجم وتسرّب بيانات مستخدمين آخرين أحيانًا. سجّل السلسلة كاملة بمعرّف طلب، وأرجع للعميل رسالة عامة ورمزًا مستقرًا ومعرّف الطلب فقط.",
            en: "Internal messages containing queries, paths, and identifiers map your system for an attacker and sometimes leak other users' data. Log the full chain with a request ID, and return the client only a generic message, a stable code, and the request ID.",
          },
        },
      },
      {
        title: {
          ar: "`panic` و`recover` عند الحدود: انهيار طلب لا يسقط الخادم",
          en: "panic and recover at boundaries: one request's crash must not drop the server",
        },
        paragraphs: {
          ar: [
            "الوسيط (`Middleware`) الذي يلفّ معالجات `HTTP` هو المكان الشرعي النموذجي لـ`recover`: دالة مؤجلة تسترد الانهيار، تسجّله مع تتبع المكدّس (`debug.Stack`)، وتحوّله إلى خطأ `500`، فينجو الخادم ويموت الطلب المريض وحده. لاحظ التفاصيل: `recover` تعمل فقط داخل دالة مؤجلة مباشرة، وقيمتها هي ما مرر إلى `panic`، وإعادة الانهيار (`panic(r)`) خيار مشروع حين لا تستطيع الاسترداد بأمان — كفساد حالة مشتركة — فالموت الصاخب وإعادة تشغيل العملية بأنظف من الاستمرار المسموم. وكل انهيار مسترد يجب أن يُسجَّل ويُنبَّه، لأنه عيب برمجي متنكر في زي حادثة تشغيل.",
            "وفي المقابل، داخل منطق العمل لا مكان للانهيار إلا الثوابت المستحيلة: دالة تحقق ترجع خطأً، ودالة قسمة على صفر متوقع من إدخال مستخدم ترجع خطأً، ولا ينهار إلا ما يعني أن كودك نفسه مكسور. مكتبات `Go` القياسية تلتزم هذا: `regexp.MustCompile` تنهار لأن نمطًا ثابتًا في الكود إن فسد فهو عيب برمجي يُكتشف عند الإقلاع، بينما `regexp.Compile` ترجع خطأً للأنماط القادمة من الخارج. اسأل نفسك عند كل `panic`: هل هذه حالة يصنعها مستخدم أو شبكة أو قرص؟ إن نعم فهي خطأ يُرجَع، وإن كانت مستحيلة إلا بعيب في كودي فالانهيار أمانة.",
          ],
          en: [
            "Middleware wrapping HTTP handlers is the canonical legitimate home of recover: a deferred function recovers the panic, logs it with a stack trace (debug.Stack), and converts it to a 500 error, so the server survives and only the sick request dies. Note the details: recover works only directly inside a deferred function, its value is what was passed to panic, and re-panicking (panic(r)) is a legitimate choice when you cannot recover safely—corrupted shared state—because loud death and process restart are cleaner than poisoned continuation. Every recovered panic must be logged and alerted, because it is a خطأ مبرمج disguised as an operational incident.",
            "Inside business logic, by contrast, panic has no place except impossible invariants: a validation function returns an error, a division by a user-supplied zero returns an error, and only what means your own code is broken may panic. The standard library obeys this: regexp.MustCompile panics because a constant pattern in code, if broken, is a خطأ مبرمج caught at startup, while regexp.Compile returns an error for externally supplied patterns. Ask at every panic: is this a state a user, network, or disk can create? If yes, it is a returned error; if impossible except through a bug in my code, panic is honesty.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"fmt"
	"log"
	"runtime/debug"
)

type handler func() error

// خطأ تحقق متوقع يحمل الحقل والمشكلة
type ValidationError struct{ Field, Issue string }

func (e *ValidationError) Error() string {
	return fmt.Sprintf("validation: %s %s", e.Field, e.Issue)
}

// وسيط حدودي: panic طلب واحد يصبح 500 مسجلًا
func recoverMiddleware(next handler) handler {
	return func() (err error) {
		defer func() {
			if r := recover(); r != nil {
				log.Printf("panic recovered: %v\\n%s", r, debug.Stack())
				err = fmt.Errorf("internal error") // آمن للعميل
			}
		}()
		return next()
	}
}

func buggyHandler() error {
	var user *struct{ Name string }
	fmt.Println(user.Name) // فك إشارة nil: خطأ مبرمج
	return nil
}
func validationHandler() error {
	// فشل متوقع: خطأ مُعاد، لا panic أبدًا
	return &ValidationError{Field: "email", Issue: "is required"}
}
func main() {
	h := recoverMiddleware(buggyHandler)
	fmt.Println("buggy request ->", h()) // الخادم ينجو
	h = recoverMiddleware(validationHandler)
	fmt.Println("invalid request ->", h())
	fmt.Println("server still alive")
}`,
          explanation: {
            ar: "الاسترداد عند حد الطلب يحوّل عيبًا برمجيًا إلى خطأ آمن مسجل بتتبع مكدّس، بينما فشل التحقق المتوقع يبقى خطأً مرجعًا لا يمر بالانهيار أصلًا.",
            en: "Recovery at the request boundary converts a خطأ مبرمج into a safe logged error with stack trace, while expected validation failure stays a returned error never touching panic.",
          },
          expectedOutput:
            "a log line with the recovered panic and stack trace, then buggy request -> internal error, invalid request -> validation: email is required, server still alive.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: كل `recover` صامت يخفي عيبًا برمجيًا",
            en: "Warning: every silent recover hides a خطأ مبرمج",
          },
          body: {
            ar: "استرداد بلا تسجيل وتنبيه يحوّل عيوبًا حقيقية إلى سلوك غامض متقطع يستحيل تشخيصه. سجّل القيمة وتتبع المكدّس دائمًا، وراقب معدل الاستردادات كمؤشر صحة، وإن فسدت حالة مشتركة فأعد الانهيار ودع العملية تموت نظيفة.",
            en: "Recovery without logging and alerting turns real bugs into mysterious intermittent behavior impossible to diagnose. Always log the value and stack trace, monitor recovery rate as a health signal, and if shared state is corrupted, re-panic and let the process die cleanly.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: فحص الخطأ بمقارنة نص رسالته",
          en: "Pitfall: testing an error by comparing its message text",
        },
        body: {
          ar: 'مقارنة `err.Error() == "not found"` تنكسر عند أول تغليف أو إعادة صياغة، وتربطك بنص لم يُعلن عقدًا. افحص الهوية بـ`errors.Is` والنوع بـ`errors.As`؛ النص للبشر والسجلات، والعقد للسلسلة.',
          en: 'Comparing err.Error() == "not found" breaks at the first wrap or rewording and binds you to text never declared a contract. Test identity with errors.Is and type with errors.As; text is for humans and logs, the contract is the chain.',
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: تجاهل الخطأ بـ`_` أو فحصه بعد استخدام القيمة",
          en: "Pitfall: ignoring an error with _ or checking it after using the value",
        },
        body: {
          ar: "وضوح `Go` القسري ينهار إن تجاهلت: قيمة صفرية من عملية فاشلة تتسلل إلى منطقك كأنها بيانات حقيقية. افحص فورًا قبل لمس القيمة، وشغّل `errcheck` في مراجعتك ليصيد كل تجاهل آليًا.",
          en: "Go's forced clarity collapses if you ignore: a zero value from a failed operation slips into your logic as if real data. Check immediately before touching the value, and run errcheck in review to catch every ignore automatically.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: أسرار وبيانات حساسة داخل رسائل الخطأ المغلفة",
          en: "Security pitfall: secrets and sensitive data inside wrapped error messages",
        },
        body: {
          ar: "تغليف يضم كلمة مرور أو رمزًا أو بيانات دفع سيصل إلى السجلات وربما إلى العميل ويبقى هناك. ضع في السياق معرّفات وعمليات فقط، واجعل الحقول الحساسة محجوبة عند التسجيل، فالسجلات نفسها سطح هجوم.",
          en: "Wrapping that includes a password, token, or payment data will reach logs and possibly the client and stay there. Put only identifiers and operations in context, redact sensitive fields when logging—logs themselves are an attack surface.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: خط أنابيب تحميل بثلاث طبقات وترجمة حدود",
          en: "Exercise 1: a three-layer loading pipeline with boundary translation",
        },
        prompt: {
          ar: "ابنِ محمّل ملفات بثلاث طبقات: تخزين يرجع حارسَي `ErrNotFound` و`ErrPermission`، وخدمة تغلّف بمسار الملف وتترجم الإذن إلى حارس مجال `ErrForbidden`، وواجهة تحوّل الحراس إلى رموز حالة. أثبت أن العميل لا يرى حراس التخزين أبدًا وأن السجل يرى السلسلة كاملة.",
          en: "Build a three-layer file loader: storage returning ErrNotFound and ErrPermission sentinels, a service wrapping with the file path and translating permission into a domain ErrForbidden sentinel, and an interface converting sentinels to status codes. Prove the client never sees storage sentinels while logs see the full chain.",
        },
        requirements: {
          ar: [
            "التغليف بـ`%w` في كل طبقة مع سياق جديد واحد فقط لكل طبقة.",
            "ترجمة الإذن تقطع سلسلة التخزين عمدًا بـ`%v` أو حارس مجال، مع تعليل القطع.",
            "ثلاث حالات مختبرة بالخرج: نجاح، وعدم وجود، ومنع، كل برمز حالة ورسالة عميل آمنة.",
          ],
          en: [
            "Wrapping with %w at each layer, exactly one new piece of context per layer.",
            "Permission translation deliberately cuts the storage chain via %v or a domain sentinel, with the cut justified.",
            "Three cases proven by output: success, not-found, and forbidden, each with status code and safe client message.",
          ],
        },
        hint: {
          ar: "القطع المتعمد للسلسلة عند ترجمة الإذن يمنع العميل من التمييز بين ملف غير موجود وملف ممنوع إن كانت سياستك إخفاء الوجود أصلًا.",
          en: "Deliberately cutting the chain when translating permission prevents clients distinguishing a missing file from a forbidden one if your policy hides existence altogether.",
        },
        solution: {
          language: "go",
          code: `var (
	ErrNotFound   = errors.New("not found")
	ErrPermission = errors.New("permission denied")
	ErrForbidden  = errors.New("forbidden")
)

func storageRead(path string) ([]byte, error) {
	switch path {
	case "ok.txt":
		return []byte("hello"), nil
	case "secret.txt":
		return nil, ErrPermission
	default:
		return nil, ErrNotFound
	}
}
func serviceRead(path string) ([]byte, error) {
	data, err := storageRead(path)
	switch {
	case err == nil:
		return data, nil
	case errors.Is(err, ErrPermission):
		// ترجم واقطع: عملاء يجب لا يتعلموا تفصيل تخزين.
		return nil, fmt.Errorf("read %s: %w", path, ErrForbidden)
	default:
		return nil, fmt.Errorf("read %s: %w", path, err)
	}
}
func statusFor(err error) int {
	switch {
	case err == nil:
		return 200
	case errors.Is(err, ErrNotFound):
		return 404
	case errors.Is(err, ErrForbidden):
		return 403
	default:
		return 500
	}
}
func main() {
	for _, path := range []string{"ok.txt", "missing.txt", "secret.txt"} {
		data, err := serviceRead(path)
		fmt.Printf("%s status=%d data=%q log=%v\\n",
			path, statusFor(err), data, err)
	}
}`,
          explanation: {
            ar: "عدم الوجود يعبر مغلفًا فيصل رمزه، والإذن يُترجم إلى حارس مجال فلا يتسرب عقد التخزين، والسجل يحتفظ بسياق المسار في الحالتين.",
            en: "Not-found crosses wrapped so its code arrives, permission is translated to a domain sentinel so the storage contract never leaks, and logs keep path context in both cases.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: خطأ إعادة محاولة مكتوب النوع ووسيط استرداد",
          en: "Exercise 2: a typed retry error and a recovery middleware",
        },
        prompt: {
          ar: "صمّم خطأ `RateLimitError` يحمل مدة انتظار، ودالة تستدعي خدمة خارجية وتغلّف خطأها، ومستدعيًا يستخرجه بـ`errors.As` فيقرر الانتظار أو الاستسلام. ثم لفّ الكل بوسيط `recover` يحوّل انهيارًا مفاجئًا في الخدمة إلى خطأ مسجل دون إسقاط البرنامج.",
          en: "Design a RateLimitError carrying a wait duration, a function calling an external service and wrapping its error, and a caller extracting it with errors.As to decide waiting or giving up. Then wrap everything in a recover middleware converting a sudden service panic into a logged error without dropping the program.",
        },
        requirements: {
          ar: [
            "الخطأ المكتوب يحمل `RetryAfter` من نوع `time.Duration` ودالة `Error()` تقرأه بوضوح.",
            "المستدعي يميّز حد المعدل عن غيره بـ`errors.As` فقط، لا بنص الرسالة.",
            "وسيط الاسترداد يسجّل الانهيار ويحوّله إلى خطأ، والبرنامج يكمل بعد الحالتين.",
          ],
          en: [
            "The typed error carries RetryAfter as time.Duration and an Error() method rendering it clearly.",
            "The caller distinguishes rate limiting from other failures via errors.As only, never message text.",
            "The recovery middleware logs the panic and converts it to an error, and the program continues after both cases.",
          ],
        },
        hint: {
          ar: "اجعل هدف `errors.As` متغيرًا من نوع `*RateLimitError` ومرّر عنوانه؛ وبعد نجاح الاستخراج اقرأ الحقل مباشرة دون أي تأكيد إضافي.",
          en: "Make the errors.As target a *RateLimitError variable and pass its address; after successful extraction read the field directly with no further assertion.",
        },
        solution: {
          language: "go",
          code: `type RateLimitError struct{ RetryAfter time.Duration }

func (e *RateLimitError) Error() string {
	return fmt.Sprintf("rate limited, retry after %s", e.RetryAfter)
}

func callService(mode string) error {
	switch mode {
	case "limited":
		return &RateLimitError{RetryAfter: 2 * time.Second}
	case "crash":
		panic("unexpected nil in service client") // خطأ مبرمج
	default:
		return nil
	}
}
func fetch(mode string) (err error) {
	defer func() { // حد: panic يصبح خطأ مسجلًا
		if r := recover(); r != nil {
			log.Printf("recovered panic: %v", r)
			err = fmt.Errorf("fetch: internal error")
		}
	}()
	if err := callService(mode); err != nil {
		return fmt.Errorf("fetch %s: %w", mode, err)
	}
	return nil
}
func main() {
	for _, mode := range []string{"limited", "crash", "ok"} {
		err := fetch(mode)
		var rl *RateLimitError
		switch {
		case err == nil:
			fmt.Println(mode, "-> success")
		case errors.As(err, &rl):
			fmt.Printf("%s -> wait %s then retry\\n", mode, rl.RetryAfter)
		default:
			fmt.Println(mode, "-> give up:", err)
		}
	}
	fmt.Println("program survived all modes")
}`,
          explanation: {
            ar: "حد المعدل خطأ متوقع يحمل بيانات قرار، والانهيار عيب برمجي يُسترد عند الحد ويُسجَّل، والمستدعي يفرّع على العقد لا على النص.",
            en: "Rate limiting is an expected error carrying decision data, the panic is a خطأ مبرمج recovered and logged at the boundary, and the caller branches on contract, not text.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الخطأ في `Go` قيمة تُفحص فورًا؛ مسار الفشل مكتوب بجانب النجاح لا مختبئ في استثناء قافز.",
      "التغليف بـ`%w` يبني سلسلة أسباب يفحصها `errors.Is` للهوية و`errors.As` للنوع والبيانات، و`%v` يقطعها عمدًا.",
      "أخطاء الحراسة عقود عامة تُنشَر بحساب لما يتصرف المستدعي بناءً عليه، وتُترجم عند الحدود حتى لا تتسرب تفاصيل الطبقات.",
      "سجّل السلسلة كاملة داخليًا وأرجع للعميل رسالة آمنة؛ لا أسرار ولا خريطة نظام في رسائل الخطأ.",
      "`panic` لاستحالة برمجية و`recover` عند حدود النظام فقط مع تسجيل وتنبيه؛ المتوقع دائمًا خطأ يُرجَع.",
    ],
    takeawaysEn: [
      "An error in Go is a value checked immediately; the failure path is written beside success, not hidden in a leaping exception.",
      "Wrapping with %w builds a cause chain that errors.Is tests for identity and errors.As for type and data; %v cuts it deliberately.",
      "Sentinel errors are public contracts published sparingly for what callers act on, translated at boundaries so layer details never leak.",
      "Log the full chain internally and return the client a safe message; no secrets and no system map in error messages.",
      "Panic is for programmer impossibility and recover only at system boundaries with logging and alerting; the expected is always a returned error.",
    ],
    glossary: [
      {
        term: "Sentinel Error",
        definition: {
          ar: "متغير خطأ عام معلن كعقد مستقر يفحصه المستدعي بـ`errors.Is` عبر أي عمق تغليف، لا بمقارنة نص الرسالة.",
          en: "A public error variable declared as a stable contract, tested by callers with errors.Is through any wrapping depth, never by message text.",
        },
      },
      {
        term: "Error Wrapping (%w)",
        definition: {
          ar: "ربط خطأ أصلي داخل خطأ جديد بسياق إضافي عبر `fmt.Errorf` و`%w`، مكوّنًا سلسلة أسباب قابلة للفحص البرمجي.",
          en: "Linking an original error inside a new error with added context via fmt.Errorf and %w, forming a programmatically inspectable cause chain.",
        },
      },
      {
        term: "errors.Is / errors.As",
        definition: {
          ar: "فحص سلسلة الأسباب: `Is` لهوية حارس بعينه، و`As` لاستخراج أول خطأ من نوع مكتوب ببياناته.",
          en: "Cause-chain inspection: Is for a specific sentinel identity, As for extracting the first typed error with its data.",
        },
      },
      {
        term: "Typed Error",
        definition: {
          ar: "بنية تحمل حقول بيانات ودالة `Error()`، يستخرجها المستدعي بـ`errors.As` ليتصرف بناءً على البيانات لا النص.",
          en: "A struct carrying data fields and an Error() method, extracted by callers with errors.As to act on data, not text.",
        },
      },
      {
        term: "panic / recover",
        definition: {
          ar: "انهيار لحالة مستحيلة برمجيًا يفك المكدّس، واسترداد داخل `defer` عند حدود النظام يحوّله إلى خطأ مسجل.",
          en: "A crash for programmer-impossible state unwinding the stack, and recovery inside a defer at system boundaries converting it to a logged error.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// go-errors-demo.js
// يحاكي قيم خطأ وسلاسل تغليف %w وIs/As وrecover.

// حراس كائنات هوية، مختبرة بمرجع، لا نص.
const ErrNotFound = { message: "not found" };
const ErrForbidden = { message: "forbidden" };

function wrap(context, cause) {
  return { message: context + ": " + cause.message, cause: cause };
}
function is(err, target) {
  for (let e = err; e; e = e.cause) if (e === target) return true;
  return false;
}
function as(err, typeName) {
  for (let e = err; e; e = e.cause) if (e.type === typeName) return e;
  return null;
}

// ثلاث طبقات: مخزن -> خدمة -> معالج، كل تضيف سياقًا.
let err = wrap("load user 42", ErrNotFound);
err = wrap("GET /users/42", err);
console.log("message:", err.message);
console.log("is not-found?", is(err, ErrNotFound));
console.log("is forbidden?", is(err, ErrForbidden));

// خطأ مكتوب النوع يحمل بيانات قرار، مستخرج بنوع.
const limited = wrap("fetch feed", {
  type: "RateLimitError", message: "rate limited", retryAfter: 2,
});
const rl = as(limited, "RateLimitError");
console.log("wait " + rl.retryAfter + "s then retry");

// recover حد: panic يصبح خطأ مسجلًا، خادم ينجو.
function fetchWithRecover(mode) {
  try {
    if (mode === "crash") throw new Error("nil dereference (bug)");
    return null;
  } catch (r) {
    console.log("panic recovered and logged:", r.message);
    return { message: "internal error" };
  }
}
console.log("crash ->", fetchWithRecover("crash").message);
console.log("ok ->", fetchWithRecover("ok"));
console.log("server still alive");`,
    quiz: [
      {
        questionAr:
          'خدمة تغلّف خطأ قاعدة بيانات بـ`fmt.Errorf("load user: %v", err)` ثم يحاول المعالج فحص `errors.Is(err, sql.ErrNoRows)` فيفشل دائمًا رغم أن الصف غائب فعلًا. ما السبب والعلاج؟',
        questionEn:
          'A service wraps a database error with fmt.Errorf("load user: %v", err), then the handler tests errors.Is(err, sql.ErrNoRows) and always fails despite the row truly being absent. What is the cause and cure?',
        optionsAr: [
          "الفحص يجب أن يكون بمقارنة نص الرسالة بعد التغليف بـ`%v`",
          "`%v` يطبع نص الخطأ ويقطع سلسلة الأسباب؛ العلاج التغليف بـ`%w` ليربط الأصل قابلًا لفحص `errors.Is`",
          "`errors.Is` تعمل فقط على أخطاء غير مغلفة أصلًا مهما كان الفعل",
          "حارس قاعدة البيانات يجب أن يُنسخ إلى متغير جديد في كل طبقة",
        ],
        optionsEn: [
          "The test should compare message text after wrapping with %v",
          "%v prints the error text and cuts the cause chain; the cure is wrapping with %w so the origin stays linked for errors.Is",
          "errors.Is only works on unwrapped errors regardless of the verb",
          "The database sentinel must be copied into a new variable at each layer",
        ],
        answer: 1,
        explanationAr:
          "فعل `%w` وحده يبني سلسلة الأسباب؛ `%v` نص للبشر يمحو العقد البرمجي، فلا يجد الفحص الحارس في العمق.",
        explanationEn:
          "Only the %w verb builds the cause chain; %v is human text erasing the programmatic contract, so the test cannot find the sentinel at depth.",
      },
      {
        questionAr:
          "واجهة برمجية عامة ترجع للعميل رسالة الخطأ الداخلية كاملة وفيها استعلام قاعدة البيانات ومسار ملف الإعدادات، بحجة تسهيل التصحيح على العملاء. ما الحكم المهني؟",
        questionEn:
          "A public API returns the full internal error message to clients, including the database query and config file path, to ease client debugging. What is the professional judgment?",
        optionsAr: [
          "مقبول ما دامت الرسالة لا تحوي كلمات مرور صريحة",
          "مقبول في بيئة التطوير فقط ويُبقى في الإنتاج للعملاء الموثوقين",
          "يُخفى الاستعلام ويُبقى مسار الملف لأنه معلومة تشغيلية عادية",
          "تسريب أمني: السلسلة كاملة للسجلات الداخلية بمعرّف طلب، والعميل يرى رسالة عامة ورمزًا مستقرًا ومعرّف الطلب فقط",
        ],
        optionsEn: [
          "Acceptable as long as the message contains no explicit passwords",
          "Acceptable in development only, kept in production for trusted clients",
          "Hide the query but keep the file path as ordinary operational information",
          "A security leak: the full chain belongs in internal logs with a request ID; the client sees only a generic message, stable code, and request ID",
        ],
        answer: 3,
        explanationAr:
          "الرسائل الداخلية ترسم خريطة النظام للمهاجم؛ التصحيح يكون بمعرّف طلب يربط شكوى العميل بسجلّك الكامل دون كشف شيء.",
        explanationEn:
          "Internal messages map the system for attackers; debugging works via a request ID correlating the client's complaint with your full log, revealing nothing.",
      },
      {
        questionAr:
          "دالة تحقق من إدخال مستخدم تنهار بـ`panic` عند بريد غير صالح، ووسيط أعلى يستردها ويحوّلها إلى `400`. تعمل المنظومة، فما الاعتراض التصميمي؟",
        questionEn:
          "A user-input validation function panics on an invalid email, and middleware above recovers it into a 400. The system works, so what is the design objection?",
        optionsAr: [
          "لا اعتراض؛ هذا هو الاستخدام المقصود لـ`panic` و`recover` في `Go`",
          "الاعتراض أدائي فقط؛ الانهيار أبطأ من إرجاع خطأ بقليل",
          "بريد غير صالح حالة متوقعة يصنعها مستخدم، فهي خطأ يُرجَع بعقد معلن؛ الانهيار للمستحيل برمجيًا، وتحويله استثناءً متنكرًا يخفي المسارات والأنواع",
          "الاعتراض أن الوسيط يجب أن يسترد في كل دالة لا عند الحد فقط",
        ],
        optionsEn: [
          "No objection; this is the intended use of panic and recover in Go",
          "The objection is only performance; panicking is slightly slower than returning an error",
          "An invalid email is an expected user-created state, so it is a returned error with a declared contract; panic is for programmer impossibility, and disguising it as an exception hides paths and types",
          "The objection is that middleware should recover in every function, not only at the boundary",
        ],
        answer: 2,
        explanationAr:
          "الحد الفاصل: المتوقع خطأ مرجع بعقد مرئي، والمستحيل انهيار يُسترد عند الحد؛ خلطهما يعيد أسوأ الاستثناءات بلا مزاياها.",
        explanationEn:
          "The dividing line: the expected is a returned error with a visible contract, the impossible is a panic recovered at the boundary; mixing them recreates the worst of exceptions without their benefits.",
      },
      {
        questionAr:
          "مكتبة تنشر ثلاثين خطأ حارسًا لكل فشل داخلي محتمل «لأقصى مرونة للمستدعين»، وبعد سنة لا تستطيع تغيير أي تفصيل داخلي دون كسر عملائها. ما الدرس؟",
        questionEn:
          "A library publishes thirty sentinel errors for every possible internal failure 'for maximum caller flexibility', and a year later cannot change any internal detail without breaking clients. What is the lesson?",
        optionsAr: [
          "الحراس عقود عامة دائمة تُنشَر بحساب لما يتصرف المستدعي بناءً عليه فعلًا، وتُترجم التفاصيل الداخلية عند الحدود بدل نشرها",
          "المشكلة في عدد الحراس فقط؛ عشرة حراس حد آمن دائمًا",
          "كان يجب نشر الحراس كسلاسل نصية حتى يسهل تغييرها لاحقًا",
          "الحراس يجب أن تكون خاصة ويصل إليها المستدعي بالتأكيد النوعي",
        ],
        optionsEn: [
          "Sentinels are permanent public contracts published sparingly for what callers genuinely act on, with internal details translated at boundaries instead of published",
          "The problem is only the count; ten sentinels is always a safe limit",
          "The sentinels should have been published as strings so they are easy to change later",
          "Sentinels should be private, reached by callers through type assertion",
        ],
        answer: 0,
        explanationAr:
          "كل حارس منشور التزام لا يُسحب؛ المرونة الحقيقية عقد صغير مستقر وترجمة داخلية حرة خلفه.",
        explanationEn:
          "Every published sentinel is an unwithdrawable commitment; real flexibility is a small stable contract with free internal translation behind it.",
      },
    ],
  },
  {
    slug: "go-generics",
    titleAr:
      "العموميات في `Go`: معاملات الأنواع والقيود، وحزم `slices` و`maps` و`cmp`، ومتى لا تستخدم العموميات أصلًا",
    titleEn:
      "Generics in Go: type parameters and constraints, the slices, maps, and cmp packages, and when not to use generics at all",
    summaryAr:
      "العموميات (`Generics`) منذ `Go 1.18` تتيح دوال وأنواعًا تعمل على أنواع متعددة بأمان ترجمة كامل، بلا `any` وتأكيدات خطرة وبلا نسخ كود لكل نوع. القيود (`Constraints`) تعلن ما يجب أن يدعمه النوع: ترتيب للمقارنة، أو عمليات عددية، أو دوال بعينها. حزم `slices` و`maps` و`cmp` هي الوجه اليومي للعموميات في المكتبة القياسية. لكن درس `Go` الأهم ضبط النفس: واجهة صغيرة غالبًا أبسط من معامل نوع، والعموميات لخوارزميات وحاويات حقيقية لا لزخرفة كل دالة. نتعلم الحكم بين الأداتين بمعايير عملية.",
    summaryEn:
      "Generics since Go 1.18 allow functions and types working over multiple types with full compile-time safety, without any and dangerous assertions and without copying code per type. Constraints declare what a type must support: ordering for comparison, numeric operations, or specific methods. The slices, maps, and cmp packages are generics' daily face in the standard library. But Go's key lesson is restraint: a small interface is often simpler than a type parameter, and generics are for real algorithms and containers, not decorating every function. We learn to judge between the two tools by practical criteria.",
    duration: "105 دقيقة",
    source: "https://go.dev/doc/tutorial/generics",
    prerequisitesAr: [
      "درس الواجهات: الرضا الضمني و`any` وتأكيدات الأنواع وكلفتها.",
      "درس الشرائح والخرائط وحزمة `slices` التي ستفهم بنيتها الآن.",
      "خبرة دوال عادية بأنواع خرسانية لتقارن ما تضيفه معاملات الأنواع.",
    ],
    prerequisitesEn: [
      "The interfaces lesson: implicit satisfaction, any, type assertions, and their cost.",
      "The slices and maps lesson and the slices package whose construction you will now understand.",
      "Experience with ordinary concrete-typed functions to compare what type parameters add.",
    ],
    objectivesAr: [
      "كتابة دوال عامة بمعاملات أنواع واستنتاج الأنواع من الوسائط.",
      "تعريف قيود بواجهات تجمع أنواعًا وعمليات، وفهم `comparable` وقيود الترتيب.",
      "استخدام `slices` و`maps` و`cmp` بطلاقة في كود يومي حقيقي.",
      "بناء نوع حاوية عام آمن الأنواع دون `any`.",
      "الحكم متى تكفي واجهة صغيرة ومتى تستحق العموميات كلفتها.",
    ],
    objectivesEn: [
      "Write generic functions with type parameters and type inference from arguments.",
      "Define constraints with interfaces uniting types and operations, understanding comparable and ordering constraints.",
      "Use slices, maps, and cmp fluently in real daily code.",
      "Build a type-safe generic container without any.",
      "Judge when a small interface suffices and when generics earn their cost.",
    ],
    explanationAr: [
      "معامل النوع يعلن في أقواس مربعة بعد اسم الدالة: `func Map[T, U any](in []T, f func(T) U) []U`، والقيد بعد كل معامل يحدد ما يجوز فعله به. المترجم **يستنتج** الأنواع من الوسائط غالبًا فتستدعي `Map(nums, double)` بلا ذكر أنواع، ويولّد نسخًا متخصصة أو مشتركة داخليًا بأمان كامل. الفرق عن `any`: لا تأكيد نوع وقت تشغيل، ولا انهيار عند نوع خاطئ، والخطأ يظهر عند الترجمة في موقع الاستدعاء لا في الإنتاج. والفرق عن نسخ الدالة لكل نوع: منطق واحد يُصلح مرة واحدة.",
      "القيد واجهة خاصة قد تجمع دوال وأنواعًا: `type Number interface { ~int | ~float64 }` تعني أي نوع أساسه `int` أو `float64`، وعلامة `~` تشمل الأنواع المعرّفة فوق الأساس. `comparable` قيد مدمج لما يدعم `==` كمفاتيح خرائط ومقارنات مساواة، وقيود الترتيب في `cmp.Ordered` لما يدعم `<`. صمّم القيد بأضيق ما تحتاجه الخوارزمية فعلًا: دالة تجمع تحتاج جمعًا لا كل العمليات، وقيد واسع يستبعد أنواعًا صالحة بلا سبب. القيود لا تُستخدم أنواعًا عادية للمتغيرات غالبًا؛ مكانها معاملات الأنواع.",
      "وجه العموميات اليومي مكتبة قياسية: `slices.Sort` و`Contains` و`Clone` و`Index`، و`maps.Keys` و`Values` و`Clone`، و`cmp.Compare` و`Or` و`Less`. قبلها كانت هذه عمليات يدوية مكررة أو واجهات بطيئة؛ الآن سطر واحد آمن. اكتب دوالك العامة بنفس الروح: تحويل وتصفية وتجميع وبحث على شرائح أي نوع، وحاويات ككومة (`Stack`) أو مجموعة (`Set`) آمنة. لكن احذر إعادة اختراع ما في المكتبة؛ ابحث في `slices` و`maps` أولًا قبل كتابة مساعد عام جديد.",
      "ضبط النفس هو الدرس: إن كانت الدالة تحتاج سلوكًا — قراءة، كتابة، إغلاق — فواجهة صغيرة أبسط وأكثر مرونة، لأنها تقبل أنواعًا لم تُكتب بعد دون إعادة ترجمة. العموميات تتألق حين العلاقة بين أنواع مدخلات ومخرجات يجب حفظها: تحويل شريحة `T` إلى `U`، أو حاوية تحفظ نوع عنصرها، أو خوارزمية عددية على أنواع أعداد. قاعدة عملية: ابدأ خرسانيًا، وعمّم عند التكرار الثالث الحقيقي لا المتخيل، وإن وجدت نفسك تكتب قيودًا معقدة لدالة بسيطة فالأداة خاطئة غالبًا.",
    ],
    explanationEn: [
      "A type parameter is declared in square brackets after the function name: func Map[T, U any](in []T, f func(T) U) []U, and the constraint after each parameter bounds what may be done with it. The compiler usually **infers** types from arguments, so you call Map(nums, double) naming no types, generating specialized or shared instantiations internally with full safety. Unlike any: no runtime type assertion, no crash on wrong type, and errors appear at compile time at the call site, not in production. Unlike copying the function per type: one logic fixed once.",
      "A constraint is a special interface possibly uniting methods and types: type Number interface { ~int | ~float64 } means any type whose underlying type is int or float64, and ~ includes types defined over the base. comparable is the built-in constraint for what supports ==, like map keys and equality checks, and ordering constraints live in cmp.Ordered for what supports <. Design the constraint as narrow as the algorithm truly needs: a summing function needs addition, not every operation, and an over-wide constraint excludes valid types for no reason. Constraints are generally not used as ordinary variable types; their place is type parameters.",
      "Generics' daily face is the standard library: slices.Sort, Contains, Clone, Index; maps.Keys, Values, Clone; cmp.Compare, Or, Less. Before, these were repeated manual operations or slow interfaces; now one safe line. Write your generic functions in the same spirit: transform, filter, reduce, and search over slices of any type, and containers like a type-safe Stack or Set. But beware reinventing the library; search slices and maps first before writing a new generic helper.",
      "Restraint is the lesson: if a function needs behavior—reading, writing, closing—a small interface is simpler and more flexible, accepting types not yet written without recompilation. Generics shine when a relationship between input and output types must be preserved: transforming []T to []U, a container preserving its element type, or a numeric algorithm over number types. Practical rule: start concrete, generalize at the third real repetition, not an imagined one, and if you find yourself writing complex constraints for a simple function, the tool is probably wrong.",
    ],
    sections: [
      {
        title: {
          ar: "دوال عامة للتحويل والتصفية والتجميع",
          en: "Generic transform, filter, and reduce functions",
        },
        paragraphs: {
          ar: [
            "ثلاث دوال عامة تعمل على أي نوع: تحويل يغيّر نوع العنصر، وتصفية بشرط، وتجميع بقيمة ابتدائية. لاحظ الاستنتاج: لا ذكر لأنواع عند الاستدعاء، والمترجم يتحقق أن دالة التحويل تطابق عناصر الشريحة تمامًا. هذا ما كان يُكتب بـ`any` وتأكيدات تنهار وقت التشغيل، أو يُنسخ لكل نوع فيتفرع الإصلاح.",
            "لاحظ حجز سعة النتائج مسبقًا في التحويل والتصفية؛ العموميات لا تعفي من عادات الأداء، ودالة عامة تُستدعى كثيرًا يجب أن تكون كفؤة كالخرسانية.",
          ],
          en: [
            "Three generic functions over any type: transform changing element type, filter by predicate, and reduce with an initial value. Note inference: no types named at call sites, and the compiler verifies the transform function matches slice elements exactly. This was previously written with any and runtime-crashing assertions, or copied per type so fixes diverged.",
            "Note pre-reserved result capacity in transform and filter; generics do not exempt you from performance habits, and a frequently called generic function must be as efficient as a concrete one.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import "fmt"

func Map[T, U any](in []T, f func(T) U) []U {
	out := make([]U, 0, len(in))
	for _, v := range in {
		out = append(out, f(v))
	}
	return out
}

func Filter[T any](in []T, keep func(T) bool) []T {
	out := make([]T, 0, len(in))
	for _, v := range in {
		if keep(v) {
			out = append(out, v)
		}
	}
	return out
}

func Reduce[T, U any](in []T, init U, f func(U, T) U) U {
	acc := init
	for _, v := range in {
		acc = f(acc, v)
	}
	return acc
}

func main() {
	nums := []int{1, 2, 3, 4, 5, 6}
	evens := Filter(nums, func(n int) bool { return n%2 == 0 })
	labels := Map(evens, func(n int) string { return fmt.Sprintf("n=%d", n) })
	total := Reduce(evens, 0, func(acc, n int) int { return acc + n })
	fmt.Println("evens:", evens)
	fmt.Println("labels:", labels)
	fmt.Println("total:", total)
}`,
          explanation: {
            ar: "تصفية وتحويل وتجميع بأنواع مستنتجة وأمان ترجمة كامل، بلا `any` ولا تأكيد واحد.",
            en: "Filter, transform, and reduce with inferred types and full compile-time safety, with no any and not one assertion.",
          },
          expectedOutput: "evens: [2 4 6]; labels: [n=2 n=4 n=6]; total: 12.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ابحث في المكتبة قبل كتابة مساعد عام",
            en: "Note: search the library before writing a generic helper",
          },
          body: {
            ar: "حزمتا `slices` و`maps` تغطيان الفرز والبحث والنسخ والحذف والمفاتيح والقيم؛ مساعدك العام الجديد يجب أن يضيف ما لا يوجد، لا أن يكرره باسم آخر.",
            en: "The slices and maps packages cover sorting, searching, cloning, deleting, keys, and values; your new generic helper must add what does not exist, not repeat it under another name.",
          },
        },
      },
      {
        title: {
          ar: "قيود عددية وترتيب: خوارزمية واحدة لأنواع كثيرة",
          en: "Numeric and ordering constraints: one algorithm for many types",
        },
        paragraphs: {
          ar: [
            "قيد `Number` يجمع أسس الأعداد الصحيحة والعشرية بعلامة `~` فتشمل أنواعًا معرّفة كدرجة حرارة أو مبلغ فوق `float64`. دالة مجموع وأكبر قيمة تعملان على `int` و`float64` ونوع معرّف، والمترجم يرفض سلسلة عند الاستدعاء لا عند التشغيل. هذا هو الاستخدام الكلاسيكي للعموميات: خوارزمية عددية واحدة بلا نسخ وبلا فقدان أنواع.",
            "صمّم القيد بأضيق عملية لازمة: مجموع يحتاج `+` وصفرًا، وأكبر يحتاج ترتيبًا. قيد يجمع كل شيء يستبعد أنواعًا تستطيع العملية المطلوبة فعلًا، فيضيّق إعادة الاستخدام بلا مكسب.",
          ],
          en: [
            "The Number constraint unites integer and float bases with ~, including defined types like a temperature or amount over float64. Sum and maximum functions work over int, float64, and a defined type, and the compiler rejects a string at the call, not at runtime. This is generics' classic use: one numeric algorithm without copying and without losing types.",
            "Design the constraint with the narrowest needed operation: sum needs + and zero, maximum needs ordering. A constraint bundling everything excludes types that can do the required operation, narrowing reuse for no gain.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import "fmt"

type Number interface {
	~int | ~int64 | ~float64
}

func Sum[T Number](nums []T) T {
	var total T
	for _, n := range nums {
		total += n
	}
	return total
}

func Max[T Number](nums []T) T {
	best := nums[0]
	for _, n := range nums[1:] {
		if n > best {
			best = n
		}
	}
	return best
}

type Celsius float64

func main() {
	fmt.Println("int sum:", Sum([]int{1, 2, 3, 4}))
	fmt.Println("float sum:", Sum([]float64{1.5, 2.25}))
	temps := []Celsius{21.5, 30.0, 18.0}
	fmt.Println("max temp:", Max(temps))
}`,
          explanation: {
            ar: "قيد واحد بعلامة `~` شمل الأعداد ونوع حرارة معرّفًا، فعملت الخوارزميتان على الكل بأمان أنواع.",
            en: "One ~ constraint covered numbers and a defined temperature type, so both algorithms worked over all with type safety.",
          },
          expectedOutput: "int sum: 10; float sum: 3.75; max temp: 30.",
        },
        table: {
          title: {
            ar: "جدول قرار: عموميات أم واجهة أم خرساني؟",
            en: "Decision table: generics, interface, or concrete?",
          },
          headers: {
            ar: ["الموقف", "الأداة", "لماذا", "احذر"],
            en: ["Situation", "Tool", "Why", "Watch out"],
          },
          rows: [
            {
              cellsAr: [
                "حاوية تحفظ نوع عنصرها",
                "عموميات",
                "أمان بلا تأكيدات",
                "لا تعمّم قبل تكرار حقيقي",
              ],
              cellsEn: [
                "Container preserving element type",
                "Generics",
                "Safety without assertions",
                "Do not generalize before real repetition",
              ],
            },
            {
              cellsAr: [
                "سلوك قراءة/كتابة/إغلاق",
                "واجهة صغيرة",
                "تقبل أنواعًا مستقبلية",
                "واجهة ضخمة عند المنفّذ",
              ],
              cellsEn: [
                "Read/write/close behavior",
                "Small interface",
                "Accepts future types",
                "Giant interface at implementer",
              ],
            },
            {
              cellsAr: [
                "خوارزمية عددية لأنواع أعداد",
                "عموميات بقيد ضيق",
                "منطق واحد آمن",
                "قيد واسع يستبعد صالحًا",
              ],
              cellsEn: [
                "Numeric algorithm over number types",
                "Generics, narrow constraint",
                "One safe logic",
                "Wide constraint excludes valid types",
              ],
            },
            {
              cellsAr: [
                "نوع واحد معروف اليوم",
                "خرساني بسيط",
                "أوضح وأسهل تصحيحًا",
                "تعميم متخيل يعقّد",
              ],
              cellsEn: [
                "One known type today",
                "Simple concrete",
                "Clearer, easier to debug",
                "Imagined generalization complicates",
              ],
            },
            {
              cellsAr: [
                "تحويل `[]T` إلى `[]U`",
                "عموميات بمعاملين",
                "علاقة أنواع محفوظة",
                "`any` يفقد العلاقة والأمان",
              ],
              cellsEn: [
                "Transform []T to []U",
                "Generics, two parameters",
                "Type relationship preserved",
                "any loses relationship and safety",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قيود معقدة لدالة بسيطة علامة أداة خاطئة",
            en: "Warning: complex constraints for a simple function signal the wrong tool",
          },
          body: {
            ar: "إن احتجت صفحات قيود لتمرير سلوك بسيط، فالواجهة الصغيرة هي الجواب غالبًا؛ العموميات للعلاقات بين الأنواع لا لتمرير السلوك.",
            en: "If you need pages of constraints to pass simple behavior, a small interface is usually the answer; generics are for relationships between types, not passing behavior.",
          },
        },
      },
      {
        title: {
          ar: "حاوية عامة آمنة: كومة ومجموعة بلا `any`",
          en: "A type-safe generic container: stack and set without any",
        },
        paragraphs: {
          ar: [
            "كومة عامة تحفظ نوع عنصرها: دفع وسحب يرجعان النوع نفسه، وسحب الفارغة يرجع قيمة صفرية و`ok` كاذبة بدل انهيار. ومجموعة بمفتاح `comparable` تمنع التكرار. قبل العموميات كانت هذه الحاويات `any` مع تأكيد عند كل سحب ينهار عند خطأ نوع، أو نسخًا لكل نوع عنصر.",
            "لاحظ تصفير موضع العنصر المسحوب قبل تقصير الشريحة حتى لا يحتفظ بمؤشر يمنع جمع القمامة؛ تفصيل صغير في حاويات المؤشرات يفرق في خوادم طويلة العمر.",
          ],
          en: [
            "A generic stack preserves its element type: push and pop return the same type, and popping empty returns a zero value and false ok instead of crashing. A set with comparable keys prevents duplicates. Before generics these containers were any with an assertion per pop crashing on type error, or copies per element type.",
            "Note zeroing the popped element's slot before shortening the slice so it retains no pointer blocking garbage collection; a small detail in pointer containers that matters in long-lived servers.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import "fmt"

type Stack[T any] struct{ items []T }

func (s *Stack[T]) Push(v T) { s.items = append(s.items, v) }

func (s *Stack[T]) Pop() (T, bool) {
	if len(s.items) == 0 {
		var zero T
		return zero, false
	}
	last := len(s.items) - 1
	v := s.items[last]
	var zero T
	s.items[last] = zero // تحرير المرجع لجامع القمامة
	s.items = s.items[:last]
	return v, true
}

type Set[T comparable] struct{ m map[T]bool }

func NewSet[T comparable](values ...T) Set[T] {
	s := Set[T]{m: make(map[T]bool)}
	for _, v := range values {
		s.m[v] = true
	}
	return s
}

func (s Set[T]) Contains(v T) bool { return s.m[v] }
func (s Set[T]) Len() int          { return len(s.m) }

func main() {
	var st Stack[string]
	st.Push("first")
	st.Push("second")
	top, ok := st.Pop()
	fmt.Println("popped:", top, ok)
	tags := NewSet("go", "api", "go", "web")
	fmt.Println("unique tags:", tags.Len(), "has go:", tags.Contains("go"))
}`,
          explanation: {
            ar: "كومة سلاسل ومجموعة وسوم آمنتا الأنواع تمامًا، والتكرار في المجموعة اندمج، والسحب الفارغ آمن بـ`ok`.",
            en: "A string stack and tag set fully type-safe, set duplicates merged, and empty pop safe via ok.",
          },
          expectedOutput: "popped: second true; unique tags: 3 has go: true.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عمّم عند التكرار الثالث الحقيقي",
            en: "Tip: generalize at the third real repetition",
          },
          body: {
            ar: "ابدأ خرسانيًا واضحًا، فإذا تكرر المنطق نفسه لنوع ثالث حقيقي فالعموميات نضجت؛ التعميم الاستباقي لتكرار متخيل كلفة قراءة بلا مكسب.",
            en: "Start clear and concrete; when the same logic repeats for a third real type, generics have ripened; preemptive generalization for imagined repetition costs readability for no gain.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: تعميم كل دالة لمجرد الإمكان",
          en: "Trap: generalizing every function merely because you can",
        },
        body: {
          ar: "معاملات أنواع بلا علاقة أنواع حقيقية تعقّد القراءة والتصحيح ورسائل الأخطاء. اسأل: ما علاقة الأنواع التي أحفظها؟ بلا جواب، خرساني أو واجهة.",
          en: "Type parameters without a real type relationship complicate reading, debugging, and error messages. Ask: what type relationship am I preserving? No answer means concrete or interface.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: قيد واسع يستبعد أنواعًا صالحة",
          en: "Trap: an over-wide constraint excluding valid types",
        },
        body: {
          ar: "اشتراط عمليات لا تستخدمها الخوارزمية يمنع أنواعًا تستطيع المطلوب. ضيّق القيد لأقل عملية لازمة، ووسّعه عند حاجة حقيقية لاحقة.",
          en: "Requiring operations the algorithm never uses blocks types that can do what is needed. Narrow the constraint to the least necessary operation; widen later on real need.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: `any` وتأكيدات على بيانات خارجية بدل عموميات أو تحقق",
          en: "Security trap: any and assertions on external data instead of generics or validation",
        },
        body: {
          ar: "تأكيد نوع مباشر على مدخل عميل ينهار عند شكل غير متوقع. العموميات تحفظ الأنواع داخليًا، وحدود الإدخال تتحقق صراحة قبل أي تأكيد بصيغة `ok`.",
          en: "A direct type assertion on client input crashes on unexpected shape. Generics preserve types internally, and input boundaries validate explicitly before any ok-form assertion.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: بحث وتجميع عامان بمفتاح",
          en: "Exercise 1: generic search and group-by-key",
        },
        prompt: {
          ar: "اكتب دالة بحث عامة ترجع موضع عنصر أو سالب واحد، ودالة تجميع عامة تصنّف عناصر بمفتاح تستخرجه دالة، وطبّقهما على أعداد وكلمات بحسب طولها.",
          en: "Write a generic search returning an element's index or -1, and a generic group-by classifying elements by a key extracted by a function; apply them to numbers and to words by length.",
        },
        requirements: {
          ar: [
            "بحث بقيد `comparable` وتجميع بمفتاح `comparable` أيضًا.",
            "استنتاج أنواع عند الاستدعاء دون ذكرها صراحة.",
            "خرج يثبت البحث الناجح والفاشل والتجميع الصحيح.",
          ],
          en: [
            "Search with comparable constraint and grouping with a comparable key too.",
            "Type inference at call sites without naming types explicitly.",
            "Output proving successful and failed search and correct grouping.",
          ],
        },
        hint: {
          ar: "التجميع خريطة من مفتاح إلى شريحة عناصر، والإلحاق يعيد الكتابة للخريطة كل مرة.",
          en: "Grouping is a map from key to element slice, and appending writes back to the map each time.",
        },
        solution: {
          language: "go",
          code: `package main

import "fmt"

func Index[T comparable](items []T, target T) int {
	for i, v := range items {
		if v == target {
			return i
		}
	}
	return -1
}

func GroupBy[T any, K comparable](items []T, key func(T) K) map[K][]T {
	out := make(map[K][]T)
	for _, v := range items {
		k := key(v)
		out[k] = append(out[k], v)
	}
	return out
}

func main() {
	fmt.Println("index of 30:", Index([]int{10, 20, 30}, 30))
	fmt.Println("index of go:", Index([]string{"rust", "go"}, "go"))
	fmt.Println("index of missing:", Index([]int{1, 2}, 99))
	byLen := GroupBy([]string{"go", "api", "web", "db"}, func(s string) int { return len(s) })
	fmt.Println("len2:", byLen[2], "len3:", byLen[3])
}`,
          explanation: {
            ar: "بحث وتجميع عامان بأنواع مستنتجة، والتجميع بمفتاح طول الكلمة أعطى مجموعتين صحيحتين.",
            en: "Generic search and grouping with inferred types; grouping by word length gave two correct groups.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: حكم عموميات مقابل واجهة ببرنامج",
          en: "Exercise 2: judging generics vs interface in a program",
        },
        prompt: {
          ar: "نفّذ مهمتين: عدّ عناصر أي شريحة تحقق شرطًا بدالة عامة، وكتابة رسالة لأي وجهة بواجهة صغيرة، واشرح في تعليقات لماذا اخترت كل أداة لمهمتها.",
          en: "Implement two tasks: counting elements of any slice satisfying a predicate with a generic function, and writing a message to any destination with a small interface; explain in comments why you chose each tool for its task.",
        },
        requirements: {
          ar: [
            "عدّ عام يحفظ علاقة نوع العنصر بشرطه.",
            "واجهة كتابة صغيرة تقبل وجهتين مختلفتين على الأقل.",
            "تعليق حكم صريح لكل اختيار يذكر علاقة الأنواع أو السلوك.",
          ],
          en: [
            "Generic count preserving the element-type relationship with its predicate.",
            "A small writer interface accepting at least two different destinations.",
            "An explicit judgment comment per choice naming type relationship or behavior.",
          ],
        },
        hint: {
          ar: "العدّ علاقة أنواع بين شريحة وشرطها فعموميات؛ الكتابة سلوك تقبله وجهات مستقبلية فواجهة.",
          en: "Counting is a type relationship between slice and predicate, so generics; writing is behavior future destinations accept, so interface.",
        },
        solution: {
          language: "go",
          code: `package main

import (
	"fmt"
	"strings"
)

// Generics: نوع مسند يجب يطابق نوع عنصر slice.
func Count[T any](items []T, keep func(T) bool) int {
	n := 0
	for _, v := range items {
		if keep(v) {
			n++
		}
	}
	return n
}

// واجهة: كتابة سلوك؛ أي وجهة مستقبلية تستطيع تحقيقه.
type Writer interface{ WriteString(string) (int, error) }

func announce(w Writer, msg string) {
	_, _ = w.WriteString(msg + "\\n")
}

func main() {
	nums := []int{1, 2, 3, 4, 5, 6}
	fmt.Println("evens:", Count(nums, func(n int) bool { return n%2 == 0 }))
	var buf strings.Builder
	announce(&buf, "hello from interface")
	fmt.Print(buf.String())
}`,
          explanation: {
            ar: "العدّ حفظ علاقة الأنواع بالعموميات، والكتابة قبلت وجهة بسلوكها عبر واجهة صغيرة، وكل اختيار مبرر بطبيعة مهمته.",
            en: "Counting preserved the type relationship via generics, writing accepted a destination by behavior via a small interface, each choice justified by its task's nature.",
          },
        },
      },
    ],
    takeawaysAr: [
      "العموميات أمان ترجمة كامل بلا `any` ولا تأكيدات ولا نسخ لكل نوع.",
      "القيود تعلن أضيق ما تحتاجه الخوارزمية، و`~` تشمل الأنواع المعرّفة فوق الأساس.",
      "حزم `slices` و`maps` و`cmp` وجه العموميات اليومي فابحث فيها أولًا.",
      "واجهة صغيرة للسلوك، وعموميات لعلاقات الأنواع والحاويات والخوارزميات.",
      "ابدأ خرسانيًا وعمّم عند التكرار الثالث الحقيقي لا المتخيل.",
    ],
    takeawaysEn: [
      "Generics give full compile-time safety without any, assertions, or per-type copies.",
      "Constraints declare the narrowest the algorithm needs, and ~ includes types defined over the base.",
      "The slices, maps, and cmp packages are generics' daily face; search them first.",
      "A small interface for behavior; generics for type relationships, containers, and algorithms.",
      "Start concrete and generalize at the third real repetition, not an imagined one.",
    ],
    glossary: [
      {
        term: "Type Parameter",
        definition: {
          ar: "معامل نوع في أقواس مربعة يجعل الدالة أو النوع يعمل على أنواع متعددة بأمان.",
          en: "A type parameter in square brackets letting a function or type work over multiple types safely.",
        },
      },
      {
        term: "Constraint",
        definition: {
          ar: "واجهة خاصة تحدد ما يجب أن يدعمه النوع من عمليات أو أنواع أساسية.",
          en: "A special interface specifying what operations or underlying types a type must support.",
        },
      },
      {
        term: "Type Inference",
        definition: {
          ar: "استنتاج المترجم لأنواع المعاملات من الوسائط فلا تُذكر عند الاستدعاء غالبًا.",
          en: "The compiler inferring type arguments from arguments so they are usually unnamed at call sites.",
        },
      },
      {
        term: "Comparable",
        definition: {
          ar: "قيد مدمج لما يدعم المساواة `==` كمفاتيح الخرائط وعناصر المجموعات.",
          en: "The built-in constraint for what supports == equality, like map keys and set elements.",
        },
      },
      {
        term: "Instantiation",
        definition: {
          ar: "توليد المترجم نسخة متخصصة أو مشتركة من الدالة العامة لنوع بعينه.",
          en: "The compiler generating a specialized or shared version of a generic function for a specific type.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// go-generics-demo.js
// يحاكي map/filter/reduce عامة ومكدس آمن نوع.
const nums = [1, 2, 3, 4, 5, 6];
const evens = nums.filter(n => n % 2 === 0);
const labels = evens.map(n => "n=" + n);
const total = evens.reduce((a, n) => a + n, 0);
console.log("evens:", evens.join(","));
console.log("labels:", labels.join(","));
console.log("total:", total);
const stack = [];
stack.push("first"); stack.push("second");
console.log("popped:", stack.pop());
console.log("Go generics: same logic, compile-time type safety, no any");`,
    quiz: [
      {
        questionAr:
          "حاوية كومة تُكتب بـ`any` وتأكيد عند كل سحب ينهار أحيانًا عند نوع خاطئ. ما الحل الأصيل؟",
        questionEn:
          "A stack container written with any and an assertion per pop sometimes crashes on wrong type. What is the idiomatic fix?",
        optionsAr: [
          "تأكيد بصيغة `ok` وتجاهل الفشل بصمت عند السحب",
          "كومة عامة `Stack[T]` تحفظ نوع عنصرها فيتحقق المترجم عند الدفع والسحب",
          "نسخ الكومة يدويًا لكل نوع عنصر مستخدم",
          "تخزين العناصر سلاسل وتحويلها عند الحاجة",
        ],
        optionsEn: [
          "An ok-form assertion silently ignoring failure on pop",
          "A generic Stack[T] preserving its element type so the compiler checks push and pop",
          "Manually copying the stack per element type used",
          "Storing elements as strings and converting when needed",
        ],
        answer: 1,
        explanationAr:
          "الحاويات حالة العموميات الكلاسيكية: علاقة نوع العنصر بين الدفع والسحب يجب أن يحفظها المترجم لا التأكيدات.",
        explanationEn:
          "Containers are generics' classic case: the element-type relationship between push and pop must be preserved by the compiler, not assertions.",
      },
      {
        questionAr:
          "دالة تحتاج كتابة بايتات لأي وجهة مستقبلية، ومهندس يقترح معاملات أنواع وقيودًا معقدة. ما الحكم؟",
        questionEn:
          "A function needs to write bytes to any future destination, and an engineer proposes type parameters and complex constraints. What is the judgment?",
        optionsAr: [
          "عموميات دائمًا أحدث فهي أفضل في كل موضع",
          "`any` مع تأكيد عند كل كتابة أبسط الحلول",
          "نسخ الدالة لكل وجهة معروفة اليوم",
          "واجهة صغيرة كـ`io.Writer`؛ السلوك مكانه الواجهات لا العموميات",
        ],
        optionsEn: [
          "Generics are always newer so always better everywhere",
          "any with an assertion per write is the simplest solution",
          "Copy the function per destination known today",
          "A small interface like io.Writer; behavior belongs to interfaces, not generics",
        ],
        answer: 3,
        explanationAr:
          "الواجهة تقبل أنواعًا لم تُكتب بعد بسلوكها، بينما العموميات تحفظ علاقات أنواع؛ اختيار الأداة بطبيعة المهمة.",
        explanationEn:
          "An interface accepts not-yet-written types by behavior, while generics preserve type relationships; choose the tool by the task's nature.",
      },
      {
        questionAr:
          "قيد دالة مجموع يشترط كل العمليات العددية والمقارنات رغم أنها تجمع فقط، فيُرفض نوع صالح للجمع. ما الإصلاح؟",
        questionEn:
          "A sum function's constraint requires all numeric operations and comparisons though it only adds, rejecting a type valid for addition. What is the fix?",
        optionsAr: [
          "ضيّق القيد لأضيق عملية لازمة فعلًا وهي الجمع والصفر",
          "حوّل كل الأنواع إلى `float64` قبل الجمع دائمًا",
          "استخدم `any` وتأكيدًا داخل الدالة لكل نوع",
          "انسخ الدالة للنوع المرفوض وحده",
        ],
        optionsEn: [
          "Narrow the constraint to the least operation truly needed: addition and zero",
          "Always convert all types to float64 before summing",
          "Use any with an assertion inside the function per type",
          "Copy the function for the rejected type alone",
        ],
        answer: 0,
        explanationAr:
          "القيد الواسع يستبعد صالحًا بلا مكسب؛ أضيق قيد كافٍ يوسّع إعادة الاستخدام ويوضح حاجة الخوارزمية.",
        explanationEn:
          "An over-wide constraint excludes valid types for no gain; the narrowest sufficient constraint widens reuse and clarifies the algorithm's need.",
      },
      {
        questionAr:
          "فريق يعمّم كل دالة جديدة استباقيًا فتتعقد القراءة ورسائل الأخطاء بلا تكرار حقيقي. ما القاعدة العملية؟",
        questionEn:
          "A team preemptively generalizes every new function, complicating reading and error messages with no real repetition. What is the practical rule?",
        optionsAr: [
          "عمّم دائمًا فالمرونة المستقبلية تستحق أي كلفة قراءة",
          "امنع العموميات نهائيًا وانسخ الكود لكل نوع",
          "ابدأ خرسانيًا وعمّم عند التكرار الثالث الحقيقي لا المتخيل",
          "استخدم `any` في كل مكان فهو أبسط من الاثنين",
        ],
        optionsEn: [
          "Always generalize; future flexibility is worth any readability cost",
          "Ban generics entirely and copy code per type",
          "Start concrete and generalize at the third real repetition, not an imagined one",
          "Use any everywhere; it is simpler than both",
        ],
        answer: 2,
        explanationAr:
          "التعميم الاستباقي كلفة حاضرة لمكسب متخيل؛ التكرار الحقيقي وحده يثبت أن العلاقة تستحق معامل نوع.",
        explanationEn:
          "Preemptive generalization is present cost for imagined gain; only real repetition proves the relationship deserves a type parameter.",
      },
    ],
  },
];
