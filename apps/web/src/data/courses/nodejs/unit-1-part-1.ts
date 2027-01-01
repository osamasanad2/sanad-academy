import type { CourseLesson } from "@/data/course-types";

export const nodejsUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "nodejs-architecture-event-loop",
    titleAr: "معمارية Node.js وحلقة الأحداث (Event Loop وlibuv)",
    titleEn: "Node.js architecture, V8, libuv, and the Event Loop",
    summaryAr:
      "تنبيه إصدار (تحقق 29 ديسمبر 2026): هذا الكورس على Node.js 22 LTS، وهو ما يزال ضمن إصدارات LTS المدعومة رسميًا إلى جانب 24 و26؛ أحدث خط LTS هو Node.js 26، و27 ما يزال Alpha. للمشاريع الجديدة يُفضّل أحدث LTS (26)، ومفاهيم هذا الكورس تنطبق عليه. تشريح البنية الداخلية لبيئة تشغيل Node.js 22 LTS: كيف يتكامل محرك V8 أحادي الخيط مع مكتبة libuv ومجمع الخيوط (Threadpool) ومآخذ الإدخال/الإخراج غير المتزامنة في نواة نظام التشغيل، وتتبع مراحل حلقة الأحداث الست بدقة، والتمييز بين طابور `process.nextTick` وطابور المهام الدقيقة (Microtasks)، وتحليل كيف تؤدي الأعمال الحسابية المتزامنة أو تعبيرات ReDoS إلى خنق الحلقة وهجمات حجب الخدمة.",
    summaryEn:
      "Version notice (checked 29 December 2026): this course uses Node.js 22 LTS, which remains an officially supported LTS line alongside 24 and 26; the newest LTS line is Node.js 26 and 27 is still Alpha. Prefer the newest LTS (26) for new projects; this course's concepts apply to it. Dissecting the internal runtime architecture of Node.js 22 LTS: how the single-threaded V8 JavaScript engine cooperates with libuv, its worker threadpool, and OS-level asynchronous I/O primitives; tracing all six Event Loop phases; distinguishing the `process.nextTick` queue from Promise microtasks; and analyzing how synchronous CPU-bound work or ReDoS patterns starve concurrent requests and cause Event Loop denial-of-service.",
    duration: "120 دقيقة",
    source:
      "https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick",
    prerequisitesAr: [
      "إتقان أساسيات JavaScript الحديثة (الدوال غير المتزامنة `async/await`، والوعود `Promise`، والإغلاقات `Closures`).",
      "فهم مفاهيم TypeScript بالوضع الصارم (`strict`) وأساسيات أنظمة التشغيل (العمليات والخيوط والإدخال/الإخراج).",
    ],
    prerequisitesEn: [
      "Solid command of modern JavaScript (`async/await`, `Promise`, closures, and error handling).",
      "Familiarity with TypeScript in `strict` mode and core operating-system concepts (processes, threads, and I/O).",
    ],
    objectivesAr: [
      "تفسير العلاقة المعمارية بين محرك V8 أحادي الخيط ومكتبة `libuv` ومجمع الخيوط (`UV_THREADPOOL_SIZE`) ونواة نظام التشغيل.",
      "تتبع ترتيب التنفيذ الفعلي عبر مراحل حلقة الأحداث الست (`timers`، `pending callbacks`، `idle/prepare`، `poll`، `check`، `close callbacks`).",
      "التفريق بدقة بين أولوية `process.nextTick` وطابور المهام الدقيقة (`Promise` / `queueMicrotask`) وتجنب تجويع الإدخال/الإخراج.",
      "قياس تأخير حلقة الأحداث باستخدام `monitorEventLoopDelay` وتشخيص المهام التي تحجب الخيط الرئيسي.",
      "منع هجمات حجب الخدمة عبر حلقة الأحداث (Event-Loop DoS) وReDoS وتفريغ الحسابات الثقيلة إلى `worker_threads`.",
    ],
    objectivesEn: [
      "Explain the architectural relationship between single-threaded V8 execution, `libuv`, its worker threadpool (`UV_THREADPOOL_SIZE`), and OS kernel async I/O.",
      "Trace execution order across all six `libuv` Event Loop phases (`timers`, `pending callbacks`, `idle/prepare`, `poll`, `check`, and `close callbacks`).",
      "Differentiate `process.nextTick` scheduling from the Promise microtask queue (`queueMicrotask`) and prevent I/O starvation.",
      "Measure Event Loop responsiveness using `monitorEventLoopDelay` and identify synchronous bottlenecks.",
      "Mitigate Event-Loop DoS and catastrophic regex backtracking (ReDoS), and offload CPU-heavy work to `worker_threads`.",
    ],
    explanationAr: [
      "لا يعمل **Node.js** وفق نموذج الخيط الواحد لكل اتصال (Thread-per-Request) التقليدي الذي تستهلك فيه آلاف الاتصالات المتزامنة غيغابايت من الذاكرة وتكلفة عالية في تبديل السياق (Context Switching). بدلًا من ذلك، ينفّذ Node.js شيفرة JavaScript على **خيط رئيسي واحد داخل محرك V8**، بينما يفوّض عمليات الإدخال والإخراج (I/O) غير المتزامنة إلى مكتبة **`libuv`** المكتوبة بلغة C، والتي تستفيد من آليات النواة عالية الكفاءة مثل `epoll` في Linux و`kqueue` في macOS و`IOCP` في Windows للتعامل مع عشرات الآلاف من اتصالات الشبكة المتزامنة بأقل استهلاك للموارد.",
      "من الأخطاء الشائعة الاعتقاد بأن عملية Node.js تحتوي على خيط واحد فقط على الإطلاق. في الواقع، شيفرة JavaScript الخاصة بك هي التي تعمل على خيط واحد في كل لحظة، أما في الخلفية فتمتلك `libuv` **مجمع خيوط (Threadpool)** يضم افتراضيًا **4 خيوط عاملة** (يمكن ضبطه عبر متغير البيئة `UV_THREADPOOL_SIZE` حتى 1024 خيطًا). تُستخدم هذه الخيوط للعمليات التي لا توفر لها نواة نظام التشغيل واجهة غير متزامنة موحدة وموثوقة عبر جميع المنصات، مثل معظم عمليات نظام الملفات (`fs`)، وعمليات التشفير الثقيلة في `node:crypto` (مثل `scrypt` و`pbkdf2`)، والضغط في `node:zlib`، ودالة `dns.lookup`.",
      "تُدار دورة التنفيذ عبر **حلقة الأحداث (Event Loop)** المقسمة إلى ست مراحل متسلسلة: تبدأ بمرحلة **`timers`** لتنفيذ استدعاءات `setTimeout` و`setInterval` المنتهية مهلتها، ثم **`pending callbacks`** لردود نداء النظام المؤجلة، ثم **`idle, prepare`** للاستخدام الداخلي، تليها المرحلة المحورية **`poll`** التي تستقبل أحداث الإدخال/الإخراج الجديدة وتنفّذ ردودها (وقد تنتظر فيها الحلقة عند عدم وجود مؤقتات قريبة)، ثم مرحلة **`check`** المخصصة لاستدعاءات `setImmediate()`، وأخيرًا **`close callbacks`** لمعالجة أحداث الإغلاق مثل `socket.on('close')`.",
      "خارج هذه المراحل الست توجد **قائمتان عاليتا الأولوية للمهام الدقيقة** تُفرَغان بالكامل فور انتهاء أي عملية JavaScript حالية وقبل انتقال حلقة الأحداث إلى المرحلة التالية: أولًا طابور **`process.nextTick()`**، ثم طابور **المهام الدقيقة للوعود (Promise Microtask Queue / `queueMicrotask`)**. وبسبب هذا النموذج التعاوني، فإن أي عمل متزامن طويل على خيط V8 — سواء كان حلقة حسابية ثقيلة، أو تحليل JSON ضخم، أو تعبيرًا نمطيًا مصابًا بتراجع كارثي (ReDoS) — يجمّد حلقة الأحداث بالكامل ويمنع الخادم من الرد على جميع المستخدمين الآخرين، مما يحوّل خطأً برمجيًا بسيطًا إلى ثغرة حجب خدمة (DoS) خطيرة.",
    ],
    explanationEn: [
      "**Node.js** rejects the classical thread-per-request server model, where thousands of concurrent connections incur heavy stack-memory overhead and expensive kernel context switching. Instead, Node.js executes your JavaScript on a **single main thread inside the V8 engine** while delegating asynchronous I/O to **`libuv`**, a C library that harnesses native OS kernel notification primitives—`epoll` on Linux, `kqueue` on macOS, and `IOCP` on Windows—to multiplex tens of thousands of concurrent network sockets with minimal memory overhead.",
      "A widespread misconception is that a Node.js process is strictly single-threaded at the OS level. In reality, only your JavaScript execution runs on a single thread; underneath, `libuv` maintains a **worker threadpool** defaulting to **4 threads** (configurable via `UV_THREADPOOL_SIZE` up to 1024). This pool handles operations lacking uniform non-blocking kernel APIs across platforms, notably file-system calls (`node:fs`), CPU-intensive cryptography (`crypto.scrypt`, `crypto.pbkdf2`), compression (`node:zlib`), and OS resolver calls (`dns.lookup`).",
      "Runtime scheduling is orchestrated by the **`libuv` Event Loop**, which cycles through six ordered phases: **`timers`** runs expired `setTimeout`/`setInterval` callbacks; **`pending callbacks`** executes deferred system error callbacks; **`idle, prepare`** handles internal bookkeeping; **`poll`** retrieves new I/O events and executes I/O callbacks (blocking briefly when idle); **`check`** invokes `setImmediate()` callbacks; and **`close callbacks`** processes close events such as `socket.on('close')`.",
      "Between every callback execution and before the loop advances to its next phase, Node.js drains two high-priority queues in strict order: first the **`process.nextTick()` queue**, and second the **Promise microtask queue** (`Promise.then`, `await` continuations, and `queueMicrotask`). Because this concurrency model is cooperative rather than preemptive, any long-running synchronous CPU work on the main V8 thread—a tight loop, huge synchronous `JSON.parse`, or a catastrophic backtracking regular expression (ReDoS)—halts the entire Event Loop and starves every concurrent request, turning a single slow handler into an immediate Denial-of-Service (DoS) vector.",
    ],
    sections: [
      {
        "title": {
          "ar": "أول نجاح في 3 دقائق: خادم يردّ في سبعة أسطر",
          "en": "First win in 3 minutes: a server that answers in seven lines"
        },
        "paragraphs": {
          "ar": [
            "Node.js بيئة تشغّل لغة JavaScript خارج المتصفح، على جهازك أو على خادم. الخادم (Server) برنامج يستمع لطلبات الشبكة ويردّ عليها. المثال التالي خادم كامل: انسخه في ملف اسمه server.js وشغّله بأمر node server.js ثم افتح المتصفح على العنوان الذي سيطبعه، وسترى الرد بنفسك قبل أي نظرية عن حلقة الأحداث.",
            "سطرًا سطرًا: السطر الأول يستورد وحدة http المدمجة في Node.js لبناء الخوادم. الثاني ينشئ الخادم ويمرّر له دالة تُستدعى مع كل طلب وارد؛ req هو الطلب وres هو الرد الذي تكتبه أنت. الثالث ينهي الرد بجملة عربية. الرابع يجعل الخادم يستمع على المنفذ 3000، والمنفذ رقم باب يميّز برنامجك عن غيره على الجهاز نفسه. لاحظ أن البرنامج لا ينتهي بعد الطباعة بل يبقى منتظرًا طلبات جديدة؛ هذا الانتظار الذكي هو قلب الدرس كله. وإذا ضاق وقتك اليوم فهذا القسم والجدول التالي يكفيان جلسة أولى، والباقي جلسة ثانية."
          ],
          "en": [
            "Node.js is a runtime that runs JavaScript outside the browser, on your machine or a server. A server is a program that listens for network requests and answers them. The example below is a complete server: copy it into server.js, run node server.js, open the printed address in your browser, and see the response yourself before any event-loop theory.",
            "Line by line: the first line imports Node.js's built-in http module for building servers. The second creates the server and passes a function called for every incoming request; req is the request and res is the response you write. The third ends the response with an Arabic sentence. The fourth makes the server listen on port 3000; a port is a door number distinguishing your program from others on the same machine. Notice the program does not exit after printing; it stays waiting for new requests. That smart waiting is the heart of this whole lesson. If time is short today, this section and the next table make a first sitting; the rest is a second."
          ]
        },
        "code": {
          "language": "javascript",
          "snippet": "// استيراد وحدة الخادم المدمجة\nconst http = require('node:http');\n// إنشاء خادم: الدالة تُستدعى مع كل طلب\nconst server = http.createServer((req, res) => {\n  res.end('مرحبًا من خادمك الأول'); // إنهاء الرد بهذه الجملة\n});\nserver.listen(3000, () => console.log('http://localhost:3000'));",
          "explanation": {
            "ar": "سبعة أسطر تصنع خادم ويب حقيقيًا يستمع على المنفذ 3000 ويردّ على كل طلب بالجملة نفسها.",
            "en": "Seven lines make a real web server listening on port 3000 and answering every request with the same sentence."
          },
          "expectedOutput": "http://localhost:3000\n(في المتصفح ترى: مرحبًا من خادمك الأول)"
        }
      },
      {
        "title": {
          "ar": "لماذا تتعلم هذا؟ أين يعمل Node.js حولك",
          "en": "Why learn this? Where Node.js works around you"
        },
        "paragraphs": {
          "ar": [
            "قوة Node.js أنه يخدم طلبات كثيرة متزامنة بذاكرة قليلة لأنه لا ينتظر كل عملية بطيئة واقفًا. الجدول يريك مواقف يومية تقف خلفها هذه الفكرة."
          ],
          "en": [
            "Node.js serves many concurrent requests with little memory because it never stands idle waiting for each slow operation. The table shows daily situations standing behind that idea."
          ]
        },
        "table": {
          "title": {
            "ar": "Node.js في مواقف مألوفة",
            "en": "Node.js in familiar situations"
          },
          "headers": {
            "ar": [
              "الموقف",
              "ما يفعله الخادم",
              "لماذا يناسبه Node.js"
            ],
            "en": [
              "Situation",
              "What the server does",
              "Why Node.js fits"
            ]
          },
          "rows": [
            {
              "cellsAr": [
                "تطبيق محادثة يوصّل رسالة فور كتابتها",
                "يبقي آلاف الاتصالات مفتوحة وينتظر",
                "انتظار كثير وعمل قليل لكل اتصال"
              ],
              "cellsEn": [
                "A chat app delivering a message the moment it is typed",
                "Holds thousands of open connections and waits",
                "Much waiting, little work per connection"
              ]
            },
            {
              "cellsAr": [
                "متجر يعرض أسعارًا تتغير كل دقيقة",
                "يقرأ قاعدة البيانات ويردّ بسرعة",
                "عمليات إدخال وإخراج كثيرة لا حسابات ثقيلة"
              ],
              "cellsEn": [
                "A store showing prices that change every minute",
                "Reads the database and answers fast",
                "Heavy input/output, not heavy computation"
              ]
            },
            {
              "cellsAr": [
                "واجهة برمجية لتطبيق هاتف",
                "يستقبل طلبات JSON ويعيد JSON",
                "لغة واحدة للواجهة والخادم: JavaScript"
              ],
              "cellsEn": [
                "An API for a mobile app",
                "Receives JSON requests and returns JSON",
                "One language for frontend and server: JavaScript"
              ]
            },
            {
              "cellsAr": [
                "أدوات بناء مواقع تعمل على جهازك",
                "تقرأ ملفات المشروع وتحوّلها",
                "نفس بيئة التشغيل خارج المتصفح"
              ],
              "cellsEn": [
                "Website build tools on your machine",
                "Read project files and transform them",
                "The same runtime outside the browser"
              ]
            }
          ]
        }
      },

        {
          "title": {
            "ar": "من الصفر بلا خلفية 1: ما Node.js؟",
            "en": "From zero, no background 1: what is Node.js?"
          },
          "paragraphs": {
            "ar": [
              "بيئة تشغّل JavaScript خارج المتصفح على الخادم، لبناء واجهات برمجية وخدمات خلفية.",
              "هذا الكورس مصمم لمن يبدأ من الصفر بلا أي خلفية سابقة: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي، وكل خطوة تُنفّذ أمامك قبل الانتقال لما بعدها. إذا شعرت أن مصطلحًا مرّ دون شرح فهذا خلل نصلحه، لا نقص فيك."
            ],
            "en": [
              "This course starts from zero with no prior background: every new term is explained simply at first use, and each step is done in front of you before moving on."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 2: تجهيز أدوات Node.js خطوة بخطوة",
            "en": "From zero 2: set up Node.js tools step by step"
          },
          "paragraphs": {
            "ar": [
              "ثبّت Node.js من nodejs.org وتحقق بـ node --version وnpm --version. ثبّت VS Code وأنشئ مجلد مشروع.",
              "المحرر (Editor) برنامج كتابة الكود وأشهره VS Code من code.visualstudio.com: يلوّن وينبّه ويكمل. الطرفية (Terminal) نافذة كتابة الأوامر النصية. أنشئ مجلدًا خاصًا بتمارين هذا الكورس وافتحه في المحرر من أول يوم."
            ],
            "en": [
              "VS Code is the usual editor; the terminal is where you type commands. Create a folder for this course's exercises and open it in the editor from day one."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 3: أول نجاح عملي في Node.js",
            "en": "From zero 3: your first practical success in Node.js"
          },
          "paragraphs": {
            "ar": [
              "أنشئ hello.js فيه console.log(\"Hello, World!\") وشغّله بـ node hello.js.",
              "لا تنتقل للدرس التالي قبل تنفيذ هذه الخطوة بنفسك ورؤية النتيجة بعينك؛ النجاح الصغير الأول هو وقود الاستمرار، والجامعات تبدأ به دائمًا قبل النظريات."
            ],
            "en": [
              "Do this step yourself and see the result before moving on; the first small success fuels everything after."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 4: خريطة الترتيب حتى المتقدم",
            "en": "From zero 4: the order through to advanced"
          },
          "paragraphs": {
            "ar": [
              "الترتيب المنطقي الذي يتبعه هذا الكورس: JavaScript من الصفر (متغيرات وأنواع وشروط وحلقات ودوال) ثم ملفات Node ووحداته ثم الخوادم وقواعد البيانات ومعالجة الأخطاء ثم المتقدم. وستجد هياكل البيانات (Data Structures: طرق تنظيم البيانات) ومعالجة الأخطاء (Error Handling: التعامل الآمن مع ما يفشل) في موضعهما الطبيعي قبل الموضوعات المتقدمة، لأن المتقدم يُبنى على الأساسي لا قبله."
            ],
            "en": [
              "The course follows a logical order from basics through data structures and error handling to advanced topics, because advanced builds on basics."
            ]
          }
        },
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا قبل أي تفصيل متقدم",
          en: "Start here: an easy example first, before any advanced detail",
        },
        paragraphs: {
          ar: ["قبل أي تفاصيل عن بنية Node.js الداخلية، جرّب أول برنامج: اكتب هذين السطرين في ملف اسمه app.js، ثم شغّله من الطرفية بالأمر node app.js. إذا ظهرت الجملة، فبيئتك جاهزة وكل ما بعد ذلك تفاصيل تشرح كيف حدث هذا."],
          en: ["Before any Node.js internals, try a first program: put these two lines in a file called app.js, then run node app.js in your terminal. If the sentence appears, your setup works and everything after explains how it happened."],
        },
        code: {
          language: "javascript",
          snippet: "const name = \"سارة\";\nconsole.log(`مرحبًا ${name}، هذا أول برنامج Node.js`);",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) `const name = \"سارة\";` يخزّن الاسم في متغير ثابت اسمه name. (2) `console.log(...)` يطبع الجملة في الطرفية، وعلامتا ` حول النص تسمحان بإدخال قيمة المتغير داخل ${name} فتظهر «سارة» داخل الجملة. الفرق عن المتصفح: هنا يعمل الكود على جهازك مباشرة بأمر node، لا داخل صفحة ويب.",
            en: "Line by line: (1) `const name = \"سارة\";` stores the name in a constant variable. (2) `console.log(...)` prints the sentence in the terminal; backticks let ${name} insert the value into the sentence. Unlike the browser, this code runs directly on your computer with the node command, not inside a web page.",
          },
          expectedOutput: "مرحبًا سارة، هذا أول برنامج Node.js",
        },
      },
      {
        "title": {
          "ar": "ابدأ عمليًا أولًا: ثبّت Node وشغّل أول خادم",
          "en": "Start hands-on: install Node and run your first server"
        },
        "paragraphs": {
          "ar": [
            "ثبّت Node.js بإصدار LTS من nodejs.org وتحقق بأمر node -v، ثم اكتب الملف أدناه باسم server.mjs وشغّله بأمر node server.mjs وافتح http://localhost:3000 في المتصفح. في أقل من دقيقة صار عندك خادم ويب حقيقي يرد على الطلبات.",
            "لاحظ أن البرنامج لا ينتهي بعد الطباعة بل يبقى منتظرًا الطلبات؛ هذا الانتظار الذكي هو قلب الدرس القادم عن حلقة الأحداث (Event Loop). أوقفه بـCtrl+C حين تنتهي، وغيّر نص الرد وأعد التشغيل لترى أثر تعديلك فورًا."
          ],
          "en": [
            "Install Node.js (LTS) from nodejs.org, verify with node -v, then write the file below as server.mjs, run it with node server.mjs, and open http://localhost:3000 in your browser. In under a minute you have a real web server answering requests.",
            "Notice the program does not exit after printing; it stays waiting for requests. That smart waiting is the heart of the coming event-loop lesson. Stop it with Ctrl+C when done, change the response text, and rerun to see your edit's effect immediately."
          ]
        },
        "code": {
          "language": "javascript",
          "snippet": "// التشغيل: node server.mjs ثم افتح http://localhost:3000\nimport { createServer } from \"node:http\";\n\n// خادم يرد على أي طلب برسالة ثابتة\nconst server = createServer((req, res) => {\n  res.writeHead(200, { \"Content-Type\": \"text/plain; charset=utf-8\" });\n  res.end(\"أهلًا من أول خادم Node\");\n});\n\nserver.listen(3000, () => {\n  console.log(\"الخادم يعمل على http://localhost:3000\");\n});",
          "explanation": {
            "ar": "استيراد وحدة HTTP المدمجة، ودالة رد، واستماع على منفذ؛ ثلاثة أجزاء تصنع خادمًا كاملًا بلا أي مكتبة خارجية.",
            "en": "Import the built-in HTTP module, a response handler, and listening on a port; three parts make a complete server with no external library."
          },
          "expectedOutput": "الخادم يعمل على http://localhost:3000\n(وفي المتصفح: أهلًا من أول خادم Node)"
        },
        "callout": {
          "kind": "tip",
          "title": {
            "ar": "نصيحة: أول نجاح قبل الخريطة",
            "en": "Tip: first success before the map"
          },
          "body": {
            "ar": "حدّث الصفحة مرات عدة ولاحظ أن الخادم يرد كل مرة دون إعادة تشغيل؛ ثم أوقفه وجرّب فتح الصفحة لترى الفرق بنفسك.",
            "en": "Refresh the page several times and notice the server answers every time without restarting; then stop it and try opening the page to feel the difference yourself."
          }
        }
      },
      {
        title: {
          ar: "محرك V8 ومكتبة `libuv`: أين تُنفَّذ عمليات الشبكة والملفات والتشفير؟",
          en: "V8 and `libuv`: where network, file, and crypto operations actually execute",
        },
        paragraphs: {
          ar: [
            "عندما يستدعي تطبيقك عملية غير متزامنة، لا تُعالَج جميع العمليات بالآلية نفسها داخل Node.js. عمليات الشبكة عبر TCP وUDP وHTTP تعتمد مباشرةً على مآخذ غير حاجبة (Non-blocking Sockets) تُديرها نواة نظام التشغيل وتُبلغ `libuv` عند جاهزية البيانات، ولذلك لا تستهلك خيوطًا من مجمع خيوط `libuv`.",
            "في المقابل، تعتمد عمليات مثل `fs.readFile` و`crypto.scrypt` و`zlib.gzip` على مجمع خيوط `libuv` (الافتراضي 4 خيوط). فإذا شغّلت 8 عمليات `crypto.scrypt` متزامنة على جهاز بثماني أنوية دون تعديل `UV_THREADPOOL_SIZE`، ستبدأ أول 4 عمليات فورًا وتنتظر الأربع الأخرى في الطابور حتى يفرغ أحد الخيوط الأربعة.",
          ],
          en: [
            "Not every asynchronous API in Node.js executes on the same subsystem. Network I/O over TCP, UDP, and HTTP delegates directly to non-blocking OS kernel sockets monitored via `epoll`/`kqueue`/`IOCP`, consuming zero `libuv` threadpool workers.",
            "Conversely, asynchronous `node:fs` operations, `crypto.scrypt`/`pbkdf2`, `node:zlib` compression, and `dns.lookup` run inside the `libuv` threadpool (default size: 4). Launching 8 concurrent `crypto.scrypt` calls on an 8-core machine with the default pool executes the first 4 immediately while queuing the remaining 4 until a worker thread becomes free.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// مراقبة تزامن تجميعة خيوط libuv (default UV_THREADPOOL_SIZE = 4)
import { scrypt } from "node:crypto";
import { performance } from "node:perf_hooks";

function hashPasswordAsync(index: number): Promise<void> {
  const start = performance.now();
  return new Promise((resolve, reject) => {
    scrypt(\`password-\${index}\`, "static-demo-salt", 64, (err) => {
      if (err) {
        reject(err);
        return;
      }
      const elapsed = Math.round(performance.now() - start);
      console.log(\`Task #\${index} completed in \${elapsed} ms\`);
      resolve();
    });
  });
}

// أطلق 6 مهام scrypt متوازية: بأربعة خيوط تجميعة تنتظر المهمتان 5 و6 خانة.
await Promise.all(Array.from({ length: 6 }, (_, i) => hashPasswordAsync(i + 1)));`,
          explanation: {
            ar: "يُطلق المثال 6 عمليات `scrypt` متوازية لإظهار أثر حجم مجمع خيوط `libuv` الافتراضي (4 خيوط): تنهي أول 4 مهام في دفعة زمنية واحدة تقريبًا، بينما تستغرق المهمتان 5 و6 قرابة ضعف المدة لانتظارهما خيطًا متاحًا.",
            en: "Launches 6 concurrent `scrypt` calls to expose the default 4-thread `libuv` pool: the first 4 finish in roughly one batch window, while tasks 5 and 6 take about twice as long because they queue behind the first 4.",
          },
          expectedOutput:
            "Task #1..#4 completed in ~55 ms; Task #5..#6 completed in ~110 ms (with default UV_THREADPOOL_SIZE=4).",
        },
        table: {
          title: {
            ar: "توزيع أعباء العمل داخل بيئة تشغيل Node.js 22",
            en: "Workload execution boundaries inside the Node.js 22 runtime",
          },
          headers: {
            ar: ["نوع العملية", "آلية التنفيذ الفعلية", "أثرها على خيط V8 الرئيسي"],
            en: ["Operation category", "Underlying execution mechanism", "Impact on main V8 thread"],
          },
          rows: [
            {
              cellsAr: [
                "اتصالات TCP / HTTP / WebSockets",
                "مآخذ غير حاجبة في نواة النظام (`epoll`/`kqueue`/`IOCP`)",
                "لا تحجب الخيط؛ تُنفَّذ الردود في مرحلة `poll`",
              ],
              cellsEn: [
                "TCP / HTTP / WebSocket I/O",
                "OS kernel async sockets (`epoll`/`kqueue`/`IOCP`)",
                "Non-blocking; callbacks resume in the `poll` phase",
              ],
            },
            {
              cellsAr: [
                "`fs/promises`، `crypto.scrypt`، `zlib`، `dns.lookup`",
                "مجمع خيوط `libuv` (الافتراضي 4 خيوط)",
                "لا تحجب V8، لكنها تتنافس على خيوط المجمع",
              ],
              cellsEn: [
                "`fs/promises`, `crypto.scrypt`, `zlib`, `dns.lookup`",
                "`libuv` worker threadpool (default 4 threads)",
                "Does not block V8, but contends for threadpool slots",
              ],
            },
            {
              cellsAr: [
                "حسابات JS متزامنة، `JSON.parse` ضخم، `fs.readFileSync`",
                "خيط V8 الرئيسي مباشرةً",
                "تحجب حلقة الأحداث بالكامل وتوقف جميع الطلبات",
              ],
              cellsEn: [
                "Synchronous JS loops, huge `JSON.parse`, `fs.readFileSync`",
                "Main V8 JavaScript thread directly",
                "Blocks the entire Event Loop and stalls all requests",
              ],
            },
            {
              cellsAr: [
                "تحليل صور أو تشفير مخصص عبر `node:worker_threads`",
                "خيط V8 معزول بذاكرة وحلقة أحداث مستقلة",
                "معزول تمامًا عن الخيط الرئيسي (تبادل رسائل/ذاكرة مشتركة)",
              ],
              cellsEn: [
                "Heavy CPU tasks via `node:worker_threads`",
                "Isolated V8 thread with its own heap and Event Loop",
                "Completely offloaded from the main Event Loop",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مراحل حلقة الأحداث الست: `timers` مقابل `poll` مقابل `check`",
          en: "The six Event Loop phases: `timers` vs `poll` vs `check`",
        },
        paragraphs: {
          ar: [
            "تدور حلقة الأحداث في مسار حتمي عبر ست مراحل. في المرحلة الأولى **`timers`** يتحقق `libuv` من أي مؤقت `setTimeout` أو `setInterval` تجاوز الحد الأدنى للزمن المحدد؛ لاحظ أن التأخير المُمرَّر لـ `setTimeout(fn, 100)` هو **الحد الأدنى** وليس زمنًا دقيقًا مضمونًا، لأن أي عمل في المرحلة السابقة أو في المهام الدقيقة قد يؤخر تشغيله.",
            "في مرحلة **`poll`** يعالج Node.js ردود عمليات الإدخال والإخراج المكتملة (مثل قراءة ملف أو استجابة قاعدة بيانات). إذا استُدعي كل من `setTimeout(..., 0)` و`setImmediate(...)` **داخل رد نداء I/O** (أي أثناء مرحلة `poll`)، فإن `setImmediate` يُنفَّذ دائمًا أولًا لأن مرحلة `check` تلي مرحلة `poll` مباشرةً قبل عودة الحلقة إلى `timers`. أما في المستوى الأعلى للوحدة خارج I/O فترتيبهما غير حتمي لأنه يعتمد على سرعة بدء العملية.",
          ],
          en: [
            "The Event Loop iterates deterministically through six phases. In **`timers`**, `libuv` executes callbacks whose minimum threshold has elapsed; critically, `setTimeout(fn, 100)` guarantees a **minimum delay**, never an exact deadline, because preceding callbacks or microtasks can delay entry into the timers phase.",
            "During **`poll`**, Node.js processes completed I/O callbacks (such as file reads or socket data). When both `setTimeout(..., 0)` and `setImmediate(...)` are scheduled **inside an I/O callback**, `setImmediate` is guaranteed to run first because the **`check`** phase immediately follows **`poll`**, whereas `timers` waits for the next loop turn. At the top level of a script outside an I/O cycle, their relative order is nondeterministic and depends on process startup timing.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// ترتيب مراحل حتمي داخل نداء إدخال/إخراج (poll -> check -> timers)
import { readFile } from "node:fs";

readFile(import.meta.filename, () => {
  setTimeout(() => {
    console.log("2. timers phase: setTimeout(0)");
  }, 0);

  setImmediate(() => {
    console.log("1. check phase: setImmediate (always runs before timers after poll)");
  });
});`,
          explanation: {
            ar: "لأن رد النداء ينفذ داخل مرحلة `poll` بعد اكتمال قراءة الملف، تنتقل الحلقة فورًا إلى مرحلة `check` لتنفيذ `setImmediate` قبل أن تعود إلى بداية الدورة التالية لتنفيذ `setTimeout(0)`.",
            en: "Because the `readFile` callback executes in the `poll` phase, the loop transitions immediately to `check` (`setImmediate`) before wrapping around to `timers` (`setTimeout(0)`).",
          },
          expectedOutput:
            "1. check phase: setImmediate (always runs before timers after poll)\n2. timers phase: setTimeout(0)",
        },
      },
      {
        title: {
          ar: "أولوية `process.nextTick` مقابل طابور المهام الدقيقة (`Promise` Microtasks)",
          en: "`process.nextTick` priority vs the Promise microtask queue",
        },
        paragraphs: {
          ar: [
            "رغم اسمه المضلِّل تاريخيًا، لا ينتظر `process.nextTick()` الدورة التالية من حلقة الأحداث، بل يُنفَّذ **فورًا بعد اكتمال الشيفرة المتزامنة الحالية وقبل أي مهمة دقيقة لـ `Promise` وقبل انتقال الحلقة للمرحلة التالية**. يليه مباشرةً تفريغ كامل طابور المهام الدقيقة (`Promise.resolve().then(...)` و`queueMicrotask(...)`).",
            "نظرًا لأن Node.js يفرّغ طابور `nextTick` بالكامل قبل السماح للحلقة بالوصول إلى مرحلة `poll`، فإن استدعاء `process.nextTick` بشكل عودي غير محدود (Recursive `nextTick`) يسبّب **تجويع الإدخال والإخراج (I/O Starvation)**؛ إذ تظل الحلقة عالقة في تفريغ `nextTick` ولا تصل أبدًا إلى المؤقتات أو طلبات الشبكة. لذلك توصي وثائق Node.js الحديثة بتفضيل `setImmediate()` لتجزئة العمل عبر دورات الحلقة، أو استخدام `queueMicrotask()` عند الحاجة لسلوك قياسي متوافق مع الويب.",
          ],
          en: [
            "Despite its historically confusing name, `process.nextTick()` does not wait for the next Event Loop tick. Its callbacks run **immediately after the current synchronous JavaScript turn completes—even before Promise microtasks and before the loop advances to its next phase**. Immediately after the `nextTick` queue empties, Node.js drains the entire Promise microtask queue (`Promise.then`, `await`, `queueMicrotask`).",
            "Because Node.js drains `nextTick` completely before returning to `poll`, unbounded recursive `process.nextTick()` calls cause **I/O starvation**: timers and incoming network requests never get a turn. Modern Node.js documentation recommends `setImmediate()` whenever you want to yield control to I/O across loop turns, and standard `queueMicrotask()` when you specifically need a Web-compatible microtask.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// أولوية جدولة دقيقة: متزامن -> nextTick -> مهام صغرى -> مهام كبرى (timers/check)
console.log("1. synchronous start");

setTimeout(() => console.log("5. timer (setTimeout 0)"), 0);

Promise.resolve().then(() => {
  console.log("4. promise microtask (.then)");
});

queueMicrotask(() => {
  console.log("4b. queueMicrotask (same microtask queue, FIFO after Promise.then)");
});

process.nextTick(() => {
  console.log("3. process.nextTick (runs before Promise microtasks)");
});

console.log("2. synchronous end");`,
          explanation: {
            ar: "يوضح التسلسل الدقيق في Node.js 22: تنتهي الشيفرة المتزامنة أولًا (`1` ثم `2`)، يليها `process.nextTick` (`3`)، ثم طابور المهام الدقيقة بترتيب الإدخال (`4` ثم `4b`)، وأخيرًا تبدأ مراحل حلقة الأحداث (`5`).",
            en: "Demonstrates exact Node.js 22 ordering: synchronous code finishes (`1`, `2`), then `process.nextTick` (`3`), then the FIFO microtask queue (`4`, `4b`), and finally Event Loop phases (`5`).",
          },
          expectedOutput:
            "1. synchronous start\n2. synchronous end\n3. process.nextTick (runs before Promise microtasks)\n4. promise microtask (.then)\n4b. queueMicrotask (same microtask queue, FIFO after Promise.then)\n5. timer (setTimeout 0)",
        },
      },
      {
        title: {
          ar: "حجب حلقة الأحداث، ومراقبة التأخير، وهجمات Event-Loop DoS وReDoS",
          en: "Blocking the Event Loop, lag monitoring, and Event-Loop DoS / ReDoS",
        },
        paragraphs: {
          ar: [
            "في خادم HTTP يخدم 500 مستخدم متزامن، إذا نفّذ مسار واحد فقط عملية متزامنة تستغرق ثانية واحدة (مثل حلقة تشفير متزامنة أو تعبير نمطي معقّد)، فلن يتأخر ذلك الطلب وحده، بل ستتوقف جميع الطلبات الـ499 الأخرى لثانية كاملة لأن خيط V8 مشغول ولا يستطيع العودة لمرحلة `poll`. تُعرف هذه الظاهرة بحجب حلقة الأحداث (Blocking the Event Loop).",
            "لمعالجة ذلك هندسيًا، نراقب صحة الحلقة في الإنتاج عبر `monitorEventLoopDelay` من الوحدة القياسية `node:perf_hooks` لقياس المئين 99 للتأخير (p99 lag)، ونفوّض الحسابات الثقيلة إلى `node:worker_threads` أو نجزئها بشكل غير متزامن، كما نطبّق حدودًا صارمة على أطوال مدخلات المستخدم ونتجنب التعبيرات النمطية ذات التراجع الأُسّي (Catastrophic Backtracking) التي تفتح باب هجمات ReDoS.",
          ],
          en: [
            "On an HTTP server handling 500 concurrent clients, a single synchronous 1-second task—such as synchronous crypto, massive JSON serialization, or an exponential regex—does not merely slow down one user; it freezes all 499 other requests for a full second because V8 cannot return to the `poll` phase. This is known as blocking the Event Loop.",
            "Production Node.js services defend against this by instrumenting loop responsiveness with `monitorEventLoopDelay` from `node:perf_hooks` (alerting on p99 lag spikes), offloading CPU-intensive algorithms to `node:worker_threads`, enforcing strict input length limits, and replacing super-linear regular expressions to eliminate Regular Expression Denial-of-Service (ReDoS).",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// مراقبة تأخر حلقة الأحداث والحماية من ReDoS بتحقق خطي محدود
import { monitorEventLoopDelay } from "node:perf_hooks";

const histogram = monitorEventLoopDelay({ resolution: 20 });
histogram.enable();

// فحص مدخل محدود آمن (زمن خطي O(n) بلا محددات متداخلة كـ(a+)+$)
const SAFE_USERNAME_PATTERN = /^[a-zA-Z0-9_-]{3,32}$/;

export function isValidUsername(raw: string): boolean {
  if (raw.length < 3 || raw.length > 32) {
    return false;
  }
  return SAFE_USERNAME_PATTERN.test(raw);
}

// بلّغ تأخر حلقة أحداث p99 بالميلي ثانية
setTimeout(() => {
  const p99Ms = (histogram.percentile(99) / 1e6).toFixed(2);
  console.log(\`Event Loop p99 delay: \${p99Ms} ms\`);
  console.log("Valid user:", isValidUsername("sanad_dev22"));
  histogram.disable();
}, 120);`,
          explanation: {
            ar: "يفعّل المثال `monitorEventLoopDelay` لقياس تأخير حلقة الأحداث بدقة عالية، ويستبدل التعبيرات النمطية المتداخلة بنمط خطي محدود الطول يمنع هجمات ReDoS.",
            en: "Enables `monitorEventLoopDelay` to capture p99 Event Loop lag while demonstrating a length-bounded, linear-time regex free of nested quantifiers.",
          },
          expectedOutput:
            "Event Loop p99 delay: 20.45 ms\nValid user: true",
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة أمنية: منع حجب حلقة الأحداث وهجمات ReDoS",
            en: "Security rule: Preventing Event-Loop DoS and ReDoS attacks",
          },
          body: {
            ar: "أي مدخل خبيث يجبر خيط V8 على العمل المتزامن لبضع ثوانٍ يكفي لإسقاط الخادم بالكامل لجميع المستخدمين (Asymmetric DoS). تجنّب التعبيرات النمطية ذات المكمّمات المتداخلة مثل `/(a+)+$/`، وافرض حدًا أقصى لطول النصوص قبل مطابقتها أو تحليلها، ولا تستخدم دوال `*Sync` (مثل `pbkdf2Sync` أو `readFileSync`) داخل معالجات طلبات HTTP، وفوّض أي معالجة CPU مكثفة إلى `worker_threads` مع مهلة زمنية صارمة.",
            en: "A single malicious input that stalls the V8 thread for seconds takes down the entire server for every concurrent user (asymmetric DoS). Eliminate regexes with nested quantifiers such as `/(a+)+$/`, enforce strict maximum input lengths before parsing or matching, ban `*Sync` calls (`pbkdf2Sync`, `readFileSync`) inside HTTP request handlers, and offload CPU-heavy work to `worker_threads` with hard timeouts.",
          },
        },
      },
      {
        "title": {
          "ar": "الخلاصة السريعة وورقة المراجعة قبل الامتحان",
          "en": "Quick review and cheat sheet before the exam"
        },
        "paragraphs": {
          "ar": [
            "خمس جمل تلخص الدرس: Node.js يشغّل JavaScript خارج المتصفح بمحرك V8 نفسه. خيط واحد ينفّذ شيفرتك، وحلقة الأحداث (Event Loop) توزّع الانتظار على النظام. لا تحجب الخيط بحساب طويل أو قراءة متزامنة في مسار الطلبات. كل عملية بطيئة تطلبها ثم تكمل، ويصلك إشعار عند انتهائها. وبهذا يخدم خادم واحد آلاف الاتصالات المنتظرة بذاكرة قليلة."
          ],
          "en": [
            "Five sentences summarize the lesson: Node.js runs JavaScript outside the browser on the same V8 engine. One thread executes your code, and the event loop delegates waiting to the operating system. Never block that thread with long computation or synchronous reads in the request path. You start each slow operation and move on, notified when it finishes. That is how one server handles thousands of waiting connections with little memory."
          ]
        },
        "table": {
          "title": {
            "ar": "ورقة مراجعة: مفاهيم الدرس الأول",
            "en": "Cheat sheet: first-lesson concepts"
          },
          "headers": {
            "ar": [
              "المفهوم",
              "معناه بجملة واحدة"
            ],
            "en": [
              "Concept",
              "Meaning in one sentence"
            ]
          },
          "rows": [
            {
              "cellsAr": [
                "الخيط الواحد (Single Thread)",
                "منفّذ واحد لشيفرتك؛ حجبُه يوقف الجميع"
              ],
              "cellsEn": [
                "Single thread",
                "One executor for your code; blocking it stalls everyone"
              ]
            },
            {
              "cellsAr": [
                "حلقة الأحداث (Event Loop)",
                "جدول يسلّم العمل الجاهز للخيط عند فراغه"
              ],
              "cellsEn": [
                "Event loop",
                "A scheduler handing ready work to the free thread"
              ]
            },
            {
              "cellsAr": [
                "غير متزامن (Asynchronous)",
                "اطلب العملية البطيئة وأكمل، والنتيجة تأتي لاحقًا"
              ],
              "cellsEn": [
                "Asynchronous",
                "Start the slow operation and continue; the result comes later"
              ]
            },
            {
              "cellsAr": [
                "المنفذ (Port)",
                "رقم باب يميّز برنامجك على الجهاز، مثل 3000"
              ],
              "cellsEn": [
                "Port",
                "A door number identifying your program, e.g. 3000"
              ]
            },
            {
              "cellsAr": [
                "وحدة مدمجة (Core Module)",
                "مكتبة تأتي مع Node.js مثل http وfs"
              ],
              "cellsEn": [
                "Core module",
                "A library shipped with Node.js, such as http and fs"
              ]
            }
          ]
        }
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تجويع حلقة الأحداث عبر استدعاء `process.nextTick()` العودي",
          en: "Starving the Event Loop with recursive `process.nextTick()` calls",
        },
        body: {
          ar: "إذا استدعت دالة `process.nextTick` نفسها مرارًا لتجزئة عمل طويل، فلن ينتقل Node.js أبدًا إلى مرحلة `poll` أو `timers`، فتتوقف استجابات الشبكة والمؤقتات تمامًا. استخدم `setImmediate()` لتجزئة الدفعات بين دورات الحلقة أو انقل الحساب إلى `worker_threads`.",
          en: "If a function recursively schedules itself with `process.nextTick()`, Node.js never exits the microtask drain to reach `poll` or `timers`, completely freezing network I/O. Use `setImmediate()` to yield across Event Loop turns or offload CPU work to `worker_threads`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "افتراض أن `async/await` ينقل الكود الحسابي إلى خيط آخر تلقائيًا",
          en: "Assuming `async/await` automatically moves CPU work off the main thread",
        },
        body: {
          ar: "إضافة كلمة `async` أمام دالة تحتوي على حلقة حسابية ثقيلة أو `JSON.parse` لملف 100 ميغابايت لا تجعلها متوازية؛ بل يستمر تنفيذها متزامنًا على خيط V8 الرئيسي ويحجب جميع الطلبات حتى تصل إلى نقطة `await` لعملية غير متزامنة فعلية.",
          en: "Marking a function `async` does not move synchronous loops or a 100 MB `JSON.parse` to a background thread. Everything inside an `async` function runs synchronously on the main V8 thread until it awaits a genuinely asynchronous I/O or worker operation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تفكيك ترتيب التنفيذ بين المراحل و`nextTick` والمهام الدقيقة",
          en: "Exercise 1: Predicting and verifying Event Loop phase and microtask ordering",
        },
        prompt: {
          ar: "اكتب وحدة Node.js 22 ESM بـ TypeScript تتحقق برمجيًا من ترتيب تنفيذ: الشيفرة المتزامنة، و`process.nextTick`، و`Promise.resolve().then`، و`setImmediate`، و`setTimeout(..., 0)` داخل رد نداء `fs.readFile`، وتسجّل النتيجة في مصفوفة وتؤكد تطابقها باستخدام `node:assert/strict`.",
          en: "Write a Node.js 22 ESM TypeScript module that records the execution order of synchronous code, `process.nextTick`, `Promise.resolve().then`, `setImmediate`, and `setTimeout(..., 0)` inside an `fs.readFile` callback, asserting the exact deterministic sequence using `node:assert/strict`.",
        },
        requirements: {
          ar: [
            "استخدم بادئة `node:` لجميع الوحدات المدمجة (`node:fs` و`node:assert/strict`).",
            "نفّذ الجدولة داخل رد نداء `readFile` لضمان حتمية سبق `setImmediate` على `setTimeout(0)`.",
            "أضف تحققًا صارمًا بـ `assert.deepEqual` يثبت الترتيب الخماسي الكامل.",
          ],
          en: [
            "Use the `node:` prefix for all built-in modules (`node:fs`, `node:assert/strict`).",
            "Schedule the callbacks inside a `readFile` callback so `setImmediate` deterministically precedes `setTimeout(0)`.",
            "Verify the final 5-element execution trace with `assert.deepEqual`.",
          ],
        },
        hint: {
          ar: "عند انتهاء آخر استدعاء (`setTimeout`)، تكون جميع العناصر الخمسة قد أُضيفت إلى مصفوفة `trace`، وهو الموضع المثالي لاستدعاء `assert.deepEqual`.",
          en: "Because `setTimeout(0)` runs in the subsequent `timers` phase after `check`, its callback is the ideal place to run `assert.deepEqual` on the complete `trace` array.",
        },
        solution: {
          language: "typescript",
          code: `import assert from "node:assert/strict";
import { readFile } from "node:fs";

const trace: string[] = [];

readFile(import.meta.filename, (err) => {
  if (err) {
    throw err;
  }

  trace.push("sync-in-poll");

  setTimeout(() => {
    trace.push("timers-setTimeout");
    assert.deepEqual(trace, [
      "sync-in-poll",
      "nextTick",
      "promise-microtask",
      "check-setImmediate",
      "timers-setTimeout",
    ]);
    console.log("Verified deterministic order:", trace.join(" -> "));
  }, 0);

  setImmediate(() => {
    trace.push("check-setImmediate");
  });

  Promise.resolve().then(() => {
    trace.push("promise-microtask");
  });

  process.nextTick(() => {
    trace.push("nextTick");
  });
});`,
          explanation: {
            ar: "داخل مرحلة `poll` يكتمل الكود المتزامن أولًا، ثم تُفرَّغ قائمتا `nextTick` و`Promise` قبل الانتقال إلى مرحلة `check` (`setImmediate`)، وأخيرًا تبدأ الدورة التالية في مرحلة `timers` (`setTimeout`).",
            en: "Inside `poll`, synchronous code runs first, then `nextTick` and Promise microtasks drain before the loop enters `check` (`setImmediate`), and finally `timers` executes `setTimeout` on the next cycle.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تفريغ حساب CPU ثقيل دون حجب حلقة الأحداث عبر `setImmediate`",
          en: "Exercise 2: Cooperative batch chunking with `setImmediate` to keep the Event Loop responsive",
        },
        prompt: {
          ar: "لديك مصفوفة كبيرة من 200,000 رقم تحتاج لحساب مجموع مربعاتها داخل دالة غير متزامنة دون حجب مؤقتات وطلبات الخادم لأكثر من بضع ملّي ثوانٍ. اكتب دالة `sumSquaresChunked` تجزّئ العمل إلى دفعات وتتنازل عن الخيط باستخدام `setImmediate` من `node:timers/promises`.",
          en: "Given an array of 200,000 numbers, write an async function `sumSquaresChunked` that computes the sum of squares in bounded batches, yielding back to the Event Loop between chunks using `setImmediate` from `node:timers/promises` so concurrent timers and I/O remain responsive.",
        },
        requirements: {
          ar: [
            "استورد `setImmediate` من `node:timers/promises`.",
            "حدّد حجم دفعة افتراضي قابل للضبط (مثل `chunkSize = 10_000`) وتحقق من أنه موجب.",
            "استخدم `monitorEventLoopDelay` لإثبات بقاء تأخير الحلقة منخفضًا أثناء الحساب.",
          ],
          en: [
            "Import `setImmediate` from `node:timers/promises`.",
            "Accept a configurable `chunkSize` (default `10_000`) and validate that it is a positive integer.",
            "Use `monitorEventLoopDelay` to verify low loop lag while computing.",
          ],
        },
        hint: {
          ar: "أضف `await setImmediate()` بعد كل دفعة داخل حلقة `for` خارجية تتقدم بمقدار `chunkSize`؛ وبذلك تسمح لمرحلة `poll` بمعالجة طلبات الشبكة بين الدفعات.",
          en: "Call `await setImmediate()` at the end of each batch in an outer `for` loop stepping by `chunkSize`, giving `poll` and `timers` a chance to run between chunks.",
        },
        solution: {
          language: "typescript",
          code: `import { monitorEventLoopDelay } from "node:perf_hooks";
import { setImmediate as yieldToEventLoop } from "node:timers/promises";

export async function sumSquaresChunked(
  values: readonly number[],
  chunkSize = 10_000,
): Promise<number> {
  if (!Number.isInteger(chunkSize) || chunkSize <= 0) {
    throw new RangeError("chunkSize must be a positive integer");
  }

  let total = 0;
  for (let start = 0; start < values.length; start += chunkSize) {
    const end = Math.min(start + chunkSize, values.length);
    for (let i = start; i < end; i++) {
      const n = values[i] ?? 0;
      total += n * n;
    }
    // تنازل بعد كل دفعة فلا يجوع إدخال/إخراج ومؤقتات معلقة أبدًا
    await yieldToEventLoop();
  }
  return total;
}

const monitor = monitorEventLoopDelay({ resolution: 10 });
monitor.enable();

const data = Array.from({ length: 200_000 }, (_, i) => i + 1);
const result = await sumSquaresChunked(data);
console.log({ result, maxLagMs: Number((monitor.max / 1e6).toFixed(2)) });
monitor.disable();`,
          explanation: {
            ar: "التنازل عبر `setImmediate` من `node:timers/promises` يمرّر التحكم إلى دورة حلقة الأحداث التالية دون تجويع الإدخال والإخراج، مع الإشارة إلى أن الحسابات الأثقل بكثير يُفضَّل نقلها إلى `node:worker_threads`.",
            en: "Yielding with `setImmediate` from `node:timers/promises` keeps the main thread responsive for modest batch workloads; for truly heavy sustained CPU work, offload to `node:worker_threads`.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ينفّذ Node.js شيفرة JavaScript على خيط V8 واحد، بينما تتولى `libuv` الإدخال/الإخراج غير المتزامن عبر النواة ومجمع خيوط افتراضي من 4 خيوط.",
      "تمر حلقة الأحداث بست مراحل متتابعة: `timers` ثم `pending callbacks` ثم `idle/prepare` ثم `poll` ثم `check` ثم `close callbacks`.",
      "تُفرَّغ قائمتا `process.nextTick` ثم المهام الدقيقة للوعود (`Promise` / `queueMicrotask`) بالكامل بعد كل عملية JS وقبل المرحلة التالية.",
      "العمليات المتزامنة الثقيلة وتعبيرات ReDoS تحجب خيط V8 وتسبب حجب خدمة شامل لجميع المستخدمين؛ راقب التأخير بـ `monitorEventLoopDelay` وفوّض الحسابات الثقيلة إلى `worker_threads`.",
      "لا تستخدم `process.nextTick` العودي لتجزئة العمل لأنه يجوّع مرحلة `poll`؛ استخدم `setImmediate` بدلًا منه.",
    ],
    takeawaysEn: [
      "Node.js executes JavaScript on a single V8 thread while `libuv` handles async I/O via OS kernel primitives and a default 4-thread worker pool.",
      "The Event Loop cycles through six phases: `timers`, `pending callbacks`, `idle/prepare`, `poll`, `check`, and `close callbacks`.",
      "`process.nextTick` callbacks drain first, followed by Promise microtasks (`queueMicrotask`/`.then`), after every JS execution turn and before the next loop phase.",
      "Synchronous CPU-bound work and ReDoS patterns stall the entire server; monitor p99 lag with `monitorEventLoopDelay` and offload heavy CPU tasks to `worker_threads`.",
      "Avoid recursive `process.nextTick` for chunking because it starves I/O; use `setImmediate` instead.",
    ],
    glossary: [
      {
        term: "V8 Engine",
        definition: {
          ar: "محرك JavaScript مفتوح المصدر المطوّر بـ C++ والذي يترجم شيفرة JS إلى شيفرة آلة ويدير الذاكرة وجامع القمامة داخل Node.js.",
          en: "The open-source C++ JavaScript engine that JIT-compiles JS to machine code and manages heap allocation and garbage collection in Node.js.",
        },
      },
      {
        term: "libuv",
        definition: {
          ar: "مكتبة C متعددة المنصات توفّر لـ Node.js حلقة الأحداث، والإدخال/الإخراج غير المتزامن عبر النواة، ومجمع الخيوط العاملة.",
          en: "The cross-platform C library providing Node.js with its Event Loop, OS async I/O abstraction, and worker threadpool.",
        },
      },
      {
        term: "Event Loop Phases",
        definition: {
          ar: "المراحل الست المتسلسلة (`timers`، `pending callbacks`، `idle/prepare`، `poll`، `check`، `close callbacks`) التي تعالج بها `libuv` ردود الأحداث.",
          en: "The six ordered stages (`timers`, `pending callbacks`, `idle/prepare`, `poll`, `check`, `close callbacks`) through which `libuv` dispatches callbacks.",
        },
      },
      {
        term: "Microtask Queue",
        definition: {
          ar: "طابور المهام الدقيقة (`Promise.then` و`await` و`queueMicrotask`) الذي يُفرَّغ بالكامل فور انتهاء المهمة الحالية وقبل المرحلة التالية من الحلقة.",
          en: "The high-priority queue (`Promise.then`, `await`, `queueMicrotask`) drained completely after the current JS turn before the Event Loop moves on.",
        },
      },
      {
        term: "ReDoS (Regular Expression DoS)",
        definition: {
          ar: "هجوم حجب خدمة يستغل التراجع الأُسّي في تعبيرات نمطية سيئة التصميم لتجميد خيط V8 ومنع الخادم من خدمة الطلبات.",
          en: "A denial-of-service attack exploiting catastrophic backtracking in poorly constructed regular expressions to freeze the V8 thread.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// Node.js 22 LTS — مراحل حلقة الأحداث ومهام صغرى ومراقبة تأخر
import { readFile } from "node:fs";
import { monitorEventLoopDelay } from "node:perf_hooks";

const delayMonitor = monitorEventLoopDelay({ resolution: 20 });
delayMonitor.enable();

console.log("[1] Main script synchronous start");

process.nextTick(() => {
  console.log("[3] process.nextTick (runs before Promise microtasks)");
});

queueMicrotask(() => {
  console.log("[4] queueMicrotask (Promise microtask queue)");
});

readFile(import.meta.filename, "utf8", (err, content) => {
  if (err) {
    console.error("Read error:", err.message);
    return;
  }
  console.log(\`[5] poll phase: read \${content.length} chars\`);

  setTimeout(() => {
    const p99Ms = (delayMonitor.percentile(99) / 1e6).toFixed(2);
    console.log(\`[7] timers phase: setTimeout(0) | p99 lag = \${p99Ms} ms\`);
    delayMonitor.disable();
  }, 0);

  setImmediate(() => {
    console.log("[6] check phase: setImmediate (precedes timers after poll)");
  });
});

console.log("[2] Main script synchronous end");`,
    quiz: [
      {
        questionAr:
          "أي العمليات التالية تُنفَّذ داخل مجمع خيوط `libuv` (Threadpool) بدلًا من مآخذ الشبكة غير الحاجبة في النواة؟",
        questionEn:
          "Which of the following operations executes on the `libuv` worker threadpool rather than via non-blocking OS network sockets?",
        optionsAr: [
          "استقبال طلبات HTTP الواردة عبر `node:http`",
          "تجزئة كلمات المرور غير المتزامنة عبر `crypto.scrypt` وقراءة الملفات عبر `fs/promises`",
          "تنفيذ حلقات `for` الحسابية داخل دالة `async`",
          "إرسال رسائل عبر مقبس TCP مفتوح",
        ],
        optionsEn: [
          "Accepting incoming HTTP requests via `node:http`",
          "Asynchronous password hashing via `crypto.scrypt` and file reads via `fs/promises`",
          "Running synchronous `for` loops inside an `async` function",
          "Writing packets over an open TCP socket",
        ],
        answer: 1,
        explanationAr:
          "تُنفَّذ عمليات `fs` و`crypto.scrypt` و`zlib` و`dns.lookup` على مجمع خيوط `libuv` (افتراضيًا 4 خيوط)، بينما تستخدم الشبكة مآخذ النواة غير الحاجبة مباشرةً.",
        explanationEn:
          "`fs`, `crypto.scrypt`, `zlib`, and `dns.lookup` use the `libuv` threadpool (default 4 threads), whereas network sockets rely directly on OS kernel async I/O.",
      },
      {
        questionAr:
          "داخل رد نداء I/O (في مرحلة `poll`)، إذا استدعيت `setTimeout(fnA, 0)` و`setImmediate(fnB)` معًا، أيّهما يُنفَّذ أولًا دائمًا؟",
        questionEn:
          "Inside an I/O callback (during the `poll` phase), if you schedule both `setTimeout(fnA, 0)` and `setImmediate(fnB)`, which executes first deterministically?",
        optionsAr: [
          "`fnA` دائمًا لأن مهلة المؤقت 0 ملّي ثانية",
          "`fnB` دائمًا لأن مرحلة `check` تلي مرحلة `poll` مباشرةً قبل العودة إلى `timers`",
          "الترتيب عشوائي دائمًا حتى داخل ردود الإدخال والإخراج",
          "يُنفَّذان بالتوازي على خيطين مختلفين في V8",
        ],
        optionsEn: [
          "`fnA` always runs first because its timeout is 0 ms",
          "`fnB` always runs first because the `check` phase immediately follows `poll` before wrapping back to `timers`",
          "The order is always nondeterministic even inside I/O callbacks",
          "Both execute in parallel on two separate V8 threads",
        ],
        answer: 1,
        explanationAr:
          "تلي مرحلة `check` (المخصصة لـ `setImmediate`) مرحلة `poll` مباشرةً في دورة `libuv`، ولذلك يسبق `setImmediate` دائمًا `setTimeout(..., 0)` عند جدولتهما من داخل رد نداء I/O.",
        explanationEn:
          "The `check` phase (`setImmediate`) immediately follows `poll` in the `libuv` cycle, guaranteeing `setImmediate` runs before `setTimeout(..., 0)` when both are scheduled from an I/O callback.",
      },
      {
        questionAr:
          "ما ترتيب التنفيذ الصحيح بين `process.nextTick` و`Promise.resolve().then` و`setImmediate` بعد انتهاء الشيفرة المتزامنة الحالية؟",
        questionEn:
          "What is the exact execution order among `process.nextTick`, `Promise.resolve().then`, and `setImmediate` right after synchronous code finishes?",
        optionsAr: [
          "`Promise.then` ثم `process.nextTick` ثم `setImmediate`",
          "`setImmediate` ثم `process.nextTick` ثم `Promise.then`",
          "`process.nextTick` ثم `Promise.then` ثم `setImmediate`",
          "`Promise.then` ثم `setImmediate` ثم `process.nextTick`",
        ],
        optionsEn: [
          "`Promise.then` -> `process.nextTick` -> `setImmediate`",
          "`setImmediate` -> `process.nextTick` -> `Promise.then`",
          "`process.nextTick` -> `Promise.then` -> `setImmediate`",
          "`Promise.then` -> `setImmediate` -> `process.nextTick`",
        ],
        answer: 2,
        explanationAr:
          "يُفرّغ Node.js طابور `process.nextTick` أولًا، ثم طابور المهام الدقيقة للوعود (`Promise.then` / `queueMicrotask`)، ثم تستكمل حلقة الأحداث مراحلها حتى تصل إلى `setImmediate`.",
        explanationEn:
          "Node.js drains the `process.nextTick` queue first, then the Promise microtask queue, and only afterward advances Event Loop phases to run `setImmediate`.",
      },
      {
        questionAr:
          "لماذا يُعد التعبير النمطي ذو التراجع الكارثي (ReDoS) أو استدعاء `crypto.pbkdf2Sync` داخل معالج طلب HTTP خطرًا أمنيًا جسيمًا في Node.js؟",
        questionEn:
          "Why is a catastrophic-backtracking regex (ReDoS) or a `crypto.pbkdf2Sync` call inside an HTTP handler a severe security risk in Node.js?",
        optionsAr: [
          "لأنه يمسح ملف `package-lock.json` أثناء التشغيل",
          "لأنه يحجب خيط V8 الرئيسي الوحيد فيتوقف الخادم عن معالجة جميع طلبات المستخدمين الآخرين (Event-Loop DoS)",
          "لأنه يسمح للمتصفح بقراءة متغيرات البيئة مباشرةً",
          "لأنه يعطّل تشفير TLS على اتصالات HTTPS فقط",
        ],
        optionsEn: [
          "Because it deletes `package-lock.json` at runtime",
          "Because it blocks the single main V8 thread, halting the Event Loop and starving all other concurrent users (Event-Loop DoS)",
          "Because it exposes environment variables directly to the browser",
          "Because it disables TLS encryption on HTTPS sockets",
        ],
        answer: 1,
        explanationAr:
          "نظرًا لأن تنفيذ JavaScript أحادي الخيط في Node.js، فإن إشغال خيط V8 بحساب متزامن طويل أو ReDoS يمنع حلقة الأحداث من العودة إلى مرحلة `poll` لخدمة بقية الطلبات، ما يتيح هجوم حجب خدمة بتكلفة ضئيلة للمهاجم.",
        explanationEn:
          "Because JavaScript runs on a single main thread, stalling V8 with synchronous CPU work or ReDoS prevents the Event Loop from returning to `poll`, enabling low-cost Denial-of-Service against every concurrent client.",
      },
    ],
  },
  {
    slug: "nodejs-esm-commonjs-packages",
    titleAr: "الوحدات البرمجية ESM مقابل CommonJS وإدارة الحزم وأمن سلسلة التوريد",
    titleEn: "Modules (ESM vs CommonJS), package.json, and supply-chain security",
    summaryAr:
      "مقارنة هندسية معمقة بين نظام الوحدات القياسي ECMAScript Modules (`ESM`) ونظام `CommonJS` في Node.js 22 LTS، وإعداد `\"type\": \"module\"` وخريطة التصدير `exports` في `package.json` لتغليف واجهات الحزم، والالتزام ببادئة الوحدات المدمجة `node:`، وتطبيق ممارسات أمن سلسلة التوريد عبر ملفات القفل المجمدة (Frozen Lockfiles) وتدقيق التبعيات وتقييد سكربتات `postinstall`.",
    summaryEn:
      "An engineering-grade comparison of standard ECMAScript Modules (`ESM`) versus legacy `CommonJS` in Node.js 22 LTS, configuring `\"type\": \"module\"` and `package.json` `exports` maps for strict package encapsulation, enforcing the `node:` built-in module specifier prefix, and hardening supply-chain security with frozen lockfiles, dependency auditing, and `postinstall` script hygiene.",
    duration: "110 دقيقة",
    source: "https://nodejs.org/docs/latest-v22.x/api/esm.html",
    prerequisitesAr: [
      "فهم بنية Node.js وحلقة الأحداث وأساسيات نظام الملفات.",
      "معرفة أساسية بتراكيب `import`/`export` وملف `package.json` ومديري الحزم (`pnpm` أو `npm`).",
    ],
    prerequisitesEn: [
      "Understanding of the Node.js runtime architecture and basic file paths.",
      "Familiarity with JavaScript `import`/`export` syntax, `package.json`, and package managers (`pnpm` or `npm`).",
    ],
    objectivesAr: [
      "المقارنة الدقيقة بين `ESM` و`CommonJS` من حيث التحليل الساكن، والتحميل غير المتزامن، والروابط الحية (Live Bindings)، و`import.meta`.",
      "ضبط `package.json` باستخدام `\"type\": \"module\"` وخريطة `exports` الشرطية لعزل الملفات الداخلية للحزمة ومنع الاستيراد العميق غير المصرح به.",
      "اعتماد بادئة `node:` للوحدات المدمجة دائمًا ومنع التباسها أو اختطافها عبر حزم خارجية (Dependency Shadowing).",
      "إدارة التوافق البيني (Interop) بين `ESM` و`CommonJS` في Node.js 22 بأمان ووعي بتفاصيل التحميل.",
      "تأمين سلسلة التوريد البرمجية باستخدام ملفات قفل مجمدة (`--frozen-lockfile`) وتدقيق الثغرات وضبط سكربتات التثبيت (`postinstall`).",
    ],
    objectivesEn: [
      "Contrast `ESM` and `CommonJS` across static analysis, asynchronous loading, live bindings, top-level `await`, and `import.meta`.",
      "Configure `package.json` with `\"type\": \"module\"` and conditional `exports` maps to enforce strict public API encapsulation.",
      "Consistently apply the `node:` built-in specifier prefix to disambiguate core modules and block package shadowing.",
      "Navigate `ESM` and `CommonJS` interoperability cleanly in Node.js 22 LTS.",
      "Harden software supply-chain hygiene using frozen lockfiles (`--frozen-lockfile`), vulnerability audits, and `postinstall` script controls.",
    ],
    explanationAr: [
      "تطوّر نظام الوحدات في Node.js من **`CommonJS` (`CJS`)** — الذي صُمّم في بدايات Node.js قبل وجود معيار رسمي للوحدات في لغة JavaScript — إلى **وحدات ECMAScript القياسية (`ESM`)** التي أصبحت المعيار الرسمي والموحد بين المتصفحات والخوادم. يعتمد `CommonJS` على دالة `require()` المتزامنة وكائن `module.exports`، مما يجعل بنية الاستيراد ديناميكية ويصعّب التحليل الساكن أو إزالة الشيفرة غير المستخدمة (Tree-shaking). أما `ESM` فيعتمد على تصريحات `import` و`export` الساكنة التي تُحلَّل قبل التنفيذ، وتوفر **روابط حية (Live Read-only Bindings)**، وتدعم `Top-level await` والتحميل غير المتزامن.",
      "لتفعيل `ESM` افتراضيًا لملفات `.js` داخل مشروعك، تُضيف الحقل `\"type\": \"module\"` إلى أقرب ملف `package.json` أب (ويمكن دائمًا فرض التنسيق صراحةً عبر الامتداد `.mjs` لـ ESM أو `.cjs` لـ CommonJS). وفي Node.js 22، لم تعد بحاجة إلى الحيل القديمة مثل `fileURLToPath(import.meta.url)` لمجرد الحصول على مسار الملف أو مجلده، إذ أصبحت الخاصيتان القياسيتان **`import.meta.filename`** و**`import.meta.dirname`** متاحتين مباشرةً داخل وحدات ESM، إلى جانب تفعيل الوضع الصارم (`strict mode`) تلقائيًا واختفاء المتغيرات العلوية التقليدية `__filename` و`__dirname` و`require`.",
      "يوفّر `package.json` الحديث آلية معمارية حاسمة تُسمّى **خريطة `exports`** (Package Exports Map) التي تحل محل الحقل القديم `main`. عبر `exports` تعلن عن نقاط الدخول العامة المسموح باستيرادها فقط (مثل `.` و`./client`)، وتدعم التصدير الشرطي لكل من `types` و`import` و`require`، والأهم أنها **تمنع المستهلكين من استيراد أي ملف داخلي غير مُدرج في الخريطة** (`ERR_PACKAGE_PATH_NOT_EXPORTED`). وبالتوازي، يُعد استخدام بادئة **`node:`** عند استيراد الوحدات المدمجة (مثل `import { readFile } from \"node:fs/promises\"`) ممارسة إلزامية في Node.js 22 لأنها تضمن تجاوز مجلد `node_modules` بالكامل وتُشترط أصلًا لوحدات جديدة مثل `node:test` و`node:sqlite`.",
      "على مستوى الهندسة الإنتاجية، تمثّل شجرة التبعيات الخارجية (`node_modules`) أحد أكبر أسطح الهجوم في تطبيقات Node.js. فقد تتعرض حزمة فرعية شائعة لاختطاف حساب مطورها أو لخطأ مطبعي في الاسم (Typosquatting) وتنفّذ شيفرة خبيثة تلقائيًا عبر خطاف `postinstall` لحظة التثبيت. لذلك تعتمد الفرق المحترفة على **ملفات القفل المجمدة** في التكامل المستمر (`pnpm install --frozen-lockfile` أو `npm ci`) لضمان التثبيت الحتمي بالبصمات المشفّرة (`integrity` SHA-512)، وتقليص عدد التبعيات، ومراجعة سكربتات دورة الحياة وتدقيق الثغرات دوريًا.",
    ],
    explanationEn: [
      "Node.js evolved from **`CommonJS` (`CJS`)**—created before JavaScript had an official module specification—to standard **ECMAScript Modules (`ESM`)**, the unified specification shared by modern browsers and server runtimes. `CommonJS` relies on synchronous `require()` calls and mutable `module.exports` objects, making static analysis and tree-shaking difficult. `ESM` uses statically analyzable `import`/`export` declarations, provides **live read-only bindings**, runs strictly in strict mode, and natively supports asynchronous graph loading and top-level `await`.",
      "Setting `\"type\": \"module\"` in `package.json` makes `.js` files resolve as ESM by default (while `.mjs` always forces ESM and `.cjs` always forces CommonJS). In Node.js 22 LTS, ESM modules no longer have legacy `require`, `__filename`, or `__dirname` globals; instead, they expose **`import.meta.url`**, and Node.js 22 provides first-class **`import.meta.filename`** and **`import.meta.dirname`** properties out of the box without manual `fileURLToPath` boilerplate.",
      "Modern `package.json` authoring relies on the **`exports` map** rather than legacy `main`. An `exports` map explicitly declares a package's public entry points (with conditional branches for `types`, `import`, and `require`) and **enforces strict encapsulation**: any attempt by a consumer to deep-import an unexported internal path fails with `ERR_PACKAGE_PATH_NOT_EXPORTED`. Alongside `exports`, prefixing all core imports with **`node:`** (for example `import { createHash } from \"node:crypto\"`) guarantees the loader bypasses `node_modules`, blocks typosquatting/shadowing attacks, and is mandatory for newer built-ins such as `node:test`.",
      "In production engineering, the third-party dependency graph is one of the highest-risk attack surfaces in Node.js. Compromised transitive packages or typosquatted names frequently abuse `preinstall`/`postinstall` lifecycle scripts to exfiltrate environment secrets and SSH keys during installation. Disciplined teams enforce **frozen lockfiles** in CI (`pnpm install --frozen-lockfile` or `npm ci`) to verify cryptographic SHA-512 `integrity` hashes, restrict lifecycle scripts (`--ignore-scripts` or pnpm `onlyBuiltDependencies`), keep dependencies minimal, and run automated audits.",
    ],
    sections: [
      {
        title: {
          ar: "مقارنة جوهرية بين `ESM` و`CommonJS` في Node.js 22",
          en: "Core differences between `ESM` and `CommonJS` in Node.js 22",
        },
        paragraphs: {
          ar: [
            "يختلف سلوك التصدير بين النظامين اختلافًا جوهريًا: في `CommonJS` عندما تستورد قيمة بدائية مثل عدّاد رقمي، تحصل على **نسخة من القيمة** لحظة الاستيراد، أما في `ESM` فتحصل على **رابط حي للقراءة فقط (Live Binding)** يعكس أي تحديث يُجريه الملف المُصدِّر على المتغير لاحقًا.",
            "كذلك يفرض `ESM` كتابة المسارات النسبية بامتدادها الصريح (مثل `./math.js` أو عبر مُجمّع/محول TypeScript يطابق إعداد `moduleResolution: \"NodeNext\"`)، ولا يبحث تلقائيًا عن `index.js` داخل المجلدات كما كان يفعل `CommonJS`، مما يقلل استدعاءات نظام الملفات (`stat`) ويجعل دقة الاستيراد واضحة وصريحة.",
          ],
          en: [
            "Export semantics differ fundamentally: in `CommonJS`, destructuring a primitive export captures a **copied value** at `require()` time, whereas in `ESM` every named import is a **live read-only binding** that always observes updates mutated inside the exporting module.",
            "`ESM` also requires explicit relative specifiers (no implicit `.js` extension guessing or automatic directory `index.js` probing unless configured through a bundler or `package.json` `exports`), cutting down filesystem `stat` overhead and making module resolution explicit and predictable.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// counter.ts (يُترجم/يُشغّل ESM with "type": "module")
export let requestCount = 0;

export function incrementRequests(): number {
  requestCount += 1;
  return requestCount;
}

// app.ts — ربط ESM حي ومساعدو import.meta في Node.js 22
import { join } from "node:path";
import { incrementRequests, requestCount } from "./counter.js";

console.log("Before:", requestCount);
incrementRequests();
console.log("After (live binding updated):", requestCount);

// بيانات ملف/مجلد ESM مدمجة Node.js 22
const configPath = join(import.meta.dirname, "config.json");
console.log("Resolved config path:", configPath);`,
          explanation: {
            ar: "يوضّح المثال تحديث الرابط الحي `requestCount` تلقائيًا بعد استدعاء `incrementRequests()`، مع استخدام `import.meta.dirname` القياسي في Node.js 22 وبادئة `node:path`.",
            en: "Shows how the live ESM binding `requestCount` reflects mutations from `incrementRequests()`, alongside Node.js 22's native `import.meta.dirname` and the `node:path` specifier.",
          },
          expectedOutput:
            "Before: 0\nAfter (live binding updated): 1\nResolved config path: /app/src/config.json",
        },
        table: {
          title: {
            ar: "مقارنة تقنية بين ECMAScript Modules (`ESM`) و`CommonJS`",
            en: "Technical comparison of ECMAScript Modules (`ESM`) vs `CommonJS`",
          },
          headers: {
            ar: ["المعيار", "ESM (`import`/`export`)", "CommonJS (`require`/`module.exports`)"],
            en: ["Dimension", "ESM (`import`/`export`)", "CommonJS (`require`/`module.exports`)"],
          },
          rows: [
            {
              cellsAr: [
                "توقيت التحليل والتحميل",
                "تحليل ساكن وتحميل غير متزامن قبل التنفيذ",
                "ديناميكي ومتزامن أثناء وقت التشغيل",
              ],
              cellsEn: [
                "Parsing & loading model",
                "Static analysis and asynchronous graph loading",
                "Dynamic and synchronous at runtime",
              ],
            },
            {
              cellsAr: [
                "دلالات التصدير",
                "روابط حية للقراءة فقط (Live Bindings)",
                "نسخ للقيم البدائية ومراجع للكائنات",
              ],
              cellsEn: [
                "Export semantics",
                "Live read-only bindings",
                "Copied primitives / object references",
              ],
            },
            {
              cellsAr: [
                "دعم `Top-level await`",
                "مدعوم أصيلًا في أعلى الوحدة",
                "غير مدعوم (يتطلب دالة `async` مغلّفة)",
              ],
              cellsEn: [
                "Top-level `await`",
                "Supported natively at module top level",
                "Not supported (requires an `async` wrapper)",
              ],
            },
            {
              cellsAr: [
                "بيانات المسار الحالي",
                "`import.meta.url` و`import.meta.dirname` و`import.meta.filename`",
                "`__filename` و`__dirname`",
              ],
              cellsEn: [
                "Current file metadata",
                "`import.meta.url`, `import.meta.dirname`, `import.meta.filename`",
                "`__filename` and `__dirname`",
              ],
            },
            {
              cellsAr: [
                "الوضع الصارم (`strict mode`)",
                "مُفعَّل تلقائيًا دائمًا",
                "اختياري (يتطلب `\"use strict\"`)",
              ],
              cellsEn: [
                "Strict mode",
                "Always enabled automatically",
                "Opt-in via `\"use strict\"`",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "إعداد `package.json`: خريطة `exports` والتغليف الصارم للحزم",
          en: "Configuring `package.json`: `exports` maps and strict package encapsulation",
        },
        paragraphs: {
          ar: [
            "في الحزم المشتركة داخل Monorepo (مثل `@sanad/shared`) أو المكتبات المنشورة، يمنحك الحقل **`exports`** تحكمًا كاملًا بواجهة الحزمة العامة. يمكنك تعريف التصدير الجذري `.` وتصديرات فرعية محددة مثل `./validators`، مع ترتيب الشروط بدقة بحيث يظهر **`\"types\"` أولًا** ليقرأه TypeScript قبل `\"import\"` و`\"default\"`.",
            "بمجرد وجود حقل `exports` في `package.json`، يرفض Node.js تلقائيًا أي محاولة لاستيراد ملف داخلي غير معلن مثل `@sanad/shared/dist/internal/secret-helper.js`. كما يتيح الحقل الشقيق **`imports`** تعريف أسماء مستعارة داخلية تبدأ بـ `#` (مثل `#utils/logger`) لا تعمل إلا داخل الحزمة نفسها دون الحاجة لأدوات إعادة كتابة مسارات خارجية.",
          ],
          en: [
            "In monorepo workspace packages (like `@sanad/shared`) or published libraries, the **`exports`** map defines the exact public contract of a package. You expose `.` and intentional subpaths like `./validators`, placing **`\"types\"` first** inside conditional blocks so TypeScript resolves declaration files before runtime targets (`\"import\"`, `\"default\"`).",
            "As soon as `exports` is present, Node.js strictly encapsulates everything else: deep-importing an unlisted path such as `@sanad/shared/dist/internal/helper.js` throws `ERR_PACKAGE_PATH_NOT_EXPORTED`. Meanwhile, the companion **`imports`** field defines private `#`-prefixed subpath aliases (such as `#utils/logger`) scoped strictly to the package itself.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `// مثال إعداد package.json ESM حديث Node.js 22
const packageManifest = {
  name: "@sanad/auth-core",
  version: "1.2.0",
  type: "module",
  engines: {
    node: ">=22.0.0",
  },
  exports: {
    ".": {
      types: "./dist/index.d.ts",
      import: "./dist/index.js",
    },
    "./tokens": {
      types: "./dist/tokens.d.ts",
      import: "./dist/tokens.js",
    },
  },
  imports: {
    "#internal/*": "./dist/internal/*.js",
  },
  sideEffects: false,
};

console.log("Public entrypoints:", Object.keys(packageManifest.exports));`,
          explanation: {
            ar: "يضبط `package.json` الحزمة كـ ESM (`\"type\": \"module\"`)، ويقيّد الإصدار بـ Node 22+، ويُصرّح بنقطتي دخول عامتين فقط مع عزل مجلد `internal` عبر `imports`.",
            en: "Configures an ESM-first Node 22+ package with explicit public entry points (`\"types\"` before `\"import\"`) while confining private helpers behind `#internal/*`.",
          },
          expectedOutput: "Public entrypoints: [ '.', './tokens' ]",
        },
      },
      {
        title: {
          ar: "بادئة `node:` للوحدات المدمجة والتوافق البيني بين ESM وCJS",
          en: "The `node:` built-in specifier prefix and ESM/CJS interoperability",
        },
        paragraphs: {
          ar: [
            "عند كتابة `import fs from \"fs\"` دون بادئة، يضطر المطور وأدوات التحليل للتمييز هل الوحدة مدمجة أم حزمة npm، بل إن وحدات Node.js الجديدة مثل `node:test` و`node:sqlite` **ترفض العمل أصلًا دون البادئة `node:`**. استخدام البادئة `node:` دائمًا يضمن تحميل الوحدة الأصلية من نواة Node.js مباشرةً ويمنع أي حزمة خبيثة أو متشابهة الاسم في `node_modules` من انتحالها.",
            "في المشاريع التي تتعامل مع مكتبات قديمة بصيغة `CommonJS`، يستطيع `ESM` استيراد وحدات `CommonJS` عبر الاستيراد الافتراضي (`import pkg from \"legacy-cjs-pkg\"`) أو تحميلها ديناميكيًا عبر `await import(...)`. كما أضاف Node.js 22 دعمًا تدريجيًا لتحميل وحدات ESM المتزامنة من داخل CJS (`require(esm)`)، ومع ذلك تبقى الممارسة الأنقى للمشاريع الجديدة هي توحيد الشيفرة بالكامل على `ESM` مع `\"type\": \"module\"`.",
          ],
          en: [
            "Writing bare core imports like `import fs from \"fs\"` blurs the boundary between built-ins and third-party packages; newer Node.js built-ins such as `node:test` and `node:sqlite` actually **require** the `node:` protocol and fail without it. Always using `node:` makes core dependencies unmistakable, bypasses `node_modules` lookup, and protects against shadowing or typosquatted packages.",
            "When integrating older `CommonJS` libraries, `ESM` can import them via default import (`import pkg from \"legacy-cjs-pkg\"`) or dynamic `await import(...)`. While Node.js 22 also introduced support for loading synchronous ESM graphs via `require(esm)`, greenfield projects should standardize consistently on `ESM` with `\"type\": \"module\"` to eliminate dual-module hazards.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// استخدم محددات node: صريحة لوحدات مدمجة دائمًا
import { createHash } from "node:crypto";
import { builtinModules, isBuiltin } from "node:module";

export function sha256Hex(input: string): string {
  return createHash("sha256").update(input, "utf8").digest("hex");
}

// تحقق تعرف وحدة أساسية برمجيًا
console.log("Is node:test built-in?", isBuiltin("node:test"));
console.log("Is 'test' without prefix built-in?", isBuiltin("test"));
console.log("Total built-in module identifiers:", builtinModules.length);
console.log("Digest prefix:", sha256Hex("sanad-academy").slice(0, 12));`,
          explanation: {
            ar: "يثبت المثال أن `isBuiltin(\"node:test\")` تعيد `true` بينما `isBuiltin(\"test\")` تعيد `false`، مما يوضح لماذا تُعد البادئة `node:` ضرورية تقنيًا وأمنيًا.",
            en: "Demonstrates that `isBuiltin(\"node:test\")` returns `true` while `isBuiltin(\"test\")` returns `false`, proving why the `node:` prefix is both technically and security-essential.",
          },
          expectedOutput:
            "Is node:test built-in? true\nIs 'test' without prefix built-in? false\nTotal built-in module identifiers: 80+\nDigest prefix: ...",
        },
      },
      {
        title: {
          ar: "ملفات القفل المجمدة وتدقيق التبعيات وأمن سلسلة التوريد",
          en: "Frozen lockfiles, dependency auditing, and supply-chain security",
        },
        paragraphs: {
          ar: [
            "يحتوي ملف `package.json` عادةً على نطاقات إصدارات مثل `^4.19.0`، أما ملف القفل (`pnpm-lock.yaml` أو `package-lock.json`) فيثبّت **الإصدار الدقيق وشجرة التبعيات الفرعية كاملةً وبصمة التجزئة المشفّرة (SHA-512 `integrity`)** لكل حزمة. تشغيل `pnpm install` العادي في خادم البناء (CI) قد يحدّث التبعيات صامتًا أو يقبل حزمًا غير مراجعة؛ لذلك يجب دائمًا تشغيل `pnpm install --frozen-lockfile` (أو `npm ci`) ليرفض البناء فورًا عند أي انحراف بين `package.json` وملف القفل.",
            "يمتاز `pnpm` أيضًا ببنية `node_modules` الصارمة المعتمدة على الروابط الرمزية (Symlinks)، والتي تمنع ما يُعرف بـ **التبعيات الشبحية (Phantom Dependencies)** — أي استيراد حزمة فرعية لم تُصرّح بها صراحةً في `package.json` الخاص بك. وإلى جانب ذلك، يجب تفعيل تدقيق الثغرات (`pnpm audit --prod`) وتقييد تنفيذ سكربتات التثبيت التلقائية (`preinstall` / `postinstall`) حتى لا تنفّذ حزمة مخترَقة شيفرة عشوائية على أجهزة المطورين أو خوادم CI.",
          ],
          en: [
            "While `package.json` often specifies semver ranges such as `^4.19.0`, the lockfile (`pnpm-lock.yaml` or `package-lock.json`) pins **exact resolved versions, the complete transitive graph, and cryptographic SHA-512 `integrity` hashes** for every tarball. Running plain `pnpm install` in CI can silently drift; always use `pnpm install --frozen-lockfile` (or `npm ci`) so builds fail immediately if the lockfile and manifest diverge.",
            "`pnpm` further improves reliability through its strict symlinked `node_modules` layout, which prevents **phantom dependencies** (accidentally importing a transitive package not declared in your own `package.json`). Pair this with production vulnerability audits (`pnpm audit --prod`) and lifecycle-script restrictions so a compromised dependency cannot execute arbitrary commands via `postinstall` on developer laptops or CI runners.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// فحص سياسة CI برمجي: تحقق engines وtype=module وسكربتات دورة حياة خطرة
interface PackageManifest {
  name: string;
  type?: string;
  engines?: { node?: string };
  scripts?: Record<string, string>;
  dependencies?: Record<string, string>;
}

const RISKY_HOOKS = new Set(["preinstall", "install", "postinstall"]);

export function auditManifestHygiene(manifest: PackageManifest): string[] {
  const findings: string[] = [];

  if (manifest.type !== "module") {
    findings.push("Set \\"type\\": \\"module\\" for native ESM.");
  }
  if (!manifest.engines?.node) {
    findings.push("Declare engines.node (e.g. >=22.0.0) to pin runtime expectations.");
  }
  for (const hook of Object.keys(manifest.scripts ?? {})) {
    if (RISKY_HOOKS.has(hook)) {
      findings.push(\`Review lifecycle hook "\${hook}" carefully for supply-chain risk.\`);
    }
  }
  for (const [dep, range] of Object.entries(manifest.dependencies ?? {})) {
    if (range === "*" || range === "latest") {
      findings.push(\`Unpinned dependency "\${dep}": "\${range}" breaks reproducible builds.\`);
    }
  }
  return findings;
}

console.log(
  auditManifestHygiene({
    name: "sample-api",
    type: "module",
    engines: { node: ">=22.0.0" },
    scripts: { build: "tsc", postinstall: "node setup.js" },
    dependencies: { zod: "^3.24.0" },
  }),
);`,
          explanation: {
            ar: "تطبّق الدالة فحصًا آليًا لسلامة `package.json` يكشف غياب `\"type\": \"module\"` أو `engines.node` أو التبعيات غير المثبتة (`latest`/`*`) أو وجود خطافات التثبيت الخطرة `postinstall`.",
            en: "Implements an automated manifest hygiene check that flags missing `\"type\": \"module\"`, missing `engines.node`, unpinned `latest`/`*` ranges, and risky `postinstall` hooks.",
          },
          expectedOutput:
            "[ 'Review lifecycle hook \"postinstall\" carefully for supply-chain risk.' ]",
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة أمنية: حصانة سلسلة التوريد وملفات القفل وسكربتات `postinstall`",
            en: "Security rule: Supply-chain hygiene, frozen lockfiles, and `postinstall` controls",
          },
          body: {
            ar: "احفظ ملف القفل (`pnpm-lock.yaml`) دائمًا داخل Git، واستخدم `pnpm install --frozen-lockfile` في خطوط CI/CD، وعطّل تنفيذ سكربتات التثبيت العشوائية (`ignore-scripts=true` أو قائمة السماح `onlyBuiltDependencies` في pnpm) لأن خطاف `postinstall` هو الناقل الأشهر لسرقة متغيرات البيئة ومفاتيح CI. افحص التبعيات الجديدة قبل إضافتها من حيث الترخيص، ونشاط الصيانة، وعدد التبعيات الفرعية، وشغّل `pnpm audit` بانتظام.",
            en: "Always commit your lockfile (`pnpm-lock.yaml`), enforce `pnpm install --frozen-lockfile` in CI/CD, and block arbitrary dependency lifecycle scripts (`ignore-scripts=true` or pnpm's `onlyBuiltDependencies` allowlist) because `postinstall` hooks are the primary vector for stealing CI secrets and tokens. Vet every new dependency for license, maintenance health, and transitive footprint, and run `pnpm audit` routinely.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "حالة الحزمة المزدوجة (Dual Package Hazard) عند خلط ESM وCommonJS",
          en: "The Dual Package Hazard when mixing ESM and CommonJS graphs",
        },
        body: {
          ar: "إذا حُمّلت حزمة واحدة مرتين داخل التطبيق نفسه — مرة كـ `ESM` ومرة كـ `CommonJS` — فقد تُنشئ نسختين منفصلتين من الحالة المشتركة (Singleton) أو من الأصناف، مما يسبّب فشل فحوص `instanceof` أو ازدواج اتصالات قاعدة البيانات. تجنّب الخلط ووحّد المشروع على ESM قدر الإمكان.",
          en: "If a dual-published package is loaded once via `import` and once via `require`, Node.js may instantiate two separate copies of its module state and classes, breaking singletons and `instanceof` checks. Standardize your codebase on ESM to avoid dual-graph loading.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تجاهل ترتيب شرط `\"types\"` داخل خريطة `exports` في `package.json`",
          en: "Placing `\"types\"` after `\"import\"` inside a `package.json` `exports` map",
        },
        body: {
          ar: "يقيّم TypeScript وNode.js مفاتيح شروط التصدير بالترتيب الذي تظهر به. وضع `\"types\"` بعد `\"import\"` أو `\"default\"` يجعل TypeScript يطابق شرط التنفيذ أولًا ويفشل في العثور على ملفات التعريف `.d.ts`. ضع `\"types\"` دائمًا في المرتبة الأولى داخل كل فرع شرطي.",
          en: "Conditional `exports` keys are evaluated strictly in key order. Placing `\"types\"` after `\"import\"` or `\"default\"` causes TypeScript to match the runtime entry first and miss `.d.ts` declarations. Always list `\"types\"` first in every conditional export object.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تصميم `package.json` مغلَّف لحزمة مشتركة في Monorepo",
          en: "Exercise 1: Authoring an encapsulated `package.json` for a monorepo package",
        },
        prompt: {
          ar: "صمّم كائن `package.json` لحزمة `@sanad/validation` تعمل بـ Node.js 22 LTS بصيغة ESM، بحيث تصدّر فقط نقطة الدخول الرئيسية `.` والمسار الفرعي `./schemas` (مع تعريفات TypeScript أولًا)، وتمنع استيراد `dist/internal/*`، وتوفّر اسمًا داخليًا `#rules/*` عبر حقل `imports`.",
          en: "Design a `package.json` manifest for an ESM Node.js 22 LTS package `@sanad/validation` that exposes only `.` and `./schemas` (with `types` first), blocks deep imports to `dist/internal/*`, and defines an internal `#rules/*` alias via `imports`.",
        },
        requirements: {
          ar: [
            "فعّل `\"type\": \"module\"` وحدّد `\"engines\": { \"node\": \">=22.0.0\" }`.",
            "ضع شرط `\"types\"` أولًا قبل `\"import\"` في كل نقطة تصدير داخل `exports`.",
            "أضف حقل `imports` يعرّف `#rules/*` ليربطها بـ `./dist/internal/rules/*.js`.",
            "تأكد من عدم إدراج أي مسار `internal` داخل `exports`.",
          ],
          en: [
            "Set `\"type\": \"module\"` and `\"engines\": { \"node\": \">=22.0.0\" }`.",
            "List `\"types\"` before `\"import\"` in every conditional entry inside `exports`.",
            "Add an `imports` map defining `#rules/*` -> `./dist/internal/rules/*.js`.",
            "Ensure no `internal` path is exposed in `exports`.",
          ],
        },
        hint: {
          ar: "وجود مفتاح `exports` وحده يكفي لمنع الاستيراد العميق لأي مسار غير مذكور فيه صراحةً، لذا لا حاجة لإضافة قواعد استثناء سلبية.",
          en: "The mere presence of `exports` automatically forbids deep imports to any unlisted file, so only list the public entry points you intend to support.",
        },
        solution: {
          language: "javascript",
          code: `// packages/validation/package.json
const validationPackageJson = {
  name: "@sanad/validation",
  version: "1.0.0",
  private: true,
  type: "module",
  engines: {
    node: ">=22.0.0",
  },
  exports: {
    ".": {
      types: "./dist/index.d.ts",
      import: "./dist/index.js",
    },
    "./schemas": {
      types: "./dist/schemas.d.ts",
      import: "./dist/schemas.js",
    },
  },
  imports: {
    "#rules/*": "./dist/internal/rules/*.js",
  },
  scripts: {
    typecheck: "tsc --noEmit",
    build: "tsc -p tsconfig.build.json",
  },
};

console.log(JSON.stringify(validationPackageJson, null, 2));`,
          explanation: {
            ar: "يحمي هذا الإعداد حدود الحزمة بوضوح: لا يمكن للمستهلكين استيراد `@sanad/validation/dist/internal/rules/email.js`، بينما تستطيع ملفات الحزمة نفسها استيراده نظيفًا عبر `#rules/email`.",
            en: "Strictly enforces package boundaries: external consumers cannot import `@sanad/validation/dist/internal/rules/email.js`, while internal modules cleanly resolve `#rules/email`.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: كتابة مدقّق لاستيراد الوحدات المدمجة ببادئة `node:`",
          en: "Exercise 2: Writing a linter helper that enforces the `node:` built-in prefix",
        },
        prompt: {
          ar: "اكتب دالة TypeScript باسم `findBareBuiltinImports(specifiers: string[])` تستخدم `builtinModules` من `node:module` لاكتشاف أي محدد استيراد (مثل `\"fs/promises\"` أو `\"path\"`) يطابق وحدة Node.js مدمجة لكنه يفتقد بادئة `node:`، وتعيد قائمة بالاستبدالات المقترحة.",
          en: "Write a TypeScript function `findBareBuiltinImports(specifiers: string[])` using `builtinModules` from `node:module` that detects any import specifier (such as `\"fs/promises\"` or `\"path\"`) matching a Node.js core module without the `node:` prefix, returning suggested replacements.",
        },
        requirements: {
          ar: [
            "استورد `builtinModules` من `node:module`.",
            "تجاهل المحددات التي تبدأ مسبقًا بـ `node:` أو الحزم الخارجية مثل `zod`.",
            "أعد مصفوفة كائنات `{ found: string; suggested: string }` لكل مخالفة.",
          ],
          en: [
            "Import `builtinModules` from `node:module`.",
            "Ignore specifiers that already start with `node:` and third-party packages like `zod`.",
            "Return an array of `{ found: string; suggested: string }` objects for each violation.",
          ],
        },
        hint: {
          ar: "أنشئ `Set` من `builtinModules` (بعد استبعاد العناصر التي تبدأ أصلًا بـ `node:`) للتحقق بزمن `O(1)` من كل محدد استيراد.",
          en: "Build a `Set` from bare names in `builtinModules` (filtering out entries already prefixed with `node:`) for `O(1)` lookup on each specifier.",
        },
        solution: {
          language: "typescript",
          code: `import { builtinModules } from "node:module";

const BARE_BUILTINS = new Set(
  builtinModules.filter((mod) => !mod.startsWith("node:")),
);

export interface BuiltinViolation {
  found: string;
  suggested: string;
}

export function findBareBuiltinImports(
  specifiers: readonly string[],
): BuiltinViolation[] {
  const violations: BuiltinViolation[] = [];

  for (const spec of specifiers) {
    if (spec.startsWith("node:")) {
      continue;
    }
    if (BARE_BUILTINS.has(spec)) {
      violations.push({
        found: spec,
        suggested: \`node:\${spec}\`,
      });
    }
  }

  return violations;
}

console.log(
  findBareBuiltinImports([
    "fs/promises",
    "node:path",
    "crypto",
    "zod",
    "stream/promises",
  ]),
);`,
          explanation: {
            ar: "يكشف الفاحص فورًا الاستيرادات العارية مثل `fs/promises` و`crypto` و`stream/promises` ويقترح صيغتها الآمنة المسبوقة بـ `node:` مع تجاهل الحزم الخارجية مثل `zod`.",
            en: "Immediately flags bare core specifiers (`fs/promises`, `crypto`, `stream/promises`) and recommends their `node:` equivalents while leaving external packages like `zod` untouched.",
          },
        },
      },
    ],
    takeawaysAr: [
      "وحدات `ESM` (`\"type\": \"module\"`) هي المعيار الحديث في Node.js 22 وتوفر التحليل الساكن والروابط الحية و`Top-level await` و`import.meta.dirname`.",
      "خريطة `exports` في `package.json` تعرّف الواجهة العامة للحزمة وتمنع الاستيراد العميق لملفاتها الداخلية، ويجب وضع `\"types\"` أولًا دائمًا.",
      "استخدام بادئة `node:` للوحدات المدمجة يمنع التباسها أو اختطافها بحزم خارجية وهو إلزامي لوحدات Node.js الجديدة مثل `node:test`.",
      "تأمين سلسلة التوريد يتطلب حفظ ملف القفل في Git وتشغيل `pnpm install --frozen-lockfile` في CI ومراجعة سكربتات `postinstall`.",
      "تجنّب خلط ESM وCommonJS للحزمة نفسها لمنع Dual Package Hazard وازدواج الحالة المشتركة.",
    ],
    takeawaysEn: [
      "`ESM` (`\"type\": \"module\"`) is the modern Node.js 22 standard, offering static analysis, live bindings, top-level `await`, and `import.meta.dirname`.",
      "The `package.json` `exports` map defines a package's strict public API and blocks deep internal imports; always list `\"types\"` first.",
      "Prefixing core imports with `node:` prevents package shadowing and is required for newer built-in modules like `node:test`.",
      "Supply-chain defense requires committed lockfiles, `pnpm install --frozen-lockfile` in CI, regular audits, and strict `postinstall` controls.",
      "Avoid loading the same library through both ESM and CommonJS to prevent the Dual Package Hazard.",
    ],
    glossary: [
      {
        term: "ECMAScript Modules (ESM)",
        definition: {
          ar: "نظام الوحدات القياسي الرسمي في JavaScript المعتمد على `import`/`export` والتحليل الساكن والروابط الحية.",
          en: "JavaScript's official standard module system built on static `import`/`export` syntax and live read-only bindings.",
        },
      },
      {
        term: "Exports Map",
        definition: {
          ar: "حقل `exports` في `package.json` يحدد نقاط الدخول العامة المسموح باستيرادها ويعزل بقية الملفات الداخلية للحزمة.",
          en: "The `package.json` `exports` field declaring allowed public entry points while encapsulating all unlisted internal files.",
        },
      },
      {
        term: "node: Specifier Prefix",
        definition: {
          ar: "بروتوكول صريح (مثل `node:fs/promises`) يُجبر محمّل Node.js على تحميل الوحدة المدمجة مباشرةً وتجاوز `node_modules`.",
          en: "An explicit protocol prefix (such as `node:fs/promises`) forcing Node.js to load a core built-in module and bypass `node_modules`.",
        },
      },
      {
        term: "Frozen Lockfile",
        definition: {
          ar: "وضع تثبيت حتمي (`--frozen-lockfile` أو `npm ci`) يفشل فورًا إذا اختلف `package.json` عن ملف القفل أو لم تتطابق بصمات التجزئة.",
          en: "A deterministic install mode (`--frozen-lockfile` / `npm ci`) that aborts if `package.json` drifts from the lockfile or integrity hashes fail.",
        },
      },
      {
        term: "Phantom Dependency",
        definition: {
          ar: "حزمة فرعية يستوردها الكود مباشرةً رغم عدم التصريح بها في `package.json`؛ يمنعها `pnpm` تلقائيًا عبر هيكله الصارم.",
          en: "A transitive package imported directly by application code without being listed in `package.json`; prevented by `pnpm`'s strict layout.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// Node.js 22 LTS — فحص وحدة ESM ومدمجات node: وتدقيق بيان
import { readFile } from "node:fs/promises";
import { isBuiltin } from "node:module";
import { join } from "node:path";

interface PkgSummary {
  name?: string;
  type?: string;
  engines?: { node?: string };
  exports?: Record<string, unknown>;
}

const packagePath = join(import.meta.dirname, "package.json");
console.log("Module filename:", import.meta.filename);
console.log("Core built-in check (node:fs/promises):", isBuiltin("node:fs/promises"));

try {
  const raw = await readFile(packagePath, "utf8");
  const pkg = JSON.parse(raw) as PkgSummary;
  console.log("Loaded package:", {
    name: pkg.name ?? "unnamed",
    moduleFormat: pkg.type ?? "commonjs (default)",
    nodeEngine: pkg.engines?.node ?? "unspecified",
    hasExportsMap: Boolean(pkg.exports),
  });
} catch {
  console.log("No package.json adjacent to this standalone snippet.");
}`,
    quiz: [
      {
        questionAr:
          "ما السلوك الذي يفرضه إضافة حقل `exports` في ملف `package.json` الخاص بحزمة Node.js؟",
        questionEn:
          "What behavior does defining an `exports` map in a Node.js package's `package.json` enforce?",
        optionsAr: [
          "يسمح للمستهلكين باستيراد أي ملف داخل مجلد `src/` بحرية تامة",
          "يحصر الاستيراد في المسارات المصرَّح بها داخل `exports` فقط ويرفض الاستيراد العميق لأي ملف داخلي غير مُدرَج",
          "يعطّل نظام ESM ويعيد الحزمة إلى CommonJS تلقائيًا",
          "يستغني عن ملف القفل `pnpm-lock.yaml` أثناء التثبيت",
        ],
        optionsEn: [
          "It allows consumers to freely import any file inside `src/`",
          "It restricts imports strictly to paths declared in `exports` and rejects deep imports into unlisted internal files",
          "It disables ESM and forces the package back to CommonJS",
          "It removes the need for a `pnpm-lock.yaml` lockfile",
        ],
        answer: 1,
        explanationAr:
          "يعمل حقل `exports` كحد تغليف صارم: أي محاولة لاستيراد مسار فرعي غير مُعرَّف في `exports` تُرمي خطأ `ERR_PACKAGE_PATH_NOT_EXPORTED`.",
        explanationEn:
          "The `exports` map enforces strict package encapsulation: importing any unlisted subpath throws `ERR_PACKAGE_PATH_NOT_EXPORTED`.",
      },
      {
        questionAr:
          "لماذا يُعد استخدام بادئة `node:` (مثل `import crypto from \"node:crypto\"`) أفضل ممارسة إلزامية في Node.js 22؟",
        questionEn:
          "Why is using the `node:` prefix (such as `import crypto from \"node:crypto\"`) a mandatory best practice in Node.js 22?",
        optionsAr: [
          "لأنها تُسرّع تشفير AES بمقدار عشرة أضعاف",
          "لأنها تضمن تحميل الوحدة المدمجة مباشرةً دون البحث في `node_modules`، وتمنع انتحالها بحزم خارجية، ومطلوبة لوحدات جديدة مثل `node:test`",
          "لأنها تحوّل جميع الدوال غير المتزامنة إلى دوال متزامنة",
          "لأنها تسمح بتشغيل ملفات TypeScript دون تحقق من الأنواع",
        ],
        optionsEn: [
          "Because it makes AES encryption ten times faster",
          "Because it explicitly targets core built-ins while bypassing `node_modules`, blocks shadowing attacks, and is required for newer built-ins like `node:test`",
          "Because it converts all async APIs into synchronous APIs",
          "Because it runs TypeScript without type checking",
        ],
        answer: 1,
        explanationAr:
          "البادئة `node:` تزيل أي غموض بين الوحدات المدمجة وحزم npm، وتمنع اختطاف الأسماء، وتشترطها الوحدات المدمجة الحديثة مثل `node:test` و`node:sqlite`.",
        explanationEn:
          "The `node:` protocol explicitly resolves core modules, prevents dependency shadowing/typosquatting, and is strictly required for newer built-ins like `node:test` and `node:sqlite`.",
      },
      {
        questionAr:
          "ما الفارق السلوكي في `ESM` عند استيراد متغير مُصدَّر بـ `export let count = 0` ثم تعديله داخل الوحدة المُصدِّرة؟",
        questionEn:
          "In `ESM`, what happens when a module exports `export let count = 0` and later mutates `count` internally?",
        optionsAr: [
          "يبقى المستورِد يرى القيمة القديمة `0` دائمًا لأنها نُسخت بالقيمة",
          "يرى المستورِد القيمة المحدَّثة فورًا لأن تصديرات ESM هي روابط حية للقراءة فقط (Live Read-only Bindings)",
          "يستطيع المستورِد تعديل `count = 5` مباشرةً دون دالة",
          "يرمي Node.js خطأ `TypeError` عند أول تعديل داخل الوحدة المُصدِّرة",
        ],
        optionsEn: [
          "The importer always sees the stale value `0` because primitives are copied by value",
          "The importer immediately observes the updated value because ESM exports are live read-only bindings",
          "The importer can directly reassign `count = 5` without a setter function",
          "Node.js throws a `TypeError` whenever the exporting module mutates its own variable",
        ],
        answer: 1,
        explanationAr:
          "يوفر `ESM` روابط حية للقراءة فقط: يرى المستورِد أي تعديل تجريه الوحدة المُصدِّرة على المتغير، لكنه لا يستطيع إعادة إسناد المتغير المستورَد مباشرةً من الخارج.",
        explanationEn:
          "ESM bindings are live and read-only from the consumer's perspective: updates made inside the exporting module are immediately visible to importers, while importers cannot reassign the binding directly.",
      },
      {
        questionAr:
          "أي إجراء يمثّل خط الدفاع الأساسي ضد تسلل حزم خبيثة أو غير متوقعة في خطوط CI/CD لمشروع Node.js؟",
        questionEn:
          "Which practice is a primary defense against unexpected or compromised dependencies in a Node.js CI/CD pipeline?",
        optionsAr: [
          "حذف `pnpm-lock.yaml` من Git لتنزيل أحدث إصدار في كل بناء",
          "استخدام نطاق `\"*\"` في `package.json` لتسهيل التحديثات التلقائية",
          "الاحتفاظ بملف القفل في Git وتشغيل `pnpm install --frozen-lockfile` مع تقييد سكربتات `postinstall` وتشغيل `pnpm audit`",
          "تشغيل عملية التثبيت بصلاحيات `root` لتجاوز أخطاء الأذونات",
        ],
        optionsEn: [
          "Deleting `pnpm-lock.yaml` from Git so every build fetches the latest release",
          "Using `\"*\"` version ranges in `package.json` for automatic upgrades",
          "Committing the lockfile, running `pnpm install --frozen-lockfile`, restricting `postinstall` scripts, and auditing dependencies",
          "Running package installation as `root` to bypass permission checks",
        ],
        answer: 2,
        explanationAr:
          "ملف القفل المجمد يتحقق من الإصدارات الدقيقة وبصمات SHA-512 المشفّرة، بينما يمنع تقييد `postinstall` تنفيذ شيفرة خبيثة صامتة أثناء التثبيت.",
        explanationEn:
          "Frozen lockfiles verify pinned versions and SHA-512 integrity hashes, while restricting `postinstall` hooks blocks malicious install-time code execution.",
      },
    ],
  },
  {
    slug: "nodejs-filesystem-paths-buffers",
    titleAr: "نظام الملفات fs/promises والمسارات path وBuffer",
    titleEn: "File system (fs/promises), path, and Buffer",
    summaryAr:
      "بناء عمليات آمنة وغير حاجبة على نظام الملفات في Node.js 22 باستخدام `node:fs/promises` وتجنّب فخاخ الدوال المتزامنة وسباقات TOCTOU، وإتقان معالجة المسارات متعددة المنصات عبر `node:path` مع التحقق الصارم من حدود المجلد المسموح به لمنع ثغرات اجتياز المسار (Path Traversal)، والتعامل الدقيق مع البيانات الثنائية وترميز UTF-8 و`Buffer.alloc` مقابل مخاطر كشف الذاكرة غير المهيأة في `Buffer.allocUnsafe`.",
    summaryEn:
      "Building safe, non-blocking file-system operations in Node.js 22 with `node:fs/promises` while avoiding synchronous traps and TOCTOU race conditions; mastering cross-platform path manipulation via `node:path` with strict canonical boundary validation against Path Traversal; and handling binary payloads, multi-byte UTF-8 text, and `Buffer.alloc` versus uninitialized memory disclosure risks in `Buffer.allocUnsafe`.",
    duration: "110 دقيقة",
    source: "https://nodejs.org/docs/latest-v22.x/api/fs.html",
    prerequisitesAr: [
      "فهم حلقة الأحداث في Node.js ومجمع خيوط `libuv` ووحدات `ESM` ببادئة `node:`.",
      "إلمام أساسي بأنظمة الملفات والأذونات وتمثيل البايتات وترميز المحارف UTF-8.",
    ],
    prerequisitesEn: [
      "Understanding of the Node.js Event Loop, `libuv` threadpool, and ESM with `node:` built-in prefixes.",
      "Basic familiarity with file systems, permissions, byte arrays, and UTF-8 character encoding.",
    ],
    objectivesAr: [
      "استخدام واجهة `node:fs/promises` (`readFile`، `writeFile`، `mkdir`، `stat`، `open`) لعمليات ملفات غير حاجبة مع معالجة أخطاء نظام التشغيل (`ENOENT`، `EACCES`، `EEXIST`) بأسلوب خالٍ من سباقات TOCTOU.",
      "التمييز بين `path.join` و`path.resolve` و`path.relative` وبناء مسارات محمولة بين Linux وmacOS وWindows.",
      "تطبيق تحقق صارم من حدود المجلد الجذري (`path.resolve` + `path.relative` أو التحقق من فاصل `path.sep` و`fs.realpath`) لسد ثغرات Path Traversal واختراق المجلدات الشقيقة.",
      "التعامل الدقيق مع البيانات الثنائية باستخدام `Buffer` و`Uint8Array` و`Buffer.byteLength` لتجنب أخطاء المحارف متعددة البايت في العربية وUTF-8.",
      "التمييز الأمني بين `Buffer.alloc` الآمنة المصفّرة و`Buffer.allocUnsafe` التي قد تسرّب بقايا ذاكرة حساسة من الكومة.",
    ],
    objectivesEn: [
      "Use `node:fs/promises` (`readFile`, `writeFile`, `mkdir`, `stat`, `open`) for non-blocking I/O while handling OS error codes (`ENOENT`, `EACCES`, `EEXIST`) without TOCTOU race conditions.",
      "Distinguish `path.join`, `path.resolve`, and `path.relative` to build portable paths across Linux, macOS, and Windows.",
      "Enforce strict root-directory containment (`path.resolve` + `path.relative` / `path.sep` boundary checks and `fs.realpath`) to prevent Path Traversal and sibling-prefix bypasses.",
      "Handle binary buffers and multi-byte UTF-8 text accurately using `Buffer`, `Uint8Array`, and `Buffer.byteLength`.",
      "Apply the security distinction between zero-filled `Buffer.alloc` and uninitialized `Buffer.allocUnsafe` to prevent heap memory disclosure.",
    ],
    explanationAr: [
      "توفّر وحدة **`node:fs/promises`** واجهة حديثة مبنية على الوعود لجميع عمليات نظام الملفات في Node.js 22، فتُنفّذ عمليات القراءة والكتابة والبحث عن الحالة عبر مجمع خيوط `libuv` دون تجميد خيط V8 الرئيسي. في المقابل، فإن الدوال المتزامنة مثل `readFileSync` أو `writeFileSync` مقبولة فقط في لحظة إقلاع التطبيق لمرة واحدة (مثل قراءة إعدادات بدء التشغيل) أو في أدوات سطر الأوامر القصيرة، أما استدعاؤها داخل معالج طلب HTTP فخطأ معماري جسيم يوقف جميع الطلبات المتزامنة الأخرى حتى ينتهي القرص الصلب.",
      "من الأخطاء الكلاسيكية أيضًا التحقق المسبق بـ `existsSync` أو `access` ثم فتح الملف أو إنشاؤه في خطوة منفصلة، مما يخلق ثغرة **سباق التحقق ثم الاستخدام (TOCTOU — Time-of-Check to Time-of-Use)**؛ إذ قد يُحذف الملف أو يُستبدل برابط رمزي خبيث بين الخطوتين. النمط الموصى به رسميًا في Node.js هو **تنفيذ العملية مباشرةً** (مثل `open(filePath, 'wx')` للإنشاء الذري الحصري أو `readFile(filePath)`) ومعالجة رمز الخطأ العائد من النواة (`error.code === 'ENOENT'` أو `'EEXIST'`).",
      "عند بناء مسارات تعتمد على مدخلات المستخدم (مثل اسم ملف مرفوع أو مستند للتحميل)، لا تدمج المسارات أبدًا بجمع النصوص (`baseDir + '/' + userInput`) ولا تثق بمجرد `path.join` وحده؛ لأن مدخلًا مثل `../../etc/passwd` أو `../uploads-private/key.pem` قد يخرج من المجلد المقصود. يتطلب الدفاع الصحيح تحويل المسار إلى مسار مطلق قياسي عبر `path.resolve`، ثم التحقق الصارم عبر `path.relative(root, target)` (والتأكد أنه لا يبدأ بـ `..` وليس مطلقًا) أو فحص البادئة مع فاصل المجلد `path.sep`، بالإضافة إلى فحص الروابط الرمزية عبر `fs.realpath` عند السماح بها في النظام.",
      "في طبقة البيانات الثنائية، يمثّل الكائن **`Buffer`** (وهو فئة فرعية من `Uint8Array`) كتلة ثابتة الحجم من البايتات الخام خارج كومة V8 التقليدية. عند التعامل مع النصوص العربية والرموز التعبيرية بترميز **UTF-8**، يشغل الحرف العربي الواحد **بايتين** لا بايتًا واحدًا، ولذلك فإن `text.length` يعيد عدد وحدات UTF-16 لا عدد البايتات الفعلي الذي تحتاجه ترويسة `Content-Length` — وهنا يجب استخدام `Buffer.byteLength(text, 'utf8')`. والأهم أمنيًا أن **`Buffer.alloc(size)`** يصفّر الذاكرة المحجوزة بالكامل، بينما **`Buffer.allocUnsafe(size)`** يُعيد شريحة من مجمع الذاكرة دون مسحها، ما قد يكشف بقايا كلمات مرور أو رموز JWT من عمليات سابقة إذا أُرسل قبل الكتابة فوق كل بايت فيه.",
    ],
    explanationEn: [
      "The **`node:fs/promises`** module provides the modern Promise-based API for Node.js 22 file-system work, dispatching reads, writes, and metadata lookups to the `libuv` threadpool without blocking V8. Synchronous variants (`readFileSync`, `writeFileSync`) are acceptable only during one-time startup bootstrapping or short-lived CLI scripts; calling them inside an HTTP request handler stalls the entire Event Loop while waiting on disk I/O.",
      "Another classic mistake is checking whether a file exists (`existsSync` or `access`) before opening or writing it in a second call. This creates a **TOCTOU (Time-of-Check to Time-of-Use)** race condition where an attacker or concurrent process can delete the file or swap in a malicious symlink between the two syscalls. Official Node.js guidance is to **attempt the operation directly** (for example `writeFile(path, data, { flag: 'wx' })` for atomic exclusive creation or direct `readFile`) and handle OS error codes (`ENOENT`, `EEXIST`, `EACCES`).",
      "Whenever file paths incorporate user input (such as a requested download or report filename), never concatenate strings (`baseDir + '/' + input`) and never rely on `path.join` alone: malicious inputs like `../../etc/passwd` or sibling-directory names like `/var/uploads-secret` bypass naive checks. Safe containment requires resolving canonical paths with `path.resolve`, verifying containment via `path.relative(root, target)` (rejecting `..` prefixes and absolute results) or a trailing `path.sep` prefix check, and resolving symlinks with `fs.realpath` before serving files.",
      "For raw binary payloads, **`Buffer`** (a `Uint8Array` subclass) represents fixed-size byte sequences allocated efficiently outside the V8 JS heap. When working with Arabic script or emojis in **UTF-8**, each Arabic letter occupies **2 bytes** (and emojis up to 4 bytes), so `string.length` differs from wire byte length—always use `Buffer.byteLength(str, 'utf8')` for `Content-Length` headers and byte quotas. Crucially for security, **`Buffer.alloc(size)`** zero-fills allocated memory, whereas **`Buffer.allocUnsafe(size)`** returns uninitialized pooled memory that may contain sensitive remnants (tokens, passwords, private keys) from earlier allocations if exposed before every byte is overwritten.",
    ],
    sections: [
      {
        title: {
          ar: "العمليات غير الحاجبة عبر `node:fs/promises` وتجنّب سباق TOCTOU",
          en: "Non-blocking `node:fs/promises` I/O and eliminating TOCTOU races",
        },
        paragraphs: {
          ar: [
            "يُفضَّل عند إنشاء ملف جديد لا ينبغي أن يكتب فوق ملف موجود استخدام الراية **`flag: \"wx\"`** (حصرية الكتابة الذرية على مستوى نواة نظام التشغيل) بدلًا من فحص الوجود ثم الكتابة. بهذه الطريقة تضمن النواة عدم حدوث سباق بين عمليتين متزامنتين، وإذا كان الملف موجودًا مسبقًا يُرمى خطأ ذو رمز `EEXIST` يمكن التعامل معه بنظافة.",
            "وعند فتح ملف عبر `open()` لعدة عمليات متتالية، يعيد Node.js كائن **`FileHandle`** يستهلك واصف ملف (File Descriptor) في نظام التشغيل؛ لذا يجب دائمًا إغلاقه داخل كتلة `try / finally` (`await handle.close()`) لتجنب استنزاف واصفات الملفات (`EMFILE`).",
          ],
          en: [
            "When creating a new file that must never overwrite an existing one, pass **`flag: \"wx\"`** (atomic exclusive create enforced by the OS kernel) instead of checking existence first. If a concurrent request already created the file, the kernel atomically rejects the second call with `EEXIST`—completely eliminating TOCTOU races.",
            "When using `open()` for multi-step reads or writes, Node.js returns a **`FileHandle`** backed by an OS file descriptor. Always close it in a `try / finally` block (`await handle.close()`) so exceptions never leak file descriptors and exhaust system limits (`EMFILE`).",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// إنشاء ملف ذري وتنظيف FileHandle آمن بـnode:fs/promises
import { open, readFile } from "node:fs/promises";

interface NodeErrnoException extends Error {
  code?: string;
}

export async function readTextOrDefault(
  filePath: string,
  fallback: string,
): Promise<string> {
  try {
    return await readFile(filePath, "utf8");
  } catch (err) {
    const fsErr = err as NodeErrnoException;
    if (fsErr.code === "ENOENT") {
      return fallback;
    }
    throw err;
  }
}

export async function createFileAtomically(
  filePath: string,
  content: string,
): Promise<boolean> {
  let handle;
  try {
    // 'wx' يفشل ذريًا بـEEXIST إن وجد المسار (لا سباق TOCTOU)
    handle = await open(filePath, "wx", 0o600);
    await handle.writeFile(content, "utf8");
    return true;
  } catch (err) {
    const fsErr = err as NodeErrnoException;
    if (fsErr.code === "EEXIST") {
      return false;
    }
    throw err;
  } finally {
    await handle?.close();
  }
}`,
          explanation: {
            ar: "تقرأ `readTextOrDefault` الملف مباشرةً دون فحص مسبق وتعالج `ENOENT` فقط، بينما تنشئ `createFileAtomically` الملف ذريًا بأذونات مقيدة `0o600` وتضمن إغلاق `FileHandle` في `finally`.",
            en: "`readTextOrDefault` attempts the read directly without an existence check, while `createFileAtomically` uses kernel-enforced `wx` creation with restrictive `0o600` permissions and guaranteed `FileHandle` cleanup.",
          },
          expectedOutput:
            "Returns fallback cleanly on ENOENT, creates new files atomically with mode 0600, and returns false on EEXIST without leaking descriptors.",
        },
      },
      {
        title: {
          ar: "حماية المسارات بـ `node:path` وإغلاق ثغرات اجتياز المسار (Path Traversal)",
          en: "Safe path resolution with `node:path` and defending against Path Traversal",
        },
        paragraphs: {
          ar: [
            "يخلط كثير من المطورين بين `path.join` و`path.resolve` ويقعون في ثغرة **تجاوز البادئة الشقيقة (Sibling-Prefix Bypass)**. إذا كان المجلد المسموح به هو `/srv/uploads` وكتبت شرطًا ساذجًا مثل `target.startsWith(\"/srv/uploads\")` دون فاصل المجلد في نهايته، فإن مسارًا خبيثًا مثل `/srv/uploads-private/backup.sql` سيجتاز الفحص بنجاح!",
            "التحقق الصارم يجمع بين ثلاث خطوات: أولًا حساب الجذر القياسي والمسار الهدف باستخدام `path.resolve`، ثانيًا حساب المسار النسبي `const rel = path.relative(root, target)` والتأكد أن `rel` غير فارغ (أو مسموح بالجذر) ولا يبدأ بـ `..` ولا يساوي `..` وليس مسارًا مطلقًا (`!path.isAbsolute(rel)`)، وثالثًا عند القراءة الفعلية استدعاء `await fs.realpath(target)` ومقارنته مع `await fs.realpath(root)` للتأكد من أن أي رابط رمزي (Symlink) لا يشير خارج الدليل المسموح.",
          ],
          en: [
            "A subtle but notorious vulnerability when validating paths is the **sibling-prefix bypass**. If your allowed directory is `/srv/uploads` and you naively check `target.startsWith(\"/srv/uploads\")` without a trailing separator, a crafted path resolving to `/srv/uploads-private/secrets.env` passes the check and leaks sensitive files.",
            "Bulletproof containment combines three steps: first compute canonical absolute paths with `path.resolve`; second verify `const rel = path.relative(root, target)` is not `..`, does not start with `..${path.sep}`, and is not absolute (`!path.isAbsolute(rel)`); and third, before opening an existing file, resolve symlinks via `fs.realpath()` on both root and target so a symlink inside `/srv/uploads` cannot escape to `/etc/shadow`.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// حارس حد مسار صارم يمنع اجتياز مسار وتجاوز بادئة شقيق
import { isAbsolute, relative, resolve, sep } from "node:path";

export function resolveContainedPath(baseDir: string, userPath: string): string {
  if (userPath.includes("\\0")) {
    throw new Error("Null bytes are forbidden in file paths");
  }

  const canonicalRoot = resolve(baseDir);
  const candidate = resolve(canonicalRoot, userPath);
  const rel = relative(canonicalRoot, candidate);

  const escapesRoot =
    rel === ".." || rel.startsWith(\`..\${sep}\`) || isAbsolute(rel);

  if (escapesRoot) {
    throw new Error(\`Path traversal attempt blocked: \${userPath}\`);
  }

  return candidate;
}

console.log("Safe:", resolveContainedPath("/srv/uploads", "2026/syllabus.pdf"));
try {
  resolveContainedPath("/srv/uploads", "../uploads-private/secret.key");
} catch (err) {
  console.log("Blocked:", (err as Error).message);
}`,
          explanation: {
            ar: "ترفض الدالة البايت الصفري `\\0` وتستخدم `path.resolve` و`path.relative` مع `path.sep` فتمنع كلًا من `../../etc/passwd` والهجوم الشقيق `../uploads-private/secret.key`.",
            en: "Rejects null bytes and combines `path.resolve`, `path.relative`, and `path.sep` to block both classic `../../` traversal and sibling-prefix escapes like `../uploads-private/secret.key`.",
          },
          expectedOutput:
            "Safe: /srv/uploads/2026/syllabus.pdf\nBlocked: Path traversal attempt blocked: ../uploads-private/secret.key",
        },
        table: {
          title: {
            ar: "مقارنة دوال `node:path` الأساسية وسلوكها الأمني",
            en: "Core `node:path` helpers and their security behavior",
          },
          headers: {
            ar: ["الدالة", "الوظيفة", "ملاحظة أمنية مهمة"],
            en: ["Function", "Behavior", "Key security note"],
          },
          rows: [
            {
              cellsAr: [
                "`path.join(...segments)`",
                "تدمج المقاطع وتطبّع `..` و`.` دون إضافة مجلد العمل الحالي",
                "لا تمنع الخروج خارج المجلد الأول إذا وُجد `..`؛ تحتاج تحقق حدود لاحقًا",
              ],
              cellsEn: [
                "`path.join(...segments)`",
                "Joins segments and normalizes `..`/`.` without prepending `cwd`",
                "Does NOT confine output to the first argument if `..` is present",
              ],
            },
            {
              cellsAr: [
                "`path.resolve(...segments)`",
                "تُنتج مسارًا مطلقًا؛ أي مقطع يبدأ بـ `/` يُلغي ما قبله!",
                "خطير مع مدخلات مستخدم مطلقة دون فحص `path.relative` بعدها",
              ],
              cellsEn: [
                "`path.resolve(...segments)`",
                "Produces an absolute path; any leading `/` resets previous segments",
                "Unsafe with untrusted absolute input unless followed by boundary checks",
              ],
            },
            {
              cellsAr: [
                "`path.relative(from, to)`",
                "تحسب المسار النسبي من `from` إلى `to`",
                "مثالية للتحقق أن الهدف داخل `from` (لا يبدأ بـ `..` وليس مطلقًا)",
              ],
              cellsEn: [
                "`path.relative(from, to)`",
                "Computes the relative path from `from` to `to`",
                "Ideal for containment checks (reject `..`, `..` + `sep`, and absolute results)",
              ],
            },
            {
              cellsAr: [
                "`fs.realpath(p)`",
                "تفك جميع الروابط الرمزية (Symlinks) على القرص",
                "ضرورية لمنع هروب الروابط الرمزية إلى خارج المجلد الجذري",
              ],
              cellsEn: [
                "`fs.realpath(p)`",
                "Resolves all symbolic links on disk to the true physical path",
                "Essential to stop symlink escapes outside the allowed root directory",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "التعامل الدقيق مع `Buffer` وترميز UTF-8 متعدد البايتات",
          en: "Working accurately with `Buffer` and multi-byte UTF-8 text",
        },
        paragraphs: {
          ar: [
            "تمثّل سلاسل JavaScript النصية المحارف داخليًا بـ UTF-16، بينما تتعامل الشبكة والملفات وقواعد البيانات غالبًا مع **UTF-8**. في UTF-8 يأخذ الحرف الإنجليزي ASCII بايتًا واحدًا، ويأخذ الحرف العربي بايتين، وتأخذ بعض الرموز التعبيرية 4 بايتات. لذلك فإن استخدام `text.length` لحساب ترويسة HTTP `Content-Length` لنص عربي سيؤدي إلى **اقتطاع نصف الاستجابة** أو إفساد البروتوكول؛ والصواب دائمًا هو `Buffer.byteLength(text, \"utf8\")`.",
            "كما أن تقطيع `Buffer` على حدود بايتات عشوائية أثناء القراءة المتدفقة قد يقسم حرفًا عربيًا ذا بايتين إلى نصفين فينتج رمز الاستبدال `` (`U+FFFD`). لحل ذلك عند فك ترميز دفعات ثنائية متتالية، نستخدم `StringDecoder` من `node:string_decoder` الذي يحتفظ بالبايت غير المكتمل حتى وصول الدفعة التالية.",
          ],
          en: [
            "JavaScript strings expose UTF-16 code-unit lengths, whereas files, HTTP bodies, and JSON over the wire are encoded in **UTF-8**. In UTF-8, ASCII characters occupy 1 byte, Arabic letters occupy 2 bytes, and emoji occupy up to 4 bytes. Passing `text.length` to an HTTP `Content-Length` header for Arabic text truncates half the payload; always measure byte sizes with `Buffer.byteLength(text, \"utf8\")`.",
            "Similarly, slicing a `Buffer` on arbitrary byte offsets can bisect a multi-byte UTF-8 character and emit corrupted `` (`U+FFFD`) replacement characters. When decoding streaming binary chunks into text, use `StringDecoder` from `node:string_decoder` to hold incomplete trailing byte sequences safely until the next chunk arrives.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// طول بايت UTF-8 متعدد مقابل string.length وفك قطع آمن
import { StringDecoder } from "node:string_decoder";

const greeting = "سند"; // 3 حروف عربية -> 6 بايت UTF-8
const rawBytes = Buffer.from(greeting, "utf8");

console.log({
  stringLengthUtf16: greeting.length,
  utf8ByteLength: Buffer.byteLength(greeting, "utf8"),
  hexBytes: rawBytes.toString("hex"),
});

// اقسم منتصف حرف عربي ثانٍ تمامًا (بايت 3 من 6)
const part1 = rawBytes.subarray(0, 3);
const part2 = rawBytes.subarray(3);

// toString ساذج يفسد حرفًا مقسومًا:
console.log("Naive decode:", part1.toString("utf8") + part2.toString("utf8"));

// StringDecoder يحفظ تسلسلات UTF-8 ناقصة نظيفًا عبر قطع:
const decoder = new StringDecoder("utf8");
const safeText = decoder.write(part1) + decoder.write(part2) + decoder.end();
console.log("Safe StringDecoder:", safeText);`,
          explanation: {
            ar: "يوضح المثال أن كلمة `سند` طولها 3 محارف في `string.length` لكنها تشغل 6 بايتات في UTF-8، وكيف يحمي `StringDecoder` النص العربي من التلف عند انقسام البايتات بين دفعتين.",
            en: "Shows that the 3-character Arabic word `Sanad` takes 6 UTF-8 bytes, and how `StringDecoder` prevents Mojibake corruption when a multi-byte sequence spans two buffer chunks.",
          },
          expectedOutput:
            "{ stringLengthUtf16: 3, utf8ByteLength: 6, hexBytes: 'd8b3d986d8af' }\nNaive decode: سد\nSafe StringDecoder: سند",
        },
      },
      {
        title: {
          ar: "أمن الذاكرة: `Buffer.alloc` مقابل `Buffer.allocUnsafe`",
          en: "Memory security: `Buffer.alloc` vs `Buffer.allocUnsafe`",
        },
        paragraphs: {
          ar: [
            "يوفّر Node.js ثلاث طرق رئيسية لإنشاء `Buffer`: `Buffer.from(...)` للتحويل من نص أو مصفوفة بايتات، و**`Buffer.alloc(size)`** التي تحجز ذاكرة جديدة مملوءة بالكامل بالأصفار (`0x00`)، و**`Buffer.allocUnsafe(size)`** التي تستقطع شريحة بسرعة من مجمع الذاكرة الداخلي (Pool) **دون مسح محتواها السابق**.",
            "تُعد `Buffer.allocUnsafe` سريعة لأنها تتخطى خطوة التصفير، لكنها تحمل **مخاطرة أمنية جسيمة تُعرف بكشف الذاكرة غير المهيأة (Uninitialized Memory Disclosure)** — شبيهة بثغرة Heartbleed الشهيرة. فإذا حجزت 1024 بايت بـ `Buffer.allocUnsafe(1024)` وكتبت فيها 20 بايت فقط ثم أرسلت المخزن كاملًا عبر استجابة شبكة أو حفظته في ملف، فقد تحتوي البايتات الـ1004 المتبقية على كلمات مرور أو مفاتيح جلسات أو بيانات مستخدمين آخرين من الذاكرة السابقة للعملية! لذلك اعتمد `Buffer.alloc` كخيار افتراضي دائمًا.",
          ],
          en: [
            "Node.js offers three primary ways to construct buffers: `Buffer.from(...)` to encode existing strings/bytes, **`Buffer.alloc(size)`** which allocates strictly zero-filled (`0x00`) memory, and **`Buffer.allocUnsafe(size)`** which slices fast memory from the internal allocation pool **without wiping prior bytes**.",
            "While `Buffer.allocUnsafe` avoids zeroing overhead in ultra-hot low-level parsers, it introduces a severe **uninitialized memory disclosure** risk—conceptually akin to Heartbleed. If you allocate 1024 bytes with `Buffer.allocUnsafe(1024)`, write only 20 bytes, and transmit or persist the entire buffer, the remaining 1004 bytes can leak leftover session tokens, credentials, or PII from earlier heap operations. Always default to `Buffer.alloc`.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// تخصيص مصفّر آمن بـBuffer.alloc مقابل مسح مخازن حساسة
const safePacket = Buffer.alloc(16); // كل البايتات 0x00 مضمونة
const written = safePacket.write("SANAD", 0, "utf8");

console.log("Bytes written:", written);
console.log("Remaining padding is strictly zero:", safePacket.subarray(written).every((b) => b === 0));

// عند حمل أسرار قصيرة عمر بالذاكرة صفّر المخزن صراحة بعد استخدام
const secretKeyBuffer = Buffer.from("ephemeral-signing-material", "utf8");
try {
  console.log("Using key bytes:", secretKeyBuffer.byteLength);
} finally {
  // امسح بايتات حساسة من ذاكرة عند انتهاء حاجتها
  secretKeyBuffer.fill(0);
}
console.log("Wiped:", secretKeyBuffer.every((b) => b === 0));`,
          explanation: {
            ar: "يضمن `Buffer.alloc(16)` تصفير البايتات المتبقية بالكامل، كما يوضح المثال مسح مخزن يحتوي على مادة سرية مؤقتة بـ `fill(0)` فور الانتهاء من استخدامها داخل `finally`.",
            en: "`Buffer.alloc(16)` guarantees zeroed padding bytes, and the `finally` block demonstrates explicitly zeroing temporary secret buffers with `.fill(0)` once consumed.",
          },
          expectedOutput:
            "Bytes written: 5\nRemaining padding is strictly zero: true\nUsing key bytes: 26\nWiped: true",
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة أمنية: حظر اجتياز المسار وكشف الذاكرة بـ `Buffer.allocUnsafe`",
            en: "Security rule: Blocking Path Traversal and `Buffer.allocUnsafe` memory leaks",
          },
          body: {
            ar: "لا تمرّر أي اسم ملف قادم من المستخدم إلى `fs` قبل عزله عبر `path.resolve` والتحقق بـ `path.relative` (و`fs.realpath` للروابط الرمزية) ورفض البايت الصفري `\\0`. وعلى صعيد الذاكرة، تجنّب `Buffer.allocUnsafe` في كود التطبيقات واستخدم `Buffer.alloc` أو `Buffer.from` دائمًا؛ وإذا اضطررت لـ `allocUnsafe` في مكتبة أداء حرجة فاضمن الكتابة فوق 100% من البايتات قبل تعريض المخزن لأي طرف.",
            en: "Never pass user-supplied filenames into `node:fs` without canonicalizing via `path.resolve`, enforcing `path.relative` containment (plus `fs.realpath` for symlinks), and rejecting null bytes. For memory safety, default to `Buffer.alloc` or `Buffer.from` in application code; never expose any slice of a `Buffer.allocUnsafe` buffer that has not been 100% overwritten.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "التحقق الساذج بالبادئة `target.startsWith(root)` دون فاصل المجلد",
          en: "Naive prefix checks (`target.startsWith(root)`) without a directory separator",
        },
        body: {
          ar: "إذا كان الجذر `/app/data` واختبرت `target.startsWith('/app/data')` فقط، فسيقبل الكود مسارًا مجاورًا مثل `/app/data-secrets/keys.json`. استخدم `path.relative(root, target)` مع رفض `..` والمسارات المطلقة، أو أضف `path.sep` صراحةً عند المقارنة.",
          en: "Checking `target.startsWith('/app/data')` allows sibling directories like `/app/data-secrets/keys.json` to bypass containment. Always validate with `path.relative(root, target)` (rejecting `..` and absolute results) or append `path.sep` explicitly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "حساب `Content-Length` باستخدام `string.length` للنصوص العربية",
          en: "Setting `Content-Length` from `string.length` on Arabic or Unicode text",
        },
        body: {
          ar: "يعيد `string.length` عدد وحدات UTF-16 وليس عدد بايتات UTF-8. إرسال ترويسة `Content-Length` أصغر من عدد البايتات الفعلي يقطع نهاية استجابة JSON العربية ويكسر عملاء HTTP. استخدم دائمًا `Buffer.byteLength(payload, 'utf8')`.",
          en: "`string.length` counts UTF-16 code units rather than UTF-8 wire bytes. Sending a `Content-Length` smaller than the actual UTF-8 byte count truncates Arabic JSON responses and breaks HTTP framing. Always compute byte counts via `Buffer.byteLength(payload, 'utf8')`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: قارئ ملفات آمن ضد اجتياز المسار والروابط الرمزية الهاربة",
          en: "Exercise 1: Building a traversal-safe and symlink-safe file reader",
        },
        prompt: {
          ar: "اكتب دالة غير متزامنة `readSafeDocument(baseDir: string, requestedPath: string)` في Node.js 22 تتحقق أولًا من احتواء المسار عبر `path.resolve` و`path.relative`، ثم تفك الروابط الرمزية عبر `fs.realpath` على كل من الجذر والملف الهدف قبل قراءة المحتوى بـ `readFile` بترميز `utf8`.",
          en: "Write an async Node.js 22 function `readSafeDocument(baseDir: string, requestedPath: string)` that enforces `path.resolve` + `path.relative` containment, verifies the physical path after symlink resolution with `fs.realpath`, and reads the UTF-8 contents via `node:fs/promises`.",
        },
        requirements: {
          ar: [
            "ارفض أي مدخل يحتوي على بايت صفري `\\0`.",
            "تحقق من الاحتواء قبل وبعد `fs.realpath` لإغلاق هجمات الروابط الرمزية (Symlink Escape).",
            "تحقق أن الهدف ملف عادي (`stats.isFile()`) وليس مجلدًا قبل القراءة.",
          ],
          en: [
            "Reject any `requestedPath` containing a null byte (`\\0`).",
            "Verify containment both logically (`path.resolve`) and physically after `fs.realpath` to block symlink escapes.",
            "Confirm the target is a regular file (`stats.isFile()`) before calling `readFile`.",
          ],
        },
        hint: {
          ar: "اكتب دالة مساعدة صغيرة `isInsideRoot(root, target)` تستخدم `path.relative(root, target)` وأعد استخدامها مرتين: مرة قبل `realpath` ومرة بعدها.",
          en: "Extract a small helper `isInsideRoot(root, target)` using `path.relative(root, target)` and call it both before and after `fs.realpath`.",
        },
        solution: {
          language: "typescript",
          code: `import { readFile, realpath, stat } from "node:fs/promises";
import { isAbsolute, relative, resolve, sep } from "node:path";

function isInsideRoot(rootDir: string, targetPath: string): boolean {
  const rel = relative(rootDir, targetPath);
  return (
    rel !== "" &&
    rel !== ".." &&
    !rel.startsWith(\`..\${sep}\`) &&
    !isAbsolute(rel)
  );
}

export async function readSafeDocument(
  baseDir: string,
  requestedPath: string,
): Promise<string> {
  if (!requestedPath || requestedPath.includes("\\0")) {
    throw new Error("Invalid file path");
  }

  const logicalRoot = resolve(baseDir);
  const logicalTarget = resolve(logicalRoot, requestedPath);
  if (!isInsideRoot(logicalRoot, logicalTarget)) {
    throw new Error("Path traversal rejected");
  }

  // أعد تحقق بعد حل روابط رمزية على قرص
  const physicalRoot = await realpath(logicalRoot);
  const physicalTarget = await realpath(logicalTarget);
  if (!isInsideRoot(physicalRoot, physicalTarget)) {
    throw new Error("Symlink escape rejected");
  }

  const info = await stat(physicalTarget);
  if (!info.isFile()) {
    throw new Error("Target must be a regular file");
  }

  return readFile(physicalTarget, "utf8");
}`,
          explanation: {
            ar: "توفر الدالة دفاعًا متعدد الطبقات: تمنع البايتات الصفرية واجتياز المسار المنطقي وهروب الروابط الرمزية ومحاولات قراءة المجلدات بدل الملفات.",
            en: "Implements defense-in-depth: blocks null bytes, logical traversal, symlink escapes via `realpath`, and non-file targets.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تغليف حمولة ثنائية آمنة بـ `Buffer.alloc` وحساب طول UTF-8 بدقة",
          en: "Exercise 2: Encoding a framed binary packet safely with `Buffer.alloc` and UTF-8 byte lengths",
        },
        prompt: {
          ar: "اكتب دالتين `encodeFrame(message: string): Buffer` و`decodeFrame(frame: Buffer): string` تنشئان إطارًا ثنائيًا يتألف من ترويسة 4 بايت (`UInt32BE` لطول الحمولة بالبايتات) تليها بايتات UTF-8 للرسالة، باستخدام `Buffer.alloc` حصرًا (دون `allocUnsafe`) مع التحقق من تطابق الطول عند فك الترميز.",
          en: "Write `encodeFrame(message: string): Buffer` and `decodeFrame(frame: Buffer): string` that build a length-prefixed binary frame (4-byte big-endian `UInt32BE` byte length followed by UTF-8 payload bytes), strictly using `Buffer.alloc` (never `allocUnsafe`) and validating frame length on decode.",
        },
        requirements: {
          ar: [
            "احسب طول الرسالة بالبايتات عبر `Buffer.byteLength(message, \"utf8\")`.",
            "احجز الإطار بـ `Buffer.alloc(4 + payloadLength)` لضمان تصفير الذاكرة.",
            "تحقق في `decodeFrame` أن طول `frame` يساوي `4 + declaredLength` وارمِ خطأ عند التلف أو الاقتطاع.",
          ],
          en: [
            "Compute payload size via `Buffer.byteLength(message, \"utf8\")`.",
            "Allocate the frame with `Buffer.alloc(4 + payloadLength)` so no uninitialized memory can leak.",
            "Validate in `decodeFrame` that `frame.byteLength === 4 + declaredLength`, throwing an error on truncated or oversized buffers.",
          ],
        },
        hint: {
          ar: "استخدم `frame.writeUInt32BE(payloadLength, 0)` و`frame.write(message, 4, \"utf8\")` عند الترميز، و`frame.readUInt32BE(0)` مع `frame.subarray(4)` عند فك الترميز.",
          en: "Use `frame.writeUInt32BE(payloadLength, 0)` and `frame.write(message, 4, \"utf8\")` to encode, and `frame.readUInt32BE(0)` plus `frame.subarray(4)` to decode.",
        },
        solution: {
          language: "typescript",
          code: `export function encodeFrame(message: string): Buffer {
  const payloadByteLength = Buffer.byteLength(message, "utf8");
  const frame = Buffer.alloc(4 + payloadByteLength);

  frame.writeUInt32BE(payloadByteLength, 0);
  frame.write(message, 4, payloadByteLength, "utf8");
  return frame;
}

export function decodeFrame(frame: Buffer): string {
  if (frame.byteLength < 4) {
    throw new RangeError("Frame shorter than 4-byte length header");
  }

  const declaredLength = frame.readUInt32BE(0);
  if (frame.byteLength !== 4 + declaredLength) {
    throw new RangeError(
      \`Frame length mismatch: expected \${4 + declaredLength}, got \${frame.byteLength}\`,
    );
  }

  return frame.subarray(4).toString("utf8");
}

const packet = encodeFrame("أكاديمية سند — Node.js 22");
console.log("Frame bytes:", packet.byteLength);
console.log("Decoded text:", decodeFrame(packet));`,
          explanation: {
            ar: "يحسب `Buffer.byteLength` الحجم الحقيقي للنص العربي بالبايتات، ويضمن `Buffer.alloc` عدم وجود بايتات غير مهيأة، بينما يتحقق `decodeFrame` من سلامة حدود الإطار لمنع قراءة بيانات مبتورة.",
            en: "`Buffer.byteLength` handles multi-byte Arabic UTF-8 accurately, `Buffer.alloc` guarantees zero-initialized memory, and `decodeFrame` strictly validates frame boundaries.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `node:fs/promises` لجميع عمليات الملفات في الخوادم، وتجنب دوال `*Sync` داخل معالجات الطلبات لأنها تحجب حلقة الأحداث.",
      "نفّذ عملية الملف مباشرةً (مثل `open(p, 'wx')`) وعالج رموز الخطأ (`ENOENT` و`EEXIST`) بدل الفحص المسبق لتجنب سباقات TOCTOU، وأغلق `FileHandle` دائمًا في `finally`.",
      "أغلق ثغرات Path Traversal والبادئات الشقيقة بدمج `path.resolve` مع `path.relative` وفحص `path.sep` و`fs.realpath` للروابط الرمزية.",
      "استخدم `Buffer.byteLength(text, 'utf8')` لحساب الأحجام الدقيقة للنصوص العربية و`StringDecoder` لفك ترميز الدفعات المتدفقة دون تلف المحارف.",
      "التزم بـ `Buffer.alloc` أو `Buffer.from` وتجنب `Buffer.allocUnsafe` لمنع كشف بقايا الذاكرة الحساسة غير المهيأة.",
    ],
    takeawaysEn: [
      "Use `node:fs/promises` for server file I/O and ban `*Sync` file calls inside request handlers to keep the Event Loop unblocked.",
      "Eliminate TOCTOU races by attempting operations directly (such as `open(p, 'wx')`) and handling `ENOENT`/`EEXIST`, always closing `FileHandle` in `finally`.",
      "Prevent Path Traversal and sibling-prefix escapes with `path.resolve`, `path.relative` (`path.sep` checks), and `fs.realpath` symlink verification.",
      "Measure multi-byte UTF-8 payloads with `Buffer.byteLength(text, 'utf8')` and decode chunked binary text via `StringDecoder`.",
      "Default to zero-filled `Buffer.alloc` or `Buffer.from` instead of `Buffer.allocUnsafe` to avoid uninitialized memory disclosure.",
    ],
    glossary: [
      {
        term: "TOCTOU (Time-of-Check to Time-of-Use)",
        definition: {
          ar: "ثغرة سباق زمني تنشأ عند فحص حالة ملف (مثل وجوده) ثم استخدامه في استدعاء منفصل لاحق قد يتغير الملف بينهما.",
          en: "A race-condition vulnerability occurring when code checks a file's state and acts on it in a separate subsequent syscall.",
        },
      },
      {
        term: "Path Traversal",
        definition: {
          ar: "ثغرة أمنية تتيح للمهاجم الخروج من المجلد المسموح به باستخدام مقاطع مثل `../` أو روابط رمزية للوصول إلى ملفات حساسة في النظام.",
          en: "A vulnerability allowing attackers to escape an intended directory using `../` sequences or symlinks to read or overwrite sensitive system files.",
        },
      },
      {
        term: "Buffer",
        definition: {
          ar: "بنية بيانات ثنائية ثابتة الحجم في Node.js (فئة فرعية من `Uint8Array`) لتمثيل ومعالجة سلاسل البايتات الخام بكفاءة.",
          en: "Node.js's fixed-size binary data structure (a `Uint8Array` subclass) for efficient manipulation of raw byte sequences.",
        },
      },
      {
        term: "Buffer.allocUnsafe",
        definition: {
          ar: "دالة تحجز شريحة ذاكرة سريعة دون تصفيرها، ما يعرض التطبيق لتسرب بيانات قديمة من الكومة إذا استُخدمت دون كتابة كاملة عليها.",
          en: "A fast allocation method returning uninitialized memory from Node's pool that risks leaking previous heap contents if exposed before full overwrite.",
        },
      },
      {
        term: "StringDecoder",
        definition: {
          ar: "أداة من `node:string_decoder` تحوّل دفعات `Buffer` المتتالية إلى نص UTF-8 دون إفساد المحارف متعددة البايتات المنقسمة بين دفعتين.",
          en: "A utility from `node:string_decoder` that decodes streamed `Buffer` chunks into UTF-8 text without corrupting multi-byte characters split across boundaries.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// Node.js 22 LTS — احتواء مسار آمن وfs/promises ومعالجة مخزن UTF-8
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { isAbsolute, join, relative, resolve, sep } from "node:path";

function resolveSafeChild(rootDir: string, relPath: string): string {
  if (relPath.includes("\\0")) {
    throw new Error("Null byte rejected");
  }
  const root = resolve(rootDir);
  const target = resolve(root, relPath);
  const rel = relative(root, target);
  if (!rel || rel === ".." || rel.startsWith(\`..\${sep}\`) || isAbsolute(rel)) {
    throw new Error(\`Traversal blocked: \${relPath}\`);
  }
  return target;
}

const sandbox = await mkdtemp(join(tmpdir(), "sanad-fs-demo-"));
try {
  const notePath = resolveSafeChild(sandbox, "welcome.txt");
  const text = "مرحبًا بكم في Node.js 22";
  const byteSize = Buffer.byteLength(text, "utf8");

  // إنشاء حصري ذري (لا سباق TOCTOU)
  await writeFile(notePath, text, { encoding: "utf8", flag: "wx", mode: 0o600 });
  const loaded = await readFile(notePath, "utf8");

  // تخصيص مصفّر آمن
  const header = Buffer.alloc(4);
  header.writeUInt32BE(byteSize, 0);

  console.log({ loaded, utf16Chars: text.length, utf8Bytes: header.readUInt32BE(0) });
} finally {
  await rm(sandbox, { recursive: true, force: true });
}`,
    quiz: [
      {
        questionAr:
          "ما الطريقة الموصى بها في Node.js لإنشاء ملف جديد بشرط عدم الكتابة فوق ملف موجود دون الوقوع في سباق TOCTOU؟",
        questionEn:
          "What is the recommended Node.js pattern to create a new file only if it does not already exist, without introducing a TOCTOU race?",
        optionsAr: [
          "استدعاء `existsSync(path)` ثم استدعاء `writeFileSync(path, data)`",
          "استدعاء `access(path)` ثم استدعاء `writeFile(path, data)` عند فشل `access`",
          "استدعاء `writeFile(path, data, { flag: \"wx\" })` أو `open(path, \"wx\")` مباشرةً ومعالجة رمز الخطأ `EEXIST`",
          "قراءة كامل المجلد عبر `readdir` ثم مقارنة أسماء الملفات قبل الكتابة",
        ],
        optionsEn: [
          "Call `existsSync(path)` followed by `writeFileSync(path, data)`",
          "Call `access(path)` and then call `writeFile(path, data)` if `access` fails",
          "Call `writeFile(path, data, { flag: \"wx\" })` or `open(path, \"wx\")` directly and handle `EEXIST`",
          "List the directory with `readdir` and check filenames before writing",
        ],
        answer: 2,
        explanationAr:
          "الراية `wx` تُنفّذ الإنشاء الحصري ذريًا في نواة نظام التشغيل في استدعاء نظام واحد، مما يمنع أي سباق زمني بين فحص الوجود والإنشاء.",
        explanationEn:
          "The `wx` flag enforces atomic exclusive creation at the OS kernel level in a single syscall, completely eliminating TOCTOU race conditions.",
      },
      {
        questionAr:
          "لماذا يفشل الشرط `path.resolve(base, input).startsWith(\"/var/uploads\")` في منع جميع هجمات اجتياز المسار؟",
        questionEn:
          "Why does `path.resolve(base, input).startsWith(\"/var/uploads\")` fail to stop all path containment bypasses?",
        optionsAr: [
          "لأن `path.resolve` لا تعمل على نظام Linux",
          "لأن مسارًا مثل `../uploads-secrets/db.env` يُحلّ إلى `/var/uploads-secrets/db.env` ويجتاز فحص `startsWith` لعدم وجود فاصل المجلد",
          "لأن `startsWith` لا يدعم الأحرف اللاتينية الصغيرة",
          "لأن `path.resolve` تحذف امتداد الملف تلقائيًا",
        ],
        optionsEn: [
          "Because `path.resolve` does not work on Linux",
          "Because `../uploads-secrets/db.env` resolves to `/var/uploads-secrets/db.env`, passing `startsWith` due to the missing directory separator",
          "Because `startsWith` is case-insensitive on paths",
          "Because `path.resolve` strips file extensions automatically",
        ],
        answer: 1,
        explanationAr:
          "غياب فاصل المجلد (`path.sep`) يسمح للمجلدات الشقيقة المشتركة في البادئة بتجاوز الفحص؛ لذا يجب استخدام `path.relative(root, target)` (أو مقارنة `root + path.sep`) مع `fs.realpath`.",
        explanationEn:
          "Without a trailing directory separator or `path.relative` check, sibling directories sharing the same prefix (`/var/uploads-secrets`) bypass `startsWith`.",
      },
      {
        questionAr:
          "ما القيمة التي تعيدها `Buffer.byteLength(\"سند\", \"utf8\")` مقارنةً بـ `\"سند\".length`؟",
        questionEn:
          "What does `Buffer.byteLength(\"Sanad\", \"utf8\")` return compared to `\"Sanad\".length`?",
        optionsAr: [
          "كلاهما يعيد `3` لأن كل حرف يأخذ بايتًا واحدًا دائمًا",
          "`\"سند\".length` تعيد `3`، بينما `Buffer.byteLength(\"سند\", \"utf8\")` تعيد `6` لأن كل حرف عربي يشغل بايتين في UTF-8",
          "`Buffer.byteLength` تعيد `3` و`string.length` تعيد `6`",
          "كلاهما يعيد `12` بايت",
        ],
        optionsEn: [
          "Both return `3` because every character occupies 1 byte in UTF-8",
          "`\"Sanad\".length` returns `3`, whereas `Buffer.byteLength(\"Sanad\", \"utf8\")` returns `6` because each Arabic character takes 2 bytes in UTF-8",
          "`Buffer.byteLength` returns `3` and `string.length` returns `6`",
          "Both return `12` bytes",
        ],
        answer: 1,
        explanationAr:
          "الحروف العربية تقع في نطاق Unicode الذي يُرمَّز ببايتين لكل حرف في UTF-8، بينما يحسب `string.length` وحدات UTF-16 فقط.",
        explanationEn:
          "Arabic letters encode to 2 bytes each in UTF-8, whereas `string.length` counts UTF-16 code units (3).",
      },
      {
        questionAr:
          "ما الخطر الأمني المرتبط باستخدام `Buffer.allocUnsafe(4096)` وإرساله عبر الشبكة دون الكتابة فوق كامل مساحته؟",
        questionEn:
          "What security vulnerability arises from calling `Buffer.allocUnsafe(4096)` and sending it over the network without overwriting all 4096 bytes?",
        optionsAr: [
          "تجميد حلقة الأحداث للأبد",
          "كشف بيانات ذاكرة غير مهيأة (Uninitialized Memory Disclosure) قد تحتوي على أسرار أو رموز جلسات من عمليات سابقة للعملية",
          "تغيير صلاحيات ملفات النظام إلى `0777`",
          "إيقاف محرك V8 بخطأ صياغي أثناء التحليل",
        ],
        optionsEn: [
          "Permanently freezing the Event Loop",
          "Uninitialized memory disclosure that can leak leftover secrets, credentials, or session tokens from earlier process memory",
          "Changing file permissions on disk to `0777`",
          "Crashing V8 with a syntax error at parse time",
        ],
        answer: 1,
        explanationAr:
          "`Buffer.allocUnsafe` لا تصفّر الذاكرة المحجوزة من المجمع؛ وأي بايتات لم تُكتب عليها قد تحتوي على بقايا حساسة من ذاكرة العملية وتُكشف للمستقبِل.",
        explanationEn:
          "`Buffer.allocUnsafe` skips zero-filling pooled memory; any unwritten bytes can expose residual sensitive data from previous operations in the same Node.js process.",
      },
    ],
  },
  {
    slug: "nodejs-streams-backpressure-pipeline",
    titleAr: "التدفقات Streams والضغط العكسي وpipeline",
    titleEn: "Streams, backpressure, and stream/promises pipeline",
    summaryAr:
      "هندسة معالجة البيانات الضخمة ببصمة ذاكرة ثابتة في Node.js 22 باستخدام التدفقات (`Readable`، `Writable`، `Transform`)، وفهم آلية الضغط العكسي (Backpressure) ومؤشر `highWaterMark` وحدث `drain` لمنع انفجار الذاكرة عند تفاوت سرعة المنتج والمستهلك، وبناء خطوط معالجة موثوقة عبر `pipeline()` من `node:stream/promises` مع تنظيف تلقائي وانتشار أخطاء سليم و`AbortSignal`، وفرض حدود صارمة لحجم البايتات لمنع هجمات استنزاف الذاكرة وقنابل الضغط.",
    summaryEn:
      "Engineering constant-memory data processing for large payloads in Node.js 22 using `Readable`, `Writable`, and `Transform` streams; mastering backpressure mechanics (`highWaterMark`, `.write()` return values, and the `drain` event) to prevent OOM crashes when fast producers overwhelm slow consumers; composing resilient pipelines with `pipeline()` from `node:stream/promises` for automatic cleanup, error propagation, and `AbortSignal` cancellation; and enforcing strict byte-limit guards against memory-exhaustion and decompression-bomb DoS.",
    duration: "110 دقيقة",
    source: "https://nodejs.org/docs/latest-v22.x/api/stream.html",
    prerequisitesAr: [
      "إتقان `node:fs/promises` و`Buffer` و`async/await` والمكررات غير المتزامنة (`for await...of`).",
      "فهم حلقة الأحداث في Node.js وكيفية تأثير استهلاك الذاكرة وحجب الخيط على الخوادم الإنتاجية.",
    ],
    prerequisitesEn: [
      "Solid familiarity with `node:fs/promises`, `Buffer`, `async/await`, and async iteration (`for await...of`).",
      "Understanding of the Node.js Event Loop and how memory spikes affect production server stability.",
    ],
    objectivesAr: [
      "التمييز بين أنواع التدفقات الأربعة (`Readable`، `Writable`، `Duplex`، `Transform`) وبين الوضع الثنائي ووضع الكائنات (`objectMode`).",
      "تفسير آلية الضغط العكسي (Backpressure) عمليًا: دور `highWaterMark`، وقيمة الإرجاع المنطقية لـ `.write()`، وحدث `'drain'`.",
      "بناء خطوط تدفق إنتاجية باستخدام `await pipeline(...)` من `node:stream/promises` وشرح تفوقها الحاسم على `.pipe()` في معالجة الأخطاء وتنظيف الموارد.",
      "تطبيق التحويلات المتدفقة عبر `Transform` والمكررات غير المتزامنة `for await...of` لمعالجة ملفات بحجم غيغابايت بذاكرة ثابتة O(1).",
      "تصميم تدفق حماية يفرض حدًا أقصى للبايتات (`MaxBytesTransform`) مع `AbortSignal.timeout()` لمنع هجمات استنزاف الذاكرة وقنابل فك الضغط (Decompression Bombs).",
    ],
    objectivesEn: [
      "Differentiate all four Node.js stream abstractions (`Readable`, `Writable`, `Duplex`, `Transform`) as well as binary mode versus `objectMode`.",
      "Explain backpressure mechanics in detail: `highWaterMark` thresholds, `.write()` boolean return values, and the `'drain'` event.",
      "Compose production pipelines with `await pipeline(...)` from `node:stream/promises` and explain why `.pipe()` leaks descriptors and misses errors.",
      "Implement streaming transformations using `Transform` and `for await...of` to process multi-gigabyte payloads with O(1) constant memory.",
      "Build a `MaxBytesTransform` byte-limit guard combined with `AbortSignal.timeout()` to defend against memory-exhaustion and decompression-bomb DoS.",
    ],
    explanationAr: [
      "تخيّل أن خادمك يحتاج إلى ضغط ملف سجل بحجم **2 غيغابايت** وإرساله عبر HTTP أو تحليل ملايين الصفوف من ملف CSV. استخدام `await fs.readFile()` لتحميل الملف بالكامل في الذاكرة قبل البدء بمعالجته يعني حجز أكثر من 2 غيغابايت من الذاكرة لطلب واحد فقط — ومع عشرة طلبات متزامنة ينهار الخادم فورًا بخطأ نفاد الذاكرة (`FATAL ERROR: Reached heap limit`). هنا تأتي **التدفقات (Streams)** كإحدى الركائز التصميمية الأعمق في Node.js: فهي تعالج البيانات **قطعةً تلو الأخرى (Chunk by Chunk)** ببصمة ذاكرة صغيرة وثابتة `O(1)` مهما بلغ حجم الملف الإجمالي، وتبدأ بإرسال أولى القطع فور جاهزيتها (زمن استجابة أول بايت أقل — TTFB).",
      "يقدّم Node.js أربعة أنواع أساسية من التدفقات: **`Readable`** كمصدر للبيانات (مثل `fs.createReadStream` وطلب HTTP الوارد `IncomingMessage`)، و**`Writable`** كوجهة للبيانات (مثل `fs.createWriteStream` واستجابة HTTP `ServerResponse`)، و**`Duplex`** الذي يجمع قراءة وكتابة مستقلتين (مثل مقبس TCP `net.Socket`)، و**`Transform`** وهو تدفق `Duplex` يحوّل البيانات المارة عبره (مثل `zlib.createGzip` أو `crypto.createCipheriv`). لكل تدفق مخزن داخلي ذو عتبة تُسمّى **`highWaterMark`** (افتراضيًا 16 كيلوبايت في Node.js لمعظم التدفقات الثنائية و64 كيلوبايت لتدفقات الملفات).",
      "المشكلة الهندسية الدقيقة في التدفقات هي **الضغط العكسي (Backpressure)**: عندما يقرأ المصدر البيانات بسرعة 500 ميغابايت/ثانية بينما لا يستطيع القرص أو اتصال العميل البطيء استقبال سوى 5 ميغابايت/ثانية، فإن تجاهل إشارة الازدحام سيراكم مئات الميغابايت داخل الذاكرة حتى ينهار الخادم. يعالج Node.js ذلك عبر بروتوكول واضح: عندما يمتلئ المخزن الداخلي للتدفق الكاتب ليبلغ `highWaterMark`، تعيد الدالة `writable.write(chunk)` القيمة **`false`**؛ وعلى المنتج التوقف مؤقتًا عن الإرسال حتى يُطلق المستهلك حدث **`'drain'`** معلنًا أن المخزن أُفرغ وجاهز لاستقبال المزيد.",
      "لأن إدارة الضغط العكسي والأخطاء وإغلاق الموارد يدويًا عرضة للأخطاء الدقيقة — ولأن الدالة القديمة `readable.pipe(writable)` **لا تُمرّر الأخطاء ولا تدمّر التدفقات الباقية تلقائيًا عند تعطل أحدها** (ما يسبب تسرب واصفات الملفات والذاكرة) — فإن المعيار الذهبي في Node.js 22 هو **`pipeline()` من `node:stream/promises`**. تدير `pipeline` الضغط العكسي تلقائيًا، وتجمع الأخطاء من أي مرحلة في خط التدفق داخل `Promise` واحد قابل للالتقاط بـ `try/catch`، وتدمّر وتنظّف جميع التدفقات فور حدوث خطأ أو إلغاء عبر `AbortSignal`. ولحماية الخادم أمنيًا من حمولات غير محدودة أو قنابل فك الضغط (Gzip Bombs)، نُدرج دائمًا تدفق `Transform` يفرض **حدًا أقصى صارمًا للبايتات** داخل `pipeline`.",
    ],
    explanationEn: [
      "Suppose your server needs to compress a **2 GB** log archive for download or parse millions of CSV rows. Calling `await fs.readFile()` loads the entire 2 GB payload into RAM before processing a single byte; ten concurrent requests instantly trigger a V8 out-of-memory crash (`FATAL ERROR: Reached heap limit`). **Streams** solve this at the architectural root by processing data **chunk by chunk** in bounded **O(1) constant memory** regardless of total payload size while simultaneously lowering time-to-first-byte (TTFB).",
      "Node.js defines four core stream abstractions: **`Readable`** sources (`fs.createReadStream`, HTTP `IncomingMessage`), **`Writable`** sinks (`fs.createWriteStream`, HTTP `ServerResponse`), **`Duplex`** bidirectional channels (`net.Socket`), and **`Transform`** streams that mutate passing chunks (`zlib.createGzip`, `crypto.createCipheriv`). Every stream maintains an internal buffer governed by its **`highWaterMark`** threshold (16 KiB default for generic binary streams, 64 KiB for `fs.createReadStream`, or 16 objects in `objectMode`).",
      "The critical systems challenge in streaming is **backpressure**: when a fast producer reads at 500 MB/s while a slow network socket or disk sink drains at 5 MB/s, ignoring congestion buffers hundreds of megabytes in RAM until the process crashes. Node.js coordinates flow control cleanly: once a `Writable`'s internal buffer reaches `highWaterMark`, `writable.write(chunk)` returns **`false`**, signaling the producer to pause until the sink emits the **`'drain'`** event.",
      "Because manual backpressure and error teardown are notoriously error-prone—and legacy `source.pipe(dest)` **does not forward errors or automatically destroy sibling streams on failure**, leaking file descriptors and sockets—the Node.js 22 gold standard is **`pipeline()` from `node:stream/promises`**. `pipeline()` manages backpressure end-to-end, rejects a single Promise if any stage fails, tears down and destroys every stream in the chain cleanly, and integrates natively with `AbortSignal`. From a security standpoint, always insert a strict **byte-limit `Transform` guard** inside `pipeline()` whenever ingesting untrusted uploads or decompressing streams to prevent memory-exhaustion and gzip-bomb DoS.",
    ],
    sections: [
      {
        title: {
          ar: "أنواع التدفقات الأربعة والمعالجة ببصمة ذاكرة ثابتة عبر `for await...of`",
          en: "The four stream types and constant-memory processing via `for await...of`",
        },
        paragraphs: {
          ar: [
            "يدعم كل تدفق `Readable` في Node.js 22 بروتوكول المكرر غير المتزامن (`Symbol.asyncIterator`)، ما يتيح قراءته بحلقة `for await (const chunk of readable)` النظيفة التي تحترم الضغط العكسي وتغلق التدفق تلقائيًا عند الخروج المبكر (`break` أو رمي استثناء).",
            "كما يمكن إنشاء تدفق `Readable` بسهولة من أي دالة مولّدة غير متزامنة عبر `Readable.from(asyncGenerator())`، وهو نمط مثالي لربط استعلامات قواعد البيانات المقسّمة إلى صفحات مباشرةً داخل خط تدفق دون تجميع النتائج كلها في مصفوفة واحدة بالذاكرة.",
          ],
          en: [
            "Every `Readable` stream in Node.js 22 implements `Symbol.asyncIterator`, letting you consume chunks cleanly with `for await (const chunk of readable)` while automatically respecting backpressure and destroying the stream on early `break` or thrown exceptions.",
            "Conversely, `Readable.from(asyncGenerator())` turns any async generator into a standards-compliant `Readable` stream—ideal for streaming paginated database rows directly into a serializer or HTTP response without ever materializing the full result set in memory.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// تدفق مجموعة NDJSON مولّدة بذاكرة O(1) بـReadable.from
import { Readable } from "node:stream";

async function* generateAuditLines(count: number): AsyncGenerator<string> {
  for (let i = 1; i <= count; i++) {
    yield JSON.stringify({ seq: i, event: "lesson.viewed" }) + "\\n";
  }
}

const source = Readable.from(generateAuditLines(5));

let lineCount = 0;
let totalBytes = 0;
for await (const chunk of source) {
  const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk), "utf8");
  lineCount += 1;
  totalBytes += buf.byteLength;
}

console.log({ lineCount, totalBytes });`,
          explanation: {
            ar: "يولّد `Readable.from` سطرًا واحدًا في كل مرة ويحسب الإحصائيات أثناء المرور دون تخزين جميع الأسطر في الذاكرة، فتبقى الذاكرة ثابتة حتى لو كان `count` يساوي 10 ملايين.",
            en: "`Readable.from` yields one NDJSON line at a time and aggregates metrics on the fly, maintaining O(1) heap usage even if `count` scales to 10 million rows.",
          },
          expectedOutput: "{ lineCount: 5, totalBytes: 165 }",
        },
        table: {
          title: {
            ar: "تصنيف التدفقات الأساسية في Node.js 22 وحالات استخدامها",
            en: "Node.js 22 core stream classes and typical use cases",
          },
          headers: {
            ar: ["النوع", "الاتجاه", "أمثلة قياسية في Node.js"],
            en: ["Stream class", "Data flow", "Standard Node.js examples"],
          },
          rows: [
            {
              cellsAr: [
                "`Readable`",
                "إنتاج بيانات للقراءة فقط",
                "`fs.createReadStream`، طلب HTTP الوارد (`req`)، `process.stdin`",
              ],
              cellsEn: [
                "`Readable`",
                "Produces data to be consumed",
                "`fs.createReadStream`, HTTP `IncomingMessage`, `process.stdin`",
              ],
            },
            {
              cellsAr: [
                "`Writable`",
                "استقبال بيانات للكتابة فقط",
                "`fs.createWriteStream`، استجابة HTTP (`res`)، `process.stdout`",
              ],
              cellsEn: [
                "`Writable`",
                "Consumes written data",
                "`fs.createWriteStream`, HTTP `ServerResponse`, `process.stdout`",
              ],
            },
            {
              cellsAr: [
                "`Duplex`",
                "قراءة وكتابة مستقلتان في آنٍ واحد",
                "مقابس TCP (`net.Socket`) واتصالات TLS (`tls.TLSSocket`)",
              ],
              cellsEn: [
                "`Duplex`",
                "Independent readable and writable sides",
                "TCP sockets (`net.Socket`), TLS sockets (`tls.TLSSocket`)",
              ],
            },
            {
              cellsAr: [
                "`Transform`",
                "يقرأ مدخلًا ويحوّله إلى مخرج متدفق",
                "`zlib.createGzip`، `crypto.createCipheriv`، محوّلات JSON/CSV",
              ],
              cellsEn: [
                "`Transform`",
                "Computes output chunks from input chunks",
                "`zlib.createGzip`, `crypto.createCipheriv`, CSV/NDJSON parsers",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "آلية الضغط العكسي (Backpressure): `highWaterMark` و`.write()` وحدث `'drain'`",
          en: "Backpressure mechanics: `highWaterMark`, `.write()`, and `'drain'`",
        },
        paragraphs: {
          ar: [
            "إذا كتبت حلقة `for` ضخمة تستدعي `writable.write(chunk)` دون فحص القيمة المرجَعة، فستُراكم Node.js جميع القطع في طابور المخزن الداخلي في الذاكرة العشوائية، مما يسبّب ارتفاعًا حادًا في استخدام الذاكرة وتباطؤ جامع القمامة (GC Thrashing) ثم انهيار العملية.",
            "لالتزام بروتوكول الضغط العكسي يدويًا عند الكتابة في تدفق `Writable`: افحص دائمًا ناتج `const canContinue = writable.write(chunk)`. إذا أعاد `false`، فتوقّف مؤقتًا وانتظر حدث `'drain'` عبر `await once(writable, \"drain\")` من `node:events` قبل كتابة القطعة التالية. وبذلك يتوازن معدل الإنتاج تلقائيًا مع سرعة المستهلك الفعلية.",
          ],
          en: [
            "Calling `writable.write(chunk)` inside a tight loop without inspecting its boolean return value forces Node.js to queue every chunk in RAM, causing runaway memory growth, garbage-collector thrashing, and eventual OOM crashes.",
            "To honor backpressure explicitly when writing to a `Writable` sink, inspect `const ok = writable.write(chunk)`. Whenever `ok` is `false`, pause production and `await once(writable, \"drain\")` (from `node:events`) before pushing the next chunk. This throttles the producer automatically to the sink's true throughput.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// احترام ضغط خلفي يدويًا بـ.write() وonce(stream, "drain")
import { once } from "node:events";
import { Writable } from "node:stream";

// حاكِ مصرفًا بطيئًا بـhighWaterMark صغير 32 بايت
const slowSink = new Writable({
  highWaterMark: 32,
  write(chunk: Buffer, _encoding, callback) {
    setTimeout(() => {
      // تظاهر كتابة لشبكة أو قرص بطيء تأخذ 5ms لكل قطعة
      callback();
    }, 5);
  },
});

let drainPauses = 0;

for (let i = 0; i < 10; i++) {
  const payload = Buffer.from(\`record-\${i.toString().padStart(2, "0")}-payload-data\\n\`);
  const canContinue = slowSink.write(payload);
  if (!canContinue) {
    drainPauses += 1;
    await once(slowSink, "drain");
  }
}

slowSink.end();
await once(slowSink, "finish");
console.log("Completed cleanly with backpressure pauses:", drainPauses);`,
          explanation: {
            ar: "عندما يتجاوز المخزن الداخلي عتبة `highWaterMark` البالغة 32 بايت، تعيد `.write()` القيمة `false` فينتظر المنتج حدث `'drain'` قبل المتابعة، محافظًا على استهلاك ذاكرة ضئيل ومستقر.",
            en: "Whenever the 32-byte `highWaterMark` fills up, `.write()` returns `false` and the loop awaits `'drain'`, keeping memory flat regardless of sink speed.",
          },
          expectedOutput:
            "Completed cleanly with backpressure pauses: 5",
        },
      },
      {
        title: {
          ar: "بناء خطوط المعالجة الموثوقة عبر `pipeline()` من `node:stream/promises`",
          en: "Resilient stream composition with `node:stream/promises` `pipeline()`",
        },
        paragraphs: {
          ar: [
            "في شيفرات Node.js القديمة كان يُستخدم التسلسل `src.pipe(gzip).pipe(dest)`. لكن `.pipe()` يعاني من عيبين خطيرين في الإنتاج: أولًا **لا يمرّر الأخطاء** بين المراحل (فإذا فشل `src` بـ `ENOENT` فلن يُغلق `dest` تلقائيًا وقد ينهار التطبيق بخطأ غير مُلتقَط)، وثانيًا **لا يدمّر التدفقات الباقية** عند إلغاء العميل للطلب، ما يسرّب واصفات الملفات والمقابس.",
            "تحل دالة **`await pipeline(source, ...transforms, destination, { signal })`** من `node:stream/promises` هاتين المشكلتين جذريًا: فهي تربط الضغط العكسي بين كل المراحل، وتلتقط أي خطأ من أي مرحلة في `Promise` واحد، وتستدعي `.destroy()` تلقائيًا على جميع التدفقات عند الفشل أو عند إطلاق `AbortSignal`، مما يضمن صفر تسرب للموارد.",
          ],
          en: [
            "Legacy Node.js code chained streams with `src.pipe(gzip).pipe(dest)`. In production, `.pipe()` has two severe flaws: it **does not forward errors** down the chain (leaving downstream file handles dangling if an upstream stage fails), and it **does not automatically destroy sibling streams** when a client disconnects, leaking file descriptors and sockets.",
            "**`await pipeline(source, ...transforms, destination, { signal })`** from `node:stream/promises` eliminates both defects: it manages backpressure across every stage, propagates any error from any stream into a single rejected Promise, and automatically destroys every stream in the pipeline on error or `AbortSignal` cancellation.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// خط ضغط درجة إنتاج بتنظيف تلقائي ومهلة
import { createReadStream, createWriteStream } from "node:fs";
import { mkdtemp, rm, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pipeline } from "node:stream/promises";
import { createGzip } from "node:zlib";

const dir = await mkdtemp(join(tmpdir(), "sanad-pipe-"));
try {
  const inputFile = join(dir, "audit.log");
  const gzipFile = join(dir, "audit.log.gz");

  await writeFile(inputFile, "INFO request processed cleanly\\n".repeat(1000), "utf8");

  await pipeline(
    createReadStream(inputFile),
    createGzip({ level: 6 }),
    createWriteStream(gzipFile),
    { signal: AbortSignal.timeout(5_000) },
  );

  const [inStat, outStat] = await Promise.all([stat(inputFile), stat(gzipFile)]);
  console.log({ originalBytes: inStat.size, compressedBytes: outStat.size });
} finally {
  await rm(dir, { recursive: true, force: true });
}`,
          explanation: {
            ar: "يضغط المثال ملفًا باستخدام `pipeline()` مع مهلة أمان عبر `AbortSignal.timeout(5_000)`؛ وإذا فشل أي تدفق أو انتهت المهلة، تُدمَّر جميع واصفات الملفات وتُغلق تلقائيًا.",
            en: "Streams a file through gzip compression using `pipeline()` and `AbortSignal.timeout(5_000)`, ensuring automatic descriptor teardown on failure or timeout.",
          },
          expectedOutput:
            "{ originalBytes: 31000, compressedBytes: 120 }",
        },
      },
      {
        title: {
          ar: "الأمان ضد استنزاف الذاكرة وقنابل فك الضغط بفرض حد أقصى للبايتات",
          en: "Preventing memory-exhaustion and decompression-bomb DoS with byte limits",
        },
        paragraphs: {
          ar: [
            "حتى عند استخدام التدفقات، يظل استقبال بيانات غير موثوقة (مثل رفع ملف من مستخدم أو فك ضغط جسم طلب `Content-Encoding: gzip`) عرضةً لهجمات **استنزاف الموارد (Resource Exhaustion DoS)**. في هجوم **قنبلة فك الضغط (Decompression / Gzip Bomb)**، يمكن لملف مضغوط بحجم 100 كيلوبايت فقط أن يتمدد بعد فك ضغطه إلى أكثر من 10 غيغابايت، ما يملأ القرص أو الذاكرة خلال ثوانٍ حتى لو كان فحص `Content-Length` الأولي صغيرًا!",
            "الحل الدفاعي المعياري هو إدراج تدفق `Transform` خفيف مثل **`createMaxBytesGuard(maxBytes)`** **بعد مرحلة فك الضغط** داخل `pipeline()`، مع إقرانه بـ `AbortSignal.timeout()`. بمجرد تجاوز عدد البايتات التراكمي للحد الأقصى المسموح، يستدعي الحارس `callback(new PayloadTooLargeError())` فتُوقف `pipeline()` فك الضغط والقراءة فورًا وتدمّر جميع التدفقات في جزء من الملّي ثانية.",
          ],
          en: [
            "Even with streaming I/O, ingesting untrusted uploads or decompressing `Content-Encoding: gzip` request bodies remains vulnerable to **resource-exhaustion DoS**. In a **decompression bomb (gzip bomb)**, a tiny 100 KB compressed payload can inflate into 10+ GB of uncompressed bytes—bypassing naive `Content-Length` checks and exhausting disk or memory in seconds.",
            "The canonical defense is inserting a lightweight **`Transform` byte-limit guard** **downstream of decompression** inside `pipeline()`, paired with `AbortSignal.timeout()`. The instant cumulative output exceeds `maxBytes`, the guard fails the callback, causing `pipeline()` to abort decompression and destroy every stream immediately.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// فرض حدود بايت قصوى صارمة داخل pipeline() لهزيمة DoS وقنابل gzip
import { Readable, Transform, Writable } from "node:stream";
import { pipeline } from "node:stream/promises";

export class MaxBytesExceededError extends Error {
  readonly code = "ERR_MAX_BYTES_EXCEEDED";
  constructor(limit: number) {
    super(\`Stream exceeded maximum allowed size of \${limit} bytes\`);
    this.name = "MaxBytesExceededError";
  }
}

export function createMaxBytesGuard(maxBytes: number): Transform {
  if (!Number.isInteger(maxBytes) || maxBytes <= 0) {
    throw new RangeError("maxBytes must be a positive integer");
  }
  let seenBytes = 0;

  return new Transform({
    transform(chunk: Buffer | string, encoding, callback) {
      const byteLen = Buffer.isBuffer(chunk)
        ? chunk.byteLength
        : Buffer.byteLength(chunk, encoding);
      seenBytes += byteLen;

      if (seenBytes > maxBytes) {
        callback(new MaxBytesExceededError(maxBytes));
        return;
      }
      callback(null, chunk);
    },
  });
}

// اعرض إجهاضًا فوريًا عند تجاوز تدفق ضخم 64 بايت
const oversizedSource = Readable.from([
  Buffer.alloc(40, 0x61),
  Buffer.alloc(40, 0x62),
]);
const discardSink = new Writable({
  write(_chunk, _enc, cb) {
    cb();
  },
});

try {
  await pipeline(oversizedSource, createMaxBytesGuard(64), discardSink);
} catch (err) {
  console.log("Guarded pipeline aborted:", (err as Error).message);
}`,
          explanation: {
            ar: "يحسب `createMaxBytesGuard` مجموع البايتات التراكمي لكل قطعة تمر عبره؛ وفور تجاوز 64 بايت يرمي `MaxBytesExceededError` فتُنهي `pipeline()` المصدر والوجهة معًا تلقائيًا.",
            en: "`createMaxBytesGuard` tracks cumulative bytes chunk-by-chunk; the instant traffic exceeds 64 bytes, it fails the transform and `pipeline()` immediately tears down both source and sink.",
          },
          expectedOutput:
            "Guarded pipeline aborted: Stream exceeded maximum allowed size of 64 bytes",
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة أمنية: فرض حدود البايتات والمهل الزمنية لمنع استنزاف الذاكرة وقنابل الضغط",
            en: "Security rule: Enforcing stream byte limits and timeouts against memory-exhaustion DoS",
          },
          body: {
            ar: "لا تجمع أبدًا تدفقًا غير موثوق داخل مصفوفة `chunks.push(chunk)` ثم `Buffer.concat(chunks)` دون حد أقصى صارم للبايتات، ولا تثق بترويسة `Content-Length` وحدها عند وجود ضغط `gzip`/`brotli`. ضع دائمًا تدفق حد أقصى للبايتات بعد مرحلة فك الضغط داخل `pipeline()` واربطه بـ `AbortSignal.timeout()` للحماية من هجمات استنزاف الذاكرة والاتصالات البطيئة (Slowloris).",
            en: "Never buffer an untrusted stream into `chunks.push(chunk)` + `Buffer.concat(chunks)` without a hard byte cap, and never trust `Content-Length` alone on compressed (`gzip`/`brotli`) inputs. Always place a byte-limit `Transform` guard after decompression inside `pipeline()` and attach `AbortSignal.timeout()` to defend against OOM crashes, decompression bombs, and Slowloris attacks.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "استخدام `.pipe()` في الخوادم الإنتاجية بدلًا من `stream/promises` `pipeline()`",
          en: "Using legacy `.pipe()` in production servers instead of `stream/promises` `pipeline()`",
        },
        body: {
          ar: "عند حدوث خطأ في أي مرحلة من سلسلة `a.pipe(b).pipe(c)`، لا ينتشر الخطأ إلى بقية التدفقات ولا تُغلق ملفات القرص المفتوحة، ما يؤدي لتسرب واصفات الملفات (`EMFILE`) أو تعليق الطلبات. اعتمد `await pipeline(...)` دائمًا.",
          en: "When any stream in `a.pipe(b).pipe(c)` errors or closes early, `.pipe()` neither forwards errors nor destroys sibling streams, causing descriptor leaks (`EMFILE`) and hung requests. Always use `await pipeline(...)`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تجاهل الضغط العكسي عند استخدام مستمع `'data'` مع `.write()`",
          en: "Ignoring backpressure when forwarding `'data'` events directly into `.write()`",
        },
        body: {
          ar: "كتابة `readable.on('data', (chunk) => writable.write(chunk))` دون إيقاف المصدر (`readable.pause()`) عند إرجاع `false` وانتظار `'drain'` تبطل ميزة التدفقات وتراكم البيانات كلها في الذاكرة عند بطء الوجهة.",
          en: "Wiring `readable.on('data', (chunk) => writable.write(chunk))` without pausing on `false` and resuming on `'drain'` defeats streaming and buffers gigabytes in RAM whenever the destination slows down.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: خط معالجة NDJSON متدفق لتصفية السجلات ببصمة ذاكرة ثابتة",
          en: "Exercise 1: Building a streaming NDJSON filter with `Transform` and `pipeline()`",
        },
        prompt: {
          ar: "اكتب تدفق `Transform` باسم `createErrorLogFilter()` يستقبل نصًا مقسّمًا إلى قطع عشوائية (حيث قد ينقسم السطر الواحد عبر قطعتين!)، ويعيد تجميع الأسطر الكاملة فقط ثم يمرّر الأسطر التي تحتوي على مستوى `\"ERROR\"` إلى المرحلة التالية، واختبره داخل `pipeline()` من `node:stream/promises`.",
          en: "Write a `Transform` stream `createErrorLogFilter()` that accepts arbitrarily chunked UTF-8 log data (where a single line may span two chunks), reassembles complete lines using `StringDecoder` and a remainder buffer, forwards only lines whose JSON `level` equals `\"ERROR\"`, and runs inside `pipeline()`.",
        },
        requirements: {
          ar: [
            "تعامل مع انقسام السطر الواحد عبر قطعتين باستخدام متغير `remainder` ودالة `flush()` لمعالجة السطر الأخير.",
            "استخدم `StringDecoder(\"utf8\")` لمنع تلف المحارف متعددة البايتات.",
            "ارفض الأسطر التي تتجاوز 16 كيلوبايت لمنع استنزاف الذاكرة بسطر واحد خبيث بلا محرف `\\n`.",
          ],
          en: [
            "Handle lines split across arbitrary chunks using a `remainder` string and a `flush()` hook for the trailing line.",
            "Use `StringDecoder(\"utf8\")` so multi-byte characters split across chunks decode cleanly.",
            "Reject any single line exceeding 16 KiB to prevent memory exhaustion from an unbounded line lacking `\\n`.",
          ],
        },
        hint: {
          ar: "في `transform()` أضف النص المفكوك إلى `remainder` ثم قسّم بـ `split(\"\\n\")`، واحتفظ بآخر عنصر غير مكتمل عبر `lines.pop() ?? \"\"` مع فحص حجم `remainder`.",
          en: "Append decoded text to `remainder`, split on `\"\\n\"`, pop the trailing incomplete segment back into `remainder`, and check `Buffer.byteLength(remainder, \"utf8\")` against the 16 KiB limit.",
        },
        solution: {
          language: "typescript",
          code: `import { Readable, Transform, Writable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { StringDecoder } from "node:string_decoder";

const MAX_LINE_BYTES = 16 * 1024;

export function createErrorLogFilter(): Transform {
  const decoder = new StringDecoder("utf8");
  let remainder = "";

  function processLine(line: string, push: (chunk: string) => void): void {
    const trimmed = line.trim();
    if (!trimmed) {
      return;
    }
    const record = JSON.parse(trimmed) as { level?: string };
    if (record.level === "ERROR") {
      push(trimmed + "\\n");
    }
  }

  return new Transform({
    transform(chunk: Buffer, _encoding, callback) {
      try {
        remainder += decoder.write(chunk);
        const lines = remainder.split("\\n");
        remainder = lines.pop() ?? "";

        if (Buffer.byteLength(remainder, "utf8") > MAX_LINE_BYTES) {
          callback(new Error("Single log line exceeded 16 KiB safety limit"));
          return;
        }

        for (const line of lines) {
          processLine(line, (out) => this.push(out));
        }
        callback();
      } catch (err) {
        callback(err as Error);
      }
    },
    flush(callback) {
      try {
        const tail = remainder + decoder.end();
        processLine(tail, (out) => this.push(out));
        callback();
      } catch (err) {
        callback(err as Error);
      }
    },
  });
}

// اختبر سطر JSON مقسومًا قصدًا عبر قطعتين
const chunks = [
  Buffer.from('{"level":"INFO","msg":"ok"}\\n{"level":"ERR'),
  Buffer.from('OR","msg":"db timeout"}\\n{"level":"ERROR","msg":"disk full"}'),
];

const matched: string[] = [];
await pipeline(
  Readable.from(chunks),
  createErrorLogFilter(),
  new Writable({
    write(chunk: Buffer, _enc, cb) {
      matched.push(chunk.toString("utf8").trim());
      cb();
    },
  }),
);
console.log("Filtered errors:", matched);`,
          explanation: {
            ar: "يعالج المحوّل السطر المنقسم بين القطعتين بنجاح، ويصفي سجلات `ERROR` فقط في ذاكرة ثابتة، كما يحمي الذاكرة من سطر واحد ضخم دون محرف سطر جديد.",
            en: "Cleanly reassembles the split JSON line, filters only `ERROR` records in constant memory, and guards against unbounded lines lacking newlines.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: قارئ جسم طلب آمن محكوم بحد أقصى للبايتات ومهلة إلغاء",
          en: "Exercise 2: Implementing a bounded, timeout-protected stream-to-Buffer reader",
        },
        prompt: {
          ar: "اكتب دالة `readStreamBounded(readable: Readable, maxBytes: number, timeoutMs: number): Promise<Buffer>` تجمع بايتات تدفق `Readable` (مثل جسم طلب HTTP JSON) بأمان بحيث ترفض فورًا إذا تجاوز الحجم `maxBytes` أو انتهت المهلة `timeoutMs`، وتدمّر التدفق تلقائيًا عند الرفض.",
          en: "Write `readStreamBounded(readable: Readable, maxBytes: number, timeoutMs: number): Promise<Buffer>` that safely collects a `Readable` stream (such as a JSON HTTP request body) into a `Buffer`, immediately aborting and destroying the stream if bytes exceed `maxBytes` or elapsed time exceeds `timeoutMs`.",
        },
        requirements: {
          ar: [
            "استخدم `pipeline()` مع `AbortSignal.timeout(timeoutMs)`.",
            "تحقق من مجموع البايتات لكل قطعة قبل إضافتها للمصفوفة.",
            "لا تقبل `maxBytes <= 0` أو `timeoutMs <= 0`.",
          ],
          en: [
            "Use `pipeline()` together with `AbortSignal.timeout(timeoutMs)`.",
            "Check cumulative byte count before pushing each chunk into the array.",
            "Validate that both `maxBytes` and `timeoutMs` are positive integers.",
          ],
        },
        hint: {
          ar: "مرّر تدفق `Writable` مخصصًا إلى `pipeline(readable, collector, { signal: AbortSignal.timeout(timeoutMs) })` يجمع القطع ويتحقق من `total + buf.byteLength > maxBytes`.",
          en: "Pass a custom collecting `Writable` into `pipeline(readable, collector, { signal: AbortSignal.timeout(timeoutMs) })` that rejects inside `write()` if `total + buf.byteLength > maxBytes`.",
        },
        solution: {
          language: "typescript",
          code: `import { Readable, Writable } from "node:stream";
import { pipeline } from "node:stream/promises";

export async function readStreamBounded(
  source: Readable,
  maxBytes: number,
  timeoutMs = 5_000,
): Promise<Buffer> {
  if (!Number.isInteger(maxBytes) || maxBytes <= 0) {
    throw new RangeError("maxBytes must be a positive integer");
  }
  if (!Number.isInteger(timeoutMs) || timeoutMs <= 0) {
    throw new RangeError("timeoutMs must be a positive integer");
  }

  const chunks: Buffer[] = [];
  let totalBytes = 0;

  const collector = new Writable({
    write(chunk: Buffer | string, encoding, callback) {
      const buf = Buffer.isBuffer(chunk)
        ? chunk
        : Buffer.from(chunk, encoding);
      totalBytes += buf.byteLength;

      if (totalBytes > maxBytes) {
        callback(new Error(\`Payload exceeded limit of \${maxBytes} bytes\`));
        return;
      }

      chunks.push(buf);
      callback();
    },
  });

  await pipeline(source, collector, {
    signal: AbortSignal.timeout(timeoutMs),
  });

  return Buffer.concat(chunks, totalBytes);
}

const body = await readStreamBounded(
  Readable.from([Buffer.from('{"course":"nodejs"}', "utf8")]),
  1024,
  2_000,
);
console.log("Safe bounded body:", body.toString("utf8"));`,
          explanation: {
            ar: "تمرير `totalBytes` إلى `Buffer.concat(chunks, totalBytes)` يتفادى حساب الطول مرة ثانية، وتضمن `pipeline()` مع `AbortSignal.timeout()` تدمير التدفق فور تجاوز الحجم أو المهلة.",
            en: "Passing `totalBytes` to `Buffer.concat(chunks, totalBytes)` avoids a second pass, while `pipeline()` + `AbortSignal.timeout()` guarantees prompt stream destruction on overflow or timeout.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تتيح التدفقات (`Readable`، `Writable`، `Duplex`، `Transform`) معالجة ملفات وطلبات بحجم غيغابايت ببصمة ذاكرة ثابتة `O(1)` وزمن استجابة أول بايت أقل.",
      "الضغط العكسي (Backpressure) يوازن سرعة المنتج والمستهلك: عند إرجاع `.write()` للقيمة `false` يجب التوقف حتى يُطلق حدث `'drain'`.",
      "استخدم دائمًا `await pipeline(...)` من `node:stream/promises` بدلًا من `.pipe()` لضمان التنظيف التلقائي وانتشار الأخطاء ومنع تسرب واصفات الملفات.",
      "تدعم تدفقات `Readable` الحلقة `for await...of` وتُنشأ بسهولة من المولّدات غير المتزامنة عبر `Readable.from()`.",
      "أضف دائمًا تدفق حد أقصى للبايتات (بعد فك الضغط) مع `AbortSignal.timeout()` داخل `pipeline()` لصد هجمات استنزاف الذاكرة وقنابل الضغط.",
    ],
    takeawaysEn: [
      "Streams (`Readable`, `Writable`, `Duplex`, `Transform`) process multi-gigabyte payloads in O(1) constant memory with lower time-to-first-byte.",
      "Backpressure throttles fast producers to match slow consumers: when `.write()` returns `false`, pause until the `'drain'` event fires.",
      "Always prefer `await pipeline(...)` from `node:stream/promises` over `.pipe()` for automatic stream cleanup, error propagation, and zero descriptor leaks.",
      "`Readable` streams support `for await...of` natively and compose cleanly from async generators via `Readable.from()`.",
      "Always place a byte-limit guard (downstream of decompression) plus `AbortSignal.timeout()` inside `pipeline()` to defeat OOM and decompression-bomb DoS.",
    ],
    glossary: [
      {
        term: "Backpressure",
        definition: {
          ar: "آلية تنظيم التدفق التي يُشير بها المستهلك البطيء للمنتج السريع بالتوقف مؤقتًا حتى يُفرغ مخزنه الداخلي لمنع تضخم الذاكرة.",
          en: "The flow-control mechanism by which a slower consumer signals a faster producer to pause until its internal buffer drains, preventing unbounded RAM growth.",
        },
      },
      {
        term: "highWaterMark",
        definition: {
          ar: "العتبة الاسترشادية لحجم المخزن الداخلي في التدفق (بالبايتات أو عدد الكائنات) التي يبدأ عند بلوغها تطبيق الضغط العكسي.",
          en: "The advisory internal buffer threshold (in bytes or object count) at which a stream begins signaling backpressure.",
        },
      },
      {
        term: "stream/promises pipeline()",
        definition: {
          ar: "الدالة القياسية لربط سلسلة تدفقات وإرجاع `Promise` مع إدارة تلقائية للضغط العكسي وتمرير الأخطاء وتدمير جميع التدفقات عند الفشل.",
          en: "The standard Promise-based stream composer that manages backpressure, forwards errors, and destroys all streams automatically on failure or abort.",
        },
      },
      {
        term: "Transform Stream",
        definition: {
          ar: "تدفق `Duplex` خاص يحوّل كل قطعة بيانات تمر عبره إلى مخرجات جديدة (مثل الضغط والتشفير والتصفية والتحقق من الحدود).",
          en: "A specialized `Duplex` stream whose output chunks are computed from its input chunks (such as compression, encryption, filtering, or byte limiting).",
        },
      },
      {
        term: "Decompression Bomb (Gzip Bomb)",
        definition: {
          ar: "حمولة مضغوطة صغيرة الحجم تتمدد عند فك ضغطها إلى غيغابايت من البيانات لاستنزاف الذاكرة أو القرص وإسقاط الخادم.",
          en: "A tiny compressed payload crafted to expand into gigabytes upon decompression, exhausting server RAM or disk space.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// Node.js 22 LTS — خط gzip وgunzip ذاكرة ثابتة بحارس حد بايت
import { Readable, Transform, Writable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { createGunzip, createGzip } from "node:zlib";

function createByteLimiter(maxBytes: number): Transform {
  let total = 0;
  return new Transform({
    transform(chunk: Buffer, _enc, callback) {
      total += chunk.byteLength;
      if (total > maxBytes) {
        callback(new Error(\`Decompressed output exceeded \${maxBytes} bytes\`));
        return;
      }
      callback(null, chunk);
    },
  });
}

async function* logLines(): AsyncGenerator<Buffer> {
  for (let i = 1; i <= 20; i++) {
    yield Buffer.from(\`{"id":\${i},"status":"ok"}\\n\`, "utf8");
  }
}

let outputBytes = 0;
const counterSink = new Writable({
  write(chunk: Buffer, _enc, cb) {
    outputBytes += chunk.byteLength;
    cb();
  },
});

// رحلة ضغط -> فك -> فرض سقف بايت بعد فك
await pipeline(
  Readable.from(logLines()),
  createGzip(),
  createGunzip(),
  createByteLimiter(1024),
  counterSink,
  { signal: AbortSignal.timeout(3_000) },
);

console.log("Streamed safely within byte cap. Total output bytes:", outputBytes);`,
    quiz: [
      {
        questionAr:
          "ماذا يعني إرجاع الدالة `writable.write(chunk)` للقيمة المنطقية `false` في Node.js؟",
        questionEn:
          "What does it mean when `writable.write(chunk)` returns `false` in Node.js?",
        optionsAr: [
          "أن القطعة رُفضت وفُقدت نهائيًا ويجب إعادة إرسالها مرة ثانية",
          "أن المخزن الداخلي للتدفق بلغ عتبة `highWaterMark` ويجب التوقف عن الكتابة حتى يُطلق حدث `'drain'`",
          "أن التدفق أُغلق بنجاح ولم يعد يقبل أي بيانات أخرى أبدًا",
          "أن البيانات المكتوبة ليست بترميز UTF-8 صالح",
        ],
        optionsEn: [
          "The chunk was dropped and must be re-sent immediately",
          "The stream's internal buffer reached `highWaterMark`, so the producer should pause writing until `'drain'` is emitted",
          "The stream has permanently closed and will accept no further writes",
          "The chunk contained invalid UTF-8 bytes",
        ],
        answer: 1,
        explanationAr:
          "تقبل `.write(chunk)` القطعة في المخزن الداخلي، لكن إرجاع `false` هو إشارة الضغط العكسي التي تطلب من المنتج الانتظار حتى حدث `'drain'` لمنع تضخم الذاكرة.",
        explanationEn:
          "`.write(chunk)` still buffers the chunk, but returning `false` is the backpressure signal instructing the producer to pause until `'drain'` fires.",
      },
      {
        questionAr:
          "ما الميزة الهندسية الحاسمة لاستخدام `await pipeline(src, tr, dest)` من `node:stream/promises` مقارنةً بـ `src.pipe(tr).pipe(dest)`؟",
        questionEn:
          "What is the decisive engineering advantage of `await pipeline(src, tr, dest)` from `node:stream/promises` over `src.pipe(tr).pipe(dest)`?",
        optionsAr: [
          "`pipeline()` تحمّل الملف كاملًا في الذاكرة أولًا لتسريع القراءة",
          "`pipeline()` تنشر الأخطاء من أي مرحلة داخل Promise واحد وتدمّر وتنظّف جميع التدفقات تلقائيًا عند الفشل أو الإلغاء، مما يمنع تسرب الموارد",
          "`.pipe()` لا تدعم تدفقات `Transform` أصلًا",
          "`pipeline()` تعمل فقط مع الملفات النصية ولا تدعم البيانات الثنائية",
        ],
        optionsEn: [
          "`pipeline()` loads the entire file into RAM first for faster reads",
          "`pipeline()` propagates errors from any stage into a single Promise and automatically destroys all streams on failure or abort, preventing resource leaks",
          "`.pipe()` cannot connect `Transform` streams at all",
          "`pipeline()` only works with text files and does not support binary buffers",
        ],
        answer: 1,
        explanationAr:
          "عكس `.pipe()` التي تترك التدفقات الباقية مفتوحة عند حدوث خطأ في إحدى المراحل، تدير `pipeline()` الأخطاء والتدمير التلقائي والضغط العكسي والإلغاء بـ `AbortSignal` بنظافة تامة.",
        explanationEn:
          "Unlike `.pipe()`, which neither forwards errors nor destroys sibling streams on failure, `pipeline()` handles error propagation, automatic teardown, backpressure, and `AbortSignal` cancellation.",
      },
      {
        questionAr:
          "في خط تدفق يفك ضغط جسم طلب HTTP مضغوط بـ `gzip`، أين يجب وضع تدفق حارس الحد الأقصى للبايتات لمنع هجوم قنبلة فك الضغط (Gzip Bomb)؟",
        questionEn:
          "In a streaming pipeline that decompresses a `gzip`-encoded HTTP request body, where must the maximum-byte guard stream be placed to stop a Gzip Bomb?",
        optionsAr: [
          "الاعتماد على ترويسة `Content-Length` وحدها قبل البدء يكفي تمامًا",
          "وضع حارس البايتات **بعد** مرحلة `createGunzip()` (ويمكن وضع حد آخر قبلها أيضًا) حتى يُحتسب الحجم الحقيقي بعد فك الضغط ويُوقف التدفق فورًا عند تجاوزه",
          "بعد حفظ كامل الملف المفكوك على القرص الصلب",
          "لا حاجة لحد بايتات ما دام الملف يُقرأ بتدفق `Readable`",
        ],
        optionsEn: [
          "Checking the HTTP `Content-Length` header alone before streaming is completely sufficient",
          "Place the byte-limit guard **after** `createGunzip()` (optionally alongside a pre-decompression cap) so expanded output bytes are enforced and aborted immediately",
          "Only after writing the entire decompressed file to disk",
          "No byte limit is needed as long as `Readable` streams are used",
        ],
        answer: 1,
        explanationAr:
          "الملف المضغوط قد يكون 50 كيلوبايت فقط لكنه يتمدد بعد `createGunzip()` إلى غيغابايت؛ لذا يجب قياس وقطع البايتات الخارجة **بعد** فك الضغط مباشرةً داخل `pipeline()`.",
        explanationEn:
          "A 50 KB compressed payload can inflate to gigabytes after `createGunzip()`, so enforcing a strict byte limit downstream of decompression inside `pipeline()` is essential.",
      },
      {
        questionAr:
          "لماذا تنهار عملية Node.js عند استخدام `await fs.readFile()` لخدمة 20 طلبًا متزامنًا لتحميل ملفات حجم كل منها 500 ميغابايت، بينما ينجح `fs.createReadStream()` مع `pipeline()`؟",
        questionEn:
          "Why does a Node.js server crash when serving 20 concurrent 500 MB downloads via `await fs.readFile()`, whereas `fs.createReadStream()` with `pipeline()` succeeds smoothly?",
        optionsAr: [
          "لأن `fs.readFile` لا تدعم قراءة ملفات أكبر من 10 ميغابايت في Node.js",
          "لأن `fs.readFile` تحجز كامل الملف في الذاكرة لكل طلب (نحو 10 غيغابايت إجمالًا)، بينما تعالج التدفقات قطعًا صغيرة ببصمة ذاكرة ثابتة مع ضغط عكسي",
          "لأن `fs.createReadStream` تحذف الملف بعد إرسال كل قطعة",
          "لأن `fs.readFile` تُرسل البيانات بصيغة Base64 تلقائيًا",
        ],
        optionsEn: [
          "Because `fs.readFile` refuses files larger than 10 MB in Node.js",
          "Because `fs.readFile` buffers each full file in RAM (~10 GB total), whereas streams process small chunks in constant memory with backpressure",
          "Because `fs.createReadStream` deletes chunks from disk as it sends them",
          "Because `fs.readFile` automatically Base64-encodes every file",
        ],
        answer: 1,
        explanationAr:
          "تُحمّل `readFile` كامل المحتوى في `Buffer` واحد بالذاكرة لكل طلب متزامن فتستنزف RAM سريعًا، بينما تنقل التدفقات قطعًا صغيرة (~64 كيلوبايت) بذاكرة شبه ثابتة.",
        explanationEn:
          "`readFile` allocates a full-size `Buffer` in RAM per concurrent request, exhausting memory, while streams transfer ~64 KiB chunks in constant memory under backpressure.",
      },
    ],
  },
];
