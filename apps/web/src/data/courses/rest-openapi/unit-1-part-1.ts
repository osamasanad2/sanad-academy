import type { CourseLesson } from "@/data/course-types";

export const restOpenapiUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "rest-http-semantics-foundations",
    titleAr:
      "دلالات `HTTP` وأسلوب `REST` المعماري: القيود التي تصنع واجهة قابلة للتطور",
    titleEn:
      "HTTP semantics and the REST architectural style: the constraints that make an API evolvable",
    summaryAr:
      "مدخل تأسيسي لدورة `REST/OpenAPI` يضع الواجهة في مكانها الصحيح من المسار الموجّه: بعد `JavaScript`/`TypeScript` ويفضّل بعد أساسيات باك إند مثل `Node.js` أو `Django`. نفكك قيود `REST` الستة كما صاغها Roy Fielding — العميل/الخادم، انعدام الحالة (`Statelessness`)، قابلية التخزين المؤقت (`Cacheability`)، الواجهة الموحدة (`Uniform Interface`)، النظام الطبقي (`Layered System`)، والشيفرة عند الطلب الاختيارية — ونربط كل قيد بقرار تصميمي يومي وبما يشتريه لك من قابلية توسع وتطور. ثم نقارن بصدق بين `REST` و`RPC` و`GraphQL` لتختار الأداة بحسب شكل المشكلة لا بحسب الموضة، ونقرأ رسالة `HTTP` كاملة سطرًا سطرًا بوصفها الوحدة التي تحمل كل هذه الدلالات.",
    summaryEn:
      "A foundational entry to the REST/OpenAPI course that places the API correctly in the guided path: after JavaScript/TypeScript and ideally after backend basics such as Node.js or Django. We unpack Fielding's six REST constraints—client-server, statelessness, cacheability, uniform interface, layered system, and optional code-on-demand—and tie each constraint to a daily design decision and to the scalability and evolvability it buys you. We then compare REST, RPC, and GraphQL honestly so you choose by problem shape rather than fashion, and read a complete HTTP message line by line as the unit carrying all of these semantics.",
    duration: "135 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc9110.html",
    prerequisitesAr: [
      "إتمام `JavaScript` و`TypeScript` في المسار الموجّه؛ هذه الدورة متوسطة المستوى وتبني على قراءة الشيفرة وكتابتها بثقة.",
      "يفضّل إتمام أساسيات باك إند (`Node.js` أو `Django`) حتى ترى قرارات التصميم هنا بوصفها عقدًا فوق تنفيذ تعرفه.",
      "معرفة أولية بأن المتصفح يرسل طلبات `HTTP` ويتلقى ردودًا، ولو دون تفاصيل الترويسات ورموز الحالة بعد.",
    ],
    prerequisitesEn: [
      "JavaScript and TypeScript completed in the guided path; this is an intermediate course that assumes you read and write code confidently.",
      "Backend basics (Node.js or Django) ideally completed, so design decisions here read as a contract above an implementation you know.",
      "A first acquaintance with the browser sending HTTP requests and receiving responses, even without header and status-code detail yet.",
    ],
    objectivesAr: [
      "شرح قيود `REST` الستة وربط كل قيد بقرار تصميمي ملموس وبمكسب معماري محدد.",
      "التمييز بين حالة المورد (`Resource State`) وحالة الجلسة (`Session State`) ولماذا يمنع `REST` الثانية على الخادم.",
      "قراءة رسالة طلب ورد `HTTP` كاملة وتسمية كل جزء: سطر البدء والترويسات والجسم.",
      "المقارنة بين `REST` و`RPC` و`GraphQL` من حيث شكل العقد والتخزين المؤقت وتطور العملاء.",
      "تشخيص واجهة تدّعي `REST` وهي `RPC` متنكرة، واقتراح إعادة تصميمها حول الموارد.",
    ],
    objectivesEn: [
      "Explain the six REST constraints and tie each to a concrete design decision and a specific architectural payoff.",
      "Distinguish resource state from session state and why REST forbids the latter on the server.",
      "Read a complete HTTP request and response message and name every part: start line, headers, and body.",
      "Compare REST, RPC, and GraphQL on contract shape, caching, and client evolution.",
      "Diagnose an API claiming REST while being RPC in disguise, and propose redesigning it around resources.",
    ],
    explanationAr: [
      "`REST` ليس مكتبة ولا إطار عمل ولا مرادفًا لعبارة «واجهة تعيد `JSON`»؛ إنه **أسلوب معماري** (`Architectural Style`) صاغه Roy Fielding في أطروحته عام 2000 بوصفه مجموعة قيود، إذا التزمت بها حصلت على خصائص مرغوبة: قابلية توسع، وبساطة واجهة، وقابلية تطور مستقل للعميل والخادم. هذه النقطة تحسم كثيرًا من الجدل العقيم: السؤال ليس «هل واجهتي `RESTful` بما يكفي لأرضي المتعصبين؟» بل «أي قيد كسرت، وما الخاصية التي خسرتها بذلك، وهل الخسارة مقبولة في سياقي؟». واجهة داخلية بين خدمتين تملكهما معًا قد تكسر قيودًا بوعي وتظل قرارًا هندسيًا سليمًا، بينما واجهة عامة لعملاء لا تتحكم فيهم تحتاج القيود كلها لأنها عقدك الوحيد مع المستقبل. لهذا تبدأ الدورة بالقيود لا بالمناهج والرموز: المناهج والرموز أدوات، والقيود هي المنطق الذي يجعل الأدوات تعمل معًا.",
      "القيدان الأولان هما **العميل/الخادم** (`Client-Server`) و**انعدام الحالة** (`Statelessness`). الأول يفصل الاهتمامات: الواجهة الأمامية تتطور بوتيرتها والخادم بوتيرته ما دام العقد ثابتًا، ولهذا تستطيع أكاديمية سند أن تعيد بناء واجهة `Next.js` دون لمس باك إند `Django` ما دام عقد `OpenAPI` في `docs/api-contract/openapi.yaml` محترمًا. الثاني أدق مما يبدو: لا يعني أن الخادم بلا قاعدة بيانات، بل أن **كل طلب يحمل كل ما يلزم لفهمه** — الهوية في ترويسة `Authorization`، والسياق في المسار والاستعلام — فلا يحتفظ الخادم بحالة جلسة (`Session State`) بين الطلبات. المكسب عملي جدًا: أي نسخة خادم تستطيع خدمة أي طلب، فتتوسع أفقيًا خلف موازن أحمال دون جلسات لاصقة (`Sticky Sessions`)، وتعيد تشغيل نسخة دون إسقاط مستخدمين، وتراقب كل طلب بوصفه وحدة مكتملة في السجلات. حالة المورد نفسه — تقدم متعلم في دورة مثلًا — تعيش في قاعدة البيانات وتُقرأ وتُكتب عبر تمثيلات (`Representations`)، وهذا مشروع تمامًا؛ الممنوع هو أن يعتمد معنى الطلب الحالي على طلب سابق لا يراه الوسيط ولا النسخة المجاورة.",
      "القيد الثالث **قابلية التخزين المؤقت** (`Cacheability`) يفرض أن يعلن كل رد صراحة هل يجوز تخزينه وإعادة استخدامه، عبر ترويسات مثل `Cache-Control` و`ETag`. حين تحترم ذلك تستطيع طبقات كاملة — متصفح، وشبكة توصيل محتوى (`CDN`)، وبوابة واجهات — أن تجيب نيابة عنك دون أن تعرف شيئًا عن منطقك، لأن الدلالات موحدة ومفهومة للوسطاء. والقيد الرابع **الواجهة الموحدة** (`Uniform Interface`) هو قلب `REST` وأصعبه: موارد محددة بمعرّفات (`URI`)، ومعالجة عبر التمثيلات، ورسائل وصفية ذاتيًا (المنهج ورمز الحالة ونوع الوسائط يخبرون أي قارئ بما حدث)، وروابط تقود حالة التطبيق (`HATEOAS`) وهي الجزء الأكثر إهمالًا عمليًا. الواجهة الموحدة تعني أن من تعلّم واجهتك الأولى يستطيع تخمين الثانية؛ فـ`GET` آمن دائمًا، و`404` تعني الغياب دائمًا، ولا يحتاج العميل مكتبة خاصة لكل خدمة. أما **النظام الطبقي** (`Layered System`) فيسمح بوسطاء — موازن أحمال، بوابة، جدار حماية تطبيقات — دون أن يعرف العميل إن كان يخاطب الخادم الأصلي أم وسيطًا، و**الشيفرة عند الطلب** (`Code on Demand`) قيد اختياري يسمح بإرسال شيفرة قابلة للتنفيذ كما يفعل المتصفح مع `JavaScript`، ونادرًا ما تستخدمه واجهات البيانات.",
      "أخيرًا، ضع `REST` بين بدائلها بصدق. `RPC` — ومنه `gRPC` — يصمم حول **أفعال** (`createCourse`, `enrollStudent`) بعقد صارم مولّد من مخطط، وهو ممتاز للاتصال الداخلي منخفض الكمون بين خدمات تتحكم فيها، لكنه يخسر التخزين المؤقت الوسيط ودلالات `HTTP` الجاهزة. `GraphQL` يصمم حول **رسم بيانات** يختار فيه العميل الحقول، فيحل إفراط الجلب ونقصه لعملاء متنوعين، لكنه ينقل التعقيد إلى الخادم: تخويل على مستوى الحقل، وحماية من استعلامات مكلفة، وتخزين مؤقت أصعب لأن كل شيء `POST` غالبًا. `REST` يصمم حول **موارد** ودلالات `HTTP` الموحدة، فيكسب التخزين المؤقت والوسطاء وقابلية التخمين، ويدفع ثمن ذلك أحيانًا طلبات متعددة أو حقولًا زائدة. لا يوجد فائز مطلق؛ يوجد سؤال: من عملاؤك، وهل تتحكم فيهم، وما شكل بياناتك، وكم يهمك التخزين المؤقت؟ بقية هذه الوحدة تبني حرفة `REST` قرارًا قرارًا: الموارد والمسارات، ثم المناهج والرموز، ثم الترويسات والتفاوض، ثم أجسام الطلب والرد، ثم نموذج الأخطاء، ثم الإصدارات والترقيم والتصفية.",
    ],
    explanationEn: [
      "REST is not a library, a framework, or a synonym for 'an API that returns JSON'; it is an **architectural style** formulated by Roy Fielding in his 2000 dissertation as a set of constraints which, when honored, yield desirable properties: scalability, interface simplicity, and independent evolution of client and server. This reframing dissolves much sterile debate: the question is not 'is my API RESTful enough to satisfy purists?' but 'which constraint did I break, which property did I lose by breaking it, and is that loss acceptable in my context?' An internal API between two services you own may break constraints consciously and remain sound engineering, while a public API for clients you do not control needs every constraint because they are your only contract with the future. That is why this course starts with constraints rather than methods and codes: methods and codes are tools, and the constraints are the logic that makes the tools work together.",
      "The first two constraints are **client-server** and **statelessness**. The first separates concerns: the frontend evolves at its pace and the server at its own as long as the contract holds, which is why Sanad Academy can rebuild its Next.js frontend without touching the Django backend while the OpenAPI contract in `docs/api-contract/openapi.yaml` is respected. The second is subtler than it looks: it does not mean the server has no database, but that **every request carries everything needed to understand it**—identity in the `Authorization` header, context in path and query—so the server keeps no session state between requests. The payoff is very practical: any server instance can serve any request, so you scale horizontally behind a load balancer without sticky sessions, restart an instance without dropping users, and observe each request as a complete unit in logs. The resource's own state—a learner's course progress, say—lives in the database and is read and written through representations, which is entirely legitimate; what is forbidden is the current request's meaning depending on a previous request that neither intermediaries nor neighboring instances can see.",
      "The third constraint, **cacheability**, requires every response to declare explicitly whether it may be stored and reused, via headers such as `Cache-Control` and `ETag`. Honor that, and whole layers—browser, CDN, API gateway—can answer on your behalf knowing nothing of your logic, because the semantics are uniform and understood by intermediaries. The fourth, the **uniform interface**, is REST's heart and its hardest part: resources identified by URIs, manipulation through representations, self-descriptive messages (method, status code, and media type tell any reader what happened), and hypermedia driving application state (HATEOAS), the most neglected part in practice. A uniform interface means whoever learned your first API can guess the second; GET is always safe, 404 always means absence, and clients need no bespoke library per service. The **layered system** constraint allows intermediaries—load balancer, gateway, web application firewall—without the client knowing whether it talks to the origin or a proxy, and **code on demand**, the optional constraint, permits sending executable code as browsers do with JavaScript, rarely used by data APIs.",
      "Finally, place REST among its alternatives honestly. RPC—including gRPC—designs around **verbs** (`createCourse`, `enrollStudent`) with a strict schema-generated contract, excellent for low-latency internal calls between services you control, but it forfeits intermediary caching and ready-made HTTP semantics. GraphQL designs around a **data graph** where the client picks fields, solving over- and under-fetching for diverse clients, but moves complexity server-side: field-level authorization, protection from expensive queries, and harder caching because everything is usually POST. REST designs around **resources** and uniform HTTP semantics, gaining caching, intermediaries, and guessability, sometimes paying with multiple requests or extra fields. There is no absolute winner; there is a question: who are your clients, do you control them, what shape is your data, and how much does caching matter? The rest of this unit builds REST craft decision by decision: resources and URIs, then methods and codes, headers and negotiation, request/response bodies, the error model, then versioning, pagination, and filtering.",
    ],
    sections: [
      {
        "title": {
          "ar": "أول نجاح في 3 دقائق: اقرأ طلبًا وردًّا حقيقيين قبل أي نظرية",
          "en": "First win in 3 minutes: read a real request and response before any theory"
        },
        "paragraphs": {
          "ar": [
            "قبل القيود الستة، انظر إلى ما يحدث فعلًا حين يفتح طالبٌ صفحة كورس في تطبيق تعليمي: المتصفح (العميل، Client) يرسل طلبًا (Request) إلى الخادم (Server)، والخادم يردّ بردّ (Response). الواجهة البرمجية (API) هي العقد الذي يحدد شكل هذين الطلب والرد. في المثال التالي طلبٌ واحد يطلب بيانات الكورس رقم 7، وردٌّ واحد يعيدها بصيغة JSON، وهي صيغة نصية خفيفة لتبادل البيانات على هيئة مفاتيح وقيم.",
            "اقرأ سطرًا سطرًا: السطر الأول من الطلب فيه المنهج GET ومعناه «اجلب فقط ولا تغيّر شيئًا»، ثم المسار ‎/courses/7‎ الذي يسمّي المورد (Resource) المطلوب، ثم إصدار البروتوكول HTTP/1.1. سطر Accept يقول للخادم: أفضّل الرد بصيغة JSON. أما الرد فيبدأ برمز الحالة 200 ومعناه نجاح، ثم ترويسة Content-Type تعلن نوع الجسم، ثم الجسم نفسه: رقم الكورس وعنوانه وعدد دروسه. هذا كل شيء: طلب مسمّى بوضوح، وردّ يعلن نتيجته ونوعه. بقية هذا الدرس الطويل تشرح لماذا صُمم هذا الشكل هكذا، فإذا ضاق وقتك اليوم اقرأ هذا القسم والجدول التالي ثم عد للباقي في جلسة ثانية؛ لن يفوتك شيء لأن الترتيب محفوظ."
          ],
          "en": [
            "Before the six constraints, look at what actually happens when a student opens a course page in a learning app: the browser (the client) sends a request to the server, and the server answers with a response. The API is the contract that defines the shape of that request and response. Below, one request asks for course number 7 and one response returns it as JSON, a lightweight text format for exchanging data as keys and values.",
            "Read line by line: the request's first line carries the method GET, meaning 'fetch only, change nothing', then the path /courses/7 naming the resource, then the protocol version HTTP/1.1. The Accept line tells the server: I prefer JSON. The response starts with status code 200 meaning success, then a Content-Type header declaring the body's type, then the body itself: the course id, title, and lesson count. That is all: a clearly named request and a response that declares its result and type. The rest of this long lesson explains why the shape is designed this way; if your time is short today, read this section and the next table, then return for the remainder in a second sitting."
          ]
        },
        "code": {
          "language": "http",
          "snippet": "# الطلب: اجلب الكورس رقم 7 ولا تغيّر شيئًا\nGET /courses/7 HTTP/1.1\nAccept: application/json\n\n# الرد: نجاح، والجسم بصيغة JSON\nHTTP/1.1 200 OK\nContent-Type: application/json\n\n{\"id\": 7, \"title\": \"SQL\", \"lessons\": 22}",
          "explanation": {
            "ar": "طلب GET واحد وردّ 200 واحد: المسار يسمّي المورد، والترويسات تعلن التفضيل والنوع، والجسم يحمل البيانات.",
            "en": "One GET request and one 200 response: the path names the resource, headers declare preference and type, and the body carries the data."
          },
          "expectedOutput": "HTTP/1.1 200 OK\n{\"id\": 7, \"title\": \"SQL\", \"lessons\": 22}"
        }
      },
      {
        "title": {
          "ar": "لماذا تتعلم هذا؟ أين تقابل REST في حياتك اليومية",
          "en": "Why learn this? Where you meet REST in daily life"
        },
        "paragraphs": {
          "ar": [
            "كل تطبيق على هاتفك يتكلم مع خادم بهذا الأسلوب غالبًا. الجدول يربط الفكرة بمواقف تعرفها، فتثبت المصطلحات قبل تعريفها الرسمي في الأقسام التالية."
          ],
          "en": [
            "Almost every app on your phone talks to a server this way. The table ties the idea to situations you know, anchoring the terms before their formal definitions in the sections ahead."
          ]
        },
        "table": {
          "title": {
            "ar": "REST في مواقف مألوفة",
            "en": "REST in familiar situations"
          },
          "headers": {
            "ar": [
              "الموقف",
              "الطلب",
              "ما الذي يعود إليك"
            ],
            "en": [
              "Situation",
              "The request",
              "What comes back"
            ]
          },
          "rows": [
            {
              "cellsAr": [
                "تفتح تطبيق توصيل فيعرض مطاعم حيّك",
                "GET /restaurants?city=cairo",
                "قائمة مطاعم بصيغة JSON ترسمها الواجهة"
              ],
              "cellsEn": [
                "You open a delivery app showing nearby restaurants",
                "GET /restaurants?city=cairo",
                "A JSON list of restaurants the UI renders"
              ]
            },
            {
              "cellsAr": [
                "تؤكد طلب شراء في متجر",
                "POST /orders",
                "رمز 201 ورقم طلب جديد تتبّعه"
              ],
              "cellsEn": [
                "You confirm a purchase in a store",
                "POST /orders",
                "Status 201 and a new order number to track"
              ]
            },
            {
              "cellsAr": [
                "تعدّل اسمك في منصة تعليمية",
                "PATCH /profile",
                "حسابك محدّثًا دون إعادة إرسال كل شيء"
              ],
              "cellsEn": [
                "You edit your name on a learning platform",
                "PATCH /profile",
                "Your account updated without resending everything"
              ]
            },
            {
              "cellsAr": [
                "تحذف تعليقًا كتبته",
                "DELETE /comments/42",
                "رمز 204: تم، ولا جسم في الرد"
              ],
              "cellsEn": [
                "You delete a comment you wrote",
                "DELETE /comments/42",
                "Status 204: done, with no body"
              ]
            }
          ]
        }
      },

        {
          "title": {
            "ar": "من الصفر بلا خلفية 1: ما REST وOpenAPI؟",
            "en": "From zero, no background 1: what is REST and OpenAPI?"
          },
          "paragraphs": {
            "ar": [
              "طريقة منظمة لتواصل البرامج عبر الويب: طلبات واستجابات بعناوين واضحة، وOpenAPI يوثّقها.",
              "هذا الكورس مصمم لمن يبدأ من الصفر بلا أي خلفية سابقة: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي، وكل خطوة تُنفّذ أمامك قبل الانتقال لما بعدها. إذا شعرت أن مصطلحًا مرّ دون شرح فهذا خلل نصلحه، لا نقص فيك."
            ],
            "en": [
              "This course starts from zero with no prior background: every new term is explained simply at first use, and each step is done in front of you before moving on."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 2: تجهيز أدوات REST وOpenAPI خطوة بخطوة",
            "en": "From zero 2: set up REST and OpenAPI tools step by step"
          },
          "paragraphs": {
            "ar": [
              "متصفح ومحرر VS Code يكفيان للبدء، وثبّت Node.js أو Python لاحقًا لبناء خادم تجريبي.",
              "المحرر (Editor) برنامج كتابة الكود وأشهره VS Code من code.visualstudio.com: يلوّن وينبّه ويكمل. الطرفية (Terminal) نافذة كتابة الأوامر النصية. أنشئ مجلدًا خاصًا بتمارين هذا الكورس وافتحه في المحرر من أول يوم."
            ],
            "en": [
              "VS Code is the usual editor; the terminal is where you type commands. Create a folder for this course's exercises and open it in the editor from day one."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 3: أول نجاح عملي في REST وOpenAPI",
            "en": "From zero 3: your first practical success in REST and OpenAPI"
          },
          "paragraphs": {
            "ar": [
              "افتح واجهة تجريبية عامة في المتصفح ولاحظ أن الاستجابة بيانات منظمة JSON؛ هذا أول تواصل برمجي تراه.",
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
              "الترتيب المنطقي الذي يتبعه هذا الكورس: أساسيات الويب وHTTP ثم الطلبات والاستجابات وJSON ثم المصادقة ومعالجة الأخطاء ثم التوثيق والمتقدم. وستجد هياكل البيانات (Data Structures: طرق تنظيم البيانات) ومعالجة الأخطاء (Error Handling: التعامل الآمن مع ما يفشل) في موضعهما الطبيعي قبل الموضوعات المتقدمة، لأن المتقدم يُبنى على الأساسي لا قبله."
            ],
            "en": [
              "The course follows a logical order from basics through data structures and error handling to advanced topics, because advanced builds on basics."
            ]
          }
        },
      {
        title: {
          ar: "قراءة رسالة `HTTP` كاملة: الوحدة التي تحمل الدلالات",
          en: "Reading a complete HTTP message: the unit carrying the semantics",
        },
        paragraphs: {
          ar: [
            "قبل أي تجريد، انظر إلى الأسلاك. طلب `HTTP` يتكون من **سطر طلب** (`Request Line`) فيه المنهج والهدف وإصدار البروتوكول، ثم **ترويسات** (`Headers`) كل منها اسم وقيمة، ثم سطر فارغ، ثم **جسم** اختياري. الرد بالمثل: **سطر حالة** (`Status Line`) فيه الإصدار ورمز الحالة وعبارة وصفية، ثم ترويسات، ثم جسم. كل ما في هذه الدورة — المناهج والرموز والتفاوض والأخطاء والتخزين المؤقت — يعيش في هذه الأجزاء الثلاثة، و`RFC 9110` هو المرجع الذي يعرّف دلالاتها بدقة. حين تفتح تبويب الشبكة في المتصفح أو تشغّل `curl -v` فأنت تقرأ هذه الرسائل نفسها؛ والمصمم الجيد يستطيع كتابتها بيده قبل أن يكتب أي شيفرة إطار عمل، لأن الإطار مجرد آلة لقراءتها وكتابتها.",
            "لاحظ في المثال أن الطلب **وصفي ذاتيًا ومكتمل**: المنهج `GET` يعلن الأمان، والمسار يحدد المورد، و`Accept` يعلن التمثيل المطلوب، و`Authorization` يحمل الهوية، فلا يحتاج الخادم ذاكرة جلسة ليفهمه — هذا انعدام الحالة على الأسلاك. والرد يعلن نوع وسائطه في `Content-Type`، وقابلية تخزينه في `Cache-Control`، وبصمة نسخته في `ETag` لطلبات شرطية لاحقة. أي وسيط في الطريق يستطيع قراءة هذه الدلالات واتخاذ قرارات — تخزين، ضغط، إعادة محاولة آمنة — دون معرفة منطق الأكاديمية. هذا هو جوهر الواجهة الموحدة: الدلالات في الرسالة نفسها لا في وثائق جانبية ولا في اتفاقات شفهية بين فريقين.",
          ],
          en: [
            "Before any abstraction, look at the wire. An HTTP request consists of a **request line** with method, target, and protocol version, then **headers** each a name and value, then a blank line, then an optional **body**. A response mirrors it: a **status line** with version, status code, and reason phrase, then headers, then body. Everything in this course—methods, codes, negotiation, errors, caching—lives in these three parts, and RFC 9110 is the reference defining their semantics precisely. When you open the browser network tab or run `curl -v` you are reading these very messages; a good designer can write them by hand before writing any framework code, because the framework is merely a machine for reading and writing them.",
            "Notice the example request is **self-descriptive and complete**: the GET method declares safety, the path identifies the resource, `Accept` declares the desired representation, and `Authorization` carries identity, so the server needs no session memory to understand it—statelessness on the wire. The response declares its media type in `Content-Type`, its storability in `Cache-Control`, and its version fingerprint in `ETag` for later conditional requests. Any intermediary on the path can read these semantics and decide—cache, compress, safely retry—knowing nothing of Academy logic. That is the uniform interface's essence: semantics in the message itself, not in side documents or verbal agreements between two teams.",
          ],
        },
        code: {
          language: "http",
          snippet: `GET /api/v1/courses/django-basics HTTP/1.1
Host: api.sanad-academy.example
Accept: application/json
Accept-Language: ar
Authorization: Bearer <access-token>
If-None-Match: "course-django-basics-v42"

HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
Cache-Control: public, max-age=300
ETag: "course-django-basics-v42"
Content-Language: ar

{
  "slug": "django-basics",
  "title": "أساسيات Django",
  "level": "beginner",
  "lessons_count": 21
}`,
          explanation: {
            ar: "طلب مكتمل ذاتيًا: منهج آمن، مورد محدد بمسار، هوية في الترويسة، وبصمة نسخة لطلب شرطي؛ ورد يعلن نوعه وقابلية تخزينه وبصمته لأي وسيط.",
            en: "A self-complete request: safe method, resource identified by path, identity in a header, version fingerprint for a conditional request; and a response declaring its type, storability, and fingerprint to any intermediary.",
          },
          expectedOutput: `# قراءة التبادل:
# - GET + مسار -> قراءة آمنة لمورد محدد واحد
# - Authorization -> هوية تسافر مع الطلب (بلا حالة)
# - If-None-Match -> طلب شرطي؛ تطابق كان سيعطي 304
# - Cache-Control -> وسطاء قد يخزنون 300 ثانية
# - ETag -> بصمة نسخة لإعادة تحقق مستقبلية`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: `REST` أسلوب لا بروتوكول",
            en: "Note: REST is a style, not a protocol",
          },
          body: {
            ar: "يمكن نظريًا تحقيق قيود `REST` فوق بروتوكولات أخرى، لكن `HTTP` صُمم وطُوّر مع هذه القيود في الذهن، فدلالاته — المناهج الآمنة، الرموز، التخزين المؤقت — هي التطبيق العملي لها. لهذا تدرس الدورة `RFC 9110` بوصفه مرجع الدلالات لا مجرد تفاصيل نقل.",
            en: "REST constraints could theoretically ride other protocols, but HTTP was designed and evolved with them in mind, so its semantics—safe methods, codes, caching—are their practical embodiment. Hence this course treats RFC 9110 as the semantics reference, not mere transport detail.",
          },
        },
      },
      {
        title: {
          ar: "انعدام الحالة عمليًا: أين تعيش الحالة إذن؟",
          en: "Statelessness in practice: where does state live, then?",
        },
        paragraphs: {
          ar: [
            "أكثر سوء فهم شائع: «واجهتنا عديمة الحالة لأننا نستخدم رموز `JWT`». الرمز وحده لا يصنع انعدام حالة؛ السؤال هو هل يعتمد فهم الطلب على ذاكرة خادم من طلبات سابقة. جلسة خادمية تقليدية — ملف تعريف ارتباط تحمل معرّفًا والبيانات في ذاكرة العملية أو مخزن جلسات يقرأه كل طلب — تجعل الطلب ناقصًا بذاته وتفرض إما جلسات لاصقة أو مخزنًا مشتركًا يصبح عنق زجاجة ونقطة فشل. البديل المنضبط: الهوية والادعاءات في رمز موقّع أو ترويسة، وسياق التصفح في المسار والاستعلام (`?page=3&level=beginner`)، وحالة المورد في قاعدة البيانات. عندها تصبح نسخ الخادم قابلة للتبادل تمامًا، وهو شرط التوسع الأفقي والتعافي السريع من سقوط نسخة.",
            "لكن انعدام الحالة له ثمن يجب دفعه بوعي: كل طلب يدفع كلفة المصادقة والتحقق من الصلاحيات من جديد، والرموز الموقّعة صعبة الإبطال الفوري قبل انتهائها، وحمل السياق كاملًا في كل طلب يزيد حجم الرسائل. الحلول الناضجة معروفة: رموز وصول قصيرة العمر مع رموز تحديث، وقوائم إبطال صغيرة عند الحاجة الحقيقية، وتخزين مؤقت لنتائج التحقق بحدود زمنية قصيرة. النقطة ليست أن انعدام الحالة مجاني، بل أنك تشتري به قابلية توسع ومرونة تشغيل تستحق الثمن في الواجهات العامة والكبيرة، بينما قد تختار خدمة داخلية صغيرة جلسات خادمية بوعي كامل بالمقايضة. المصمم المحترف يسمّي المقايضة بدل أن يدّعي الكمال.",
          ],
          en: [
            "The most common misunderstanding: 'our API is stateless because we use JWTs.' A token alone does not create statelessness; the question is whether understanding the request depends on server memory of previous requests. A traditional server session—a cookie carrying an id while data sits in process memory or a session store read on every request—makes the request incomplete by itself and forces either sticky sessions or a shared store that becomes a bottleneck and failure point. The disciplined alternative: identity and claims in a signed token or header, browsing context in path and query (`?page=3&level=beginner`), and resource state in the database. Server instances then become fully interchangeable, the precondition for horizontal scaling and fast recovery from a lost instance.",
            "But statelessness has a price to pay consciously: every request pays authentication and authorization cost anew, signed tokens are hard to revoke instantly before expiry, and carrying full context inflates messages. Mature mitigations are known: short-lived access tokens with refresh tokens, small revocation lists when truly needed, and briefly cached verification results. The point is not that statelessness is free, but that it buys scalability and operational flexibility worth the price in public and large APIs, while a small internal service may choose server sessions with full awareness of the trade-off. The professional designer names the trade-off instead of claiming perfection.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `// تصميمان لـ"من يسأل وأي صفحة هم عليها؟"
// A) بحالة: معنى يعيش في ذاكرة خادم بين طلبات.
const sessionStore = new Map();
function handleStateful(req) {
  const session = sessionStore.get(req.cookies.sessionId);
  if (!session) return { status: 401, body: "unknown session" };
  session.page += 1; // تعديل مخفي: نفس طلب، معنى جديد
  return { status: 200, body: "page " + session.page };
}

// B) بلا حالة: هوية وسياق يسافران داخل الطلب.
function handleStateless(req) {
  const user = verifyToken(req.headers.authorization);
  if (!user) return { status: 401, body: "bad token" };
  const page = Number(req.query.page || "1");
  return { status: 200, body: user.id + " page " + page };
}

function verifyToken(header) {
  return header === "Bearer demo-token" ? { id: "learner-7" } : null;
}

const req = {
  cookies: { sessionId: "s-1" },
  headers: { authorization: "Bearer demo-token" },
  query: { page: "3" },
};
sessionStore.set("s-1", { page: 2 });
console.log(handleStateful(req));  // يعتمد على طلبات سابقة
console.log(handleStateless(req)); // محدد كاملًا بهذا الطلب
console.log(handleStateless(req)); // مدخل متطابق، مخرج متطابق`,
          explanation: {
            ar: "التصميم الأول يخفي الحالة في ذاكرة الخادم فيتغير معنى الطلب نفسه؛ الثاني يحمل الهوية والصفحة داخل الطلب فيصبح قابلًا للتكرار على أي نسخة.",
            en: "The first design hides state in server memory so the same request changes meaning; the second carries identity and page inside the request, repeatable on any instance.",
          },
          expectedOutput: `{ status: 200, body: 'page 3' }
{ status: 200, body: 'learner-7 page 3' }
{ status: 200, body: 'learner-7 page 3' }`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ملف تعريف ارتباط الجلسة (Cookie) ليست ممنوعة بذاتها",
            en: "Warning: a session cookie is not forbidden by itself",
          },
          body: {
            ar: "الممنوع هو اعتماد معنى الطلب على ذاكرة خادمية خفية. ملف تعريف ارتباط تحمل رمزًا موقّعًا مكتمل الادعاءات تحقق انعدام الحالة، بينما ترويسة `Authorization` تشير إلى جلسة في ذاكرة العملية لا تحققه. احكم على مكان الحالة لا على وسيلة حملها.",
            en: "What is forbidden is request meaning depending on hidden server memory. A cookie carrying a signed, self-contained token achieves statelessness, while an `Authorization` header pointing at in-process session memory does not. Judge where state lives, not the carrier.",
          },
        },
      },
      {
        title: {
          ar: "الاختيار بين `REST` و`RPC` و`GraphQL` بحسب شكل المشكلة",
          en: "Choosing among REST, RPC, and GraphQL by problem shape",
        },
        paragraphs: {
          ar: [
            "صمّم حول **موارد** حين تكون بياناتك كيانات مستقرة بهوية ودورة حياة — دورات، دروس، تسجيلات — وحين يهمك التخزين المؤقت والوسطاء وعملاء لا تتحكم فيهم؛ هذا هو مجال `REST` الطبيعي وسبب اختيار أكاديمية سند له عقدًا عامًا موثقًا بـ`OpenAPI`. وصمّم حول **أفعال** حين تكون العملية نفسها هي الجوهر ولا تختزل في مورد — «احسب أفضل مسار تعلم» أو «شغّل ترميز فيديو» — أو حين تتكلم خدماتك الداخلية بسرعة وكثافة وتحتاج عقودًا مولّدة صارمة؛ هذا مجال `RPC`. وصمّم حول **رسم بيانات** حين تتنوع عملاؤك بشدة في شكل ما يحتاجونه من كيانات مترابطة — شاشات جوال وويب ولوحات مختلفة من البيانات نفسها — وتستطيع دفع كلفة تعقيد الخادم؛ هذا مجال `GraphQL`.",
            "الخلط بين الأساليب داخل الواجهة الواحدة هو ما يصنع الفوضى: مسارات أفعال مثل `/getCourseById` و`/deleteLessonNow` داخل واجهة تدّعي `REST` تدمر قابلية التخمين والتخزين المؤقت، لأن كل عملية تصبح حالة خاصة يجب تعلّمها. القاعدة العملية: اختر أسلوبًا رئيسيًا للواجهة والتزم دلالاته، واسمح باستثناءات معلنة ومبررة — نقطة فعلية واحدة لعملية لا مورد لها، موثقة بوصفها استثناء — بدل تسرب الأفعال إلى كل مسار. وتذكّر أن الأساليب تتعايش في المنظومة الواحدة: `REST` عام للعملاء، و`RPC` داخلي بين الخدمات، وربما `GraphQL` طبقة تجميع للواجهات، ما دامت الحدود واضحة وكل طبقة تحترم دلالات أسلوبها.",
          ],
          en: [
            "Design around **resources** when your data is stable entities with identity and lifecycle—courses, lessons, enrollments—and when caching, intermediaries, and uncontrolled clients matter; this is REST's natural territory and why Sanad Academy chose it as the public, OpenAPI-documented contract. Design around **verbs** when the operation itself is the essence and does not reduce to a resource—'compute the best learning path' or 'start video transcoding'—or when your internal services talk fast and densely and need strict generated contracts; this is RPC territory. Design around a **data graph** when clients vary wildly in the shape they need from interrelated entities—mobile, web, and dashboard screens over the same data—and you can pay the server-complexity cost; this is GraphQL territory.",
            "Mixing styles inside one API is what creates chaos: verb paths like `/getCourseById` and `/deleteLessonNow` inside an API claiming REST destroy guessability and caching, because every operation becomes a special case to learn. The practical rule: pick a primary style for the API and honor its semantics, allowing declared, justified exceptions—one action endpoint for an operation with no resource, documented as an exception—instead of verbs leaking into every path. And remember styles coexist in one ecosystem: public REST for clients, internal RPC between services, perhaps GraphQL as a frontend aggregation layer, as long as boundaries are clear and each layer honors its style's semantics.",
          ],
        },
        code: {
          language: "http",
          snippet: `# نفس المجال، ثلاثة مراكز تصميم:

# REST: موارد + دوال موحدة (قابلة تخزين، قابلة تخمين)
GET    /api/v1/courses/django-basics
POST   /api/v1/courses/django-basics/enrollments
DELETE /api/v1/enrollments/9182

# RPC: أفعال + عقد مولّد (استدعاءات داخلية كثيفة)
POST /rpc  {"method": "EnrollStudent",
            "params": {"course": "django-basics", "learner": 7}}

# GraphQL: استعلام رسم بشكل عميل (نقطة واحدة)
POST /graphql
{"query": "{ course(slug: \\"django-basics\\") { title lessons { id } } }"}`,
          explanation: {
            ar: "المجال نفسه بثلاثة مراكز تصميم: موارد ومناهج موحدة، أو أفعال بعقد مولّد، أو استعلام رسم يختار فيه العميل الحقول.",
            en: "The same domain with three design centers: resources with uniform methods, verbs with a generated contract, or a graph query where the client picks fields.",
          },
          expectedOutput: `# REST -> وسطاء يستطيعون تخزين GET؛ 404/201 تعني نفس الشيء في كل مكان
# RPC -> عقد داخلي محكم؛ تخزين ودلالات HTTP متنازل عنها
# GraphQL -> شكل عميل دقيق؛ تفويض حقول + كلفة استعلام ينتقلان جانب خادم`,
        },
        table: {
          title: {
            ar: "جدول قرار: أي أسلوب لأي سياق؟",
            en: "Decision table: which style for which context?",
          },
          headers: {
            ar: ["السياق", "الأسلوب الأنسب", "المكسب الرئيسي", "الثمن المدفوع"],
            en: ["Context", "Best-fit style", "Main gain", "Price paid"],
          },
          rows: [
            {
              cellsAr: [
                "واجهة عامة لعملاء لا تتحكم فيهم",
                "`REST`",
                "تخزين مؤقت ودلالات موحدة وتطور مستقل",
                "طلبات متعددة أو حقول زائدة أحيانًا",
              ],
              cellsEn: [
                "Public API for uncontrolled clients",
                "REST",
                "Caching, uniform semantics, independent evolution",
                "Sometimes multiple requests or extra fields",
              ],
            },
            {
              cellsAr: [
                "اتصال داخلي كثيف بين خدماتك",
                "`RPC`/`gRPC`",
                "عقد صارم مولّد وكمون منخفض",
                "لا تخزين وسيط ولا دلالات `HTTP` جاهزة",
              ],
              cellsEn: [
                "Dense internal service-to-service calls",
                "RPC/gRPC",
                "Strict generated contract, low latency",
                "No intermediary caching or ready HTTP semantics",
              ],
            },
            {
              cellsAr: [
                "عملاء متنوعون يحتاجون أشكالًا مختلفة",
                "`GraphQL`",
                "العميل يختار الحقول بدقة",
                "تخويل حقلي وحماية استعلامات وتخزين أصعب",
              ],
              cellsEn: [
                "Diverse clients needing varied shapes",
                "GraphQL",
                "Client picks exact fields",
                "Field authorization, query protection, harder caching",
              ],
            },
            {
              cellsAr: [
                "عملية لا تختزل في مورد",
                "نقطة فعلية معلنة داخل `REST`",
                "صدق تصميمي دون كسر الواجهة كلها",
                "استثناء يجب توثيقه وتبريره",
              ],
              cellsEn: [
                "Operation not reducible to a resource",
                "Declared action endpoint within REST",
                "Design honesty without breaking the whole API",
                "An exception to document and justify",
              ],
            },
            {
              cellsAr: [
                "بيانات كيانات مستقرة بهوية ودورة حياة",
                "`REST`",
                "قابلية تخمين من أول نقطة نهائية",
                "حرفة تصميم موارد ومسارات مطلوبة",
              ],
              cellsEn: [
                "Stable entities with identity and lifecycle",
                "REST",
                "Guessability from the first endpoint",
                "Resource and URI design craft required",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اسأل عن العملاء قبل الأسلوب",
            en: "Tip: ask about clients before style",
          },
          body: {
            ar: "قبل أي نقاش أسلوبي اكتب: من العملاء؟ هل أتحكم في إصداراتهم؟ ما شكل البيانات؟ هل التخزين المؤقت مهم؟ إجابات هذه الأسئلة الأربعة تختار الأسلوب غالبًا دون جدل، وتحول النقاش من ذوق إلى هندسة.",
            en: "Before any style debate write down: who are the clients? Do I control their versions? What shape is the data? Does caching matter? Answers to these four questions usually choose the style without argument, turning taste into engineering.",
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
            "إذا نسيت كل شيء فتذكّر خمس جمل: REST أسلوب معماري لا مكتبة. المورد يُسمّى بمسار، والفعل يقوله المنهج لا المسار. كل طلب مكتمل بذاته ولا يعتمد على جلسة محفوظة في الخادم. الرد يعلن نتيجته برمز حالة ونوع جسمه بترويسة. وOpenAPI وثيقة تصف هذا العقد كله آليًا فيولّد منها توثيق وعميل واختبارات."
          ],
          "en": [
            "If you forget everything, keep five sentences: REST is an architectural style, not a library. A resource is named by its path and the verb is spoken by the method, not the path. Every request is self-contained and depends on no server-side session. A response declares its result with a status code and its body type with a header. OpenAPI is a document describing this whole contract machine-readably, generating docs, clients, and tests."
          ]
        },
        "table": {
          "title": {
            "ar": "ورقة مراجعة: المناهج والرموز الأكثر استعمالًا",
            "en": "Cheat sheet: the most used methods and codes"
          },
          "headers": {
            "ar": [
              "العنصر",
              "معناه بجملة واحدة",
              "مثال"
            ],
            "en": [
              "Item",
              "Meaning in one sentence",
              "Example"
            ]
          },
          "rows": [
            {
              "cellsAr": [
                "GET",
                "اجلب فقط، آمن وقابل للتكرار",
                "GET /courses/7"
              ],
              "cellsEn": [
                "GET",
                "Fetch only; safe and repeatable",
                "GET /courses/7"
              ]
            },
            {
              "cellsAr": [
                "POST",
                "أنشئ موردًا جديدًا",
                "POST /orders"
              ],
              "cellsEn": [
                "POST",
                "Create a new resource",
                "POST /orders"
              ]
            },
            {
              "cellsAr": [
                "PATCH",
                "عدّل جزءًا من مورد",
                "PATCH /profile"
              ],
              "cellsEn": [
                "PATCH",
                "Modify part of a resource",
                "PATCH /profile"
              ]
            },
            {
              "cellsAr": [
                "DELETE",
                "احذف المورد",
                "DELETE /comments/42"
              ],
              "cellsEn": [
                "DELETE",
                "Delete the resource",
                "DELETE /comments/42"
              ]
            },
            {
              "cellsAr": [
                "200 / 201 / 204",
                "نجاح / أُنشئ / نجاح بلا جسم",
                "ردّ إنشاء طلب: 201"
              ],
              "cellsEn": [
                "200 / 201 / 204",
                "OK / Created / No Content",
                "Order created: 201"
              ]
            },
            {
              "cellsAr": [
                "400 / 401 / 404",
                "طلب خاطئ / غير مصرّح / غير موجود",
                "كورس محذوف: 404"
              ],
              "cellsEn": [
                "400 / 401 / 404",
                "Bad request / Unauthorized / Not Found",
                "Deleted course: 404"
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
          ar: "`RPC` متنكر في زي `REST`",
          en: "RPC disguised as REST",
        },
        body: {
          ar: "مسارات مثل `POST /api/getCourses` و`POST /api/deleteCourse` تستخدم `HTTP` ناقلًا فقط وتخسر الأمان والتخزين المؤقت وقابلية التخمين. أعد التصميم حول موارد ومناهج: `GET /courses` و`DELETE /courses/{id}`، واترك الأفعال للاستثناءات المعلنة.",
          en: "Paths like `POST /api/getCourses` and `POST /api/deleteCourse` use HTTP as mere transport and lose safety, caching, and guessability. Redesign around resources and methods: `GET /courses` and `DELETE /courses/{id}`, leaving verbs for declared exceptions.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "حالة جلسة خفية تكسر التوسع والأمان معًا",
          en: "Hidden session state breaking scale and safety together",
        },
        body: {
          ar: "حين يعتمد معنى الطلب على ذاكرة عملية واحدة، ينهار التوسع الأفقي وتصبح إعادة التشغيل حدثًا يطرد المستخدمين، وتصعب مراجعة الطلبات في السجلات لأن سياقها غير مكتوب فيها. اجعل كل طلب مكتملًا: هوية وسياق داخل الرسالة، وحالة مورد في قاعدة البيانات.",
          en: "When request meaning depends on one process's memory, horizontal scaling collapses, restarts evict users, and log review hardens because context is not in the messages. Make every request complete: identity and context in the message, resource state in the database.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "مطاردة الكمال النظري على حساب العملاء",
          en: "Chasing theoretical purity at clients' expense",
        },
        body: {
          ar: "رفض أي استثناء عملي بحجة «ليس `REST` نقيًا» قد ينتج واجهة أنقى وأسوأ استخدامًا. القيود وسيلة لخصائص — توسع وتطور وبساطة — فإذا خدم استثناء معلن وموثق هذه الخصائص أفضل في سياقك، خذه بوعي وسمِّ المقايضة في الوثائق.",
          en: "Rejecting every practical exception as 'not pure REST' can yield a purer, worse-to-use API. Constraints serve properties—scale, evolution, simplicity—so if a declared, documented exception serves those properties better in your context, take it consciously and name the trade-off in the docs.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تشخيص واجهة وإعادة تصميمها حول الموارد",
          en: "Diagnose an API and redesign it around resources",
        },
        prompt: {
          ar: "واجهة قائمة تستخدم: `POST /api/getAllCourses` و`POST /api/createCourse` و`POST /api/enroll` و`POST /api/cancelEnrollment`. شخّص القيود المكسورة والخصائص المفقودة، ثم أعد تصميمها حول موارد ومناهج موحدة مع تبرير كل قرار.",
          en: "An existing API uses `POST /api/getAllCourses`, `POST /api/createCourse`, `POST /api/enroll`, and `POST /api/cancelEnrollment`. Diagnose the broken constraints and lost properties, then redesign around resources and uniform methods, justifying each decision.",
        },
        requirements: {
          ar: [
            "تسمية كل قيد مكسور والخاصية المفقودة بسببه صراحة.",
            "مسارات موارد بأسماء جمع ومناهج تعكس الأمان وعدم التكرار.",
            "إلغاء التسجيل مصمم بوصفه حذف مورد أو انتقال حالة مبرر.",
            "كل طلب في التصميم الجديد مكتمل ذاتيًا دون ذاكرة جلسة.",
          ],
          en: [
            "Name each broken constraint and the property lost because of it.",
            "Resource paths with plural nouns and methods reflecting safety and idempotency.",
            "Enrollment cancellation designed as resource deletion or a justified state transition.",
            "Every request in the new design self-complete, without session memory.",
          ],
        },
        hint: {
          ar: "اسأل عن كل فعل: ما المورد الذي ينشأ أو يتغير أو يختفي؟ غالبًا ستجد موردًا مختبئًا خلف الفعل، مثل التسجيل نفسه.",
          en: "Ask of each verb: what resource is created, changed, or removed? You will usually find a resource hiding behind the verb, such as the enrollment itself.",
        },
        solution: {
          language: "http",
          code: `# تشخيص: مسارات أفعال كلها POST تكسر الواجهة الموحدة.
# مفقود: قراءات آمنة/قابلة تخزين، دلالات قابلة تخمين، مساعدة وسطاء.
# ذاكرة جلسة (إن وجدت) كانت ستكسر عدم الحالة أيضًا.

# أعد تصميم حول موارد:
GET    /api/v1/courses                      # قائمة آمنة قابلة تخزين
POST   /api/v1/courses                      # إنشاء -> 201 + Location
POST   /api/v1/courses/{slug}/enrollments   # تسجيل مورد
DELETE /api/v1/enrollments/{id}             # إلغاء = حذف تسجيل
# بديل حين سجل يجب أن يستمر:
PATCH  /api/v1/enrollments/{id}             # {"status": "cancelled"}

# كل طلب يحمل Authorization + سياق كامل: بلا حالة.`,
          explanation: {
            ar: "الأفعال الأربعة اختزلت في موردين — الدورات والتسجيلات — ومناهج موحدة تستعيد الأمان والتخزين المؤقت وقابلية التخمين، مع بديل انتقال حالة حين يجب حفظ التاريخ.",
            en: "The four verbs reduce to two resources—courses and enrollments—and uniform methods restoring safety, caching, and guessability, with a state-transition alternative when history must persist.",
          },
        },
      },
      {
        title: {
          ar: "بناء رسالة طلب مكتملة وتحليلها برمجيًا",
          en: "Build a complete request message and parse it programmatically",
        },
        prompt: {
          ar: "اكتب دالة `JavaScript` تبني رسالة طلب `HTTP` نصية من منهج ومسار وترويسات وجسم، ودالة تحليل تعيد تفكيكها، ثم تحقق أن الطلب مكتمل ذاتيًا: يحمل هوية ونوع محتوى عند وجود جسم، ولا يعتمد على سياق خارجي.",
          en: "Write a JavaScript function building an HTTP request message string from method, path, headers, and body, and a parser taking it apart again, then verify the request is self-complete: it carries identity and a content type when a body exists, depending on no external context.",
        },
        requirements: {
          ar: [
            "سطر طلب صحيح الصيغة وترويسات مفصولة بسطر فارغ عن الجسم.",
            "التحليل يعيد المنهج والمسار والترويسات والجسم كما بُنيت.",
            "فحص اكتمال يرفض طلبًا بلا هوية أو جسمًا بلا `Content-Type`.",
            "طباعة نتائج الفحوص الثلاثة بوضوح.",
          ],
          en: [
            "A well-formed request line and headers separated from the body by a blank line.",
            "Parsing returns method, path, headers, and body as built.",
            "A completeness check rejecting a request without identity or a body without `Content-Type`.",
            "Print all three check results clearly.",
          ],
        },
        hint: {
          ar: "افصل الرسالة عند أول سطر فارغ مزدوج، ثم فكك السطر الأول بالمسافات وكل ترويسة عند أول نقطتين رأسيتين.",
          en: "Split the message at the first double blank line, then break the first line on spaces and each header at its first colon.",
        },
        solution: {
          language: "javascript",
          code: `function buildRequest(method, path, headers, body) {
  const lines = [method + " " + path + " HTTP/1.1"];
  for (const name of Object.keys(headers)) {
    lines.push(name + ": " + headers[name]);
  }
  return lines.join("\\r\\n") + "\\r\\n\\r\\n" + (body || "");
}

function parseRequest(raw) {
  const splitAt = raw.indexOf("\\r\\n\\r\\n");
  const head = raw.slice(0, splitAt).split("\\r\\n");
  const body = raw.slice(splitAt + 4);
  const parts = head[0].split(" ");
  const headers = {};
  for (const line of head.slice(1)) {
    const colon = line.indexOf(":");
    headers[line.slice(0, colon).toLowerCase()] =
      line.slice(colon + 1).trim();
  }
  return { method: parts[0], path: parts[1], headers, body };
}

function isSelfComplete(req) {
  if (!req.headers.authorization) return "missing identity";
  if (req.body && !req.headers["content-type"]) {
    return "body without Content-Type";
  }
  return "self-complete";
}

const raw = buildRequest("POST", "/api/v1/courses", {
  Host: "api.sanad-academy.example",
  Authorization: "Bearer demo-token",
  "Content-Type": "application/json",
}, JSON.stringify({ title: "Django Basics" }));
const parsed = parseRequest(raw);
console.log(parsed.method, parsed.path);
console.log(isSelfComplete(parsed));
console.log(isSelfComplete(parseRequest(
  buildRequest("GET", "/api/v1/courses", { Host: "x" }, ""))));`,
          explanation: {
            ar: "البناء والتحليل المتبادلان يثبتان أن الرسالة وحدة مكتملة قابلة للقراءة من أي وسيط، وفحص الاكتمال يجسد انعدام الحالة قاعدة قابلة للاختبار لا شعارًا.",
            en: "Round-trip building and parsing prove the message is a complete unit any intermediary can read, and the completeness check turns statelessness into a testable rule rather than a slogan.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`REST` أسلوب معماري من قيود تشتري خصائص: توسعًا وبساطة وتطورًا مستقلًا؛ احكم على كل كسر بقيد بسؤال ما الخاصية المفقودة.",
      "انعدام الحالة يعني أن كل طلب مكتمل ذاتيًا — هوية وسياق في الرسالة — بينما حالة المورد تعيش مشروعًا في قاعدة البيانات.",
      "الواجهة الموحدة تجعل الدلالات في الرسالة نفسها: منهج آمن ورمز واضح ونوع وسائط معلن يفهمها العميل والوسيط معًا.",
      "قابلية التخزين المؤقت المعلنة تسمح لطبقات كاملة بالإجابة نيابة عنك دون معرفة منطقك.",
      "اختر بين `REST` و`RPC` و`GraphQL` بحسب العملاء وشكل البيانات والتخزين المؤقت، والتزم دلالات أسلوبك مع استثناءات معلنة فقط.",
    ],
    takeawaysEn: [
      "REST is an architectural style of constraints buying properties: scale, simplicity, independent evolution; judge every broken constraint by asking which property was lost.",
      "Statelessness means every request is self-complete—identity and context in the message—while resource state legitimately lives in the database.",
      "The uniform interface puts semantics in the message itself: safe method, clear code, declared media type, understood by client and intermediary alike.",
      "Declared cacheability lets whole layers answer on your behalf without knowing your logic.",
      "Choose among REST, RPC, and GraphQL by clients, data shape, and caching, and honor your style's semantics with declared exceptions only.",
    ],
    glossary: [
      {
        term: "Architectural Style",
        definition: {
          ar: "مجموعة قيود تصميمية إذا التُزمت منحت النظام خصائص مرغوبة كالتوسع والتطور.",
          en: "A set of design constraints which, when honored, grant the system desirable properties like scale and evolution.",
        },
      },
      {
        term: "Statelessness",
        definition: {
          ar: "قيد يفرض أن يحمل كل طلب كل ما يلزم لفهمه دون ذاكرة جلسة خادمية بين الطلبات.",
          en: "The constraint that every request carries everything needed to understand it, with no server session memory between requests.",
        },
      },
      {
        term: "Uniform Interface",
        definition: {
          ar: "واجهة موحدة الدلالات: موارد بمعرّفات، معالجة بالتمثيلات، رسائل وصفية ذاتيًا، وروابط حالة.",
          en: "An interface with uniform semantics: identified resources, manipulation via representations, self-descriptive messages, and hypermedia.",
        },
      },
      {
        term: "Representation",
        definition: {
          ar: "صورة من حالة المورد في لحظة ما، مثل جسم `JSON`، تُقرأ وتُكتب بدل المورد نفسه مباشرة.",
          en: "A snapshot rendering of resource state, such as a JSON body, read and written instead of the resource itself.",
        },
      },
      {
        term: "Cacheability",
        definition: {
          ar: "إعلان الرد صراحة هل يجوز تخزينه وإعادة استخدامه، فيستطيع الوسطاء الإجابة نيابة عن الخادم.",
          en: "A response explicitly declaring whether it may be stored and reused, letting intermediaries answer for the server.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// rest-http-semantics-foundations-demo.js
// ابنِ وحلّل ودقّق رسائل HTTP مقابل قيود REST.
// لا يعتمد إطارًا: Node.js عادي، بلا اعتماديات.

function buildRequest(method, path, headers, body) {
  const lines = [method + " " + path + " HTTP/1.1"];
  for (const name of Object.keys(headers)) {
    lines.push(name + ": " + headers[name]);
  }
  return lines.join("\\r\\n") + "\\r\\n\\r\\n" + (body || "");
}

function parseMessage(raw) {
  const splitAt = raw.indexOf("\\r\\n\\r\\n");
  const head = raw.slice(0, splitAt).split("\\r\\n");
  const body = raw.slice(splitAt + 4);
  const headers = {};
  for (const line of head.slice(1)) {
    const colon = line.indexOf(":");
    headers[line.slice(0, colon).toLowerCase()] =
      line.slice(colon + 1).trim();
  }
  return { startLine: head[0], headers, body };
}

const SAFE_METHODS = new Set(["GET", "HEAD", "OPTIONS", "TRACE"]);

function auditRequest(raw) {
  const msg = parseMessage(raw);
  const method = msg.startLine.split(" ")[0];
  const findings = [];
  findings.push("method " + method +
    (SAFE_METHODS.has(method) ? " is safe" : " may change state"));
  findings.push(msg.headers.authorization
    ? "identity travels with the request (stateless)"
    : "NO identity header: server would need session memory");
  if (msg.body && !msg.headers["content-type"]) {
    findings.push("body without Content-Type: not self-descriptive");
  } else {
    findings.push("message is self-descriptive");
  }
  return findings;
}

function auditResponse(raw) {
  const msg = parseMessage(raw);
  const status = Number(msg.startLine.split(" ")[1]);
  const findings = ["status " + status];
  findings.push(msg.headers["cache-control"]
    ? "cacheability declared: " + msg.headers["cache-control"]
    : "cacheability NOT declared: intermediaries must guess");
  findings.push(msg.headers.etag
    ? "ETag present for conditional revalidation"
    : "no ETag: revalidation impossible");
  return findings;
}

const request = buildRequest(
  "GET", "/api/v1/courses/django-basics",
  {
    Host: "api.sanad-academy.example",
    Accept: "application/json",
    Authorization: "Bearer demo-token",
  }, "");
console.log("== request audit ==");
for (const line of auditRequest(request)) console.log("-", line);

const response = [
  "HTTP/1.1 200 OK",
  "Content-Type: application/json; charset=utf-8",
  "Cache-Control: public, max-age=300",
  'ETag: "course-django-basics-v42"',
  "",
  JSON.stringify({ slug: "django-basics", lessons_count: 21 }),
].join("\\r\\n");
console.log("== response audit ==");
for (const line of auditResponse(response)) console.log("-", line);

const parsed = parseMessage(response);
console.log("parsed body:", JSON.parse(parsed.body));`,
    quiz: [
      {
        questionAr:
          "واجهة تستخدم ملف تعريف ارتباط تحمل معرّف جلسة، وبيانات الجلسة في ذاكرة عملية الخادم، فإذا أُعيد تشغيل العملية خرج كل المستخدمين. أي قيد مكسور وما الخاصية المفقودة؟",
        questionEn:
          "An API uses a cookie carrying a session id with session data in server process memory; restarting the process logs everyone out. Which constraint is broken and which property is lost?",
        optionsAr: [
          "قابلية التخزين المؤقت؛ فقدت الردود قابليتها لإعادة الاستخدام",
          "انعدام الحالة؛ فقدت نسخ الخادم قابليتها للتبادل والتوسع الأفقي",
          "العميل/الخادم؛ فقدت الواجهة الأمامية استقلالها",
          "النظام الطبقي؛ فقد الوسطاء قدرتهم على التدخل",
        ],
        optionsEn: [
          "Cacheability; responses lost reusability",
          "Statelessness; server instances lost interchangeability and horizontal scaling",
          "Client-server; the frontend lost independence",
          "Layered system; intermediaries lost the ability to intervene",
        ],
        answer: 1,
        explanationAr:
          "اعتماد معنى الطلب على ذاكرة عملية واحدة هو كسر انعدام الحالة بعينه، وثمنه فقدان تبادل النسخ والتوسع خلف موازن أحمال دون جلسات لاصقة.",
        explanationEn:
          "Request meaning depending on one process's memory is exactly broken statelessness, costing instance interchangeability and scaling behind a load balancer without sticky sessions.",
      },
      {
        questionAr:
          "فريق يصمم واجهة عامة لعملاء جوال وويب لا يتحكم في إصداراتهم، وبياناته دورات ودروس مستقرة، والتخزين المؤقت مهم لخفض الكلفة. ما الاختيار الأقوى تبريرًا؟",
        questionEn:
          "A team designs a public API for mobile and web clients whose versions it does not control; data is stable courses and lessons, and caching matters for cost. What is the best-justified choice?",
        optionsAr: [
          "`RPC` لأن الأفعال أوضح من الموارد دائمًا",
          "`GraphQL` لأن كل واجهة حديثة يجب أن تكون رسم بيانات",
          "واجهة `POST` واحدة تستقبل أوامر نصية مرنة",
          "`REST` حول الموارد بدلالات `HTTP` موحدة وتخزين مؤقت معلن",
        ],
        optionsEn: [
          "RPC because verbs are always clearer than resources",
          "GraphQL because every modern API must be a data graph",
          "One POST endpoint receiving flexible text commands",
          "REST around resources with uniform HTTP semantics and declared caching",
        ],
        answer: 3,
        explanationAr:
          "عملاء غير متحكم فيهم وكيانات مستقرة وحاجة تخزين مؤقت هي مجال `REST` الطبيعي؛ البدائل تخسر التخزين الوسيط أو تضيف تعقيد خادم دون مكسب مقابل هنا.",
        explanationEn:
          "Uncontrolled clients, stable entities, and caching needs are REST's natural territory; the alternatives forfeit intermediary caching or add server complexity without matching gain here.",
      },
      {
        questionAr:
          "رد `GET` لقائمة دورات عامة لا يحمل `Cache-Control` ولا `ETag`، فكل طلب يصل إلى قاعدة البيانات رغم أن البيانات تتغير مرة يوميًا. ما التشخيص الدقيق؟",
        questionEn:
          "A GET response for a public course list carries no `Cache-Control` and no `ETag`, so every request hits the database although data changes once a day. What is the precise diagnosis?",
        optionsAr: [
          "قيد قابلية التخزين المؤقت غير محقق: الرد لا يعلن جواز تخزينه فلا يستطيع وسيط الإجابة نيابة عن الخادم",
          "المنهج خاطئ ويجب أن يكون `POST` حتى يعمل التخزين",
          "المسار يحتاج رقم إصدار حتى تُخزن الردود",
          "الجسم بصيغة `JSON` لا يقبل التخزين المؤقت أصلًا",
        ],
        optionsEn: [
          "The cacheability constraint is unmet: the response does not declare storability, so no intermediary can answer for the server",
          "The method is wrong and must be POST for caching to work",
          "The path needs a version number before responses can be cached",
          "JSON bodies cannot be cached at all",
        ],
        answer: 0,
        explanationAr:
          "التخزين المؤقت يحتاج إعلانًا صريحًا في الرد؛ بدونه يمتنع الوسطاء احتياطًا. `GET` هو المنهج الصحيح القابل للتخزين، و`JSON` يُخزن عاديًا.",
        explanationEn:
          "Caching needs explicit declaration in the response; without it intermediaries abstain cautiously. GET is the correct cacheable method, and JSON caches normally.",
      },
      {
        questionAr:
          "مطوّر يقول: «واجهتنا `REST` لأنها تعيد `JSON` وتستخدم `HTTP`» بينما مساراتها `/api/doLogin` و`/api/fetchUserData` وكلها `POST`. ما الرد الهندسي الأدق؟",
        questionEn:
          "A developer says: 'Our API is REST because it returns JSON over HTTP,' while its paths are `/api/doLogin` and `/api/fetchUserData`, all POST. What is the most accurate engineering reply?",
        optionsAr: [
          "صحيح؛ `JSON` فوق `HTTP` هو تعريف `REST`",
          "المشكلة فقط في تسمية المسارات ويكفي تغييرها",
          "هذا `RPC` متنكر: لا موارد ولا واجهة موحدة، فخسرت الأمان والتخزين وقابلية التخمين رغم `JSON`",
          "الحل إضافة `GraphQL` فوق المسارات نفسها",
        ],
        optionsEn: [
          "Correct; JSON over HTTP is the definition of REST",
          "Only path naming is wrong; renaming suffices",
          "This is disguised RPC: no resources or uniform interface, losing safety, caching, and guessability despite JSON",
          "The fix is adding GraphQL over the same paths",
        ],
        answer: 2,
        explanationAr:
          "`REST` قيود لا صيغة بيانات؛ أفعال `POST` الشاملة تكسر الواجهة الموحدة فتضيع خصائصها، وتغيير الأسماء دون مناهج وموارد لا يستعيد شيئًا.",
        explanationEn:
          "REST is constraints, not a data format; all-POST verbs break the uniform interface and lose its properties, and renaming without methods and resources restores nothing.",
      },
    ],
  },
  {
    slug: "rest-resources-uri-design",
    titleAr:
      "نمذجة الموارد وتصميم `URI`: أسماء ومسارات يقدر العميل على تخمينها",
    titleEn:
      "Resource modeling and URI design: names and paths clients can guess",
    summaryAr:
      "الدرس الثاني في وحدة أساسيات `REST`، ويفترض إتمام `JavaScript`/`TypeScript` ويفضّل أساسيات باك إند (`Node.js` أو `Django`) ضمن المسار الموجّه لهذه الدورة المتوسطة. هنا تتحول قيود الدرس الأول إلى حرفة يومية: كيف تستخرج الموارد من مجال الأعمال، وتسمّي المجموعات والعناصر بأسماء جمع ثابتة، وتقرر عمق التداخل (`Nesting`) دون مسارات لا نهائية، وتختار بين المعرّفات الرقمية و`UUID` والـ`slug` القابل للقراءة، وتفصل ما ينتمي إلى المسار عما ينتمي إلى سلسلة الاستعلام (`Query String`). الهدف أن يستطيع عميل رأى نقطة نهائية واحدة أن يخمن بقية الواجهة، وأن تبقى المسارات مستقرة سنوات لأنها عقد عام لا تفصيل تنفيذي.",
    summaryEn:
      "The second lesson in the REST foundations unit, assuming JavaScript/TypeScript completed and ideally backend basics (Node.js or Django) in this intermediate course's guided path. Here the first lesson's constraints become daily craft: how to extract resources from the business domain, name collections and items with stable plural nouns, decide nesting depth without endless paths, choose among numeric ids, UUIDs, and readable slugs, and separate what belongs in the path from what belongs in the query string. The goal is a client who has seen one endpoint guessing the rest of the API, and paths staying stable for years because they are a public contract, not an implementation detail.",
    duration: "130 دقيقة",
    source: "https://developer.mozilla.org/en-US/docs/Web/URI",
    prerequisitesAr: [
      "درس دلالات `HTTP` وأسلوب `REST` السابق: القيود والواجهة الموحدة وانعدام الحالة.",
      "إتمام `JavaScript`/`TypeScript` في المسار الموجّه، ويفضّل أساسيات باك إند (`Node.js` أو `Django`).",
      "فهم أولي لبنية عنوان الويب: مخطط ومضيف ومسار وسلسلة استعلام.",
    ],
    prerequisitesEn: [
      "The previous lesson on HTTP semantics and the REST style: constraints, uniform interface, statelessness.",
      "JavaScript/TypeScript completed in the guided path, ideally with backend basics (Node.js or Django).",
      "A first understanding of web address structure: scheme, host, path, and query string.",
    ],
    objectivesAr: [
      "استخراج الموارد من مجال الأعمال والتمييز بين المورد وتمثيله وجدول قاعدة البيانات.",
      "تسمية المجموعات والعناصر بأسماء جمع متسقة وخالية من الأفعال وأسماء التقنيات.",
      "تحديد عمق تداخل عملي والتحول إلى مسارات مسطحة بمراجع صريحة عند الحاجة.",
      "المفاضلة بين المعرّف الرقمي و`UUID` والـ`slug` من حيث التسرب والتخمين والاستقرار.",
      "الفصل بين معلمات المسار ومعلمات الاستعلام بمعايير هوية مقابل تصفية واختيار عرض.",
    ],
    objectivesEn: [
      "Extract resources from the business domain and distinguish resource, representation, and database table.",
      "Name collections and items with consistent plural nouns free of verbs and technology names.",
      "Set practical nesting depth and switch to flat paths with explicit references when needed.",
      "Weigh numeric id, UUID, and slug on leakage, guessability, and stability.",
      "Separate path parameters from query parameters by identity versus filtering and view selection.",
    ],
    explanationAr: [
      "**المورد** (`Resource`) هو أي مفهوم في مجال الأعمال يستحق هوية مستقلة: دورة، درس، تسجيل، تقدم متعلم، شهادة. ليس بالضرورة جدولًا في قاعدة البيانات — فقد يجمع مورد واحد جداول عدة، وقد ينتج جدول واحد موارد عدة بحسب الجمهور — وليس التمثيل الذي ترسله؛ فالمورد هو المفهوم، والتمثيل (`Representation`) صورته في `JSON` أو غيره في لحظة ما، و`URI` اسمه الدائم الذي يشير إليه العملاء والروابط والسجلات. هذا الفصل الثلاثي هو ما يمنحك حرية التطور: تغيّر مخطط قاعدة البيانات، وتضيف تمثيلًا جديدًا، ويبقى اسم المورد ثابتًا. حين تصمم، ابدأ من لغة المجال التي يتكلمها أصحاب المنتج والمستخدمون — «دورة» و«تسجيل» و«شهادة» — لا من أسماء جداول أو أصناف برمجية، لأن العقد العام يجب أن يشبه المشكلة لا التنفيذ.",
      "قواعد التسمية بسيطة وصارمة في آن: **أسماء جمع** للمجموعات (`/courses` لا `/course`)، و**لا أفعال** في المسار لأن المنهج يحمل الفعل (`GET /courses` لا `/getCourses`)، و**حروف صغيرة وشرطات** بين الكلمات (`/learning-paths`)، و**لا امتدادات ملفات** (`.json`) لأن نوع الوسائط يعلنه التفاوض في الترويسات كما سيأتي، و**لا أسماء تقنيات** تتقادم (`/php-courses` يصبح كذبة بعد إعادة الكتابة). الاتساق أهم من أي قاعدة مفردة: واجهة تخلط الجمع والمفرد والشرطات السفلية والعليا تجبر العميل على حفظ كل مسار بدل تخمينه، وتحوّل الواجهة الموحدة إلى قائمة استثناءات. وثّق اتفاقية التسمية في دليل أسلوب الواجهة وراجع كل نقطة جديدة ضدها، كما تفعل أكاديمية سند في عقد `docs/api-contract/openapi.yaml` حيث المسارات أسماء موارد مستقرة لا انعكاس لبنية ملفات الباك إند.",
      "**التداخل** (`Nesting`) يعبّر عن علاقة احتواء حقيقية: دروس دورة تحت `/courses/{slug}/lessons` لأن الدرس في سياق دورته، وتسجيلات متعلم تحت `/learners/{id}/enrollments`. لكن التداخل العميق يتحول عبئًا: مسار مثل `/courses/{a}/units/{b}/lessons/{c}/quizzes/{d}` يجبر العميل على معرفة سلسلة آباء كاملة للوصول إلى عنصر له هوية مستقلة، ويضاعف نقاط النهائية لكل سياق وصول. القاعدة العملية الشائعة: **مستويان كحد أقصى** في الغالب، ثم مسار مسطح للعنصر نفسه (`/lessons/{id}`) مع مرجع صريح لأبيه في التمثيل (`course_slug`)، وتصفية بالاستعلام عند الحاجة (`/lessons?course=django-basics`). اسأل: هل يستطيع العنصر العيش والوصول إليه مستقلًا؟ إن نعم فله مسار مسطح، والتداخل يبقى لعرض المجموعة في سياق أبيها وإنشاء عناصر جديدة داخله.",
      "أما **المعرّفات** فقرار أمني وتجريبي معًا. المعرّف الرقمي المتسلسل بسيط وقصير لكنه يسرّب حجم أعمالك ويسهّل تعداد الموارد (`Enumeration`) بتجربة أرقام متتالية، فيصبح فحص الصلاحيات على كل طلب خط الدفاع الوحيد — وهو واجب أصلًا لكن لا تمنح المهاجم خريطة مجانية. `UUID` يخفي التسلسل ويصلح للأنظمة الموزعة لكنه طويل وقبيح في الروابط والسجلات. الـ`slug` المقروء (`django-basics`) ممتاز للموارد العامة التسويقية ولتحسين محركات البحث، لكنه يحتاج سياسة تغيير: إذا تغيّر عنوان الدورة فهل يتغير الـ`slug` ويكسر الروابط المنشورة؟ الحل الناضج غالبًا مزيج: `slug` ثابت لا يتغير بعد النشر للموارد العامة، ومعرّف غير قابل للتخمين للموارد الخاصة، وتحويلات (`301`) عند أي تغيير اضطراري. وأخيرًا افصل **المسار عن الاستعلام**: المسار للهوية والتسلسل الهرمي (`/courses/{slug}/lessons`)، والاستعلام للتصفية والترتيب والترقيم واختيار العرض (`?level=beginner&sort=-created_at&page=2`)؛ فما يغيّر **أي مورد** هذا ينتمي للمسار، وما يغيّر **أي مجموعة جزئية أو عرض** ينتمي للاستعلام.",
    ],
    explanationEn: [
      "A **resource** is any business-domain concept deserving its own identity: a course, lesson, enrollment, learner progress, certificate. It is not necessarily a database table—one resource may join several tables, and one table may yield several resources for different audiences—nor is it the representation you send; the resource is the concept, the representation its JSON or other rendering at a moment, and the URI its durable name referenced by clients, links, and logs. This three-way separation buys evolution freedom: change the database schema, add a new representation, and the resource name stays. When designing, start from the domain language product owners and users speak—'course', 'enrollment', 'certificate'—not table or class names, because the public contract should resemble the problem, not the implementation.",
      "Naming rules are simple and strict at once: **plural nouns** for collections (`/courses`, not `/course`), **no verbs** in the path because the method carries the verb (`GET /courses`, not `/getCourses`), **lowercase with hyphens** between words (`/learning-paths`), **no file extensions** (`.json`) because media type is declared by header negotiation as coming lessons show, and **no technology names** that age (`/php-courses` becomes a lie after a rewrite). Consistency beats any single rule: an API mixing plural and singular, underscores and hyphens, forces clients to memorize every path instead of guessing, turning the uniform interface into a list of exceptions. Document the naming convention in an API style guide and review every new endpoint against it, as Sanad Academy does in its `docs/api-contract/openapi.yaml` contract where paths are stable resource names, not a reflection of backend file structure.",
      "**Nesting** expresses a real containment relationship: a course's lessons under `/courses/{slug}/lessons` because the lesson sits in its course's context, a learner's enrollments under `/learners/{id}/enrollments`. But deep nesting becomes a burden: a path like `/courses/{a}/units/{b}/lessons/{c}/quizzes/{d}` forces clients to know a whole ancestor chain to reach an item with its own identity, and multiplies endpoints per access context. The common practical rule: **two levels at most** usually, then a flat path for the item itself (`/lessons/{id}`) with an explicit parent reference in the representation (`course_slug`), and query filtering when needed (`/lessons?course=django-basics`). Ask: can the item live and be reached independently? If yes it gets a flat path, and nesting remains for listing the collection in its parent's context and creating new items inside it.",
      "Identifiers, finally, are a security and experience decision together. Sequential numeric ids are simple and short but leak business volume and ease enumeration by trying consecutive numbers, making per-request authorization the only line of defense—which is mandatory anyway, but do not hand attackers a free map. UUIDs hide sequence and suit distributed systems but are long and ugly in links and logs. Readable slugs (`django-basics`) excel for public, marketing-facing resources and search engines, but need a change policy: if the course title changes, does the slug change and break published links? The mature answer is often a mix: an immutable-after-publish slug for public resources, an unguessable id for private ones, and redirects (301) for any forced change. And separate **path from query**: path for identity and hierarchy (`/courses/{slug}/lessons`), query for filtering, sorting, pagination, and view selection (`?level=beginner&sort=-created_at&page=2`); what changes **which resource** this is belongs in the path, what changes **which subset or view** belongs in the query.",
    ],
    sections: [
      {
        title: {
          ar: "من مجال الأعمال إلى قائمة موارد",
          en: "From business domain to a resource list",
        },
        paragraphs: {
          ar: [
            "ابدأ بجمل المجال: «المتعلم يسجّل في دورة، يكمل دروسًا، يجتاز اختبارات، ويحصل على شهادة». الأسماء المرشحة موارد: متعلم، دورة، درس، اختبار، شهادة — ولاحظ أن «يسجّل» الفعل يخفي موردًا هو **التسجيل** (`Enrollment`) له حالة وتاريخ ودرجة إكمال، وأن «يكمل» يخفي **تقدمًا** (`Progress`) قد يستحق موردًا مستقلًا. القاعدة: كل مفهوم له هوية ودورة حياة وحالة تتغير عبر الزمن مرشح مورد؛ وكل فعل ينتج حالة قابلة للاستعلام لاحقًا مرشح مورد مختبئ. في المقابل، القيم البسيطة التي لا هوية لها — مستوى الدورة، لغة الدرس — تبقى حقولًا في تمثيل موردها لا موارد مستقلة، إلا إذا نمت لها دورة حياة خاصة بها.",
            "ثم اختبر كل مرشح بأسئلة الحرفة: هل سيشير إليه العملاء برابط مباشر؟ هل له صلاحيات مختلفة عن أبيه؟ هل يتغير بوتيرة مختلفة؟ هل يحتاج تاريخًا وتدقيقًا؟ إجابة نعم واحدة قوية تبرر موردًا مستقلًا بمسار مسطح، بينما يبقى ما عداه حقلًا أو مجموعة متداخلة. هذا التمرين قبل كتابة أي شيفرة يمنع الخطأين المتقابلين: واجهة عملاقة بمورد واحد يحمل كل شيء في تمثيل ضخم، وواجهة مفتتة بموارد لكل حقل تجبر العميل على عشرات الطلبات لتجميع شاشة واحدة. النتيجة قائمة موارد قصيرة بلغة المجال تصلح أساسًا لعقد `OpenAPI` ومراجعة فريق كاملة قبل التنفيذ.",
          ],
          en: [
            "Start from domain sentences: 'a learner enrolls in a course, completes lessons, passes quizzes, and earns a certificate.' Candidate resource nouns: learner, course, lesson, quiz, certificate—and notice the verb 'enrolls' hides a resource, the **enrollment**, with status, dates, and completion degree, while 'completes' hides **progress** that may deserve its own resource. The rule: every concept with identity, lifecycle, and state changing over time is a resource candidate; every verb producing later-queryable state is a hidden-resource candidate. Conversely, simple values without identity—course level, lesson language—stay fields in their resource's representation, unless they grow a lifecycle of their own.",
            "Then test each candidate with craft questions: will clients link to it directly? Does it have different permissions from its parent? Does it change at a different rate? Does it need history and audit? One strong yes justifies an independent resource with a flat path; the rest stays a field or nested set. This exercise before any code prevents the twin errors: a giant API with one resource carrying everything in a huge representation, and a fragmented API with a resource per field forcing dozens of requests to assemble one screen. The result is a short domain-language resource list fit to ground an OpenAPI contract and a full team review before implementation.",
          ],
        },
        code: {
          language: "http",
          snippet: `# جملة مجال -> موارد (أسماء + موارد مخفية)
# "متعلم يسجل في كورس، يكمل دروسًا، يكسب شهادة"

GET    /api/v1/courses                      # collection
GET    /api/v1/courses/django-basics        # عنصر بـslug مقروء
GET    /api/v1/courses/django-basics/lessons  # مجموعة متداخلة
GET    /api/v1/lessons/4821                 # مسار عنصر مسطح
POST   /api/v1/courses/django-basics/enrollments  # مورد مخفي
GET    /api/v1/enrollments/9182             # تسجيل له حياة خاصة
GET    /api/v1/learners/me/progress         # تقدم كمورد
GET    /api/v1/certificates/7f3a-91bc       # معرّف غير قابل تخمين، خاص`,
          explanation: {
            ar: "أسماء المجال والأفعال المنتجة لحالة تتحول إلى موارد بمسارات جمع متسقة، والتسجيل والتقدم موارد مستقلة لا مجرد أفعال عابرة.",
            en: "Domain nouns and state-producing verbs become resources with consistent plural paths; enrollment and progress are independent resources, not passing verbs.",
          },
          expectedOutput: `# كل مسار قابل تخمين من الأول:
# أسماء جمع، بلا أفعال، هوية في مسار، سياق بتداخل`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اكتب المسارات قبل الجداول",
            en: "Tip: write paths before tables",
          },
          body: {
            ar: "صمّم قائمة الموارد والمسارات على ورقة بلغة المجال وراجعها مع فريق المنتج والواجهة قبل مخطط قاعدة البيانات؛ فالمسارات عقد عام يعيش سنوات، بينما الجداول تفصيل داخلي تستطيع تغييره غدًا دون كسر عميل واحد.",
            en: "Design the resource and path list on paper in domain language and review it with product and frontend teams before the database schema; paths are a public contract living for years, while tables are an internal detail you can change tomorrow without breaking one client.",
          },
        },
      },
      {
        title: {
          ar: "عمق التداخل ومتى تتحول إلى مسار مسطح",
          en: "Nesting depth and when to go flat",
        },
        paragraphs: {
          ar: [
            "التداخل الجيد يعبّر عن **احتواء وسياق إنشاء**: قائمة دروس دورة وإنشاء درس داخلها عمليتان تنتميان طبيعيًا تحت الدورة. لكنه يفسد حين يصبح سلسلة ملكية إلزامية للوصول إلى عنصر معروف الهوية؛ فعميل يعرف معرّف الدرس لا يجب أن يحتاج معرفة دورته ووحدته لجلبه، ولا أن تنكسر روابطه إذا نُقل الدرس بين وحدتين. الحل طبقتان: مجموعة متداخلة للعرض والإنشاء في سياق الأب، ومسار مسطح للعنصر نفسه للقراءة والتعديل والحذف، مع حقل مرجع في التمثيل يربطه بأبيه الحالي. هكذا تحصل على سياق مريح دون أسر الهوية داخل التسلسل الهرمي.",
            "انتبه أيضًا لدلالة الغياب في المسارات المتداخلة: `GET /courses/nope/lessons` — هل الدورة غائبة أم قائمة دروسها فارغة؟ الرد الصحيح `404` لأن مورد السياق نفسه غير موجود، بينما دورة موجودة بلا دروس تعيد `200` وقائمة فارغة. هذا التمييز يبدو صغيرًا لكن العملاء يبنون عليه منطق واجهات كاملًا. وكل مستوى تداخل إضافي يضيف فحص وجود وصلاحيات لكل أب في السلسلة؛ فإذا لم يكن الأب جزءًا حقيقيًا من هوية الابن وصلاحياته، فالتداخل كلفة بلا مكسب. القاعدة المختصرة: تداخل لمستوى واحد غالبًا، ومستويين نادرًا، وأكثر من ذلك علامة إعادة تصميم.",
          ],
          en: [
            "Good nesting expresses **containment and creation context**: listing a course's lessons and creating a lesson inside it naturally belong under the course. It spoils when it becomes a mandatory ownership chain for reaching an item of known identity; a client knowing a lesson id should not need its course and unit to fetch it, nor should links break if the lesson moves between units. The answer is two layers: a nested set for listing and creating in parent context, and a flat path for the item itself for read, update, and delete, with a reference field in the representation linking it to its current parent. You get comfortable context without imprisoning identity inside the hierarchy.",
            "Mind absence semantics in nested paths too: `GET /courses/nope/lessons`—is the course missing or its lesson list empty? The correct reply is 404 because the context resource itself does not exist, while an existing course with no lessons returns 200 and an empty list. This distinction looks small but clients build whole interface logic on it. Each extra nesting level also adds existence and permission checks for every ancestor; if the parent is not truly part of the child's identity and permissions, nesting is cost without gain. The short rule: one level usually, two rarely, more than that is a redesign signal.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `// موجه صغير يعرض تصميم مجموعة متداخلة + عنصر مسطح.
const routes = [
  { method: "GET", pattern: "/courses/:slug/lessons",
    handler: (p) => "lessons of " + p.slug },
  { method: "POST", pattern: "/courses/:slug/lessons",
    handler: (p) => "create lesson in " + p.slug },
  { method: "GET", pattern: "/lessons/:id",
    handler: (p) => "lesson " + p.id + " (flat, no ancestors needed)" },
  { method: "DELETE", pattern: "/lessons/:id",
    handler: (p) => "delete lesson " + p.id },
];

function match(method, path) {
  const parts = path.split("/").filter(Boolean);
  for (const route of routes) {
    if (route.method !== method) continue;
    const pattern = route.pattern.split("/").filter(Boolean);
    if (pattern.length !== parts.length) continue;
    const params = {};
    let ok = true;
    pattern.forEach((seg, i) => {
      if (seg.startsWith(":")) params[seg.slice(1)] = parts[i];
      else if (seg !== parts[i]) ok = false;
    });
    if (ok) return route.handler(params);
  }
  return "404 no such route";
}

console.log(match("GET", "/courses/django-basics/lessons"));
console.log(match("GET", "/lessons/4821"));
console.log(match("DELETE", "/lessons/4821"));
console.log(match("GET", "/courses/a/units/b/lessons/c"));`,
          explanation: {
            ar: "موجّه مصغر يجسد الطبقتين: مجموعة متداخلة لسياق الأب، ومسار مسطح للعنصر بهويته وحدها، ورفض للسلاسل العميقة.",
            en: "A miniature router embodying the two layers: nested set for parent context, flat path for the item by its identity alone, and refusal of deep chains.",
          },
          expectedOutput: `lessons of django-basics
lesson 4821 (flat, no ancestors needed)
delete lesson 4821
404 no such route`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: التداخل ليس نموذج صلاحيات",
            en: "Warning: nesting is not a permission model",
          },
          body: {
            ar: "وجود درس تحت دورة في المسار لا يعني أن صلاحية الدورة تكفي أو تلزم للدرس؛ افحص صلاحية العنصر نفسه دائمًا، ولا تفترض أن معرفة سلسلة الآباء دليل تخويل. المسار عنوان لا مفتاح.",
            en: "A lesson sitting under a course in the path does not mean course permission suffices or is required for the lesson; always check the item's own permission, and never treat knowing the ancestor chain as authorization. A path is an address, not a key.",
          },
        },
      },
      {
        title: {
          ar: "المعرّفات والـ`slug` وفصل المسار عن الاستعلام",
          en: "Identifiers, slugs, and separating path from query",
        },
        paragraphs: {
          ar: [
            "اختر المعرّف بحسب **جمهور المورد وحساسيته**. الموارد العامة التسويقية — دورات منشورة، مقالات — تستفيد من `slug` مقروء يشاركه البشر ويفهمه محرك البحث، بشرط تثبيته بعد النشر ومعالجة التعارضات بلاحقة رقمية وتحويل القديم إلى الجديد عند الاضطرار. الموارد الخاصة — تسجيلات، شهادات، فواتير — تستحق معرّفًا غير قابل للتخمين حتى لا يتحول تعداد الأرقام إلى استكشاف مجاني لبيانات الآخرين، مع بقاء فحص الصلاحيات واجبًا في كل طلب مهما كان المعرّف غامضًا؛ فالغموض طبقة إضافية لا بديل عن التخويل. والمعرّف الرقمي المتسلسل يبقى مقبولًا للموارد العامة غير الحساسة حين لا يهم تسرب الحجم، لكن قرر ذلك بوعي لا بالافتراض.",
            "وفصل المسار عن الاستعلام يحسم أسئلة يومية كثيرة: مستوى الدورة تصفية (`/courses?level=beginner`) لا مسار (`/courses/beginner` يوحي بمورد اسمه beginner)، ولغة التمثيل تفاوض ترويسات أو استعلام صريح عند الحاجة، والترتيب والترقيم استعلام دائمًا لأنهما اختيار عرض لا هوية. اختبار سريع: إذا حذفت المعلمة هل يبقى المورد نفسه موجودًا بمعنى واضح؟ إن نعم فهي استعلام غالبًا. وإذا كانت القيمة جزءًا من اسم المورد الذي يشاركه الناس ويربطونه، فهي مسار. التزم الاختبار باتساق، لأن العميل الذي يرى التصفية مرة في المسار ومرة في الاستعلام سيتوقف عن التخمين ويبدأ بالحفظ والشكوى.",
          ],
          en: [
            "Choose identifiers by the resource's **audience and sensitivity**. Public marketing resources—published courses, articles—benefit from a readable slug humans share and search engines understand, provided it is frozen after publishing, conflicts get numeric suffixes, and forced changes redirect old to new. Private resources—enrollments, certificates, invoices—deserve unguessable ids so number enumeration does not become free exploration of others' data, while permission checks remain mandatory on every request however obscure the id; obscurity is an extra layer, not an authorization substitute. Sequential numeric ids stay acceptable for public, non-sensitive resources when volume leakage does not matter, but decide that consciously, not by default.",
            "Separating path from query settles many daily questions: course level is filtering (`/courses?level=beginner`), not a path (`/courses/beginner` implies a resource named beginner); representation language is header negotiation or explicit query when needed; sorting and pagination are always query because they select a view, not an identity. A quick test: if you remove the parameter, does the same resource still exist with clear meaning? If yes, it is probably query. If the value is part of the resource name people share and link, it is path. Apply the test consistently, because a client seeing filtering once in path and once in query stops guessing and starts memorizing and complaining.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `// توليد slug بمعالجة تصادم + عرض تقسيم مسار/استعلام.
function slugify(title) {
  return title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9\\s-]/g, "")
    .trim()
    .replace(/\\s+/g, "-")
    .replace(/-+/g, "-");
}

function uniqueSlug(title, taken) {
  const base = slugify(title) || "course";
  if (!taken.has(base)) return base;
  let n = 2;
  while (taken.has(base + "-" + n)) n += 1;
  return base + "-" + n;
}

const taken = new Set(["django-basics", "django-basics-2"]);
console.log(uniqueSlug("Django Basics!", taken));
console.log(uniqueSlug("REST & OpenAPI: Design First", taken));

// مسار = هوية، استعلام = اختيار مجموعة فرعية/عرض.
function describe(url) {
  const u = new URL(url, "https://api.sanad-academy.example");
  const query = Object.fromEntries(u.searchParams.entries());
  return { path: u.pathname, query };
}
console.log(describe("/api/v1/courses?level=beginner&sort=-created_at"));
console.log(describe("/api/v1/courses/django-basics/lessons"));`,
          explanation: {
            ar: "توليد `slug` مقروء مع حل التعارضات بلاحقة، وفصل برمجي بين مسار الهوية واستعلام اختيار المجموعة الجزئية والعرض.",
            en: "Readable slug generation with suffix collision handling, and a programmatic split between identity path and subset/view query.",
          },
          expectedOutput: `django-basics-3
rest-openapi-design-first
{
  path: '/api/v1/courses',
  query: { level: 'beginner', sort: '-created_at' }
}
{ path: '/api/v1/courses/django-basics/lessons', query: {} }`,
        },
        table: {
          title: {
            ar: "جدول قرار: اختيار معرّف المورد",
            en: "Decision table: choosing a resource identifier",
          },
          headers: {
            ar: ["نوع المورد", "المعرّف الأنسب", "المكسب", "الحذر المطلوب"],
            en: [
              "Resource kind",
              "Best identifier",
              "Gain",
              "Caution required",
            ],
          },
          rows: [
            {
              cellsAr: [
                "عام تسويقي يُشارك ويُفهرس",
                "`slug` مقروء ثابت",
                "روابط بشرية وثقة ومحركات بحث",
                "تثبيت بعد النشر وتحويلات عند التغيير",
              ],
              cellsEn: [
                "Public, marketed, shared and indexed",
                "Stable readable slug",
                "Human links, trust, search engines",
                "Freeze after publish; redirects on change",
              ],
            },
            {
              cellsAr: [
                "خاص حساس لمتعلم بعينه",
                "معرّف غير قابل للتخمين",
                "لا تعداد ولا تسرب حجم",
                "فحص صلاحيات واجب رغم الغموض",
              ],
              cellsEn: [
                "Private and sensitive to one learner",
                "Unguessable id",
                "No enumeration or volume leakage",
                "Permission checks mandatory despite obscurity",
              ],
            },
            {
              cellsAr: [
                "عام غير حساس داخلي الحجم",
                "رقمي متسلسل",
                "بساطة وقصر وسهولة تتبع",
                "قبول واعٍ بتسرب الحجم والتعداد",
              ],
              cellsEn: [
                "Public, non-sensitive, internal volume",
                "Sequential numeric",
                "Simplicity, brevity, easy tracing",
                "Conscious acceptance of leakage and enumeration",
              ],
            },
            {
              cellsAr: [
                "موزع يُنشأ في أماكن عدة",
                "`UUID`",
                "إنشاء دون تنسيق مركزي",
                "طول وقبح في الروابط والسجلات",
              ],
              cellsEn: [
                "Distributed, created in many places",
                "UUID",
                "Creation without central coordination",
                "Length and ugliness in links and logs",
              ],
            },
            {
              cellsAr: [
                "يحتاج وجهين عامًا وخاصًا",
                "`slug` عام + معرّف خاص داخلي",
                "أفضل الوجهين معًا",
                "حسم أيهما يظهر في كل تمثيل",
              ],
              cellsEn: [
                "Needs public and private faces",
                "Public slug + private internal id",
                "Best of both faces",
                "Decide which appears in each representation",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: الغموض ليس تخويلًا",
            en: "Security: obscurity is not authorization",
          },
          body: {
            ar: "معرّف غير قابل للتخمين يبطئ الاستكشاف لكنه لا يمنع من حصل على الرابط من الوصول إن غاب فحص الصلاحيات. كل طلب لمورد خاص يفحص هوية الطالب وحقه في هذا المورد بعينه، مهما بدا المعرّف عشوائيًا وآمنًا.",
            en: "An unguessable id slows exploration but does not stop whoever obtained the link if permission checks are absent. Every private-resource request checks the caller's identity and right to that specific resource, however random and safe the id looks.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "أفعال وتقنيات وامتدادات في المسار",
          en: "Verbs, technologies, and extensions in paths",
        },
        body: {
          ar: "مسارات مثل `/getDjangoCourses.php` تحمل فعلًا وتقنية وامتدادًا سيتقادم كلها وتكسر الواجهة الموحدة. المنهج للفعل، والترويسات لنوع الوسائط، والمسار لاسم مورد بلغة المجال فقط: `GET /courses` مع تفاوض محتوى.",
          en: "Paths like `/getDjangoCourses.php` carry a verb, a technology, and an extension that all age and break the uniform interface. Method for the verb, headers for media type, path for a domain-language resource name only: `GET /courses` with content negotiation.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "تداخل عميق يأسر الهوية",
          en: "Deep nesting imprisoning identity",
        },
        body: {
          ar: "سلسلة آباء طويلة للوصول إلى عنصر معروف تجعل الروابط هشة أمام نقل العناصر وتضاعف فحوص الوجود والصلاحيات. مجموعة متداخلة لسياق الأب ومسار مسطح للعنصر نفسه هو التوازن العملي المجرّب.",
          en: "A long ancestor chain to reach a known item makes links fragile against item moves and multiplies existence and permission checks. A nested set for parent context plus a flat path for the item is the proven practical balance.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "معرّفات متسلسلة لموارد خاصة",
          en: "Sequential ids for private resources",
        },
        body: {
          ar: "تسجيلات وشهادات بأرقام متتالية تدعو التعداد وتسرّب حجم الأعمال، وتجعل أي ثغرة صلاحيات واحدة كارثة جماعية. استخدم معرّفات غير قابلة للتخمين للخاص، وافحص الصلاحيات في كل طلب دون استثناء.",
          en: "Enrollments and certificates with consecutive numbers invite enumeration, leak business volume, and turn one permission bug into a mass incident. Use unguessable ids for private resources, and check permissions on every request without exception.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تصميم موارد منصة تعلم من جمل المجال",
          en: "Design learning-platform resources from domain sentences",
        },
        prompt: {
          ar: "من الجمل: «المدرّب ينشر دورة فيها وحدات ودروس، المتعلم يسجّل ويتقدم ويجتاز اختبارات، الإدارة تصدر شهادات وتراجع بلاغات». استخرج الموارد والموارد المختبئة وصمّم مساراتها مع قرار معرّف وتداخل لكل مورد.",
          en: "From the sentences: 'an instructor publishes a course with units and lessons, a learner enrolls, progresses, and passes quizzes, administration issues certificates and reviews reports'—extract resources and hidden resources and design their paths with an identifier and nesting decision per resource.",
        },
        requirements: {
          ar: [
            "قائمة موارد بلغة المجال مع تمييز الموارد المختبئة خلف الأفعال.",
            "مسارات جمع بلا أفعال وعمق تداخل لا يتجاوز مستويين مبررين.",
            "قرار معرّف لكل مورد بحسب عموميته وحساسيته.",
            "تصفية وترتيب في الاستعلام لا في المسار، مع مثالين.",
          ],
          en: [
            "A domain-language resource list distinguishing hidden resources behind verbs.",
            "Plural verb-free paths with nesting depth at most two justified levels.",
            "An identifier decision per resource by publicity and sensitivity.",
            "Filtering and sorting in query, not path, with two examples.",
          ],
        },
        hint: {
          ar: "كل فعل ينتج حالة تُستعلم لاحقًا — تسجيل، تقدم، محاولة اختبار، بلاغ — مرشح مورد؛ وكل اسم بلا هوية مستقلة حقل في تمثيل أبيه.",
          en: "Every verb producing later-queried state—enrollment, progress, quiz attempt, report—is a resource candidate; every noun without independent identity is a field in its parent's representation.",
        },
        solution: {
          language: "http",
          code: `# موارد: كورسات، وحدات، دروس، تسجيلات (مخفية)،
# تقدم (مخفي)، محاولات اختبار (مخفية)، شهادات، تقارير
GET    /api/v1/courses?level=beginner&sort=-created_at
GET    /api/v1/courses/{slug}                 # slug عام، مجمّد
GET    /api/v1/courses/{slug}/lessons         # مجموعة متداخلة
GET    /api/v1/lessons/{id}                   # عنصر مسطح
POST   /api/v1/courses/{slug}/enrollments     # مورد مخفي
GET    /api/v1/enrollments/{unguessable-id}   # private
GET    /api/v1/learners/me/progress           # مورد مخفي
POST   /api/v1/lessons/{id}/quiz-attempts     # مورد مخفي
GET    /api/v1/certificates/{unguessable-id}  # خاص، رابط قابل مشاركة
GET    /api/v1/reports?status=open            # ترشيح إدارة في استعلام`,
          explanation: {
            ar: "الأفعال المنتجة لحالة أصبحت موارد مستقلة، والتداخل مستوى واحد لسياق الإنشاء والعرض، والمعرّفات بحسب العمومية والحساسية، والتصفية في الاستعلام.",
            en: "State-producing verbs became independent resources, nesting is one level for creation/listing context, identifiers follow publicity and sensitivity, and filtering lives in the query.",
          },
        },
      },
      {
        title: {
          ar: "مدقق مسارات يكشف مخالفات الاتفاقية",
          en: "A path linter catching convention violations",
        },
        prompt: {
          ar: "اكتب مدقق `JavaScript` يفحص قائمة مسارات ويبلغ عن: أفعال شائعة في المقاطع، حروف كبيرة، شرطات سفلية، امتدادات ملفات، وعمق تداخل يتجاوز مستويين من المعلمات. طبّقه على قائمة مختلطة واطبع تقريرًا واضحًا.",
          en: "Write a JavaScript linter checking a path list and reporting: common verbs in segments, uppercase letters, underscores, file extensions, and nesting depth beyond two parameters. Apply it to a mixed list and print a clear report.",
        },
        requirements: {
          ar: [
            "كشف الأفعال والحروف الكبيرة والشرطات السفلية والامتدادات.",
            "حساب عمق المعلمات والتنبيه عند تجاوز مستويين.",
            "مسارات سليمة تمر دون بلاغات كاذبة.",
            "تقرير لكل مسار يسمي المخالفة بدقة.",
          ],
          en: [
            "Detect verbs, uppercase, underscores, and extensions.",
            "Count parameter depth and warn beyond two levels.",
            "Clean paths pass without false reports.",
            "A per-path report naming each violation precisely.",
          ],
        },
        hint: {
          ar: "قسّم المسار إلى مقاطع، وافحص كل مقطع غير معلمة ضد قائمة أفعال ونمط حروف، وعدّ المقاطع البادئة بقوس أو نقطتين.",
          en: "Split the path into segments, check each non-parameter segment against a verb list and character pattern, and count segments starting with a brace or colon.",
        },
        solution: {
          language: "javascript",
          code: `const VERBS = ["get", "create", "delete", "update", "fetch", "do"];

function lintPath(path) {
  const issues = [];
  const segments = path.split("/").filter(Boolean);
  let params = 0;
  for (const seg of segments) {
    if (seg.startsWith("{") || seg.startsWith(":")) {
      params += 1;
      continue;
    }
    if (/[A-Z]/.test(seg)) issues.push("uppercase in " + seg);
    if (seg.includes("_")) issues.push("underscore in " + seg);
    if (/\\.[a-z]+$/.test(seg)) issues.push("extension in " + seg);
    const lower = seg.toLowerCase();
    for (const verb of VERBS) {
      if (lower.startsWith(verb)) {
        issues.push("verb '" + verb + "' in " + seg);
      }
    }
  }
  if (params > 2) issues.push("nesting depth " + params + " > 2");
  return issues;
}

const paths = [
  "/api/v1/courses",
  "/api/v1/courses/{slug}/lessons",
  "/api/getAllCourses",
  "/api/v1/learning_paths.json",
  "/courses/{a}/units/{b}/lessons/{c}",
];
for (const path of paths) {
  const issues = lintPath(path);
  console.log(path, "=>", issues.length ? issues.join("; ") : "clean");
}`,
          explanation: {
            ar: "المدقق يحول اتفاقية التسمية من وثيقة تُنسى إلى فحص آلي يرافق كل نقطة نهائية جديدة، وهو ما يحفظ قابلية التخمين عبر سنوات نمو الواجهة.",
            en: "The linter turns the naming convention from a forgotten document into an automated check accompanying every new endpoint, preserving guessability across years of API growth.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المورد مفهوم مجال بهوية ودورة حياة، لا جدول قاعدة بيانات ولا تمثيل مرسل؛ و`URI` اسمه الدائم المستقر.",
      "أسماء جمع بلا أفعال ولا تقنيات ولا امتدادات، باتساق صارم يجعل المسارات قابلة للتخمين.",
      "التداخل لسياق الاحتواء والإنشاء بمستوى أو مستويين، ومسار مسطح للعنصر بهويته المستقلة.",
      "المعرّف قرار أمني: `slug` ثابت للعام، وغير قابل للتخمين للخاص، وفحص صلاحيات دائمًا.",
      "المسار للهوية والتسلسل، والاستعلام للتصفية والترتيب والترقيم واختيار العرض.",
    ],
    takeawaysEn: [
      "A resource is a domain concept with identity and lifecycle, not a database table or sent representation; its URI is its stable durable name.",
      "Plural nouns without verbs, technologies, or extensions, with strict consistency making paths guessable.",
      "Nesting for containment and creation context at one or two levels, and a flat path for the item's independent identity.",
      "Identifiers are a security decision: stable slug for public, unguessable for private, permission checks always.",
      "Path for identity and hierarchy, query for filtering, sorting, pagination, and view selection.",
    ],
    glossary: [
      {
        term: "Resource",
        definition: {
          ar: "مفهوم مجال بهوية ودورة حياة يستحق اسمًا دائمًا وتمثيلات تُقرأ وتُكتب.",
          en: "A domain concept with identity and lifecycle deserving a durable name and readable/writable representations.",
        },
      },
      {
        term: "Collection / Item",
        definition: {
          ar: "المجموعة قائمة موارد من نوع واحد بمسار جمع، والعنصر مورد واحد بمسار يحمل معرّفه.",
          en: "A collection is a list of same-kind resources at a plural path; an item is one resource at a path carrying its identifier.",
        },
      },
      {
        term: "Slug",
        definition: {
          ar: "معرّف مقروء مشتق من العنوان بحروف صغيرة وشرطات، يثبت بعد النشر لحماية الروابط.",
          en: "A readable identifier derived from a title in lowercase with hyphens, frozen after publishing to protect links.",
        },
      },
      {
        term: "Nesting",
        definition: {
          ar: "وضع مجموعة أو عنصر تحت مسار أبيه تعبيرًا عن احتواء وسياق إنشاء، بعمق محدود عمليًا.",
          en: "Placing a collection or item under its parent's path to express containment and creation context, at practically limited depth.",
        },
      },
      {
        term: "Enumeration",
        definition: {
          ar: "استكشاف موارد بتجربة معرّفات متسلسلة أو متوقعة، يُقاوم بمعرّفات غامضة وفحص صلاحيات.",
          en: "Exploring resources by trying sequential or predictable identifiers, countered by obscure ids and permission checks.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// rest-resources-uri-design-demo.js
// توليد slug ومطابقة مسار وتدقيق اتفاق مسار.
// لا يعتمد إطارًا: Node.js عادي، بلا اعتماديات.

function slugify(title) {
  return title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9\\s-]/g, "")
    .trim()
    .replace(/\\s+/g, "-")
    .replace(/-+/g, "-");
}

function uniqueSlug(title, taken) {
  const base = slugify(title) || "course";
  if (!taken.has(base)) return base;
  let n = 2;
  while (taken.has(base + "-" + n)) n += 1;
  return base + "-" + n;
}

const taken = new Set(["django-basics", "rest-openapi-design"]);
console.log("slug:", uniqueSlug("Django Basics!", taken));
console.log("slug:", uniqueSlug("Node.js APIs in Practice", taken));

const routes = [
  { method: "GET", pattern: "/api/v1/courses" },
  { method: "GET", pattern: "/api/v1/courses/:slug" },
  { method: "GET", pattern: "/api/v1/courses/:slug/lessons" },
  { method: "GET", pattern: "/api/v1/lessons/:id" },
  { method: "POST", pattern: "/api/v1/courses/:slug/enrollments" },
];

function match(method, path) {
  const parts = path.split("/").filter(Boolean);
  for (const route of routes) {
    if (route.method !== method) continue;
    const pattern = route.pattern.split("/").filter(Boolean);
    if (pattern.length !== parts.length) continue;
    const params = {};
    let ok = true;
    pattern.forEach((seg, i) => {
      if (seg.startsWith(":")) params[seg.slice(1)] = parts[i];
      else if (seg !== parts[i]) ok = false;
    });
    if (ok) return { route: route.pattern, params };
  }
  return null;
}

console.log(match("GET", "/api/v1/courses/django-basics/lessons"));
console.log(match("GET", "/api/v1/lessons/4821"));
console.log(match("POST", "/api/v1/courses/django-basics/enrollments"));
console.log(match("GET", "/api/v1/getAllCourses"));

function splitPathQuery(url) {
  const u = new URL(url, "https://api.sanad-academy.example");
  return {
    path: u.pathname,
    query: Object.fromEntries(u.searchParams.entries()),
  };
}
console.log(splitPathQuery(
  "/api/v1/courses?level=beginner&sort=-created_at&page=2"));`,
    quiz: [
      {
        questionAr:
          "عميل يعرف معرّف درس لكن الواجهة تجبره على جلبه عبر `/courses/{a}/units/{b}/lessons/{c}`، وينكسر رابطه كلما نُقل الدرس بين وحدتين. ما إعادة التصميم الصحيحة؟",
        questionEn:
          "A client knows a lesson id but the API forces fetching via `/courses/{a}/units/{b}/lessons/{c}`, and links break whenever the lesson moves between units. What is the correct redesign?",
        optionsAr: [
          "إضافة مستوى تداخل رابع للفصل الدراسي",
          "استبدال المعرفات بأسماء الدروس والوحدات كاملة",
          "مسار مسطح `/lessons/{id}` للعنصر، مع مجموعة متداخلة لعرض دروس الدورة وإنشائها",
          "جعل كل الطلبات `POST` مع تمرير السلسلة في الجسم",
        ],
        optionsEn: [
          "Add a fourth nesting level for the semester",
          "Replace ids with full course and unit names",
          "A flat `/lessons/{id}` path for the item, with a nested set for listing and creating course lessons",
          "Make everything POST with the chain passed in the body",
        ],
        answer: 2,
        explanationAr:
          "هوية العنصر مستقلة فتستحق مسارًا مسطحًا ثابتًا، ويبقى التداخل لسياق العرض والإنشاء فقط؛ بقية البدائل تعمق المشكلة أو تخفيها.",
        explanationEn:
          "The item's identity is independent, deserving a stable flat path, while nesting remains for listing/creation context only; the other options deepen or hide the problem.",
      },
      {
        questionAr:
          "شهادات متعلمين خاصة بمعرّفات متسلسلة `/certificates/1001`، ولاحظت سجلات تجربة أرقام متتالية من مصدر مجهول. ما المعالجة المكتملة؟",
        questionEn:
          "Private learner certificates use sequential ids `/certificates/1001`, and logs show consecutive-number probing from an unknown source. What is the complete remedy?",
        optionsAr: [
          "معرّفات غير قابلة للتخمين للشهادات الجديدة مع فحص صلاحيات صارم في كل طلب ومراقبة التعداد",
          "تغيير اسم المسار إلى اسم أصعب تخمينًا",
          "حظر المصدر فقط وترك التصميم كما هو",
          "إخفاء الشهادات خلف `POST` بدل `GET`",
        ],
        optionsEn: [
          "Unguessable ids for new certificates plus strict per-request permission checks and enumeration monitoring",
          "Rename the path to something harder to guess",
          "Block the source only and leave the design",
          "Hide certificates behind POST instead of GET",
        ],
        answer: 0,
        explanationAr:
          "التعداد يستغل تسلسل المعرّف وغياب أو ضعف التخويل معًا؛ المعالجة تجمع معرّفًا غامضًا وفحص صلاحيات دائمًا ومراقبة، لا حظرًا مؤقتًا أو إخفاء شكليًا.",
        explanationEn:
          "Enumeration exploits sequential ids and absent or weak authorization together; the remedy combines obscure ids, always-on permission checks, and monitoring—not a temporary block or cosmetic hiding.",
      },
      {
        questionAr:
          "أين تنتمي معلمة مستوى الدورة في تصميم سليم: `/courses/beginner` أم `/courses?level=beginner`؟ ولماذا؟",
        questionEn:
          "Where does a course-level parameter belong in sound design: `/courses/beginner` or `/courses?level=beginner`? Why?",
        optionsAr: [
          "المسار، لأن المستوى أهم من بقية الحقول",
          "الجسم، لأن `GET` يجب أن يحمل معلماته في الجسم",
          "ترويسة مخصصة، لأن التصفية ليست من شأن المسار ولا الاستعلام",
          "الاستعلام، لأن المستوى تصفية لمجموعة جزئية لا هوية مورد",
        ],
        optionsEn: [
          "Path, because level matters more than other fields",
          "Body, because GET should carry parameters in its body",
          "A custom header, because filtering belongs to neither path nor query",
          "Query, because level filters a subset rather than identifying a resource",
        ],
        answer: 3,
        explanationAr:
          "حذف المعلمة يبقي مجموعة الدورات نفسها موجودة بمعنى واضح، فهي اختيار مجموعة جزئية ينتمي للاستعلام؛ المسار للهوية والتسلسل الهرمي.",
        explanationEn:
          "Removing the parameter leaves the course collection itself existing with clear meaning, so it is subset selection belonging to the query; path is for identity and hierarchy.",
      },
      {
        questionAr:
          "`GET /courses/ghost-course/lessons` لدورة غير موجودة يعيد حاليًا `200` وقائمة فارغة، فتعرض الواجهة «لا دروس بعد» بدل «الدورة غير موجودة». ما الصواب؟",
        questionEn:
          "`GET /courses/ghost-course/lessons` for a nonexistent course currently returns 200 with an empty list, so the UI shows 'no lessons yet' instead of 'course not found'. What is correct?",
        optionsAr: [
          "إبقاء `200` لأن القائمة فارغة فعلًا",
          "إعادة `404` لأن مورد السياق نفسه غائب، بينما دورة موجودة بلا دروس تعيد `200` وقائمة فارغة",
          "إعادة `500` لأن الطلب غير منطقي",
          "إعادة `204` دون جسم في الحالتين",
        ],
        optionsEn: [
          "Keep 200 because the list truly is empty",
          "Return 404 because the context resource itself is absent, while an existing course with no lessons returns 200 and an empty list",
          "Return 500 because the request is illogical",
          "Return 204 with no body in both cases",
        ],
        answer: 1,
        explanationAr:
          "غياب الأب يختلف دلاليًا عن فراغ مجموعته، والعملاء يبنون منطق واجهات على هذا التمييز؛ الخلط بينهما يخفي أخطاء روابط ومسارات.",
        explanationEn:
          "A missing parent differs semantically from its empty collection, and clients build interface logic on that distinction; conflating them hides link and path errors.",
      },
    ],
  },
  {
    slug: "rest-methods-status-codes",
    titleAr: "إتقان المناهج ورموز الحالة: أمان وعدم تكرار وقرارات دقيقة",
    titleEn:
      "Methods and status codes mastery: safety, idempotency, and precise decisions",
    summaryAr:
      "الدرس الثالث في وحدة أساسيات `REST` ضمن دورة متوسطة تفترض `JavaScript`/`TypeScript` ويفضّل أساسيات باك إند (`Node.js` أو `Django`). بعد تسمية الموارد في الدرس السابق، نعطيها أفعالها الموحدة: دلالات `GET` و`POST` و`PUT` و`PATCH` و`DELETE` و`HEAD` و`OPTIONS`، ومفهوما الأمان (`Safe`) وعدم التكرار (`Idempotent`) اللذان يحكمان إعادة المحاولة والتخزين المؤقت والزحف الآمن. ثم حرفة اختيار رمز الحالة: عائلات `2xx` و`3xx` و`4xx` و`5xx`، وقرارات دقيقة مثل `201` مع `Location`، و`204` مقابل `200`، و`409` مقابل `412`، و`422` مقابل `400`، و`401` مقابل `403`، حتى يقرأ أي عميل أو وسيط نتيجتك دون وثائق جانبية.",
    summaryEn:
      "The third lesson in the REST foundations unit of an intermediate course assuming JavaScript/TypeScript and ideally backend basics (Node.js or Django). After naming resources in the previous lesson, we give them their uniform verbs: the semantics of GET, POST, PUT, PATCH, DELETE, HEAD, and OPTIONS, and the safety and idempotency concepts governing retries, caching, and safe crawling. Then the craft of status-code choice: the 2xx, 3xx, 4xx, and 5xx families, and precise decisions such as 201 with Location, 204 versus 200, 409 versus 412, 422 versus 400, and 401 versus 403, so any client or intermediary reads your outcome without side documentation.",
    duration: "130 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods",
    prerequisitesAr: [
      "درسا دلالات `HTTP` ونمذجة الموارد السابقان: القيود والمسارات القابلة للتخمين.",
      "إتمام `JavaScript`/`TypeScript` في المسار الموجّه، ويفضّل أساسيات باك إند (`Node.js` أو `Django`).",
      "تجربة عملية أولية بطلبات `GET` و`POST` من متصفح أو أداة واجهات.",
    ],
    prerequisitesEn: [
      "The previous lessons on HTTP semantics and resource modeling: constraints and guessable paths.",
      "JavaScript/TypeScript completed in the guided path, ideally with backend basics (Node.js or Django).",
      "First hands-on experience with GET and POST requests from a browser or API tool.",
    ],
    objectivesAr: [
      "تطبيق دلالات المناهج السبعة الأساسية بدقة دون أفعال مختبئة في `GET` أو `POST`.",
      "التمييز بين الأمان وعدم التكرار واستنتاج قواعد إعادة المحاولة الآمنة لكل منهج.",
      "اختيار رموز `2xx` الدقيقة: `200` و`201` مع `Location` و`202` و`204`.",
      "التمييز بين أخطاء العميل المتقاربة: `400`/`422` و`401`/`403` و`404`/`410` و`409`/`412`.",
      "استخدام `405` مع `Allow` و`HEAD` و`OPTIONS` بوصفها جزءًا من الواجهة الموحدة لا زوائد.",
    ],
    objectivesEn: [
      "Apply the seven core methods' semantics precisely, with no verbs hiding in GET or POST.",
      "Distinguish safety from idempotency and derive safe retry rules per method.",
      "Choose precise 2xx codes: 200, 201 with Location, 202, and 204.",
      "Distinguish neighboring client errors: 400/422, 401/403, 404/410, and 409/412.",
      "Use 405 with Allow, HEAD, and OPTIONS as part of the uniform interface, not extras.",
    ],
    explanationAr: [
      "المناهج هي **أفعال الواجهة الموحدة**، ودلالاتها معرفة في `RFC 9110` لا في ذوق فريقك. `GET` يطلب تمثيل مورد، و`HEAD` مثله دون جسم لفحص الوجود والحجم والبصمة، و`POST` يعالج جسمًا وفق دلالة المورد الهدف — غالبًا إنشاء عنصر في مجموعة أو تنفيذ عملية — و`PUT` يستبدل حالة المورد الهدف كاملة بالتمثيل المرسل أو ينشئه عند غيابه، و`PATCH` يطبق تعديلًا جزئيًا موصوفًا في الجسم، و`DELETE` يطلب حذف المورد، و`OPTIONS` يسأل عن إمكانات الاتصال بالمورد. حين تحترم هذه الدلالات يستطيع أي عميل ووسيط ومتصفح وزاحف أن يتصرف بثقة: يعيد محاولة ما يجوز، ويخزن ما يجوز، ولا يخاف من طلب قراءة يحذف بيانات. وحين تكسرها — `GET /courses/5/delete` — تدمر ثقة المنظومة كلها بطلباتك، وقد يحذف زاحف محرك بحث أو أداة مراقبة بياناتك وهي تظن أنها تقرأ.",
      "خاصيتان تحكمان كل شيء: **الأمان** (`Safe`) يعني أن المنهج للقراءة فقط دلاليًا ولا يغيّر حالة الخادم تغييرًا يتحمل العميل مسؤوليته — `GET` و`HEAD` و`OPTIONS` آمنة — و**عدم التكرار** (`Idempotent`) يعني أن تكرار الطلب نفسه مرات يعطي الأثر نفسه كمرة واحدة — `PUT` و`DELETE` غير مكررة الأثر رغم أنها تغيّر الحالة، بينما `POST` و`PATCH` عمومًا ليست كذلك. لاحظ أن عدم التكرار يتكلم عن **الأثر** لا عن الرد: حذف ثانٍ قد يعيد `404` بعد `204` أولى والأثر واحد، واستبدال `PUT` ثانٍ بالتمثيل نفسه يبقي الحالة نفسها. هاتان الخاصيتان ليستا نظرية: بهما يقرر العميل إعادة المحاولة عند انقطاع شبكة دون خوف من إنشاء تسجيلين أو خصم مرتين، وبها تقرر المكتبات والوسطاء ما يجوز تكراره تلقائيًا. وحين تحتاج عملية `POST` غير مكررة الأثر — دفع أو تسجيل — فالحل مفتاح عدم تكرار (`Idempotency-Key`) يرسله العميل فيتعرف الخادم على التكرار، وهو موضوع يعود في وحدات الإنتاج.",
      "رموز الحالة لغة الرد الموحدة، وعائلاتها الأربع قرار أول: `2xx` نجاح، و`3xx` إعادة توجيه أو إعادة تحقق، و`4xx` خطأ عميل يصلحه بتغيير طلبه، و`5xx` خطأ خادم لا يصلحه العميل بتكرار الطلب نفسه. داخل `2xx` الدقة حرفة: `200 OK` لنجاح مع جسم، و`201 Created` لإنشاء مورد جديد **مع ترويسة `Location`** تحمل مساره — إغفالها يجبر العميل على تخمين مكان ما أنشأه — و`202 Accepted` لعملية قُبلت وستكتمل لاحقًا كترميز فيديو أو إصدار شهادة جماعي مع رابط حالة يتتبعه العميل، و`204 No Content` لنجاح بلا جسم كحذف أو تحديث لا يحتاج ردًا. إعادة `200` لكل شيء تنجح ظاهريًا لكنها تحرم العميل من التمييز البرمجي بين إنشاء وقراءة وقبول مؤجل، وتحوّل واجهتك إلى نصوص يجب قراءتها بدل دلالات تُعالج آليًا.",
      "وفي `4xx` تقع أكثر القرارات جدلًا، ولكل زوج متقارب معيار حاسم. `400 Bad Request` لطلب مشوّه لا يُفهم أصلًا — `JSON` مكسور أو معلمة بنوع مستحيل — بينما `422 Unprocessable Content` لطلب مفهوم الصيغة لكنه يخالف قواعد المجال والتحقق: عنوان قصير، سعر سالب، مستوى غير معروف. `401 Unauthorized` تعني غياب هوية صالحة رغم اسمها المضلل، وتصحبها ترويسة `WWW-Authenticate`، بينما `403 Forbidden` تعني هوية معروفة ممنوعة من هذا المورد. `404 Not Found` لغياب المورد، و`410 Gone` لغياب دائم مقصود يعرف الخادم أنه لن يعود، و`405 Method Not Allowed` لمنهج غير مدعوم على مورد موجود **مع ترويسة `Allow`** تعدد المناهج المسموحة. و`409 Conflict` لتعارض مع الحالة الحالية كتسجيل مكرر أو نسخة قديمة في منطق الأعمال، بينما `412 Precondition Failed` لفشل شرط ترويسة صريح مثل `If-Match` ببصمة قديمة. وأخيرًا `429 Too Many Requests` لحد المعدل مع `Retry-After`، و`5xx` باعتدال وصدق: `500` لخطأ داخلي غير متوقع، و`502`/`503`/`504` لأعطال بوابات وتوفر ومهلات، دون تسريب تفاصيل داخلية في الجسم. القاعدة الجامعة: اختر الرمز الذي يجعل تصرف العميل التالي واضحًا دون قراءة نص بشري.",
    ],
    explanationEn: [
      "Methods are the **uniform interface's verbs**, their semantics defined in RFC 9110, not your team's taste. GET requests a resource representation, HEAD the same without a body for checking existence, size, and fingerprint, POST processes a body per the target resource's semantics—usually creating a collection item or executing an operation—PUT replaces the target resource's state entirely with the sent representation or creates it when absent, PATCH applies a partial modification described in the body, DELETE requests resource removal, and OPTIONS asks about communication options for the resource. Honor these semantics and any client, intermediary, browser, or crawler can act confidently: retry what may be retried, cache what may be cached, never fear a read request deleting data. Break them—`GET /courses/5/delete`—and you destroy the whole ecosystem's trust in your requests; a search crawler or monitoring tool may delete your data believing it reads.",
      "Two properties govern everything: **safety** means the method is semantically read-only and does not change server state in ways the client is accountable for—GET, HEAD, OPTIONS are safe—and **idempotency** means repeating the same request many times has the same effect as once—PUT and DELETE are idempotent despite changing state, while POST and PATCH generally are not. Note idempotency speaks of **effect**, not response: a second delete may return 404 after a first 204 with one effect, and a second PUT with the same representation keeps the same state. These properties are not theory: clients use them to retry after network failure without fearing duplicate enrollments or double charges, and libraries and intermediaries use them to decide automatic repetition. When a POST operation must be idempotent—payment or enrollment—the answer is an `Idempotency-Key` the client sends so the server recognizes repeats, a topic returning in production units.",
      "Status codes are the uniform response language, their four families the first decision: 2xx success, 3xx redirection or revalidation, 4xx client error fixable by changing the request, 5xx server error not fixable by repeating the same request. Inside 2xx precision is craft: 200 OK for success with a body, 201 Created for a new resource **with a `Location` header** carrying its path—omitting it forces clients to guess where what they created lives—202 Accepted for an operation accepted to complete later, like video transcoding or bulk certificate issuance, with a status link clients poll, and 204 No Content for success without a body, like a deletion or update needing no reply. Returning 200 for everything works superficially but denies clients programmatic distinction among creation, reading, and deferred acceptance, turning your API into prose to read instead of semantics to process automatically.",
      "In 4xx lie the most debated decisions, each neighboring pair with a decisive criterion. 400 Bad Request for a malformed request not understood at all—broken JSON or an impossibly typed parameter—while 422 Unprocessable Content for a well-formed request violating domain and validation rules: short title, negative price, unknown level. 401 Unauthorized means no valid identity despite its misleading name, accompanied by `WWW-Authenticate`, while 403 Forbidden means a known identity barred from this resource. 404 Not Found for absence, 410 Gone for intentional permanent absence the server knows will not return, and 405 Method Not Allowed for an unsupported method on an existing resource **with an `Allow` header** listing permitted methods. 409 Conflict for conflict with current state like duplicate enrollment or stale version in business logic, while 412 Precondition Failed for a failed explicit header precondition such as `If-Match` with a stale fingerprint. Finally 429 Too Many Requests for rate limits with `Retry-After`, and 5xx used sparingly and honestly: 500 for unexpected internal error, 502/503/504 for gateway, availability, and timeout failures, without leaking internals in the body. The unifying rule: choose the code making the client's next action obvious without reading human prose.",
    ],
    sections: [
      {
        title: {
          ar: "الأمان وعدم التكرار: قواعد إعادة المحاولة",
          en: "Safety and idempotency: the retry rules",
        },
        paragraphs: {
          ar: [
            "تخيل انقطاع شبكة بعد إرسال طلب وقبل وصول الرد: هل وصل الطلب ونُفذ؟ العميل لا يعرف، وقراره إعادة المحاولة أو الامتناع يتوقف كليًا على خصائص المنهج. `GET` آمن فإعادته مجانية، و`PUT` و`DELETE` غير مكررة الأثر فإعادتهما آمنة الأثر وإن تغير الرد، بينما `POST` إنشاء قد ينتج موردين إذا نُفذ مرتين، و`PATCH` بزيادة نسبية («زد التقدم 10%») يتراكم أثره مع كل تكرار. لهذا تبني مكتبات العملاء إعادة محاولة تلقائية للمناهج الآمنة وغير المكررة، وتمتنع عن `POST` ما لم يوجد مفتاح عدم تكرار. مصمم الواجهة الذي يضع حذفًا خلف `GET` أو إنشاءً خلف منهج يدّعي عدم التكرار لا يكسر قاعدة نظرية بل يصنع حوادث بيانات حقيقية عند أول انقطاع شبكة.",
            "انتبه لفروق دقيقة تصنع الاحتراف: `PATCH` قد يكون غير مكرر الأثر إذا كان وصفًا مطلقًا للحالة الهدف («اجعل الحالة منشورة») ويصبح مكررًا إذا كان عملية نسبية («زد العداد واحدًا»)؛ فالخاصية للعملية المصممة لا للاسم وحده، وعليك توثيقها. و`DELETE` ثانٍ يعيد `404` غالبًا وهو سلوك سليم لأن الأثر واحد، لكن بعض الواجهات تعيد `204` دائمًا لتسهيل إعادة المحاولة — اختر ووثّق واثبت. و`PUT` على مسار بمعرّف يعرفه العميل ينشئ أو يستبدل، وهو نمط قوي للمزامنة والاستيراد لأنه قابل لإعادة المحاولة بطبيعته، بينما `POST` على مجموعة يترك توليد المعرّف للخادم. صمّم كل عملية بسؤالين: هل هي قراءة فقط؟ وهل تكرارها بنفس الأثر؟ ثم اختر المنهج الذي يعلن الحقيقة.",
          ],
          en: [
            "Imagine a network drop after sending a request and before its response arrives: did the request land and execute? The client cannot know, and its retry-or-abstain decision rests entirely on method properties. GET is safe so retrying is free, PUT and DELETE are idempotent so retrying is effect-safe even if the response differs, while a creating POST may produce two resources if executed twice, and a relative PATCH ('increase progress by 10%') accumulates effect with each repeat. Hence client libraries auto-retry safe and idempotent methods and abstain from POST absent an idempotency key. An API designer putting deletion behind GET or creation behind a method claiming idempotency breaks no theoretical rule but manufactures real data incidents at the first network drop.",
            "Mind nuances that make professionalism: PATCH may be idempotent when it describes absolute target state ('make status published') and non-idempotent as a relative operation ('increment the counter'); the property belongs to the designed operation, not the name alone, and you must document it. A second DELETE usually returns 404, sound behavior since effect is one, though some APIs always return 204 to ease retries—choose, document, and stay consistent. PUT on a client-known id path creates or replaces, a strong sync and import pattern retryable by nature, while POST on a collection leaves id generation to the server. Design every operation with two questions: is it read-only? Is repeating it same-effect? Then pick the method declaring the truth.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `// خصائص دالة تقود قرارات إعادة محاولة تلقائية.
const METHODS = {
  GET:     { safe: true,  idempotent: true },
  HEAD:    { safe: true,  idempotent: true },
  OPTIONS: { safe: true,  idempotent: true },
  PUT:     { safe: false, idempotent: true },
  DELETE:  { safe: false, idempotent: true },
  POST:    { safe: false, idempotent: false },
  PATCH:   { safe: false, idempotent: false }, // ما لم تُصمم هكذا
};

function retryAdvice(method, hasIdempotencyKey) {
  const props = METHODS[method];
  if (!props) return method + ": unknown method, do not retry blindly";
  if (props.safe) return method + ": safe, retry freely";
  if (props.idempotent) return method + ": idempotent, retry safely";
  if (hasIdempotencyKey) {
    return method + ": retry only with the same Idempotency-Key";
  }
  return method + ": do NOT auto-retry; outcome unknown";
}

for (const m of Object.keys(METHODS)) {
  console.log(retryAdvice(m, false));
}
console.log(retryAdvice("POST", true));`,
          explanation: {
            ar: "جدول خصائص المناهج يتحول مباشرة إلى سياسة إعادة محاولة آلية، ومفتاح عدم التكرار هو الاستثناء المنضبط لعمليات `POST` الحساسة.",
            en: "The method-properties table turns directly into an automatic retry policy, with the idempotency key as the disciplined exception for sensitive POST operations.",
          },
          expectedOutput: `GET: safe, retry freely
HEAD: safe, retry freely
OPTIONS: safe, retry freely
PUT: idempotent, retry safely
DELETE: idempotent, retry safely
POST: do NOT auto-retry; outcome unknown
PATCH: do NOT auto-retry; outcome unknown
POST: retry only with the same Idempotency-Key`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: `GET` الذي يغيّر الحالة ثغرة",
            en: "Security: a state-changing GET is a vulnerability",
          },
          body: {
            ar: "طلبات `GET` تُطلقها المتصفحات والزواحف وأدوات المعاينة دون قصد المستخدم، وتُسجل مساراتها كاملة في السجلات والوسطاء. حذف أو نشر أو تأكيد خلف `GET` يعني تنفيذًا بزيارة رابط وتسريبًا في السجلات؛ الأفعال المغيّرة لمناهجها الصحيحة مع حماية `CSRF` حيث تنطبق.",
            en: "GET requests are fired by browsers, crawlers, and preview tools without user intent, and their paths are logged in full by servers and intermediaries. Deletion, publishing, or confirmation behind GET means execution by link visit and leakage in logs; changing actions belong to their proper methods with CSRF protection where applicable.",
          },
        },
      },
      {
        title: {
          ar: "دقة `2xx`: إنشاء وقبول مؤجل ونجاح صامت",
          en: "2xx precision: creation, deferred acceptance, silent success",
        },
        paragraphs: {
          ar: [
            "إنشاء مورد بـ`POST` على مجموعة يرد `201 Created` مع ترويسة `Location` لمسار المورد الجديد وجسم تمثيله غالبًا، فيستطيع العميل الانتقال إليه أو تخزين رابطه دون بحث. إنشاء بـ`PUT` على مسار معروف يرد `201` إن أُنشئ و`200` أو `204` إن استُبدل قائم، والتمييز نفسه معلومة للعميل. عملية طويلة — ترميز فيديو درس، توليد شهادات دفعة، استيراد أسئلة — ترد `202 Accepted` مع رابط مورد حالة أو مهمة يستطلعه العميل، بدل إبقاء اتصال مفتوح دقائق أو ادعاء نجاح لم يحدث. وحذف أو تحديث لا يحتاج جسمًا يرد `204` بلا جسم فعلًا؛ إرسال جسم مع `204` مخالفة بروتوكول قد تكسر عملاء صارمين، فإن احتجت إعادة التمثيل المحدث فالرد `200` مع الجسم.",
            "هذه الدقة ليست تجميلًا؛ إنها ما يسمح لعميل عام — مكتبة، بوابة، أداة اختبار — بمعالجة نتيجتك آليًا: يتبع `Location`، يستطلع رابط `202`، يعرف أن `204` تعني لا جسم ينتظره. واجهة تعيد `200` مع جسم فيه حقل `success: true` لكل شيء تجبر كل عميل على قراءة اتفاقاتك الخاصة، وتخفي أخطاء داخل أجسام ناجحة ظاهريًا فتنهار المراقبة والتنبيهات المبنية على الرموز. التزم عائلة الرمز أولًا ثم دقته: نجاح في `2xx` دائمًا، وخطأ عميل في `4xx`، وخطأ خادم في `5xx`، ولا تضع خطأ في جسم رد ناجح أبدًا مهما بدا ذلك مريحًا داخليًا.",
          ],
          en: [
            "Creating a resource by POST on a collection replies 201 Created with a `Location` header for the new resource's path and usually its representation body, so clients can navigate to it or store its link without searching. Creating by PUT on a known path replies 201 if created and 200 or 204 if an existing one was replaced, the distinction itself information for the client. A long operation—transcoding a lesson video, generating a certificate batch, importing questions—replies 202 Accepted with a status or job resource link clients poll, instead of holding a connection open for minutes or claiming success that has not happened. A deletion or update needing no body replies 204 with truly no body; sending a body with 204 is a protocol violation that can break strict clients, so if you need to return the updated representation the reply is 200 with the body.",
            "This precision is not decoration; it lets a generic client—library, gateway, test tool—process your outcome automatically: follow `Location`, poll the 202 link, know 204 means no body to await. An API returning 200 with a `success: true` field for everything forces every client to learn your private conventions, and hides errors inside apparently successful bodies so code-based monitoring and alerting collapse. Honor the code family first, then its precision: success always in 2xx, client error in 4xx, server error in 5xx, and never put an error inside a successful response body however internally convenient that seems.",
          ],
        },
        code: {
          language: "http",
          snippet: `POST /api/v1/courses/django-basics/enrollments HTTP/1.1
Host: api.sanad-academy.example
Authorization: Bearer <access-token>
Content-Type: application/json

{"learner_id": 7}

HTTP/1.1 201 Created
Location: /api/v1/enrollments/9182
Content-Type: application/json; charset=utf-8

{"id": 9182, "course_slug": "django-basics", "status": "active"}

# عملية طويلة: مقبولة، استعلم مورد مهمة
HTTP/1.1 202 Accepted
Location: /api/v1/jobs/certificates-batch-55

# حذف: نجاح، بلا جسم بقصد
HTTP/1.1 204 No Content`,
          explanation: {
            ar: "ثلاثة نجاحات متميزة دلاليًا: إنشاء بمسار معلن، قبول مؤجل برابط متابعة، ونجاح صامت بلا جسم؛ كل منها يقود تصرف العميل التالي آليًا.",
            en: "Three semantically distinct successes: creation with declared path, deferred acceptance with a follow-up link, and silent success without a body; each drives the client's next action automatically.",
          },
          expectedOutput: `# منطق عميل: اتبع Location على 201، استعلم مهمة على 202،
# توقع لا جسم على 204. بلا قراءة نثر لازمة.`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: `Location` جزء من الإنشاء لا زينة",
            en: "Tip: `Location` is part of creation, not decoration",
          },
          body: {
            ar: "كل `201` بلا `Location` يجبر العميل على استخراج المعرّف من الجسم وتخمين المسار، فيرتبط ببنية تمثيلك بدل عقدك. أعلن المسار في الترويسة دائمًا، واجعله قابلًا للجلب فورًا بنفس الصلاحيات.",
            en: "Every 201 without `Location` forces clients to extract the id from the body and guess the path, coupling them to your representation structure instead of your contract. Always declare the path in the header, immediately fetchable under the same permissions.",
          },
        },
      },
      {
        title: {
          ar: "قرارات `4xx` المتقاربة بمعايير حاسمة",
          en: "Neighboring 4xx decisions with decisive criteria",
        },
        paragraphs: {
          ar: [
            "رتب قرار الخطأ بأسئلة متسلسلة: هل فُهم الطلب أصلًا؟ لا، فهو `400`. هل الهوية صالحة؟ لا، فهو `401` مع `WWW-Authenticate`. هل الهوية ممنوعة من هذا المورد؟ نعم، فهو `403` — مع حذر أمني: حين يكون مجرد وجود المورد سرًا، تعيد بعض الواجهات `404` بدل `403` حتى لا تؤكد الوجود لغير المخوّلين، وهو قرار موثق لا عشوائية. هل المورد موجود؟ لا، فهو `404` أو `410` إن كان غيابًا دائمًا مقصودًا. هل المنهج مدعوم على هذا المورد؟ لا، فهو `405` مع `Allow`. هل خالف الجسم قواعد التحقق والمجال؟ نعم، فهو `422` بتفاصيل حقلية. هل تعارض مع الحالة الحالية — تسجيل مكرر، مقعد أخير أُخذ؟ فهو `409`. هل فشل شرط ترويسة صريح كبصمة `If-Match` قديمة؟ فهو `412`. هذا التسلسل يحسم أغلب الجدل ويجعل مراجعة الشيفرة فحصًا لترتيب الأسئلة لا أذواقًا متنافسة.",
            "وحين تتجاوز حدود المعدل أو حجم الجسم أو نوع الوسائط توجد رموزها الدقيقة: `413 Content Too Large` لجسم أضخم من المسموح، و`415 Unsupported Media Type` لنوع محتوى لا تقبله النقطة النهائية، و`429` لحد المعدل مع `Retry-After` يخبر العميل متى يعود بدل التخمين والضغط الأعمى. استخدام هذه الرموز بدل `400` العامة يحوّل رسائل الخطأ من تخمين إلى تعليمات قابلة للتنفيذ آليًا. وفي المقابل، لا تخترع رموزًا ولا تستخدم رموزًا نادرة بمعانٍ خاصة؛ فكل رمز غير مألوف يفرض على العملاء والوسطاء سلوكًا افتراضيًا بحسب عائلته على الأقل، والعقد الجيد يبقى داخل المألوف الموثق في `RFC 9110` و`MDN` مع جسم خطأ غني بالتفاصيل كما يأتي في درس نموذج الأخطاء.",
          ],
          en: [
            "Order error decisions by sequential questions: was the request understood at all? No, it is 400. Is identity valid? No, it is 401 with `WWW-Authenticate`. Is the identity barred from this resource? Yes, it is 403—with a security caution: when a resource's very existence is secret, some APIs return 404 instead of 403 so as not to confirm existence to the unauthorized, a documented decision not randomness. Does the resource exist? No, it is 404, or 410 if absence is intentional and permanent. Is the method supported on this resource? No, it is 405 with `Allow`. Did the body violate validation and domain rules? Yes, it is 422 with field detail. Does it conflict with current state—duplicate enrollment, last seat taken? It is 409. Did an explicit header precondition fail, like a stale `If-Match` fingerprint? It is 412. This sequence settles most debate and makes code review a check of question order, not competing tastes.",
            "When rate, body size, or media type limits are exceeded their precise codes exist: 413 Content Too Large for an oversized body, 415 Unsupported Media Type for a content type the endpoint does not accept, and 429 for rate limits with `Retry-After` telling clients when to return instead of guessing and hammering blindly. Using these instead of generic 400 turns errors from guesswork into machine-actionable instruction. Conversely, do not invent codes or use rare ones with private meanings; every unfamiliar code forces clients and intermediaries into at least family-default behavior, and a good contract stays within the documented familiar from RFC 9110 and MDN, with a detail-rich error body as the error-model lesson will show.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `// دالة قرار أكواد حالة ترمّز ترتيب أسئلة.
function decideStatus(ctx) {
  if (!ctx.parseable) return [400, "malformed request"];
  if (!ctx.authenticated) return [401, "identity missing/invalid"];
  if (!ctx.exists) return [404, "resource absent"];
  if (!ctx.methodAllowed) return [405, "see Allow header"];
  if (!ctx.authorized) return [403, "known identity, barred"];
  if (!ctx.mediaTypeOk) return [415, "unsupported media type"];
  if (!ctx.preconditionOk) return [412, "If-Match fingerprint stale"];
  if (ctx.stateConflict) return [409, "conflicts with current state"];
  if (!ctx.valid) return [422, "validation/domain rules violated"];
  if (ctx.created) return [201, "created; see Location"];
  if (ctx.acceptedAsync) return [202, "accepted; poll job"];
  if (ctx.noBody) return [204, "success, no body"];
  return [200, "success with body"];
}

const base = {
  parseable: true, authenticated: true, exists: true,
  methodAllowed: true, authorized: true, mediaTypeOk: true,
  preconditionOk: true, stateConflict: false, valid: true,
  created: false, acceptedAsync: false, noBody: false,
};
console.log(decideStatus({ ...base, parseable: false }));
console.log(decideStatus({ ...base, authenticated: false }));
console.log(decideStatus({ ...base, valid: false }));
console.log(decideStatus({ ...base, stateConflict: true }));
console.log(decideStatus({ ...base, preconditionOk: false }));
console.log(decideStatus({ ...base, created: true }));
console.log(decideStatus(base));`,
          explanation: {
            ar: "ترتيب الأسئلة التشخيصية مشفرًا في دالة واحدة قابلة للاختبار، بحيث يصبح اختيار الرمز قرارًا منهجيًا لا انطباعًا لكل مطور.",
            en: "The diagnostic question order encoded in one testable function, making code choice a methodical decision rather than each developer's impression.",
          },
          expectedOutput: `[ 400, 'malformed request' ]
[ 401, 'identity missing/invalid' ]
[ 422, 'validation/domain rules violated' ]
[ 409, 'conflicts with current state' ]
[ 412, 'If-Match fingerprint stale' ]
[ 201, 'created; see Location' ]
[ 200, 'success with body' ]`,
        },
        table: {
          title: {
            ar: "جدول قرار: أزواج الرموز المتقاربة",
            en: "Decision table: neighboring code pairs",
          },
          headers: {
            ar: ["الموقف", "الرمز الصحيح", "المعيار الحاسم", "مرافقة واجبة"],
            en: [
              "Situation",
              "Correct code",
              "Decisive criterion",
              "Required companion",
            ],
          },
          rows: [
            {
              cellsAr: [
                "جسم `JSON` مكسور لا يُقرأ",
                "`400`",
                "الطلب غير مفهوم أصلًا",
                "تفاصيل موضع الكسر إن أمكن",
              ],
              cellsEn: [
                "Broken, unreadable JSON body",
                "400",
                "Request not understood at all",
                "Break location detail if possible",
              ],
            },
            {
              cellsAr: [
                "عنوان قصير وسعر سالب",
                "`422`",
                "مفهوم الصيغة، مخالف للقواعد",
                "أخطاء حقل بحقل",
              ],
              cellsEn: [
                "Short title and negative price",
                "422",
                "Well-formed, rule-violating",
                "Field-by-field errors",
              ],
            },
            {
              cellsAr: [
                "لا رمز هوية أو رمز منتهٍ",
                "`401`",
                "الهوية غائبة أو غير صالحة",
                "ترويسة `WWW-Authenticate`",
              ],
              cellsEn: [
                "No identity token or expired token",
                "401",
                "Identity absent or invalid",
                "`WWW-Authenticate` header",
              ],
            },
            {
              cellsAr: [
                "متعلم يحاول تعديل دورة غيره",
                "`403`",
                "هوية معروفة ممنوعة",
                "سبب عام دون تسريب وجود سري",
              ],
              cellsEn: [
                "Learner editing another's course",
                "403",
                "Known identity, barred",
                "Generic reason without leaking secret existence",
              ],
            },
            {
              cellsAr: [
                "تسجيل مكرر في الدورة نفسها",
                "`409`",
                "تعارض مع الحالة الحالية",
                "رابط التسجيل القائم إن أمكن",
              ],
              cellsEn: [
                "Duplicate enrollment in same course",
                "409",
                "Conflict with current state",
                "Link to existing enrollment if possible",
              ],
            },
            {
              cellsAr: [
                "بصمة `If-Match` قديمة",
                "`412`",
                "فشل شرط ترويسة صريح",
                "البصمة الحالية في `ETag`",
              ],
              cellsEn: [
                "Stale `If-Match` fingerprint",
                "412",
                "Explicit header precondition failed",
                "Current fingerprint in `ETag`",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: خطأ داخل رد ناجح يسمم المنظومة",
            en: "Warning: an error inside a success response poisons the ecosystem",
          },
          body: {
            ar: 'رد `200` بجسم `{"success": false}` يكسر المراقبة والتنبيه وإعادة المحاولة والتخزين المؤقت دفعة واحدة، لأن كل طبقة وسيطة ترى نجاحًا. العائلة أولًا: خطأ العميل `4xx` وخطأ الخادم `5xx` مهما كانت اتفاقات فريقك الداخلية مريحة.',
            en: 'A 200 response with a `{"success": false}` body breaks monitoring, alerting, retries, and caching at once, because every intermediary layer sees success. Family first: client error 4xx, server error 5xx, however convenient your team\'s internal conventions feel.',
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "أفعال مغيّرة خلف `GET`",
          en: "State-changing actions behind GET",
        },
        body: {
          ar: "حذف أو نشر أو تأكيد برابط `GET` ينفذه زاحف أو معاينة رابط أو إعادة تحميل، وتتسرب مساراته في السجلات. الأفعال لمناهجها الصحيحة، و`GET` للقراءة فقط مهما كان ذلك أبسط في قالب أو زر.",
          en: "Deletion, publishing, or confirmation via a GET link is executed by crawlers, link previews, or reloads, and its paths leak into logs. Actions belong to their proper methods; GET is read-only however simpler it feels in a template or button.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "`200` لكل شيء وأخطاء في الأجسام",
          en: "200 for everything and errors in bodies",
        },
        body: {
          ar: "توحيد كل النتائج في `200` يحرم العملاء والوسطاء والمراقبة من دلالات جاهزة ويجبر كل مستهلك على تعلم اتفاقاتك الخاصة. دقة العائلة ثم الرمز هي ما يجعل الواجهة موحدة فعلًا.",
          en: "Flattening every outcome into 200 denies clients, intermediaries, and monitoring ready-made semantics and forces every consumer to learn your private conventions. Family precision, then code precision, is what makes an interface truly uniform.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "إغفال الترويسات المرافقة الواجبة",
          en: "Omitting required companion headers",
        },
        body: {
          ar: "`201` بلا `Location` و`405` بلا `Allow` و`401` بلا `WWW-Authenticate` و`429` بلا `Retry-After` رموز نصف مكتملة تجبر العميل على التخمين. الرمز والترويسة المرافقة وحدة دلالية واحدة في العقد والاختبارات.",
          en: "201 without `Location`, 405 without `Allow`, 401 without `WWW-Authenticate`, and 429 without `Retry-After` are half-complete codes forcing clients to guess. Code and companion header are one semantic unit in contract and tests.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "جدول قرارات عملية تسجيل كاملة",
          en: "A decision table for a complete enrollment operation",
        },
        prompt: {
          ar: "صمّم عملية تسجيل متعلم في دورة: حدد المنهج والمسار، وكل رمز حالة ممكن مع ترويساته المرافقة وجسمه، من النجاح إلى التكرار وامتلاء المقاعد وانتهاء الهوية ومخالفة التحقق.",
          en: "Design a learner-enrollment operation: specify method and path, and every possible status code with companion headers and body, from success through duplication, full seats, expired identity, and validation violation.",
        },
        requirements: {
          ar: [
            "منهج ومسار موارد مبرران بدلالاتهما وخصائص إعادة المحاولة.",
            "ست نتائج على الأقل برموز دقيقة وترويسات مرافقة واجبة.",
            "تمييز صريح بين `409` للتكرار والامتلاء و`422` للتحقق و`401`/`403`.",
            "خطة عدم تكرار أثر لإعادة محاولة العميل بعد انقطاع شبكة.",
          ],
          en: [
            "Method and resource path justified by semantics and retry properties.",
            "At least six outcomes with precise codes and required companion headers.",
            "Explicit distinction among 409 for duplication/fullness, 422 for validation, and 401/403.",
            "An idempotency plan for client retry after network failure.",
          ],
        },
        hint: {
          ar: "امشِ بأسئلة القرار مرتبة: فهم، هوية، وجود، منهج، صلاحية، تعارض حالة، تحقق، ثم نجاح بصوره.",
          en: "Walk the decision questions in order: understood, identity, existence, method, permission, state conflict, validation, then success in its forms.",
        },
        solution: {
          language: "http",
          code: `POST /api/v1/courses/{slug}/enrollments
Authorization: Bearer <access-token>
Idempotency-Key: 9d2f-learner7-django-basics
Content-Type: application/json

{"learner_id": 7}

# Outcomes:
# 201 Created        + Location: /api/v1/enrollments/9182
# 400 Bad Request جسم JSON مشوّه
# 401 Unauthorized + WWW-Authenticate: Bearer (رمز منتهٍ)
# 403 Forbidden متعلم ممنوع من تسجيل آخرين
# 404 Not Found slug كورس غير موجود
# 409 Conflict مسجل أصلًا، أو مقاعد ممتلئة
# 422 Unprocessable learner_id مفقود/ليس عددًا صحيحًا
# أمان إعادة: نفس Idempotency-Key يعيد أول 201
# بدل إنشاء تسجيل مكرر.`,
          explanation: {
            ar: "كل نتيجة برمزها الدقيق وترويستها المرافقة، ومفتاح عدم التكرار يجعل إعادة محاولة `POST` آمنة الأثر رغم أن المنهج وحده لا يضمن ذلك.",
            en: "Every outcome with its precise code and companion header, and the idempotency key makes POST retry effect-safe although the method alone does not guarantee it.",
          },
        },
      },
      {
        title: {
          ar: "محاكاة مخزن موارد بمناهج ورموز دقيقة",
          en: "Simulate a resource store with precise methods and codes",
        },
        prompt: {
          ar: "ابنِ محاكاة `JavaScript` لمخزن دروس يدعم `GET` و`POST` و`PUT` و`PATCH` و`DELETE` برموز دقيقة وترويسات مرافقة، واثبت أن تكرار `PUT` و`DELETE` ثابت الأثر بينما `POST` المكرر ينشئ نسخًا.",
          en: "Build a JavaScript simulation of a lessons store supporting GET, POST, PUT, PATCH, and DELETE with precise codes and companion headers, proving repeated PUT and DELETE are effect-stable while repeated POST creates copies.",
        },
        requirements: {
          ar: [
            "`201` مع `Location` للإنشاء و`404` للغائب و`422` للتحقق الفاشل.",
            "`PUT` يستبدل كاملًا و`PATCH` يعدل جزئيًا بفرق ظاهر في النتيجة.",
            "تكرار `PUT` و`DELETE` يثبت ثبات الأثر رغم اختلاف الرد أحيانًا.",
            "تكرار `POST` نفسه ينشئ موردين فيظهر خطر إعادة المحاولة العمياء.",
          ],
          en: [
            "201 with `Location` for creation, 404 for absence, 422 for failed validation.",
            "PUT replaces wholly and PATCH modifies partially with a visible result difference.",
            "Repeated PUT and DELETE prove effect stability despite sometimes differing responses.",
            "Repeating the same POST creates two resources, exposing blind-retry danger.",
          ],
        },
        hint: {
          ar: "مثّل الرد كائنًا فيه رمز وترويسات وجسم، واجعل كل منهج دالة صغيرة فوق خريطة مخزن واحدة.",
          en: "Represent a response as an object with code, headers, and body, and make each method a small function over one store map.",
        },
        solution: {
          language: "javascript",
          code: `const store = new Map();
let nextId = 1;

function reply(status, headers, body) {
  return { status, headers: headers || {}, body: body || null };
}

function createLesson(data) {
  if (!data.title || data.title.length < 3) {
    return reply(422, {}, { error: "title too short" });
  }
  const id = nextId++;
  store.set(id, { id, title: data.title, level: data.level });
  return reply(201, { Location: "/lessons/" + id }, store.get(id));
}

function replaceLesson(id, data) {
  const existed = store.has(id);
  store.set(id, { id, title: data.title, level: data.level });
  return reply(existed ? 200 : 201,
    { Location: "/lessons/" + id }, store.get(id));
}

function patchLesson(id, data) {
  if (!store.has(id)) return reply(404, {}, { error: "absent" });
  Object.assign(store.get(id), data);
  return reply(200, {}, store.get(id));
}

function deleteLesson(id) {
  if (!store.has(id)) return reply(404, {}, { error: "absent" });
  store.delete(id);
  return reply(204);
}

console.log(createLesson({ title: "HTTP Basics", level: "beginner" }));
console.log(createLesson({ title: "HTTP Basics", level: "beginner" }));
console.log(replaceLesson(1, { title: "HTTP Basics", level: "all" }));
console.log(replaceLesson(1, { title: "HTTP Basics", level: "all" }));
console.log(patchLesson(1, { level: "intermediate" }));
console.log(deleteLesson(2));
console.log(deleteLesson(2));
console.log("store size:", store.size);`,
          explanation: {
            ar: "المحاكاة تظهر الفرق عمليًا: `POST` المكرر ضاعف المورد، بينما `PUT` و`DELETE` المكرران ثبت أثرهما، والرموز والترويسات جزء من كل رد.",
            en: "The simulation shows the difference practically: repeated POST duplicated the resource, while repeated PUT and DELETE held their effect, with codes and headers part of every response.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المناهج أفعال موحدة الدلالة في `RFC 9110`؛ كسرها يدمر ثقة العملاء والوسطاء والزواحف بطلباتك.",
      "الأمان للقراءة فقط وعدم التكرار لثبات الأثر، وبهما تُبنى قواعد إعادة المحاولة الآلية.",
      "دقة `2xx` حرفة: `201` مع `Location` و`202` برابط متابعة و`204` بلا جسم فعلًا.",
      "قرارات `4xx` بأسئلة مرتبة تحسم أزواج `400`/`422` و`401`/`403` و`409`/`412`.",
      "الرمز وترويسته المرافقة وحدة واحدة، ولا خطأ أبدًا داخل جسم رد ناجح.",
    ],
    takeawaysEn: [
      "Methods are uniform-semantics verbs in RFC 9110; breaking them destroys client, intermediary, and crawler trust in your requests.",
      "Safety is read-only and idempotency is effect stability; together they ground automatic retry rules.",
      "2xx precision is craft: 201 with `Location`, 202 with a follow-up link, 204 with truly no body.",
      "4xx decisions by ordered questions settle the 400/422, 401/403, and 409/412 pairs.",
      "Code and companion header are one unit, and never an error inside a successful response body.",
    ],
    glossary: [
      {
        term: "Safe Method",
        definition: {
          ar: "منهج للقراءة فقط دلاليًا لا يغيّر حالة الخادم، مثل `GET` و`HEAD` و`OPTIONS`.",
          en: "A semantically read-only method that does not change server state, such as GET, HEAD, and OPTIONS.",
        },
      },
      {
        term: "Idempotent",
        definition: {
          ar: "خاصية ثبات الأثر عند تكرار الطلب نفسه، مثل `PUT` و`DELETE`، ولو اختلف الرد.",
          en: "The property of same effect when the same request repeats, such as PUT and DELETE, even if responses differ.",
        },
      },
      {
        term: "201 Created + Location",
        definition: {
          ar: "رد إنشاء مورد جديد يعلن مساره في ترويسة `Location` ليصل إليه العميل دون تخمين.",
          en: "A new-resource creation response declaring its path in the `Location` header so clients reach it without guessing.",
        },
      },
      {
        term: "409 Conflict",
        definition: {
          ar: "تعارض الطلب مع الحالة الحالية للمورد، كتسجيل مكرر أو مقاعد ممتلئة.",
          en: "The request conflicting with the resource's current state, such as duplicate enrollment or full seats.",
        },
      },
      {
        term: "412 Precondition Failed",
        definition: {
          ar: "فشل شرط ترويسة صريح مثل `If-Match` ببصمة قديمة، حماية من الكتابة فوق تغيير أحدث.",
          en: "Failure of an explicit header precondition such as `If-Match` with a stale fingerprint, guarding against overwriting newer changes.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// rest-methods-status-codes-demo.js
// خصائص دالة ونصيحة إعادة ومنطق قرار حالة.
// لا يعتمد إطارًا: Node.js عادي، بلا اعتماديات.

const METHODS = {
  GET:     { safe: true,  idempotent: true },
  HEAD:    { safe: true,  idempotent: true },
  OPTIONS: { safe: true,  idempotent: true },
  PUT:     { safe: false, idempotent: true },
  DELETE:  { safe: false, idempotent: true },
  POST:    { safe: false, idempotent: false },
  PATCH:   { safe: false, idempotent: false },
};

function retryAdvice(method, hasKey) {
  const p = METHODS[method];
  if (p.safe) return "retry freely (safe)";
  if (p.idempotent) return "retry safely (idempotent)";
  return hasKey
    ? "retry with same Idempotency-Key"
    : "do not auto-retry";
}

for (const m of Object.keys(METHODS)) {
  console.log(m.padEnd(8), retryAdvice(m, false));
}
console.log("POST+key", retryAdvice("POST", true));

function decideStatus(ctx) {
  if (!ctx.parseable) return 400;
  if (!ctx.authenticated) return 401;
  if (!ctx.exists) return 404;
  if (!ctx.methodAllowed) return 405;
  if (!ctx.authorized) return 403;
  if (!ctx.mediaTypeOk) return 415;
  if (!ctx.preconditionOk) return 412;
  if (ctx.stateConflict) return 409;
  if (!ctx.valid) return 422;
  if (ctx.created) return 201;
  if (ctx.acceptedAsync) return 202;
  if (ctx.noBody) return 204;
  return 200;
}

const base = {
  parseable: true, authenticated: true, exists: true,
  methodAllowed: true, authorized: true, mediaTypeOk: true,
  preconditionOk: true, stateConflict: false, valid: true,
  created: false, acceptedAsync: false, noBody: false,
};
const scenarios = [
  ["malformed JSON", { parseable: false }],
  ["expired token", { authenticated: false }],
  ["missing course", { exists: false }],
  ["DELETE on read-only", { methodAllowed: false }],
  ["other learner data", { authorized: false }],
  ["XML body refused", { mediaTypeOk: false }],
  ["stale If-Match", { preconditionOk: false }],
  ["duplicate enrollment", { stateConflict: true }],
  ["short title", { valid: false }],
  ["enrollment created", { created: true }],
  ["certificate batch", { acceptedAsync: true }],
  ["lesson deleted", { noBody: true }],
  ["course fetched", {}],
];
for (const [name, patch] of scenarios) {
  console.log(name.padEnd(22), decideStatus({ ...base, ...patch }));
}`,
    quiz: [
      {
        questionAr:
          "انقطعت الشبكة بعد إرسال `DELETE /lessons/9` وقبل وصول الرد، فأعاد العميل الطلب تلقائيًا فعاد `404`. هل تصرف العميل صحيح وهل الرد الثاني سليم؟",
        questionEn:
          "The network dropped after sending `DELETE /lessons/9` and before the response; the client auto-retried and got 404. Was the client right, and is the second response sound?",
        optionsAr: [
          "كلاهما خطأ؛ إعادة الحذف تحذف درسًا آخر",
          "العميل مخطئ لأن `DELETE` غير آمن فلا يعاد أبدًا",
          "الرد الثاني يجب أن يكون `500` لأن الدرس كان موجودًا",
          "العميل محق لأن `DELETE` غير مكرر الأثر، و`404` ثانية سليمة لأن الأثر واحد وإن اختلف الرد",
        ],
        optionsEn: [
          "Both wrong; re-deleting removes another lesson",
          "The client erred because DELETE is unsafe and must never repeat",
          "The second response must be 500 because the lesson existed",
          "The client was right because DELETE is idempotent, and a second 404 is sound since effect is one even if the response differs",
        ],
        answer: 3,
        explanationAr:
          "عدم تكرار الأثر يجيز إعادة المحاولة رغم أن المنهج مغيّر للحالة، واختلاف الرد الثاني لا ينقض ثبات الأثر.",
        explanationEn:
          "Idempotency permits the retry although the method changes state, and a differing second response does not contradict effect stability.",
      },
      {
        questionAr:
          "طلب إنشاء دورة بجسم `JSON` سليم الصيغة لكن العنوان حرفان والسعر سالب. أي رمز ولماذا لا غيره؟",
        questionEn:
          "A course-creation request has well-formed JSON but a two-character title and negative price. Which code, and why not another?",
        optionsAr: [
          "`400` لأن أي خطأ في الجسم تشويه طلب",
          "`422` لأن الصيغة مفهومة والقواعد مخالفة، بتفاصيل حقلية",
          "`409` لأن السعر يتعارض مع العنوان",
          "`500` لأن التحقق فشل داخل الخادم",
        ],
        optionsEn: [
          "400 because any body error is request malformation",
          "422 because format is understood and rules are violated, with field detail",
          "409 because price conflicts with title",
          "500 because validation failed inside the server",
        ],
        answer: 1,
        explanationAr:
          "`400` لغير المفهوم أصلًا و`422` للمفهوم المخالف لقواعد التحقق والمجال؛ لا تعارض حالة هنا ولا عطل خادم.",
        explanationEn:
          "400 is for the not-understood-at-all and 422 for the understood but validation/domain-rule-violating; there is no state conflict or server fault here.",
      },
      {
        questionAr:
          "متعلم مسجل الدخول يحاول حذف دورة مدرّب آخر، ورمز هويته صالح. أي رد أدق، ومتى قد تختار بديلًا أمنيًا؟",
        questionEn:
          "A logged-in learner tries to delete another instructor's course with a valid identity token. Which response is most precise, and when might you choose a security alternative?",
        optionsAr: [
          "`401` لأن الحذف ممنوع عليه",
          "`409` لأن ملكية الدورة تتعارض مع طلبه",
          "`403` لأن الهوية معروفة وممنوعة، وقد تختار `404` إذا كان وجود المورد نفسه سرًا لا يؤكد لغير المخوّلين",
          "`405` لأن الحذف غير متاح لهذا المستخدم",
        ],
        optionsEn: [
          "401 because deletion is forbidden to them",
          "409 because course ownership conflicts with the request",
          "403 because identity is known and barred; you might choose 404 if the resource's existence itself is secret from the unauthorized",
          "405 because deletion is unavailable to this user",
        ],
        answer: 2,
        explanationAr:
          "`401` لغياب هوية صالحة لا للمنع، و`403` للهوية المعروفة الممنوعة، مع استثناء إخفاء الوجود الموثق أمنيًا.",
        explanationEn:
          "401 is for absent valid identity, not prohibition; 403 is for known barred identity, with the documented existence-hiding security exception.",
      },
      {
        questionAr:
          "عملية توليد شهادات ألف متعلم تستغرق دقائق. ما التصميم الصحيح للرد الأول ومتابعة العميل؟",
        questionEn:
          "Generating certificates for a thousand learners takes minutes. What is the correct design for the first response and client follow-up?",
        optionsAr: [
          "`202 Accepted` مع `Location` لمورد مهمة يستطلعه العميل حتى الاكتمال",
          "`201` فورًا ادعاءً أن الشهادات أُنشئت",
          "إبقاء الاتصال مفتوحًا حتى الانتهاء ثم `200`",
          "`204` لأن لا جسم جاهزًا بعد",
        ],
        optionsEn: [
          "202 Accepted with `Location` to a job resource the client polls until completion",
          "201 immediately claiming certificates were created",
          "Hold the connection open until done, then 200",
          "204 because no body is ready yet",
        ],
        answer: 0,
        explanationAr:
          "`202` يعلن قبولًا مؤجلًا بصدق مع رابط متابعة، بينما الاتصال المفتوح هش وادعاء الإنشاء كذب دلالي و`204` يخفي أن عملًا جارٍ.",
        explanationEn:
          "202 honestly declares deferred acceptance with a follow-up link, while the held connection is fragile, claiming creation is a semantic lie, and 204 hides that work is ongoing.",
      },
    ],
  },
  {
    slug: "rest-headers-content-negotiation",
    titleAr: "الترويسات والتفاوض على المحتوى: بيانات وصفية تقود الرسالة",
    titleEn: "Headers and content negotiation: metadata steering the message",
    summaryAr:
      "الدرس الرابع في وحدة أساسيات `REST` ضمن دورة متوسطة تفترض `JavaScript`/`TypeScript` ويفضّل أساسيات باك إند (`Node.js` أو `Django`). بعد الموارد والمناهج والرموز، ندرس طبقة البيانات الوصفية التي تجعل الرسالة وصفية ذاتيًا: ترويسات الطلب والرد الأساسية، وأنواع الوسائط (`Media Types`) و`Accept` و`Content-Type`، والتفاوض على اللغة والترميز والضغط، والترويسات الشرطية بمدخل تأسيسي (`ETag` و`If-None-Match` و`If-Match`)، ومتى تستحق ترويسة مخصصة وجودها ومتى تكون عبئًا، ونظافة الترويسات أمنيًا من تسريب المعلومات وحقن الترويسات وكشف البنية الداخلية. الهدف أن تقرأ أي تبادل `HTTP` وتفهم من قرر ماذا ولماذا.",
    summaryEn:
      "The fourth lesson in the REST foundations unit of an intermediate course assuming JavaScript/TypeScript and ideally backend basics (Node.js or Django). After resources, methods, and codes, we study the metadata layer making messages self-descriptive: core request and response headers, media types with `Accept` and `Content-Type`, negotiation of language, charset, and compression, conditional headers as a foundation (`ETag`, `If-None-Match`, `If-Match`), when a custom header earns its existence and when it is a burden, and header hygiene security from information leakage, header injection, and internal-structure disclosure. The goal is reading any HTTP exchange and understanding who decided what and why.",
    duration: "125 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers",
    prerequisitesAr: [
      "دروس الوحدة السابقة: القيود والموارد والمناهج ورموز الحالة وخصائصها.",
      "إتمام `JavaScript`/`TypeScript` في المسار الموجّه، ويفضّل أساسيات باك إند (`Node.js` أو `Django`).",
      "قراءة تبادل `HTTP` خام مرة على الأقل بأداة مثل `curl -v` أو تبويب الشبكة.",
    ],
    prerequisitesEn: [
      "The unit's previous lessons: constraints, resources, methods, status codes, and their properties.",
      "JavaScript/TypeScript completed in the guided path, ideally with backend basics (Node.js or Django).",
      "Having read a raw HTTP exchange at least once with a tool like `curl -v` or the network tab.",
    ],
    objectivesAr: [
      "تصنيف الترويسات الأساسية بحسب وظيفتها: تمثيل، تفاوض، شرطية، تخزين، أمان، توجيه.",
      "تنفيذ تفاوض محتوى صحيح بأنواع الوسائط وقيم الجودة `q` ورد `406` عند التعذر.",
      "التمييز بين `Accept` لما يريده العميل و`Content-Type` لما أُرسل فعلًا في الاتجاهين.",
      "استخدام الترويسات الشرطية لإعادة التحقق ومنع الكتابة فوق تغييرات أحدث.",
      "الحكم على الترويسات المخصصة ونظافة الترويسات أمنيًا وتشغيليًا بمعايير واضحة.",
    ],
    objectivesEn: [
      "Classify core headers by function: representation, negotiation, conditional, caching, security, routing.",
      "Implement correct content negotiation with media types, quality values `q`, and 406 when impossible.",
      "Distinguish `Accept` for what the client wants from `Content-Type` for what was actually sent, in both directions.",
      "Use conditional headers for revalidation and preventing overwrites of newer changes.",
      "Judge custom headers and header hygiene on security and operations with clear criteria.",
    ],
    explanationAr: [
      "الترويسات هي **البيانات الوصفية** (`Metadata`) التي تجعل رسالة `HTTP` وصفية ذاتيًا: تخبر القارئ — عميلًا كان أو خادمًا أو وسيطًا — بنوع الجسم ولغته وحجمه وبصمته وقابلية تخزينه وهوية مرسله وشروط قبوله، دون فتح الجسم نفسه. أسماؤها غير حساسة لحالة الأحرف، وقيمها نصية ببنية معرفة لكل ترويسة في `RFC 9110` وسجلات `IANA`، والخلط بينها أو اختراع معانٍ خاصة لأسماء قياسية يكسر الوسطاء الذين يتصرفون بناء على الدلالات القياسية. صنّفها وظيفيًا لتتذكرها: ترويسات **تمثيل** (`Content-Type` و`Content-Language` و`Content-Length`)، وترويسات **تفاوض** (`Accept` وأخواتها)، وترويسات **شرطية** (`ETag` و`If-Match` و`If-None-Match`)، وترويسات **تخزين مؤقت** (`Cache-Control` و`Expires`)، وترويسات **مصادقة** (`Authorization` و`WWW-Authenticate`)، وترويسات **توجيه وسياق** (`Host` و`User-Agent` و`Referer`). كل قرار في هذا الدرس يقع في إحدى هذه العائلات.",
      "**التفاوض على المحتوى** (`Content Negotiation`) هو آلية اختيار التمثيل المناسب لمورد واحد: العميل يعلن في `Accept` أنواع الوسائط التي يقبلها مرتبة بقيم جودة (`q`) بين صفر وواحد، و`Accept-Language` للغات المفضلة، و`Accept-Encoding` لترميزات الضغط، فيختار الخادم أفضل ما يستطيع تقديمه ويعلن اختياره في `Content-Type` و`Content-Language` و`Content-Encoding`، مع ترويسة `Vary` تخبر المخازن المؤقتة بأي ترويسات طلب يختلف الرد حتى لا تقدم نسخة عربية لمن طلب الإنجليزية. إن لم يستطع الخادم تقديم أي نوع مقبول فالرد الصادق `406 Not Acceptable` مع قائمة المتاح، لا إرسال نوع لم يطلبه العميل صامتًا. وفي الاتجاه المعاكس يعلن العميل نوع جسمه في `Content-Type`، فإن لم تقبله النقطة النهائية فالرد `415 Unsupported Media Type`. لاحظ الفصل الحاسم: `Accept` رغبة مستقبلية، و`Content-Type` وصف واقع لما في الجسم فعلًا، وخلطهما من أكثر أخطاء المبتدئين شيوعًا.",
      "أنواع الوسائط نفسها بنية ذات معنى: `application/json` للنوع العام، و`application/problem+json` لتمثيل متخصص كما سيأتي في درس الأخطاء، ومعلمات مثل `charset=utf-8` للترميز النصي — وإن كان `JSON` بترميز `UTF-8` افتراضيًا بحسب مواصفته، فإعلان الترميز صراحة في الأنواع النصية الأخرى عادة سليمة خاصة مع العربية التي يفسدها افتراض ترميز خاطئ إلى رموز مشوهة. اللغة بدورها ليست زينة في منصة عربية أولًا: درس قد يتوفر بتمثيلين عربي وإنجليزي لمورد واحد، فيختار التفاوض بحسب `Accept-Language` مع احترام ترتيب الجودة وسقوط منظم إلى لغة افتراضية معلنة في `Content-Language`. والضغط (`gzip` أو `br`) تفاوض آخر يوفر عرض نطاق كبيرًا في أجسام `JSON` النصية، تديره الوسطاء والأطر غالبًا، لكن فهمه يفسر اختلاف أحجام الردود وبصماتها بين عملاء مختلفين.",
      "الترويسات **الشرطية** تحوّل البصمات إلى حماية وكفاءة. الخادم يرفق `ETag` بصمة لنسخة التمثيل الحالية، فيعيد العميل طلبًا بـ`If-None-Match` حاملًا بصمته المخزنة؛ إن تطابقت فالرد `304 Not Modified` بلا جسم، موفرًا النقل والمعالجة مع بقاء البيانات حديثة التحقق. وفي الكتابة، `If-Match` ببصمة النسخة التي قرأها العميل يجعل التعديل مشروطًا بعدم تغير المورد منذ القراءة، فإن تغير فالرد `412 Precondition Failed` بدل سحق تغيير زميل بصمت — وهو أساس التحكم المتفائل في التزامن (`Optimistic Concurrency`). أما الترويسات **المخصصة** فتستحق وجودها حين تحمل بيانات وصفية عابرة لا تنتمي للجسم ولا للمسار — مفتاح عدم تكرار، معرّف تتبع طلب، إصدار عقد عند اختيار التفاوض بالإصدار — وبأسماء واضحة موثقة في العقد، لا ببادئة `X-` المهجورة توجيهيًا منذ زمن. ونظافة الترويسات أمن: لا تسرب إصدارات برمجيات في `Server` و`X-Powered-By`، ولا تضع أسرارًا في ترويسات تُسجل، وعقّم أي قيمة مشتقة من مدخل مستخدم ضد حقن أسطر جديدة (`CRLF Injection`)، وافترض أن كل ترويسة واردة ادعاء غير موثوق حتى يتحقق منه الخادم.",
    ],
    explanationEn: [
      "Headers are the **metadata** making an HTTP message self-descriptive: they tell the reader—client, server, or intermediary—the body's type, language, size, fingerprint, storability, sender identity, and acceptance conditions, without opening the body itself. Their names are case-insensitive, values textual with per-header structure defined in RFC 9110 and IANA registries, and confusing them or inventing private meanings for standard names breaks intermediaries acting on standard semantics. Classify them functionally to remember them: **representation** headers (`Content-Type`, `Content-Language`, `Content-Length`), **negotiation** headers (`Accept` and siblings), **conditional** headers (`ETag`, `If-Match`, `If-None-Match`), **caching** headers (`Cache-Control`, `Expires`), **authentication** headers (`Authorization`, `WWW-Authenticate`), and **routing/context** headers (`Host`, `User-Agent`, `Referer`). Every decision in this lesson falls in one of these families.",
      "**Content negotiation** is the mechanism choosing the right representation for one resource: the client declares in `Accept` the media types it accepts ordered by quality values (`q`) between zero and one, `Accept-Language` for preferred languages, and `Accept-Encoding` for compression encodings; the server picks the best it can serve and declares its choice in `Content-Type`, `Content-Language`, and `Content-Encoding`, with a `Vary` header telling caches by which request headers the response differs so an Arabic copy is not served to whoever asked English. If the server can serve no acceptable type, the honest reply is 406 Not Acceptable with the available list, not silently sending an unrequested type. In the opposite direction the client declares its body type in `Content-Type`; if the endpoint does not accept it, the reply is 415 Unsupported Media Type. Note the decisive split: `Accept` is a future desire, `Content-Type` a factual description of what is actually in the body, and confusing them is among beginners' most common errors.",
      "Media types themselves carry meaningful structure: `application/json` for the general type, `application/problem+json` for a specialized representation as the error lesson will show, and parameters like `charset=utf-8` for text encoding—and while JSON is UTF-8 by its specification's default, explicitly declaring charset in other text types is sound practice, especially with Arabic that a wrong encoding assumption corrupts into mojibake. Language, in turn, is no decoration on an Arabic-first platform: a lesson may exist in Arabic and English representations of one resource, negotiation choosing by `Accept-Language` respecting quality order with orderly fallback to a declared default in `Content-Language`. Compression (`gzip` or `br`) is another negotiation saving large bandwidth on textual JSON bodies, usually managed by intermediaries and frameworks, but understanding it explains differing response sizes and fingerprints across clients.",
      "Conditional headers turn fingerprints into protection and efficiency. The server attaches an `ETag` fingerprint of the current representation version; the client re-requests with `If-None-Match` carrying its stored fingerprint; if it matches, the reply is 304 Not Modified without a body, saving transfer and processing while data stays freshly validated. On writing, `If-Match` with the fingerprint of the version the client read makes modification conditional on the resource not having changed since reading; if it changed, the reply is 412 Precondition Failed instead of silently crushing a colleague's change—the basis of optimistic concurrency control. Custom headers earn existence when carrying cross-cutting metadata belonging to neither body nor path—an idempotency key, a request tracing id, a contract version when versioning by negotiation—with clear names documented in the contract, not the long-deprecated `X-` prefix. And header hygiene is security: do not leak software versions in `Server` and `X-Powered-By`, never put secrets in headers that get logged, sanitize any user-derived value against newline injection (CRLF injection), and assume every incoming header is an untrusted claim until the server verifies it.",
    ],
    sections: [
      {
        title: {
          ar: "تفاوض أنواع الوسائط وقيم الجودة",
          en: "Media-type negotiation and quality values",
        },
        paragraphs: {
          ar: [
            "قيمة `Accept` قائمة نطاقات أنواع مرتبة بتفضيل معلن: `application/json;q=1.0, text/html;q=0.8, */*;q=0.1` تعني أفضلها `JSON` ثم `HTML` ثم أي شيء بجودة دنيا، وقيمة `q=0` تعني رفضًا صريحًا لا تفضيلًا منخفضًا. خوارزمية الخادم تختار من تمثيلاته المتاحة أعلى جودة مقبولة، مع كسر التعادل بترتيب تفضيل الخادم أو خصوصية النطاق الأضيق. هذا يسمح لمورد واحد — تقرير تقدم مثلًا — أن يقدم `JSON` للواجهة و`CSV` للتنزيل و`PDF` للطباعة من مسار واحد، بدل مسارات امتدادات متوازية تتكاثر مع كل صيغة. لكن لا تبالغ: كل تمثيل إضافي سطح اختبار وصيانة وتوثيق، فقدم الصيغ التي يحتاجها عملاء حقيقيون لا كل ما يمكن تخيله.",
            "وإن تعذر التوافق فالصدق `406` مع جسم يعدد الأنواع المتاحة، حتى يصحح العميل طلبه بدل تحليل جسم بصيغة لم يتوقعها فينهار بخطأ غامض بعيد عن السبب. وفي الاتجاه الآخر، جسم وارد بنوع لا تقبله النقطة النهائية يرد `415` لا `400` العامة، فيعرف العميل أن المشكلة في نوع المحتوى لا في محتواه. وتذكّر `Vary: Accept, Accept-Language` كلما اختلف الرد باختلاف ترويسات الطلب؛ إغفالها يعني أن مخزنًا وسيطًا قد يقدم تمثيل عميل لعميل آخر، وهو خطأ يظهر متقطعًا ويصعب تتبعه لأنه يعتمد على ترتيب وصول الطلبات إلى المخزن.",
          ],
          en: [
            "An `Accept` value is a list of type ranges with declared preference: `application/json;q=1.0, text/html;q=0.8, */*;q=0.1` means JSON best, then HTML, then anything at minimal quality, and `q=0` means explicit refusal, not low preference. The server's algorithm picks from its available representations the highest acceptable quality, breaking ties by server preference or narrower range specificity. This lets one resource—a progress report, say—serve JSON to the frontend, CSV for download, and PDF for print from one path, instead of parallel extension paths multiplying with each format. But do not overdo it: every extra representation is test, maintenance, and documentation surface, so serve formats real clients need, not every imaginable one.",
            "When agreement is impossible, honesty is 406 with a body listing available types, so clients fix their request instead of parsing an unexpected format and crashing with an obscure error far from the cause. In the other direction, an incoming body of a type the endpoint does not accept replies 415, not generic 400, so clients know the problem is content type, not content. And remember `Vary: Accept, Accept-Language` whenever the response differs by request headers; omitting it means an intermediary cache may serve one client's representation to another, an intermittent bug hard to trace because it depends on request arrival order at the cache.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `// تفاوض محتوى: حلّل Accept، اختر أفضل نوع متاح.
function parseAccept(header) {
  return header.split(",").map((part) => {
    const pieces = part.trim().split(";");
    const type = pieces[0].trim();
    let q = 1;
    for (const piece of pieces.slice(1)) {
      const trimmed = piece.trim();
      if (trimmed.startsWith("q=")) q = Number(trimmed.slice(2));
    }
    return { type, q };
  });
}

function qualityFor(mediaType, ranges) {
  let best = null;
  for (const range of ranges) {
    const matches =
      range.type === mediaType ||
      range.type === "*/*" ||
      (range.type.endsWith("/*") &&
        mediaType.startsWith(range.type.slice(0, -1)));
    if (!matches) continue;
    const specificity = range.type === mediaType ? 2
      : range.type === "*/*" ? 0 : 1;
    if (!best || specificity > best.specificity) {
      best = { q: range.q, specificity };
    }
  }
  return best ? best.q : 0;
}

function negotiate(acceptHeader, available) {
  const ranges = parseAccept(acceptHeader);
  let winner = null;
  for (const type of available) {
    const q = qualityFor(type, ranges);
    if (q > 0 && (!winner || q > winner.q)) winner = { type, q };
  }
  return winner ? winner.type : null; // null -> 406 Not Acceptable
}

const available = ["application/json", "text/csv", "application/pdf"];
console.log(negotiate("text/csv;q=0.9, application/json;q=0.5",
  available));
console.log(negotiate("application/json, */*;q=0.1", available));
console.log(negotiate("image/png", available));
console.log(negotiate("application/json;q=0, */*;q=0.5", available));`,
          explanation: {
            ar: "تحليل قيم الجودة والخصوصية يختار أفضل تمثيل متاح، والرفض الصريح `q=0` يتغلب على النطاق العام، وغياب التوافق يعني `406`.",
            en: "Quality and specificity analysis picks the best available representation, explicit `q=0` refusal beats the wildcard range, and no agreement means 406.",
          },
          expectedOutput: `text/csv
application/json
null
text/csv`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نسيان `Vary` يسمم المخازن",
            en: "Warning: forgetting `Vary` poisons caches",
          },
          body: {
            ar: "رد يختلف بحسب `Accept` أو `Accept-Language` دون `Vary` معلنة قد يُخزن ويُقدم لعميل طلب تمثيلًا أو لغة أخرى. كل تفاوض يقابله `Vary` بالترويسات المؤثرة، واختبار يتحقق من وجودها.",
            en: "A response varying by `Accept` or `Accept-Language` without a declared `Vary` may be cached and served to a client that asked another representation or language. Every negotiation pairs with `Vary` naming the influencing headers, and a test verifying its presence.",
          },
        },
      },
      {
        title: {
          ar: "اللغة والترميز والضغط في منصة عربية أولًا",
          en: "Language, charset, and compression on an Arabic-first platform",
        },
        paragraphs: {
          ar: [
            "في أكاديمية سند العربية أولًا، تفاوض اللغة قرار منتج لا تفصيل تقني: درس واحد بمورد واحد وتمثيلين، يختار `Accept-Language: ar, en;q=0.8` العربية أولًا، ويسقط منظمًا إلى الإنجليزية عند غياب العربية، ويعلن الخادم ما قدمه فعلًا في `Content-Language` حتى لا تخمن الواجهة اتجاه النص ولغته. بديل شائع هو معلمة استعلام `?lang=ar`، وهي أبسط للروابط القابلة للمشاركة والتخزين، لكنها تخلط اختيار العرض بهوية المورد وتتكاثر في كل مسار؛ كثير من المنصات تجمعهما: ترويسة افتراضية للعملاء البرمجيين ومعلمة صريحة تتغلب عند المشاركة، موثقة بوضوح في العقد. المهم ألا تترك اللغة ضمنية في جسم مختلط الحقول دون إعلان، فيضطر كل عميل لاستنتاج ما كان يجب أن يعلنه الخادم.",
            "الترميز النصي مع العربية حساس تاريخيًا: افتراض ترميز غير `UTF-8` يحول النص إلى رموز مشوهة لا تُصلح لاحقًا في البيانات المخزنة. `JSON` الحديث `UTF-8` بمواصفته، لكن الأنواع النصية الأخرى — `text/csv` لتنزيل تقارير بأسماء عربية مثلًا — تحتاج `charset=utf-8` معلنًا وربما علامة ترتيب بايتات لبرامج جداول معينة، وهو قرار توافقية يوثق ويختبر. والضغط بدوره تفاوض شفاف غالبًا: العميل يعلن `Accept-Encoding: gzip, br` والخادم أو الوسيط يضغط ويعلن `Content-Encoding`، فيوفر عرض نطاق كبيرًا في أجسام نصية متكررة البنية. لا تضغط ما هو مضغوط أصلًا كالصور والفيديو، وانتبه أن الضغط يغير البصمات والحجوم فتتعامل الترويسات الشرطية والمخازن مع كل ترميز بوصفه تمثيلًا مميزًا عبر `Vary: Accept-Encoding`.",
          ],
          en: [
            "On Arabic-first Sanad Academy, language negotiation is a product decision, not a technical detail: one lesson, one resource, two representations; `Accept-Language: ar, en;q=0.8` chooses Arabic first, falls back orderly to English when Arabic is absent, and the server declares what it actually served in `Content-Language` so the frontend never guesses text direction and language. A common alternative is a `?lang=ar` query parameter, simpler for shareable, cacheable links, but it mixes view selection into resource identity and multiplies across paths; many platforms combine both: header default for programmatic clients and an explicit parameter overriding for sharing, clearly documented in the contract. What matters is not leaving language implicit in a mixed-field body without declaration, forcing every client to infer what the server should have declared.",
            "Text encoding with Arabic is historically sensitive: assuming non-UTF-8 encoding turns text into corrupted symbols unfixable later in stored data. Modern JSON is UTF-8 by specification, but other text types—`text/csv` for downloading reports with Arabic names, say—need declared `charset=utf-8` and perhaps a byte-order mark for certain spreadsheet programs, a compatibility decision to document and test. Compression, in turn, is usually transparent negotiation: the client declares `Accept-Encoding: gzip, br`, the server or intermediary compresses and declares `Content-Encoding`, saving large bandwidth on structurally repetitive text bodies. Do not compress the already compressed, like images and video, and note compression changes fingerprints and sizes, so conditional headers and caches treat each encoding as a distinct representation via `Vary: Accept-Encoding`.",
          ],
        },
        code: {
          language: "http",
          snippet: `GET /api/v1/courses/django-basics HTTP/1.1
Host: api.sanad-academy.example
Accept: application/json
Accept-Language: ar, en;q=0.8
Accept-Encoding: gzip, br
Authorization: Bearer <access-token>

HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
Content-Language: ar
Content-Encoding: gzip
Vary: Accept, Accept-Language, Accept-Encoding
Cache-Control: private, max-age=60
ETag: "course-django-basics-ar-v42"

# نفس مورد، تمثيل إنجليزي مختار بتفاوض:
# Accept-Language: en -> Content-Language: en، ETag مختلف`,
          explanation: {
            ar: "مورد واحد وتمثيل عربي مختار بالتفاوض مع إعلان اللغة والترميز والضغط و`Vary` كاملة، وبصمة خاصة بهذا التمثيل.",
            en: "One resource and an Arabic representation chosen by negotiation, with language, charset, and compression declared, complete `Vary`, and a fingerprint specific to this representation.",
          },
          expectedOutput: `# وسطاء يفتحون نسخًا مخزنة بـAccept + لغة + ترميز؛
# طلب إنجليزي أبدًا يستقبل جسمًا عربيًا مخزنًا.`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أعلن ما قدمته فعلًا",
            en: "Note: declare what you actually served",
          },
          body: {
            ar: "عند سقوط التفاوض إلى لغة أو نوع افتراضي، يعلن `Content-Language` و`Content-Type` الواقع لا رغبة العميل؛ فالواجهة تبني اتجاه النص وتحليله على الإعلان، وكذب الإعلان يكسرها بصمت.",
            en: "When negotiation falls back to a default language or type, `Content-Language` and `Content-Type` declare reality, not the client's desire; the frontend builds text direction and parsing on the declaration, and a lying declaration breaks it silently.",
          },
        },
      },
      {
        title: {
          ar: "الترويسات الشرطية والمخصصة ونظافة الترويسات",
          en: "Conditional and custom headers, and header hygiene",
        },
        paragraphs: {
          ar: [
            "دورة إعادة التحقق نموذج كفاءة: عميل خزّن تمثيلًا ببصمته `ETag`، فإذا انتهت مدة التخزين أعاد الطلب بـ`If-None-Match`؛ تطابق البصمة يعني `304` بلا جسم فيجدد العميل مدة نسخته، واختلافها يعني `200` بتمثيل جديد وبصمة جديدة. البصمة القوية تعني تطابقًا بايتيًا، والضعيفة المبدوءة بـ`W/` تعني تكافؤًا دلاليًا يكفي لإعادة التحقق ولا يكفي لشروط كتابة صارمة. وفي الكتابة يحمي `If-Match` من سباقات التعديل: محرران قرآ النسخة نفسها، أول حفظ يغير البصمة، وثاني حفظ ببصمة قديمة يتلقى `412` فيعيد القراءة والدمج بدل سحق عمل زميله. هذه الآلية رخيصة لأنها تستعمل ترويسات قياسية يفهمها الوسطاء، وتغني عن أقفال خادمية طويلة في أغلب سيناريوهات التحرير.",
            "الترويسة المخصصة الجيدة تحمل بيانات وصفية عابرة للعمليات: `Idempotency-Key` لعدم تكرار الأثر، ومعرّف طلب للتتبع عبر السجلات والخدمات، وربما إصدار عقد عند اختيار التفاوض بالإصدار في درس لاحق. معايير قبولها: لا تنتمي للجسم لأنها عن الرسالة لا المورد، ولا للمسار لأنها ليست هوية، واسمها واضح موثق في العقد مع دلالتها وحدودها، وقيمتها محدودة الحجم ومعقمة. ونظافة الترويسات تشمل الصادر والوارد: احذف كشف الإصدارات من `Server` و`X-Powered-By`، ولا تثق بترويسات سياق واردة مثل `X-Forwarded-For` إلا من وسطاء موثوقين مضبوطين، وعقّم أي قيمة يشتقها الخادم من مدخل مستخدم قبل وضعها في ترويسة رد ضد حقن الأسطر، وحدد أحجام الترويسات وعددها عند البوابة حتى لا تتحول إلى هجوم استنزاف. الترويسات سطح هجوم ومراقبة معًا، فعاملها بحرفة لا بإهمال.",
          ],
          en: [
            "The revalidation cycle is an efficiency model: a client stored a representation with its `ETag` fingerprint; when cache lifetime expires it re-requests with `If-None-Match`; matching fingerprint means 304 without a body and the client refreshes its copy's lifetime, differing means 200 with a new representation and fingerprint. A strong fingerprint means byte equality; a weak one prefixed `W/` means semantic equivalence sufficient for revalidation but not strict write conditions. On writing, `If-Match` guards edit races: two editors read the same version, the first save changes the fingerprint, the second save with a stale fingerprint receives 412 and re-reads and merges instead of crushing a colleague's work. This mechanism is cheap because it uses standard headers intermediaries understand, and replaces long server locks in most editing scenarios.",
            "A good custom header carries operation-crossing metadata: `Idempotency-Key` for effect idempotency, a request id for tracing across logs and services, perhaps a contract version when choosing negotiation-based versioning in a later lesson. Acceptance criteria: it belongs not to the body because it is about the message, not the resource; not to the path because it is not identity; its name is clear and documented in the contract with semantics and limits; its value is size-bounded and sanitized. Header hygiene covers outbound and inbound: strip version disclosure from `Server` and `X-Powered-By`, trust inbound context headers like `X-Forwarded-For` only from configured trusted proxies, sanitize any server-derived-from-user-input value before placing it in a response header against newline injection, and bound header sizes and counts at the gateway so they do not become an exhaustion attack. Headers are an attack and observability surface together; treat them with craft, not neglect.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `// طلبات شرطية: إعادة تحقق (304) وكتابات محروسة (412).
function fingerprint(body) {
  let hash = 0;
  for (const ch of JSON.stringify(body)) {
    hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  }
  return '"' + hash.toString(16) + '"';
}

const course = { slug: "django-basics", title: "Django Basics", v: 42 };
let currentETag = fingerprint(course);

function getCourse(ifNoneMatch) {
  if (ifNoneMatch && ifNoneMatch === currentETag) {
    return { status: 304, headers: { ETag: currentETag }, body: null };
  }
  return {
    status: 200,
    headers: { ETag: currentETag },
    body: { ...course },
  };
}

function updateCourse(ifMatch, changes) {
  if (!ifMatch) return { status: 428, body: "If-Match required" };
  if (ifMatch !== currentETag) {
    return { status: 412, body: "stale version; re-read and merge" };
  }
  Object.assign(course, changes);
  course.v += 1;
  currentETag = fingerprint(course);
  return { status: 200, headers: { ETag: currentETag }, body: course };
}

const first = getCourse(null);
console.log("first GET:", first.status, first.headers.ETag);
console.log("revalidate:", getCourse(first.headers.ETag).status);
const saved = updateCourse(first.headers.ETag, { title: "Django Pro" });
console.log("guarded save:", saved.status, saved.headers.ETag);
console.log("stale save:", updateCourse(first.headers.ETag,
  { title: "Overwrite" }).status);
console.log("final title:", course.title);`,
          explanation: {
            ar: "بصمة التمثيل تقود إعادة تحقق بلا جسم وكتابة محروسة ترفض البصمة القديمة، فتُحمى الكفاءة والتزامن بآلية ترويسات قياسية واحدة.",
            en: "The representation fingerprint drives body-less revalidation and a guarded write rejecting the stale fingerprint, protecting efficiency and concurrency with one standard header mechanism.",
          },
          expectedOutput: `first GET: 200 "45f3f22a"
revalidate: 304
guarded save: 200 "560dbcd5"
stale save: 412
final title: Django Pro`,
        },
        table: {
          title: {
            ar: "جدول قرار: أين تنتمي المعلومة؟",
            en: "Decision table: where does information belong?",
          },
          headers: {
            ar: ["المعلومة", "مكانها الصحيح", "لماذا", "خطأ شائع"],
            en: ["Information", "Correct place", "Why", "Common mistake"],
          },
          rows: [
            {
              cellsAr: [
                "هوية المورد",
                "المسار",
                "اسم دائم قابل للربط والمشاركة",
                "معلمة استعلام تخفي الهوية",
              ],
              cellsEn: [
                "Resource identity",
                "Path",
                "Durable name, linkable and shareable",
                "Query parameter hiding identity",
              ],
            },
            {
              cellsAr: [
                "تصفية وترتيب وترقيم",
                "الاستعلام",
                "اختيار مجموعة جزئية وعرض",
                "مقاطع مسار لكل تصفية",
              ],
              cellsEn: [
                "Filtering, sorting, pagination",
                "Query",
                "Subset and view selection",
                "Path segments per filter",
              ],
            },
            {
              cellsAr: [
                "نوع التمثيل المطلوب",
                "ترويسة `Accept`",
                "تفاوض قياسي يفهمه الوسطاء",
                "امتداد ملف في المسار",
              ],
              cellsEn: [
                "Desired representation type",
                "`Accept` header",
                "Standard negotiation intermediaries understand",
                "File extension in the path",
              ],
            },
            {
              cellsAr: [
                "نوع الجسم المرسل فعلًا",
                "ترويسة `Content-Type`",
                "وصف واقع يبنى عليه التحليل",
                "الاعتماد على تخمين الخادم",
              ],
              cellsEn: [
                "Actually sent body type",
                "`Content-Type` header",
                "Factual description parsing builds on",
                "Relying on server guessing",
              ],
            },
            {
              cellsAr: [
                "مفتاح عدم تكرار ومعرّف تتبع",
                "ترويسة مخصصة موثقة",
                "بيانات وصفية عن الرسالة لا المورد",
                "حقول جسم تلوث تمثيل المورد",
              ],
              cellsEn: [
                "Idempotency key and trace id",
                "Documented custom header",
                "Metadata about the message, not the resource",
                "Body fields polluting the resource representation",
              ],
            },
            {
              cellsAr: [
                "بيانات المورد نفسها",
                "الجسم",
                "حالة المورد هي موضوع الرسالة",
                "ترويسات تحمل بيانات أعمال",
              ],
              cellsEn: [
                "The resource data itself",
                "Body",
                "Resource state is the message subject",
                "Headers carrying business data",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: كل ترويسة واردة ادعاء غير موثوق",
            en: "Security: every incoming header is an untrusted claim",
          },
          body: {
            ar: "ترويسات السياق مثل `X-Forwarded-For` و`User-Agent` يزوّرها أي عميل؛ لا تبنِ عليها قرارات أمان أو حدود معدل إلا عبر وسطاء موثوقين مضبوطين صراحة، وعقّم القيم المشتقة من المستخدم قبل أي إعادة إصدار في ترويسات الرد.",
            en: "Context headers like `X-Forwarded-For` and `User-Agent` are forgeable by any client; never base security or rate-limit decisions on them except through explicitly configured trusted proxies, and sanitize user-derived values before re-emitting them in response headers.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خلط `Accept` بـ`Content-Type`",
          en: "Confusing `Accept` with `Content-Type`",
        },
        body: {
          ar: "الأول رغبة العميل في تمثيل الرد، والثاني وصف نوع الجسم المرسل فعلًا في أي اتجاه. خلطهما ينتج ردودًا بصيغ غير متوقعة ورفضًا غامضًا؛ افحص الترويستين منفصلتين في الشيفرة والاختبارات والعقد.",
          en: "The first is the client's desire for the response representation; the second describes the actually sent body type in either direction. Confusing them yields unexpected formats and obscure rejections; check both headers separately in code, tests, and contract.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "تفاوض بلا `Vary` ولا إعلان واقع",
          en: "Negotiation without `Vary` or reality declaration",
        },
        body: {
          ar: "تمثيلات تختلف باللغة أو النوع أو الضغط دون `Vary` تسمم المخازن الوسيطة، وسقوط صامت للغة افتراضية دون `Content-Language` صادقة يكسر الواجهات. التفاوض الكامل: اختيار وإعلان و`Vary` معًا.",
          en: "Representations differing by language, type, or compression without `Vary` poison intermediary caches, and silent fallback to a default language without honest `Content-Language` breaks frontends. Complete negotiation is choice, declaration, and `Vary` together.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "تسريب البنية وحقن الترويسات",
          en: "Structure leakage and header injection",
        },
        body: {
          ar: "إصدارات برمجيات في ترويسات الرد خريطة مجانية للمهاجم، وقيم مستخدم غير معقمة في ترويسات الرد باب حقن أسطر وتقسيم ردود. احذف الكشف، وعقّم المشتقات، وحدد أحجام الترويسات عند الحافة.",
          en: "Software versions in response headers are a free map for attackers, and unsanitized user values in response headers open newline injection and response splitting. Strip disclosure, sanitize derivatives, and bound header sizes at the edge.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تفاوض لغة ونوع لتقرير تقدم",
          en: "Language and type negotiation for a progress report",
        },
        prompt: {
          ar: "صمّم نقطة تقرير تقدم متعلم تقدم `JSON` للواجهة و`CSV` للتنزيل، بالعربية والإنجليزية. حدد ترويسات الطلب والرد كاملة، وسلوك السقوط الافتراضي، وردود `406` و`415`، و`Vary` الواجبة.",
          en: "Design a learner progress-report endpoint serving JSON to the frontend and CSV for download, in Arabic and English. Specify complete request and response headers, default fallback behavior, 406 and 415 responses, and required `Vary`.",
        },
        requirements: {
          ar: [
            "مصفوفة تمثيلات: نوعان في لغتين مع بصمة مميزة لكل تمثيل.",
            "ترتيب جودة يحترم رفض `q=0` الصريح وسقوطًا افتراضيًا معلنًا.",
            "`406` بقائمة متاح و`415` لنوع جسم وارد غير مقبول.",
            "`Vary` كاملة بالترويسات المؤثرة وترميز معلن للـ`CSV` العربي.",
          ],
          en: [
            "A representation matrix: two types in two languages with a distinct fingerprint each.",
            "Quality ordering respecting explicit `q=0` refusal and declared default fallback.",
            "406 with available list and 415 for an unacceptable incoming body type.",
            "Complete `Vary` with influencing headers and declared charset for Arabic CSV.",
          ],
        },
        hint: {
          ar: "عامل كل تركيبة نوع ولغة تمثيلًا مستقلًا ببصمته، واجعل اختيار الخادم دالة حتمية في ترويسات الطلب توثق وتختبر.",
          en: "Treat each type-language combination as an independent representation with its fingerprint, and make server choice a deterministic function of request headers, documented and tested.",
        },
        solution: {
          language: "http",
          code: `GET /api/v1/learners/me/progress-report HTTP/1.1
Accept: application/json;q=1.0, text/csv;q=0.8
Accept-Language: ar, en;q=0.7
Authorization: Bearer <access-token>

HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
Content-Language: ar
Vary: Accept, Accept-Language
ETag: "progress-learner7-json-ar-v9"
Cache-Control: private, max-age=60

# متغير تنزيل: Accept: text/csv + Accept-Language: ar
# -> Content-Type: text/csv; charset=utf-8
# -> Content-Disposition: attachment; filename="progress.csv"
# -> ETag: "progress-learner7-csv-ar-v9"
# لا نوع مقبول -> 406 + {"available": [...]}
# نوع جسم وارد سيئ على متغير POST -> 415`,
          explanation: {
            ar: "أربعة تمثيلات مميزة البصمات يختار بينها تفاوض حتمي، مع إعلان واقع و`Vary` وردود رفض دقيقة بدل صيغ مفاجئة.",
            en: "Four distinctly fingerprinted representations chosen by deterministic negotiation, with reality declaration, `Vary`, and precise refusal responses instead of surprise formats.",
          },
        },
      },
      {
        title: {
          ar: "مفاوض لغة بقيم جودة وسقوط منظم",
          en: "A language negotiator with quality values and orderly fallback",
        },
        prompt: {
          ar: "اكتب دالة `JavaScript` تحلل `Accept-Language` بقيم جودة وتختار من لغات متاحة مع احترام الرفض الصريح والمطابقة الأساسية (`ar-EG` تطابق `ar`) وسقوط إلى افتراضية معلنة عند غياب التوافق.",
          en: "Write a JavaScript function parsing `Accept-Language` with quality values and choosing from available languages, respecting explicit refusal, primary matching (`ar-EG` matches `ar`), and fallback to a declared default when nothing agrees.",
        },
        requirements: {
          ar: [
            "تحليل قيم `q` وترتيب التفضيل تنازليًا مع ثبات ترتيب الإعلان عند التعادل.",
            "مطابقة أساسية تربط `ar-EG` بـ`ar` دون مطابقة لغات مختلفة.",
            "رفض `q=0` يستبعد اللغة حتى من السقوط الافتراضي إن أمكن.",
            "حالات اختبار: تفضيل واضح، رفض صريح، لا توافق، ترويسة غائبة.",
          ],
          en: [
            "Parse `q` values and order preference descending, stable on ties.",
            "Primary matching linking `ar-EG` to `ar` without matching different languages.",
            "`q=0` refusal excludes the language even from default fallback where possible.",
            "Test cases: clear preference, explicit refusal, no agreement, absent header.",
          ],
        },
        hint: {
          ar: "قسّم كل مدخل عند الشرطة لأخذ اللغة الأساسية، وابنِ مجموعة مرفوضات قبل أي اختيار أو سقوط.",
          en: "Split each entry at the hyphen for its primary language, and build a refused set before any choice or fallback.",
        },
        solution: {
          language: "javascript",
          code: `function negotiateLanguage(header, available, fallback) {
  if (!header) return fallback;
  const entries = header.split(",").map((part, index) => {
    const pieces = part.trim().split(";");
    const tag = pieces[0].trim().toLowerCase();
    let q = 1;
    for (const piece of pieces.slice(1)) {
      const t = piece.trim();
      if (t.startsWith("q=")) q = Number(t.slice(2));
    }
    return { primary: tag.split("-")[0], tag, q, index };
  });
  const refused = new Set(
    entries.filter((e) => e.q === 0).map((e) => e.primary));
  const ranked = entries
    .filter((e) => e.q > 0)
    .sort((a, b) => b.q - a.q || a.index - b.index);
  for (const entry of ranked) {
    if (entry.tag === "*") {
      const any = available.find((l) => !refused.has(l));
      if (any) return any;
    }
    if (available.includes(entry.primary) &&
        !refused.has(entry.primary)) {
      return entry.primary;
    }
  }
  return refused.has(fallback)
    ? (available.find((l) => !refused.has(l)) || fallback)
    : fallback;
}

const langs = ["ar", "en"];
console.log(negotiateLanguage("ar-EG, en;q=0.8", langs, "ar"));
console.log(negotiateLanguage("en;q=0.9, ar;q=0.4", langs, "ar"));
console.log(negotiateLanguage("ar;q=0, en;q=0.5", langs, "ar"));
console.log(negotiateLanguage("fr, de;q=0.8", langs, "ar"));
console.log(negotiateLanguage(null, langs, "ar"));`,
          explanation: {
            ar: "المفاوض يحترم الجودة والمطابقة الأساسية والرفض الصريح، ويسقط منظمًا إلى افتراضية معلنة بدل لغة عشوائية أو خطأ.",
            en: "The negotiator respects quality, primary matching, and explicit refusal, falling back orderly to a declared default instead of a random language or an error.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الترويسات بيانات وصفية تجعل الرسالة وصفية ذاتيًا للعميل والخادم والوسيط معًا.",
      "`Accept` رغبة في تمثيل الرد و`Content-Type` وصف واقع للجسم المرسل، وخلطهما خطأ أساسي.",
      "التفاوض الكامل اختيار بقيم جودة وإعلان واقع و`Vary`، ورفض صادق بـ`406` و`415`.",
      "الترويسات الشرطية ببصمات `ETag` تحقق إعادة تحقق رخيصة وكتابة محروسة من السباقات.",
      "الترويسة المخصصة لبيانات الرسالة العابرة موثقة ومحدودة، وكل وارد ادعاء غير موثوق أمنيًا.",
    ],
    takeawaysEn: [
      "Headers are metadata making the message self-descriptive to client, server, and intermediary alike.",
      "`Accept` is desire for the response representation and `Content-Type` factual description of the sent body; confusing them is a core error.",
      "Complete negotiation is quality-value choice, reality declaration, and `Vary`, with honest 406 and 415 refusals.",
      "Conditional headers with `ETag` fingerprints achieve cheap revalidation and race-guarded writes.",
      "Custom headers serve documented, bounded message-crossing metadata, and every incoming header is an untrusted claim security-wise.",
    ],
    glossary: [
      {
        term: "Media Type",
        definition: {
          ar: "اسم صيغة التمثيل مثل `application/json`، بمعلمات اختيارية كالترميز النصي.",
          en: "The name of a representation format such as `application/json`, with optional parameters like charset.",
        },
      },
      {
        term: "Content Negotiation",
        definition: {
          ar: "اختيار أفضل تمثيل متاح لمورد واحد بحسب تفضيلات العميل المعلنة في الترويسات.",
          en: "Choosing the best available representation of one resource by client preferences declared in headers.",
        },
      },
      {
        term: "Quality Value (q)",
        definition: {
          ar: "وزن تفضيل بين صفر وواحد في ترويسات التفاوض، وصفره رفض صريح.",
          en: "A preference weight between zero and one in negotiation headers, zero meaning explicit refusal.",
        },
      },
      {
        term: "ETag",
        definition: {
          ar: "بصمة نسخة التمثيل الحالية تستخدم لإعادة التحقق وشروط الكتابة المحروسة.",
          en: "A fingerprint of the current representation version used for revalidation and guarded-write conditions.",
        },
      },
      {
        term: "Vary",
        definition: {
          ar: "ترويسة تخبر المخازن بأي ترويسات طلب يختلف الرد، فلا تختلط التمثيلات بين العملاء.",
          en: "A header telling caches by which request headers the response differs, so representations never mix between clients.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// rest-headers-content-negotiation-demo.js
// تفاوض نوع وسائط + لغة وطلبات شرطية.
// لا يعتمد إطارًا: Node.js عادي، بلا اعتماديات.

function parseWeighted(header) {
  return header.split(",").map((part, index) => {
    const pieces = part.trim().split(";");
    const value = pieces[0].trim().toLowerCase();
    let q = 1;
    for (const piece of pieces.slice(1)) {
      const t = piece.trim();
      if (t.startsWith("q=")) q = Number(t.slice(2));
    }
    return { value, q, index };
  });
}

function negotiateType(accept, available) {
  const ranges = parseWeighted(accept);
  let winner = null;
  for (const type of available) {
    let best = null;
    for (const range of ranges) {
      const matches = range.value === type ||
        range.value === "*/*" ||
        (range.value.endsWith("/*") &&
          type.startsWith(range.value.slice(0, -1)));
      if (!matches) continue;
      const spec = range.value === type ? 2
        : range.value === "*/*" ? 0 : 1;
      if (!best || spec > best.spec) best = { q: range.q, spec };
    }
    const q = best ? best.q : 0;
    if (q > 0 && (!winner || q > winner.q)) winner = { type, q };
  }
  return winner ? winner.type : null;
}

function negotiateLanguage(header, available, fallback) {
  if (!header) return fallback;
  const entries = parseWeighted(header).map((e) => ({
    primary: e.value.split("-")[0], q: e.q, index: e.index,
  }));
  const refused = new Set(
    entries.filter((e) => e.q === 0).map((e) => e.primary));
  const ranked = entries.filter((e) => e.q > 0)
    .sort((a, b) => b.q - a.q || a.index - b.index);
  for (const entry of ranked) {
    if (available.includes(entry.primary) &&
        !refused.has(entry.primary)) return entry.primary;
  }
  return fallback;
}

const types = ["application/json", "text/csv"];
console.log("type:", negotiateType(
  "text/csv;q=0.9, application/json;q=0.5", types));
console.log("type:", negotiateType("image/png", types),
  "-> respond 406");
console.log("lang:", negotiateLanguage(
  "ar-EG, en;q=0.8", ["ar", "en"], "ar"));
console.log("lang:", negotiateLanguage(
  "fr, de;q=0.8", ["ar", "en"], "ar"), "(declared fallback)");

function fingerprint(body) {
  let hash = 0;
  for (const ch of JSON.stringify(body)) {
    hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  }
  return '"' + hash.toString(16) + '"';
}
const lesson = { id: 4821, title: "HTTP Headers", version: 3 };
const etag = fingerprint(lesson);
console.log("ETag:", etag);
console.log("If-None-Match match -> 304:",
  etag === fingerprint({ ...lesson }));
console.log("Vary: Accept, Accept-Language, Accept-Encoding");`,
    quiz: [
      {
        questionAr:
          "عميل يرسل جسم `JSON` لكنه يضع `Accept: application/json` وينسى `Content-Type`، فيرفض الخادم أو يحلل خطأ. ما التشخيص والتصحيح؟",
        questionEn:
          "A client sends a JSON body but sets `Accept: application/json` and forgets `Content-Type`, so the server rejects or misparses. What is the diagnosis and fix?",
        optionsAr: [
          "خلط بين الرغبة والواقع: `Accept` لتمثيل الرد المطلوب و`Content-Type` وصف نوع الجسم المرسل، ويجب إرسال الثانية",
          "`Accept` يكفي ويجب أن يخمن الخادم دائمًا",
          "المشكلة في المسار ويحتاج امتداد `.json`",
          "يجب نقل النوع إلى معلمة استعلام",
        ],
        optionsEn: [
          "Desire confused with reality: `Accept` is for the desired response representation and `Content-Type` describes the sent body type; the latter must be sent",
          "`Accept` suffices and the server should always guess",
          "The path is the problem and needs a `.json` extension",
          "The type must move to a query parameter",
        ],
        answer: 0,
        explanationAr:
          "الترويستان مختلفتا الاتجاه والدلالة؛ إعلان نوع الجسم المرسل واجب العميل، والتخمين الخادمي هش وخطير أمنيًا.",
        explanationEn:
          "The two headers differ in direction and semantics; declaring the sent body type is the client's duty, and server guessing is fragile and security-dangerous.",
      },
      {
        questionAr:
          "بعد إضافة تمثيل إنجليزي لدروس عربية، بدأ بعض العملاء يتلقون اللغة الخاطئة متقطعًا عبر مخزن وسيط. ما الغائب الأرجح؟",
        questionEn:
          "After adding an English representation to Arabic lessons, some clients intermittently receive the wrong language through an intermediary cache. What is most likely missing?",
        optionsAr: [
          "امتداد لغة في كل مسار درس",
          "مزيد من نسخ الخادم لتقليل الازدحام",
          "ترويسة `Vary: Accept-Language` تخبر المخزن أن الرد يختلف باختلاف لغة الطلب",
          "إلغاء التخزين المؤقت نهائيًا من المنصة",
        ],
        optionsEn: [
          "A language extension in every lesson path",
          "More server instances to reduce congestion",
          "A `Vary: Accept-Language` header telling the cache the response differs by request language",
          "Abolishing caching entirely from the platform",
        ],
        answer: 2,
        explanationAr:
          "التقطع عبر مخزن وسيط علامة كلاسيكية لغياب `Vary`؛ المخزن يقدم أول نسخة خزنها لمن طلب لغة أخرى.",
        explanationEn:
          "Intermittence through an intermediary cache is the classic sign of missing `Vary`; the cache serves its first stored copy to whoever asked another language.",
      },
      {
        questionAr:
          "محرران عدّلا عنوان درس من النسخة نفسها، فحفظ الأول بنجاح وسحق الثاني تغييره بصمت. ما الآلية القياسية لمنع ذلك؟",
        questionEn:
          "Two editors edited a lesson title from the same version; the first saved successfully and the second silently crushed the change. What standard mechanism prevents this?",
        optionsAr: [
          "قفل الدرس ساعات أثناء التحرير",
          "`If-Match` ببصمة `ETag` النسخة المقروءة، فيتلقى الحفظ الثاني `412` ويعيد القراءة والدمج",
          "إعادة المحاولة التلقائية حتى ينجح الحفظ الثاني",
          "تخزين العنوانين واختيار الأطول",
        ],
        optionsEn: [
          "Lock the lesson for hours during editing",
          "`If-Match` with the read version's `ETag` fingerprint, so the second save receives 412 and re-reads and merges",
          "Automatic retry until the second save succeeds",
          "Store both titles and pick the longer",
        ],
        answer: 1,
        explanationAr:
          "الكتابة المشروطة بالبصمة تحقق تحكمًا متفائلًا في التزامن بترويسات قياسية، دون أقفال طويلة أو سحق صامت.",
        explanationEn:
          "Fingerprint-conditional writing achieves optimistic concurrency control with standard headers, without long locks or silent crushing.",
      },
      {
        questionAr:
          "عميل يطلب `Accept: application/xml` فقط وواجهتك تقدم `JSON` و`CSV` فقط، فترسل `JSON` صامتًا فينهار محلل العميل. ما الرد الصحيح؟",
        questionEn:
          "A client requests only `Accept: application/xml` and your API serves only JSON and CSV, so you silently send JSON and the client's parser crashes. What is the correct response?",
        optionsAr: [
          "إرسال `JSON` لأنها الصيغة الأفضل موضوعيًا",
          "إرسال جسم فارغ بـ`204`",
          "`500` لأن التفاوض فشل داخليًا",
          "`406 Not Acceptable` مع قائمة الأنواع المتاحة ليصحح العميل طلبه",
        ],
        optionsEn: [
          "Send JSON because it is objectively the best format",
          "Send an empty body with 204",
          "500 because negotiation failed internally",
          "406 Not Acceptable with the available types list so the client fixes its request",
        ],
        answer: 3,
        explanationAr:
          "غياب التوافق يعلن بـ`406` وقائمة متاح، بدل صيغة مفاجئة تنهار عند العميل بعيدًا عن سببها الحقيقي.",
        explanationEn:
          "No agreement is declared with 406 and an available list, instead of a surprise format crashing at the client far from its true cause.",
      },
    ],
  },
];
