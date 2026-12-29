import type { CourseLesson } from "@/data/course-types";

export const iamUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "iam-oauth2-flows-pkce",
    titleAr:
      "OAuth 2.0 وتدفقاته (OAuth 2.0 Flows): تفويض وصول دون مشاركة كلمة المرور",
    titleEn:
      "OAuth 2.0 and its flows: delegating access without sharing passwords",
    summaryAr:
      "أدوار OAuth الأربعة وتدفق رمز التفويض مع PKCE للويب والجوال، بيانات اعتماد العميل للخدمات، تدفق الجهاز للشاشات المحدودة، ولماذا مات التدفق الضمني وكلمة مرور المالك.",
    summaryEn:
      "OAuth's four roles and the authorization code flow with PKCE for web and mobile, client credentials for services, device flow for limited screens, and why implicit and password grants died.",
    duration: "85 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc6749",
    prerequisitesAr: ["متطلب سابق: دروس SSO والجلسات", "فهم HTTP والتحويلات"],
    prerequisitesEn: [
      "Prerequisite: SSO and sessions lessons",
      "HTTP redirects",
    ],
    objectivesAr: [
      "تسمية أدوار OAuth الأربعة في سيناريو",
      "تتبع تدفق رمز التفويض مع PKCE خطوة خطوة",
      "اختيار التدفق الصحيح لويب وجوال وخدمة وجهاز",
      "شرح لماذا أُلغي الضمني وكلمة مرور المالك",
      "تسجيل عميل OAuth بعناوين إعادة توجيه دقيقة",
    ],
    objectivesEn: [
      "Name OAuth's four roles in a scenario",
      "trace authorization code flow with PKCE step by step",
      "choose the right flow for web, mobile, service, and device",
      "explain why implicit and password grants were retired",
      "register an OAuth client with exact redirect URIs",
    ],
    explanationAr: [
      "OAuth إطار تفويض (Authorization) لا مصادقة: يسمح لتطبيق بالوصول لمواردك عند خدمة دون أن تعطيه كلمة مرورك. الأدوار: مالك المورد (Resource Owner) أنت، العميل (Client) التطبيق الطالب، خادم التفويض (Authorization Server) يصدر الرموز، خادم الموارد (Resource Server) يحمي API.",
      "تدفق رمز التفويض (Authorization Code) الأساسي: التطبيق يحوّلك لخادم التفويض، توافق على نطاقات محددة، يعود رمز قصير العمر أحادي الاستخدام، يبادله التطبيق من الخلف برمز وصول (Access Token). الرمز لا يمر بمتصفحك كسر طويل العمر.",
      "PKCE يربط طلب التفويض بمبادلة الرمز بسر عشوائي مؤقت وبصمته، فيمنع سرقة الرمز واستخدامه من تطبيق آخر. كان للجوال وأصبح معيارًا لكل عميل، مع state ضد CSRF وnonce في OIDC.",
      "تدفقات أخرى: بيانات اعتماد العميل (Client Credentials) لخدمة لخدمة بلا مستخدم، وتدفق الجهاز (Device Flow) لتلفاز يعرض رمزًا تدخله بهاتفك. التدفق الضمني (Implicit) وكلمة مرور مالك المورد (Password Grant) مهجوران أمنيًا في OAuth 2.1؛ لا تستخدمهما في جديد.",
    ],
    explanationEn: [
      "OAuth is an authorization framework, not authentication: it lets an app access your resources at a service without giving it your password. Roles: resource owner (you), client (requesting app), authorization server (issues tokens), resource server (protects the API).",
      "Authorization code flow is the core: the app redirects you to the authorization server, you consent to specific scopes, a short-lived single-use code returns, and the app exchanges it back-channel for an access token. No long-lived secret passes through your browser.",
      "PKCE binds the authorization request to the code exchange with a temporary random secret and its hash, preventing a stolen code being used by another app. Born for mobile, now standard for every client, with state against CSRF and nonce in OIDC.",
      "Other flows: client credentials for service-to-service with no user, device flow for a TV showing a code you enter on your phone. Implicit and resource owner password grants are retired for security in OAuth 2.1; never use them in new work.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل — تطبيق تقويم يطلب قراءة تقويم سارة",
          en: "Start here: easy scenario — a calendar app asks to read Sara's calendar",
        },
        paragraphs: {
          ar: [
            "(1) تضغط سارة ربط التقويم فيحوّلها التطبيق لخادم تفويض مزوّدها مع معرف عميل ونطاق calendar.read وبصمة PKCE وحالة state.",
            "(2) تسجل سارة دخولها عند المزوّد نفسه لا التطبيق، وترى شاشة موافقة: قراءة تقويم فقط، لا بريد ولا حذف.",
            "(3) توافق فيعود المتصفح لعنوان إعادة التوجيه المسجل ومعه رمز تفويض أحادي قصير العمر ونفس state.",
            "(4) يبادل خادم التطبيق الرمز مع سر PKCE الأصلي عند خادم التفويض فيحصل على رمز وصول قصير العمر.",
            "(5) يطلب التطبيق التقويم من API برمز الوصول؛ لو حاول حذف حدث رفض API لأن النطاق قراءة فقط.",
          ],
          en: [
            "(1) Sara clicks connect calendar; the app redirects her to her provider's authorization server with client ID, scope calendar.read, PKCE hash, and state.",
            "(2) Sara signs in at the provider itself, not the app, and sees consent: read calendar only, no mail, no delete.",
            "(3) She consents; the browser returns to the registered redirect URI with a short-lived single-use code and the same state.",
            "(4) The app server exchanges the code with the original PKCE secret at the authorization server for a short-lived access token.",
            "(5) The app calls the calendar API with the access token; deleting an event is refused because the scope is read-only.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "GET /authorize?response_type=code&client_id=cal-app\n  &scope=calendar.read&state=xyz&code_challenge=S256(...)&code_challenge_method=S256\n302 -> app.example/callback?code=abc123&state=xyz\nPOST /token grant_type=authorization_code&code=abc123&code_verifier=...\n-> { access_token: '...', expires_in: 3600, scope: 'calendar.read' }",
          explanation: {
            ar: "تدفق رمز تفويض حرفي مع PKCE وحالة ونطاق ضيق.",
            en: "Literal authorization code flow with PKCE, state, and narrow scope.",
          },
          expectedOutput:
            "access_token issued · scope calendar.read · expires 3600s",
        },
        callout: {
          kind: "security",
          title: {
            ar: "مختبر مصرح فقط",
            en: "Authorized lab only",
          },
          body: {
            ar: "نفّذ هذا السيناريو على حسابات وبيئات تجريبية تملكها أو لديك تصريح صريح بها، ولا تجرّب أي خطوة على حسابات أو أنظمة الآخرين.",
            en: "Run this scenario only on test accounts and environments you own or are explicitly authorized to use; never try any step on other people's accounts or systems.",
          },
        },
      },
      {
        title: {
          ar: "تسجيل العميل وعناوين إعادة التوجيه",
          en: "Client registration and redirect URIs",
        },
        paragraphs: {
          ar: [
            "كل عميل يسجل مسبقًا: معرف وسر للعملاء السرية الخادمية، عناوين إعادة توجيه مطابقة حرفيًا بلا بطاقات جامحة، نطاقات مسموحة، وشعار واسم يظهران في الموافقة. عنوان إعادة توجيه فضفاض أشهر ثغرات OAuth: رمز يرسل لموقع مهاجم. المطابقة الدقيقة قاعدة لا تقبل استثناء.",
            "العملاء العامة (جوال ومتصفح) لا تستطيع حفظ سر، لذا PKCE إلزامي ولا سر عميل مضمّن في تطبيق يوزع للجميع. العميل السري خادمي فقط بسر في خزنة وتدوير دوري. نوع العميل يحدد التدفق والحمايات لا تفضيل المطور.",
          ],
          en: [
            "Every client registers in advance: ID and secret for confidential server clients, exactly matching redirect URIs with no wildcards, allowed scopes, and name and logo shown at consent. Loose redirect URIs are OAuth's most famous hole: codes sent to an attacker site. Exact matching is a rule without exceptions.",
            "Public clients (mobile and browser) cannot keep a secret, so PKCE is mandatory and no client secret is embedded in a distributed app. Confidential clients are server-side only, secret in a vault with rotation. Client type determines flow and protections, not developer preference.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: أي تدفق OAuth؟",
            en: "Decision table: which OAuth flow?",
          },
          headers: {
            ar: ["الحالة", "التدفق", "ملاحظة"],
            en: ["Situation", "Flow", "Note"],
          },
          rows: [
            {
              cellsAr: [
                "ويب وجوال بمستخدم",
                "رمز تفويض + PKCE",
                "المعيار الحالي للجميع",
              ],
              cellsEn: [
                "Web and mobile with user",
                "Authorization code + PKCE",
                "Current standard for all",
              ],
            },
            {
              cellsAr: [
                "خدمة لخدمة بلا مستخدم",
                "بيانات اعتماد العميل",
                "هوية خدمة ونطاقات ضيقة",
              ],
              cellsEn: [
                "Service to service, no user",
                "Client credentials",
                "Service identity, narrow scopes",
              ],
            },
            {
              cellsAr: [
                "تلفاز أو جهاز محدود الإدخال",
                "تدفق الجهاز",
                "رمز يعرض ويدخل بهاتف",
              ],
              cellsEn: [
                "TV or limited-input device",
                "Device flow",
                "Code shown, entered on phone",
              ],
            },
            {
              cellsAr: [
                "تطبيق قديم ضمني أو كلمة مرور",
                "ترحيل فوري",
                "مهجوران في OAuth 2.1",
              ],
              cellsEn: [
                "Legacy implicit or password",
                "Migrate now",
                "Retired in OAuth 2.1",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار OAuth تسجيل دخول",
          en: "Pitfall: treating OAuth as login",
        },
        body: {
          ar: "OAuth تفويض وصول؛ الهوية تأتي من OpenID Connect فوقه في الدرس بعد التالي.",
          en: "OAuth delegates access; identity comes from OpenID Connect on top, two lessons ahead.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عنوان إعادة توجيه ببطاقة جامحة",
          en: "Pitfall: wildcard redirect URI",
        },
        body: {
          ar: "يرسل الرموز لمواقع مهاجم فرعية؛ مطابقة حرفية دائمًا.",
          en: "Sends codes to attacker subdomains; exact match always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سر عميل داخل تطبيق جوال",
          en: "Pitfall: client secret inside a mobile app",
        },
        body: {
          ar: "يستخرج من الحزمة بسهولة؛ عميل عام مع PKCE بلا سر.",
          en: "Easily extracted from the package; public client with PKCE, no secret.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تتبع تدفقًا حقيقيًا",
          en: "Exercise 1: trace a real flow",
        },
        prompt: {
          ar: "في بيئة تجريبية Keycloak محلية سجل عميلًا ونفذ تدفق رمز مع PKCE ووثق كل طلب.",
          en: "In a local Keycloak test environment register a client, run code flow with PKCE, and document each request.",
        },
        requirements: {
          ar: ["عميل مسجل بعنوان دقيق", "طلبات موثقة", "رمز وصول بنطاق ضيق"],
          en: [
            "Client registered with exact URI",
            "requests documented",
            "narrow-scope token",
          ],
        },
        hint: {
          ar: "Keycloak محلي بحاوية يكفي مختبرًا مصرحًا كاملًا.",
          en: "Local Keycloak in a container is a complete authorized lab.",
        },
        solution: {
          language: "text",
          code: "authorize -> consent -> code -> token exchange\nscope profile only, PKCE S256 verified",
          explanation: {
            ar: "رؤية الطلبات الحرفية تثبت الفهم أكثر من الرسوم.",
            en: "Seeing literal requests proves understanding beyond diagrams.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: اختر التدفق",
          en: "Exercise 2: choose the flow",
        },
        prompt: {
          ar: "لأربعة منتجات اختر تدفق OAuth وبرر: ويب، جوال، خدمة فوترة، تلفاز.",
          en: "For four products choose an OAuth flow and justify: web, mobile, billing service, TV.",
        },
        requirements: {
          ar: ["اختيار لكل منتج", "مبرر مستخدم أو خدمة", "ذكر PKCE حيث يلزم"],
          en: [
            "Choice per product",
            "user or service justification",
            "PKCE where needed",
          ],
        },
        hint: {
          ar: "وجود مستخدم ونوع العميل يحددان الجواب.",
          en: "User presence and client type determine the answer.",
        },
        solution: {
          language: "text",
          code: "web/mobile: code+PKCE; billing: client credentials;\nTV: device flow",
          explanation: {
            ar: "لا تدفق واحد يصلح لكل الحالات.",
            en: "No single flow fits every case.",
          },
        },
      },
    ],
    takeawaysAr: [
      "OAuth تفويض لا مصادقة",
      "رمز تفويض مع PKCE معيار الجميع",
      "عناوين إعادة توجيه مطابقة حرفيًا",
      "عميل عام بلا سر مضمّن",
      "الضمني وكلمة المرور مهجوران",
    ],
    takeawaysEn: [
      "OAuth is authorization, not authentication",
      "code flow with PKCE is everyone's standard",
      "exact redirect URI matching",
      "public clients embed no secret",
      "implicit and password grants are retired",
    ],
    glossary: [
      {
        term: "Authorization Server",
        termAr: "خادم التفويض",
        definition: {
          ar: "يصدر رموز الوصول بعد موافقة مالك المورد.",
          en: "Issues access tokens after resource owner consent.",
        },
      },
      {
        term: "PKCE",
        termAr: "مفتاح إثبات تبادل الرمز",
        definition: {
          ar: "ربط طلب التفويض بمبادلة الرمز بسر مؤقت وبصمته.",
          en: "Binding authorization request to code exchange via temporary secret and hash.",
        },
      },
      {
        term: "Scope",
        termAr: "النطاق",
        definition: {
          ar: "صلاحية محددة يطلبها العميل ويوافق عليها المستخدم.",
          en: "Specific permission the client requests and user consents to.",
        },
      },
      {
        term: "Redirect URI",
        termAr: "عنوان إعادة التوجيه",
        definition: {
          ar: "عنوان عودة مسجل مسبقًا يطابق حرفيًا عند التفويض.",
          en: "Pre-registered return address matched exactly at authorization.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "GET /authorize?response_type=code&client_id=cal-app\n  &scope=calendar.read&state=xyz&code_challenge=S256(...)&code_challenge_method=S256\n302 -> app.example/callback?code=abc123&state=xyz\nPOST /token grant_type=authorization_code&code=abc123&code_verifier=...\n-> { access_token: '...', expires_in: 3600, scope: 'calendar.read' }",
    quiz: [
      {
        questionAr: "OAuth أساسًا إطار:",
        questionEn: "OAuth is fundamentally a framework for:",
        optionsAr: [
          "تفويض وصول لموارد دون مشاركة كلمة المرور",
          "مصادقة هوية",
          "تشفير قرص",
          "إدارة جلسات متصفح",
        ],
        optionsEn: [
          "Delegating resource access without sharing passwords",
          "Identity authentication",
          "disk encryption",
          "browser sessions",
        ],
        answer: 0,
        explanationAr: "الهوية طبقة OIDC فوقه.",
        explanationEn: "Identity is the OIDC layer on top.",
      },
      {
        questionAr: "وظيفة PKCE:",
        questionEn: "PKCE's job:",
        optionsAr: [
          "تشفير رمز الوصول",
          "منع استخدام رمز مسروق من عميل آخر",
          "إخفاء النطاق",
          "تسريع التحويل",
        ],
        optionsEn: [
          "Encrypt access token",
          "Prevent a stolen code being used by another client",
          "hide scope",
          "speed redirect",
        ],
        answer: 1,
        explanationAr: "يربط المبادلة بمن بدأ الطلب.",
        explanationEn: "It binds exchange to whoever started the request.",
      },
      {
        questionAr: "خدمة فوترة ليلية بلا مستخدم تستخدم:",
        questionEn: "A nightly billing service with no user uses:",
        optionsAr: [
          "رمز تفويض بمتصفح",
          "تدفق جهاز",
          "بيانات اعتماد العميل",
          "كلمة مرور موظف",
        ],
        optionsEn: [
          "Browser code flow",
          "device flow",
          "Client credentials",
          "employee password",
        ],
        answer: 2,
        explanationAr: "هوية الخدمة نفسها هي الطالب.",
        explanationEn: "The service identity itself is the requester.",
      },
      {
        questionAr: "عنوان إعادة توجيه فضفاض خطير لأنه:",
        questionEn: "Loose redirect URI is dangerous because:",
        optionsAr: [
          "يبطئ الدخول",
          "يكشف الشعار",
          "يلغي PKCE",
          "قد يرسل رمز التفويض لموقع مهاجم",
        ],
        optionsEn: [
          "Slows sign-in",
          "exposes logo",
          "cancels PKCE",
          "It may send the authorization code to an attacker site",
        ],
        answer: 3,
        explanationAr: "الرمز عند المهاجم بداية اختطاف الجلسة.",
        explanationEn: "Code at the attacker starts session hijack.",
      },
    ],
  },
  {
    slug: "iam-oauth2-tokens-scopes-security",
    titleAr:
      "رموز OAuth ونطاقاتها وأمنها (OAuth Tokens, Scopes & Security): وصول ورمز تحديث وموافقة",
    titleEn: "OAuth tokens, scopes, and security: access, refresh, and consent",
    summaryAr:
      "رمز الوصول قصير العمر ورمز التحديث وتدويره وكشف إعادة الاستخدام، نطاقات ضيقة وموافقة مستنيرة، رموز مبهمة مقابل JWT وتحقق API، وهجمات OAuth ودفاعاتها.",
    summaryEn:
      "Short-lived access tokens, refresh tokens with rotation and reuse detection, narrow scopes and informed consent, opaque tokens versus JWT and API validation, and OAuth attacks with defenses.",
    duration: "85 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc9700",
    prerequisitesAr: ["متطلب سابق: درس تدفقات OAuth وPKCE"],
    prerequisitesEn: ["Prerequisite: OAuth flows and PKCE lesson"],
    objectivesAr: [
      "التمييز بين رمز وصول وتحديث ومدتيهما",
      "تطبيق تدوير رمز تحديث وكشف إعادة استخدام",
      "تصميم نطاقات ضيقة وشاشة موافقة صادقة",
      "مقارنة رمز مبهم وJWT وتحقق خادم الموارد",
      "صد هجمات إعادة توجيه وحقن رمز وCSRF",
    ],
    objectivesEn: [
      "Distinguish access and refresh tokens and lifetimes",
      "apply refresh rotation with reuse detection",
      "design narrow scopes and honest consent screens",
      "compare opaque tokens and JWT with resource-server validation",
      "block redirect, code injection, and CSRF attacks",
    ],
    explanationAr: [
      "رمز الوصول (Access Token) مفتاح مؤقت يقدمه العميل لخادم الموارد، قصير العمر دقائق إلى ساعة، ونطاقه ضيق. من يملكه يستخدمه، لذا حمايته كسر أثناء النقل والتخزين، وHTTPS إلزامي، ولا يوضع في عناوين URL تسجل في سجلات.",
      "رمز التحديث (Refresh Token) أطول عمرًا يبادل برموز وصول جديدة دون إعادة موافقة. تدويره (Rotation) عند كل استخدام مع كشف إعادة الاستخدام: ظهور نسخة قديمة يعني سرقة محتملة فيبطل عائلة الرموز كلها ويجبر إعادة دخول. للعملاء العامة التدوير أو ربط بمرسل إلزامي عمليًا.",
      "النطاقات (Scopes) عقد صلاحيات: calendar.read غير calendar.write غير admin. اطلب الأضيق، واشرح بلغة بشرية في شاشة موافقة، واسمح بإلغاء منح تطبيق من إعدادات المستخدم. موافقة على كل شيء افتراضيًا تصيد مؤسسي مقنّع.",
      "رمز مبهم (Opaque) سلسلة عشوائية يتحقق منها API عند خادم التفويض أو بذاكرة، قابل للإبطال فوريًا. JWT موقع يحمل ادعاءات يتحقق منها API محليًا بسرعة لكن إبطاله قبل انتهائه صعب. اختر بوعي بالمقايضة واجعل العمر قصيرًا في الحالتين.",
    ],
    explanationEn: [
      "An access token is a temporary key the client presents to the resource server, short-lived from minutes to an hour, narrowly scoped. Whoever holds it can use it, so protect it in transit and storage, HTTPS is mandatory, and never put it in URLs that get logged.",
      "A refresh token lives longer and exchanges for new access tokens without re-consent. Rotate it on every use with reuse detection: an old copy appearing signals likely theft, revoking the whole token family and forcing re-login. For public clients rotation or sender-binding is practically mandatory.",
      "Scopes are a permission contract: calendar.read differs from calendar.write differs from admin. Request the narrowest, explain in human language on the consent screen, and let users revoke an app's grant in settings. Consent-to-everything by default is disguised institutional phishing.",
      "An opaque token is a random string the API validates with the authorization server or cache, instantly revocable. A signed JWT carries claims the API verifies locally and fast, but revoking before expiry is hard. Choose knowing the trade-off and keep lifetimes short either way.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل — رمز ينتهي وآخر يجدد بصمت",
          en: "Start here: easy scenario — a token expires and another renews silently",
        },
        paragraphs: {
          ar: [
            "(1) يستخدم تطبيق التقويم رمز وصول عمره ساعة فيقرأ أحداث سارة بنجاح.",
            "(2) بعد ساعة يعيد API رمز 401 انتهى الرمز، فلا يطلب التطبيق كلمة مرور سارة.",
            "(3) يقدم التطبيق رمز التحديث لخادم التفويض فيحصل على رمز وصول جديد ورمز تحديث جديد، ويموت القديم فورًا بالتدوير.",
            "(4) لو قدم مهاجم نسخة رمز التحديث القديمة المسروقة لاحقًا كشف النظام إعادة استخدام وأبطل العائلة كلها ونبّه سارة.",
            "(5) من إعدادات حسابها تستطيع سارة إلغاء منح التطبيق كليًا فتموت رموزه كلها عند أول تحقق.",
          ],
          en: [
            "(1) The calendar app uses a one-hour access token and reads Sara's events successfully.",
            "(2) After an hour the API returns 401 token expired; the app does not ask Sara's password.",
            "(3) The app presents its refresh token to the authorization server and receives a new access token and a new refresh token; the old one dies instantly by rotation.",
            "(4) If an attacker later presents a stolen copy of the old refresh token, reuse detection revokes the whole family and alerts Sara.",
            "(5) From account settings Sara can revoke the app's grant entirely, killing all its tokens at next validation.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "GET /calendar Authorization: Bearer <access-token>\n-> 200 OK\n(1h later) -> 401 token_expired\nPOST /token grant_type=refresh_token&refresh_token=RT1\n-> { access_token: '...', refresh_token: 'RT2' }  # RT1 dead\nPOST /token refresh_token=RT1 again -> reuse detected, family revoked",
          explanation: {
            ar: "انتهاء وتجديد بتدوير وكشف إعادة استخدام حرفيًا.",
            en: "Expiry, rotating refresh, and reuse detection literally.",
          },
          expectedOutput:
            "401 expired · RT2 issued · RT1 reuse -> family revoked",
        },
        callout: {
          kind: "security",
          title: {
            ar: "مختبر مصرح فقط",
            en: "Authorized lab only",
          },
          body: {
            ar: "نفّذ هذا السيناريو على حسابات وبيئات تجريبية تملكها أو لديك تصريح صريح بها، ولا تجرّب أي خطوة على حسابات أو أنظمة الآخرين.",
            en: "Run this scenario only on test accounts and environments you own or are explicitly authorized to use; never try any step on other people's accounts or systems.",
          },
        },
      },
      {
        title: {
          ar: "هجمات OAuth الشائعة ودفاعاتها",
          en: "Common OAuth attacks and defenses",
        },
        paragraphs: {
          ar: [
            "حقن رمز (Code Injection) إدخال رمز مهاجم في جلسة ضحية، يصده PKCE وstate وربط الرمز بالعميل وعنوان التوجيه. CSRF على تدفق التفويض يصده state عشوائي يتحقق منه العميل. إعادة توجيه مفتوحة تصيد بعناوين دقيقة. موافقة مضللة بتطبيق يشبه الرسمي تصيد بتحقق ناشر وشاشة موافقة واضحة ونطاقات ضيقة.",
            "تحقق API من الرمز لا يقبل أي JWT موقعًا فحسب: يتحقق من المصدر والجمهور والانتهاء والنطاق والتوقيع بخوارزمية متوقعة ومفاتيح موثوقة. قبول جمهور خاطئ يسمح برمز تطبيق آخر عندك. كل ادعاء يفحص، لا يفترض.",
          ],
          en: [
            "Code injection inserts an attacker's code into a victim session; PKCE, state, and binding code to client and redirect URI block it. CSRF on the authorization flow is blocked by random state the client verifies. Open redirect is blocked by exact URIs. Deceptive consent by a lookalike app is blocked by publisher verification, clear consent screens, and narrow scopes.",
            "API token validation accepts no merely-signed JWT: verify issuer, audience, expiry, scope, and signature with expected algorithm and trusted keys. Wrong-audience acceptance lets another app's token work at yours. Every claim is checked, none assumed.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: رمز مبهم أم JWT؟",
            en: "Decision table: opaque token or JWT?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "المقايضة"],
            en: ["Need", "Choice", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "إبطال فوري عند خطر",
                "مبهم مع تحقق مركزي",
                "اعتماد على خادم التفويض وذاكرة",
              ],
              cellsEn: [
                "Instant revocation on risk",
                "Opaque with central validation",
                "Depends on authorization server and cache",
              ],
            },
            {
              cellsAr: [
                "API موزع عالي الحجم",
                "JWT قصير العمر",
                "إبطال قبل الانتهاء صعب",
              ],
              cellsEn: [
                "High-volume distributed API",
                "Short-lived JWT",
                "Hard to revoke before expiry",
              ],
            },
            {
              cellsAr: [
                "ادعاءات غنية للقرار",
                "JWT بادعاءات مدروسة",
                "تسرب ادعاءات حساسة إن أفرطت",
              ],
              cellsEn: [
                "Rich claims for decisions",
                "JWT with careful claims",
                "Sensitive claim leakage if overdone",
              ],
            },
            {
              cellsAr: [
                "بساطة تشغيل أولى",
                "مبهم",
                "تحقق إضافي كل طلب يخفف بذاكرة قصيرة",
              ],
              cellsEn: [
                "Operational simplicity first",
                "Opaque",
                "Extra validation per request, eased by short cache",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: رمز وصول لأيام",
          en: "Pitfall: access token lasting days",
        },
        body: {
          ar: "سرقة واحدة وصول طويل؛ دقائق إلى ساعة وتجديد مضبوط.",
          en: "One theft, long access; minutes to an hour with controlled refresh.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نطاق admin لكل تطبيق",
          en: "Pitfall: admin scope for every app",
        },
        body: {
          ar: "موافقة واحدة تمنح كل شيء؛ أضيق نطاق يكفي المهمة.",
          en: "One consent grants everything; narrowest scope that fits the task.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قبول JWT دون فحص جمهور ومصدر",
          en: "Pitfall: accepting JWT without audience and issuer checks",
        },
        body: {
          ar: "رمز تطبيق آخر يصبح صالحًا عندك؛ افحص كل ادعاء.",
          en: "Another app's token becomes valid at yours; check every claim.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: صمم نطاقات",
          en: "Exercise 1: design scopes",
        },
        prompt: {
          ar: "صمم نطاقات API متجر بقراءة وكتابة واسترداد منفصلة وحدد ما يطلبه تطبيق تقارير.",
          en: "Design store API scopes with separate read, write, and refund, and state what a reporting app requests.",
        },
        requirements: {
          ar: [
            "ستة نطاقات على الأقل",
            "تطبيق تقارير قراءة فقط",
            "شرح موافقة بشري لكل نطاق",
          ],
          en: [
            "At least six scopes",
            "reporting app read-only",
            "human consent text per scope",
          ],
        },
        hint: {
          ar: "افصل القراءة عن الكتابة عن المال دائمًا.",
          en: "Always separate read from write from money.",
        },
        solution: {
          language: "text",
          code: "orders.read, orders.write, payments.refund\nreporting app requests orders.read only",
          explanation: {
            ar: "النطاق الضيق يحد ضرر رمز مسروق.",
            en: "Narrow scope limits stolen-token damage.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: سياسة رموز",
          en: "Exercise 2: token policy",
        },
        prompt: {
          ar: "اكتب سياسة أعمار وتدوير وإبطال لعميل ويب وجوال وخدمة.",
          en: "Write lifetime, rotation, and revocation policy for web, mobile, and service clients.",
        },
        requirements: {
          ar: ["عمر وصول وتحديث لكل", "تدوير وكشف إعادة", "إلغاء منح مستخدم"],
          en: [
            "Access and refresh lifetimes each",
            "rotation and reuse detection",
            "user grant revocation",
          ],
        },
        hint: {
          ar: "العميل العام أشد ضبطًا من الخادمي.",
          en: "Public clients get stricter control than server clients.",
        },
        solution: {
          language: "text",
          code: "access 15m, refresh rotate each use,\nreuse -> revoke family + alert user",
          explanation: {
            ar: "التدوير يحول سرقة صامتة إلى إشارة كشف.",
            en: "Rotation turns silent theft into a detection signal.",
          },
        },
      },
    ],
    takeawaysAr: [
      "رمز وصول قصير ضيق النطاق",
      "تحديث يدور وكشف إعادة استخدام يبطل العائلة",
      "موافقة صادقة وإلغاء منح بيد المستخدم",
      "مبهم للإبطال وJWT للسرعة بمقايضة واعية",
      "افحص مصدر وجمهور وانتهاء ونطاق",
    ],
    takeawaysEn: [
      "Short narrow access tokens",
      "rotating refresh with reuse detection revoking the family",
      "honest consent and user grant revocation",
      "opaque for revocation, JWT for speed, knowingly",
      "verify issuer, audience, expiry, scope",
    ],
    glossary: [
      {
        term: "Access Token",
        termAr: "رمز الوصول",
        definition: {
          ar: "مفتاح مؤقت قصير يقدم لخادم الموارد مع كل طلب.",
          en: "Short temporary key presented to the resource server per request.",
        },
      },
      {
        term: "Refresh Token Rotation",
        termAr: "تدوير رمز التحديث",
        definition: {
          ar: "إصدار رمز تحديث جديد وإبطال القديم عند كل استخدام.",
          en: "Issuing a new refresh token and invalidating the old on each use.",
        },
      },
      {
        term: "Opaque Token",
        termAr: "الرمز المبهم",
        definition: {
          ar: "سلسلة عشوائية لا تحمل ادعاءات وتتحقق مركزيًا.",
          en: "Random string carrying no claims, validated centrally.",
        },
      },
      {
        term: "Audience",
        termAr: "الجمهور",
        definition: {
          ar: "الجهة المقصودة بالرمز ويجب أن يتحقق منها المستقبل.",
          en: "Intended recipient of a token, which the receiver must verify.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "GET /calendar Authorization: Bearer <access-token>\n-> 200 OK\n(1h later) -> 401 token_expired\nPOST /token grant_type=refresh_token&refresh_token=RT1\n-> { access_token: '...', refresh_token: 'RT2' }  # RT1 dead\nPOST /token refresh_token=RT1 again -> reuse detected, family revoked",
    quiz: [
      {
        questionAr: "رمز وصول مسروق ضرره يحد أساسًا بـ:",
        questionEn: "Stolen access token damage is mainly limited by:",
        optionsAr: [
          "عمر قصير ونطاق ضيق",
          "طول سلسلته",
          "اسم العميل",
          "لون شاشة الموافقة",
        ],
        optionsEn: [
          "Short lifetime and narrow scope",
          "Its string length",
          "client name",
          "consent screen color",
        ],
        answer: 0,
        explanationAr: "الزمن والصلاحية هما حدود الضرر.",
        explanationEn: "Time and permission bound the damage.",
      },
      {
        questionAr: "إعادة استخدام رمز تحديث قديم تعني غالبًا:",
        questionEn: "Reuse of an old refresh token usually means:",
        optionsAr: [
          "خطأ ساعة",
          "سرقة محتملة تستدعي إبطال العائلة",
          "تجديد طبيعي",
          "ترقية عميل",
        ],
        optionsEn: [
          "Clock error",
          "Likely theft requiring family revocation",
          "normal renewal",
          "client upgrade",
        ],
        answer: 1,
        explanationAr: "التدوير يجعل القديم ميتًا وظهوره إشارة خطر.",
        explanationEn: "Rotation kills the old; its appearance signals danger.",
      },
      {
        questionAr: "API يقبل JWT يجب أن يفحص:",
        questionEn: "An API accepting JWT must verify:",
        optionsAr: [
          "التوقيع فقط",
          "الشكل فقط",
          "المصدر والجمهور والانتهاء والنطاق والتوقيع",
          "اسم المستخدم فقط",
        ],
        optionsEn: [
          "Signature only",
          "shape only",
          "Issuer, audience, expiry, scope, and signature",
          "username only",
        ],
        answer: 2,
        explanationAr: "كل ادعاء أمني يفحص لا يفترض.",
        explanationEn: "Every security claim is checked, not assumed.",
      },
      {
        questionAr: "تطبيق تقارير يطلب نطاقًا واحدًا هو:",
        questionEn: "A reporting app should request one scope:",
        optionsAr: [
          "admin",
          "كتابة واسترداد",
          "كل النطاقات احتياطًا",
          "قراءة فقط",
        ],
        optionsEn: [
          "Admin",
          "write and refund",
          "all scopes just in case",
          "Read only",
        ],
        answer: 3,
        explanationAr: "أضيق نطاق يكفي المهمة.",
        explanationEn: "Narrowest scope that fits the task.",
      },
    ],
  },
  {
    slug: "iam-openid-connect-oidc",
    titleAr:
      "OpenID Connect: طبقة الهوية فوق OAuth (OIDC) ورمز الهوية وادعاءاته",
    titleEn:
      "OpenID Connect: the identity layer on OAuth, ID tokens, and claims",
    summaryAr:
      "OIDC يضيف مصادقة موحدة فوق OAuth: رمز هوية JWT وادعاءاته، نقطة معلومات المستخدم، اكتشاف المزوّد ومفاتيحه، nonce وربط الجلسة، ودخول اجتماعي ومؤسسي بأمان.",
    summaryEn:
      "OIDC adds standardized authentication on OAuth: the ID token JWT and its claims, userinfo endpoint, provider discovery and keys, nonce and session binding, and safe social and enterprise sign-in.",
    duration: "85 دقيقة",
    source: "https://openid.net/specs/openid-connect-core-1_0.html",
    prerequisitesAr: ["متطلب سابق: درسا OAuth تدفقات ورموز"],
    prerequisitesEn: ["Prerequisite: OAuth flow and token lessons"],
    objectivesAr: [
      "التمييز بين رمز هوية ورمز وصول",
      "قراءة ادعاءات رمز هوية والتحقق منها",
      "استخدام اكتشاف المزوّد ومفاتيح JWKS",
      "شرح nonce وربط طلب المصادقة",
      "تقييم دخول اجتماعي ومخاطر ربط حسابات",
    ],
    objectivesEn: [
      "Distinguish ID token from access token",
      "read and validate ID token claims",
      "use provider discovery and JWKS keys",
      "explain nonce and authentication request binding",
      "evaluate social login and account-linking risks",
    ],
    explanationAr: [
      "OpenID Connect طبقة هوية فوق OAuth 2.0: نفس تدفق رمز التفويض مع نطاق openid ينتج رمز هوية (ID Token) يثبت من سجل دخوله ومتى وكيف، إضافة لرمز وصول للموارد. بهذا يصبح الدخول بمزوّد خارجي معياريًا بدل اختراع كل تطبيق طريقته.",
      "رمز الهوية JWT موقع بادعاءات: iss المصدر، sub معرف مستخدم ثابت عند المزوّد، aud العميل المقصود، exp الانتهاء، iat الإصدار، auth_time وقت المصادقة، amr طرقها كملمة وMFA، وnonce يربط الرمز بطلبك. البريد ادعاء إضافي لا معرف أساسي؛ sub هو المفتاح الثابت.",
      "اكتشاف المزوّد (Discovery) من عنوان معروف يعطي نقاط النهاية ومفاتيح التوقيع العامة JWKS بمعرفات مفاتيح، فيتحقق العميل من التوقيع ويتابع تدوير المفاتيح تلقائيًا. لا تثبت مفاتيح يدويًا في شيفرة.",
      "نقطة معلومات المستخدم (UserInfo) تعطي ادعاءات إضافية برمز الوصول. ربط حساب اجتماعي بحساب قائم بالبريد وحده خطر إن لم يكن البريد موثقًا عند المزوّد؛ اربط بـsub بعد دخول مثبت أو تحقق صارم، ولا تدمج حسابات تلقائيًا ببريد غير موثق.",
    ],
    explanationEn: [
      "OpenID Connect is an identity layer on OAuth 2.0: the same authorization code flow with the openid scope yields an ID token proving who signed in, when, and how, plus an access token for resources. External-provider login becomes standardized instead of each app inventing its own.",
      "The ID token is a signed JWT with claims: iss issuer, sub stable user identifier at the provider, aud intended client, exp expiry, iat issued-at, auth_time, amr methods such as password and MFA, and nonce binding the token to your request. Email is an extra claim, not the primary key; sub is the stable key.",
      "Provider discovery from a well-known address gives endpoints and JWKS public signing keys with key IDs, so clients verify signatures and follow key rotation automatically. Never hard-code keys in code.",
      "The UserInfo endpoint returns extra claims using the access token. Linking a social account to an existing account by email alone is dangerous if the provider has not verified that email; link by sub after proven sign-in or strict verification, never auto-merge on unverified email.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل — دخول سارة بمزوّد شركتها إلى تطبيق جديد",
          en: "Start here: easy scenario — Sara signs into a new app with her company provider",
        },
        paragraphs: {
          ar: [
            "(1) تضغط سارة الدخول بحساب الشركة فيحوّلها التطبيق لمزوّدها بتدفق رمز ونطاق openid profile ونون nonce عشوائي.",
            "(2) تصادق عند المزوّد بpasskey فيعود رمز تفويض يبادله التطبيق برمز وصول ورمز هوية.",
            "(3) يتحقق التطبيق من توقيع رمز الهوية بمفاتيح JWKS المنشورة، ومن المصدر والجمهور والانتهاء وnonce المطابق لطلبه.",
            "(4) يقرأ sub فيعرف أن هذه سارة نفسها كل مرة، وamr فيعرف أنها دخلت بpasskey لا كلمة فقط.",
            "(5) ينشئ التطبيق جلسته الخاصة؛ رمز الهوية لا يرسل لAPI كرمز وصول، لكل رمز وظيفته.",
          ],
          en: [
            "(1) Sara clicks sign in with company account; the app redirects to her provider with code flow, openid profile scope, and a random nonce.",
            "(2) She authenticates at the provider with a passkey; a code returns and the app exchanges it for an access token and an ID token.",
            "(3) The app verifies the ID token signature with published JWKS keys, plus issuer, audience, expiry, and nonce matching its request.",
            "(4) It reads sub to know this is the same Sara every time, and amr to know she used a passkey, not password only.",
            "(5) The app creates its own session; the ID token is never sent to APIs as an access token—each token has its job.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "iss": "https://idp.lab.example",\n  "sub": "248289761001",\n  "aud": "portal-app",\n  "exp": 1767225600, "iat": 1767222000,\n  "auth_time": 1767221990,\n  "amr": ["pwd", "webauthn"],\n  "nonce": "n-0S6_WzA2Mj"\n}',
          explanation: {
            ar: "ادعاءات رمز هوية: مصدر ومعرف ثابت وجمهور وانتهاء وطرق مصادقة ونون.",
            en: "ID token claims: issuer, stable subject, audience, expiry, methods, nonce.",
          },
          expectedOutput:
            "signature valid · nonce matches · session created for sub 248289761001",
        },
        callout: {
          kind: "security",
          title: {
            ar: "مختبر مصرح فقط",
            en: "Authorized lab only",
          },
          body: {
            ar: "نفّذ هذا السيناريو على حسابات وبيئات تجريبية تملكها أو لديك تصريح صريح بها، ولا تجرّب أي خطوة على حسابات أو أنظمة الآخرين.",
            en: "Run this scenario only on test accounts and environments you own or are explicitly authorized to use; never try any step on other people's accounts or systems.",
          },
        },
      },
      {
        title: {
          ar: "تحقق صارم وربط حسابات آمن",
          en: "Strict validation and safe account linking",
        },
        paragraphs: {
          ar: [
            "قائمة تحقق رمز الهوية: توقيع بمفتاح JWKS مطابق لمعرف المفتاح وخوارزمية متوقعة، iss معروف تمامًا، aud هو عميلك، exp لم ينته بهامش ساعة صغير، nonce يطابق طلبك، وauth_time حديث إن طلبت مصادقة جديدة. تخطي أي بند ثغرة كلاسيكية.",
            "الدخول الاجتماعي يقلل كلمات مرور لكنه يربط توفرك وخصوصيتك بمزوّد، وبريد غير موثق أو حساب مزوّد مخترق يصبح بابك. اعرض بدائل، وثق البريد، واربط الحسابات بخطوة مثبتة من الطرفين، وسجل sub والمزوّد معًا مفتاحًا لا البريد وحده.",
          ],
          en: [
            "ID token checklist: signature with JWKS key matching key ID and expected algorithm, iss exactly known, aud is your client, exp not passed with small clock skew, nonce matches your request, and auth_time fresh if you demanded new authentication. Skipping any item is a classic hole.",
            "Social login reduces passwords but ties availability and privacy to a provider, and an unverified email or compromised provider account becomes your door. Offer alternatives, verify email, link accounts with a proven step from both sides, and store sub plus provider together as the key, never email alone.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: رمز هوية أم رمز وصول؟",
            en: "Decision table: ID token or access token?",
          },
          headers: {
            ar: ["السؤال", "الرمز", "لماذا"],
            en: ["Question", "Token", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "من سجل دخوله ومتى وكيف؟",
                "رمز هوية",
                "ادعاءات مصادقة موقعة للعميل",
              ],
              cellsEn: [
                "Who signed in, when, how?",
                "ID token",
                "Signed authentication claims for the client",
              ],
            },
            {
              cellsAr: [
                "هل يحق لهذا العميل قراءة API؟",
                "رمز وصول",
                "نطاق وجمهور خادم موارد",
              ],
              cellsEn: [
                "May this client read the API?",
                "Access token",
                "Scope and resource-server audience",
              ],
            },
            {
              cellsAr: [
                "إنشاء جلسة تطبيق بعد دخول",
                "رمز هوية يتحقق ثم جلسة خاصة",
                "لا يعاد إرساله لAPI",
              ],
              cellsEn: [
                "Create app session after login",
                "Verify ID token, then own session",
                "Never resent to APIs",
              ],
            },
            {
              cellsAr: [
                "جلب اسم وصورة إضافيين",
                "UserInfo برمز وصول",
                "ادعاءات إضافية عند الحاجة",
              ],
              cellsEn: [
                "Fetch extra name and picture",
                "UserInfo with access token",
                "Extra claims on demand",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إرسال رمز الهوية لAPI",
          en: "Pitfall: sending the ID token to APIs",
        },
        body: {
          ar: "جمهوره العميل لا خادم الموارد؛ API يقبل رمز وصول فقط.",
          en: "Its audience is the client, not the resource server; APIs accept access tokens only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: البريد مفتاح حساب أساسي",
          en: "Pitfall: email as primary account key",
        },
        body: {
          ar: "البريد يتغير وقد لا يكون موثقًا؛ sub مع المصدر هو الثابت.",
          en: "Email changes and may be unverified; sub plus issuer is stable.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل nonce",
          en: "Pitfall: ignoring nonce",
        },
        body: {
          ar: "يفتح إعادة تشغيل رمز هوية من طلب آخر؛ طابق دائمًا.",
          en: "Opens replay of an ID token from another request; always match.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: فكك رمز هوية تجريبيًا",
          en: "Exercise 1: dissect a test ID token",
        },
        prompt: {
          ar: "من مختبر Keycloak احصل رمز هوية وفك ادعاءاته واشرح كل ادعاء وتحقق توقيعه بمفاتيح JWKS.",
          en: "From a Keycloak lab obtain an ID token, decode its claims, explain each, and verify its signature with JWKS keys.",
        },
        requirements: {
          ar: ["ادعاءات مشروحة", "تحقق توقيع موثق", "sub وnonce محددان"],
          en: [
            "Claims explained",
            "signature verification documented",
            "sub and nonce identified",
          ],
        },
        hint: {
          ar: "لا تشارك رموز حسابات حقيقية في التمرين أبدًا.",
          en: "Never share real account tokens in the exercise.",
        },
        solution: {
          language: "text",
          code: "iss/sub/aud/exp/nonce checked, JWKS signature valid,\namr shows authentication methods",
          explanation: {
            ar: "قراءة الادعاءات مهارة تشخيص يومية.",
            en: "Reading claims is a daily diagnostic skill.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: سياسة ربط حسابات",
          en: "Exercise 2: account-linking policy",
        },
        prompt: {
          ar: "اكتب سياسة ربط دخول اجتماعي بحساب قائم تمنع الاستيلاء ببريد غير موثق.",
          en: "Write a social-to-existing account linking policy preventing takeover via unverified email.",
        },
        requirements: {
          ar: [
            "شرط بريد موثق",
            "إثبات من الطرفين",
            "مفتاح sub ومصدر",
            "إشعار مستخدم",
          ],
          en: [
            "Verified email condition",
            "proof from both sides",
            "sub-plus-issuer key",
            "user notification",
          ],
        },
        hint: {
          ar: "الدمج التلقائي الصامت هو الخطر الأكبر.",
          en: "Silent automatic merging is the biggest danger.",
        },
        solution: {
          language: "text",
          code: "link only after existing-session proof +\nprovider email_verified, store iss+sub",
          explanation: {
            ar: "الربط فعل أمني لا اختصار تجربة.",
            en: "Linking is a security action, not a UX shortcut.",
          },
        },
      },
    ],
    takeawaysAr: [
      "OIDC هوية فوق OAuth بنطاق openid",
      "رمز هوية للعميل ورمز وصول لAPI",
      "sub مع المصدر مفتاح ثابت لا البريد",
      "تحقق توقيع ومصدر وجمهور وانتهاء وnonce",
      "ربط حسابات بإثبات لا بريد غير موثق",
    ],
    takeawaysEn: [
      "OIDC is identity on OAuth via openid scope",
      "ID token for client, access token for API",
      "sub plus issuer is the stable key, not email",
      "verify signature, issuer, audience, expiry, nonce",
      "link accounts by proof, not unverified email",
    ],
    glossary: [
      {
        term: "ID Token",
        termAr: "رمز الهوية",
        definition: {
          ar: "JWT موقع يثبت من صادق ومتى وكيف عند المزوّد.",
          en: "Signed JWT proving who authenticated, when, and how at the provider.",
        },
      },
      {
        term: "Claim",
        termAr: "الادعاء",
        definition: {
          ar: "حقل معلومة في رمز مثل sub أو exp أو amr.",
          en: "Information field in a token such as sub, exp, or amr.",
        },
      },
      {
        term: "JWKS",
        termAr: "مجموعة مفاتيح الويب",
        definition: {
          ar: "مفاتيح توقيع عامة منشورة بمعرفات للتحقق والتدوير.",
          en: "Published public signing keys with IDs for verification and rotation.",
        },
      },
      {
        term: "Nonce",
        termAr: "النون",
        definition: {
          ar: "قيمة عشوائية تربط رمز الهوية بطلب المصادقة وتمنع الإعادة.",
          en: "Random value binding ID token to the authentication request, preventing replay.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '{\n  "iss": "https://idp.lab.example",\n  "sub": "248289761001",\n  "aud": "portal-app",\n  "exp": 1767225600, "iat": 1767222000,\n  "auth_time": 1767221990,\n  "amr": ["pwd", "webauthn"],\n  "nonce": "n-0S6_WzA2Mj"\n}',
    quiz: [
      {
        questionAr: "رمز الهوية يرسل إلى:",
        questionEn: "The ID token is meant for:",
        optionsAr: [
          "العميل لإنشاء جلسته بعد التحقق",
          "كل API",
          "قاعدة البيانات",
          "المتصفح ككوكي دائم",
        ],
        optionsEn: [
          "The client to create its session after validation",
          "Every API",
          "the database",
          "browser as permanent cookie",
        ],
        answer: 0,
        explanationAr: "جمهوره العميل لا خادم الموارد.",
        explanationEn: "Its audience is the client, not the resource server.",
      },
      {
        questionAr: "المفتاح الثابت لمستخدم عند مزوّد:",
        questionEn: "Stable user key at a provider:",
        optionsAr: ["البريد", "sub مع iss", "الاسم المعروض", "رقم الهاتف"],
        optionsEn: ["Email", "sub plus iss", "display name", "phone number"],
        answer: 1,
        explanationAr: "البريد يتغير وقد لا يوثق.",
        explanationEn: "Email changes and may be unverified.",
      },
      {
        questionAr: "nonce يحمي من:",
        questionEn: "Nonce protects against:",
        optionsAr: [
          "انتهاء الرمز",
          "تدوير المفاتيح",
          "إعادة تشغيل رمز هوية من طلب آخر",
          "نطاق واسع",
        ],
        optionsEn: [
          "Token expiry",
          "key rotation",
          "Replay of an ID token from another request",
          "wide scope",
        ],
        answer: 2,
        explanationAr: "يربط الرمز بطلبك المحدد.",
        explanationEn: "It binds the token to your specific request.",
      },
      {
        questionAr: "ربط حساب اجتماعي ببريد غير موثق خطر لأنه:",
        questionEn: "Linking by unverified email is dangerous because:",
        optionsAr: [
          "البريد طويل",
          "الصورة تختلف",
          "الاسم يتكرر",
          "مهاجم يدعي بريد الضحية فيستولي على حسابها",
        ],
        optionsEn: [
          "Email is long",
          "picture differs",
          "name repeats",
          "An attacker claims the victim's email and takes over the account",
        ],
        answer: 3,
        explanationAr: "الدمج يحتاج إثباتًا من الطرفين.",
        explanationEn: "Merging needs proof from both sides.",
      },
    ],
  },
  {
    slug: "iam-saml-enterprise-federation",
    titleAr:
      "SAML واتحاد المؤسسات (SAML Enterprise Federation): تأكيدات موقعة وبيانات وصفية وثقة",
    titleEn:
      "SAML and enterprise federation: signed assertions, metadata, and trust",
    summaryAr:
      "SAML 2.0 في اتحاد مؤسسات: مزوّد هوية وخدمة، تأكيد XML موقع، بيانات وصفية وشهادات، تدفقات تحويل وPOST، سمات ومجموعات، وثغرات توقيع كلاسيكية ودفاعها، ومتى تختار OIDC بدلًا منه.",
    summaryEn:
      "SAML 2.0 in enterprise federation: identity and service providers, signed XML assertions, metadata and certificates, redirect and POST bindings, attributes and groups, classic signature flaws and defenses, and when to choose OIDC instead.",
    duration: "85 دقيقة",
    source:
      "https://docs.oasis-open.org/security/saml/v2.0/saml-core-2.0-os.pdf",
    prerequisitesAr: ["متطلب سابق: درسا SSO وOIDC للمقارنة"],
    prerequisitesEn: ["Prerequisite: SSO and OIDC lessons for comparison"],
    objectivesAr: [
      "تسمية طرفي SAML وتتبع تدفق دخول",
      "قراءة تأكيد وسماته وشروطه",
      "تبادل بيانات وصفية وشهادات وتدويرها",
      "صد هجمات توقيع XML وإعادة تشغيل",
      "الاختيار بين SAML وOIDC بمعايير عملية",
    ],
    objectivesEn: [
      "Name SAML parties and trace a login flow",
      "read an assertion with attributes and conditions",
      "exchange metadata and certificates and rotate them",
      "block XML signature and replay attacks",
      "choose SAML versus OIDC by practical criteria",
    ],
    explanationAr: [
      "SAML معيار اتحاد مؤسسي أقدم من OIDC وما زال عمود تطبيقات شركات كثيرة: مزوّد هوية (IdP) يصادق الموظف، ومزوّد خدمة (SP) هو التطبيق، وبينهما تأكيد (Assertion) XML موقع يحمل هوية وسمات وشروط صلاحية. المتصفح رسول ينقل الرسائل غالبًا.",
      "التدفق الشائع: التطبيق يحوّل المتصفح لIdP بطلب مصادقة، يصادق الموظف، يعود نموذج POST تلقائي فيه تأكيد موقع لعنوان خدمة تأكيد المستهلك (ACS) عند التطبيق، يتحقق التطبيق من التوقيع والشروط فينشئ جلسة.",
      "البيانات الوصفية (Metadata) ملف XML يصف الطرفين: عناوين وشهادات توقيع وتشفير ومعرفات كيانات. تبادلها وتدوير شهاداتها قبل انتهائها عملية تشغيلية حساسة؛ شهادة منتهية صباح اثنين تقفل شركة عن تطبيقها.",
      "أمن SAML في التحقق الصارم: توقيع التأكيد أو الاستجابة، جمهور وشروط زمنية ومستلم مطابق، معرف تأكيد أحادي ضد إعادة التشغيل، وتحليل XML آمن ضد هجمات التفاف التوقيع (Signature Wrapping) حيث يخفى تأكيد مزور بجانب موقع حقيقي. مكتبات ناضجة محدثة لا تحليل يدوي.",
    ],
    explanationEn: [
      "SAML is an enterprise federation standard older than OIDC and still the backbone of many corporate apps: an identity provider authenticates the employee, a service provider is the application, and between them a signed XML assertion carries identity, attributes, and validity conditions. The browser usually carries the messages.",
      "Common flow: the app redirects the browser to the IdP with an authentication request, the employee authenticates, an auto-POST form returns a signed assertion to the app's assertion consumer service (ACS) URL, and the app verifies signature and conditions and creates a session.",
      "Metadata is an XML file describing both parties: endpoints, signing and encryption certificates, entity IDs. Exchanging it and rotating certificates before expiry is sensitive operations work; an expired certificate on Monday morning locks a company out of its app.",
      "SAML security is strict validation: assertion or response signature, audience, time conditions, matching recipient, single-use assertion ID against replay, and safe XML parsing against signature wrapping, where a forged assertion hides beside a genuinely signed one. Mature updated libraries, never hand-rolled parsing.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل — سارة تدخل تطبيق رواتب مؤسسي بـSAML",
          en: "Start here: easy scenario — Sara enters an enterprise payroll app via SAML",
        },
        paragraphs: {
          ar: [
            "(1) تفتح سارة تطبيق الرواتب فيحوّل متصفحها لمزوّد هوية شركتها بطلب SAML موقع.",
            "(2) تصادق عند المزوّد بpasskey، فيبني المزوّد تأكيدًا: سارة، بريدها، مجموعاتها، صالح خمس دقائق لهذا التطبيق وحده.",
            "(3) يوقّع المزوّد التأكيد بشهادته ويعيده بنموذج POST تلقائي لعنوان ACS عند التطبيق.",
            "(4) يتحقق التطبيق من التوقيع بشهادة المزوّد من البيانات الوصفية، ومن الجمهور والزمن والمستلم، وأن معرف التأكيد لم يستخدم قبلًا.",
            "(5) تنشأ جلسة رواتب ومجموعة محاسبين تمنحها قراءة لا اعتماد دفع؛ كل ذلك دون كلمة مرور عند التطبيق.",
          ],
          en: [
            "(1) Sara opens the payroll app, which redirects her browser to her company IdP with a signed SAML request.",
            "(2) She authenticates at the IdP with a passkey; the IdP builds an assertion: Sara, her email, her groups, valid five minutes for this app only.",
            "(3) The IdP signs the assertion with its certificate and returns it via auto-POST form to the app's ACS URL.",
            "(4) The app verifies the signature with the IdP certificate from metadata, plus audience, time, recipient, and that the assertion ID was never used before.",
            "(5) A payroll session starts; the accountants group grants read, not payment approval; all without a password at the app.",
          ],
        },
        code: {
          language: "xml",
          snippet:
            '<saml:Assertion ID="_a1b2" IssueInstant="2026-12-28T09:00:00Z">\n  <saml:Issuer>https://idp.lab.example</saml:Issuer>\n  <ds:Signature>...signed by IdP certificate...</ds:Signature>\n  <saml:Subject><saml:NameID>sara.lab</saml:NameID></saml:Subject>\n  <saml:Conditions NotOnOrAfter="2026-12-28T09:05:00Z">\n    <saml:AudienceRestriction><saml:Audience>payroll-app</saml:Audience>\n    </saml:AudienceRestriction></saml:Conditions>\n  <saml:Attribute Name="groups"><saml:AttributeValue>accountants\n  </saml:AttributeValue></saml:Attribute>\n</saml:Assertion>',
          explanation: {
            ar: "تأكيد SAML مختصر: مصدر وتوقيع وموضوع وشروط زمن وجمهور ومجموعات.",
            en: "Abbreviated SAML assertion: issuer, signature, subject, time and audience conditions, groups.",
          },
          expectedOutput:
            "signature valid · audience payroll-app · session created",
        },
        callout: {
          kind: "security",
          title: {
            ar: "مختبر مصرح فقط",
            en: "Authorized lab only",
          },
          body: {
            ar: "نفّذ هذا السيناريو على حسابات وبيئات تجريبية تملكها أو لديك تصريح صريح بها، ولا تجرّب أي خطوة على حسابات أو أنظمة الآخرين.",
            en: "Run this scenario only on test accounts and environments you own or are explicitly authorized to use; never try any step on other people's accounts or systems.",
          },
        },
      },
      {
        title: {
          ar: "SAML أم OIDC؟ وتشغيل الشهادات",
          en: "SAML or OIDC? And certificate operations",
        },
        paragraphs: {
          ar: [
            "اختر OIDC لتطبيقات جديدة وجوال وAPI لخفته وJSON وانتشاره، وSAML حيث تفرضه تطبيقات مؤسسية قائمة أو متطلبات شركاء. كثير من المزوّدين يدعمون الاثنين؛ لا تعيد بناء ما يعمل بلا سبب، ولا تبدأ جديدًا بـSAML إلا لالتزام واضح.",
            "تشغيليًا: تقويم انتهاء شهادات وتنبيه قبل أشهر، تدوير ببيانات وصفية مزدوجة الشهادة أثناء انتقال، بيئة اختبار لكل اتحاد، وسجلات قرار تحقق مفصلة. أكثر حوادث SAML توقف لا اختراق: شهادة منتهية أو ساعة خادم منحرفة أو سمة أعيدت تسميتها.",
          ],
          en: [
            "Choose OIDC for new apps, mobile, and APIs for its lightness, JSON, and ubiquity; SAML where existing enterprise apps or partner requirements demand it. Most providers support both; do not rebuild what works without reason, and do not start new work on SAML without a clear obligation.",
            "Operationally: certificate expiry calendar with alerts months ahead, rotation with dual-certificate metadata during transition, a test environment per federation, and detailed validation decision logs. Most SAML incidents are outages, not breaches: expired certificate, skewed server clock, or a renamed attribute.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: SAML أم OIDC؟",
            en: "Decision table: SAML or OIDC?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تطبيق ويب أو جوال جديد",
                "OIDC",
                "خفيف وJSON ودعم واسع",
              ],
              cellsEn: [
                "New web or mobile app",
                "OIDC",
                "Light, JSON, wide support",
              ],
            },
            {
              cellsAr: [
                "تطبيق مؤسسي قائم يفرض SAML",
                "SAML",
                "التزام شريك أو منتج",
              ],
              cellsEn: [
                "Existing enterprise app demanding SAML",
                "SAML",
                "Partner or product obligation",
              ],
            },
            {
              cellsAr: [
                "API وخدمات حديثة",
                "OAuth وOIDC",
                "رموز ونطاقات طبيعية",
              ],
              cellsEn: [
                "APIs and modern services",
                "OAuth and OIDC",
                "Natural tokens and scopes",
              ],
            },
            {
              cellsAr: [
                "اتحاد جامعات أو حكومات قائم",
                "SAML غالبًا",
                "بنية ثقة وسمات راسخة",
              ],
              cellsEn: [
                "Established university or government federation",
                "Usually SAML",
                "Entrenched trust and attributes",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قبول تأكيد بلا تحقق توقيع صارم",
          en: "Pitfall: accepting assertions without strict signature checks",
        },
        body: {
          ar: "التفاف التوقيع يخفي مزورًا بجانب حقيقي؛ مكتبة ناضجة وتحقق كامل.",
          en: "Signature wrapping hides a forgery beside a genuine one; mature library, full validation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان تدوير الشهادات",
          en: "Pitfall: forgetting certificate rotation",
        },
        body: {
          ar: "انتهاء صامت يقفل التطبيق؛ تقويم وتنبيه وتدوير مبكر مجرب.",
          en: "Silent expiry locks the app; calendar, alerts, early tested rotation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل شروط الجمهور والزمن",
          en: "Pitfall: ignoring audience and time conditions",
        },
        body: {
          ar: "تأكيد لتطبيق آخر أو قديم يعاد تشغيله عندك؛ افحص كل شرط.",
          en: "Another app's or an old assertion replays at yours; check every condition.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: اتحاد تجريبي",
          en: "Exercise 1: test federation",
        },
        prompt: {
          ar: "في Keycloak محلي أنشئ عميل SAML تجريبيًا وادخل به ووثق التأكيد وسماته.",
          en: "In local Keycloak create a test SAML client, sign in through it, and document the assertion and attributes.",
        },
        requirements: {
          ar: ["بيانات وصفية متبادلة", "دخول ناجح", "سمات موثقة"],
          en: [
            "Metadata exchanged",
            "successful sign-in",
            "attributes documented",
          ],
        },
        hint: {
          ar: "افحص التأكيد في أدوات مطور المتصفح بنموذج POST.",
          en: "Inspect the assertion in browser dev tools POST form.",
        },
        solution: {
          language: "text",
          code: "SAML login ok, NameID sara.lab,\ngroups=[accountants], valid 5 minutes",
          explanation: {
            ar: "رؤية التأكيد الحرفي تزيل غموض SAML.",
            en: "Seeing the literal assertion demystifies SAML.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: خطة تدوير شهادة",
          en: "Exercise 2: certificate rotation plan",
        },
        prompt: {
          ar: "اكتب خطة تدوير شهادة توقيع اتحاد إنتاجي دون توقف.",
          en: "Write a no-downtime signing certificate rotation plan for a production federation.",
        },
        requirements: {
          ar: [
            "شهادة جديدة بجانب قديمة",
            "فترة انتقال",
            "اختبار",
            "إزالة قديمة بموعد",
          ],
          en: [
            "New cert beside old",
            "transition window",
            "testing",
            "dated old removal",
          ],
        },
        hint: {
          ar: "التدوير المفاجئ بيوم الانتهاء وصفة توقف.",
          en: "Sudden rotation on expiry day is an outage recipe.",
        },
        solution: {
          language: "text",
          code: "publish dual-cert metadata, test in staging,\nswitch signing, remove old after window",
          explanation: {
            ar: "التداخل الزمني مفتاح تدوير آمن.",
            en: "Overlap window is the key to safe rotation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "SAML تأكيد XML موقع بين IdP وSP عبر متصفح",
      "بيانات وصفية وشهادات تدار وتدور مبكرًا",
      "تحقق توقيع وجمهور وزمن ومستلم ومعرف أحادي",
      "OIDC للجديد وSAML لالتزام قائم",
      "أكثر حوادثه توقف تشغيلي",
    ],
    takeawaysEn: [
      "SAML is a signed XML assertion between IdP and SP via browser",
      "metadata and certificates managed and rotated early",
      "verify signature, audience, time, recipient, single-use ID",
      "OIDC for new, SAML for existing obligations",
      "most incidents are operational outages",
    ],
    glossary: [
      {
        term: "Assertion",
        termAr: "التأكيد",
        definition: {
          ar: "بيان موقع من مزوّد الهوية عن مستخدم وسماته وشروطه.",
          en: "Signed statement from the IdP about a user, attributes, and conditions.",
        },
      },
      {
        term: "Metadata",
        termAr: "البيانات الوصفية",
        definition: {
          ar: "وصف XML لطرفي الاتحاد وعناوينهما وشهاداتهما.",
          en: "XML description of federation parties, endpoints, and certificates.",
        },
      },
      {
        term: "ACS URL",
        termAr: "عنوان خدمة تأكيد المستهلك",
        definition: {
          ar: "عنوان التطبيق الذي يستلم تأكيد SAML بعد المصادقة.",
          en: "Application address receiving the SAML assertion after authentication.",
        },
      },
      {
        term: "Signature Wrapping",
        termAr: "التفاف التوقيع",
        definition: {
          ar: "إخفاء تأكيد مزور بجانب موقع حقيقي لخداع تحقق ناقص.",
          en: "Hiding a forged assertion beside a genuine signed one to fool weak validation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '<saml:Assertion ID="_a1b2" IssueInstant="2026-12-28T09:00:00Z">\n  <saml:Issuer>https://idp.lab.example</saml:Issuer>\n  <ds:Signature>...signed by IdP certificate...</ds:Signature>\n  <saml:Subject><saml:NameID>sara.lab</saml:NameID></saml:Subject>\n  <saml:Conditions NotOnOrAfter="2026-12-28T09:05:00Z">\n    <saml:AudienceRestriction><saml:Audience>payroll-app</saml:Audience>\n    </saml:AudienceRestriction></saml:Conditions>\n  <saml:Attribute Name="groups"><saml:AttributeValue>accountants\n  </saml:AttributeValue></saml:Attribute>\n</saml:Assertion>',
    quiz: [
      {
        questionAr: "تأكيد SAML يحمل أساسًا:",
        questionEn: "A SAML assertion mainly carries:",
        optionsAr: [
          "هوية وسمات وشروط صلاحية موقعة من IdP",
          "كلمة مرور المستخدم",
          "رمز تحديث",
          "مفتاح خاص",
        ],
        optionsEn: [
          "Identity, attributes, and validity conditions signed by the IdP",
          "User password",
          "refresh token",
          "private key",
        ],
        answer: 0,
        explanationAr: "لا سر مستخدم يعبر للتطبيق.",
        explanationEn: "No user secret crosses to the app.",
      },
      {
        questionAr: "أشهر سبب توقف SAML تشغيليًا:",
        questionEn: "Most common operational SAML outage cause:",
        optionsAr: [
          "نفاد نطاقات",
          "شهادة توقيع منتهية لم تدور",
          "كلمة مرور قصيرة",
          "لون الشعار",
        ],
        optionsEn: [
          "Scope exhaustion",
          "Expired signing certificate never rotated",
          "short password",
          "logo color",
        ],
        answer: 1,
        explanationAr: "التقويم والتنبيه المبكر يمنعانه.",
        explanationEn: "Calendar and early alerts prevent it.",
      },
      {
        questionAr: "فحص جمهور التأكيد يمنع:",
        questionEn: "Checking assertion audience prevents:",
        optionsAr: [
          "انتهاء الشهادة",
          "بطء المتصفح",
          "إعادة تشغيل تأكيد صادر لتطبيق آخر عندك",
          "تغيير المجموعات",
        ],
        optionsEn: [
          "Certificate expiry",
          "browser slowness",
          "Replaying an assertion issued for another app at yours",
          "group changes",
        ],
        answer: 2,
        explanationAr: "التأكيد مقيد بمستلمه المقصود.",
        explanationEn: "Assertions are bound to their intended recipient.",
      },
      {
        questionAr: "لتطبيق جوال جديد تختار غالبًا:",
        questionEn: "For a new mobile app you usually choose:",
        optionsAr: [
          "SAML دائمًا",
          "كلمة مرور مشتركة",
          "SMS فقط",
          "OIDC لخفته ودعمه الواسع",
        ],
        optionsEn: [
          "Always SAML",
          "shared password",
          "SMS only",
          "OIDC for lightness and wide support",
        ],
        answer: 3,
        explanationAr: "SAML لالتزامات مؤسسية قائمة أساسًا.",
        explanationEn: "SAML is mainly for existing enterprise obligations.",
      },
    ],
  },
];
