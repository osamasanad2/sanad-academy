// اختبار جاهزية المشروع الختامي: 4 أسئلة لكل كورس من أكثر 15 كورسًا طلبًا،
// بتوزيع ثابت: فهم مفاهيمي، تتبّع شيفرة/مخرجات، تصحيح خطأ أو أمن،
// وقرار في سيناريو واقعي. كل شرح يبيّن لماذا الخيار المضلّل الأشهر خاطئ،
// ومواضع الإجابة الصحيحة وأطوال الخيارات متوازنة عمدًا.
import type { LessonQuizQuestion } from "@/data/course-types";

export type CapstoneQuizKind = "concept" | "tracing" | "debugging" | "scenario";

export type CapstoneQuizQuestion = LessonQuizQuestion & {
  kind: CapstoneQuizKind;
};

export const capstoneQuizKindLabels: Record<
  CapstoneQuizKind,
  { ar: string; en: string }
> = {
  concept: { ar: "فهم مفاهيمي", en: "Concept" },
  tracing: { ar: "تتبّع شيفرة", en: "Code tracing" },
  debugging: { ar: "تصحيح خطأ وأمن", en: "Debugging & security" },
  scenario: { ar: "قرار في سيناريو", en: "Scenario decision" },
};

export const capstoneQuizzes: Record<string, CapstoneQuizQuestion[]> = {
  html: [
    {
      kind: "concept",
      questionAr: "ما الفرق الجوهري بين `<section>` و`<div>` في HTML الدلالية؟",
      questionEn:
        "What is the core difference between `<section>` and `<div>` in semantic HTML?",
      optionsAr: [
        "`<section>` قسم موضوعي له عنوان، و`<div>` حاوية عامة بلا معنى",
        "`<div>` أسرع دائمًا في كل المتصفحات الحديثة في الاستخدام العملي اليومي",
        "`<section>` يُستخدم للصور فقط دون النصوص",
        "لا فرق؛ كلاهما حاوية بلا معنى إطلاقًا",
      ],
      optionsEn: [
        "`<section>` is a thematic section with a heading; `<div>` is a generic container",
        "`<div>` is always faster in every modern browser in everyday practical use",
        "`<section>` is only for images, never for text",
        "No difference; both are meaningless containers",
      ],
      answer: 0,
      explanationAr:
        "العنصر الدلالي يصف معنى المحتوى لقارئات الشاشة ومحركات البحث. الخيار المضلّل «لا فرق» خاطئ لأن `<section>` ينشئ قسمًا موضوعيًا متوقعًا له عنوان، بينما `<div>` للتجميع البصري فقط.",
      explanationEn:
        "Semantic elements describe meaning to screen readers and search engines. The tempting “no difference” is wrong: `<section>` is a thematic section expected to have a heading, while `<div>` is only for visual grouping.",
    },
    {
      kind: "tracing",
      questionAr:
        "ماذا يحدث عند النقر على زر `<button>حفظ</button>` داخل `<form>` دون سمة type؟",
      questionEn:
        "What happens when clicking `<button>Save</button>` inside a `<form>` with no type attribute?",
      optionsAr: [
        "لا يحدث شيء حتى تضيف JavaScript",
        "يُرسل النموذج لأن النوع الافتراضي submit",
        "يُغلق الصفحة ويحذف بيانات النموذج",
        "يتحول الزر تلقائيًا إلى حقل إدخال نصي عند التطبيق الفعلي للمشروع",
      ],
      optionsEn: [
        "Nothing happens until you add JavaScript",
        "The form submits, because the default type is submit",
        "The page closes and deletes the form data",
        "The button turns into a text input automatically when actually applying the project",
      ],
      answer: 1,
      explanationAr:
        'النوع الافتراضي للزر داخل نموذج هو submit فيُرسل النموذج ويعيد تحميل الصفحة غالبًا. المضلّل «لا يحدث شيء» ينسى هذا الافتراضي؛ للأزرار الجانبية اكتب type="button" صراحة.',
      explanationEn:
        'A button\'s default type inside a form is submit, so it submits and usually reloads. The tempting “nothing happens” forgets this default; write type="button" explicitly for side actions.',
    },
    {
      kind: "debugging",
      questionAr:
        "صورة زخرفية بحتة بجانب عنوان واضح: ما قيمة alt الصحيحة ولماذا؟",
      questionEn:
        "A purely decorative image beside a clear heading: what alt value is correct, and why?",
      optionsAr: [
        'alt="صورة" حتى يعرف القارئ بوجودها',
        "حذف سمة alt نهائيًا من وسم الصورة",
        'alt="" فارغة حتى تتخطاها قارئات الشاشة',
        "alt باسم ملف الصورة كما هو على القرص في بيئة العمل الحقيقية عادة",
      ],
      optionsEn: [
        'alt="image" so readers know it exists',
        "Remove the alt attribute from the img tag",
        'alt="" empty so screen readers skip it',
        "alt set to the image file name on disk in a real working environment usually",
      ],
      answer: 2,
      explanationAr:
        "القيمة الفارغة تعلن أن الصورة زخرفية فتتخطاها التقنيات المساعدة. المضلّل حذف السمة خاطئ: عندها قد تقرأ قارئات الشاشة اسم الملف، وهو ضجيج بلا معلومة.",
      explanationEn:
        "An empty alt declares the image decorative so assistive tech skips it. The tempting option of removing alt is wrong: screen readers may then read the file name, which is noise.",
    },
    {
      kind: "scenario",
      questionAr:
        "عميل يريد نموذج عضوية يعمل حتى لو تعطّلت JavaScript. ما القرار الصحيح؟",
      questionEn:
        "A client wants a membership form that works even if JavaScript fails. What is the right call?",
      optionsAr: [
        "استبدال النموذج بصورة فيها بريد للتواصل من الناحية العملية للمبتدئ",
        "إخفاء النموذج حتى تتحمل كل المكتبات",
        "بناء النموذج كاملًا بـJavaScript فقط",
        "نموذج HTML حقيقي بتحقق مدمج ثم تحسين بـJavaScript",
      ],
      optionsEn: [
        "Replace the form with an image showing an email from a beginner's practical viewpoint",
        "Hide the form until every library loads",
        "Build the whole form in JavaScript only",
        "A real HTML form with built-in validation, enhanced by JavaScript",
      ],
      answer: 3,
      explanationAr:
        "التحسين التدريجي يعني أساسًا يعمل بلا JavaScript ثم طبقة تحسين فوقه. المضلّل البناء بـJavaScript فقط يجعل النموذج يختفي عند أول خطأ شبكة أو تعطيل.",
      explanationEn:
        "Progressive enhancement means a base that works without JavaScript, then an enhancement layer. The tempting JavaScript-only build makes the form vanish at the first network error.",
    },
  ],
  css: [
    {
      kind: "concept",
      questionAr: "ما وزن الأولوية (Specificity) للمحدد `nav .link:hover`؟",
      questionEn: "What is the specificity of the selector `nav .link:hover`?",
      optionsAr: [
        "(0, 2, 1): فئتان وعنصر واحد",
        "(0, 1, 2): فئة واحدة وعنصران",
        "(1, 0, 1): معرّف واحد وعنصر",
        "(0, 3, 0): ثلاث فئات كاملة",
      ],
      optionsEn: [
        "(0, 2, 1): two classes and one element",
        "(0, 1, 2): one class and two elements",
        "(1, 0, 1): one ID and one element",
        "(0, 3, 0): three full classes",
      ],
      answer: 0,
      explanationAr:
        "الفئة .link والفئة الزائفة :hover في خانة الفئات (2)، وعنصر nav في خانة العناصر (1). المضلّل (0,1,2) يخطئ بعدّ :hover عنصرًا وهي فئة زائفة.",
      explanationEn:
        "The class .link and pseudo-class :hover count as classes (2); nav is one element (1). The tempting (0,1,2) miscounts :hover as an element; it is a pseudo-class.",
    },
    {
      kind: "tracing",
      questionAr:
        "بطاقة فيها `margin-inline-start: 1rem` داخل صفحة عربية RTL: أين تظهر المسافة؟",
      questionEn:
        "A card has `margin-inline-start: 1rem` on an Arabic RTL page: where does the space appear?",
      optionsAr: [
        "على اليسار دائمًا مهما كان الاتجاه",
        "على اليمين لأن بداية السطر يمينًا",
        "في الأعلى لأن inline تعني عموديًا",
        "لا تظهر حتى تضيف خاصية position",
      ],
      optionsEn: [
        "On the left always, whatever the direction",
        "On the right, because the line starts there",
        "On top, because inline means vertical",
        "Nowhere until you add a position property",
      ],
      answer: 1,
      explanationAr:
        "الخصائص المنطقية تتبع اتجاه الكتابة: بداية السطر في RTL هي اليمين. المضلّل «اليسار دائمًا» يصف margin-left الفيزيائية لا المنطقية.",
      explanationEn:
        "Logical properties follow writing direction: inline-start in RTL is the right. The tempting “always left” describes physical margin-left, not the logical property.",
    },
    {
      kind: "debugging",
      questionAr: "نص يفيض خارج بطاقته على الجوال. ما أول إصلاح آمن تجرّبه؟",
      questionEn:
        "Text overflows its card on mobile. What is the first safe fix to try?",
      optionsAr: [
        "position: absolute للنص خارج البطاقة",
        "تصغير الخط إلى 8px في كل الشاشات",
        "overflow-wrap: anywhere مع max-width: 100%",
        "إخفاء البطاقة كاملة على الشاشات الصغيرة في أغلب حالات الاستخدام",
      ],
      optionsEn: [
        "position: absolute the text outside the card",
        "Shrink the font to 8px on every screen",
        "overflow-wrap: anywhere with max-width: 100%",
        "Hide the whole card on small screens in most usage situations",
      ],
      answer: 2,
      explanationAr:
        "الفيض غالبًا من كلمة أو رابط طويل لا ينكسر؛ overflow-wrap يسمح بكسره داخل الحاوية. المضلّل تصغير الخط يعالج العرض لا السبب ويضر القراءة.",
      explanationEn:
        "Overflow usually comes from a long unbreakable word or link; overflow-wrap lets it break inside the container. The tempting font shrink treats the symptom and harms readability.",
    },
    {
      kind: "scenario",
      questionAr: "فريق يريد وضعًا داكنًا دون نسخ كل القواعد. ما القرار الأفضل؟",
      questionEn:
        "A team wants dark mode without duplicating every rule. What is the best decision?",
      optionsAr: [
        "قلب الألوان بـfilter: invert على الصفحة عند بناء المشروع الختامي",
        "صور خلفية داكنة بدل تغيير الألوان",
        "ملف CSS ثانٍ كامل للوضع الداكن",
        "متغيرات ألوان تُبدَّل قيمها بسمة data-theme",
      ],
      optionsEn: [
        "Invert colours with filter: invert on the page when building the capstone project",
        "Dark background images instead of colour changes",
        "A second complete CSS file for dark mode",
        "Colour variables whose values switch via data-theme",
      ],
      answer: 3,
      explanationAr:
        "الرموز التصميمية في متغيرات تعني تبديل القيم في مكان واحد. المضلّل filter: invert يقلب الصور والألوان الدلالية أيضًا فيفسد المعنى والتباين.",
      explanationEn:
        "Design tokens as variables mean switching values in one place. The tempting filter: invert also flips images and semantic colours, breaking meaning and contrast.",
    },
  ],
  javascript: [
    {
      kind: "concept",
      questionAr: 'ما الفرق بين `==` و`===` عند مقارنة `"5"` بالعدد 5؟',
      questionEn:
        'What is the difference between `==` and `===` comparing `"5"` with the number 5?',
      optionsAr: [
        "`==` يعيد true بتحويل النوع، و`===` يعيد false",
        "`===` يعيد true و`==` يعيد false دائمًا في الاستخدام العملي اليومي",
        "لا فرق إلا في سرعة التنفيذ فقط",
        "كلاهما يعيد false لأن النوع مختلف",
      ],
      optionsEn: [
        "`==` returns true via type coercion; `===` returns false",
        "`===` returns true and `==` always returns false in everyday practical use",
        "No difference except execution speed",
        "Both return false because types differ",
      ],
      answer: 0,
      explanationAr:
        "المساواة الرخوة == تحوّل الأنواع قبل المقارنة فتخفي أخطاء؛ الصارمة === تقارن النوع والقيمة. المضلّل «كلاهما false» ينسى تحويل النوع في ==.",
      explanationEn:
        "Loose equality == coerces types before comparing and hides bugs; strict === compares type and value. The tempting “both false” forgets coercion in ==.",
    },
    {
      kind: "tracing",
      questionAr:
        "ما ناتج: `const a=[1,2]; const b=a; b.push(3); console.log(a.length)`؟",
      questionEn:
        "What prints: `const a=[1,2]; const b=a; b.push(3); console.log(a.length)`?",
      optionsAr: [
        "2 لأن b نسخة مستقلة من a",
        "3 لأن b مرجع لنفس المصفوفة",
        "خطأ لأن a ثابتة لا تتغير أبدًا",
        "undefined لأن push لا تعيد قيمة",
      ],
      optionsEn: [
        "2, because b is an independent copy of a",
        "3, because b references the same array",
        "An error, because const a can never change",
        "undefined, because push returns nothing",
      ],
      answer: 1,
      explanationAr:
        "الإسناد ينسخ المرجع لا المصفوفة، فالتعديل عبر b يظهر في a. المضلّل «const لا تتغير» خاطئ: const تمنع إعادة الإسناد لا تعديل المحتوى.",
      explanationEn:
        "Assignment copies the reference, not the array, so mutating via b shows in a. The tempting “const never changes” is wrong: const blocks reassignment, not mutation.",
    },
    {
      kind: "debugging",
      questionAr:
        "تعرض اسم مستخدم قادمًا من إدخال حر. ما الطريقة الآمنة ضد XSS؟",
      questionEn:
        "You display a username from free input. What is the safe way against XSS?",
      optionsAr: [
        "تشفير الاسم بـBase64 قبل إظهاره",
        "innerHTML مباشرة لأنه الأسرع عرضًا عند التطبيق الفعلي للمشروع",
        "textContent لأنه يعرض النص دون تنفيذه",
        "حذف المسافات من الاسم قبل العرض",
      ],
      optionsEn: [
        "Base64-encode the name before showing it",
        "innerHTML directly, because it renders fastest when actually applying the project",
        "textContent, because it shows text without executing it",
        "Strip spaces from the name before display",
      ],
      answer: 2,
      explanationAr:
        "textContent يعامل القيمة كنص خام فلا تُفسَّر وسومًا أو سكربتات. المضلّل innerHTML ينفّذ أي HTML مزروع في الإدخال وهو باب XSS الكلاسيكي.",
      explanationEn:
        "textContent treats the value as raw text, never parsed as tags or scripts. The tempting innerHTML executes any planted HTML — the classic XSS door.",
    },
    {
      kind: "scenario",
      questionAr: "قائمة مهام من 5000 عنصر بطيئة عند كل ضغطة. ما القرار الأول؟",
      questionEn:
        "A 5,000-item task list lags on every keystroke. What is the first decision?",
      optionsAr: [
        "حذف البحث من الواجهة نهائيًا فورًا في بيئة العمل الحقيقية عادة",
        "نقل كل شيء إلى الخادم دون قياس",
        "إعادة رسم القائمة كاملة عند كل حرف",
        "قياس أولًا ثم تصفية/ترقيم وعرض الجزء المرئي",
      ],
      optionsEn: [
        "Remove search from the interface immediately in a real working environment usually",
        "Move everything to the server without measuring",
        "Re-render the whole list on every character",
        "Measure first, then filter/paginate and render the visible part",
      ],
      answer: 3,
      explanationAr:
        "القياس يحدد عنق الزجاجة الحقيقي، وغالبًا رسم آلاف العقد هو المشكلة لا التصفية. المضلّل إعادة الرسم الكاملة هي سبب البطء أصلًا لا حله.",
      explanationEn:
        "Measuring finds the real bottleneck; rendering thousands of nodes is usually the problem, not filtering. The tempting full re-render is the cause, not the cure.",
    },
  ],
  python: [
    {
      kind: "concept",
      questionAr: "ما الفرق بين القائمة list والصف tuple في Python؟",
      questionEn:
        "What is the difference between a list and a tuple in Python?",
      optionsAr: [
        "القائمة قابلة للتعديل والصف ثابت بعد إنشائه",
        "الصف أسرع دائمًا في كل العمليات الممكنة من الناحية العملية للمبتدئ",
        "القائمة للأعداد فقط والصف للنصوص فقط",
        "لا فرق إلا في شكل الأقواس المستخدمة",
      ],
      optionsEn: [
        "A list is mutable; a tuple is fixed after creation",
        "A tuple is always faster at every operation from a beginner's practical viewpoint",
        "Lists are for numbers only; tuples for text only",
        "No difference except the bracket shape used",
      ],
      answer: 0,
      explanationAr:
        "قابلية التعديل هي الفرق الجوهري وتؤثر في الاستخدام كمفتاح قاموس مثلًا. المضلّل «أسرع دائمًا» تعميم غير مضمون ويتجاهل المعنى التصميمي.",
      explanationEn:
        "Mutability is the core difference and affects uses like dict keys. The tempting “always faster” is an unguaranteed generalisation that ignores design meaning.",
    },
    {
      kind: "tracing",
      questionAr: 'ما ناتج التعبير `"" or "default"` في Python؟',
      questionEn: 'What does `"" or "default"` evaluate to in Python?',
      optionsAr: [
        "نص فارغ لأن الأولوية للأول دائمًا في أغلب حالات الاستخدام",
        '"default" لأن النص الفارغ قيمة كاذبة',
        "True لأن or تعيد قيمة منطقية فقط",
        "خطأ لأن or لا تعمل مع النصوص",
      ],
      optionsEn: [
        "Empty string, because the first always wins in most usage situations",
        '"default", because an empty string is falsy',
        "True, because or returns only booleans",
        "An error, because or does not work on strings",
      ],
      answer: 1,
      explanationAr:
        "عامل or يعيد أول قيمة صادقة، والنص الفارغ كاذب فيعيد الثاني. المضلّل True يفترض أن or منطقية فقط، لكنها في Python تعيد إحدى القيمتين نفسها.",
      explanationEn:
        "or returns the first truthy value; an empty string is falsy, so it returns the second. The tempting True assumes or is purely boolean, but Python returns one of the operands.",
    },
    {
      kind: "debugging",
      questionAr: 'لماذا تُمرَّر `newline=""` عند فتح ملف CSV للكتابة بوحدة csv؟',
      questionEn:
        'Why pass `newline=""` when opening a CSV file for writing with the csv module?',
      optionsAr: [
        "لتحويل النص العربي إلى ترميز آمن",
        "لإخفاء الملف عن أنظمة التشغيل الأخرى",
        "لمنع أسطر فارغة زائدة بين الصفوف",
        "لتسريع الكتابة على الأقراص البطيئة",
      ],
      optionsEn: [
        "To convert Arabic text to a safe encoding",
        "To hide the file from other operating systems",
        "To prevent extra blank lines between rows",
        "To speed up writing on slow disks",
      ],
      answer: 2,
      explanationAr:
        "وحدة csv تدير نهايات الأسطر بنفسها؛ ترك الترجمة الافتراضية يضاعفها فيظهر سطر فارغ بين كل صفين على بعض الأنظمة. المضلّل الترميز لا علاقة له بـnewline.",
      explanationEn:
        "The csv module manages line endings itself; default translation doubles them, adding a blank line between rows on some systems. The tempting encoding option is unrelated to newline.",
    },
    {
      kind: "scenario",
      questionAr: "مبالغ مالية في تقرير: float أم Decimal؟ ولماذا؟",
      questionEn: "Money amounts in a report: float or Decimal, and why?",
      optionsAr: [
        "نصوص لأن الأرقام تسبب مشاكل عرض",
        "أعداد صحيحة بالجنيه دون قروش أبدًا عند بناء المشروع الختامي",
        "float لأنه أسرع ودقته كافية للمال",
        "Decimal لأنه عشري دقيق بلا أخطاء ثنائية",
      ],
      optionsEn: [
        "Strings, because numbers cause display problems",
        "Whole pounds only, never any piasters when building the capstone project",
        "float, because it is faster and precise enough",
        "Decimal, because it is exact decimal with no binary error",
      ],
      answer: 3,
      explanationAr:
        "float ثنائي فيمثل 0.1 تقريبيًا وتتراكم الأخطاء في المجاميع. المضلّل «دقته كافية» ينهار عند مطابقة تقرير مالي بقرش واحد فرقًا.",
      explanationEn:
        "float is binary, so 0.1 is approximate and errors accumulate in totals. The tempting “precise enough” collapses when a financial report is off by one piaster.",
    },
  ],
  react: [
    {
      kind: "concept",
      questionAr: "لماذا يجب ألا تعدّل state مباشرة في React؟",
      questionEn: "Why must you not mutate state directly in React?",
      optionsAr: [
        "لأن React قد لا يلاحظ التغيير فلا يعيد الرسم",
        "لأن التعديل المباشر محظور في JavaScript نفسها",
        "لأن state تُحفظ على الخادم تلقائيًا دائمًا",
        "لأن المتصفح يمنع تعديل الكائنات في الذاكرة",
      ],
      optionsEn: [
        "Because React may not notice the change and skip re-rendering",
        "Because direct mutation is banned in JavaScript itself",
        "Because state is always saved on the server",
        "Because browsers block mutating objects in memory",
      ],
      answer: 0,
      explanationAr:
        "React يقارن المرجع؛ تعديل الكائن نفسه يبقي المرجع فيظن أن لا تغيير. المضلّل حظر JavaScript خاطئ: اللغة تسمح، لكن نموذج React يتطلب قيمة جديدة.",
      explanationEn:
        "React compares references; mutating the same object keeps the reference, so it sees no change. The tempting JavaScript ban is wrong: the language allows it, React's model requires a new value.",
    },
    {
      kind: "tracing",
      questionAr:
        "مكوّن يعرض `{items.length && <p>يوجد عناصر</p>}` والقائمة فارغة. ماذا يظهر؟",
      questionEn:
        "A component renders `{items.length && <p>Has items</p>}` and the list is empty. What shows?",
      optionsAr: [
        "لا شيء إطلاقًا كما هو متوقع تمامًا",
        "الرقم 0 ظاهرًا في الصفحة للمستخدم",
        "رسالة خطأ حمراء من React في الواجهة",
        "فقرة فارغة بلا أي محتوى مرئي",
      ],
      optionsEn: [
        "Nothing at all, exactly as expected",
        "The number 0 visible on the page",
        "A red React error message in the UI",
        "An empty paragraph with no visible content",
      ],
      answer: 1,
      explanationAr:
        "طول صفر قيمة كاذبة لكنها رقم يُعرض كما هو. المضلّل «لا شيء» يصح مع false لا مع 0؛ الحل تحويل الشرط إلى items.length > 0.",
      explanationEn:
        "Length zero is falsy but still a number that renders as-is. The tempting “nothing” holds for false, not 0; fix it with items.length > 0.",
    },
    {
      kind: "debugging",
      questionAr:
        'لماذا تفضّل `<button type="button">` على `<div onClick>` لزر حفظ؟',
      questionEn:
        'Why prefer `<button type="button">` over `<div onClick>` for a save action?',
      optionsAr: [
        "لأن onClick محظورة على عناصر div قانونيًا في الاستخدام العملي اليومي",
        "لأن div لا تستقبل نقرات الفأرة أصلًا",
        "لأن الزر الحقيقي يعمل بلوحة المفاتيح وقارئ الشاشة",
        "لأن button أخف حجمًا في ملف HTML دائمًا",
      ],
      optionsEn: [
        "Because onClick is legally banned on div elements in everyday practical use",
        "Because div cannot receive mouse clicks at all",
        "Because a real button works with keyboard and screen readers",
        "Because button is always smaller in the HTML file",
      ],
      answer: 2,
      explanationAr:
        "الزر الحقيقي قابل للتركيز والتفعيل بـEnter وSpace ويُعلن دوره. المضلّل «div لا تستقبل نقرات» خاطئ: تستقبلها بالفأرة فقط وتقصي مستخدمي لوحة المفاتيح.",
      explanationEn:
        "A real button is focusable, activates with Enter/Space, and announces its role. The tempting “div gets no clicks” is wrong: it gets mouse clicks only, excluding keyboard users.",
    },
    {
      kind: "scenario",
      questionAr:
        "بحث يضرب الواجهة البرمجية عند كل حرف ويسبب طلبات متسابقة. الحل؟",
      questionEn:
        "Search hits the API on every keystroke and responses race. The fix?",
      optionsAr: [
        "حفظ كل النتائج في localStorage للأبد عند التطبيق الفعلي للمشروع",
        "زيادة عدد الطلبات حتى يفوز الأسرع",
        "تعطيل البحث حتى يضغط المستخدم زرًا",
        "تأخير debounce وإلغاء الطلبات القديمة عند وصول أحدث",
      ],
      optionsEn: [
        "Cache every result in localStorage forever when actually applying the project",
        "Send more requests so the fastest one wins",
        "Disable search until the user presses a button",
        "Debounce input and ignore stale responses when newer ones arrive",
      ],
      answer: 3,
      explanationAr:
        "التأخير يقلل الطلبات وتجاهل الردود القديمة يمنع عرض نتيجة سابقة فوق الأحدث. المضلّل زيادة الطلبات يفاقم التسابق بدل حله.",
      explanationEn:
        "Debouncing cuts requests and ignoring stale responses stops an old result overwriting the newest. The tempting “more requests” worsens the race instead of fixing it.",
    },
  ],
  sql: [
    {
      kind: "concept",
      questionAr: "ما الفرق بين INNER JOIN وLEFT JOIN عند غياب صف مقابل؟",
      questionEn:
        "What differs between INNER JOIN and LEFT JOIN when no matching row exists?",
      optionsAr: [
        "INNER يحذف الصف، وLEFT يبقيه بقيم NULL",
        "LEFT يحذف الصف، وINNER يبقيه بقيم NULL",
        "كلاهما يبقي الصف لكن بترتيب مختلف",
        "الفرق في السرعة فقط لا في النتائج",
      ],
      optionsEn: [
        "INNER drops the row; LEFT keeps it with NULLs",
        "LEFT drops the row; INNER keeps it with NULLs",
        "Both keep the row, only ordering differs",
        "Only speed differs, never the results",
      ],
      answer: 0,
      explanationAr:
        "LEFT JOIN يبقي كل صفوف الجدول الأيسر ويملأ غياب المقابل بـNULL. المضلّل عكس الاتجاه شائع؛ تذكّر: الجانب المذكور في الاسم هو المحفوظ كاملًا.",
      explanationEn:
        "LEFT JOIN keeps every left-table row, filling missing matches with NULL. The tempting reversed version is common; remember the named side is fully preserved.",
    },
    {
      kind: "tracing",
      questionAr: "جدول فيه أسعار: 10 وNULL و20. ما ناتج AVG(price) في SQL؟",
      questionEn:
        "A table has prices 10, NULL, 20. What does AVG(price) return in SQL?",
      optionsAr: [
        "10 لأن NULL تُحسب صفرًا في المتوسط",
        "15 لأن AVG تتجاهل قيم NULL تمامًا",
        "NULL لأن وجود NULL يفسد أي حساب",
        "خطأ لأن AVG لا تعمل مع NULL أبدًا",
      ],
      optionsEn: [
        "10, because NULL counts as zero in averages",
        "15, because AVG ignores NULL values entirely",
        "NULL, because any NULL poisons every calculation",
        "An error, because AVG never works with NULL",
      ],
      answer: 1,
      explanationAr:
        "دوال التجميع تتجاهل NULL عدا COUNT(*)، فيكون المتوسط (10+20)/2. المضلّل حسابها صفرًا يخفض المتوسط ظلمًا ويخفي غياب البيانات.",
      explanationEn:
        "Aggregate functions ignore NULL except COUNT(*), so the average is (10+20)/2. The tempting zero-count unfairly lowers the average and hides missing data.",
    },
    {
      kind: "debugging",
      questionAr:
        "استعلام بحث يُبنى بدمج إدخال المستخدم نصيًا. ما الخطر والإصلاح؟",
      questionEn:
        "A search query is built by concatenating user input. The risk and fix?",
      optionsAr: [
        "لا خطر ما دام الإدخال من نموذج داخلي",
        "بطء فقط؛ والإصلاح فهرس على عمود البحث",
        "حقن SQL؛ والإصلاح استعلامات معامَلة (parameterized)",
        "تكرار نتائج؛ والإصلاح DISTINCT في الاستعلام في بيئة العمل الحقيقية عادة",
      ],
      optionsEn: [
        "No risk while input comes from an internal form",
        "Only slowness; fix with an index on the search column",
        "SQL injection; fix with parameterised queries",
        "Duplicate results; fix with DISTINCT in the query in a real working environment usually",
      ],
      answer: 2,
      explanationAr:
        "الدمج النصي يجعل الإدخال جزءًا من شيفرة الاستعلام فيُحقن. المضلّل «نموذج داخلي آمن» خاطئ: أي إدخال غير موثوق مهما كان مصدره الظاهري.",
      explanationEn:
        "Concatenation makes input part of the query code, enabling injection. The tempting “internal form is safe” is wrong: any input is untrusted whatever its apparent source.",
    },
    {
      kind: "scenario",
      questionAr:
        "تقرير يومي بطيء على جدول طلبات ضخم يُقرأ كثيرًا ويُكتب قليلًا. القرار؟",
      questionEn:
        "A daily report is slow on a huge orders table read often, written rarely. The decision?",
      optionsAr: [
        "تحويل كل الأعمدة إلى نصوص حرة طويلة",
        "تشغيل التقرير كل ساعة بدل كل يوم",
        "حذف البيانات القديمة دون نسخ احتياطي من الناحية العملية للمبتدئ",
        "فهرس على أعمدة التصفية بعد قياس خطة التنفيذ",
      ],
      optionsEn: [
        "Convert every column to long free text",
        "Run the report hourly instead of daily",
        "Delete old data with no backup at all from a beginner's practical viewpoint",
        "Index the filter columns after measuring the query plan",
      ],
      answer: 3,
      explanationAr:
        "الفهرس يسرّع القراءة مقابل كلفة كتابة مقبولة هنا لأن الكتابة قليلة، والقياس قبل/بعد يثبت الفائدة. المضلّل الحذف يدمر بيانات قد تلزم قانونيًا أو تحليليًا.",
      explanationEn:
        "An index speeds reads at a write cost that is acceptable here since writes are rare, and before/after measurement proves it. The tempting deletion destroys data that may be legally or analytically needed.",
    },
  ],
  "git-github": [
    {
      kind: "concept",
      questionAr: "ما الفرق بين git fetch وgit pull؟",
      questionEn: "What is the difference between git fetch and git pull?",
      optionsAr: [
        "fetch يجلب دون دمج، وpull يجلب ويدمج",
        "pull يجلب دون دمج، وfetch يجلب ويدمج",
        "كلاهما يرفع التعديلات إلى الخادم البعيد",
        "fetch يحذف الفروع المحلية القديمة كلها",
      ],
      optionsEn: [
        "fetch downloads without merging; pull downloads and merges",
        "pull downloads without merging; fetch downloads and merges",
        "Both upload your changes to the remote server",
        "fetch deletes all old local branches",
      ],
      answer: 0,
      explanationAr:
        "fetch آمن للمعاينة قبل الدمج، وpull اختصار لجلب ثم دمج. المضلّل عكسهما شائع؛ تذكّر أن pull يسحب التغييرات إلى فرعك الحالي فعلًا.",
      explanationEn:
        "fetch is safe for previewing before merging; pull is fetch plus merge. The tempting reversal is common; remember pull actually pulls changes into your current branch.",
    },
    {
      kind: "tracing",
      questionAr:
        "عدّلت ملفًا ثم نفذت git stash ثم git stash pop. ماذا يحدث لتعديلك؟",
      questionEn:
        "You edit a file, run git stash, then git stash pop. What happens to your edit?",
      optionsAr: [
        "يضيع نهائيًا ولا يمكن استرجاعه أبدًا",
        "يعود إلى مجلد العمل كما كان قبل الإخفاء",
        "يُرفع تلقائيًا إلى المستودع البعيد فورًا",
        "يتحول إلى commit جديد في الفرع الحالي",
      ],
      optionsEn: [
        "It is lost forever and can never return",
        "It returns to the working tree as before stashing",
        "It is uploaded to the remote repository instantly",
        "It becomes a new commit on the current branch",
      ],
      answer: 1,
      explanationAr:
        "stash يحفظ التعديلات جانبًا مؤقتًا وpop يعيدها ويحذف النسخة المخزنة. المضلّل الضياع النهائي يخلط بين stash والحذف؛ التعديل محفوظ حتى تستعيده أو تحذفه صراحة.",
      explanationEn:
        "stash shelves changes temporarily and pop restores them, dropping the stored copy. The tempting permanent loss confuses stash with deletion; changes stay until you restore or explicitly drop them.",
    },
    {
      kind: "debugging",
      questionAr: "رفعت ملف .env فيه مفتاح سري إلى GitHub بالخطأ. أول خطواتك؟",
      questionEn:
        "You accidentally pushed a .env file with a secret key to GitHub. First steps?",
      optionsAr: [
        "تغيير اسم الملف حتى لا يلاحظه أحد",
        "حذف الملف في commit جديد والاطمئنان تمامًا في أغلب حالات الاستخدام",
        "إبطال المفتاح فورًا ثم حذفه من السجل وإضافة .gitignore",
        "جعل المستودع خاصًا وترك المفتاح كما هو",
      ],
      optionsEn: [
        "Rename the file so nobody notices it",
        "Delete the file in a new commit and relax completely in most usage situations",
        "Revoke the key immediately, purge it from history, add .gitignore",
        "Make the repository private and leave the key as-is",
      ],
      answer: 2,
      explanationAr:
        "المفتاح المكشوف يُعدّ مسرّبًا فورًا حتى لو حُذف، لأن السجل والنسخ تحتفظ به. المضلّل الحذف في commit جديد يترك السر في التاريخ قابلًا للاسترجاع.",
      explanationEn:
        "An exposed key counts as leaked immediately even if deleted, because history and clones retain it. The tempting delete-in-new-commit leaves the secret recoverable in history.",
    },
    {
      kind: "scenario",
      questionAr:
        "ميزة كبيرة ستستغرق أسبوعًا والفريق يدفع إلى main يوميًا. أسلوب العمل؟",
      questionEn:
        "A big feature takes a week while the team pushes to main daily. Working style?",
      optionsAr: [
        "نسخ المستودع كاملًا والعمل منعزلًا شهرًا",
        "إيقاف الفريق عن الدفع حتى تنتهي الميزة",
        "العمل على main مباشرة والدفع عند الانتهاء عند بناء المشروع الختامي",
        "فرع ميزة مع دمج main فيه دوريًا وطلب دمج مبكر مسودة",
      ],
      optionsEn: [
        "Copy the whole repository and work isolated for a month",
        "Stop the team pushing until the feature is done",
        "Work directly on main and push when finished when building the capstone project",
        "A feature branch, merging main in regularly, with an early draft PR",
      ],
      answer: 3,
      explanationAr:
        "الدمج الدوري يبقي التعارضات صغيرة والمسودة المبكرة تجلب ملاحظات قبل فوات الأوان. المضلّل العمل على main يعرض الجميع لشيفرة نصف منجزة أو تعارض ضخم أخيرًا.",
      explanationEn:
        "Regular merging keeps conflicts small and an early draft brings feedback in time. The tempting direct-on-main exposes everyone to half-finished code or one huge final conflict.",
    },
  ],
  "networking-fundamentals": [
    {
      kind: "concept",
      questionAr: "متى تختار UDP بدل TCP في تطبيق حقيقي؟",
      questionEn: "When do you choose UDP over TCP in a real application?",
      optionsAr: [
        "عندما تهم السرعة والحداثة أكثر من فقد حزمة",
        "عندما تنقل ملفًا بنكيًا حساسًا للتدقيق",
        "عندما تريد تشفيرًا مدمجًا في البروتوكول في الاستخدام العملي اليومي",
        "عندما تحتاج ضمان وصول كل بايت مرتبًا",
      ],
      optionsEn: [
        "When speed and freshness matter more than a lost packet",
        "When transferring an audit-sensitive bank file",
        "When you want encryption built into the protocol in everyday practical use",
        "When every byte must arrive guaranteed and ordered",
      ],
      answer: 0,
      explanationAr:
        "UDP بلا إعادة إرسال ولا ترتيب، فيناسب البث والألعاب حيث الحزمة المتأخرة عديمة القيمة. المضلّل ضمان الوصول هو تعريف TCP لا UDP.",
      explanationEn:
        "UDP has no retransmission or ordering, suiting streaming and games where a late packet is worthless. The tempting guaranteed delivery is TCP's definition, not UDP's.",
    },
    {
      kind: "tracing",
      questionAr: "شبكة 192.168.1.0/26: كم عنوان مضيف صالحًا فيها؟",
      questionEn: "Network 192.168.1.0/26: how many usable host addresses?",
      optionsAr: [
        "64 عنوانًا صالحًا للمضيفين كلها",
        "62 عنوانًا بعد استبعاد الشبكة والبث",
        "32 عنوانًا لأن القناع يقسم النطاق نصفين",
        "254 عنوانًا مثل أي شبكة منزلية عادية",
      ],
      optionsEn: [
        "64 usable host addresses in total",
        "62, after excluding network and broadcast",
        "32, because the mask halves the range",
        "254, like any ordinary home network",
      ],
      answer: 1,
      explanationAr:
        "يبقى 6 بتات للمضيف: 64 عنوانًا ناقص عنوان الشبكة وعنوان البث يساوي 62. المضلّل 64 ينسى العنوانين المحجوزين في كل شبكة فرعية تقليدية.",
      explanationEn:
        "Six host bits remain: 64 addresses minus network and broadcast equals 62. The tempting 64 forgets the two reserved addresses in every classic subnet.",
    },
    {
      kind: "debugging",
      questionAr:
        "جهاز يصل إلى الإنترنت بالعنوان الرقمي ولا يصل بالأسماء. أين العطل غالبًا؟",
      questionEn:
        "A device reaches the internet by IP but not by name. Where is the fault likely?",
      optionsAr: [
        "في سعة القرص أو ذاكرة الجهاز العشوائية عند التطبيق الفعلي للمشروع",
        "في كابل الشبكة أو منفذ السويتش نفسه",
        "في إعدادات DNS أو خادم الأسماء المستخدم",
        "في بطاقة الشاشة أو تعريف الصوت بالجهاز",
      ],
      optionsEn: [
        "In disk capacity or the device's RAM when actually applying the project",
        "In the network cable or switch port itself",
        "In the DNS settings or name server used",
        "In the graphics card or audio driver",
      ],
      answer: 2,
      explanationAr:
        "نجاح العنوان الرقمي يثبت سلامة الاتصال والتوجيه، وفشل الأسماء يشير إلى ترجمة DNS. المضلّل الكابل كان سيقطع الاتصالين معًا لا الأسماء فقط.",
      explanationEn:
        "IP success proves connectivity and routing work; name failure points at DNS resolution. The tempting cable fault would break both, not names only.",
    },
    {
      kind: "scenario",
      questionAr:
        "مكتب يريد عزل شبكة الضيوف عن شبكة الموظفين بلا أجهزة إضافية. الحل؟",
      questionEn:
        "An office wants guest Wi-Fi isolated from staff network with no extra hardware. The solution?",
      optionsAr: [
        "إخفاء اسم الشبكة SSID عن الجميع",
        "تقليل قوة إشارة الواي فاي للنصف",
        "كلمة مرور أطول لشبكة واحدة مشتركة في بيئة العمل الحقيقية عادة",
        "VLAN منفصلة للضيوف مع قواعد جدار ناري",
      ],
      optionsEn: [
        "Hiding the SSID name from everyone",
        "Halving the Wi-Fi signal strength",
        "A longer password for one shared network in a real working environment usually",
        "A separate guest VLAN with firewall rules",
      ],
      answer: 3,
      explanationAr:
        "VLAN تفصل حركة الضيوف منطقيًا والجدار الناري يمنع عبورها لشبكة الموظفين. المضلّل إخفاء SSID ليس حماية؛ الشبكة تظل قابلة للاكتشاف والاتصال.",
      explanationEn:
        "A VLAN logically separates guest traffic and firewall rules block crossing to staff. The tempting hidden SSID is not protection; the network stays discoverable and joinable.",
    },
  ],
  "cybersecurity-foundations": [
    {
      kind: "concept",
      questionAr: "ما مبدأ أقل صلاحية (Least Privilege) عمليًا؟",
      questionEn: "What is the principle of least privilege in practice?",
      optionsAr: [
        "منح كل حساب ما يحتاجه فقط لأداء مهمته",
        "حذف كل الحسابات غير المستخدمة أسبوعيًا",
        "تشفير كل الملفات بكلمة مرور واحدة",
        "منح الجميع صلاحية مدير لتسهيل العمل",
      ],
      optionsEn: [
        "Give each account only what its task requires",
        "Delete all unused accounts every week",
        "Encrypt every file with one password",
        "Give everyone admin rights to ease work",
      ],
      answer: 0,
      explanationAr:
        "تقليل الصلاحية يقلل أثر اختراق أي حساب واحد. المضلّل صلاحية المدير للجميع يجعل أي حساب مخترق سيطرة كاملة على المنظمة.",
      explanationEn:
        "Limiting privilege limits the blast radius of any single compromised account. The tempting admin-for-everyone turns any breach into full organisational control.",
    },
    {
      kind: "tracing",
      questionAr:
        "سجل دخول: 12 محاولة فاشلة لحساب admin من عنوان واحد خلال دقائق. تفسيرك؟",
      questionEn:
        "Auth log: 12 failed admin sign-ins from one address within minutes. Your reading?",
      optionsAr: [
        "نشاط طبيعي لمستخدم نسي كلمة مروره من الناحية العملية للمبتدئ",
        "محاولة تخمين كلمات مرور تستحق الحظر والتنبيه",
        "عطل في خادم الوقت يكرر السجلات",
        "نسخ احتياطي مجدول يعمل كالمعتاد",
      ],
      optionsEn: [
        "Normal activity by a user who forgot a password from a beginner's practical viewpoint",
        "A password-guessing attempt deserving block and alert",
        "A time-server fault duplicating log lines",
        "A scheduled backup running as usual",
      ],
      answer: 1,
      explanationAr:
        "تركيز الفشل على حساب حساس من مصدر واحد نمط هجوم تخمين كلاسيكي. المضلّل نسيان كلمة المرور لا يستهدف admin عادة بهذا الإيقاع الآلي.",
      explanationEn:
        "Concentrated failures on a sensitive account from one source is a classic guessing pattern. The tempting forgotten password rarely targets admin at machine pace.",
    },
    {
      kind: "debugging",
      questionAr:
        "موظف يتلقى رسالة عاجلة تطلب تحويلًا وتغيير بيانات بنكية. أول إجراء؟",
      questionEn:
        "An employee gets an urgent message requesting a transfer and bank-detail change. First action?",
      optionsAr: [
        "تحويل مبلغ صغير أولًا لاختبار الحساب",
        "التنفيذ فورًا لأن الرسالة من المدير ظاهريًا",
        "التحقق عبر قناة مستقلة معروفة قبل أي تحويل",
        "الرد على الرسالة نفسها لطلب التأكيد",
      ],
      optionsEn: [
        "Transfer a small amount first to test the account",
        "Execute at once, since it appears to be from the manager",
        "Verify via a known independent channel before any transfer",
        "Reply to the same message asking for confirmation",
      ],
      answer: 2,
      explanationAr:
        "الاستعجال وتغيير البيانات البنكية علامتا احتيال مدير تنفيذي؛ التحقق المستقل يكسر الخدعة. المضلّل الرد على الرسالة نفسها يسأل المحتال نفسه أن يؤكد احتياله.",
      explanationEn:
        "Urgency plus bank-detail changes are CEO-fraud hallmarks; independent verification breaks the trick. The tempting reply-to-same-message asks the fraudster to confirm their own fraud.",
    },
    {
      kind: "scenario",
      questionAr: "منظمة صغيرة بميزانية محدودة: أين تستثمر أولًا أمنيًا؟",
      questionEn:
        "A small organisation with a tight budget: where to invest first in security?",
      optionsAr: [
        "غرفة عمليات أمن تعمل على مدار الساعة في أغلب حالات الاستخدام",
        "شهادة امتثال دولية قبل أي إجراء عملي",
        "جدار ناري مؤسسي باهظ بكل الميزات",
        "مصادقة ثنائية ونسخ احتياطي مختبر وتحديثات",
      ],
      optionsEn: [
        "A round-the-clock security operations centre in most usage situations",
        "An international compliance certificate before any action",
        "An expensive enterprise firewall with every feature",
        "MFA, tested backups, and patching",
      ],
      answer: 3,
      explanationAr:
        "أغلب الاختراقات تدخل بكلمات مرور مسرّبة وثغرات غير محدثة، والنسخ المختبر ينقذ من الفدية. المضلّل الجدار الباهظ لا يوقف دخولًا ببيانات صحيحة مسرّبة.",
      explanationEn:
        "Most breaches enter via leaked passwords and unpatched flaws, and tested backups save you from ransomware. The tempting expensive firewall does not stop sign-in with valid leaked credentials.",
    },
  ],
  linux: [
    {
      kind: "concept",
      questionAr: "ما معنى صلاحيات الملف rwxr-x--- لمالكه ومجموعته والآخرين؟",
      questionEn:
        "What do file permissions rwxr-x--- mean for owner, group, and others?",
      optionsAr: [
        "المالك كامل، المجموعة قراءة وتنفيذ، الآخرون لا شيء",
        "الجميع يقرأ ويكتب وينفّذ بلا أي قيد",
        "المالك قراءة فقط، والآخرون صلاحية كاملة عند بناء المشروع الختامي",
        "الملف مشفر ولا يفتح إلا بكلمة مرور",
      ],
      optionsEn: [
        "Owner full; group read/execute; others nothing",
        "Everyone can read, write, and execute freely",
        "Owner read-only; others full permission when building the capstone project",
        "The file is encrypted and needs a password",
      ],
      answer: 0,
      explanationAr:
        "ثلاث ثلاثيات: مالك rwx، مجموعة r-x، آخرون ---. المضلّل «الجميع كامل» يصف rwxrwxrwx وهي أخطر إعداد شائع يجب تجنبه.",
      explanationEn:
        "Three triplets: owner rwx, group r-x, others ---. The tempting “everyone full” describes rwxrwxrwx, a dangerous setting to avoid.",
    },
    {
      kind: "tracing",
      questionAr: 'ما ناتج الأمر: `echo "a b c" | wc -w`؟',
      questionEn: 'What does `echo "a b c" | wc -w` print?',
      optionsAr: [
        "5 لأنها تعدّ الحروف والمسافات معًا في الاستخدام العملي اليومي",
        "3 لأن wc -w تعدّ الكلمات المفصولة بمسافات",
        "1 لأن السطر كله يُعدّ كلمة واحدة",
        "خطأ لأن الأنبوب لا يعمل مع echo",
      ],
      optionsEn: [
        "5, because it counts letters and spaces together in everyday practical use",
        "3, because wc -w counts space-separated words",
        "1, because the whole line counts as one word",
        "An error, because pipes do not work with echo",
      ],
      answer: 1,
      explanationAr:
        "الأنبوب يمرر مخرجات echo إلى wc، وخيار -w يعدّ الكلمات: ثلاث. المضلّل 5 يخلط بين عدّ الكلمات وعدّ الحروف الذي يفعله -c.",
      explanationEn:
        "The pipe feeds echo output into wc, and -w counts words: three. The tempting 5 confuses word count with character count, which is -c.",
    },
    {
      kind: "debugging",
      questionAr:
        'سكربت نسخ احتياطي يحذف ملفات قديمة بـrm -rf "$DIR"/*. ما الخطر إن كان DIR فارغًا؟',
      questionEn:
        'A backup script deletes old files with rm -rf "$DIR"/*. What if DIR is empty?',
      optionsAr: [
        "يتوقف السكربت وينتظر إدخال المستخدم",
        "لا خطر؛ الأمر يفشل بأمان دائمًا",
        "قد يحذف من جذر النظام أو مجلد العمل الحالي",
        "يتحول الأمر تلقائيًا إلى نسخ احتياطي عند التطبيق الفعلي للمشروع",
      ],
      optionsEn: [
        "The script stops and waits for user input",
        "No risk; the command always fails safely",
        "It may delete from the system root or current directory",
        "The command turns into a backup automatically when actually applying the project",
      ],
      answer: 2,
      explanationAr:
        "متغير فارغ يجعل المسار /* أو ./* فيحذف ما لا يجب. المضلّل «يفشل بأمان» وهم؛ الحماية بـset -u والتحقق أن المسار غير فارغ وداخل مجلد مقصود.",
      explanationEn:
        "An empty variable turns the path into /* or ./*, deleting what it must not. The tempting “fails safely” is a myth; guard with set -u and a non-empty, intended-path check.",
    },
    {
      kind: "scenario",
      questionAr: "خادم يمتلئ قرصه كل أسبوع. خطوتك الأولى قبل الحذف؟",
      questionEn:
        "A server disk fills every week. Your first step before deleting anything?",
      optionsAr: [
        "إعادة تشغيل الخادم وانتظار الأسبوع القادم في بيئة العمل الحقيقية عادة",
        "ترقية القرص دون معرفة سبب الامتلاء",
        "حذف أكبر مجلد فورًا لتوفير المساحة",
        "قياس الاستهلاك بـdf وdu لتحديد المستهلك الحقيقي",
      ],
      optionsEn: [
        "Reboot the server and wait for next week in a real working environment usually",
        "Upgrade the disk without knowing the cause",
        "Delete the largest folder immediately to free space",
        "Measure with df and du to find the real consumer",
      ],
      answer: 3,
      explanationAr:
        "القياس يفرّق بين سجلات متنامية ونسخ متراكمة وبيانات حقيقية، ولكل علاج مختلف. المضلّل الحذف الفوري قد يمحو بيانات أو أدلة عطل تحتاجها.",
      explanationEn:
        "Measuring distinguishes growing logs, piled backups, and real data — each needs a different fix. The tempting instant deletion may erase data or fault evidence you need.",
    },
  ],
  java: [
    {
      kind: "concept",
      questionAr:
        "ما الفرق بين الواجهة interface والكلاس المجرد abstract class؟",
      questionEn: "What differs between an interface and an abstract class?",
      optionsAr: [
        "الواجهة عقد سلوك، والمجرد أساس مشترك بحالة وسلوك",
        "لا فرق إطلاقًا؛ كلاهما يُورَّث بنفس الطريقة من الناحية العملية للمبتدئ",
        "المجرد لا يمكن أن يحتوي أي دالة منفذة",
        "الواجهة تُستخدم للمتغيرات فقط دون دوال",
      ],
      optionsEn: [
        "An interface is a behaviour contract; an abstract class is a shared base with state and behaviour",
        "No difference at all; both are inherited identically from a beginner's practical viewpoint",
        "An abstract class can contain no implemented methods",
        "Interfaces are only for variables, never methods",
      ],
      answer: 0,
      explanationAr:
        "الكلاس ينفّذ واجهات متعددة لكنه يرث كلاسًا واحدًا، والمجرد يشارك حالة وشيفرة. المضلّل «لا فرق» يتجاهل تعدد التنفيذ مقابل وراثة واحدة.",
      explanationEn:
        "A class implements many interfaces but extends one class, and an abstract class shares state and code. The tempting “no difference” ignores multiple implementation versus single inheritance.",
    },
    {
      kind: "tracing",
      questionAr:
        'ما ناتج: `String a="hi"; String b=a; a=a+"!"; System.out.println(b);`؟',
      questionEn:
        'What prints: `String a="hi"; String b=a; a=a+"!"; System.out.println(b);`?',
      optionsAr: [
        "hi! لأن b تشير إلى نفس النص المعدّل",
        "hi لأن النصوص ثابتة والإضافة تنشئ نصًا جديدًا",
        "خطأ ترجمة لأن a أعيد إسنادها بعد تعريفها",
        "null لأن b فقدت مرجعها بعد التعديل",
      ],
      optionsEn: [
        "hi!, because b points to the same modified text",
        "hi, because strings are immutable and concatenation creates a new one",
        "A compile error, because a was reassigned",
        "null, because b lost its reference after the change",
      ],
      answer: 1,
      explanationAr:
        'نصوص Java ثابتة؛ a+"!" ينشئ كائنًا جديدًا يُسند إلى a وتبقى b على القديم. المضلّل hi! يفترض تعديلًا في المكان لا يحدث مع String.',
      explanationEn:
        'Java strings are immutable; a+"!" creates a new object assigned to a while b keeps the old. The tempting hi! assumes in-place mutation that String never does.',
    },
    {
      kind: "debugging",
      questionAr:
        "استعلام قاعدة بيانات يُبنى بدمج اسم مستخدم في Java. الإصلاح الصحيح؟",
      questionEn:
        "A database query concatenates a username in Java. The correct fix?",
      optionsAr: [
        "إخفاء رسالة الخطأ عن المستخدم النهائي",
        "استبدال علامات الاقتباس المفردة في الإدخال",
        "PreparedStatement بمعاملات مربوطة بدل الدمج",
        "تحويل الاسم إلى أحرف كبيرة قبل الدمج",
      ],
      optionsEn: [
        "Hide the error message from the end user",
        "Replace single quotes in the input",
        "PreparedStatement with bound parameters instead of concatenation",
        "Uppercase the name before concatenating",
      ],
      answer: 2,
      explanationAr:
        "المعاملات المربوطة تفصل البيانات عن شيفرة الاستعلام فصلًا بنيويًا. المضلّل استبدال الاقتباس ترقيع هش يتجاوزه المهاجم بترميزات ومسارات أخرى.",
      explanationEn:
        "Bound parameters structurally separate data from query code. The tempting quote-replacement is a fragile patch attackers bypass with encodings and other paths.",
    },
    {
      kind: "scenario",
      questionAr:
        "قائمة حجوزات تُقرأ كثيرًا وتُبحث برقم الحجز دائمًا. هيكل البيانات؟",
      questionEn:
        "A bookings list is read often and always searched by booking ID. Data structure?",
      optionsAr: [
        "مصفوفة ثابتة الحجم تُعاد كتابتها يوميًا",
        "ملف نصي يُقرأ كاملًا عند كل بحث",
        "ArrayList وبحث خطي عند كل طلب وارد",
        "HashMap من الرقم إلى الحجز لبحث شبه فوري",
      ],
      optionsEn: [
        "A fixed-size array rewritten every day",
        "A text file read fully on every search",
        "ArrayList with a linear search per request",
        "A HashMap from ID to booking for near-instant lookup",
      ],
      answer: 3,
      explanationAr:
        "البحث بالمفتاح هو عمل HashMap الأساسي بزمن ثابت تقريبًا. المضلّل البحث الخطي يتدهور مع نمو القائمة حتى يصبح عنق زجاجة واضحًا.",
      explanationEn:
        "Key lookup is HashMap's core job at near-constant time. The tempting linear search degrades as the list grows into a clear bottleneck.",
    },
  ],
  cpp: [
    {
      kind: "concept",
      questionAr: "ما فكرة RAII في C++ الحديثة باختصار؟",
      questionEn: "What is the RAII idea in modern C++, briefly?",
      optionsAr: [
        "ربط عمر المورد بعمر كائن يُحرَّر تلقائيًا عند خروجه من النطاق",
        "حجز كل الذاكرة يدويًا بـnew وتحريرها بـdelete",
        "تجميع كل المتغيرات في كلاس واحد ضخم",
        "منع استخدام الحاويات القياسية في المشاريع",
      ],
      optionsEn: [
        "Tie a resource's lifetime to an object released automatically at scope exit",
        "Allocate all memory manually with new and free with delete",
        "Gather every variable into one huge class",
        "Ban standard containers from projects",
      ],
      answer: 0,
      explanationAr:
        "المدمّر يعمل حتمًا عند خروج النطاق حتى مع الاستثناءات، فلا تسرب. المضلّل الإدارة اليدوية هي مصدر التسرب والتحرير المزدوج الذي جاء RAII لإنهائه.",
      explanationEn:
        "The destructor runs reliably at scope exit, even with exceptions, so nothing leaks. The tempting manual management is the source of leaks and double-frees RAII exists to end.",
    },
    {
      kind: "tracing",
      questionAr: "ما ناتج: `int x=5; int& r=x; r=9; std::cout<<x;`؟",
      questionEn: "What prints: `int x=5; int& r=x; r=9; std::cout<<x;`?",
      optionsAr: [
        "5 لأن r نسخة مستقلة من قيمة x",
        "9 لأن r مرجع آخر لنفس المتغير x",
        "خطأ ترجمة لأن المراجع لا تُسند قيمًا",
        "قيمة عشوائية من ذاكرة غير مهيأة",
      ],
      optionsEn: [
        "5, because r is an independent copy of x",
        "9, because r is another name for the same x",
        "A compile error, because references cannot be assigned",
        "A random value from uninitialised memory",
      ],
      answer: 1,
      explanationAr:
        "المرجع اسم آخر للمتغير نفسه لا نسخة منه، فالإسناد عبره يعدّل x. المضلّل النسخة المستقلة يصف التمرير بالقيمة لا المرجع.",
      explanationEn:
        "A reference is another name for the same variable, not a copy, so assigning through it changes x. The tempting independent copy describes pass-by-value, not references.",
    },
    {
      kind: "debugging",
      questionAr:
        "برنامج ينهار أحيانًا بعد تحرير ذاكرة ثم استخدامها. اسم المشكلة والوقاية؟",
      questionEn:
        "A program crashes sometimes after freeing memory then using it. Name and prevention?",
      optionsAr: [
        "سباق خيوط؛ والوقاية إيقاف كل الخيوط نهائيًا",
        "تسرب ذاكرة؛ والوقاية حذف كل delete من الشيفرة",
        "استخدام بعد تحرير؛ والوقاية مؤشرات ذكية وملكية واضحة",
        "فيض مكدس؛ والوقاية زيادة حجم المكدس فقط",
      ],
      optionsEn: [
        "Thread race; prevent by stopping all threads forever",
        "Memory leak; prevent by deleting every delete",
        "Use-after-free; prevent with smart pointers and clear ownership",
        "Stack overflow; prevent only by enlarging the stack",
      ],
      answer: 2,
      explanationAr:
        "استخدام مؤشر بعد تحريره سلوك غير معرّف ينهار عشوائيًا؛ الملكية الواضحة بـunique_ptr تمنعه بنيويًا. المضلّل التسرب عكسه: ذاكرة لا تُحرَّر أبدًا لا تُستخدم بعد تحريرها.",
      explanationEn:
        "Using a pointer after freeing is undefined behaviour crashing randomly; clear ownership with unique_ptr prevents it structurally. The tempting leak is the opposite: memory never freed, not used after freeing.",
    },
    {
      kind: "scenario",
      questionAr: "عدّ تكرار كلمات في ملف ضخم: أي حاوية ولماذا؟",
      questionEn:
        "Counting word frequencies in a huge file: which container and why?",
      optionsAr: [
        "قائمة مرتبطة تُفرز بعد كل إدخال جديد",
        "مصفوفة ثابتة بحجم عدد كلمات اللغة",
        "vector وبحث خطي عن كل كلمة واردة",
        "unordered_map من الكلمة إلى عدّها لبحث سريع",
      ],
      optionsEn: [
        "A linked list sorted after every insertion",
        "A fixed array sized to the language's vocabulary",
        "A vector with linear search per incoming word",
        "An unordered_map from word to count for fast lookup",
      ],
      answer: 3,
      explanationAr:
        "العدّ بالمفتاح بحث متكرر، وجدول التجزئة يجعله شبه ثابت الزمن. المضلّل البحث الخطي يصبح تربيعيًا مع نمو المفردات فينهار على الملفات الضخمة.",
      explanationEn:
        "Counting by key is repeated lookup, and a hash table makes it near-constant time. The tempting linear search turns quadratic as vocabulary grows and collapses on huge files.",
    },
  ],
  "data-analysis": [
    {
      kind: "concept",
      questionAr: "متى يكون الوسيط أصدق من المتوسط لوصف الدخل؟",
      questionEn: "When is the median more honest than the mean for income?",
      optionsAr: [
        "عندما توجد قيم متطرفة قليلة تسحب المتوسط",
        "عندما تكون كل القيم متساوية تمامًا دائمًا",
        "عندما يكون عدد الصفوف صغيرًا جدًا فقط",
        "الوسيط أصدق دائمًا في كل البيانات بلا استثناء",
      ],
      optionsEn: [
        "When a few extreme values drag the mean",
        "When all values are always exactly equal",
        "Only when the row count is very small",
        "The median is always more honest, no exceptions",
      ],
      answer: 0,
      explanationAr:
        "دخل واحد ضخم يرفع المتوسط دون أن يغيّر حال الأغلبية، والوسيط يقاوم ذلك. المضلّل «دائمًا» تعميم خاطئ: في توزيعات متماثلة قد يكون المتوسط أنسب.",
      explanationEn:
        "One huge income lifts the mean without changing most people's reality; the median resists that. The tempting “always” overgeneralises: for symmetric distributions the mean may suit better.",
    },
    {
      kind: "tracing",
      questionAr:
        "عمود مبيعات فيه قيم ناقصة. ماذا يفعل mean في pandas افتراضيًا؟",
      questionEn:
        "A sales column has missing values. What does pandas mean do by default?",
      optionsAr: [
        "يعيد NaN لأن أي نقص يفسد الحساب كله",
        "يتجاهل الناقص ويحسب متوسط الموجود فقط",
        "يعتبر الناقص صفرًا ويخفض المتوسط",
        "يحذف الصفوف من الجدول الأصلي نهائيًا",
      ],
      optionsEn: [
        "Returns NaN, because any gap ruins the calculation",
        "Ignores missing values and averages only present ones",
        "Treats missing as zero and lowers the average",
        "Deletes those rows from the original table permanently",
      ],
      answer: 1,
      explanationAr:
        "pandas تتجاهل NaN في التجميع افتراضيًا، فيجب أن تعرف كم صفًا دخل الحساب فعلًا. المضلّل اعتبارها صفرًا يخترع مبيعات لم تحدث ويشوّه النتيجة.",
      explanationEn:
        "pandas skips NaN in aggregations by default, so you must know how many rows actually entered. The tempting zero-treatment invents sales that never happened.",
    },
    {
      kind: "debugging",
      questionAr:
        "رسم بياني يوحي بنمو ضخم لكن المحور يبدأ من 90 لا صفر. المشكلة؟",
      questionEn:
        "A chart suggests huge growth but its axis starts at 90, not zero. The problem?",
      optionsAr: [
        "البيانات خاطئة حتمًا لأن المحور لا يبدأ صفرًا",
        "لا مشكلة؛ المحاور تبدأ حيث يشاء المصمم",
        "تضليل بصري يضخّم فرقًا صغيرًا في أعين القارئ",
        "الرسم يحتاج ألوانًا أكثر لتوضيح النمو",
      ],
      optionsEn: [
        "The data must be wrong because the axis skips zero",
        "No problem; axes start wherever the designer likes",
        "Visual deception exaggerating a small difference to readers",
        "The chart needs more colours to show growth",
      ],
      answer: 2,
      explanationAr:
        "قطع المحور يجعل فرق 5% يبدو مضاعفة، وهو تضليل حتى لو الأرقام صحيحة. المضلّل «لا مشكلة» يتجاهل أن الرسم حجة بصرية يجب أن تكون أمينة.",
      explanationEn:
        "A truncated axis makes a 5% difference look like doubling — deception even with correct numbers. The tempting “no problem” ignores that a chart is a visual argument that must be honest.",
    },
    {
      kind: "scenario",
      questionAr: "مدير يطلب «أفضل منتج» من بيانات فيها مرتجعات سالبة. خطوتك؟",
      questionEn:
        "A manager asks for the “best product” from data containing negative returns. Your step?",
      optionsAr: [
        "حذف كل الصفوف السالبة دون إخبار أحد",
        "اختيار المنتج الأعلى سعرًا لأنه الأفضل غالبًا",
        "جمع كل الصفوف كما هي وإعلان الفائز فورًا",
        "تعريف المعيار أولًا ومعالجة المرتجعات صراحة قبل الترتيب",
      ],
      optionsEn: [
        "Delete all negative rows without telling anyone",
        "Pick the highest-priced product as probably best",
        "Sum all rows as-is and announce the winner at once",
        "Define the criterion first and handle returns explicitly before ranking",
      ],
      answer: 3,
      explanationAr:
        "«الأفضل» قد تعني إيرادًا صافيًا أو عدد وحدات أو هامشًا، والمرتجعات تغيّر الترتيب. المضلّل الجمع الفوري يجيب سؤالًا لم يُعرَّف بعد برقم واثق زائف.",
      explanationEn:
        "“Best” may mean net revenue, units, or margin, and returns change the ranking. The tempting instant sum answers an undefined question with false confidence.",
    },
  ],
  "machine-learning": [
    {
      kind: "concept",
      questionAr: "ما الإفراط في الملاءمة (Overfitting) بعبارة عملية؟",
      questionEn: "What is overfitting in practical terms?",
      optionsAr: [
        "نموذج يحفظ ضجيج التدريب فيفشل على بيانات جديدة",
        "نموذج بسيط جدًا لا يتعلم النمط الأساسي",
        "بيانات تدريب أكبر من ذاكرة الجهاز المتاحة",
        "نموذج دقته عالية على التدريب والاختبار معًا",
      ],
      optionsEn: [
        "A model memorising training noise and failing on new data",
        "A model too simple to learn the basic pattern",
        "Training data larger than available device memory",
        "A model accurate on both training and test data",
      ],
      answer: 0,
      explanationAr:
        "علامته فجوة كبيرة بين أداء التدريب والاختبار. المضلّل البساطة الزائدة هو نقص الملاءمة (Underfitting) وهو المشكلة المعاكسة تمامًا.",
      explanationEn:
        "Its sign is a large gap between training and test performance. The tempting too-simple model is underfitting, the exact opposite problem.",
    },
    {
      kind: "tracing",
      questionAr:
        "مصفوفة ارتباك: صواب موجب 40، خطأ موجب 10، خطأ سالب 20. ما الدقة الاستدعائية Recall؟",
      questionEn: "Confusion matrix: TP=40, FP=10, FN=20. What is recall?",
      optionsAr: [
        "80% لأن 40 من 50 توقعًا موجبًا صحيحة",
        "67% تقريبًا لأن 40 من 60 حالة موجبة حقيقية",
        "50% لأن الأخطاء تساوي نصف الصواب",
        "100% لأن النموذج وجد كل الحالات الموجبة",
      ],
      optionsEn: [
        "80%, because 40 of 50 positive predictions are right",
        "About 67%, because 40 of 60 real positives were found",
        "50%, because errors equal half the correct",
        "100%, because the model found every positive",
      ],
      answer: 1,
      explanationAr:
        "الاستدعاء = صواب موجب ÷ كل الموجب الحقيقي = 40÷60. المضلّل 80% هو الدقة الإيجابية Precision التي تقسم على التوقعات الموجبة لا الحالات الحقيقية.",
      explanationEn:
        "Recall = TP ÷ all real positives = 40÷60. The tempting 80% is precision, which divides by positive predictions, not real cases.",
    },
    {
      kind: "debugging",
      questionAr: "نموذج دقته 99% لأن 99% من البيانات فئة واحدة. ما الخلل؟",
      questionEn:
        "A model is 99% accurate because 99% of data is one class. What is wrong?",
      optionsAr: [
        "النموذج يحتاج بيانات أكثر من نفس التوزيع فقط",
        "لا خلل؛ الدقة العالية تعني نموذجًا ممتازًا",
        "الدقة مضللة مع عدم التوازن؛ انظر F1 ومصفوفة الارتباك",
        "البيانات تحتاج حذف الفئة الكبيرة كلها",
      ],
      optionsEn: [
        "The model just needs more data from the same distribution",
        "Nothing wrong; high accuracy means an excellent model",
        "Accuracy misleads under imbalance; check F1 and the confusion matrix",
        "The data needs the majority class deleted entirely",
      ],
      answer: 2,
      explanationAr:
        "توقع الفئة الغالبة دائمًا يعطي 99% دون تعلّم شيء عن الفئة النادرة المهمة. المضلّل الاحتفال بالدقة يخفي فشلًا كاملًا في اكتشاف الحالات التي بنيت النموذج لأجلها.",
      explanationEn:
        "Always predicting the majority gives 99% while learning nothing about the rare important class. The tempting accuracy celebration hides total failure on the cases the model exists for.",
    },
    {
      kind: "scenario",
      questionAr: "نموذج كشف احتيال: أي خطأ أخطر عادة ولماذا يؤثر في العتبة؟",
      questionEn:
        "Fraud detection model: which error is usually costlier, and how does it affect the threshold?",
      optionsAr: [
        "الخطآن متساويان دائمًا في كل الأنظمة المالية",
        "لا علاقة للعتبة بنوع الخطأ إطلاقًا",
        "إنذار كاذب؛ فنرفع العتبة لتقليل الإزعاج فقط",
        "تفويت احتيال حقيقي؛ فنخفض العتبة ونقبل إنذارات أكثر",
      ],
      optionsEn: [
        "Both errors are always equal in every financial system",
        "The threshold has no relation to error type at all",
        "A false alarm; raise the threshold just to reduce annoyance",
        "Missing real fraud; lower the threshold and accept more alarms",
      ],
      answer: 3,
      explanationAr:
        "كلفة الاحتيال المفوَّت غالبًا أكبر من مراجعة إنذار إضافي، فتُضبط العتبة لصالح الاستدعاء. المضلّل مساواة الخطأين تتجاهل أن المقاييس يجب أن تعكس كلفة العمل الحقيقية.",
      explanationEn:
        "Missed fraud usually costs more than reviewing an extra alarm, so the threshold favours recall. The tempting equal-errors view ignores that metrics must reflect real business cost.",
    },
  ],
  docker: [
    {
      kind: "concept",
      questionAr: "ما الفرق بين الصورة Image والحاوية Container؟",
      questionEn: "What is the difference between an image and a container?",
      optionsAr: [
        "الصورة قالب ثابت، والحاوية نسخة مشغّلة منه",
        "الحاوية قالب ثابت، والصورة نسخة مشغّلة منها",
        "كلاهما اسم آخر لنفس الشيء تمامًا",
        "الصورة للبيانات فقط والحاوية للشيفرة فقط",
      ],
      optionsEn: [
        "An image is a fixed template; a container is a running instance",
        "A container is a fixed template; an image is a running instance",
        "Both are just two names for exactly the same thing",
        "Images are only for data; containers only for code",
      ],
      answer: 0,
      explanationAr:
        "من صورة واحدة تشغّل حاويات كثيرة مستقلة. المضلّل عكس التعريف شائع؛ تذكّر أنك تبني صورة ثم تشغّل حاوية منها.",
      explanationEn:
        "One image runs many independent containers. The tempting reversal is common; remember you build an image, then run a container from it.",
    },
    {
      kind: "tracing",
      questionAr:
        "حاوية قاعدة بيانات بلا Volume حُذفت وأعيد إنشاؤها. ماذا يحدث للبيانات؟",
      questionEn:
        "A database container without a volume is deleted and recreated. What happens to data?",
      optionsAr: [
        "تبقى البيانات لأن الصورة تحتفظ بها دائمًا",
        "تضيع البيانات لأن طبقة الحاوية القابلة للكتابة ذهبت",
        "تنتقل البيانات تلقائيًا إلى الحاوية الجديدة",
        "تُضغط البيانات وتُحفظ في سجل الصور",
      ],
      optionsEn: [
        "Data stays, because the image always keeps it",
        "Data is lost, because the container's writable layer is gone",
        "Data moves automatically to the new container",
        "Data is compressed and stored in the image registry",
      ],
      answer: 1,
      explanationAr:
        "بيانات الحاوية تعيش في طبقتها المؤقتة ما لم تُركَّب على Volume دائم. المضلّل بقاؤها في الصورة يخلط بين قالب ثابت وبيانات تشغيل متغيرة.",
      explanationEn:
        "Container data lives in its temporary layer unless mounted on a persistent volume. The tempting image-keeps-it confuses a fixed template with changing runtime data.",
    },
    {
      kind: "debugging",
      questionAr: "لماذا تشغيل التطبيق داخل الحاوية كمستخدم root خطر؟",
      questionEn:
        "Why is running the app inside a container as root dangerous?",
      optionsAr: [
        "لأنه يمنع نشر المنافذ على الجهاز المضيف",
        "لأنه يبطئ الإقلاع في كل مرة تشغيل",
        "لأن اختراق التطبيق يمنح صلاحيات أوسع داخل الحاوية وخارجها",
        "لأن root لا يستطيع قراءة ملفات التطبيق",
      ],
      optionsEn: [
        "Because it blocks publishing ports on the host",
        "Because it slows startup on every run",
        "Because compromising the app grants wider power inside and beyond the container",
        "Because root cannot read the app's files",
      ],
      answer: 2,
      explanationAr:
        "أقل صلاحية ينطبق داخل الحاويات أيضًا؛ مستخدم عادي يحدّ أثر الاختراق. المضلّل بطء الإقلاع لا علاقة له بالمستخدم المشغّل.",
      explanationEn:
        "Least privilege applies inside containers too; a normal user limits breach impact. The tempting slow startup has nothing to do with the running user.",
    },
    {
      kind: "scenario",
      questionAr: "صورة تطبيق حجمها 2GB والبناء بطيء. أول تحسيناتك؟",
      questionEn:
        "An app image is 2GB and builds are slow. Your first improvements?",
      optionsAr: [
        "نسخ كل شيء بما فيه node_modules وملفات الاختبار",
        "تشغيل البناء على جهاز أسرع دون تغيير الصورة",
        "ضغط الصورة يدويًا بعد كل بناء ناجح",
        "بناء متعدد المراحل وصورة أساس صغيرة و.dockerignore",
      ],
      optionsEn: [
        "Copy everything including node_modules and test files",
        "Build on a faster machine without changing the image",
        "Manually compress the image after each build",
        "Multi-stage build, small base image, and .dockerignore",
      ],
      answer: 3,
      explanationAr:
        "المراحل تفصل أدوات البناء عن ناتج التشغيل، و.dockerignore يمنع إرسال ملفات لا لزوم لها. المضلّل نسخ كل شيء هو سبب الحجم والبطء أصلًا.",
      explanationEn:
        "Stages separate build tools from the runtime output, and .dockerignore stops sending needless files. The tempting copy-everything is the cause of size and slowness.",
    },
  ],
};
