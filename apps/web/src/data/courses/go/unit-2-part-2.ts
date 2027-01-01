import type { CourseLesson } from "@/data/course-types";

export const goUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "go-goroutines-channels",
    titleAr:
      "التزامن في `Go`: `goroutines` خفيفة، وقنوات للتواصل، و`select` للاختيار، وقواعد الإغلاق والملكية",
    titleEn:
      "Concurrency in Go: lightweight goroutines, channels for communication, select for choice, and closing and ownership rules",
    summaryAr:
      "قلب `Go` النابض نموذج تزامن مدمج: `goroutine` وحدة تنفيذ خفيفة تعد بالملايين يجدولها وقت التشغيل على خيوط نظام قليلة، والقنوات (`Channels`) أنابيب آمنة تنقل القيم والملكية بينها، و`select` ينتظر أول قناة جاهزة. الشعار المؤسس: لا تتواصل بمشاركة الذاكرة، بل شارك الذاكرة بالتواصل. نتعلم القنوات المخزنة وغير المخزنة، وإغلاق القناة من المرسل فقط، والتكرار حتى الإغلاق، وأنماط خط الأنابيب والمروحة، وفخاخ التسريب والجمود التي يجب تصميم الخروج منها قبل إطلاق أي `goroutine`.",
    summaryEn:
      "Go's beating heart is a built-in concurrency model: a goroutine is a lightweight execution unit numbering in the millions, scheduled by the runtime onto few OS threads, channels are safe pipes transferring values and ownership between them, and select waits for the first ready channel. The founding motto: do not communicate by sharing memory; share memory by communicating. We learn buffered and unbuffered channels, closing only from the sender, ranging until close, pipeline and fan-out patterns, and the leak and deadlock traps whose exit must be designed before launching any goroutine.",
    duration: "105 دقيقة",
    source: "https://go.dev/doc/effective_go#concurrency",
    prerequisitesAr: [
      "درس الدوال والإغلاقات، لأن `goroutine` تُطلق غالبًا على إغلاق.",
      "درس الواجهات والأخطاء لتصميم نتائج تحمل قيمة وخطأ عبر قناة.",
      "فهم أولي للخيوط والتزامن من أي لغة سابقة للمقارنة.",
    ],
    prerequisitesEn: [
      "The functions and closures lesson, since goroutines usually launch on closures.",
      "The interfaces and errors lessons for designing results carrying value and error over a channel.",
      "Basic thread and concurrency familiarity from a previous language for comparison.",
    ],
    objectivesAr: [
      "إطلاق `goroutines` وفهم جدولتها الخفيفة وفرقها عن خيوط النظام.",
      "استخدام قنوات مخزنة وغير مخزنة وفهم التزامن عند التسليم.",
      "إغلاق القنوات من المرسل فقط والتكرار عليها حتى الإغلاق بأمان.",
      "استخدام `select` للاختيار بين قنوات ومهلات وإلغاء.",
      "تصميم خروج كل `goroutine` قبل إطلاقها لتجنب التسريب والجمود.",
    ],
    objectivesEn: [
      "Launch goroutines and understand their lightweight scheduling versus OS threads.",
      "Use buffered and unbuffered channels and understand rendezvous at handoff.",
      "Close channels only from the sender and range over them until close safely.",
      "Use select to choose among channels, timeouts, and cancellation.",
      "Design every goroutine's exit before launching it to avoid leaks and deadlocks.",
    ],
    explanationAr: [
      "`goroutine` دالة تعمل بالتزامن بكلمة `go` واحدة، بمكدّس ابتدائي صغير ينمو عند الحاجة، يجدولها وقت تشغيل `Go` على خيوط نظام بعدد المعالجات غالبًا (`GOMAXPROCS`). ملايين منها ممكنة حيث خيوط النظام تنهار عند آلاف. لكن الخفة لا تعني مجانية: كل `goroutine` بلا خروج مصمم تسريب يتراكم، وكل إطلاق بلا مزامنة سباق بيانات محتمل. القاعدة الذهبية قبل كتابة `go`: كيف تنتهي هذه، ومن ينتظرها، وماذا لو أُلغي العمل؟ إجابات غائبة تعني عيبًا مؤجلًا لا تصميمًا.",
      "القناة `chan T` أنبوب مكتوب النوع آمن تزامنيًا: الإرسال `ch <- v` والاستقبال `v := <-ch`. غير المخزنة تلتقي فيها الأيدي: لا يكتمل الإرسال حتى يستقبل مستقبل، فهي مزامنة ونقل معًا. المخزنة بسعة تستوعب قيمًا قبل الحجب، مفيدة لفصل سرعات المنتج والمستهلك وحدّ التزامن، لكن سعة عشوائية كبيرة تخفي ضغطًا خلفيًا وتستهلك ذاكرة؛ اختر السعة بمعنى: صفر للمزامنة، وواحد لنتيجة قد لا ينتظرها أحد، وعدد عمال لحد تزامن. إغلاق القناة إشارة «لا مزيد» من **المرسل فقط**، والاستقبال من مغلقة يعطي ما تبقى ثم قيمة صفرية بـ`ok` كاذبة، و`range` على قناة ينتهي عند إغلاقها. إرسال على مغلقة أو إغلاق مغلقة انهيار، فالملكية واضحة: من يرسل يغلق، والمستقبل لا يغلق أبدًا.",
      "`select` ينتظر حالات قنوات متعددة وينفذ أول جاهزة، وعند تساوي الجاهزية يختار عشوائيًا بعدل. به تبني مهلة زمنية بـ`time.After`، وإلغاء بقناة إغلاق أو `context`، واستقبالًا غير حاجب بفرع `default`، ودمج مصادر متعددة في مجرى واحد. احذر `time.After` داخل حلقة ساخنة لأنه يخصص مؤقتًا كل دورة؛ أعد استخدام مؤقت صريح. وفرع `default` في حلقة انتظار يحوّلها لدوران مشغول يحرق معالجًا؛ الانتظار الحاجب على قناة هو الصحيح غالبًا.",
      "الأنماط الأساسية: **خط أنابيب** مراحل تصلها قنوات كل مرحلة تغلق مخرجها عند انتهاء مدخلها، و**مروحة خروج** عمال متوازون يعالجون مهام من قناة واحدة، و**مروحة دخول** دمج نتائج عمال في قناة واحدة يغلقها منسق بعد انتهاء الجميع. الضغط الخلفي طبيعي في القنوات غير المخزنة والمحدودة: منتج أسرع من مستهلك يحجب بدل إغراق الذاكرة، وهذه ميزة تصميم لا عيب. وسباق البيانات — وصول متزامن لذاكرة مشتركة أحدهما كتابة بلا مزامنة — عيب صامت يكشفه كاشف السباق `go test -race`؛ شغّله دائمًا في الاختبارات والـ`CI`.",
    ],
    explanationEn: [
      "A goroutine is a function running concurrently with one go keyword, with a small initial stack growing as needed, scheduled by Go's runtime onto OS threads roughly equal to CPU count (GOMAXPROCS). Millions are possible where OS threads collapse at thousands. But lightness is not free: every goroutine without a designed exit is an accumulating leak, and every launch without synchronization is a potential data race. The golden rule before writing go: how does this end, who waits for it, and what if the work is cancelled? Missing answers mean a deferred defect, not a design.",
      "A channel chan T is a typed, concurrency-safe pipe: send ch <- v and receive v := <-ch. Unbuffered channels rendezvous: a send completes only when a receiver takes it, so they synchronize and transfer together. Buffered channels hold values before blocking, useful for decoupling producer/consumer speeds and bounding concurrency, but a large arbitrary capacity hides backpressure and consumes memory; choose capacity with meaning: zero for synchronization, one for a result nobody may wait for, worker count for a concurrency bound. Closing a channel signals 'no more' from the **sender only**; receiving from a closed channel yields remaining values then a zero with ok false, and range over a channel ends at its close. Sending on or closing a closed channel panics, so ownership is clear: whoever sends closes; the receiver never closes.",
      "select waits on multiple channel cases and runs the first ready; when several are ready it chooses randomly and fairly. With it you build timeouts via time.After, cancellation via a close channel or context, non-blocking receive via a default branch, and merging many sources into one stream. Beware time.After inside a hot loop allocating a timer each iteration; reuse an explicit timer. A default branch in a waiting loop turns it into busy spinning burning a CPU; blocking on a channel is usually correct.",
      "The core patterns: a **pipeline** of stages joined by channels, each closing its output when its input ends; **fan-out** parallel workers processing tasks from one channel; and **fan-in** merging worker results into one channel closed by a coordinator after all finish. Backpressure is natural in unbuffered and bounded channels: a producer faster than its consumer blocks instead of flooding memory, a design feature not a flaw. A data race—concurrent access to shared memory with one writing and no synchronization—is a silent defect caught by the race detector go test -race; always run it in tests and CI.",
    ],
    sections: [
      {
        title: {
          ar: "خط أنابيب بقنوات وإغلاق من المرسل",
          en: "A channel pipeline with sender-side closing",
        },
        paragraphs: {
          ar: [
            "ثلاث مراحل: مولّد يرسل أعدادًا ويغلق، ومربّع يقرأ حتى الإغلاق ويرسل ويغلق، ومستهلك يجمع بـ`range` حتى الإغلاق. كل مرحلة تملك مخرجها وتغلقه، فتنتشر إشارة الانتهاء عبر الخط كله بلا أعلام ولا عدّ. هذا هو هيكل أغلب معالجات التدفق في `Go` الحقيقية.",
            "لاحظ أن كل مرحلة `goroutine` منفصلة تعمل بالتزامن، والقنوات غير المخزنة تفرض إيقاع أبطأ مرحلة على الجميع بضغط خلفي طبيعي؛ لا مرحلة تسبق فتغرق الذاكرة بنتائج وسيطة.",
          ],
          en: [
            "Three stages: a generator sending numbers and closing, a squarer reading until close, sending, and closing, and a consumer summing via range until close. Each stage owns its output and closes it, so the completion signal propagates through the whole pipeline with no flags or counting. This is the skeleton of most real Go stream processing.",
            "Note each stage is a separate concurrent goroutine, and unbuffered channels impose the slowest stage's rhythm on all via natural backpressure; no stage races ahead flooding memory with intermediates.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import "fmt"

func generate(nums ...int) <-chan int {
	out := make(chan int)
	go func() {
		defer close(out)
		for _, n := range nums {
			out <- n
		}
	}()
	return out
}

func square(in <-chan int) <-chan int {
	out := make(chan int)
	go func() {
		defer close(out)
		for n := range in {
			out <- n * n
		}
	}()
	return out
}

func main() {
	sum := 0
	for v := range square(generate(1, 2, 3, 4)) {
		fmt.Println("squared:", v)
		sum += v
	}
	fmt.Println("sum:", sum)
}`,
          explanation: {
            ar: "مولّد ومربّع ومستهلك يتصلون بقنوات، وكل مرسل يغلق مخرجه فتنتهي الحلقات بـ`range` نظيفًا.",
            en: "Generator, squarer, and consumer joined by channels; each sender closes its output so range loops end cleanly.",
          },
          expectedOutput:
            "squared: 1; squared: 4; squared: 9; squared: 16; sum: 30.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: من يرسل يغلق، والمستقبل لا يغلق أبدًا",
            en: "Note: whoever sends closes; the receiver never closes",
          },
          body: {
            ar: "إغلاق المستقبل لقناة قد يرسل عليها آخرون انهيار مؤكد؛ ملكية الإغلاق للمرسل وحده، وعند مرسلين متعددين منسق واحد يغلق بعد انتهاء الجميع.",
            en: "A receiver closing a channel others may send on is a certain panic; close ownership belongs to the sender alone, and with multiple senders one coordinator closes after all finish.",
          },
        },
      },
      {
        title: {
          ar: "`select` بمهلة وإلغاء: لا انتظار أبدي",
          en: "select with timeout and cancellation: no eternal waiting",
        },
        paragraphs: {
          ar: [
            "عملية بطيئة في `goroutine` ترسل نتيجتها على قناة مخزنة بسعة واحد، والمستدعي يختار بين النتيجة ومهلة زمنية. السعة واحد حاسمة: إن فازت المهلة وغادر المستدعي، تستطيع العملية الإرسال والموت بلا تسريب محجوب على قناة لا يقرأها أحد. هذا تفصيل صغير يفرق بين مهلة نظيفة وتسريب `goroutine` لكل طلب بطيء.",
            "المهلة وحدها لا تلغي العمل نفسه؛ العملية تستمر حتى تنتهي طبيعيًا. الإلغاء الحقيقي يحتاج `context` يصل داخل العملية فتتوقف مبكرًا، وهو درس القادم؛ المهلة هنا تحمي المستدعي لا الموارد.",
          ],
          en: [
            "A slow operation in a goroutine sends its result on a channel buffered with capacity one, and the caller selects between result and timeout. Capacity one is decisive: if the timeout wins and the caller leaves, the operation can still send and die without leaking blocked on a channel nobody reads. This small detail separates a clean timeout from a goroutine leak per slow request.",
            "A timeout alone does not cancel the work itself; the operation continues until it finishes naturally. Real cancellation needs context reaching inside the operation so it stops early, next lesson's topic; the timeout here protects the caller, not the resources.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"fmt"
	"time"
)

func slowOperation(result chan<- string, delay time.Duration) {
	time.Sleep(delay)
	result <- "done"
}

func callWithTimeout(delay, timeout time.Duration) string {
	result := make(chan string, 1) // مخزّن مؤقتًا: المرسل لا يتسرب أبدًا
	go slowOperation(result, delay)
	select {
	case r := <-result:
		return r
	case <-time.After(timeout):
		return "timeout"
	}
}

func main() {
	fmt.Println("fast call:", callWithTimeout(10*time.Millisecond, 100*time.Millisecond))
	fmt.Println("slow call:", callWithTimeout(200*time.Millisecond, 50*time.Millisecond))
}`,
          explanation: {
            ar: "نداء سريع يفوز بنتيجته وبطيء تخسره المهلة، والقناة المخزنة بواحد تمنع تسريب المرسل المتأخر.",
            en: "A fast call wins with its result and a slow one loses to the timeout; the capacity-one buffer prevents the late sender leaking.",
          },
          expectedOutput: "fast call: done; slow call: timeout.",
        },
        table: {
          title: {
            ar: "جدول قرار: سعة القناة وأداة الانتظار",
            en: "Decision table: channel capacity and waiting tool",
          },
          headers: {
            ar: ["الموقف", "الاختيار", "لماذا", "احذر"],
            en: ["Situation", "Choice", "Why", "Watch out"],
          },
          rows: [
            {
              cellsAr: [
                "مزامنة تسليم دقيقة",
                "قناة غير مخزنة",
                "إرسال يكتمل عند الاستقبال",
                "جمود إن غاب المستقبل",
              ],
              cellsEn: [
                "Precise handoff synchronization",
                "Unbuffered channel",
                "Send completes on receive",
                "Deadlock if receiver absent",
              ],
            },
            {
              cellsAr: [
                "نتيجة قد لا ينتظرها أحد",
                "سعة واحد",
                "المرسل لا يتسرب بعد مهلة",
                "سعة أكبر تخفي ضغطًا",
              ],
              cellsEn: [
                "Result nobody may await",
                "Capacity one",
                "Sender does not leak after timeout",
                "Larger capacity hides pressure",
              ],
            },
            {
              cellsAr: [
                "حد تزامن عمال",
                "سعة بعدد العمال",
                "ضغط خلفي محسوب",
                "سعة عشوائية ضخمة",
              ],
              cellsEn: [
                "Worker concurrency bound",
                "Capacity equals worker count",
                "Calculated backpressure",
                "Huge arbitrary capacity",
              ],
            },
            {
              cellsAr: [
                "انتظار مصادر متعددة",
                "`select`",
                "أول جاهز يفوز بعدل",
                "`default` في حلقة دوران مشغول",
              ],
              cellsEn: [
                "Waiting on many sources",
                "select",
                "First ready wins fairly",
                "default in a loop busy-spins",
              ],
            },
            {
              cellsAr: [
                "مهلة على عملية",
                "`select` + مؤقت",
                "المستدعي لا ينتظر أبديًا",
                "العمل نفسه لا يُلغى بالمهلة",
              ],
              cellsEn: [
                "Timeout on an operation",
                "select + timer",
                "Caller never waits eternally",
                "The work itself is not cancelled by timeout",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: كل `goroutine` تحتاج خروجًا مصممًا",
            en: "Warning: every goroutine needs a designed exit",
          },
          body: {
            ar: "قبل كتابة `go` أجب: كيف تنتهي، ومن ينتظرها، وماذا عند الإلغاء؟ `goroutine` محجوبة على قناة لا يقرأها أحد تسريب صامت يتراكم حتى يخنق الخدمة.",
            en: "Before writing go, answer: how does it end, who waits for it, and what on cancellation? A goroutine blocked on a channel nobody reads is a silent leak accumulating until it strangles the service.",
          },
        },
      },
      {
        title: {
          ar: "مروحة عمال ودمج نتائج بمنسق يغلق",
          en: "Worker fan-out and result fan-in with a closing coordinator",
        },
        paragraphs: {
          ar: [
            "عمال متوازون يستهلكون مهام من قناة واحدة ويرسلون نتائج لقناة مدمجة، ومنسق ينتظر انتهاء العمال بـ`WaitGroup` ثم يغلق قناة النتائج وحده. هذا نمط تجميعة العمال الأساسي الذي سيتوسع في الدرس القادم بسياق إلغاء وحدود أخطاء. ترتيب النتائج غير مضمون لأنه توازٍ حقيقي؛ إن احتجت ترتيبًا احمل رقم المهمة مع نتيجتها ورتّب عند الدمج.",
            "لاحظ إغلاق قناة المهام من المنتج بعد إرسال الكل، فينتهي `range` كل عامل نظيفًا؛ بلا إغلاق ينتظر العمال للأبد ولا يغلق المنسق النتائج أبدًا — جمود كلاسيكي سببه إشارة انتهاء مفقودة.",
          ],
          en: [
            "Parallel workers consume tasks from one channel and send results to a merged channel, and a coordinator waits for workers via WaitGroup then closes the results channel alone. This is the basic worker-pool pattern expanding next lesson with cancellation context and error bounds. Result order is unguaranteed because parallelism is real; if you need order, carry the task number with its result and sort at merge.",
            "Note the producer closing the tasks channel after sending all, so each worker's range ends cleanly; without closing, workers wait forever and the coordinator never closes results—a classic deadlock from a missing completion signal.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"fmt"
	"sync"
)

func main() {
	tasks := make(chan int)
	results := make(chan int)
	var wg sync.WaitGroup
	for w := 0; w < 3; w++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for n := range tasks {
				results <- n * n
			}
		}()
	}
	go func() {
		wg.Wait()
		close(results) // المنسّق وحده يغلق القناة المدمجة
	}()
	go func() {
		for n := 1; n <= 6; n++ {
			tasks <- n
		}
		close(tasks)
	}()
	sum := 0
	count := 0
	for r := range results {
		sum += r
		count++
	}
	fmt.Printf("processed=%d sumOfSquares=%d\\n", count, sum)
}`,
          explanation: {
            ar: "ثلاثة عمال يربّعون ست مهام بالتوازي، والمنسق يغلق النتائج بعد انتهاء الجميع، والمجموع حتمي رغم ترتيب غير مضمون.",
            en: "Three workers square six tasks in parallel, the coordinator closes results after all finish, and the sum is deterministic despite unguaranteed order.",
          },
          expectedOutput: "processed=6 sumOfSquares=91.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: شغّل كاشف السباق دائمًا في الاختبارات",
            en: "Tip: always run the race detector in tests",
          },
          body: {
            ar: "`go test -race` يكشف وصولًا متزامنًا غير متزامن لذاكرة مشتركة قد يمر صامتًا في الإنتاج؛ اجعله بوابة `CI` لأي كود تزامن، لا فحصًا اختياريًا عند الشك.",
            en: "go test -race catches unsynchronized concurrent access to shared memory that may pass silently in production; make it a CI gate for any concurrency code, not an optional check on suspicion.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: إغلاق قناة من مستقبل أو مرسلين متعددين بلا منسق",
          en: "Trap: closing a channel from a receiver or many senders without a coordinator",
        },
        body: {
          ar: "إرسال على مغلقة انهيار؛ عند مرسلين متعددين منسق واحد ينتظر الجميع بـ`WaitGroup` ثم يغلق وحده، والمستقبل لا يغلق أبدًا.",
          en: "Sending on a closed channel panics; with multiple senders one coordinator waits for all via WaitGroup then closes alone, and the receiver never closes.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: `goroutine` تتسرب محجوبة على إرسال بعد مهلة مستدعيها",
          en: "Trap: a goroutine leaking blocked on send after its caller's timeout",
        },
        body: {
          ar: "قناة نتيجة غير مخزنة ومستدعٍ غادر بالمهلة يعني مرسلًا محجوبًا للأبد. سعة واحد لقناة النتيجة أو سياق إلغاء يصل للعملية نفسها.",
          en: "An unbuffered result channel and a caller gone by timeout mean a sender blocked forever. Capacity one on the result channel, or cancellation context reaching the operation itself.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: تزامن بلا حد على مدخل خارجي يستنزف الموارد",
          en: "Security trap: unbounded concurrency on external input exhausting resources",
        },
        body: {
          ar: "إطلاق `goroutine` لكل عنصر يتحكم به العميل بلا حد عمال أو ضغط خلفي هو استنزاف ذاتي بطلب واحد ضخم. حدّد العمال بسعة قناة أو سيمافور منذ التصميم.",
          en: "Launching a goroutine per client-controlled element with no worker bound or backpressure is self-exhaustion via one huge request. Bound workers with channel capacity or a semaphore from the design.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: خط أنابيب تصفية وتحويل",
          en: "Exercise 1: a filter-and-transform pipeline",
        },
        prompt: {
          ar: "ابنِ خطًا من ثلاث مراحل بقنوات: مولّد أعداد من 1 إلى 10، ومصفاة تبقي الزوجي فقط، ومحوّل يضرب في 10، ومستهلك يجمع ويطبع، مع إغلاق كل مرحلة لمخرجها.",
          en: "Build a three-stage channel pipeline: a generator of 1 to 10, a filter keeping only evens, a transformer multiplying by 10, and a consumer summing and printing, each stage closing its output.",
        },
        requirements: {
          ar: [
            "كل مرحلة دالة ترجع قناة استقبال وتغلق مخرجها عند انتهاء مدخلها.",
            "لا أعلام انتهاء ولا عدّ؛ إشارة الإغلاق وحدها تنهي كل حلقة.",
            "خرج يثبت القيم المحولة والمجموع الصحيح.",
          ],
          en: [
            "Each stage is a function returning a receive channel and closing its output when its input ends.",
            "No completion flags or counting; the close signal alone ends every loop.",
            "Output proving transformed values and correct sum.",
          ],
        },
        hint: {
          ar: "نمط المرحلة ثابت: قناة مخرج، و`goroutine` تؤجل إغلاقها وتكرر على المدخل بـ`range`.",
          en: "The stage pattern is fixed: an output channel and a goroutine deferring its close and ranging over input.",
        },
        solution: {
          language: "go",
          code: `package main

import "fmt"

func generate(n int) <-chan int {
	out := make(chan int)
	go func() {
		defer close(out)
		for i := 1; i <= n; i++ {
			out <- i
		}
	}()
	return out
}

func filterEven(in <-chan int) <-chan int {
	out := make(chan int)
	go func() {
		defer close(out)
		for v := range in {
			if v%2 == 0 {
				out <- v
			}
		}
	}()
	return out
}

func scale(in <-chan int, factor int) <-chan int {
	out := make(chan int)
	go func() {
		defer close(out)
		for v := range in {
			out <- v * factor
		}
	}()
	return out
}

func main() {
	sum := 0
	for v := range scale(filterEven(generate(10)), 10) {
		fmt.Println("value:", v)
		sum += v
	}
	fmt.Println("sum:", sum)
}`,
          explanation: {
            ar: "كل مرحلة تغلق مخرجها فينتشر الانتهاء عبر الخط، والقيم الزوجية المضروبة في عشرة مجموعها ثلاثمئة.",
            en: "Each stage closes its output propagating completion through the pipeline; evens times ten sum to three hundred.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: سباق مصادر بـ`select` ومهلة",
          en: "Exercise 2: racing sources with select and timeout",
        },
        prompt: {
          ar: "أطلق مصدرين وهميين بسرعتين مختلفتين يرسلان على قناتين، واستقبل الأسرع بـ`select` مع مهلة قصوى، وأثبت فوز الأسرع ثم فوز المهلة عند إبطاء المصدرين.",
          en: "Launch two fake sources at different speeds sending on two channels, receive the fastest via select with a maximum timeout, and prove the fastest wins, then the timeout wins when both sources slow down.",
        },
        requirements: {
          ar: [
            "قناتا نتيجة مخزنتان بسعة واحد حتى لا يتسرب الخاسر.",
            "`select` بثلاث حالات: مصدران ومهلة.",
            "تجربتان في الخرج: فوز مصدر وفوز مهلة.",
          ],
          en: [
            "Both result channels buffered with capacity one so the loser does not leak.",
            "A select with three cases: two sources and a timeout.",
            "Two experiments in output: a source win and a timeout win.",
          ],
        },
        hint: {
          ar: "المصدر دالة تنام مدة ثم ترسل اسمها؛ والمهلة `time.After` حالة ثالثة في `select` نفسه.",
          en: "A source sleeps a duration then sends its name; the timeout is time.After as a third case in the same select.",
        },
        solution: {
          language: "go",
          code: `package main

import (
	"fmt"
	"time"
)

func source(name string, delay time.Duration) <-chan string {
	out := make(chan string, 1)
	go func() {
		time.Sleep(delay)
		out <- name
	}()
	return out
}

func race(a, b <-chan string, timeout time.Duration) string {
	select {
	case winner := <-a:
		return "winner: " + winner
	case winner := <-b:
		return "winner: " + winner
	case <-time.After(timeout):
		return "timeout"
	}
}

func main() {
	fast := source("cache", 10*time.Millisecond)
	slow := source("database", 100*time.Millisecond)
	fmt.Println(race(fast, slow, 500*time.Millisecond))
	slower1 := source("a", 200*time.Millisecond)
	slower2 := source("b", 300*time.Millisecond)
	fmt.Println(race(slower1, slower2, 50*time.Millisecond))
}`,
          explanation: {
            ar: "المصدر الأسرع فاز أولًا، والمهلة فازت حين أبطأ المصدران، والسعة واحد منعت تسريب الخاسرين.",
            en: "The fastest source won first, the timeout won when both slowed, and capacity one prevented losers leaking.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`goroutine` خفيفة بالملايين، لكن كل واحدة تحتاج خروجًا وانتظارًا مصممين.",
      "القنوات تنقل قيمًا وملكية ومزامنة؛ غير المخزنة لقاء، والمخزنة بسعة ذات معنى.",
      "من يرسل يغلق، والمستقبل لا يغلق، وعند التعدد منسق واحد يغلق.",
      "`select` أول جاهز يفوز، وبه المهلات والإلغاء ودمج المصادر.",
      "ضغط خلفي طبيعي وكاشف سباق في `CI` ركيزتا تزامن آمن.",
    ],
    takeawaysEn: [
      "Goroutines are lightweight in the millions, but each needs a designed exit and waiter.",
      "Channels transfer values, ownership, and synchronization; unbuffered rendezvous, buffered with meaningful capacity.",
      "Whoever sends closes, the receiver never closes, and with many senders one coordinator closes.",
      "select's first ready wins, enabling timeouts, cancellation, and source merging.",
      "Natural backpressure and the race detector in CI are pillars of safe concurrency.",
    ],
    glossary: [
      {
        term: "Goroutine",
        definition: {
          ar: "وحدة تنفيذ خفيفة يجدولها وقت تشغيل `Go` على خيوط نظام قليلة، تعد بالملايين.",
          en: "A lightweight execution unit scheduled by Go's runtime onto few OS threads, numbering in the millions.",
        },
      },
      {
        term: "Channel",
        definition: {
          ar: "أنبوب مكتوب النوع آمن تزامنيًا ينقل قيمًا وملكية ومزامنة بين `goroutines`.",
          en: "A typed, concurrency-safe pipe transferring values, ownership, and synchronization between goroutines.",
        },
      },
      {
        term: "Select",
        definition: {
          ar: "انتظار حالات قنوات متعددة وتنفيذ أول جاهزة، أساس المهلات والإلغاء.",
          en: "Waiting on multiple channel cases and running the first ready, the base of timeouts and cancellation.",
        },
      },
      {
        term: "Backpressure",
        definition: {
          ar: "حجب منتج أسرع من مستهلكه بدل إغراق الذاكرة، ضغط طبيعي في القنوات المحدودة.",
          en: "Blocking a producer faster than its consumer instead of flooding memory, natural in bounded channels.",
        },
      },
      {
        term: "Data Race",
        definition: {
          ar: "وصول متزامن لذاكرة مشتركة أحدهما كتابة بلا مزامنة، يكشفه `go test -race`.",
          en: "Concurrent access to shared memory with one writing and no synchronization, caught by go test -race.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// go-goroutines-channels-demo.go
// التشغيل: go run demo.go
package main

import (
	"fmt"
	"sort"
)

func main() {
	results := make(chan int, 3) // قناة للتواصل بين goroutines
	for id := 1; id <= 3; id++ {
		go func(n int) {
			results <- n * 10 // إرسال عبر القناة
		}(id)
	}
	collected := []int{}
	for i := 0; i < 3; i++ {
		collected = append(collected, <-results) // استقبال
	}
	sort.Ints(collected) // ترتيب الوصول غير حتمي
	fmt.Println("results:", collected)
}

// المخرج المتوقع:
// results: [10 20 30]`,
    quiz: [
      {
        questionAr:
          "خدمة تطلق `goroutine` لكل طلب بمهلة، وتتراكم المحجوبة منها حتى تختنق الذاكرة. ما السبب الأرجح؟",
        questionEn:
          "A service launches a goroutine per request with a timeout, and blocked ones accumulate until memory chokes. Most likely cause?",
        optionsAr: [
          "`goroutines` ثقيلة كخيوط النظام فتستهلك ذاكرة ضخمة",
          "جامع القمامة لا يجمع `goroutines` المنتهية أبدًا",
          "قناة نتيجة غير مخزنة ومستدعٍ غادر بالمهلة فبقي المرسل محجوبًا للأبد",
          "المهلات نفسها تستهلك الذاكرة بلا حد",
        ],
        optionsEn: [
          "Goroutines are as heavy as OS threads consuming huge memory",
          "The garbage collector never collects finished goroutines",
          "An unbuffered result channel and a caller gone by timeout, leaving the sender blocked forever",
          "Timeouts themselves consume unbounded memory",
        ],
        answer: 2,
        explanationAr:
          "تسريب كلاسيكي: مرسل بلا مستقبل بعد مهلة؛ سعة واحد أو إلغاء سياق يصل للعملية يمنعه.",
        explanationEn:
          "A classic leak: a sender with no receiver after timeout; capacity one or context cancellation reaching the operation prevents it.",
      },
      {
        questionAr:
          "عمال متعددون يرسلون على قناة نتائج، وأحدهم يغلقها عند انتهائه فينهار آخر مرسل. ما التصميم الصحيح؟",
        questionEn:
          "Multiple workers send on a results channel, and one closes it on finishing, crashing another sender. Correct design?",
        optionsAr: [
          "منسق واحد ينتظر الجميع بـ`WaitGroup` ثم يغلق وحده بعد انتهائهم",
          "كل عامل يغلق القناة ويتحقق من الانهيار بـ`recover`",
          "المستقبل يغلق القناة عند اكتفائه من النتائج",
          "لا إغلاق أبدًا ويخمن المستقبل الانتهاء بعدّ النتائج",
        ],
        optionsEn: [
          "One coordinator waits for all via WaitGroup then closes alone after they finish",
          "Each worker closes the channel and recovers from the panic",
          "The receiver closes the channel when it has enough results",
          "Never close; the receiver guesses completion by counting results",
        ],
        answer: 0,
        explanationAr:
          "ملكية الإغلاق واحدة واضحة: مرسل وحيد أو منسق بعد انتهاء كل المرسلين، وإلا انهيار إرسال على مغلقة.",
        explanationEn:
          "Close ownership is single and clear: one sender or a coordinator after all senders finish, else send-on-closed panic.",
      },
      {
        questionAr:
          "منتج أسرع بكثير من مستهلكه يغرق الذاكرة بنتائج وسيطة في نظام قنوات مخزنة بسعة ضخمة. ما المبدأ المنتهك؟",
        questionEn:
          "A producer far faster than its consumer floods memory with intermediates in a system of hugely buffered channels. What principle is violated?",
        optionsAr: [
          "عدالة `select` في اختيار القنوات الجاهزة",
          "الضغط الخلفي؛ سعة محدودة ذات معنى تحجب المنتج بدل إغراق الذاكرة",
          "ترتيب إغلاق القنوات من المرسل",
          "خفة `goroutines` مقارنة بخيوط النظام",
        ],
        optionsEn: [
          "select fairness in choosing ready channels",
          "Backpressure; meaningful bounded capacity blocks the producer instead of flooding memory",
          "Sender-side channel closing order",
          "Goroutine lightness versus OS threads",
        ],
        answer: 1,
        explanationAr:
          "السعة الضخمة تلغي إشارة الإبطاء الطبيعية؛ حدود محسوبة تحوّل فرق السرعة إلى حجب آمن لا ذاكرة منفجرة.",
        explanationEn:
          "Huge capacity removes the natural slow-down signal; calculated bounds turn speed difference into safe blocking, not exploding memory.",
      },
      {
        questionAr:
          "حلقة انتظار فيها `select` بفرع `default` تدور ملايين المرات وتحرق معالجًا كاملًا. ما الإصلاح؟",
        questionEn:
          "A waiting loop with a select default branch spins millions of times burning a full CPU. What is the fix?",
        optionsAr: [
          "أضف نومًا قصيرًا داخل الحلقة لتخفيف الدوران",
          "زد عدد `goroutines` لتوزيع حرق المعالج",
          "اجعل القناة مخزنة بسعة ضخمة حتى لا تنتظر",
          "احذف `default` وانتظر حاجبًا على القناة حتى تجهز قيمة أو إلغاء",
        ],
        optionsEn: [
          "Add a short sleep inside the loop to soften spinning",
          "Increase goroutines to distribute the CPU burn",
          "Make the channel hugely buffered so it never waits",
          "Remove default and block waiting on the channel until a value or cancellation is ready",
        ],
        answer: 3,
        explanationAr:
          "الدوران المشغول هدر مقصود بالتصميم الخاطئ؛ الحجب على قناة يوقظ عند الجاهزية فقط بلا كلفة معالج.",
        explanationEn:
          "Busy spinning is waste by wrong design; blocking on a channel wakes only on readiness at no CPU cost.",
      },
    ],
  },
  {
    slug: "go-context-sync-patterns",
    titleAr:
      "السياق وأنماط التزامن في `Go`: إلغاء `context` ومهلاته، و`WaitGroup` و`Mutex`، وتجميعة عمال بحدود وأخطاء",
    titleEn:
      "Context and concurrency patterns in Go: context cancellation and timeouts, WaitGroup and Mutex, and a bounded worker pool with errors",
    summaryAr:
      "`context` هو عقد الإلغاء والمهلات في `Go`: ينتشر من الطلب إلى كل عملية تابعة، فيتوقف العمل الملغي مبكرًا بدل إهدار الموارد، ويحمل قيمًا عابرة للطلب كمعرّف تتبع. وأدوات `sync` — `WaitGroup` لانتظار مجموعة، و`Mutex` لحماية حالة مشتركة، و`Once` لتهيئة واحدة — تكمل القنوات حيث المشاركة أنسب من التواصل. نجمع الكل في تجميعة عمال (`Worker Pool`) محدودة التزامن تحترم الإلغاء وتجمع الأخطاء، وهي النمط الإنتاجي الذي تبنى عليه معالجات الخلفية والزاحفات ومزامنات البيانات.",
    summaryEn:
      "context is Go's cancellation and deadline contract: it propagates from a request to every subordinate operation, so cancelled work stops early instead of wasting resources, and it carries request-scoped values like a trace ID. The sync tools—WaitGroup for waiting on a group, Mutex for guarding shared state, Once for one-time initialization—complement channels where sharing fits better than communicating. We combine everything into a bounded worker pool respecting cancellation and collecting errors, the production pattern behind background processors, crawlers, and data synchronizers.",
    duration: "105 دقيقة",
    source: "https://go.dev/blog/context",
    prerequisitesAr: [
      "درس التزامن: `goroutines` وقنوات و`select` وملكية الإغلاق.",
      "درس الأخطاء: تغليف وفحص `errors.Is` لتمييز إلغاء السياق.",
      "فهم مهلة طلب ويب أو عملية خلفية من سياق إنتاجي عام.",
    ],
    prerequisitesEn: [
      "The concurrency lesson: goroutines, channels, select, and close ownership.",
      "The errors lesson: wrapping and errors.Is checks to distinguish context cancellation.",
      "Understanding a web-request or background-operation deadline from general production context.",
    ],
    objectivesAr: [
      "إنشاء سياقات بمهلة وإلغاء ونشرها عبر طبقات الاستدعاء كلها.",
      "احترام الإلغاء داخل حلقات وعمليات طويلة بفحص `ctx.Done` و`ctx.Err`.",
      "انتظار مجموعة أعمال بـ`WaitGroup` دون سباقات عدّاد.",
      "حماية حالة مشتركة بـ`Mutex` قصير الاحتجاز وبلا نسخ قفل.",
      "بناء تجميعة عمال محدودة تحترم الإلغاء وتجمع أول خطأ أو كل الأخطاء.",
    ],
    objectivesEn: [
      "Create contexts with timeout and cancellation and propagate them through all call layers.",
      "Respect cancellation inside loops and long operations by checking ctx.Done and ctx.Err.",
      "Wait for a group of work with WaitGroup without counter races.",
      "Guard shared state with a briefly held Mutex and no lock copying.",
      "Build a bounded worker pool respecting cancellation and collecting the first or all errors.",
    ],
    explanationAr: [
      "`context.Context` واجهة صغيرة تحمل إشارة إلغاء ومهلة وقيم طلب. تنشئه عند حدود الطلب بـ`WithTimeout` أو `WithCancel`، وتمرره **أول وسيط** لكل دالة تابعة، فإذا أُلغي الطلب أو انتهت مهلته أُغلقت قناة `Done` في كل السياقات المتفرعة دفعة واحدة. العملية الطويلة تختار بـ`select` بين عملها و`ctx.Done()` فتتوقف وترجع `ctx.Err()` مغلفًا. قواعد صارمة: لا تخزن سياقًا في تركيب، ولا تمرر `nil` بل `context.Background()`، واستدعِ دالة الإلغاء المرجعة دائمًا بـ`defer` لتحرير موارد المؤقت حتى عند النجاح المبكر — إهمالها تسريب يحذّر منه `go vet`.",
      "قيم السياق للبيانات العابرة للطلب فقط: معرّف تتبع، هوية مصادقة، لغة مستخدم؛ لا لتمرير وسائط اختيارية تخفي عقد الدالة. مفاتيحها أنواع خاصة غير مصدّرة حتى لا تتصادم بين الحزم. ومهلة السياق يجب أن تكون أقصر من مهلة المستدعي الأعلى بهامش، حتى ترجع بخطأ واضح قبل أن يقطع العميل الاتصال. وفحص `errors.Is(err, context.DeadlineExceeded)` يفرّق انتهاء المهلة عن إلغاء صريح `context.Canceled`، فتختار رمز حالة أو إعادة محاولة مناسبة لكل منهما.",
      "أدوات `sync` للمشاركة المنضبطة: `WaitGroup` عدّاد انتظار — `Add` قبل الإطلاق، و`Done` مؤجلًا في كل عامل، و`Wait` عند المنسق؛ إضافة بعد بدء الانتظار سباق محظور. `Mutex` قفل حصري يحمي حالة مشتركة: احتجزه أقصر مدة، ولا تستدعِ كودًا خارجيًا وأنت ممسك به، ولا تنسخ تركيبًا يحويه بعد الاستخدام. `RWMutex` لقراء كثيرين وكاتب نادر، و`Once` لتهيئة واحدة آمنة تزامنيًا. الاختيار بين قناة وقفل: نقل ملكية ومهام بقناة، وحماية حالة مشتركة صغيرة بقفل؛ إجبار كل شيء على أحدهما تعصب لا هندسة.",
      "تجميعة العمال النمط الجامع: قناة مهام محدودة، وعدد عمال ثابت، وسياق إلغاء يوقف التوزيع والعمل، وجمع أخطاء بأول خطأ يلغي الباقي أو كل الأخطاء بتقرير. حد التزامن يحمي الموارد التابعة — قاعدة بيانات، واجهة خارجية — من إغراق ذاتي، والضغط الخلفي من قناة المهام يوقف المنتج عند الامتلاء. حزمة `errgroup` في `golang.org/x/sync` تغلف هذا النمط جاهزًا مع إلغاء عند أول خطأ، وهي اعتماد شبه قياسي في مشاريع `Go` الإنتاجية؛ فهم بنائها يدويًا أولًا يجعل استخدامها واعيًا لا سحريًا.",
    ],
    explanationEn: [
      "context.Context is a small interface carrying a cancellation signal, a deadline, and request values. You create it at the request boundary with WithTimeout or WithCancel and pass it as the **first argument** to every subordinate function; if the request cancels or its deadline passes, the Done channel closes in all derived contexts at once. A long operation selects between its work and ctx.Done(), stopping and returning ctx.Err() wrapped. Strict rules: never store a context in a struct, never pass nil but context.Background(), and always call the returned cancel function via defer to release timer resources even on early success—neglecting it is a leak go vet warns about.",
      "Context values are only for request-scoped data: trace ID, authenticated identity, user language; not for passing optional arguments hiding a function's contract. Their keys are private unexported types so packages cannot collide. A context deadline should be shorter than the higher caller's deadline by a margin, so you return a clear error before the client cuts the connection. Checking errors.Is(err, context.DeadlineExceeded) distinguishes deadline expiry from explicit context.Canceled, letting you choose a fitting status code or retry for each.",
      "sync tools are for disciplined sharing: WaitGroup is a wait counter—Add before launching, Done deferred in each worker, Wait at the coordinator; adding after waiting begins is a forbidden race. Mutex is an exclusive lock guarding shared state: hold it as briefly as possible, never call external code while holding it, and never copy a struct containing it after use. RWMutex suits many readers and a rare writer, and Once gives concurrency-safe one-time initialization. Choosing channel vs lock: transfer ownership and tasks by channel, guard small shared state by lock; forcing everything into one is dogma, not engineering.",
      "The worker pool is the unifying pattern: a bounded task channel, a fixed worker count, a cancellation context stopping distribution and work, and error collection as first-error-cancels-rest or all-errors reporting. The concurrency bound protects downstream resources—database, external API—from self-flooding, and task-channel backpressure stops the producer when full. The errgroup package in golang.org/x/sync wraps this pattern ready-made with cancellation on first error and is a near-standard dependency in production Go projects; understanding its manual construction first makes using it conscious, not magical.",
    ],
    sections: [
      {
        title: {
          ar: "سياق بمهلة ينتشر ويوقف العمل مبكرًا",
          en: "A timeout context propagating and stopping work early",
        },
        paragraphs: {
          ar: [
            "عملية تحاكي استدعاءً بطيئًا بمراحل، تختار كل مرحلة بين تقدمها وإلغاء السياق، فتتوقف عند المهلة وترجع خطأها مغلفًا. لاحظ `defer cancel()` فور الإنشاء، وتمرير السياق أول وسيط، وفحص نوع الخطأ بـ`errors.Is` عند المستدعي ليعرف أن السبب مهلة لا فشل عملية.",
            "عملية لا تفحص السياق إلا عند بدايتها لا تحترم الإلغاء فعليًا؛ الفحص يجب أن يكون داخل الحلقة الطويلة أو في `select` أثناء الانتظار، حيث يمر الزمن فعلًا.",
          ],
          en: [
            "An operation simulating a slow staged call selects each stage between progress and context cancellation, stopping at the deadline and returning its error wrapped. Note defer cancel() right after creation, context passed first, and the caller checking the error kind with errors.Is to know the cause was deadline, not operation failure.",
            "An operation checking context only at its start does not truly respect cancellation; the check belongs inside the long loop or in select while waiting, where time actually passes.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"context"
	"errors"
	"fmt"
	"time"
)

func slowStages(ctx context.Context, stages int) error {
	for i := 1; i <= stages; i++ {
		select {
		case <-ctx.Done():
			return fmt.Errorf("stage %d: %w", i, ctx.Err())
		case <-time.After(30 * time.Millisecond):
			fmt.Println("finished stage", i)
		}
	}
	return nil
}

func main() {
	ctx, cancel := context.WithTimeout(context.Background(), 75*time.Millisecond)
	defer cancel()
	err := slowStages(ctx, 5)
	if errors.Is(err, context.DeadlineExceeded) {
		fmt.Println("stopped by deadline:", err)
	} else {
		fmt.Println("result err:", err)
	}
}`,
          explanation: {
            ar: "مرحلتان تنتهيان ثم تقطع المهلة الثالثة، والخطأ المغلف يحتفظ بهوية انتهاء المهلة للفحص.",
            en: "Two stages finish, then the deadline cuts the third, and the wrapped error preserves deadline identity for checking.",
          },
          expectedOutput:
            "finished stage 1; finished stage 2; stopped by deadline: stage 3: context deadline exceeded.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: استدعِ `cancel` دائمًا ولو نجح العمل",
            en: "Note: always call cancel even when work succeeds",
          },
          body: {
            ar: "دالة الإلغاء تحرر مؤقت السياق وموارده؛ `defer cancel()` فور الإنشاء عادة إلزامية يحذّر `go vet` من إهمالها، ولا ضرر من استدعائها بعد نجاح كامل.",
            en: "The cancel function releases the context timer and resources; defer cancel() right after creation is a mandatory habit go vet warns about neglecting, harmless after full success.",
          },
        },
      },
      {
        title: {
          ar: "حالة مشتركة بقفل وانتظار مجموعة بأمان",
          en: "Shared state with a lock and safe group waiting",
        },
        paragraphs: {
          ar: [
            "عدّاد آمن تزامنيًا بقفل يحمي الزيادة والقراءة، وعمال متوازون يزيدونه وينتظرهم `WaitGroup`. بلا قفل تضيع زيادات بسباق قراءة وتعديل وكتابة، ويكشف كاشف السباق ذلك فورًا. لاحظ أن القفل داخل التركيب لا يُنسخ، وأن الدوال على مؤشر حتى تشارك الحالة والقفل نفسهما.",
            "احتجز القفل أقصر مدة ممكنة: انسخ ما تحتاجه داخل القفل ثم اعمل خارجه. قفل محتجَز أثناء استدعاء شبكة أو دالة خارجية يجمّد كل المتنافسين ويدعو لجمود متبادل.",
          ],
          en: [
            "A concurrency-safe counter with a lock guarding increment and read, and parallel workers incrementing it awaited by WaitGroup. Without the lock, increments are lost to read-modify-write races, and the race detector catches it at once. Note the lock inside the struct is never copied, and methods are on pointer so state and lock are shared.",
            "Hold the lock as briefly as possible: copy what you need inside the lock, then work outside it. A lock held during a network call or external function freezes all contenders and invites mutual deadlock.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"fmt"
	"sync"
)

type SafeCounter struct {
	mu sync.Mutex
	n  int
}

func (c *SafeCounter) Inc() {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.n++
}

func (c *SafeCounter) Value() int {
	c.mu.Lock()
	defer c.mu.Unlock()
	return c.n
}

func main() {
	counter := &SafeCounter{}
	var wg sync.WaitGroup
	for w := 0; w < 5; w++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for i := 0; i < 200; i++ {
				counter.Inc()
			}
		}()
	}
	wg.Wait()
	fmt.Println("total increments:", counter.Value())
}`,
          explanation: {
            ar: "خمسة عمال في مئتي زيادة لكل منهم يعطون ألفًا كاملة بلا فقدان، لأن القفل سرّع كل زيادة والانتظار جمع الجميع.",
            en: "Five workers at two hundred increments each yield a full thousand with no loss, because the lock serialized each increment and waiting gathered everyone.",
          },
          expectedOutput: "total increments: 1000.",
        },
        table: {
          title: {
            ar: "جدول قرار: أداة التزامن لكل موقف",
            en: "Decision table: the concurrency tool for each situation",
          },
          headers: {
            ar: ["الموقف", "الأداة", "لماذا", "احذر"],
            en: ["Situation", "Tool", "Why", "Watch out"],
          },
          rows: [
            {
              cellsAr: [
                "إلغاء ومهلة طلب",
                "`context` أول وسيط",
                "ينتشر لكل التابعين",
                "لا تخزنه في تركيب",
              ],
              cellsEn: [
                "Request cancellation and deadline",
                "context as first argument",
                "Propagates to all subordinates",
                "Never store it in a struct",
              ],
            },
            {
              cellsAr: [
                "انتظار مجموعة عمال",
                "`WaitGroup`",
                "عدّاد انتهاء بسيط",
                "`Add` قبل الإطلاق حتمًا",
              ],
              cellsEn: [
                "Waiting for a worker group",
                "WaitGroup",
                "Simple completion counter",
                "Add strictly before launching",
              ],
            },
            {
              cellsAr: [
                "حالة مشتركة صغيرة",
                "`Mutex` قصير",
                "حماية مباشرة بلا قنوات",
                "لا كود خارجي أثناء الاحتجاز",
              ],
              cellsEn: [
                "Small shared state",
                "Brief Mutex",
                "Direct guarding without channels",
                "No external code while holding",
              ],
            },
            {
              cellsAr: [
                "نقل مهام وملكية",
                "قناة محدودة",
                "ضغط خلفي طبيعي",
                "ملكية إغلاق واحدة واضحة",
              ],
              cellsEn: [
                "Transferring tasks and ownership",
                "Bounded channel",
                "Natural backpressure",
                "One clear close ownership",
              ],
            },
            {
              cellsAr: [
                "تهيئة مرة واحدة",
                "`sync.Once`",
                "آمنة تزامنيًا بلا سباق",
                "فشل التهيئة لا يُعاد تلقائيًا",
              ],
              cellsEn: [
                "One-time initialization",
                "sync.Once",
                "Concurrency-safe, no race",
                "Initialization failure does not auto-retry",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تنسخ قفلًا بعد استخدامه",
            en: "Warning: never copy a lock after use",
          },
          body: {
            ar: "نسخ تركيب يحوي `Mutex` ينسخ حالة القفل فينهار الضمان بصمت؛ مرّر مؤشرًا دائمًا، ودع `go vet` يصطاد النسخ في فحصه المعروف.",
            en: "Copying a struct containing a Mutex copies lock state silently breaking the guarantee; always pass a pointer, and let go vet catch copies in its known check.",
          },
        },
      },
      {
        title: {
          ar: "تجميعة عمال محدودة بإلغاء وجمع أخطاء",
          en: "A bounded worker pool with cancellation and error collection",
        },
        paragraphs: {
          ar: [
            "تجميعة بثلاثة عمال تعالج مهام معرّفات، كل مهمة تحترم سياق الإلغاء، والأخطاء تُجمع في قناة مخزنة بسعة المهام حتى لا يحجب عامل على إرسال خطأ. المنتج يوقف التوزيع عند الإلغاء أيضًا. هذا هيكل معالجات خلفية حقيقية: حد تزامن، وإلغاء شامل، وتقرير أخطاء كامل لا أول خطأ صامت.",
            "اختر سياسة أخطاء بوعي: أول خطأ يلغي الباقي يناسب عمليات مترابطة، وجمع الكل يناسب معالجة مستقلة تريد تقريرًا شاملًا. السياسة قرار منتج يُوثق، لا تفصيل تنفيذي يُكتشف عند أول حادث.",
          ],
          en: [
            "A three-worker pool processes ID tasks, each respecting cancellation context, errors collected in a channel buffered to task count so no worker blocks sending an error. The producer also stops distributing on cancellation. This is the skeleton of real background processors: concurrency bound, total cancellation, and full error reporting, not a silent first error.",
            "Choose an error policy consciously: first-error-cancels-rest suits interdependent operations; collect-all suits independent processing wanting a full report. The policy is a product decision to document, not an implementation detail discovered at the first incident.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"context"
	"errors"
	"fmt"
	"sync"
)

func process(ctx context.Context, id int) error {
	select {
	case <-ctx.Done():
		return ctx.Err()
	default:
	}
	if id%4 == 0 {
		return fmt.Errorf("task %d: %w", id, errors.New("invalid payload"))
	}
	return nil
}

func main() {
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()
	const workers = 3
	tasks := make(chan int)
	errs := make(chan error, 12)
	var wg sync.WaitGroup
	for w := 0; w < workers; w++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for id := range tasks {
				if err := process(ctx, id); err != nil {
					errs <- err
				}
			}
		}()
	}
	for id := 1; id <= 12; id++ {
		tasks <- id
	}
	close(tasks)
	wg.Wait()
	close(errs)
	failed := 0
	for err := range errs {
		fmt.Println("error:", err)
		failed++
	}
	fmt.Printf("done: %d succeeded, %d failed\\n", 12-failed, failed)
}`,
          explanation: {
            ar: "اثنتا عشرة مهمة على ثلاثة عمال، وثلاث منها فاسدة المضمون، والأخطاء جُمعت كلها دون حجب أي عامل.",
            en: "Twelve tasks over three workers, three with invalid payload, all errors collected without blocking any worker.",
          },
          expectedOutput:
            "Three error lines for tasks 4, 8, 12 in any order; done: 9 succeeded, 3 failed.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: `errgroup` يغلف النمط جاهزًا في الإنتاج",
            en: "Tip: errgroup wraps this pattern ready-made in production",
          },
          body: {
            ar: "حزمة `golang.org/x/sync/errgroup` تعطي حد تزامن وإلغاء عند أول خطأ وانتظارًا مجمعًا؛ استخدمها بعد فهم بنائها اليدوي حتى تختار سياستها بوعي.",
            en: "The golang.org/x/sync/errgroup package gives a concurrency bound, cancellation on first error, and grouped waiting; use it after understanding its manual construction so you choose its policy consciously.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: سياق مخزن في تركيب أو `nil` ممرر لدالة",
          en: "Trap: context stored in a struct or nil passed to a function",
        },
        body: {
          ar: "السياق عمره عمر الطلب؛ تخزينه يمدّه خطأً و`nil` ينهار عند أول فحص. مرّره أول وسيط دائمًا، و`context.Background()` عند غياب سياق أب.",
          en: "A context's lifetime is the request's; storing it wrongly extends it and nil crashes at first check. Always pass it first, with context.Background() when no parent exists.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: إضافة `WaitGroup` بعد بدء الانتظار أو داخل العامل",
          en: "Trap: WaitGroup Add after waiting begins or inside the worker",
        },
        body: {
          ar: "سباق عدّاد قد يجعل `Wait` يرجع قبل انتهاء عمل لم يُحسب. `Add` في المنسق قبل إطلاق كل عامل حتمًا، و`Done` مؤجلًا داخل العامل.",
          en: "A counter race can make Wait return before uncounted work finishes. Add in the coordinator strictly before launching each worker, Done deferred inside the worker.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: قيم سياق تحمل أسرارًا تُسجل أو تتسرب",
          en: "Security trap: context values carrying secrets that get logged or leak",
        },
        body: {
          ar: "سياق ينتشر لكل الطبقات؛ وضع رمز مصادقة خام فيه يعرضه لسجلات وأخطاء بعيدة. احمل معرّف هوية لا سرًا، وعالج الأسرار بحدود ضيقة صريحة.",
          en: "Context propagates to every layer; putting a raw auth token in it exposes it to distant logs and errors. Carry an identity ID, not a secret, and handle secrets within narrow explicit boundaries.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: عملية تحترم إلغاءً صريحًا ومهلة",
          en: "Exercise 1: an operation respecting explicit cancel and deadline",
        },
        prompt: {
          ar: "اكتب عملية مراحل تستقبل سياقًا وتتوقف عند إلغائه، وشغّلها مرة بمهلة كافية تنجح، ومرة بإلغاء صريح بعد مرحلة، وفرّق في الخرج بين النجاح والإلغاء وانتهاء المهلة.",
          en: "Write a staged operation taking a context and stopping on its cancellation; run it once with sufficient deadline succeeding, once with explicit cancel after a stage, distinguishing success, cancellation, and deadline in output.",
        },
        requirements: {
          ar: [
            "فحص السياق داخل حلقة المراحل بـ`select` لا عند البداية فقط.",
            "`defer cancel()` في كل إنشاء سياق مهلة أو إلغاء.",
            "تمييز `context.Canceled` عن `DeadlineExceeded` بـ`errors.Is`.",
          ],
          en: [
            "Context checked inside the stage loop via select, not only at the start.",
            "defer cancel() on every timeout or cancel context creation.",
            "Distinguish context.Canceled from DeadlineExceeded via errors.Is.",
          ],
        },
        hint: {
          ar: "إلغاء صريح من `goroutine` مؤجلة قليلًا يحاكي مستخدمًا يلغي طلبه أثناء العمل.",
          en: "Explicit cancel from a slightly delayed goroutine simulates a user cancelling mid-work.",
        },
        solution: {
          language: "go",
          code: `package main

import (
	"context"
	"errors"
	"fmt"
	"time"
)

func stages(ctx context.Context, n int) error {
	for i := 1; i <= n; i++ {
		select {
		case <-ctx.Done():
			return fmt.Errorf("stage %d: %w", i, ctx.Err())
		case <-time.After(20 * time.Millisecond):
			fmt.Println("stage done:", i)
		}
	}
	return nil
}

func report(label string, err error) {
	switch {
	case err == nil:
		fmt.Println(label, "succeeded")
	case errors.Is(err, context.Canceled):
		fmt.Println(label, "cancelled:", err)
	case errors.Is(err, context.DeadlineExceeded):
		fmt.Println(label, "deadline:", err)
	default:
		fmt.Println(label, "failed:", err)
	}
}

func main() {
	ctx, cancel := context.WithTimeout(context.Background(), time.Second)
	defer cancel()
	report("generous", stages(ctx, 3))

	ctx2, cancel2 := context.WithCancel(context.Background())
	defer cancel2()
	go func() {
		time.Sleep(50 * time.Millisecond)
		cancel2()
	}()
	report("explicit", stages(ctx2, 10))
}`,
          explanation: {
            ar: "مهلة سخية أكملت المراحل، وإلغاء صريح قطع العمل بعد مرحلتين، والتمييز بين الحالات بـ`errors.Is` واضح.",
            en: "A generous deadline completed stages, explicit cancel cut work after two stages, and case distinction via errors.Is is clear.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تجميعة عمال بحد وإلغاء عند أول خطأ",
          en: "Exercise 2: a bounded pool cancelling on first error",
        },
        prompt: {
          ar: "ابنِ تجميعة بعمال محدودين تعالج مهام، أول خطأ فيها يلغي السياق فيتوقف التوزيع والعمل المتبقي، واطبع كم مهمة نجحت قبل الإلغاء مع الخطأ المسبب.",
          en: "Build a bounded worker pool processing tasks where the first error cancels the context stopping distribution and remaining work; print how many tasks succeeded before cancellation with the causing error.",
        },
        requirements: {
          ar: [
            "سياق قابل للإلغاء يصله أول خطأ عبر دالة إلغاء مشتركة آمنة.",
            "منتج يتوقف عن التوزيع عند إلغاء السياق بـ`select`.",
            "عدّاد نجاح آمن تزامنيًا بقفل أو قناة نتائج.",
          ],
          en: [
            "A cancellable context reached by the first error via a shared safe cancel function.",
            "Producer stops distributing on context cancellation via select.",
            "Concurrency-safe success counter via lock or results channel.",
          ],
        },
        hint: {
          ar: "استدعاء `cancel` آمن من `goroutines` متعددة ومتكررًا؛ أول خطأ يستدعيه والباقي يرى السياق ملغيًا.",
          en: "Calling cancel is safe from multiple goroutines repeatedly; the first error calls it and the rest see a cancelled context.",
        },
        solution: {
          language: "go",
          code: `package main

import (
	"context"
	"fmt"
	"sync"
)

func main() {
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()
	tasks := make(chan int)
	var wg sync.WaitGroup
	var mu sync.Mutex
	succeeded := 0
	var firstErr error
	for w := 0; w < 3; w++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for id := range tasks {
				if ctx.Err() != nil {
					return
				}
				if id == 5 {
					mu.Lock()
					if firstErr == nil {
						firstErr = fmt.Errorf("task %d failed", id)
					}
					mu.Unlock()
					cancel()
					return
				}
				mu.Lock()
				succeeded++
				mu.Unlock()
			}
		}()
	}
	go func() {
		defer close(tasks)
		for id := 1; id <= 20; id++ {
			select {
			case <-ctx.Done():
				return
			case tasks <- id:
			}
		}
	}()
	wg.Wait()
	fmt.Println("first error:", firstErr)
	fmt.Println("succeeded before cancel:", succeeded)
}`,
          explanation: {
            ar: "مهمة فاشلة ألغت السياق فتوقف التوزيع والعمال، وعدد النجاحات قبل الإلغاء محدود وغير كامل كما هو مقصود.",
            en: "A failing task cancelled the context stopping distribution and workers; successes before cancellation are bounded and incomplete as intended.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`context` عقد إلغاء ومهلة ينتشر أول وسيط، و`cancel` مؤجل دائمًا.",
      "احترام الإلغاء فحص داخل الحلقة والانتظار، لا عند البداية فقط.",
      "`WaitGroup` إضافة قبل الإطلاق، و`Mutex` قصير الاحتجاز بلا نسخ.",
      "قناة لنقل ملكية ومهام، وقفل لحماية حالة مشتركة صغيرة.",
      "تجميعة عمال محدودة بسياسة أخطاء موثقة هي نمط الإنتاج الجامع.",
    ],
    takeawaysEn: [
      "context is the cancellation and deadline contract propagating first; cancel always deferred.",
      "Respecting cancellation means checking inside loops and waits, not only at the start.",
      "WaitGroup Add before launching; Mutex briefly held and never copied.",
      "Channel for transferring ownership and tasks; lock for guarding small shared state.",
      "A bounded worker pool with a documented error policy is the unifying production pattern.",
    ],
    glossary: [
      {
        term: "Context",
        definition: {
          ar: "عقد إلغاء ومهلة وقيم طلب ينتشر أول وسيط عبر طبقات الاستدعاء.",
          en: "The cancellation, deadline, and request-value contract propagating first through call layers.",
        },
      },
      {
        term: "WaitGroup",
        definition: {
          ar: "عدّاد انتظار مجموعة أعمال: إضافة قبل الإطلاق وانتظار عند المنسق.",
          en: "A group-work wait counter: Add before launching, Wait at the coordinator.",
        },
      },
      {
        term: "Mutex",
        definition: {
          ar: "قفل حصري يحمي حالة مشتركة، يُحتجز قصيرًا ولا يُنسخ بعد الاستخدام.",
          en: "An exclusive lock guarding shared state, held briefly and never copied after use.",
        },
      },
      {
        term: "Worker Pool",
        definition: {
          ar: "عمال ثابتون محدودو التزامن يعالجون مهام من قناة بضغط خلفي وإلغاء.",
          en: "Fixed bounded-concurrency workers processing tasks from a channel with backpressure and cancellation.",
        },
      },
      {
        term: "Errgroup",
        definition: {
          ar: "حزمة شبه قياسية تغلف تجميعة عمال بإلغاء عند أول خطأ وانتظار مجمع.",
          en: "A near-standard package wrapping a worker pool with first-error cancellation and grouped waiting.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// go-context-sync-patterns-demo.go
// التشغيل: go run demo.go
package main

import (
	"context"
	"fmt"
	"sync"
)

func main() {
	ctx, cancel := context.WithCancel(context.Background())
	var wg sync.WaitGroup
	wg.Add(1)
	go func() {
		defer wg.Done()
		<-ctx.Done() // انتظار الإلغاء بأمان
		fmt.Println("worker stopped:", ctx.Err())
	}()
	cancel() // إلغاء صريح من المالك
	wg.Wait()

	var mu sync.Mutex
	counter := 0
	for i := 0; i < 1000; i++ {
		mu.Lock()
		counter++
		mu.Unlock()
	}
	fmt.Println("counter:", counter)
}

// المخرج المتوقع:
// worker stopped: context canceled
// counter: 1000`,
    quiz: [
      {
        questionAr:
          "طلب ويب أُلغي من العميل لكن استعلامات قاعدة البيانات التابعة تستمر حتى نهايتها مهددة الموارد. ما الناقص؟",
        questionEn:
          "A web request was cancelled by the client but subordinate database queries run to completion wasting resources. What is missing?",
        optionsAr: [
          "زيادة مهلة قاعدة البيانات حتى تنتهي الاستعلامات براحة",
          "نشر `context` الطلب أول وسيط لكل عملية تابعة واحترام إلغائه داخلها",
          "إطلاق الاستعلامات في `goroutines` بلا انتظار",
          "تخزين سياق الطلب في تركيب خدمة عام",
        ],
        optionsEn: [
          "Increasing the database timeout so queries finish comfortably",
          "Propagating the request context first to every subordinate operation and respecting its cancellation inside them",
          "Launching queries in goroutines without waiting",
          "Storing the request context in a global service struct",
        ],
        answer: 1,
        explanationAr:
          "الإلغاء لا ينتشر سحريًا؛ السياق يجب أن يصل لكل عملية تابعة وتفحصه أثناء عملها وانتظارها.",
        explanationEn:
          "Cancellation does not propagate magically; context must reach every subordinate operation and be checked during its work and waiting.",
      },
      {
        questionAr:
          "منسق يضيف إلى `WaitGroup` داخل كل عامل بعد إطلاقه، فيرجع الانتظار أحيانًا قبل انتهاء العمل. ما القاعدة المنتهكة؟",
        questionEn:
          "A coordinator Adds to the WaitGroup inside each worker after launching it, so waiting sometimes returns before work finishes. What rule is broken?",
        optionsAr: [
          "يجب أن يكون عدد العمال مساويًا لعدد المعالجات",
          "`Wait` يُستدعى قبل `Add` دائمًا لتهيئة العدّاد",
          "كل عامل يحتاج `WaitGroup` خاصًا به",
          "`Add` في المنسق قبل إطلاق العامل حتمًا، و`Done` مؤجلًا داخل العامل",
        ],
        optionsEn: [
          "Worker count must equal CPU count",
          "Wait is always called before Add to initialize the counter",
          "Each worker needs its own WaitGroup",
          "Add in the coordinator strictly before launching the worker; Done deferred inside the worker",
        ],
        answer: 3,
        explanationAr:
          "إضافة متأخرة سباق مع انتظار قد يرى صفرًا فيرجع؛ الحساب قبل الإطلاق يجعل العدّاد صحيحًا دائمًا.",
        explanationEn:
          "Late Add races with Wait possibly seeing zero and returning; counting before launching keeps the counter always correct.",
      },
      {
        questionAr:
          "معالج خلفي يطلق تزامنًا بلا حد على واجهة خارجية فيحظرها ويُحظر منها. ما التصميم الصحيح؟",
        questionEn:
          "A background processor launches unbounded concurrency against an external API, flooding it and getting blocked. Correct design?",
        optionsAr: [
          "تجميعة عمال محدودة بقناة مهام وضغط خلفي وسياق إلغاء وسياسة أخطاء موثقة",
          "إعادة محاولة فورية بلا حد عند كل رفض من الواجهة",
          "سعة قناة ضخمة تستوعب كل المهام دفعة واحدة",
          "إطلاق كل مهمة في عملية نظام منفصلة",
        ],
        optionsEn: [
          "A bounded worker pool with task channel, backpressure, cancellation context, and documented error policy",
          "Immediate unbounded retry on every API rejection",
          "Huge channel capacity holding all tasks at once",
          "Launching each task in a separate OS process",
        ],
        answer: 0,
        explanationAr:
          "حد التزامن يحمي التابع والذات معًا، والضغط الخلفي يحوّل الفائض إلى انتظار آمن لا إغراق.",
        explanationEn:
          "A concurrency bound protects downstream and self together; backpressure turns excess into safe waiting, not flooding.",
      },
      {
        questionAr:
          "قفل يُحتجز أثناء استدعاء شبكة بطيء فيتجمّد كل متنافس عليه ثواني. ما الإصلاح؟",
        questionEn:
          "A lock is held during a slow network call, freezing every contender for seconds. What is the fix?",
        optionsAr: [
          "استخدم قفلًا ثانيًا حول الاستدعاء نفسه",
          "زد عدد العمال المتنافسين على القفل",
          "انسخ الحالة اللازمة داخل القفل، حرّره، ثم نفّذ الاستدعاء خارجه",
          "اجعل القفل عامًا على مستوى الحزمة",
        ],
        optionsEn: [
          "Use a second lock around the call itself",
          "Increase workers contending on the lock",
          "Copy needed state inside the lock, release it, then perform the call outside",
          "Make the lock package-level global",
        ],
        answer: 2,
        explanationAr:
          "احتجاز قصير قاعدة القفل؛ العمل البطيء والخارجي خارج الاحتجاز دائمًا حتى لا يتسلسل النظام كله خلفه.",
        explanationEn:
          "Brief holding is the lock rule; slow external work always outside the hold so the whole system does not serialize behind it.",
      },
    ],
  },
  {
    slug: "go-unit-2-project",
    titleAr:
      "مشروع الوحدة الثانية: فاحص موارد متزامن بواجهات وأخطاء مغلفة وسياق إلغاء وتجميعة عمال",
    titleEn:
      "Unit 2 project: a concurrent resource checker with interfaces, wrapped errors, cancellation context, and a worker pool",
    summaryAr:
      "مشروع الوحدة يبني فاحص موارد متزامنًا: قائمة موارد تُفحص بعمال محدودين عبر واجهة فحص صغيرة، ونتائج تحمل قيمة وخطأ مغلفًا بسلسلة أسباب، وسياق مهلة شامل يوقف الفحص كله، وتقرير مرتب حتميًا رغم التوازي. ستجمع التراكيب والمؤشرات، والواجهات الضمنية، والأخطاء، والعموميات عند الحاجة، والتزامن والقنوات، والسياق وتجميعة العمال، في أداة واحدة بمعايير قبول قابلة للقياس تشمل إلغاءً ومهلة وسباقًا نظيفًا تحت كاشف السباق.",
    summaryEn:
      "The unit project builds a concurrent resource checker: a resource list checked by bounded workers through a small checker interface, results carrying value and wrapped error with a cause chain, a global deadline context stopping the whole check, and a deterministically ordered report despite parallelism. You combine structs and pointers, implicit interfaces, errors, generics where needed, concurrency and channels, and context with a worker pool, in one tool with measurable acceptance criteria including cancellation, deadline, and clean running under the race detector.",
    duration: "105 دقيقة",
    source: "https://go.dev/doc/effective_go#concurrency",
    prerequisitesAr: [
      "دروس الوحدة الستة: تراكيب وواجهات وأخطاء وعموميات وتزامن وسياق.",
      "مشروع الوحدة الأولى: محلل بمعايير قبول وتقرير حتمي.",
      "قدرة على تشغيل `go test -race` أو `go run -race` وقراءة تقرير سباق.",
    ],
    prerequisitesEn: [
      "The unit's six lessons: structs, interfaces, errors, generics, concurrency, and context.",
      "The unit 1 project: an analyzer with acceptance criteria and deterministic report.",
      "Ability to run go test -race or go run -race and read a race report.",
    ],
    objectivesAr: [
      "تصميم واجهة فحص صغيرة عند المستهلك تقبل منفذين حقيقيين ووهميين.",
      "فحص موارد بتجميعة عمال محدودة وسياق مهلة شامل وإلغاء نظيف.",
      "تغليف أخطاء كل مورد بسلسلة أسباب قابلة لفحص `errors.Is` و`As`.",
      "تقرير حتمي مرتب رغم ترتيب إكمال متوازٍ غير مضمون.",
      "تسليم بمعايير قبول تشمل سباقًا نظيفًا ومهلة وإلغاءً موثقة بالخرج.",
    ],
    objectivesEn: [
      "Design a small consumer-side checker interface accepting real and fake implementations.",
      "Check resources with a bounded worker pool, global deadline context, and clean cancellation.",
      "Wrap each resource's error with a cause chain checkable via errors.Is and As.",
      "A deterministic ordered report despite unguaranteed parallel completion order.",
      "Deliver against acceptance criteria including race-clean, deadline, and cancellation documented by output.",
    ],
    explanationAr: [
      "الأداة تفحص موارد مسماة — خدمات أو ملفات أو نقاط نهاية وهمية في التمرين وحقيقية في الامتداد — عبر واجهة `Checker` بدالة واحدة تستقبل سياقًا واسم مورد وترجع نتيجة وخطأ. واجهة عند المستهلك صغيرة تعني منفذًا وهميًا للاختبار ومنفذ `HTTP` حقيقيًا لاحقًا دون تغيير التجميعة. كل نتيجة تحمل اسم المورد وحالته وخطأه المغلف باسم المورد وسبب جذري، فيقرأ التقرير كقصة كاملة لا رسائل مبعثرة.",
      "التجميعة محدودة العمال بقناة مهام، وسياق بمهلة شاملة يصل لكل فحص فيتوقف الكل عند انتهائها، ونتائج تُجمع ثم تُرتب بالاسم قبل الطباعة فتثبت الحتمية. سياسة الأخطاء جمع الكل: مورد فاشل لا يلغي فحص الباقين، لأن تقرير صحة شاملًا هو المنتج؛ لكن انتهاء المهلة الشاملة يوقف ما لم يبدأ. هذا التمييز بين فشل عنصر ومهلة كلية قرار منتج موثق في معايير القبول.",
      "معايير القبول: (1) ستة موارد معروفة الحالات تنتج تقريرًا مطابقًا مرتبًا بالاسم. (2) مورد بطيء يتجاوز مهلته الفردية يُبلَّغ منتهيًا دون تأخير الكل فوق المهلة الشاملة. (3) إلغاء صريح يوقف الفحص ويرجع بسرعة بلا تسريب عمال. (4) تشغيل تحت كاشف السباق نظيف تمامًا. (5) خطأ مورد مغلف يفحصه `errors.Is` لسبب جذري معروف. مشروع تزامن بلا معيار سباق وإلغاء ادعاء لا إنجاز.",
      "امتدادات بعد القبول: فاحص `HTTP` حقيقي بمهلات عميل صريحة، وإعادة محاولة بتراجع أسي للمؤقت فقط، وخرج `JSON`، وحد تزامن لكل مضيف. لا تبدأ امتدادًا قبل اجتياز السباق والإلغاء؛ تزامن يبدو يعمل ويسرب أو يتسابق أسوأ من تزامن أقل طموحًا صحيح.",
    ],
    explanationEn: [
      "The tool checks named resources—services, files, or fake endpoints in the exercise and real ones in extension—through a Checker interface with one method taking context and resource name, returning result and error. A small consumer-side interface means a fake implementation for tests and a real HTTP implementation later without changing the pool. Each result carries the resource name, status, and error wrapped with resource name and root cause, so the report reads as a complete story, not scattered messages.",
      "The pool is worker-bounded with a task channel, a global-deadline context reaching every check so all stop when it expires, and results collected then sorted by name before printing for determinism. Error policy is collect-all: one failed resource does not cancel checking the rest, because a complete health report is the product; but global deadline expiry stops what has not started. This distinction between item failure and total deadline is a documented product decision in the acceptance criteria.",
      "Acceptance criteria: (1) six resources of known states produce a matching name-sorted report. (2) A slow resource exceeding its individual deadline is reported expired without delaying all beyond the global deadline. (3) Explicit cancellation stops checking and returns quickly with no worker leak. (4) Running under the race detector is completely clean. (5) A wrapped resource error is checkable via errors.Is for a known root cause. A concurrency project without race and cancellation criteria is a claim, not an achievement.",
      "Extensions after acceptance: a real HTTP checker with explicit client timeouts, exponential-backoff retry for transient failures only, JSON output, and per-host concurrency bounds. Start no extension before passing race and cancellation; concurrency that seems to work while leaking or racing is worse than less ambitious correct concurrency.",
    ],
    sections: [
      {
        title: {
          ar: "واجهة فحص صغيرة ومنفذ وهمي قابل للاختبار",
          en: "A small checker interface and a testable fake implementation",
        },
        paragraphs: {
          ar: [
            "الواجهة عند المستهلك بدالة واحدة، والمنفذ الوهمي يقرأ حالات معروفة من خريطة فيحاكي نجاحًا وفشلًا وبطئًا دون شبكة. اختبار التجميعة بهذا الوهمي حتمي وسريع، واستبداله بفاحص `HTTP` حقيقي لاحقًا لا يلمس منطق العمال أو التقرير. هذا هو مكسب الواجهات الضمنية الصغيرة عمليًا.",
            "المنفذ الوهمي يحترم السياق أثناء نومه المحاكي بـ`select`، وإلا اختبرت إلغاءً لا يحدث في الحقيقي. الوهمي الصادق يحاكي العقد كاملًا بما فيه الإلغاء والأخطاء، لا النجاح فقط.",
          ],
          en: [
            "The consumer-side interface has one method, and the fake implementation reads known states from a map simulating success, failure, and slowness without network. Testing the pool with this fake is deterministic and fast, and replacing it with a real HTTP checker later touches neither worker logic nor report. This is the practical payoff of small implicit interfaces.",
            "The fake respects context during its simulated sleep via select, or you would test cancellation that never happens in the real one. An honest fake simulates the full contract including cancellation and errors, not only success.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"context"
	"errors"
	"fmt"
	"time"
)

type Checker interface {
	Check(ctx context.Context, resource string) error
}

var ErrUnhealthy = errors.New("unhealthy")

type FakeChecker struct {
	Delays map[string]time.Duration
	Down   map[string]bool
}

func (f FakeChecker) Check(ctx context.Context, resource string) error {
	delay := f.Delays[resource]
	select {
	case <-ctx.Done():
		return ctx.Err()
	case <-time.After(delay):
	}
	if f.Down[resource] {
		return fmt.Errorf("%s: %w", resource, ErrUnhealthy)
	}
	return nil
}

func main() {
	checker := FakeChecker{
		Delays: map[string]time.Duration{"api": 10 * time.Millisecond, "db": 20 * time.Millisecond},
		Down:   map[string]bool{"db": true},
	}
	for _, r := range []string{"api", "db"} {
		err := checker.Check(context.Background(), r)
		fmt.Printf("%s err=%v unhealthy=%v\\n", r, err, errors.Is(err, ErrUnhealthy))
	}
}`,
          explanation: {
            ar: "واجهة بدالة واحدة ومنفذ وهمي يحاكي بطئًا وفشلًا وإلغاءً، وخطأ مغلف يفحصه `errors.Is` لسببه الجذري.",
            en: "A one-method interface and fake simulating slowness, failure, and cancellation; the wrapped error is checkable via errors.Is for its root cause.",
          },
          expectedOutput:
            "api err=<nil> unhealthy=false; db err=db: unhealthy unhealthy=true.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الوهمي الصادق يحاكي العقد كاملًا",
            en: "Note: an honest fake simulates the full contract",
          },
          body: {
            ar: "وهمي ينجح دائمًا ولا يحترم إلغاءً يختبر وهمًا لا نظامًا؛ حاكِ الفشل والبطء والإلغاء كما يفعل الحقيقي، وإلا اكتشفت الفروق في الإنتاج.",
            en: "A fake always succeeding and ignoring cancellation tests a fantasy, not a system; simulate failure, slowness, and cancellation as the real one does, or discover differences in production.",
          },
        },
      },
      {
        title: {
          ar: "تجميعة فحص محدودة بمهلة شاملة وتقرير مرتب",
          en: "A bounded checking pool with global deadline and sorted report",
        },
        paragraphs: {
          ar: [
            "التجميعة توزع الموارد على عمال محدودين، وكل فحص يستلم سياق المهلة الشاملة، والنتائج قناة مخزنة بعدد الموارد فلا يحجب عامل، ثم ترتيب بالاسم قبل الطباعة. فشل مورد لا يلغي الباقين، والمهلة الشاملة وحدها توقف الكل — سياسة موثقة في الكود والتقرير معًا.",
            "عدد العمال قرار موارد: قليل يبطئ التقرير، وكثير يغرق الموارد المفحوصة نفسها فيبدو الفاحص هجومًا. ابدأ بعدد صغير محسوب وقس، لا بعدد الموارد كلها دفعة واحدة.",
          ],
          en: [
            "The pool distributes resources over bounded workers, each check receives the global-deadline context, results go to a channel buffered by resource count so no worker blocks, then sorting by name before printing. One resource's failure does not cancel the rest; only the global deadline stops all—a policy documented in code and report alike.",
            "Worker count is a resource decision: too few slows the report, too many floods the checked resources themselves so the checker looks like an attack. Start with a small calculated number and measure, not all resources at once.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"context"
	"errors"
	"fmt"
	"slices"
	"sync"
	"time"
)

// من المثال السابق في الدرس نفسه، مكررة هنا ليُنسخ المثال ويُشغَّل وحده
type Checker interface {
	Check(ctx context.Context, resource string) error
}

var ErrUnhealthy = errors.New("unhealthy")

type FakeChecker struct {
	Delays map[string]time.Duration
	Down   map[string]bool
}

func (f FakeChecker) Check(ctx context.Context, resource string) error {
	select {
	case <-ctx.Done():
		return ctx.Err()
	case <-time.After(f.Delays[resource]):
	}
	if f.Down[resource] {
		return fmt.Errorf("%s: %w", resource, ErrUnhealthy)
	}
	return nil
}

type Result struct {
	Resource string
	Err      error
}

func checkAll(ctx context.Context, checker Checker, resources []string, workers int) []Result {
	tasks := make(chan string)
	results := make(chan Result, len(resources))
	var wg sync.WaitGroup
	for w := 0; w < workers; w++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for r := range tasks {
				results <- Result{Resource: r, Err: checker.Check(ctx, r)}
			}
		}()
	}
	go func() {
		defer close(tasks)
		for _, r := range resources {
			select {
			case <-ctx.Done():
				return
			case tasks <- r:
			}
		}
	}()
	wg.Wait()
	close(results)
	out := make([]Result, 0, len(resources))
	for res := range results {
		out = append(out, res)
	}
	slices.SortFunc(out, func(a, b Result) int {
		if a.Resource < b.Resource {
			return -1
		}
		if a.Resource > b.Resource {
			return 1
		}
		return 0
	})
	return out
}

func main() {
	checker := FakeChecker{
		Delays: map[string]time.Duration{
			"api": 10 * time.Millisecond, "cache": 5 * time.Millisecond,
			"db": 20 * time.Millisecond, "queue": 15 * time.Millisecond,
		},
		Down: map[string]bool{"db": true},
	}
	ctx, cancel := context.WithTimeout(context.Background(), time.Second)
	defer cancel()
	for _, res := range checkAll(ctx, checker, []string{"queue", "api", "db", "cache"}, 2) {
		status := "ok"
		if res.Err != nil {
			status = "FAIL: " + res.Err.Error()
		}
		fmt.Printf("%s %s\\n", res.Resource, status)
	}
}`,
          explanation: {
            ar: "عمال محدودون ومهلة شاملة ونتائج مرتبة بالاسم رغم إكمال متوازٍ، مع افتراض واجهة ومنفذ القسم الأول في الحزمة نفسها.",
            en: "Bounded workers, global deadline, and name-sorted results despite parallel completion, assuming section one's interface and fake in the same package.",
          },
          expectedOutput:
            "api ok; cache ok; db FAIL: db: unhealthy; queue ok (alphabetical order).",
        },
        table: {
          title: {
            ar: "جدول قرار: معايير قبول مشروع التزامن",
            en: "Decision table: concurrency project acceptance criteria",
          },
          headers: {
            ar: ["المعيار", "التحقق", "النجاح", "الفشل الشائع"],
            en: ["Criterion", "Verification", "Pass", "Common failure"],
          },
          rows: [
            {
              cellsAr: [
                "تقرير مرتب مطابق",
                "موارد معروفة الحالات",
                "ترتيب اسم ثابت كل تشغيل",
                "ترتيب إكمال متوازٍ في الخرج",
              ],
              cellsEn: [
                "Matching sorted report",
                "Known-state resources",
                "Stable name order every run",
                "Parallel completion order in output",
              ],
            },
            {
              cellsAr: [
                "مهلة شاملة توقف",
                "مورد بطيء جدًا",
                "رجوع عند المهلة لا بعدها بكثير",
                "فحص لا يحترم السياق",
              ],
              cellsEn: [
                "Global deadline stops",
                "Very slow resource",
                "Return at deadline, not long after",
                "Check ignoring context",
              ],
            },
            {
              cellsAr: [
                "إلغاء بلا تسريب",
                "إلغاء صريح وسط الفحص",
                "رجوع سريع وعمال منتهون",
                "عمال محجوبون على قناة نتائج",
              ],
              cellsEn: [
                "Cancellation without leak",
                "Explicit cancel mid-check",
                "Fast return, workers ended",
                "Workers blocked on results channel",
              ],
            },
            {
              cellsAr: [
                "سباق نظيف",
                "تشغيل `-race`",
                "لا تقرير سباق",
                "حالة مشتركة بلا قفل",
              ],
              cellsEn: [
                "Race clean",
                "Run with -race",
                "No race report",
                "Shared state without lock",
              ],
            },
            {
              cellsAr: [
                "خطأ قابل للفحص",
                "`errors.Is` لسبب جذري",
                "يفرّق فشلًا عن مهلة",
                "مقارنة نص رسالة الخطأ",
              ],
              cellsEn: [
                "Checkable error",
                "errors.Is for root cause",
                "Distinguishes failure from deadline",
                "Comparing error message text",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قناة نتائج غير مخزنة قد تجمّد التجميعة عند الإلغاء",
            en: "Warning: an unbuffered results channel can freeze the pool on cancellation",
          },
          body: {
            ar: "إن غادر المستهلك وبقي عمال يرسلون نتائج على قناة لا يقرأها أحد تجمّدوا؛ خزّن النتائج بعدد المهام أو اجعل الإرسال يختار مع إلغاء السياق.",
            en: "If the consumer leaves and workers keep sending results on a channel nobody reads, they freeze; buffer results by task count or make sending select with context cancellation.",
          },
        },
      },
      {
        title: {
          ar: "مهلة فردية لكل مورد داخل مهلة شاملة",
          en: "An individual deadline per resource inside the global deadline",
        },
        paragraphs: {
          ar: [
            "كل فحص يشتق سياقًا فرعيًا بمهلة فردية من الشاملة، فيُبلَّغ المورد البطيء منتهيًا دون أن يستهلك زمن التقرير كله، بينما الشاملة سقف أخير للكل. اشتقاق السياقات الفرعية هو كيفية تركيب المهل في أنظمة حقيقية: طلب بمهلة، وكل تابعة بمهلة أقصر، فتتراكم الهوامش ولا يتجاوز الكل حد العميل.",
            "استدعِ إلغاء كل سياق فرعي فور انتهاء فحصه بـ`defer` داخل دالة الفحص الواحد، لا بتأجيله لنهاية التجميعة كلها فيتراكم مؤقتون بلا داعٍ.",
          ],
          en: [
            "Each check derives a child context with an individual deadline from the global one, so a slow resource is reported expired without consuming the whole report time, while the global remains the final ceiling for all. Deriving child contexts is how deadlines compose in real systems: a request deadline, each subordinate shorter, margins accumulating so the total never exceeds the client's bound.",
            "Call each child context's cancel right when its check ends via defer inside the single-check function, not deferred to the whole pool's end accumulating timers needlessly.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"context"
	"errors"
	"fmt"
	"time"
)

// من المثال السابق في الدرس نفسه، مكررة هنا ليُنسخ المثال ويُشغَّل وحده
type Checker interface {
	Check(ctx context.Context, resource string) error
}

var ErrUnhealthy = errors.New("unhealthy")

type FakeChecker struct {
	Delays map[string]time.Duration
	Down   map[string]bool
}

func (f FakeChecker) Check(ctx context.Context, resource string) error {
	select {
	case <-ctx.Done():
		return ctx.Err()
	case <-time.After(f.Delays[resource]):
	}
	if f.Down[resource] {
		return fmt.Errorf("%s: %w", resource, ErrUnhealthy)
	}
	return nil
}

type Result struct {
	Resource string
	Err      error
}

func checkOne(ctx context.Context, checker Checker, resource string, perItem time.Duration) Result {
	itemCtx, cancel := context.WithTimeout(ctx, perItem)
	defer cancel()
	err := checker.Check(itemCtx, resource)
	if errors.Is(err, context.DeadlineExceeded) {
		err = fmt.Errorf("%s: check timed out: %w", resource, err)
	}
	return Result{Resource: resource, Err: err}
}

func main() {
	checker := FakeChecker{
		Delays: map[string]time.Duration{
			"fast": 10 * time.Millisecond,
			"slow": 300 * time.Millisecond,
		},
		Down: map[string]bool{},
	}
	ctx, cancel := context.WithTimeout(context.Background(), time.Second)
	defer cancel()
	for _, r := range []string{"fast", "slow"} {
		res := checkOne(ctx, checker, r, 50*time.Millisecond)
		fmt.Printf("%s err=%v\\n", res.Resource, res.Err)
	}
}`,
          explanation: {
            ar: "مهلة فردية خمسون ميلي ثانية قطعت البطيء وغلّفت خطأه بهوية انتهاء مهلة قابلة للفحص، مع افتراض أنواع القسمين السابقين.",
            en: "A fifty-millisecond individual deadline cut the slow resource and wrapped its error with checkable deadline identity, assuming previous sections' types.",
          },
          expectedOutput:
            "fast err=<nil>; slow err=slow: check timed out: context deadline exceeded.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مهل تابعة أقصر من مهلة الطلب بهامش",
            en: "Tip: subordinate deadlines shorter than the request deadline by a margin",
          },
          body: {
            ar: "إن تساوت المهل قطع العميل الاتصال قبل أن ترجع بخطأ واضح؛ هامش صغير لكل طبقة يجعل الفشل مُبلَّغًا لا مقطوعًا بصمت.",
            en: "If deadlines are equal, the client cuts the connection before you return a clear error; a small margin per layer makes failure reported, not silently severed.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: تقرير بترتيب إكمال متوازٍ يتغير كل تشغيل",
          en: "Trap: a report in parallel completion order changing every run",
        },
        body: {
          ar: "التوازي لا يعد بترتيب؛ اجمع النتائج ورتّبها بمعيار ثابت قبل الطباعة، وإلا انكسرت الاختبارات والمقارنات وثقة القارئ.",
          en: "Parallelism promises no order; collect results and sort by a stable criterion before printing, or tests, comparisons, and reader trust break.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: فشل مورد يلغي فحص الباقين دون قرار منتج",
          en: "Trap: one resource's failure cancelling the rest without a product decision",
        },
        body: {
          ar: "تقرير صحة يريد الكل؛ إلغاء عند أول فشل يخفي حالات الباقين. وثّق سياسة الأخطاء واختر جمع الكل أو إلغاءً مبكرًا بوعي لا بمصادفة تنفيذ.",
          en: "A health report wants everything; cancelling at first failure hides the rest's states. Document the error policy and choose collect-all or early-cancel consciously, not by implementation accident.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: فاحص بلا حدود يتحول لأداة إغراق",
          en: "Security trap: an unbounded checker becoming a flooding tool",
        },
        body: {
          ar: "عمال بلا حد ومهلات غائبة على موارد خارجية يعني ضغطًا قد يُعد هجومًا ويستنزف ذاته. حدّد العمال والمهل الفردية والشاملة منذ التصميم ووثّقها.",
          en: "Unbounded workers and absent deadlines on external resources mean pressure that may count as an attack and exhausts itself. Bound workers and individual/global deadlines from the design and document them.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: أضف إعادة محاولة للمؤقت فقط",
          en: "Exercise 1: add retry for transient failures only",
        },
        prompt: {
          ar: "غلّف فاحصًا بإعادة محاولة حتى ثلاث مرات بتراجع قصير عند خطأ مؤقت معرّف بحارس، ولا تعيد عند خطأ دائم أو إلغاء سياق، وأثبت بعدّاد محاولات في منفذ وهمي.",
          en: "Wrap a checker with up to three retries and short backoff on a sentinel transient error; never retry on permanent error or context cancellation, proving it with an attempt counter in a fake.",
        },
        requirements: {
          ar: [
            "حارس خطأ مؤقت يفحص بـ`errors.Is` قبل قرار الإعادة.",
            "تراجع يحترم إلغاء السياق أثناء انتظاره بـ`select`.",
            "عدّاد محاولات يثبت الإعادة للمؤقت وعدمها للدائم.",
          ],
          en: [
            "A transient-error sentinel checked via errors.Is before the retry decision.",
            "Backoff respecting context cancellation while waiting via select.",
            "Attempt counter proving retry for transient and none for permanent.",
          ],
        },
        hint: {
          ar: "المغلّف نفسه منفذ واجهة الفحص، فيركّب فوق أي فاحص دون تغيير التجميعة.",
          en: "The wrapper itself implements the checker interface, composing over any checker without changing the pool.",
        },
        solution: {
          language: "go",
          code: `package main

import (
	"context"
	"errors"
	"fmt"
	"time"
)

var ErrTransient = errors.New("transient failure")

type Checker interface {
	Check(ctx context.Context, resource string) error
}

type FlakyChecker struct{ attempts int }

func (f *FlakyChecker) Check(ctx context.Context, resource string) error {
	f.attempts++
	if f.attempts < 3 {
		return fmt.Errorf("%s: %w", resource, ErrTransient)
	}
	return nil
}

type RetryChecker struct {
	Inner   Checker
	Retries int
}

func (r RetryChecker) Check(ctx context.Context, resource string) error {
	var err error
	for attempt := 0; attempt <= r.Retries; attempt++ {
		err = r.Inner.Check(ctx, resource)
		if err == nil || !errors.Is(err, ErrTransient) {
			return err
		}
		select {
		case <-ctx.Done():
			return ctx.Err()
		case <-time.After(10 * time.Millisecond):
		}
	}
	return err
}

func main() {
	flaky := &FlakyChecker{}
	checker := RetryChecker{Inner: flaky, Retries: 3}
	err := checker.Check(context.Background(), "api")
	fmt.Println("err:", err, "attempts:", flaky.attempts)
}`,
          explanation: {
            ar: "محاولتان مؤقتتان ثم نجاح في الثالثة، والإعادة توقفت عند النجاح ولم تتجاوز حدها.",
            en: "Two transient failures then success on the third; retry stopped at success within its bound.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تقرير صحة `JSON` حتمي من نتائج متوازية",
          en: "Exercise 2: a deterministic JSON health report from parallel results",
        },
        prompt: {
          ar: "حوّل نتائج فحص متوازية إلى تقرير `JSON` مرتب بالاسم مع عدّ ناجح وفاشل وحالة كل مورد، وأثبت ثبات الخرج عبر تشغيلين بترتيب إكمال مختلف محاكى.",
          en: "Convert parallel check results into a name-sorted JSON report with success/failure counts and each resource's status, proving output stability across two runs with simulated different completion order.",
        },
        requirements: {
          ar: [
            "ترتيب النتائج بالاسم قبل الترميز مهما كان ترتيب وصولها.",
            "وسوم `json` صريحة وعدّادات محسوبة من النتائج لا مدخلة يدويًا.",
            "فحص خطأ الترميز وطباعة الخرج الكامل للتحقق.",
          ],
          en: [
            "Sort results by name before marshaling regardless of arrival order.",
            "Explicit json tags and counters computed from results, not hand-entered.",
            "Check marshaling error and print full output for verification.",
          ],
        },
        hint: {
          ar: "بنية تقرير بمصفوفة حالات مرتبة، لا خريطة، حتى يبقى ترتيب الأهمية والاسم محفوظًا في `JSON`.",
          en: "A report struct with a sorted status array, not a map, preserving name order in JSON.",
        },
        solution: {
          language: "go",
          code: `package main

import (
	"encoding/json"
	"fmt"
	"slices"
)

type Result struct {
	Resource string
	Err      error
}

type Status struct {
	Resource string \`json:"resource"\`
	OK       bool   \`json:"ok"\`
	Error    string \`json:"error,omitempty"\`
}

type Report struct {
	Healthy int      \`json:"healthy"\`
	Failed  int      \`json:"failed"\`
	Items   []Status \`json:"items"\`
}

func buildReport(results []Result) Report {
	slices.SortFunc(results, func(a, b Result) int {
		if a.Resource < b.Resource {
			return -1
		}
		if a.Resource > b.Resource {
			return 1
		}
		return 0
	})
	report := Report{}
	for _, r := range results {
		st := Status{Resource: r.Resource, OK: r.Err == nil}
		if r.Err != nil {
			st.Error = r.Err.Error()
			report.Failed++
		} else {
			report.Healthy++
		}
		report.Items = append(report.Items, st)
	}
	return report
}

func main() {
	results := []Result{
		{Resource: "queue"},
		{Resource: "api"},
		{Resource: "db", Err: fmt.Errorf("db: unhealthy")},
	}
	data, err := json.MarshalIndent(buildReport(results), "", "  ")
	if err != nil {
		fmt.Println("marshal failed:", err)
		return
	}
	fmt.Println(string(data))
}`,
          explanation: {
            ar: "نتائج وصلت بترتيب عشوائي فخرجت مرتبة بالاسم في `JSON` ثابت قابل للمقارنة والاستهلاك الآلي.",
            en: "Results arriving in arbitrary order exited name-sorted in stable JSON, comparable and machine-consumable.",
          },
        },
      },
    ],
    takeawaysAr: [
      "واجهة فحص صغيرة عند المستهلك تفصل التجميعة عن منفذ حقيقي أو وهمي.",
      "عمال محدودون ومهلة شاملة وفردية وإلغاء نظيف بلا تسريب.",
      "سياسة أخطاء موثقة: جمع الكل لتقرير صحة، ومهلة كلية توقف الكل.",
      "تقرير مرتب حتميًا رغم توازٍ، وأخطاء مغلفة قابلة لفحص السبب.",
      "سباق نظيف تحت `-race` معيار قبول لا فحص اختياري.",
    ],
    takeawaysEn: [
      "A small consumer-side checker interface separates the pool from real or fake implementations.",
      "Bounded workers, global and individual deadlines, and clean cancellation without leaks.",
      "Documented error policy: collect-all for a health report, global deadline stops all.",
      "Deterministically sorted report despite parallelism, wrapped errors checkable by cause.",
      "Race-clean under -race is an acceptance criterion, not an optional check.",
    ],
    glossary: [
      {
        term: "Worker Pool",
        definition: {
          ar: "عمال ثابتون محدودون يعالجون مهام من قناة بضغط خلفي وإلغاء سياق.",
          en: "Fixed bounded workers processing tasks from a channel with backpressure and context cancellation.",
        },
      },
      {
        term: "Fake Implementation",
        definition: {
          ar: "منفذ وهمي صادق يحاكي عقد الواجهة كاملًا نجاحًا وفشلًا وبطئًا وإلغاءً للاختبار.",
          en: "An honest fake simulating the interface contract fully—success, failure, slowness, cancellation—for tests.",
        },
      },
      {
        term: "Global Deadline",
        definition: {
          ar: "مهلة شاملة بسقف أخير لعمل كامل، ومهل فردية أقصر لكل عنصر داخله.",
          en: "A total deadline ceiling for whole work, with shorter individual deadlines per item inside it.",
        },
      },
      {
        term: "Collect-All Policy",
        definition: {
          ar: "سياسة أخطاء تجمع فشل كل عنصر وتكمل الباقين لتقرير شامل.",
          en: "An error policy collecting every item's failure and completing the rest for a full report.",
        },
      },
      {
        term: "Race Detector",
        definition: {
          ar: "أداة `go test -race` تكشف وصولًا متزامنًا غير متزامن لذاكرة مشتركة.",
          en: "The go test -race tool detecting unsynchronized concurrent access to shared memory.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// go-unit-2-project-demo.go — نواة فاحص الموارد المتزامن
// التشغيل: go run demo.go
package main

import (
	"fmt"
	"sort"
	"sync"
)

func main() {
	urls := []string{"a.example", "b.example", "c.example"}
	results := make(chan string, len(urls))
	var wg sync.WaitGroup
	for _, url := range urls {
		wg.Add(1)
		go func(u string) {
			defer wg.Done()
			results <- u + " ok" // في المشروع: طلب HTTP حقيقي بمهلة سياق
		}(url)
	}
	wg.Wait()
	close(results)
	collected := []string{}
	for r := range results {
		collected = append(collected, r)
	}
	sort.Strings(collected)
	for _, r := range collected {
		fmt.Println(r)
	}
}

// المخرج المتوقع:
// a.example ok
// b.example ok
// c.example ok`,
    quiz: [
      {
        questionAr:
          "تقرير فحص متوازٍ يختلف ترتيبه كل تشغيل فينكسر اختبار القبول. ما الإصلاح البنيوي؟",
        questionEn:
          "A parallel check report's order differs every run, breaking the acceptance test. Structural fix?",
        optionsAr: [
          "اجمع النتائج ورتّبها بمعيار ثابت كالاسم قبل الطباعة أو الترميز",
          "اجعل العمال يعملون بالتتابع حتى يثبت الترتيب",
          "اطبع النتائج مرتين واختر الترتيب الأجمل",
          "زد عدد العمال حتى يتزامن الإكمال",
        ],
        optionsEn: [
          "Collect results and sort by a stable criterion like name before printing or marshaling",
          "Make workers run sequentially so order stabilizes",
          "Print results twice and choose the nicer order",
          "Increase workers until completion synchronizes",
        ],
        answer: 0,
        explanationAr:
          "التوازي لا يعد بترتيب إكمال؛ الحتمية تأتي من ترتيب صريح بعد الجمع، لا من قتل التوازي.",
        explanationEn:
          "Parallelism promises no completion order; determinism comes from explicit sorting after collection, not killing parallelism.",
      },
      {
        questionAr:
          "مورد واحد فاشل يلغي فحص كل الموارد فلا يعرف المشغّل حالة الباقين. ما الخطأ التصميمي؟",
        questionEn:
          "One failed resource cancels checking all resources so the operator never learns the rest's states. Design error?",
        optionsAr: [
          "عدد العمال أكبر من عدد الموارد",
          "قناة النتائج مخزنة أكثر من اللازم",
          "سياسة أخطاء غير موثقة؛ تقرير صحة يجمع الكل والمهلة الشاملة وحدها توقف الكل",
          "الواجهة بدالة واحدة صغيرة أكثر من اللازم",
        ],
        optionsEn: [
          "Worker count exceeds resource count",
          "Results channel is over-buffered",
          "Undocumented error policy; a health report collects all and only the global deadline stops all",
          "The one-method interface is too small",
        ],
        answer: 2,
        explanationAr:
          "سياسة الأخطاء قرار منتج: جمع الكل لشمول التقرير، وإلغاء مبكر لعمليات مترابطة؛ الخلط بمصادفة تنفيذ يخفي معلومات.",
        explanationEn:
          "Error policy is a product decision: collect-all for report completeness, early-cancel for interdependent operations; accidental mixing hides information.",
      },
      {
        questionAr:
          "فاحص يعمل بلا سباق ظاهر لكنه لم يُشغَّل قط تحت كاشف السباق، وحالة مشتركة فيه بلا قفل. ما الحكم المهني؟",
        questionEn:
          "A checker shows no visible race but was never run under the race detector, with unlocked shared state inside. Professional judgment?",
        optionsAr: [
          "يعمل ظاهريًا فهو صحيح حتى يثبت العكس في الإنتاج",
          "الكاشف للاختبارات الأكاديمية لا لمشاريع حقيقية",
          "إضافة قفل عام واحد حول كل شيء تحل أي سباق",
          "غير مقبول بعد؛ سباق نظيف تحت `-race` معيار قبول لأي كود تزامن",
        ],
        optionsEn: [
          "It visibly works so it is correct until production proves otherwise",
          "The detector is for academic tests, not real projects",
          "One global lock around everything solves any race",
          "Not yet acceptable; race-clean under -race is an acceptance criterion for any concurrency code",
        ],
        answer: 3,
        explanationAr:
          "السباقات صامتة ومتقطعة؛ غياب ظهورها بلا كاشف لا يعني غيابها، والبوابة الآلية وحدها تثبت النظافة.",
        explanationEn:
          "Races are silent and intermittent; not appearing without a detector does not mean absence, and only the automated gate proves cleanliness.",
      },
      {
        questionAr:
          "مهلة شاملة تنتهي لكن عمالًا يبقون محجوبين على إرسال نتائج لا يقرأها أحد. ما السبب والحل؟",
        questionEn:
          "A global deadline expires but workers remain blocked sending results nobody reads. Cause and fix?",
        optionsAr: [
          "المهلة الشاملة أقصر من الفردية دائمًا",
          "قناة نتائج غير مخزنة ومستهلك غادر؛ خزّنها بعدد المهام أو اختر الإرسال مع إلغاء السياق",
          "عدد العمال فردي فيتعادل الحجب",
          "الواجهة لا تحمل سياقًا في توقيعها",
        ],
        optionsEn: [
          "Global deadline is always shorter than individual ones",
          "Unbuffered results channel and departed consumer; buffer by task count or select sending with context cancellation",
          "Odd worker count balances blocking",
          "The interface carries no context in its signature",
        ],
        answer: 1,
        explanationAr:
          "تسريب حجب كلاسيكي عند الإلغاء؛ سعة نتائج محسوبة أو إرسال واعٍ بالإلغاء يجعل خروج العمال مضمونًا.",
        explanationEn:
          "A classic blocking leak on cancellation; calculated result capacity or cancellation-aware sending guarantees worker exit.",
      },
    ],
  },
];
