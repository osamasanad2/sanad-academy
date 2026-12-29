import type { CourseLesson } from "@/data/course-types";

export const goUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "go-control-flow",
    titleAr:
      "التحكم في التدفق في `Go`: شرط `if` بتهيئة، وحلقة `for` واحدة بكل صورها، و`switch` بلا سقوط، و`range` على المجموعات",
    titleEn:
      "Control flow in Go: if with an init statement, one for loop in all its forms, switch without fallthrough, and range over collections",
    summaryAr:
      "في `Go` أداة تحكم واحدة لكل مهمة: `if` قد يحمل تهيئة قصيرة قبل الشرط فيبقى المتغير محبوسًا في نطاقه، و`for` هي الحلقة الوحيدة بصورها الثلاث (شرطية، وعدادية، ولا نهائية) إضافة إلى `range`، و`switch` لا يسقط من حالة إلى أخرى افتراضيًا فلا تحتاج `break` ولا تقع في فخ نسيانه. لا عامل ثلاثي (`?:`) ولا `while` ولا `do-while`؛ البساطة هنا مقصودة لتبقى قراءة الكود خطية وواضحة. نتعلم أيضًا `break` و`continue` مع التسميات (`Labels`) للخروج من حلقات متداخلة، وقاعدة `Go` الصارمة: الأقواس المعقوفة إلزامية دائمًا، والشرط بلا أقواس دائرية، وأي متغير معلن غير مستخدم خطأ ترجمة لا تحذير.",
    summaryEn:
      "Go has one control tool per job: if may carry a short init statement before the condition so the variable stays trapped in its scope, for is the only loop in its three forms (conditional, counted, infinite) plus range, and switch never falls through by default so you need no break and cannot forget it. There is no ternary operator, no while, no do-while; the simplicity is deliberate so code reads linearly and clearly. We also learn break and continue with labels for escaping nested loops, and Go's strict rules: braces are always mandatory, conditions take no parentheses, and any declared-but-unused variable is a compile error, not a warning.",
    duration: "110 دقيقة",
    source: "https://go.dev/ref/spec#Statements",
    prerequisitesAr: [
      "درسا النموذج الذهني والأنواع: تعرف القيم الصفرية والتحويل الصريح وإعلان `:=` القصير.",
      "خبرة تحكم سابقة بلغة أخرى (`if` وحلقات و`switch`) لتقارن ما حذفَته `Go` عمدًا.",
      "قدرة على تشغيل برنامج `main` بـ`go run` وقراءة خطأ ترجمة نصي.",
    ],
    prerequisitesEn: [
      "The mental-model and types lessons: you know zero values, explicit conversions, and the short := declaration.",
      "Prior control-flow experience in another language (if, loops, switch) to compare what Go deliberately removed.",
      "Ability to run a main program with go run and read a textual compile error.",
    ],
    objectivesAr: [
      "استخدام `if` بتهيئة قصيرة لحبس المتغيرات المؤقتة في نطاق الشرط وفروعه.",
      "كتابة صور `for` الثلاث واختيار الصورة الأنسب لكل موقف دون محاكاة `while`.",
      "استخدام `switch` على قيمة وعلى شرط (`switch { case ... }`) وفهم غياب السقوط و`fallthrough` الصريح النادر.",
      "التكرار بـ`range` على الشرائح والخرائط والسلاسل مع فهم قيمتي الفهرس والنسخة.",
      "الخروج من حلقات متداخلة بالتسميات وتجنب فخاخ النطاق والمتغير غير المستخدم.",
    ],
    objectivesEn: [
      "Use if with a short init statement to trap temporary variables inside the condition's scope and branches.",
      "Write all three for forms and pick the fitting one per situation without imitating while.",
      "Use switch on a value and on conditions (switch { case ... }) and understand no fallthrough plus the rare explicit fallthrough.",
      "Iterate with range over slices, maps, and strings, understanding index and copy values.",
      "Escape nested loops with labels and avoid scope and unused-variable traps.",
    ],
    explanationAr: [
      "شرط `if` في `Go` بلا أقواس دائرية لكن بأقواس معقوفة إلزامية دائمًا، حتى لو كان الفرع سطرًا واحدًا. هذا يلغي فئة كاملة من أخطاء «السطر الذي ظننته داخل الشرط» الشهيرة في `C`. والأهم أن `if` يقبل **تهيئة قصيرة** قبل الشرط: `if n := len(s); n > 0 { ... }` فيعيش `n` داخل الشرط وفروع `else` فقط ثم يختفي. هذا النمط هو الأسلوب اليومي لفحص الأخطاء والقيم المؤقتة دون تلويث نطاق الدالة، وستراه في كل كود `Go` احترافي: `if err := do(); err != nil { return err }`. الشرط يجب أن يكون `bool` صراحة؛ لا حقيقة ضمنية للأعداد أو المؤشرات كما في `C` و`Python`.",
      "الحلقة الوحيدة هي `for` بثلاث صور: عدادية `for i := 0; i < n; i++`، وشرطية `for cond { }` وهي بديل `while`، ولا نهائية `for { }` تخرج منها بـ`break` أو `return`. صورة رابعة هي `for i, v := range collection` للتكرار على الشرائح والمصفوفات والخرائط والسلاسل والقنوات. منذ `Go 1.22` أصبح `range` يقبل عددًا صحيحًا مباشرة `for i := range 10`، وأصبحت متغيرات الحلقة تُنشأ من جديد كل دورة، فزال فخ التقاط المتغير المشترك الشهير عند إطلاق `goroutines` أو إغلاقات داخل الحلقة. لاحظ أن `v` في `range` **نسخة** من العنصر؛ تعديلها لا يعدّل المجموعة، وإن أردت التعديل استخدم الفهرس.",
      "`switch` في `Go` لا يسقط: كل `case` ينتهي تلقائيًا عند نهاية كتلته، و`break` داخله زائد غالبًا، والسقوط الصريح `fallthrough` موجود لكنه نادر ويُعد رائحة كود تستحق التبرير. الحالات تقبل قوائم قيم `case 1, 2, 3:` وتقارن بالمساواة، ولا تشترط ثوابت كما في `Java` القديمة. والصورة الأقوى هي `switch` بلا قيمة: `switch { case score >= 90: ... }` حيث كل حالة شرط `bool` كامل، فتصبح بديلًا مقروءًا عن سلاسل `else if` الطويلة، وتُقيَّم الحالات من الأعلى وتُنفَّذ أول حالة صادقة فقط. وهناك `switch` تهيئة أيضًا كـ`if` تمامًا لحبس متغير مؤقت.",
      "`break` و`continue` يعملان على الحلقة الداخلية فقط افتراضيًا، لكن **التسميات** (`Labels`) تتيح كسر حلقة خارجية أو تخطي دورتها من داخل تداخل عميق: تسمّي الحلقة `outer:` ثم `break outer`. هذا أنظف من أعلام منطقية (`found := false`) تتناثر في الكود. وانتبه لفخين: الأول أن `break` داخل `switch` داخل حلقة يكسر `switch` لا الحلقة، فالتسمية هي الحل. والثاني قاعدة صارمة: كل متغير محلي معلن يجب أن يُستخدم، وكل حزمة مستوردة يجب أن تُستخدم، وإلا رفض المترجم البناء. هذه الصرامة مزعجة أول أسبوع ثم تصبح حارسًا يمنع كودًا ميتًا من التسلل إلى الإنتاج.",
    ],
    explanationEn: [
      "Go's if takes no parentheses but always requires braces, even for a one-line branch. This eliminates a whole class of 'the line I thought was inside the condition' bugs famous in C. More importantly, if accepts a **short init statement** before the condition: if n := len(s); n > 0 { ... } so n lives only inside the condition and else branches, then disappears. This pattern is the daily style for checking errors and temporaries without polluting the function scope, and you will see it in all professional Go: if err := do(); err != nil { return err }. The condition must be an explicit bool; there is no implicit truthiness for numbers or pointers as in C and Python.",
      "The only loop is for in three forms: counted for i := 0; i < n; i++, conditional for cond { } as the while replacement, and infinite for { } exited via break or return. A fourth form is for i, v := range collection over slices, arrays, maps, strings, and channels. Since Go 1.22, range accepts an integer directly (for i := range 10), and loop variables are created fresh each iteration, removing the famous shared-variable capture trap when launching goroutines or closures inside a loop. Note that v in range is a **copy** of the element; mutating it does not mutate the collection—use the index if you need mutation.",
      "Go's switch does not fall through: each case ends automatically at its block's end, break inside is usually redundant, and explicit fallthrough exists but is rare and counts as a code smell needing justification. Cases accept value lists (case 1, 2, 3:) compared by equality and need not be constants as in old Java. The stronger form is the valueless switch: switch { case score >= 90: ... } where each case is a full bool condition, becoming a readable replacement for long else-if chains; cases evaluate top-down and only the first true one runs. Switch also accepts an init statement exactly like if, trapping a temporary variable.",
      "break and continue act on the innermost loop by default, but **labels** let you break an outer loop or skip its iteration from deep nesting: name the loop outer: then break outer. This is cleaner than boolean flags scattered through code. Watch two traps: first, break inside a switch inside a loop breaks the switch, not the loop—labels are the fix. Second, a strict rule: every declared local variable must be used and every imported package must be used, or the compiler refuses the build. This strictness annoys for a week, then becomes a guard keeping dead code out of production.",
    ],
    sections: [
      {
        title: {
          ar: "شرط بتهيئة و`switch` بلا سقوط: تصنيف درجة بلا متغيرات هاربة",
          en: "Init-if and fallthrough-free switch: grading without escaping variables",
        },
        paragraphs: {
          ar: [
            "المثال يصنّف درجة بثلاث أدوات: `if` بتهيئة يحسب النسبة ويحبسها في نطاقه، و`switch` بلا قيمة يحوّل النسبة إلى تقدير بسلّم شروط مقروء، و`switch` بقيمة يطبع رسالة لكل تقدير دون `break` واحد. لاحظ أن متغير النسبة لا وجود له بعد كتلة `if`؛ لو حاولت طباعته بعدها لرفض المترجم، وهذا مقصود: النطاق الضيق يمنع إعادة استخدام قيمة قديمة بالخطأ. ولاحظ أيضًا غياب العامل الثلاثي؛ في `Go` تكتب الشرط كاملًا أو تستخرج دالة صغيرة، والوضوح مقدَّم على الإيجاز.",
            "قاعدة عملية: حين تجد نفسك تكتب `else if` أكثر من ثلاث مرات، حوّلها إلى `switch { case ... }`؛ وحين تعلن متغيرًا قبل `if` لاستخدامه داخلها فقط، انقله إلى التهيئة. هذان التحويلان وحدهما يجعلان كود القادم من لغات أخرى يبدو `Go` أصيلًا فورًا.",
          ],
          en: [
            "The example grades a score with three tools: an init-if computes the percentage and traps it in scope, a valueless switch turns it into a grade via a readable condition ladder, and a value switch prints a message per grade with not one break. Note the percentage variable does not exist after the if block; printing it later would not compile, deliberately: narrow scope prevents accidental reuse of a stale value. Also note the missing ternary; in Go you write the condition in full or extract a small function, clarity over brevity.",
            "A practical rule: when you write else if more than three times, convert to switch { case ... }; when you declare a variable before an if only to use it inside, move it into the init statement. These two conversions alone make a newcomer's code look idiomatically Go at once.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import "fmt"

func grade(score, total int) string {
	if pct := score * 100 / total; pct >= 0 {
		switch {
		case pct >= 90:
			return "A"
		case pct >= 80:
			return "B"
		case pct >= 70:
			return "C"
		case pct >= 60:
			return "D"
		default:
			return "F"
		}
	}
	return "invalid"
}

func main() {
	for _, score := range []int{95, 82, 61, 40} {
		g := grade(score, 100)
		msg := ""
		switch g {
		case "A", "B":
			msg = "excellent"
		case "C", "D":
			msg = "passed"
		default:
			msg = "retry"
		}
		fmt.Printf("score=%d grade=%s %s\\n", score, g, msg)
	}
}`,
          explanation: {
            ar: "تهيئة `if` تحبس `pct`، و`switch` الشروط يصنّف، و`switch` القيمة يجمع حالتين في فرع واحد دون سقوط أو `break`.",
            en: "The if-init traps pct, the condition switch classifies, and the value switch groups two cases in one branch with no fallthrough or break.",
          },
          expectedOutput:
            "score=95 grade=A excellent; score=82 grade=B excellent; score=61 grade=D passed; score=40 grade=F retry (each on its own line).",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: لا عامل ثلاثي ولا حقيقة ضمنية",
            en: "Note: no ternary and no implicit truthiness",
          },
          body: {
            ar: 'اكتب `if x != 0` و`if s != ""` و`if p != nil` صراحة؛ المترجم يرفض `if x`، وهذا الوضوح الإجباري يزيل غموضًا كاملًا من قراءة الشروط.',
            en: 'Write if x != 0, if s != "", and if p != nil explicitly; the compiler rejects if x, and this forced clarity removes a whole ambiguity from reading conditions.',
          },
        },
      },
      {
        title: {
          ar: "صور `for` و`range`: عدّ وتكرار وخروج متسمّى من تداخل",
          en: "for forms and range: counting, iterating, and labeled escape from nesting",
        },
        paragraphs: {
          ar: [
            "المثال يجمع الصور: `range` على عدد صحيح للعدّ، و`range` على شريحة للفهرس والقيمة، وحلقتان متداخلتان تبحثان عن زوج مجموعه هدف وتخرجان بالتسمية فور إيجاده دون أعلام. تذكّر أن قيمة `range` نسخة؛ في بحثنا نقرأ فقط فالنسخة آمنة، لكن لو أردت تعديل العناصر نفسها فاكتب `for i := range items { items[i].Done = true }`. وعلى الخرائط ترتيب `range` عشوائي عمدًا في كل تشغيل، فلا تعتمد عليه أبدًا؛ رتّب المفاتيح إن احتجت خرجًا حتميًا.",
            "على السلاسل يعطيك `range` فهرس البايت و`rune` كاملًا، فيتعامل مع العربية والرموز التعبيرية بأمان، بعكس الفهرسة المباشرة التي تعطي بايتات. هذه من أهم عادات النص العربي في `Go`: كرّر بـ`range` وعدّ الأحرف بـ`utf8.RuneCountInString`، ولا تقصّ بالبايتات أبدًا.",
          ],
          en: [
            "The example combines the forms: range over an integer for counting, range over a slice for index and value, and nested loops searching for a pair summing to a target, exiting by label the moment it is found, with no flags. Remember the range value is a copy; we only read here so the copy is safe, but to mutate elements themselves write for i := range items { items[i].Done = true }. Over maps, range order is deliberately random each run, so never depend on it; sort the keys if you need deterministic output.",
            "Over strings, range gives you the byte index and a full rune, handling Arabic and emoji safely, unlike direct indexing which yields bytes. This is a key Arabic-text habit in Go: iterate with range, count characters with utf8.RuneCountInString, and never slice by bytes.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import "fmt"

func main() {
	sum := 0
	for i := range 5 { // Go 1.22+: التكرار على عدد صحيح
		sum += i
	}
	fmt.Println("sum 0..4 =", sum)

	nums := []int{3, 7, 2, 9, 4}
	target := 11
	found := ""
outer:
	for i, a := range nums {
		for j, b := range nums {
			if i < j && a+b == target {
				found = fmt.Sprintf("%d+%d at %d,%d", a, b, i, j)
				break outer // يخرج من الحلقتين دون حاجة إلى علم
			}
		}
	}
	fmt.Println("pair:", found)

	for idx, r := range "سلام" {
		fmt.Printf("byte=%d rune=%c\\n", idx, r)
	}
}`,
          explanation: {
            ar: "`range` العددي يعدّ، والتسمية `outer` تكسر الحلقتين معًا، و`range` على «سلام» يعطي فهارس بايت متباعدة لأن الحرف العربي بايتان في `UTF-8`.",
            en: "Integer range counts, the outer label breaks both loops, and range over the Arabic word yields spaced byte indexes because each Arabic letter is two bytes in UTF-8.",
          },
          expectedOutput:
            "sum 0..4 = 10; pair: 7+4 at 1,4; then byte=0 rune=س, byte=2 rune=ل, byte=4 rune=ا, byte=6 rune=م.",
        },
        table: {
          title: {
            ar: "جدول قرار: أداة التحكم لكل موقف",
            en: "Decision table: the control tool for each situation",
          },
          headers: {
            ar: ["الموقف", "الأداة", "لماذا", "احذر"],
            en: ["Situation", "Tool", "Why", "Watch out"],
          },
          rows: [
            {
              cellsAr: [
                "فحص خطأ أو قيمة مؤقتة",
                "`if` بتهيئة",
                "المتغير محبوس في النطاق",
                "لا تستخدمه بعد الكتلة",
              ],
              cellsEn: [
                "Checking an error or temporary",
                "if with init",
                "Variable trapped in scope",
                "Do not use it after the block",
              ],
            },
            {
              cellsAr: [
                "تكرار بعدّاد معروف",
                "`for i := 0; i < n; i++` أو `range n`",
                "وضوح الحدود",
                "خطأ الواحد في `<` مقابل `<=`",
              ],
              cellsEn: [
                "Counted repetition",
                "for i := 0; i < n; i++ or range n",
                "Clear bounds",
                "Off-by-one in < vs <=",
              ],
            },
            {
              cellsAr: [
                "تكرار حتى شرط",
                "`for cond { }`",
                "بديل `while` الوحيد",
                "شرط لا يتغير يعني حلقة أبدية",
              ],
              cellsEn: [
                "Repeat until a condition",
                "for cond { }",
                "The only while replacement",
                "A condition that never changes loops forever",
              ],
            },
            {
              cellsAr: [
                "سلّم شروط طويل",
                "`switch { case ... }`",
                "أقروء من `else if`",
                "أول حالة صادقة فقط تُنفَّذ",
              ],
              cellsEn: [
                "Long condition ladder",
                "switch { case ... }",
                "More readable than else if",
                "Only the first true case runs",
              ],
            },
            {
              cellsAr: [
                "خروج من تداخل",
                "تسمية + `break label`",
                "بلا أعلام منطقية",
                "`break` وحده يكسر الداخلية أو `switch`",
              ],
              cellsEn: [
                "Escaping nesting",
                "Label + break label",
                "No boolean flags",
                "Plain break exits inner loop or switch",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: `break` داخل `switch` لا يكسر الحلقة",
            en: "Warning: break inside a switch does not break the loop",
          },
          body: {
            ar: "إن وضعت `switch` داخل `for` وكتبت `break` ظنًا أنك تخرج من الحلقة، فأنت تخرج من `switch` فقط وتستمر الحلقة؛ سمِّ الحلقة واكتب `break label` صراحة.",
            en: "If you put a switch inside a for and write break thinking you exit the loop, you exit only the switch and the loop continues; label the loop and write break label explicitly.",
          },
        },
      },
      {
        title: {
          ar: "أنماط يومية: الحارس المبكر والحلقة الشرطية الآمنة",
          en: "Daily patterns: early guard clauses and safe conditional loops",
        },
        paragraphs: {
          ar: [
            "أسلوب `Go` يفضّل **الحراس المبكرين**: افحص الحالات الشاذة أولًا وارجع فورًا، فيبقى جسم الدالة الرئيسي غير متداخل عند الحافة اليسرى. بدل هرم `if` داخل `if` داخل `if`، تكتب سلسلة فحوص قصيرة كل منها يرجع بخطأ، ثم المسار السعيد مستقيمًا. هذا الأسلوب مع الأخطاء الصريحة هو ما يجعل كود `Go` قابلًا للمسح البصري السريع في مراجعات الكود.",
            "والحلقة الشرطية تحتاج دائمًا متغير تقدّم يتغير داخلها أو شرط خروج واضحًا؛ حلقة خادم `for { accept() }` مقصودة، لكن حلقة تنتظر شرطًا لا يغيّره أحد هي تجميد صامت. في التزامن ستضيف `context` للإلغاء، لكن الأساس هنا: كل حلقة لا نهائية يجب أن يكون خروجها مكتوبًا ومقصودًا.",
          ],
          en: [
            "Go style prefers **early guard clauses**: check abnormal cases first and return immediately, keeping the main body unindented at the left edge. Instead of a pyramid of if inside if inside if, you write a series of short checks each returning an error, then the happy path straight. This style with explicit errors is what makes Go code scannable in code review.",
            "A conditional loop always needs a progress variable changing inside it or a clear exit condition; a server loop for { accept() } is intentional, but a loop waiting on a condition nobody changes is a silent freeze. In concurrency you will add context for cancellation, but the base rule stands: every infinite loop's exit must be written and intended.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"errors"
	"fmt"
)

func withdraw(balance, amount int) (int, error) {
	if amount <= 0 {
		return balance, errors.New("amount must be positive")
	}
	if amount > balance {
		return balance, errors.New("insufficient funds")
	}
	// المسار السعيد يبقى بلا إزاحة إضافية
	return balance - amount, nil
}

func main() {
	balance := 100
	for _, amount := range []int{30, -5, 200, 20} {
		next, err := withdraw(balance, amount)
		if err != nil {
			fmt.Printf("withdraw %d rejected: %v\\n", amount, err)
			continue
		}
		balance = next
		fmt.Printf("withdrew %d, balance=%d\\n", amount, balance)
	}
}`,
          explanation: {
            ar: "حارسان مبكران يرفضان المبلغ السالب والمتجاوز للرصيد، والمسار السعيد سطر واحد غير متداخل، و`continue` يتخطى المحاولات المرفوضة.",
            en: "Two early guards reject negative and over-balance amounts, the happy path is one unindented line, and continue skips rejected attempts.",
          },
          expectedOutput:
            "withdrew 30, balance=70; withdraw -5 rejected: amount must be positive; withdraw 200 rejected: insufficient funds; withdrew 20, balance=50.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أبقِ المسار السعيد عند الحافة اليسرى",
            en: "Tip: keep the happy path at the left edge",
          },
          body: {
            ar: "كل مستوى تداخل إضافي عبء على القارئ؛ الحراس المبكرون والرجوع الفوري يجعلان الدالة تُقرأ من الأعلى إلى الأسفل كقائمة فحوص ثم فعل واحد واضح.",
            en: "Every extra nesting level burdens the reader; early guards and immediate returns make a function read top-to-bottom as a checklist then one clear action.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: تعديل نسخة `range` وتوقّع تعديل المجموعة",
          en: "Trap: mutating the range copy and expecting the collection to change",
        },
        body: {
          ar: "`for _, item := range items { item.Done = true }` يعدّل نسخة تُرمى كل دورة. استخدم الفهرس `items[i].Done = true` أو خزّن مؤشرات إن كانت الهوية مطلوبة فعلًا.",
          en: "for _, item := range items { item.Done = true } mutates a copy discarded each iteration. Use the index items[i].Done = true, or store pointers if identity is truly required.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: الاعتماد على ترتيب `range` على خريطة",
          en: "Trap: depending on map range order",
        },
        body: {
          ar: "ترتيب تكرار الخريطة عشوائي عمدًا لمنع الاعتماد عليه؛ خرج يعمل اليوم قد ينقلب غدًا. اجمع المفاتيح ورتّبها قبل الطباعة أو المقارنة في الاختبارات.",
          en: "Map iteration order is deliberately randomized to prevent dependence; output that works today may flip tomorrow. Collect keys and sort them before printing or comparing in tests.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: حلقة بلا حد على مدخل خارجي",
          en: "Security trap: an unbounded loop on external input",
        },
        body: {
          ar: "حلقة تقرأ حتى نهاية لا يتحكم بها العميل قد تُستنزف بمدخل ضخم أو بطيء؛ ضع حدًا أقصى للعناصر أو الحجم أو الزمن قبل الحلقة، وارجع بخطأ عند التجاوز.",
          en: "A loop reading until an end the client controls can be exhausted by huge or slow input; set a maximum count, size, or time before the loop and return an error on excess.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مصنّف درجات بحراس و`switch` شروط",
          en: "Exercise 1: a grader with guards and a condition switch",
        },
        prompt: {
          ar: "اكتب دالة تصنّف درجة من 0 إلى 100 إلى تقدير حرفي، ترفض خارج النطاق بحارس مبكر يعيد خطأ، وتستخدم `switch` بلا قيمة للتصنيف، ثم طبّقها على قائمة درجات فيها قيم صالحة وفاسدة.",
          en: "Write a function classifying a 0–100 score into a letter grade, rejecting out-of-range input with an early guard returning an error, using a valueless switch for classification, then apply it to a list with valid and invalid scores.",
        },
        requirements: {
          ar: [
            "حارس مبكر واحد على الأقل قبل منطق التصنيف، والمسار السعيد غير متداخل.",
            "`switch { case ... }` بخمس حالات على الأقل، دون `else if` ودون `fallthrough`.",
            "المستدعي يفحص الخطأ قبل استخدام التقدير ويتخطى الفاسد بـ`continue`.",
          ],
          en: [
            "At least one early guard before classification logic, happy path unindented.",
            "A switch { case ... } with at least five cases, no else if and no fallthrough.",
            "The caller checks the error before using the grade and skips invalid entries with continue.",
          ],
        },
        hint: {
          ar: "رتّب حالات `switch` من الأعلى إلى الأدنى؛ أول حالة صادقة تفوز، فلا تحتاج حدودًا مزدوجة في كل حالة.",
          en: "Order switch cases from highest to lowest; the first true case wins, so you need no double bounds per case.",
        },
        solution: {
          language: "go",
          code: `package main

import (
	"errors"
	"fmt"
)

func classify(score int) (string, error) {
	if score < 0 || score > 100 {
		return "", errors.New("score out of range")
	}
	switch {
	case score >= 90:
		return "A", nil
	case score >= 80:
		return "B", nil
	case score >= 70:
		return "C", nil
	case score >= 60:
		return "D", nil
	default:
		return "F", nil
	}
}

func main() {
	for _, s := range []int{92, 74, 105, 58} {
		g, err := classify(s)
		if err != nil {
			fmt.Printf("score=%d rejected: %v\\n", s, err)
			continue
		}
		fmt.Printf("score=%d grade=%s\\n", s, g)
	}
}`,
          explanation: {
            ar: "الحارس يرفض 105 قبل أي تصنيف، وسلّم الشروط مرتب تنازليًا فيكفي حد أدنى واحد لكل تقدير.",
            en: "The guard rejects 105 before any classification, and the condition ladder is ordered descending so one lower bound per grade suffices.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: بحث متداخل بتسمية وعدّ أحرف عربية",
          en: "Exercise 2: labeled nested search and Arabic character counting",
        },
        prompt: {
          ar: "ابحث في مصفوفة أعداد ثنائية عن أول قيمة تتجاوز عتبة، واخرج من الحلقتين بالتسمية فور إيجادها مع طباعة موضعها، ثم عدّ أحرف جملة عربية بـ`range` وقارنها بعدد البايتات.",
          en: "Search a 2-D integer grid for the first value exceeding a threshold, exit both loops by label as soon as it is found printing its position, then count the characters of an Arabic sentence with range and compare with its byte count.",
        },
        requirements: {
          ar: [
            "تسمية حلقة خارجية و`break label`، دون علم منطقي.",
            "طباعة الصف والعمود والقيمة، أو رسالة واضحة إن لم يوجد شيء.",
            "عدّ الأحرف بـ`range` وطباعة `len` البايتات بجانبه لإظهار الفرق.",
          ],
          en: [
            "An outer-loop label and break label, with no boolean flag.",
            "Print row, column, and value, or a clear message if nothing is found.",
            "Count characters with range and print the byte len beside it to show the difference.",
          ],
        },
        hint: {
          ar: "التسمية تسبق `for` الخارجية مباشرة، و`break` يذكرها بالاسم؛ وعدّاد الأحرف يزيد مرة لكل دورة `range`.",
          en: "The label directly precedes the outer for and break names it; the character counter increments once per range iteration.",
        },
        solution: {
          language: "go",
          code: `package main

import "fmt"

func main() {
	grid := [][]int{{1, 4, 2}, {8, 15, 3}, {6, 9, 20}}
	threshold := 10
search:
	for r, row := range grid {
		for c, v := range row {
			if v > threshold {
				fmt.Printf("found %d at row=%d col=%d\\n", v, r, c)
				break search
			}
		}
	}
	text := "أكاديمية سند"
	runes := 0
	for range text {
		runes++
	}
	fmt.Printf("runes=%d bytes=%d\\n", runes, len(text))
}`,
          explanation: {
            ar: "أول قيمة فوق العتبة هي 15 في الصف الثاني، والتسمية توقف البحث كله، وأحرف الجملة أقل من بايتاتها لأن العربية متعددة البايتات.",
            en: "The first value above the threshold is 15 in the second row, the label stops the whole search, and the sentence has fewer runes than bytes because Arabic is multi-byte.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`if` بتهيئة يحبس المتغير المؤقت في نطاق الشرط، وهو نمط فحص الأخطاء اليومي.",
      "`for` وحدها بكل الصور: عدادية وشرطية ولا نهائية و`range`، ولا `while` ولا عامل ثلاثي.",
      "`switch` لا يسقط افتراضيًا، وصورته بلا قيمة بديل `else if` الطويلة.",
      "قيمة `range` نسخة، وترتيب الخرائط عشوائي، و`range` على النص يعطي `rune` آمنًا للعربية.",
      "التسميات تخرج من التداخل بنظافة، والحراس المبكرون يبقون المسار السعيد مستقيمًا.",
    ],
    takeawaysEn: [
      "Init-if traps the temporary in the condition's scope; it is the daily error-checking pattern.",
      "for alone in all forms: counted, conditional, infinite, and range; no while and no ternary.",
      "Switch never falls through by default, and its valueless form replaces long else-if chains.",
      "The range value is a copy, map order is random, and range over text yields Arabic-safe runes.",
      "Labels escape nesting cleanly, and early guards keep the happy path straight.",
    ],
    glossary: [
      {
        term: "Init Statement",
        definition: {
          ar: "تهيئة قصيرة قبل شرط `if` أو `switch` يعيش متغيرها داخل الكتلة وفروعها فقط.",
          en: "A short statement before an if or switch condition whose variable lives only inside the block and its branches.",
        },
      },
      {
        term: "Range Loop",
        definition: {
          ar: "تكرار `for ... range` على مجموعة أو قناة أو عدد صحيح، يعطي فهرسًا ونسخة قيمة.",
          en: "for ... range iteration over a collection, channel, or integer, yielding an index and a value copy.",
        },
      },
      {
        term: "Fallthrough",
        definition: {
          ar: "سقوط صريح نادر من حالة `switch` إلى التالية، عكس الافتراضي الآمن في `Go`.",
          en: "The rare explicit fall from one switch case to the next, opposite Go's safe default.",
        },
      },
      {
        term: "Label",
        definition: {
          ar: "اسم يسبق حلقة ليستهدفه `break` أو `continue` من تداخل عميق.",
          en: "A name before a loop targeted by break or continue from deep nesting.",
        },
      },
      {
        term: "Guard Clause",
        definition: {
          ar: "فحص مبكر يرجع فورًا عند حالة شاذة، فيبقى جسم الدالة غير متداخل.",
          en: "An early check returning immediately on an abnormal case, keeping the function body unindented.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// go-control-flow-demo.js
// يحاكي نطاق init-if وswitch بلا قيمة ونسخ range ووسوم.
function grade(score) {
  const pct = score; // محاصر في هذا نطاق، مثل if-init
  if (pct >= 90) return "A";
  if (pct >= 80) return "B";
  if (pct >= 60) return "D";
  return "F";
}
for (const s of [95, 82, 61, 40]) console.log("score=" + s + " grade=" + grade(s));
const items = [{ done: false }, { done: false }];
for (const copy of items) copy.done = true; // يعدّل نسخًا فقط في range Go
console.log("range copy trap: originals unchanged in Go, use index to mutate");
let found = "";
outer: for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 3; j++) {
    if (i * 3 + j === 7) { found = i + "," + j; break outer; }
  }
}
console.log("labeled break found at " + found);
console.log("switch: no fallthrough, no break needed, first true case wins");`,
    quiz: [
      {
        questionAr:
          "دالة تفحص خطأ ثم تستخدم نتيجة، ومتغير الخطأ يلوث بقية الدالة ويُعاد استخدامه بالخطأ لاحقًا. ما الإصلاح الأصيل؟",
        questionEn:
          "A function checks an error then uses the result, and the error variable pollutes the rest of the function and gets reused by mistake later. What is the idiomatic fix?",
        optionsAr: [
          "أعد تسمية المتغير إلى `err2` في كل مرة لتجنب الالتباس",
          "اجعل `err` متغيرًا عامًا على مستوى الحزمة ليتشاركه الجميع",
          "تجاهل الخطأ بـ`_` ما دامت النتيجة موجودة غالبًا",
          "انقل الاستدعاء إلى تهيئة `if err := do(); err != nil` فيعيش `err` داخل الكتلة فقط",
        ],
        optionsEn: [
          "Rename the variable to err2 each time to avoid confusion",
          "Make err a package-level global so everyone shares it",
          "Ignore the error with _ since the result usually exists",
          "Move the call into an if init, if err := do(); err != nil, so err lives only inside the block",
        ],
        answer: 3,
        explanationAr:
          "تهيئة `if` تحبس المتغير في نطاق الشرط وفروعه، فلا يبقى حيًا ليُساء استخدامه، وهذا نمط `Go` اليومي لفحص الأخطاء.",
        explanationEn:
          "The if init traps the variable in the condition's scope and branches, so it cannot linger to be misused; this is Go's daily error-checking pattern.",
      },
      {
        questionAr:
          "كود يعلّم كل عناصر قائمة كمكتملة داخل `for _, item := range items` لكن القائمة لا تتغير. ما السبب والحل؟",
        questionEn:
          "Code marks every list element complete inside for _, item := range items but the list never changes. What is the cause and fix?",
        optionsAr: [
          "الحلقة لا تنفذ أصلًا لأن `range` يحتاج مؤشرًا",
          "`item` نسخة من العنصر؛ عدّل عبر الفهرس `items[i].Done = true`",
          "يجب إضافة `break` بعد كل تعديل لتثبيته",
          "القائمة غير قابلة للتعديل لأنها شريحة لا مصفوفة",
        ],
        optionsEn: [
          "The loop never runs because range needs a pointer",
          "item is a copy of the element; mutate via the index items[i].Done = true",
          "You must add break after each mutation to commit it",
          "The list is immutable because it is a slice, not an array",
        ],
        answer: 1,
        explanationAr:
          "قيمة `range` نسخة تُرمى كل دورة؛ التعديل الحقيقي يكون بفهرسة المجموعة نفسها أو بتخزين مؤشرات عند الحاجة للهوية.",
        explanationEn:
          "The range value is a copy discarded each iteration; real mutation indexes the collection itself or stores pointers when identity is needed.",
      },
      {
        questionAr:
          "تقرير يطبع إحصاءات خريطة بترتيب مختلف كل تشغيل فيفشل اختبار مقارنة النص. ما التشخيص؟",
        questionEn:
          "A report prints map statistics in a different order every run, failing a text-comparison test. What is the diagnosis?",
        optionsAr: [
          "الخريطة تالفة ويجب إعادة بنائها قبل كل طباعة",
          "يجب استخدام `fallthrough` لتثبيت ترتيب الحالات",
          "ترتيب `range` على الخرائط عشوائي عمدًا؛ اجمع المفاتيح ورتّبها قبل الطباعة",
          "الاختبار يحتاج إعادة تشغيل حتى يصادف الترتيب الصحيح",
        ],
        optionsEn: [
          "The map is corrupted and must be rebuilt before each print",
          "You must use fallthrough to fix the case order",
          "Map range order is deliberately random; collect and sort the keys before printing",
          "The test just needs rerunning until it hits the right order",
        ],
        answer: 2,
        explanationAr:
          "العشوائية مقصودة لمنع الاعتماد على ترتيب غير مضمون؛ الحل الحتمي ترتيب المفاتيح صراحة.",
        explanationEn:
          "The randomness is intentional to prevent depending on unguaranteed order; the deterministic fix is sorting keys explicitly.",
      },
      {
        questionAr:
          "حلقة بحث متداخلة تحتاج التوقف الكامل فور إيجاد الهدف، والكود الحالي يستخدم علمًا منطقيًا يفحصه كل مستوى. ما البديل الأنظف؟",
        questionEn:
          "A nested search loop must stop entirely once the target is found, and the code uses a boolean flag checked at every level. What is the cleaner alternative?",
        optionsAr: [
          "سمِّ الحلقة الخارجية واكتب `break label` من الداخل",
          "استخدم `goto` للقفز إلى نهاية الدالة دائمًا",
          "أعد كتابة البحث باستدعاء ذاتي حتى لا تحتاج حلقات",
          "ضع `return` في منتصف الدالة مهما كان ما بعد البحث",
        ],
        optionsEn: [
          "Label the outer loop and write break label from inside",
          "Always use goto to jump to the end of the function",
          "Rewrite the search recursively so no loops are needed",
          "Put return mid-function regardless of what follows the search",
        ],
        answer: 0,
        explanationAr:
          "التسميات مصممة لهذا بالضبط: خروج واحد واضح من التداخل دون أعلام متناثرة أو قفزات عشوائية.",
        explanationEn:
          "Labels exist exactly for this: one clear exit from nesting without scattered flags or arbitrary jumps.",
      },
    ],
  },
  {
    slug: "go-functions-defer-closures",
    titleAr:
      "الدوال في `Go`: قيم متعددة الإرجاع، ووسائط متغيرة، و`defer` بترتيب عكسي، والإغلاقات والتقاط المتغيرات",
    titleEn:
      "Functions in Go: multiple return values, variadic arguments, defer in reverse order, and closures capturing variables",
    summaryAr:
      "دوال `Go` ترجع قيمًا متعددة بلا صفوف ولا كائنات نتيجة، فأصبح زوج `(value, error)` عقد اللغة الأساسي. الدالة قيمة من الدرجة الأولى: تُمرَّر وتُخزَّن وتُرجَع، والإغلاق (`Closure`) يلتقط متغيرات بيئته بالمرجع لا بالنسخ. و`defer` يؤجل استدعاءً إلى خروج الدالة بترتيب عكسي (`LIFO`)، فيجعل تحرير الموارد بجانب اكتسابها مباشرة لا في نهاية بعيدة تُنسى. نتعلم أيضًا الوسائط المتغيرة (`Variadic`)، والنتائج المسماة ومتى تضر، وقاعدة أن وسائط `defer` تُقيَّم فورًا بينما جسم الإغلاق المؤجل يقرأ لاحقًا — فرق يسبب أخطاء صامتة إن لم يُفهم.",
    summaryEn:
      "Go functions return multiple values with no tuples or result objects, making the (value, error) pair the language's core contract. A function is a first-class value: passed, stored, and returned, and a closure captures its environment's variables by reference, not by copy. defer postpones a call until function exit in reverse (LIFO) order, placing resource release right beside acquisition instead of at a distant, forgettable end. We also learn variadic arguments, named results and when they hurt, and the rule that defer arguments evaluate immediately while a deferred closure body reads later—a difference causing silent bugs if misunderstood.",
    duration: "110 دقيقة",
    source: "https://go.dev/ref/spec#Function_types",
    prerequisitesAr: [
      "درس التحكم: حراس مبكرون وفحص خطأ داخل `if` بتهيئة.",
      "فهم أن الخطأ قيمة ترجع مع النتيجة، من درس النموذج الذهني.",
      "راحة مع تعريف دالة واستدعائها في لغة سابقة.",
    ],
    prerequisitesEn: [
      "The control-flow lesson: early guards and error checking inside init-if.",
      "Understanding that an error is a value returned with the result, from the mental-model lesson.",
      "Comfort defining and calling functions in a previous language.",
    ],
    objectivesAr: [
      "تصميم دوال ترجع `(value, error)` وفحص الخطأ قبل لمس القيمة دائمًا.",
      "استخدام الوسائط المتغيرة وتمرير شريحة إليها بـ`...`.",
      "توظيف `defer` لتحرير الموارد بجانب اكتسابها وفهم ترتيب `LIFO` وتقييم الوسائط الفوري.",
      "بناء إغلاقات تلتقط حالة خاصة وتفسير التقاط المتغير بالمرجع.",
      "الحكم على النتائج المسماة: متى توضّح ومتى تخفي أخطاء الإرجاع العاري.",
    ],
    objectivesEn: [
      "Design functions returning (value, error) and always check the error before touching the value.",
      "Use variadic arguments and pass a slice into them with ....",
      "Employ defer to release resources beside acquisition and understand LIFO order and immediate argument evaluation.",
      "Build closures capturing private state and explain capture by reference.",
      "Judge named results: when they clarify and when bare returns hide bugs.",
    ],
    explanationAr: [
      "تعدد الإرجاع هو حجر الأساس: دالة قد تفشل ترجع `(T, error)`، ودالة بحث ترجع `(value, ok)`، والمستدعي يفحص الثاني قبل استخدام الأول. لا استثناءات مخفية ولا قيم حراسة ملتبسة مثل `-1` أو `null`. النتائج المسماة (`func f() (n int, err error)`) توثّق المعنى في التوقيع وتتيح لـ`defer` تعديل النتيجة قبل الرجوع، لكن **الإرجاع العاري** (`return` بلا قيم) في دوال طويلة يخفي ما يرجع فعلًا، فالقاعدة المهنية: سمِّ النتائج للتوثيق أو لتعديل `defer`، وارجع بقيم صريحة دائمًا تقريبًا. ولاحظ أن `Go` تمرر كل شيء **بالقيمة**: العدد يُنسخ، والمؤشر يُنسخ فيشير لنفس الهدف، والشريحة تُنسخ رأسها فتشارك المصفوفة الخلفية — فهم هذا يفسر أغلب مفاجآت التعديل.",
      "`defer` يسجّل استدعاءً يُنفَّذ عند خروج الدالة، بأي طريق خرجت: رجوع طبيعي أو `panic`. الترتيب عكسي (`LIFO`): آخر مؤجل يُنفَّذ أولًا، كتكديس أطباق. النمط الذهبي أن تكتسب موردًا وتؤجل تحريره في السطر التالي مباشرة: افتح ملفًا ثم `defer file.Close()`، اقفل قفلًا ثم `defer mu.Unlock()`، فيستحيل نسيان التحرير عند إضافة رجوع مبكر لاحقًا. لكن انتبه لفخين: وسائط الاستدعاء المؤجل تُقيَّم **فورًا** عند سطر `defer` لا عند التنفيذ، فـ`defer fmt.Println(i)` يطبع قيمة `i` الحالية، بينما `defer func() { fmt.Println(i) }()` يقرأ قيمتها النهائية. والفخ الثاني أن `defer` داخل حلقة طويلة يتراكم حتى خروج الدالة كلها لا نهاية الدورة، فيستنزف مقابض الملفات؛ الحل استخراج جسم الدورة في دالة.",
      "الدوال قيم: نوعها توقيعها، فتُمرَّر كوسائط لفرز مخصص أو وسيط (`Middleware`) أو معالج حدث، وتُخزَّن في شرائح وخرائط. **الإغلاق** دالة تلتقط متغيرات من نطاقها المحيط وتبقيها حية بعد خروج الدالة الخارجية، فيصنع حالة خاصة بلا صنف: عدّاد يزيد كل استدعاء، أو مولّد معرّفات، أو دالة مهيأة بإعدادات. الالتقاط بالمرجع: الإغلاق يرى تعديلات المتغير اللاحقة ويراها هو. منذ `Go 1.22` متغيرات الحلقة جديدة كل دورة، فإغلاق يُنشأ داخل حلقة يلتقط قيمة دورته بأمان دون نسخة يدوية كما كان يلزم قديمًا — لكن الالتقاط ما زال بالمرجع لمتغيرات خارج الحلقة.",
      "الوسائط المتغيرة (`...T`) تجمع عددًا مفتوحًا في شريحة داخل الدالة، وتمرير شريحة موجودة يكون بـ`f(slice...)`. هي مثالية لأدوات مثل `fmt.Printf` وخيارات التهيئة، لكن إفراطها يخفي عقد الدالة؛ إن كان العدد ثابتًا معنويًا فوسائط صريحة أوضح. ونمط **الخيارات الدالية** (`Functional Options`) يبني على الإغلاقات: دوال صغيرة تعدّل إعدادات بناء كائن، فيحصل المستدعي على واجهة مقروءة قابلة للتوسع دون كسر التوافق. هذا النمط ستراه في مكتبات `Go` الاحترافية كلها تقريبًا عند بناء خوادم وعملاء.",
    ],
    explanationEn: [
      "Multiple returns are the cornerstone: a failable function returns (T, error), a lookup returns (value, ok), and the caller checks the second before using the first. No hidden exceptions and no ambiguous sentinel values like -1 or null. Named results (func f() (n int, err error)) document meaning in the signature and let defer modify the result before return, but a **bare return** in long functions hides what actually returns, so the professional rule: name results for documentation or defer modification, and almost always return explicit values. Note Go passes everything **by value**: a number is copied, a pointer is copied pointing at the same target, and a slice's header is copied sharing the backing array—understanding this explains most mutation surprises.",
      "defer registers a call executed when the function exits, however it exits: normal return or panic. Order is reverse (LIFO): the last deferred runs first, like stacking plates. The golden pattern is acquiring a resource and deferring its release on the very next line: open a file then defer file.Close(), lock a mutex then defer mu.Unlock(), making forgotten release impossible when adding an early return later. But watch two traps: deferred call arguments evaluate **immediately** at the defer line, not at execution, so defer fmt.Println(i) prints i's current value while defer func() { fmt.Println(i) }() reads its final value. Second, defer inside a long loop accumulates until the whole function exits, not the iteration's end, exhausting file handles; extract the loop body into a function.",
      "Functions are values: their type is their signature, so they pass as arguments for custom sorting, middleware, or event handlers, and store in slices and maps. A **closure** captures variables from its surrounding scope and keeps them alive after the outer function exits, creating private state without a class: a counter incrementing per call, an ID generator, or a preconfigured function. Capture is by reference: the closure sees later mutations and vice versa. Since Go 1.22 loop variables are fresh per iteration, so a closure created in a loop safely captures its iteration's value without the old manual copy—but capture is still by reference for variables outside the loop.",
      "Variadic arguments (...T) gather an open count into a slice inside the function, and passing an existing slice uses f(slice...). They suit tools like fmt.Printf and configuration options, but overuse hides the function's contract; if the count is semantically fixed, explicit parameters are clearer. The **functional options** pattern builds on closures: small functions modifying an object's construction settings, giving callers a readable, extensible interface without breaking compatibility. You will see this pattern in nearly all professional Go libraries building servers and clients.",
    ],
    sections: [
      {
        title: {
          ar: "إرجاع متعدد ووسائط متغيرة: عقد `(value, error)` بيدك",
          en: "Multiple returns and variadics: the (value, error) contract in hand",
        },
        paragraphs: {
          ar: [
            "المثال دالة قسمة ترجع نتيجة وخطأ، ودالة مجموع بوسائط متغيرة تُستدعى بقيم مفردة وبشريحة منشورة بـ`...`. لاحظ انضباط المستدعي: يفحص الخطأ قبل طباعة النتيجة، فلا يطبع صفرًا مضللًا عند الفشل. هذا الانضباط ليس أدبًا بل عقد: القيمة المرافقة لخطأ غير صفري غير معرّفة غالبًا، واستخدامها قبل الفحص مصدر أخطاء إنتاجية كلاسيكي.",
            "صمّم توقيعاتك بحيث يكون الفشل مستحيل التجاهل بصريًا: خطأ آخر قيمة دائمًا، واسمه `err`، وفحصه أول سطر بعد الاستدعاء. مراجع الكود في فرق `Go` يبحث عن هذا النمط بعينه، وأي انحراف عنه علامة خطر.",
          ],
          en: [
            "The example is a division function returning a result and error, and a variadic sum called with individual values and with a slice spread via .... Note the caller's discipline: it checks the error before printing the result, never printing a misleading zero on failure. This discipline is a contract, not politeness: the value accompanying a non-nil error is usually undefined, and using it before checking is a classic production bug source.",
            "Design signatures so failure is visually impossible to ignore: error always last, named err, checked on the first line after the call. Code reviewers in Go teams scan for exactly this pattern, and any deviation is a red flag.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"errors"
	"fmt"
)

func divide(a, b float64) (float64, error) {
	if b == 0 {
		return 0, errors.New("division by zero")
	}
	return a / b, nil
}

func sum(nums ...int) int {
	total := 0
	for _, n := range nums {
		total += n
	}
	return total
}

func main() {
	for _, pair := range [][2]float64{{10, 4}, {1, 0}} {
		result, err := divide(pair[0], pair[1])
		if err != nil {
			fmt.Printf("%v/%v failed: %v\\n", pair[0], pair[1], err)
			continue
		}
		fmt.Printf("%v/%v = %v\\n", pair[0], pair[1], result)
	}
	fmt.Println("sum direct:", sum(1, 2, 3, 4))
	values := []int{10, 20, 30}
	fmt.Println("sum spread:", sum(values...))
}`,
          explanation: {
            ar: "القسمة على صفر ترجع خطأ صريحًا لا انهيارًا ولا قيمة حراسة، والمجموع المتغير يقبل قيمًا مفردة وشريحة منشورة.",
            en: "Division by zero returns an explicit error, not a crash or sentinel, and the variadic sum accepts individual values and a spread slice.",
          },
          expectedOutput:
            "10/4 = 2.5; 1/0 failed: division by zero; sum direct: 10; sum spread: 60.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تلمس القيمة قبل فحص الخطأ",
            en: "Warning: never touch the value before checking the error",
          },
          body: {
            ar: "القيمة المرافقة لخطأ قد تكون صفرية أو جزئية أو غير معرّفة؛ فحص `err` أولًا قاعدة لا استثناء لها، وتجاهله بـ`_` قرار يجب تبريره في تعليق.",
            en: "The value accompanying an error may be zero, partial, or undefined; checking err first is a rule without exceptions, and ignoring it with _ is a decision needing a justifying comment.",
          },
        },
      },
      {
        title: {
          ar: "`defer` بترتيب عكسي وتقييم فوري للوسائط",
          en: "defer in reverse order with immediate argument evaluation",
        },
        paragraphs: {
          ar: [
            "المثال يؤجل ثلاث طباعات ويرى ترتيبها المعكوس، ثم يفرّق بين وسيط مؤجل يُقيَّم فورًا وإغلاق مؤجل يقرأ لاحقًا. هذا الفرق الثاني هو أكثر أسئلة المقابلات والأخطاء الصامتة شيوعًا: `defer log(i)` يسجّل قيمة لحظة التأجيل، وإن أردت القيمة النهائية فغلّفها في إغلاق. في تحرير الموارد لا يهم الفرق غالبًا لأن المقبض نفسه ثابت، لكن في التسجيل والقياس يهم جدًا.",
            "استخدم `defer` لقياس زمن دالة بسطر واحد عند مدخلها، ولتحرير كل مورد بجانب اكتسابه، ولاسترداد `panic` عند الحدود كما في درس الأخطاء. وتجنبه داخل حلقات طويلة تفتح موارد كثيرة؛ استخرج الدورة في دالة فيعمل `defer` عند خروجها كل مرة.",
          ],
          en: [
            "The example defers three prints and shows their reversed order, then distinguishes a deferred argument evaluated immediately from a deferred closure reading later. This second difference is among the most common interview questions and silent bugs: defer log(i) records the value at defer time; for the final value, wrap it in a closure. For resource release the difference rarely matters since the handle is fixed, but for logging and measurement it matters greatly.",
            "Use defer to time a function with one line at its entry, to release every resource beside its acquisition, and to recover panics at boundaries as in the errors lesson. Avoid it inside long loops opening many resources; extract the iteration into a function so defer runs at each exit.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import "fmt"

func trace() {
	defer fmt.Println("deferred 1")
	defer fmt.Println("deferred 2")
	defer fmt.Println("deferred 3")
	fmt.Println("body")
}

func main() {
	trace()
	i := 1
	defer fmt.Println("deferred arg i =", i)      // يُقيَّم الآن: 1
	defer func() { fmt.Println("deferred closure i =", i) }() // يُقرأ لاحقًا
	i = 99
	fmt.Println("main body i =", i)
}`,
          explanation: {
            ar: "المؤجلات تعمل عكسيًا عند خروج كل دالة، والوسيط التقط 1 فورًا بينما الإغلاق قرأ 99 النهائية.",
            en: "Deferred calls run in reverse at each function exit; the argument captured 1 immediately while the closure read the final 99.",
          },
          expectedOutput:
            "body; deferred 3; deferred 2; deferred 1; main body i = 99; deferred closure i = 99; deferred arg i = 1.",
        },
        table: {
          title: {
            ar: "جدول قرار: أدوات الدوال ومتى تختارها",
            en: "Decision table: function tools and when to choose them",
          },
          headers: {
            ar: ["الموقف", "الأداة", "المكسب", "احذر"],
            en: ["Situation", "Tool", "Gain", "Watch out"],
          },
          rows: [
            {
              cellsAr: [
                "عملية قد تفشل",
                "إرجاع `(T, error)`",
                "فشل صريح لا يُنسى",
                "افحص الخطأ قبل القيمة",
              ],
              cellsEn: [
                "Operation may fail",
                "Return (T, error)",
                "Explicit, unforgettable failure",
                "Check error before value",
              ],
            },
            {
              cellsAr: [
                "تحرير مورد",
                "`defer` بجانب الاكتساب",
                "لا نسيان عند رجوع مبكر",
                "داخل حلقة يتراكم لنهاية الدالة",
              ],
              cellsEn: [
                "Releasing a resource",
                "defer beside acquisition",
                "No forgetting on early return",
                "Inside a loop it accumulates to function end",
              ],
            },
            {
              cellsAr: [
                "حالة خاصة بلا صنف",
                "إغلاق يلتقط متغيرًا",
                "تغليف خفيف",
                "الالتقاط بالمرجع لا بالنسخ",
              ],
              cellsEn: [
                "Private state without a class",
                "Closure capturing a variable",
                "Lightweight encapsulation",
                "Capture is by reference, not copy",
              ],
            },
            {
              cellsAr: [
                "عدد وسائط مفتوح",
                "وسائط متغيرة `...T`",
                "واجهة مرنة",
                "تخفي العقد إن أُفرط فيها",
              ],
              cellsEn: [
                "Open argument count",
                "Variadic ...T",
                "Flexible interface",
                "Hides the contract if overused",
              ],
            },
            {
              cellsAr: [
                "توثيق النتائج",
                "نتائج مسماة",
                "توقيع أوضح وتعديل بـ`defer`",
                "إرجاع عارٍ في دالة طويلة يخفي",
              ],
              cellsEn: [
                "Documenting results",
                "Named results",
                "Clearer signature, defer can modify",
                "Bare return in a long function hides",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: `defer` يعمل حتى عند `panic`",
            en: "Note: defer runs even on panic",
          },
          body: {
            ar: "المؤجلات تُنفَّذ أثناء فك المكدّس عند `panic` أيضًا، ولهذا تحرير الموارد واسترداد الحدود يعتمدان عليها؛ لكنها لا تعمل عند قتل العملية أو `os.Exit`.",
            en: "Deferred calls also run while unwinding on panic, which is why resource release and boundary recovery rely on them; they do not run on process kill or os.Exit.",
          },
        },
      },
      {
        title: {
          ar: "إغلاقات تصنع حالة: عدّاد وخيارات دالية",
          en: "Closures making state: a counter and functional options",
        },
        paragraphs: {
          ar: [
            "عدّاد الإغلاق يحتفظ بمتغير خاص لا يصل إليه أحد إلا عبر الدالة المرجعة، وكل استدعاء للمصنع يصنع عدّادًا مستقلًا. هذا تغليف حقيقي بلا صنف ولا حقول. والنمط الثاني خيارات دالية لبناء خادم: قيم افتراضية آمنة، ودوال خيار صغيرة تعدّل ما يحتاجه المستدعي فقط، فتتوسع الواجهة مستقبلًا دون كسر أي مستدعٍ قائم.",
            "انتبه أن الإغلاق الذي يلتقط متغيرًا كبيرًا يبقيه حيًا ما عاش الإغلاق؛ في مسارات ساخنة طويلة العمر قد يعني ذلك ذاكرة محتجزة غير متوقعة. التقط ما تحتاجه فقط، وانسخ القيم الصغيرة صراحة إن أردت قطع الارتباط.",
          ],
          en: [
            "A closure counter keeps a private variable reachable only through the returned function, and each factory call makes an independent counter. This is real encapsulation without a class or fields. The second pattern is functional options for building a server: safe defaults, and small option functions adjusting only what the caller needs, so the interface extends in future without breaking existing callers.",
            "Note that a closure capturing a large variable keeps it alive as long as the closure lives; on long-lived hot paths that can mean unexpectedly retained memory. Capture only what you need, and copy small values explicitly to sever the link.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import "fmt"

func counter(start int) func() int {
	n := start
	return func() int {
		n++
		return n
	}
}

type Server struct{ Addr string; MaxConns int }
type Option func(*Server)

func WithMaxConns(n int) Option {
	return func(s *Server) { s.MaxConns = n }
}

func NewServer(addr string, opts ...Option) Server {
	s := Server{Addr: addr, MaxConns: 100}
	for _, opt := range opts {
		opt(&s)
	}
	return s
}

func main() {
	next := counter(10)
	fmt.Println(next(), next(), next())
	other := counter(0)
	fmt.Println("independent:", other())
	srv := NewServer(":8080", WithMaxConns(500))
	fmt.Printf("server %s maxConns=%d\\n", srv.Addr, srv.MaxConns)
}`,
          explanation: {
            ar: "كل عدّاد يحتفظ بحالته الخاصة، وخيار دالي واحد عدّل الافتراضي دون تغيير توقيع الباني.",
            en: "Each counter keeps its own private state, and one functional option adjusted the default without changing the constructor signature.",
          },
          expectedOutput:
            "11 12 13; independent: 1; server :8080 maxConns=500.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الخيارات الدالية لواجهات ستتوسع",
            en: "Tip: functional options for interfaces that will grow",
          },
          body: {
            ar: "إن كان لبانيك أكثر من إعدادين اختياريين أو تتوقع إضافات، فالخيارات الدالية تحمي التوافق؛ وإن كان إعدادًا واحدًا ثابتًا فوسيط صريح أبسط وأوضح.",
            en: "If your constructor has more than two optional settings or you expect additions, functional options protect compatibility; for one fixed setting an explicit parameter is simpler and clearer.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: `defer` داخل حلقة يفتح ملفات كثيرة",
          en: "Trap: defer inside a loop opening many files",
        },
        body: {
          ar: "المؤجلات لا تعمل بنهاية الدورة بل بنهاية الدالة، فحلقة تعالج ألف ملف بـ`defer Close` تبقي ألف مقبض مفتوحًا. استخرج جسم الدورة في دالة أو أغلق صراحة داخل الدورة.",
          en: "Deferred calls run at function end, not iteration end, so a loop processing a thousand files with defer Close keeps a thousand handles open. Extract the iteration body into a function or close explicitly inside the loop.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: إرجاع عارٍ يخفي قيمًا صفرية غير مقصودة",
          en: "Trap: bare return hiding unintended zero values",
        },
        body: {
          ar: "في دالة طويلة بنتائج مسماة، مسار رجوع مبكر عارٍ قد يرجع صفرًا و`nil` رغم فشل جزئي. ارجع بقيم صريحة، واحتفظ بالنتائج المسماة للتوثيق وتعديل `defer` فقط.",
          en: "In a long function with named results, an early bare return may return zero and nil despite partial failure. Return explicit values; keep named results for documentation and defer modification only.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: تجاهل خطأ إغلاق ملف كُتب إليه",
          en: "Security trap: ignoring the close error of a written file",
        },
        body: {
          ar: "إغلاق ملف للكتابة قد يفشل عند تفريغ المخزن، وتجاهل خطأه يعني بيانات ظننتها محفوظة وهي مفقودة. في مسارات الكتابة الحرجة افحص خطأ `Close` صراحة أو عبر نتيجة مسماة يعدّلها `defer`.",
          en: "Closing a file opened for writing can fail while flushing buffers; ignoring its error means data you believed saved is lost. On critical write paths check the Close error explicitly or via a named result modified by defer.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: معالج ملف بـ`defer` وقياس زمن",
          en: "Exercise 1: a file processor with defer and timing",
        },
        prompt: {
          ar: "اكتب دالة تعالج قائمة أسماء ملفات وهمية: لكل ملف دالة داخلية تؤجل طباعة إغلاقه وقياسه، بحيث يعمل المؤجل بنهاية كل ملف لا بنهاية القائمة كلها، وترجع عدد المعالجة وخطأ عند اسم فارغ.",
          en: "Write a function processing a list of fake filenames: an inner function per file deferring its close and timing prints, so deferred calls run at each file's end, not the whole list's, returning the processed count and an error on an empty name.",
        },
        requirements: {
          ar: [
            "استخراج جسم الدورة في دالة حتى يعمل `defer` لكل ملف على حدة.",
            "ترتيب المؤجلات داخل الدالة الداخلية عكسي وملاحظ في الخرج.",
            "اسم فارغ يرجع خطأ ويوقف المعالجة مع إظهار ما أُنجز قبلها.",
          ],
          en: [
            "Extract the iteration body into a function so defer runs per file.",
            "Deferred order inside the inner function is reverse and visible in output.",
            "An empty name returns an error and stops processing, showing what completed before it.",
          ],
        },
        hint: {
          ar: "الدالة الداخلية تستقبل الاسم وترجع خطأ؛ و`defer`ان فيها يعملان بترتيب عكسي عند خروجها كل مرة.",
          en: "The inner function takes the name and returns an error; its two defers run in reverse at each exit.",
        },
        solution: {
          language: "go",
          code: `package main

import (
	"errors"
	"fmt"
)

func processOne(name string) error {
	if name == "" {
		return errors.New("empty filename")
	}
	defer fmt.Println("closed", name)
	defer fmt.Println("measured", name)
	fmt.Println("processing", name)
	return nil
}

func main() {
	done := 0
	for _, name := range []string{"a.txt", "b.txt", "", "c.txt"} {
		if err := processOne(name); err != nil {
			fmt.Println("stopped:", err, "done:", done)
			return
		}
		done++
	}
	fmt.Println("all done:", done)
}`,
          explanation: {
            ar: "كل ملف يطبع معالجته ثم قياسه ثم إغلاقه بترتيب المؤجلات العكسي، والاسم الفارغ يوقف بعد ملفين منجزين.",
            en: "Each file prints processing, then measured, then closed in reverse defer order, and the empty name stops after two completed files.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مولّد معرّفات ومصفاة دالية",
          en: "Exercise 2: an ID generator and a function filter",
        },
        prompt: {
          ar: "اصنع بإغلاق مولّد معرّفات يبدأ من قيمة وبادئة نصية ويزيد كل استدعاء، ودالة تصفية تستقبل شريحة أعداد ودالة شرط وترجع ما يحقق الشرط، ثم ركّبهما لطباعة معرّفات للأعداد الزوجية فقط.",
          en: "Build with a closure an ID generator starting from a value with a text prefix, incrementing per call, and a filter function taking an integer slice and a predicate function returning matches; combine them to print IDs for even numbers only.",
        },
        requirements: {
          ar: [
            "المولّد إغلاق يحتفظ بعدّاد خاص وبادئة، ومولّدان مستقلان لا يتداخلان.",
            "دالة التصفية تستقبل شرطًا كقيمة دالية ولا تعرف قاعدة الزوجية بنفسها.",
            "الخرج يثبت استقلال المولّدين وصحة التصفية.",
          ],
          en: [
            "The generator is a closure holding a private counter and prefix; two generators do not interfere.",
            "The filter receives the predicate as a function value and does not itself know the evenness rule.",
            "Output proves generator independence and filter correctness.",
          ],
        },
        hint: {
          ar: "نوع الشرط `func(int) bool`، والمولّد يرجع `func() string` يلتقط العدّاد والبادئة.",
          en: "The predicate type is func(int) bool, and the generator returns func() string capturing counter and prefix.",
        },
        solution: {
          language: "go",
          code: `package main

import "fmt"

func idGen(prefix string, start int) func() string {
	n := start
	return func() string {
		n++
		return fmt.Sprintf("%s-%d", prefix, n)
	}
}

func filter(nums []int, keep func(int) bool) []int {
	var out []int
	for _, n := range nums {
		if keep(n) {
			out = append(out, n)
		}
	}
	return out
}

func main() {
	nextID := idGen("user", 100)
	evens := filter([]int{1, 2, 3, 4, 5, 6}, func(n int) bool { return n%2 == 0 })
	for _, n := range evens {
		fmt.Printf("%s value=%d\\n", nextID(), n)
	}
	other := idGen("order", 0)
	fmt.Println("independent:", other())
}`,
          explanation: {
            ar: "الإغلاق يحتفظ بعدّاده وبادئته، والتصفية عامة بأي شرط، والمولّد الثاني يبدأ من صفره الخاص.",
            en: "The closure holds its counter and prefix, the filter is generic over any predicate, and the second generator starts from its own zero.",
          },
        },
      },
    ],
    takeawaysAr: [
      "زوج `(value, error)` عقد اللغة، وفحص الخطأ قبل القيمة قاعدة لا تنكسر.",
      "`defer` بجانب اكتساب المورد، بترتيب عكسي، ووسائطه تُقيَّم فورًا.",
      "الإغلاق حالة خاصة بلا صنف، ويلتقط بالمرجع لا بالنسخ.",
      "الوسائط المتغيرة والخيارات الدالية لواجهات مرنة قابلة للتوسع.",
      "كل تمرير بالقيمة؛ فهم نسخ المؤشر ورأس الشريحة يفسر مفاجآت التعديل.",
    ],
    takeawaysEn: [
      "The (value, error) pair is the language contract; checking error before value never breaks.",
      "defer beside resource acquisition, in reverse order, with arguments evaluated immediately.",
      "A closure is private state without a class, capturing by reference, not copy.",
      "Variadics and functional options for flexible, extensible interfaces.",
      "All passing is by value; understanding pointer and slice-header copies explains mutation surprises.",
    ],
    glossary: [
      {
        term: "Multiple Return Values",
        definition: {
          ar: "إرجاع الدالة أكثر من قيمة، وأشهره `(value, error)` لتمثيل النجاح والفشل صراحة.",
          en: "A function returning more than one value, most famously (value, error) representing success and failure explicitly.",
        },
      },
      {
        term: "Defer",
        definition: {
          ar: "تأجيل استدعاء إلى خروج الدالة بترتيب عكسي، لتحرير الموارد بأمان.",
          en: "Postponing a call until function exit in reverse order, for safe resource release.",
        },
      },
      {
        term: "Closure",
        definition: {
          ar: "دالة تلتقط متغيرات بيئتها بالمرجع وتبقيها حية بعد خروج الدالة الخارجية.",
          en: "A function capturing its environment's variables by reference, keeping them alive after the outer function exits.",
        },
      },
      {
        term: "Variadic",
        definition: {
          ar: "وسيط أخير `...T` يجمع عددًا مفتوحًا من القيم في شريحة داخل الدالة.",
          en: "A final ...T parameter gathering an open number of values into a slice inside the function.",
        },
      },
      {
        term: "Functional Options",
        definition: {
          ar: "نمط بناء بإعدادات افتراضية ودوال خيار صغيرة تعدّلها دون كسر التوافق.",
          en: "A construction pattern with defaults and small option functions modifying them without breaking compatibility.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// go-functions-defer-closures-demo.js
// يحاكي إرجاعات متعددة وdefer LIFO وعدّادات إغلاق.
function divide(a, b) {
  if (b === 0) return [0, "division by zero"];
  return [a / b, null];
}
for (const [a, b] of [[10, 4], [1, 0]]) {
  const [result, err] = divide(a, b);
  console.log(err ? a + "/" + b + " failed: " + err : a + "/" + b + " = " + result);
}
const deferred = [];
deferred.push(() => console.log("deferred 1"));
deferred.push(() => console.log("deferred 2"));
console.log("body");
while (deferred.length) deferred.pop()(); // LIFO مثل defer Go
function counter(start) { let n = start; return () => ++n; }
const next = counter(10);
console.log("counter:", next(), next(), next());
console.log("defer args evaluate now; deferred closures read later");`,
    quiz: [
      {
        questionAr:
          "دالة تفتح ملفًا وتعالجه وترجع مبكرًا في ثلاثة مسارات، وكل مسار يجب أن يغلق الملف. ما النمط الأضمن؟",
        questionEn:
          "A function opens a file, processes it, and returns early on three paths, each of which must close the file. What is the surest pattern?",
        optionsAr: [
          "نسخ `file.Close()` قبل كل `return` وتذكّرها عند إضافة مسار رابع",
          "ترك الإغلاق لجامع القمامة عند جمع المقبض",
          "`defer file.Close()` في السطر التالي للفتح مباشرة، فيعمل عند أي خروج",
          "إغلاق الملف قبل المعالجة ثم إعادة فتحه عند الحاجة",
        ],
        optionsEn: [
          "Copy file.Close() before each return and remember it when adding a fourth path",
          "Leave closing to the garbage collector when it collects the handle",
          "defer file.Close() on the line right after opening, running on any exit",
          "Close the file before processing and reopen it when needed",
        ],
        answer: 2,
        explanationAr:
          "`defer` بجانب الاكتساب يجعل التحرير تلقائيًا على كل مسارات الخروج، بما فيها `panic`، دون اعتماد على ذاكرة المبرمج.",
        explanationEn:
          "defer beside acquisition makes release automatic on every exit path, including panic, without relying on programmer memory.",
      },
      {
        questionAr:
          "كود يؤجل تسجيل قيمة عدّاد ثم يغيّر العدّاد، فيطبع السجل القيمة القديمة لا النهائية. لماذا؟",
        questionEn:
          "Code defers logging a counter value then changes the counter, and the log prints the old value, not the final one. Why?",
        optionsAr: [
          "وسائط الاستدعاء المؤجل تُقيَّم فورًا عند سطر `defer`؛ للإغلاق المؤجل وحده قراءة لاحقة",
          "`defer` يعمل قبل جسم الدالة لا بعده",
          "العدّاد نسخة محلية لا تتغير أصلًا",
          "التسجيل المؤجل يُلغى عند تغيّر المتغير",
        ],
        optionsEn: [
          "Deferred call arguments evaluate immediately at the defer line; only a deferred closure reads later",
          "defer runs before the function body, not after",
          "The counter is a local copy that never changes",
          "Deferred logging is cancelled when the variable changes",
        ],
        answer: 0,
        explanationAr:
          "الفرق الجوهري: `defer f(i)` يلتقط قيمة `i` الآن، و`defer func() { f(i) }()` يقرأها عند الخروج.",
        explanationEn:
          "The essential difference: defer f(i) captures i's value now; defer func() { f(i) }() reads it at exit.",
      },
      {
        questionAr:
          "حلقة تعالج عشرة آلاف ملف وتؤجل إغلاق كل ملف، فينهار البرنامج بنفاد المقابض. ما الإصلاح؟",
        questionEn:
          "A loop processes ten thousand files deferring each close, and the program crashes with exhausted handles. What is the fix?",
        optionsAr: [
          "زد حد مقابض نظام التشغيل حتى ينتهي البرنامج",
          "استخرج معالجة الملف الواحد في دالة، فيعمل `defer` عند خروجها كل دورة",
          "استخدم `defer` مرتين لكل ملف لتسريع الإغلاق",
          "اجمع الملفات كلها في الذاكرة ثم أغلقها دفعة واحدة",
        ],
        optionsEn: [
          "Raise the OS handle limit until the program finishes",
          "Extract single-file processing into a function so defer runs at its exit each iteration",
          "Use defer twice per file to speed closing",
          "Load all files into memory then close them in one batch",
        ],
        answer: 1,
        explanationAr:
          "المؤجلات تعمل بنهاية الدالة لا الدورة؛ استخراج الدورة في دالة يجعل عمر كل مقبض دورة واحدة.",
        explanationEn:
          "Deferred calls run at function end, not iteration end; extracting the iteration into a function makes each handle live one iteration.",
      },
      {
        questionAr:
          "باني خادم له إعدادات اختيارية تتزايد مع كل إصدار، وكل إضافة تكسر مستدعين قائمين. ما النمط الأنسب؟",
        questionEn:
          "A server constructor has optional settings growing each release, and every addition breaks existing callers. What pattern fits?",
        optionsAr: [
          "وسيط جديد في نهاية التوقيع مع كل إصدار وتحديث كل المستدعين",
          "متغيرات عامة يعدّلها المستدعي قبل البناء",
          "نسخ الباني باسم جديد لكل تركيبة إعدادات",
          "خيارات دالية: افتراضيات آمنة ودوال خيار صغيرة، فالإضافة لا تغيّر التوقيع",
        ],
        optionsEn: [
          "A new parameter at the end of the signature each release, updating all callers",
          "Global variables the caller mutates before construction",
          "Copying the constructor under a new name per settings combination",
          "Functional options: safe defaults and small option functions, so additions never change the signature",
        ],
        answer: 3,
        explanationAr:
          "الخيارات الدالية تبني على الإغلاقات والوسائط المتغيرة، فتتوسع الواجهة بإضافة دوال خيار دون لمس التوقيع أو المستدعين.",
        explanationEn:
          "Functional options build on closures and variadics, extending the interface by adding option functions without touching the signature or callers.",
      },
    ],
  },
  {
    slug: "go-slices-maps",
    titleAr:
      "الشرائح والخرائط في `Go`: رأس الشريحة والمصفوفة الخلفية، و`append` والاسم المستعار، والخرائط وفحص الوجود، والفرز الحديث",
    titleEn:
      "Slices and maps in Go: the slice header and backing array, append and aliasing, maps and existence checks, and modern sorting",
    summaryAr:
      "الشريحة ليست مصفوفة بل نافذة عليها: رأس صغير يحمل مؤشرًا وطولًا وسعة، ومشاركة المصفوفة الخلفية تجعل `append` والتقطيع مصدر مفاجآت الاسم المستعار الأشهر في `Go`. والخريطة جدول تجزئة مدمج بقيمة صفرية `nil` تقرأ منها بأمان ولا تكتب، وفحص الوجود بصيغة `value, ok`. نتعلم متى تنسخ بـ`copy` أو `slices.Clone`، وكيف تحجز سعة مسبقة بـ`make`، وفرزًا وبحثًا حديثين من حزمة `slices` دون واجهات قديمة، وقاعدة أن الخريطة غير آمنة للكتابة المتزامنة وأن ترتيب تكرارها عشوائي عمدًا.",
    summaryEn:
      "A slice is not an array but a window on one: a small header holding pointer, length, and capacity, and sharing the backing array makes append and slicing the source of Go's most famous aliasing surprises. A map is a built-in hash table whose zero value nil is safe to read but not write, with existence checks via the value, ok form. We learn when to copy with copy or slices.Clone, how to preallocate capacity with make, modern sorting and searching from the slices package without legacy interfaces, and the rule that maps are unsafe for concurrent writes and their iteration order is deliberately random.",
    duration: "105 دقيقة",
    source: "https://go.dev/blog/slices-intro",
    prerequisitesAr: [
      "درسا الأنواع والتحكم: قيم صفرية و`range` ونسخة قيمة التكرار.",
      "فهم التمرير بالقيمة ونسخ رأس الشريحة من درس الدوال.",
      "معرفة أولية بجداول التجزئة من أي لغة سابقة.",
    ],
    prerequisitesEn: [
      "The types and control-flow lessons: zero values, range, and the iteration value copy.",
      "Understanding pass-by-value and slice-header copying from the functions lesson.",
      "Basic hash-table familiarity from any previous language.",
    ],
    objectivesAr: [
      "شرح رأس الشريحة (مؤشر، طول، سعة) والتنبؤ بسلوك التقطيع و`append`.",
      "تجنب فخ الاسم المستعار بالنسخ الصريح أو التقطيع كامل السعة `s[:n:n]`.",
      "استخدام الخرائط بفحص `value, ok` وحذف وعدّ، وفهم خريطة `nil`.",
      "حجز سعة مسبقة بـ`make` لتقليل إعادة التخصيص في المسارات الساخنة.",
      "فرز وبحث وعكس حديث بحزمة `slices` وحذف آمن دون تسريب مراجع.",
    ],
    objectivesEn: [
      "Explain the slice header (pointer, length, capacity) and predict slicing and append behavior.",
      "Avoid the aliasing trap with explicit copying or full-capacity slicing s[:n:n].",
      "Use maps with value, ok checks, deletion, and counting, and understand the nil map.",
      "Preallocate capacity with make to reduce reallocation on hot paths.",
      "Sort, search, and reverse modernly with the slices package and delete without leaking references.",
    ],
    explanationAr: [
      "المصفوفة في `Go` قيمة ثابتة الحجم جزء من نوعها: `[3]int` و`[4]int` نوعان مختلفان، والإسناد ينسخها كلها. الشريحة `[]int` نافذة مرنة: رأس من ثلاثة حقول — مؤشر إلى أول عنصر في مصفوفة خلفية، وطول `len`، وسعة `cap` حتى نهاية المصفوفة. التقطيع `s[1:3]` يصنع رأسًا جديدًا يشارك المصفوفة نفسها، فتعديل عنصر عبر النافذة يراه الأصل. تمرير شريحة لدالة ينسخ الرأس فقط، فتعديل العناصر يظهر للمستدعي، لكن `append` داخل الدالة قد يخصص مصفوفة جديدة لا يراها المستدعي إن لم تُرجَع الشريحة. هذه القواعد الثلاث تفسر تسعين بالمئة من مفاجآت الشرائح.",
      "`append` يضيف إن وجد سعة في المصفوفة الخلفية، وإلا خصّص مصفوفة أكبر (نحو الضعف للصغيرة) ونسخ. الخطر أن شريحتين تتشاركان مصفوفة، فإضافة عبر إحداهما ضمن السعة تكتب فوق عناصر تراها الأخرى — **الاسم المستعار** (`Aliasing`). الدفاعات: انسخ صراحة بـ`slices.Clone` أو `append([]T(nil), s...)` حين تحتاج استقلالًا، أو اقطع بسعة كاملة `s[:len(s):len(s)]` فيجبر أي `append` لاحق على التخصيص. وحين تعرف الحجم النهائي تقريبًا احجز بـ`make([]T, 0, n)` فتتجنب نسخًا متكررًا أثناء النمو. الشريحة الصفرية `nil` صالحة للقراءة و`append` و`len`، فلا حاجة لتهيئتها فارغة إلا لتمييز «لا شيء» عن «فارغ» في `JSON` مثلًا.",
      "الخريطة `map[K]V` جدول تجزئة مدمج: إنشاؤها بـ`make` أو حرفية، وقراءتها بمفتاح غائب تعطي القيمة الصفرية بصمت، ولهذا فحص الوجود `v, ok := m[k]` إلزامي حين تفرّق الغياب عن صفر مخزّن. الخريطة الصفرية `nil` تقرأ منها بأمان (`ok` كاذبة) لكن الكتابة إليها تنهار بـ`panic`؛ هيّئها قبل أول كتابة. الحذف بـ`delete` آمن حتى لمفتاح غائب. المفاتيح يجب أن تكون قابلة للمقارنة: أعداد وسلاسل وتراكيب بلا شرائح، لا شرائح ولا خرائط ولا دوال. والخريطة **غير آمنة** للقراءة والكتابة المتزامنة؛ كتابة متزامنة قد تنهار وقت التشغيل، والحل قفل أو `sync.Map` لحالات خاصة أو تصميم بمالك واحد عبر قناة.",
      "حزمة `slices` الحديثة (منذ `Go 1.21`) تعطي فرزًا وبحثًا وعكسًا وحذفًا بأنواع عامة آمنة: `slices.Sort` و`SortFunc` بمقارن، و`BinarySearch` على مرتبة، و`Contains` و`Clone` و`Delete`. حذف عنصر من منتصف شريحة مؤشرات يجب أن يصفّر الذيل المحذوف حتى لا يحتفظ بمؤشرات تمنع جمع القمامة؛ `slices.Delete` الحديثة تفعل ذلك. ولاحظ كلفة العمليات: إلحاق ووصول بالفهرس ثابتان تقريبًا، وحذف من المنتصف خطي، وبحث خطي في غير مرتبة مقابل لوغاريتمي في مرتبة. اختيار البنية — شريحة مرتبة أم خريطة — قرار بحث وتكرار: الخريطة للوصول بالمفتاح، والشريحة للترتيب والتكرار المتسلسل.",
    ],
    explanationEn: [
      "An array in Go is a fixed-size value whose size is part of its type: [3]int and [4]int are different types, and assignment copies it whole. A slice []int is a flexible window: a three-field header—pointer to the first element in a backing array, length len, and capacity cap to the array's end. Slicing s[1:3] makes a new header sharing the same array, so mutating an element through the window is seen by the original. Passing a slice to a function copies only the header, so element mutation shows to the caller, but append inside may allocate a new array the caller never sees unless the slice is returned. These three rules explain ninety percent of slice surprises.",
      "append adds in place if the backing array has capacity, otherwise allocates a larger array (roughly double for small ones) and copies. The danger is two slices sharing an array, so appending through one within capacity overwrites elements the other sees—**aliasing**. Defenses: copy explicitly with slices.Clone or append([]T(nil), s...) when you need independence, or slice with full capacity s[:len(s):len(s)] forcing any later append to allocate. When you roughly know the final size, preallocate with make([]T, 0, n) avoiding repeated copying while growing. The nil slice is valid for reading, append, and len, so no need to initialize it empty except to distinguish 'nothing' from 'empty' in JSON, for example.",
      "A map[K]V is a built-in hash table: created with make or a literal, reading an absent key silently yields the zero value, so the existence check v, ok := m[k] is mandatory when absence differs from a stored zero. The nil map reads safely (ok false) but writing to it panics; initialize before the first write. delete is safe even for absent keys. Keys must be comparable: numbers, strings, and structs without slices—not slices, maps, or functions. A map is **unsafe** for concurrent read/write; concurrent writes can crash at runtime, and the fix is a lock, sync.Map for special cases, or single-owner design via a channel.",
      "The modern slices package (since Go 1.21) provides type-safe generic sorting, searching, reversing, and deletion: slices.Sort and SortFunc with a comparator, BinarySearch on sorted data, Contains, Clone, and Delete. Deleting from the middle of a pointer slice must zero the removed tail so it does not retain pointers blocking garbage collection; modern slices.Delete does this. Note operation costs: append and index access are near-constant, middle deletion is linear, linear search on unsorted versus logarithmic on sorted. Choosing the structure—sorted slice or map—is a lookup-and-iteration decision: map for key access, slice for order and sequential iteration.",
    ],
    sections: [
      {
        title: {
          ar: "الاسم المستعار بيدك: تقطيع و`append` يكتب فوق جاره",
          en: "Aliasing in your hands: slicing and append overwriting a neighbor",
        },
        paragraphs: {
          ar: [
            "المثال يقطع شريحة من أصل أكبر ثم يلحق بها ضمن السعة، فيكتب فوق عنصر يراه الأصل، ثم يعيد التجربة بتقطيع كامل السعة فيخصص `append` مصفوفة مستقلة ويسلم الأصل. هذا هو الفخ الذي يفسد بيانات بصمت في الإنتاج: دالة تستلم شريحة وتضيف إليها فتغيّر بيانات مستدعيها دون أن تدري.",
            "قاعدة مراجعة: أي دالة تلحق بشريحة مستلمة يجب أن توثّق ذلك أو تنسخ أولًا؛ وأي شريحة تحتفظ بها طويلًا من مخزن كبير مؤقت يجب أن تُنسخ، وإلا أبقت المصفوفة الضخمة كلها حية في الذاكرة من أجل عناصر قليلة.",
          ],
          en: [
            "The example slices from a larger original then appends within capacity, overwriting an element the original sees, then repeats with full-capacity slicing so append allocates independently and the original survives. This is the trap silently corrupting production data: a function receives a slice, appends to it, and changes its caller's data unknowingly.",
            "Review rule: any function appending to a received slice must document it or copy first; and any slice retained long from a large temporary buffer must be copied, or it keeps the whole huge array alive in memory for a few elements.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import "fmt"

func main() {
	base := []int{1, 2, 3, 4, 5}
	window := base[:2] // الطول 2 والسعة 5: تشارك المصفوفة الخلفية
	window = append(window, 99)
	fmt.Println("base after append via window:", base)

	safe := base[:2:2] // شريحة ممتلئة السعة: الإلحاق يجب أن يخصّص جديدًا
	safe = append(safe, 77)
	fmt.Println("base after safe append:", base)
	fmt.Println("safe:", safe, "len", len(safe), "cap", cap(safe))
}`,
          explanation: {
            ar: "الإلحاق عبر النافذة كتب 99 فوق العنصر الثالث في الأصل، بينما التقطيع كامل السعة أجبر تخصيصًا مستقلًا فبقي الأصل سليمًا.",
            en: "Appending through the window wrote 99 over the original's third element, while full-capacity slicing forced independent allocation and the original stayed intact.",
          },
          expectedOutput:
            "base after append via window: [1 2 99 4 5]; base after safe append: [1 2 99 4 5]; safe: [1 2 77] len 3 cap 4.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: شريحة صغيرة قد تحتجز مصفوفة ضخمة",
            en: "Warning: a small slice may retain a huge array",
          },
          body: {
            ar: "تقطيع بضعة عناصر من مخزن ميغابايتات والاحتفاظ بها يبقي المخزن كله حيًا؛ انسخ بـ`slices.Clone` ما ستحتفظ به طويلًا، خاصة في الخوادم والذاكرات المؤقتة.",
            en: "Slicing a few elements from a megabyte buffer and retaining them keeps the whole buffer alive; Clone what you retain long-term, especially in servers and caches.",
          },
        },
      },
      {
        title: {
          ar: "خرائط بعدّ وفحص وجود وخرج حتمي مرتب",
          en: "Maps with counting, existence checks, and deterministic sorted output",
        },
        paragraphs: {
          ar: [
            "المثال يعدّ تكرار كلمات بخريطة، ثم يطبعها مرتبة بالمفاتيح لأن ترتيب التكرار عشوائي، ويفحص وجود مفتاح بصيغة `ok` مفرّقًا بين غائب وصفر مخزّن. نمط العدّ هذا — `counts[word]++` — يعمل لأن القراءة الغائبة تعطي صفرًا ثم تكتب الزيادة؛ وهو من أكثر أنماط `Go` اليومية.",
            "حين تحتاج ترتيب إدخال محفوظًا فالخريطة وحدها لا تكفي: رافقها بشريحة مفاتيح بترتيب الإدخال، أو استخدم شريحة تراكيب وابحث خطيًا إن كان العدد صغيرًا. اختيار البنية بوعي أوفر من محاربة طبيعتها.",
          ],
          en: [
            "The example counts word frequencies with a map, then prints sorted by key because iteration order is random, and checks key existence with the ok form distinguishing absent from stored zero. This counting pattern—counts[word]++—works because an absent read yields zero and the increment writes back; it is among Go's most daily patterns.",
            "When you need preserved insertion order, a map alone is not enough: pair it with a key slice in insertion order, or use a struct slice with linear search if the count is small. Choosing the structure deliberately beats fighting its nature.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"fmt"
	"slices"
)

func main() {
	words := []string{"go", "api", "go", "web", "api", "go"}
	counts := make(map[string]int)
	for _, w := range words {
		counts[w]++
	}
	keys := make([]string, 0, len(counts))
	for k := range counts {
		keys = append(keys, k)
	}
	slices.Sort(keys)
	for _, k := range keys {
		fmt.Printf("%s=%d\\n", k, counts[k])
	}
	if v, ok := counts["rust"]; ok {
		fmt.Println("rust count:", v)
	} else {
		fmt.Println("rust: absent (ok=false), zero read was", counts["rust"])
	}
}`,
          explanation: {
            ar: "العدّ بخريطة، والخرج مرتب بالمفاتيح فحتمي، وفحص `ok` يفرّق الغياب عن الصفر الذي تعطيه القراءة العادية.",
            en: "Counting with a map, output sorted by key so deterministic, and the ok check distinguishing absence from the zero a plain read yields.",
          },
          expectedOutput:
            "api=2; go=3; web=1; rust: absent (ok=false), zero read was 0.",
        },
        table: {
          title: {
            ar: "جدول قرار: شريحة أم خريطة أم نسخة؟",
            en: "Decision table: slice, map, or copy?",
          },
          headers: {
            ar: ["الموقف", "الاختيار", "لماذا", "احذر"],
            en: ["Situation", "Choice", "Why", "Watch out"],
          },
          rows: [
            {
              cellsAr: [
                "ترتيب وتكرار متسلسل",
                "شريحة",
                "ذاكرة متصلة ووصول بالفهرس",
                "حذف المنتصف خطي",
              ],
              cellsEn: [
                "Order and sequential iteration",
                "Slice",
                "Contiguous memory, index access",
                "Middle deletion is linear",
              ],
            },
            {
              cellsAr: [
                "وصول متكرر بمفتاح",
                "خريطة",
                "بحث ثابت تقريبًا",
                "ترتيب تكرار عشوائي",
              ],
              cellsEn: [
                "Repeated key access",
                "Map",
                "Near-constant lookup",
                "Random iteration order",
              ],
            },
            {
              cellsAr: [
                "احتفاظ طويل بجزء من مخزن كبير",
                "`slices.Clone`",
                "يحرر المصفوفة الضخمة",
                "كلفة نسخ مرة واحدة",
              ],
              cellsEn: [
                "Long retention from a large buffer",
                "slices.Clone",
                "Releases the huge array",
                "One-time copy cost",
              ],
            },
            {
              cellsAr: [
                "حجم نهائي معروف تقريبًا",
                "`make` بسعة محجوزة",
                "يمنع نسخ النمو المتكرر",
                "حجز مفرط يهدر ذاكرة",
              ],
              cellsEn: [
                "Roughly known final size",
                "make with reserved capacity",
                "Prevents repeated growth copies",
                "Over-reserving wastes memory",
              ],
            },
            {
              cellsAr: [
                "كتابة متزامنة من `goroutines`",
                "قفل أو مالك واحد",
                "الخريطة غير آمنة تزامنيًا",
                "انهيار وقت تشغيل لا خطأ ترجمة",
              ],
              cellsEn: [
                "Concurrent writes from goroutines",
                "Lock or single owner",
                "Maps are concurrency-unsafe",
                "Runtime crash, not compile error",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: خريطة `nil` تقرأ ولا تكتب",
            en: "Note: a nil map reads but does not write",
          },
          body: {
            ar: "إعلان `var m map[string]int` يعطي خريطة `nil`: القراءة و`len` و`delete` آمنة، وأول كتابة تنهار. هيّئ بـ`make` قبل الكتابة، خاصة في تراكيب تُبنى تدريجيًا.",
            en: "Declaring var m map[string]int gives a nil map: reads, len, and delete are safe, and the first write panics. Initialize with make before writing, especially in gradually built structs.",
          },
        },
      },
      {
        title: {
          ar: "فرز وبحث وحذف حديث بحزمة `slices`",
          en: "Modern sort, search, and delete with the slices package",
        },
        paragraphs: {
          ar: [
            "المثال يفرز تراكيب بمقارن متعدد الحقول عبر `slices.SortFunc` و`cmp.Compare`، ويبحث ثنائيًا في شريحة مرتبة، ويحذف عنصرًا بأمان. قبل العموميات كان هذا يتطلب واجهة `sort.Interface` بثلاث دوال لكل نوع؛ الآن دالة واحدة آمنة الأنواع. لاحظ أن المقارن يرجع سالبًا أو صفرًا أو موجبًا، وأن الفرز غير مستقر افتراضيًا؛ إن احتجت استقرارًا فـ`slices.SortStableFunc`.",
            "ابحث ثنائيًا فقط في بيانات مرتبة فعلًا ومحفوظة الترتيب؛ بحث ثنائي في غير مرتبة يعطي نتائج عشوائية بصمت. وإن كانت عمليات البحث كثيرة والإدخالات قليلة فشريحة مرتبة ممتازة، وإن كثرت الإدخالات فخريطة أو بنية شجرية أنسب.",
          ],
          en: [
            "The example sorts structs by a multi-field comparator via slices.SortFunc and cmp.Compare, binary-searches a sorted slice, and deletes an element safely. Before generics this required sort.Interface with three methods per type; now one type-safe function. Note the comparator returns negative, zero, or positive, and sorting is unstable by default; for stability use slices.SortStableFunc.",
            "Binary-search only data that is actually sorted and kept sorted; binary search on unsorted data silently gives arbitrary results. With many searches and few insertions a sorted slice is excellent; with many insertions a map or tree structure fits better.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"cmp"
	"fmt"
	"slices"
)

type Player struct {
	Name  string
	Score int
}

func main() {
	players := []Player{{"Sara", 90}, {"Omar", 95}, {"Lina", 90}}
	slices.SortFunc(players, func(a, b Player) int {
		if a.Score != b.Score {
			return cmp.Compare(b.Score, a.Score) // تنازليًا
		}
		return cmp.Compare(a.Name, b.Name)
	})
	fmt.Println(players)

	scores := []int{10, 20, 30, 40, 50}
	idx, found := slices.BinarySearch(scores, 30)
	fmt.Println("30 at", idx, "found", found)
	scores = slices.Delete(scores, 1, 3)
	fmt.Println("after delete:", scores)
}`,
          explanation: {
            ar: "فرز تنازلي بالدرجة ثم أبجدي بالاسم عند التعادل، وبحث ثنائي ناجح، وحذف نطاق يعيد شريحة أقصر.",
            en: "Descending sort by score then alphabetical on ties, a successful binary search, and range deletion returning a shorter slice.",
          },
          expectedOutput:
            "[{Omar 95} {Lina 90} {Sara 90}]; 30 at 2 found true; after delete: [10 40 50].",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: احجز سعة حين تعرف الحجم",
            en: "Tip: reserve capacity when you know the size",
          },
          body: {
            ar: "بناء شريحة بنتائج معروفة العدد تقريبًا دون حجز يعني إعادة تخصيص ونسخًا متكررًا؛ `make([]T, 0, n)` سطر واحد يوفر عملًا كثيرًا في المسارات الساخنة.",
            en: "Building a slice of roughly known size without reserving means repeated reallocation and copying; make([]T, 0, n) is one line saving much work on hot paths.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: إلحاق دالة بشريحة مستلمة يغيّر بيانات المستدعي",
          en: "Trap: a function appending to a received slice changes caller data",
        },
        body: {
          ar: "إن كانت للشريحة سعة فائضة كتب `append` في مصفوفة المستدعي. انسخ عند الحاجة لاستقلال، أو وثّق أن الدالة قد تعدّل، أو اقطع بسعة كاملة قبل التمرير.",
          en: "If the slice has spare capacity, append writes into the caller's array. Copy when independence is needed, document possible mutation, or full-capacity slice before passing.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: كتابة في خريطة `nil` داخل تركيب",
          en: "Trap: writing to a nil map inside a struct",
        },
        body: {
          ar: "تركيب يُنشأ بقيمة صفرية وخريطته `nil` ينهار عند أول كتابة بعيدًا عن سببها. هيّئ الخريطة في باني التركيب أو عند أول كتابة بفحص `nil`.",
          en: "A zero-value struct with a nil map panics at the first write, far from its cause. Initialize the map in the constructor or lazily at first write with a nil check.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: خريطة تنمو بلا حد من مفاتيح خارجية",
          en: "Security trap: a map growing unboundedly from external keys",
        },
        body: {
          ar: "عدّ أو تخزين مؤقت بمفاتيح يتحكم بها العميل دون حد أو إخلاء هو استنزاف ذاكرة بطلبات رخيصة. ضع سقفًا للعناصر وسياسة إخلاء وانتهاء صلاحية منذ التصميم.",
          en: "Counting or caching with client-controlled keys and no bound or eviction is memory exhaustion via cheap requests. Set an element cap, eviction policy, and expiry from the design stage.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: نسخ آمن وحجز سعة وفرز",
          en: "Exercise 1: safe copy, capacity reservation, and sorting",
        },
        prompt: {
          ar: "استلم شريحة درجات، انسخها استقلالًا قبل تعديلها، ابنِ شريحة الناجحين فقط بسعة محجوزة، رتّبها تنازليًا، وأثبت أن الأصل لم يتغير.",
          en: "Receive a scores slice, copy it independently before modifying, build a passers-only slice with reserved capacity, sort it descending, and prove the original is unchanged.",
        },
        requirements: {
          ar: [
            "نسخ صريح بـ`slices.Clone` أو ما يعادله قبل أي تعديل.",
            "حجز سعة شريحة النتائج بـ`make` قبل الحلقة.",
            "طباعة الأصل بعد المعالجة لإثبات سلامته.",
          ],
          en: [
            "Explicit copy with slices.Clone or equivalent before any mutation.",
            "Reserve the result slice capacity with make before the loop.",
            "Print the original after processing to prove it intact.",
          ],
        },
        hint: {
          ar: "النسخ أولًا يجعل كل تعديل لاحق آمنًا، والسعة المحجوزة بعدد الدرجات حد أعلى كافٍ.",
          en: "Copying first makes every later mutation safe, and reserving the scores count is a sufficient upper bound.",
        },
        solution: {
          language: "go",
          code: `package main

import (
	"fmt"
	"slices"
)

func passers(scores []int) []int {
	work := slices.Clone(scores)
	out := make([]int, 0, len(work))
	for _, s := range work {
		if s >= 60 {
			out = append(out, s)
		}
	}
	slices.Sort(out)
	slices.Reverse(out)
	return out
}

func main() {
	scores := []int{45, 90, 72, 58, 88}
	fmt.Println("passers:", passers(scores))
	fmt.Println("original:", scores)
}`,
          explanation: {
            ar: "النسخ عزل العمل عن الأصل، والحجز منع إعادة التخصيص، والفرز مع العكس أعطى تنازليًا.",
            en: "The copy isolated work from the original, reservation prevented reallocation, and sort plus reverse gave descending order.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: فهرس كلمات بمواضع وخرج حتمي",
          en: "Exercise 2: a word index with positions and deterministic output",
        },
        prompt: {
          ar: "ابنِ خريطة من كلمة إلى قائمة مواضع ظهورها في جملة، ثم اطبع الكلمات مرتبة أبجديًا مع مواضعها، وافحص كلمة غائبة بصيغة `ok`.",
          en: "Build a map from word to the list of positions where it appears in a sentence, print words alphabetically with their positions, and check an absent word with the ok form.",
        },
        requirements: {
          ar: [
            "قيمة الخريطة شريحة مواضع تُلحق عند كل ظهور.",
            "خرج مرتب بالمفاتيح رغم عشوائية تكرار الخريطة.",
            "فحص غياب صريح لا يعتمد على قيمة صفرية ملتبسة.",
          ],
          en: [
            "The map value is a positions slice appended at each occurrence.",
            "Output sorted by key despite random map iteration.",
            "Explicit absence check not relying on an ambiguous zero value.",
          ],
        },
        hint: {
          ar: "إلحاق موضع لقيمة خريطة يعيد كتابتها: `index[w] = append(index[w], i)` لأن الشريحة قد تُعاد تخصيصها.",
          en: "Appending a position to a map value writes it back: index[w] = append(index[w], i), because the slice may reallocate.",
        },
        solution: {
          language: "go",
          code: `package main

import (
	"fmt"
	"slices"
	"strings"
)

func main() {
	words := strings.Fields("go is fast and go is simple")
	index := make(map[string][]int)
	for i, w := range words {
		index[w] = append(index[w], i)
	}
	keys := make([]string, 0, len(index))
	for k := range index {
		keys = append(keys, k)
	}
	slices.Sort(keys)
	for _, k := range keys {
		fmt.Printf("%s at %v\\n", k, index[k])
	}
	if _, ok := index["rust"]; !ok {
		fmt.Println("rust: not in sentence")
	}
}`,
          explanation: {
            ar: "كل ظهور يلحق موضعه بقائمة الكلمة مع إعادة الكتابة للخريطة، والترتيب الأبجدي يجعل الخرج حتميًا قابلًا للاختبار.",
            en: "Each occurrence appends its position to the word's list with write-back to the map, and alphabetical order makes output deterministic and testable.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الشريحة رأس نافذة على مصفوفة خلفية؛ التقطيع و`append` قد يشاركانها ويكتبان فوق الجيران.",
      "الاستقلال بالنسخ الصريح أو التقطيع كامل السعة، والحجز المسبق يمنع نسخ النمو.",
      "الخريطة تقرأ الغائب صفرًا، ففحص `ok` يفرّق الغياب، وخريطة `nil` لا تُكتب.",
      "ترتيب تكرار الخريطة عشوائي عمدًا، والخرج الحتمي بترتيب المفاتيح.",
      "حزمة `slices` فرز وبحث وحذف آمن الأنواع دون واجهات قديمة.",
    ],
    takeawaysEn: [
      "A slice is a window header on a backing array; slicing and append may share it and overwrite neighbors.",
      "Independence via explicit copy or full-capacity slicing; preallocation prevents growth copies.",
      "A map reads absent as zero, so the ok check distinguishes absence, and a nil map must not be written.",
      "Map iteration order is deliberately random; deterministic output sorts the keys.",
      "The slices package gives type-safe sort, search, and delete without legacy interfaces.",
    ],
    glossary: [
      {
        term: "Slice Header",
        definition: {
          ar: "رأس الشريحة: مؤشر وطول وسعة يصف نافذة على مصفوفة خلفية مشتركة.",
          en: "The slice header: pointer, length, and capacity describing a window on a shared backing array.",
        },
      },
      {
        term: "Aliasing",
        definition: {
          ar: "مشاركة شريحتين مصفوفة خلفية واحدة فتكتب إحداهما فوق عناصر تراها الأخرى.",
          en: "Two slices sharing one backing array so one writes over elements the other sees.",
        },
      },
      {
        term: "Capacity",
        definition: {
          ar: "أقصى عناصر تستوعبها المصفوفة الخلفية قبل أن يخصص `append` مصفوفة أكبر.",
          en: "The maximum elements the backing array holds before append allocates a larger one.",
        },
      },
      {
        term: "Comma-Ok",
        definition: {
          ar: "صيغة `v, ok := m[k]` تفرّق غياب المفتاح عن قيمة صفرية مخزنة.",
          en: "The v, ok := m[k] form distinguishing an absent key from a stored zero value.",
        },
      },
      {
        term: "Nil Map",
        definition: {
          ar: "خريطة صفرية تقرأ بأمان وتنهار عند الكتابة حتى تُهيأ بـ`make`.",
          en: "A zero-value map that reads safely and panics on write until initialized with make.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// go-slices-maps-demo.js
// يحاكي تسمية slice مستعارة وأمان سعة كاملة وعدّ map.
const base = [1, 2, 3, 4, 5];
const window = base.slice(0, 2);
console.log("Go window shares backing array: append may overwrite base[2]");
console.log("base:", base.join(","), "window:", window.join(","));
console.log("full-capacity slice s[:2:2] forces append to allocate independently");
const counts = new Map();
for (const w of ["go", "api", "go", "web", "api", "go"]) {
  counts.set(w, (counts.get(w) || 0) + 1);
}
for (const k of [...counts.keys()].sort()) console.log(k + "=" + counts.get(k));
console.log("map iteration order is random in Go; sort keys for stable output");
console.log("nil map: reads ok, writes panic until make");`,
    quiz: [
      {
        questionAr:
          "دالة تستلم شريحة وتلحق بها عنصرًا، فيتغير عنصر في بيانات المستدعي لم يمسّه. ما التفسير؟",
        questionEn:
          "A function receives a slice and appends an element, and an element in the caller's untouched data changes. What explains it?",
        optionsAr: [
          "`Go` تمرر الشرائح بالمرجع دائمًا فكل تعديل مشترك",
          "للشريحة سعة فائضة في مصفوفة مشتركة، فكتب `append` فوق عنصر يراه المستدعي",
          "جامع القمامة نقل العناصر أثناء الإلحاق",
          "المستدعي أخطأ في فهرسة بياناته قبل الاستدعاء",
        ],
        optionsEn: [
          "Go always passes slices by reference so every mutation is shared",
          "The slice had spare capacity in a shared array, so append wrote over an element the caller sees",
          "The garbage collector moved elements during append",
          "The caller mis-indexed its data before the call",
        ],
        answer: 1,
        explanationAr:
          "رأس الشريحة يُنسخ لكن المصفوفة الخلفية مشتركة؛ الإلحاق ضمن السعة يكتب فيها، والنسخ أو التقطيع كامل السعة يمنع ذلك.",
        explanationEn:
          "The slice header is copied but the backing array is shared; appending within capacity writes into it, and copying or full-capacity slicing prevents it.",
      },
      {
        questionAr:
          "خدمة تحتفظ ببضعة بايتات مقطوعة من مخزن طلب ضخم لكل جلسة، فتنمو الذاكرة بلا تفسير. ما السبب والحل؟",
        questionEn:
          "A service retains a few bytes sliced from a huge request buffer per session, and memory grows inexplicably. Cause and fix?",
        optionsAr: [
          "الخرائط تسرب مفاتيحها مع كل طلب",
          "`append` يضاعف السعة كل مرة بلا حد",
          "جامع القمامة معطّل في الخوادم طويلة العمر",
          "الشريحة الصغيرة تبقي المصفوفة الضخمة كلها حية؛ انسخ المحتفظ به بـ`slices.Clone`",
        ],
        optionsEn: [
          "Maps leak their keys with every request",
          "append doubles capacity every time without bound",
          "The garbage collector is disabled in long-lived servers",
          "The small slice keeps the whole huge array alive; copy the retained part with slices.Clone",
        ],
        answer: 3,
        explanationAr:
          "أي شريحة تشير داخل مصفوفة تبقيها كلها قابلة للوصول؛ النسخ يقطع الارتباط ويحرر المخزن الكبير.",
        explanationEn:
          "Any slice pointing into an array keeps it all reachable; copying severs the link and frees the large buffer.",
      },
      {
        questionAr:
          "كود يفرّق بين مستخدم غائب ومستخدم رصيده صفر بقراءة خريطة عادية، فيعامل الغائب كصفر. ما الإصلاح؟",
        questionEn:
          "Code distinguishes an absent user from a zero-balance user by plain map reading, treating absent as zero. What is the fix?",
        optionsAr: [
          "استخدم صيغة `v, ok := m[k]` فتفرّق الغياب عن الصفر المخزن",
          "خزّن الرصيد الصفري بقيمة سالبة حراسة",
          "ابحث خطيًا في مفاتيح الخريطة كل مرة",
          "اجعل الخريطة `nil` حتى ينهار الغائب بصوت عالٍ",
        ],
        optionsEn: [
          "Use the v, ok := m[k] form distinguishing absence from stored zero",
          "Store zero balance as a negative sentinel",
          "Linearly search the map keys every time",
          "Make the map nil so absence panics loudly",
        ],
        answer: 0,
        explanationAr:
          "القراءة العادية تعطي القيمة الصفرية للغائب والمخزن صفرًا معًا؛ `ok` وحدها تحمل معلومة الوجود.",
        explanationEn:
          "Plain reading yields the zero value for both absent and stored-zero; only ok carries existence information.",
      },
      {
        questionAr:
          "عدّادات خريطة تُحدَّث من `goroutines` كثيرة فتنهار الخدمة أحيانًا برسالة كتابة متزامنة. ما الحل التصميمي؟",
        questionEn:
          "Map counters updated from many goroutines occasionally crash the service with a concurrent-write message. What is the design fix?",
        optionsAr: [
          "زد سعة الخريطة عند إنشائها لتتحمل التزامن",
          "استخدم مفاتيح أطول لتقليل تصادم التجزئة",
          "احمِ الخريطة بقفل أو اجعل مالكًا واحدًا يحدّثها عبر قناة",
          "أعد تشغيل الخدمة عند الانهيار فهو نادر",
        ],
        optionsEn: [
          "Increase map capacity at creation to withstand concurrency",
          "Use longer keys to reduce hash collisions",
          "Guard the map with a lock or make a single owner update it via a channel",
          "Restart the service on crash since it is rare",
        ],
        answer: 2,
        explanationAr:
          "الخرائط غير آمنة للكتابة المتزامنة بنيويًا؛ القفل أو الملكية الواحدة عبر قناة هما الحلان القياسيان.",
        explanationEn:
          "Maps are structurally unsafe for concurrent writes; a lock or single ownership via channel are the standard fixes.",
      },
    ],
  },
  {
    slug: "go-unit-1-project",
    titleAr:
      "مشروع الوحدة الأولى: محلل سجلات سطر أوامر بقراءة آمنة وعدّ وفرز وتقارير حتمية",
    titleEn:
      "Unit 1 project: a command-line log analyzer with safe reading, counting, sorting, and deterministic reports",
    summaryAr:
      "مشروع الوحدة يجمع أساسياتها في أداة حقيقية: محلل سجلات يقرأ أسطرًا بصيغة مستوى ورسالة، يتحقق من كل سطر بحراس مبكرين، يعدّ المستويات والرسائل المتكررة بخرائط، يفرز تقريرًا حتميًا، ويتعامل مع المدخل الفاسد بأخطاء صريحة لا انهيارات. ستطبق الوحدات والأدوات، والأنواع والقيم الصفرية، والتحكم، والدوال و`defer`، والشرائح والخرائط، في برنامج واحد قابل للبناء ثنائيًا وتوزيعه. معايير قبول قابلة للقياس تحدد الإنجاز: مدخل تجريبي معروف الخرج، وحد أقصى للأسطر، ورمز خروج غير صفري عند الفساد الكلي.",
    summaryEn:
      "The unit project combines its foundations into a real tool: a log analyzer reading level-and-message lines, validating each with early guards, counting levels and repeated messages with maps, sorting a deterministic report, and handling corrupt input with explicit errors, not crashes. You apply modules and tooling, types and zero values, control flow, functions and defer, and slices and maps in one program buildable as a distributable binary. Measurable acceptance criteria define done: known sample input with known output, a maximum line bound, and a non-zero exit code on total corruption.",
    duration: "105 دقيقة",
    source: "https://go.dev/doc/tutorial/getting-started",
    prerequisitesAr: [
      "دروس الوحدة الستة السابقة كلها: أدوات وأنواع وتحكم ودوال وشرائح وخرائط.",
      "قدرة على إنشاء وحدة بـ`go mod init` وبناء ثنائي بـ`go build`.",
      "فهم قراءة مدخل نصي سطرًا سطرًا من الطرفية أو ملف.",
    ],
    prerequisitesEn: [
      "All six previous unit lessons: tooling, types, control flow, functions, slices, and maps.",
      "Ability to create a module with go mod init and build a binary with go build.",
      "Understanding line-by-line text input from terminal or file.",
    ],
    objectivesAr: [
      "بناء أداة سطر أوامر كاملة بوحدة وبنية حزم نظيفة من الصفر.",
      "تحليل أسطر سجل والتحقق منها بحراس وأخطاء صريحة لكل سطر فاسد.",
      "تجميع إحصاءات بخرائط وفرز تقرير حتمي قابل للمقارنة في الاختبارات.",
      "فرض حدود أمان على المدخل: حد أسطر وطول سطر ورمز خروج صادق.",
      "تسليم بمعايير قبول مكتوبة وخرج تجريبي موثق يمكن التحقق منه.",
    ],
    objectivesEn: [
      "Build a complete CLI tool with a module and clean package structure from scratch.",
      "Parse log lines and validate them with guards and explicit errors per corrupt line.",
      "Aggregate statistics with maps and sort a deterministic, test-comparable report.",
      "Enforce input safety bounds: line count, line length, and an honest exit code.",
      "Deliver against written acceptance criteria with documented sample output anyone can verify.",
    ],
    explanationAr: [
      "المشروع أداة تحليل سجلات: كل سطر بصيغة `LEVEL message` حيث المستوى واحد من `INFO` و`WARN` و`ERROR`. الأداة تعدّ الأسطر بكل مستوى، وتعدّ الرسائل المتكررة، وتطبع تقريرًا مرتبًا: المستويات بترتيب خطورة ثابت، وأكثر الرسائل تكرارًا مرتبة بالعدد ثم أبجديًا عند التعادل حتى يكون الخرج حتميًا. الأسطر الفاسدة لا تُسقط الأداة؛ تُعدّ وتُذكر في التقرير، فإن تجاوزت نسبتها حدًا رجعت الأداة برمز خروج غير صفري لتنبّه خطوط الأتمتة. هذا سلوك أدوات إنتاجية حقيقي: تدهور رشيق مع إشارة صادقة.",
      "البنية: وحدة واحدة، حزمة `main` رقيقة تقرأ المدخل وتطبع، ودوال تحليل نقية تستقبل أسطرًا وترجع إحصاءات وخطأ، حتى تُختبر دون ملفات. القراءة بـ`bufio.Scanner` مع رفع حد طول السطر صراحة، لأن الافتراضي 64 كيلوبايت قد يقطع أسطرًا شرعية طويلة بصمت إن لم تفحص خطأ الماسح. وحد أقصى لعدد الأسطر يحمي من مدخل لا نهائي. كل مورد يُفتح يُغلق بـ`defer` بجانب فتحه، وكل خطأ يُفحص قبل استخدام قيمته — عادات الوحدة كلها في مشروع واحد.",
      "معايير القبول قابلة للقياس: (1) مدخل تجريبي من ثمانية أسطر معروف ينتج تقريرًا مطابقًا حرفيًا للموثق. (2) سطر فاسد واحد يُعدّ ولا يوقف التحليل. (3) مدخل كله فاسد يرجع رمز خروج غير صفري. (4) أكثر من حد الأسطر يرجع خطأ واضحًا لا استنزاف ذاكرة. (5) `gofmt` و`go vet` نظيفان والثنائي يُبنى بـ`go build` ويعمل على ملف حقيقي. مشروع بلا معايير قبول رأي؛ وبها يصبح إنجازًا قابلًا للتحقق والمراجعة.",
      "امتدادات اختيارية بعد القبول: قراءة من ملف وسيط بدل المدخل القياسي، وتصفية بمستوى أدنى، وخرج `JSON` للتكامل مع أدوات أخرى، وعدّ رسائل فريدة لكل مستوى. لكن لا تبدأ امتدادًا قبل اجتياز المعايير الأساسية؛ ترتيب الأولويات هذا — صحيح أولًا ثم غني — هو فرق المهندس عن الهاوي في المشاريع الحقيقية.",
    ],
    explanationEn: [
      "The project is a log analysis tool: each line is LEVEL message where level is one of INFO, WARN, ERROR. The tool counts lines per level and repeated messages, printing a sorted report: levels in fixed severity order, and most frequent messages sorted by count then alphabetically on ties so output is deterministic. Corrupt lines do not crash the tool; they are counted and reported, and if their ratio exceeds a threshold the tool exits non-zero to alert automation pipelines. This is real production-tool behavior: graceful degradation with an honest signal.",
      "Structure: one module, a thin main package reading input and printing, and pure analysis functions taking lines and returning statistics and error, so they test without files. Reading uses bufio.Scanner with an explicitly raised line-length limit, because the 64 KB default can silently cut legitimate long lines if you do not check the scanner error. A maximum line count guards against infinite input. Every opened resource closes via defer beside its opening, and every error is checked before its value is used—all the unit's habits in one project.",
      "Acceptance criteria are measurable: (1) a known eight-line sample input produces a report matching the documented one literally. (2) One corrupt line is counted and does not stop analysis. (3) Fully corrupt input exits non-zero. (4) Exceeding the line limit returns a clear error, not memory exhaustion. (5) gofmt and go vet are clean and the binary builds with go build and runs on a real file. A project without acceptance criteria is an opinion; with them it is verifiable, reviewable work.",
      "Optional extensions after acceptance: reading from a file argument instead of standard input, filtering by minimum level, JSON output for integration with other tools, and unique-message counts per level. But start no extension before passing the core criteria; this priority order—correct first, then rich—is the engineer-versus-hobbyist difference in real projects.",
    ],
    sections: [
      {
        title: {
          ar: "قلب التحليل: تحقق بحراس وعدّ بخرائط",
          en: "The analysis core: guard validation and map counting",
        },
        paragraphs: {
          ar: [
            "دالة التحليل نقية: تستقبل أسطرًا وترجع إحصاءات، فتُختبر بلا ملفات ولا طرفية. كل سطر يمر بحراس: فارغ يُتخطى، بلا مسافة فاصل فاسد، مستوى مجهول فاسد. العدّ بخرائط للمستويات والرسائل، والفاسد عدّاد مستقل. لاحظ أن الدالة لا تطبع شيئًا؛ الطباعة مسؤولية `main`، وفصل الحساب عن الإخراج يجعل الاختبار والاستبدال سهلين.",
            "حد الأسطر يُفحص داخل الدالة نفسها فيرجع خطأ صريحًا عند التجاوز، لا في القارئ فقط؛ الدفاع بطبقات: القارئ يحدّ، والمحلل يتحقق، فلا يمر مدخل ضخم من طريق جانبي مستقبلًا.",
          ],
          en: [
            "The analysis function is pure: it takes lines and returns statistics, testable without files or terminal. Each line passes guards: empty is skipped, no separator space is corrupt, unknown level is corrupt. Counting uses maps for levels and messages, with corrupt as its own counter. Note the function prints nothing; printing is main's job, and separating computation from output makes testing and replacement easy.",
            "The line limit is checked inside the function itself returning an explicit error on excess, not only in the reader; defense in layers: the reader bounds, the analyzer validates, so no huge input slips through a future side path.",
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

type Stats struct {
	Levels   map[string]int
	Messages map[string]int
	Corrupt  int
	Total    int
}

var validLevels = map[string]bool{"INFO": true, "WARN": true, "ERROR": true}

func analyze(lines []string, maxLines int) (Stats, error) {
	if len(lines) > maxLines {
		return Stats{}, errors.New("too many lines")
	}
	st := Stats{Levels: map[string]int{}, Messages: map[string]int{}}
	for _, line := range lines {
		line = strings.TrimSpace(line)
		if line == "" {
			continue
		}
		st.Total++
		level, msg, found := strings.Cut(line, " ")
		if !found || !validLevels[level] || strings.TrimSpace(msg) == "" {
			st.Corrupt++
			continue
		}
		st.Levels[level]++
		st.Messages[strings.TrimSpace(msg)]++
	}
	return st, nil
}

func main() {
	lines := []string{
		"INFO server started", "INFO request ok", "WARN slow query",
		"ERROR db timeout", "INFO request ok", "BROKENLINE",
		"ERROR db timeout", "DEBUG noisy",
	}
	st, err := analyze(lines, 1000)
	if err != nil {
		fmt.Println("failed:", err)
		return
	}
	fmt.Printf("total=%d corrupt=%d levels=%v\\n", st.Total, st.Corrupt, st.Levels)
	fmt.Println("db timeout count:", st.Messages["db timeout"])
}`,
          explanation: {
            ar: "حراس يصنفون الفاسد دون إيقاف، وخرائط تعدّ المستويات والرسائل، وحد الأسطر خطأ صريح.",
            en: "Guards classify corrupt lines without stopping, maps count levels and messages, and the line limit is an explicit error.",
          },
          expectedOutput:
            "total=8 corrupt=2 levels=map[ERROR:2 INFO:3 WARN:1]; db timeout count: 2.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: افصل الحساب النقي عن الإدخال والإخراج",
            en: "Note: separate pure computation from input/output",
          },
          body: {
            ar: "دالة تحليل تستقبل بيانات وترجع بيانات تُختبر في أسطر، بينما دالة تقرأ وتطبع وتحسب معًا تحتاج محاكاة ملفات وطرفية لكل اختبار؛ الفصل استثمار يردّ نفسه فورًا.",
            en: "An analysis function taking data and returning data tests in lines, while one reading, printing, and computing together needs file and terminal mocking per test; the separation pays for itself immediately.",
          },
        },
      },
      {
        title: {
          ar: "تقرير حتمي: فرز بالعدد ثم أبجديًا",
          en: "Deterministic report: sort by count, then alphabetically",
        },
        paragraphs: {
          ar: [
            "التقرير يرتب الرسائل تنازليًا بالتكرار، وعند التعادل أبجديًا، فيكون الخرج ثابتًا بين التشغيلات وقابلًا لمقارنة نصية في الاختبارات ومراجعات التغيير. المستويات تُطبع بترتيب خطورة ثابت لا أبجدي، لأن القارئ يبحث عن الأخطاء أولًا. هذه قرارات منتج صغيرة لكنها ما يميز أداة مهنية من سكربت سريع.",
            "نسبة الفساد تقرر رمز الخروج: إن تجاوزت النصف فالمدخل ليس سجلًا أصلًا على الأرجح، ورمز غير صفري ينبّه الأتمتة بدل تقرير مضلل يبدو ناجحًا. الأدوات الصادقة تفشل بصوت عالٍ حين يجب.",
          ],
          en: [
            "The report sorts messages descending by frequency, alphabetically on ties, so output is stable across runs and text-comparable in tests and change reviews. Levels print in fixed severity order, not alphabetical, because the reader looks for errors first. These small product decisions distinguish a professional tool from a quick script.",
            "The corruption ratio decides the exit code: if it exceeds half, the input probably is not a log at all, and a non-zero code alerts automation instead of a misleading report looking successful. Honest tools fail loudly when they must.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"cmp"
	"fmt"
	"slices"
)

func topMessages(messages map[string]int, limit int) []string {
	type entry struct {
		msg   string
		count int
	}
	entries := make([]entry, 0, len(messages))
	for msg, count := range messages {
		entries = append(entries, entry{msg, count})
	}
	slices.SortFunc(entries, func(a, b entry) int {
		if a.count != b.count {
			return cmp.Compare(b.count, a.count)
		}
		return cmp.Compare(a.msg, b.msg)
	})
	out := make([]string, 0, limit)
	for i, e := range entries {
		if i >= limit {
			break
		}
		out = append(out, fmt.Sprintf("%dx %s", e.count, e.msg))
	}
	return out
}

func main() {
	messages := map[string]int{
		"request ok": 2, "db timeout": 2, "server started": 1, "slow query": 1,
	}
	for _, line := range topMessages(messages, 3) {
		fmt.Println(line)
	}
}`,
          explanation: {
            ar: "تعادل العدد يُحسم أبجديًا فيثبت الترتيب، والحد يقطع التقرير عند أهم ثلاث رسائل.",
            en: "Count ties break alphabetically fixing the order, and the limit cuts the report at the top three messages.",
          },
          expectedOutput: "2x db timeout; 2x request ok; 1x server started.",
        },
        table: {
          title: {
            ar: "جدول قرار: معايير قبول المشروع وكيف تتحقق",
            en: "Decision table: project acceptance criteria and verification",
          },
          headers: {
            ar: ["المعيار", "التحقق", "النجاح", "الفشل الشائع"],
            en: ["Criterion", "Verification", "Pass", "Common failure"],
          },
          rows: [
            {
              cellsAr: [
                "خرج تجريبي مطابق",
                "تشغيل على مدخل الثمانية أسطر",
                "تطابق حرفي مع الموثق",
                "ترتيب خريطة عشوائي في التقرير",
              ],
              cellsEn: [
                "Matching sample output",
                "Run on the eight-line input",
                "Literal match with documented output",
                "Random map order in the report",
              ],
            },
            {
              cellsAr: [
                "فساد جزئي لا يوقف",
                "سطر فاسد وسط صالح",
                "يُعدّ ويستمر التحليل",
                "انهيار عند أول سطر غريب",
              ],
              cellsEn: [
                "Partial corruption does not stop",
                "One corrupt line among valid",
                "Counted, analysis continues",
                "Crash on first strange line",
              ],
            },
            {
              cellsAr: [
                "فساد كلي صادق",
                "مدخل كله فاسد",
                "رمز خروج غير صفري",
                "تقرير فارغ يبدو ناجحًا",
              ],
              cellsEn: [
                "Honest total corruption",
                "Fully corrupt input",
                "Non-zero exit code",
                "Empty report looking successful",
              ],
            },
            {
              cellsAr: [
                "حد مدخل آمن",
                "أسطر فوق الحد",
                "خطأ واضح سريع",
                "استنزاف ذاكرة بصمت",
              ],
              cellsEn: [
                "Safe input bound",
                "Lines above the limit",
                "Fast clear error",
                "Silent memory exhaustion",
              ],
            },
            {
              cellsAr: [
                "جودة أدوات",
                "`gofmt` و`go vet` وبناء",
                "نظيف وثنائي يعمل",
                "تنسيق يدوي وفحص منسي",
              ],
              cellsEn: [
                "Tooling quality",
                "gofmt, go vet, and build",
                "Clean, working binary",
                "Manual formatting, forgotten checks",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: افحص خطأ الماسح بعد الحلقة دائمًا",
            en: "Warning: always check the scanner error after the loop",
          },
          body: {
            ar: "`bufio.Scanner` يتوقف عند سطر أطول من حده ويضع الخطأ في `scanner.Err()`؛ نسيان فحصه يعني تحليلًا ناقصًا يبدو كاملًا. ارفع الحد بـ`Buffer` وافحص الخطأ بعد الحلقة حتمًا.",
            en: "bufio.Scanner stops at a line longer than its limit and puts the error in scanner.Err(); forgetting to check it means partial analysis looking complete. Raise the limit with Buffer and always check the error after the loop.",
          },
        },
      },
      {
        title: {
          ar: "الغلاف الكامل: قراءة آمنة ورمز خروج صادق",
          en: "The full shell: safe reading and an honest exit code",
        },
        paragraphs: {
          ar: [
            "`main` الرقيقة تقرأ الأسطر بماسح محدود، تستدعي المحلل النقي، تطبع التقرير، وتقرر رمز الخروج بنسبة الفساد. كل خطأ يُطبع على الخطأ القياسي لا الخرج القياسي، حتى لا يلوث تقريرًا تلتقطه أنابيب أخرى. هذا الفصل بين قناتي الخرج عادة أدوات يونكس الأصيلة التي تتوقعها الأتمتة.",
            "عند تسليمك المشروع وثّق في `README` قصير: الغرض، وصيغة المدخل، ومثال تشغيل بخرجه، ومعايير القبول وحالتها. التوثيق جزء من الإنجاز لا زينة بعده، وهو ما يقرأه مراجعك أو مستخدمك الأول.",
          ],
          en: [
            "The thin main reads lines with a bounded scanner, calls the pure analyzer, prints the report, and decides the exit code by corruption ratio. Every error prints to standard error, not standard output, so it never pollutes a report other pipelines capture. This output-channel separation is the native Unix tool habit automation expects.",
            "When delivering, document in a short README: purpose, input format, a run example with output, and acceptance criteria with their status. Documentation is part of the deliverable, not decoration after it, and it is what your reviewer or first user reads.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"bufio"
	"fmt"
	"os"
	"strings"
)

type stats struct {
	Levels  map[string]int
	Corrupt int
	Total   int
}

// analyze يعدّ المستويات ويحسب الأسطر التالفة (بلا مستوى معروف)
func analyze(lines []string, maxLines int) (stats, error) {
	if len(lines) > maxLines {
		return stats{}, fmt.Errorf("too many lines: %d", len(lines))
	}
	st := stats{Levels: map[string]int{}, Total: len(lines)}
	for _, line := range lines {
		level, _, _ := strings.Cut(line, " ")
		switch level {
		case "ERROR", "WARN", "INFO":
			st.Levels[level]++
		default:
			st.Corrupt++
		}
	}
	return st, nil
}

func run(lines []string) int {
	st, err := analyze(lines, 100000)
	if err != nil {
		fmt.Fprintln(os.Stderr, "error:", err)
		return 2
	}
	for _, level := range []string{"ERROR", "WARN", "INFO"} {
		fmt.Printf("%s: %d\\n", level, st.Levels[level])
	}
	fmt.Printf("corrupt: %d of %d\\n", st.Corrupt, st.Total)
	if st.Total > 0 && st.Corrupt*2 > st.Total {
		fmt.Fprintln(os.Stderr, "input mostly corrupt, not a log?")
		return 1
	}
	return 0
}

func main() {
	scanner := bufio.NewScanner(strings.NewReader(
		"INFO start\\nERROR db timeout\\nWARN slow\\nINFO ok\\n"))
	scanner.Buffer(make([]byte, 0, 64*1024), 1024*1024)
	var lines []string
	for scanner.Scan() {
		lines = append(lines, scanner.Text())
	}
	if err := scanner.Err(); err != nil {
		fmt.Fprintln(os.Stderr, "read error:", err)
		os.Exit(2)
	}
	os.Exit(run(lines))
}`,
          explanation: {
            ar: "ماسح بحد سطر مرفوع وخطأ مفحوص، وتقرير بترتيب خطورة، ورمز خروج يقرره فساد الأغلبية — مع افتراض دالة `analyze` من القسم الأول في الحزمة نفسها.",
            en: "A scanner with raised line limit and checked error, a severity-ordered report, and an exit code decided by majority corruption—assuming the analyze function from section one in the same package.",
          },
          expectedOutput:
            "ERROR: 1; WARN: 1; INFO: 2; corrupt: 0 of 4; exit code 0.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الأخطاء على الخطأ القياسي والتقرير على الخرج",
            en: "Tip: errors to stderr, report to stdout",
          },
          body: {
            ar: "خلطهما يفسد الأنابيب والاختبارات؛ القاعدة أن الخرج القياسي للبيانات المطلوبة فقط، وكل تشخيص أو تحذير يذهب للخطأ القياسي.",
            en: "Mixing them breaks pipelines and tests; the rule is standard output for requested data only, every diagnostic or warning to standard error.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: تحليل وطباعة وقراءة في دالة واحدة عملاقة",
          en: "Trap: analysis, printing, and reading in one giant function",
        },
        body: {
          ar: "يصبح الاختبار مستحيلًا دون ملفات حقيقية، وكل تعديل يهدد الباقي. افصل محلا نقيًا عن غلاف إدخال وإخراج رقيق منذ السطر الأول.",
          en: "Testing becomes impossible without real files, and every change endangers the rest. Separate a pure analyzer from a thin input/output shell from the first line.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: تقرير بترتيب تكرار خريطة",
          en: "Trap: a report in map iteration order",
        },
        body: {
          ar: "خرج يتغير كل تشغيل يكسر الاختبارات والمقارنات وثقة المستخدم. رتّب دائمًا بمعيار كامل يحسم التعادل، لا بالعدد وحده.",
          en: "Output changing every run breaks tests, comparisons, and user trust. Always sort by a complete criterion breaking ties, not by count alone.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: قراءة مدخل بلا حدود في أداة قد تعمل على سجلات مهاجم",
          en: "Security trap: unbounded input reading in a tool that may run on attacker logs",
        },
        body: {
          ar: "سطر عملاق أو أسطر لا نهائية تستنزف الذاكرة؛ حدّد طول السطر وعدد الأسطر وارجع بخطأ واضح عند التجاوز بدل الانهيار أو التعليق.",
          en: "A giant line or infinite lines exhaust memory; bound line length and line count and return a clear error on excess instead of crashing or hanging.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: أكمل الأداة بتصفية مستوى أدنى",
          en: "Exercise 1: complete the tool with a minimum-level filter",
        },
        prompt: {
          ar: "أضف للمحلل وسيط مستوى أدنى (`INFO` أو `WARN` أو `ERROR`) يستبعد ما دونه من العدّ والتقرير مع بقاء عدّ الفاسد، وأثبت بمدخل تجريبي أن تصفية `WARN` تحذف `INFO` فقط.",
          en: "Add to the analyzer a minimum-level parameter (INFO, WARN, or ERROR) excluding lower levels from counting and reporting while still counting corrupt lines, and prove with sample input that WARN filtering drops only INFO.",
        },
        requirements: {
          ar: [
            "ترتيب خطورة عددي داخلي للمقارنة، لا مقارنة سلاسل أبجدية.",
            "مستوى أدنى غير صالح يرجع خطأ صريحًا قبل التحليل.",
            "خرج تجريبي موثق قبل التصفية وبعدها.",
          ],
          en: [
            "Internal numeric severity order for comparison, not alphabetical string comparison.",
            "An invalid minimum level returns an explicit error before analysis.",
            "Documented sample output before and after filtering.",
          ],
        },
        hint: {
          ar: "خريطة خطورة `map[string]int` بقيم 1 و2 و3 تجعل المقارنة عددية واضحة وتتحقق من الصلاحية بفحص الوجود.",
          en: "A severity map[string]int with values 1, 2, 3 makes comparison numeric and clear and validates via existence check.",
        },
        solution: {
          language: "go",
          code: `package main

import (
	"errors"
	"fmt"
	"strings"
)

var severity = map[string]int{"INFO": 1, "WARN": 2, "ERROR": 3}

func countAtLeast(lines []string, minLevel string) (map[string]int, int, error) {
	min, ok := severity[minLevel]
	if !ok {
		return nil, 0, errors.New("invalid minimum level")
	}
	counts := map[string]int{}
	corrupt := 0
	for _, line := range lines {
		level, _, found := strings.Cut(strings.TrimSpace(line), " ")
		sev, valid := severity[level]
		if !found || !valid {
			corrupt++
			continue
		}
		if sev >= min {
			counts[level]++
		}
	}
	return counts, corrupt, nil
}

func main() {
	lines := []string{"INFO a", "WARN b", "ERROR c", "INFO d", "BAD"}
	counts, corrupt, err := countAtLeast(lines, "WARN")
	fmt.Println(counts, "corrupt:", corrupt, "err:", err)
}`,
          explanation: {
            ar: "الخطورة العددية تصفّي `INFO` عند حد `WARN`، والفاسد يُعدّ دائمًا، والمستوى غير الصالح خطأ مبكر.",
            en: "Numeric severity filters INFO out at a WARN threshold, corrupt lines always count, and an invalid level errors early.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: خرج `JSON` للتقرير مع الحفاظ على الحتمية",
          en: "Exercise 2: JSON report output while preserving determinism",
        },
        prompt: {
          ar: "حوّل إحصاءات التحليل إلى بنية تقرير تُطبع `JSON` بوسوم حقول واضحة، بحيث تبقى الرسائل الأكثر تكرارًا مرتبة حتميًا داخل المصفوفة، وأثبت بخرج تجريبي.",
          en: "Convert analysis statistics into a report struct printed as JSON with clear field tags, keeping most-frequent messages deterministically ordered inside the array, and prove it with sample output.",
        },
        requirements: {
          ar: [
            "تراكيب بوسوم `json` صريحة بأسماء صغيرة متسقة.",
            "الرسائل مصفوفة مرتبة بالعدد ثم أبجديًا، لا خريطة عشوائية الترتيب.",
            "فحص خطأ الترميز قبل الطباعة كأي خطأ آخر.",
          ],
          en: [
            "Structs with explicit json tags using consistent lowercase names.",
            "Messages as an array sorted by count then alphabetically, not a random-order map.",
            "Check the marshaling error before printing, like any other error.",
          ],
        },
        hint: {
          ar: "الخرائط في `JSON` تُرتب مفاتيحها أبجديًا تلقائيًا، لكن ترتيب الأهمية يحتاج مصفوفة تراكيب مرتبة بنفسك.",
          en: "JSON maps sort keys alphabetically automatically, but importance order needs a struct array you sort yourself.",
        },
        solution: {
          language: "go",
          code: `package main

import (
	"encoding/json"
	"fmt"
)

type MessageCount struct {
	Message string \`json:"message"\`
	Count   int    \`json:"count"\`
}

type Report struct {
	Total    int            \`json:"total"\`
	Corrupt  int            \`json:"corrupt"\`
	Levels   map[string]int \`json:"levels"\`
	Top      []MessageCount \`json:"top_messages"\`
}

func main() {
	report := Report{
		Total:   8,
		Corrupt: 2,
		Levels:  map[string]int{"INFO": 3, "WARN": 1, "ERROR": 2},
		Top: []MessageCount{
			{Message: "db timeout", Count: 2},
			{Message: "request ok", Count: 2},
		},
	}
	data, err := json.MarshalIndent(report, "", "  ")
	if err != nil {
		fmt.Println("marshal failed:", err)
		return
	}
	fmt.Println(string(data))
}`,
          explanation: {
            ar: "وسوم الحقول تثبّت أسماء `JSON`، ومصفوفة الأهمية مرتبة يدويًا فتحتفظ بحتميتها داخل الخرج.",
            en: "Field tags fix JSON names, and the importance array is manually sorted so it keeps determinism inside the output.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع حقيقي صغير يجمع الوحدة: وحدة وأدوات وأنواع وتحكم ودوال وشرائح وخرائط.",
      "محلل نقي منفصل عن الإدخال والإخراج يجعل الاختبار والتوسع سهلين.",
      "الفساد الجزئي يُعدّ ويُبلَّغ، والفساد الكلي يفشل برمز خروج صادق.",
      "حدود المدخل وفحص خطأ الماسح حماية أساسية لا تحسين لاحق.",
      "معايير قبول قابلة للقياس وخرج موثق يحوّلان التمرين إلى إنجاز قابل للتحقق.",
    ],
    takeawaysEn: [
      "A small real project combining the unit: module, tooling, types, control flow, functions, slices, and maps.",
      "A pure analyzer separated from input/output makes testing and extension easy.",
      "Partial corruption is counted and reported; total corruption fails with an honest exit code.",
      "Input bounds and scanner-error checking are core protection, not later polish.",
      "Measurable acceptance criteria and documented output turn an exercise into verifiable work.",
    ],
    glossary: [
      {
        term: "Acceptance Criteria",
        definition: {
          ar: "شروط قابلة للقياس تحدد متى يُعد المشروع منجزًا وكيف يُتحقق من كل شرط.",
          en: "Measurable conditions defining when a project counts as done and how each is verified.",
        },
      },
      {
        term: "Pure Function",
        definition: {
          ar: "دالة تستقبل بيانات وترجع بيانات دون قراءة أو طباعة أو حالة خارجية، فتُختبر بسهولة.",
          en: "A function taking data and returning data with no reading, printing, or external state, easily tested.",
        },
      },
      {
        term: "Deterministic Output",
        definition: {
          ar: "خرج ثابت الترتيب بين التشغيلات بفرز كامل يحسم التعادل، قابل للمقارنة النصية.",
          en: "Output with stable order across runs via complete sorting breaking ties, text-comparable.",
        },
      },
      {
        term: "Exit Code",
        definition: {
          ar: "رمز خروج العملية؛ صفر نجاح وغير الصفر فشل تقرأه الأتمتة والأنابيب.",
          en: "The process exit code; zero is success and non-zero is failure read by automation and pipelines.",
        },
      },
      {
        term: "Graceful Degradation",
        definition: {
          ar: "استمرار الأداة مع مدخل فاسد جزئيًا مع عدّه والإبلاغ عنه بدل الانهيار الكلي.",
          en: "A tool continuing with partially corrupt input, counting and reporting it instead of total crash.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// go-unit-1-project-demo.js
// يحاكي محلل سجل: حراس وعدّ وتقرير حتمي.
const lines = ["INFO server started","INFO request ok","WARN slow query",
  "ERROR db timeout","INFO request ok","BROKENLINE","ERROR db timeout","DEBUG noisy"];
const valid = new Set(["INFO","WARN","ERROR"]);
const levels = {}, messages = {};
let corrupt = 0;
for (const line of lines) {
  const i = line.indexOf(" ");
  const level = i < 0 ? line : line.slice(0, i);
  const msg = i < 0 ? "" : line.slice(i + 1);
  if (i < 0 || !valid.has(level) || !msg) { corrupt++; continue; }
  levels[level] = (levels[level] || 0) + 1;
  messages[msg] = (messages[msg] || 0) + 1;
}
console.log("total=" + lines.length + " corrupt=" + corrupt);
for (const l of ["ERROR","WARN","INFO"]) console.log(l + ": " + (levels[l] || 0));
const top = Object.entries(messages).sort((a,b) => b[1]-a[1] || a[0].localeCompare(b[0]));
for (const [m,c] of top.slice(0,3)) console.log(c + "x " + m);
console.log("exit code:", corrupt * 2 > lines.length ? 1 : 0);`,
    quiz: [
      {
        questionAr:
          "أداة تحليل تنهار عند أول سطر سجل غريب الصيغة في ملف إنتاجي ضخم. ما السلوك المهني الصحيح؟",
        questionEn:
          "An analysis tool crashes at the first oddly formatted log line in a huge production file. What is the professional behavior?",
        optionsAr: [
          "عدّ السطر فاسدًا واستمر، وأبلغ عن نسبة الفساد ورمز خروج صادق إن غلبت",
          "توقف فورًا فالملف كله مشبوه ولا قيمة لبقيته",
          "تخطَّ الفاسد بصمت حتى يبدو التقرير نظيفًا",
          "أعد تشغيل الأداة حتى تصادف ملفًا نظيفًا",
        ],
        optionsEn: [
          "Count the line corrupt and continue, reporting the corruption ratio and an honest exit code if it dominates",
          "Stop immediately; the whole file is suspect and the rest worthless",
          "Skip corrupt lines silently so the report looks clean",
          "Rerun the tool until it happens upon a clean file",
        ],
        answer: 0,
        explanationAr:
          "التدهور الرشيق مع إبلاغ صادق سلوك الأدوات الإنتاجية: لا انهيار عند أول غرابة، ولا صمت يخفي الفساد.",
        explanationEn:
          "Graceful degradation with honest reporting is production-tool behavior: no crash at the first oddity, no silence hiding corruption.",
      },
      {
        questionAr:
          "تقرير الأداة يختلف ترتيبه كل تشغيل فيفشل اختبار مقارنة ويهتز ثقة المستخدم. أين الخلل؟",
        questionEn:
          "The tool's report order differs every run, failing comparison tests and shaking user trust. Where is the flaw?",
        optionsAr: [
          "الملف المدخل يتغير بين التشغيلات سرًا",
          "الفرز يحتاج `fallthrough` لتثبيت الترتيب",
          "الطباعة بترتيب تكرار خريطة عشوائي؛ رتّب بمعيار كامل يحسم التعادل",
          "يجب طباعة التقرير مرتين ومقارنة النتيجتين",
        ],
        optionsEn: [
          "The input file secretly changes between runs",
          "Sorting needs fallthrough to fix order",
          "Printing in random map iteration order; sort by a complete criterion breaking ties",
          "The report must print twice and compare results",
        ],
        answer: 2,
        explanationAr:
          "عشوائية تكرار الخريطة مقصودة؛ الحتمية مسؤولية التقرير بفرز صريح كامل المعيار.",
        explanationEn:
          "Map iteration randomness is deliberate; determinism is the report's responsibility via explicit complete-criterion sorting.",
      },
      {
        questionAr:
          "أداة تقرأ سجلًا فيه سطر واحد عملاق فتتوقف قراءتها بصمت عند منتصف الملف ويبدو التقرير كاملًا. ما السبب؟",
        questionEn:
          "A tool reads a log containing one giant line and silently stops reading mid-file while the report looks complete. What is the cause?",
        optionsAr: [
          "الخريطة امتلأت فرفضت مفاتيح جديدة",
          "جامع القمامة أوقف القراءة لتنظيف الذاكرة",
          "السطر العملاق أغلق الملف تلقائيًا",
          "حد طول سطر الماسح الافتراضي وخطأ `scanner.Err()` غير مفحوص بعد الحلقة",
        ],
        optionsEn: [
          "The map filled up and refused new keys",
          "The garbage collector paused reading to clean memory",
          "The giant line closed the file automatically",
          "The scanner's default line-length limit and an unchecked scanner.Err() after the loop",
        ],
        answer: 3,
        explanationAr:
          "الماسح يتوقف عند تجاوز حده ويضع الخطأ في `Err()`؛ رفع الحد وفحص الخطأ بعد الحلقة إلزاميان.",
        explanationEn:
          "The scanner stops past its limit and sets Err(); raising the limit and checking the error after the loop are mandatory.",
      },
      {
        questionAr:
          "مشروع يعمل على جهاز صاحبه لكن لا أحد يستطيع الحكم إن كان منجزًا أو صحيحًا. ما الناقص الأهم؟",
        questionEn:
          "A project works on its author's machine but nobody can judge whether it is done or correct. What is the key missing piece?",
        optionsAr: [
          "مزيد من الميزات حتى يبدو المشروع كبيرًا",
          "معايير قبول قابلة للقياس ومدخل تجريبي بخرج موثق يتحقق منه أي مراجع",
          "إعادة كتابته بلغة أخرى للمقارنة",
          "واجهة رسومية فوق الأداة النصية",
        ],
        optionsEn: [
          "More features until the project looks big",
          "Measurable acceptance criteria and sample input with documented output any reviewer can verify",
          "Rewriting it in another language for comparison",
          "A graphical interface over the text tool",
        ],
        answer: 1,
        explanationAr:
          "بلا معايير قبول وخرج موثق الإنجاز رأي شخصي؛ بهما يصبح عملًا قابلًا للتحقق والمراجعة والتسليم.",
        explanationEn:
          "Without acceptance criteria and documented output, done is a personal opinion; with them it is verifiable, reviewable, deliverable work.",
      },
    ],
  },
];
