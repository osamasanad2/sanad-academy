import type { CourseLesson } from "@/data/course-types";

export const goUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "go-http-servers",
    titleAr:
      "خوادم `HTTP` في `Go`: موجّه `net/http` الحديث بأنماط المسارات، ووسطاء، ومهلات، وإيقاف رشيق",
    titleEn:
      "HTTP servers in Go: the modern net/http router with path patterns, middleware, timeouts, and graceful shutdown",
    summaryAr:
      "مكتبة `net/http` القياسية خادم إنتاجي كامل لا لعبة تعليمية: موجّه حديث منذ `Go 1.22` بأنماط مسارات تحمل الطريقة ومتغيرات المسار، ومعالجات دوال بسيطة، ووسطاء يركّبون التسجيل والمصادقة والاسترداد. لكن خادمًا بلا مهلات قراءة وكتابة وخمول عرضة لاستنزاف بطيء، وإيقافًا فجائيًا يقطع طلبات جارية عند كل نشر. نتعلم بناء `API` صغير بمعالجات نظيفة، ووسطاء مركبة، وخادم مهيأ بمهلات صريحة، وإيقاف رشيق ينتظر الطلبات الجارية بسياق مهلة، واختبار معالجات بـ`httptest` دون شبكة.",
    summaryEn:
      "The standard net/http library is a complete production server, not a teaching toy: a modern router since Go 1.22 with path patterns carrying method and path variables, simple handler functions, and middleware composing logging, authentication, and recovery. But a server without read, write, and idle timeouts is exposed to slow exhaustion, and abrupt shutdown cuts in-flight requests at every deploy. We learn building a small API with clean handlers, composed middleware, a server configured with explicit timeouts, graceful shutdown waiting for in-flight requests with a deadline context, and testing handlers with httptest without network.",
    duration: "75 دقيقة",
    source: "https://go.dev/blog/routing-enhancements",
    prerequisitesAr: [
      "درس الواجهات: `io.Reader` و`io.Writer` وعقد `http.Handler`.",
      "درس السياق: إلغاء طلب ومهلات تنتشر للعمليات التابعة.",
      "معرفة `HTTP` أساسية: طرق وحالات وترويسات وجسم طلب واستجابة.",
    ],
    prerequisitesEn: [
      "The interfaces lesson: io.Reader, io.Writer, and the http.Handler contract.",
      "The context lesson: request cancellation and deadlines propagating to subordinates.",
      "Basic HTTP knowledge: methods, statuses, headers, request and response bodies.",
    ],
    objectivesAr: [
      "تسجيل مسارات حديثة بطريقة ومتغيرات مسار في `ServeMux`.",
      "كتابة معالجات ترجع حالات وأخطاء `JSON` منضبطة ولا تسرب تفاصيل داخلية.",
      "تركيب وسطاء تسجيل واسترداد ومصادقة بترتيب مقصود.",
      "تهيئة خادم بمهلات قراءة وكتابة وخمول وترويسة صريحة.",
      "إيقاف رشيق ينتظر الطلبات الجارية واختبار معالجات بـ`httptest`.",
    ],
    objectivesEn: [
      "Register modern routes with method and path variables in ServeMux.",
      "Write handlers returning disciplined JSON statuses and errors without leaking internals.",
      "Compose logging, recovery, and authentication middleware in deliberate order.",
      "Configure a server with explicit read, write, idle, and header timeouts.",
      "Graceful shutdown waiting for in-flight requests and handler testing with httptest.",
    ],
    explanationAr: [
      'منذ `Go 1.22` موجّه `http.ServeMux` يفهم أنماطًا مثل `GET /users/{id}` و`POST /users` و`GET /files/{path...}`، فيطابق الطريقة والمسار معًا ويرجع `405` لطريقة خاطئة على مسار موجود، ويعطيك `r.PathValue("id")`. هذا ألغى سببًا تاريخيًا لأطر خارجية كثيرة؛ ابدأ بالمكتبة القياسية وأضف إطارًا عند حاجة مثبتة لا عادة. المعالج دالة `(w http.ResponseWriter, r *http.Request)`، وسياق الطلب `r.Context()` يلغى عند قطع العميل، فمرّره لكل عملية تابعة حتى لا تعمل لعميل غادر.',
      "انضباط الاستجابة: ترويسة نوع محتوى قبل حالة، وحالة قبل جسم، وجسم خطأ `JSON` موحد الشكل برسالة آمنة للعميل وتفاصيل كاملة في السجل الداخلي فقط. لا ترجع خطأ قاعدة بيانات خامًا ولا تتبع مكدّس؛ العميل يحتاج رمزًا ورسالة قابلة للتصرف، والمهاجم لا يحتاج خريطة داخلك. حدّد حجم جسم الطلب بـ`http.MaxBytesReader` حتى لا يستنزف جسم عملاق الذاكرة، وافحص طريقة المحتوى وترميزه عند حدود الإدخال. كل معالج يقرأ جسمًا يغلقه، وكل خطأ ترميز يُفحص قبل كتابة حالة نجاح كاذبة.",
      "الوسيط (`Middleware`) دالة تستقبل معالجًا وترجع معالجًا يلفّه: تسجيل زمن وحالة، واسترداد `panic` يحوّله لخطأ 500 بدل سقوط اتصال، ومصادقة ترفض قبل منطق العمل، وحد معدل يحمي من إغراق. الترتيب مقصود: الاسترداد خارجيًا أولًا ليمسك كل شيء، ثم التسجيل، ثم المصادقة، ثم المعالج. وسيط يكتب حالة يجب أن يلتقطها بمغلّف `ResponseWriter` حتى يسجلها بصدق. لا تضع منطق عمل في وسيط؛ الوسيط لاهتمامات عابرة، والمعالج لمهمته الواحدة.",
      "خادم إنتاجي يُهيأ صراحة في `http.Server`: `ReadHeaderTimeout` ضد عميل بطيء الترويسات، و`ReadTimeout` و`WriteTimeout` لحدود طلب واستجابة، و`IdleTimeout` لاتصالات خاملة، وحد ترويسات. الافتراضيات بلا مهلات تعني اتصالات معلقة تستنزف ببطء. والإيقاف الرشيق بـ`server.Shutdown(ctx)` يوقف قبول جديد وينتظر الجاري حتى مهلة سياق، فينشر إصدار جديد دون قطع طلبات. إشارة نظام (`SIGTERM`) في الحاويات هي محفز الإيقاف الطبيعي؛ تجاهلها يعني قتلًا فجائيًا عند كل نشر أو توسع.",
    ],
    explanationEn: [
      'Since Go 1.22, http.ServeMux understands patterns like GET /users/{id}, POST /users, and GET /files/{path...}, matching method and path together, returning 405 for a wrong method on an existing path, and giving r.PathValue("id"). This removed a historical reason for many external frameworks; start with the standard library and add a framework on proven need, not habit. A handler is a function (w http.ResponseWriter, r *http.Request), and the request context r.Context() cancels when the client disconnects, so pass it to every subordinate operation rather than working for a departed client.',
      "Response discipline: content-type header before status, status before body, and a uniform JSON error body with a client-safe message and full details only in internal logs. Never return a raw database error or stack trace; the client needs an actionable code and message, and the attacker does not need a map of your internals. Bound request body size with http.MaxBytesReader so a giant body cannot exhaust memory, and check content type and encoding at input boundaries. Every handler reading a body closes it, and every encoding error is checked before writing a false success status.",
      "Middleware is a function taking a handler and returning a wrapping handler: logging time and status, panic recovery turning it into a 500 instead of a dropped connection, authentication rejecting before business logic, and rate limiting against flooding. Order is deliberate: recovery outermost first to catch everything, then logging, then authentication, then the handler. Middleware writing status must capture it with a ResponseWriter wrapper to log honestly. Put no business logic in middleware; middleware is for cross-cutting concerns, the handler for its one job.",
      "A production server is configured explicitly in http.Server: ReadHeaderTimeout against slow-header clients, ReadTimeout and WriteTimeout bounding request and response, IdleTimeout for idle connections, and a header limit. Defaults without timeouts mean hanging connections exhausting slowly. Graceful shutdown via server.Shutdown(ctx) stops accepting new work and waits for in-flight until a context deadline, deploying a new version without cutting requests. An OS signal (SIGTERM) in containers is the natural shutdown trigger; ignoring it means abrupt killing at every deploy or scale event.",
    ],
    sections: [
      {
        title: {
          ar: "`API` صغير بموجّه حديث ومعالجات منضبطة",
          en: "A small API with the modern router and disciplined handlers",
        },
        paragraphs: {
          ar: [
            "مساران بطريقة ومتغير مسار، ومعالج يرجع `JSON` بحالة ونوع محتوى صحيحين، وخطأ موحد الشكل عند غياب مورد. اختبار بـ`httptest` يثبت السلوك دون فتح منفذ، فيعمل في `CI` بسرعة وحتمية. لاحظ تمرير سياق الطلب ضمنيًا عبر `r`، وفصل منطق البحث عن كتابة الاستجابة.",
            "حالة `404` لمورد غائب و`405` لطريقة خاطئة يولّدها الموجّه، و`500` لخطأ داخلي برسالة آمنة؛ خلط الحالات يكسر عملاء يعتمدون عليها لاتخاذ قرار إعادة محاولة أو إظهار رسالة.",
          ],
          en: [
            "Two routes with method and path variable, a handler returning JSON with correct status and content type, and a uniform error when a resource is absent. An httptest test proves behavior without opening a port, running fast and deterministically in CI. Note request context carried via r, and lookup logic separated from response writing.",
            "404 for an absent resource and router-generated 405 for a wrong method, 500 for internal error with a safe message; mixing statuses breaks clients depending on them for retry or message decisions.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
)

func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(v)
}

func newMux() *http.ServeMux {
	users := map[string]string{"1": "Sara", "2": "Omar"}
	mux := http.NewServeMux()
	mux.HandleFunc("GET /users/{id}", func(w http.ResponseWriter, r *http.Request) {
		name, ok := users[r.PathValue("id")]
		if !ok {
			writeJSON(w, http.StatusNotFound, map[string]string{"error": "user not found"})
			return
		}
		writeJSON(w, http.StatusOK, map[string]string{"id": r.PathValue("id"), "name": name})
	})
	mux.HandleFunc("GET /health", func(w http.ResponseWriter, r *http.Request) {
		writeJSON(w, http.StatusOK, map[string]string{"status": "ok"})
	})
	return mux
}

func main() {
	mux := newMux()
	for _, path := range []string{"/users/1", "/users/99", "/health"} {
		req := httptest.NewRequest(http.MethodGet, path, nil)
		rec := httptest.NewRecorder()
		mux.ServeHTTP(rec, req)
		fmt.Printf("%s -> %d %s", path, rec.Code, rec.Body.String())
	}
}`,
          explanation: {
            ar: "موجّه حديث بمتغير مسار، واستجابات `JSON` منضبطة، واختبار داخلي بلا شبكة يثبت الحالات والأجسام.",
            en: "Modern router with path variable, disciplined JSON responses, and in-process testing without network proving statuses and bodies.",
          },
          expectedOutput:
            '/users/1 -> 200 {"id":"1","name":"Sara"}; /users/99 -> 404 {"error":"user not found"}; /health -> 200 {"status":"ok"}.',
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ابدأ بالمكتبة القياسية قبل أي إطار",
            en: "Note: start with the standard library before any framework",
          },
          body: {
            ar: "موجّه `Go` الحديث غطى سبب أطر كثيرة؛ إطار خارجي اعتماد وصيانة وأمان إضافي، فلا تضفه إلا لحاجة مثبتة لا تغطيها المكتبة بوضوح.",
            en: "Go's modern router covered many frameworks' reason to exist; an external framework is extra dependency, maintenance, and security surface, so add it only for a proven need the library clearly does not cover.",
          },
        },
      },
      {
        title: {
          ar: "وسطاء مركبة: استرداد وتسجيل ومصادقة بترتيب",
          en: "Composed middleware: recovery, logging, and authentication in order",
        },
        paragraphs: {
          ar: [
            "ثلاثة وسطاء يلفّون معالجًا: استرداد خارجي يمسك `panic`، وتسجيل يقيس ويلتقط حالة، ومصادقة ترفض بلا رمز صحيح قبل منطق العمل. الترتيب من الخارج للداخل هو ترتيب التنفيذ عند الدخول وعكسه عند الخروج، كطبقات بصل. معالج ينهار عمدًا في التجربة يثبت أن الاسترداد يحوّله لخطأ 500 نظيف بدل اتصال مقطوع.",
            "المصادقة في وسيط لا تعني تفويضًا كاملًا؛ فحص ملكية مورد بعينه منطق عمل داخل المعالج أو خدمته، لأن الوسيط لا يعرف المورد المطلوب. خلطهما ينتج ثغرات وصول أفقية كلاسيكية.",
          ],
          en: [
            "Three middleware wrap a handler: outer recovery catching panic, logging measuring and capturing status, and authentication rejecting without a valid token before business logic. Outside-to-inside order is execution order on entry and reverse on exit, like onion layers. A deliberately panicking handler in the experiment proves recovery turns it into a clean 500 instead of a dropped connection.",
            "Authentication in middleware is not full authorization; checking ownership of a specific resource is business logic inside the handler or its service, because middleware does not know the requested resource. Mixing them produces classic horizontal access vulnerabilities.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"fmt"
	"net/http"
	"net/http/httptest"
	"time"
)

type statusWriter struct {
	http.ResponseWriter
	status int
}

func (s *statusWriter) WriteHeader(code int) {
	s.status = code
	s.ResponseWriter.WriteHeader(code)
}

func recoverer(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		defer func() {
			if rec := recover(); rec != nil {
				http.Error(w, "internal error", http.StatusInternalServerError)
			}
		}()
		next.ServeHTTP(w, r)
	})
}

func logger(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		start := time.Now()
		sw := &statusWriter{ResponseWriter: w, status: http.StatusOK}
		next.ServeHTTP(sw, r)
		fmt.Printf("%s %s -> %d in %s\\n", r.Method, r.URL.Path, sw.status, time.Since(start).Round(time.Microsecond))
	})
}

func requireToken(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Header.Get("X-Token") != "secret-token" {
			http.Error(w, "unauthorized", http.StatusUnauthorized)
			return
		}
		next.ServeHTTP(w, r)
	})
}

func main() {
	app := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path == "/boom" {
			panic("simulated bug")
		}
		fmt.Fprintln(w, "hello")
	})
	handler := recoverer(logger(requireToken(app)))
	for _, tc := range []struct{ path, token string }{
		{"/hello", ""}, {"/hello", "secret-token"}, {"/boom", "secret-token"},
	} {
		req := httptest.NewRequest(http.MethodGet, tc.path, nil)
		if tc.token != "" {
			req.Header.Set("X-Token", tc.token)
		}
		rec := httptest.NewRecorder()
		handler.ServeHTTP(rec, req)
		fmt.Println(tc.path, "status:", rec.Code)
	}
}`,
          explanation: {
            ar: "رفض بلا رمز، ونجاح برمز، وانهيار محاكى تحوّل لخطأ 500 نظيف، والتسجيل التقط كل حالة بصدق.",
            en: "Rejection without token, success with token, and a simulated crash turned into a clean 500, with logging capturing every status honestly.",
          },
          expectedOutput:
            "Log lines for each request, then /hello status: 401; /hello status: 200; /boom status: 500.",
        },
        table: {
          title: {
            ar: "جدول قرار: تهيئة خادم إنتاجي",
            en: "Decision table: production server configuration",
          },
          headers: {
            ar: ["العنصر", "القيمة المبدئية", "يحمي من", "احذر"],
            en: ["Element", "Starting value", "Protects against", "Watch out"],
          },
          rows: [
            {
              cellsAr: [
                "`ReadHeaderTimeout`",
                "ثوانٍ قليلة",
                "عميل بطيء الترويسات",
                "مهلة صفر تعني بلا حد",
              ],
              cellsEn: [
                "ReadHeaderTimeout",
                "A few seconds",
                "Slow-header client",
                "Zero means unbounded",
              ],
            },
            {
              cellsAr: [
                "`ReadTimeout`/`WriteTimeout`",
                "حسب أبطأ عملية شرعية",
                "طلبات واستجابات معلقة",
                "قصيرة تقطع عمليات مشروعة",
              ],
              cellsEn: [
                "ReadTimeout/WriteTimeout",
                "Per slowest legitimate operation",
                "Hanging requests and responses",
                "Too short cuts legitimate work",
              ],
            },
            {
              cellsAr: [
                "`IdleTimeout`",
                "دقيقة تقريبًا",
                "اتصالات خاملة متراكمة",
                "طويلة تهدر مقابض",
              ],
              cellsEn: [
                "IdleTimeout",
                "About a minute",
                "Accumulating idle connections",
                "Too long wastes handles",
              ],
            },
            {
              cellsAr: [
                "حد جسم الطلب",
                "حسب عقد `API`",
                "استنزاف ذاكرة بجسم عملاق",
                "نسيانه عند كل معالج قارئ",
              ],
              cellsEn: [
                "Request body limit",
                "Per API contract",
                "Memory exhaustion by giant body",
                "Forgetting it on a reading handler",
              ],
            },
            {
              cellsAr: [
                "إيقاف رشيق",
                "مهلة سياق ثوانٍ",
                "قطع طلبات عند نشر",
                "انتظار أبدي بلا مهلة",
              ],
              cellsEn: [
                "Graceful shutdown",
                "Context deadline of seconds",
                "Cutting requests on deploy",
                "Eternal wait without deadline",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني: لا تسرب تفاصيل داخلية في أخطاء العميل",
            en: "Security note: never leak internals in client errors",
          },
          body: {
            ar: "رسالة خطأ تحمل استعلام قاعدة أو مسار ملف أو تتبع مكدّس خريطة مجانية لمهاجم؛ العميل يرى رمزًا ورسالة آمنة، والتفاصيل في سجل داخلي مرتبط بمعرّف طلب.",
            en: "An error message carrying a database query, file path, or stack trace is a free map for an attacker; the client sees a code and safe message, details in an internal log tied to a request ID.",
          },
        },
      },
      {
        title: {
          ar: "خادم مهيأ وإيقاف رشيق بإشارة ومهلة",
          en: "A configured server and graceful shutdown with signal and deadline",
        },
        paragraphs: {
          ar: [
            "خادم بمهلات صريحة يعمل في `goroutine`، وإشارة إيقاف محاكاة تستدعي `Shutdown` بسياق مهلة فينتظر الجاري ويرجع نظيفًا. في الإنتاج الإشارة من نظام التشغيل عند نشر أو توسع حاوية، والمهلة أقصر من مهلة قتل المنصة حتى تنهي بنفسك قبل أن تُقتل. طلب جارٍ بطيء يكمل بدل أن يُقطع، وطلب جديد يُرفض أثناء الإيقاف.",
            "لا تستدعِ `os.Exit` في معالج أو مكتبة؛ الإيقاف قرار `main` وحدها بعد تنظيف مواردها. مكتبة تقتل العملية تسرق قرارًا من مضيفها وتكسر اختباراتها وإعادة استخدامها.",
          ],
          en: [
            "A server with explicit timeouts runs in a goroutine, and a simulated stop signal calls Shutdown with a deadline context, waiting for in-flight and returning cleanly. In production the signal comes from the OS on deploy or container scaling, and the deadline is shorter than the platform kill timeout so you finish yourself before being killed. A slow in-flight request completes instead of being cut, and new requests are refused during shutdown.",
            "Never call os.Exit in a handler or library; shutdown is main's decision alone after cleaning its resources. A library killing the process steals a decision from its host and breaks its tests and reuse.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"context"
	"fmt"
	"net/http"
	"time"
)

func main() {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /slow", func(w http.ResponseWriter, r *http.Request) {
		time.Sleep(100 * time.Millisecond)
		fmt.Fprintln(w, "slow done")
	})
	server := &http.Server{
		Addr:              "127.0.0.1:0",
		Handler:           mux,
		ReadHeaderTimeout: 5 * time.Second,
		ReadTimeout:       10 * time.Second,
		WriteTimeout:      10 * time.Second,
		IdleTimeout:       60 * time.Second,
	}
	go func() {
		_ = server.ListenAndServe()
	}()
	time.Sleep(50 * time.Millisecond)
	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()
	if err := server.Shutdown(ctx); err != nil {
		fmt.Println("shutdown error:", err)
		return
	}
	fmt.Println("server shut down gracefully")
}`,
          explanation: {
            ar: "خادم بمهلات صريحة أُوقف رشيقًا بسياق مهلة فرجع نظيفًا دون قطع أو تعليق.",
            en: "A server with explicit timeouts shut down gracefully with a deadline context, returning cleanly without cutting or hanging.",
          },
          expectedOutput: "server shut down gracefully.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: خادم بلا مهلات دعوة استنزاف بطيء",
            en: "Warning: a server without timeouts invites slow exhaustion",
          },
          body: {
            ar: "عميل يرسل ترويساته ببطء شديد يبقي اتصالًا و`goroutine` محجوبين بلا حد؛ مهلات القراءة والترويسة ليست تحسينًا بل حماية أساسية من أول نشر.",
            en: "A client sending headers extremely slowly keeps a connection and goroutine blocked unboundedly; read and header timeouts are not polish but core protection from first deploy.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: كتابة حالة نجاح قبل فحص خطأ الترميز أو البحث",
          en: "Trap: writing success status before checking encoding or lookup error",
        },
        body: {
          ar: "حالة تُكتب مرة واحدة؛ نجاح مبكر ثم خطأ يعني استجابة كاذبة لا تُصلح. اجمع النتيجة وافحص خطأها ثم اكتب ترويسة وحالة وجسمًا بترتيب.",
          en: "A status is written once; early success then error means a false response that cannot be fixed. Gather the result, check its error, then write header, status, and body in order.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: وسيط تسجيل يقرأ حالة لم يلتقطها فيسجل صفرًا دائمًا",
          en: "Trap: logging middleware reading a status it never captured, always logging zero",
        },
        body: {
          ar: "حالة الاستجابة لا تُقرأ من `ResponseWriter`؛ لفّه بمغلّف يلتقط `WriteHeader` وإلا سجلاتك كاذبة عند أهم لحظة تحقيق.",
          en: "Response status cannot be read from ResponseWriter; wrap it capturing WriteHeader or your logs lie at the most important investigation moment.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: جسم طلب بلا حد وترميز بلا تحقق عند الحدود",
          en: "Security trap: unbounded request body and unvalidated decoding at boundaries",
        },
        body: {
          ar: "جسم عملاق يستنزف ذاكرة، وحقول مجهولة أو أنواع خاطئة تمر لعمق النظام. حدّد الحجم بـ`MaxBytesReader` وتحقق من الترميز والحقول عند المعالج قبل منطق العمل.",
          en: "A giant body exhausts memory, and unknown fields or wrong types pass deep into the system. Bound size with MaxBytesReader and validate decoding and fields at the handler before business logic.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: معالج إنشاء بتحقق وحد جسم وحالة صحيحة",
          en: "Exercise 1: a create handler with validation, body limit, and correct status",
        },
        prompt: {
          ar: "اكتب معالج `POST /tasks` يحدّ جسم الطلب، ويفك `JSON` برفض حقول مجهولة، ويتحقق من عنوان غير فارغ، ويرجع `201` بتراكيب منشأة أو `400` بخطأ آمن، واختبره بـ`httptest` بثلاث حالات.",
          en: "Write a POST /tasks handler bounding the request body, decoding JSON rejecting unknown fields, validating a non-empty title, returning 201 with the created struct or 400 with a safe error; test it with httptest in three cases.",
        },
        requirements: {
          ar: [
            "حد جسم صريح وفك ترميز يرفض الحقول المجهولة.",
            "تحقق عنوان قبل أي إنشاء، وخطأ عميل آمن بلا تفاصيل داخلية.",
            "ثلاث حالات اختبار: صالح، وعنوان فارغ، وحقل مجهول.",
          ],
          en: [
            "Explicit body limit and decoding rejecting unknown fields.",
            "Title validation before any creation, client-safe error without internals.",
            "Three test cases: valid, empty title, and unknown field.",
          ],
        },
        hint: {
          ar: "`json.Decoder` مع `DisallowUnknownFields` و`http.MaxBytesReader` قبل الفك، وحالة `201` بعد نجاح التحقق فقط.",
          en: "json.Decoder with DisallowUnknownFields and http.MaxBytesReader before decoding; 201 only after validation succeeds.",
        },
        solution: {
          language: "go",
          code: `package main

import (
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"strings"
)

type CreateTask struct {
	Title string \`json:"title"\`
}

func createTask(w http.ResponseWriter, r *http.Request) {
	r.Body = http.MaxBytesReader(w, r.Body, 1<<20)
	defer r.Body.Close()
	dec := json.NewDecoder(r.Body)
	dec.DisallowUnknownFields()
	var input CreateTask
	if err := dec.Decode(&input); err != nil {
		http.Error(w, "invalid request body", http.StatusBadRequest)
		return
	}
	if strings.TrimSpace(input.Title) == "" {
		http.Error(w, "title required", http.StatusBadRequest)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusCreated)
	_ = json.NewEncoder(w).Encode(map[string]string{"title": input.Title, "status": "created"})
}

func main() {
	mux := http.NewServeMux()
	mux.HandleFunc("POST /tasks", createTask)
	for _, body := range []string{
		\`{"title":"learn go"}\`,
		\`{"title":""}\`,
		\`{"title":"x","admin":true}\`,
	} {
		req := httptest.NewRequest(http.MethodPost, "/tasks", strings.NewReader(body))
		rec := httptest.NewRecorder()
		mux.ServeHTTP(rec, req)
		fmt.Println(rec.Code, strings.TrimSpace(rec.Body.String()))
	}
}`,
          explanation: {
            ar: "صالح أُنشئ بحالة 201، وفارغ ومجهول الحقل رُفضا بحالة 400 آمنة قبل أي منطق عمل.",
            en: "Valid input created with 201; empty and unknown-field inputs rejected with safe 400 before any business logic.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: وسيط حد معدل بسيط لكل عميل",
          en: "Exercise 2: a simple per-client rate-limit middleware",
        },
        prompt: {
          ar: "اكتب وسيطًا يحدّ طلبات كل عنوان عميل بعدد أقصى في نافذة زمنية، يرجع `429` عند التجاوز، ويحمي عدّاداته بقفل، واختبره بطلبات متتالية من عميلين.",
          en: "Write middleware limiting each client address's requests to a maximum per time window, returning 429 on excess, guarding its counters with a lock; test with sequential requests from two clients.",
        },
        requirements: {
          ar: [
            "عدّادات لكل عميل محمية بقفل آمن تزامنيًا.",
            "تجاوز الحد يرجع `429` دون تنفيذ المعالج التالي.",
            "عميل ثانٍ لا يتأثر بحد الأول في الاختبار.",
          ],
          en: [
            "Per-client counters guarded by a concurrency-safe lock.",
            "Exceeding the limit returns 429 without running the next handler.",
            "A second client is unaffected by the first's limit in the test.",
          ],
        },
        hint: {
          ar: "خريطة عنوان إلى عدّاد وبداية نافذة، وتصفير عند انتهاء النافذة، وكل وصول تحت القفل نفسه.",
          en: "A map from address to counter and window start, resetting on window expiry, all access under one lock.",
        },
        solution: {
          language: "go",
          code: `package main

import (
	"fmt"
	"net/http"
	"net/http/httptest"
	"sync"
	"time"
)

type limiter struct {
	mu     sync.Mutex
	counts map[string]int
	limit  int
}

func (l *limiter) wrap(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		l.mu.Lock()
		l.counts[r.RemoteAddr]++
		count := l.counts[r.RemoteAddr]
		l.mu.Unlock()
		if count > l.limit {
			http.Error(w, "too many requests", http.StatusTooManyRequests)
			return
		}
		next.ServeHTTP(w, r)
	})
}

func main() {
	_ = time.Second
	lim := &limiter{counts: map[string]int{}, limit: 2}
	handler := lim.wrap(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		fmt.Fprintln(w, "ok")
	}))
	for i := 1; i <= 3; i++ {
		req := httptest.NewRequest(http.MethodGet, "/", nil)
		req.RemoteAddr = "10.0.0.1:1234"
		rec := httptest.NewRecorder()
		handler.ServeHTTP(rec, req)
		fmt.Println("client A request", i, "status:", rec.Code)
	}
	req := httptest.NewRequest(http.MethodGet, "/", nil)
	req.RemoteAddr = "10.0.0.2:1234"
	rec := httptest.NewRecorder()
	handler.ServeHTTP(rec, req)
	fmt.Println("client B status:", rec.Code)
}`,
          explanation: {
            ar: "عميل تجاوز حده في الطلب الثالث فحصل على 429، وعميل آخر بدأ عدّاده الخاص بنجاح.",
            en: "One client exceeded its limit on the third request receiving 429; another client started its own counter successfully.",
          },
        },
      },
    ],
    takeawaysAr: [
      "موجّه `net/http` الحديث بأنماط طريقة ومسار يغني عن أطر كثيرة.",
      "استجابة منضبطة: نوع محتوى وحالة وجسم خطأ آمن بلا تسريب داخلي.",
      "وسطاء بترتيب مقصود: استرداد وتسجيل ومصادقة ثم معالج.",
      "مهلات خادم صريحة وحد جسم حماية أساسية من استنزاف بطيء.",
      "إيقاف رشيق بسياق مهلة ينشر دون قطع طلبات جارية.",
    ],
    takeawaysEn: [
      "The modern net/http router with method and path patterns replaces many frameworks.",
      "Disciplined responses: content type, status, and safe error body without internal leakage.",
      "Middleware in deliberate order: recovery, logging, authentication, then handler.",
      "Explicit server timeouts and body limits are core protection against slow exhaustion.",
      "Graceful shutdown with a deadline context deploys without cutting in-flight requests.",
    ],
    glossary: [
      {
        term: "ServeMux",
        definition: {
          ar: "موجّه المكتبة القياسية الحديث بأنماط طريقة ومتغيرات مسار منذ `Go 1.22`.",
          en: "The standard library's modern router with method patterns and path variables since Go 1.22.",
        },
      },
      {
        term: "Middleware",
        definition: {
          ar: "دالة تلف معالجًا باهتمام عابر كتسجيل واسترداد ومصادقة وحد معدل.",
          en: "A function wrapping a handler with a cross-cutting concern like logging, recovery, auth, or rate limiting.",
        },
      },
      {
        term: "Graceful Shutdown",
        definition: {
          ar: "إيقاف قبول جديد وانتظار الطلبات الجارية حتى مهلة سياق قبل الخروج.",
          en: "Stopping new acceptance and waiting for in-flight requests until a context deadline before exiting.",
        },
      },
      {
        term: "ReadHeaderTimeout",
        definition: {
          ar: "مهلة قراءة ترويسات الطلب تحمي من عميل بطيء الترويسات مستنزف.",
          en: "A request-header read deadline protecting against slow-header exhausting clients.",
        },
      },
      {
        term: "httptest",
        definition: {
          ar: "حزمة اختبار معالجات `HTTP` داخليًا بطلبات ومسجلات دون شبكة أو منفذ.",
          en: "The package for testing HTTP handlers in-process with requests and recorders, no network or port.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// go-http-servers-demo.js
// Simulates modern routing, middleware order, graceful shutdown.
const routes = new Map([
  ["GET /users/1", [200, '{"id":"1","name":"Sara"}']],
  ["GET /health", [200, '{"status":"ok"}']],
]);
for (const path of ["/users/1", "/users/99", "/health"]) {
  const hit = routes.get("GET " + path) || [404, '{"error":"not found"}'];
  console.log(path, "->", hit[0], hit[1]);
}
console.log("middleware: recovery -> logging -> auth -> handler");
console.log("timeouts: header, read, write, idle all explicit");
console.log("graceful shutdown waits for in-flight requests");`,
    quiz: [
      {
        questionAr:
          "خادم بلا مهلات ترويسة تتراكم عليه اتصالات بطيئة حتى يستنزف مقابضه. ما التهيئة الناقصة؟",
        questionEn:
          "A server without header timeouts accumulates slow connections until handles exhaust. What configuration is missing?",
        optionsAr: [
          "عدد عمال أكبر لمعالجة الاتصالات البطيئة",
          "قناة نتائج مخزنة بسعة ضخمة للطلبات",
          "مهلات صريحة في `http.Server` خاصة `ReadHeaderTimeout` وحدود قراءة وكتابة وخمول",
          "إعادة تشغيل الخادم كل ساعة لتفريغ الاتصالات",
        ],
        optionsEn: [
          "More workers to process slow connections",
          "A hugely buffered results channel for requests",
          "Explicit timeouts in http.Server, especially ReadHeaderTimeout plus read, write, and idle bounds",
          "Restarting the server hourly to drain connections",
        ],
        answer: 2,
        explanationAr:
          "الافتراضيات بلا مهلات تترك اتصالات معلقة بلا حد؛ مهلات صريحة حماية أساسية ضد استنزاف بطيء مقصود أو عارض.",
        explanationEn:
          "Defaults without timeouts leave hanging connections unbounded; explicit timeouts are core protection against deliberate or accidental slow exhaustion.",
      },
      {
        questionAr:
          "نشر إصدار جديد يقطع طلبات جارية كل مرة فيشتكي العملاء. ما النمط الصحيح؟",
        questionEn:
          "Deploying a new version cuts in-flight requests every time and clients complain. Correct pattern?",
        optionsAr: [
          "إيقاف رشيق بـ`Shutdown` وسياق مهلة عند إشارة النظام، ينتظر الجاري ويرفض الجديد",
          "قتل العملية فورًا فالطلبات الجارية ستعيد المحاولة",
          "منع النشر أثناء ساعات العمل نهائيًا",
          "زيادة مهلة العميل حتى لا يلاحظ القطع",
        ],
        optionsEn: [
          "Graceful Shutdown with a deadline context on OS signal, waiting for in-flight and refusing new",
          "Kill the process at once; in-flight requests will retry",
          "Ban deploys during working hours entirely",
          "Increase client timeout so it does not notice cutting",
        ],
        answer: 0,
        explanationAr:
          "الإيقاف الرشيق عقد نشر آمن: لا جديد، والجاري يكمل ضمن مهلة أقصر من قتل المنصة.",
        explanationEn:
          "Graceful shutdown is the safe deploy contract: no new work, in-flight completes within a deadline shorter than platform kill.",
      },
      {
        questionAr:
          "خطأ `API` يرجع للعميل نص استعلام قاعدة بيانات ومسار ملف داخلي. ما الخطر والإصلاح؟",
        questionEn:
          "An API error returns database query text and an internal file path to the client. Danger and fix?",
        optionsAr: [
          "لا خطر فالعميل يحتاج كل التفاصيل ليصلح طلبه",
          "تسريب خريطة داخلية لمهاجم؛ رسالة آمنة ورمز للعميل وتفاصيل في سجل داخلي بمعرّف طلب",
          "تشفير رسالة الخطأ بمفتاح يملكه العميل",
          "إرجاع الخطأ بحالة نجاح حتى لا يلفت الانتباه",
        ],
        optionsEn: [
          "No danger; the client needs all details to fix its request",
          "Leaking an internal map to an attacker; safe message and code for the client, details in an internal log with request ID",
          "Encrypting the error message with a client-held key",
          "Returning the error with a success status to avoid attention",
        ],
        answer: 1,
        explanationAr:
          "تفاصيل داخلية في أخطاء العميل معلومات استطلاع مجانية؛ فصل رسالة العميل عن سجل التحقيق قاعدة أمان أساسية.",
        explanationEn:
          "Internal details in client errors are free reconnaissance; separating client message from investigation log is a core security rule.",
      },
      {
        questionAr:
          "معالج ينهار بـ`panic` فيسقط اتصال العميل بلا استجابة ولا سجل حالة. ما الطبقة الناقصة؟",
        questionEn:
          "A handler panics, dropping the client connection with no response and no status log. What layer is missing?",
        optionsAr: [
          "إعادة محاولة المعالج تلقائيًا حتى ينجح",
          "إخفاء الانهيار بكتابة حالة نجاح فارغة",
          "منع `panic` نهائيًا بمراجعة كود فقط",
          "وسيط استرداد خارجي يحوّل الانهيار لخطأ 500 نظيف ويسجله",
        ],
        optionsEn: [
          "Automatically retrying the handler until it succeeds",
          "Hiding the crash by writing an empty success status",
          "Banning panic entirely by code review alone",
          "Outer recovery middleware turning the crash into a clean 500 and logging it",
        ],
        answer: 3,
        explanationAr:
          "الاسترداد عند حد الطلب يحمي اتصالًا واحدًا من عيب برمجي ويحوّله لاستجابة وسجل قابلين للتحقيق، دون إخفاء العيب نفسه.",
        explanationEn:
          "Recovery at the request boundary protects one connection from a programming defect, turning it into an investigable response and log without hiding the defect.",
      },
    ],
  },
  {
    slug: "go-json-data",
    titleAr:
      "بيانات `JSON` وقواعد البيانات في `Go`: ترميز صارم بوسوم، و`database/sql` بمعاملات ومهلات، وأنماط مستودع نظيفة",
    titleEn:
      "JSON data and databases in Go: strict encoding with struct tags, database/sql with transactions and timeouts, and clean repository patterns",
    summaryAr:
      "البيانات حدود ثقة: `JSON` وارد يجب فكه بصرامة ترفض حقولًا مجهولة وأنواعًا خاطئة وبيانات زائدة بعد القيمة، وصادر بوسوم حقول ثابتة لا تتغير بتغيير أسماء داخلية. وقاعدة البيانات عبر `database/sql` واجهة موحدة بسائقين، وتجميعة اتصالات تُهيأ بحدود وعمر، واستعلامات بوسائط مكانية لا تركيب سلاسل، ومعاملات (`Transactions`) ذرية بتراجع عند الفشل، وسياق مهلة لكل استعلام. نبني نمط مستودع (`Repository`) يفصل منطق العمل عن `SQL`، ويترجم أخطاء التخزين لأخطاء مجال، ويُختبر بوهمي دون قاعدة حقيقية.",
    summaryEn:
      "Data is a trust boundary: incoming JSON must decode strictly, rejecting unknown fields, wrong types, and trailing data after the value; outgoing JSON uses fixed field tags unchanged by internal renames. Databases go through database/sql, a unified interface with drivers, a connection pool configured with bounds and lifetimes, placeholder-parameterized queries never string-built, atomic transactions rolling back on failure, and a deadline context per query. We build a repository pattern separating business logic from SQL, translating storage errors into domain errors, testable with a fake and no real database.",
    duration: "75 دقيقة",
    source: "https://go.dev/doc/database/querying",
    prerequisitesAr: [
      "درس خوادم `HTTP`: حدود إدخال وحد جسم وأخطاء عميل آمنة.",
      "درس الواجهات والأخطاء: عقود صغيرة وترجمة أخطاء عند الحدود.",
      "معرفة `SQL` أساسية: جداول واستعلامات ومعاملات من أي سياق سابق.",
    ],
    prerequisitesEn: [
      "The HTTP servers lesson: input boundaries, body limits, and safe client errors.",
      "The interfaces and errors lessons: small contracts and error translation at boundaries.",
      "Basic SQL knowledge: tables, queries, and transactions from any prior context.",
    ],
    objectivesAr: [
      "فك `JSON` بصرامة: حقول مجهولة مرفوضة وبيانات زائدة مكتشفة وأنواع متحقق منها.",
      "ترميز صادر بوسوم ثابتة وإخفاء حقول حساسة وحذف فارغ مقصود.",
      "استعلام `database/sql` بوسائط مكانية وسياق مهلة وفحص أخطاء صفوف.",
      "تنفيذ معاملة ذرية بتراجع مؤجل والتزام صريح عند النجاح الكامل.",
      "بناء مستودع يترجم أخطاء تخزين لأخطاء مجال ويُختبر بوهمي.",
    ],
    objectivesEn: [
      "Decode JSON strictly: unknown fields rejected, trailing data detected, types validated.",
      "Encode output with fixed tags, hiding sensitive fields and deliberate empty omission.",
      "Query database/sql with placeholders, deadline context, and row-error checking.",
      "Execute an atomic transaction with deferred rollback and explicit commit on full success.",
      "Build a repository translating storage errors to domain errors, testable with a fake.",
    ],
    explanationAr: [
      'وسوم التركيب (`Struct Tags`) عقد `JSON` الخارجي: `json:"created_at"` يثبّت الاسم مهما تغير الحقل الداخلي، و`json:"-"` يخفي حقلًا حساسًا ككلمة مرور مجزأة، و`omitempty` يحذف فارغًا بقرار واعٍ لا عادة عمياء قد تخفي صفرًا ذا معنى. الحقول غير المصدّرة لا تُرمّز أصلًا. أنواع زمنية بـ`time.Time` تُرمّز `RFC3339` تلقائيًا، ومبالغ مالية بأعداد صحيحة لأصغر وحدة لا عشرية عائمة. عقد صادر ثابت ومُختبَر يمنع كسر عملاء بتغيير داخلي بريء.',
      "الفك الصارم عند الحدود: `DisallowUnknownFields` يرفض حقلًا لم تتوقعه قد يكون محاولة حقن صلاحية، وفحص بيانات زائدة بعد القيمة الأولى يرفض جسمًا ملتبسًا، وحد حجم قبل الفك يمنع استنزافًا. أنواع خاطئة ترجع خطأ فك يترجم لخطأ عميل آمن لا تفاصيل تركيب داخلية. بعد الفك تحقق دلالي منفصل: عنوان غير فارغ، وبريد صالح، ومبلغ موجب؛ فك ناجح لا يعني بيانات صالحة للعمل. هذا الفصل بين صحة الشكل وصحة المعنى أساس حدود آمنة.",
      "`database/sql` واجهة قياسية فوق سائقين: تفتح تجميعة اتصالات `sql.DB` مرة واحدة وتشاركها، وتهيئ حدودها — أقصى مفتوح وخامل وعمر اتصال — بما يناسب قاعدة البيانات لا أمنياتك. الاستعلامات بوسائط مكانية (`?` أو `$1` حسب السائق) أبدًا بتركيب سلاسل، فالحقن (`SQL Injection`) يُمنع بنيويًا. كل استعلام بسياق مهلة `QueryContext` حتى لا يعلّق استعلام بطيء طلبًا واتصالًا بلا حد. قراءة صفوف تغلق بـ`defer` وتفحص `rows.Err()` بعد الحلقة، وغياب صف يترجم من `sql.ErrNoRows` لخطأ مجال «غير موجود» لا يتسرب نوع التخزين لطبقات أعلى.",
      "المعاملة ذرية: عمليات تنجح كلها أو تتراجع كلها. نمطها `BeginTx` بسياق، و`defer tx.Rollback()` آمن بعد التزام ناجح، و`Commit` صريح عند نجاح كامل وفحص خطأه لأن التزامًا فاشلًا يعني لا شيء حُفظ. مستودع (`Repository`) يجمع استعلامات كيان واحد خلف واجهة مجال صغيرة، فيختبر منطق العمل بوهمي، ويترجم أخطاء تخزين لحراس مجال، ويبقى `SQL` في مكان واحد قابل للمراجعة والتحسين. لا تسرّب أنواع `sql` لواجهات مجال؛ حدود نظيفة تعني استبدال تخزين دون لمس منطق.",
    ],
    explanationEn: [
      'Struct tags are the external JSON contract: json:"created_at" fixes the name however the internal field changes, json:"-" hides a sensitive field like a password hash, and omitempty omits empties by conscious decision, not blind habit that may hide a meaningful zero. Unexported fields never encode. Time values via time.Time encode as RFC3339 automatically, and money as integers of the smallest unit, not floating decimals. A fixed, tested output contract prevents breaking clients with an innocent internal change.',
      "Strict decoding at boundaries: DisallowUnknownFields rejects an unexpected field that may be a privilege-injection attempt, checking trailing data after the first value rejects an ambiguous body, and a size limit before decoding prevents exhaustion. Wrong types return a decode error translated to a safe client error, not internal struct details. After decoding, separate semantic validation: non-empty title, valid email, positive amount; successful decoding does not mean business-valid data. This separation of shape validity from meaning validity is the base of safe boundaries.",
      "database/sql is a standard interface over drivers: open a sql.DB connection pool once and share it, configuring its bounds—max open, idle, connection lifetime—to suit the database, not your wishes. Queries use placeholders (? or $1 per driver), never string building, so SQL injection is prevented structurally. Every query carries a deadline context via QueryContext so a slow query cannot hang a request and connection unboundedly. Row reading closes via defer and checks rows.Err() after the loop, and absent rows translate from sql.ErrNoRows to a domain 'not found' error so storage types never leak upward.",
      "A transaction is atomic: operations all succeed or all roll back. Its pattern is BeginTx with context, defer tx.Rollback() safe after successful commit, and explicit Commit on full success with its error checked because a failed commit means nothing saved. A repository gathers one entity's queries behind a small domain interface, so business logic tests with a fake, storage errors translate to domain sentinels, and SQL lives in one reviewable, optimizable place. Never leak sql types into domain interfaces; clean boundaries mean replacing storage without touching logic.",
    ],
    sections: [
      {
        title: {
          ar: "فك صارم وترميز بعقد ثابت وحقول مخفية",
          en: "Strict decoding and encoding with a fixed contract and hidden fields",
        },
        paragraphs: {
          ar: [
            "تركيب مستخدم بوسوم ثابتة وكلمة مرور مخفية، وفك صارم يرفض حقل صلاحية محقونًا وبيانات زائدة بعد القيمة. هذا حد ثقة حقيقي: عميل يحاول حقن `admin:true` يُرفض بصوت عالٍ بدل تجاهل صامت قد يمر لطبقة أخرى تفسره صلاحية.",
            "اختبر عقدك الصادر بلقطة `JSON` متوقعة حرفيًا؛ تغيير وسم أو حذف حقل يجب أن يكسر اختبارًا واعيًا لا عميل إنتاج صامتًا.",
          ],
          en: [
            "A user struct with fixed tags and hidden password, and strict decoding rejecting an injected privilege field and trailing data after the value. This is a real trust boundary: a client attempting to inject admin:true is loudly rejected instead of silently ignored to pass to another layer interpreting it as privilege.",
            "Test your output contract with a literally expected JSON snapshot; changing a tag or dropping a field must break a conscious test, not a silent production client.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"strings"
)

type User struct {
	ID           int    \`json:"id"\`
	Name         string \`json:"name"\`
	Email        string \`json:"email"\`
	PasswordHash string \`json:"-"\`
	Nickname     string \`json:"nickname,omitempty"\`
}

func decodeStrict(data []byte, v any) error {
	dec := json.NewDecoder(bytes.NewReader(data))
	dec.DisallowUnknownFields()
	if err := dec.Decode(v); err != nil {
		return err
	}
	if err := dec.Decode(&struct{}{}); err != io.EOF {
		return fmt.Errorf("trailing data after JSON value")
	}
	return nil
}

func main() {
	u := User{ID: 1, Name: "Sara", Email: "sara@example.com", PasswordHash: "secret-hash"}
	out, _ := json.Marshal(u)
	fmt.Println("encoded:", string(out))
	var input User
	err := decodeStrict([]byte(\`{"id":2,"name":"Omar","email":"o@example.com","admin":true}\`), &input)
	fmt.Println("injected field rejected:", err != nil)
	err = decodeStrict([]byte(\`{"id":2,"name":"Omar","email":"o@example.com"} {"extra":1}\`), &input)
	fmt.Println("trailing data rejected:", err != nil)
	err = decodeStrict([]byte(\`{"id":2,"name":"Omar","email":"o@example.com"}\`), &input)
	fmt.Println("clean decoded:", input.Name, strings.Contains(input.Email, "@"), "err:", err)
}`,
          explanation: {
            ar: "كلمة المرور غائبة من الترميز، وحقل صلاحية محقون وبيانات زائدة مرفوضان، ونظيف يُفك بنجاح.",
            en: "Password absent from encoding, injected privilege field and trailing data rejected, clean input decodes successfully.",
          },
          expectedOutput:
            'encoded: {"id":1,"name":"Sara","email":"sara@example.com"}; injected field rejected: true; trailing data rejected: true; clean decoded: Omar true err: <nil>.',
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني: حقول مجهولة قد تكون حقن صلاحية",
            en: "Security note: unknown fields may be privilege injection",
          },
          body: {
            ar: "تجاهل حقل `admin` أو `role` محقون بصمت خطر إن فسرته طبقة أخرى؛ الرفض الصارم عند الحدود يجعل المحاولة مرئية ومرفوضة من أول خط.",
            en: "Silently ignoring an injected admin or role field is dangerous if another layer interprets it; strict rejection at the boundary makes the attempt visible and refused at the first line.",
          },
        },
      },
      {
        title: {
          ar: "مستودع بترجمة أخطاء واختبار بوهمي بلا قاعدة",
          en: "A repository with error translation and fake testing without a database",
        },
        paragraphs: {
          ar: [
            "واجهة مستودع مجال صغيرة، ومنفذ ذاكرة وهمي للاختبار، وخدمة تترجم غيابًا لخطأ مجال مفهوم. في الإنتاج المنفذ نفسه يستعلم `SQL` بوسائط وسياق ويترجم `sql.ErrNoRows` للحارس نفسه، فلا تتغير الخدمة ولا اختباراتها. هذا فصل حدود يردّ كلفته عند أول استبدال تخزين أو اختبار سريع.",
            "لا تضع `SQL` في معالجات `HTTP` ولا منطق عمل في مستودع؛ كل طبقة مهمة واحدة: معالج حدود، وخدمة قواعد، ومستودع تخزين. خلطها يجعل كل تغيير يلمس كل شيء.",
          ],
          en: [
            "A small domain repository interface, an in-memory fake implementation for tests, and a service translating absence to an understood domain error. In production the same implementation queries SQL with placeholders and context, translating sql.ErrNoRows to the same sentinel, so service and tests never change. This boundary separation pays for itself at the first storage replacement or fast test.",
            "Put no SQL in HTTP handlers and no business logic in a repository; each layer one job: handler for boundaries, service for rules, repository for storage. Mixing them makes every change touch everything.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"context"
	"errors"
	"fmt"
)

var ErrNotFound = errors.New("not found")

type Task struct {
	ID    int
	Title string
	Done  bool
}

type TaskRepository interface {
	ByID(ctx context.Context, id int) (Task, error)
}

type MemoryTasks struct{ items map[int]Task }

func (m MemoryTasks) ByID(ctx context.Context, id int) (Task, error) {
	if err := ctx.Err(); err != nil {
		return Task{}, err
	}
	task, ok := m.items[id]
	if !ok {
		return Task{}, fmt.Errorf("task %d: %w", id, ErrNotFound)
	}
	return task, nil
}

func describe(ctx context.Context, repo TaskRepository, id int) string {
	task, err := repo.ByID(ctx, id)
	if errors.Is(err, ErrNotFound) {
		return fmt.Sprintf("task %d does not exist", id)
	}
	if err != nil {
		return "lookup failed"
	}
	return fmt.Sprintf("task %d: %s done=%v", task.ID, task.Title, task.Done)
}

func main() {
	repo := MemoryTasks{items: map[int]Task{1: {ID: 1, Title: "learn go", Done: false}}}
	ctx := context.Background()
	fmt.Println(describe(ctx, repo, 1))
	fmt.Println(describe(ctx, repo, 99))
}`,
          explanation: {
            ar: "مستودع وهمي وخدمة تفرّق غيابًا معروفًا عن فشل عام، بنفس عقد منفذ `SQL` إنتاجي لاحقًا.",
            en: "A fake repository and a service distinguishing known absence from general failure, under the same contract as a later production SQL implementation.",
          },
          expectedOutput:
            "task 1: learn go done=false; task 99 does not exist.",
        },
        table: {
          title: {
            ar: "جدول قرار: حدود بيانات آمنة",
            en: "Decision table: safe data boundaries",
          },
          headers: {
            ar: ["الحد", "القاعدة", "يحمي من", "احذر"],
            en: ["Boundary", "Rule", "Protects against", "Watch out"],
          },
          rows: [
            {
              cellsAr: [
                "`JSON` وارد",
                "فك صارم وحد حجم وتحقق دلالي",
                "حقن حقول واستنزاف",
                "شكل صالح لا يعني معنى صالحًا",
              ],
              cellsEn: [
                "Incoming JSON",
                "Strict decode, size limit, semantic validation",
                "Field injection and exhaustion",
                "Valid shape does not mean valid meaning",
              ],
            },
            {
              cellsAr: [
                "`JSON` صادر",
                "وسوم ثابتة وحقول مخفية",
                "كسر عملاء وتسريب أسرار",
                "`omitempty` قد يخفي صفرًا ذا معنى",
              ],
              cellsEn: [
                "Outgoing JSON",
                "Fixed tags, hidden fields",
                "Breaking clients, leaking secrets",
                "omitempty may hide a meaningful zero",
              ],
            },
            {
              cellsAr: [
                "استعلام `SQL`",
                "وسائط مكانية وسياق مهلة",
                "حقن وتعليق بلا حد",
                "تركيب سلاسل ولو لفرز",
              ],
              cellsEn: [
                "SQL query",
                "Placeholders and deadline context",
                "Injection and unbounded hanging",
                "String building even for sorting",
              ],
            },
            {
              cellsAr: [
                "تجميعة اتصالات",
                "حدود مفتوح وخامل وعمر",
                "إغراق قاعدة أو تسريب مقابض",
                "فتح تجميعة لكل طلب",
              ],
              cellsEn: [
                "Connection pool",
                "Open, idle, lifetime bounds",
                "Flooding database or leaking handles",
                "Opening a pool per request",
              ],
            },
            {
              cellsAr: [
                "معاملة",
                "تراجع مؤجل والتزام مفحوص",
                "حفظ جزئي فاسد",
                "تجاهل خطأ الالتزام",
              ],
              cellsEn: [
                "Transaction",
                "Deferred rollback, checked commit",
                "Corrupt partial save",
                "Ignoring commit error",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تركّب `SQL` بسلاسل أبدًا ولو لفرز أو حد",
            en: "Warning: never string-build SQL, even for sorting or limits",
          },
          body: {
            ar: "وسائط مكانية للقيم، وقائمة بيضاء صارمة لأسماء أعمدة فرز لا تقبل وسائط؛ تركيب واحد بمدخل عميل باب حقن كامل مهما بدا بريئًا.",
            en: "Placeholders for values, and a strict whitelist for sort column names that cannot take placeholders; one string build with client input is a full injection door however innocent it looks.",
          },
        },
      },
      {
        title: {
          ar: "معاملة ذرية بنمط تراجع مؤجل والتزام مفحوص",
          en: "An atomic transaction with deferred rollback and checked commit",
        },
        paragraphs: {
          ar: [
            "نمط معاملة على مخزن ذاكرة يحاكي العقد: بدء، وعمليات، وتراجع عند أي فشل يلغي الكل، والتزام عند نجاح كامل. في `database/sql` البنية نفسها بـ`BeginTx` و`tx.ExecContext` و`tx.Commit` وفحص خطأ الالتزام. تحويل مبلغ بين حسابين مثال كلاسيكي: خصم بلا إضافة فساد، والمعاملة تمنعه بنيويًا.",
            "معاملة طويلة تحتجز أقفالًا واتصالًا؛ اجعلها قصيرة بلا استدعاءات شبكة أو انتظار مستخدم داخلها، وحضّر كل التحقق قبل بدئها ما أمكن.",
          ],
          en: [
            "A transaction pattern over an in-memory store simulating the contract: begin, operations, rollback on any failure cancelling all, commit on full success. In database/sql the same structure uses BeginTx, tx.ExecContext, tx.Commit, and checking the commit error. Transferring an amount between accounts is the classic example: debit without credit is corruption, and the transaction prevents it structurally.",
            "A long transaction holds locks and a connection; keep it short with no network calls or user waiting inside, preparing all validation before it begins where possible.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"errors"
	"fmt"
)

type Accounts struct{ balances map[string]int }

func (a *Accounts) transfer(from, to string, amount int) error {
	if amount <= 0 {
		return errors.New("amount must be positive")
	}
	if a.balances[from] < amount {
		return errors.New("insufficient funds")
	}
	// Simulated transaction: snapshot, apply, rollback on failure.
	snapshot := map[string]int{}
	for k, v := range a.balances {
		snapshot[k] = v
	}
	rollback := func() { a.balances = snapshot }
	a.balances[from] -= amount
	if to == "" {
		rollback()
		return errors.New("destination required, rolled back")
	}
	a.balances[to] += amount
	return nil // commit: changes stand
}

func main() {
	acc := &Accounts{balances: map[string]int{"sara": 100, "omar": 50}}
	fmt.Println("transfer ok:", acc.transfer("sara", "omar", 30), acc.balances)
	fmt.Println("transfer bad:", acc.transfer("sara", "", 20), acc.balances)
	fmt.Println("transfer too much:", acc.transfer("omar", "sara", 500), acc.balances)
}`,
          explanation: {
            ar: "تحويل ناجح ثبت، ووجهة فارغة تراجعت فلم يتغير رصيد، ومتجاوز رُفض قبل أي تعديل — عقد ذرية كامل.",
            en: "A successful transfer stood, an empty destination rolled back changing no balance, and an overdraft was rejected before any mutation—a full atomicity contract.",
          },
          expectedOutput:
            "transfer ok: <nil> map[omar:80 sara:70]; transfer bad: destination required, rolled back map[omar:80 sara:70]; transfer too much: insufficient funds map[omar:80 sara:70].",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: افحص خطأ الالتزام كأي خطأ",
            en: "Note: check the commit error like any error",
          },
          body: {
            ar: "التزام فاشل يعني لا شيء حُفظ رغم نجاح كل عملية؛ تجاهل خطأه إبلاغ نجاح كاذب للمستخدم، وهو من أخطر أخطاء بيانات الإنتاج صمتًا.",
            en: "A failed commit means nothing saved despite every operation succeeding; ignoring its error reports false success to the user, among production data's most silently dangerous bugs.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: فتح تجميعة اتصالات لكل طلب أو نسيان حدودها",
          en: "Trap: opening a connection pool per request or forgetting its bounds",
        },
        body: {
          ar: "`sql.DB` تجميعة تُفتح مرة وتُشارك؛ فتحها لكل طلب يهدر اتصالات، وبلا حدود تغرق قاعدة البيانات عند ذروة. هيّئها عند بدء الخدمة بحدود محسوبة.",
          en: "sql.DB is a pool opened once and shared; opening per request wastes connections, and unbounded it floods the database at peak. Configure it at service start with calculated bounds.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: نسيان فحص `rows.Err` بعد حلقة قراءة",
          en: "Trap: forgetting to check rows.Err after a read loop",
        },
        body: {
          ar: "حلقة تنتهي قد تخفي خطأ شبكة قطع النتائج منتصفها فيبدو الناقص كاملًا. افحص `rows.Err()` بعد الحلقة دائمًا قبل استخدام النتائج.",
          en: "A finishing loop may hide a network error cutting results midway, making partial look complete. Always check rows.Err() after the loop before using results.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: تركيب `SQL` بمدخل عميل ولو في فرز أو بحث",
          en: "Security trap: string-building SQL with client input, even in sorting or search",
        },
        body: {
          ar: "وسائط مكانية لكل قيمة، وقائمة بيضاء لأسماء أعمدة واتجاهات فرز؛ أي تركيب سلاسل بمدخل خارجي حقن محتمل مهما ضاق موضعه.",
          en: "Placeholders for every value, and a whitelist for sort column names and directions; any string building with external input is potential injection however narrow its spot.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: فك طلب صارم بتحقق دلالي كامل",
          en: "Exercise 1: strict request decoding with full semantic validation",
        },
        prompt: {
          ar: "اكتب فك طلب تسجيل بصرامة: بريد وكلمة مرور وعمر، ارفض حقولًا مجهولة وبيانات زائدة، وتحقق دلاليًا من بريد يحوي `@` وكلمة مرور ثمانية أحرف فأكثر وعمر بين 13 و120، بأخطاء مجال واضحة.",
          en: "Write strict signup request decoding: email, password, and age; reject unknown fields and trailing data; semantically validate email containing @, password of eight-plus characters, and age between 13 and 120, with clear domain errors.",
        },
        requirements: {
          ar: [
            "فك صارم بحقول مجهولة وبيانات زائدة مرفوضتين.",
            "تحقق دلالي منفصل عن الفك لكل حقل بقاعدة واضحة.",
            "حالات خرج: صالح، وحقل محقون، وكلمة قصيرة، وعمر خارج نطاق.",
          ],
          en: [
            "Strict decoding with unknown fields and trailing data rejected.",
            "Semantic validation separate from decoding, per field with a clear rule.",
            "Output cases: valid, injected field, short password, out-of-range age.",
          ],
        },
        hint: {
          ar: "افصل خطوتين: فك شكل صارم أولًا، ثم دالة تحقق معنى ترجع أول خطأ واضح.",
          en: "Separate two steps: strict shape decoding first, then a meaning-validation function returning the first clear error.",
        },
        solution: {
          language: "go",
          code: `package main

import (
	"bytes"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"strings"
)

type Signup struct {
	Email    string \`json:"email"\`
	Password string \`json:"password"\`
	Age      int    \`json:"age"\`
}

func decodeSignup(data []byte) (Signup, error) {
	dec := json.NewDecoder(bytes.NewReader(data))
	dec.DisallowUnknownFields()
	var s Signup
	if err := dec.Decode(&s); err != nil {
		return Signup{}, errors.New("invalid request shape")
	}
	if err := dec.Decode(&struct{}{}); err != io.EOF {
		return Signup{}, errors.New("trailing data")
	}
	if !strings.Contains(s.Email, "@") {
		return Signup{}, errors.New("invalid email")
	}
	if len(s.Password) < 8 {
		return Signup{}, errors.New("password too short")
	}
	if s.Age < 13 || s.Age > 120 {
		return Signup{}, errors.New("age out of range")
	}
	return s, nil
}

func main() {
	cases := []string{
		\`{"email":"sara@example.com","password":"longenough","age":25}\`,
		\`{"email":"sara@example.com","password":"longenough","age":25,"admin":true}\`,
		\`{"email":"sara@example.com","password":"short","age":25}\`,
		\`{"email":"sara@example.com","password":"longenough","age":9}\`,
	}
	for _, c := range cases {
		s, err := decodeSignup([]byte(c))
		fmt.Println(s.Email, "err:", err)
	}
}`,
          explanation: {
            ar: "شكل صارم رفض الحقن، وتحقق معنى رفض قصيرًا وخارج نطاق، وصالح وحده مرّ كاملًا.",
            en: "Strict shape rejected injection, meaning validation rejected short and out-of-range, and only the valid case passed fully.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مستودع مهام بذاكرة وترجمة أخطاء وسياق",
          en: "Exercise 2: a task repository with memory, error translation, and context",
        },
        prompt: {
          ar: "ابنِ مستودع مهام بذاكرة خلف واجهة مجال: إنشاء بمعرّف متزايد، وجلب بمعرّف يترجم الغياب لحارس، وإكمال مهمة يرفض المكتملة أصلًا، وكل عملية تحترم سياقًا ملغيًا.",
          en: "Build an in-memory task repository behind a domain interface: creation with incrementing ID, fetch by ID translating absence to a sentinel, completing a task rejecting already-completed, every operation respecting a cancelled context.",
        },
        requirements: {
          ar: [
            "واجهة مجال بلا أنواع تخزين في توقيعاتها.",
            "غياب يترجم لحارس `ErrNotFound` يفحص بـ`errors.Is`.",
            "سياق ملغي يوقف كل عملية قبل لمس البيانات.",
          ],
          en: [
            "Domain interface with no storage types in its signatures.",
            "Absence translated to an ErrNotFound sentinel checked via errors.Is.",
            "Cancelled context stops every operation before touching data.",
          ],
        },
        hint: {
          ar: "فحص `ctx.Err()` أول سطر في كل دالة مستودع، وحارس غياب واحد يشاركه الجلب والإكمال.",
          en: "Check ctx.Err() as the first line of every repository method; one absence sentinel shared by fetch and complete.",
        },
        solution: {
          language: "go",
          code: `package main

import (
	"context"
	"errors"
	"fmt"
)

var ErrNotFound = errors.New("task not found")

type Task struct {
	ID    int
	Title string
	Done  bool
}

type Repository interface {
	Create(ctx context.Context, title string) (Task, error)
	ByID(ctx context.Context, id int) (Task, error)
	Complete(ctx context.Context, id int) error
}

type MemoryRepo struct {
	next  int
	items map[int]Task
}

func NewMemoryRepo() *MemoryRepo {
	return &MemoryRepo{next: 1, items: map[int]Task{}}
}

func (r *MemoryRepo) Create(ctx context.Context, title string) (Task, error) {
	if err := ctx.Err(); err != nil {
		return Task{}, err
	}
	task := Task{ID: r.next, Title: title}
	r.items[task.ID] = task
	r.next++
	return task, nil
}

func (r *MemoryRepo) ByID(ctx context.Context, id int) (Task, error) {
	if err := ctx.Err(); err != nil {
		return Task{}, err
	}
	task, ok := r.items[id]
	if !ok {
		return Task{}, fmt.Errorf("task %d: %w", id, ErrNotFound)
	}
	return task, nil
}

func (r *MemoryRepo) Complete(ctx context.Context, id int) error {
	task, err := r.ByID(ctx, id)
	if err != nil {
		return err
	}
	if task.Done {
		return errors.New("task already completed")
	}
	task.Done = true
	r.items[id] = task
	return nil
}

func main() {
	repo := NewMemoryRepo()
	ctx := context.Background()
	task, _ := repo.Create(ctx, "learn go")
	fmt.Println("created:", task)
	fmt.Println("complete:", repo.Complete(ctx, task.ID))
	fmt.Println("complete again:", repo.Complete(ctx, task.ID))
	_, err := repo.ByID(ctx, 99)
	fmt.Println("missing is not found:", errors.Is(err, ErrNotFound))
	cancelled, cancel := context.WithCancel(context.Background())
	cancel()
	_, err = repo.Create(cancelled, "never")
	fmt.Println("cancelled create:", err)
}`,
          explanation: {
            ar: "إنشاء وجلب وإكمال بعقد مجال نظيف، وغياب بحارس، وسياق ملغي أوقف الإنشاء قبل أي بيانات.",
            en: "Create, fetch, and complete under a clean domain contract, absence via sentinel, and cancelled context stopping creation before any data.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`JSON` وارد بفك صارم وحد حجم وتحقق معنى منفصل عن الشكل.",
      "عقد صادر بوسوم ثابتة وحقول حساسة مخفية ومبالغ صحيحة الوحدات.",
      "`SQL` بوسائط مكانية وسياق مهلة وتجميعة مهيأة بحدود مرة واحدة.",
      "معاملة ذرية بتراجع مؤجل والتزام مفحوص وقصيرة بلا انتظار خارجي.",
      "مستودع يفصل تخزينًا عن منطق ويترجم أخطاءه لحراس مجال.",
    ],
    takeawaysEn: [
      "Incoming JSON with strict decoding, size limit, and meaning validation separate from shape.",
      "Output contract with fixed tags, hidden sensitive fields, and integer-unit money.",
      "SQL with placeholders, deadline context, and a once-configured bounded pool.",
      "Atomic transaction with deferred rollback, checked commit, short with no external waiting.",
      "A repository separating storage from logic, translating its errors to domain sentinels.",
    ],
    glossary: [
      {
        term: "Struct Tag",
        definition: {
          ar: "وسم يثبّت اسم حقل `JSON` الخارجي أو يخفيه أو يحذفه فارغًا بقرار واعٍ.",
          en: "A tag fixing a field's external JSON name, hiding it, or omitting it empty by conscious decision.",
        },
      },
      {
        term: "Strict Decoding",
        definition: {
          ar: "فك يرفض حقولًا مجهولة وبيانات زائدة وأنواعًا خاطئة عند حد الثقة.",
          en: "Decoding rejecting unknown fields, trailing data, and wrong types at the trust boundary.",
        },
      },
      {
        term: "Connection Pool",
        definition: {
          ar: "تجميعة اتصالات قاعدة مهيأة بحدود تُفتح مرة وتُشارك بأمان تزامنيًا.",
          en: "A bounded database connection pool opened once and shared concurrency-safely.",
        },
      },
      {
        term: "Transaction",
        definition: {
          ar: "وحدة ذرية تنجح عملياتها كلها أو تتراجع كلها، بالتزام مفحوص.",
          en: "An atomic unit whose operations all succeed or all roll back, with checked commit.",
        },
      },
      {
        term: "Repository",
        definition: {
          ar: "طبقة تجمع تخزين كيان خلف واجهة مجال وتترجم أخطاء التخزين لحراس.",
          en: "A layer gathering an entity's storage behind a domain interface, translating storage errors to sentinels.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// go-json-data-demo.js
// Simulates strict JSON decoding and a fixed output contract.
const user = { id: 1, name: "Sara", email: "sara@example.com" };
console.log("encoded:", JSON.stringify(user));
function decodeStrict(text, allowed) {
  const value = JSON.parse(text);
  for (const key of Object.keys(value)) {
    if (!allowed.includes(key)) throw new Error("unknown field " + key);
  }
  return value;
}
try {
  decodeStrict('{"id":2,"name":"Omar","admin":true}', ["id", "name", "email"]);
  console.log("injected field accepted (bad)");
} catch (e) {
  console.log("injected field rejected:", e.message);
}
console.log("SQL: placeholders only, never string building");
console.log("transaction: deferred rollback, checked commit");`,
    quiz: [
      {
        questionAr:
          "طلب تسجيل يحمل حقل `admin:true` لا يعرفه التركيب فيُتجاهل بصمت ثم تفسره طبقة لاحقة صلاحية. ما الحل عند الحدود؟",
        questionEn:
          "A signup request carries an admin:true field unknown to the struct, silently ignored, then a later layer interprets it as privilege. Boundary fix?",
        optionsAr: [
          "إضافة حقل `admin` للتركيب حتى لا يكون مجهولًا",
          "فك صارم بـ`DisallowUnknownFields` يرفض الحقل المحقون من أول خط",
          "تسجيل الحقل المجهول ومتابعة الطلب كالمعتاد",
          "حذف الحقل يدويًا من نص `JSON` قبل الفك",
        ],
        optionsEn: [
          "Adding an admin field to the struct so it is not unknown",
          "Strict decoding with DisallowUnknownFields rejecting the injected field at the first line",
          "Logging the unknown field and continuing the request as usual",
          "Manually deleting the field from JSON text before decoding",
        ],
        answer: 1,
        explanationAr:
          "الرفض الصارم عند حد الثقة يجعل حقن الصلاحية مرئيًا ومرفوضًا بدل تمريره صامتًا لطبقات قد تفسره.",
        explanationEn:
          "Strict rejection at the trust boundary makes privilege injection visible and refused instead of passing silently to layers that might interpret it.",
      },
      {
        questionAr:
          "استعلام بحث يركّب اسم مستخدم واردًا في نص `SQL` فيستخرج مهاجم جداول كاملة. ما القاعدة المنتهكة؟",
        questionEn:
          "A search query string-builds an incoming username into SQL text and an attacker extracts whole tables. What rule is broken?",
        optionsAr: [
          "تشفير اسم المستخدم قبل تركيبه في الاستعلام",
          "تحديد طول اسم المستخدم وحده يكفي لمنع الحقن",
          "إخفاء رسالة خطأ قاعدة البيانات عن العميل فقط",
          "وسائط مكانية لكل قيمة واردة أبدًا تركيب سلاسل، وقائمة بيضاء لما لا يقبل وسيطًا",
        ],
        optionsEn: [
          "Encrypting the username before building it into the query",
          "Limiting username length alone suffices to prevent injection",
          "Only hiding the database error message from the client",
          "Placeholders for every incoming value, never string building, and a whitelist for what cannot take a placeholder",
        ],
        answer: 3,
        explanationAr:
          "الحقن يُمنع بنيويًا بفصل الكود عن البيانات عبر وسائط، لا بتنقية نصية هشة أو إخفاء أخطاء.",
        explanationEn:
          "Injection is prevented structurally by separating code from data via placeholders, not fragile text sanitizing or error hiding.",
      },
      {
        questionAr:
          "تحويل مبلغ خصم من حساب ثم فشل الإضافة فبقي المال مفقودًا. ما النمط الناقص؟",
        questionEn:
          "An amount transfer debited one account then credit failed, leaving money lost. What pattern is missing?",
        optionsAr: [
          "معاملة ذرية بتراجع مؤجل والتزام مفحوص تنجح كلها أو تتراجع كلها",
          "إعادة محاولة الإضافة حتى تنجح مهما طال",
          "تسجيل الخصم في ملف لتعويضه يدويًا لاحقًا",
          "خصم مبلغ أصغر حتى يقل احتمال الفشل",
        ],
        optionsEn: [
          "An atomic transaction with deferred rollback and checked commit, all succeeding or all rolling back",
          "Retrying the credit until it succeeds however long",
          "Logging the debit to a file for manual compensation later",
          "Debiting a smaller amount to reduce failure probability",
        ],
        answer: 0,
        explanationAr:
          "الذرية عقد المعاملة: لا حالة وسطى فاسدة مرئية أو محفوظة، والتراجع يلغي الخصم عند فشل أي خطوة.",
        explanationEn:
          "Atomicity is the transaction contract: no corrupt intermediate state visible or saved, rollback cancelling the debit when any step fails.",
      },
      {
        questionAr:
          "كل طلب يفتح تجميعة اتصالات قاعدة جديدة بلا حدود فتنهار القاعدة عند ذروة. ما التهيئة الصحيحة؟",
        questionEn:
          "Every request opens a new unbounded database connection pool and the database collapses at peak. Correct configuration?",
        optionsAr: [
          "تجميعة لكل مستخدم حتى تعزل الطلبات",
          "حدود ضخمة حتى لا ينتظر أي طلب أبدًا",
          "تجميعة واحدة عند بدء الخدمة بحدود مفتوح وخامل وعمر محسوبة لقدرة القاعدة",
          "اتصال واحد مشترك بلا تجميعة لكل الخدمة",
        ],
        optionsEn: [
          "A pool per user to isolate requests",
          "Huge bounds so no request ever waits",
          "One pool at service start with open, idle, and lifetime bounds calculated for database capacity",
          "One shared connection with no pool for the whole service",
        ],
        answer: 2,
        explanationAr:
          "`sql.DB` تجميعة مصممة للمشاركة الآمنة؛ فتحها مرة بحدود يحمي القاعدة والخدمة معًا عند الذروة.",
        explanationEn:
          "sql.DB is a pool designed for safe sharing; opening once with bounds protects database and service together at peak.",
      },
    ],
  },
  {
    slug: "go-testing",
    titleAr:
      "الاختبار في `Go`: اختبارات جدولية وفرعية، ووهميات بواجهات، وقياسات أداء، واختبار ضبابي، وتغطية وكاشف سباق",
    titleEn:
      "Testing in Go: table-driven and subtests, interface fakes, benchmarks, fuzz testing, coverage, and the race detector",
    summaryAr:
      "الاختبار في `Go` مدمج في الأدوات لا مكتبة خارجية: حزمة `testing` و`go test` واختبارات جدولية بحالات مسماة وفرعية، وقياسات أداء (`Benchmarks`)، واختبار ضبابي (`Fuzzing`) يكتشف مداخل كاسرة، وتغطية تقيس ما لم يُختبر، وكاشف سباق يفضح تزامنًا غير آمن. واجهات صغيرة تجعل الوهميات سهلة بلا أطر محاكاة ثقيلة، و`httptest` يختبر معالجات دون شبكة. نتعلم كتابة اختبارات تقرأ كمواصفات، وتسمية حالات تكشف قصدها، وقياس أداء بلا خداع ذاتي، وبوابات `CI` تجعل الاختبار عادة لا حدثًا.",
    summaryEn:
      "Testing in Go is built into the tooling, not an external library: the testing package and go test, table-driven tests with named subtest cases, benchmarks, fuzz testing discovering breaking inputs, coverage measuring what is untested, and a race detector exposing unsafe concurrency. Small interfaces make fakes easy without heavy mocking frameworks, and httptest tests handlers without network. We learn writing tests that read as specifications, naming cases revealing intent, measuring performance without self-deception, and CI gates making testing a habit, not an event.",
    duration: "70 دقيقة",
    source: "https://go.dev/doc/tutorial/add-a-test",
    prerequisitesAr: [
      "درس الواجهات والمستودع الوهمي من درس البيانات.",
      "درس التزامن وكاشف السباق من مشروع الوحدة الثانية.",
      "قدرة على تشغيل أوامر `go` في وحدة وقراءة خرج فشل.",
    ],
    prerequisitesEn: [
      "The interfaces lesson and the fake repository from the data lesson.",
      "The concurrency lesson and race detector from the unit 2 project.",
      "Ability to run go commands in a module and read failure output.",
    ],
    objectivesAr: [
      "كتابة اختبارات جدولية بحالات مسماة وفرعية تقرأ كمواصفات.",
      "اختبار أخطاء بحراس `errors.Is` لا بمقارنة نصوص رسائل.",
      "بناء وهميات بواجهات صغيرة واختبار معالجات بـ`httptest`.",
      "قياس أداء بقياسات صحيحة وتفسير زمن وتخصيصات بلا خداع.",
      "توظيف اختبار ضبابي وتغطية وكاشف سباق كبوابات جودة.",
    ],
    objectivesEn: [
      "Write table-driven tests with named subtest cases reading as specifications.",
      "Test errors via errors.Is sentinels, not message-text comparison.",
      "Build fakes via small interfaces and test handlers with httptest.",
      "Measure performance with correct benchmarks interpreting time and allocations without deception.",
      "Employ fuzz testing, coverage, and the race detector as quality gates.",
    ],
    explanationAr: [
      "الاختبار الجدولي نمط `Go` الأشهر: شريحة حالات لكل منها اسم ومدخل ومتوقع، وحلقة تشغّل كل حالة اختبارًا فرعيًا `t.Run` باسمها، فيظهر الفشل باسم الحالة لا برقم سطر غامض. حالات تشمل نجاحًا وحدودًا وفشلًا متوقعًا، وأسماء تصف قصدًا: «يرفض مبلغًا سالبًا» لا «حالة 3». اختبار فرعي يمكن تشغيله وحده بـ`-run` أثناء التصحيح، ومتوازيًا بـ`t.Parallel` عند استقلال حقيقي. مساعدات اختبار تستدعي `t.Helper()` حتى يشير الفشل لموقع الاستدعاء لا داخل المساعد.",
      "اختبر السلوك لا التنفيذ: مدخلات ومخرجات وأخطاء بحراس، لا حقول خاصة أو ترتيب استدعاءات داخلية ينكسر عند إعادة هيكلة بريئة. وهمي بواجهة صغيرة يتحكم بالنجاح والفشل والبطء حتميًا، أصدق وأسرع من قاعدة أو شبكة حقيقية في اختبار وحدة، مع اختبارات تكامل منفصلة قليلة تثبت الأسلاك الحقيقية. معالجات `HTTP` تُختبر بـ`httptest` طلبًا ومسجلًا دون منفذ. وبيانات اختبار في `testdata` عند الحاجة، وملفات ذهبية (`Golden Files`) لخرج كبير يقارن حرفيًا ويُحدّث بقرار واعٍ لا تلقائيًا عند كل فشل.",
      "قياس الأداء (`Benchmark`) دالة `BenchmarkX(b *testing.B)` تكرر العمل `b.N` مرة يضبطها الإطار لقياس مستقر، مع `b.ReportAllocs()` لتخصيصات، وإيقاف مؤقت حول إعداد لا يُقاس. نتيجة `ns/op` و`B/op` و`allocs/op` تقارن قبل تغيير وبعده على الجهاز نفسه، لا أرقامًا مطلقة تتباهى بها. احذر قياسًا يخدع: نتيجة غير مستخدمة يحذفها المترجم، وإعداد داخل الحلقة يقيس الإعداد لا العمل، وذاكرة مؤقتة دافئة تخفي كلفة باردة. قياس صحيح سؤال محدد وفرضية قبل التشغيل.",
      "الاختبار الضبابي (`Fuzzing`) يولّد مداخل عشوائية موجهة بالتغطية لدالة هدف ببذور بداية، فيكتشف انهيارات ومداخل كاسرة لم تتخيلها، خاصة في محللات وفك ترميز حدود. مدخل كاسر يُحفظ ملفًا في `testdata/fuzz` فيصبح اختبار انحدار دائمًا. التغطية (`-cover`) تقيس أسطرًا نُفذت لا صحة تأكيدات؛ نسبة عالية بلا حالات فشل وهم أمان، ونسبة منخفضة في منطق حرج إنذار حقيقي. وكاشف السباق `-race` بوابة إلزامية لكود تزامن في `CI`، مع اختبارات سريعة تعمل في ثوانٍ حتى تُشغَّل دائمًا لا عند الإصدار فقط.",
    ],
    explanationEn: [
      "The table-driven test is Go's most famous pattern: a slice of cases each with name, input, and expected, and a loop running each as a subtest t.Run under its name, so failure appears by case name, not a mysterious line number. Cases cover success, boundaries, and expected failure, with names describing intent: 'rejects negative amount', not 'case 3'. A subtest can run alone via -run while debugging, and in parallel via t.Parallel when truly independent. Test helpers call t.Helper() so failure points at the call site, not inside the helper.",
      "Test behavior, not implementation: inputs, outputs, and sentinel errors, not private fields or internal call order breaking on innocent refactoring. A fake via a small interface controls success, failure, and slowness deterministically, truer and faster than a real database or network in a unit test, with a few separate integration tests proving real wiring. HTTP handlers test via httptest request and recorder without a port. Test data lives in testdata when needed, and golden files for large output compare literally, updated by conscious decision, not automatically at every failure.",
      "A benchmark is a BenchmarkX(b *testing.B) function repeating work b.N times adjusted by the framework for stable measurement, with b.ReportAllocs() for allocations and timer pauses around unmeasured setup. Results in ns/op, B/op, and allocs/op compare before and after a change on the same machine, not absolute numbers to boast about. Beware deceptive benchmarks: an unused result deleted by the compiler, setup inside the loop measuring setup not work, and warm caches hiding cold cost. A correct benchmark is a specific question and hypothesis before running.",
      "Fuzz testing generates coverage-guided random inputs for a target function with seed corpus, discovering crashes and breaking inputs you never imagined, especially in parsers and boundary decoders. A breaking input is saved under testdata/fuzz becoming a permanent regression test. Coverage (-cover) measures executed lines, not assertion correctness; a high percentage without failure cases is a safety illusion, and low coverage in critical logic is a real alarm. The race detector -race is a mandatory CI gate for concurrency code, with fast tests running in seconds so they run always, not only at release.",
    ],
    sections: [
      {
        title: {
          ar: "اختبار جدولي بحالات مسماة وأخطاء بحراس",
          en: "A table-driven test with named cases and sentinel errors",
        },
        paragraphs: {
          ar: [
            "دالة خصم تُختبر بجدول حالات نجاح وحدود وفشل، وكل حالة اختبار فرعي باسم قصدها، والخطأ يفحص بحارس لا نص رسالة. هذا الملف بصيغة `_test.go` يعيش بجانب الكود ويشغّله `go test`. لاحظ أن الحالات توثق مواصفة الدالة أفضل من تعليق؛ قارئ جديد يقرأ الجدول فيفهم العقد كاملًا.",
            "أضف حالة عند كل عيب يُكتشف قبل إصلاحه، فيصبح الجدول ذاكرة انحدار متنامية تمنع عودة أخطاء قديمة بصمت.",
          ],
          en: [
            "A discount function tested by a table of success, boundary, and failure cases, each a subtest named by intent, error checked by sentinel not message text. This _test.go file lives beside the code and runs via go test. Note the cases document the function's specification better than a comment; a new reader reads the table and understands the full contract.",
            "Add a case for every discovered defect before fixing it, so the table becomes growing regression memory preventing old bugs silently returning.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"errors"
	"fmt"
)

var ErrInvalidAmount = errors.New("invalid amount")

func discountedPrice(price, percent int) (int, error) {
	if price < 0 || percent < 0 || percent > 100 {
		return 0, ErrInvalidAmount
	}
	return price - price*percent/100, nil
}

// In a real project this table lives in price_test.go and runs with go test.
func main() {
	cases := []struct {
		name    string
		price   int
		percent int
		want    int
		wantErr bool
	}{
		{"no discount", 100, 0, 100, false},
		{"half price", 100, 50, 50, false},
		{"full discount", 100, 100, 0, false},
		{"negative price rejected", -1, 10, 0, true},
		{"percent over 100 rejected", 100, 101, 0, true},
	}
	for _, tc := range cases {
		got, err := discountedPrice(tc.price, tc.percent)
		pass := got == tc.want && (err != nil) == tc.wantErr
		if tc.wantErr && !errors.Is(err, ErrInvalidAmount) {
			pass = false
		}
		fmt.Printf("%s: pass=%v got=%d err=%v\\n", tc.name, pass, got, err)
	}
}`,
          explanation: {
            ar: "جدول حالات نجاح وحدود وفشل بأسماء قصد، وخطأ بحارس، بصيغة تحاكي اختبارًا جدوليًا حقيقيًا يعيش في ملف `_test.go`.",
            en: "A table of success, boundary, and failure cases with intent names and sentinel error, in a form simulating a real table test living in a _test.go file.",
          },
          expectedOutput:
            "Five lines, each pass=true: no discount, half price, full discount, negative price rejected, percent over 100 rejected.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أسماء حالات تصف قصدًا لا ترقيمًا",
            en: "Note: case names describe intent, not numbering",
          },
          body: {
            ar: "«يرفض مبلغًا سالبًا» يخبر القارئ والفشل معًا؛ «حالة 3» لا تخبر أحدًا. الاسم جزء من مواصفة الاختبار لا زينة.",
            en: "'Rejects negative amount' informs reader and failure together; 'case 3' informs nobody. The name is part of the test specification, not decoration.",
          },
        },
      },
      {
        title: {
          ar: "قياس أداء صحيح وتفسير تخصيصات",
          en: "A correct benchmark and interpreting allocations",
        },
        paragraphs: {
          ar: [
            "قياس بناء سلسلة بتراكم مقابل `strings.Builder`، بنتيجة تُستخدم حتى لا يحذفها المترجم، وتقرير تخصيصات يكشف فرقًا بنيويًا. في مشروع حقيقي هذه دوال `Benchmark` في ملف اختبار تشغّل بـ`go test -bench . -benchmem`. الرقم المطلق يختلف بجهاز، والفرق النسبي بين طريقتين على الجهاز نفسه هو القرار.",
            "لا تحسّن بلا قياس قبل وبعد؛ حدس الأداء يخطئ كثيرًا، وقياس خادع أسوأ من لا قياس لأنه يمنح ثقة كاذبة لقرار خاطئ.",
          ],
          en: [
            "Benchmarking string building by concatenation versus strings.Builder, with a used result so the compiler does not delete it, and allocation reporting revealing a structural difference. In a real project these are Benchmark functions in a test file run via go test -bench . -benchmem. Absolute numbers vary by machine; the relative difference between two approaches on the same machine is the decision.",
            "Never optimize without before-and-after measurement; performance intuition errs often, and a deceptive benchmark is worse than none because it lends false confidence to a wrong decision.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"fmt"
	"strings"
	"time"
)

func concatLoop(parts []string) string {
	s := ""
	for _, p := range parts {
		s += p
	}
	return s
}

func builderLoop(parts []string) string {
	var b strings.Builder
	for _, p := range parts {
		b.WriteString(p)
	}
	return b.String()
}

func main() {
	parts := make([]string, 1000)
	for i := range parts {
		parts[i] = "x"
	}
	for _, tc := range []struct {
		name string
		fn   func([]string) string
	}{{"concat", concatLoop}, {"builder", builderLoop}} {
		start := time.Now()
		var out string
		for i := 0; i < 1000; i++ {
			out = tc.fn(parts)
		}
		fmt.Printf("%s: len=%d elapsed=%s\\n", tc.name, len(out), time.Since(start).Round(time.Millisecond))
	}
	fmt.Println("in a project: go test -bench . -benchmem for ns/op and allocs/op")
}`,
          explanation: {
            ar: "بناء سلسلة بتراكم مقابل بانٍ مخصص، ونتيجة مستخدمة تمنع حذف المترجم، وفرق زمني واضح على ألف جزء.",
            en: "String building by concatenation versus a dedicated builder, used result preventing compiler deletion, and a clear time difference over a thousand parts.",
          },
          expectedOutput:
            "concat and builder lines with len=1000 and elapsed times (builder typically far faster); final line naming the real benchmark command.",
        },
        table: {
          title: {
            ar: "جدول قرار: نوع الاختبار لكل سؤال",
            en: "Decision table: test type for each question",
          },
          headers: {
            ar: ["السؤال", "الأداة", "يثبت", "احذر"],
            en: ["Question", "Tool", "Proves", "Watch out"],
          },
          rows: [
            {
              cellsAr: [
                "منطق دالة وحالات حدود",
                "اختبار جدولي فرعي",
                "عقد سلوك كامل",
                "حالات نجاح فقط وهم أمان",
              ],
              cellsEn: [
                "Function logic and boundaries",
                "Table-driven subtests",
                "Full behavior contract",
                "Success-only cases are a safety illusion",
              ],
            },
            {
              cellsAr: [
                "معالج `HTTP` وحالاته",
                "`httptest`",
                "حالة وجسم وترويسات",
                "شبكة حقيقية تبطئ وتتذبذب",
              ],
              cellsEn: [
                "HTTP handler and statuses",
                "httptest",
                "Status, body, headers",
                "Real network slows and flakes",
              ],
            },
            {
              cellsAr: [
                "أداء مسار ساخن",
                "قياس `Benchmark`",
                "زمن وتخصيصات مقارنة",
                "نتيجة غير مستخدمة تُحذف",
              ],
              cellsEn: [
                "Hot-path performance",
                "Benchmark",
                "Comparative time and allocations",
                "Unused result gets deleted",
              ],
            },
            {
              cellsAr: [
                "محلل مداخل حدود",
                "اختبار ضبابي",
                "مداخل كاسرة غير متخيلة",
                "بذور ضعيفة تضيّق الاكتشاف",
              ],
              cellsEn: [
                "Boundary input parser",
                "Fuzz testing",
                "Unimagined breaking inputs",
                "Weak seeds narrow discovery",
              ],
            },
            {
              cellsAr: [
                "تزامن آمن",
                "كاشف `-race` في `CI`",
                "غياب سباقات مكتشفة",
                "تشغيل نادر يخفي سباقات متقطعة",
              ],
              cellsEn: [
                "Safe concurrency",
                "-race detector in CI",
                "Absence of detected races",
                "Rare runs hide intermittent races",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تغطية عالية بلا حالات فشل وهم أمان",
            en: "Warning: high coverage without failure cases is a safety illusion",
          },
          body: {
            ar: "تنفيذ كل سطر مرة لا يثبت صحة تأكيد واحد؛ غطِّ حالات فشل وحدود وإلغاء، وراجع ما لم يُغطَّ في منطق حرج بدل مطاردة نسبة مئوية.",
            en: "Executing every line once proves no assertion correct; cover failure, boundary, and cancellation cases, and review what is uncovered in critical logic instead of chasing a percentage.",
          },
        },
      },
      {
        title: {
          ar: "وهمي واجهة واختبار خدمة بلا بنية حقيقية",
          en: "An interface fake and service testing without real infrastructure",
        },
        paragraphs: {
          ar: [
            "خدمة تعتمد واجهة مستودع صغيرة تُختبر بوهمي يتحكم بالنجاح والغياب والفشل، فتعمل الاختبارات في ميلي ثوانٍ بلا قاعدة أو شبكة. اختبار تكامل منفصل قليل يثبت المنفذ الحقيقي، ولا يختلط النوعان في سرعة أو غرض. هذا هو عائد تصميم الواجهات الصغيرة الذي رأيناه طوال الكورس.",
            "وهمي يطابق عقد الحقيقي بما فيه أخطاء حراس وسياق ملغي؛ وهمي متفائل دائمًا يخفي مسارات فشل الخدمة حتى الإنتاج.",
          ],
          en: [
            "A service depending on a small repository interface tests with a fake controlling success, absence, and failure, so tests run in milliseconds without database or network. A few separate integration tests prove the real implementation; the two kinds never mix in speed or purpose. This is the payoff of small-interface design seen throughout the course.",
            "A fake matches the real contract including sentinel errors and cancelled context; an always-optimistic fake hides the service's failure paths until production.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"context"
	"errors"
	"fmt"
)

var ErrNotFound = errors.New("not found")

type User struct{ Name string }

type UserStore interface {
	ByID(ctx context.Context, id int) (User, error)
}

type FakeStore struct {
	users map[int]User
	err   error
}

func (f FakeStore) ByID(ctx context.Context, id int) (User, error) {
	if f.err != nil {
		return User{}, f.err
	}
	u, ok := f.users[id]
	if !ok {
		return User{}, ErrNotFound
	}
	return u, nil
}

func greeting(ctx context.Context, store UserStore, id int) string {
	u, err := store.ByID(ctx, id)
	if errors.Is(err, ErrNotFound) {
		return "guest"
	}
	if err != nil {
		return "unavailable"
	}
	return "hello " + u.Name
}

func main() {
	ctx := context.Background()
	okStore := FakeStore{users: map[int]User{1: {Name: "Sara"}}}
	fmt.Println(greeting(ctx, okStore, 1))
	fmt.Println(greeting(ctx, okStore, 99))
	downStore := FakeStore{err: errors.New("store down")}
	fmt.Println(greeting(ctx, downStore, 1))
}`,
          explanation: {
            ar: "خدمة تُختبر بثلاث حالات وهمي حتمية: نجاح وغياب وفشل تخزين، بلا أي بنية حقيقية.",
            en: "A service tested in three deterministic fake cases: success, absence, and storage failure, with no real infrastructure.",
          },
          expectedOutput: "hello Sara; guest; unavailable.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبارات سريعة تُشغَّل دائمًا",
            en: "Tip: fast tests run always",
          },
          body: {
            ar: "مجموعة اختبار تنتهي في ثوانٍ بوابة عند كل تغيير؛ بطيئة بدقائق تُتخطى حتى الإصدار حيث يكتشف العيب متأخرًا ومكلفًا.",
            en: "A test suite finishing in seconds gates every change; a slow one taking minutes gets skipped until release, where defects are discovered late and expensively.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: اختبار تنفيذ داخلي ينكسر عند إعادة هيكلة بريئة",
          en: "Trap: testing internal implementation breaking on innocent refactoring",
        },
        body: {
          ar: "تأكيد حقول خاصة أو ترتيب استدعاءات يجعل الاختبار عبئًا ضد التحسين. اختبر سلوكًا خارجيًا: مدخل ومخرج وخطأ وحالة مرئية.",
          en: "Asserting private fields or call order makes tests a burden against improvement. Test external behavior: input, output, error, and visible state.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: قياس أداء بنتيجة غير مستخدمة أو إعداد داخل الحلقة",
          en: "Trap: benchmarking an unused result or setup inside the loop",
        },
        body: {
          ar: "مترجم يحذف عملًا ميتًا فيقيس فراغًا، وإعداد داخل حلقة يقيس إعدادًا. استخدم النتيجة وأخرج الإعداد وأوقف المؤقت حوله.",
          en: "A compiler deletes dead work measuring emptiness, and setup inside the loop measures setup. Use the result, move setup out, and pause the timer around it.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: بيانات اختبار حقيقية حساسة في مستودع الكود",
          en: "Security trap: real sensitive test data in the code repository",
        },
        body: {
          ar: "نسخ إنتاج في اختبارات تسرب أسرارًا وبيانات أشخاص لكل من يصل للمستودع. بيانات مصنعة واقعية الشكل بلا أي حقيقي، وملفات ذهبية مراجعة قبل الالتزام.",
          en: "Production copies in tests leak secrets and personal data to everyone with repository access. Fabricated realistic-shaped data with nothing real, and golden files reviewed before committing.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: اختبار جدولي لدالة تحقق بريد وحدود",
          en: "Exercise 1: a table test for email validation and boundaries",
        },
        prompt: {
          ar: "اكتب دالة تحقق بريد بسيطة وجدول حالات مسماة: صالح، وبلا `@`، ونطاق فارغ، ومسافات، وفارغ، وطويل جدًا، بصيغة تحاكي اختبارات فرعية وتطبع نجاح كل حالة.",
          en: "Write a simple email validation function and a named-case table: valid, missing @, empty domain, spaces, empty, and too long, in a form simulating subtests printing each case's pass.",
        },
        requirements: {
          ar: [
            "أسماء حالات تصف قصد كل حالة لا ترقيمها.",
            "حالات حدود وفشل أكثر من حالات نجاح.",
            "خرج يثبت نجاح كل حالة أو يسمي الفاشلة بوضوح.",
          ],
          en: [
            "Case names describing each case's intent, not numbering.",
            "More boundary and failure cases than success cases.",
            "Output proving each case passes or clearly naming the failing one.",
          ],
        },
        hint: {
          ar: "قواعد بسيطة معلنة: `@` واحد، وجزآن غير فارغين، وبلا مسافات، وحد طول؛ الجدول يختبر كل قاعدة بحالة.",
          en: "Simple declared rules: exactly one @, both parts non-empty, no spaces, length bound; the table tests each rule with a case.",
        },
        solution: {
          language: "go",
          code: `package main

import (
	"fmt"
	"strings"
)

func validEmail(email string) bool {
	if len(email) == 0 || len(email) > 254 {
		return false
	}
	if strings.Contains(email, " ") {
		return false
	}
	local, domain, found := strings.Cut(email, "@")
	if !found || local == "" || domain == "" {
		return false
	}
	if strings.Contains(domain, "@") {
		return false
	}
	return strings.Contains(domain, ".")
}

func main() {
	cases := []struct {
		name  string
		email string
		want  bool
	}{
		{"valid address", "sara@example.com", true},
		{"missing at sign", "sara.example.com", false},
		{"empty domain", "sara@", false},
		{"empty local part", "@example.com", false},
		{"contains spaces", "sara ahmed@example.com", false},
		{"empty string", "", false},
		{"domain without dot", "sara@localhost", false},
	}
	for _, tc := range cases {
		got := validEmail(tc.email)
		fmt.Printf("%s: pass=%v\\n", tc.name, got == tc.want)
	}
}`,
          explanation: {
            ar: "سبع حالات قصدية غطت كل قاعدة تحقق، وكلها ناجحة بصيغة جدول اختبار فرعي حقيقي.",
            en: "Seven intent cases covered every validation rule, all passing in real subtest-table form.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: قياس مقارنة طريقتي بحث وتفسير",
          en: "Exercise 2: benchmarking two search approaches and interpreting",
        },
        prompt: {
          ar: "قارن بحثًا خطيًا وبحثًا ثنائيًا على شريحة مرتبة كبيرة بتكرارات كثيرة، واطبع زمن كل منهما ونتيجته، وفسّر في تعليق متى يفوز كل منهما ومتى لا يهم الفرق.",
          en: "Compare linear and binary search over a large sorted slice with many repetitions, printing each one's time and result, and explain in a comment when each wins and when the difference does not matter.",
        },
        requirements: {
          ar: [
            "نتيجة مستخدمة ومطبوعة حتى لا يحذف المترجم العمل.",
            "بيانات مرتبة فعلًا للبحث الثنائي وحجم كبير يظهر الفرق.",
            "تعليق تفسير يربط الفوز بحجم البيانات وتكرار البحث.",
          ],
          en: [
            "Result used and printed so the compiler does not delete the work.",
            "Truly sorted data for binary search and a large size revealing the difference.",
            "Interpretation comment tying the win to data size and search frequency.",
          ],
        },
        hint: {
          ar: "ابحث عن عنصر قرب النهاية حتى يعاني الخطي كاملًا، وكرر بما يكفي لقياس مستقر فوق ضجيج المؤقت.",
          en: "Search for an element near the end so linear suffers fully, repeating enough for stable measurement above timer noise.",
        },
        solution: {
          language: "go",
          code: `package main

import (
	"fmt"
	"slices"
	"time"
)

// Binary search wins on large sorted data searched repeatedly.
// For tiny slices or one-off searches, linear simplicity wins;
// sorting cost must also be paid before binary search helps.
func main() {
	data := make([]int, 100000)
	for i := range data {
		data[i] = i * 2
	}
	target := 199998
	start := time.Now()
	linearIdx := -1
	for rep := 0; rep < 1000; rep++ {
		linearIdx = slices.Index(data, target)
	}
	fmt.Println("linear index:", linearIdx, "elapsed:", time.Since(start).Round(time.Millisecond))
	start = time.Now()
	binaryIdx := -1
	for rep := 0; rep < 1000; rep++ {
		binaryIdx, _ = slices.BinarySearch(data, target)
	}
	fmt.Println("binary index:", binaryIdx, "elapsed:", time.Since(start).Round(time.Microsecond))
}`,
          explanation: {
            ar: "بحث ثنائي على مئة ألف عنصر أسرع بمراتب من خطي قرب النهاية، والتفسير يربط القرار بالحجم والتكرار وكلفة الفرز.",
            en: "Binary search over a hundred thousand elements is orders faster than linear near the end; interpretation ties the decision to size, frequency, and sorting cost.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اختبار جدولي بحالات مسماة فرعية مواصفة سلوك تقرأ وتُشغَّل بسرعة.",
      "اختبر سلوكًا وأخطاء بحراس، لا تنفيذًا داخليًا ينكسر عند هيكلة.",
      "وهميات واجهات صغيرة و`httptest` اختبار حتمي بلا بنية حقيقية.",
      "قياس أداء بنتيجة مستخدمة ومقارنة قبل وبعد على الجهاز نفسه.",
      "ضبابي وتغطية وكاشف سباق بوابات جودة، وسرعة تجعلها عادة دائمة.",
    ],
    takeawaysEn: [
      "Table-driven named subtests are a behavior specification that reads and runs fast.",
      "Test behavior and sentinel errors, not internal implementation breaking on refactoring.",
      "Small-interface fakes and httptest give deterministic testing without real infrastructure.",
      "Benchmarking with a used result and before/after comparison on the same machine.",
      "Fuzz, coverage, and race detector as quality gates; speed makes them a permanent habit.",
    ],
    glossary: [
      {
        term: "Table-Driven Test",
        definition: {
          ar: "جدول حالات مسماة بمدخل ومتوقع تُشغَّل اختبارات فرعية بمواصفة سلوك.",
          en: "A table of named cases with input and expected run as subtests, a behavior specification.",
        },
      },
      {
        term: "Benchmark",
        definition: {
          ar: "قياس أداء مدمج يكرر عملًا ويقيس زمنًا وتخصيصات بمقارنة قبل وبعد.",
          en: "Built-in performance measurement repeating work and measuring time and allocations, before/after compared.",
        },
      },
      {
        term: "Fuzz Testing",
        definition: {
          ar: "توليد مداخل موجه بالتغطية يكتشف انهيارات ومداخل كاسرة غير متخيلة.",
          en: "Coverage-guided input generation discovering crashes and unimagined breaking inputs.",
        },
      },
      {
        term: "Golden File",
        definition: {
          ar: "خرج متوقع محفوظ ملفًا يقارن حرفيًا ويُحدّث بقرار واعٍ عند تغير مقصود.",
          en: "Expected output saved in a file compared literally, updated by conscious decision on intended change.",
        },
      },
      {
        term: "Coverage",
        definition: {
          ar: "قياس أسطر منفذة بالاختبارات، إنذار نقص لا إثبات صحة تأكيدات.",
          en: "Measurement of lines executed by tests; a deficiency alarm, not proof of assertion correctness.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// go-testing-demo.js
// Simulates a table-driven test with named cases.
function discountedPrice(price, percent) {
  if (price < 0 || percent < 0 || percent > 100) throw new Error("invalid amount");
  return price - Math.floor(price * percent / 100);
}
const cases = [
  ["no discount", 100, 0, 100, false],
  ["half price", 100, 50, 50, false],
  ["full discount", 100, 100, 0, false],
  ["negative price rejected", -1, 10, 0, true],
  ["percent over 100 rejected", 100, 101, 0, true],
];
for (const [name, price, percent, want, wantErr] of cases) {
  let got = 0, err = null;
  try { got = discountedPrice(price, percent); } catch (e) { err = e; }
  console.log(name + ": pass=" + (got === want && (err !== null) === wantErr));
}
console.log("go test -race and -cover as CI quality gates");`,
    quiz: [
      {
        questionAr:
          "اختبارات تنكسر عند كل إعادة هيكلة داخلية رغم ثبات السلوك الخارجي. ما الخلل؟",
        questionEn:
          "Tests break at every internal refactoring despite unchanged external behavior. What is wrong?",
        optionsAr: [
          "تختبر تنفيذًا داخليًا لا سلوكًا؛ أعد كتابتها على مدخلات ومخرجات وأخطاء مرئية",
          "إعادة الهيكلة نفسها ممنوعة ما دامت الاختبارات خضراء",
          "يجب حذف الاختبارات المنكسرة عند كل هيكلة",
          "التغطية منخفضة فتنكسر الاختبارات عشوائيًا",
        ],
        optionsEn: [
          "They test internal implementation, not behavior; rewrite them on visible inputs, outputs, and errors",
          "Refactoring itself is forbidden while tests are green",
          "Broken tests should be deleted at each refactoring",
          "Coverage is low so tests break randomly",
        ],
        answer: 0,
        explanationAr:
          "اختبار سلوك يحمي عقدًا خارجيًا ويسمح بتحسين داخلي؛ اختبار تنفيذ يجمّد شكل الكود الحالي عبئًا.",
        explanationEn:
          "Behavior tests protect an external contract allowing internal improvement; implementation tests freeze current code shape as a burden.",
      },
      {
        questionAr:
          "قياس أداء يظهر صفر زمن تقريبًا لدالة حسابية ثقيلة. ما التفسير الأرجح؟",
        questionEn:
          "A benchmark shows near-zero time for a heavy computation function. Most likely explanation?",
        optionsAr: [
          "الدالة سريعة فعلًا بلا أي كلفة معالج",
          "المؤقت في جهاز القياس معطّل دائمًا",
          "نتيجة غير مستخدمة حذفها المترجم فقياس فراغ؛ استخدم النتيجة وامنع الحذف",
          "`goroutines` نفذت الحساب قبل بدء القياس",
        ],
        optionsEn: [
          "The function is truly fast with zero CPU cost",
          "The benchmark machine's timer is permanently broken",
          "An unused result deleted by the compiler measuring emptiness; use the result and prevent deletion",
          "Goroutines executed the computation before measurement began",
        ],
        answer: 2,
        explanationAr:
          "عمل ميت يحذفه مترجم محسن؛ قياس صحيح يستهلك النتيجة ويخرج الإعداد من الحلقة.",
        explanationEn:
          "Dead work is deleted by an optimizing compiler; a correct benchmark consumes the result and moves setup out of the loop.",
      },
      {
        questionAr:
          "تغطية 95% لكن عيوب فشل وإلغاء تتسرب للإنتاج بانتظام. ما الدرس؟",
        questionEn:
          "Coverage is 95% but failure and cancellation defects regularly leak to production. What is the lesson?",
        optionsAr: [
          "ارفع التغطية إلى 100% وستختفي العيوب حتمًا",
          "التغطية أداة عديمة القيمة يجب حذفها من `CI`",
          "عيوب الإنتاج لا علاقة لها بالاختبارات أصلًا",
          "التغطية تقيس تنفيذ أسطر لا صحة تأكيدات؛ غطِّ حالات فشل وحدود وإلغاء لا نسبة مئوية",
        ],
        optionsEn: [
          "Raise coverage to 100% and defects will certainly vanish",
          "Coverage is a worthless tool to remove from CI",
          "Production defects have no relation to tests at all",
          "Coverage measures line execution, not assertion correctness; cover failure, boundary, and cancellation cases, not a percentage",
        ],
        answer: 3,
        explanationAr:
          "نسبة عالية بحالات نجاح فقط وهم أمان؛ قيمة التغطية في كشف منطق حرج غير مختبر وحالات فشل غائبة.",
        explanationEn:
          "A high percentage with success cases only is a safety illusion; coverage's value is revealing untested critical logic and absent failure cases.",
      },
      {
        questionAr:
          "محلل صيغة مداخل حدود ينهار بمداخل غريبة لم يتخيلها فريق الاختبار. ما الأداة الأنسب؟",
        questionEn:
          "A boundary input format parser crashes on strange inputs the test team never imagined. Best tool?",
        optionsAr: [
          "مزيد من حالات جدولية يكتبها الفريق بتخيل أوسع",
          "اختبار ضبابي ببذور صالحة يكتشف كاسرات ويحفظها اختبارات انحدار",
          "قياس أداء المحلل على مداخل صالحة كبيرة",
          "رفع تغطية أسطر المحلل إلى كاملة",
        ],
        optionsEn: [
          "More table cases written by the team with wider imagination",
          "Fuzz testing with valid seeds discovering breakers and saving them as regression tests",
          "Benchmarking the parser on large valid inputs",
          "Raising parser line coverage to complete",
        ],
        answer: 1,
        explanationAr:
          "الضبابي موجه بالتغطية يستكشف فضاء مداخل أوسع من خيال بشري، وكل كاسر يصبح انحدارًا دائمًا.",
        explanationEn:
          "Coverage-guided fuzzing explores an input space wider than human imagination, and every breaker becomes a permanent regression.",
      },
    ],
  },
  {
    slug: "go-performance-profiling",
    titleAr:
      "الأداء والتنميط في `Go`: تخصيصات وهروب للكومة، و`pprof`، وضبط جامع القمامة، وقياس قبل تحسين",
    titleEn:
      "Performance and profiling in Go: allocations and heap escape, pprof, garbage-collector tuning, and measuring before optimizing",
    summaryAr:
      "أداء `Go` يبدأ بقياس لا حدس: قياسات مقارنة، وتنميط `pprof` يكشف أين يذهب المعالج والذاكرة فعلًا، وتحليل هروب يوضح ما يخصص على الكومة ولماذا. تخصيصات كثيرة قصيرة العمر رخيصة بجامع متزامن، لكن تخصيصات طويلة أو ضخمة في مسار ساخن تضغط جامع القمامة وتقتل زمن الاستجابة. نتعلم قراءة تنميط معالج وذاكرة، وتقليل تخصيصات بوعي — حجز سعة، وإعادة استخدام مخازن بحذر، وتجنب واجهات وسلاسل زائدة — وضبط `GOMEMLIMIT` و`GOGC` بفهم مقايضة ذاكرة ومعالج، وقاعدة ذهبية: صحّح أولًا، وقس، وحسّن الساخن المثبت فقط.",
    summaryEn:
      "Go performance starts with measurement, not intuition: comparative benchmarks, pprof profiling revealing where CPU and memory actually go, and escape analysis showing what allocates on the heap and why. Many short-lived allocations are cheap under a concurrent collector, but long-lived or huge allocations on a hot path pressure the garbage collector and kill latency. We learn reading CPU and memory profiles, consciously reducing allocations—capacity reservation, careful buffer reuse, avoiding excess interfaces and strings—tuning GOMEMLIMIT and GOGC understanding the memory/CPU trade-off, and a golden rule: correct first, measure, optimize only the proven hot spot.",
    duration: "70 دقيقة",
    source: "https://go.dev/doc/diagnostics",
    prerequisitesAr: [
      "درس الاختبار: قياسات أداء صحيحة وتفسير تخصيصات.",
      "درس الشرائح: حجز سعة واسم مستعار واحتجاز مصفوفات.",
      "درس النموذج الذهني: جامع قمامة متزامن وثنائي واحد.",
    ],
    prerequisitesEn: [
      "The testing lesson: correct benchmarks and allocation interpretation.",
      "The slices lesson: capacity reservation, aliasing, and array retention.",
      "The mental-model lesson: concurrent garbage collector and single binary.",
    ],
    objectivesAr: [
      "قياس قبل تحسين ومقارنة قبل وبعد بقياسات متكررة مستقرة.",
      "قراءة تنميط `pprof` للمعالج والذاكرة وتحديد الساخن الحقيقي.",
      "فهم هروب للكومة وتقليل تخصيصات مسار ساخن بلا تعقيد مبكر.",
      "حجز سعة وإعادة استخدام مخازن بأمان دون احتجاز أو سباق.",
      "ضبط `GOMEMLIMIT` و`GOGC` بفهم مقايضة ذاكرة ومعالج وزمن استجابة.",
    ],
    objectivesEn: [
      "Measure before optimizing and compare before/after with stable repeated benchmarks.",
      "Read pprof CPU and memory profiles and identify the true hot spot.",
      "Understand heap escape and reduce hot-path allocations without premature complexity.",
      "Reserve capacity and reuse buffers safely without retention or races.",
      "Tune GOMEMLIMIT and GOGC understanding memory, CPU, and latency trade-offs.",
    ],
    explanationAr: [
      "القياس أولًا بثلاث أدوات: قياسات مقارنة لفرضية محددة، وتنميط `pprof` لخدمة حقيقية تحت حمل تمثيلي يكشف دوال ساخنة بزمن معالج وتخصيصات ذاكرة، وتتبع تنفيذ عند مشاكل جدولة وتزامن. حدس المبرمج عن الساخن يخطئ بانتظام؛ تنميط يري أن التسجيل أو الترميز أو نسخًا خفيًا يستهلك ما ظننته منطق عمل. حسّن أكبر مستهلك مثبت، وقس ثانية، وتوقف عند كفاية لهدف زمن استجابة أو كلفة معلن؛ تحسين بلا هدف لا ينتهي ويعقّد كودًا بلا مكسب مستخدم.",
      "تحليل الهروب يقرر مكدّسًا أو كومة: قيمة لا تتجاوز دالتها تعيش على المكدّس رخيصة، وما يُرجع عنوانه أو يُخزن في واجهة أو يُلتقط بإغلاق طويل قد يهرب للكومة فيكلف تخصيصًا وعمل جامع. أمر `go build -gcflags='-m'` يشرح قرارات الهروب. تخصيصات قصيرة كثيرة مقبولة بجامع متزامن سريع، والعدو تخصيص ضخم أو طويل أو في حلقة ساخنة لكل طلب. تقليلها بأدوات بسيطة: حجز سعة شرائح وخرائط، وبانٍ سلاسل بدل تراكم، وتجنب تحويلات `[]byte` و`string` متكررة، وواجهات في مسار ساخن ضيق عند ثبوت كلفتها بقياس.",
      "إعادة استخدام مخازن بـ`sync.Pool` تخفف تخصيصًا في مسارات ساخنة مثبتة، لكنها تعقيد وخطورة: مخزن مرجع ببيانات قديمة قد يسرب بين طلبات إن لم يُصفَّر، واحتجاز مخازن ضخمة يهدر ذاكرة، وسباق عند مشاركة غير منضبطة. لا تستخدمها إلا بقياس يثبت أن التخصيص هو الساخن، وبروتوكول تصفير وإعادة صارم. غالبًا حجز سعة واختيار بنية أنسب يكفيان بلا تجميع. وتذكّر احتجاز الشريحة الصغيرة لمصفوفة ضخمة من درس الشرائح؛ أداء ذاكرة يشمل ما تحتجزه لا ما تخصصه فقط.",
      "ضبط جامع القمامة مقايضة لا سحر: `GOGC` يتحكم بنسبة نمو الكومة قبل جمع، ورفعه يقلل عمل معالج بذاكرة أكثر، وخفضه يعكس. `GOMEMLIMIT` حد ذاكرة لين يجعل الجامع يعمل بجد قبل تجاوز حد حاوية فيمنع قتل نفاد ذاكرة، وهو الضبط الأهم في حاويات محدودة. اضبط بقياس تحت حمل تمثيلي ومراقبة زمن استجابة وذاكرة معًا، لا بنسخ قيم من مقال. وتسريب `goroutines` أو ذاكرة محتجزة لا يصلحه ضبط جامع؛ أصلح السبب بتنميط كومة يقارن لقطتين زمنيتين.",
    ],
    explanationEn: [
      "Measurement first with three tools: comparative benchmarks for a specific hypothesis, pprof profiling of a real service under representative load revealing hot functions by CPU time and memory allocations, and execution tracing for scheduling and concurrency problems. Programmer intuition about hot spots errs regularly; profiling shows logging, encoding, or hidden copying consuming what you thought was business logic. Optimize the largest proven consumer, measure again, and stop at sufficiency for a declared latency or cost goal; optimization without a goal never ends and complicates code for no user gain.",
      "Escape analysis decides stack or heap: a value not outliving its function lives cheaply on the stack, while one whose address returns, stored in an interface, or captured by a long closure may escape to heap costing allocation and collector work. go build -gcflags='-m' explains escape decisions. Many short-lived allocations are acceptable under a fast concurrent collector; the enemy is huge, long-lived, or per-request hot-loop allocation. Reduce with simple tools: reserving slice and map capacity, string builders instead of concatenation, avoiding repeated []byte/string conversions, and interfaces on a narrow hot path when measurement proves their cost.",
      "Buffer reuse via sync.Pool relieves allocation on proven hot paths, but it is complexity and danger: a returned buffer with old data may leak between requests if not reset, retaining huge buffers wastes memory, and undisciplined sharing races. Use it only with measurement proving allocation is the hot spot, and a strict reset-and-return protocol. Usually capacity reservation and a better structure suffice without pooling. Remember the small slice retaining a huge array from the slices lesson; memory performance includes what you retain, not only what you allocate.",
      "Garbage-collector tuning is a trade-off, not magic: GOGC controls heap growth percentage before collection; raising it reduces CPU work with more memory, lowering reverses. GOMEMLIMIT is a soft memory limit making the collector work harder before exceeding a container bound, preventing out-of-memory kills, and is the most important tuning in bounded containers. Tune by measurement under representative load monitoring latency and memory together, not copying values from an article. Leaking goroutines or retained memory is not fixed by collector tuning; fix the cause with heap profiling comparing two time snapshots.",
    ],
    sections: [
      {
        title: {
          ar: "تقليل تخصيصات بحجز سعة وبانٍ سلاسل",
          en: "Reducing allocations with capacity reservation and string building",
        },
        paragraphs: {
          ar: [
            "بناء نتيجة بحجز سعة معروف وبانٍ سلاسل بدل إلحاق وتراكم يعيدان تخصيصًا ونسخًا متكررًا. الفرق يظهر في قياس تخصيصات `allocs/op` لا زمن فقط. هذه تحسينات بسيطة مقروءة لا تعقّد كودًا، وهي أول ما تجرّبه قبل أي تجميع مخازن أو حيل خطرة.",
            "لا تحجز سعة ضخمة تخمينًا؛ حجز مفرط يهدر ذاكرة ويؤذي جامعًا. احجز عند معرفة حجم تقريبي حقيقي من مدخل أو عقد، وقس أثره.",
          ],
          en: [
            "Building a result with known capacity reservation and a string builder instead of appending and concatenating that repeatedly reallocate and copy. The difference shows in allocs/op measurement, not only time. These are simple readable optimizations not complicating code, and the first to try before any buffer pooling or dangerous tricks.",
            "Do not reserve huge capacity by guessing; over-reservation wastes memory and hurts the collector. Reserve when a roughly real size is known from input or contract, and measure its effect.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"fmt"
	"strings"
	"time"
)

func slowJoin(parts []string) string {
	s := ""
	for _, p := range parts {
		s += p + ","
	}
	return s
}

func fastJoin(parts []string) string {
	var b strings.Builder
	b.Grow(len(parts) * 8)
	for _, p := range parts {
		b.WriteString(p)
		b.WriteByte(',')
	}
	return b.String()
}

func main() {
	parts := make([]string, 2000)
	for i := range parts {
		parts[i] = "item"
	}
	for _, tc := range []struct {
		name string
		fn   func([]string) string
	}{{"concat", slowJoin}, {"builder", fastJoin}} {
		start := time.Now()
		var out string
		for i := 0; i < 200; i++ {
			out = tc.fn(parts)
		}
		fmt.Printf("%s len=%d elapsed=%s\\n", tc.name, len(out), time.Since(start).Round(time.Millisecond))
	}
}`,
          explanation: {
            ar: "بانٍ بحجز مسبق يتجنب نسخ تراكم متكررًا فيتفوق بوضوح على ألفي جزء، بلا أي تعقيد إضافي.",
            en: "A pre-grown builder avoids repeated concatenation copying, clearly winning over two thousand parts with no extra complexity.",
          },
          expectedOutput:
            "concat and builder lines with len=10000; builder elapsed typically far lower.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: حسّن الساخن المثبت فقط",
            en: "Note: optimize only the proven hot spot",
          },
          body: {
            ar: "تحسين دالة باردة تعقيد بلا مكسب مستخدم؛ تنميط تحت حمل تمثيلي يسمي الساخن الحقيقي، وقياس قبل وبعد يثبت أن تحسينك عمل فعلًا.",
            en: "Optimizing a cold function is complexity with no user gain; profiling under representative load names the true hot spot, and before/after measurement proves your optimization actually worked.",
          },
        },
      },
      {
        title: {
          ar: "تنميط `pprof` وقراءة ساخن معالج وذاكرة",
          en: "pprof profiling and reading CPU and memory hot spots",
        },
        paragraphs: {
          ar: [
            "إضافة `net/http/pprof` لخادم داخلي أو `runtime/pprof` لبرنامج يعطي ملفات تنميط تحلّل بـ`go tool pprof` نصيًا ورسوميًا: أعلى دوال بزمن معالج ذاتي وتراكمي، وتخصيصات ذاكرة بموقعها. حماية نقطة تنميط إنتاجية إلزامية؛ لا تعرّضها لعامة لأنها تكشف داخلك وتستهلك موارد. حلّل تحت حمل تمثيلي لا خامل، فتنميط بلا عمل يري فراغًا مطمئنًا كاذبًا.",
            "فرّق زمنًا ذاتيًا في الدالة نفسها عن تراكمي يشمل مستدعياتها؛ إصلاح مستدعٍ ساخن متكرر قد يكون في مستدعيه الذي يطلبه بلا داعٍ، لا في الدالة نفسها.",
          ],
          en: [
            "Adding net/http/pprof to an internal server or runtime/pprof to a program yields profiles analyzed with go tool pprof textually and graphically: top functions by self and cumulative CPU time, and memory allocations by site. Protecting a production profiling endpoint is mandatory; never expose it publicly as it reveals internals and consumes resources. Profile under representative load, not idle; profiling without work shows a falsely reassuring emptiness.",
            "Distinguish self time in the function itself from cumulative including its callees; fixing a repeatedly hot callee may lie in its caller invoking it needlessly, not in the function itself.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"fmt"
	"os"
	"runtime/pprof"
	"strings"
)

func hotWork() int {
	total := 0
	for i := 0; i < 200000; i++ {
		s := strings.Repeat("x", 50)
		total += len(s)
	}
	return total
}

func main() {
	f, err := os.CreateTemp("", "cpu-*.prof")
	if err != nil {
		fmt.Println("create profile failed:", err)
		return
	}
	defer f.Close()
	if err := pprof.StartCPUProfile(f); err != nil {
		fmt.Println("start profile failed:", err)
		return
	}
	result := hotWork()
	pprof.StopCPUProfile()
	fmt.Println("work result:", result)
	fmt.Println("profile written to:", f.Name())
	fmt.Println("analyze with: go tool pprof -top", f.Name())
}`,
          explanation: {
            ar: "تنميط معالج حول عمل ساخن يكتب ملفًا يحلّل بأداة `pprof` لتسمية الدوال المستهلكة بثقة لا حدس.",
            en: "CPU profiling around hot work writes a file analyzed by the pprof tool to name consuming functions by evidence, not intuition.",
          },
          expectedOutput:
            "work result: 10000000; profile written to a temp path; analyze line with go tool pprof -top.",
        },
        table: {
          title: {
            ar: "جدول قرار: أداة أداء لكل سؤال",
            en: "Decision table: performance tool for each question",
          },
          headers: {
            ar: ["السؤال", "الأداة", "تجيب عن", "احذر"],
            en: ["Question", "Tool", "Answers", "Watch out"],
          },
          rows: [
            {
              cellsAr: [
                "هل تحسيني أسرع فعلًا؟",
                "قياس مقارنة متكرر",
                "زمن وتخصيصات قبل وبعد",
                "جهاز أو حمل مختلف بين قياسين",
              ],
              cellsEn: [
                "Is my optimization actually faster?",
                "Repeated comparative benchmark",
                "Time and allocations before/after",
                "Different machine or load between runs",
              ],
            },
            {
              cellsAr: [
                "أين يذهب معالج خدمة؟",
                "تنميط `pprof` معالج",
                "دوال ساخنة ذاتيًا وتراكميًا",
                "تنميط خامل بلا حمل تمثيلي",
              ],
              cellsEn: [
                "Where does service CPU go?",
                "pprof CPU profile",
                "Hot functions self and cumulative",
                "Idle profiling without representative load",
              ],
            },
            {
              cellsAr: [
                "لماذا تنمو الذاكرة؟",
                "تنميط كومة بلقطتين",
                "مواقع تخصيص واحتجاز متنامٍ",
                "لقطة واحدة لا تري نموًا",
              ],
              cellsEn: [
                "Why does memory grow?",
                "Heap profile, two snapshots",
                "Allocation and growing retention sites",
                "One snapshot shows no growth",
              ],
            },
            {
              cellsAr: [
                "ما يهرب للكومة؟",
                "`-gcflags=-m`",
                "قرارات هروب وأسبابها",
                "تحسين هروب بارد بلا قياس",
              ],
              cellsEn: [
                "What escapes to heap?",
                "-gcflags=-m",
                "Escape decisions and reasons",
                "Optimizing cold escape without measurement",
              ],
            },
            {
              cellsAr: [
                "ذاكرة حاوية محدودة؟",
                "`GOMEMLIMIT` مقاس",
                "جامع يعمل قبل قتل نفاد",
                "نسخ قيم بلا حمل تمثيلي",
              ],
              cellsEn: [
                "Bounded container memory?",
                "Measured GOMEMLIMIT",
                "Collector works before OOM kill",
                "Copying values without representative load",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني: لا تعرّض نقطة تنميط للعامة",
            en: "Security note: never expose a profiling endpoint publicly",
          },
          body: {
            ar: "تنميط إنتاجي يكشف بنية داخلية ويستهلك موارد عند طلبه؛ ضعه على منفذ داخلي أو خلف مصادقة صارمة، وفعّله عند الحاجة لا مكشوفًا دائمًا.",
            en: "Production profiling reveals internal structure and consumes resources when requested; put it on an internal port or behind strict authentication, enabling when needed, not permanently exposed.",
          },
        },
      },
      {
        title: {
          ar: "تجميع مخازن بحذر وبروتوكول تصفير صارم",
          en: "Buffer pooling carefully with a strict reset protocol",
        },
        paragraphs: {
          ar: [
            "تجميعة مخازن بـ`sync.Pool` تعيد استخدام بانٍ سلاسل في مسار ساخن مثبت، مع تصفير قبل الإعادة حتى لا تتسرب بيانات طلب سابق لطلب لاحق. هذا تحسين أخير لا أول؛ بلا قياس يثبت أن التخصيص ساخن، التجميع تعقيد وخطورة بلا مكسب. مخزن ضخم مرجع قد يحتجز ذاكرة، فلا تعيد مخازن تجاوزت حدًا معقولًا.",
            "بيانات حساسة في مخزن مجمع خطر تسريب بين طلبات ومستخدمين؛ صفّر دائمًا، ولا تجمّع مخازن تحمل أسرارًا إلا ببروتوكول مراجع ومختبَر.",
          ],
          en: [
            "A sync.Pool buffer pool reuses a string builder on a proven hot path, resetting before return so previous request data never leaks to a later one. This is a last optimization, not first; without measurement proving allocation is hot, pooling is complexity and danger for no gain. A huge returned buffer may retain memory, so do not return buffers exceeding a reasonable bound.",
            "Sensitive data in a pooled buffer risks leaking between requests and users; always reset, and never pool secret-bearing buffers except under a reviewed, tested protocol.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"fmt"
	"strings"
	"sync"
)

var builderPool = sync.Pool{
	New: func() any { return &strings.Builder{} },
}

func render(items []string) string {
	b := builderPool.Get().(*strings.Builder)
	defer func() {
		b.Reset() // never leak previous request data
		builderPool.Put(b)
	}()
	for i, item := range items {
		if i > 0 {
			b.WriteString(",")
		}
		b.WriteString(item)
	}
	return b.String()
}

func main() {
	fmt.Println(render([]string{"go", "api", "web"}))
	fmt.Println(render([]string{"second", "request"}))
}`,
          explanation: {
            ar: "مخزن معاد استخدامه بعد تصفير صارم فلا تتسرب بيانات عرض أول لثانٍ، بنتيجة نظيفة كل مرة.",
            en: "A reused buffer strictly reset so first render data never leaks into the second, with clean output each time.",
          },
          expectedOutput: "go,api,web; second,request.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تجميع بلا قياس تعقيد وخطورة",
            en: "Warning: pooling without measurement is complexity and danger",
          },
          body: {
            ar: "`sync.Pool` يضيف بروتوكول تصفير واحتجازًا وسباقات محتملة؛ لا تستخدمه إلا بقياس يثبت أن التخصيص هو الساخن فعلًا في مسارك.",
            en: "sync.Pool adds a reset protocol, retention, and potential races; use it only with measurement proving allocation is truly your hot spot.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: تحسين بحدس بلا تنميط أو قياس قبل وبعد",
          en: "Trap: optimizing by intuition without profiling or before/after measurement",
        },
        body: {
          ar: "ساخن متخيل يستهلك وقتًا ويعقّد كودًا بينما المستهلك الحقيقي تسجيل أو ترميز. نمّط تحت حمل، حسّن أكبر مثبت، وقس ثانية.",
          en: "An imagined hot spot consumes time and complicates code while the real consumer is logging or encoding. Profile under load, optimize the largest proven, measure again.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: مخزن مجمع بلا تصفير يسرب بيانات بين طلبات",
          en: "Trap: a pooled buffer without reset leaking data between requests",
        },
        body: {
          ar: "بيانات طلب سابق تظهر في استجابة لاحق، تسريب خصوصية وصحة معًا. صفّر قبل الإعادة دائمًا واختبر عرضين متتاليين.",
          en: "Previous request data appears in a later response, a privacy and correctness leak together. Always reset before returning and test two consecutive renders.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: نقطة تنميط مكشوفة أو ضبط جامع يخفي تسريبًا",
          en: "Security trap: exposed profiling endpoint or collector tuning hiding a leak",
        },
        body: {
          ar: "تنميط عام يكشف داخلك ويستنزف، وضبط `GOGC` لا يصلح تسريب `goroutines` أو احتجازًا. احمِ التنميط وأصلح سبب النمو بلقطتي كومة.",
          en: "Public profiling reveals internals and exhausts; GOGC tuning does not fix goroutine leaks or retention. Protect profiling and fix growth cause with two heap snapshots.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: قارن بناء نتيجة بحجز وبدونه قياسًا",
          en: "Exercise 1: compare building a result with and without reservation, measured",
        },
        prompt: {
          ar: "ابنِ شريحة مربعات ألف عدد بطريقتين: إلحاق بلا حجز، وحجز سعة كاملة مسبقًا، كرر كثيرًا وقارن زمنًا ونتيجة، وفسّر الفرق بعلاقة إعادة تخصيص ونسخ.",
          en: "Build a slice of squares of a thousand numbers two ways: append without reservation, and full capacity reserved ahead; repeat many times comparing time and result, explaining the difference via reallocation and copying.",
        },
        requirements: {
          ar: [
            "نتيجة مستخدمة ومطبوعة جزئيًا حتى لا تُحذف.",
            "تكرار كافٍ لقياس فوق ضجيج المؤقت على الجهاز نفسه.",
            "تفسير يربط الفرق بإعادة تخصيص ونسخ نمو الشريحة.",
          ],
          en: [
            "Result used and partially printed so it is not deleted.",
            "Enough repetition for measurement above timer noise on the same machine.",
            "Interpretation tying the difference to slice growth reallocation and copying.",
          ],
        },
        hint: {
          ar: "حجز `make([]int, 0, n)` يجعل كل إلحاق كتابة في سعة موجودة بلا مصفوفة جديدة.",
          en: "Reserving make([]int, 0, n) makes every append a write into existing capacity with no new array.",
        },
        solution: {
          language: "go",
          code: `package main

import (
	"fmt"
	"time"
)

func squaresAppend(n int) []int {
	var out []int
	for i := 0; i < n; i++ {
		out = append(out, i*i)
	}
	return out
}

func squaresReserved(n int) []int {
	out := make([]int, 0, n)
	for i := 0; i < n; i++ {
		out = append(out, i*i)
	}
	return out
}

func main() {
	for _, tc := range []struct {
		name string
		fn   func(int) []int
	}{{"append", squaresAppend}, {"reserved", squaresReserved}} {
		start := time.Now()
		var out []int
		for rep := 0; rep < 5000; rep++ {
			out = tc.fn(1000)
		}
		fmt.Printf("%s last=%d elapsed=%s\\n", tc.name, out[len(out)-1], time.Since(start).Round(time.Millisecond))
	}
}`,
          explanation: {
            ar: "حجز سعة كاملة ألغى إعادة تخصيص ونسخ نمو متكررين فتفوق زمنيًا بنتيجة مطابقة.",
            en: "Full capacity reservation eliminated repeated growth reallocation and copying, winning on time with identical result.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: اكشف احتجاز مصفوفة ضخمة وانسخ المحتفظ به",
          en: "Exercise 2: expose huge-array retention and copy what is retained",
        },
        prompt: {
          ar: "حاكِ مخزنًا ضخمًا تقطع منه بضعة عناصر وتحتفظ بها طويلًا، ثم انسخها استقلالًا وأثبت بالسعة أن النسخة لا تحتجز المخزن، واشرح أثر ذلك على ذاكرة خدمة طويلة العمر.",
          en: "Simulate a huge buffer slicing a few elements retained long-term, then copy them independently proving by capacity that the copy does not retain the buffer, explaining the effect on a long-lived service's memory.",
        },
        requirements: {
          ar: [
            "إظهار سعة الشريحة المقطوعة مقابل سعة النسخة المستقلة.",
            "نسخ صريح بعناصر محتفظ بها فقط لا المخزن كله.",
            "شرح علاقة الاحتجاز بنمو ذاكرة لا يفسره تخصيص ظاهر.",
          ],
          en: [
            "Show sliced capacity versus independent copy capacity.",
            "Explicit copy of retained elements only, not the whole buffer.",
            "Explain retention's relation to memory growth unexplained by visible allocation.",
          ],
        },
        hint: {
          ar: "سعة مقطوعة من مخزن ضخم تقارب حجمه، وسعة نسخة بعدد عناصرها؛ الفرق هو الاحتجاز بعينه.",
          en: "A slice from a huge buffer has capacity near its size; a copy's capacity equals its element count; the difference is retention itself.",
        },
        solution: {
          language: "go",
          code: `package main

import (
	"fmt"
	"slices"
)

func main() {
	huge := make([]byte, 1<<20) // 1 MiB simulated request buffer
	for i := range huge {
		huge[i] = 'x'
	}
	retained := huge[:8] // keeps whole 1 MiB alive
	fmt.Println("sliced len/cap:", len(retained), cap(retained))
	copied := slices.Clone(retained)
	fmt.Println("copied len/cap:", len(copied), cap(copied))
	fmt.Println("copied content:", string(copied))
	// After copying, huge can be collected once no slice references it.
}`,
          explanation: {
            ar: "مقطوعة بسعة ميغابايت تحتجز مخزنًا كاملًا لثمانية بايتات، ونسخة بسعة ثمانية تحرره لجمع القمامة.",
            en: "A slice with megabyte capacity retains a whole buffer for eight bytes; a copy with capacity eight frees it for collection.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قياس وتنميط قبل تحسين، وساخن مثبت واحد في كل مرة ثم قياس ثانية.",
      "تخصيصات قصيرة رخيصة، والعدو ضخم أو طويل أو ساخن لكل طلب.",
      "حجز سعة وبانٍ سلاسل تحسينات بسيطة قبل أي تجميع مخازن خطر.",
      "احتجاز مصفوفة ضخمة بشريحة صغيرة نمو ذاكرة خفي يعالج بالنسخ.",
      "`GOMEMLIMIT` لحاويات محدودة بقياس، وضبط جامع لا يصلح تسريبًا.",
    ],
    takeawaysEn: [
      "Measurement and profiling before optimizing; one proven hot spot at a time, then measure again.",
      "Short-lived allocations are cheap; the enemy is huge, long-lived, or hot per-request allocation.",
      "Capacity reservation and string building are simple optimizations before any risky buffer pooling.",
      "Huge-array retention by a small slice is hidden memory growth treated by copying.",
      "GOMEMLIMIT for bounded containers by measurement; collector tuning does not fix leaks.",
    ],
    glossary: [
      {
        term: "Profiling",
        definition: {
          ar: "قياس أين يذهب معالج وذاكرة برنامج حقيقي تحت حمل بأداة `pprof`.",
          en: "Measuring where a real program's CPU and memory go under load with the pprof tool.",
        },
      },
      {
        term: "Escape Analysis",
        definition: {
          ar: "تحليل مترجم يقرر عيش قيمة على مكدّس رخيص أو هروبها لكومة مكلفة.",
          en: "Compiler analysis deciding whether a value lives on cheap stack or escapes to costly heap.",
        },
      },
      {
        term: "Allocation",
        definition: {
          ar: "حجز ذاكرة كومة لقيمة، قصيره رخيص بجامع متزامن وضخمه الساخن مكلف.",
          en: "Reserving heap memory for a value; short-lived is cheap under a concurrent collector, huge hot is costly.",
        },
      },
      {
        term: "sync.Pool",
        definition: {
          ar: "تجميعة إعادة استخدام كائنات لمسار ساخن مثبت ببروتوكول تصفير صارم.",
          en: "An object-reuse pool for a proven hot path under a strict reset protocol.",
        },
      },
      {
        term: "GOMEMLIMIT",
        definition: {
          ar: "حد ذاكرة لين يجعل جامع القمامة يعمل قبل تجاوز حد حاوية وقتل نفاد.",
          en: "A soft memory limit making the collector work before exceeding a container bound and OOM kill.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// go-performance-profiling-demo.js
// Simulates allocation-aware building and retention awareness.
const parts = Array(2000).fill("item");
let start = Date.now();
let slow = "";
for (let rep = 0; rep < 200; rep++) { slow = ""; for (const p of parts) slow += p + ","; }
console.log("concat len=" + slow.length + " elapsed=" + (Date.now() - start) + "ms");
start = Date.now();
let fast = "";
for (let rep = 0; rep < 200; rep++) fast = parts.join(",") + ",";
console.log("builder len=" + fast.length + " elapsed=" + (Date.now() - start) + "ms");
console.log("profile first, optimize proven hot spot, measure again");
console.log("small slice retaining huge array is hidden memory growth");`,
    quiz: [
      {
        questionAr:
          "فريق يحسّن دالة يظنها ساخنة أسبوعًا فلا يتغير زمن استجابة الخدمة. ما الخطوة الغائبة؟",
        questionEn:
          "A team optimizes a function it believes hot for a week and service latency never changes. Missing step?",
        optionsAr: [
          "تحسين الدالة نفسها بجهد أكبر وأسابيع إضافية",
          "رفع `GOGC` حتى تختفي كلفة الجامع",
          "إعادة كتابة الخدمة كلها بلغة أخرى",
          "تنميط تحت حمل تمثيلي لتسمية الساخن الحقيقي وقياس قبل وبعد",
        ],
        optionsEn: [
          "Optimizing the same function harder for additional weeks",
          "Raising GOGC until collector cost vanishes",
          "Rewriting the whole service in another language",
          "Profiling under representative load to name the true hot spot and measuring before/after",
        ],
        answer: 3,
        explanationAr:
          "حدس الساخن يخطئ بانتظام؛ تنميط وقياس وحدهما يوجّهان جهد التحسين لمستهلك حقيقي مثبت.",
        explanationEn:
          "Hot-spot intuition errs regularly; only profiling and measurement direct optimization effort to a proven real consumer.",
      },
      {
        questionAr:
          "ذاكرة خدمة تنمو ببطء رغم تخصيصات ظاهرة صغيرة، وشرائح صغيرة محتفظ بها من مخازن طلبات ضخمة. ما التشخيص؟",
        questionEn:
          "Service memory grows slowly despite small visible allocations, with small slices retained from huge request buffers. Diagnosis?",
        optionsAr: [
          "جامع قمامة معطّل يحتاج ضبط `GOGC` فقط",
          "احتجاز مصفوفات ضخمة بشرائح صغيرة؛ انسخ المحتفظ به استقلالًا بـ`slices.Clone`",
          "خرائط تنمو بمفاتيح خارجية بلا حد حتمًا",
          "`goroutines` كثيرة بلا خروج هو التفسير الوحيد",
        ],
        optionsEn: [
          "A disabled collector needing only GOGC tuning",
          "Huge-array retention by small slices; copy retained data independently with slices.Clone",
          "Maps necessarily growing with unbounded external keys",
          "Too many goroutines without exit is the only explanation",
        ],
        answer: 1,
        explanationAr:
          "شريحة تشير داخل مصفوفة تبقيها كلها حية؛ نسخ عناصر محتفظ بها يقطع الاحتجاز ويحرر المخزن الكبير.",
        explanationEn:
          "A slice pointing into an array keeps it all alive; copying retained elements severs retention and frees the large buffer.",
      },
      {
        questionAr:
          "مخازن مجمعة تعيد بيانات طلب سابق في استجابة مستخدم لاحق. ما البروتوكول المنتهك؟",
        questionEn:
          "Pooled buffers return a previous request's data in a later user's response. What protocol is broken?",
        optionsAr: [
          "زيادة حجم التجميعة حتى لا يعاد استخدام مخزن",
          "جعل المخازن عامة على مستوى الحزمة",
          "تصفير المخزن قبل إعادته للتجميعة دائمًا واختبار عرضين متتاليين",
          "تشفير بيانات كل طلب قبل وضعها في مخزن",
        ],
        optionsEn: [
          "Increasing pool size so no buffer is reused",
          "Making buffers package-level globals",
          "Resetting the buffer before returning it to the pool always, testing two consecutive renders",
          "Encrypting each request's data before buffering",
        ],
        answer: 2,
        explanationAr:
          "إعادة استخدام بلا تصفير تسريب خصوصية وصحة؛ بروتوكول تصفير صارم شرط أي تجميع مخازن.",
        explanationEn:
          "Reuse without reset is a privacy and correctness leak; a strict reset protocol is a condition of any buffer pooling.",
      },
      {
        questionAr:
          "حاوية محدودة الذاكرة تُقتل بنفاد ذاكرة عند ذروة رغم جامع قمامة يعمل. ما الضبط الأنسب بقياس؟",
        questionEn:
          "A memory-bounded container is OOM-killed at peak despite a working garbage collector. Best measured tuning?",
        optionsAr: [
          "`GOMEMLIMIT` دون حد الحاوية بهامش فيعمل الجامع بجد قبل القتل",
          "رفع `GOGC` جدًا لتقليل عمل الجامع عند الذروة",
          "تعطيل جامع القمامة أثناء الذروة فقط",
          "تجميع كل المخازن بـ`sync.Pool` بلا حدود",
        ],
        optionsEn: [
          "GOMEMLIMIT below the container bound by a margin so the collector works harder before killing",
          "Raising GOGC greatly to reduce collector work at peak",
          "Disabling the garbage collector only during peak",
          "Pooling all buffers with sync.Pool unboundedly",
        ],
        answer: 0,
        explanationAr:
          "حد ذاكرة لين يعلن للجامع سقف الحاوية الحقيقي فيوازن معالجًا وذاكرة قبل قتل قاسٍ، بضبط مقاس تحت حمل.",
        explanationEn:
          "A soft memory limit declares the container's real ceiling to the collector, balancing CPU and memory before a hard kill, tuned by measurement under load.",
      },
    ],
  },
];
