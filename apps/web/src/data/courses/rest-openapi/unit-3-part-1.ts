import type { CourseLesson } from "@/data/course-types";

export const restOpenapiUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "api-auth-oauth2-jwt-api-keys",
    titleAr: "أنماط مصادقة `API`: الجلسات ومفاتيح `API` و`JWT` و`OAuth 2.0`",
    titleEn:
      "API authentication patterns: sessions, API keys, JWT, and OAuth 2.0",
    summaryAr:
      "مقارنة عملية بين أنماط المصادقة الأربعة التي ستواجهها في أي واجهة إنتاجية: جلسات الخادم مع ملفات تعريف الارتباط (`Sessions`/`Cookies`) وحماية `CSRF`، ومفاتيح `API Keys` للخدمات والمطوّرين، ورموز `JWT` بوصفها رموز وصول (`Access Tokens`) قصيرة العمر مع رموز تحديث (`Refresh Tokens`) دوّارة وكشف إعادة الاستخدام، وبروتوكول `OAuth 2.0` بتدفقاته الحديثة — `Authorization Code` مع `PKCE` للواجهات والجوّال و`Client Credentials` للخدمات — ونطاقات الصلاحية (`Scopes`)، وصولًا إلى قاعدة اختيار واضحة بحسب نوع العميل بدل تقليد ما هو رائج.",
    summaryEn:
      "A practical comparison of the four authentication patterns you will meet in any production API: server sessions with cookies and CSRF protection, API keys for services and developers, JWTs as short-lived access tokens with rotating refresh tokens and reuse detection, and OAuth 2.0 with its modern flows—Authorization Code with PKCE for web and mobile, Client Credentials for services—plus scopes, ending in a clear selection rule by client type instead of copying whatever is fashionable.",
    duration: "135 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc9700.html",
    prerequisitesAr: [
      "إتمام الوحدتين الأولى والثانية من دورة `REST/OpenAPI`: تصميم الموارد ورموز الحالة ونموذج الأخطاء وتوثيق العقد بـ`OpenAPI 3.1`.",
      "إتمام دورة باك إند واحدة على الأقل (`Node.js` أو `Django`)؛ فهذه الدورة تخصص باك إند/واجهات يأتي بعدهما في المسار الموجّه، لا بديل عنهما.",
      "فهم أساسي لـ`HTTPS` والترويسات (`Headers`) وملفات تعريف الارتباط (`Cookies`)، لأن كل نمط هنا يُنقل عبرها.",
    ],
    prerequisitesEn: [
      "Units 1–2 of this REST/OpenAPI course: resource design, status codes, the error model, and documenting the contract in OpenAPI 3.1.",
      "At least one backend course (Node.js or Django); this course is a backend/API specialization that follows them in the guided path, not a replacement.",
      "Basic fluency with HTTPS, headers, and cookies, because every pattern here travels through them.",
    ],
    objectivesAr: [
      "التمييز بين المصادقة (`Authentication`: من أنت؟) والتفويض (`Authorization`: ما المسموح لك؟) وربط كل نمط بالسؤال الذي يجيب عنه.",
      "شرح جلسات الخادم مع `HttpOnly` و`Secure` و`SameSite` ولماذا تحتاج حماية `CSRF` رغم قوة ملفات تعريف الارتباط.",
      "تصميم مفاتيح `API` آمنة: توليد عشوائي وتخزين مجزّأ (`Hashed`) وبادئة تعريف وصلاحيات محدودة وإلغاء فوري.",
      "تحليل بنية `JWT` والتحقق من التوقيع والمطالبات (`Claims`)، وتصميم تحديث دوّار (`Refresh Rotation`) يكشف سرقة الرمز.",
      "اختيار تدفق `OAuth 2.0` الصحيح لكل عميل — `Authorization Code + PKCE` أو `Client Credentials` — وتحديد `Scopes` بأقل صلاحية.",
    ],
    objectivesEn: [
      "Distinguish authentication (who are you?) from authorization (what may you do?) and map each pattern to the question it answers.",
      "Explain server sessions with HttpOnly, Secure, and SameSite, and why CSRF protection is still required despite strong cookies.",
      "Design safe API keys: random generation, hashed storage, an identifying prefix, narrow permissions, and instant revocation.",
      "Analyze JWT structure, verify signature and claims, and design rotating refresh tokens that detect token theft.",
      "Choose the right OAuth 2.0 flow per client—Authorization Code + PKCE or Client Credentials—and scope it with least privilege.",
    ],
    explanationAr: [
      "أول قرار إنتاجي في أي واجهة هو: كيف يثبت العميل هويته في كل طلب؟ لاحظ أن `HTTP` بلا حالة (`Stateless`)؛ فكل طلب يصل وحده، ولا بد أن يحمل دليل هوية أو يشير إليه. الأنماط الأربعة في هذا الدرس ليست متنافسة على لقب «الأفضل» بل أدوات لأربعة أنواع عملاء مختلفة: متصفح إنسان يستخدم موقعك، ومطوّر أو خدمة تستهلك واجهتك برمجيًا، وتطبيق جوّال أو واجهة منفصلة تحتاج رموزًا قصيرة العمر، وتطبيق طرف ثالث يتصرف نيابة عن مستخدم بموافقته. الخلط بين هذه الحالات هو أصل معظم كوارث المصادقة: مفتاح `API` مضمّن في تطبيق جوّال يستخرجه أي شخص، أو رمز `JWT` طويل العمر في `localStorage` يسرقه أول ثغرة `XSS`، أو تدفق `OAuth` ضمني (`Implicit`) مهجور ما زال يعمل في إنتاج حساس.",
      "للمتصفح الذي يزور نطاقك نفسه، جلسة الخادم مع ملف تعريف ارتباط ما تزال الخيار الأقوى غالبًا: الخادم يخزّن حالة الجلسة، والمتصفح يحمل معرّفًا عشوائيًا فقط في ملف `HttpOnly` لا تستطيع شيفرة `JavaScript` قراءته، و`Secure` يقصره على `HTTPS`، و`SameSite=Lax` أو `Strict` يقلل إرساله مع الطلبات العابرة للمواقع. لكن ملفات تعريف الارتباط تُرسل تلقائيًا مع كل طلب إلى نطاقك، وهذا بالضبط ما يستغله هجوم تزوير الطلبات عبر المواقع (`CSRF`): موقع خبيث يجعل متصفح الضحية يرسل طلب تغيير حالة مرفقًا بملف جلسته. لذلك تحتاج طلبات تغيير الحالة رمز `CSRF` مرتبطًا بالجلسة يتحقق منه الخادم، أو فحص ترويسة مخصصة، مع إبقاء `SameSite` طبقة دفاع إضافية لا بديلًا وحيدًا في الأنظمة الحساسة.",
      "مفاتيح `API` ورموز `JWT` يخدمان عالمًا مختلفًا: عملاء برمجيون لا متصفحات. مفتاح `API` سرّ طويل العمر نسبيًا يعرّف مشروعًا أو مطوّرًا، ويصلح للقياس والفوترة وتحديد المعدل وصلاحيات خشنة، بشرط أن يُولَّد بعشوائية قوية، ويُخزَّن مجزّأً (`Hashed`) لا نصًا صريحًا، ويحمل بادئة تعريف تسهّل التسرب-الكشف والمسح، ويمكن إلغاؤه فورًا. أما `JWT` فهو رمز موقّع يحمل مطالبات (`Claims`) مثل `sub` و`exp` و`aud` و`scope` يستطيع أي خادم التحقق منها دون الرجوع لقاعدة بيانات، وثمن هذه اللامركزية أن الإلغاء الفوري صعب؛ لذلك يكون رمز الوصول قصير العمر (دقائق) ويُجدَّد برمز تحديث دوّار: كل استخدام يصدر رمز تحديث جديدًا ويبطل القديم، فإذا ظهر القديم مرة ثانية فهذا دليل سرقة يستوجب إبطال عائلة الرموز كلها.",
      "`OAuth 2.0` ليس نمط مصادقة منافسًا بل إطار تفويض (`Delegated Authorization`): يمنح تطبيقًا طرفًا ثالثًا وصولًا محدودًا نيابة عن مستخدم دون أن يرى كلمة مروره. التدفق الحديث الافتراضي للواجهات والجوّال هو `Authorization Code` مع `PKCE` — سرّ مؤقت يثبت أن من يبدّل الشيفرة بالرمز هو من بدأ التدفق — وقد حظرت إرشادات الأمان الحديثة (`RFC 9700`) التدفق الضمني وتدفق كلمة المرور (`Password Grant`) عمليًا. وللخدمات التي تتصرف باسمها لا باسم مستخدم يوجد `Client Credentials`. وفي الحالتين تحدد النطاقات (`Scopes`) أقل صلاحية لازمة، ويتحقق خادم الموارد من التوقيع والمُصدِر (`iss`) والجمهور (`aud`) والانتهاء (`exp`) والنطاق في كل طلب؛ فالرمز الصحيح التوقيع لنطاق خاطئ أو جمهور خاطئ يجب أن يُرفض تمامًا كالرمز المزوّر.",
    ],
    explanationEn: [
      "The first production decision in any API is: how does the client prove identity on every request? HTTP is stateless; each request arrives alone and must carry or reference proof of identity. The four patterns in this lesson are not competing for 'best'; they are tools for four different client types: a human browser using your site, a developer or service consuming your API programmatically, a mobile app or separate frontend needing short-lived tokens, and a third-party app acting for a user with consent. Confusing these cases causes most authentication disasters: an API key embedded in a mobile app that anyone can extract, a long-lived JWT in localStorage stolen by the first XSS flaw, or a deprecated Implicit OAuth flow still running in sensitive production.",
      "For a browser visiting your own domain, a server session with a cookie is still usually the strongest choice: the server stores session state, the browser carries only a random identifier in an HttpOnly cookie JavaScript cannot read, Secure restricts it to HTTPS, and SameSite=Lax or Strict reduces cross-site sending. But cookies are attached automatically to every request to your domain, which is exactly what cross-site request forgery (CSRF) exploits: a malicious site makes the victim's browser send a state-changing request carrying the session cookie. State-changing requests therefore need a session-bound CSRF token the server verifies, or a custom-header check, with SameSite as an extra layer rather than the sole defense in sensitive systems.",
      "API keys and JWTs serve a different world: programmatic clients, not browsers. An API key is a relatively long-lived secret identifying a project or developer, fit for metering, billing, rate limiting, and coarse permissions—provided it is generated with strong randomness, stored hashed rather than in plaintext, carries an identifying prefix that eases leak detection and scanning, and can be revoked instantly. A JWT is a signed token carrying claims such as sub, exp, aud, and scope that any server can verify without a database lookup; the price of that decentralization is hard instant revocation, so the access token lives minutes and is renewed by a rotating refresh token: each use issues a new refresh token and invalidates the old, so if the old one reappears that is evidence of theft requiring revocation of the whole token family.",
      "OAuth 2.0 is not a competing authentication pattern but a delegated-authorization framework: it grants a third-party app limited access on a user's behalf without exposing their password. The modern default flow for web and mobile is Authorization Code with PKCE—a one-time secret proving whoever exchanges the code is whoever started the flow—and current security guidance (RFC 9700) effectively bans the Implicit flow and the Password grant. For services acting as themselves, not for a user, there is Client Credentials. Either way, scopes define least privilege, and the resource server verifies signature, issuer (iss), audience (aud), expiry (exp), and scope on every request; a correctly signed token for the wrong scope or audience must be rejected exactly like a forged one.",
    ],
    sections: [
      {
        title: {
          ar: "الجلسات وملفات تعريف الارتباط و`CSRF`: خيار المتصفح الأول",
          en: "Sessions, cookies, and CSRF: the browser's first choice",
        },
        paragraphs: {
          ar: [
            "عند تسجيل الدخول ينشئ الخادم سجل جلسة (في قاعدة بيانات أو `Redis`) ويرسل معرّفه العشوائي في ترويسة `Set-Cookie` بخصائص صارمة: `HttpOnly` يمنع قراءته من `JavaScript` فيحيّد سرقة الجلسة عبر `XSS`، و`Secure` يمنع إرساله عبر `HTTP` الصريح، و`SameSite=Lax` يوازن بين الأمان وتجربة الروابط الخارجية بينما `Strict` أشد، و`Path=/` ومدة انتهاء مدروسة مع تجديد عند النشاط ومهلة خمول. ميزة الجلسة الحاسمة هي الإلغاء الفوري: احذف السجل فينتهي الوصول في الطلب التالي، وهو ما تحتاجه عند تغيير كلمة المرور أو الاشتباه بالاختراق أو إيقاف حساب. وثمنها أن الخادم يحتفظ بحالة ويحتاج مخزنًا مشتركًا عند تعدد النسخ.",
            "لكن الإرسال التلقائي لملف تعريف الارتباط سيف ذو حدين: أي موقع يستطيع جعل متصفحك يرسل طلبًا إلى نطاقك مرفقًا بجلستك. دفاع `CSRF` القياسي رمز عشوائي مرتبط بالجلسة يُضمَّن في النماذج أو ترويسة مخصصة (`X-CSRF-Token`) ويتحقق منه الخادم في كل طلب مغيّر للحالة؛ فالموقع المهاجم لا يستطيع قراءة الرمز بسبب سياسة الأصل نفسه (`Same-Origin Policy`) فلا يستطيع تضمينه. أضف فحص `Origin`/`Referer` عند الحاجة، ولا تجعل طلبات `GET` تغيّر حالة أبدًا، وتذكّر أن `SameSite` يقلل الخطر ولا يلغيه في كل السيناريوهات (النطاقات الفرعية المخترقة مثلًا). أطر مثل `Django` و`Node.js` توفر هذه الآليات جاهزة؛ فعّلها ولا تخترعها.",
          ],
          en: [
            "At login the server creates a session record (database or Redis) and sends its random identifier in a Set-Cookie header with strict attributes: HttpOnly prevents JavaScript from reading it, neutralizing session theft via XSS; Secure prevents sending over plaintext HTTP; SameSite=Lax balances safety with external-link experience while Strict is stronger; plus Path=/ and a considered expiry with activity renewal and idle timeout. The session's decisive advantage is instant revocation: delete the record and access ends on the next request—exactly what you need on password change, suspected compromise, or account suspension. The price is server-side state and a shared store when replicas multiply.",
            "But automatic cookie sending is a double-edged sword: any site can make your browser send a request to your domain carrying your session. The standard CSRF defense is a random session-bound token embedded in forms or a custom header (X-CSRF-Token) that the server verifies on every state-changing request; the attacking site cannot read the token due to the same-origin policy, so it cannot include it. Add Origin/Referer checks where needed, never let GET change state, and remember SameSite reduces risk without eliminating it in every scenario (a compromised subdomain, for instance). Frameworks like Django and Node.js stacks provide these mechanisms ready-made; enable them rather than inventing them.",
          ],
        },
        code: {
          language: "http",
          snippet: `# Login response: strict session cookie + CSRF token for the SPA/forms
HTTP/1.1 200 OK
Content-Type: application/json
Set-Cookie: sessionid=PLACEHOLDER_RANDOM_32_BYTES; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=1209600
Set-Cookie: csrftoken=PLACEHOLDER_CSRF_VALUE; Path=/; Secure; SameSite=Lax

{"user": {"id": 42, "display_name": "Learner"}}

# State-changing request from the browser app (cookie attached automatically)
POST /api/v1/progress/ HTTP/1.1
Host: api.example.com
Cookie: sessionid=PLACEHOLDER_RANDOM_32_BYTES; csrftoken=PLACEHOLDER_CSRF_VALUE
X-CSRF-Token: PLACEHOLDER_CSRF_VALUE
Content-Type: application/json

{"lesson_id": 7, "completed": true}

# A cross-site forged form POST carries the cookie but cannot read or
# set X-CSRF-Token, so the server rejects it:
HTTP/1.1 403 Forbidden
Content-Type: application/problem+json

{"type": "https://example.com/problems/csrf", "title": "CSRF verification failed",
 "status": 403, "code": "CSRF_FAILED"}`,
          explanation: {
            ar: "ملف جلسة `HttpOnly` لا تقرأه الشيفرة، وملف `CSRF` مقروء عمدًا لتنسخه الواجهة في ترويسة مخصصة يتحقق منها الخادم في كل كتابة.",
            en: "An HttpOnly session cookie code cannot read, and a deliberately readable CSRF cookie the frontend copies into a custom header the server verifies on every write.",
          },
          expectedOutput: `# Legitimate write with matching X-CSRF-Token  -> 201 Created
# Forged cross-site POST without the header     -> 403 CSRF_FAILED
# JavaScript reading document.cookie            -> sessionid is absent (HttpOnly)`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: `localStorage` ليس خزنة رموز",
            en: "Security: localStorage is not a token vault",
          },
          body: {
            ar: "أي ثغرة `XSS` واحدة تقرأ كل ما في `localStorage` وترسله للمهاجم، بينما ملف `HttpOnly` لا يُقرأ أصلًا. إن اضطررت لرموز في المتصفح فاجعل رمز الوصول قصيرًا جدًا في الذاكرة فقط ورمز التحديث في ملف `HttpOnly` مع حماية `CSRF` على نقطة التحديث.",
            en: "One XSS flaw reads everything in localStorage and exfiltrates it, while an HttpOnly cookie cannot be read at all. If the browser must hold tokens, keep a very short access token in memory only and the refresh token in an HttpOnly cookie with CSRF protection on the refresh endpoint.",
          },
        },
      },
      {
        title: {
          ar: "مفاتيح `API` و`JWT`: عملاء برمجيون ورموز موقّعة قصيرة العمر",
          en: "API keys and JWT: programmatic clients and short-lived signed tokens",
        },
        paragraphs: {
          ar: [
            "مفتاح `API` يعرّف مشروعًا لا إنسانًا: مطوّر يدمج واجهتك، أو خدمة داخلية، أو خط أنابيب. صمّمه كسرّ قابل للإدارة: بادئة واضحة مثل `sk_live_` تسهّل على الماسحات اكتشاف التسرب في المستودعات، وجسم عشوائي لا يقل عن 32 بايت، وتخزين تجزئة (`SHA-256` يكفي لسرّ عالي العشوائية، بخلاف كلمات المرور البشرية) مع الاحتفاظ بالبادئة وأحرف أخيرة للعرض في لوحة التحكم، وصلاحيات (`Scopes`) لكل مفتاح، وتاريخ انتهاء اختياري، وزر إلغاء فوري، وسجل آخر استخدام. يُرسل المفتاح في ترويسة `Authorization: Bearer` أو `X-API-Key` عبر `HTTPS` فقط، ولا يوضع أبدًا في رابط (`URL`) حيث يتسرب إلى السجلات والمحيلات، ولا يُضمَّن في تطبيق جوّال أو واجهة عامة حيث يستطيع أي مستخدم استخراجه — هناك تحتاج تدفق مستخدم لا سرّ مشروع.",
            "`JWT` رمز موقّع من ثلاثة أجزاء `header.payload.signature` مشفّرة بـ`Base64url` — التشفير هنا ترميز لا إخفاء، فأي شخص يقرأ الحمولة؛ لا تضع فيها أسرارًا. قيمته أن خادم الموارد يتحقق محليًا: التوقيع بمفتاح المُصدِر، وخوارزمية متوقعة صراحة (ارفض `alg=none` وخلط الخوارزميات)، والمطالبات `iss` و`aud` و`exp` و`nbf` مع سماحية ساعة صغيرة، ثم `scope` أو الأدوار لعملية بعينها. ولأن الإلغاء قبل الانتهاء صعب، اجعل العمر دقائق (5–15) وجدّد برمز تحديث دوّار مخزّن مجزّأً في الخادم مع كشف إعادة الاستخدام: تقديم رمز تحديث سبق تدويره يعني أن نسخة مسروقة تُستخدم، فأبطل العائلة كلها وأجبر إعادة الدخول وسجّل حدثًا أمنيًا. ووثّق في `OpenAPI` مخططات الأمان (`securitySchemes`) لكل نمط حتى يعرف العميل العقد بدقة.",
          ],
          en: [
            "An API key identifies a project, not a human: a developer integrating your API, an internal service, or a pipeline. Design it as a manageable secret: a clear prefix like sk_live_ so scanners catch leaks in repositories, a random body of at least 32 bytes, storage as a hash (SHA-256 suffices for a high-entropy secret, unlike human passwords) while keeping prefix and last characters for dashboard display, per-key scopes, optional expiry, an instant revoke button, and last-used logging. Send the key in an Authorization: Bearer or X-API-Key header over HTTPS only, never in a URL where it leaks into logs and referers, and never embed it in a mobile app or public frontend where any user can extract it—there you need a user flow, not a project secret.",
            "A JWT is a signed token of three Base64url parts, header.payload.signature—encoding, not hiding, so anyone can read the payload; put no secrets in it. Its value is local verification by the resource server: signature with the issuer's key, an explicitly expected algorithm (reject alg=none and algorithm confusion), claims iss, aud, exp, and nbf with small clock leeway, then scope or roles for the specific operation. Because pre-expiry revocation is hard, keep lifetime in minutes (5–15) and renew with a rotating refresh token stored hashed server-side with reuse detection: presenting an already-rotated refresh token means a stolen copy is in use, so revoke the whole family, force re-login, and log a security event. Document each pattern's securitySchemes in OpenAPI so clients know the contract precisely.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `# OpenAPI 3.1: declare every auth pattern as a security scheme
components:
  securitySchemes:
    sessionCookie:
      type: apiKey
      in: cookie
      name: sessionid
      description: Browser session; writes also require X-CSRF-Token.
    apiKey:
      type: apiKey
      in: header
      name: X-API-Key
      description: Developer/project key, scoped, revocable. HTTPS only.
    bearerJwt:
      type: http
      scheme: bearer
      bearerFormat: JWT
      description: Short-lived access token (5-15 min) from OAuth 2.0.
    oauth2:
      type: oauth2
      flows:
        authorizationCode:
          authorizationUrl: https://auth.example.com/oauth/authorize
          tokenUrl: https://auth.example.com/oauth/token
          scopes:
            progress:read: Read learner progress
            progress:write: Record learner progress
        clientCredentials:
          tokenUrl: https://auth.example.com/oauth/token
          scopes:
            reports:read: Read aggregate reports (service identity)

paths:
  /progress:
    post:
      security:
        - oauth2: ["progress:write"]
        - sessionCookie: []
      responses:
        "201": { description: Progress recorded }
        "401": { description: Missing or invalid credentials }
        "403": { description: Authenticated but missing scope/permission }`,
          explanation: {
            ar: "إعلان مخططات الأمان في العقد يجعل كل عملية توضح أي نمط تقبل وبأي نطاق، ويميز `401` (لا هوية صالحة) عن `403` (هوية بلا صلاحية).",
            en: "Declaring security schemes in the contract makes each operation state which pattern it accepts and with which scope, distinguishing 401 (no valid identity) from 403 (identity without permission).",
          },
          expectedOutput: `# Contract lint: securitySchemes resolve, scopes referenced exist
# Client generator emits: cookie auth, X-API-Key header, Bearer JWT, OAuth2 flows
# POST /progress without credentials -> 401; with read-only scope -> 403`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: فكّ ترميز `JWT` ليس تحققًا منه",
            en: "Warning: decoding a JWT is not verifying it",
          },
          body: {
            ar: "قراءة الحمولة دون التحقق من التوقيع والمُصدِر والجمهور والانتهاء تعني قبول أي رمز يكتبه المهاجم بنفسه. استخدم مكتبة ناضجة، وثبّت الخوارزمية المتوقعة، واختبر رموزًا منتهية ومزوّرة التوقيع وخاطئة الجمهور في اختباراتك.",
            en: "Reading the payload without verifying signature, issuer, audience, and expiry means accepting any token an attacker writes themselves. Use a mature library, pin the expected algorithm, and test expired, forged-signature, and wrong-audience tokens.",
          },
        },
      },
      {
        title: {
          ar: "`OAuth 2.0` الحديث: `PKCE` للبشر و`Client Credentials` للخدمات",
          en: "Modern OAuth 2.0: PKCE for humans, Client Credentials for services",
        },
        paragraphs: {
          ar: [
            "حين يتصرف تطبيق طرف ثالث — أو واجهتك المنفصلة أو تطبيق جوّالك — نيابة عن مستخدم، التدفق الافتراضي هو `Authorization Code` مع `PKCE` (`RFC 7636`) وإرشادات `RFC 9700`: يولّد العميل سرًّا مؤقتًا (`code_verifier`) ويرسل تجزئته (`code_challenge`) مع طلب التفويض، فيحصل على شيفرة قصيرة العمر أحادية الاستخدام، ثم يبدّلها برموز مقدمًا السرّ الأصلي؛ فمن يعترض الشيفرة لا يستطيع تبديلها. أضف معامل `state` ضد `CSRF` في التدفق، وطابق `redirect_uri` حرفيًا مع المسجل مسبقًا دون بطاقات جامحة، واطلب أقل `Scopes`، واجعل رموز التحديث دوّارة خصوصًا للعملاء العامين (`Public Clients`) الذين لا يستطيعون حفظ سرّ. التدفق الضمني وتدفق كلمة المرور محظوران عمليًا في الإرشادات الحديثة؛ لا تبنِ عليهما جديدًا ولا تُبقِهما بلا خطة إيقاف.",
            "أما خدمة تتكلم باسمها — مجدول تقارير، أو تكامل شريك، أو خدمة داخلية — فتستخدم `Client Credentials`: تعرّف نفسها بمعرّف وسرّ (أو شهادة/`mTLS` أو تأكيد موقّع في الأنظمة الأقوى) وتحصل على رمز وصول بنطاقات خدمية لا تمثل أي مستخدم. الخطأ القاتل هنا منح خدمة نطاقات مستخدم واسعة «للتسهيل» فتصبح اختراقًا واحدًا لصلاحيات الجميع. والجدول التالي قاعدة الاختيار التي تختصر الدرس: نوع العميل يحدد النمط، لا الموضة ولا ما تعرفه مكتبة واحدة. ولاحظ أن `OAuth` يفوّض الوصول ولا يعرّف تسجيل الدخول بذاته؛ لهوية المستخدم وتسجيل الدخول الموحد توجد طبقة `OpenID Connect` فوقه بمطالبات هوية موقّعة.",
          ],
          en: [
            "When a third-party app—or your separate frontend or mobile app—acts for a user, the default flow is Authorization Code with PKCE (RFC 7636) under RFC 9700 guidance: the client generates a one-time secret (code_verifier), sends its hash (code_challenge) with the authorization request, receives a short-lived single-use code, then exchanges it presenting the original secret; whoever intercepts the code cannot exchange it. Add the state parameter against CSRF in the flow, match redirect_uri exactly against pre-registered values with no wildcards, request minimal scopes, and rotate refresh tokens especially for public clients that cannot keep a secret. The Implicit flow and Password grant are effectively banned by modern guidance; build nothing new on them and keep no legacy without a shutdown plan.",
            "A service speaking as itself—a report scheduler, partner integration, or internal service—uses Client Credentials: it identifies with an ID and secret (or certificate/mTLS or a signed assertion in stronger systems) and receives an access token with service scopes representing no user. The fatal mistake is granting a service broad user scopes 'for convenience', turning one compromise into everyone's permissions. The table below is the selection rule summarizing the lesson: client type determines the pattern, not fashion or what one library knows. Note OAuth delegates access and does not itself define login; for user identity and single sign-on, OpenID Connect layers signed identity claims on top.",
          ],
        },
        code: {
          language: "http",
          snippet: `# 1) Authorization request (browser redirect), PKCE + state + exact redirect
GET /oauth/authorize?response_type=code
  &client_id=PLACEHOLDER_CLIENT_ID
  &redirect_uri=https%3A%2F%2Fapp.example.com%2Fcallback
  &scope=progress%3Aread%20progress%3Awrite
  &state=PLACEHOLDER_RANDOM_STATE
  &code_challenge=PLACEHOLDER_S256_CHALLENGE
  &code_challenge_method=S256 HTTP/1.1
Host: auth.example.com

# 2) Code exchange: prove possession of the original verifier
POST /oauth/token HTTP/1.1
Host: auth.example.com
Content-Type: application/x-www-form-urlencoded

grant_type=authorization_code&code=PLACEHOLDER_ONE_TIME_CODE
&redirect_uri=https%3A%2F%2Fapp.example.com%2Fcallback
&client_id=PLACEHOLDER_CLIENT_ID
&code_verifier=PLACEHOLDER_ORIGINAL_VERIFIER

# 3) Token response: short access token + rotating refresh token
HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: no-store

{"access_token": "PLACEHOLDER_JWT", "token_type": "Bearer",
 "expires_in": 600, "refresh_token": "PLACEHOLDER_ROTATING_REFRESH",
 "scope": "progress:read progress:write"}

# Service-to-service instead: grant_type=client_credentials with
# client authentication and service-only scopes (no user involved).
#
# Refresh rotation exchange (public client, no secret):
# POST /oauth/token
# grant_type=refresh_token&refresh_token=PLACEHOLDER_CURRENT_REFRESH
# &client_id=PLACEHOLDER_CLIENT_ID
# -> 200 with a NEW access+refresh pair; the presented refresh token
#    is invalid from this instant. Presenting it again revokes the
#    whole family and forces re-login (theft signal, logged as a
#    security event with subject, client, and timestamp).
#
# Error shapes stay uniform and leak nothing about which part failed:
# 400 {"error": "invalid_grant"} for bad/expired/reused code or refresh
# 401 {"error": "invalid_client"} for failed client authentication
# 403 problem+json INSUFFICIENT_SCOPE at the resource server
# client authentication and service-only scopes (no user involved).`,
          explanation: {
            ar: "تدفق شيفرة التفويض مع `PKCE` و`state` وعنوان إعادة توجيه مطابق حرفيًا، ورمز وصول لعشر دقائق ورمز تحديث دوّار، و`no-store` حتى لا تُخزَّن الرموز في ذاكرات وسيطة.",
            en: "Authorization Code flow with PKCE, state, and an exactly matched redirect URI, a ten-minute access token with rotating refresh token, and no-store so tokens are never cached by intermediaries.",
          },
          expectedOutput: `# Intercepted code without code_verifier        -> 400 invalid_grant
# Reused authorization code                       -> 400 invalid_grant (+ revoke tokens)
# Access token after 10 minutes                   -> 401; refresh rotates to a new pair
# Replayed old refresh token                      -> family revoked, re-login required`,
        },
        table: {
          title: {
            ar: "اختيار نمط المصادقة بحسب نوع العميل",
            en: "Choosing the authentication pattern by client type",
          },
          headers: {
            ar: ["نوع العميل", "النمط السليم", "لماذا / ما الذي تتجنبه"],
            en: ["Client type", "Sound pattern", "Why / what to avoid"],
          },
          rows: [
            {
              cellsAr: [
                "متصفح على نطاقك (موقع/لوحة)",
                "جلسة خادم + ملف `HttpOnly` + `CSRF`",
                "إلغاء فوري وسرقة أصعب؛ تجنب رموزًا في `localStorage`",
              ],
              cellsEn: [
                "Browser on your domain (site/dashboard)",
                "Server session + HttpOnly cookie + CSRF",
                "Instant revocation, harder theft; avoid tokens in localStorage",
              ],
            },
            {
              cellsAr: [
                "واجهة منفصلة أو تطبيق جوّال للمستخدم",
                "`OAuth Authorization Code + PKCE` ورموز قصيرة دوّارة",
                "لا سرّ قابل للحفظ في العميل؛ تجنب التدفق الضمني وكلمة المرور",
              ],
              cellsEn: [
                "Separate frontend or mobile app for a user",
                "OAuth Authorization Code + PKCE, short rotating tokens",
                "No keepable client secret; avoid Implicit and Password grants",
              ],
            },
            {
              cellsAr: [
                "مطوّر/مشروع يستهلك واجهتك",
                "مفتاح `API` مجزّأ التخزين بنطاقات وإلغاء فوري",
                "قياس وفوترة وحدود لكل مشروع؛ لا تضمّنه في عميل عام أبدًا",
              ],
              cellsEn: [
                "Developer/project consuming your API",
                "Hashed-storage API key with scopes and instant revocation",
                "Metering, billing, per-project limits; never embed in a public client",
              ],
            },
            {
              cellsAr: [
                "خدمة تتصرف باسمها",
                "`Client Credentials` بنطاقات خدمية ضيقة",
                "لا مستخدم ممثَّل؛ تجنب نطاقات مستخدم واسعة للتسهيل",
              ],
              cellsEn: [
                "Service acting as itself",
                "Client Credentials with narrow service scopes",
                "No user represented; avoid broad user scopes for convenience",
              ],
            },
            {
              cellsAr: [
                "تطبيق طرف ثالث بموافقة مستخدم",
                "`OAuth` بنطاقات أقل صلاحية وشاشة موافقة واضحة",
                "تفويض قابل للإلغاء دون كلمة مرور؛ طابق `redirect_uri` حرفيًا",
              ],
              cellsEn: [
                "Third-party app with user consent",
                "OAuth with least-privilege scopes and a clear consent screen",
                "Revocable delegation without the password; match redirect_uri exactly",
              ],
            },
            {
              cellsAr: [
                "هوية وتسجيل دخول موحد",
                "`OpenID Connect` فوق `OAuth`",
                "`OAuth` وحده تفويض وصول لا إثبات هوية تسجيل دخول",
              ],
              cellsEn: [
                "Identity and single sign-on",
                "OpenID Connect on top of OAuth",
                "OAuth alone delegates access; it is not login proof",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وثّق قرار المصادقة في العقد و`ADR`",
            en: "Tip: document the auth decision in the contract and an ADR",
          },
          body: {
            ar: "اكتب في `OpenAPI` مخططات الأمان والنطاقات لكل عملية، وسجّل في قرار معماري (`ADR`) لماذا اخترت هذا النمط لهذا العميل وما عمر الرموز وسياسة الإلغاء؛ فبعد عام سيتساءل فريقك إن كان النمط مقصودًا أم حادثًا تاريخيًا.",
            en: "Write security schemes and scopes per operation in OpenAPI, and record in an architecture decision record why this pattern fits this client, token lifetimes, and revocation policy; in a year your team will wonder whether the pattern was intended or a historical accident.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "سرّ مشروع مضمّن في عميل عام",
          en: "A project secret embedded in a public client",
        },
        body: {
          ar: "مفتاح `API` أو سرّ عميل `OAuth` داخل تطبيق جوّال أو حزمة `JavaScript` عامة ليس سرًّا؛ يستخرجه أي مستخدم ويستعمله باسم مشروعك بلا حدود. العملاء العامون يستخدمون `PKCE` بلا سرّ، والأسرار تعيش في خوادم تتحكم بها فقط.",
          en: "An API key or OAuth client secret inside a mobile app or public JavaScript bundle is not a secret; any user extracts it and uses it as your project without limits. Public clients use PKCE with no secret, and secrets live only on servers you control.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "رمز `JWT` طويل العمر بلا إلغاء ولا تدوير",
          en: "A long-lived JWT with no revocation or rotation",
        },
        body: {
          ar: "رمز وصول يعيش أيامًا يحوّل أي تسرب إلى اختراق ممتد لا تستطيع إيقافه قبل انتهائه. قصّر العمر إلى دقائق، ودوّر رموز التحديث مع كشف إعادة الاستخدام، واحتفظ بقائمة إبطال طارئة للحوادث الكبرى.",
          en: "An access token living for days turns any leak into an extended compromise you cannot stop before expiry. Shorten lifetime to minutes, rotate refresh tokens with reuse detection, and keep an emergency denylist for major incidents.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "الخلط بين `401` و`403` ونطاقات شكلية",
          en: "Confusing 401 with 403, and decorative scopes",
        },
        body: {
          ar: "`401` تعني لا هوية صالحة و`403` تعني هوية بلا صلاحية؛ خلطهما يربك العملاء والمراقبة. وبالمثل نطاقات معلنة في الوثائق لا يتحقق منها الخادم في كل عملية ليست أمنًا بل ديكورًا يمنح شعورًا كاذبًا.",
          en: "401 means no valid identity and 403 means identity without permission; confusing them misleads clients and monitoring. Likewise, scopes declared in docs but not enforced per operation are not security but decoration giving false comfort.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "مصفوفة اختيار مصادقة لمنتج تعليمي",
          en: "An authentication selection matrix for a learning product",
        },
        prompt: {
          ar: "لمنصة تعليمية فيها موقع متصفح وتطبيق جوّال ومطوّرون خارجيون يستهلكون واجهة تقارير وخدمة شهادات داخلية، حدّد نمط المصادقة لكل عميل مع عمر الرموز والنطاقات وآلية الإلغاء، وبرّر كل اختيار بجملة واحدة، واذكر ما ترفضه صراحة لكل حالة.",
          en: "For a learning platform with a browser site, a mobile app, external developers consuming a reports API, and an internal certificate service, specify the auth pattern per client with token lifetimes, scopes, and revocation, justify each in one sentence, and state what you explicitly reject per case.",
        },
        requirements: {
          ar: [
            "أربعة عملاء بأربعة أنماط مبررة بنوع العميل لا بالموضة.",
            "عمر رمز وصول بالدقائق وتدوير تحديث مع كشف إعادة استخدام حيث توجد رموز.",
            "نطاقات أقل صلاحية لكل نمط وإلغاء فوري موصوف آليته.",
          ],
          en: [
            "Four clients with four patterns justified by client type, not fashion.",
            "Access-token lifetime in minutes and refresh rotation with reuse detection where tokens exist.",
            "Least-privilege scopes per pattern and a described instant-revocation mechanism.",
          ],
        },
        hint: {
          ar: "اسأل لكل عميل: هل يستطيع حفظ سرّ؟ هل يمثل إنسانًا أم مشروعًا أم خدمة؟ الإجابتان تحددان النمط تقريبًا وحدهما.",
          en: "Ask per client: can it keep a secret? Does it represent a human, a project, or a service? Those two answers nearly determine the pattern alone.",
        },
        solution: {
          language: "text",
          code: `Client            Pattern                          Lifetime / revocation
----------------  -------------------------------  ------------------------------
Browser site      Server session, HttpOnly cookie  Session record deleted =
                  + SameSite=Lax + CSRF token      instant revocation
Mobile app        OAuth Authorization Code + PKCE  Access 10 min; refresh
                  (public client, no secret)       rotates, reuse revokes family
External devs     API key (prefix sk_live_,        Per-key scopes reports:read;
                  hashed storage, scoped)          revoke button = instant
Cert. service     Client Credentials, service      Access 5 min; disable client
                  scopes certs:issue only          or rotate secret to revoke

Explicitly rejected:
- API key embedded in the mobile app (extractable by any user)
- JWT in localStorage on the browser site (one XSS steals it)
- Implicit / Password grants anywhere (RFC 9700 guidance)
- Broad user scopes for the certificate service (one breach = everyone)
Rotation and incident playbook per pattern:
- Session: delete session record + rotate session id on privilege change;
  password change revokes all other sessions, keeps current with notice.
- Mobile refresh family: reuse detection revokes family (see lesson demo);
  support can force re-login per device from an admin console.
- API key: two active keys allowed during rotation (old + new overlap
  7 days), last-used timestamp shown so dead keys are pruned quarterly.
- Service secret: rotate via secret manager, overlap window 1 hour,
  alert if old secret is used after the window closes.
Audit log records every issuance, rotation, revocation, and scope grant
with actor and timestamp; secrets themselves never appear in the log.
Quarterly access review: list every active API key and service
client with owner, scopes, last use, and expiry; revoke anything
ownerless or unused for 180 days, and re-justify every broad scope
in writing. Dormant credentials are breach surface with no benefit,
and the review is where they are found before an attacker finds them.
Break-glass procedure: one documented path to revoke all sessions,
refresh families, and API keys for a compromised account within
minutes, tested twice a year so it works during a real incident.
with actor and timestamp; secrets themselves never appear in the log.`,
          explanation: {
            ar: "كل نمط مربوط بقدرة العميل على حفظ سرّ وبمن يمثله، مع عمر قصير وإلغاء عملي ونطاقات ضيقة ورفض صريح للبدائل الخطرة.",
            en: "Each pattern is tied to the client's ability to keep a secret and whom it represents, with short lifetimes, practical revocation, narrow scopes, and explicit rejection of dangerous alternatives.",
          },
        },
      },
      {
        title: {
          ar: "قائمة تحقق تحقق `JWT` واختباراتها السلبية",
          en: "A JWT verification checklist and its negative tests",
        },
        prompt: {
          ar: "اكتب قائمة تحقق خادم موارد لقبول رمز `JWT` مرتبة بترتيب التنفيذ، ولكل بند اختبار سلبي واحد على الأقل يجب أن يعود `401` أو `403`، بما يشمل الخوارزمية والمُصدِر والجمهور والانتهاء والنطاق وإعادة استخدام رمز التحديث.",
          en: "Write a resource-server checklist for accepting a JWT in execution order, with at least one negative test per item that must return 401 or 403, covering algorithm, issuer, audience, expiry, scope, and refresh-token reuse.",
        },
        requirements: {
          ar: [
            "ترتيب يبدأ بشكل الرمز والتوقيع قبل أي ثقة بالمطالبات.",
            "اختبارات سلبية: `alg=none` وتوقيع مزوّر وجمهور خاطئ ومنتهٍ ونطاق ناقص.",
            "إعادة استخدام رمز تحديث مدوَّر تبطل العائلة وتسجّل حدثًا أمنيًا.",
          ],
          en: [
            "Order starting with token shape and signature before trusting any claim.",
            "Negative tests: alg=none, forged signature, wrong audience, expired, missing scope.",
            "Reusing a rotated refresh token revokes the family and logs a security event.",
          ],
        },
        hint: {
          ar: "لا تقرأ أي مطالبة لاتخاذ قرار قبل إثبات التوقيع؛ فالحمولة قبل التحقق مجرد ادعاء من مرسل مجهول.",
          en: "Read no claim for a decision before proving the signature; before verification the payload is merely an anonymous sender's assertion.",
        },
        solution: {
          language: "text",
          code: `JWT acceptance checklist (in order)        Negative test -> expected
-----------------------------------------  ------------------------------
1. Three Base64url parts, size bounded     Malformed token        -> 401
2. alg is exactly the pinned algorithm     alg=none / HS-vs-RS    -> 401
3. Signature verifies with issuer key      Tampered payload       -> 401
   (kid resolved from trusted JWKS only)   Unknown/forged kid     -> 401
4. iss equals our authorization server     Foreign issuer         -> 401
5. aud includes this API                   Token for other API    -> 401
6. exp/nbf valid (small clock leeway)      Expired token          -> 401
7. scope/role covers this operation        progress:read on POST  -> 403
8. Subject still active / not denylisted   Suspended account      -> 403

Refresh: each use rotates; presenting an already-rotated refresh
token revokes the whole family, forces re-login, logs a security
event with subject, client, and timestamp (never the token itself).`,
          explanation: {
            ar: "تحقق متسلسل من الشكل إلى الصلاحية، كل بند له اختبار سلبي متوقع الرمز، وتدوير تحديث يكشف السرقة بدل الاكتفاء بانتهاء العمر.",
            en: "Sequential verification from shape to permission, each item with an expected-status negative test, and refresh rotation that detects theft instead of relying on expiry alone.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نوع العميل يحدد نمط المصادقة: متصفحك جلسة وملف `HttpOnly` و`CSRF`، والجوّال والواجهات المنفصلة `PKCE`، والمطوّر مفتاح `API`، والخدمة `Client Credentials`.",
      "ملف الجلسة `HttpOnly`+`Secure`+`SameSite` مع رمز `CSRF` للكتابات يعطي إلغاءً فوريًا ومقاومة سرقة لا يوفرها رمز في `localStorage`.",
      "مفاتيح `API` أسرار مشاريع: بادئة تعريف وعشوائية قوية وتخزين مجزّأ ونطاقات وإلغاء فوري، ولا تُضمَّن في عميل عام أبدًا.",
      "`JWT` ترميز موقّع لا إخفاء؛ تحقق من الخوارزمية والتوقيع و`iss` و`aud` و`exp` والنطاق، واجعله قصير العمر مع تحديث دوّار كاشف للسرقة.",
      "`OAuth 2.0` تفويض محدود النطاق بموافقة، وتدفقه الحديث `Authorization Code + PKCE`؛ الضمني وكلمة المرور محظوران عمليًا، والهوية طبقة `OpenID Connect`.",
    ],
    takeawaysEn: [
      "Client type determines the pattern: your browser gets session + HttpOnly cookie + CSRF, mobile and separate frontends get PKCE, developers get API keys, services get Client Credentials.",
      "An HttpOnly+Secure+SameSite session cookie with a CSRF token on writes gives instant revocation and theft resistance no localStorage token provides.",
      "API keys are project secrets: identifying prefix, strong randomness, hashed storage, scopes, instant revocation—and never embedded in a public client.",
      "A JWT is signed encoding, not hiding; verify algorithm, signature, iss, aud, exp, and scope, keep it short-lived, and rotate refresh tokens to detect theft.",
      "OAuth 2.0 is scoped delegated access with consent; its modern flow is Authorization Code + PKCE, Implicit and Password grants are effectively banned, and identity is the OpenID Connect layer.",
    ],
    glossary: [
      {
        term: "PKCE",
        definition: {
          ar: "امتداد يربط طلب التفويض بسرّ مؤقت (`code_verifier`) فلا يستطيع معترض الشيفرة تبديلها برموز.",
          en: "An extension binding the authorization request to a one-time secret (code_verifier) so a code interceptor cannot exchange it.",
        },
      },
      {
        term: "Refresh Token Rotation",
        definition: {
          ar: "إصدار رمز تحديث جديد عند كل استخدام وإبطال القديم، فيكشف ظهور القديم ثانية سرقةً تستوجب إبطال العائلة.",
          en: "Issuing a new refresh token on each use and invalidating the old, so the old one's reappearance reveals theft and triggers family revocation.",
        },
      },
      {
        term: "Scope",
        definition: {
          ar: "نطاق صلاحية محدود يمنحه الرمز أو المفتاح لعمليات بعينها، يتحقق منه الخادم في كل طلب.",
          en: "A limited permission range granted to a token or key for specific operations, enforced by the server on every request.",
        },
      },
      {
        term: "CSRF",
        definition: {
          ar: "تزوير طلب عبر موقع آخر يستغل إرسال المتصفح التلقائي لملف الجلسة، ويُصدّ برمز مرتبط بالجلسة و`SameSite`.",
          en: "Cross-site request forgery exploiting the browser's automatic session-cookie sending, blocked by a session-bound token and SameSite.",
        },
      },
      {
        term: "Public Client",
        definition: {
          ar: "عميل لا يستطيع حفظ سرّ (جوّال أو واجهة متصفح) فيستخدم `PKCE` بلا سرّ عميل ورموزًا دوّارة.",
          en: "A client unable to keep a secret (mobile or browser frontend), using PKCE without a client secret and rotating tokens.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// jwt-structure-and-refresh-rotation-demo.js - run: node <file>
// Decodes a JWT structure WITHOUT trusting it, then simulates rotating
// refresh tokens with reuse detection. No real secrets anywhere.

function base64urlDecode(part) {
  const padded = part.replace(/-/g, "+").replace(/_/g, "/");
  return Buffer.from(padded, "base64").toString("utf8");
}

// A placeholder token shape (header.payload.signature). The signature
// here is fake on purpose: decoding is NOT verification.
const header = { alg: "RS256", typ: "JWT", kid: "key-2026-01" };
const payload = {
  iss: "https://auth.example.com",
  aud: "https://api.example.com",
  sub: "user-42",
  scope: "progress:read progress:write",
  exp: 1893456000,
};
const encode = (obj) =>
  Buffer.from(JSON.stringify(obj)).toString("base64url");
const token = encode(header) + "." + encode(payload) + ".PLACEHOLDER_SIG";

const [h, p] = token.split(".");
console.log("header :", JSON.parse(base64urlDecode(h)));
console.log("payload:", JSON.parse(base64urlDecode(p)));
console.log("WARNING: decoded claims are untrusted until the signature,");
console.log("iss, aud, exp, and scope are verified by a mature library.");

// --- Refresh-token rotation with reuse detection (simulation) ---
const families = new Map(); // familyId -> { current, revoked }

function issueFamily(id) {
  families.set(id, { current: id + "-refresh-1", generation: 1, revoked: false });
  return families.get(id).current;
}

function refresh(id, presented) {
  const fam = families.get(id);
  if (!fam || fam.revoked) return "REJECTED: family revoked, re-login";
  if (presented !== fam.current) {
    fam.revoked = true; // an old token reappeared: probable theft
    return "REUSE DETECTED: whole family revoked, security event logged";
  }
  fam.generation += 1;
  fam.current = id + "-refresh-" + fam.generation;
  return "OK: rotated to " + fam.current;
}

const first = issueFamily("family-A");
console.log(refresh("family-A", first));        // legitimate rotation
console.log(refresh("family-A", first));        // attacker replays old token
console.log(refresh("family-A", "family-A-refresh-2")); // even current is dead


// --- Scope enforcement: a valid token still needs the right scope ---
function requireScope(tokenPayload, needed) {
  const granted = new Set((tokenPayload.scope || "").split(" ").filter(Boolean));
  return granted.has(needed)
    ? "ALLOW " + needed
    : "403 INSUFFICIENT_SCOPE (needs " + needed + ")";
}
console.log(requireScope(payload, "progress:write"));
console.log(requireScope(payload, "admin:users"));

// --- API key storage: keep only a hash + display prefix, never plaintext ---
const crypto = require("node:crypto");
function hashApiKey(presentedKey) {
  return crypto.createHash("sha256").update(presentedKey).digest("hex");
}
const storedKeyRecord = {
  prefix: "sk_live_",
  last4: "9f2c",
  hash: hashApiKey("sk_live_PLACEHOLDER_NOT_A_REAL_KEY"),
  scopes: ["reports:read"],
  revoked: false,
};
function verifyApiKey(presentedKey, record) {
  if (record.revoked) return "401 KEY_REVOKED";
  const ok = crypto.timingSafeEqual(
    Buffer.from(hashApiKey(presentedKey)),
    Buffer.from(record.hash),
  );
  return ok ? "ALLOW scopes=" + record.scopes.join(",") : "401 BAD_KEY";
}
console.log(verifyApiKey("sk_live_PLACEHOLDER_NOT_A_REAL_KEY", storedKeyRecord));
console.log(verifyApiKey("sk_live_WRONG_PLACEHOLDER", storedKeyRecord));
console.log("stored record has no plaintext key:",
  !JSON.stringify(storedKeyRecord).includes("PLACEHOLDER_NOT_A_REAL"));

// Output:
// header : { alg: 'RS256', typ: 'JWT', kid: 'key-2026-01' }
// payload: { iss: ..., aud: ..., sub: 'user-42', scope: ..., exp: ... }
// WARNING: decoded claims are untrusted until ...
// OK: rotated to family-A-refresh-2
// REUSE DETECTED: whole family revoked, security event logged
// REJECTED: family revoked, re-login`,
    quiz: [
      {
        questionAr:
          "ضمّن فريق مفتاح `API` بصلاحيات كاملة داخل تطبيق جوّال عام «لأن الواجهة تحتاجه»، فبدأت طلبات غريبة تستهلك الحصة باسم المشروع. ما التشخيص والإصلاح؟",
        questionEn:
          "A team embedded a full-permission API key in a public mobile app 'because the API needs it', and strange requests began consuming quota as the project. What is the diagnosis and fix?",
        optionsAr: [
          "المفتاح قصير جدًا؛ إطالته تجعله غير قابل للاستخراج من التطبيق",
          "سرّ مشروع في عميل عام ليس سرًّا ويستخرجه أي مستخدم؛ ألغِ المفتاح وانتقل لتدفق مستخدم `Authorization Code + PKCE` برموز قصيرة دوّارة",
          "المشكلة غياب `CORS`؛ تفعيله يمنع استخراج المفاتيح من التطبيقات",
          "يكفي تشفير المفتاح داخل التطبيق بمفتاح آخر مضمّن معه",
        ],
        optionsEn: [
          "The key is too short; lengthening it makes it unextractable from the app",
          "A project secret in a public client is not secret and any user extracts it; revoke the key and move to a user flow, Authorization Code + PKCE with short rotating tokens",
          "The problem is missing CORS; enabling it prevents key extraction from apps",
          "Encrypting the key inside the app with another embedded key suffices",
        ],
        answer: 1,
        explanationAr:
          "الطول والتشفير بمفتاح مضمّن لا يغيران أن العميل العام بيد المستخدم؛ `CORS` سياسة متصفح لا تحمي أسرارًا. الحل إلغاء المفتاح المكشوف ونمط عميل عام بلا سرّ.",
        explanationEn:
          "Length and encryption with an embedded key do not change that a public client is in the user's hands; CORS is a browser policy, not secret protection. Revoke the exposed key and use a secretless public-client pattern.",
      },
      {
        questionAr:
          "يخزّن موقع رمز وصول `JWT` عمره 7 أيام في `localStorage` بلا رمز تحديث. ما أخطر نتيجة عملية عند ثغرة `XSS` واحدة؟",
        questionEn:
          "A site stores a 7-day JWT access token in localStorage with no refresh token. What is the gravest practical consequence of one XSS flaw?",
        optionsAr: [
          "يتعطل الموقع حتى ينتهي الرمز بعد 7 أيام",
          "لا خطر لأن `JWT` مشفّر فلا يستطيع المهاجم قراءة محتواه",
          "الخطر مقصور على تغيير ألوان الصفحة في متصفح الضحية",
          "يقرأ المهاجم الرمز ويرسله لخادمه فينتحل المستخدم أسبوعًا كاملًا دون وسيلة إلغاء فورية",
        ],
        optionsEn: [
          "The site breaks until the token expires in 7 days",
          "No risk because a JWT is encrypted so the attacker cannot read it",
          "Risk is limited to changing page colors in the victim's browser",
          "The attacker reads the token, exfiltrates it, and impersonates the user for a full week with no instant revocation",
        ],
        answer: 3,
        explanationAr:
          "`JWT` مرمّز لا مشفّر، و`localStorage` مقروء لأي شيفرة تعمل في الصفحة، والعمر الطويل بلا إلغاء يمدد الاختراق أسبوعًا. خيار الألوان يصف `XSS` بلا سرقة رمز، والتعطل ليس نتيجة سرقة صامتة.",
        explanationEn:
          "A JWT is encoded, not encrypted, localStorage is readable by any script running in the page, and long life without revocation extends the breach for a week. The colors option describes XSS without token theft, and downtime is not the result of silent theft.",
      },
      {
        questionAr:
          "وصل طلب برمز `JWT` توقيعه صحيح لكن `aud` يشير لواجهة تقارير أخرى و`scope` لا يشمل الكتابة، والعملية كتابة تقدم. ما الرد الصحيح؟",
        questionEn:
          "A request arrives with a correctly signed JWT whose aud points to a different reports API and whose scope excludes writing, while the operation writes progress. What is the correct response?",
        optionsAr: [
          "الرفض: جمهور خاطئ يعني الرمز ليس لهذه الواجهة أصلًا، والنطاق الناقص يمنع الكتابة؛ التوقيع الصحيح وحده لا يكفي",
          "القبول لأن التوقيع صحيح والمُصدِر موثوق",
          "القبول مع تسجيل تحذير ومراجعة النطاقات لاحقًا",
          "تحويل الطلب تلقائيًا لواجهة التقارير صاحبة الجمهور",
        ],
        optionsEn: [
          "Reject: wrong audience means the token is not for this API at all, and missing scope bars writing; a valid signature alone never suffices",
          "Accept because the signature is valid and the issuer trusted",
          "Accept with a logged warning and review scopes later",
          "Automatically forward the request to the reports API owning the audience",
        ],
        answer: 0,
        explanationAr:
          "التحقق سلسلة كاملة: توقيع ومُصدِر وجمهور وانتهاء ونطاق. كسر أي حلقة رفض، وإعادة التوجيه التلقائي يسرّب الطلب لخدمة لم يقصدها العميل.",
        explanationEn:
          "Verification is a full chain: signature, issuer, audience, expiry, scope. Any broken link rejects, and auto-forwarding leaks the request to a service the client never intended.",
      },
      {
        questionAr:
          "خدمة شهادات داخلية تحتاج إصدار شهادة عند إتمام دورة، واقترح مطوّر منحها نطاقات مستخدم كاملة «حتى لا تعترضها الصلاحيات». ما البديل السليم؟",
        questionEn:
          "An internal certificate service must issue a certificate on course completion, and a developer proposes granting it full user scopes 'so permissions never block it'. What is the sound alternative?",
        optionsAr: [
          "منحها حساب مدير عام لأنها خدمة داخلية موثوقة",
          "مشاركة مفتاح `API` الخاص بالمطوّرين معها لتقليل عدد الأسرار",
          "`Client Credentials` بهوية خدمة مستقلة ونطاق ضيق مثل `certs:issue` فقط، مع تدقيق كل إصدار وإمكان تعطيل العميل فورًا",
          "إلغاء المصادقة عن نقاط الشهادات لأنها داخلية الشبكة",
        ],
        optionsEn: [
          "Grant it a general admin account because it is a trusted internal service",
          "Share the developers' API key with it to reduce secret count",
          "Client Credentials with an independent service identity and a narrow scope like certs:issue only, auditing every issuance and allowing instant client disablement",
          "Remove authentication from certificate endpoints because they are network-internal",
        ],
        answer: 2,
        explanationAr:
          "أقل صلاحية للخدمات أيضًا: هوية مستقلة قابلة للتعطيل والتدقيق ونطاق واحد لازم. الحساب العام والمفتاح المشترك وإلغاء المصادقة يجعلون اختراق خدمة واحدة اختراقًا للكل.",
        explanationEn:
          "Least privilege applies to services too: an independent, disableable, auditable identity with the one needed scope. Admin accounts, shared keys, and no auth turn one service breach into everyone's breach.",
      },
    ],
  },
  {
    slug: "api-rate-limiting-quotas",
    titleAr: "تحديد المعدل والحصص: حماية الواجهة بعدل وشفافية",
    titleEn:
      "Rate limiting and quotas: protecting the API fairly and transparently",
    summaryAr:
      "تصميم تحديد معدل (`Rate Limiting`) وحصص (`Quotas`) يحمي الواجهة من الإساءة والانهيار دون معاقبة الاستخدام المشروع: خوارزميات دلو الرموز (`Token Bucket`) والدلو المسرّب (`Leaky Bucket`) والنافذة المنزلقة (`Sliding Window`) ومتى تختار كلًا منها، والرد القياسي `429 Too Many Requests` مع `Retry-After` وترويسات `RateLimit`، والعدالة بين مفاتيح `API` وعناوين `IP` والمستخدمين، والتمييز بين هجوم حقيقي ودفعة مشروعة (`Burst`) كإطلاق منتج أو مزامنة ليلية، مع حدود متدرجة بحسب العملية والخطة وتكلفة الطلب لا عدده فقط.",
    summaryEn:
      "Designing rate limiting and quotas that protect the API from abuse and collapse without punishing legitimate use: token bucket, leaky bucket, and sliding-window algorithms and when to choose each, the standard 429 Too Many Requests response with Retry-After and RateLimit headers, fairness across API keys, IP addresses, and users, and distinguishing a real attack from a legitimate burst such as a product launch or nightly sync, with tiered limits by operation, plan, and request cost—not count alone.",
    duration: "130 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc9110.html",
    prerequisitesAr: [
      "إتمام الوحدتين الأولى والثانية من دورة `REST/OpenAPI` ودرس المصادقة السابق؛ فالحدود تُربط غالبًا بمفتاح أو مستخدم مصادق عليه.",
      "إتمام دورة باك إند (`Node.js` أو `Django`)؛ هذه الدورة تخصص يليهما في المسار الموجّه، وتفترض فهم الخادم وقاعدة البيانات والتخزين المؤقت الأساسي.",
      "معرفة رموز الحالة والترويسات، خصوصًا الفرق بين أخطاء العميل `4xx` وأخطاء الخادم `5xx` عند تصميم رد الرفض.",
    ],
    prerequisitesEn: [
      "Units 1–2 of this REST/OpenAPI course and the previous authentication lesson; limits usually bind to an authenticated key or user.",
      "A backend course (Node.js or Django); this course is a specialization following them in the guided path and assumes server, database, and basic caching fluency.",
      "Status codes and headers, especially the 4xx client-error versus 5xx server-error distinction when designing the rejection response.",
    ],
    objectivesAr: [
      "شرح الفرق بين تحديد المعدل اللحظي والحصص الدورية وحدود التزامن، ومتى تحتاج كلًا منها.",
      "مقارنة `Token Bucket` و`Leaky Bucket` والنافذة الثابتة والمنزلقة من حيث الدفعات والعدالة وكلفة التنفيذ الموزع.",
      "تصميم رد `429` كامل: `Retry-After` وترويسات `RateLimit` وجسم خطأ ثابت وإرشاد إعادة محاولة بتراجع أسي (`Backoff`) مع اهتزاز (`Jitter`).",
      "اختيار مفتاح الحد (`Key`) بعدل: مفتاح `API` أو مستخدم أو `IP`، والتعامل مع `NAT` والوكلاء والعناوين المشتركة.",
      "معايرة الحدود من بيانات الاستخدام الحقيقي وتمييز الإساءة من الدفعات المشروعة دون خنق النمو.",
    ],
    objectivesEn: [
      "Explain the difference between instantaneous rate limits, periodic quotas, and concurrency limits, and when each is needed.",
      "Compare token bucket, leaky bucket, and fixed/sliding windows on bursts, fairness, and distributed implementation cost.",
      "Design a complete 429 response: Retry-After, RateLimit headers, a fixed error body, and exponential-backoff-with-jitter retry guidance.",
      "Choose the limit key fairly—API key, user, or IP—and handle NAT, proxies, and shared addresses.",
      "Calibrate limits from real usage data and distinguish abuse from legitimate bursts without throttling growth.",
    ],
    explanationAr: [
      "واجهة بلا حدود دعوة مفتوحة لثلاث كوارث: عميل واحد معطّل يعيد المحاولة بلا توقف فيسقط الخدمة على الجميع، ومهاجم يجرب كلمات مرور أو يكشط بياناتك بلا كلفة، وفاتورة بنية تحتية تنفجر بسبب تكامل واحد سيئ التصميم. تحديد المعدل ليس عقابًا بل عقد عدالة وشفافية: كل عميل يعرف حصته، ويعرف كم تبقى له، ويعرف متى يعيد المحاولة، ولا يستطيع مستهلك واحد احتكار مورد مشترك. ولاحظ الفروق: تحديد المعدل يضبط السرعة اللحظية (طلبات في الدقيقة)، والحصص تضبط الحجم الدوري (طلبات أو وحدات في الشهر بحسب الخطة)، وحدود التزامن تضبط الطلبات المتوازية الجارية الآن — وقد تحتاج الثلاثة معًا لعمليات مختلفة الكلفة.",
      "الخوارزمية الافتراضية الأفضل غالبًا هي دلو الرموز (`Token Bucket`): دلو سعته `B` يمتلئ بمعدل `R` رمزًا في الثانية، وكل طلب يستهلك رمزًا (أو أكثر بحسب كلفته)، فإذا فرغ الدلو رُفض الطلب. جماله أنه يسمح بدفعة مشروعة حتى سعة الدلو بعد فترة هدوء، ثم يفرض المعدل المتوسط على المدى الطويل — بالضبط سلوك عميل حقيقي يزامن دفعة ثم يهدأ. الدلو المسرّب (`Leaky Bucket`) بالمقابل يصرّف الطلبات بمعدل ثابت كطابور، فينعّم الحركة تمامًا لكنه يضيف زمن انتظار ويرفض أو يؤخر الدفعات؛ يناسب حماية نظام خلفي هش يحتاج إيقاعًا ثابتًا. والنافذة الثابتة (100 طلب كل دقيقة تقويمية) بسيطة لكنها تسمح بضعف الحد عند حدود النافذة، والنافذة المنزلقة أدق لكنها أكلف تخزينًا وحسابًا خصوصًا موزعة على نسخ كثيرة.",
      "حين يُرفض طلب، الرد جزء من العقد لا تفصيل داخلي: رمز `429 Too Many Requests` من `RFC 9110`، وترويسة `Retry-After` تخبر العميل كم ثانية ينتظر (أو تاريخًا)، وترويسات `RateLimit` القياسية الناشئة (`RateLimit-Limit` و`RateLimit-Remaining` و`RateLimit-Reset`) تعلن الحد والمتبقي وموعد التجديد قبل الرفض وبعده حتى يضبط العميل إيقاعه استباقيًا، وجسم خطأ ثابت الشكل برمز آلي مثل `RATE_LIMITED`. وعلّم عملاءك — في الوثائق وأمثلة الشيفرة — إعادة المحاولة بتراجع أسي مع اهتزاز عشوائي (`Exponential Backoff + Jitter`) واحترام `Retry-After` دائمًا؛ فإعادة المحاولة الفورية المتزامنة من آلاف العملاء عند انقضاء الحد تصنع موجة صدمة جديدة (`Thundering Herd`) تسقط الخدمة التي تعافت للتو.",
      "أصعب قرار هو مفتاح العدّ ومن يُحاسَب: عنوان `IP` وحده ظالم خلف `NAT` شركة أو جامعة أو شبكة جوّال حيث يتشارك آلاف المستخدمين عنوانًا واحدًا، وقابل للتجاوز بتدوير العناوين؛ ومفتاح `API` أو معرّف المستخدم أدق للعملاء المصادق عليهم، مع حد `IP` أخشن كشبكة أمان ضد الإساءة المجهولة وتجريب بيانات الدخول. وراعِ كلفة العملية لا عددها فقط: بحث ثقيل أو تقرير أو إرسال بريد أغلى من قراءة مخزنة، فامنحها أوزانًا أو حدودًا خاصة أشد، وحدودًا أشد بكثير لنقاط المصادقة وإعادة تعيين كلمة المرور. وأخيرًا عايِر من البيانات: راقب توزيع الاستخدام المشروع واجعل الحد فوق ذيله المعتاد بهامش، وراجع ردود `429` بانتظام؛ فحدّ يرفض عملاء شرعيين يوميًا ليس حماية بل عطل منتج متنكر.",
    ],
    explanationEn: [
      "An unlimited API invites three disasters: one broken client retrying without pause and dropping the service for everyone, an attacker trying passwords or scraping your data at no cost, and an infrastructure bill exploding because of one badly designed integration. Rate limiting is not punishment but a fairness and transparency contract: every client knows its allowance, knows how much remains, knows when to retry, and no single consumer can monopolize a shared resource. Note the distinctions: rate limits govern instantaneous speed (requests per minute), quotas govern periodic volume (requests or units per month by plan), and concurrency limits govern parallel in-flight requests—and you may need all three for operations of different cost.",
      "The best default algorithm is usually the token bucket: a bucket of capacity B refills at R tokens per second, each request spends a token (or more by cost), and an empty bucket rejects. Its beauty is allowing a legitimate burst up to capacity after a quiet period, then enforcing the long-term average—exactly how a real client syncs a batch then idles. The leaky bucket instead drains requests at a fixed rate like a queue, smoothing traffic completely but adding latency and delaying or rejecting bursts; it suits protecting a fragile backend needing a steady rhythm. A fixed window (100 requests per calendar minute) is simple but allows double the limit at window boundaries, while a sliding window is more precise but costlier in storage and computation, especially distributed across many replicas.",
      "When a request is rejected, the response is part of the contract, not an internal detail: status 429 Too Many Requests from RFC 9110, a Retry-After header telling the client how many seconds to wait (or a date), the emerging standard RateLimit headers (RateLimit-Limit, RateLimit-Remaining, RateLimit-Reset) announcing limit, remaining, and reset time before and after rejection so clients pace themselves proactively, and a fixed-shape error body with a machine code like RATE_LIMITED. Teach your clients—in docs and code samples—to retry with exponential backoff plus jitter and to always honor Retry-After; synchronized immediate retries from thousands of clients when the limit lifts create a thundering herd that drops the just-recovered service again.",
      "The hardest decision is the counting key and who gets charged: IP address alone is unjust behind a company, university, or mobile NAT where thousands share one address, and bypassable by rotating addresses; an API key or user ID is more precise for authenticated clients, with a coarser IP limit as a safety net against anonymous abuse and credential stuffing. Weigh operation cost, not just count: heavy search, a report, or sending email costs more than a cached read, so give them weights or stricter dedicated limits, and far stricter limits on authentication and password-reset endpoints. Finally calibrate from data: observe the legitimate usage distribution, set limits above its usual tail with margin, and review 429 responses regularly; a limit rejecting legitimate clients daily is not protection but a product outage in disguise.",
    ],
    sections: [
      {
        title: {
          ar: "الخوارزميات: دلو رموز للدفعات ودلو مسرّب للتنعيم ونوافذ للبساطة",
          en: "Algorithms: token bucket for bursts, leaky bucket for smoothing, windows for simplicity",
        },
        paragraphs: {
          ar: [
            "اختر الخوارزمية من سلوك العميل المشروع لا من سهولة التنفيذ فقط. عميل مزامنة يرسل 200 طلب في ثوانٍ ثم يصمت ساعة يحتاج دلو رموز بسعة تستوعب دفعته ومعدل تعبئة يضبط متوسطه الشهري؛ ولو فرضت عليه نافذة ثابتة ضيقة لرفضت عمله المشروع كل صباح. بالمقابل، بوابة ترسل إلى نظام دفع خلفي لا يحتمل أكثر من 10 طلبات في الثانية تحتاج تنعيمًا صارمًا بدلو مسرّب أو حد تزامن، لأن الدفعة نفسها هي الخطر هناك. وفي الأنظمة الموزعة، تذكّر أن عدّادًا في ذاكرة كل نسخة خادم يعني أن الحد الفعلي يساوي الحد المعلن مضروبًا في عدد النسخ؛ استخدم مخزنًا مشتركًا مثل `Redis` بعمليات ذرية (`Atomic`) أو حدًّا محليًا مقسومًا بوعي، واقبل تقريبًا مدروسًا مقابل زمن استجابة أقل إن كانت الحماية تقريبية بطبيعتها.",
            "أضف أوزان كلفة منذ التصميم: طلب قراءة مخزنة يستهلك رمزًا، وبحث غير مفهرس أو توليد تقرير يستهلك 10 أو 25، وإرسال بريد أو رسالة له حد خاص أشد لأنه مورد خارجي مكلف وقابل للإساءة. وطبّق حدودًا متطبقة: حد عام لكل مفتاح، وحد أشد لكل عملية حساسة، وحد تزامن يمنع عميلًا واحدًا من حجز كل عمال الخادم بطلبات بطيئة متوازية. ووثّق كل ذلك في `OpenAPI` والوثائق البشرية: الحد وقيمته ووحدة زمنه وترويسات الرد وسلوك إعادة المحاولة المتوقع؛ فحدّ غير موثق يفاجئ العملاء في الإنتاج ويولّد تذاكر دعم بدل تكاملات منضبطة.",
          ],
          en: [
            "Choose the algorithm from legitimate client behavior, not implementation ease alone. A sync client sending 200 requests in seconds then silent for an hour needs a token bucket whose capacity absorbs its burst and whose refill rate governs its monthly average; a narrow fixed window would reject its legitimate work every morning. Conversely, a gateway forwarding to a payment backend tolerating at most 10 requests per second needs strict smoothing via leaky bucket or a concurrency limit, because the burst itself is the danger there. In distributed systems, remember a counter in each replica's memory means the effective limit equals the declared limit times replica count; use a shared store like Redis with atomic operations, or a consciously divided local limit, accepting deliberate approximation for lower latency when protection is inherently approximate.",
            "Add cost weights from the design stage: a cached read spends one token, unindexed search or report generation spends 10 or 25, and sending email or SMS gets its own stricter limit as a costly, abusable external resource. Apply layered limits: a general per-key limit, stricter per-sensitive-operation limits, and a concurrency limit preventing one client from occupying all server workers with parallel slow requests. Document all of it in OpenAPI and human docs: the limit, its value, time unit, response headers, and expected retry behavior; an undocumented limit surprises clients in production and generates support tickets instead of disciplined integrations.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `// Token bucket per API key: burst capacity + steady refill + cost weights.
// In production the state lives in Redis with atomic updates; the math
// below is identical. Time is injected so behavior is testable.
class TokenBucket {
  constructor({ capacity, refillPerSecond }) {
    this.capacity = capacity;           // max burst, e.g. 120
    this.refillPerSecond = refillPerSecond; // steady rate, e.g. 2/sec
    this.tokens = capacity;
    this.updatedAtMs = null;
  }

  tryConsume(cost, nowMs) {
    if (this.updatedAtMs === null) this.updatedAtMs = nowMs;
    const elapsedSec = (nowMs - this.updatedAtMs) / 1000;
    this.tokens = Math.min(
      this.capacity,
      this.tokens + elapsedSec * this.refillPerSecond,
    );
    this.updatedAtMs = nowMs;

    if (this.tokens >= cost) {
      this.tokens -= cost;
      return { allowed: true, remaining: Math.floor(this.tokens) };
    }
    const deficit = cost - this.tokens;
    const retryAfterSec = Math.ceil(deficit / this.refillPerSecond);
    return { allowed: false, remaining: 0, retryAfterSec };
  }
}

const buckets = new Map(); // apiKeyId -> TokenBucket
function limitFor(apiKeyId, operation) {
  if (!buckets.has(apiKeyId)) {
    buckets.set(apiKeyId, new TokenBucket({ capacity: 120, refillPerSecond: 2 }));
  }
  const cost = operation === "report" ? 25 : operation === "search" ? 5 : 1;
  return buckets.get(apiKeyId).tryConsume(cost, Date.now());
}

// limitFor("key-7", "read")   -> { allowed: true,  remaining: 119 }
// ...after the bucket empties:
// limitFor("key-7", "report") -> { allowed: false, remaining: 0, retryAfterSec: 13 }`,
          explanation: {
            ar: "دلو رموز بسعة دفعة ومعدل تعبئة ثابت وأوزان كلفة بحسب العملية، يحسب `Retry-After` من العجز ومعدل التعبئة بدل رقم اعتباطي.",
            en: "A token bucket with burst capacity, steady refill, and per-operation cost weights, computing Retry-After from the deficit and refill rate instead of an arbitrary number.",
          },
          expectedOutput: `Burst of 120 reads at once        -> all allowed, remaining reaches 0
121st read immediately            -> rejected, retryAfterSec = 1
Report (cost 25) on empty bucket  -> rejected, retryAfterSec = 13
After 60 quiet seconds            -> bucket refilled to full 120`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابدأ بالمراقبة قبل الرفض",
            en: "Tip: start with observation before rejection",
          },
          body: {
            ar: "شغّل الحدود الجديدة بوضع تسجيل فقط (`Shadow Mode`) أسبوعًا: احسب من كان سيُرفض دون رفض فعلي، وعايِر القيم على الاستخدام المشروع الحقيقي، ثم فعّل الرفض. هكذا تتجنب إطلاق حدّ يخنق أكبر عملائك في يومه الأول.",
            en: "Run new limits in log-only shadow mode for a week: compute who would have been rejected without actually rejecting, calibrate values on real legitimate usage, then enable rejection. This avoids launching a limit that throttles your biggest client on day one.",
          },
        },
      },
      {
        title: {
          ar: "رد `429` الكامل: ترويسات شفافة وإعادة محاولة منضبطة",
          en: "The complete 429 response: transparent headers, disciplined retries",
        },
        paragraphs: {
          ar: [
            "العميل الجيد يضبط إيقاعه قبل أن يُرفض إذا أخبرته: أعد ترويسات `RateLimit-Limit` و`RateLimit-Remaining` و`RateLimit-Reset` مع الردود الناجحة أيضًا، لا مع `429` فقط، فيبطئ مكتبته تلقائيًا قرب الحد. وعند الرفض أضف `Retry-After` بالثواني وجسم خطأ ثابتًا يميز بين حد معدل لحظي وحصة شهرية منتهية وحد تزامن، لأن علاج كل منها مختلف: الانتظار ثوانٍ، أو الترقية/انتظار دورة الفوترة، أو تقليل التوازي. ولا تسرّب في الرد تفاصيل داخلية عن بنيتك أو حدود عملاء آخرين؛ الشفافية عن حصة العميل نفسه، لا عن النظام كله.",
            "في وثائقك وأمثلة الشيفرة علّم إعادة المحاولة الصحيحة: احترم `Retry-After` أولًا، وإلا تراجع أسي بسقف (1 ثم 2 ثم 4 ثوانٍ حتى حد أقصى) مع اهتزاز عشوائي يفك تزامن العملاء، وعدد محاولات محدود، ولا إعادة محاولة لعمليات غير آمنة بلا مفتاح عدم تكرار (`Idempotency-Key` درس لاحق). وراقب من جهتك نسبة `429` لكل عميل وعملية؛ فارتفاع مفاجئ قد يعني هجومًا، أو عميلًا معطّلًا يحتاج تواصلًا، أو حدًّا ضاق بعد نمو مشروع يحتاج إعادة معايرة — والتمييز بينها قرار منتج وأمن معًا لا رد فعل آلي أعمى.",
          ],
          en: [
            "A good client paces itself before rejection if you tell it: return RateLimit-Limit, RateLimit-Remaining, and RateLimit-Reset headers on successful responses too, not only on 429, so its library slows near the limit automatically. On rejection add Retry-After in seconds and a fixed error body distinguishing an instantaneous rate limit, an exhausted monthly quota, and a concurrency limit, because each remedy differs: wait seconds, upgrade or await the billing cycle, or reduce parallelism. Leak no internal architecture details or other clients' limits in the response; transparency covers the client's own allowance, not the whole system.",
            "In docs and code samples teach correct retries: honor Retry-After first, otherwise capped exponential backoff (1, 2, 4 seconds up to a maximum) with random jitter desynchronizing clients, a bounded attempt count, and no retrying unsafe operations without an Idempotency-Key (a later lesson). Monitor the 429 rate per client and operation on your side; a sudden rise may mean an attack, a broken client needing outreach, or a limit tightened by legitimate growth needing recalibration—distinguishing them is a product-and-security decision, not a blind automatic reaction.",
          ],
        },
        code: {
          language: "http",
          snippet: `# Successful response already advertises the allowance
HTTP/1.1 200 OK
Content-Type: application/json
RateLimit-Limit: 120
RateLimit-Remaining: 37
RateLimit-Reset: 41

{"data": [{"id": 7, "title": "REST foundations"}]}

# Rejection: 429 + Retry-After + fixed problem body (RFC 9457 style)
HTTP/1.1 429 Too Many Requests
Content-Type: application/problem+json
Retry-After: 13
RateLimit-Limit: 120
RateLimit-Remaining: 0
RateLimit-Reset: 13

{
  "type": "https://example.com/problems/rate-limited",
  "title": "Too Many Requests",
  "status": 429,
  "detail": "Rate limit exceeded for this API key. Retry after 13 seconds.",
  "code": "RATE_LIMITED",
  "retry_after_seconds": 13
}

# Quota exhaustion is a different code and remedy (upgrade / next cycle):
# 429 with code QUOTA_EXCEEDED and Retry-After until the cycle resets,
# documented distinctly so clients do not busy-retry for a month.`,
          explanation: {
            ar: "ترويسات حدّ مع كل رد ناجح للضبط الاستباقي، و`429` مع `Retry-After` وجسم مشكلة ثابت يميز حد المعدل عن انتهاء الحصة.",
            en: "Limit headers on every successful response for proactive pacing, and a 429 with Retry-After and a fixed problem body distinguishing rate limits from quota exhaustion.",
          },
          expectedOutput: `# Well-behaved client: sees Remaining falling, slows before any 429
# Rejected client: waits Retry-After + jitter, then succeeds
# Quota-exhausted client: stops retrying, surfaces upgrade path to its user`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: `Retry-After` بلا اهتزاز يصنع موجة صدمة",
            en: "Warning: Retry-After without jitter creates a shock wave",
          },
          body: {
            ar: "إذا انتظر عشرة آلاف عميل 13 ثانية بالضبط ثم عادوا معًا، صنعت بنفسك هجوم تزامن على خدمتك المتعافية. وثّق إضافة اهتزاز عشوائي فوق `Retry-After` في أمثلة العميل، ووزّع مواعيد تجديد الحصص بدل لحظة واحدة للجميع.",
            en: "If ten thousand clients wait exactly 13 seconds and return together, you have manufactured a synchronized attack on your recovering service. Document adding random jitter atop Retry-After in client examples, and spread quota reset times instead of one instant for everyone.",
          },
        },
      },
      {
        title: {
          ar: "العدالة والمعايرة: مفاتيح عدّ لا تظلم المشروع ولا ترحم المسيء",
          en: "Fairness and calibration: counting keys that neither wrong the legitimate nor spare the abusive",
        },
        paragraphs: {
          ar: [
            "رتب طبقات العدّ بحسب قوة الهوية: للعملاء المصادق عليهم عدّ بمفتاح `API` أو المستخدم لأنه الهوية الاقتصادية الحقيقية، وأضف حد مستخدم داخل المشروع حتى لا يخنق موظف واحد فريقه، وحد `IP` أخشن للطلبات المجهولة ونقاط المصادقة حيث لا هوية بعد. احذر ترويسة `X-Forwarded-For` المزوّرة: لا تثق بها إلا من وكلاء تعرفهم وتضبط عددهم، وإلا تجاوز المهاجم حد `IP` بتغيير ترويسة. وانتبه لشبكات `NAT` المشتركة في الجامعات وشركات الاتصالات؛ حد `IP` ضيق هناك يعاقب آلاف الأبرياء بسبب مسيء واحد، فاجعله واسعًا كشبكة أمان واعتمد على هوية المصادقة للعدالة الدقيقة.",
            "المعايرة عملية مستمرة لا رقم يُخترع يوم الإطلاق: قس توزيع طلبات العملاء المشروعين لكل عملية (المتوسط والذيل العالي كالمئوي 99)، واجعل الحد فوق الذيل بهامش نمو، وراجع أكبر المستهلكين شهريًا، واربط الحصص بالخطط التجارية بشفافية حتى يصبح الحد منتجًا لا مفاجأة. وميّز الإساءة بأنماطها: تجريب بيانات دخول بسرعة وتنوع، وكشط منهجي لكل المعرفات، وطلبات بأخطاء كثيرة — مقابل دفعة مشروعة بعد إطلاق أو مزامنة مجدولة تعرف توقيتها. والجدول التالي يلخص قرارات التصميم التي يجب حسمها وتوثيقها قبل تفعيل أي حد في الإنتاج.",
          ],
          en: [
            "Layer counting by identity strength: for authenticated clients count by API key or user, the real economic identity; add a per-user limit inside a project so one employee cannot throttle their team; and a coarser IP limit for anonymous requests and authentication endpoints where no identity exists yet. Beware forged X-Forwarded-For: trust it only from proxies you know with a configured hop count, or an attacker bypasses the IP limit by changing a header. Mind shared NAT in universities and carriers; a tight IP limit there punishes thousands of innocents for one abuser, so keep it wide as a safety net and rely on authenticated identity for precise fairness.",
            "Calibration is continuous, not a number invented at launch: measure legitimate clients' request distribution per operation (mean and high tail such as the 99th percentile), set limits above the tail with growth margin, review top consumers monthly, and tie quotas to commercial plans transparently so limits are a product, not a surprise. Recognize abuse by pattern: fast varied credential attempts, systematic scraping of every identifier, many-error requests—versus a legitimate burst after a launch or a scheduled sync whose timing you know. The table below summarizes design decisions to settle and document before enabling any production limit.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `# Rate-limit policy as reviewed configuration (values illustrative;
# calibrate from your own legitimate-usage distribution before enabling)
rate_limits:
  shadow_mode_days: 7          # log would-reject decisions first
  layers:
    - key: api_key             # primary fairness identity
      algorithm: token_bucket
      capacity: 120            # burst allowance
      refill_per_second: 2     # 120/min steady state
      cost_weights: { read: 1, search: 5, report: 25 }
    - key: user_within_project # one member cannot starve the team
      algorithm: token_bucket
      capacity: 60
      refill_per_second: 1
    - key: ip                  # coarse safety net, NAT-aware
      algorithm: sliding_window
      limit: 600
      window_seconds: 60
      trust_forwarded_for_hops: 1   # only our own proxy
    - key: ip_and_account      # credential-stuffing defense
      endpoints: ["/auth/login", "/auth/password-reset"]
      algorithm: fixed_window
      limit: 10
      window_seconds: 900
  quotas:
    free:     { units_per_month: 10000 }
    pro:      { units_per_month: 500000 }
  response:
    status: 429
    headers: [Retry-After, RateLimit-Limit, RateLimit-Remaining, RateLimit-Reset]
    codes: [RATE_LIMITED, QUOTA_EXCEEDED, CONCURRENCY_LIMITED]
  observability:
    dashboard: [rate, error_pct, p95_ms, rejected_429_by_layer]
    alert_on: known_good_client_rejected OR auth_layer_stuffing_pattern
    review_cadence: monthly_top_consumers_and_quota_headroom
  client_contract:
    publish_limits_in: [openapi, docs_page, sdk_retry_examples]
    retry_guidance: honor_Retry-After_plus_jitter_capped_backoff
    quota_remedy: upgrade_path_or_cycle_reset_never_busy_retry`,
          explanation: {
            ar: "سياسة حدود متطبقة بهويات عدّ مختلفة وأوزان كلفة وحصص خطط ووضع مراقبة قبل التفعيل، موثقة كإعداد قابل للمراجعة لا أرقام مبعثرة في الشيفرة.",
            en: "A layered limit policy with distinct counting identities, cost weights, plan quotas, and shadow mode before enforcement, documented as reviewable configuration rather than numbers scattered in code.",
          },
          expectedOutput: `# Shadow week report: who would be rejected, per layer and operation
# After calibration: 429s concentrate on abusive keys, ~zero on top clients
# Docs page and OpenAPI publish limits, headers, and retry guidance`,
        },
        table: {
          title: {
            ar: "قرارات تصميم تحديد المعدل قبل التفعيل في الإنتاج",
            en: "Rate-limit design decisions before production enforcement",
          },
          headers: {
            ar: ["القرار", "الاختيار السليم", "الخطأ الشائع"],
            en: ["Decision", "Sound choice", "Common mistake"],
          },
          rows: [
            {
              cellsAr: [
                "الخوارزمية",
                "`Token Bucket` افتراضيًا يسمح بدفعة ويضبط المتوسط",
                "نافذة ثابتة ضيقة ترفض مزامنة مشروعة كل صباح",
              ],
              cellsEn: [
                "Algorithm",
                "Token bucket by default: allows bursts, governs average",
                "A narrow fixed window rejecting legitimate sync every morning",
              ],
            },
            {
              cellsAr: [
                "مفتاح العدّ",
                "مفتاح `API`/مستخدم أساسيًا و`IP` شبكة أمان واسعة",
                "`IP` وحده فيعاقب `NAT` كاملًا ويُتجاوز بتدوير العناوين",
              ],
              cellsEn: [
                "Counting key",
                "API key/user primarily, IP as a wide safety net",
                "IP alone, punishing a whole NAT and bypassed by rotation",
              ],
            },
            {
              cellsAr: [
                "كلفة العملية",
                "أوزان وحدود خاصة للبحث والتقارير والبريد والمصادقة",
                "عدّ الطلبات فقط فتتساوى قراءة مخزنة وتقرير ثقيل",
              ],
              cellsEn: [
                "Operation cost",
                "Weights and dedicated limits for search, reports, email, auth",
                "Counting requests only, equating a cached read with a heavy report",
              ],
            },
            {
              cellsAr: [
                "رد الرفض",
                "`429` + `Retry-After` + ترويسات `RateLimit` + رمز آلي",
                "`500` أو رفض صامت بلا موعد إعادة محاولة",
              ],
              cellsEn: [
                "Rejection response",
                "429 + Retry-After + RateLimit headers + machine code",
                "A 500 or silent rejection with no retry timing",
              ],
            },
            {
              cellsAr: [
                "إعادة المحاولة",
                "احترام `Retry-After` وتراجع أسي مع اهتزاز وسقف محاولات",
                "إعادة فورية متزامنة تصنع موجة صدمة بعد كل حد",
              ],
              cellsEn: [
                "Retries",
                "Honor Retry-After, exponential backoff with jitter, capped attempts",
                "Immediate synchronized retries creating a shock wave after each limit",
              ],
            },
            {
              cellsAr: [
                "المعايرة",
                "وضع مراقبة ثم حد فوق ذيل الاستخدام المشروع بهامش",
                "رقم مخترع يوم الإطلاق يخنق أكبر عميل في أسبوعه الأول",
              ],
              cellsEn: [
                "Calibration",
                "Shadow mode, then a limit above the legitimate tail with margin",
                "An invented launch-day number throttling the biggest client in week one",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: نقاط المصادقة حدودها أشد دائمًا",
            en: "Security: authentication endpoints always get stricter limits",
          },
          body: {
            ar: "تسجيل الدخول وإعادة تعيين كلمة المرور ورموز التحقق أهداف تجريب بيانات اعتماد وقوة غاشمة؛ حدّها بمحاولات قليلة لكل حساب وعنوان مع تأخير تصاعدي وتنبيه، ولا تكتفِ بالحد العام للواجهة الذي صُمم لحركة مشروعة واسعة.",
            en: "Login, password reset, and verification codes are targets for credential stuffing and brute force; limit them to few attempts per account and address with progressive delay and alerting, never relying on the general API limit designed for broad legitimate traffic.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "عدّاد ذاكرة لكل نسخة يضاعف الحد خفية",
          en: "A per-replica memory counter silently multiplies the limit",
        },
        body: {
          ar: "حد 120 في الدقيقة داخل كل نسخة من 8 نسخ يعني 960 فعليًا ويتغير مع التوسع التلقائي. استخدم مخزنًا مشتركًا ذريًا أو قسّم الحد بوعي ووثّق التقريب، واختبر الحد تحت تعدد النسخ لا على خادم تطوير واحد.",
          en: "A 120-per-minute limit inside each of 8 replicas means 960 in reality, changing with autoscaling. Use an atomic shared store or consciously divide the limit and document the approximation, testing under multiple replicas, not one dev server.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "الثقة العمياء بـ`X-Forwarded-For`",
          en: "Blind trust in X-Forwarded-For",
        },
        body: {
          ar: "إن قرأت عنوان العميل من ترويسة يستطيع المهاجم كتابتها، تجاوز حد `IP` بتغيير قيمة في كل طلب وأخفى مصدره في السجلات. اثق بالترويسة فقط خلف وكلاء معروفين بعدد قفزات مضبوط، وتحقق من إعداد بوابتك فعليًا.",
          en: "If you read the client address from a header the attacker can write, they bypass the IP limit by changing a value per request and hide their source in logs. Trust the header only behind known proxies with a configured hop count, and verify your gateway setup for real.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "حدّ واحد لكل العمليات والخطط",
          en: "One limit for every operation and plan",
        },
        body: {
          ar: "مساواة قراءة مخزنة بتقرير ثقيل وبخطة مجانية وأخرى مدفوعة تظلم الجميع وتترك العمليات المكلفة مكشوفة. طبّق أوزان كلفة وحدود عمليات حساسة وحصص خطط موثقة، وراجعها مع نمو الاستخدام.",
          en: "Equating a cached read with a heavy report, and a free plan with a paid one, wrongs everyone and leaves costly operations exposed. Apply cost weights, sensitive-operation limits, and documented plan quotas, reviewing them as usage grows.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "سياسة حدود لواجهة تعليمية بثلاثة أنواع عملاء",
          en: "A limit policy for a learning API with three client types",
        },
        prompt: {
          ar: "صمّم سياسة تحديد معدل وحصص لواجهة فيها تطبيق جوّال لمستخدمين، ومطوّرون بمفاتيح `API` يقرأون تقارير، ونقطة تسجيل دخول عامة. حدّد لكل طبقة مفتاح العدّ والخوارزمية والقيم المبدئية وأوزان الكلفة، واشرح كيف تعايرها بوضع المراقبة قبل التفعيل.",
          en: "Design a rate-limit and quota policy for an API with a mobile app for users, developers with API keys reading reports, and a public login endpoint. Specify per layer the counting key, algorithm, initial values, and cost weights, and explain shadow-mode calibration before enforcement.",
        },
        requirements: {
          ar: [
            "طبقات منفصلة للمستخدم ومفتاح `API` وعنوان `IP` ونقطة المصادقة الأشد.",
            "أوزان كلفة تميز القراءة عن البحث والتقرير، وحصة شهرية بحسب الخطة.",
            "خطة وضع مراقبة بأسبوع وبيانات تقرر القيم النهائية قبل الرفض الفعلي.",
          ],
          en: [
            "Separate layers for user, API key, IP address, and the stricter auth endpoint.",
            "Cost weights distinguishing reads from search and reports, plus plan-based monthly quota.",
            "A one-week shadow-mode plan whose data decides final values before real rejection.",
          ],
        },
        hint: {
          ar: "ابدأ من سلوك العميل المشروع الأثقل الذي تريد حمايته لا من رقم دائري يعجبك؛ الحد يجب أن يعلو ذيل الاستخدام الحقيقي.",
          en: "Start from the heaviest legitimate client behavior you want to protect, not a round number you like; the limit must sit above the real usage tail.",
        },
        solution: {
          language: "text",
          code: `Layer                 Key              Algorithm      Initial values
--------------------  ---------------  -------------  ------------------------
Mobile user           user id          token bucket   cap 90, refill 1.5/s
Developer reads       API key          token bucket   cap 120, refill 2/s
  cost weights: read 1, search 5, report 25
Developer quota       API key + plan   monthly units  free 10k, pro 500k
Anonymous safety net  IP (NAT-aware)   sliding window 600/min, wide on purpose
Login / reset         IP + account     fixed window   10 per 15 min, delay++

Calibration plan:
1. Week of shadow mode: log would-reject per layer/operation/client.
2. Compare against legitimate distribution (p99 per client type).
3. Set enforced limits above p99 with growth margin; notify top devs.
4. Enforce; dashboard 429 rate per layer; review monthly and after
   launches. Any layer rejecting known-good clients daily is recalibrated,
   not celebrated as "security working".
Alerting and review attached to the policy:
- Dashboard: 429 rate per layer, per operation, per top client;
  a spike is triaged as attack vs broken client vs tight limit.
- Alert only when a known-good top client is rejected, or auth-layer
  rejections suggest credential stuffing; raw 429 volume alone is
  a dashboard, not a page.
- Monthly review: top consumers, quota headroom by plan, limits
  raised ahead of announced launches instead of during them.
- Client docs publish every limit, header, and retry example;
  undocumented limits are treated as bugs in review.`,
          explanation: {
            ar: "طبقات بهويات عدّ عادلة وأوزان كلفة وحصة خطة وحد مصادقة أشد، ومعايرة ببيانات مراقبة قبل أي رفض فعلي.",
            en: "Layers with fair counting identities, cost weights, plan quotas, and a stricter auth limit, calibrated on shadow-mode data before any real rejection.",
          },
        },
      },
      {
        title: {
          ar: "عميل إعادة محاولة منضبط أمام `429`",
          en: "A disciplined retry client facing 429",
        },
        prompt: {
          ar: "اكتب منطق عميل يستهلك واجهة محدودة المعدل: يقرأ ترويسات `RateLimit` فيبطئ استباقيًا، وعند `429` يحترم `Retry-After` مع اهتزاز وتراجع أسي بسقف محاولات، ويميز انتهاء الحصة فيتوقف ويعرض مسار ترقية بدل إعادة المحاولة العمياء.",
          en: "Write client logic consuming a rate-limited API: it reads RateLimit headers to slow proactively, on 429 honors Retry-After with jitter and capped exponential backoff, and distinguishes quota exhaustion to stop and surface an upgrade path instead of blind retrying.",
        },
        requirements: {
          ar: [
            "إبطاء استباقي عند انخفاض `RateLimit-Remaining` قبل حدوث رفض.",
            "انتظار `Retry-After` مضافًا إليه اهتزاز عشوائي، وسقف محاولات واضح.",
            "رمز `QUOTA_EXCEEDED` يوقف إعادة المحاولة ويعرض إجراءً للمستخدم.",
          ],
          en: [
            "Proactive slowing as RateLimit-Remaining falls, before any rejection.",
            "Waiting Retry-After plus random jitter, with a clear attempt cap.",
            "A QUOTA_EXCEEDED code stops retries and surfaces a user action.",
          ],
        },
        hint: {
          ar: "عامل ترويسات الحد كإشارة سرعة لا كزينة؛ العميل الذي يبطئ قبل الحد نادرًا ما يرى `429` أصلًا.",
          en: "Treat limit headers as a speed signal, not decoration; a client slowing before the limit rarely sees a 429 at all.",
        },
        solution: {
          language: "javascript",
          code: `// Disciplined client: pace by headers, honor Retry-After, cap attempts.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchWithLimitDiscipline(url, options = {}) {
  let attempt = 0;
  for (;;) {
    const res = await fetch(url, options);
    const remaining = Number(res.headers.get("RateLimit-Remaining"));
    const resetSec = Number(res.headers.get("RateLimit-Reset"));

    if (res.status === 429) {
      const problem = await res.clone().json().catch(() => ({}));
      if (problem.code === "QUOTA_EXCEEDED") {
        throw new Error("Monthly quota exhausted: show upgrade path, do not retry.");
      }
      attempt += 1;
      if (attempt > 5) throw new Error("Rate limited: attempts exhausted.");
      const retryAfter = Number(res.headers.get("Retry-After")) || 2 ** attempt;
      const jitterMs = Math.random() * 1000;      // desynchronize clients
      await sleep(retryAfter * 1000 + jitterMs);
      continue;
    }

    // Proactive pacing: nearly out of allowance -> brief pause.
    if (Number.isFinite(remaining) && remaining <= 2 && resetSec > 0) {
      await sleep(Math.min(resetSec, 5) * 200);
    }
    return res;
  }
}

// Notes: never retry non-idempotent writes without an Idempotency-Key;
// log 429s client-side so integrators see their own pacing problems.`,
          explanation: {
            ar: "عميل يقرأ إشارات الحد فيبطئ قبل الرفض، ويحترم موعد الإعادة مع اهتزاز وسقف، ويعامل انتهاء الحصة كحالة منتج لا عطل شبكة.",
            en: "A client reading limit signals to slow before rejection, honoring retry timing with jitter and a cap, and treating quota exhaustion as a product state, not a network fault.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تحديد المعدل عقد عدالة وشفافية: سرعة لحظية وحصص دورية وحدود تزامن، كلٌّ لمشكلة مختلفة وقد تجتمع.",
      "`Token Bucket` الافتراضي الأفضل: دفعة مشروعة حتى السعة ثم متوسط مضبوط، مع أوزان كلفة للعمليات الثقيلة.",
      "رد الرفض عقد كامل: `429` و`Retry-After` وترويسات `RateLimit` ورمز آلي يميز المعدل عن الحصة عن التزامن.",
      "العدالة بهوية المصادقة أساسًا و`IP` شبكة أمان واسعة واعية بـ`NAT`، ولا ثقة بـ`X-Forwarded-For` إلا خلف وكلاء معروفين.",
      "عايِر بوضع المراقبة فوق ذيل الاستخدام المشروع وراجع `429` دوريًا؛ حدّ يرفض الشرعيين يوميًا عطل لا حماية.",
    ],
    takeawaysEn: [
      "Rate limiting is a fairness and transparency contract: instantaneous rate, periodic quotas, and concurrency limits each solve a different problem and may combine.",
      "Token bucket is the best default: a legitimate burst up to capacity, then a governed average, with cost weights for heavy operations.",
      "The rejection response is a full contract: 429, Retry-After, RateLimit headers, and a machine code distinguishing rate, quota, and concurrency.",
      "Fairness rests on authenticated identity, with IP as a wide NAT-aware safety net and no trust in X-Forwarded-For except behind known proxies.",
      "Calibrate in shadow mode above the legitimate usage tail and review 429s regularly; a limit rejecting legitimate clients daily is an outage, not protection.",
    ],
    glossary: [
      {
        term: "Token Bucket",
        definition: {
          ar: "خوارزمية دلو يمتلئ بمعدل ثابت ويستهلك كل طلب رموزًا بحسب كلفته، فتسمح بدفعة حتى السعة ثم تفرض المتوسط.",
          en: "An algorithm where a bucket refills at a fixed rate and each request spends tokens by cost, allowing bursts to capacity then enforcing the average.",
        },
      },
      {
        term: "429 Too Many Requests",
        definition: {
          ar: "رمز رفض تجاوز الحد يرافقه `Retry-After` وترويسات حدّ ورمز آلي يوضح نوع التجاوز وعلاجه.",
          en: "The limit-exceeded rejection status, accompanied by Retry-After, limit headers, and a machine code stating the excess type and remedy.",
        },
      },
      {
        term: "Quota",
        definition: {
          ar: "حصة حجم دورية (شهرية غالبًا) بحسب الخطة، تختلف عن سرعة المعدل اللحظية وعلاج انتهائها الترقية أو انتظار الدورة.",
          en: "A periodic volume allowance (usually monthly) by plan, distinct from instantaneous rate; its remedy is upgrading or awaiting the cycle.",
        },
      },
      {
        term: "Exponential Backoff + Jitter",
        definition: {
          ar: "إعادة محاولة بانتظار يتضاعف كل مرة مضافًا إليه عشوائية تفك تزامن العملاء وتمنع موجة الصدمة.",
          en: "Retrying with doubling waits plus randomness that desynchronizes clients and prevents a thundering herd.",
        },
      },
      {
        term: "Shadow Mode",
        definition: {
          ar: "تشغيل الحدود تسجيلًا فقط لمعرفة من كان سيُرفض ومعايرة القيم على استخدام حقيقي قبل الرفض الفعلي.",
          en: "Running limits in log-only mode to learn who would be rejected and calibrate values on real usage before actual enforcement.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// token-bucket-rate-limiter-demo.js - run: node <file>
// Deterministic token bucket: injected clock, cost weights, Retry-After.

class TokenBucket {
  constructor(capacity, refillPerSecond) {
    this.capacity = capacity;
    this.refillPerSecond = refillPerSecond;
    this.tokens = capacity;
    this.updatedAtMs = 0;
  }
  tryConsume(cost, nowMs) {
    const elapsed = (nowMs - this.updatedAtMs) / 1000;
    this.tokens = Math.min(
      this.capacity,
      this.tokens + elapsed * this.refillPerSecond,
    );
    this.updatedAtMs = nowMs;
    if (this.tokens >= cost) {
      this.tokens -= cost;
      return "ALLOW remaining=" + Math.floor(this.tokens);
    }
    const retry = Math.ceil((cost - this.tokens) / this.refillPerSecond);
    return "429 RATE_LIMITED Retry-After=" + retry + "s";
  }
}

// One API key: burst 5, refill 1/sec. Reads cost 1, reports cost 5.
const bucket = new TokenBucket(5, 1);
let now = 0;
for (let i = 1; i <= 6; i++) {
  console.log("t=0 read #" + i + " -> " + bucket.tryConsume(1, now));
}
now = 3000; // three quiet seconds refill three tokens
console.log("t=3 read    -> " + bucket.tryConsume(1, now));
console.log("t=3 report  -> " + bucket.tryConsume(5, now)); // too costly yet
now = 8000; // five more seconds: bucket full again
console.log("t=8 report  -> " + bucket.tryConsume(5, now));

// A second key has its own bucket: fairness is per identity.
const other = new TokenBucket(5, 1);
console.log("other key   -> " + other.tryConsume(1, now));


// --- Monthly quota is a different limit from instantaneous rate ---
class MonthlyQuota {
  constructor(unitsPerMonth) { this.limit = unitsPerMonth; this.used = 0; }
  consume(units) {
    if (this.used + units > this.limit) {
      return "429 QUOTA_EXCEEDED (upgrade or wait for cycle reset)";
    }
    this.used += units;
    return "ALLOW quota remaining=" + (this.limit - this.used);
  }
}
const quota = new MonthlyQuota(10);
console.log(quota.consume(6));
console.log(quota.consume(6)); // rate may allow it; quota does not

// --- Concurrency limit: parallel slow requests per key ---
class ConcurrencyGate {
  constructor(maxInFlight) { this.max = maxInFlight; this.inFlight = 0; }
  enter() {
    if (this.inFlight >= this.max) return "429 CONCURRENCY_LIMITED";
    this.inFlight += 1; return "ALLOW in_flight=" + this.inFlight;
  }
  leave() { this.inFlight = Math.max(0, this.inFlight - 1); }
}
const gate = new ConcurrencyGate(2);
console.log(gate.enter(), "|", gate.enter(), "|", gate.enter());
gate.leave();
console.log("after one finishes:", gate.enter());

// Output:
// t=0 read #1 -> ALLOW remaining=4 ... #5 -> ALLOW remaining=0
// t=0 read #6 -> 429 RATE_LIMITED Retry-After=1s
// t=3 read    -> ALLOW remaining=2
// t=3 report  -> 429 RATE_LIMITED Retry-After=3s
// t=8 report  -> ALLOW remaining=0
// other key   -> ALLOW remaining=4`,
    quiz: [
      {
        questionAr:
          "عميل مزامنة مشروع يرسل 200 طلب في دقيقة عند بدء اليوم ثم يصمت، وحدّك نافذة ثابتة 60 طلبًا في الدقيقة فيُرفض كل صباح. ما الإصلاح الأقرب؟",
        questionEn:
          "A legitimate sync client sends 200 requests in a minute at day start then goes silent, and your fixed window of 60/minute rejects it every morning. What is the closest fix?",
        optionsAr: [
          "رفع الحد للجميع إلى 10000 في الدقيقة وإلغاء الحماية عمليًا",
          "حظر العميل لأنه يخالف الحد المعلن مهما كان مشروعه",
          "دلو رموز بسعة تستوعب الدفعة (مثل 240) ومعدل تعبئة يضبط المتوسط، فيمر العمل المشروع ويبقى السقف الطويل",
          "تحويل الرد إلى `500` حتى يعيد العميل المحاولة بسرعة أكبر",
        ],
        optionsEn: [
          "Raise everyone's limit to 10,000/minute, effectively removing protection",
          "Ban the client for violating the declared limit however legitimate",
          "A token bucket whose capacity absorbs the burst (e.g. 240) with refill governing the average, so legitimate work passes under a long-term ceiling",
          "Return 500 so the client retries faster",
        ],
        answer: 2,
        explanationAr:
          "المشكلة شكل الخوارزمية لا قيمة الحد: الدفعة المشروعة تحتاج سعة، والمتوسط الطويل يحتاج تعبئة مضبوطة. الرفع العام يلغي الحماية والحظر يعاقب عميلًا صالحًا.",
        explanationEn:
          "The problem is algorithm shape, not limit value: legitimate bursts need capacity, the long average needs governed refill. A global raise removes protection and banning punishes a good client.",
      },
      {
        questionAr:
          "بعد تفعيل حدّ `IP` ضيق اشتكى آلاف طلاب جامعة من `429` بينما مصدر الإساءة طالب واحد. ما التشخيص؟",
        questionEn:
          "After enabling a tight IP limit, thousands of university students report 429s while the abuse source is one student. What is the diagnosis?",
        optionsAr: [
          "`IP` وحده مفتاح عدّ ظالم خلف `NAT` مشترك؛ اجعله شبكة أمان واسعة واعتمد هوية المصادقة (مستخدم/مفتاح) للعدالة الدقيقة",
          "الطلاب يشاركون حسابًا واحدًا ويجب حظر الجامعة كلها",
          "الحد يعمل بصورة مثالية والشكاوى دليل نجاحه",
          "الحل قراءة `X-Forwarded-For` من أي عميل لتمييز الطلاب",
        ],
        optionsEn: [
          "IP alone is an unjust counting key behind shared NAT; make it a wide safety net and rely on authenticated identity (user/key) for precise fairness",
          "Students share one account and the whole university should be banned",
          "The limit works perfectly and complaints prove its success",
          "Read X-Forwarded-For from any client to distinguish students",
        ],
        answer: 0,
        explanationAr:
          "العنوان المشترك يجمع الأبرياء والمسيء في عدّاد واحد. ترويسة العميل قابلة للتزوير فلا تميز أحدًا بموثوقية، والهوية المصادق عليها هي مفتاح العدالة.",
        explanationEn:
          "A shared address merges innocents and abuser in one counter. A client-supplied header is forgeable and distinguishes nobody reliably; authenticated identity is the fairness key.",
      },
      {
        questionAr:
          "انتهت حصة عميل شهرية فأعدت `429` برمز `RATE_LIMITED` و`Retry-After: 60`، فظل يعيد المحاولة كل دقيقة شهرًا كاملًا. أين الخلل؟",
        questionEn:
          "A client's monthly quota ended and you returned 429 with code RATE_LIMITED and Retry-After: 60, so it kept retrying every minute for a month. Where is the flaw?",
        optionsAr: [
          "العميل معطّل فقط ولا مسؤولية على تصميم الرد",
          "كان يجب الرد بـ`404` حتى يتوقف العميل عن الطلب",
          "الحصص يجب ألا تُرفض أبدًا بل تُتجاوز بصمت",
          "خلطت حد المعدل اللحظي بانتهاء الحصة؛ الصحيح رمز مميز `QUOTA_EXCEEDED` وموعد تجديد الدورة وإرشاد ترقية حتى يتوقف العميل عن إعادة عبثية",
        ],
        optionsEn: [
          "Only the client is broken; response design bears no responsibility",
          "You should have returned 404 so the client stops asking",
          "Quotas must never reject, only be silently exceeded",
          "You conflated instantaneous rate limiting with quota exhaustion; correct is a distinct QUOTA_EXCEEDED code, cycle reset timing, and upgrade guidance so the client stops futile retries",
        ],
        answer: 3,
        explanationAr:
          "لكل تجاوز علاج مختلف، والرمز الآلي والموعد الصادق جزء من العقد. `404` يكذب عن وجود المورد، والتجاوز الصامت يلغي الحصة كمنتج وحماية.",
        explanationEn:
          "Each excess has a different remedy, and an honest machine code and timing are part of the contract. A 404 lies about resource existence, and silent exceeding abolishes quota as product and protection.",
      },
      {
        questionAr:
          "حدّك 120/دقيقة داخل ذاكرة كل نسخة، وبعد توسع تلقائي إلى 8 نسخ صار عميل مسيء يمرر نحو 960/دقيقة. ما السبب والإصلاح؟",
        questionEn:
          "Your 120/minute limit lives in each replica's memory, and after autoscaling to 8 replicas an abusive client passes about 960/minute. Cause and fix?",
        optionsAr: [
          "العميل اخترق الخوادم ويجب تدوير كل الأسرار فورًا",
          "العدّاد المحلي يضاعف الحد بعدد النسخ؛ انقل الحالة لمخزن مشترك ذري مثل `Redis` أو قسّم الحد بوعي ووثّق التقريب واختبر متعدد النسخ",
          "التوسع التلقائي يجب إيقافه دائمًا لحماية الحدود",
          "رفع الحد المعلن إلى 960 يجعل السلوك مطابقًا للوثائق",
        ],
        optionsEn: [
          "The client breached the servers; rotate all secrets immediately",
          "A local counter multiplies the limit by replica count; move state to an atomic shared store like Redis or consciously divide the limit, document approximation, and test multi-replica",
          "Autoscaling must always be disabled to protect limits",
          "Raising the declared limit to 960 makes behavior match the docs",
        ],
        answer: 1,
        explanationAr:
          "لا اختراق هنا بل حساب موزع: كل نسخة تعدّ وحدها. الحل حالة مشتركة ذرية أو تقسيم واعٍ، لا إيقاف التوسع ولا تجميل الوثائق برقم أضعف حماية.",
        explanationEn:
          "No breach here, just distributed arithmetic: each replica counts alone. The fix is atomic shared state or conscious division—not disabling autoscaling or cosmetic docs with a weaker limit.",
      },
    ],
  },
  {
    slug: "api-caching-etag-conditional-requests",
    titleAr: "التخزين المؤقت والطلبات الشرطية: `Cache-Control` و`ETag` و`304`",
    titleEn: "Caching and conditional requests: Cache-Control, ETag, and 304",
    summaryAr:
      "استخدام تخزين `HTTP` المؤقت (`RFC 9111`) لتسريع الواجهة وخفض كلفة الخادم دون تقديم بيانات قديمة أو خاصة للشخص الخطأ: ترويسة `Cache-Control` بتوجيهاتها (`max-age` و`private` و`public` و`no-store` و`no-cache` و`stale-while-revalidate`)، والطلبات الشرطية بـ`ETag`/`If-None-Match` و`Last-Modified`/`If-Modified-Since` ورد `304 Not Modified`، والفرق بين ذاكرات المتصفح الخاصة والذاكرات المشتركة (`CDN`/بوابة `API`)، وصدق الإبطال (`Invalidation`) وحدوده، وتصميم مفاتيح ذاكرة تشمل ما يغيّر الرد فعلًا كاللغة والصلاحيات والإصدار.",
    summaryEn:
      "Using HTTP caching (RFC 9111) to speed up the API and cut server cost without serving stale or private data to the wrong person: the Cache-Control header and its directives (max-age, private, public, no-store, no-cache, stale-while-revalidate), conditional requests with ETag/If-None-Match and Last-Modified/If-Modified-Since and the 304 Not Modified response, the difference between private browser caches and shared caches (CDN/API gateway), honest invalidation and its limits, and cache keys covering what actually changes the response—language, permissions, and version.",
    duration: "130 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc9111.html",
    prerequisitesAr: [
      "إتمام الوحدتين الأولى والثانية من دورة `REST/OpenAPI`: الموارد والتمثيلات (`Representations`) والتفاوض على المحتوى ونموذج الأخطاء.",
      "إتمام دورة باك إند (`Node.js` أو `Django`)؛ هذه الدورة تخصص يليهما في المسار الموجّه، وتفترض فهم توليد الردود في الخادم.",
      "معرفة ترويسات `HTTP` ورموز الحالة، خصوصًا أن `GET` آمن وقابل لإعادة المحاولة والتخزين بطبيعته.",
    ],
    prerequisitesEn: [
      "Units 1–2 of this REST/OpenAPI course: resources, representations, content negotiation, and the error model.",
      "A backend course (Node.js or Django); this course is a specialization following them in the guided path and assumes understanding of server response generation.",
      "HTTP headers and status codes, especially that GET is safe, retryable, and inherently cacheable.",
    ],
    objectivesAr: [
      "اختيار توجيهات `Cache-Control` لكل نوع رد: عام قابل للمشاركة، أو خاص بالمستخدم، أو ممنوع التخزين أصلًا.",
      "تنفيذ طلبات شرطية بـ`ETag` قوي أو ضعيف و`If-None-Match` ترد `304` بلا جسم عند عدم التغير.",
      "التمييز بين ذاكرة خاصة وذاكرة مشتركة ومخاطر تسرب رد مستخدم لآخر عبر مفتاح ذاكرة ناقص.",
      "استخدام `Vary` ومفاتيح ذاكرة تشمل اللغة والترميز والصلاحيات المؤثرة في الرد.",
      "تقديم وعود إبطال صادقة: مدد قصيرة وإعادة تحقق و`stale-while-revalidate` بدل ادعاء حذف فوري من كل مكان.",
    ],
    objectivesEn: [
      "Choose Cache-Control directives per response type: public shared, user-private, or never stored.",
      "Implement conditional requests with strong or weak ETags and If-None-Match returning bodyless 304 when unchanged.",
      "Distinguish private from shared caches and the risk of leaking one user's response to another via an incomplete cache key.",
      "Use Vary and cache keys covering language, encoding, and permissions that affect the response.",
      "Make honest invalidation promises: short lifetimes, revalidation, and stale-while-revalidate instead of claiming instant global deletion.",
    ],
    explanationAr: [
      "أسرع طلب هو الذي لا يصل خادمك أصلًا، وأرخص رد هو الذي لا تولّده من جديد. تخزين `HTTP` المؤقت (`RFC 9111`) آلية قياسية مدمجة في المتصفحات والوكلاء وشبكات توصيل المحتوى (`CDN`) وبوابات `API`، لكنها لا تعمل بالسحر: خادمك يعلن في `Cache-Control` من يستطيع تخزين الرد وكم يعيش ومتى يعيد التحقق، والعميل الذكي يرسل طلبًا شرطيًا يسأل «هل تغيّر منذ نسختي؟» فيرد الخادم `304` بلا جسم إن لم يتغير. واجهات كثيرة تدفع كلفة توليد قوائم دورات أو كتالوجات ثابتة تقريبًا آلاف المرات يوميًا بينما تستطيع ذاكرة مشتركة خدمتها في أجزاء من الثانية، وواجهات أخرى تسرّب بيانات مستخدم لآخر لأنها علّمت ردًا خاصًا بأنه عام. الدرس كله في التمييز بين هذين الطرفين.",
      "توجيهات `Cache-Control` لغة قرار دقيقة: `public` تعني أن ذاكرة مشتركة تستطيع التخزين والخدمة لغيرك، و`private` تقصر التخزين على ذاكرة المستخدم نفسه (متصفحه) وتمنع الوسطاء، و`no-store` تمنع الحفظ أصلًا للبيانات الحساسة كرموز وردود دفع، و`no-cache` — رغم اسمها المضلل — تعني خزّن لكن أعد التحقق قبل كل استخدام، و`max-age` مدة الحداثة بالثواني، و`s-maxage` مدة خاصة بالذاكرات المشتركة، و`stale-while-revalidate` تسمح بخدمة نسخة قديمة قليلًا أثناء جلب تحديث في الخلفية فتجمع سرعة الذاكرة وحداثة شبه فورية، و`immutable` لموارد معنونة بإصدار لا تتغير أبدًا. ولاحظ أن الردود المصادق عليها لا تُخزَّن في ذاكرات مشتركة افتراضيًا إلا بإعلان صريح؛ فتجاوز هذا الحاجز قرار أمني يجب أن يكون واعيًا ومبررًا.",
      "الطلب الشرطي نصف المعادلة الثاني: يرفق الخادم بالرد محقّقًا (`Validator`) — `ETag` بصمة للتمثيل الحالي (قوية إن تطابقت البايتات، وضعيفة `W/` إن تطابق المعنى مع اختلاف شكلي) أو `Last-Modified` زمن آخر تعديل. عند إعادة الطلب يرسل العميل `If-None-Match` بقيمة `ETag` التي لديه أو `If-Modified-Since` بالزمن، فإن لم يتغير المورد رد الخادم `304 Not Modified` بترويسات محدثة وبلا جسم، فوفرت نقل البيانات وإن بقيت كلفة فحص. `ETag` أدق من الزمن لأن دقة الثانية الواحدة في `Last-Modified` قد تخفي تعديلين متتاليين، ولأن البصمة تستطيع شمول إصدار التمثيل ولغته. وعلى الخادم حساب المحقق رخيصًا — من رقم إصدار أو زمن تحديث وحجم، لا بتوليد الرد كاملًا ثم تجزئته وإلا ضاعت الفائدة.",
      "يبقى الإبطال (`Invalidation`) أصعب وعد في التخزين: تستطيع إبطال ذاكرتك أنت وبوابتك وشبكة `CDN` تعاقدت معها عبر واجهة تطهير (`Purge`)، لكن ذاكرات متصفحات المستخدمين ووكلاء لا تعرفهم لا تخضع لأمرك؛ نسخة `max-age` طويلة عند عميل ستبقى حتى تنتهي أو يعيد التحقق. الصدق الهندسي إذن: مدد حداثة قصيرة لما يتغير، وإعادة تحقق رخيصة بـ`ETag`، وعناوين مُصدَّرة (`/assets/app.v42.js`) لما لا يتغير، و`no-store` لما لا يجب أن يبقى، وتوثيق في العقد لسياسة التخزين لكل عملية حتى يبني العملاء توقعات صحيحة. والجدول في هذا الدرس يحول هذه المبادئ إلى قرار لكل نوع رد ستواجهه في واجهة تعليمية نموذجية.",
    ],
    explanationEn: [
      "The fastest request is the one never reaching your server, and the cheapest response is the one you do not regenerate. HTTP caching (RFC 9111) is a standard mechanism built into browsers, proxies, CDNs, and API gateways, but it is not magic: your server declares in Cache-Control who may store the response, how long it lives, and when to revalidate, and a smart client sends a conditional request asking 'has it changed since my copy?' so the server answers a bodyless 304 if not. Many APIs pay to regenerate near-static course lists or catalogs thousands of times daily while a shared cache could serve them in milliseconds, and others leak one user's data to another by marking a private response public. The whole lesson is distinguishing those two poles.",
      "Cache-Control directives are a precise decision language: public means a shared cache may store and serve to others, private restricts storage to the user's own cache (their browser) and bars intermediaries, no-store forbids saving at all for sensitive data like tokens and payment responses, no-cache—despite its misleading name—means store but revalidate before every use, max-age is freshness lifetime in seconds, s-maxage is the shared-cache lifetime, stale-while-revalidate permits serving a slightly stale copy while fetching an update in the background, combining cache speed with near-instant freshness, and immutable marks version-addressed resources that never change. Note authenticated responses are not stored by shared caches by default without explicit declaration; crossing that barrier is a security decision that must be conscious and justified.",
      "The conditional request is the equation's second half: the server attaches a validator—an ETag fingerprint of the current representation (strong if bytes match, weak W/ if meaning matches with formal differences) or a Last-Modified time. On re-request the client sends If-None-Match with its ETag or If-Modified-Since with the time; if unchanged, the server replies 304 Not Modified with refreshed headers and no body, saving data transfer though a check cost remains. ETag is more precise than time because Last-Modified's one-second resolution can hide two rapid edits, and a fingerprint can include representation version and language. The server must compute the validator cheaply—from a version number or update time and size, not by generating the full response then hashing it, or the benefit evaporates.",
      "Invalidation remains caching's hardest promise: you can purge your own cache, your gateway, and a CDN you contract with via a purge API, but users' browser caches and unknown proxies do not obey you; a long max-age copy at a client stays until it expires or revalidates. Engineering honesty therefore means: short freshness for what changes, cheap ETag revalidation, versioned URLs (/assets/app.v42.js) for what never changes, no-store for what must not persist, and a documented per-operation caching policy in the contract so clients form correct expectations. This lesson's table turns these principles into a decision per response type you will meet in a typical learning API.",
    ],
    sections: [
      {
        title: {
          ar: "`Cache-Control` قرارًا أمنيًا وأدائيًا لكل نوع رد",
          en: "Cache-Control as a security and performance decision per response type",
        },
        paragraphs: {
          ar: [
            "صنّف ردودك قبل اختيار أي توجيه: كتالوج دورات عام متماثل لكل الزوار مرشح `public` بمدة دقائق و`stale-while-revalidate` أطول؛ وتقدم متعلم خاص به مرشح `private` بمدة قصيرة أو `no-cache` مع `ETag`؛ ورد تسجيل دخول أو رمز أو دفع `no-store` قطعًا؛ وملف ثابت معنون بإصدار `public, max-age=31536000, immutable`. الخطأ الكارثي تعليم رد خاص بأنه `public` فتخدمه ذاكرة مشتركة لمستخدم آخر، وهو تسرب بيانات صامت لا يظهر في اختبارات مستخدم واحد. لذلك اجعل الافتراضي في إطارك آمنًا (`private` أو `no-store` للردود المصادق عليها) وافتح التخزين المشترك صراحة لكل عملية عامة بعد مراجعة محتواها، لا العكس.",
            "انتبه أيضًا لترويسة `Vary`: إن تغيّر الرد بحسب `Accept-Language` أو `Accept-Encoding` أو ترويسة إصدار، يجب أن تعلن ذلك حتى تخزّن الذاكرة نسخة لكل قيمة ولا تخدم عربية لمن طلب إنجليزية. ولا تضع في `Vary` ترويسات عالية التنوع كـ`Cookie` أو `User-Agent` الكاملة فتتفتت الذاكرة إلى نسخ لا تتكرر وتصبح بلا فائدة. ووثّق سياسة كل عملية في `OpenAPI` — التوجيهات المتوقعة ووجود `ETag` ورد `304` — لأن عميلًا يبني ذاكرته الخاصة يحتاج العقد لا التخمين، ولأن مراجع أمن يحتاج رؤية قرارات التخزين في مكان واحد.",
          ],
          en: [
            "Classify responses before choosing any directive: a public course catalog identical for all visitors is a candidate for public with minutes of freshness and longer stale-while-revalidate; a learner's own progress is private with short lifetime or no-cache plus ETag; login, token, or payment responses are strictly no-store; a version-addressed static file gets public, max-age=31536000, immutable. The catastrophic error is marking a private response public so a shared cache serves it to another user—a silent data leak invisible to single-user tests. Make your framework default safe (private or no-store for authenticated responses) and open shared caching explicitly per public operation after reviewing its content, never the reverse.",
            "Mind the Vary header too: if the response changes by Accept-Language, Accept-Encoding, or a version header, declare it so the cache stores a variant per value and never serves Arabic to whoever asked for English. Do not put high-variance headers like Cookie or full User-Agent in Vary, or the cache shatters into never-repeated variants and becomes useless. Document each operation's policy in OpenAPI—expected directives, ETag presence, 304 response—because a client building its own cache needs the contract, not guesswork, and a security reviewer needs caching decisions visible in one place.",
          ],
        },
        code: {
          language: "http",
          snippet: `# 1) Public catalog: shared-cache friendly, brief staleness tolerated
GET /api/v1/courses?level=beginner HTTP/1.1
Accept-Language: ar

HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: public, max-age=300, s-maxage=600, stale-while-revalidate=3600
ETag: "courses-beginner-ar-v128"
Vary: Accept-Language, Accept-Encoding

{"data": [{"id": 7, "title": "أساسيات REST"}]}

# 2) Private progress: browser may store, intermediaries must not
HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: private, no-cache
ETag: "progress-user42-v17"

{"completed_lessons": 23, "current_streak_days": 5}

# 3) Token response: never stored anywhere
HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: no-store

{"access_token": "PLACEHOLDER_JWT", "expires_in": 600}

# 4) Versioned static asset: effectively permanent
HTTP/1.1 200 OK
Cache-Control: public, max-age=31536000, immutable
ETag: "app-v42-js"`,
          explanation: {
            ar: "أربعة أنواع ردود بأربع سياسات: عام مشترك، وخاص يعاد التحقق منه، وحساس ممنوع الحفظ، وثابت مُصدَّر دائم — والافتراضي الآمن يمنع تسرب الخاص عبر ذاكرة مشتركة.",
            en: "Four response types with four policies: public shared, private revalidated, sensitive never-stored, and versioned permanent—with a safe default preventing private leaks through shared caches.",
          },
          expectedOutput: `# Catalog: CDN serves most reads; origin sees revalidations only
# Progress: browser revalidates with ETag; CDN stores nothing
# Token: no cache anywhere retains it after the response
# Asset v42: fetched once per client until the URL version changes`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: `public` على رد خاص تسرب صامت",
            en: "Security: public on a private response is a silent leak",
          },
          body: {
            ar: "ذاكرة مشتركة تخدم أول رد مخزّن لمن يطلب العنوان نفسه؛ فإن حمل الرد بيانات مستخدم وعلّمته `public` وصلت بياناته لغريب دون أي خطأ ظاهر. راجع كل عملية عامة التخزين بمستخدمين مختلفين في الاختبار، واجعل الافتراضي خاصًا.",
            en: "A shared cache serves the first stored response to whoever requests the same URL; if it carried user data and you marked it public, that data reaches a stranger with no visible error. Test every shared-cacheable operation with two different users, and default to private.",
          },
        },
      },
      {
        title: {
          ar: "الطلبات الشرطية: `ETag` و`304` يوفرّان النقل والتوليد",
          en: "Conditional requests: ETag and 304 saving transfer and generation",
        },
        paragraphs: {
          ar: [
            'حين تنتهي حداثة نسخة العميل لا يعني ذلك رميها؛ يرسل طلبًا شرطيًا بـ`If-None-Match` يحمل `ETag` النسخة، فيقارن الخادم بصمة التمثيل الحالي: تطابق يعني `304` بترويسات حداثة مجددة وبلا جسم، واختلاف يعني `200` بالجسم الجديد وبصمة جديدة. الفائدة مزدوجة إن حسبت البصمة رخيصًا من رقم إصدار المورد أو `updated_at` وحجمه ولغة التمثيل، فتتجنب توليد الجسم ونقله معًا؛ أما توليد الجسم كاملًا لتجزئته فيوفر النقل فقط ويبقي كلفة قاعدة البيانات والتسلسل. و`ETag` ضعيف (`W/"..."`) مناسب حين يتغير شكل التمثيل دون معناه، وقوي حين تحتاج تطابق بايتات كما في طلبات النطاق واستئناف التنزيل.',
            "استخدم المحققات أيضًا للكتابة الآمنة: `If-Match` في `PUT`/`PATCH` يعني نفّذ فقط إن كان إصدار المورد ما قرأته، وإلا رد `412 Precondition Failed`؛ هكذا تمنع تعديلين متزامنين من دهس أحدهما الآخر صامتًا (مشكلة التحديث المفقود). ووثّق في العقد ترويسات الطلب الشرطي وردود `304` و`412` لكل عملية تدعمها، واختبر ثلاث حالات دائمًا: نسخة حديثة لا تطلب أصلًا، ونسخة قديمة غير متغيرة ترد `304`، ونسخة قديمة متغيرة ترد `200` بجسم وبصمة جديدين. ولاحظ أن `304` يجب أن يحمل ترويسات التخزين والمحقق نفسها التي كان سيحملها `200` حتى تجدد الذاكرة حداثتها بثقة.",
          ],
          en: [
            "When a client's copy goes stale it need not discard it; it sends a conditional request with If-None-Match carrying the copy's ETag, and the server compares the current representation's fingerprint: match means 304 with refreshed freshness headers and no body, mismatch means 200 with the new body and new fingerprint. The benefit doubles if you compute the fingerprint cheaply from the resource version number, updated_at, size, and representation language, avoiding both body generation and transfer; generating the full body to hash it saves transfer only, keeping database and serialization cost. A weak ETag (W/\"...\") suits form changes without meaning changes; a strong one suits byte-exact needs like range requests and download resumption.",
            "Use validators for safe writes too: If-Match on PUT/PATCH means apply only if the resource version is what I read, else 412 Precondition Failed; this prevents two concurrent edits from silently overwriting each other (the lost-update problem). Document conditional request headers and 304/412 responses per supporting operation in the contract, and always test three cases: a fresh copy not requesting at all, a stale unchanged copy getting 304, and a stale changed copy getting 200 with new body and fingerprint. Note a 304 must carry the same caching and validator headers a 200 would, so the cache refreshes freshness confidently.",
          ],
        },
        code: {
          language: "http",
          snippet: `# First fetch: server sends body + validator + freshness policy
GET /api/v1/courses/7 HTTP/1.1
Accept-Language: ar

HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: public, max-age=60, stale-while-revalidate=600
ETag: "course-7-ar-v128"
Vary: Accept-Language

{"id": 7, "title": "أساسيات REST", "lessons": 21}

# After max-age expires, client revalidates instead of refetching blindly
GET /api/v1/courses/7 HTTP/1.1
Accept-Language: ar
If-None-Match: "course-7-ar-v128"

HTTP/1.1 304 Not Modified
Cache-Control: public, max-age=60, stale-while-revalidate=600
ETag: "course-7-ar-v128"
# (no body: client reuses its stored copy, freshness renewed)

# Course edited meanwhile (version 129): full response again
GET /api/v1/courses/7 HTTP/1.1
If-None-Match: "course-7-ar-v128"

HTTP/1.1 200 OK
ETag: "course-7-ar-v129"
Cache-Control: public, max-age=60, stale-while-revalidate=600

{"id": 7, "title": "أساسيات REST وOpenAPI", "lessons": 22}

# Safe concurrent write: only if nobody changed it since I read v129
PATCH /api/v1/courses/7 HTTP/1.1
If-Match: "course-7-ar-v129"
Content-Type: application/json

{"lessons": 23}
# -> 200 on match; 412 Precondition Failed if someone else saved first`,
          explanation: {
            ar: "دورة حياة كاملة: جلب أول ببصمة، وإعادة تحقق ترد `304` بلا جسم، وتغيّر يرد `200` ببصمة جديدة، وكتابة شرطية بـ`If-Match` تمنع التحديث المفقود.",
            en: "A full lifecycle: first fetch with fingerprint, revalidation answering bodyless 304, a change answering 200 with a new fingerprint, and an If-Match conditional write preventing lost updates.",
          },
          expectedOutput: `# Unchanged revalidation: 304, zero body bytes transferred
# Changed revalidation:   200 with new ETag, client replaces its copy
# Concurrent edit race:   second writer gets 412 and re-reads before retry`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: بصمة من رقم إصدار لا من تجزئة الجسم",
            en: "Tip: fingerprint from a version number, not body hashing",
          },
          body: {
            ar: "احتفظ بعدّاد إصدار أو `updated_at` لكل مورد وابنِ `ETag` منه مع اللغة وشكل التمثيل؛ فتقرر `304` بقراءة خفيفة دون توليد الجسم. تجزئة الجسم بعد توليده توفر النقل فقط وتبقي أغلى الكلف.",
            en: "Keep a version counter or updated_at per resource and build the ETag from it plus language and representation form, deciding 304 with a light read and no body generation. Hashing after generation saves transfer only and keeps the priciest costs.",
          },
        },
      },
      {
        title: {
          ar: "ذاكرات مشتركة وإبطال صادق ومفاتيح لا تخلط الردود",
          en: "Shared caches, honest invalidation, and keys that never mix responses",
        },
        paragraphs: {
          ar: [
            "بوابة `API` أو `CDN` أمام واجهتك ذاكرة مشتركة تخدم آلاف العملاء من نسخة واحدة؛ قوتها في الردود العامة المتماثلة، وخطرها في أي رد يتأثر بهوية الطالب أو صلاحياته أو لغته أو تجربة `A/B` ينتمي إليها. مفتاح الذاكرة الافتراضي هو العنوان، و`Vary` يضيف أبعادًا معلنة؛ فإذا أثّرت الصلاحيات في المحتوى دون أن تدخل المفتاح، خدمت الذاكرة نسخة المدير لزائر أو العكس. القاعدة: كل ما يغيّر الرد إما في العنوان أو في `Vary` أو يمنع التخزين المشترك أصلًا. وراقب نسبة إصابة الذاكرة (`Hit Ratio`) وزمن الرد وردود `304`؛ ذاكرة لا تصيب أبدًا تعقيد بلا فائدة، وذاكرة تصيب برد خاطئ كارثة صامتة.",
            "عند تعديل مورد، إبطال ذاكرتك وبوابتك و`CDN` عبر واجهة تطهير ممكن ومفيد، لكنه لا يصل ذاكرات المتصفحات والوكلاء المجهولين؛ فلا تعد عملاءك بحذف فوري عالمي لا تملكه. بدلًا من ذلك صمّم للحداثة المتدرجة: مدد قصيرة لما يتغير، و`stale-while-revalidate` لما يحتمل قِدمًا وجيزًا، وعناوين مُصدَّرة لما لا يتغير، و`no-store` للحساس، وتوثيق صريح لأقصى قِدم ممكن لكل عملية. والجدول التالي قرار جاهز لأنواع ردود واجهة تعليمية؛ انسخ منطقه لا أرقامه، وعايِر الأرقام على معدل تغير بياناتك وتكلفة توليدها وحساسية قِدمها.",
          ],
          en: [
            "An API gateway or CDN in front of your API is a shared cache serving thousands of clients from one copy; its strength is identical public responses, its danger any response affected by requester identity, permissions, language, or A/B experiment. The default cache key is the URL, and Vary adds declared dimensions; if permissions affect content without entering the key, the cache serves the admin's copy to a visitor or vice versa. The rule: everything changing the response is either in the URL, in Vary, or bars shared caching entirely. Monitor hit ratio, response time, and 304 rates; a cache that never hits is complexity without benefit, and one hitting with the wrong response is a silent disaster.",
            "On resource change, purging your cache, gateway, and CDN via a purge API is possible and useful, but it never reaches browser caches and unknown proxies; do not promise clients instant global deletion you do not control. Design instead for graduated freshness: short lifetimes for what changes, stale-while-revalidate for what tolerates brief staleness, versioned URLs for what never changes, no-store for the sensitive, and explicit documentation of maximum possible staleness per operation. The table below is a ready decision for learning-API response types; copy its logic, not its numbers, calibrating numbers on your data's change rate, generation cost, and staleness sensitivity.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `# Caching policy per operation, documented in the contract (OpenAPI
# responses carry these headers; values calibrated per data change rate)
caching_policy:
  - operation: GET /courses            # public catalog, same for all
    cache_control: "public, max-age=300, s-maxage=600, stale-while-revalidate=3600"
    etag: '"courses-{filters}-{lang}-v{catalog_version}"'
    vary: [Accept-Language, Accept-Encoding]
    max_staleness_seconds: 3900        # documented honestly to clients
  - operation: GET /courses/{id}       # public detail
    cache_control: "public, max-age=60, stale-while-revalidate=600"
    etag: '"course-{id}-{lang}-v{resource_version}"'
    conditional_write: If-Match        # 412 on concurrent edit
  - operation: GET /me/progress        # private to the learner
    cache_control: "private, no-cache"
    etag: '"progress-{user_id}-v{progress_version}"'
    shared_cache: forbidden            # intermediaries store nothing
  - operation: POST /auth/token        # credentials in, tokens out
    cache_control: "no-store"
  - operation: GET /assets/app.v42.js  # versioned, never changes
    cache_control: "public, max-age=31536000, immutable"
  - operation: GET /reports/summary    # costly, permission-shaped
    cache_control: "private, max-age=30"
    note: "Permissions change content, so no shared caching; server-side
           memoization keyed by (user, scope, filters) instead."
  - operation: GET /exams/{id}/result   # private, changes once graded
    cache_control: "private, no-cache"
    etag: '"result-{user_id}-{exam_id}-v{attempt_version}"'
    note: "Revalidation is cheap; shared caching is forbidden even
           though results are read-heavy after grading."
monitoring:
  metrics: [hit_ratio_by_operation, revalidation_304_rate, origin_rps]
  alert_on: hit_ratio_collapse OR private_response_in_shared_cache
  review: monthly_max_staleness_vs_documented_policy`,
          explanation: {
            ar: "سياسة تخزين موثقة لكل عملية بمفتاح بصمة يشمل المرشحات واللغة والإصدار، وحد أقصى للقِدم معلن بصدق، ومنع صريح للمشاركة حيث تؤثر الصلاحيات.",
            en: "A documented per-operation caching policy with fingerprint keys covering filters, language, and version, honestly declared maximum staleness, and explicit sharing bans where permissions shape content.",
          },
          expectedOutput: `# Contract review: every GET declares Cache-Control, ETag, Vary, 304
# Two-user test: shared cache never serves user A's progress to user B
# Metrics: hit ratio and 304 rate visible per operation on a dashboard`,
        },
        table: {
          title: {
            ar: "قرار التخزين بحسب نوع الرد في واجهة تعليمية",
            en: "Caching decision by response type in a learning API",
          },
          headers: {
            ar: ["نوع الرد", "السياسة السليمة", "الخطأ الشائع"],
            en: ["Response type", "Sound policy", "Common mistake"],
          },
          rows: [
            {
              cellsAr: [
                "كتالوج عام متماثل",
                "`public` بدقائق + `stale-while-revalidate` + `ETag`",
                "لا تخزين أصلًا فيولَّد آلاف المرات يوميًا بلا داعٍ",
              ],
              cellsEn: [
                "Identical public catalog",
                "public for minutes + stale-while-revalidate + ETag",
                "No caching at all, regenerated thousands of times daily needlessly",
              ],
            },
            {
              cellsAr: [
                "تقدم متعلم خاص",
                "`private, no-cache` + `ETag` لإعادة تحقق رخيصة",
                "`public` فيتسرب تقدم مستخدم لآخر عبر ذاكرة مشتركة",
              ],
              cellsEn: [
                "Private learner progress",
                "private, no-cache + ETag for cheap revalidation",
                "public, leaking one learner's progress to another via shared cache",
              ],
            },
            {
              cellsAr: [
                "رموز ودفع وبيانات حساسة",
                "`no-store` قطعًا في كل رد",
                "`private` فقط فيبقى السر في ذاكرة متصفح مشترك الجهاز",
              ],
              cellsEn: [
                "Tokens, payment, sensitive data",
                "Strict no-store on every response",
                "private only, leaving the secret in a shared-device browser cache",
              ],
            },
            {
              cellsAr: [
                "ملف ثابت مُصدَّر العنوان",
                "`public, max-age` سنة + `immutable`",
                "مدة قصيرة لملف لا يتغير أبدًا فتُهدر إعادة جلب دائمة",
              ],
              cellsEn: [
                "Version-addressed static file",
                "public, one-year max-age + immutable",
                "Short lifetime for a never-changing file, wasting constant refetches",
              ],
            },
            {
              cellsAr: [
                "رد يغيّره `Accept-Language`",
                "`Vary: Accept-Language` ونسخة لكل لغة",
                "بلا `Vary` فتُخدم العربية لمن طلب الإنجليزية",
              ],
              cellsEn: [
                "Response varied by Accept-Language",
                "Vary: Accept-Language, one variant per language",
                "No Vary, serving Arabic to whoever asked for English",
              ],
            },
            {
              cellsAr: [
                "تقرير تشكّله الصلاحيات",
                "لا تخزين مشترك؛ تذكير خادمي بمفتاح مستخدم ونطاق",
                "ذاكرة مشتركة بمفتاح عنوان فقط تخلط نسخ الصلاحيات",
              ],
              cellsEn: [
                "Permission-shaped report",
                "No shared caching; server memoization keyed by user and scope",
                "Shared cache keyed by URL only, mixing permission variants",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تعد بإبطال فوري لا تملكه",
            en: "Warning: never promise instant invalidation you do not control",
          },
          body: {
            ar: "تطهير `CDN` لا يمسح ذاكرات المتصفحات والوكلاء؛ نسخة طويلة العمر عند عميل تبقى حتى انتهائها. صمّم مددًا قصيرة وإعادة تحقق وعناوين مُصدَّرة، ووثّق أقصى قِدم ممكن بدل وعد حذف عالمي كاذب.",
            en: "CDN purging does not clear browser and proxy caches; a long-lived client copy stays until expiry. Design short lifetimes, revalidation, and versioned URLs, documenting maximum possible staleness instead of a false global-deletion promise.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "تخزين مشترك لرد تشكّله الهوية أو الصلاحيات",
          en: "Shared caching of an identity- or permission-shaped response",
        },
        body: {
          ar: "أي رد يختلف بحسب المستخدم أو دوره أو خطته ولا يدخل ذلك في مفتاح الذاكرة سيُخدم لشخص خطأ عاجلًا. امنع المشاركة أو ضع البعد المؤثر في المفتاح صراحة، واختبر دائمًا بمستخدمين مختلفي الصلاحيات عبر الذاكرة نفسها.",
          en: "Any response varying by user, role, or plan without that entering the cache key will eventually serve the wrong person. Bar sharing or put the affecting dimension explicitly in the key, and always test with two differently-permissioned users through the same cache.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الخلط بين `no-cache` و`no-store`",
          en: "Confusing no-cache with no-store",
        },
        body: {
          ar: "`no-cache` تعني خزّن وأعد التحقق قبل الاستخدام، لا تعني لا تخزّن؛ واستخدامها لرموز حساسة يبقيها محفوظة في ذاكرات. للحساس استخدم `no-store`، وللخاص سريع التغير استخدم `no-cache` مع `ETag`.",
          en: "no-cache means store and revalidate before use, not do-not-store; using it for sensitive tokens keeps them saved in caches. Use no-store for the sensitive, and no-cache with ETag for fast-changing private data.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "`Vary` متضخمة تفتت الذاكرة حتى العدم",
          en: "A bloated Vary shattering the cache into nothing",
        },
        body: {
          ar: "إضافة `Cookie` أو `User-Agent` الكاملة إلى `Vary` تجعل كل طلب تقريبًا نسخة فريدة لا تتكرر، فتدفع كلفة الذاكرة دون إصابات. أعلن فقط الأبعاد قليلة القيم التي تغيّر الرد فعلًا كاللغة والترميز.",
          en: "Adding Cookie or full User-Agent to Vary makes nearly every request a unique never-repeated variant, paying cache cost with no hits. Declare only low-cardinality dimensions that truly change the response, like language and encoding.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "سياسة تخزين لخمس عمليات واختبار تسرب بمستخدمين",
          en: "A caching policy for five operations and a two-user leak test",
        },
        prompt: {
          ar: "حدّد سياسة `Cache-Control` و`ETag` و`Vary` لعمليات: قائمة دورات عامة، وتفاصيل دورة، وتقدمي الخاص، ولوحة مدير تشكلها الصلاحيات، ورد رمز دخول. ثم صف اختبارًا بمستخدمين عبر ذاكرة مشتركة يثبت عدم تسرب أي رد خاص.",
          en: "Specify Cache-Control, ETag, and Vary policy for: a public course list, course detail, my private progress, a permission-shaped admin dashboard, and a login-token response. Then describe a two-user test through a shared cache proving no private response leaks.",
        },
        requirements: {
          ar: [
            "سياسة مبررة لكل عملية بحسب عمومية الرد وحساسيته ومعدل تغيره.",
            "`Vary` مقصورة على أبعاد قليلة القيم تغيّر الرد فعلًا.",
            "اختبار مستخدمين يمر عبر الذاكرة المشتركة نفسها ويفحص المحتوى والترويسات.",
          ],
          en: [
            "A justified policy per operation by response publicness, sensitivity, and change rate.",
            "Vary restricted to low-cardinality dimensions truly changing the response.",
            "A two-user test passing through the same shared cache, checking content and headers.",
          ],
        },
        hint: {
          ar: "اسأل لكل رد: لو وصل هذا الجسم بالضبط إلى غريب، هل هذه كارثة؟ الإجابة تحدد `public` أو `private` أو `no-store` فورًا.",
          en: "Ask per response: if this exact body reached a stranger, is that a disaster? The answer immediately determines public, private, or no-store.",
        },
        solution: {
          language: "text",
          code: `Operation              Cache-Control                    ETag / Vary
---------------------  -------------------------------  --------------------------
GET /courses           public, max-age=300,             catalog version + lang;
                       stale-while-revalidate=3600      Vary: Accept-Language
GET /courses/{id}      public, max-age=60,              resource version + lang;
                       stale-while-revalidate=600       If-Match for writes
GET /me/progress       private, no-cache                user + progress version
GET /admin/dashboard   private, no-store                none; permissions shape
                                                          every field
POST /auth/token       no-store                         none; secret material

Two-user leak test (through the real shared cache / CDN staging):
1. User A (learner) fetches /me/progress and /admin/dashboard (403).
2. Admin fetches /admin/dashboard (200) through the same cache.
3. User B fetches both URLs; assert B sees only B's progress and 403,
   never A's body or the admin body; assert token response absent
   from cache storage and carries Cache-Control: no-store.
4. Repeat with Accept-Language ar then en on /courses; assert each
   language variant is served only to its requesters.
5. Staleness honesty check: edit a course title, then fetch through
   the shared cache repeatedly; assert the old title disappears no
   later than the documented max_staleness_seconds, and that a
   conditional revalidation after the edit returns 200 + new ETag.
6. Header audit: every GET in the contract declares Cache-Control;
   fail the build if an authenticated operation is marked public
   without an explicit allowlist entry reviewed by a second person.
Metrics asserted in staging: hit ratio, 304 rate, and origin
request rate per operation before and after enabling the policy.`,
          explanation: {
            ar: "سياسات متدرجة بحسب حساسية الرد وعموميته، واختبار تسرب فعلي عبر الذاكرة المشتركة بمستخدمين وصلاحيات ولغات مختلفة.",
            en: "Graduated policies by response sensitivity and publicness, and a real leak test through the shared cache with different users, permissions, and languages.",
          },
        },
      },
      {
        title: {
          ar: "إعادة تحقق وكتابة شرطية تمنع التحديث المفقود",
          en: "Revalidation and conditional writes preventing lost updates",
        },
        prompt: {
          ar: "صمّم تدفق عميل يحرّر عنوان دورة: يقرأ مع `ETag`، ويعيد التحقق عند القِدم، ويكتب بـ`If-Match`، ويعالج `412` بإعادة قراءة وعرض تعارض للمستخدم بدل دهس تعديل زميل. اذكر ردود الخادم المتوقعة في كل خطوة.",
          en: "Design a client flow editing a course title: it reads with ETag, revalidates when stale, writes with If-Match, and handles 412 by re-reading and showing a conflict instead of overwriting a colleague's edit. State expected server responses per step.",
        },
        requirements: {
          ar: [
            "قراءة أولى ببصمة وسياسة حداثة، وإعادة تحقق `304`/`200` عند القِدم.",
            "كتابة بـ`If-Match` ترد `412` عند تغيّر الإصدار منذ القراءة.",
            "معالجة تعارض تعيد القراءة وتعرض الفرق ولا تعيد الكتابة عمياء.",
          ],
          en: [
            "First read with fingerprint and freshness policy, 304/200 revalidation when stale.",
            "An If-Match write returning 412 when the version changed since reading.",
            "Conflict handling that re-reads and shows the difference, never blindly rewriting.",
          ],
        },
        hint: {
          ar: "البصمة التي قرأت بها هي شهادتك على الإصدار الذي بنيت تعديلك عليه؛ اجعل الخادم يشترطها عند الكتابة.",
          en: "The fingerprint you read with is your proof of the version your edit is based on; make the server require it on write.",
        },
        solution: {
          language: "http",
          code: `# 1) Read: capture validator alongside the data being edited
GET /api/v1/courses/7 HTTP/1.1
-> 200 OK, ETag: "course-7-v128", Cache-Control: public, max-age=60
   {"id": 7, "title": "REST basics", "lessons": 21}

# 2) Copy went stale before editing: revalidate cheaply
GET /api/v1/courses/7 HTTP/1.1
If-None-Match: "course-7-v128"
-> 304 Not Modified (unchanged; edit confidently on v128)
   or 200 with ETag "course-7-v129" (changed; show new base first)

# 3) Conditional write: apply only on the version I based my edit on
PATCH /api/v1/courses/7 HTTP/1.1
If-Match: "course-7-v128"
Content-Type: application/json
{"title": "REST and OpenAPI basics"}
-> 200 OK, ETag: "course-7-v130"          (nobody raced me)
-> 412 Precondition Failed               (a colleague saved v129 first)

# 4) On 412: re-read, diff colleague title vs mine, let the user merge;
#    never retry the same PATCH blindly (that is the lost update).`,
          explanation: {
            ar: "بصمة القراءة شرط للكتابة، و`412` إشارة تعارض تعالج بإعادة قراءة ودمج واعٍ لا بإعادة كتابة عمياء تدهس عمل زميل.",
            en: "The read fingerprint conditions the write, and 412 signals a conflict handled by re-reading and conscious merging, not blind rewriting over a colleague's work.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`Cache-Control` قرار أمني وأدائي: `public` للمتماثل العام، و`private` للخاص، و`no-store` للحساس، و`no-cache` تعني إعادة تحقق لا منع حفظ.",
      "الطلب الشرطي بـ`ETag`/`If-None-Match` يرد `304` بلا جسم عند عدم التغير، وبصمة من رقم إصدار تجعل القرار رخيصًا.",
      "كل ما يغيّر الرد في العنوان أو `Vary` أو يمنع التخزين المشترك؛ وإلا خدمت الذاكرة نسخة شخص لآخر.",
      "`If-Match` عند الكتابة و`412` عند التعارض يمنعان التحديث المفقود بين محررين متزامنين.",
      "الإبطال العالمي الفوري وعد كاذب؛ مدد قصيرة وإعادة تحقق و`stale-while-revalidate` وعناوين مُصدَّرة وأقصى قِدم موثق هو الصدق الهندسي.",
    ],
    takeawaysEn: [
      "Cache-Control is a security and performance decision: public for identical public data, private for personal, no-store for sensitive, and no-cache means revalidate, not do-not-store.",
      "Conditional requests with ETag/If-None-Match answer bodyless 304 when unchanged, and a version-number fingerprint makes the decision cheap.",
      "Everything changing the response belongs in the URL or Vary, or bars shared caching; otherwise the cache serves one person's copy to another.",
      "If-Match on writes with 412 on conflict prevents lost updates between concurrent editors.",
      "Instant global invalidation is a false promise; short lifetimes, revalidation, stale-while-revalidate, versioned URLs, and documented maximum staleness are engineering honesty.",
    ],
    glossary: [
      {
        term: "ETag",
        definition: {
          ar: "بصمة تمثيل مورد يرسلها الخادم ويعيدها العميل في `If-None-Match` لطلب شرطي يرد `304` عند عدم التغير.",
          en: "A resource-representation fingerprint the server sends and the client returns in If-None-Match for a conditional request answering 304 when unchanged.",
        },
      },
      {
        term: "304 Not Modified",
        definition: {
          ar: "رد بلا جسم يعني نسختك المخزنة ما تزال صالحة، مع ترويسات حداثة مجددة تعيد ضبط عمرها.",
          en: "A bodyless response meaning your stored copy is still valid, with refreshed freshness headers resetting its age.",
        },
      },
      {
        term: "Shared Cache",
        definition: {
          ar: "ذاكرة وسيطة (`CDN` أو بوابة) تخدم عملاء كثيرين من نسخة واحدة، لا تصلح إلا لردود عامة متماثلة أو مفاتيح كاملة الأبعاد.",
          en: "An intermediary cache (CDN or gateway) serving many clients from one copy, fit only for identical public responses or fully-dimensioned keys.",
        },
      },
      {
        term: "stale-while-revalidate",
        definition: {
          ar: "توجيه يسمح بخدمة نسخة قديمة قليلًا أثناء جلب تحديث خلفي، فيجمع سرعة الذاكرة وحداثة شبه فورية.",
          en: "A directive allowing serving a slightly stale copy while fetching a background update, combining cache speed with near-instant freshness.",
        },
      },
      {
        term: "Vary",
        definition: {
          ar: "ترويسة تعلن أبعاد الطلب التي تغيّر الرد كاللغة، فتخزّن الذاكرة نسخة لكل قيمة ولا تخلطها.",
          en: "A header declaring request dimensions that change the response, like language, so the cache stores one variant per value without mixing.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// etag-conditional-request-demo.js - run: node <file>
// Simulates a resource with a version-based ETag, a client cache,
// conditional revalidation (304), and If-Match conditional writes (412).

const resource = { id: 7, title: "REST basics", lessons: 21, version: 128 };
const etagOf = (r) => '"course-' + r.id + '-v' + r.version + '"';

function getCourse(ifNoneMatch) {
  const etag = etagOf(resource); // cheap: from version, no body built yet
  if (ifNoneMatch === etag) {
    return { status: 304, etag, body: null }; // reuse client copy
  }
  return {
    status: 200,
    etag,
    cacheControl: "public, max-age=60, stale-while-revalidate=600",
    body: { id: resource.id, title: resource.title, lessons: resource.lessons },
  };
}

function patchCourse(ifMatch, changes) {
  if (ifMatch !== etagOf(resource)) {
    return { status: 412, code: "PRECONDITION_FAILED" }; // someone raced you
  }
  Object.assign(resource, changes);
  resource.version += 1;
  return { status: 200, etag: etagOf(resource) };
}

// 1) First fetch fills the client cache.
let res = getCourse(null);
console.log("GET            ->", res.status, res.etag, JSON.stringify(res.body));
const clientEtag = res.etag;

// 2) Stale copy revalidates: unchanged, so 304 with no body bytes.
res = getCourse(clientEtag);
console.log("GET If-None-Match ->", res.status, "body:", res.body);

// 3) A colleague edits first (version moves), my conditional write fails.
console.log("colleague PATCH ->", JSON.stringify(patchCourse(clientEtag, { lessons: 22 })));
console.log("my PATCH (stale) ->", JSON.stringify(patchCourse(clientEtag, { title: "Mine" })));

// 4) Re-read to get the new base, then write against it successfully.
res = getCourse(clientEtag);
console.log("GET revalidate ->", res.status, res.etag);
console.log("my PATCH (fresh) ->", JSON.stringify(patchCourse(res.etag, { title: "REST and OpenAPI" })));


// --- Vary: one URL, one stored variant per language ---
const sharedCache = new Map(); // key: url + "|" + language
function cachedCatalog(lang) {
  const key = "/courses|" + lang;
  if (sharedCache.has(key)) return "HIT " + key + " -> " + sharedCache.get(key);
  const body = lang === "ar" ? "قائمة الدورات" : "Course list";
  sharedCache.set(key, body);
  return "MISS " + key + " -> stored variant";
}
console.log(cachedCatalog("ar"));
console.log(cachedCatalog("en")); // different variant, never mixed
console.log(cachedCatalog("ar")); // hit on the Arabic variant only

// --- Private responses never enter the shared cache ---
function storeResponse(cacheControl, url, body) {
  if (cacheControl.includes("no-store")) return "NOT STORED (no-store)";
  if (cacheControl.includes("private")) return "BROWSER ONLY (private)";
  sharedCache.set(url, body);
  return "SHARED CACHE (public)";
}
console.log(storeResponse("private, no-cache", "/me/progress", "..."));
console.log(storeResponse("no-store", "/auth/token", "..."));
console.log(storeResponse("public, max-age=300", "/courses", "..."));

// Output:
// GET            -> 200 "course-7-v128" {"id":7,...}
// GET If-None-Match -> 304 body: null
// colleague PATCH -> {"status":200,"etag":"\\"course-7-v129\\""}
// my PATCH (stale) -> {"status":412,"code":"PRECONDITION_FAILED"}
// GET revalidate -> 200 "course-7-v129"
// my PATCH (fresh) -> {"status":200,"etag":"\\"course-7-v130\\""}`,
    quiz: [
      {
        questionAr:
          "علّم مطوّر رد `GET /me/progress` بـ`Cache-Control: public, max-age=300` لتسريع الواجهة، فبدأ متعلمون يرون تقدم غيرهم. ما السبب الجذري؟",
        questionEn:
          "A developer marked GET /me/progress with Cache-Control: public, max-age=300 to speed the API, and learners began seeing each other's progress. What is the root cause?",
        optionsAr: [
          "ذاكرة مشتركة خدمت أول رد خاص مخزّن لكل من طلب العنوان نفسه؛ الرد الخاص يجب أن يكون `private` (أو `no-store`) ولا يدخل ذاكرة مشتركة أصلًا",
          "مدة `max-age` قصيرة جدًا فتختلط الردود عند التجديد",
          "غياب `ETag` يجعل الذاكرة تخمن صاحب كل رد",
          "المتصفحات تخلط ملفات تعريف الارتباط بين المستخدمين على الجهاز نفسه",
        ],
        optionsEn: [
          "A shared cache served the first stored private response to everyone requesting the same URL; a private response must be private (or no-store) and never enter a shared cache",
          "max-age is too short, mixing responses at refresh",
          "Missing ETag makes the cache guess each response's owner",
          "Browsers mix cookies between users on the same device",
        ],
        answer: 0,
        explanationAr:
          "`public` إذن صريح للوسطاء بالتخزين والخدمة لغير صاحب الرد. المدة والبصمة لا تصلحان قرار مشاركة خاطئًا لبيانات خاصة.",
        explanationEn:
          "public is explicit permission for intermediaries to store and serve to others. Lifetime and fingerprint cannot fix a wrong sharing decision for private data.",
      },
      {
        questionAr:
          "رد رمز دخول يحمل `Cache-Control: no-cache` ظنًا أنه يمنع الحفظ، فوجدته مراجعة أمن محفوظًا في ذاكرات. ما التصحيح؟",
        questionEn:
          "A login-token response carries Cache-Control: no-cache believing it prevents storage, and a security review finds it saved in caches. What is the correction?",
        optionsAr: [
          "إضافة `max-age=0` إلى `no-cache` تكفي لمنع الحفظ",
          "الرموز آمنة في الذاكرات ما دامت قصيرة العمر",
          "`no-cache` تعني خزّن وأعد التحقق قبل الاستخدام؛ للحساس استخدم `no-store` التي تمنع الحفظ أصلًا في أي ذاكرة",
          "تشفير الرمز قبل إرساله يجعل تخزينه مقبولًا",
        ],
        optionsEn: [
          "Adding max-age=0 to no-cache suffices to prevent storage",
          "Tokens are safe in caches while short-lived",
          "no-cache means store and revalidate before use; for sensitive data use no-store, which forbids saving in any cache at all",
          "Encrypting the token before sending makes storing it acceptable",
        ],
        answer: 2,
        explanationAr:
          "الاسم مضلل تاريخيًا: `no-cache` إعادة تحقق، و`no-store` منع حفظ. قصر العمر والتشفير لا يغيران أن سرًّا محفوظًا في ذاكرة مشتركة الجهاز خطر.",
        explanationEn:
          "The name is historically misleading: no-cache is revalidation, no-store is storage prohibition. Short life and encryption do not change that a secret saved in a shared-device cache is a risk.",
      },
      {
        questionAr:
          "عميل يعيد التحقق بـ`If-None-Match` فيرد الخادم `304` لكنه يولّد الجسم كاملًا من قاعدة البيانات ليحسب بصمته. ما الفائدة المفقودة والإصلاح؟",
        questionEn:
          "A client revalidates with If-None-Match and the server answers 304, but it generates the full body from the database to compute the fingerprint. What benefit is lost, and what is the fix?",
        optionsAr: [
          "لا فائدة مفقودة؛ `304` يوفر كل شيء دائمًا",
          "وفر النقل فقط وبقيت كلفة التوليد؛ احسب `ETag` من رقم إصدار أو `updated_at` وحجم ولغة التمثيل بقراءة خفيفة قبل توليد أي جسم",
          "الإصلاح إلغاء `ETag` والاكتفاء بمدة `max-age` طويلة",
          "الإصلاح ضغط الجسم قبل تجزئته لتسريع التوليد",
        ],
        optionsEn: [
          "No benefit is lost; 304 always saves everything",
          "Only transfer was saved while generation cost remained; compute the ETag from version number or updated_at, size, and representation language with a light read before generating any body",
          "The fix is dropping ETag and relying on a long max-age",
          "The fix is compressing the body before hashing to speed generation",
        ],
        answer: 1,
        explanationAr:
          "قيمة المحقق قرار رخيص قبل العمل الغالي. مدة طويلة بلا تحقق تقدّم بيانات قديمة، والضغط لا يلغي كلفة الاستعلام والتسلسل.",
        explanationEn:
          "A validator's value is a cheap decision before expensive work. A long lifetime without revalidation serves stale data, and compression does not remove query and serialization cost.",
      },
      {
        questionAr:
          "وعدت وثائقك العملاء بأن تعديل دورة «يظهر فورًا لكل المستخدمين» بينما الرد `public, max-age=3600` بلا إعادة تحقق. ما المشكلة والتصميم الصادق؟",
        questionEn:
          "Your docs promise clients a course edit 'appears instantly for all users' while the response is public, max-age=3600 with no revalidation. What is the problem and the honest design?",
        optionsAr: [
          "لا مشكلة؛ تطهير `CDN` يمسح ذاكرات كل المتصفحات والوكلاء فورًا",
          "المشكلة في صياغة الوعد فقط، والتصميم سليم تقنيًا",
          "رفع `max-age` إلى يوم يجعل الظهور أسرع عند التعديل",
          "نسخ العملاء تبقى حتى انتهاء الساعة ولا تملك إبطالها؛ قصّر المدة وأضف `ETag` وإعادة تحقق أو `stale-while-revalidate` ووثّق أقصى قِدم ممكن بصدق",
        ],
        optionsEn: [
          "No problem; CDN purging instantly clears every browser and proxy cache",
          "Only the promise's wording is wrong; the design is technically sound",
          "Raising max-age to a day makes edits appear faster",
          "Client copies persist until the hour expires and you cannot invalidate them; shorten lifetime, add ETag revalidation or stale-while-revalidate, and honestly document maximum possible staleness",
        ],
        answer: 3,
        explanationAr:
          "الإبطال لا يصل ذاكرات لا تملكها، فالوعد الفوري كاذب بنيويًا. التصميم الصادق يقلل نافذة القِدم ويعلن حدها الأقصى بدل إنكارها.",
        explanationEn:
          "Invalidation cannot reach caches you do not own, so the instant promise is structurally false. Honest design shrinks the staleness window and declares its maximum instead of denying it.",
      },
    ],
  },
  {
    slug: "api-idempotency-webhooks",
    titleAr: "عدم التكرار والخطافات: إعادة محاولة آمنة وإشعارات موقّعة",
    titleEn: "Idempotency and webhooks: safe retries and signed notifications",
    summaryAr:
      "جعل إعادة المحاولة آمنة في شبكة غير موثوقة: الفرق بين مناهج آمنة وعديمة الأثر الجانبي المكرر (`Safe`/`Idempotent Methods`) وعمليات إنشاء تحتاج مفتاح عدم تكرار (`Idempotency-Key`) بتصميم تخزينه وبصمة طلبه ومدة الاحتفاظ به وردوده عند التعارض، ووهم «مرة واحدة بالضبط» (`Exactly-Once`) ولماذا الهدف العملي «على الأقل مرة مع إزالة تكرار»، ثم الخطافات (`Webhooks`) بوصفها واجهة عكسية: توقيع `HMAC` والتحقق منه بزمن ثابت، وحماية إعادة التشغيل (`Replay`) بالطابع الزمني، وإعادة تسليم بتراجع أسي وطابور رسائل ميتة (`Dead-Letter`)، وترتيب أحداث لا يُفترض أبدًا بل يُصمم حوله.",
    summaryEn:
      "Making retries safe on an unreliable network: the difference between safe and idempotent methods and create operations needing an Idempotency-Key—designing its storage, request fingerprint, retention, and conflict responses—the exactly-once illusion and why the practical goal is at-least-once with deduplication, then webhooks as a reverse API: HMAC signing and constant-time verification, replay protection via timestamps, redelivery with exponential backoff and a dead-letter queue, and event ordering that is never assumed but designed around.",
    duration: "135 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc9110.html",
    prerequisitesAr: [
      "إتمام الوحدتين الأولى والثانية من دورة `REST/OpenAPI` ودرسَي المصادقة وتحديد المعدل؛ فإعادة المحاولة المنضبطة تفترضهما.",
      "إتمام دورة باك إند (`Node.js` أو `Django`)؛ هذه الدورة تخصص يليهما في المسار الموجّه، وتفترض فهم المعاملات (`Transactions`) والقيود الفريدة في قاعدة البيانات.",
      "معرفة مناهج `HTTP` ورموز الحالة، خصوصًا أن انقطاع الشبكة بعد تنفيذ الخادم وقبل وصول الرد حالة طبيعية لا استثناء نادر.",
    ],
    prerequisitesEn: [
      "Units 1–2 of this REST/OpenAPI course and the authentication and rate-limiting lessons; disciplined retries assume both.",
      "A backend course (Node.js or Django); this course is a specialization following them in the guided path and assumes database transactions and unique constraints.",
      "HTTP methods and status codes, especially that a network drop after server execution but before response arrival is normal, not a rare exception.",
    ],
    objectivesAr: [
      "تصنيف العمليات بحسب أمان إعادة محاولتها: آمنة، أو عديمة تكرار الأثر بطبيعتها، أو إنشاء يحتاج مفتاحًا.",
      "تصميم `Idempotency-Key` كاملًا: توليد العميل، ونطاق المفتاح، وبصمة الطلب، وتخزين الرد، ومدة الاحتفاظ، ورد التعارض.",
      "شرح لماذا «مرة واحدة بالضبط» وهم عبر شبكة، وبناء «على الأقل مرة + إزالة تكرار» بقيود فريدة ومعاملات.",
      "توقيع خطافات بـ`HMAC` والتحقق منها بزمن ثابت مع حماية إعادة تشغيل بطابع زمني ونافذة قبول.",
      "تصميم تسليم خطافات موثوق: إعادة بتراجع أسي واهتزاز، وطابور ميت، وسجل تسليم، وعدم افتراض ترتيب الأحداث.",
    ],
    objectivesEn: [
      "Classify operations by retry safety: safe, naturally idempotent, or creates needing a key.",
      "Design a complete Idempotency-Key: client generation, key scope, request fingerprint, response storage, retention, and conflict response.",
      "Explain why exactly-once is an illusion over a network, and build at-least-once plus deduplication with unique constraints and transactions.",
      "Sign webhooks with HMAC and verify in constant time, with replay protection via timestamp and acceptance window.",
      "Design reliable webhook delivery: exponential-backoff retries with jitter, dead-letter queue, delivery log, and never assuming event order.",
    ],
    explanationAr: [
      "الشبكة تكذب بالصمت: يرسل العميل طلب إنشاء طلب شراء، ينفذه الخادم ويحفظه، ثم ينقطع الاتصال قبل وصول الرد. العميل الآن أمام سؤال مستحيل من منظوره وحده: هل نُفّذ الطلب أم لا؟ إن أعاد المحاولة بلا حماية أنشأ طلبين وخصم مرتين، وإن لم يعِد فقد عملية مشروعة. هذه ليست حالة حدية نادرة بل طبيعة أي شبكة، وتصميم الواجهات الإنتاجية يبدأ من افتراضها. مناهج `GET` و`HEAD` آمنة (`Safe`) بلا أثر جانبي مقصود فإعادتها حرة، و`PUT` و`DELETE` عديمة تكرار الأثر (`Idempotent`) بطبيعتها لأن تكرار الحالة النهائية نفسها لا يغير شيئًا إضافيًا، أما `POST` إنشاء فهو موضع الخطر الذي يحتاج آلية صريحة.",
      "الآلية القياسية الناشئة هي مفتاح عدم التكرار (`Idempotency-Key`، مسودة `IETF` لواجهات `HTTP` تتبناها بوابات دفع كبرى): يولّد العميل معرّفًا فريدًا لكل عملية منطقية واحدة — لا لكل محاولة — ويرسله في ترويسة مع كل إعادة للطلب نفسه. يخزّن الخادم المفتاح مقترنًا بنطاقه (العميل والعملية) وبصمة الطلب (`Fingerprint` من المنهج والمسار والجسم) وحالة التنفيذ والرد النهائي، داخل معاملة أو قيد فريد يمنع سباق محاولتين متزامنتين. إعادة بالمفتاح والبصمة نفسيهما تعيد الرد المخزّن دون تنفيذ جديد، وإعادة بالمفتاح نفسه وجسم مختلف تعارض يرد `422` أو `409` لأنه خطأ عميل خطير، ومحاولة أثناء تنفيذ الأولى ترد `409` مع إرشاد انتظار أو تنتظر اكتمالها بحسب تصميمك الموثق. واحتفظ بالمفاتيح مدة معلنة (24 ساعة نموذجيًا) ثم احذفها، ووثّق كل ذلك في العقد.",
      "لماذا لا نعد بـ«مرة واحدة بالضبط» (`Exactly-Once`)؟ لأن إثبات أن رسالة وصلت يحتاج رسالة تأكيد قد تضيع بدورها، وهكذا بلا نهاية عبر شبكة غير موثوقة؛ الأنظمة الصادقة تعد بـ«على الأقل مرة» (`At-Least-Once`) في التسليم مع إزالة تكرار (`Deduplication`) عند المستقبِل تجعل الأثر مرة واحدة عمليًا. أدوات الإزالة: مفاتيح عدم تكرار للطلبات، ومعرفات أحداث فريدة للخطافات تخزّن عند المعالجة، وقيود فريدة في قاعدة البيانات (`UNIQUE`) كخط دفاع أخير لا يعتمد على منطق التطبيق وحده، ومعاملات تجعل «سجّل أنني عالجت» و«نفّذ الأثر» ذريين معًا فلا يقع أحدهما دون الآخر عند انهيار بينهما.",
      "الخطاف (`Webhook`) واجهة عكسية: خادمك عميل يرسل حدثًا (`POST`) إلى عنوان يملكه المستهلك عند وقوع شيء — دفعة اكتملت، شهادة صدرت، اشتراك أُلغي. ولأن أي شخص يستطيع إرسال `POST` لعنوان المستهلك مدعيًا أنه أنت، يوقّع المرسل الجسم الخام بسرّ مشترك بـ`HMAC-SHA256` ويرسل التوقيع والطابع الزمني في ترويسات، ويتحقق المستقبِل بحساب التوقيع على البايتات الخام كما وصلت — لا على `JSON` أعيد تسلسله — ومقارنة بزمن ثابت (`Constant-Time`) ورفض طابع أقدم من نافذة قصيرة (5 دقائق نموذجيًا) ضد إعادة تشغيل طلب ملتقط. والتسليم نفسه غير مضمون الوصول ولا الترتيب: أعد المحاولة بتراجع أسي واهتزاز لساعات أو أيام بحسب أهمية الحدث، ثم طابور رسائل ميتة (`Dead-Letter`) وسجل تسليم يستطيع المستهلك فحصه وإعادة تشغيله من لوحة تحكم، واجعل معالجة المستقبِل عديمة تكرار الأثر بمعرف حدث فريد ولا تفترض أن حدث الإلغاء يصل بعد حدث الإنشاء دائمًا.",
    ],
    explanationEn: [
      "The network lies by silence: a client sends a create-order request, the server executes and saves it, then the connection drops before the response arrives. The client faces a question impossible from its viewpoint alone: did it execute or not? Retry unprotected and it creates two orders and charges twice; do not retry and a legitimate operation is lost. This is not a rare edge case but the nature of any network, and production API design starts by assuming it. GET and HEAD are safe with no intended side effect, so retrying is free; PUT and DELETE are naturally idempotent because repeating the same final state changes nothing further; POST creates are the danger zone needing an explicit mechanism.",
      "The emerging standard mechanism is the Idempotency-Key (an IETF HTTPAPI draft adopted by major payment gateways): the client generates a unique identifier per logical operation—not per attempt—and sends it in a header with every retry of the same request. The server stores the key with its scope (client and operation), a request fingerprint (method, path, body), execution state, and final response, inside a transaction or unique constraint preventing a race between concurrent attempts. A retry with the same key and fingerprint returns the stored response without new execution; the same key with a different body is a conflict answered 422 or 409 because it is a serious client error; an attempt during the first's execution gets 409 with wait guidance or waits for completion, per your documented design. Retain keys for a declared period (24 hours typically), then delete, documenting all of it in the contract.",
      "Why not promise exactly-once? Because proving a message arrived needs an acknowledgment that may itself be lost, endlessly, over an unreliable network; honest systems promise at-least-once delivery with deduplication at the receiver making the effect once in practice. Deduplication tools: idempotency keys for requests, unique event IDs for webhooks stored at processing time, database unique constraints as a last defense not depending on application logic alone, and transactions making 'record that I processed' and 'apply the effect' atomic together so neither happens without the other in a crash between them.",
      "A webhook is a reverse API: your server is a client POSTing an event to a consumer-owned URL when something happens—payment completed, certificate issued, subscription cancelled. Because anyone can POST to the consumer's URL claiming to be you, the sender signs the raw body with a shared secret via HMAC-SHA256, sending signature and timestamp in headers; the receiver verifies by computing over the raw bytes as received—not re-serialized JSON—comparing in constant time and rejecting timestamps older than a short window (5 minutes typically) against replay of a captured request. Delivery itself guarantees neither arrival nor order: retry with exponential backoff and jitter for hours or days by event importance, then a dead-letter queue and a delivery log the consumer can inspect and replay from a dashboard, make receiver processing idempotent via unique event IDs, and never assume a cancellation event always arrives after the creation event.",
    ],
    sections: [
      {
        title: {
          ar: "مفتاح عدم التكرار: عقد إعادة محاولة للإنشاء والعمليات الخطرة",
          en: "The Idempotency-Key: a retry contract for creates and dangerous operations",
        },
        paragraphs: {
          ar: [
            "اطلب المفتاح أو شجّعه بقوة في كل `POST` منشئ أو محرّك مال أو مرسل رسائل، ووثّق في `OpenAPI` الترويسة وردود التعارض ومدة الاحتفاظ. يولّد العميل المفتاح مرة لكل عملية منطقية (`UUID` مثلًا) ويعيد استعماله حرفيًا في كل إعادة محاولة للعملية نفسها، ويولّد مفتاحًا جديدًا لعملية جديدة حتى لو تشابه الجسم. على الخادم، النطاق الصحيح للمفتاح هو العميل المصادق عليه والعملية معًا، فلا يتصادم مفتاحا عميلين ولا يعيد مفتاح عملية إنشاء رد عملية دفع. وبصمة الطلب من المنهج والمسار والجسم الخام أو المطبّع تكشف إعادة استعمال المفتاح لجسم مختلف، وهي خطأ يجب أن يفشل بصوت عالٍ لا أن يعيد ردًا قديمًا صامتًا لطلب جديد.",
            "التنفيذ الصحيح سباقي بطبيعته: محاولتان متزامنتان بالمفتاح نفسه يجب ألا تنفذا معًا. احجز المفتاح أولًا بقيد فريد وحالة «قيد التنفيذ» داخل معاملة، فإن وجدته محجوزًا رد `409` مع `Retry-After` قصير أو انتظر، وإن وجدته مكتملًا أعد الرد المخزّن برمزه وجسمه وترويساته الجوهرية، وإن فشل التنفيذ فشلًا قابلًا للإعادة فقرر ووثّق: هل تحرر المفتاح لمحاولة جديدة أم تخزّن الفشل؟ بوابات الدفع تخزّن حتى ردود الخطأ النهائية غالبًا حتى تكون الإعادة حتمية. وانتبه أن تخزين الرد يعني تخزين جسم قد يحمل بيانات حساسة؛ حدّد مدة الاحتفاظ وشفّر أو قلّص ما تخزّنه، ولا تسجّل المفتاح والجسم معًا في سجلات مكشوفة.",
          ],
          en: [
            "Require or strongly encourage the key on every creating, money-moving, or message-sending POST, documenting the header, conflict responses, and retention in OpenAPI. The client generates the key once per logical operation (a UUID, say) and reuses it verbatim on every retry of that operation, generating a fresh key for a new operation even if the body looks identical. Server-side, the key's correct scope is authenticated client plus operation together, so two clients' keys never collide and a create key never returns a payment response. A request fingerprint from method, path, and raw or normalized body detects key reuse with a different body—a serious error that must fail loudly, not silently return an old response to a new request.",
            "Correct implementation is inherently racy: two concurrent attempts with the same key must not both execute. Reserve the key first with a unique constraint and an in-progress state inside a transaction; if found reserved, answer 409 with a short Retry-After or wait; if found completed, return the stored response with its status, body, and essential headers; if execution failed retryably, decide and document: release the key for a fresh attempt or store the failure? Payment gateways usually store even final error responses so retries are deterministic. Note storing the response means storing a body possibly carrying sensitive data; bound retention, encrypt or minimize what you store, and never log key and body together in exposed logs.",
          ],
        },
        code: {
          language: "http",
          snippet: `# First attempt: client-generated key per logical operation
POST /api/v1/orders HTTP/1.1
Host: api.example.com
Authorization: Bearer PLACEHOLDER_TOKEN
Idempotency-Key: 7f3a9c2e-PLACEHOLDER-UUID
Content-Type: application/json

{"course_id": 7, "amount_cents": 4900, "currency": "USD"}

HTTP/1.1 201 Created
Content-Type: application/json
Location: /api/v1/orders/ord_123

{"id": "ord_123", "status": "paid", "amount_cents": 4900}

# Network dropped before the client saw 201. Retry: SAME key, SAME body.
POST /api/v1/orders HTTP/1.1
Idempotency-Key: 7f3a9c2e-PLACEHOLDER-UUID
Content-Type: application/json

{"course_id": 7, "amount_cents": 4900, "currency": "USD"}

HTTP/1.1 201 Created
Idempotency-Replayed: true
Location: /api/v1/orders/ord_123

{"id": "ord_123", "status": "paid", "amount_cents": 4900}
# No second order, no second charge: stored response replayed.

# Same key, DIFFERENT body = serious client bug, fail loudly:
# -> 422 {"code": "IDEMPOTENCY_KEY_REUSED", ...}
# Same key while first attempt still executing:
# -> 409 {"code": "IDEMPOTENCY_IN_PROGRESS"} with Retry-After: 2`,
          explanation: {
            ar: "مفتاح واحد لعملية منطقية واحدة يعيد الرد المخزّن عند إعادة المحاولة، ويفشل بصوت عالٍ عند إعادة استعماله لجسم مختلف أو أثناء التنفيذ.",
            en: "One key per logical operation replays the stored response on retry, and fails loudly when reused with a different body or during execution.",
          },
          expectedOutput: `# Retry after lost response  -> same 201, same order id, no double charge
# Key reused, body changed   -> 422 IDEMPOTENCY_KEY_REUSED
# Concurrent duplicate       -> 409 IDEMPOTENCY_IN_PROGRESS + Retry-After`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مفتاح جديد لكل محاولة يلغي الحماية",
            en: "Warning: a new key per attempt cancels the protection",
          },
          body: {
            ar: "أشهر خطأ عميل توليد `UUID` جديد داخل حلقة إعادة المحاولة، فيرى الخادم عمليات جديدة مشروعة وينفذها كلها. المفتاح هوية العملية المنطقية: يولَّد قبل الحلقة ويُعاد استعماله حرفيًا في كل محاولة.",
            en: "The commonest client bug is generating a fresh UUID inside the retry loop, so the server sees new legitimate operations and executes them all. The key is the logical operation's identity: generate it before the loop and reuse it verbatim every attempt.",
          },
        },
      },
      {
        title: {
          ar: "توقيع الخطافات والتحقق منها: `HMAC` وطابع زمني وزمن ثابت",
          en: "Signing and verifying webhooks: HMAC, timestamp, constant time",
        },
        paragraphs: {
          ar: [
            "عامل عنوان خطاف المستهلك كواجهة عامة مكشوفة للإنترنت كله، لأنها كذلك. يوقّع المرسل محتوى موقّعًا صريح الصيغة — الطابع الزمني ثم نقطة ثم الجسم الخام — بسرّ لكل نقطة نهاية (`Endpoint Secret`) يولَّد عشوائيًا ويُعرض مرة واحدة ويقبل التدوير بفترتي قبول متداخلتين، ويرسل `Webhook-Signature: t=...,v1=...` ومعرف حدث فريدًا ونوعه. يتحقق المستقبِل بترتيب صارم: اقرأ الجسم الخام بايتات كما وصل قبل أي تحليل، وارفض طابعًا خارج نافذة خمس دقائق، واحسب `HMAC-SHA256` بالسرّ، وقارن بزمن ثابت لا بمقارنة نصية تتسرب منها البادئة الصحيحة عبر التوقيت، ثم فقط حلّل `JSON` وعالج. تحقق على جسم أعيد تسلسله يفشل مع اختلاف مسافة أو ترتيب مفاتيح، وهو سبب كلاسيكي لخطافات «لا تعمل» رغم صحة السرّ.",
            "بعد التحقق، اجعل المعالجة عديمة تكرار الأثر بمعرف الحدث: خزّن `event_id` بقيد فريد داخل معاملة المعالجة نفسها، فإن وصل الحدث مكررًا — وسيصل، لأن إعادة التسليم طبيعية — رد `200` دون أثر ثانٍ. ورد بسرعة: اقبل الحدث وخزّنه في طابور ورد `2xx` خلال ثوانٍ، وعالج ثقيلًا في الخلفية؛ مستقبِل بطيء يرد بعد مهلة المرسل يتلقى إعادة تسليم لحدث عالجه فعلًا. ولا تفترض الترتيب: قد يصل `subscription.cancelled` قبل `subscription.created` عند إعادة تسليم متعثرة، فصمّم معالجًا يتحقق من الحالة الحالية من المصدر أو يطبق انتقالات حالة تتحمل أي ترتيب، وضمّن في الحدث رقم إصدار أو زمن وقوع يساعد على الحسم.",
          ],
          en: [
            "Treat the consumer's webhook URL as a public internet-facing API, because it is one. The sender signs an explicitly formatted signed content—timestamp, dot, raw body—with a per-endpoint secret generated randomly, shown once, and rotatable with overlapping acceptance windows, sending Webhook-Signature: t=...,v1=... plus a unique event ID and type. The receiver verifies in strict order: read the raw body bytes as arrived before any parsing, reject timestamps outside a five-minute window, compute HMAC-SHA256 with the secret, compare in constant time rather than string comparison leaking the correct prefix via timing, and only then parse JSON and process. Verifying over re-serialized JSON fails on whitespace or key-order differences—a classic cause of webhooks 'not working' despite a correct secret.",
            "After verification, make processing idempotent by event ID: store event_id under a unique constraint inside the processing transaction itself, so a duplicate delivery—and it will arrive, because redelivery is normal—gets 200 with no second effect. Respond fast: accept, enqueue, and return 2xx within seconds, processing heavily in the background; a slow receiver answering after the sender's timeout receives redelivery of an event it already processed. Never assume order: subscription.cancelled may arrive before subscription.created amid troubled redelivery, so design a handler checking current state from the source or applying order-tolerant state transitions, including a version or occurrence time in the event to help adjudicate.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `// Webhook receiver: raw-body HMAC verification, replay window,
// constant-time compare, idempotent processing by event id.
const crypto = require("node:crypto");

function verifyWebhook(rawBody, signatureHeader, secret, nowSec) {
  // Header format: t=<unix_seconds>,v1=<hex hmac>
  const parts = Object.fromEntries(
    signatureHeader.split(",").map((kv) => kv.split("=")),
  );
  const timestamp = Number(parts.t);
  if (!Number.isFinite(timestamp) || Math.abs(nowSec - timestamp) > 300) {
    return { ok: false, reason: "timestamp outside 5-minute window" };
  }
  const signedContent = parts.t + "." + rawBody; // raw bytes, never re-serialized
  const expected = crypto
    .createHmac("sha256", secret)
    .update(signedContent, "utf8")
    .digest("hex");
  const given = Buffer.from(parts.v1 || "", "utf8");
  const want = Buffer.from(expected, "utf8");
  if (given.length !== want.length || !crypto.timingSafeEqual(given, want)) {
    return { ok: false, reason: "signature mismatch" };
  }
  return { ok: true };
}

const processedEventIds = new Set(); // in production: UNIQUE constraint in DB
function handleEvent(event) {
  if (processedEventIds.has(event.id)) {
    return { status: 200, note: "duplicate delivery ignored" };
  }
  processedEventIds.add(event.id); // same transaction as the effect, in real code
  return { status: 200, note: "processed " + event.type };
}

// Sender side (for reference): sign timestamp + "." + raw JSON body.
// Receiver: verify first, parse second, enqueue, answer 2xx fast.`,
          explanation: {
            ar: "تحقق بترتيب صارم: جسم خام وطابع ضمن نافذة و`HMAC` بمقارنة زمن ثابت، ثم معالجة عديمة تكرار بمعرف حدث فريد.",
            en: "Strict-order verification: raw body, in-window timestamp, HMAC with constant-time comparison, then idempotent processing by unique event ID.",
          },
          expectedOutput: `# Valid signature, fresh timestamp   -> processed, 200
# Same event redelivered             -> 200, duplicate ignored, no 2nd effect
# Captured request replayed an hour later -> rejected: timestamp window
# Body tampered after signing        -> rejected: signature mismatch`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: تحقق على البايتات الخام لا على `JSON` معاد تسلسله",
            en: "Security: verify raw bytes, not re-serialized JSON",
          },
          body: {
            ar: "إعادة تسلسل الجسم المحلّل تغيّر المسافات وترتيب المفاتيح فتفشل بصمات صحيحة، أو الأسوأ تدفع فريقًا لتعطيل التحقق «حتى يعمل». اقرأ الجسم الخام أولًا في وسيط مخصص، تحقق، ثم حلّل.",
            en: "Re-serializing the parsed body changes whitespace and key order, failing valid signatures—or worse, pushing a team to disable verification 'until it works'. Read the raw body first in dedicated middleware, verify, then parse.",
          },
        },
      },
      {
        title: {
          ar: "تسليم موثوق: إعادة وطابور ميت وسجل وترتيب غير مضمون",
          en: "Reliable delivery: retries, dead-letter, log, and unguaranteed order",
        },
        paragraphs: {
          ar: [
            "من جهة المرسل، الخطاف التزام تسليم لا إطلاق ونسيان: خزّن الحدث في صندوق صادر (`Outbox`) داخل معاملة تغيير الحالة نفسها حتى لا يقع تغيير بلا حدث أو حدث بلا تغيير عند انهيار، ثم سلّم من عامل خلفي بمهلة قصيرة وإعادة بتراجع أسي واهتزاز على جدول معلن (ثوانٍ ثم دقائق ثم ساعات حتى يوم أو أكثر بحسب أهمية الحدث)، واعتبر `2xx` نجاحًا و`410 Gone` إيقافًا دائمًا لنقطة النهاية وأخطاء `5xx` والمهلات قابلة للإعادة. بعد استنفاد المحاولات انقل الحدث لطابور ميت مع تنبيه، واحتفظ بسجل تسليم لكل محاولة (زمن ورمز رد ومدة) يستطيع المستهلك رؤيته وإعادة تشغيل حدث منه يدويًا من لوحة تحكم؛ فمعظم نزاعات «لم يصلني الحدث» تُحسم بسجل صادق لا بذاكرة فريق.",
            "وثّق عقد الخطافات كواجهة من الدرجة الأولى: أنواع الأحداث ومخططاتها وإصدارها، وصيغة التوقيع ونافذة الطابع، وجدول إعادة التسليم، ومهلة الرد المتوقعة، وضمانات الترتيب الصريحة بأنها غير مضمونة، وسياسة تعطيل نقطة نهاية فاشلة مزمنًا وإشعار مالكها. ووفّر أدوات اختبار: إرسال حدث تجريبي، ومحاكي محلي، وأمثلة تحقق بلغات شائعة. والجدول التالي يلخص قرارات عدم التكرار والخطافات التي يجب حسمها وتوثيقها قبل أن يعتمد عليها عميل في مال أو حالة حساسة.",
          ],
          en: [
            "Sender-side, a webhook is a delivery commitment, not fire-and-forget: store the event in an outbox inside the same transaction as the state change, so no change lacks its event and no event lacks its change in a crash, then deliver from a background worker with a short timeout and exponential-backoff-with-jitter retries on a declared schedule (seconds, then minutes, then hours, up to a day or more by event importance), treating 2xx as success, 410 Gone as permanent endpoint shutdown, and 5xx/timeouts as retryable. After exhausting attempts, move the event to a dead-letter queue with alerting, and keep a per-attempt delivery log (time, response status, duration) the consumer can view and manually replay an event from in a dashboard; most 'your event never arrived' disputes are settled by an honest log, not team memory.",
            "Document the webhook contract as a first-class API: event types, schemas, and versioning; signature format and timestamp window; redelivery schedule; expected response timeout; explicit non-guarantee of ordering; and policy for disabling a chronically failing endpoint and notifying its owner. Provide testing tools: send-a-test-event, a local simulator, and verification samples in common languages. The table below summarizes idempotency and webhook decisions to settle and document before a client depends on them for money or sensitive state.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `# Idempotency + webhook contract, documented like any public API
idempotency:
  header: Idempotency-Key            # client-generated per logical operation
  required_on: [POST /orders, POST /payments, POST /messages]
  scope: authenticated_client + operation
  fingerprint: method + path + normalized_body_hash
  retention_hours: 24
  responses:
    replay_same_request: stored_response_with_Idempotency-Replayed_true
    same_key_different_body: "422 IDEMPOTENCY_KEY_REUSED"
    concurrent_in_progress: "409 IDEMPOTENCY_IN_PROGRESS + Retry-After"

webhooks:
  signature:
    header: "Webhook-Signature: t=<unix>,v1=<hex>"
    signed_content: "<timestamp>.<raw_body_bytes>"
    algorithm: HMAC-SHA256           # per-endpoint secret, rotatable
    timestamp_tolerance_seconds: 300
    compare: constant_time
  event_envelope:
    fields: [id, type, created_at, api_version, data]
    deduplication: receiver stores event id under UNIQUE constraint
    ordering: NOT guaranteed         # design order-tolerant handlers
  delivery:
    timeout_seconds: 10
    retry_schedule: [immediate, 1m, 5m, 30m, 2h, 6h, 24h]  # + jitter
    success: "2xx"
    permanent_stop: "410 Gone disables the endpoint"
    after_exhaustion: dead_letter_queue + owner alert + dashboard replay
    delivery_log: per-attempt time, status, duration, response excerpt
  endpoint_management:
    secret_rotation: overlapping_acceptance_window_7_days
    disable_policy: chronic_failure_72h_notifies_owner_then_disables
    test_tools: [send_test_event, local_simulator, verification_samples]
  receiver_requirements:
    verify_raw_body_hmac_constant_time: true
    deduplicate_by_event_id_unique_constraint: true
    respond_2xx_within_seconds_process_in_background: true
    order_tolerant_handler: true`,
          explanation: {
            ar: "عقد موثق كامل لعدم التكرار والخطافات: نطاق وبصمة واحتفاظ وردود تعارض، وتوقيع وجدول إعادة وطابور ميت وترتيب غير مضمون صراحة.",
            en: "A complete documented contract for idempotency and webhooks: scope, fingerprint, retention, conflict responses, signature, retry schedule, dead-letter, and explicitly unguaranteed ordering.",
          },
          expectedOutput: `# Client retry after lost response: one order, replayed 201
# Webhook receiver down 3 hours: backoff delivery succeeds on recovery
# Endpoint dead past schedule: dead-letter + alert + manual replay path
# Events out of order: handler converges by state check, not arrival order`,
        },
        table: {
          title: {
            ar: "قرارات عدم التكرار والخطافات قبل الاعتماد عليها في الإنتاج",
            en: "Idempotency and webhook decisions before production reliance",
          },
          headers: {
            ar: ["القرار", "الاختيار السليم", "الخطأ الشائع"],
            en: ["Decision", "Sound choice", "Common mistake"],
          },
          rows: [
            {
              cellsAr: [
                "هوية العملية",
                "مفتاح عميل لكل عملية منطقية يعاد حرفيًا في الإعادات",
                "مفتاح جديد لكل محاولة فيلغي الحماية كلها",
              ],
              cellsEn: [
                "Operation identity",
                "Client key per logical operation, reused verbatim on retries",
                "A new key per attempt, cancelling all protection",
              ],
            },
            {
              cellsAr: [
                "تعارض المفتاح",
                "بصمة طلب تكشف جسمًا مختلفًا فترد `422` بصوت عالٍ",
                "إعادة رد قديم صامتًا لطلب جديد مختلف الجسم",
              ],
              cellsEn: [
                "Key conflict",
                "Request fingerprint detects a different body, answering loud 422",
                "Silently replaying an old response to a new different-bodied request",
              ],
            },
            {
              cellsAr: [
                "ضمان التسليم",
                "على الأقل مرة + إزالة تكرار عند المستقبِل",
                "وعد مرة واحدة بالضبط عبر شبكة غير موثوقة",
              ],
              cellsEn: [
                "Delivery guarantee",
                "At-least-once plus receiver deduplication",
                "Promising exactly-once over an unreliable network",
              ],
            },
            {
              cellsAr: [
                "تحقق الخطاف",
                "`HMAC` على بايتات خام وطابع زمني ومقارنة زمن ثابت",
                "تحقق على `JSON` معاد تسلسله أو مقارنة نصية عادية",
              ],
              cellsEn: [
                "Webhook verification",
                "HMAC over raw bytes, timestamp window, constant-time compare",
                "Verifying re-serialized JSON or ordinary string comparison",
              ],
            },
            {
              cellsAr: [
                "فشل التسليم",
                "تراجع أسي واهتزاز ثم طابور ميت وسجل وإعادة يدوية",
                "إطلاق ونسيان بلا سجل يحسم نزاع الوصول",
              ],
              cellsEn: [
                "Delivery failure",
                "Exponential backoff with jitter, then dead-letter, log, manual replay",
                "Fire-and-forget with no log to settle arrival disputes",
              ],
            },
            {
              cellsAr: [
                "ترتيب الأحداث",
                "غير مضمون صراحة ومعالج يتحمل أي ترتيب",
                "افتراض وصول الإنشاء قبل الإلغاء دائمًا فينهار المعالج",
              ],
              cellsEn: [
                "Event order",
                "Explicitly unguaranteed, order-tolerant handler",
                "Assuming creation always arrives before cancellation, crashing the handler",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: صندوق صادر يربط الحالة بالحدث ذريًا",
            en: "Tip: an outbox binds state and event atomically",
          },
          body: {
            ar: "اكتب تغيير الحالة وحدث الخطاف في معاملة واحدة بجدول صندوق صادر (`Outbox`) يسلّم منه عامل خلفي؛ وإلا انهار الخادم بين الحفظ والإرسال فوقع تغيير بلا إشعار أو إشعار بلا تغيير، وكلاهما نزاع دعم مؤكد.",
            en: "Write the state change and webhook event in one transaction via an outbox table a background worker delivers from; otherwise a crash between save and send yields a change without notification or notification without change—both guaranteed support disputes.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إعادة محاولة `POST` منشئ بلا مفتاح عدم تكرار",
          en: "Retrying a creating POST without an idempotency key",
        },
        body: {
          ar: "مهلة عميل لا تعني فشل الخادم؛ إعادة عمياء تنشئ طلبات وخصومات ورسائل مكررة. علّم العملاء المفتاح في الوثائق والأمثلة، واجعله مطلوبًا في العمليات المالية، واختبر انقطاع الرد بعد التنفيذ لا قبله فقط.",
          en: "A client timeout does not mean server failure; blind retries create duplicate orders, charges, and messages. Teach the key in docs and samples, require it on financial operations, and test response loss after execution, not only before.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "قبول خطاف بلا تحقق توقيع أو بطابع زمني مفتوح",
          en: "Accepting webhooks without signature verification or an open timestamp",
        },
        body: {
          ar: "عنوان خطاف بلا `HMAC` يقبل ادعاء أي مهاجم أن دفعة اكتملت، وبلا نافذة طابع زمني يعيد تشغيل طلب ملتقط متى شاء. تحقق خامًا بزمن ثابت ونافذة قصيرة قبل أي معالجة أو تحليل.",
          en: "A webhook URL without HMAC accepts any attacker's claim that a payment completed, and without a timestamp window replays a captured request at will. Verify raw, constant-time, short-window before any processing or parsing.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "معالج خطاف بطيء ومتزامن يرد بعد مهلة المرسل",
          en: "A slow synchronous webhook handler answering after the sender timeout",
        },
        body: {
          ar: "معالجة ثقيلة داخل طلب الخطاف تجعل المرسل يعيد تسليم حدث عالجته فعلًا، فتتكرر الآثار إن لم تكن عديمة تكرار. اقبل وخزّن في طابور ورد `2xx` بسرعة وعالج في الخلفية بمعرف حدث فريد.",
          en: "Heavy processing inside the webhook request makes the sender redeliver an event you already processed, duplicating effects unless idempotent. Accept, enqueue, answer 2xx fast, and process in the background keyed by unique event ID.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تصميم مفتاح عدم تكرار لعملية شراء دورة",
          en: "Designing an idempotency key for a course purchase",
        },
        prompt: {
          ar: "صمّم عقد `Idempotency-Key` لعملية شراء دورة: من يولّد المفتاح ومتى، ونطاقه وبصمته، وسلوك الخادم في الإعادة المطابقة والجسم المختلف والتزامن والفشل النهائي، ومدة الاحتفاظ، وما يوثق في `OpenAPI` ويختبر.",
          en: "Design the Idempotency-Key contract for a course purchase: who generates the key and when, its scope and fingerprint, server behavior on identical retry, different body, concurrency, and final failure, retention period, and what is documented in OpenAPI and tested.",
        },
        requirements: {
          ar: [
            "مفتاح لكل عملية منطقية يعاد حرفيًا، ونطاق عميل وعملية وبصمة جسم.",
            "ردود مميزة للإعادة المطابقة والتعارض والتزامن مع رموز حالة مبررة.",
            "مدة احتفاظ معلنة واختبارات انقطاع رد بعد تنفيذ وسباق متزامن.",
          ],
          en: [
            "A key per logical operation reused verbatim, client-plus-operation scope, body fingerprint.",
            "Distinct responses for identical retry, conflict, and concurrency with justified status codes.",
            "Declared retention and tests for post-execution response loss and concurrent races.",
          ],
        },
        hint: {
          ar: "اختبر اللحظة الأخطر تحديدًا: الخادم نفّذ وحفظ، والرد ضاع في الشبكة، والعميل يعيد بالمفتاح نفسه.",
          en: "Test the most dangerous moment specifically: the server executed and saved, the response was lost in the network, and the client retries with the same key.",
        },
        solution: {
          language: "text",
          code: `Idempotency contract: POST /api/v1/orders (course purchase)
- Client generates one UUID per purchase intent, BEFORE the retry loop;
  every retry of that intent reuses it verbatim in Idempotency-Key.
- Server scope: (authenticated client, operation, key) UNIQUE.
  Fingerprint: SHA-256(method + path + normalized body).
- Reserve key as in_progress in a transaction before charging.

Server behavior:
  same key + same fingerprint, completed  -> replay stored 201 + body,
                                             Idempotency-Replayed: true
  same key + different fingerprint        -> 422 IDEMPOTENCY_KEY_REUSED
  same key while in_progress              -> 409 + Retry-After: 2
  final failure (card declined)           -> stored and replayed too,
                                             so retries are deterministic
  retention                               -> 24h, then key may be reused
                                             as a new operation

OpenAPI documents: header, required on this operation, 409/422 problem
responses, retention, and a retry example reusing the same key.
Tests: response lost after execution; two concurrent identical POSTs
(one charge); same key different amount (422); replay after 25h (new).
Operational requirements attached to the contract:
- Dashboard: replay rate, key-reuse conflicts, in-progress conflicts;
  a conflict spike means a client bug to contact, not silent tolerance.
- Stored responses encrypted at rest, access restricted to the
  idempotency service; bodies never written to application logs.
- Client SDK generates the key per logical operation automatically
  and reuses it across its internal retries; docs show the manual
  pattern for raw HTTP users with the retry loop outside key creation.
(one charge); same key different amount (422); replay after 25h (new).`,
          explanation: {
            ar: "عقد كامل من توليد العميل إلى ردود التعارض والاحتفاظ والاختبارات، يجعل إعادة المحاولة حتمية بلا خصم مكرر.",
            en: "A complete contract from client generation to conflict responses, retention, and tests, making retries deterministic with no double charge.",
          },
        },
      },
      {
        title: {
          ar: "مستقبِل خطاف دفع آمن وعديم تكرار الأثر",
          en: "A safe, idempotent payment webhook receiver",
        },
        prompt: {
          ar: "ابنِ تصميم مستقبِل خطاف «اكتملت الدفعة» يتحقق من `HMAC` على الجسم الخام وطابع زمني، ويرد بسرعة ويعالج في الخلفية، ويزيل تكرار الحدث بمعرفه، ويتحمل وصول حدث استرداد قبل حدث الاكتمال. اذكر ردود كل حالة فشل تحقق.",
          en: "Design a 'payment completed' webhook receiver verifying HMAC over the raw body and timestamp, responding fast and processing in the background, deduplicating by event ID, and tolerating a refund event arriving before the completion event. State responses for each verification failure.",
        },
        requirements: {
          ar: [
            "تحقق خام بزمن ثابت ونافذة طابع قبل تحليل `JSON` أو أي أثر.",
            "قبول سريع وطابور خلفي ومعرف حدث بقيد فريد داخل معاملة الأثر.",
            "تحمل ترتيب معكوس بفحص حالة مصدر أو انتقالات حالة متسامحة.",
          ],
          en: [
            "Raw constant-time verification and timestamp window before JSON parsing or any effect.",
            "Fast acceptance, background queue, event ID under unique constraint inside the effect transaction.",
            "Reversed-order tolerance via source-state check or tolerant state transitions.",
          ],
        },
        hint: {
          ar: "رتب خطواتك: بايتات خام، طابع، توقيع، تحليل، إزالة تكرار، أثر — أي تقديم للأثر على التحقق ثغرة.",
          en: "Order your steps: raw bytes, timestamp, signature, parse, deduplicate, effect—any effect before verification is a hole.",
        },
        solution: {
          language: "javascript",
          code: `// Payment webhook receiver sketch (framework-agnostic pseudocode
// with real verification order). Raw body middleware runs first.
const crypto = require("node:crypto");

async function receivePaymentWebhook(req, res, deps) {
  const rawBody = req.rawBody;                 // bytes as received
  const header = req.headers["webhook-signature"] || "";
  const parts = Object.fromEntries(header.split(",").map((kv) => kv.split("=")));
  const ts = Number(parts.t);

  if (!Number.isFinite(ts) || Math.abs(Date.now() / 1000 - ts) > 300) {
    return res.status(400).json({ code: "STALE_TIMESTAMP" });   // replay guard
  }
  const expected = crypto.createHmac("sha256", deps.endpointSecret)
    .update(parts.t + "." + rawBody, "utf8").digest("hex");
  const given = Buffer.from(parts.v1 || "");
  const want = Buffer.from(expected);
  if (given.length !== want.length || !crypto.timingSafeEqual(given, want)) {
    return res.status(401).json({ code: "BAD_SIGNATURE" });     // no parsing yet
  }

  const event = JSON.parse(rawBody);           // parse only after verification
  await deps.enqueue(event);                   // fast accept, heavy work later
  return res.status(200).json({ received: true });
}

// Background worker: UNIQUE(event_id) insert + effect in ONE transaction.
// Duplicate delivery -> constraint hit -> ack, no second effect.
// Refund-before-completion -> fetch current payment state from source
// and converge to it, instead of assuming arrival order tells the story.`,
          explanation: {
            ar: "ترتيب تحقق صارم قبل التحليل، وقبول سريع بمعالجة خلفية، وإزالة تكرار ذرية مع الأثر، وحسم ترتيب معكوس بحالة المصدر.",
            en: "Strict verification order before parsing, fast acceptance with background processing, atomic deduplication with the effect, and reversed-order resolution by source state.",
          },
        },
      },
    ],
    takeawaysAr: [
      "انقطاع الرد بعد التنفيذ طبيعة شبكة لا استثناء؛ صمّم إعادة المحاولة آمنة منذ العقد الأول.",
      "`Idempotency-Key` هوية عملية منطقية واحدة: نطاق وبصمة ورد مخزّن وردود تعارض واحتفاظ معلن يجعلون الإعادة حتمية.",
      "«مرة واحدة بالضبط» وهم؛ الهدف الصادق على الأقل مرة مع إزالة تكرار بقيود فريدة ومعاملات ذرية.",
      "خطاف بلا `HMAC` خام وطابع زمني ومقارنة زمن ثابت باب مفتوح لادعاءات مهاجم وإعادة تشغيل ملتقطة.",
      "تسليم الخطافات التزام: صندوق صادر وإعادة بتراجع واهتزاز وطابور ميت وسجل تسليم وترتيب غير مضمون مصمم حوله.",
    ],
    takeawaysEn: [
      "Response loss after execution is network nature, not an exception; design safe retries from the first contract.",
      "An Idempotency-Key is one logical operation's identity: scope, fingerprint, stored response, conflict responses, and declared retention make retries deterministic.",
      "Exactly-once is an illusion; the honest goal is at-least-once with deduplication via unique constraints and atomic transactions.",
      "A webhook without raw-body HMAC, timestamp window, and constant-time comparison is an open door to attacker claims and captured replays.",
      "Webhook delivery is a commitment: outbox, backoff-with-jitter retries, dead-letter queue, delivery log, and designed-around unguaranteed ordering.",
    ],
    glossary: [
      {
        term: "Idempotency-Key",
        definition: {
          ar: "معرّف عميل لكل عملية منطقية واحدة يعاد في كل إعادة محاولة فيعيد الخادم الرد المخزّن دون تنفيذ مكرر.",
          en: "A client identifier per logical operation, resent on every retry so the server replays the stored response without duplicate execution.",
        },
      },
      {
        term: "At-Least-Once Delivery",
        definition: {
          ar: "ضمان تسليم قد يكرر الرسالة ولا يفقدها، يقترن بإزالة تكرار عند المستقبِل ليصبح الأثر مرة واحدة عمليًا.",
          en: "A delivery guarantee that may duplicate but never loses, paired with receiver deduplication so the effect is once in practice.",
        },
      },
      {
        term: "HMAC Signature",
        definition: {
          ar: "بصمة مفتاحية بسرّ مشترك على الطابع الزمني والجسم الخام تثبت مصدر الخطاف وسلامته ضد التعديل وإعادة التشغيل.",
          en: "A keyed hash with a shared secret over timestamp and raw body proving webhook origin and integrity against tampering and replay.",
        },
      },
      {
        term: "Dead-Letter Queue",
        definition: {
          ar: "طابور أحداث استنفدت إعادة التسليم تحتفظ للفحص والتنبيه وإعادة التشغيل اليدوية بدل الضياع الصامت.",
          en: "A queue of events that exhausted redelivery, kept for inspection, alerting, and manual replay instead of silent loss.",
        },
      },
      {
        term: "Transactional Outbox",
        definition: {
          ar: "جدول أحداث يكتب داخل معاملة تغيير الحالة نفسها فيسلّم عامل خلفي منه دون فجوة انهيار بين الحفظ والإشعار.",
          en: "An event table written inside the state-change transaction itself, delivered from by a background worker with no crash gap between save and notify.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// idempotency-and-webhook-hmac-demo.js - run: node <file>
// 1) Idempotency-Key store with fingerprint + replay/conflict rules.
// 2) Webhook HMAC sign/verify with timestamp window, using node:crypto.
const crypto = require("node:crypto");

// --- Part 1: idempotency store (simulation of the server contract) ---
const store = new Map(); // scope+key -> { fingerprint, response }
let chargeCount = 0;

function createOrder(clientId, key, body) {
  const scopeKey = clientId + ":POST /orders:" + key;
  const fingerprint = crypto.createHash("sha256")
    .update(JSON.stringify(body)).digest("hex");
  const existing = store.get(scopeKey);
  if (existing) {
    if (existing.fingerprint !== fingerprint) {
      return { status: 422, code: "IDEMPOTENCY_KEY_REUSED" };
    }
    return { ...existing.response, replayed: true }; // no new execution
  }
  chargeCount += 1; // the dangerous effect happens exactly here, once
  const response = { status: 201, id: "ord_123", amount_cents: body.amount_cents };
  store.set(scopeKey, { fingerprint, response });
  return response;
}

const body = { course_id: 7, amount_cents: 4900 };
console.log("first attempt :", JSON.stringify(createOrder("client-1", "key-A", body)));
console.log("retry same key:", JSON.stringify(createOrder("client-1", "key-A", body)));
console.log("key, new body :", JSON.stringify(createOrder("client-1", "key-A", { course_id: 7, amount_cents: 9900 })));
console.log("charges executed:", chargeCount); // must stay 1

// --- Part 2: webhook HMAC sign + verify (placeholder secret only) ---
const secret = "PLACEHOLDER_ENDPOINT_SECRET";
const eventBody = JSON.stringify({ id: "evt_1", type: "payment.completed" });
const timestamp = Math.floor(Date.now() / 1000);
const signature = crypto.createHmac("sha256", secret)
  .update(timestamp + "." + eventBody).digest("hex");

function verify(ts, rawBody, givenHex, nowSec) {
  if (Math.abs(nowSec - ts) > 300) return "REJECTED: stale timestamp (replay?)";
  const expected = crypto.createHmac("sha256", secret)
    .update(ts + "." + rawBody).digest("hex");
  const a = Buffer.from(givenHex);
  const b = Buffer.from(expected);
  const ok = a.length === b.length && crypto.timingSafeEqual(a, b);
  return ok ? "VERIFIED" : "REJECTED: signature mismatch";
}

console.log("valid webhook :", verify(timestamp, eventBody, signature, timestamp));
console.log("tampered body :", verify(timestamp, eventBody.replace("evt_1", "evt_9"), signature, timestamp));
console.log("replayed later:", verify(timestamp, eventBody, signature, timestamp + 3600));


// --- Webhook delivery: backoff schedule + dead-letter after exhaustion ---
function deliveryPlan(maxAttempts) {
  const delaysSec = [0, 60, 300, 1800, 7200, 21600, 86400];
  return delaysSec.slice(0, maxAttempts).map((d, i) =>
    "attempt " + (i + 1) + " after +" + d + "s (+ jitter)");
}
for (const line of deliveryPlan(4)) console.log(line);
console.log("after final attempt -> dead-letter queue + owner alert");

// --- Order-tolerant handler: converge by current state, not arrival ---
const subscription = { status: "unknown", version: 0 };
function applyEvent(event) {
  if (event.version <= subscription.version) {
    return "ignored stale/duplicate v" + event.version;
  }
  subscription.status = event.status;
  subscription.version = event.version;
  return "applied v" + event.version + " -> " + event.status;
}
console.log(applyEvent({ version: 2, status: "cancelled" })); // arrives first
console.log(applyEvent({ version: 1, status: "active" }));    // stale, ignored
console.log("final state:", subscription.status);

// Output:
// first attempt : {"status":201,"id":"ord_123","amount_cents":4900}
// retry same key: {"status":201,...,"replayed":true}
// key, new body : {"status":422,"code":"IDEMPOTENCY_KEY_REUSED"}
// charges executed: 1
// valid webhook : VERIFIED
// tampered body : REJECTED: signature mismatch
// replayed later: REJECTED: stale timestamp (replay?)`,
    quiz: [
      {
        questionAr:
          "انتهت مهلة عميل بعد طلب شراء فأعاد المحاولة بمفتاح عدم تكرار جديد ظنًا أن الأول «فشل»، فخُصم منه مرتين. أين الخلل؟",
        questionEn:
          "A client timed out after a purchase request and retried with a new idempotency key believing the first 'failed', and was charged twice. Where is the flaw?",
        optionsAr: [
          "الخادم يجب أن يخمن أن الطلبين عملية واحدة من تشابه الجسم",
          "المهلة تعني دائمًا أن الخادم لم ينفذ، فالخصم المكرر خطأ بوابة دفع",
          "المفاتيح يجب أن يولّدها الخادم بعد كل طلب لا العميل قبله",
          "المهلة لا تثبت عدم التنفيذ، والمفتاح هوية العملية المنطقية يجب إعادة استعماله حرفيًا في كل إعادة؛ مفتاح جديد يعني عملية جديدة مشروعة للخادم",
        ],
        optionsEn: [
          "The server should guess both requests are one operation from body similarity",
          "A timeout always means the server did not execute, so double charging is the gateway's fault",
          "Keys must be generated by the server after each request, not the client before",
          "A timeout proves nothing about execution, and the key is the logical operation's identity to reuse verbatim on every retry; a new key means a new legitimate operation to the server",
        ],
        answer: 3,
        explanationAr:
          "تخمين التشابه خطير لأن شراءين مشروعين قد يتشابهان. الحماية كلها في ثبات هوية العملية عبر المحاولات، والمهلة حالة جهل لا إثبات فشل.",
        explanationEn:
          "Guessing from similarity is dangerous because two legitimate purchases may look alike. All protection lies in stable operation identity across attempts, and a timeout is ignorance, not proof of failure.",
      },
      {
        questionAr:
          "مستقبِل خطاف يحلّل `JSON` ثم يعيد تسلسله ويتحقق من `HMAC` عليه، فتفشل توقيعات صحيحة متقطعًا. ما السبب والإصلاح؟",
        questionEn:
          "A webhook receiver parses JSON, re-serializes it, and verifies HMAC over that, so valid signatures fail intermittently. Cause and fix?",
        optionsAr: [
          "السرّ يتغير بين الطلبات ويجب تثبيته في الشيفرة",
          "إعادة التسلسل تغيّر المسافات وترتيب المفاتيح فتختلف البايتات الموقّعة؛ تحقق على الجسم الخام كما وصل قبل أي تحليل",
          "`HMAC-SHA256` غير حتمي أحيانًا ويجب إعادة الحساب حتى يطابق",
          "الطابع الزمني يجب حذفه من المحتوى الموقّع ليثبت التوقيع",
        ],
        optionsEn: [
          "The secret changes between requests and must be hard-coded",
          "Re-serialization changes whitespace and key order, altering the signed bytes; verify over the raw body as received, before any parsing",
          "HMAC-SHA256 is sometimes non-deterministic; recompute until it matches",
          "The timestamp must be removed from signed content to stabilize the signature",
        ],
        answer: 1,
        explanationAr:
          "التوقيع على بايتات بعينها لا على معنى `JSON`. تثبيت سرّ في شيفرة وحذف الطابع يضعفان الأمن، و`HMAC` حتمي تمامًا لمدخل ثابت.",
        explanationEn:
          "The signature covers specific bytes, not JSON meaning. Hard-coding a secret and dropping the timestamp weaken security, and HMAC is fully deterministic for fixed input.",
      },
      {
        questionAr:
          "وصل حدث `subscription.cancelled` إلى مستقبِل قبل `subscription.created` بسبب إعادة تسليم متعثرة، فانهار المعالج. ما التصميم الصحيح؟",
        questionEn:
          "A subscription.cancelled event reached a receiver before subscription.created due to troubled redelivery, crashing the handler. What is the correct design?",
        optionsAr: [
          "مطالبة المرسل بضمان ترتيب صارم عبر الشبكة دائمًا",
          "حذف حدث الإلغاء لأنه وصل مبكرًا وانتظار الإنشاء فقط",
          "ترتيب غير مضمون بطبيعة التسليم؛ معالج يتحمل أي ترتيب بفحص حالة المصدر الحالية أو انتقالات حالة متسامحة وإزالة تكرار بمعرف حدث",
          "إعادة تشغيل الخادم عند كل حدث غير متوقع الترتيب",
        ],
        optionsEn: [
          "Demand the sender guarantee strict ordering over the network always",
          "Delete the cancellation event for arriving early and only await creation",
          "Ordering is unguaranteed by delivery nature; an order-tolerant handler checking current source state or tolerant transitions, deduplicating by event ID",
          "Restart the server on every unexpectedly ordered event",
        ],
        answer: 2,
        explanationAr:
          "ضمان ترتيب صارم مع إعادة تسليم وهم عملي، وحذف الإلغاء يبقي اشتراكًا ملغيًا فعالًا. الحسم بحالة المصدر يجعل المعالج يتقارب مهما كان ترتيب الوصول.",
        explanationEn:
          "Strict ordering with redelivery is a practical illusion, and deleting the cancellation leaves a cancelled subscription active. Adjudicating by source state makes the handler converge whatever the arrival order.",
      },
      {
        questionAr:
          "فريق يعد عملاءه بتسليم خطافات «مرة واحدة بالضبط» ويبني بلا معرفات أحداث ولا إزالة تكرار عند المستقبِل. ما التقييم؟",
        questionEn:
          "A team promises clients exactly-once webhook delivery and builds with no event IDs and no receiver deduplication. What is the assessment?",
        optionsAr: [
          "وعد مستحيل عبر شبكة غير موثوقة لأن التأكيد نفسه قد يضيع؛ الصادق على الأقل مرة مع معرف حدث فريد وإزالة تكرار ذرية عند المستقبِل",
          "وعد سليم ما دامت إعادة التسليم سريعة بما يكفي",
          "يكفي توقيع `HMAC` قوي لتحقيق مرة واحدة بالضبط",
          "المشكلة تسويقية فقط في صياغة الوعد لا في البناء",
        ],
        optionsEn: [
          "An impossible promise over an unreliable network because the acknowledgment itself can be lost; the honest design is at-least-once with unique event IDs and atomic receiver deduplication",
          "A sound promise provided redelivery is fast enough",
          "A strong HMAC signature suffices to achieve exactly-once",
          "The problem is only marketing wording, not the build",
        ],
        answer: 0,
        explanationAr:
          "التوقيع يثبت المصدر لا عدد مرات التسليم، والسرعة لا تلغي ضياع التأكيد. بلا إزالة تكرار كل إعادة تسليم أثر مكرر محتمل.",
        explanationEn:
          "Signing proves origin, not delivery count, and speed does not abolish lost acknowledgments. Without deduplication every redelivery is a potential duplicate effect.",
      },
    ],
  },
];
