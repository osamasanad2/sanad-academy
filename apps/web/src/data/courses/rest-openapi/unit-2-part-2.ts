import type { CourseLesson } from "@/data/course-types";

export const restOpenapiUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "openapi-security-schemes",
    titleAr: "مخططات الأمن: مفاتيح ورموز و`OAuth2` وجلسات الكوكيز مع `CSRF`",
    titleEn:
      "Security schemes: API keys, tokens, OAuth2, and cookie sessions with CSRF",
    summaryAr:
      "إعلان أمن الواجهة في العقد بمخططات `securitySchemes` ومتطلبات `security`: مفتاح الواجهة (`apiKey`) في الترويسة أو الكوكيز، ومصادقة `http` الأساسية والحاملة (`basic` و`bearer`)، وتدفقات `OAuth2` الأربعة ونطاقاتها (`scopes`)، و`OpenID Connect`، والفرق بين المتطلب العام ومتطلب العملية ومنطق «و» و«أو» بين المخططات، مع دراسة حالة عقد سند: كوكي جلسة `HttpOnly` زائد ترويسة `X-CSRFToken` مخططين متكاملين.",
    summaryEn:
      "Declaring API security in the contract with `securitySchemes` and `security` requirements: API keys (`apiKey`) in header or cookie, HTTP `basic` and `bearer` authentication, the four OAuth2 flows and their scopes, OpenID Connect, the difference between global and operation requirements and the AND/OR logic between schemes—with Sanad's contract as case study: an HttpOnly session cookie plus an `X-CSRFToken` header as two complementary schemes.",
    duration: "120 دقيقة",
    source: "https://spec.openapis.org/oas/latest.html",
    prerequisitesAr: [
      "الدروس السابقة من هذه الوحدة: هيكل الوثيقة والمكونات والمعاملات والردود، خاصة `401` و`403`.",
      "الوحدة الأولى من هذه الدورة ووحدة أمن باك إند سابقة (`Django` أو `Node.js`): جلسات وكوكيز ورموز وحماية `CSRF`.",
      "أساسيات `TypeScript` وطلاقة `JSON`، وفهم الفرق بين المصادقة (`Authentication`) والصلاحية (`Authorization`).",
    ],
    prerequisitesEn: [
      "Previous lessons in this unit: document structure, components, parameters, and responses—especially 401 and 403.",
      "Unit 1 of this course and a prior backend security unit (Django or Node.js): sessions, cookies, tokens, and CSRF protection.",
      "TypeScript basics and JSON fluency, plus the difference between authentication and authorization.",
    ],
    objectivesAr: [
      "تعريف مخططات الأمن الأربعة (`apiKey` و`http` و`oauth2` و`openIdConnect`) واختيار المناسب لكل مستهلك.",
      "وصف تدفقات `OAuth2` الأربعة ونطاقاتها وربط النطاقات بمتطلبات عمليات بعينها.",
      "تطبيق منطق المتطلبات: عام مقابل عملية، و«و» داخل كائن واحد و«أو» بين عناصر القائمة، وعملية عامة صراحة.",
      "نمذجة جلسة كوكيز مع `CSRF` مخططين متكاملين كما في عقد سند، وفهم حدود ما يصفه العقد وما ينفذه الخادم.",
      "ربط مخططات الأمن بردود `401` و`403` المعلنة وبوصف يرشد المستهلك دون كشف أسرار.",
    ],
    objectivesEn: [
      "Define the four security scheme types (`apiKey`, `http`, `oauth2`, `openIdConnect`) and choose the right one per consumer.",
      "Describe the four OAuth2 flows and their scopes, binding scopes to specific operation requirements.",
      "Apply requirement logic: global versus operation, AND inside one object and OR across list items, and explicitly public operations.",
      "Model a cookie session with CSRF as two complementary schemes as in Sanad's contract, understanding what the contract describes versus what the server enforces.",
      "Tie security schemes to declared 401/403 responses and descriptions that guide consumers without leaking secrets.",
    ],
    explanationAr: [
      "الأمن في `OpenAPI` طبقتان منفصلتان يجب ألا تخلطهما: **مخططات الأمن** (`components/securitySchemes`) تعرّف آليات المصادقة المتاحة وصفًا، و**متطلبات الأمن** (`security`) في جذر الوثيقة أو داخل عملية تعلن أي الآليات مطلوبة فعلًا. تعريف مخطط دون متطلب يشير إليه زينة ميتة، ومتطلب يشير إلى مخطط غير معرّف وثيقة مكسورة. والعقد يصف الآلية ولا ينفذها: إعلان `bearer` لا يتحقق من أي رمز، لكنه يخبر الأدوات والعملاء والوثائق التفاعلية كيف تقدّم بيانات الاعتماد، ويجعل غياب الإعلان خطأ مراجعة مرئيًا بدل ثغرة صامتة.",
      "الآليات أربع: `apiKey` مفتاح في ترويسة أو استعلام أو كوكيز باسم معلن — بسيط لواجهات الشركاء والخدمات الداخلية، ولا يصلح وحده لهوية مستخدم نهائي. `http` بمخطط `basic` (اسم وكلمة مرور مرمزة، لا تستخدم إلا فوق `TLS` ولحالات ضيقة) أو `bearer` (رمز حامل غالبًا `JWT` بتنسيق معلن في `bearerFormat`) وهو عمود واجهات الجوال والعملاء المنفصلين. `oauth2` بتدفقاته: `authorizationCode` للمستخدمين عبر متصفح مع `PKCE`، و`clientCredentials` لخدمة إلى خدمة بلا مستخدم، و`password` و`implicit` المهجوران عمليًا لصالح الأول. و`openIdConnect` يشير إلى عنوان اكتشاف مزوّد هوية (`/.well-known/openid-configuration`) فتقرأ الأدوات نقاطه تلقائيًا. اختيار الآلية قرار مستهلكين ومخاطر، لا موضة.",
      "منطق المتطلبات دقيق ويُساء فهمه كثيرًا: قائمة `security` عناصرها بدائل («أو»)، وكائن المتطلب الواحد مفاتيحه مجتمعة («و»)، فمتطلب فيه مخططان يعني تقديم الاثنين معًا، وقائمة فيها كائنان تعني أيًّا منهما يكفي. المتطلب الجذري افتراض لكل العمليات، ومتطلب العملية يستبدله لا يضيف إليه، وقائمة فارغة `security: []` في عملية تعلنها عامة صراحة رغم افتراض جذري — وهي الصيغة الصحيحة لنقطة فحص صحة أو تحقق عام من شهادة. ومع `oauth2` تحمل قيمة المتطلب قائمة النطاقات (`scopes`) المطلوبة لتلك العملية بعينها، فتعلن عملية قراءة نطاق قراءة وعملية إصدار شهادة نطاق إصدار، ويصبح أقل امتياز (`Least Privilege`) مقروءًا في العقد نفسه.",
      "دراسة الحالة هي عقد سند: لا رموز حاملة ولا مفاتيح، بل جلسة كوكيز. مخطط `sessionCookie` من نوع `apiKey` في كوكيز باسم `sessionid` يصف كوكي `HttpOnly` و`SameSite=Lax` و`Secure` في الإنتاج يديره الخادم، ومخطط `csrfToken` من نوع `apiKey` في ترويسة `X-CSRFToken` يصف رمز حماية يُجلب من `GET /auth/csrf`. العمليات المغيّرة للحالة تطلب المخططين معًا بمنطق «و»، وعمليات القراءة تطلب الجلسة وحدها، والتحقق العام من شهادة عملية عامة صراحة. الدرس العام: العقد يصف حتى الآليات غير القياسية بصدق عبر `apiKey` ووصف دقيق، بدل إخفائها لأنها ليست `OAuth2`؛ فالمستهلك يحتاج معرفة كيف يصادق مهما كانت الآلية.",
    ],
    explanationEn: [
      "Security in OpenAPI is two separate layers never to confuse: **security schemes** (`components/securitySchemes`) define the available authentication mechanisms descriptively, and **security requirements** (`security`) at the document root or inside an operation declare which mechanisms are actually required. A scheme definition no requirement references is dead decoration; a requirement referencing an undefined scheme is a broken document. And the contract describes the mechanism, it does not enforce it: declaring `bearer` validates no token, but it tells tools, clients, and interactive docs how to present credentials, and makes a missing declaration a visible review error instead of a silent hole.",
      "There are four mechanisms: `apiKey`, a key in a header, query, or cookie under a declared name—simple for partner and internal-service APIs, unfit alone for end-user identity. `http` with scheme `basic` (encoded username and password, only over TLS and for narrow cases) or `bearer` (a bearer token, often a JWT with declared `bearerFormat`), the backbone of mobile and decoupled-client APIs. `oauth2` with its flows: `authorizationCode` for users via browser with PKCE, `clientCredentials` for service-to-service without a user, and the practically deprecated `password` and `implicit` in favor of the first. And `openIdConnect`, pointing at an identity provider's discovery URL (`/.well-known/openid-configuration`) so tools read its endpoints automatically. Choosing a mechanism is a consumer-and-risk decision, not fashion.",
      "Requirement logic is precise and widely misunderstood: the `security` list's items are alternatives (OR), while one requirement object's keys are combined (AND), so a requirement with two schemes means presenting both together, and a list with two objects means either suffices. The root requirement is the default for all operations, an operation requirement replaces rather than adds to it, and an empty list `security: []` on an operation declares it explicitly public despite a root default—the correct form for a health check or public certificate verification. With `oauth2`, the requirement's value carries the scopes required for that specific operation, so a read operation declares a read scope and a certificate-issuing operation an issuing scope, making least privilege readable in the contract itself.",
      "The case study is Sanad's contract: no bearer tokens, no keys, but a cookie session. The `sessionCookie` scheme, type `apiKey` in a cookie named `sessionid`, describes an HttpOnly, SameSite=Lax, Secure-in-production cookie managed by the server; the `csrfToken` scheme, type `apiKey` in the `X-CSRFToken` header, describes a protection token fetched from `GET /auth/csrf`. State-changing operations require both schemes together with AND logic, read operations require the session alone, and public certificate verification is explicitly public. The general lesson: the contract honestly describes even non-standard mechanisms via `apiKey` and precise description, instead of hiding them for not being OAuth2; consumers need to know how to authenticate whatever the mechanism.",
    ],
    sections: [
      {
        title: {
          ar: "تعريف المخططات: مفتاح وحامل و`OAuth2` واكتشاف هوية",
          en: "Defining schemes: key, bearer, OAuth2, and identity discovery",
        },
        paragraphs: {
          ar: [
            "عرّف كل آلية مرة واحدة في `components/securitySchemes` باسم وصفي ووصف يرشد المستهلك: من أين يحصل على بيانات الاعتماد، وكيف يقدمها، ومتى تنتهي. مفتاح الواجهة في ترويسة (`X-API-Key`) أفضل من الاستعلام دائمًا لأسباب التسجيل، و`bearer` يعلن `bearerFormat: JWT` إن كان رمزك كذلك حتى تولّد الأدوات تلميحات صحيحة، و`basic` لا يظهر إلا مبررًا وموثقًا فوق `TLS`. الوصف الجيد جزء من الأمن: مستهلك لا يفهم كيفية المصادقة سيخترع طريقته أو يطلب استثناءً يضعف النظام كله.",
            "في `oauth2` تعلن التدفقات التي تدعمها فعلًا بعناوينها ونطاقاتها ووصف كل نطاق: `authorizationCode` بعنوانَي تفويض ورمز ونطاقات مثل `progress:read` و`certificates:issue`، و`clientCredentials` بعنوان رمز لخدمات داخلية. لا تعلن تدفقًا لا تنفذه، ولا نطاقًا لا تفرضه؛ فالنطاق المعلن غير المفروض وعد كاذب بأقل امتياز. ومع `openIdConnect` يكفي عنوان الاكتشاف ووصف، فتستنتج الأدوات الباقي من مزوّد الهوية نفسه.",
          ],
          en: [
            "Define each mechanism once in `components/securitySchemes` with a descriptive name and a description guiding the consumer: where to obtain credentials, how to present them, and when they expire. An API key in a header (`X-API-Key`) always beats the query for logging reasons; `bearer` declares `bearerFormat: JWT` if your token is one, so tools generate correct hints; `basic` appears only justified and documented over TLS. A good description is part of security: a consumer who cannot understand how to authenticate will invent their own way or request an exception weakening the whole system.",
            "In `oauth2` you declare the flows you actually support, with their URLs, scopes, and a description per scope: `authorizationCode` with authorization and token URLs and scopes like `progress:read` and `certificates:issue`, and `clientCredentials` with a token URL for internal services. Declare no flow you do not implement and no scope you do not enforce; a declared-but-unenforced scope is a false least-privilege promise. With `openIdConnect`, the discovery URL and a description suffice; tools infer the rest from the identity provider itself.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `components:
  securitySchemes:
    partnerApiKey:
      type: apiKey
      in: header
      name: X-API-Key
      description: |
        Partner key issued from the developer console.
        Send it only over HTTPS; rotate it every 90 days.
    bearerAuth:
      type: http
      scheme: bearer
      bearerFormat: JWT
      description: Short-lived access token from the identity provider.
    oauth:
      type: oauth2
      description: OAuth2 with PKCE for users, client credentials for services.
      flows:
        authorizationCode:
          authorizationUrl: https://auth.sanad-academy.example/oauth/authorize
          tokenUrl: https://auth.sanad-academy.example/oauth/token
          scopes:
            progress:read: Read learner progress
            progress:write: Update learner progress
            certificates:issue: Issue completion certificates
        clientCredentials:
          tokenUrl: https://auth.sanad-academy.example/oauth/token
          scopes:
            certificates:verify: Verify certificates server to server
    oidc:
      type: openIdConnect
      openIdConnectUrl: https://auth.sanad-academy.example/.well-known/openid-configuration
      description: Identity provider discovery document.`,
          explanation: {
            ar: "الآليات الأربع معرّفة بوصف مرشد لكل منها: مفتاح شريك في ترويسة، ورمز حامل بتنسيق معلن، و`OAuth2` بتدفقين ونطاقات موصوفة، واكتشاف هوية بعنوان واحد تستنتج الأدوات منه الباقي.",
            en: "The four mechanisms defined with a guiding description each: a partner key in a header, a bearer token with declared format, OAuth2 with two flows and described scopes, and identity discovery via one URL tools infer the rest from.",
          },
          expectedOutput: `# Interactive docs render an Authorize dialog per scheme:
# - X-API-Key input, Bearer token input, OAuth2 login with scope picker.
# Nothing here enforces anything: enforcement is the server's job.`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: العقد يصف الأمن ولا ينفذه",
            en: "Warning: the contract describes security; it does not enforce it",
          },
          body: {
            ar: "إعلان مخطط `bearer` أو نطاق `certificates:issue` لا يتحقق من رمز ولا يمنع صلاحية؛ التنفيذ والفرض في الخادم وبوابة الواجهة. قيمة الإعلان أنه يجعل النية مرئية وقابلة للمراجعة والاختبار: اختبار عقد يطلب عملية محمية بلا بيانات اعتماد ويتوقع `401` هو ما يحوّل الوصف إلى ضمان.",
            en: "Declaring a `bearer` scheme or a `certificates:issue` scope validates no token and grants no permission; enforcement lives in the server and API gateway. The declaration's value is making intent visible, reviewable, and testable: a contract test calling a protected operation without credentials and expecting 401 is what turns description into guarantee.",
          },
        },
      },
      {
        title: {
          ar: "منطق المتطلبات: عام وعملية و«و» و«أو» ونطاقات",
          en: "Requirement logic: global, operation, AND, OR, and scopes",
        },
        paragraphs: {
          ar: [
            "ضع المتطلب الشائع في جذر الوثيقة فيرثه الجميع، ثم استبدله في العمليات الاستثنائية: عملية عامة بقائمة فارغة، وعملية شريك بمفتاح بدل جلسة، وعملية إصدار بنطاق أضيق. تذكّر أن متطلب العملية يستبدل الجذري كاملًا لا يدمج معه؛ فعملية تحتاج الجلسة و`CSRF` معًا تعلنهما كليهما في متطلبها ولو كان الجذري يعلن الجلسة وحدها. وأخطاء المنطق الشائعة: كائنان في القائمة ظنًّا أنهما «و» وهما «أو» فيكفي أحدهما أمنيًا، وكائن واحد بمخططين ظنًّا أنهما بديلان وهما مجتمعان فيُرفض عملاء شرعيون.",
            "النطاقات تُربط بالعملية لا بالمخطط وحده: متطلب عملية قراءة تقدم يحمل `progress:read`، ومتطلب إصدار شهادة يحمل `certificates:issue`، فيقرأ المراجع أقل امتياز لكل عملية من العقد مباشرة. صمّم النطاقات بحسب قدرات المجال لا بحسب العمليات واحدة واحدة، حتى لا تتضخم القائمة إلى مئات النطاقات غير القابلة للإدارة، ولا تجعلها واسعة لدرجة أن نطاقًا واحدًا يفتح كل شيء فيفقد معناه.",
          ],
          en: [
            "Put the common requirement at the document root so everyone inherits it, then replace it on exceptional operations: a public operation with an empty list, a partner operation with a key instead of a session, an issuing operation with a narrower scope. Remember an operation requirement replaces the root one entirely rather than merging; an operation needing session and CSRF together declares both in its requirement even if the root declares the session alone. Common logic errors: two objects in the list believed to be AND while they are OR, so either suffices security-wise; and one object with two schemes believed to be alternatives while they are combined, rejecting legitimate clients.",
            "Scopes bind to the operation, not only to the scheme: a progress-read operation's requirement carries `progress:read`, a certificate-issuing operation's carries `certificates:issue`, so a reviewer reads least privilege per operation directly from the contract. Design scopes by domain capability, not one per operation, lest the list bloat into hundreds of unmanageable scopes; nor make them so broad that one scope opens everything and loses meaning.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `# Root default: every operation needs a bearer token unless replaced.
security:
  - bearerAuth: []
paths:
  /health:
    get:
      tags: [Health]
      operationId: healthCheck
      summary: Service health status
      security: []            # explicitly public, overrides the root
      responses:
        "200":
          description: Service is healthy.
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/HealthStatus"
  /progress:
    get:
      tags: [Progress]
      operationId: listAllProgress
      summary: Progress across all enrolled courses
      security:
        - oauth: [progress:read]
      responses:
        "200":
          description: Progress list.
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: "#/components/schemas/CourseProgress"
        "401":
          $ref: "#/components/responses/Unauthorized"
        "403":
          $ref: "#/components/responses/Forbidden"
  /certificates:
    post:
      tags: [Certificates]
      operationId: issueCertificate
      summary: Issue a completion certificate
      security:
        - oauth: [certificates:issue]
          partnerApiKey: []     # AND: both in one object
        - bearerAuth: []        # OR: this alternative alone also works
      responses:
        "201":
          description: Certificate issued.
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/Certificate"
        "401":
          $ref: "#/components/responses/Unauthorized"
        "403":
          $ref: "#/components/responses/Forbidden"`,
          explanation: {
            ar: "متطلب جذري يرثه الجميع، وعملية عامة صراحة بقائمة فارغة، ونطاق قراءة لعملية ونطاق إصدار لأخرى، ومتطلب «و» بين `OAuth2` ومفتاح شريك مع بديل «أو» برمز حامل وحده.",
            en: "A root requirement everyone inherits, an explicitly public operation via empty list, a read scope for one operation and an issuing scope for another, and an AND requirement between OAuth2 and a partner key with an OR alternative of bearer alone.",
          },
          expectedOutput: `# GET /health        -> no credentials needed (public override).
# GET /progress      -> OAuth2 token with progress:read scope.
# POST /certificates -> (OAuth2 certificates:issue AND X-API-Key)
#                       OR a bearer token. Nothing else passes.`,
        },
        table: {
          title: {
            ar: "اختيار آلية المصادقة بحسب المستهلك والمخاطر",
            en: "Choosing an authentication mechanism by consumer and risk",
          },
          headers: {
            ar: ["المستهلك", "الآلية", "ملاحظة عقدية"],
            en: ["Consumer", "Mechanism", "Contract note"],
          },
          rows: [
            {
              cellsAr: [
                "متصفح بتطبيق ويب خاص بك",
                "جلسة كوكيز `HttpOnly` مع `CSRF`",
                "مخططان `apiKey` متكاملان بمنطق «و» للمغيّرة",
              ],
              cellsEn: [
                "Browser with your own web app",
                "HttpOnly cookie session with CSRF",
                "Two complementary `apiKey` schemes, AND for mutations",
              ],
            },
            {
              cellsAr: [
                "تطبيق جوال أو عميل منفصل",
                "`http bearer` أو `OAuth2` برمز تفويض",
                "تنسيق الرمز ونطاقاته معلنة لكل عملية",
              ],
              cellsEn: [
                "Mobile app or decoupled client",
                "`http bearer` or OAuth2 authorization code",
                "Token format and scopes declared per operation",
              ],
            },
            {
              cellsAr: [
                "شريك أو خدمة داخلية",
                "`apiKey` في ترويسة أو `clientCredentials`",
                "تدوير وانتهاء موثقان في وصف المخطط",
              ],
              cellsEn: [
                "Partner or internal service",
                "Header `apiKey` or `clientCredentials`",
                "Rotation and expiry documented in the scheme description",
              ],
            },
            {
              cellsAr: [
                "هوية خارجية موحدة",
                "`openIdConnect` بعنوان اكتشاف",
                "الأدوات تستنتج النقاط من مزوّد الهوية",
              ],
              cellsEn: [
                "Federated external identity",
                "`openIdConnect` with discovery URL",
                "Tools infer endpoints from the identity provider",
              ],
            },
            {
              cellsAr: [
                "نقطة عامة (صحة/تحقق)",
                "لا آلية: `security: []` صراحة",
                "العمومية قرار معلن لا سهو عن متطلب",
              ],
              cellsEn: [
                "Public endpoint (health/verify)",
                "None: explicit `security: []`",
                "Publicness is a declared decision, not a forgotten requirement",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: العملية العامة تُعلن ولا تُترك سهوًا",
            en: "Note: a public operation is declared, not left by oversight",
          },
          body: {
            ar: "غياب متطلب أمن عن عملية في وثيقة بلا متطلب جذري قد يعني عمومية مقصودة أو نسيانًا خطيرًا، ولا يستطيع المراجع التمييز. ضع متطلبًا جذريًا دائمًا، وأعلن العمومية بـ`security: []` صراحة؛ فيصبح كل استثناء قرارًا مرئيًا في المراجعة.",
            en: "A missing security requirement on an operation in a document with no root requirement may mean intended publicness or dangerous forgetfulness, and reviewers cannot tell. Always set a root requirement and declare publicness explicitly with `security: []`; every exception becomes a visible review decision.",
          },
        },
      },
      {
        title: {
          ar: "دراسة حالة سند: جلسة كوكيز و`CSRF` مخططين متكاملين",
          en: "Sanad case study: cookie session and CSRF as complementary schemes",
        },
        paragraphs: {
          ar: [
            "عقد سند يصف أمنه كما هو فعلًا: مخطط `sessionCookie` نوعه `apiKey` في كوكيز `sessionid` بوصف يعلن `HttpOnly` و`SameSite=Lax` و`Secure` في الإنتاج، ومخطط `csrfToken` نوعه `apiKey` في ترويسة `X-CSRFToken` بوصف يرشد لجلب الرمز من `GET /auth/csrf`. عمليات القراءة تطلب الجلسة، والعمليات المغيّرة (تسجيل وخروج وإكمال درس وإرسال امتحان) تطلب المخططين معًا في كائن متطلب واحد بمنطق «و»، والتحقق العام من شهادة ونقطة الصحة عامتان صراحة. لا ادعاء `OAuth2` غير موجود، ولا إخفاء لآلية حقيقية لأنها غير قياسية الاسم.",
            "حدود الوصف هنا تعليمية: العقد لا يستطيع إعلان خصائص الكوكيز نفسها (`HttpOnly` و`SameSite`) حقولًا منظمة في المواصفة، فتُوثق في الوصف وينفذها الخادم وتتحقق منها اختبارات. وردود `401` و`403` معلنة في العمليات المحمية بشكل الخطأ الموحد، فيعرف العميل الفرق بين «سجّل دخولك» و«لا صلاحية لك». وحين يتطور المنتج لعملاء جوال أو شركاء، تُضاف مخططات جديدة بجانب الجلسة وتُربط بعملياتها، دون كسر عقد المتصفح القائم — تطور إضافي معلن لا استبدال صامت.",
          ],
          en: [
            "Sanad's contract describes its security as it actually is: the `sessionCookie` scheme, type `apiKey` in the `sessionid` cookie, with a description declaring HttpOnly, SameSite=Lax, and Secure in production; and the `csrfToken` scheme, type `apiKey` in the `X-CSRFToken` header, with a description guiding clients to fetch the token from `GET /auth/csrf`. Read operations require the session; state-changing operations (register, logout, complete lesson, submit exam) require both schemes together in one requirement object with AND logic; public certificate verification and the health endpoint are explicitly public. No claim of nonexistent OAuth2, and no hiding of a real mechanism for having a non-standard name.",
            "The description's limits here are instructive: the contract cannot declare cookie attributes themselves (HttpOnly, SameSite) as structured fields in the specification, so they are documented in the description, enforced by the server, and verified by tests. And 401/403 responses are declared on protected operations in the unified error shape, so clients know the difference between 'log in' and 'not permitted'. When the product evolves toward mobile clients or partners, new schemes are added beside the session and bound to their operations, without breaking the existing browser contract—declared additive evolution, not silent replacement.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `components:
  securitySchemes:
    sessionCookie:
      type: apiKey
      in: cookie
      name: sessionid
      description: |
        HttpOnly, SameSite=Lax, Secure (in production) session cookie
        managed by the server. Obtained via POST /auth/login.
    csrfToken:
      type: apiKey
      in: header
      name: X-CSRFToken
      description: CSRF token obtained from GET /auth/csrf.
security:
  - sessionCookie: []
paths:
  /auth/csrf:
    get:
      tags: [Auth]
      operationId: getCsrfToken
      summary: Set and return the CSRF token cookie
      security: []
      responses:
        "200":
          description: CSRF token issued.
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/CsrfResponse"
  /auth/logout:
    post:
      tags: [Auth]
      operationId: logoutUser
      summary: End the current session
      security:
        - sessionCookie: []
          csrfToken: []        # AND: both schemes in one object
      responses:
        "204":
          description: Session ended.
        "401":
          $ref: "#/components/responses/Unauthorized"
        "403":
          $ref: "#/components/responses/Forbidden"
  /certificates/{certificate_code}:
    get:
      tags: [Certificates]
      operationId: verifyCertificate
      summary: Publicly verify a certificate
      security: []              # public by design, declared explicitly
      parameters:
        - name: certificate_code
          in: path
          required: true
          schema:
            type: string
            pattern: "^SA-[A-Z]+-[0-9]{4}-[A-Z0-9]{6}$"
      responses:
        "200":
          description: Minimal public verification data.
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/PublicCertificateVerification"
        "404":
          $ref: "#/components/responses/NotFound"`,
          explanation: {
            ar: "أمن سند كما هو: جلسة كوكيز افتراض جذري، ورمز `CSRF` يجتمع معها بمنطق «و» في العمليات المغيّرة، وعمليتان عامتان معلنتان صراحة بقائمة فارغة لا سهوًا.",
            en: "Sanad's security as it is: a cookie session as root default, a CSRF token combined with it by AND logic on state-changing operations, and two public operations declared explicitly with empty lists, not by oversight.",
          },
          expectedOutput: `# POST /auth/logout without X-CSRFToken -> 403 (CSRF check failed).
# POST /auth/logout without sessionid   -> 401 (authentication required).
# GET /certificates/SA-HTML-2026-95A3F1 -> 200, no credentials, by design.`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: صِف الآلية الحقيقية لا الآلية المرموقة",
            en: "Security: describe the real mechanism, not the prestigious one",
          },
          body: {
            ar: "إعلان `OAuth2` في العقد بينما التنفيذ جلسة كوكيز كذبة تعطل العملاء والأدوات وتخفي سطح الهجوم الحقيقي عن المراجعين. الآلية الصادقة الموثقة جيدًا — أيًا كان اسمها — أأمن من آلية مرموقة الاسم غير موجودة؛ فالمراجعة الأمنية تبدأ من عقد يطابق الواقع.",
            en: "Declaring OAuth2 in the contract while the implementation is a cookie session is a lie that breaks clients and tools and hides the real attack surface from reviewers. An honestly documented mechanism—whatever its name—is safer than a prestigious-named nonexistent one; security review starts from a contract matching reality.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "مخططات معرّفة ومتطلبات غائبة",
          en: "Defined schemes, absent requirements",
        },
        body: {
          ar: "تعريف مخططات أمن أنيقة في `components` دون أي متطلب جذري أو عملياتي يعني أن الوثيقة لا تطلب شيئًا، والأدوات تعرض العمليات عامة. كل مخطط يجب أن يشير إليه متطلب، وكل عملية محمية يجب أن ترث أو تعلن متطلبها، والعمومية استثناء صريح بقائمة فارغة.",
          en: "Defining elegant security schemes in `components` with no root or operation requirement means the document requires nothing, and tools present operations as public. Every scheme must be referenced by a requirement, every protected operation must inherit or declare its requirement, and publicness is an explicit empty-list exception.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خلط «و» و«أو» في المتطلبات",
          en: "Confusing AND and OR in requirements",
        },
        body: {
          ar: "كائنان في قائمة المتطلبات بديلان يكفي أحدهما، ومخططان في كائن واحد مجتمعان يجب تقديمهما معًا. الخلط الأول يفتح ثغرة (جلسة بلا `CSRF` تكفي)، والثاني يرفض عملاء شرعيون. راجِع كل متطلب متعدد المخططات بسؤال صريح: مجتمعة أم بدائل؟",
          en: "Two objects in the requirements list are alternatives where either suffices; two schemes in one object are combined and both must be presented. The first confusion opens a hole (session without CSRF suffices); the second rejects legitimate clients. Review every multi-scheme requirement with the explicit question: combined or alternatives?",
        },
      },
      {
        kind: "note",
        title: {
          ar: "نطاقات معلنة لا يفرضها الخادم",
          en: "Declared scopes the server does not enforce",
        },
        body: {
          ar: "نطاق `certificates:issue` في العقد دون فحص صلاحية مقابل في التنفيذ وعد أقل امتياز كاذب يطمئن المراجعين بلا حماية. كل نطاق معلن يقابله فحص خادم واختبار يطلب العملية بنطاق ناقص ويتوقع `403`؛ وإلا احذف النطاق حتى يُنفذ.",
          en: "A `certificates:issue` scope in the contract with no corresponding permission check in the implementation is a false least-privilege promise reassuring reviewers without protection. Every declared scope needs a server check and a test calling the operation with an insufficient scope expecting 403; otherwise delete the scope until it is implemented.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "أمن واجهة شركاء بمفتاح ونطاقات قراءة",
          en: "Partner API security with a key and read scopes",
        },
        prompt: {
          ar: "عرّف مخططَي أمن لواجهة شركاء: مفتاح ترويسة و`OAuth2` بتدفق بيانات اعتماد العميل ونطاقَي قراءة، ومتطلبًا جذريًا بالمفتاح، وعملية تقارير تطلب النطاقين معًا بمنطق «و»، وعملية حالة عامة صراحة، مع ردود `401` و`403` معلنة.",
          en: "Define two security schemes for a partner API: a header key and OAuth2 client-credentials with two read scopes, a root requirement using the key, a reports operation requiring both scopes with AND logic, and an explicitly public status operation, with declared 401/403 responses.",
        },
        requirements: {
          ar: [
            "وصف مرشد لكل مخطط: الحصول والتدوير والانتهاء.",
            "منطق «و» و«أو» والعمومية الصريحة مستخدمة كلها بصواب.",
            "النطاقات موصوفة ومربوطة بعملية التقارير تحديدًا.",
          ],
          en: [
            "A guiding description per scheme: obtaining, rotation, expiry.",
            "AND logic, OR logic, and explicit publicness all used correctly.",
            "Scopes described and bound specifically to the reports operation.",
          ],
        },
        hint: {
          ar: "ابدأ بجدول العمليات ومتطلب كل منها قبل كتابة المخططات؛ فالمخططات تخدم المتطلبات لا العكس.",
          en: "Start with a table of operations and each one's requirement before writing schemes; schemes serve requirements, not the reverse.",
        },
        solution: {
          language: "yaml",
          code: `components:
  securitySchemes:
    partnerApiKey:
      type: apiKey
      in: header
      name: X-API-Key
      description: |
        Partner key from the developer console.
        HTTPS only; rotate every 90 days; revoked keys return 401.
    partnerOauth:
      type: oauth2
      description: Service-to-service tokens for partner backends.
      flows:
        clientCredentials:
          tokenUrl: https://auth.sanad-academy.example/oauth/token
          scopes:
            reports:read: Read aggregate learning reports
            certificates:verify: Verify certificate authenticity
security:
  - partnerApiKey: []
paths:
  /partner/status:
    get:
      tags: [Health]
      operationId: partnerStatus
      summary: Partner API status
      security: []
      responses:
        "200":
          description: Service is healthy.
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/HealthStatus"
  /partner/reports:
    get:
      tags: [Progress]
      operationId: partnerReports
      summary: Aggregate learning reports
      security:
        - partnerApiKey: []
          partnerOauth: [reports:read]
      responses:
        "200":
          description: Aggregate report.
          content:
            application/json:
              schema:
                type: object
                required: [generated_at, total_learners]
                properties:
                  generated_at:
                    type: string
                    format: date-time
                  total_learners:
                    type: integer
                    minimum: 0
        "401":
          $ref: "#/components/responses/Unauthorized"
        "403":
          $ref: "#/components/responses/Forbidden"`,
          explanation: {
            ar: "متطلب جذري بالمفتاح، وعملية تقارير تجمع المفتاح ونطاق القراءة بمنطق «و»، وحالة عامة معلنة صراحة — كل قرار أمني مرئي في العقد.",
            en: "A root key requirement, a reports operation combining key and read scope with AND logic, and an explicitly public status—every security decision visible in the contract.",
          },
        },
      },
      {
        title: {
          ar: "ترحيل عقد جلسة إلى رموز جوال دون كسر المتصفح",
          en: "Evolving a session contract to mobile tokens without breaking the browser",
        },
        prompt: {
          ar: "عقد سند الحالي جلسة كوكيز و`CSRF`. صمّم إضافة مخطط `bearer` لعميل جوال بحيث تقبل عمليات القراءة الجلسة أو الرمز بديلين، وتبقى العمليات المغيّرة عبر المتصفح طالبة الجلسة و`CSRF` معًا، مع توثيق الفرق في الأوصاف وردود الخطأ.",
          en: "Sanad's current contract is cookie session plus CSRF. Design adding a `bearer` scheme for a mobile client so read operations accept session or token as alternatives, while browser state-changing operations still require session and CSRF together, documenting the difference in descriptions and error responses.",
        },
        requirements: {
          ar: [
            "مخطط `bearer` جديد بجانب القائمين دون حذف أو إعادة تسمية تكسر العملاء.",
            "قراءة ببديلين «أو»، وتغيير متصفح بمجتمعين «و» كما كان.",
            "وصف يشرح أي عميل يستخدم أي آلية ومتى تنتهي الرموز.",
          ],
          en: [
            "A new `bearer` scheme beside the existing ones, with no deletion or renaming breaking clients.",
            "Reads with OR alternatives; browser mutations with AND combination as before.",
            "Descriptions explaining which client uses which mechanism and when tokens expire.",
          ],
        },
        hint: {
          ar: "التطور الإضافي المعلن أأمن من الاستبدال: آلية جديدة لعميل جديد، ومتطلبات كل عملية تعلن بدائلها ومجتمعاتها صراحة.",
          en: "Declared additive evolution is safer than replacement: a new mechanism for a new client, with each operation's requirements declaring its alternatives and combinations explicitly.",
        },
        solution: {
          language: "yaml",
          code: `components:
  securitySchemes:
    sessionCookie:
      type: apiKey
      in: cookie
      name: sessionid
      description: |
        Browser session cookie (HttpOnly, SameSite=Lax, Secure in
        production). Web app only; mobile clients use bearerAuth.
    csrfToken:
      type: apiKey
      in: header
      name: X-CSRFToken
      description: CSRF token from GET /auth/csrf; browser mutations only.
    bearerAuth:
      type: http
      scheme: bearer
      bearerFormat: JWT
      description: |
        Mobile access token, 15-minute lifetime, refreshed via the
        auth service. Not accepted for browser cookie flows.
paths:
  /progress:
    get:
      tags: [Progress]
      operationId: listAllProgress
      summary: Progress across all enrolled courses
      security:
        - sessionCookie: []     # browser alternative
        - bearerAuth: []        # OR mobile alternative
      responses:
        "200":
          description: Progress list.
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: "#/components/schemas/CourseProgress"
        "401":
          $ref: "#/components/responses/Unauthorized"
  /progress/{course_slug}/complete:
    post:
      tags: [Progress]
      operationId: completeLesson
      summary: Mark a lesson complete from the browser
      parameters:
        - $ref: "#/components/parameters/CourseSlug"
      security:
        - sessionCookie: []
          csrfToken: []         # AND: unchanged browser protection
      responses:
        "200":
          description: Updated course progress.
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/CourseProgress"
        "401":
          $ref: "#/components/responses/Unauthorized"
        "403":
          $ref: "#/components/responses/Forbidden"`,
          explanation: {
            ar: "آلية جوال جديدة مضافة بجانب الجلسة، وقراءة تقبل بديلين، وحماية متصفح مغيّرة كما كانت بمجتمعين — تطور معلن لا يكسر عقدًا قائمًا.",
            en: "A new mobile mechanism added beside the session, reads accepting two alternatives, and browser mutation protection unchanged as a combination—declared evolution breaking no existing contract.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الأمن طبقتان: مخططات تعرّف الآليات ومتطلبات تعلن المطلوب فعلًا؛ مخطط بلا متطلب زينة ومتطلب بلا مخطط وثيقة مكسورة.",
      "الآليات أربع (`apiKey` و`http` و`oauth2` و`openIdConnect`) واختيارها قرار مستهلكين ومخاطر موثق في وصف كل مخطط.",
      "قائمة المتطلبات بدائل «أو» وكائن المتطلب مجتمعات «و»، ومتطلب العملية يستبدل الجذري، و`security: []` عمومية صريحة.",
      "النطاقات تُربط بعمليات بعينها لأقل امتياز مقروء في العقد، وكل نطاق معلن يقابله فرض واختبار خادم.",
      "جلسة الكوكيز مع `CSRF` مخططان `apiKey` متكاملان بصدق كما في عقد سند؛ العقد يصف الآلية الحقيقية والخادم ينفذها.",
    ],
    takeawaysEn: [
      "Security is two layers: schemes defining mechanisms and requirements declaring what is actually required; a scheme without a requirement is decoration, a requirement without a scheme a broken document.",
      "There are four mechanisms (`apiKey`, `http`, `oauth2`, `openIdConnect`), and choosing among them is a consumer-and-risk decision documented in each scheme's description.",
      "The requirements list is OR alternatives and a requirement object is AND combination; an operation requirement replaces the root one, and `security: []` is explicit publicness.",
      "Scopes bind to specific operations for least privilege readable in the contract, and every declared scope needs server enforcement and a test.",
      "A cookie session with CSRF is two honestly complementary `apiKey` schemes as in Sanad's contract; the contract describes the real mechanism and the server enforces it.",
    ],
    glossary: [
      {
        term: "Security Scheme",
        definition: {
          ar: "تعريف آلية مصادقة في `components/securitySchemes` يصف كيفية تقديم بيانات الاعتماد دون تنفيذ التحقق.",
          en: "An authentication mechanism definition in `components/securitySchemes` describing how credentials are presented, without performing verification.",
        },
      },
      {
        term: "Security Requirement",
        definition: {
          ar: "إعلان في الجذر أو العملية بالمخططات المطلوبة فعلًا، بمنطق «أو» بين العناصر و«و» داخل الكائن.",
          en: "A declaration at the root or operation of the schemes actually required, with OR logic across items and AND logic inside an object.",
        },
      },
      {
        term: "Scope",
        definition: {
          ar: "قدرة محددة في `OAuth2` تُطلب لعملية بعينها تحقيقًا لأقل امتياز، مثل `progress:read`.",
          en: "A specific OAuth2 capability required for a particular operation, achieving least privilege, such as `progress:read`.",
        },
      },
      {
        term: "Bearer Token",
        definition: {
          ar: "رمز حامل يقدم في ترويسة `Authorization` بمخطط `http bearer`، غالبًا `JWT` قصير العمر.",
          en: "A bearer token presented in the `Authorization` header under the `http bearer` scheme, often a short-lived JWT.",
        },
      },
      {
        term: "CSRF Token",
        definition: {
          ar: "رمز حماية من تزوير الطلبات عبر المواقع يقدم في ترويسة مع جلسة الكوكيز للعمليات المغيّرة.",
          en: "A cross-site request forgery protection token presented in a header alongside the cookie session for state-changing operations.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// security-evaluator.js - evaluate OpenAPI security requirements
// Run: node security-evaluator.js
// Requirement list = OR of alternatives; one object = AND of schemes.
function isAllowed(requirements, credentials) {
  if (requirements === undefined) return { allowed: true, reason: "no requirement declared" };
  if (requirements.length === 0) return { allowed: true, reason: "explicitly public" };
  for (const alternative of requirements) {
    const missing = [];
    for (const [scheme, scopes] of Object.entries(alternative)) {
      const presented = credentials[scheme];
      if (!presented) { missing.push(scheme); continue; }
      for (const scope of scopes)
        if (!(presented.scopes || []).includes(scope))
          missing.push(scheme + " scope " + scope);
    }
    if (missing.length === 0)
      return { allowed: true, reason: "satisfied: " + Object.keys(alternative).join(" + ") };
  }
  return { allowed: false, reason: "no alternative satisfied" };
}

const operations = {
  "GET /health": [],
  "GET /progress": [{ sessionCookie: [] }, { bearerAuth: [] }],
  "POST /auth/logout": [{ sessionCookie: [], csrfToken: [] }],
  "POST /certificates": [{ oauth: ["certificates:issue"], partnerApiKey: [] }, { bearerAuth: [] }],
};

const callers = {
  anonymous: {},
  browserSession: { sessionCookie: {} },
  browserWithCsrf: { sessionCookie: {}, csrfToken: {} },
  mobileToken: { bearerAuth: { scopes: [] } },
  partnerNoScope: { partnerApiKey: {}, oauth: { scopes: ["progress:read"] } },
  partnerIssuer: { partnerApiKey: {}, oauth: { scopes: ["certificates:issue"] } },
};

for (const [op, requirements] of Object.entries(operations)) {
  console.log(op);
  for (const [caller, credentials] of Object.entries(callers)) {
    const verdict = isAllowed(requirements, credentials);
    console.log("  " + caller.padEnd(16) + (verdict.allowed ? "ALLOW " : "DENY  ") + verdict.reason);
  }
}

// Output (abridged):
// GET /health
//   anonymous       ALLOW explicitly public
//   ...
// POST /auth/logout
//   browserSession  DENY  no alternative satisfied
//   browserWithCsrf ALLOW satisfied: sessionCookie + csrfToken
// POST /certificates
//   partnerNoScope  DENY  no alternative satisfied
//   partnerIssuer   ALLOW satisfied: oauth + partnerApiKey
//   mobileToken     ALLOW satisfied: bearerAuth`,
    quiz: [
      {
        questionAr:
          "وثيقة تعرّف مخطط `bearerAuth` أنيقًا في `components` لكن لا متطلب أمن في الجذر ولا في أي عملية. ما حالة الواجهة عقديًا؟",
        questionEn:
          "A document defines an elegant `bearerAuth` scheme in `components` but has no security requirement at the root or on any operation. What is the API's contractual state?",
        optionsAr: [
          "محمية؛ تعريف المخطط وحده يفرض المصادقة على كل العمليات",
          "غير محمية عقديًا؛ المخطط بلا متطلب زينة ميتة والأدوات تعرض العمليات عامة حتى يرتبط بمتطلبات",
          "محمية جزئيًا؛ الأدوات تخمّن المتطلب من اسم المخطط",
          "الحالة تتوقف على ترتيب المخطط داخل `components`",
        ],
        optionsEn: [
          "Protected; defining the scheme alone imposes authentication on all operations",
          "Contractually unprotected; a scheme without a requirement is dead decoration and tools present operations as public until requirements bind it",
          "Partially protected; tools guess the requirement from the scheme name",
          "The state depends on the scheme's order inside `components`",
        ],
        answer: 1,
        explanationAr:
          "طبقتا الأمن منفصلتان: التعريف يصف الآلية والمتطلب يعلن إلزامها؛ غياب المتطلب يعني غياب الإلزام في العقد مهما أنيق التعريف.",
        explanationEn:
          "The two security layers are separate: the definition describes the mechanism and the requirement declares its obligation; a missing requirement means missing obligation in the contract, however elegant the definition.",
      },
      {
        questionAr:
          "عملية خروج متصفح متطلبها قائمة فيها كائنان: جلسة وحدها، و`CSRF` وحده. ما الثغرة؟",
        questionEn:
          "A browser logout operation's requirement is a list of two objects: session alone, and CSRF alone. What is the hole?",
        optionsAr: [
          "عنصرا القائمة بديلان «أو» فيكفي أحدهما؛ الصواب كائن واحد يجمع المخططين بمنطق «و» حتى يُطلبا معًا",
          "لا ثغرة؛ القائمة تعني الاجتماع دائمًا في المواصفة",
          "الثغرة في اسم العملية لا في منطق المتطلب",
          "الحل حذف مخطط `CSRF` والاكتفاء بالجلسة",
        ],
        optionsEn: [
          "List items are OR alternatives so either suffices; the fix is one object combining both schemes with AND logic so both are required together",
          "No hole; a list always means combination in the specification",
          "The hole is in the operation name, not requirement logic",
          "Delete the CSRF scheme and keep only the session",
        ],
        answer: 0,
        explanationAr:
          "منطق المتطلبات قلب الأمن العقدي: بدائل في القائمة ومجتمعات في الكائن، والخلط بينهما يفتح بابًا أو يغلقه خطأ.",
        explanationEn:
          "Requirement logic is the heart of contractual security: alternatives in the list, combinations in the object, and confusing them opens a door or wrongly closes one.",
      },
      {
        questionAr:
          "عملية تحقق عام من شهادة في وثيقة متطلبها الجذري جلسة كوكيز، ولا متطلب خاص بالعملية. ما النتيجة وما الإصلاح؟",
        questionEn:
          "A public certificate-verification operation sits in a document whose root requirement is a cookie session, with no operation-level requirement. What happens, and what is the fix?",
        optionsAr: [
          "تبقى عامة؛ العمليات العامة معروفة ضمنيًا للأدوات",
          "تصبح محمية بالجلسة وراثة من الجذر؛ الإصلاح إعلان `security: []` صراحة في العملية",
          "تنكسر الوثيقة لأن كل عملية تحتاج متطلبًا خاصًا",
          "الإصلاح حذف المتطلب الجذري من الوثيقة كلها",
        ],
        optionsEn: [
          "It stays public; public operations are implicitly known to tools",
          "It becomes session-protected by root inheritance; the fix is declaring `security: []` explicitly on the operation",
          "The document breaks because every operation needs its own requirement",
          "Delete the root requirement from the whole document",
        ],
        answer: 2,
        explanationAr:
          "متطلب العملية يستبدل الجذري، والقائمة الفارغة هي إعلان العمومية الصريح؛ حذف الجذري يعرّي كل عملية أخرى سهوًا.",
        explanationEn:
          "An operation requirement replaces the root one, and the empty list is the explicit publicness declaration; deleting the root exposes every other operation by oversight.",
      },
      {
        questionAr:
          "عقد يعلن نطاق `certificates:issue` لعملية إصدار، لكن الخادم يقبل أي رمز صالح مهما نطاقاته. ما الحكم؟",
        questionEn:
          "A contract declares a `certificates:issue` scope for the issuing operation, but the server accepts any valid token regardless of scopes. What is the verdict?",
        optionsAr: [
          "مقبول؛ النطاق توثيق نية يكفي بلا فرض",
          "المشكلة في اسم النطاق ويكفي إعادة تسميته",
          "الحل إضافة نطاقات أكثر حتى يصعب التخمين",
          "وعد أقل امتياز كاذب؛ كل نطاق معلن يقابله فحص خادم واختبار يتوقع `403` عند نقص النطاق، أو يُحذف حتى يُنفذ",
        ],
        optionsEn: [
          "Acceptable; a scope is intent documentation needing no enforcement",
          "The scope name is the problem; renaming suffices",
          "Add more scopes so guessing becomes harder",
          "A false least-privilege promise; every declared scope needs a server check and a test expecting 403 on insufficient scope, or deletion until implemented",
        ],
        answer: 3,
        explanationAr:
          "العقد يصف والخادم يفرض؛ نطاق بلا فرض يطمئن المراجعين زورًا ويترك الصلاحية مفتوحة فعليًا.",
        explanationEn:
          "The contract describes and the server enforces; an unenforced scope falsely reassures reviewers while leaving permission actually open.",
      },
    ],
  },
  {
    slug: "openapi-examples-validation-linting",
    titleAr: "الأمثلة والتحقق والتدقيق: عقد صادق لا يكذب في تفاصيله",
    titleEn:
      "Examples, validation, and linting: an honest contract that does not lie in its details",
    summaryAr:
      "إبقاء العقد صادقًا بعد كتابته: أمثلة (`example` و`examples`) في المعاملات والأجسام والردود والمخططات تبقى مطابقة لمخططاتها، وإضافات `x-` المخصصة بلا إفساد قابلية النقل، وتدقيق الوثيقة بقواعد أسلوب (`Spectral`-style) تفرض اتفاقيات الفريق آليًا، وكشف التغييرات الكاسرة بمقارنة نسختَي العقد، وعرض الوثائق التفاعلية من العقد نفسه، وخط أنابيب تحقق في `CI` يجعل الصدق عادة آلية لا نية حسنة.",
    summaryEn:
      "Keeping the contract honest after it is written: examples (`example` and `examples`) in parameters, bodies, responses, and schemas that stay true to their schemas; custom `x-` extensions without harming portability; linting the document with Spectral-style rules enforcing team conventions automatically; breaking-change detection by diffing contract versions; rendering interactive docs from the contract itself; and a CI validation pipeline making honesty an automated habit, not good intentions.",
    duration: "120 دقيقة",
    source: "https://www.openapis.org/",
    prerequisitesAr: [
      "الدروس السابقة من هذه الوحدة: هيكل الوثيقة والمخططات والمعاملات والردود ومخططات الأمن.",
      "الوحدة الأولى من هذه الدورة وأساسيات `TypeScript` وطلاقة `JSON` وباك إند سابق في المسار الموجّه.",
      "معرفة عملية بـ`CI` وطلبات الدمج من دورات سابقة، لأن التحقق يعيش هناك.",
    ],
    prerequisitesEn: [
      "Previous lessons in this unit: document structure, schemas, parameters, responses, and security schemes.",
      "Unit 1 of this course, TypeScript basics, JSON fluency, and a prior backend in the guided path.",
      "Working knowledge of CI and pull requests from earlier courses, because validation lives there.",
    ],
    objectivesAr: [
      "كتابة أمثلة صادقة في كل موضع يدعمه العقد والتحقق آليًا من مطابقتها لمخططاتها.",
      "استخدام إضافات `x-` لبيانات أدوات الفريق دون كسر قابلية نقل الوثيقة أو إخفاء عقد حقيقي فيها.",
      "صياغة قواعد تدقيق أسلوبية تفرض اتفاقيات فريقك: معرفات عمليات وأوصاف وردود أخطاء وأمثلة إلزامية.",
      "كشف التغييرات الكاسرة بمقارنة العقد قبل الدمج والتمييز بين الكاسر والإضافي الآمن.",
      "بناء خط تحقق `CI` متدرج: سلامة بنية ومراجع، تدقيق أسلوب، صدق أمثلة، وكشف كسر.",
    ],
    objectivesEn: [
      "Write truthful examples in every position the contract supports and verify automatically that they match their schemas.",
      "Use `x-` extensions for team tooling data without breaking document portability or hiding real contract inside them.",
      "Author lint rules enforcing your team's conventions: operation ids, descriptions, error responses, mandatory examples.",
      "Detect breaking changes by diffing the contract before merge, distinguishing breaking from safe additive change.",
      "Build a layered CI validation pipeline: structure and reference integrity, style linting, example truthfulness, and break detection.",
    ],
    explanationAr: [
      "العقد الذي لا يُتحقق منه يتحول تدريجيًا إلى أدب: أمثلة لا تطابق مخططاتها، وعمليات بلا أوصاف، وردود أخطاء منسية، وتغييرات كاسرة تتسلل في طلبات دمج بريئة المظهر. **الأمثلة** أول خطوط الصدق لأنها أول ما يقرأه المستهلك وينسخه: مثال واحد بـ`example` أو أمثلة مسماة متعددة بـ`examples` لكل منها `summary` و`value`، في المعاملات والأجسام والردود، ومصفوفة `examples` داخل المخطط نفسه في 3.1. مثال كاذب — حقل محذوف من المخطط وباقٍ في المثال، أو قيمة تخالف `enum` — أسوأ من غياب المثال، لأنه يعلّم المستهلك خطأ بثقة. القاعدة: كل مثال يمر بمدقق مخططات آليًا، أو لا يدخل الوثيقة.",
      "**الإضافات** (`x-` extensions) هي صمام المواصفة الرسمي لبيانات لا تعرفها: أي حقل يبدأ بـ`x-` في أي موضع تقريبًا تتجاهله الأدوات العامة وتحمله أدوات فريقك — مالك العملية (`x-owner`)، ومرحلة نضجها (`x-stability`)، وربطها بتذكرة أو لوحة مراقبة. حدودها واضحة: لا تخفِ عقدًا حقيقيًا داخل إضافة (حد معدل لا يعرفه إلا `x-rate-limit` بينما الرد `429` غير معلن)، ولا تعتمد على إضافة أداة واحدة فيصبح عقدك رهينة لها، ووثّق إضافات فريقك في دليل أسلوب حتى لا تتكاثر أسماء متنافسة للمعنى نفسه.",
      "**التدقيق** (`Linting`) بأدوات على نمط `Spectral` يحوّل اتفاقيات الفريق من وثيقة ينساها الجميع إلى قواعد آلية تفشل طلب الدمج عند مخالفتها: كل عملية لها `operationId` فريد بصيغة متفق عليها و`summary` ووسم معرّف، وكل عملية محمية تعلن `401`، وكل جسم طلب له مثال، وكل مخطط له وصف، ولا `nullable` من عصر 3.0، ولا أسماء مكونات مولّدة آليًا. قواعد جاهزة من مجتمع الأدوات تعطيك أساسًا، وقواعد فريقك الخاصة فوقها تعكس قراراتكم أنتم. التدقيق لا يغني عن المراجعة البشرية للمعنى، لكنه يحررها من مطاردة الشكل.",
      "وأخيرًا **كشف التغيير الكاسر** بمقارنة نسخة العقد الجديدة بالمنشورة: حذف عملية أو حقل رد أو قيمة `enum`، وتضييق قيد، وجعل اختياري إلزاميًا، وتغيير نوع — كلها كاسرة لعملاء قائمين؛ وإضافة عملية أو حقل رد اختياري أو قيمة `enum` جديدة (بحذر) إضافية آمنة غالبًا. أدوات المقارنة تصنّف التغييرات وتفشل خط الأنابيب عند كسر غير معلن بإصدار جديد. اجمع الطبقات في `CI`: تحقق بنية ومراجع، ثم تدقيق أسلوب، ثم صدق أمثلة ضد المخططات، ثم مقارنة كسر — واعرض الوثائق التفاعلية من العقد نفسه حتى لا توجد نسخة ثانية للحقيقة تنحرف بصمت.",
    ],
    explanationEn: [
      "An unverified contract gradually becomes literature: examples not matching their schemas, operations without descriptions, forgotten error responses, and breaking changes slipping through innocent-looking pull requests. **Examples** are the first line of honesty because they are the first thing consumers read and copy: a single `example` or multiple named `examples` each with `summary` and `value`, in parameters, bodies, and responses, plus an `examples` array inside the schema itself in 3.1. A false example—a field deleted from the schema but lingering in the example, or a value violating an `enum`—is worse than no example, because it confidently teaches the consumer an error. The rule: every example passes a schema validator automatically, or it does not enter the document.",
      "**Extensions** (`x-`) are the specification's official valve for data it does not know: any field starting with `x-` in almost any position is ignored by general tools and carried for your team's tools—operation owner (`x-owner`), maturity stage (`x-stability`), links to tickets or dashboards. Their limits are clear: do not hide real contract inside an extension (a rate limit known only to `x-rate-limit` while the 429 response is undeclared), do not depend on one tool's extension making your contract its hostage, and document your team's extensions in a style guide so competing names for the same meaning do not multiply.",
      "**Linting** with Spectral-style tools turns team conventions from a document everyone forgets into automated rules failing the pull request on violation: every operation has a unique `operationId` in the agreed format, a `summary`, and a defined tag; every protected operation declares 401; every request body has an example; every schema has a description; no 3.0-era `nullable`; no machine-generated component names. Community rulesets give a foundation, and your team's custom rules above them reflect your own decisions. Linting does not replace human review of meaning, but it frees it from chasing form.",
      "Finally, **breaking-change detection** by diffing the new contract version against the published one: deleting an operation, a response field, or an `enum` value, narrowing a constraint, making an optional field required, changing a type—all breaking for existing clients; adding an operation, an optional response field, or (carefully) a new `enum` value is usually safely additive. Diff tools classify changes and fail the pipeline on a break not announced with a new version. Assemble the layers in CI: structure and reference validation, then style linting, then example truthfulness against schemas, then break diffing—and render interactive docs from the contract itself so no second copy of the truth exists to drift silently.",
    ],
    sections: [
      {
        title: {
          ar: "أمثلة صادقة في كل موضع، متحقق منها آليًا",
          en: "Truthful examples in every position, verified automatically",
        },
        paragraphs: {
          ar: [
            "ضع الأمثلة حيث يقرأها المستهلك ويجرّبها: مثال جسم طلب ينسخه في أداة التجربة، وأمثلة ردود مسماة لحالات النجاح والخطأ، وأمثلة معاملات تري الشكل النصي، وقيم `examples` داخل المخططات للحقول ذات الصيغ الخاصة مثل رمز شهادة `SA-HTML-2026-95A3F1` في عقد سند. الأمثلة المسماة المتعددة (`examples` بقاموس) تتفوق على مثال واحد حين تتعدد الحالات المشروعة: تقدم مبتدئ وتقدم مكتمل، وخطأ تحقق وخطأ تعارض — لكل حالة اسم وملخص وقيمة كاملة مطابقة للمخطط.",
            "صدق المثال لا يُترك للنية: خطوة تحقق تستخرج كل قيمة مثال وتدققها ضد مخطط موضعها بمدقق `JSON Schema`، وتفشل عند أي مخالفة. بهذا يصبح تعديل مخطط دون تحديث أمثلته خطأ `CI` مرئيًا لا مفاجأة مستهلك. واحذر أمثلة تحمل بيانات حقيقية أو أسرارًا تجريبية صالحة؛ الأمثلة وهمية واضحة الوهم بقيم `example.com` وأسماء مخترعة، لأن الوثيقة تُنشر وتُنسخ وتُفهرس.",
          ],
          en: [
            "Put examples where consumers read and try them: a request-body example copied into the trial tool, named response examples for success and error cases, parameter examples showing textual shape, and in-schema `examples` values for specially formatted fields like the `SA-HTML-2026-95A3F1` certificate code in Sanad's contract. Multiple named examples (an `examples` map) beat a single example when legitimate cases multiply: beginner progress and completed progress, validation error and conflict error—each case with a name, summary, and a complete schema-conforming value.",
            "Example truthfulness is not left to intention: a validation step extracts every example value and checks it against its position's schema with a JSON Schema validator, failing on any violation. Amending a schema without updating its examples then becomes a visible CI error, not a consumer surprise. And beware examples carrying real data or working test secrets; examples are obviously fictional, with `example.com` values and invented names, because the document gets published, copied, and indexed.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `paths:
  /exams/{module_id}/submit:
    post:
      tags: [Exams]
      operationId: submitModuleExam
      summary: Submit answers for server-side grading
      parameters:
        - $ref: "#/components/parameters/ModuleId"
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: "#/components/schemas/ExamSubmissionRequest"
            examples:
              passingAttempt:
                summary: A complete attempt
                value:
                  answers:
                    - question_id: q-html-1
                      choice_index: 2
                    - question_id: q-html-2
                      choice_index: 0
              minimalAttempt:
                summary: Smallest valid submission
                value:
                  answers:
                    - question_id: q-html-1
                      choice_index: 1
      responses:
        "200":
          description: Graded result with the 60% pass gate applied.
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/ExamResult"
              examples:
                passed:
                  summary: Learner passed the module
                  value:
                    score_percent: 80
                    pass_threshold: 60
                    passed: true
                failed:
                  summary: Below the 60% gate; retake allowed
                  value:
                    score_percent: 45
                    pass_threshold: 60
                    passed: false
        "400":
          description: Submission failed validation.
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/ErrorResponse"
              example:
                code: VALIDATION_ERROR
                message: answers must not be empty.
                field_errors:
                  answers: ["at least one answer is required"]`,
          explanation: {
            ar: "أمثلة مسماة لحالات مشروعة متعددة في الجسم والرد، ومثال خطأ واحد كامل الشكل — وكل قيمة مطابقة لمخطط موضعها وقابلة للتحقق الآلي في `CI`.",
            en: "Named examples for multiple legitimate cases in body and response, and one complete error example—every value conforming to its position's schema and automatically verifiable in CI.",
          },
          expectedOutput: `# Docs UI offers: passingAttempt / minimalAttempt request examples,
# passed / failed response examples. CI validates each value
# against its schema; a stale example fails the pull request.`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: المثال الكاذب أسوأ من غياب المثال",
            en: "Warning: a false example is worse than no example",
          },
          body: {
            ar: "المستهلك ينسخ المثال ويثق به قبل قراءة المخطط؛ فمثال يحمل حقلًا محذوفًا أو قيمة مخالفة لـ`enum` يعلّمه خطأ بثقة ويولّد طلبات مرفوضة يظنها عطل خادم. لا مثال يدخل الوثيقة دون تحقق آلي ضد مخططه، ولا مثال يبقى بعد تعديل مخططه دون إعادة تحقق.",
            en: "Consumers copy and trust the example before reading the schema; an example carrying a deleted field or an enum-violating value confidently teaches an error and generates rejected requests mistaken for server faults. No example enters the document without automated validation against its schema, and none survives a schema amendment without revalidation.",
          },
        },
      },
      {
        title: {
          ar: "إضافات `x-` وتدقيق أسلوب يفرض اتفاقيات الفريق",
          en: "`x-` extensions and style linting enforcing team conventions",
        },
        paragraphs: {
          ar: [
            "استخدم الإضافات لبيانات فريقك التشغيلية: `x-owner` للفريق المالك، و`x-stability` لمرحلة النضج (`stable` أو `beta` أو `deprecated`)، و`x-rate-limit` توثيقًا مساعدًا لا بديلًا عن رد `429` المعلن. وثّق قائمة إضافاتك المعتمدة ومعنى كل منها في دليل أسلوب العقد، وراجِع أي إضافة جديدة كقرار فريق؛ فالإضافات غير الموثقة تتكاثر أسماءً متنافسة وتتحول إلى عقد خفي لا يعرفه إلا كاتبه. وتذكّر أن الأدوات العامة تتجاهل الإضافات، فلا تبنِ سلوك مستهلك عليها.",
            "التدقيق على نمط `Spectral` يعبّر عن اتفاقياتك قواعد قابلة للتنفيذ: قاعدة تطلب `operationId` بصيغة `camelCase` فريدة، وقاعدة تطلب `summary` ووسمًا معرّفًا جذريًا، وقاعدة تطلب رد `401` في كل عملية محمية ورد خطأ موحد الشكل، وقاعدة تمنع `nullable` وأسماء مكونات مولّدة، وقاعدة تطلب مثالًا لكل جسم طلب. ابدأ بمجموعة قواعد مجتمعية جاهزة ثم أضف قواعد فريقك واحدة واحدة مع إصلاح مخالفاتها، حتى لا يتحول تفعيل التدقيق إلى جدار أخطاء يتجاهله الجميع.",
          ],
          en: [
            "Use extensions for your team's operational data: `x-owner` for the owning team, `x-stability` for maturity stage (`stable`, `beta`, `deprecated`), and `x-rate-limit` as supporting documentation, never a substitute for the declared 429 response. Document your approved extension list and each one's meaning in the contract style guide, and review any new extension as a team decision; undocumented extensions multiply into competing names and become hidden contract known only to their author. Remember general tools ignore extensions, so build no consumer behavior on them.",
            "Spectral-style linting expresses your conventions as executable rules: a rule requiring a unique `camelCase` `operationId`, a rule requiring a `summary` and a root-defined tag, a rule requiring a 401 response on every protected operation and a unified error shape, a rule forbidding `nullable` and machine-generated component names, and a rule requiring an example for every request body. Start from a community ruleset, then add your team's rules one by one while fixing their violations, so enabling linting does not become a wall of errors everyone ignores.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `# .spectral.yaml - team style rules for the contract (illustrative)
extends: ["spectral:oas"]
rules:
  operation-operationId-camel:
    description: operationId must be unique camelCase.
    message: "{{property}} must be camelCase"
    severity: error
    given: $.paths[*][*].operationId
    then:
      function: pattern
      functionOptions:
        match: "^[a-z][a-zA-Z0-9]*$"
  operation-summary-required:
    description: Every operation needs a summary.
    severity: error
    given: $.paths[*][*]
    then:
      field: summary
      function: truthy
  protected-operation-401:
    description: Protected operations declare a 401 response.
    severity: warn
    given: $.paths[*][*].responses
    then:
      field: "401"
      function: truthy
  no-legacy-nullable:
    description: OpenAPI 3.1 uses type arrays, not nullable.
    severity: error
    given: $..nullable
    then:
      function: undefined
  request-body-example:
    description: Every JSON request body carries an example.
    severity: warn
    given: $.paths[*][*].requestBody.content["application/json"]
    then:
      function: schema
      functionOptions:
        schema:
          anyOf:
            - required: [example]
            - required: [examples]`,
          explanation: {
            ar: "قواعد تدقيق توضيحية على نمط `Spectral`: صيغة معرف العملية، وإلزام الملخص ورد `401` والمثال، ومنع `nullable` القديمة — اتفاقيات فريق تتحول إلى فشل طلب دمج آلي عند مخالفتها.",
            en: "Illustrative Spectral-style lint rules: operation-id format, mandatory summary, 401 response and example, and forbidding legacy `nullable`—team conventions becoming automated pull-request failures on violation.",
          },
          expectedOutput: `# spectral lint docs/api-contract/openapi.yaml
#  12:5  error  operation-operationId-camel  "Submit_Exam" must be camelCase
#  40:3  warn   request-body-example         JSON body has no example
# Pull request blocked until errors are fixed; warnings are reviewed.`,
        },
        table: {
          title: {
            ar: "طبقات تحقق العقد في خط الأنابيب",
            en: "Contract validation layers in the pipeline",
          },
          headers: {
            ar: ["الطبقة", "تكشف", "أداة على نمط"],
            en: ["Layer", "Catches", "Tool style"],
          },
          rows: [
            {
              cellsAr: [
                "بنية ومراجع",
                "وثيقة غير صالحة ومراجع `$ref` مكسورة",
                "مدقق مواصفة وتجميع (`Bundler`)",
              ],
              cellsEn: [
                "Structure and references",
                "Invalid document and broken `$ref` pointers",
                "Specification validator and bundler",
              ],
            },
            {
              cellsAr: [
                "تدقيق أسلوب",
                "مخالفة اتفاقيات الفريق والتسمية والأوصاف",
                "قواعد `Spectral`-style",
              ],
              cellsEn: [
                "Style linting",
                "Team convention, naming, and description violations",
                "Spectral-style rules",
              ],
            },
            {
              cellsAr: [
                "صدق أمثلة",
                "مثال يخالف مخططه بعد تعديله",
                "مدقق `JSON Schema` على قيم الأمثلة",
              ],
              cellsEn: [
                "Example truthfulness",
                "An example violating its schema after amendment",
                "JSON Schema validator over example values",
              ],
            },
            {
              cellsAr: [
                "كشف كسر",
                "تغيير كاسر لعملاء قائمين دون إصدار جديد",
                "مقارنة نسختَي عقد (`Diff`)",
              ],
              cellsEn: [
                "Break detection",
                "Breaking change for existing clients without a new version",
                "Contract version diffing",
              ],
            },
            {
              cellsAr: [
                "مطابقة تنفيذ",
                "خادم يخالف عقده المعلن في ردود حية",
                "اختبارات عقد ضد الخادم",
              ],
              cellsEn: [
                "Implementation conformance",
                "A server violating its declared contract in live responses",
                "Contract tests against the server",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: فعّل القواعد تدريجيًا لا جدارًا واحدًا",
            en: "Tip: enable rules gradually, not as one wall",
          },
          body: {
            ar: "تفعيل خمسين قاعدة دفعة واحدة على وثيقة قائمة ينتج مئات المخالفات يتجاهلها الفريق أو يعطّل الأداة. فعّل قاعدة أو اثنتين، أصلح مخالفاتهما، ثم التالية؛ فيصبح التدقيق عادة متنامية لا حدثًا مؤلمًا يُنسى.",
            en: "Enabling fifty rules at once on an existing document produces hundreds of violations the team ignores or disables the tool over. Enable one or two rules, fix their violations, then the next; linting becomes a growing habit, not a painful forgotten event.",
          },
        },
      },
      {
        title: {
          ar: "كشف التغيير الكاسر وعرض الوثائق من العقد نفسه",
          en: "Breaking-change detection and rendering docs from the contract itself",
        },
        paragraphs: {
          ar: [
            "صنّف كل تعديل عقد قبل دمجه: كاسر (حذف عملية أو حقل رد أو قيمة `enum` من رد، تضييق قيد إدخال، جعل حقل اختياري إلزاميًا، تغيير نوع أو رمز حالة) يستلزم إصدار واجهة جديدًا أو فترة إهمال معلنة، وإضافي آمن (عملية جديدة، حقل رد اختياري جديد، معامل استعلام اختياري، قيمة `enum` جديدة في إدخال) يمر ضمن الإصدار نفسه. منطقة رمادية تستحق تفكيرًا: قيمة `enum` جديدة في رد قد تكسر عملاء مغلقي القائمة، وإغلاق `additionalProperties` في إدخال قد يرفض عملاء يرسلون حقولًا زائدة متسامحًا معها سابقًا. أدوات المقارنة تصنّف آليًا وتراجع بشريًا الحالات الرمادية.",
            "اعرض الوثائق التفاعلية مولّدة من ملف العقد نفسه في كل بيئة، حتى لا توجد صفحة وثائق يدوية تنحرف عن الحقيقة. صفحة جيدة من عقد جيد تعرض العمليات مجمعة بالوسوم، وأمثلة قابلة للتجربة، وحوار مصادقة لكل مخطط أمن، وأشكال ردود بأمثلتها. إن بدت الوثائق المولّدة فقيرة فالمشكلة في العقد (أوصاف غائبة وأمثلة مفقودة) لا في أداة العرض؛ أصلح المصدر تنصلح كل العروض والأدوات معًا.",
          ],
          en: [
            "Classify every contract amendment before merging: breaking (deleting an operation, a response field, or an `enum` value from a response; narrowing an input constraint; making an optional field required; changing a type or status code) demands a new API version or a declared deprecation period; safely additive (a new operation, a new optional response field, an optional query parameter, a new input `enum` value) passes within the same version. A gray zone deserves thought: a new `enum` value in a response may break closed-list clients, and closing `additionalProperties` on input may reject clients sending previously tolerated extra fields. Diff tools classify automatically; humans review the gray cases.",
            "Render interactive docs generated from the contract file itself in every environment, so no hand-written docs page drifts from the truth. A good page from a good contract shows operations grouped by tags, tryable examples, an authentication dialog per security scheme, and response shapes with their examples. If generated docs look poor, the problem is in the contract (missing descriptions and examples), not the rendering tool; fix the source and every rendering and tool improves together.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `// contract-diff.js - classify contract changes as breaking or additive
function diffContracts(before, after) {
  const breaking = [];
  const additive = [];
  for (const path of Object.keys(before.paths)) {
    if (!after.paths[path]) { breaking.push("removed path " + path); continue; }
    for (const method of Object.keys(before.paths[path])) {
      const oldOp = before.paths[path][method];
      const newOp = after.paths[path][method];
      if (!newOp) { breaking.push("removed operation " + method + " " + path); continue; }
      for (const code of Object.keys(oldOp.responses || {}))
        if (!(newOp.responses || {})[code])
          breaking.push(method + " " + path + ": removed response " + code);
    }
  }
  for (const path of Object.keys(after.paths))
    if (!before.paths[path]) additive.push("added path " + path);
  const oldSchemas = (before.components || {}).schemas || {};
  const newSchemas = (after.components || {}).schemas || {};
  for (const [name, schema] of Object.entries(oldSchemas)) {
    const next = newSchemas[name];
    if (!next) { breaking.push("removed schema " + name); continue; }
    for (const field of Object.keys(schema.properties || {}))
      if (!(next.properties || {})[field])
        breaking.push(name + ": removed field " + field);
    for (const field of next.required || [])
      if (!(schema.required || []).includes(field))
        breaking.push(name + ": field " + field + " became required");
    for (const field of Object.keys(next.properties || {}))
      if (!(schema.properties || {})[field])
        additive.push(name + ": added field " + field);
  }
  return { breaking, additive };
}

const before = {
  paths: { "/progress": { get: { responses: { "200": {}, "401": {} } } } },
  components: { schemas: { User: {
    required: ["id", "email"],
    properties: { id: {}, email: {}, bio: {} },
  } } },
};
const after = {
  paths: {
    "/progress": { get: { responses: { "200": {} } } },
    "/certificates": { post: { responses: { "201": {} } } },
  },
  components: { schemas: { User: {
    required: ["id", "email", "full_name"],
    properties: { id: {}, email: {}, full_name: {} },
  } } },
};

const report = diffContracts(before, after);
console.log("breaking changes:");
report.breaking.forEach((c) => console.log("  BREAKING " + c));
console.log("additive changes:");
report.additive.forEach((c) => console.log("  additive " + c));
console.log(report.breaking.length
  ? "verdict: new API version or deprecation period required"
  : "verdict: safe to ship in the same version");`,
          explanation: {
            ar: "مقارنة عقد مصغرة تصنّف حذف مسار أو رد أو حقل وجعل حقل إلزاميًا تغييرات كاسرة، وإضافة مسار أو حقل تغييرات إضافية، بحكم نهائي يصلح بوابة خط أنابيب.",
            en: "A miniature contract diff classifying removed paths, responses, or fields and newly required fields as breaking, and added paths or fields as additive, with a final verdict fit for a pipeline gate.",
          },
          expectedOutput: `breaking changes:
  BREAKING get /progress: removed response 401
  BREAKING User: removed field bio
  BREAKING User: field full_name became required
additive changes:
  additive added path /certificates
  additive User: added field full_name
verdict: new API version or deprecation period required`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الإهمال المعلن جسر بين الكسر والأمان",
            en: "Note: declared deprecation is the bridge between breaking and safe",
          },
          body: {
            ar: "حين لا بد من كسر، أعلن العنصر `deprecated: true` مع وصف يسمي البديل وتاريخ الحذف، وامنح العملاء فترة انتقال مراقبة الاستخدام، ثم احذف في إصدار جديد. الكسر المعلن المجدول صيانة مهنية؛ والكسر الصامت المفاجئ خيانة عقد.",
            en: "When a break is unavoidable, mark the element `deprecated: true` with a description naming the replacement and removal date, give clients a monitored transition period, then delete in a new version. A declared, scheduled break is professional maintenance; a silent surprise break is contract betrayal.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "أمثلة تُكتب مرة ولا تُتحقق أبدًا",
          en: "Examples written once and never verified",
        },
        body: {
          ar: "المثال الذي لا يمر بمدقق مخططات يتعفن مع أول تعديل عقد ويعلّم المستهلكين أخطاء بثقة. اجعل صدق الأمثلة خطوة `CI` إلزامية، وعامل فشلها كفشل اختبار: إصلاح المثال أو المخطط قبل الدمج، لا تجاوز الخطوة.",
          en: "An example never passed through a schema validator rots at the first contract amendment and confidently teaches consumers errors. Make example truthfulness a mandatory CI step and treat its failure like a test failure: fix the example or the schema before merge, never bypass the step.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "عقد حقيقي مخفي داخل إضافات `x-`",
          en: "Real contract hidden inside `x-` extensions",
        },
        body: {
          ar: "حد معدل أو صلاحية أو سلوك لا يعرفه إلا `x-` خاص بأداة واحدة عقد خفي لا تراه الأدوات العامة ولا المستهلكون الجدد. ما يحتاجه المستهلك يعلن بآليات المواصفة القياسية، والإضافات لبيانات فريق تشغيلية موثقة فقط.",
          en: "A rate limit, permission, or behavior known only to one tool's `x-` extension is hidden contract invisible to general tools and new consumers. What consumers need is declared with standard specification mechanisms; extensions are for documented team operational data only.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "أمثلة ووثائق تحمل أسرارًا وبيانات حقيقية",
          en: "Examples and docs carrying secrets and real data",
        },
        body: {
          ar: "مثال برمز وصول حقيقي أو بريد مستخدم فعلي أو مفتاح تجريبي صالح تسريب منشور في وثيقة تُنسخ وتُفهرس. أمثلة وهمية واضحة دائمًا، ومراجعة أمنية لأي مثال جديد، وتدوير فوري لأي سر ظهر في وثيقة ولو حذفته لاحقًا من النسخة الحالية.",
          en: "An example with a real access token, an actual user email, or a working test key is a published leak in a document that gets copied and indexed. Always obviously fictional examples, security review for any new example, and immediate rotation of any secret that appeared in a document even if later deleted from the current version.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "قواعد تدقيق لاتفاقيات عقد فريقك",
          en: "Lint rules for your team's contract conventions",
        },
        prompt: {
          ar: "اكتب ملف قواعد تدقيق على نمط `Spectral` يفرض: معرف عملية `camelCase`، وملخصًا ووسمًا لكل عملية، ورد `401` للعمليات المحمية، ومثالًا لكل جسم `JSON`، ومنع `nullable`، مع شدة مناسبة لكل قاعدة وتبريرها في تعليق.",
          en: "Write a Spectral-style lint ruleset enforcing: `camelCase` operation ids, a summary and tag per operation, a 401 response for protected operations, an example for every JSON body, and no `nullable`—with suitable severity per rule and a justifying comment.",
        },
        requirements: {
          ar: [
            "كل قاعدة لها وصف وهدف (`given`) وفحص (`then`) وشدة مدروسة.",
            "القواعد تعكس قرارات فريق معلنة لا ذوقًا فرديًا.",
            "خطة تفعيل تدريجية مذكورة: أي قاعدة أولًا ولماذا.",
          ],
          en: [
            "Every rule has a description, target (`given`), check (`then`), and considered severity.",
            "Rules reflect declared team decisions, not individual taste.",
            "A gradual enablement plan stated: which rule first and why.",
          ],
        },
        hint: {
          ar: "ابدأ بالقواعد التي تكشف أخطاء حقيقية وقعت في فريقك، لا بقائمة أمنيات كاملة؛ التدقيق النافع يولد من ألم حقيقي.",
          en: "Start with rules catching real mistakes your team has made, not a complete wishlist; useful linting is born from real pain.",
        },
        solution: {
          language: "yaml",
          code: `# .spectral.yaml - enable in this order: nullable, operationId,
# summary, 401, example. Fix violations between each enablement.
extends: ["spectral:oas"]
rules:
  # 3.1 nullability is a type array; legacy nullable is a silent bug.
  no-legacy-nullable:
    description: Use type arrays instead of nullable in 3.1.
    severity: error
    given: $..nullable
    then:
      function: undefined
  # Generated clients turn operationId into method names.
  operation-id-camel:
    description: operationId is unique camelCase.
    severity: error
    given: $.paths[*][*].operationId
    then:
      function: pattern
      functionOptions:
        match: "^[a-z][a-zA-Z0-9]*$"
  # Docs navigation and review both need a one-line summary.
  operation-summary:
    description: Every operation has a summary.
    severity: error
    given: $.paths[*][*]
    then:
      field: summary
      function: truthy
  # Protected operations must promise the auth failure shape.
  protected-401:
    description: Operations declare a 401 response.
    severity: warn
    given: $.paths[*][*].responses
    then:
      field: "401"
      function: truthy
  # Consumers copy examples first; every JSON body carries one.
  json-body-example:
    description: JSON request bodies carry an example.
    severity: warn
    given: $.paths[*][*].requestBody.content["application/json"]
    then:
      function: schema
      functionOptions:
        schema:
          anyOf:
            - required: [example]
            - required: [examples]`,
          explanation: {
            ar: "خمس قواعد مولودة من أخطاء حقيقية بشدة مدروسة وخطة تفعيل تدريجية، فتتحول اتفاقيات الفريق إلى بوابة آلية لا وثيقة منسية.",
            en: "Five rules born from real mistakes with considered severities and a gradual enablement plan, turning team conventions into an automated gate rather than a forgotten document.",
          },
        },
      },
      {
        title: {
          ar: "مدقق صدق أمثلة مصغر",
          en: "A miniature example-truthfulness checker",
        },
        prompt: {
          ar: "اكتب شيفرة `JavaScript` تستخرج أمثلة ردود عملية من كائن عقد مضمّن وتتحقق من كل مثال ضد مخطط بسيط (حقول إلزامية وقيم `enum` وأنواع أساسية)، وتطبع تقرير صدق يفشل عند أي مثال كاذب.",
          en: "Write JavaScript that extracts response examples from an embedded contract object, validates each against a simple schema (required fields, `enum` values, basic types), and prints a truthfulness report failing on any false example.",
        },
        requirements: {
          ar: [
            "استخراج أمثلة مسماة ومفردة من ردود العملية كلها.",
            "فحص الحقول الإلزامية والأنواع وقيم `enum` لكل مثال.",
            "تقرير يسمي العملية والرد والمثال المخالف وسبب المخالفة.",
          ],
          en: [
            "Extraction of named and single examples from all operation responses.",
            "Required-field, type, and `enum` checks per example.",
            "A report naming the operation, response, offending example, and violation reason.",
          ],
        },
        hint: {
          ar: "عامل المثال كبيانات اختبار: مخطط الموضع هو الحكم، والتقرير الجيد يرشد للإصلاح مباشرة دون بحث إضافي.",
          en: "Treat the example as test data: the position's schema is the judge, and a good report points straight at the fix with no further searching.",
        },
        solution: {
          language: "javascript",
          code: `// example-truth.js - validate embedded examples against their schema
const schema = {
  required: ["score_percent", "pass_threshold", "passed"],
  properties: {
    score_percent: { type: "number", minimum: 0, maximum: 100 },
    pass_threshold: { const: 60 },
    passed: { type: "boolean" },
    level: { enum: ["beginner", "intermediate", "advanced"] },
  },
};

const examples = {
  passed: { score_percent: 80, pass_threshold: 60, passed: true },
  failed: { score_percent: 45, pass_threshold: 60, passed: false },
  stale: { score_percent: 120, pass_threshold: 50, level: "expert" },
};

function checkExample(name, value) {
  const problems = [];
  for (const field of schema.required)
    if (!(field in value)) problems.push("missing required " + field);
  for (const [field, rule] of Object.entries(schema.properties)) {
    if (!(field in value)) continue;
    const v = value[field];
    if (rule.const !== undefined && v !== rule.const)
      problems.push(field + " must be const " + rule.const + ", got " + v);
    if (rule.enum && !rule.enum.includes(v))
      problems.push(field + " value " + v + " not in enum");
    if (rule.type === "number" && typeof v !== "number")
      problems.push(field + " must be a number");
    if (rule.minimum !== undefined && v < rule.minimum)
      problems.push(field + " below minimum " + rule.minimum);
    if (rule.maximum !== undefined && v > rule.maximum)
      problems.push(field + " above maximum " + rule.maximum);
    if (rule.type === "boolean" && typeof v !== "boolean")
      problems.push(field + " must be a boolean");
  }
  return problems;
}

let failures = 0;
for (const [name, value] of Object.entries(examples)) {
  const problems = checkExample(name, value);
  if (problems.length === 0) {
    console.log("example " + name + ": truthful");
  } else {
    failures += 1;
    console.log("example " + name + ": FALSE");
    problems.forEach((p) => console.log("  " + p));
  }
}
console.log(failures ? failures + " false example(s): fix before merge"
                     : "all examples truthful");

// Output:
// example passed: truthful
// example failed: truthful
// example stale: FALSE
//   missing required passed
//   score_percent above maximum 100
//   pass_threshold must be const 60, got 50
//   level value expert not in enum
// 1 false example(s): fix before merge`,
          explanation: {
            ar: "مدقق مصغر يكشف مثالًا متعفنًا بأربع مخالفات مسماة بدقة، وهو نموذج خطوة صدق الأمثلة في خط أنابيب حقيقي بمقياس أكبر.",
            en: "A miniature checker exposing a rotted example with four precisely named violations—a model of the example-truthfulness step in a real pipeline at larger scale.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الأمثلة أول ما ينسخه المستهلك؛ مثال صادق متحقق منه آليًا ضد مخططه أو لا مثال إطلاقًا.",
      "إضافات `x-` لبيانات فريق تشغيلية موثقة، لا لعقد حقيقي مخفي عن الأدوات والمستهلكين.",
      "التدقيق على نمط `Spectral` يحوّل اتفاقيات الفريق قواعد آلية تفشل طلب الدمج، ويُفعَّل تدريجيًا.",
      "مقارنة نسختَي العقد تصنّف الكاسر والإضافي قبل الدمج، والكسر المشروع يمر بإهمال معلن وإصدار جديد.",
      "خط تحقق متدرج في `CI` — بنية ومراجع، أسلوب، صدق أمثلة، كشف كسر، مطابقة تنفيذ — يجعل الصدق عادة آلية.",
    ],
    takeawaysEn: [
      "Examples are the first thing consumers copy; a truthful example automatically validated against its schema, or no example at all.",
      "`x-` extensions are for documented team operational data, not real contract hidden from tools and consumers.",
      "Spectral-style linting turns team conventions into automated rules failing pull requests, enabled gradually.",
      "Diffing contract versions classifies breaking versus additive before merge, and legitimate breaks pass through declared deprecation and a new version.",
      "A layered CI validation pipeline—structure and references, style, example truthfulness, break detection, implementation conformance—makes honesty an automated habit.",
    ],
    glossary: [
      {
        term: "Linting",
        definition: {
          ar: "تدقيق آلي للوثيقة بقواعد أسلوب واتفاقيات فريق تفشل طلب الدمج عند مخالفتها.",
          en: "Automated document checking with style and team-convention rules that fail the pull request on violation.",
        },
      },
      {
        term: "Extension (x-)",
        definition: {
          ar: "حقل مخصص يبدأ بـ`x-` تتجاهله الأدوات العامة وتحمله أدوات الفريق لبيانات تشغيلية موثقة.",
          en: "A custom field starting with `x-`, ignored by general tools and carried for team tooling operational data.",
        },
      },
      {
        term: "Breaking Change",
        definition: {
          ar: "تعديل عقد يكسر عملاء قائمين كحذف حقل رد أو تضييق قيد، يستلزم إصدارًا جديدًا أو إهمالًا معلنًا.",
          en: "A contract amendment breaking existing clients, such as deleting a response field or narrowing a constraint, requiring a new version or declared deprecation.",
        },
      },
      {
        term: "Named Examples",
        definition: {
          ar: "أمثلة متعددة مسماة في قاموس `examples` لكل منها ملخص وقيمة، لحالات مشروعة متعددة.",
          en: "Multiple named examples in an `examples` map, each with summary and value, for multiple legitimate cases.",
        },
      },
      {
        term: "Deprecation",
        definition: {
          ar: "إعلان عنصر مهملًا بـ`deprecated: true` مع بديل وتاريخ حذف، جسرًا آمنًا قبل كسر مشروع.",
          en: "Marking an element `deprecated: true` with a replacement and removal date, a safe bridge before a legitimate break.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// example-checker.js - examples vs schema, plus mini contract lint
// Run: node example-checker.js
const contract = {
  paths: {
    "/exams/{module_id}/submit": {
      post: {
        operationId: "submitModuleExam",
        summary: "Submit answers for server-side grading",
        tags: ["Exams"],
        responses: {
          "200": {
            description: "Graded result",
            content: {
              "application/json": {
                schema: {
                  required: ["score_percent", "pass_threshold", "passed"],
                  properties: {
                    score_percent: { type: "number", minimum: 0, maximum: 100 },
                    pass_threshold: { const: 60 },
                    passed: { type: "boolean" },
                  },
                },
                examples: {
                  passed: { value: { score_percent: 80, pass_threshold: 60, passed: true } },
                  stale: { value: { score_percent: 140, pass_threshold: 50 } },
                },
              },
            },
          },
        },
      },
    },
    "/legacy/report": {
      get: {
        operationId: "Legacy_Report",
        responses: { "200": { description: "Report" } },
      },
    },
  },
};

function checkValue(schema, value, where, problems) {
  for (const field of schema.required || [])
    if (!(field in value)) problems.push(where + ": missing required " + field);
  for (const [field, rule] of Object.entries(schema.properties || {})) {
    if (!(field in value)) continue;
    const v = value[field];
    if (rule.const !== undefined && v !== rule.const)
      problems.push(where + ": " + field + " must be " + rule.const + ", got " + v);
    if (rule.type === "number" && typeof v !== "number")
      problems.push(where + ": " + field + " must be a number");
    if (rule.maximum !== undefined && v > rule.maximum)
      problems.push(where + ": " + field + " above maximum " + rule.maximum);
    if (rule.type === "boolean" && typeof v !== "boolean")
      problems.push(where + ": " + field + " must be a boolean");
  }
}

const problems = [];
for (const [path, item] of Object.entries(contract.paths)) {
  for (const [method, op] of Object.entries(item)) {
    const where = method.toUpperCase() + " " + path;
    if (!/^[a-z][a-zA-Z0-9]*$/.test(op.operationId || ""))
      problems.push(where + ": operationId must be camelCase");
    if (!op.summary) problems.push(where + ": missing summary");
    if (!op.tags || op.tags.length === 0) problems.push(where + ": missing tags");
    for (const [code, res] of Object.entries(op.responses || {})) {
      const media = (res.content || {})["application/json"];
      if (!media || !media.schema) continue;
      const named = media.examples || {};
      for (const [name, example] of Object.entries(named))
        checkValue(media.schema, example.value,
          where + " " + code + " example " + name, problems);
      if (media.example)
        checkValue(media.schema, media.example, where + " " + code + " example", problems);
    }
  }
}

if (problems.length) {
  console.log("contract honesty problems:");
  problems.forEach((p) => console.log("  " + p));
} else {
  console.log("contract is honest: examples match schemas, style rules pass");
}

// Output:
// contract honesty problems:
//   POST /exams/{module_id}/submit 200 example stale: missing required passed
//   POST /exams/{module_id}/submit 200 example stale: score_percent must be 60, got 50
//   POST /exams/{module_id}/submit 200 example stale: score_percent above maximum 100
//   GET /legacy/report: operationId must be camelCase
//   GET /legacy/report: missing summary
//   GET /legacy/report: missing tags`,
    quiz: [
      {
        questionAr:
          "عدّل فريق مخطط رد فحذف حقلًا، وبقي المثال القديم يحمله، ونسخه مستهلك جديد فانهار عميله. أين كان يجب أن يُكشف الخلل؟",
        questionEn:
          "A team amended a response schema deleting a field, the old example still carried it, and a new consumer copied it and their client broke. Where should the flaw have been caught?",
        optionsAr: [
          "عند المستهلك؛ عليه ألا يثق بالأمثلة أبدًا",
          "في مراجعة بشرية لاحقة بعد شكوى المستهلك",
          "في خطوة صدق أمثلة آلية في `CI` تدقق كل مثال ضد مخطط موضعه وتفشل طلب الدمج المعدِّل للمخطط",
          "في وثائق يدوية منفصلة تُحدَّث كل ربع سنة",
        ],
        optionsEn: [
          "At the consumer; they should never trust examples",
          "In later human review after the consumer complains",
          "In an automated example-truthfulness CI step validating every example against its position's schema and failing the schema-amending pull request",
          "In separate hand-written docs updated quarterly",
        ],
        answer: 2,
        explanationAr:
          "المثال الكاذب خطأ عقد لا خطأ مستهلك؛ التحقق الآلي عند تعديل المخطط هو الحاجز الرخيص قبل أن يصل الكذب إلى أحد.",
        explanationEn:
          "A false example is a contract error, not a consumer error; automated validation at schema-amendment time is the cheap barrier before the lie reaches anyone.",
      },
      {
        questionAr:
          "فريق يخفي حد معدل واجهته في إضافة `x-rate-limit` فقط، ولا يعلن رد `429` ولا ترويساته. ما الحكم؟",
        questionEn:
          "A team hides its API rate limit in an `x-rate-limit` extension only, declaring neither a 429 response nor its headers. What is the verdict?",
        optionsAr: [
          "مقبول؛ الإضافات مصممة لهذا الغرض تمامًا",
          "مقبول ما دامت أداة الفريق تقرأ الإضافة",
          "الحل إعادة تسمية الإضافة إلى `x-limit` أوضح",
          "عقد خفي مرفوض: ما يحتاجه المستهلك يعلن بآليات قياسية (`429` وترويسات `Retry-After`)، والإضافة توثيق مساعد فقط",
        ],
        optionsEn: [
          "Acceptable; extensions are designed exactly for this",
          "Acceptable as long as the team's tool reads the extension",
          "Rename the extension to a clearer `x-limit`",
          "Rejected hidden contract: what consumers need is declared with standard mechanisms (429 and `Retry-After` headers); the extension is supporting documentation only",
        ],
        answer: 3,
        explanationAr:
          "الأدوات العامة والمستهلكون الجدد لا يرون الإضافات؛ سلوك يعتمد عليه العميل يجب أن يكون عقدًا قياسيًا مرئيًا للجميع.",
        explanationEn:
          "General tools and new consumers do not see extensions; behavior clients depend on must be standard contract visible to everyone.",
      },
      {
        questionAr:
          "طلب دمج يحذف حقل `bio` من رد `User` ويضيف عملية جديدة، ووصفه «تحسينات بسيطة». كيف يصنّف ويعالج؟",
        questionEn:
          "A pull request deletes the `bio` field from the `User` response and adds a new operation, described as 'small improvements'. How is it classified and handled?",
        optionsAr: [
          "حذف حقل الرد كاسر لعملاء يقرؤونه، وإضافة العملية إضافية آمنة؛ الكسر يستلزم إهمالًا معلنًا أو إصدارًا جديدًا ولا يمر بوصف بريء",
          "كلاهما إضافي آمن ما دام الخادم يعمل",
          "كلاهما كاسر ويجب رفض إضافة العملية أيضًا",
          "التصنيف يتوقف على حجم طلب الدمج لا على طبيعة التغيير",
        ],
        optionsEn: [
          "Deleting a response field is breaking for clients reading it; adding the operation is safely additive; the break needs declared deprecation or a new version and does not pass under an innocent description",
          "Both are safely additive as long as the server works",
          "Both are breaking and the operation addition must also be rejected",
          "Classification depends on pull-request size, not change nature",
        ],
        answer: 0,
        explanationAr:
          "مقارنة العقد تصنّف بطبيعة التغيير لا بوصف كاتبه؛ خلط كاسر بإضافي في طلب واحد أسلوب تسلل كلاسيكي تصطاده المقارنة الآلية.",
        explanationEn:
          "Contract diffing classifies by change nature, not author description; mixing a break with an additive change in one request is a classic smuggling pattern automated diffing catches.",
      },
      {
        questionAr:
          "فعّل فريق خمسين قاعدة تدقيق دفعة واحدة فظهرت مئات المخالفات، فعطّل الفريق الأداة بعد أسبوع. ما الدرس؟",
        questionEn:
          "A team enabled fifty lint rules at once, hundreds of violations appeared, and the team disabled the tool after a week. What is the lesson?",
        optionsAr: [
          "التدقيق فكرة فاشلة ويجب الاكتفاء بالمراجعة البشرية",
          "التفعيل التدريجي قاعدة قاعدة مع إصلاح مخالفاتها يبني عادة متنامية؛ جدار الأخطاء الواحد يقتل الأداة والاتفاقيات معًا",
          "الحل قواعد أكثر حتى لا يبقى خطأ واحد",
          "المشكلة في شدة القواعد فقط ويكفي جعلها كلها تحذيرات",
        ],
        optionsEn: [
          "Linting is a failed idea; human review alone suffices",
          "Gradual enablement rule by rule, fixing violations between, builds a growing habit; a single wall of errors kills both the tool and the conventions",
          "Add even more rules so no error remains",
          "Only rule severity is the problem; making everything warnings suffices",
        ],
        answer: 1,
        explanationAr:
          "أداة التدقيق منتج تبنّي قبل أن تكون تقنية؛ التدرج يحولها من عبء مفاجئ إلى حارس اتفاقيات يثق به الفريق.",
        explanationEn:
          "A lint tool is an adoption product before a technology; gradual rollout turns it from sudden burden into a conventions guardian the team trusts.",
      },
    ],
  },
  {
    slug: "openapi-codegen-contract-testing-mocking",
    titleAr: "توليد الشيفرة واختبار العقد والخوادم الوهمية: العقد يعمل",
    titleEn:
      "Code generation, contract testing, and mocking: the contract at work",
    summaryAr:
      "تحويل العقد إلى أصول عاملة: توليد أنواع `TypeScript` وعملاء وخوادم هيكلية من الوثيقة كما تفعل أكاديمية سند بأنواع واجهتها المولّدة من عقدها، وخوادم وهمية (`Mock Servers`) تتيح عمل الواجهة قبل الخادم، واختبارات عقد تتحقق أن التنفيذ يطابق الإعلان، وعقود يقودها المستهلك (`Consumer-Driven Contracts`) حين تتعدد الفرق، وبوابات `CI` تجعل أي انحراف بين العقد والشيفرة فشلًا مرئيًا قبل النشر.",
    summaryEn:
      "Turning the contract into working assets: generating TypeScript types, clients, and server stubs from the document—as Sanad Academy does with its frontend types generated from its contract—mock servers enabling frontend work before the backend, contract tests verifying the implementation matches the declaration, consumer-driven contracts when teams multiply, and CI gates making any drift between contract and code a visible failure before release.",
    duration: "125 دقيقة",
    source: "https://www.openapis.org/",
    prerequisitesAr: [
      "دروس هذه الوحدة كلها: هيكل الوثيقة والمخططات والمعاملات والردود والأمن والأمثلة والتدقيق وكشف الكسر.",
      "أساسيات `TypeScript` وخبرة واجهة أمامية أو باك إند سابقة في المسار الموجّه (`Next.js` أو `Node.js` أو `Django`).",
      "معرفة عملية بـ`CI` والاختبارات الآلية من دورات سابقة.",
    ],
    prerequisitesEn: [
      "All lessons in this unit: document structure, schemas, parameters, responses, security, examples, linting, and break detection.",
      "TypeScript basics and prior frontend or backend experience in the guided path (Next.js, Node.js, or Django).",
      "Working knowledge of CI and automated tests from earlier courses.",
    ],
    objectivesAr: [
      "توليد أنواع وعملاء من العقد ودمج التوليد في خط الأنابيب بحيث لا تُحرَّر الأنواع المولّدة يدويًا أبدًا.",
      "تشغيل خادم وهمي من العقد بأمثلة صادقة لتطوير الواجهة واختبارها قبل وجود الخادم الحقيقي.",
      "كتابة اختبارات عقد تتحقق أن ردود الخادم الحية تطابق مخططات ورموز وترويسات الإعلان.",
      "التمييز بين اختبار عقد من جهة المزوّد وعقود يقودها المستهلك ومتى يصلح كل منهما.",
      "بناء بوابة `CI` كاملة: توليد ومقارنة انحراف وتدقيق وكشف كسر واختبارات عقد قبل الدمج.",
    ],
    objectivesEn: [
      "Generate types and clients from the contract and wire generation into the pipeline so generated types are never hand-edited.",
      "Run a mock server from the contract with truthful examples to develop and test the frontend before the real server exists.",
      "Write contract tests verifying live server responses match the declared schemas, codes, and headers.",
      "Distinguish provider-side contract testing from consumer-driven contracts and when each fits.",
      "Build a complete CI gate: generation with drift comparison, linting, break detection, and contract tests before merge.",
    ],
    explanationAr: [
      "العقد المكتوب جيدًا أصل يولّد أصولًا: **أنواع `TypeScript`** للواجهة الأمامية كما في أكاديمية سند حيث تُولَّد أنواع الواجهة من `docs/api-contract/openapi.yaml` فتصبح إعادة تسمية حقل في العقد خطأ ترجمة في كل شاشة تستخدمه بدل مفاجأة تشغيل، و**عملاء** (`Clients/SDKs`) بلغات المستهلكين يخفون التسلسل والمصادقة ومعالجة الأخطاء الموحدة، و**هياكل خادم** (`Server Stubs`) واجهات دوال بمخططات متحقق منها يملأ المطوّر منطقها. قيمة التوليد ليست توفير الكتابة بل إلغاء فئة كاملة من أخطاء عدم التطابق اليدوي؛ وشرطها أن يكون العقد دقيقًا (مخططات مقيدة وأسماء نظيفة ومعرفات عمليات مستقرة) لأن المولّد يضخّم جودة العقد أو رداءته بلا رحمة.",
      "**الخادم الوهمي** (`Mock Server`) يقرأ العقد ويعيد ردودًا من أمثلته أو مولّدة من مخططاته، فيبدأ فريق الواجهة بناء الشاشات واختبار حالات النجاح والخطأ والفراغ قبل أن يوجد خادم حقيقي، ويجرّب المستهلك الخارجي التكامل دون مفاتيح إنتاج. صدق الوهمي من صدق أمثلة العقد ومخططاته؛ لهذا ربطنا الأمثلة بالتحقق الآلي في الدرس السابق. حدوده واضحة: لا منطق أعمال ولا حالة متراكمة ولا صلاحيات حقيقية، فهو أداة تطوير وتكامل مبكر لا بديل اختبار ضد خادم حقيقي قبل الإطلاق.",
      "**اختبارات العقد** تغلق الحلقة من جهة التنفيذ: طلبات حقيقية إلى خادم اختبار تُقارن ردودها بالمخططات والرموز والترويسات المعلنة، فأي انحراف — حقل محذوف، رمز غير معلن، شكل خطأ مختلف — فشل اختبار قبل النشر لا شكوى مستهلك بعده. وحين تتعدد فرق المستهلكين يظهر نمط **العقود التي يقودها المستهلك** (`Consumer-Driven Contracts`): كل مستهلك ينشر توقعاته من المزوّد (طلبات وردود دنيا يحتاجها فعلًا)، ويتحقق المزوّد في خط أنابيبه أن تغييره لا يكسر أي توقع منشور قبل النشر. النمطان متكاملان: اختبار المزوّد ضد عقده المعلن، وتوقعات المستهلكين ضد ما يعتمدون عليه فعلًا.",
      "وأخيرًا بوابة `CI` التي تجمع وحدة كاملة في عادة واحدة: عند كل طلب دمج يمس العقد أو التنفيذ — تحقق بنية ومراجع وتدقيق أسلوب وصدق أمثلة، وكشف تغيير كاسر مقابل المنشور، وإعادة توليد الأنواع والعملاء ومقارنة الناتج بالمودع في المستودع لكشف انحراف يدوي، واختبارات عقد ضد خادم اختبار. فشل أي طبقة يمنع الدمج برسالة ترشد للإصلاح. بهذا يصبح العقد مصدر حقيقة حيًّا لا وثيقة تاريخية: كل تغيير فيه مرئي الأثر في الأنواع والعملاء والاختبارات قبل أن يصل مستهلكًا واحدًا.",
    ],
    explanationEn: [
      "A well-written contract is an asset that generates assets: **TypeScript types** for the frontend—as in Sanad Academy, where frontend types are generated from `docs/api-contract/openapi.yaml`, so renaming a field in the contract becomes a compile error in every screen using it instead of a runtime surprise—**clients/SDKs** in consumers' languages hiding serialization, authentication, and unified error handling, and **server stubs**, function interfaces with validated schemas whose logic developers fill in. Generation's value is not saving typing but eliminating a whole class of manual mismatch errors; its condition is a precise contract (constrained schemas, clean names, stable operation ids), because the generator ruthlessly amplifies the contract's quality or its poorness.",
      "A **mock server** reads the contract and returns responses from its examples or generated from its schemas, so the frontend team starts building screens and testing success, error, and empty states before a real server exists, and external consumers trial integration without production keys. The mock's honesty comes from the contract's examples and schemas; hence we bound examples to automated validation in the previous lesson. Its limits are clear: no business logic, no accumulated state, no real permissions—it is a development and early-integration tool, not a substitute for testing against a real server before launch.",
      "**Contract tests** close the loop from the implementation side: real requests to a test server whose responses are compared against declared schemas, codes, and headers, so any drift—a deleted field, an undeclared code, a different error shape—is a test failure before release, not a consumer complaint after. When consumer teams multiply, the **consumer-driven contracts** pattern appears: each consumer publishes its expectations of the provider (the minimal requests and responses it actually needs), and the provider verifies in its pipeline that its change breaks no published expectation before release. The patterns complement each other: the provider tested against its declared contract, and consumers' expectations against what they actually depend on.",
      "Finally, the CI gate assembling a whole unit into one habit: on every pull request touching contract or implementation—structure/reference validation, style linting, example truthfulness, breaking-change detection against the published contract, regenerating types and clients and diffing the output against what is committed to catch manual drift, and contract tests against a test server. Any layer failing blocks merge with a message guiding the fix. The contract thus becomes a living source of truth, not a historical document: every change to it has visible impact on types, clients, and tests before reaching a single consumer.",
    ],
    sections: [
      {
        title: {
          ar: "توليد الأنواع والعملاء: العقد يصبح شيفرة",
          en: "Generating types and clients: the contract becomes code",
        },
        paragraphs: {
          ar: [
            "أبسط توليد وأعلاه عائدًا أنواع `TypeScript` من المخططات: مخطط `CourseProgress` يصبح واجهة بأنواع دقيقة (`enum` اتحاد حرفي، وحقل قابل للعدم `string | null`، وحقل اختياري بعلامة استفهام)، وعمليات الوثيقة تصبح دوال عميل مكتوبة الأنواع بمدخلاتها وردودها وأخطائها. في أكاديمية سند هذا هو النمط المعتمد: العقد في `docs/api-contract` وأنواع الواجهة مولّدة منه، فتغيير العقد يعيد توليد الأنواع ويكشف كل موضع استخدام متأثر عند الترجمة. قاعدة ذهبية: الملف المولّد لا يُحرَّر يدويًا أبدًا؛ إصلاحه يكون في العقد ثم إعادة التوليد، وإلا انحرف المولّد عن مصدره بصمت.",
            "جودة المولّد من جودة العقد: معرفات عمليات مستقرة `camelCase` تصبح أسماء دوال نظيفة، وأسماء مكونات وصفية تصبح أسماء أنواع مفهومة، واتحاد مميَّز بـ`discriminator` يصبح اتحادًا مميَّزًا في `TypeScript` يضيّقه المترجم بأمان، ومخططات مقيدة تصبح أنواعًا أضيق تمنع قيمًا عبثية عند الترجمة. عقد رديء يولّد عميلًا رديئًا بأسماء مشوّهة وأنواع `any` واسعة؛ فلا تلُم المولّد قبل مراجعة مدخله. وثبّت إصدار أداة التوليد وإعداداتها في المستودع حتى يكون الناتج حتميًا قابلًا للمقارنة في `CI`.",
          ],
          en: [
            "The simplest, highest-yield generation is TypeScript types from schemas: a `CourseProgress` schema becomes an interface with precise types (enum as literal union, nullable field as `string | null`, optional field with a question mark), and document operations become typed client functions with their inputs, responses, and errors. In Sanad Academy this is the adopted pattern: the contract lives in `docs/api-contract` and frontend types are generated from it, so amending the contract regenerates types and exposes every affected usage at compile time. The golden rule: a generated file is never hand-edited; its fix happens in the contract followed by regeneration, or the generated output silently drifts from its source.",
            "Generator quality follows contract quality: stable `camelCase` operation ids become clean function names, descriptive component names become understandable type names, a discriminator union becomes a TypeScript discriminated union the compiler narrows safely, and constrained schemas become narrower types preventing nonsense values at compile time. A poor contract generates a poor client with mangled names and wide `any` types; do not blame the generator before reviewing its input. And pin the generator version and settings in the repository so output is deterministic and diffable in CI.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `// mini-codegen.js - generate TypeScript types from contract schemas
function tsType(schema, schemas) {
  if (schema.$ref) return schema.$ref.split("/").pop();
  if (schema.const !== undefined) return JSON.stringify(schema.const);
  if (schema.enum) return schema.enum.map((v) => JSON.stringify(v)).join(" | ");
  if (Array.isArray(schema.type))
    return schema.type.map((t) => tsType({ type: t }, schemas)).join(" | ");
  switch (schema.type) {
    case "string": return "string";
    case "integer":
    case "number": return "number";
    case "boolean": return "boolean";
    case "null": return "null";
    case "array": return tsType(schema.items, schemas) + "[]";
    case "object": return "Record<string, unknown>";
    default: return "unknown";
  }
}

function generateInterface(name, schema, schemas) {
  const required = new Set(schema.required || []);
  const lines = ["export interface " + name + " {"];
  for (const [field, fieldSchema] of Object.entries(schema.properties || {})) {
    const optional = required.has(field) ? "" : "?";
    lines.push("  " + field + optional + ": " + tsType(fieldSchema, schemas) + ";");
  }
  lines.push("}");
  return lines.join("\\n");
}

const schemas = {
  CourseProgress: {
    type: "object",
    required: ["course_slug", "completed_lessons", "total_lessons", "status"],
    properties: {
      course_slug: { type: "string" },
      completed_lessons: { type: "integer" },
      total_lessons: { type: "integer" },
      status: { enum: ["not_started", "in_progress", "completed"] },
      certificate_code: { type: ["string", "null"] },
      last_lesson_slug: { type: "string" },
    },
  },
  ExamResult: {
    type: "object",
    required: ["score_percent", "pass_threshold", "passed"],
    properties: {
      score_percent: { type: "number" },
      pass_threshold: { const: 60 },
      passed: { type: "boolean" },
    },
  },
};

for (const [name, schema] of Object.entries(schemas))
  console.log(generateInterface(name, schema, schemas) + "\\n");`,
          explanation: {
            ar: "مولّد أنواع مصغر يترجم `enum` اتحادًا حرفيًا و`const` نوعًا حرفيًا ومصفوفة الأنواع اتحادًا مع `null` والاختيارية علامة استفهام — جوهر ما تفعله أدوات توليد الأنواع الحقيقية من عقدك.",
            en: "A miniature type generator translating `enum` to a literal union, `const` to a literal type, type arrays to a union with `null`, and optionality to a question mark—the essence of what real type-generation tools do with your contract.",
          },
          expectedOutput: `export interface CourseProgress {
  course_slug: string;
  completed_lessons: number;
  total_lessons: number;
  status: "not_started" | "in_progress" | "completed";
  certificate_code?: string | null;
  last_lesson_slug?: string;
}

export interface ExamResult {
  score_percent: number;
  pass_threshold: 60;
  passed: boolean;
}`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تحرّر المولّد يدويًا أبدًا",
            en: "Warning: never hand-edit generated output",
          },
          body: {
            ar: "تعديل ملف أنواع مولّد يدويًا لإصلاح سريع يخلق مصدرَي حقيقة يتباعدان عند أول إعادة توليد، ويضيع الإصلاح أو ينكسر العقد بصمت. الإصلاح دائمًا في العقد ثم إعادة توليد، وبوابة `CI` تقارن الناتج المعاد توليده بالمودع فتصطاد أي تحرير يدوي فورًا.",
            en: "Hand-editing a generated types file for a quick fix creates two sources of truth diverging at the first regeneration, losing the fix or silently breaking the contract. The fix is always in the contract followed by regeneration, and a CI gate diffing regenerated output against the committed file catches any hand edit immediately.",
          },
        },
      },
      {
        title: {
          ar: "خوادم وهمية واختبارات عقد: قبل الخادم وبعده",
          en: "Mock servers and contract tests: before the server and after it",
        },
        paragraphs: {
          ar: [
            "شغّل خادمًا وهميًا من العقد في بيئة تطوير الواجهة: يرد على العمليات بأمثلتها المعلنة أو قيم مولّدة من مخططاتها، ويحاكي أخطاء معلنة عند طلبها، فيبني فريق الواجهة الشاشات وحالات التحميل والفراغ والخطأ دون انتظار الخادم، وتكتشف فرق المستهلكين سوء فهم العقد مبكرًا حين إصلاحه رخيص. أبقِ أمثلة العقد واقعية متنوعة حتى لا يبني الفريق على بيانات مثالية تنهار أمام بيانات حقيقية أطول وأقذر. والوهمي لا يغني عن اختبار ضد خادم حقيقي: لا حالة ولا صلاحيات ولا منطق أعمال فيه.",
            "حين يوجد الخادم، اختبارات العقد تتحقق أن ردوده الحية تطابق الإعلان: لكل عملية طلبات ناجحة وخاطئة تقارن الرمز وشكل الجسم بمخططه والترويسات المعلنة وشكل الخطأ الموحد. شغّلها في خط أنابيب الخادم ضد بيئة اختبار ببيانات مضبوطة، واجعل فشلها مانع دمج. الفرق بينها وبين اختبارات الوحدة أن حكمها العقد المنشور لا توقعات كاتب الاختبار؛ فهي تحرس الوعد للمستهلكين تحديدًا، وتكشف انحراف تنفيذ أو عقد أيهما تغيّر دون الآخر.",
          ],
          en: [
            "Run a mock server from the contract in the frontend development environment: it answers operations with their declared examples or schema-generated values and simulates declared errors on request, so the frontend team builds screens and loading, empty, and error states without waiting for the backend, and consumer teams discover contract misunderstandings early while fixing them is cheap. Keep contract examples realistic and varied so the team does not build on ideal data collapsing before longer, dirtier real data. And the mock never substitutes for testing against a real server: it has no state, permissions, or business logic.",
            "Once the server exists, contract tests verify its live responses match the declaration: for each operation, success and error requests comparing status code, body shape against its schema, declared headers, and the unified error shape. Run them in the server pipeline against a test environment with controlled data, and make failure block merge. Their difference from unit tests is that their judge is the published contract, not the test author's expectations; they guard the promise to consumers specifically, exposing drift whether implementation or contract changed without the other.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `// mock-and-contract.js - mock responses from examples + contract checks
const contract = {
  "/progress": {
    get: {
      operationId: "listAllProgress",
      responses: {
        "200": {
          schema: {
            type: "array",
            items: {
              required: ["course_slug", "completed_lessons", "status"],
              properties: {
                course_slug: { type: "string" },
                completed_lessons: { type: "integer", minimum: 0 },
                status: { enum: ["not_started", "in_progress", "completed"] },
              },
            },
          },
          example: [
            { course_slug: "django", completed_lessons: 12, status: "in_progress" },
            { course_slug: "html", completed_lessons: 20, status: "completed" },
          ],
        },
        "401": {
          schema: {
            required: ["code", "message"],
            properties: { code: { type: "string" }, message: { type: "string" } },
          },
          example: { code: "UNAUTHORIZED", message: "Authentication required." },
        },
      },
    },
  },
};

function mockRespond(path, method, scenario) {
  const op = contract[path][method];
  const code = scenario === "unauthorized" ? "401" : "200";
  return { status: Number(code), body: op.responses[code].example };
}

function checkAgainstSchema(schema, value, where, problems) {
  if (schema.type === "array") {
    if (!Array.isArray(value)) { problems.push(where + ": expected array"); return; }
    value.forEach((item, i) =>
      checkAgainstSchema(schema.items, item, where + "[" + i + "]", problems));
    return;
  }
  for (const field of schema.required || [])
    if (!(field in value)) problems.push(where + ": missing " + field);
  for (const [field, rule] of Object.entries(schema.properties || {})) {
    if (!(field in value)) continue;
    const v = value[field];
    if (rule.enum && !rule.enum.includes(v))
      problems.push(where + "." + field + ": " + v + " not in enum");
    if (rule.type === "integer" && !Number.isInteger(v))
      problems.push(where + "." + field + ": must be integer");
    if (rule.minimum !== undefined && v < rule.minimum)
      problems.push(where + "." + field + ": below minimum");
    if (rule.type === "string" && typeof v !== "string")
      problems.push(where + "." + field + ": must be string");
  }
}

// 1) Frontend develops against the mock before any real server exists.
console.log("mock GET /progress ->", JSON.stringify(mockRespond("/progress", "get", "ok").body));
console.log("mock unauthorized  ->", JSON.stringify(mockRespond("/progress", "get", "unauthorized").body));

// 2) Later, contract tests judge live responses by the same schemas.
const liveResponse = {
  status: 200,
  body: [{ course_slug: "django", completed_lessons: -3, status: "done" }],
};
const problems = [];
const declared = contract["/progress"].get.responses[String(liveResponse.status)];
if (!declared) problems.push("undeclared status " + liveResponse.status);
else checkAgainstSchema(declared.schema, liveResponse.body, "$", problems);
console.log(problems.length
  ? "contract test FAILED:\\n  " + problems.join("\\n  ")
  : "contract test passed");`,
          explanation: {
            ar: "خادم وهمي يرد بأمثلة العقد لتطوير الواجهة مبكرًا، ثم اختبار عقد يحاكم ردًا حيًا بالمخطط نفسه فيكشف قيمة سالبة وحالة غير معدودة قبل النشر.",
            en: "A mock server answering with contract examples for early frontend development, then a contract test judging a live response by the same schema, exposing a negative value and an unenumerated status before release.",
          },
          expectedOutput: `mock GET /progress -> [{"course_slug":"django","completed_lessons":12,"status":"in_progress"},{"course_slug":"html","completed_lessons":20,"status":"completed"}]
mock unauthorized  -> {"code":"UNAUTHORIZED","message":"Authentication required."}
contract test FAILED:
  $[0].completed_lessons: below minimum
  $[0].status: done not in enum`,
        },
        table: {
          title: {
            ar: "أدوات العقد العاملة: متى تستخدم كلًا منها",
            en: "Working contract tools: when to use each",
          },
          headers: {
            ar: ["الأداة", "تخدم", "حدودها"],
            en: ["Tool", "Serves", "Its limits"],
          },
          rows: [
            {
              cellsAr: [
                "توليد أنواع وعملاء",
                "إلغاء أخطاء عدم تطابق يدوي بين الطرفين",
                "جودته من جودة العقد؛ لا يُحرَّر ناتجه يدويًا",
              ],
              cellsEn: [
                "Type and client generation",
                "Eliminating manual mismatch errors between sides",
                "Quality follows the contract; output never hand-edited",
              ],
            },
            {
              cellsAr: [
                "خادم وهمي",
                "تطوير واجهة وتكامل مبكر قبل الخادم الحقيقي",
                "لا حالة ولا صلاحيات ولا منطق أعمال",
              ],
              cellsEn: [
                "Mock server",
                "Frontend development and early integration before the real server",
                "No state, permissions, or business logic",
              ],
            },
            {
              cellsAr: [
                "اختبارات عقد المزوّد",
                "ضمان مطابقة التنفيذ للإعلان المنشور",
                "تحرس الشكل والرموز لا صحة منطق الأعمال",
              ],
              cellsEn: [
                "Provider contract tests",
                "Guaranteeing implementation matches the published declaration",
                "Guards shape and codes, not business-logic correctness",
              ],
            },
            {
              cellsAr: [
                "عقود يقودها المستهلك",
                "حماية توقعات مستهلكين متعددين قبل نشر المزوّد",
                "عبء تنسيق ونشر توقعات يحتاج انضباط فرق",
              ],
              cellsEn: [
                "Consumer-driven contracts",
                "Protecting multiple consumers' expectations before provider release",
                "Coordination and expectation-publishing overhead needing team discipline",
              ],
            },
            {
              cellsAr: [
                "بوابة `CI` مجمعة",
                "كشف أي انحراف عقد/شيفرة قبل الدمج",
                "بطء خط أنابيب يجب موازنته بتوازي الطبقات",
              ],
              cellsEn: [
                "Assembled CI gate",
                "Catching any contract/code drift before merge",
                "Pipeline slowness to balance with layer parallelism",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الوهمي الصادق يبني واجهة تصمد",
            en: "Tip: an honest mock builds a frontend that survives",
          },
          body: {
            ar: "أمثلة مثالية قصيرة نظيفة في الوهمي تبني شاشات تنهار أمام أسماء طويلة وقوائم فارغة وأخطاء حقيقية. ضع في أمثلة العقد حالات حدية واقعية: قائمة فارغة، ونص طويل، وخطأ تحقق مفصل؛ فيختبر فريق الواجهة الصعب مبكرًا لا عند الإطلاق.",
            en: "Ideal short clean mock examples build screens collapsing before long names, empty lists, and real errors. Put realistic edge cases in contract examples: an empty list, long text, a detailed validation error; the frontend team then tests the hard parts early, not at launch.",
          },
        },
      },
      {
        title: {
          ar: "عقود يقودها المستهلك وبوابة `CI` كاملة",
          en: "Consumer-driven contracts and a complete CI gate",
        },
        paragraphs: {
          ar: [
            "حين تتعدد فرق المستهلكين وتستقل إصداراتهم، لا يكفي أن يطابق المزوّد عقده المعلن؛ يجب ألا يكسر ما يعتمد عليه كل مستهلك فعلًا. في نمط العقود التي يقودها المستهلك ينشر كل مستهلك توقعاته الدنيا (عملية وطلب ورد يحتاجه بشكل محدد) في مستودع توقعات مشترك، ويشغّل المزوّد التحقق منها في خط أنابيبه قبل أي نشر، فإذا كسر تغييره توقع مستهلك فشل النشر برسالة تسمي المستهلك والتوقع. النمط قوي لكنه عبء تنسيق حقيقي؛ لا تعتمده لفريق واحد أو مستهلكين قلائل يغنيهم عقد معلن واختبارات مزوّد، واعتمده حين يصبح كسر مستهلك مجهول خطرًا متكررًا.",
            "بوابة `CI` الكاملة تجمع طبقات الوحدة في ترتيب سريع فأبطأ: تحقق بنية ومراجع وتدقيق أسلوب وصدق أمثلة في ثوانٍ، وكشف تغيير كاسر مقابل العقد المنشور، وإعادة توليد أنواع وعملاء ومقارنة الناتج بالمودع، واختبارات عقد ضد خادم اختبار أخيرًا لأنها الأبطأ. كل طبقة رسالة فشلها ترشد للإصلاح ومكانها. بهذه البوابة يصبح تعديل العقد أو التنفيذ حدثًا مرئي الأثر كاملًا قبل الدمج، ويتحول العقد من وثيقة تُكتب مرة إلى نظام حي يحرس نفسه.",
          ],
          en: [
            "When consumer teams multiply and release independently, the provider matching its declared contract is not enough; it must not break what each consumer actually depends on. In the consumer-driven pattern, each consumer publishes its minimal expectations (an operation, request, and response it needs in a specific shape) to a shared expectation store, and the provider runs verification against them in its pipeline before any release; if its change breaks a consumer expectation, release fails with a message naming the consumer and expectation. The pattern is powerful but real coordination overhead; do not adopt it for one team or few consumers served by a declared contract and provider tests—adopt it when breaking an unknown consumer becomes a recurring risk.",
            "The complete CI gate assembles the unit's layers fastest-first: structure/reference validation, style linting, and example truthfulness in seconds; breaking-change detection against the published contract; regenerating types and clients and diffing against the committed output; and contract tests against a test server last because they are slowest. Each layer's failure message guides to the fix and its location. With this gate, amending contract or implementation becomes a fully visible-impact event before merge, and the contract turns from a document written once into a living system guarding itself.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `# .github/workflows/contract.yml - illustrative contract CI gate
name: Contract Gate
on:
  pull_request:
    paths:
      - "docs/api-contract/**"
      - "apps/api/**"
      - "apps/web/src/lib/api-types.ts"
jobs:
  contract:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      # Layer 1: structure, references, style, example truthfulness
      - name: Validate and lint the contract
        run: |
          npx @redocly/cli lint docs/api-contract/openapi.yaml
          npx spectral lint docs/api-contract/openapi.yaml
          node tools/check-examples.js docs/api-contract/openapi.yaml
      # Layer 2: breaking-change detection vs the published contract
      - name: Detect breaking changes
        run: |
          npx oasdiff breaking origin/main:docs/api-contract/openapi.yaml \\
            docs/api-contract/openapi.yaml --fail-on ERR
      # Layer 3: regenerate types; committed output must match exactly
      - name: Regenerate frontend types and diff
        run: |
          npx openapi-typescript docs/api-contract/openapi.yaml \\
            -o /tmp/api-types.ts
          diff -u apps/web/src/lib/api-types.ts /tmp/api-types.ts
      # Layer 4: live responses judged by the declared contract
      - name: Contract tests against the test server
        run: |
          docker compose up -d api-test
          node tools/contract-tests.js --contract docs/api-contract/openapi.yaml \\
            --base-url http://127.0.0.1:8000/api/v1`,
          explanation: {
            ar: "بوابة عقد توضيحية بأربع طبقات متدرجة السرعة: تحقق وتدقيق وصدق أمثلة، كشف كسر، إعادة توليد أنواع ومقارنة انحراف، واختبارات عقد حية — أي فشل يمنع الدمج برسالة مرشدة.",
            en: "An illustrative four-layer contract gate ordered by speed: validation, linting, and example truthfulness; break detection; type regeneration with drift diff; and live contract tests—any failure blocks merge with a guiding message.",
          },
          expectedOutput: `# Layer 1: lint clean, examples truthful.
# Layer 2: no breaking changes vs published contract.
# Layer 3: regenerated types match committed api-types.ts.
# Layer 4: 14 operations, live responses match declared schemas.
# Verdict: merge allowed. The contract guards itself.`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: اختر نمط الاختبار بحسب عدد المستهلكين",
            en: "Note: choose the testing pattern by consumer count",
          },
          body: {
            ar: "فريق واحد ومستهلك معروف: عقد معلن واختبارات مزوّد تكفي وتبقى خفيفة. فرق مستهلكة متعددة مستقلة الإصدار: عقود يقودها المستهلك تحمي توقعات لا يراها المزوّد وحده. اعتماد النمط الثقيل مبكرًا عبء، وغيابه متأخرًا كسور متكررة؛ القرار بمعيار عدد المستهلكين واستقلالهم لا بالموضة.",
            en: "One team and a known consumer: a declared contract and provider tests suffice and stay light. Multiple independently releasing consumer teams: consumer-driven contracts protect expectations the provider alone cannot see. Adopting the heavy pattern early is overhead; missing it late is recurring breakage; decide by consumer count and independence, not fashion.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "أنواع مولّدة تُحرَّر يدويًا فتنحرف عن العقد",
          en: "Generated types hand-edited until they drift from the contract",
        },
        body: {
          ar: "كل تحرير يدوي في ناتج مولّد يخلق مصدر حقيقة ثانيًا يضيع عند إعادة التوليد أو يكسر التطابق بصمت. الإصلاح في العقد وإعادة التوليد فقط، وبوابة مقارنة ناتج في `CI` تصطاد أي تحرير يدوي قبل الدمج.",
          en: "Every hand edit in generated output creates a second source of truth lost at regeneration or silently breaking correspondence. Fixes happen in the contract plus regeneration only, and a CI output-diff gate catches any hand edit before merge.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "وهمي مثالي يخفي صعوبة البيانات الحقيقية",
          en: "An ideal mock hiding real-data difficulty",
        },
        body: {
          ar: "أمثلة قصيرة نظيفة وحالات نجاح فقط تبني واجهة تنهار أمام قوائم فارغة ونصوص طويلة وأخطاء مفصلة عند الإطلاق. أمثلة عقد واقعية بحالات حدية وأخطاء معلنة تجعل الوهمي معلّمًا صادقًا لا مسرحية نجاح.",
          en: "Short clean examples and success cases only build a frontend collapsing before empty lists, long text, and detailed errors at launch. Realistic contract examples with edge cases and declared errors make the mock an honest teacher, not a success theater.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خادم وهمي أو وثائق تجربة مكشوفة ببيانات إنتاج",
          en: "Mock servers or trial docs exposed with production data",
        },
        body: {
          ar: "نشر خادم وهمي أو صفحة تجربة تفاعلية موصولة ببيئة إنتاج أو مفاتيح حقيقية يحوّل أداة تطوير إلى سطح هجوم وتسريب. الوهمي ببيانات وهمية في بيئات تطوير، والتجربة التفاعلية ضد بيئات اختبار معزولة، وأسرار الإنتاج لا تلمس أدوات العقد أبدًا.",
          en: "Publishing a mock server or interactive trial page wired to a production environment or real keys turns a development tool into an attack and leak surface. Mocks run with fictional data in development environments, interactive trials run against isolated test environments, and production secrets never touch contract tooling.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "مولّد عميل مصغر من عمليات عقد",
          en: "A miniature client generator from contract operations",
        },
        prompt: {
          ar: "اكتب شيفرة `JavaScript` تولّد من كائن عمليات مضمّن دوال عميل `TypeScript` مكتوبة الأنواع بأسماء من `operationId` ومعاملات مسار واستعلام وأنواع ردود، واطبع الناتج لعمليتين على الأقل إحداهما بمعامل مسار.",
          en: "Write JavaScript generating typed TypeScript client functions from an embedded operations object, with names from `operationId`, path and query parameters, and response types, printing output for at least two operations, one with a path parameter.",
        },
        requirements: {
          ar: [
            "أسماء الدوال من `operationId` دون تحويل مشوّه.",
            "معاملات المسار إلزامية في التوقيع ومعاملات الاستعلام اختيارية بأنواعها.",
            "نوع رد كل عملية معلن من مخطط رد نجاحها.",
          ],
          en: [
            "Function names from `operationId` without mangling conversion.",
            "Path parameters required in the signature; query parameters optional with their types.",
            "Each operation's response type declared from its success-response schema.",
          ],
        },
        hint: {
          ar: "المولّد الجيد ترجمة أمينة لعقد دقيق؛ إن بدا الناتج مشوّهًا فراجِع أسماء العقد ومعرفاته قبل لوم شيفرة التوليد.",
          en: "A good generator is a faithful translation of a precise contract; if output looks mangled, review contract names and ids before blaming generation code.",
        },
        solution: {
          language: "javascript",
          code: `// mini-client-gen.js - generate typed client functions from operations
const operations = [
  {
    operationId: "getCourseProgress",
    method: "GET",
    path: "/progress/{course_slug}",
    parameters: [
      { name: "course_slug", in: "path", required: true, type: "string" },
      { name: "include", in: "query", required: false, type: "string[]" },
    ],
    responseType: "CourseProgress",
  },
  {
    operationId: "submitModuleExam",
    method: "POST",
    path: "/exams/{module_id}/submit",
    parameters: [
      { name: "module_id", in: "path", required: true, type: "string" },
    ],
    requestType: "ExamSubmissionRequest",
    responseType: "ExamResult",
  },
  {
    operationId: "listAllProgress",
    method: "GET",
    path: "/progress",
    parameters: [
      { name: "limit", in: "query", required: false, type: "number" },
    ],
    responseType: "CourseProgress[]",
  },
];

function generateClient(ops) {
  const lines = ["export const api = {"];
  for (const op of ops) {
    const args = [];
    for (const p of op.parameters)
      args.push(p.name + (p.required ? "" : "?") + ": " + p.type);
    if (op.requestType) args.push("body: " + op.requestType);
    lines.push("  " + op.operationId + "(" + args.join(", ") +
      "): Promise<" + op.responseType + "> {");
    lines.push("    return request(\\"" + op.method + "\\", \\"" + op.path + "\\");");
    lines.push("  },");
  }
  lines.push("};");
  return lines.join("\\n");
}

console.log(generateClient(operations));

// Output:
// export const api = {
//   getCourseProgress(course_slug: string, include?: string[]): Promise<CourseProgress> {
//     return request("GET", "/progress/{course_slug}");
//   },
//   submitModuleExam(module_id: string, body: ExamSubmissionRequest): Promise<ExamResult> {
//     return request("POST", "/exams/{module_id}/submit");
//   },
//   listAllProgress(limit?: number): Promise<CourseProgress[]> {
//     return request("GET", "/progress");
//   },
// };`,
          explanation: {
            ar: "مولّد عميل مصغر يترجم معرفات العمليات ومعاملاتها وأنواع ردودها دوال مكتوبة الأنواع، وهو جوهر ما تنتجه أدوات توليد العملاء من عقد دقيق.",
            en: "A miniature client generator translating operation ids, parameters, and response types into typed functions—the essence of what client-generation tools produce from a precise contract.",
          },
        },
      },
      {
        title: {
          ar: "بوابة عقد `CI` لفريق واحد بمستهلك معروف",
          en: "A contract CI gate for one team with a known consumer",
        },
        prompt: {
          ar: "صمّم بوابة `CI` عقدية لفريق واحد يبني واجهة وخادمًا بعقد سند: طبقات مرتبة من الأسرع إلى الأبطأ، وشرط تشغيل كل طبقة، ورسالة فشل ترشد للإصلاح، مع تبرير عدم اعتماد عقود يقودها المستهلك في هذه المرحلة.",
          en: "Design a contract CI gate for one team building frontend and backend with Sanad's contract: layers ordered fastest to slowest, each layer's trigger condition, and a failure message guiding the fix, justifying not adopting consumer-driven contracts at this stage.",
        },
        requirements: {
          ar: [
            "أربع طبقات على الأقل مرتبة بالسرعة مع شرط تشغيل لكل منها.",
            "طبقة إعادة توليد ومقارنة انحراف لأنواع الواجهة المولّدة.",
            "تبرير صريح لاختيار اختبارات مزوّد دون عقود مستهلك في هذه المرحلة ومعيار إعادة النظر.",
          ],
          en: [
            "At least four layers ordered by speed, each with a trigger condition.",
            "A regeneration-and-drift-diff layer for generated frontend types.",
            "Explicit justification for provider tests without consumer contracts at this stage, plus a revisit criterion.",
          ],
        },
        hint: {
          ar: "البوابة الجيدة سريعة الفشل رخيصة التشغيل واضحة الرسالة؛ طبقة بطيئة غامضة الفشل تُعطَّل عمليًا مهما كانت قيمتها النظرية.",
          en: "A good gate fails fast, runs cheaply, and messages clearly; a slow layer with obscure failures gets practically disabled whatever its theoretical value.",
        },
        solution: {
          language: "yaml",
          code: `# Contract gate design - one team, known consumer (the web app).
# Consumer-driven contracts deferred: one consumer, same team,
# same release train. Revisit when a second independent consumer
# (mobile app or partner) ships on its own schedule.
name: Contract Gate
on:
  pull_request:
    paths:
      - "docs/api-contract/**"
      - "apps/api/**"
      - "apps/web/src/lib/api-types.ts"
jobs:
  contract:
    runs-on: ubuntu-latest
    steps:
      # Layer 1 (seconds): structure, references, style, examples.
      # Failure message names file, line, and rule.
      - name: Validate, lint, check examples
        run: |
          npx @redocly/cli lint docs/api-contract/openapi.yaml
          npx spectral lint docs/api-contract/openapi.yaml
          node tools/check-examples.js docs/api-contract/openapi.yaml
      # Layer 2 (seconds): breaking changes vs published contract.
      # Failure lists each breaking change; fix is deprecation or
      # a new API version, never a silent merge.
      - name: Detect breaking changes
        run: |
          npx oasdiff breaking origin/main:docs/api-contract/openapi.yaml \\
            docs/api-contract/openapi.yaml --fail-on ERR
      # Layer 3 (seconds): regenerate types, diff vs committed.
      # Failure means hand-edited generated file or stale types;
      # fix is amend contract + regenerate, never edit output.
      - name: Regenerate types and diff
        run: |
          npx openapi-typescript docs/api-contract/openapi.yaml -o /tmp/api-types.ts
          diff -u apps/web/src/lib/api-types.ts /tmp/api-types.ts
      # Layer 4 (minutes): live contract tests, slowest last.
      # Failure names operation, expected schema, actual response.
      - name: Contract tests
        run: |
          docker compose up -d api-test
          node tools/contract-tests.js \\
            --contract docs/api-contract/openapi.yaml \\
            --base-url http://127.0.0.1:8000/api/v1`,
          explanation: {
            ar: "بوابة متدرجة السرعة برسائل فشل مرشدة، واختيار واعٍ لاختبارات مزوّد خفيفة مع معيار إعادة نظر عند ظهور مستهلك مستقل ثانٍ.",
            en: "A speed-layered gate with guiding failure messages, and a conscious choice of light provider tests with a revisit criterion when a second independent consumer appears.",
          },
        },
      },
    ],
    takeawaysAr: [
      "العقد الدقيق يولّد أنواعًا وعملاء وهياكل خادم تلغي أخطاء عدم التطابق اليدوي؛ المولّد لا يُحرَّر يدويًا أبدًا.",
      "الخادم الوهمي بأمثلة صادقة واقعية يتيح تطوير الواجهة قبل الخادم، ولا يغني عن اختبار ضد خادم حقيقي.",
      "اختبارات العقد تحاكم الردود الحية بالإعلان المنشور فتكشف انحراف تنفيذ أو عقد قبل النشر.",
      "عقود يقودها المستهلك تحمي توقعات فرق متعددة مستقلة، وعبؤها لا يبرر إلا عند تعدد المستهلكين فعلًا.",
      "بوابة `CI` متدرجة — تحقق وتدقيق وصدق أمثلة وكشف كسر وإعادة توليد ومقارنة واختبارات عقد — تجعل العقد نظامًا حيًّا يحرس نفسه.",
    ],
    takeawaysEn: [
      "A precise contract generates types, clients, and server stubs eliminating manual mismatch errors; generated output is never hand-edited.",
      "A mock server with truthful, realistic examples enables frontend development before the backend, and never substitutes for testing against a real server.",
      "Contract tests judge live responses by the published declaration, exposing implementation or contract drift before release.",
      "Consumer-driven contracts protect multiple independent teams' expectations, and their overhead is justified only when consumers truly multiply.",
      "A layered CI gate—validation, linting, example truthfulness, break detection, regeneration with diff, contract tests—makes the contract a living system guarding itself.",
    ],
    glossary: [
      {
        term: "Code Generation",
        definition: {
          ar: "إنتاج أنواع وعملاء وهياكل خادم آليًا من وثيقة العقد، بشرط عدم تحرير الناتج يدويًا أبدًا.",
          en: "Automatically producing types, clients, and server stubs from the contract document, provided output is never hand-edited.",
        },
      },
      {
        term: "Mock Server",
        definition: {
          ar: "خادم وهمي يرد من أمثلة العقد ومخططاته لتطوير الواجهة والتكامل المبكر قبل الخادم الحقيقي.",
          en: "A fake server answering from contract examples and schemas for frontend development and early integration before the real server.",
        },
      },
      {
        term: "Contract Test",
        definition: {
          ar: "اختبار يقارن ردود خادم حية بمخططات ورموز وترويسات العقد المعلن ويكشف الانحراف قبل النشر.",
          en: "A test comparing live server responses against the declared contract's schemas, codes, and headers, exposing drift before release.",
        },
      },
      {
        term: "Consumer-Driven Contract",
        definition: {
          ar: "نمط ينشر فيه كل مستهلك توقعاته الدنيا ويتحقق المزوّد منها قبل النشر حماية لفرق متعددة مستقلة.",
          en: "A pattern where each consumer publishes minimal expectations and the provider verifies against them before release, protecting multiple independent teams.",
        },
      },
      {
        term: "Drift",
        definition: {
          ar: "انحراف تدريجي بين العقد والتنفيذ أو الناتج المولّد، تكشفه مقارنات واختبارات آلية في `CI`.",
          en: "Gradual divergence between contract and implementation or generated output, caught by automated diffs and tests in CI.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// contract-pipeline.js - the whole unit as one automated gate
// Run: node contract-pipeline.js
const contract = {
  openapi: "3.1.0",
  info: { title: "Sanad Academy API", version: "0.1.0" },
  paths: {
    "/health": { get: { operationId: "healthCheck", summary: "Health", security: [] } },
    "/progress": {
      get: {
        operationId: "listAllProgress",
        summary: "Progress list",
        responses: { "200": {}, "401": {} },
        example: [{ course_slug: "django", completed_lessons: 12 }],
      },
    },
    "/exams/{module_id}/submit": {
      post: {
        operationId: "submitModuleExam",
        summary: "Submit exam",
        responses: { "200": {}, "400": {}, "401": {} },
        example: { score_percent: 80, pass_threshold: 60, passed: true },
      },
    },
  },
};

const layers = [
  ["structure+references", () => contract.openapi === "3.1.0" && !!contract.info.title],
  ["style lint", () => Object.values(contract.paths).every((item) =>
    Object.values(item).every((op) =>
      /^[a-z][a-zA-Z0-9]*$/.test(op.operationId) && !!op.summary))],
  ["example truthfulness", () => {
    const exam = contract.paths["/exams/{module_id}/submit"].post.example;
    return exam.pass_threshold === 60 && exam.score_percent <= 100;
  }],
  ["protected ops declare 401", () => Object.values(contract.paths).every((item) =>
    Object.values(item).every((op) =>
      (op.security && op.security.length === 0) || !!(op.responses || {})["401"]))],
  ["generated types up to date", () => true], // diff step in real CI
  ["live contract tests", () => true],        // test-server step in real CI
];

let failed = 0;
for (const [name, check] of layers) {
  const ok = check();
  if (!ok) failed += 1;
  console.log((ok ? "PASS " : "FAIL ") + name);
}
console.log(failed
  ? "verdict: merge blocked, " + failed + " layer(s) to fix"
  : "verdict: merge allowed - contract, examples, and code agree");

// Output:
// PASS structure+references
// PASS style lint
// PASS example truthfulness
// PASS protected ops declare 401
// PASS generated types up to date
// PASS live contract tests
// verdict: merge allowed - contract, examples, and code agree`,
    quiz: [
      {
        questionAr:
          "أصلح مطوّر ملف أنواع مولّدًا يدويًا لأن العقد «بطيء التعديل»، وبعد أسبوع أعاد زميله التوليد فاختفى الإصلاح وانكسرت الشاشات. ما القاعدة المنتهكة وعلاجها البنيوي؟",
        questionEn:
          "A developer hand-fixed a generated types file because amending the contract felt slow; a week later a teammate regenerated and the fix vanished, breaking screens. What rule was violated, and what is the structural cure?",
        optionsAr: [
          "المولّد لا يُحرَّر يدويًا أبدًا؛ الإصلاح في العقد وإعادة التوليد، وبوابة `CI` تقارن الناتج المعاد توليده بالمودع فتصطاد التحرير اليدوي فورًا",
          "لا قاعدة منتهكة؛ التحرير اليدوي أسرع ويجب تشجيعه",
          "الحل منع إعادة التوليد نهائيًا بعد أول مرة",
          "المشكلة في الزميل الذي أعاد التوليد دون سؤال",
        ],
        optionsEn: [
          "Generated output is never hand-edited; fixes happen in the contract plus regeneration, and a CI gate diffing regenerated output against the committed file catches hand edits immediately",
          "No rule violated; hand editing is faster and should be encouraged",
          "Forbid regeneration entirely after the first time",
          "The teammate who regenerated without asking is the problem",
        ],
        answer: 0,
        explanationAr:
          "مصدرا حقيقة يتباعدان حتمًا؛ البنية الصحيحة تجعل الانحراف مستحيل الدمج لا مجرد ممنوع بالاتفاق الشفهي.",
        explanationEn:
          "Two sources of truth inevitably diverge; sound structure makes drift unmergeable, not merely forbidden by verbal agreement.",
      },
      {
        questionAr:
          "فريق واجهة بنى شاشاته على خادم وهمي بأمثلة مثالية، وعند الإطلاق انهارت أمام قوائم فارغة وأسماء طويلة وأخطاء مفصلة. أين الخلل؟",
        questionEn:
          "A frontend team built screens against a mock with ideal examples; at launch they collapsed before empty lists, long names, and detailed errors. Where is the flaw?",
        optionsAr: [
          "في فريق الواجهة؛ كان يجب تخيّل الحالات الصعبة دون أمثلة",
          "في أمثلة العقد غير الواقعية؛ الوهمي الصادق يحمل حالات حدية وأخطاء معلنة فيختبر الصعب مبكرًا",
          "في الخادم الحقيقي؛ كان يجب أن يطابق الأمثلة المثالية",
          "لا خلل؛ انهيار الإطلاق مرحلة طبيعية لا تُتجنب",
        ],
        optionsEn: [
          "In the frontend team; they should have imagined hard cases without examples",
          "In the contract's unrealistic examples; an honest mock carries edge cases and declared errors, testing the hard parts early",
          "In the real server; it should have matched the ideal examples",
          "No flaw; launch collapse is a natural unavoidable phase",
        ],
        answer: 1,
        explanationAr:
          "الوهمي معلّم الفريق الأول عن البيانات؛ أمثلة واقعية حدية في العقد تنقل اكتشاف الصعوبة من الإطلاق إلى التطوير الرخيص.",
        explanationEn:
          "The mock is the team's first teacher about the data; realistic edge-case contract examples move difficulty discovery from launch to cheap development time.",
      },
      {
        questionAr:
          "مزود واجهة له خمسة مستهلكين مستقلين يكسر أحدهم كل نشر تقريبًا رغم اختبارات عقده الداخلية الناجحة. ما النمط المناسب ولماذا؟",
        questionEn:
          "An API provider with five independent consumers breaks one of them on nearly every release despite passing internal contract tests. What pattern fits, and why?",
        optionsAr: [
          "اختبارات وحدة أكثر داخل المزوّد وحده",
          "تجميد الواجهة نهائيًا حتى لا ينكسر أحد",
          "توثيق أطول يقرأه المستهلكون قبل كل نشر",
          "عقود يقودها المستهلك: توقعات منشورة لكل مستهلك يتحقق منها المزوّد قبل النشر، لأن اختباره الداخلي لا يرى ما يعتمد عليه كل مستهلك فعلًا",
        ],
        optionsEn: [
          "More unit tests inside the provider alone",
          "Freeze the API forever so nobody breaks",
          "Longer documentation consumers read before each release",
          "Consumer-driven contracts: published expectations per consumer that the provider verifies before release, because its internal tests cannot see what each consumer actually depends on",
        ],
        answer: 3,
        explanationAr:
          "تعدد المستهلكين المستقلين هو شرط النمط بالضبط؛ توقعاتهم المنشورة تحوّل كسرًا مفاجئًا إلى فشل خط أنابيب مرئي قبل النشر.",
        explanationEn:
          "Multiple independent consumers are exactly the pattern's condition; their published expectations turn a surprise break into a visible pipeline failure before release.",
      },
      {
        questionAr:
          "بوابة عقد تشغّل اختبارات حية بطيئة أولًا وتدقيق أسلوب سريع أخيرًا، فتستغرق كل دورة عشرين دقيقة ويتجاوزها الفريق. ما إصلاح التصميم؟",
        questionEn:
          "A contract gate runs slow live tests first and fast style linting last, so every cycle takes twenty minutes and the team bypasses it. What is the design fix?",
        optionsAr: [
          "حذف اختبارات العقد الحية نهائيًا لتسريع البوابة",
          "جعل كل الطبقات تحذيرات لا تمنع الدمج أبدًا",
          "ترتيب الطبقات من الأسرع إلى الأبطأ مع فشل مبكر ورسائل مرشدة، فتُكشف معظم الأخطاء في ثوانٍ وتبقى البوابة محترمة",
          "تشغيل البوابة أسبوعيًا بدل كل طلب دمج",
        ],
        optionsEn: [
          "Delete live contract tests entirely to speed the gate",
          "Make every layer a warning that never blocks merge",
          "Order layers fastest to slowest with early failure and guiding messages, so most errors surface in seconds and the gate stays respected",
          "Run the gate weekly instead of per pull request",
        ],
        answer: 2,
        explanationAr:
          "بوابة بطيئة غامضة تُعطَّل عمليًا؛ السرعة والرسالة الواضحة شرطا بقاء أي حارس آلي في حياة فريق حقيقي.",
        explanationEn:
          "A slow, obscure gate gets practically disabled; speed and clear messaging are survival conditions for any automated guardian in a real team's life.",
      },
    ],
  },
];
