import type { CourseLesson } from "@/data/course-types";

export const webSecurityUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "web-security-mindset-threat-modeling",
    titleAr:
      "عقلية أمن الويب ونمذجة التهديدات (Threat Modeling): حدود ثقة ومهاجم يفكر بالمدخلات",
    titleEn:
      "Web security mindset and threat modeling: trust boundaries and an attacker who thinks in inputs",
    summaryAr:
      "مرحبًا بك في أمن تطبيقات الويب. تطبيق الويب باب مفتوح للعالم كله: كل حقل وبارامتر وترويسة وملف مرفوع مدخل قد يصمم المهاجم قيمته. نبني هنا عقلية المدافع: رسم حدود الثقة، وتتبع رحلة الطلب من المتصفح إلى قاعدة البيانات، ونمذجة تهديدات عملية بأسئلة STRIDE قبل كتابة سطر واحد، بأخلاقية صارمة: دفاع واختبار مصرح فقط.",
    summaryEn:
      "Welcome to Web Application Security. A web app is a door open to the whole world: every field, parameter, header, and uploaded file is an input whose value an attacker may design. Here we build the defender's mindset: drawing trust boundaries, tracing a request from browser to database, and practical threat modeling with STRIDE questions before writing a line of code, under strict ethics: defense and authorized testing only.",
    duration: "100 دقيقة",
    source: "https://owasp.org/www-project-top-ten/",
    prerequisitesAr: [
      "يفيدك قبل هذا الدرس إلمام بالشبكات وLinux ومدخل الأمن السيبراني، ونفترض HTML وJavaScript وأساسيات HTTP وباك إند بلغة ما.",
      "أخلاقية صارمة: كل تطبيق واختبار في هذا الكورس على تطبيقاتك ومختبرك المعزول أو بنطاق مكتوب مصرح؛ لا استهداف لأي موقع لا تملك إذنًا صريحًا به.",
      "منظور دفاعي: نفهم كيف يفكر المهاجم لنغلق الأبواب ونكتب كودًا آمنًا، لا لاستغلال أنظمة الآخرين.",
    ],
    prerequisitesEn: [
      "Networking, Linux, and cybersecurity foundations help before this lesson; HTML, JavaScript, HTTP basics, and some backend language are assumed.",
      "Strict ethics: every exercise and test in this course targets your own apps, your isolated lab, or a written authorized scope; never target any site without explicit permission.",
      "Defensive lens: we learn how attackers think to close doors and write secure code, not to exploit other people's systems.",
    ],
    objectivesAr: [
      "رسم حدود الثقة في تطبيق ويب وتحديد أين تنتهي سيطرتك وتبدأ مدخلات غير موثوقة.",
      "تتبع رحلة طلب HTTP كاملة: متصفح، TLS، خادم، إطار عمل، قاعدة بيانات، وعودة الرد.",
      "بناء نموذج تهديدات بسيط بأصول ومهاجمين وأسطح هجوم وأسئلة STRIDE.",
      "التمييز بين التحقق في العميل والتحقق على الخادم ولماذا الثاني وحده أمني.",
      "ترتيب المخاطر باحتمال × أثر واختيار أول ضابط دفاعي لكل تهديد.",
    ],
    objectivesEn: [
      "Draw trust boundaries in a web app and mark where your control ends and untrusted input begins.",
      "Trace a full HTTP request journey: browser, TLS, server, framework, database, and the returning response.",
      "Build a simple threat model with assets, attackers, attack surfaces, and STRIDE questions.",
      "Distinguish client-side validation from server-side validation and why only the second is security.",
      "Rank risks by likelihood × impact and pick the first defensive control per threat.",
    ],
    explanationAr: [
      "تطبيق الويب يختلف عن برنامج سطح المكتب في نقطة جوهرية: المهاجم لا يحتاج الوصول لجهازك؛ يكفيه متصفح أو سكربت يرسل طلبات مصممة بعناية إلى خادمك من أي مكان في العالم، آلاف المرات في الدقيقة، دون أن يراك أو تراه. كل ما يصل خادمك — بارامترات الرابط، حقول النماذج، الترويسات، الكوكيز، أسماء الملفات المرفوعة، حتى ترتيب الحقول — يختاره المرسل، وقد لا يكون متصفحًا أصلًا. القاعدة الذهبية الأولى: لا تثق بأي مدخل قادم من العميل، مهما بدا واجهتك تقيده.",
      "حد الثقة (Trust Boundary) هو الخط الذي تعبر عنده البيانات من منطقة لا تسيطر عليها إلى منطقة تسيطر عليها: من المتصفح إلى خادمك، ومن خادمك إلى قاعدة البيانات، ومن خدمتك إلى API خارجي، ومن مستخدم عادي إلى صلاحيات مدير. عند كل عبور اسأل: هل تحققت من الهوية؟ من الصلاحية؟ من شكل البيانات وحجمها؟ أغلب ثغرات الويب الشهيرة — حقن SQL (تحويل مدخل المستخدم إلى أمر قاعدة بيانات) وXSS (زرع سكربت في صفحة يثق بها متصفح الضحية) وكسر التحكم بالوصول — هي حدود ثقة لم يُسأل عندها السؤال الصحيح.",
      "نمذجة التهديدات (Threat Modeling) تحوّل القلق العام إلى قائمة عمل: ما الأصول؟ (حسابات، بيانات شخصية، أموال، سمعة) من المهاجمون المحتملون؟ (بوتات آلية، محتالون، منافسون، مستخدمون فضوليون) ما أسطح الدخول؟ (تسجيل، تسجيل دخول، بحث، رفع، API، لوحة إدارة) ثم لكل سطح أسئلة STRIDE: انتحال هوية، عبث بالبيانات، إنكار فعل، تسريب معلومات، حجب خدمة، تصعيد صلاحيات. نموذج من صفحة واحدة قبل البناء يوفّر إعادة بناء بعد حادث.",
      "التحقق في المتصفح (JavaScript يمنع إرسال نموذج ناقص) تجربة استخدام لا أمن؛ المهاجم يرسل الطلب مباشرة بأداة مثل curl متجاوزًا واجهتك كلها. الأمن الحقيقي على الخادم: مصادقة وتفويض وتحقق من المدخلات وترميز للمخرجات عند كل حد ثقة، بأقل امتياز ممكن لحساب قاعدة البيانات والخدمات. وكل ضابط طبقة في دفاع متعدد: إذا فشلت طبقة، أمسكت التالية بالهجوم أو كشفته في السجلات.",
    ],
    explanationEn: [
      "A web app differs from desktop software in one crucial way: the attacker needs no access to your machine; a browser or script sending carefully crafted requests to your server from anywhere, thousands of times a minute, suffices. Everything reaching your server—URL parameters, form fields, headers, cookies, uploaded filenames, even field order—is chosen by the sender, who may not be a browser at all. Golden rule one: never trust any input from the client, however much your UI seems to constrain it.",
      "A trust boundary is where data crosses from a zone you do not control into one you do: browser to your server, server to database, your service to an external API, ordinary user to admin privileges. At each crossing ask: did I verify identity, authorization, data shape and size? Most famous web flaws—SQL injection, XSS, broken access control—are trust boundaries where the right question was never asked.",
      "Threat modeling turns general anxiety into a work list: what are the assets (accounts, personal data, money, reputation), who are likely attackers (automated bots, fraudsters, competitors, curious users), what are entry surfaces (registration, login, search, upload, API, admin panel)? Then STRIDE questions per surface: spoofing, tampering, repudiation, information disclosure, denial of service, elevation of privilege. A one-page model before building saves rebuilding after an incident.",
      "Browser validation (JavaScript blocking an incomplete form) is user experience, not security; an attacker sends the request directly with a tool like curl, bypassing your whole UI. Real security lives on the server: authentication, authorization, input validation, and output encoding at every trust boundary, with least privilege for database and service accounts. Each control is a layer in defense in depth: if one fails, the next catches the attack or reveals it in logs.",
    ],
    sections: [
        {
          "title": {
            "ar": "من الصفر بلا خلفية 1: ما أمن تطبيقات الويب؟",
            "en": "From zero, no background 1: what is web application security?"
          },
          "paragraphs": {
            "ar": [
              "كيف تُخترق المواقع وكيف تُحمى، داخل مختبرات آمنة مصرحة فقط.",
              "هذا الكورس مصمم لمن يبدأ من الصفر بلا أي خلفية سابقة: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي، وكل خطوة تُنفّذ أمامك قبل الانتقال لما بعدها. إذا شعرت أن مصطلحًا مرّ دون شرح فهذا خلل نصلحه، لا نقص فيك."
            ],
            "en": [
              "This course starts from zero with no prior background: every new term is explained simply at first use, and each step is done in front of you before moving on."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 2: تجهيز أدوات أمن تطبيقات الويب خطوة بخطوة",
            "en": "From zero 2: set up web application security tools step by step"
          },
          "paragraphs": {
            "ar": [
              "متصفح ومحرر يكفيان للبدء، والتجارب على تطبيقات تدريبية مصممة للاختراق التعليمي فقط.",
              "المحرر (Editor) برنامج كتابة الكود وأشهره VS Code من code.visualstudio.com: يلوّن وينبّه ويكمل. الطرفية (Terminal) نافذة كتابة الأوامر النصية. أنشئ مجلدًا خاصًا بتمارين هذا الكورس وافتحه في المحرر من أول يوم."
            ],
            "en": [
              "VS Code is the usual editor; the terminal is where you type commands. Create a folder for this course's exercises and open it in the editor from day one."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 3: أول نجاح عملي في أمن تطبيقات الويب",
            "en": "From zero 3: your first practical success in web application security"
          },
          "paragraphs": {
            "ar": [
              "افتح أدوات مطور المتصفح على موقعك التجريبي ولاحظ الطلبات؛ فهم الطلب أول خطوة لفهم حمايته.",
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
              "الترتيب المنطقي الذي يتبعه هذا الكورس: HTML وHTTP ثم الثغرات الشائعة ثم المصادقة والجلسات ومعالجة الأخطاء الأمنية ثم الاختبار المتقدم. وستجد هياكل البيانات (Data Structures: طرق تنظيم البيانات) ومعالجة الأخطاء (Error Handling: التعامل الآمن مع ما يفشل) في موضعهما الطبيعي قبل الموضوعات المتقدمة، لأن المتقدم يُبنى على الأساسي لا قبله."
            ],
            "en": [
              "The course follows a logical order from basics through data structures and error handling to advanced topics, because advanced builds on basics."
            ]
          }
        },
      {
        title: {
          ar: "رسم تطبيقك: مكونات وحدود ثقة وأسطح دخول",
          en: "Mapping your app: components, trust boundaries, entry surfaces",
        },
        paragraphs: {
          ar: [
            "خذ متجرًا صغيرًا: متصفح، CDN، خادم تطبيق، قاعدة بيانات، بوابة دفع خارجية، خدمة بريد، لوحة إدارة. ارسم الأسهم بينها وعلّم كل سهم يعبر حد ثقة: طلبات الزوار، استعلامات قاعدة البيانات، نداءات بوابة الدفع، رسائل البريد. عند كل سهم اكتب ما الذي يتحقق منه الطرف المستقبل قبل التصرف.",
            "ثم عدّد أسطح الدخول بلا رحمة: كل مسار URL، كل بارامتر، كل رفع ملف، كل webhook، كل حساب خدمة. السطح المنسي — صفحة إدارة قديمة، API اختبار على الإنتاج، نسخة احتياطية قابلة للتنزيل — هو ما يجده المسح الآلي أولًا.",
          ],
          en: [
            "Take a small store: browser, CDN, app server, database, external payment gateway, mail service, admin panel. Draw arrows between them and mark each crossing a trust boundary: visitor requests, database queries, payment calls, emails. On each arrow write what the receiver verifies before acting.",
            "Then enumerate entry surfaces mercilessly: every URL route, parameter, file upload, webhook, service account. The forgotten surface—an old admin page, a test API on production, a downloadable backup—is what automated scanning finds first.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# اجرد مسارات تطبيقك الخاصة وخدمات مستمعة (قراءة فقط)\n# مثال: اسرد مسارات يعرضها إطارك، راجع كلًا لمصادقة\ncurl -sI https://your-own-site.example/ | head -20\nss -tuln | head -20   # what listens on your server, and on which interface?",
          explanation: {
            ar: "جرد أسطح الدخول على تطبيقك أنت يبدأ النموذج.",
            en: "Inventorying entry surfaces on your own app starts the model.",
          },
          expectedOutput: "HTTP/2 200\nLISTEN 0 511 127.0.0.1:3000",
        },
        table: {
          title: {
            ar: "قرار: أين يقع حد الثقة وما التحقق الواجب؟",
            en: "Decision: where is the trust boundary and what must be verified?",
          },
          headers: {
            ar: ["العبور", "الخطر النمطي", "التحقق الواجب"],
            en: ["Crossing", "Typical risk", "Required verification"],
          },
          rows: [
            {
              cellsAr: [
                "متصفح ← خادم",
                "مدخلات مصممة وحقن",
                "مصادقة وتفويض وتحقق خادم من كل مدخل",
              ],
              cellsEn: [
                "Browser → server",
                "Crafted input and injection",
                "Auth, authorization, server validation of every input",
              ],
            },
            {
              cellsAr: [
                "خادم ← قاعدة بيانات",
                "حقن SQL وتسريب جماعي",
                "استعلامات مُعامَلة وحساب أقل امتياز",
              ],
              cellsEn: [
                "Server → database",
                "SQL injection, mass leak",
                "Parameterized queries, least-privilege account",
              ],
            },
            {
              cellsAr: [
                "خادم ← API خارجي",
                "SSRF وردود خبيثة",
                "قائمة سماح للوجهات وتحقق من الرد",
              ],
              cellsEn: [
                "Server → external API",
                "SSRF, malicious responses",
                "Destination allowlist, response validation",
              ],
            },
            {
              cellsAr: [
                "مستخدم ← صلاحيات مدير",
                "تصعيد وكسر وصول",
                "تفويض لكل عملية وكائن على الخادم",
              ],
              cellsEn: [
                "User → admin rights",
                "Escalation, broken access",
                "Per-operation and per-object server authorization",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: النموذج وثيقة حية لا رسمًا لمرة واحدة",
            en: "Note: the model is a living document, not a one-time drawing",
          },
          body: {
            ar: "كل ميزة جديدة سطح جديد؛ حدّث النموذج مع كل إطلاق وإلا صار تاريخًا لا خريطة.",
            en: "Every new feature is a new surface; update the model each release or it becomes history, not a map.",
          },
        },
      },
      {
        title: {
          ar: "أسئلة STRIDE على ميزة واحدة: إعادة تعيين كلمة المرور",
          en: "STRIDE questions on one feature: password reset",
        },
        paragraphs: {
          ar: [
            "إعادة التعيين ميزة صغيرة بسطح كبير: انتحال (طلب إعادة لحساب غيرك)، عبث (تعديل رمز الاستعادة)، إنكار (من طلب ومتى؟)، تسريب (هل يكشف الرد وجود الحساب؟)، حجب (إغراق بريد الضحية)، تصعيد (رمز لا ينتهي يفتح حساب مدير). كل سؤال يولّد ضابطًا: رمز عشوائي طويل قصير العمر أحادي الاستخدام، رد موحد لا يكشف وجود الحساب، حد معدل، تسجيل كل طلب.",
            "لاحظ أن الأسئلة لا تتطلب أدوات هجوم؛ تتطلب خيالًا دفاعيًا منظمًا. هذا جوهر الكورس كله: لكل ميزة اسأل ماذا لو أساء مستخدم شرعي الشكل استخدامها؟",
          ],
          en: [
            "Password reset is a small feature with a large surface: spoofing (requesting reset for another's account), tampering (modifying the token), repudiation (who requested, when), disclosure (does the response reveal the account exists), denial (flooding the victim's inbox), elevation (a never-expiring token opening an admin account). Each question yields a control: long random short-lived single-use token, uniform response hiding account existence, rate limiting, logging every request.",
            "Notice the questions need no attack tools; they need organized defensive imagination. That is this whole course: for every feature ask what if a legitimate-looking user misuses it?",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# رسم نموذج تهديد: قيّم تهديدات لميزة واحدة\nthreats = [\n    ("reset token never expires", 3, 5),\n    ("response reveals account exists", 4, 3),\n    ("no rate limit on reset requests", 4, 2),\n]\nfor name, likelihood, impact in sorted(threats, key=lambda t: -(t[1]*t[2])):\n    print(f"{name:38s} risk={likelihood*impact}")',
          explanation: {
            ar: "ترتيب التهديدات يقرر أي ضابط يُبنى أولًا.",
            en: "Ranking threats decides which control is built first.",
          },
          expectedOutput: `reset token never expires              risk=15
response reveals account exists        risk=12
no rate limit on reset requests        risk=8`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابدأ بالميزات التي تمس الهوية والمال",
            en: "Tip: start with features touching identity and money",
          },
          body: {
            ar: "تسجيل الدخول وإعادة التعيين والدفع وتغيير البريد أعلى قيمة للمهاجم؛ نمذجها أولًا وبعمق.",
            en: "Login, reset, payment, and email change are highest value to attackers; model them first and deepest.",
          },
        },
      },
      {
        title: {
          ar: "من النموذج إلى ضوابط: دفاع بطبقات لكل تهديد",
          en: "From model to controls: layered defense per threat",
        },
        paragraphs: {
          ar: [
            "لكل تهديد عالي الخطر ضابطان على الأقل من نوعين مختلفين: وقائي يمنع (تحقق خادم، أقل امتياز) وكاشف ينبه (سجل وتدقيق وتنبيه). حقن SQL مثلًا يمنعه الاستعلام المُعامَل، ويحصره حساب قاعدة بيانات محدود، ويكشفه تسجيل الأخطاء والاستعلامات الشاذة. طبقة واحدة مهما قويت قد تُنسى في مسار واحد من مئة.",
            "وثّق القرارات والافتراضات: ماذا حمينا، وماذا قبلنا من خطر متبقٍّ، ومن يراجع متى. النموذج الموثق يجعل مراجعة الأمان لاحقًا ممكنة ويمنع إعادة اختراع القرارات مع كل مطور جديد.",
          ],
          en: [
            "For each high-risk threat, at least two controls of different kinds: preventive that blocks (server validation, least privilege) and detective that alerts (logging, audit, alerting). SQL injection, for instance, is prevented by parameterized queries, contained by a limited database account, and revealed by error and anomaly logging. One layer, however strong, may be forgotten on one path out of a hundred.",
            "Document decisions and assumptions: what we protected, what residual risk we accepted, who reviews when. A documented model makes later security review possible and stops reinventing decisions with every new developer.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# قائمة ضوابط مولّدة من نموذج تهديد\ncontrols = {\n    "injection": ["parameterized queries", "least-privilege DB user", "error logging"],\n    "account takeover": ["MFA", "rate limiting", "login alerts"],\n    "data leak": ["authorization per object", "encryption at rest", "audit log"],\n}\nfor threat, layers in controls.items():\n    print(threat, "->", " + ".join(layers))',
          explanation: {
            ar: "كل تهديد يقابله ضابط وقائي وحاصر وكاشف.",
            en: "Each threat maps to preventive, containing, and detective controls.",
          },
          expectedOutput:
            `injection -> parameterized queries + least-privilege DB user + error logging
account takeover -> MFA + rate limiting + login alerts
data leak -> authorization per object + encryption at rest + audit log`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: «واجهتنا لا تسمح بذلك» ليست ضابطًا",
            en: "Warning: 'our UI does not allow that' is not a control",
          },
          body: {
            ar: "المهاجم لا يستخدم واجهتك؛ كل قيد لا يفرضه الخادم غير موجود أمنيًا.",
            en: "The attacker does not use your UI; any constraint the server does not enforce does not exist, security-wise.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الثقة بتحقق المتصفح",
          en: "Mistake: trusting browser validation",
        },
        body: {
          ar: "حد أقصى لطول الحقل في HTML لا يمنع طلبًا مباشرًا بطول عشرة آلاف حرف؛ الخادم يتحقق دائمًا.",
          en: "A maxlength in HTML does not stop a direct request ten thousand characters long; the server always validates.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نمذجة التهديدات بعد الإطلاق فقط",
          en: "Mistake: threat modeling only after launch",
        },
        body: {
          ar: "اكتشاف أن التصميم نفسه يسرّب البيانات بعد البناء يعني إعادة بناء؛ ساعة نمذجة قبل الكود أرخص.",
          en: "Discovering the design itself leaks data after building means rebuilding; an hour of modeling before code is cheaper.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: إخفاء المسارات كحماية",
          en: "Mistake: hiding routes as protection",
        },
        body: {
          ar: "مسار إدارة غير مرتبط في القائمة يجده المسح الآلي؛ الحماية مصادقة وتفويض لا غموض.",
          en: "An unlinked admin route is found by automated scanning; protection is auth and authorization, not obscurity.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نموذج تهديدات لتطبيق ملاحظات",
          en: "Exercise: threat model for a notes app",
        },
        prompt: {
          ar: "تطبيق ملاحظات فيه تسجيل ودخول وإنشاء ملاحظات ومشاركة برابط وبحث. ارسم حدود الثقة وعدّد خمسة تهديدات STRIDE مع ضابط لكل منها.",
          en: "A notes app has registration, login, note creation, link sharing, and search. Draw trust boundaries and list five STRIDE threats with a control each.",
        },
        requirements: {
          ar: [
            "خمسة تهديدات مصنفة STRIDE على الأقل.",
            "ضابط وقائي وضابط كاشف لأعلى تهديدين.",
          ],
          en: [
            "At least five STRIDE-classified threats.",
            "Preventive and detective controls for the top two threats.",
          ],
        },
        hint: {
          ar: "رابط المشاركة حد ثقة بحد ذاته: من يملكه ماذا يرى ومتى ينتهي؟",
          en: "The sharing link is itself a trust boundary: who holds it, what do they see, when does it expire?",
        },
        solution: {
          language: "bash",
          code: "cat > threat-model.txt <<'EOF'\nAssets: accounts, private notes\nBoundaries: browser->server, server->DB, share-link->anonymous\nThreats: IDOR on note id (authz per object), XSS in note body\n         (encode output + CSP), brute-force login (rate limit + MFA),\n         share link never expires (expiry + revoke), search injection\n         (parameterized queries)\nDetective: audit log on share/view/export, login alerts\nEOF\ncat threat-model.txt",
          explanation: {
            ar: "نموذج من صفحة يحول الميزات إلى ضوابط قابلة للبناء والاختبار.",
            en: "A one-page model turns features into buildable, testable controls.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تتبع طلب مشبوه الشكل دفاعيًا",
          en: "Exercise: trace a suspicious-shaped request defensively",
        },
        prompt: {
          ar: "طلب POST إلى /profile يحمل حقلًا إضافيًا role=admin لم ترسله واجهتك قط. اشرح أين يجب أن يُرفض ولماذا، وما الذي تسجله.",
          en: "A POST to /profile carries an extra role=admin field your UI never sends. Explain where it must be rejected and why, and what you log.",
        },
        requirements: {
          ar: [
            "تحديد حد الثقة والضابط الخادمي الرافض.",
            "سجل تدقيق دون تسريب بيانات حساسة.",
          ],
          en: [
            "Name the trust boundary and the rejecting server control.",
            "An audit log entry without leaking sensitive data.",
          ],
        },
        hint: {
          ar: "هذه عائلة «التعيين الجماعي» Mass Assignment؛ الخادم يقبل قائمة حقول مسموحة فقط.",
          en: "This is the mass-assignment family; the server accepts an allowlist of fields only.",
        },
        solution: {
          language: "python",
          code: 'ALLOWED = {"display_name", "bio"}  # قائمة سماح جانب خادم\nincoming = {"display_name": "Sara", "role": "admin"}\nclean = {k: v for k, v in incoming.items() if k in ALLOWED}\nrejected = set(incoming) - ALLOWED\nprint("accepted:", clean)\nprint("audit: rejected fields", rejected)  # log the attempt, not secrets',
          explanation: {
            ar: "قائمة السماح على الخادم تجعل الحقول الزائدة بلا أثر ومسجلة.",
            en: "A server allowlist makes extra fields inert and logged.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كل مدخل من العميل غير موثوق حتى يتحقق الخادم منه.",
      "حدود الثقة هي أماكن الأسئلة الأمنية: هوية وصلاحية وشكل بيانات.",
      "نموذج تهديدات بصفحة واحدة قبل البناء يوفّر إعادة بناء بعده.",
      "تحقق المتصفح تجربة استخدام؛ أمن الخادم هو الأمن.",
      "لكل تهديد طبقتان: وقائية تمنع وكاشفة تنبه.",
    ],
    takeawaysEn: [
      "Every client input is untrusted until the server verifies it.",
      "Trust boundaries are where security questions live: identity, authorization, data shape.",
      "A one-page threat model before building saves rebuilding after.",
      "Browser validation is UX; server security is security.",
      "Every threat gets two layers: preventive and detective.",
    ],
    glossary: [
      {
        term: "حد الثقة (Trust boundary)",
        definition: {
          ar: "حد ثقة تعبر عنده البيانات بين مناطق سيطرة مختلفة.",
          en: "Where data crosses between zones of different control.",
        },
      },
      {
        term: "نمذجة التهديدات (Threat modeling)",
        definition: {
          ar: "نمذجة تهديدات: أصول ومهاجمون وأسطح وضوابط.",
          en: "Assets, attackers, surfaces, and controls, modeled upfront.",
        },
      },
      {
        term: "تصنيف التهديدات (STRIDE)",
        definition: {
          ar: "تصنيف تهديدات: انتحال وعبث وإنكار وتسريب وحجب وتصعيد.",
          en: "Spoofing, tampering, repudiation, disclosure, DoS, elevation.",
        },
      },
      {
        term: "سطح الهجوم (Attack surface)",
        definition: {
          ar: "سطح هجوم: كل نقاط الدخول القابلة للوصول.",
          en: "All reachable entry points of a system.",
        },
      },
      {
        term: "الدفاع بطبقات (Defense in depth)",
        definition: {
          ar: "دفاع بطبقات متعددة متكاملة.",
          en: "Multiple complementary protective layers.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# ترتيب خطر نموذج تهديد لتطبيق ويب صغير\nthreats=[("broken access control",4,5),("stored XSS",3,4),("no rate limit",4,2)]\nfor n,l,i in sorted(threats,key=lambda t:-(t[1]*t[2])):\n    print(f"{n:24s} risk={l*i}")',
    quiz: [
      {
        questionAr:
          "نموذج تسجيل يمنع في JavaScript إدخال بريد غير صالح، لكن الخادم يقبل أي شيء. الحكم الأمني؟",
        questionEn:
          "A registration form blocks invalid email in JavaScript, but the server accepts anything. Security verdict?",
        optionsAr: [
          "غير آمن: المهاجم يرسل مباشرة متجاوزًا الواجهة",
          "آمن لأن الواجهة تتحقق",
          "آمن إذا كان الموقع HTTPS",
          "غير آمن فقط على الهاتف",
        ],
        optionsEn: [
          "Unsafe: the attacker sends directly, bypassing the UI",
          "Safe because the UI validates",
          "Safe if the site uses HTTPS",
          "Unsafe only on mobile",
        ],
        answer: 0,
        explanationAr: "تحقق العميل تجربة استخدام؛ الخادم وحده يفرض القواعد.",
        explanationEn:
          "Client validation is UX; only the server enforces rules.",
      },
      {
        questionAr: "أي مما يلي حد ثقة في تطبيق متجر؟",
        questionEn: "Which of these is a trust boundary in a store app?",
        optionsAr: [
          "لون زر الشراء",
          "انتقال بيانات البطاقة من خادمك إلى بوابة الدفع",
          "حجم شعار المتجر",
          "ترتيب المنتجات في الصفحة",
        ],
        optionsEn: [
          "Buy button color",
          "Card data moving from your server to the payment gateway",
          "Store logo size",
          "Product order on the page",
        ],
        answer: 1,
        explanationAr: "عبور البيانات لمنطقة سيطرة أخرى يستوجب تحققًا وحماية.",
        explanationEn:
          "Data crossing to another control zone demands verification and protection.",
      },
      {
        questionAr: "ميزة مشاركة برابط عام لا ينتهي أبدًا. أخطر تهديد STRIDE؟",
        questionEn:
          "A public sharing link that never expires. Most dangerous STRIDE threat?",
        optionsAr: [
          "حجب الخدمة",
          "الإنكار",
          "تسريب المعلومات لمن يصل الرابط",
          "العبث بالتصميم",
        ],
        optionsEn: [
          "Denial of service",
          "Repudiation",
          "Information disclosure to whoever gets the link",
          "Design tampering",
        ],
        answer: 2,
        explanationAr: "رابط دائم قابل للتسريب والتمرير؛ يحتاج انتهاءً وإلغاءً.",
        explanationEn:
          "A permanent link can leak and be forwarded; it needs expiry and revocation.",
      },
      {
        questionAr: "قبل بناء ميزة دفع جديدة، الخطوة الأعلى قيمة أمنيًا؟",
        questionEn:
          "Before building a new payment feature, the highest-value security step?",
        optionsAr: [
          "اختيار لون صفحة الدفع",
          "إخفاء مسار الدفع عن القائمة",
          "زيادة حجم الشعار",
          "نموذج تهديدات بصفحة: أصول وحدود ثقة وضوابط",
        ],
        optionsEn: [
          "Choosing the payment page color",
          "Hiding the payment route from the menu",
          "Enlarging the logo",
          "A one-page threat model: assets, boundaries, controls",
        ],
        answer: 3,
        explanationAr:
          "النمذجة المبكرة تكشف عيوب التصميم قبل أن تصبح كودًا مكلفًا.",
        explanationEn:
          "Early modeling exposes design flaws before they become costly code.",
      },
    ],
  },
  {
    slug: "owasp-top-10-map",
    titleAr:
      "خريطة OWASP Top 10 (OWASP Top 10 Map): أخطر عشر عائلات ثغرات وكيف تقرؤها كمدافع",
    titleEn:
      "The OWASP Top 10 map: the ten riskiest flaw families and how defenders read them",
    summaryAr:
      "قائمة OWASP Top 10 هي الخريطة الأشهر لمخاطر تطبيقات الويب: تحكم وصول مكسور، فشل تشفير، حقن، تصميم غير آمن، إعداد خاطئ، مكونات ضعيفة، فشل مصادقة، فشل سلامة، ضعف تسجيل ومراقبة، وSSRF. نتعلم قراءتها كقائمة فحص دفاعية لا كترتيب مقدس، ونربط كل عائلة بدرسها في هذا الكورس وبضابطها الأول، مع التمييز بين القائمة ومرجع ASVS الأعمق للمتطلبات.",
    summaryEn:
      "The OWASP Top 10 is the best-known map of web application risks: broken access control, cryptographic failures, injection, insecure design, misconfiguration, vulnerable components, authentication failures, integrity failures, logging and monitoring failures, and SSRF. We learn to read it as a defensive checklist, not a sacred ranking, tying each family to its lesson in this course and its first control, and distinguishing the list from the deeper ASVS requirements reference.",
    duration: "95 دقيقة",
    source: "https://owasp.org/www-project-top-ten/",
    prerequisitesAr: [
      "الدرس السابق: حدود الثقة ونمذجة التهديدات.",
      "OWASP منظمة مفتوحة تنشر أبحاثًا وأدوات دفاعية مجانية؛ القائمة تحدّث دوريًا من بيانات ثغرات حقيقية واستطلاعات.",
      "سنمر على العائلات العشر بعمق خريطة، ثم يغوص كل درس لاحق في عائلته بضوابط كاملة.",
    ],
    prerequisitesEn: [
      "Previous lesson: trust boundaries and threat modeling.",
      "OWASP is an open foundation publishing free defensive research and tools; the list updates periodically from real vulnerability data and surveys.",
      "We survey the ten families at map depth; later lessons dive into each with full controls.",
    ],
    objectivesAr: [
      "تسمية عائلات OWASP Top 10 العشر وشرح خطر كل منها بمثال واقعي النمط.",
      "ربط كل عائلة بضابطها الدفاعي الأول وبموضعها في هذا الكورس.",
      "التمييز بين Top 10 كخريطة وعي وASVS كمتطلبات تحقق مفصلة.",
      "تقييم تطبيق صغير بقائمة فحص سريعة مستندة للعائلات العشر.",
      "تجنب فخ «اجتزنا القائمة إذن نحن آمنون» بفهم حدودها.",
    ],
    objectivesEn: [
      "Name the ten OWASP Top 10 families and explain each risk with a realistic pattern.",
      "Map each family to its first defensive control and its place in this course.",
      "Distinguish the Top 10 as an awareness map from ASVS as detailed verification requirements.",
      "Assess a small app with a quick checklist based on the ten families.",
      "Avoid the 'we passed the list so we are safe' trap by understanding its limits.",
    ],
    explanationAr: [
      "العائلات العشر بترتيبها الحالي: (1) تحكم وصول مكسور — مستخدم يصل لبيانات أو وظائف غيره بتغيير معرف أو تخمين مسار إدارة. (2) فشل تشفير — بيانات حساسة مكشوفة بنقل أو تخزين غير محمي أو تشفير ضعيف. (3) حقن — مدخل يتحول لأمر في SQL أو نظام أو متصفح (XSS ضمنها تاريخيًا وعمليًا). (4) تصميم غير آمن — عيب في منطق الميزة نفسه لا في تنفيذها، كاستعادة حساب بأسئلة سهلة التخمين.",
      "(5) إعداد أمني خاطئ — صفحات خطأ مفصلة، حسابات افتراضية، تخزين سحابي عام، ترويسات غائبة. (6) مكونات ضعيفة وقديمة — مكتبة بثغرة معروفة لم تُحدّث. (7) فشل مصادقة — كلمات ضعيفة، لا حد لمحاولات الدخول، جلسات لا تنتهي. (8) فشل سلامة البرمجيات والبيانات — تحديثات وحزم وخطوط بناء بلا تحقق توقيع. (9) فشل تسجيل ومراقبة — اختراق يمر شهورًا دون أن يراه أحد. (10) تزوير الطلب من جهة الخادم (SSRF) — خادمك يُخدع ليطلب عناوين داخلية نيابة عن المهاجم.",
      "كيف تقرأ القائمة كمدافع؟ ليست ترتيبًا ملزمًا لكل تطبيق: متجر دفع يخاف الحقن وكسر الوصول أولًا، ومنصة محتوى تخاف XSS والرفع الخبيث، وواجهة API داخلية تخاف SSRF وكسر تفويض الكائنات. القائمة خريطة وعي تبدأ بها نموذج تهديداتك وقائمة فحصك، ثم يحدد سياق تطبيقك الأولويات الحقيقية. ومن يريد متطلبات قابلة للتحقق بندًا بندًا يذهب إلى OWASP ASVS بمستوياته الثلاثة.",
      "فخان شائعان: الأول اعتبار القائمة شهادة أمان — تطبيق يجتاز العشر قد يسقط بمنطق أعمال معيب أو ثغرة جديدة لم تدخل القائمة بعد. الثاني معالجة الأعراض بأداة فحص فقط دون إصلاح جذري في الكود والتصميم والعملية. الاستخدام الصحيح: خريطة لتدريب الفريق، وهيكل لقائمة فحص الإطلاق، ولغة مشتركة مع الإدارة والمختبرين، تليها ضوابط حقيقية في كل درس قادم من هذا الكورس.",
    ],
    explanationEn: [
      "The ten families in current order: (1) Broken access control—a user reaches others' data or functions by changing an ID or guessing an admin route. (2) Cryptographic failures—sensitive data exposed in transit or storage, or weak cryptography. (3) Injection—input becomes a command in SQL, the OS, or the browser (XSS lives here in spirit). (4) Insecure design—a flaw in the feature's logic itself, not its implementation, like account recovery via guessable questions.",
      "(5) Security misconfiguration—verbose errors, default accounts, public cloud storage, missing headers. (6) Vulnerable and outdated components—a library with a known flaw left unpatched. (7) Authentication failures—weak passwords, no login throttling, sessions that never end. (8) Software and data integrity failures—updates, packages, and build pipelines without signature verification. (9) Logging and monitoring failures—a breach passing months unseen. (10) SSRF—your server tricked into requesting internal addresses for the attacker.",
      "How do you read the list as a defender? It is not a binding order for every app: a payment store fears injection and broken access first, a content platform fears XSS and malicious upload, an internal API fears SSRF and broken object authorization. The list is an awareness map to start your threat model and checklist; your app's context sets real priorities. For verifiable requirement-by-requirement detail, go to OWASP ASVS and its three levels.",
      "Two common traps: treating the list as a security certificate—an app passing all ten can still fall to flawed business logic or a new flaw not yet listed; and treating symptoms with a scanner only, without root fixes in code, design, and process. Correct use: a map for team training, a structure for the release checklist, and a shared language with management and testers, followed by real controls in every coming lesson.",
    ],
    sections: [
      {
        title: {
          ar: "جولة سريعة: كل عائلة بمثال وضابط أول",
          en: "Fast tour: each family with an example and first control",
        },
        paragraphs: {
          ar: [
            "تحكم وصول مكسور: تغيير /invoice/100 إلى /invoice/101 يعرض فاتورة غيرك؛ الضابط تفويض كائن على الخادم. حقن: بحث يبني SQL بدمج النص؛ الضابط استعلام مُعامَل. إعداد خاطئ: لوحة إدارة بكلمة افتراضية؛ الضابط تغيير الافتراضيات وتقوية الإعداد. مكونات ضعيفة: مكتبة قديمة بثغرة منشورة؛ الضابط جرد وتحديث مستمر.",
            "فشل مصادقة: دخول بلا حد محاولات يسمح بحشو كلمات مسربة؛ الضابط حد معدل وMFA. SSRF: ميزة «اجلب رابطًا» تصل لخدمة داخلية؛ الضابط قائمة سماح وجهات. تسجيل غائب: لا سجل لمن غيّر الصلاحيات؛ الضابط سجل تدقيق وتنبيهات. كل مثال درس كامل قادم.",
            "العائلات الثلاث التي تُنسى غالبًا: فشل التشفير (A02) كحفظ كلمات المرور بنص صريح أو نقل بيانات حساسة بلا TLS؛ والضابط تجزئة قوية بكلمات مرور وTLS في كل مكان. التصميم غير الآمن (A04) كغياب حد معدل على استرداد كلمة المرور منذ التصميم لا كخطأ برمجي؛ والضابط نمذجة تهديدات وحالات إساءة قبل البناء. فشل سلامة البرمجيات والبيانات (A08) كتحديث يصل دون توقيع أو فك تسلسل بيانات غير موثوقة؛ والضابط توقيع التحديثات والتحقق من سلامة التبعيات. الجدول التالي يعرض العائلات العشر كلها بأسمائها الإنجليزية الرسمية وضابطها الأول ودرس تعميقها.",
          ],
          en: [
            "Broken access: changing /invoice/100 to /invoice/101 shows another's invoice; control is server-side object authorization. Injection: search building SQL by string concatenation; control is parameterized queries. Misconfiguration: admin panel with default password; control is changing defaults and hardening config. Vulnerable components: old library with a published flaw; control is inventory and continuous updating.",
            "Auth failure: login without throttling allows credential stuffing; control is rate limiting and MFA. SSRF: a 'fetch this URL' feature reaching an internal service; control is a destination allowlist. Missing logging: no record of who changed permissions; control is audit log and alerts. Each example is a full coming lesson.",
            "The three families most often forgotten: cryptographic failures (A02), such as storing passwords in plain text or moving sensitive data without TLS; the control is strong password hashing and TLS everywhere. Insecure design (A04), such as no rate limit on password recovery by design rather than by coding error; the control is threat modeling and abuse cases before building. Software and data integrity failures (A08), such as an unsigned update or deserializing untrusted data; the control is signed updates and verified dependency integrity. The table below shows all ten families with their official English names, first control, and deepening lesson.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# OWASP Top 10 كهيكل قائمة إصدار: عائلة ودليل لكل سطر\nchecklist = [\n    ("A01 Broken Access Control", "object-level authz tests pass"),\n    ("A02 Cryptographic Failures", "argon2 hashes + TLS everywhere"),\n    ("A03 Injection", "parameterized queries + output encoding"),\n    ("A04 Insecure Design", "threat model + abuse cases reviewed"),\n    ("A05 Security Misconfiguration", "headers set, no defaults, quiet errors"),\n    ("A06 Vulnerable Components", "inventory + updates within SLA"),\n    ("A07 Auth Failures", "rate limit + MFA + session expiry"),\n    ("A08 Integrity Failures", "signed updates + verified dependencies"),\n    ("A09 Logging Failures", "audit log + alerts tested"),\n    ("A10 SSRF", "outbound allowlist enforced"),\n]\nfor item, evidence in checklist:\n    print(f"[ ] {item:32s} evidence: {evidence}")',
          explanation: {
            ar: "قائمة فحص بأدلة لا بانطباعات.",
            en: "A checklist with evidence, not impressions.",
          },
          expectedOutput:
            `[ ] A01 Broken Access Control        evidence: object-level authz tests pass
[ ] A02 Cryptographic Failures       evidence: argon2 hashes + TLS everywhere
[ ] A03 Injection                    evidence: parameterized queries + output encoding
[ ] A04 Insecure Design              evidence: threat model + abuse cases reviewed
[ ] A05 Security Misconfiguration    evidence: headers set, no defaults, quiet errors
[ ] A06 Vulnerable Components        evidence: inventory + updates within SLA
[ ] A07 Auth Failures                evidence: rate limit + MFA + session expiry
[ ] A08 Integrity Failures           evidence: signed updates + verified dependencies
[ ] A09 Logging Failures             evidence: audit log + alerts tested
[ ] A10 SSRF                         evidence: outbound allowlist enforced`,
        },
        table: {
          title: {
            ar: "قرار: عائلة الخطر وضابطها الأول ودرسها",
            en: "Decision: risk family, first control, and its lesson",
          },
          headers: {
            ar: ["العائلة", "الضابط الأول", "أين تعمقها"],
            en: ["Family", "First control", "Where you deepen it"],
          },
          rows: [
            {
              cellsAr: ["A01 تحكم وصول مكسور", "تفويض كائن وعملية على الخادم", "درس التفويض وIDOR"],
              cellsEn: ["A01 Broken Access Control", "Server-side object and function authorization", "Authorization & IDOR lesson"],
            },
            {
              cellsAr: ["A02 فشل التشفير", "تجزئة قوية وTLS وحماية مفاتيح", "درس الأسرار والتشفير"],
              cellsEn: ["A02 Cryptographic Failures", "Strong hashing, TLS, key protection", "Secrets & cryptography lesson"],
            },
            {
              cellsAr: ["A03 حقن", "استعلام مُعامَل وترميز مخرجات سياقي", "درسا SQLi وXSS"],
              cellsEn: ["A03 Injection", "Parameterized queries, contextual output encoding", "SQLi and XSS lessons"],
            },
            {
              cellsAr: ["A04 تصميم غير آمن", "نمذجة تهديدات وحالات إساءة وحدود معدل", "درس التصميم الآمن ومنطق الأعمال"],
              cellsEn: ["A04 Insecure Design", "Threat modeling, abuse cases, rate limits", "Secure design & business logic lesson"],
            },
            {
              cellsAr: ["A05 إعداد خاطئ", "ترويسات أمان ولا افتراضيات ولا أخطاء مفصلة", "درس الترويسات وCSP وTLS"],
              cellsEn: ["A05 Security Misconfiguration", "Security headers, no defaults, quiet errors", "Headers, CSP & TLS lesson"],
            },
            {
              cellsAr: ["A06 مكونات ضعيفة قديمة", "جرد تبعيات وتحديث ضمن مهلة", "درس التبعيات وسلسلة الإمداد"],
              cellsEn: ["A06 Vulnerable and Outdated Components", "Dependency inventory, updates within an SLA", "Dependencies & supply chain lesson"],
            },
            {
              cellsAr: ["A07 فشل مصادقة", "حد معدل وMFA وجلسات آمنة", "درسا المصادقة والجلسات"],
              cellsEn: ["A07 Identification and Authentication Failures", "Rate limiting, MFA, secure sessions", "Authentication and sessions lessons"],
            },
            {
              cellsAr: ["A08 فشل سلامة البرمجيات والبيانات", "تحديثات موقعة وتكامل موثّق", "درس سلسلة الإمداد والإعدادات"],
              cellsEn: ["A08 Software and Data Integrity Failures", "Signed updates, verified integrity", "Supply chain & configuration lesson"],
            },
            {
              cellsAr: ["A09 فشل التسجيل والمراقبة", "سجل تدقيق وتنبيهات مختبرة", "درس التسجيل والاستجابة"],
              cellsEn: ["A09 Security Logging and Monitoring Failures", "Audit log and tested alerts", "Logging & incident response lesson"],
            },
            {
              cellsAr: ["A10 تزوير طلبات من جهة الخادم SSRF", "قائمة سماح وجهات وعزل شبكي", "درس SSRF"],
              cellsEn: ["A10 Server-Side Request Forgery (SSRF)", "Destination allowlist and network isolation", "SSRF lesson"],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الترتيب يعكس بيانات عالمية لا أولويات تطبيقك",
            en: "Note: the ranking reflects global data, not your app's priorities",
          },
          body: {
            ar: "رتّب جهدك بنموذج تهديداتك؛ القائمة تمنع نسيان عائلة كاملة لا تفرض ترتيبك.",
            en: "Order effort by your threat model; the list prevents forgetting a whole family, it does not dictate your order.",
          },
        },
      },
      {
        title: {
          ar: "من الخريطة إلى ASVS وCheat Sheets",
          en: "From the map to ASVS and the Cheat Sheets",
        },
        paragraphs: {
          ar: [
            "OWASP تنشر ما هو أعمق من القائمة: ASVS معيار تحقق بمتطلبات مفصلة للمصادقة والجلسات والتحكم بالوصول والتحقق والتشفير والتسجيل، بمستويات تناسب حساسية التطبيق. وCheat Sheets أدلة عملية قصيرة لكل موضوع: منع XSS، منع CSRF، إدارة الجلسات، رفع الملفات. سير العمل المهني: Top 10 للوعي، Cheat Sheet للتنفيذ، ASVS للتحقق والتدقيق.",
            "في هذا الكورس نتبع الروح نفسها: كل درس يأخذ عائلة أو ضابطًا من الفكرة إلى كود دفاعي وتمرين واختبار، حتى تستطيع في الختام تدقيق تطبيق كامل بقائمة مستندة إلى ASVS.",
          ],
          en: [
            "OWASP publishes deeper material than the list: ASVS, a verification standard with detailed requirements for authentication, sessions, access control, validation, cryptography, and logging, at levels matching app sensitivity. And Cheat Sheets, short practical guides per topic: XSS prevention, CSRF prevention, session management, file upload. Professional workflow: Top 10 for awareness, Cheat Sheet for implementation, ASVS for verification and audit.",
            "This course follows the same spirit: each lesson takes a family or control from idea to defensive code, exercise, and quiz, until in the capstone you audit a whole app with an ASVS-based checklist.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# مراجع دفاعية لوضع إشارة (تعلم قراءة فقط)\ncat <<'EOF'\nTop 10        -> awareness map: owasp.org/www-project-top-ten\nCheat Sheets  -> implementation: cheatsheetseries.owasp.org\nASVS          -> verification requirements by level\nEOF",
          explanation: {
            ar: "ثلاث طبقات مرجعية: وعي وتنفيذ وتحقق.",
            en: "Three reference layers: awareness, implementation, verification.",
          },
          expectedOutput: "ASVS          -> verification requirements by level",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: علّق القائمة عند مراجعة كل ميزة",
            en: "Tip: pin the list at every feature review",
          },
          body: {
            ar: "سؤال واحد لكل عائلة عند تصميم الميزة يكشف أغلب العيوب وهي رخيصة الإصلاح.",
            en: "One question per family at feature design reveals most flaws while they are cheap to fix.",
          },
        },
      },
      {
        title: {
          ar: "تقييم سريع لتطبيق قائم بعشر أسئلة",
          en: "Quick assessment of an existing app with ten questions",
        },
        paragraphs: {
          ar: [
            "اسأل عن تطبيقك: هل يتحقق الخادم من ملكية كل كائن؟ هل البيانات الحساسة مشفرة نقلًا وتخزينًا؟ هل كل استعلام مُعامَل وكل مخرج مرمّز؟ هل منطق الاستعادة والدفع مصمم ضد الإساءة؟ هل الإعدادات الافتراضية غُيّرت والترويسات موجودة؟ هل المكونات مجرودة ومحدثة؟ هل الدخول محدود المعدل وبـMFA؟ هل الحزم موقعة ومقفلة الإصدارات؟ هل السجلات ترصد وتُنبّه؟ هل الطلبات الصادرة مقيدة بقائمة سماح؟",
            "كل «لا» أو «لا أعرف» بند عمل مرتب بالأثر. التقييم الصادق بقائمة قصيرة أفضل من شعور عام بالأمان، وهو ما سنبنيه درسًا درسًا حتى مشروع التدقيق الختامي.",
          ],
          en: [
            "Ask of your app: does the server verify ownership of every object? Is sensitive data encrypted in transit and at rest? Is every query parameterized and every output encoded? Are recovery and payment logic designed against abuse? Are defaults changed and headers present? Are components inventoried and updated? Is login rate-limited with MFA? Are packages signed and version-locked? Do logs detect and alert? Are outbound requests allowlisted?",
            "Every 'no' or 'unknown' is a work item ordered by impact. An honest short checklist beats a general feeling of safety, and it is what we build lesson by lesson toward the capstone audit.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'answers = {"object authz": True, "parameterized SQL": True,\n           "security headers": False, "audit logging": False,\n           "dependency updates": True, "SSRF allowlist": False}\ngaps = [k for k, ok in answers.items() if not ok]\nprint("gaps to fix first:", gaps)',
          explanation: {
            ar: "تحويل الأسئلة إلى قائمة فجوات مرتبة.",
            en: "Turning questions into an ordered gap list.",
          },
          expectedOutput:
            "gaps to fix first: ['security headers', 'audit logging', 'SSRF allowlist']",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: الفحص الآلي وحده لا يرى منطق الأعمال",
            en: "Warning: automated scanning alone cannot see business logic",
          },
          body: {
            ar: "الماسح يجد ترويسة غائبة؛ لا يفهم أن خصمًا يجب ألا يُستخدم مرتين. التصميم والمراجعة البشرية لا غنى عنهما.",
            en: "A scanner finds a missing header; it does not understand a discount must not be reusable. Design and human review are indispensable.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: «اجتزنا Top 10 إذن نحن آمنون»",
          en: "Mistake: 'we passed the Top 10 so we are safe'",
        },
        body: {
          ar: "القائمة خريطة وعي لا شهادة؛ منطق أعمال وثغرات جديدة خارجها دائمًا.",
          en: "The list is an awareness map, not a certificate; business logic and new flaws always sit outside it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترتيب الجهد برقم العائلة فقط",
          en: "Mistake: ordering effort by family number only",
        },
        body: {
          ar: "أولويات تطبيقك من نموذج تهديداتك وبياناتك لا من ترتيب عالمي عام.",
          en: "Your priorities come from your threat model and data, not a global ranking.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: إصلاح نتيجة الماسح دون الجذر",
          en: "Mistake: fixing the scanner finding, not the root",
        },
        body: {
          ar: "ترميز مخرج واحد يترك تسعة؛ الضابط منهجي في كل مسار واختبار يمنع العودة.",
          en: "Encoding one output leaves nine; the control must be systematic on every path with tests preventing regression.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صنّف خمسة عيوب بعائلاتها",
          en: "Exercise: classify five flaws by family",
        },
        prompt: {
          ar: "صنّف: فاتورة غيرك بتغيير المعرف، كلمة مدير افتراضية، بحث يدمج النص في SQL، مكتبة قديمة بثغرة منشورة، لا سجل لتغيير الصلاحيات. واذكر الضابط الأول لكل.",
          en: "Classify: another's invoice by changing the ID, default admin password, search concatenating into SQL, old library with published flaw, no log of permission changes. Give the first control for each.",
        },
        requirements: {
          ar: ["تصنيف صحيح للخمسة مع ضابط أول.", "ترتيب إصلاح مبرر بالأثر."],
          en: [
            "Correct classification of all five with first controls.",
            "A fix order justified by impact.",
          ],
        },
        hint: {
          ar: "فاتورة الغير تحكم وصول، والافتراضية إعداد خاطئ، وغياب السجل عائلة التسجيل.",
          en: "Invoice is access control, default is misconfiguration, missing log is the logging family.",
        },
        solution: {
          language: "bash",
          code: "cat > owasp-triage.txt <<'EOF'\nInvoice of another      -> A01 broken access -> object authz\nDefault admin password  -> A05 misconfig     -> change + MFA\nSearch concat SQL       -> A03 injection     -> parameterized\nOld vulnerable library  -> A06 components    -> update + SCA\nNo permission-change log-> A09 logging       -> audit + alerts\nFix order: A01, A03, A05, A06, A09 (data exposure first)\nEOF\ncat owasp-triage.txt",
          explanation: {
            ar: "تصنيف وترتيب يحولان العيوب إلى خطة إصلاح.",
            en: "Classification and ordering turn flaws into a fix plan.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قائمة فحص إطلاق من عشر أسئلة",
          en: "Exercise: a ten-question release checklist",
        },
        prompt: {
          ar: "اكتب قائمة فحص إطلاق لتطبيقك: سؤال نعم/لا واحد لكل عائلة مع دليل مطلوب (اختبار أو إعداد أو سجل).",
          en: "Write a release checklist for your app: one yes/no question per family with required evidence (test, setting, or log).",
        },
        requirements: {
          ar: [
            "عشر أسئلة تغطي العائلات كلها.",
            "دليل قابل للتحقق لكل سؤال لا انطباع.",
          ],
          en: [
            "Ten questions covering all families.",
            "Verifiable evidence per question, not impressions.",
          ],
        },
        hint: {
          ar: "«هل التفويض يعمل؟» دليله اختبار آلي يطلب كائن غيره ويرفض.",
          en: "'Does authorization work?' evidence is an automated test requesting another's object and being refused.",
        },
        solution: {
          language: "python",
          code: 'checklist=[("A01","authz test: other user object -> 403"),\n ("A03","grep: no string-built SQL"),("A07","login rate-limit test"),\n ("A09","audit log sample reviewed"),("A10","SSRF allowlist test")]\nfor code,evidence in checklist: print(code,"evidence:",evidence)',
          explanation: {
            ar: "الدليل يجعل قائمة الفحص قابلة للتدقيق لا للتمني.",
            en: "Evidence makes the checklist auditable, not wishful.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Top 10 خريطة عائلات خطر لا شهادة أمان ولا ترتيب ملزم.",
      "تحكم الوصول والحقن والمصادقة قلب أغلب حوادث الويب.",
      "Cheat Sheets للتنفيذ وASVS للتحقق المفصل.",
      "كل «لا أعرف» في قائمة الفحص بند عمل مرتب بالأثر.",
      "الماسح يرى الأعراض؛ التصميم والمراجعة يريان الجذور.",
    ],
    takeawaysEn: [
      "The Top 10 is a risk-family map, not a certificate or binding order.",
      "Access control, injection, and authentication sit at the heart of most web incidents.",
      "Cheat Sheets for implementation, ASVS for detailed verification.",
      "Every 'unknown' on the checklist is a work item ordered by impact.",
      "Scanners see symptoms; design and review see roots.",
    ],
    glossary: [
      {
        term: "منظمة أمن تطبيقات الويب المفتوحة (OWASP)",
        definition: {
          ar: "منظمة مفتوحة لأبحاث وأدوات أمن التطبيقات الدفاعية.",
          en: "Open foundation for defensive application-security research and tools.",
        },
      },
      {
        term: "معيار التحقق من أمن التطبيقات (ASVS)",
        definition: {
          ar: "معيار OWASP لمتطلبات التحقق من أمن التطبيقات.",
          en: "OWASP Application Security Verification Standard.",
        },
      },
      {
        term: "كسر التحكم بالوصول (Broken access control)",
        definition: {
          ar: "تحكم وصول مكسور يصل به مستخدم لغير حقه.",
          en: "Users reaching data or functions beyond their rights.",
        },
      },
      {
        term: "تزوير الطلب من جهة الخادم (SSRF)",
        definition: {
          ar: "خداع الخادم ليطلب عناوين داخلية نيابة عن المهاجم.",
          en: "Tricking the server into requesting internal addresses.",
        },
      },
      {
        term: "دليل عملي مختصر (Cheat Sheet)",
        definition: {
          ar: "دليل OWASP عملي قصير لموضوع أمني واحد.",
          en: "Short practical OWASP guide for one security topic.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'families=["access","crypto","injection","design","misconfig",\n"components","auth","integrity","logging","ssrf"]\nprint(len(families),"families to check every release")',
    quiz: [
      {
        questionAr:
          "مستخدم يغيّر معرف الطلب في الرابط فيرى طلب عميل آخر. العائلة؟",
        questionEn:
          "A user changes the order ID in the URL and sees another customer's order. Which family?",
        optionsAr: ["فشل تشفير", "تحكم وصول مكسور", "SSRF", "فشل تسجيل"],
        optionsEn: [
          "Cryptographic failures",
          "Broken access control",
          "SSRF",
          "Logging failures",
        ],
        answer: 1,
        explanationAr: "الخادم لم يتحقق من ملكية الكائن المطلوب.",
        explanationEn:
          "The server never verified ownership of the requested object.",
      },
      {
        questionAr:
          "تطبيق يجتاز فحص Top 10 لكن كوبون الخصم يُستخدم ألف مرة. الدرس؟",
        questionEn:
          "An app passes a Top 10 scan but a discount coupon can be reused a thousand times. Lesson?",
        optionsAr: [
          "القائمة شهادة كاملة",
          "الكوبونات آمنة دائمًا",
          "نحتاج ماسحًا أغلى فقط",
          "منطق الأعمال والتصميم خارج ما يراه الماسح وحده",
        ],
        optionsEn: [
          "The list is a complete certificate",
          "Coupons are always safe",
          "We only need a pricier scanner",
          "Business logic and design sit beyond scanner-only view",
        ],
        answer: 3,
        explanationAr:
          "التصميم غير الآمن ومنطق الأعمال يحتاجان مراجعة بشرية ونمذجة.",
        explanationEn:
          "Insecure design and business logic need human review and modeling.",
      },
      {
        questionAr: "أين تجد متطلبات تحقق مفصلة بمستويات لأمن تطبيقك؟",
        questionEn:
          "Where do you find detailed leveled verification requirements for app security?",
        optionsAr: [
          "OWASP ASVS",
          "صفحة الأسعار",
          "تعليقات الكود",
          "سجل الخادم",
        ],
        optionsEn: [
          "OWASP ASVS",
          "The pricing page",
          "Code comments",
          "Server log",
        ],
        answer: 0,
        explanationAr: "ASVS معيار المتطلبات القابلة للتحقق بمستويات حساسية.",
        explanationEn:
          "ASVS is the verifiable-requirements standard by sensitivity level.",
      },
      {
        questionAr:
          "ميزة «استورد صورة من رابط» تجعل خادمك يطلب عنوانًا داخليًا. العائلة والضابط؟",
        questionEn:
          "An 'import image from URL' feature makes your server request an internal address. Family and control?",
        optionsAr: [
          "XSS وترميز مخرجات",
          "CSRF ورمز نموذج",
          "SSRF وقائمة سماح وجهات",
          "حقن واستعلام مُعامَل",
        ],
        optionsEn: [
          "XSS and output encoding",
          "CSRF and form token",
          "SSRF and destination allowlist",
          "Injection and parameterized query",
        ],
        answer: 2,
        explanationAr:
          "الخادم يُخدع ليطلب نيابة عن المهاجم؛ قيد الوجهات بقائمة سماح.",
        explanationEn:
          "The server is tricked into requesting for the attacker; constrain destinations by allowlist.",
      },
    ],
  },
  {
    slug: "http-cookies-same-origin-cors",
    titleAr:
      "HTTP والكوكيز وسياسة نفس الأصل وCORS (Cookies, Same-Origin Policy & CORS): قواعد المتصفح التي تحميك وتخدعك",
    titleEn:
      "HTTP, cookies, same-origin policy, and CORS: the browser rules that protect and deceive you",
    summaryAr:
      "المتصفح حارس أمني صامت: سياسة نفس الأصل تمنع موقعًا من قراءة ردود موقع آخر، والكوكيز تحمل جلستك بصفات تحدد من يراها ومتى ترسل، وCORS استثناء مدروس يفتح بابًا محسوبًا لواجهات API. فهم هذه القواعد بدقة يفسر CSRF وXSS وسرقة الجلسات، ويمنع أخطاء قاتلة مثل عكس أي Origin مع السماح بالاعتماديات.",
    summaryEn:
      "The browser is a silent security guard: the same-origin policy stops one site reading another's responses, cookies carry your session with attributes deciding who sees them and when they are sent, and CORS is a deliberate exception opening a calculated door for APIs. Understanding these rules precisely explains CSRF, XSS, and session theft, and prevents fatal mistakes like reflecting any Origin while allowing credentials.",
    duration: "85 دقيقة",
    source: "https://developer.mozilla.org/en-US/docs/Web/Security",
    prerequisitesAr: [
      "أساسيات HTTP: طرق وترويسات وحالات وطلب ورد.",
      "الدرسان السابقان: حدود الثقة وخريطة OWASP.",
      "سنفحص ترويسات مواقعنا ومختبرنا فقط بأدوات المتصفح وcurl.",
    ],
    prerequisitesEn: [
      "HTTP basics: methods, headers, status codes, request and response.",
      "Previous lessons: trust boundaries and the OWASP map.",
      "We inspect headers of our own sites and lab only, with browser tools and curl.",
    ],
    objectivesAr: [
      "تعريف الأصل (Origin) بمخطط ومضيف ومنفذ والتمييز بينه وبين الموقع (Site).",
      "شرح ما تمنعه سياسة نفس الأصل وما لا تمنعه بدقة.",
      "ضبط صفات الكوكيز: HttpOnly وSecure وSameSite وPath وDomain وانتهاء.",
      "تكوين CORS آمن: قائمة سماح أصول دون عكس عشوائي مع اعتماديات.",
      "تشخيص أخطاء CORS والكوكيز من ترويسات الطلب والرد.",
    ],
    objectivesEn: [
      "Define origin as scheme, host, and port, and distinguish it from site.",
      "Explain precisely what the same-origin policy blocks and what it does not.",
      "Set cookie attributes: HttpOnly, Secure, SameSite, Path, Domain, and expiry.",
      "Configure safe CORS: an origin allowlist without reckless reflection with credentials.",
      "Diagnose CORS and cookie problems from request and response headers.",
    ],
    explanationAr: [
      "الأصل (Origin) ثلاثية: المخطط والمضيف والمنفذ. https://shop.example وhttps://api.shop.example أصلان مختلفان، وhttp مقابل https أصلان مختلفان، ومنفذ مختلف أصل مختلف. أما الموقع (Site) فأوسع: النطاق المسجل وما تحته. سياسة نفس الأصل (Same-Origin Policy) تمنع سكربت في أصل من قراءة ردود أصل آخر أو الوصول لDOMه؛ لهذا لا يستطيع موقع خبيث قراءة بريدك المفتوح في تبويب آخر. لكنها لا تمنع إرسال طلبات عابرة للأصول في حالات كثيرة — وهذه الثغرة بين الإرسال والقراءة هي مسرح CSRF.",
      "الكوكيز ذاكرة المتصفح الصغيرة التي تحمل غالبًا معرف الجلسة. صفاتها أمنية: HttpOnly تمنع JavaScript من قراءتها فتحد من أثر XSS على سرقة الجلسة؛ Secure ترسلها عبر HTTPS فقط؛ SameSite=Lax أو Strict تحد إرسالها مع طلبات عابرة للمواقع فتخفف CSRF؛ Path وDomain يقيدان نطاقها؛ وانتهاء قصير للجلسات الحساسة. كوكي جلسة بلا HttpOnly وبلا Secure في 2026 إهمال لا اختيار.",
      "CORS آلية يعلن بها الخادم: هذه الأصول مسموح لها بقراءة ردودي من المتصفح. للطلبات غير البسيطة يرسل المتصفح طلب تمهيدي OPTIONS (Preflight) يسأل عن الطريقة والترويسات المسموحة. الخطر القاتل: عكس ترويسة Origin القادمة كما هي مع Access-Control-Allow-Credentials: true، فيصبح أي موقع قادرًا على قراءة ردود API باسم مستخدم مسجل. القاعدة: قائمة سماح صريحة بأصولك، ولا نجمة (*) مع الاعتماديات أبدًا، وتذكّر أن CORS حماية متصفح لا بديل عن مصادقة وتفويض على الخادم — curl لا يعرف CORS.",
      "الترويسات لغة التفاوض الأمني بين المتصفح والخادم: طلب يحمل Origin وCookie وربما Authorization، ورد يحمل Set-Cookie وسياسات CORS والأمان. قراءة هذه الترويسات في أدوات المطور على تطبيقك مهارة تشخيص يومية: لماذا لم يُرسل الكوكي؟ لماذا حُجب الرد؟ أي صفة ناقصة؟ من يتقن قراءة الترويسات يفهم نصف أمن الويب العملي.",
    ],
    explanationEn: [
      "An origin is a triple: scheme, host, port. https://shop.example and https://api.shop.example are different origins; http versus https differ; a different port differs. Site is broader: the registrable domain and its subdomains. The same-origin policy stops a script in one origin reading another origin's responses or DOM; that is why a malicious site cannot read your mail open in another tab. But it often does not stop sending cross-origin requests—and that gap between sending and reading is the stage for CSRF.",
      "Cookies are the browser's small memory, usually carrying the session ID. Their attributes are security: HttpOnly blocks JavaScript reading them, limiting XSS session theft; Secure sends them over HTTPS only; SameSite=Lax or Strict limits sending on cross-site requests, mitigating CSRF; Path and Domain scope them; short expiry for sensitive sessions. A session cookie without HttpOnly and Secure in 2026 is negligence, not a choice.",
      "CORS is how a server declares: these origins may read my responses from a browser. For non-simple requests the browser sends an OPTIONS preflight asking which methods and headers are allowed. The fatal mistake: reflecting the incoming Origin header as-is together with Access-Control-Allow-Credentials: true, letting any site read API responses as the logged-in user. Rule: an explicit allowlist of your origins, never a wildcard with credentials, and remember CORS is browser protection, not a substitute for server auth—curl knows no CORS.",
      "Headers are the security negotiation language between browser and server: a request carries Origin, Cookie, maybe Authorization; a response carries Set-Cookie, CORS and security policies. Reading these headers in devtools on your app is a daily diagnostic skill: why was the cookie not sent, why was the response blocked, which attribute is missing? Whoever reads headers fluently understands half of practical web security.",
    ],
    sections: [
      {
        title: {
          ar: "قراءة ترويسات تطبيقك بعين المدافع",
          en: "Reading your app's headers with a defender's eye",
        },
        paragraphs: {
          ar: [
            "افتح أدوات المطور على تطبيقك: تبويب الشبكة يعرض لكل طلب ترويسات الطلب والرد والكوكيز المرسلة والمحجوبة مع سبب الحجب. قارن كوكي الجلسة بصفاته: هل HttpOnly وSecure وSameSite موجودة؟ هل انتهاؤه معقول؟",
            "من سطر الأوامر على موقعك أنت، curl -I يعرض ترويسات الرد بسرعة لتدقيق الترويسات الأمنية والكوكيز دون متصفح.",
          ],
          en: [
            "Open devtools on your app: the network tab shows each request's headers, response headers, and cookies sent or blocked with reasons. Compare the session cookie's attributes: are HttpOnly, Secure, SameSite present? Is expiry sane?",
            "From the command line on your own site, curl -I shows response headers quickly to audit security headers and cookies without a browser.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# دقّق ترويسات استجابة موقعك الخاص (قراءة فقط)\ncurl -sI https://your-own-site.example/ | grep -iE 'set-cookie|access-control|strict-transport|content-security'\n# كوكي جلسة سليم يبدو:\n# Set-Cookie: session=...; HttpOnly; Secure; SameSite=Lax; Path=/",
          explanation: {
            ar: "تدقيق الترويسات أول فحص سريع لأي تطبيق تملكه.",
            en: "Header auditing is the first quick check of any app you own.",
          },
          expectedOutput:
            "Set-Cookie: session=...; HttpOnly; Secure; SameSite=Lax; Path=/",
        },
        table: {
          title: {
            ar: "قرار: صفة الكوكي أو سياسة CORS ومتى تختارها",
            en: "Decision: cookie attribute or CORS policy and when to choose it",
          },
          headers: {
            ar: ["الخيار", "يحمي من", "ملاحظة"],
            en: ["Option", "Protects against", "Note"],
          },
          rows: [
            {
              cellsAr: [
                "HttpOnly",
                "سرقة الجلسة عبر XSS",
                "لا يمنع XSS نفسه بل أثره على الكوكي",
              ],
              cellsEn: [
                "HttpOnly",
                "Session theft via XSS",
                "Does not stop XSS, limits cookie impact",
              ],
            },
            {
              cellsAr: [
                "Secure",
                "اعتراض الكوكي على HTTP",
                "يتطلب HTTPS في كل الموقع",
              ],
              cellsEn: [
                "Secure",
                "Cookie interception over HTTP",
                "Requires HTTPS site-wide",
              ],
            },
            {
              cellsAr: [
                "SameSite=Lax/Strict",
                "تخفيف CSRF",
                "طبقة لا بديل عن رمز CSRF",
              ],
              cellsEn: [
                "SameSite=Lax/Strict",
                "CSRF mitigation",
                "A layer, not a token replacement",
              ],
            },
            {
              cellsAr: [
                "CORS قائمة سماح",
                "قراءة API من أصول غريبة",
                "لا يغني عن مصادقة الخادم",
              ],
              cellsEn: [
                "CORS allowlist",
                "API reading by foreign origins",
                "Never replaces server auth",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الكوكيز تُرسل تلقائيًا وهذا جوهر قوتها وخطرها",
            en: "Note: cookies are sent automatically—that is their power and danger",
          },
          body: {
            ar: "المتصفح يرفق الكوكي بطلبات النطاق دون سؤال السكربت؛ لذلك CSRF ممكن ولذلك SameSite مهم.",
            en: "The browser attaches cookies to domain requests without asking the script; hence CSRF is possible and SameSite matters.",
          },
        },
      },
      {
        title: {
          ar: "CORS آمن لواجهة API: قائمة سماح لا عكس",
          en: "Safe CORS for an API: allowlist, not reflection",
        },
        paragraphs: {
          ar: [
            "واجهة API تخدم تطبيقك على نطاقين: قائمة سماح صريحة، والتحقق أن Origin القادم عضو فيها قبل إرجاعه، وطرق وترويسات محددة، واعتماديات فقط عند الحاجة الحقيقية. أي Origin خارج القائمة يتلقى ردًا بلا ترويسات CORS فيحجبه المتصفح عن القراءة.",
            "تذكّر حدود CORS: يحمي قراءة المتصفح فقط. مهاجم بلا متصفح يطلب API مباشرة؛ لذلك المصادقة والتفويض وحد المعدل على الخادم واجبة مهما أحكمت CORS.",
          ],
          en: [
            "An API serving your app on two domains: an explicit allowlist, verifying the incoming Origin is a member before echoing it, specific methods and headers, credentials only when truly needed. Any Origin outside the list gets a response without CORS headers, so the browser blocks reading.",
            "Remember CORS limits: it protects browser reading only. An attacker without a browser calls your API directly; server authentication, authorization, and rate limiting are mandatory however tight CORS is.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "// CORS آمن: قائمة سماح صريحة، أبدًا تعكس Origin عشوائيًا\nconst ALLOWED = new Set([\"https://app.example.com\", \"https://admin.example.com\"]);\nfunction corsHeaders(req) {\n  const origin = req.headers.origin;\n  if (!ALLOWED.has(origin)) return {}; // متصفح سيحظر قراءة\n  return {\n    \"Access-Control-Allow-Origin\": origin,\n    \"Access-Control-Allow-Credentials\": \"true\",\n    \"Vary\": \"Origin\",\n  };\n}\nconsole.log(corsHeaders({ headers: { origin: \"https://app.example.com\" } }));\nconsole.log(corsHeaders({ headers: { origin: \"https://evil.example\" } }));",
          explanation: {
            ar: "عكس Origin بعد التحقق من عضويته في قائمة سماح فقط.",
            en: "Echo Origin only after verifying allowlist membership.",
          },
          expectedOutput:
            "{\n  'Access-Control-Allow-Origin': 'https://app.example.com',\n  'Access-Control-Allow-Credentials': 'true',\n  Vary: 'Origin'\n}\n{}",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: النجمة مع الاعتماديات أو عكس أي Origin كارثة",
            en: "Warning: wildcard with credentials or reflecting any Origin is a disaster",
          },
          body: {
            ar: "كلاهما يحوّل API الخاص بمستخدميك إلى مقروء من أي موقع يزورونه وهم مسجلون.",
            en: "Both turn your users' API into readable by any site they visit while logged in.",
          },
        },
      },
      {
        title: {
          ar: "SameSite وحدودها: تخفيف لا إلغاء لـCSRF",
          en: "SameSite and its limits: mitigation, not CSRF elimination",
        },
        paragraphs: {
          ar: [
            "SameSite=Lax يمنع إرسال الكوكي مع طلبات POST عابرة للمواقع ويسمح به مع تنقل GET علوي؛ Strict يمنعه حتى مع التنقل القادم من رابط خارجي فيفاجئ المستخدم بجلسة غائبة ظاهريًا. الافتراضي في المتصفحات الحديثة Lax إن غابت الصفة، لكن التصريح بها أفضل من الاعتماد على افتراضي.",
            "حدودها: نطاقات فرعية مخترقة ضمن نفس الموقع ترسل الكوكي، وطلبات GET المغيرة للحالة تبقى خطرة مع Lax. لذلك SameSite طبقة مع رمز CSRF وفحص Origin وتصميم GET آمن بلا آثار جانبية، كما في درس CSRF القادم.",
          ],
          en: [
            "SameSite=Lax blocks cookie sending on cross-site POST and allows it on top-level GET navigation; Strict blocks even navigation from an external link, surprising users with an apparently missing session. Modern browsers default to Lax when absent, but declaring it beats relying on a default.",
            "Its limits: a compromised subdomain within the same site still sends the cookie, and state-changing GETs remain dangerous under Lax. So SameSite is one layer with CSRF tokens, Origin checks, and safe GET design without side effects, as in the coming CSRF lesson.",
          ],
        },
        code: {
          language: "http",
          snippet:
            "# كوكي جلسة: سمات طبقية\nSet-Cookie: session=abc123; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=86400\n# كوكي إجراء حساس يستطيع أصرّم:\nSet-Cookie: sudo=xyz; HttpOnly; Secure; SameSite=Strict; Path=/admin; Max-Age=900",
          explanation: {
            ar: "صفات متدرجة بحسب حساسية الجلسة والمسار.",
            en: "Graduated attributes by session sensitivity and path.",
          },
          expectedOutput: "SameSite=Strict; Path=/admin; Max-Age=900",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: بادئة __Host- تقفل الكوكي على مضيفك",
            en: "Tip: the __Host- prefix locks a cookie to your host",
          },
          body: {
            ar: "كوكي باسم __Host-session مع Secure وPath=/ وبلا Domain يمنع نطاقًا فرعيًا من زرع كوكي لمضيفك.",
            en: "A __Host-session cookie with Secure, Path=/, and no Domain stops a subdomain planting cookies for your host.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: عكس Origin مع Allow-Credentials",
          en: "Mistake: reflecting Origin with Allow-Credentials",
        },
        body: {
          ar: "أي موقع يقرأ API باسم مستخدميك؛ قائمة سماح صريحة فقط.",
          en: "Any site reads the API as your users; explicit allowlist only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار CORS جدار حماية للخادم",
          en: "Mistake: treating CORS as a server firewall",
        },
        body: {
          ar: "طلبات بلا متصفح تتجاهله؛ المصادقة والتفويض على الخادم دائمًا.",
          en: "Non-browser requests ignore it; server auth always.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: كوكي جلسة بلا HttpOnly أو Secure",
          en: "Mistake: session cookie without HttpOnly or Secure",
        },
        body: {
          ar: "XSS واحد يسرق الجلسة، أو طلب HTTP واحد يكشفها على الشبكة.",
          en: "One XSS steals the session, or one HTTP request exposes it on the network.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: دقق كوكيز تطبيقك",
          en: "Exercise: audit your app's cookies",
        },
        prompt: {
          ar: "على تطبيق تملكه أو مختبرك، عدّد الكوكيز وصفاتها وحدد الناقص أمنيًا وخطورة كل نقص.",
          en: "On an app you own or your lab, list cookies and attributes, mark security gaps and each gap's severity.",
        },
        requirements: {
          ar: ["جدول كوكيز بصفاتها الخمس.", "إصلاح مقترح لكل نقص."],
          en: [
            "A cookie table with five attributes each.",
            "A proposed fix per gap.",
          ],
        },
        hint: {
          ar: "أدوات المطور تبويب Application ثم Cookies يعرض الصفات كلها.",
          en: "Devtools Application tab, then Cookies, shows all attributes.",
        },
        solution: {
          language: "bash",
          code: "# تدقيق ترويسات فقط لموقعك الخاص\ncurl -sI https://your-own-site.example/login | grep -i '^set-cookie'\n# Expect: HttpOnly; Secure; SameSite=Lax or Strict; sensible Max-Age",
          explanation: {
            ar: "تدقيق ترويسات سريع يكشف صفات الكوكيز الناقصة.",
            en: "A quick header audit reveals missing cookie attributes.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم CORS لواجهة بثلاثة عملاء",
          en: "Exercise: design CORS for an API with three clients",
        },
        prompt: {
          ar: "API يخدم تطبيق ويب ونطاق إدارة وتطبيق جوال أصلي. حدد سياسة CORS لكل عميل وبرر.",
          en: "An API serves a web app, an admin domain, and a native mobile app. Define CORS policy per client and justify.",
        },
        requirements: {
          ar: [
            "قائمة سماح بأصلين ويب صريحين.",
            "تبرير لماذا لا يحتاج الجوال CORS.",
          ],
          en: [
            "Allowlist with two explicit web origins.",
            "Justification why mobile needs no CORS.",
          ],
        },
        hint: {
          ar: "CORS قاعدة متصفح؛ العميل الأصلي يصادق برمز ولا يخضع لها.",
          en: "CORS is a browser rule; native clients authenticate with tokens outside it.",
        },
        solution: {
          language: "javascript",
          code: 'const ALLOWED=new Set(["https://app.example.com","https://admin.example.com"]);\n// تطبيق أصلي: بلا Origin/CORS؛ صادق بـbearer + TLS.\n// Unknown web origin: no CORS headers -> browser blocks reading.',
          explanation: {
            ar: "سياسة لكل عميل بحسب طبيعته لا قاعدة واحدة للجميع.",
            en: "Per-client policy by nature, not one rule for all.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الأصل مخطط ومضيف ومنفذ؛ الموقع أوسع منه.",
      "نفس الأصل يمنع القراءة العابرة لا كل إرسال عابر.",
      "HttpOnly وSecure وSameSite صفات جلسة لا كماليات.",
      "CORS قائمة سماح صريحة ولا عكس مع اعتماديات.",
      "CORS حماية متصفح؛ أمن الخادم مصادقة وتفويض.",
    ],
    takeawaysEn: [
      "Origin is scheme, host, port; site is broader.",
      "Same-origin blocks cross-origin reading, not every cross-origin send.",
      "HttpOnly, Secure, SameSite are session essentials, not luxuries.",
      "CORS means explicit allowlist, never reflection with credentials.",
      "CORS is browser protection; server security is auth.",
    ],
    glossary: [
      {
        term: "الأصل (Origin)",
        definition: {
          ar: "أصل: مخطط ومضيف ومنفذ معًا.",
          en: "Scheme, host, and port together.",
        },
      },
      {
        term: "سياسة نفس الأصل (Same-origin policy)",
        definition: {
          ar: "سياسة نفس الأصل تمنع قراءة ردود أصل آخر.",
          en: "Blocks reading another origin's responses.",
        },
      },
      {
        term: "مشاركة الموارد عبر الأصول (CORS)",
        definition: {
          ar: "مشاركة موارد عابرة للأصول بإذن الخادم للمتصفح.",
          en: "Server-granted cross-origin reading permission for browsers.",
        },
      },
      {
        term: "الطلب التمهيدي (Preflight)",
        definition: {
          ar: "طلب OPTIONS تمهيدي يسأل عن إذن CORS.",
          en: "OPTIONS request asking CORS permission first.",
        },
      },
      {
        term: "صفة إرسال الكوكي عبر المواقع (SameSite)",
        definition: {
          ar: "صفة كوكي تحد إرساله عابرًا للمواقع.",
          en: "Cookie attribute limiting cross-site sending.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "// رسم فحص أصل\nconst allowed=new Set(['https://app.example.com']);\nconsole.log(allowed.has('https://evil.example') ? 'allow' : 'block reading');",
    quiz: [
      {
        questionAr:
          "https://api.shop.example مقابل https://shop.example من حيث الأصل؟",
        questionEn:
          "https://api.shop.example versus https://shop.example as origins?",
        optionsAr: [
          "نفس الأصل تمامًا",
          "يختلفان فقط في المنفذ",
          "أصلان مختلفان لاختلاف المضيف",
          "الأصل لا يشمل المضيف",
        ],
        optionsEn: [
          "Exactly the same origin",
          "Differ only in port",
          "Different origins, different host",
          "Origin excludes host",
        ],
        answer: 2,
        explanationAr: "المضيف جزء من ثلاثية الأصل.",
        explanationEn: "Host is part of the origin triple.",
      },
      {
        questionAr:
          "موقع خبيث يرسل نموذج POST لمصرفك وأنت مسجل، لكنه لا يستطيع قراءة الرد. تفسير؟",
        questionEn:
          "A malicious site POSTs a form to your bank while you are logged in but cannot read the response. Explanation?",
        optionsAr: [
          "نفس الأصل يمنع القراءة لا كل إرسال، وهذا مسرح CSRF",
          "CORS منع الإرسال",
          "الكوكيز لا ترسل أبدًا",
          "المصرف بلا خادم",
        ],
        optionsEn: [
          "Same-origin blocks reading, not all sending—CSRF's stage",
          "CORS blocked sending",
          "Cookies never send",
          "The bank has no server",
        ],
        answer: 0,
        explanationAr: "الفجوة بين الإرسال والقراءة جوهر CSRF.",
        explanationEn: "The send/read gap is CSRF's essence.",
      },
      {
        questionAr: "API يعكس أي Origin مع Allow-Credentials: true. الخطر؟",
        questionEn:
          "An API reflects any Origin with Allow-Credentials: true. Risk?",
        optionsAr: [
          "لا خطر، هذا مرونة",
          "بطء بسيط فقط",
          "يمنع الجوال من العمل",
          "أي موقع يقرأ الردود باسم المستخدم المسجل",
        ],
        optionsEn: [
          "No risk, just flexibility",
          "Slight slowness only",
          "Blocks mobile apps",
          "Any site reads responses as the logged-in user",
        ],
        answer: 3,
        explanationAr: "العكس مع الاعتماديات يلغي حماية نفس الأصل عمليًا.",
        explanationEn:
          "Reflection with credentials effectively cancels same-origin protection.",
      },
      {
        questionAr:
          "كوكي جلسة فيه Secure وSameSite لكن بلا HttpOnly، ووجد XSS في صفحة. الأثر؟",
        questionEn:
          "A session cookie has Secure and SameSite but no HttpOnly, and an XSS exists. Impact?",
        optionsAr: [
          "لا أثر",
          "سكربت XSS يستطيع قراءة الكوكي وسرقة الجلسة",
          "الكوكي يحذف نفسه",
          "HTTPS يمنع XSS",
        ],
        optionsEn: [
          "No impact",
          "XSS script can read the cookie and steal the session",
          "Cookie deletes itself",
          "HTTPS prevents XSS",
        ],
        answer: 1,
        explanationAr: "HttpOnly وحده يحجب الكوكي عن JavaScript.",
        explanationEn: "Only HttpOnly hides the cookie from JavaScript.",
      },
    ],
  },
  {
    slug: "input-validation-output-encoding",
    titleAr:
      "التحقق من المدخلات وترميز المخرجات (Input Validation & Output Encoding): قائمتا سماح وسياقات ترميز",
    titleEn:
      "Input validation and output encoding: allowlists and encoding contexts",
    summaryAr:
      "أغلب ثغرات الحقن وXSS تبدأ من خلط البيانات بالأوامر. هذا الدرس يبني خط الدفاع الأول: تحقق خادمي بقوائم سماح وأنواع وأطوال ونطاقات، وتطبيع قبل الفحص، ثم ترميز مخرجات بحسب السياق — HTML وخاصية ورابط وJavaScript وCSS — لأن الترميز الصحيح في سياق خاطئ لا يحمي. قاعدة ذهبية: تحقق عند الدخول، ورمّز عند الخروج، ولا تثق ببيانات قاعدة بياناتك أيضًا.",
    summaryEn:
      "Most injection and XSS flaws begin by mixing data with commands. This lesson builds the first line of defense: server-side validation with allowlists, types, lengths, and ranges, canonicalization before checking, then output encoding by context—HTML, attribute, URL, JavaScript, CSS—because correct encoding in the wrong context does not protect. Golden rule: validate on input, encode on output, and do not trust even your own database data.",
    duration: "90 دقيقة",
    source:
      "https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html",
    prerequisitesAr: [
      "حدود الثقة وسياسة نفس الأصل من الدرسين السابقين.",
      "معرفة أساسية بHTML وJavaScript وسياقات ظهور البيانات في الصفحة.",
      "أمثلة دفاعية على بيانات افتراضية ومختبرك فقط.",
    ],
    prerequisitesEn: [
      "Trust boundaries and same-origin policy from previous lessons.",
      "Basic HTML and JavaScript and where data appears in a page.",
      "Defensive examples on fictional data and your lab only.",
    ],
    objectivesAr: [
      "تصميم تحقق خادمي بقوائم سماح وأنواع وأطوال بدل قوائم حظر هشة.",
      "تطبيق التطبيع قبل التحقق لصد الترميزات المزدوجة والحيل الشكلية.",
      "اختيار ترميز المخرجات الصحيح لكل سياق: HTML وخاصية وURL وJS وCSS.",
      "التمييز بين التحقق والتعقيم والترميز وموضع كل منها.",
      "معالجة أخطاء التحقق برسائل آمنة لا تسرب بنية النظام.",
    ],
    objectivesEn: [
      "Design server validation with allowlists, types, and lengths instead of fragile blocklists.",
      "Apply canonicalization before validation to defeat double encoding and form tricks.",
      "Choose correct output encoding per context: HTML, attribute, URL, JS, CSS.",
      "Distinguish validation, sanitization, and encoding and where each belongs.",
      "Handle validation errors with safe messages leaking no system structure.",
    ],
    explanationAr: [
      "التحقق الجيد يسأل: ما الشكل الشرعي الوحيد لهذه البيانات؟ عمر بين 0 و150، بريد بصيغة صحيحة وطول أقصى، حالة طلب من قائمة قيم معروفة، معرف رقمي موجب. هذه قوائم سماح (Allowlist): كل ما ليس مسموحًا صراحة مرفوض. عكسها قوائم الحظر (Blocklist) التي تحاول تعداد الشر — كلمة محظورة هنا وترميز بديل هناك — وهي سباق خاسر لأن المهاجم يبتكر صيغة لم تخطر لك. تحقق على الخادم دائمًا، وبأقرب نقطة لدخول البيانات، وارفض لا تصلح بصمت ما لا يطابق الشكل.",
      "قبل التحقق طبّع (Canonicalize): فك ترميز URL مرة واحدة بمكتبة موثوقة، وحّد صيغة Unicode، وقلّم المسافات، حتى لا يمر شكل مشفر مزدوج يفك لاحقًا لما رفضته. ورتّب العمليات: تطبيع ثم تحقق ثم استخدام، دون فك ترميز إضافي بعد الفحص. وحدّد أحجامًا قصوى لكل مدخل وملف وطلب؛ مدخل بلا حد حجم باب لحجب خدمة واستنزاف ذاكرة.",
      "ترميز المخرجات يحوّل البيانات الخطرة الشكل إلى نص آمن في سياق ظهورها. اسم مستخدم يعرض في HTML يرمّز < و> و& فلا يصبح وسمًا؛ داخل خاصية يرمّز علامات الاقتباس أيضًا؛ في رابط يرمّز URL ويتحقق من مخططه فلا javascript:؛ داخل JavaScript يسلّم كبيانات JSON مرمزة لا ككود مدمج؛ في CSS يقيد بقيم مسموحة. الترميز بحسب السياق، وبمكتبات الإطار الافتراضية التي ترمّز تلقائيًا — وإياك تعطيلها بـraw أو innerHTML إلا بتعقيم صارم وسبب موثق.",
      "التحقق والتعقيم والترميز أدوات مختلفة: التحقق يرفض ما لا يطابق الشكل عند الدخول؛ التعقيم (Sanitization) ينظف HTML غنيًا مسموحًا به جزئيًا كتعليقات منسقة بمكتبة معروفة وقائمة وسوم وصفات؛ الترميز يجعل البيانات نصًا آمنًا عند الخروج. ولا تثق ببيانات «من عندنا»: اسم خزنته قاعدة البيانات قد زرعه مهاجم أمس ليُعرض على مدير اليوم — XSS المخزن يعيش على هذه الثقة. رمّز كل مخرج مهما كان مصدره.",
    ],
    explanationEn: [
      "Good validation asks: what is the only legitimate shape of this data? Age 0–150, well-formed email with max length, order status from known values, positive numeric ID. These are allowlists: anything not explicitly allowed is rejected. Their opposite, blocklists enumerating evil—a banned word here, an alternate encoding there—is a losing race because attackers invent forms you never imagined. Validate on the server always, nearest the data's entry, and reject rather than silently repair what does not match.",
      "Canonicalize before validating: decode URL encoding once with a trusted library, normalize Unicode, trim spaces, so a double-encoded form cannot pass and later decode into what you rejected. Order matters: canonicalize, validate, then use, with no extra decoding after the check. Set maximum sizes for every input, file, and request; unbounded input is a door to denial of service and memory exhaustion.",
      "Output encoding turns dangerous-shaped data into safe text in its display context. A username shown in HTML encodes <, >, & so it cannot become a tag; inside an attribute, quotes too; in a URL, URL-encode and verify the scheme, never javascript:; inside JavaScript, pass as encoded JSON data, not embedded code; in CSS, restrict to allowed values. Encode by context, using framework defaults that auto-escape—and never disable them with raw or innerHTML except with strict sanitization and documented reason.",
      "Validation, sanitization, and encoding are different tools: validation rejects non-conforming input at entry; sanitization cleans partially-allowed rich HTML like formatted comments with a known library and tag/attribute allowlist; encoding makes data safe text at output. And never trust 'our own' data: a name stored in your database may have been planted by an attacker yesterday to display to an admin today—stored XSS lives on that trust. Encode every output whatever its source.",
    ],
    sections: [
      {
        title: {
          ar: "تحقق بقائمة سماح في كود خادمي",
          en: "Allowlist validation in server code",
        },
        paragraphs: {
          ar: [
            "مخطط تحقق واحد لكل مدخل: نوع وطول ونطاق وقيم مسموحة، يرفض الزائد والناقص والمشوه برسالة عامة. مكتبات المخططات في كل لغة تفعل هذا بإعلان واضح قابل للاختبار بدل شروط متناثرة تُنسى.",
            "الحقول الزائدة غير المتوقعة ترفض أو تتجاهل بقائمة سماح حقول، فلا تتسلل role أو isAdmin إلى نموذجك كما رأينا في التعيين الجماعي.",
          ],
          en: [
            "One validation schema per input: type, length, range, allowed values, rejecting excess, shortage, and malformed with a generic message. Schema libraries in every language do this declaratively and testably instead of scattered forgettable conditions.",
            "Unexpected extra fields are rejected or ignored via a field allowlist, so role or isAdmin cannot slip into your model as in mass assignment.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# رسم تحقق قائمة سماح (جانب خادم)\nALLOWED_STATUS = {"pending", "paid", "shipped"}\ndef validate_order(data):\n    if set(data) - {"item_id", "quantity", "status"}:\n        raise ValueError("unexpected field")\n    if not isinstance(data["quantity"], int) or not 1 <= data["quantity"] <= 100:\n        raise ValueError("quantity out of range")\n    if data["status"] not in ALLOWED_STATUS:\n        raise ValueError("unknown status")\n    return data\nprint(validate_order({"item_id": 7, "quantity": 2, "status": "paid"}))',
          explanation: {
            ar: "شكل شرعي واحد معلن، وكل ما عداه مرفوض.",
            en: "One declared legitimate shape; everything else rejected.",
          },
          expectedOutput: "{'item_id': 7, 'quantity': 2, 'status': 'paid'}",
        },
        table: {
          title: {
            ar: "قرار: سياق الظهور وترميزه الواجب",
            en: "Decision: display context and its required encoding",
          },
          headers: {
            ar: ["السياق", "الخطر", "الضابط"],
            en: ["Context", "Risk", "Control"],
          },
          rows: [
            {
              cellsAr: [
                "نص HTML",
                "وسم أو سكربت مزروع",
                "ترميز < > & أو قالب مرمّز تلقائيًا",
              ],
              cellsEn: [
                "HTML text",
                "Planted tag or script",
                "Encode < > & or auto-escaping template",
              ],
            },
            {
              cellsAr: [
                "خاصية HTML",
                "كسر الاقتباس وزرع معالج حدث",
                "ترميز اقتباسات واقتباس الخاصية دائمًا",
              ],
              cellsEn: [
                "HTML attribute",
                "Quote break, event handler plant",
                "Encode quotes, always quote attributes",
              ],
            },
            {
              cellsAr: [
                "رابط href",
                "مخطط javascript: خبيث",
                "قائمة سماح مخططات وترميز URL",
              ],
              cellsEn: [
                "href URL",
                "Malicious javascript: scheme",
                "Scheme allowlist plus URL encoding",
              ],
            },
            {
              cellsAr: [
                "JavaScript",
                "كسر سلسلة وتنفيذ كود",
                "تسليم كبيانات JSON مرمزة لا كود مدمج",
              ],
              cellsEn: [
                "JavaScript",
                "String break, code execution",
                "Pass as encoded JSON data, not embedded code",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ارفض ولا تصلح بصمت",
            en: "Note: reject, do not silently repair",
          },
          body: {
            ar: "قصّ مدخل مشوه وتخزينه يخفي هجومًا ويشوه بيانات؛ الرفض الواضح مع تسجيل المحاولة أنظف أمنيًا.",
            en: "Trimming and storing malformed input hides attacks and corrupts data; clear rejection with logging is cleaner.",
          },
        },
      },
      {
        title: {
          ar: "ترميز بحسب السياق: خمسة سياقات خمس قواعد",
          en: "Encoding by context: five contexts, five rules",
        },
        paragraphs: {
          ar: [
            "نفس النص خطير بشكل مختلف في كل سياق: في HTML وسم، في خاصية كسر اقتباس، في رابط مخطط خبيث، في JavaScript كسر سلسلة، في CSS حقن تعبير. لذلك لا يوجد «ترميز عام» واحد؛ اسأل أين سيظهر هذا بالضبط ثم طبّق قاعدة سياقه بمكتبة الإطار.",
            "القوالب الحديثة ترمّز HTML افتراضيًا؛ الخطر يبدأ عند تجاوزها عمدًا أو بناء HTML بدمج سلاسل يدويًا أو إسناد innerHTML ببيانات مستخدم.",
          ],
          en: [
            "The same text is dangerous differently per context: in HTML a tag, in an attribute a quote break, in a URL a malicious scheme, in JavaScript a string break, in CSS an injected expression. So no single 'general encoding' exists; ask exactly where this will appear, then apply its context rule via framework libraries.",
            "Modern templates auto-escape HTML by default; danger starts when bypassing deliberately, building HTML by manual concatenation, or assigning user data to innerHTML.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "// Toy stand-ins so this sketch runs on its own; production swaps in the real service.\nconst userProvidedName = \"<img src=x onerror=alert(1)>\";\nconst userProvidedUrl = \"javascript:alert(1)\";\nconst el = { textContent: \"\" };\nconst location = { origin: \"https://app.example.com\" };\ntry {\n// سياق يهم: textContent أبدًا يحلّل HTML\nconst name = userProvidedName; // untrusted\n// آمن: متصفح يعامله نصًا نقيًا\nel.textContent = name;\n// خطير: يحلّل وسومًا ومعالجات حدث\n// el.innerHTML = name; // أبدًا ببيانات غير موثوقة\n// لروابط، تحقق قائمة سماح مخطط:\nconst url = new URL(userProvidedUrl, location.origin);\nif (!['https:', 'http:'].includes(url.protocol)) throw new Error('bad scheme');\n} catch (e) {\n  console.log(\"bad scheme (rejected)\");\n}\nconsole.log(\"shown as text:\", el.textContent);",
          explanation: {
            ar: "textContent وفحص مخطط الرابط ضابطا سياق بسيطان وحاسمان.",
            en: "textContent and URL-scheme checks are simple decisive context controls.",
          },
          expectedOutput: "bad scheme (rejected)\nshown as text: <img src=x onerror=alert(1)>",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: innerHTML ببيانات مستخدم باب XSS مفتوح",
            en: "Warning: innerHTML with user data is an open XSS door",
          },
          body: {
            ar: "إن احتجت HTML غنيًا فعقّم بمكتبة معروفة وقائمة وسوم صارمة، واختبر الناتج.",
            en: "If you need rich HTML, sanitize with a known library and strict tag allowlist, and test the output.",
          },
        },
      },
      {
        title: {
          ar: "أخطاء آمنة وحدود حجم وسجلات نظيفة",
          en: "Safe errors, size limits, and clean logs",
        },
        paragraphs: {
          ar: [
            "رسالة الخطأ للمستخدم عامة ومهذبة: «بيانات غير صالحة» دون كشف أسماء جداول أو مسارات ملفات أو نسخة إطار. التفاصيل تذهب لسجل داخلي مقيد الوصول، مع تنقية ما يسجل فلا تتسرب كلمات مرور أو رموز إلى السجلات نفسها.",
            "حدود الحجم على كل مستوى: طول حقل، حجم جسم طلب، عدد عناصر قائمة، حجم ملف مرفوع. الحد يحوّل هجوم استنزاف إلى رفض رخيص مبكر.",
          ],
          en: [
            "User-facing errors stay generic and polite: 'invalid data' without revealing table names, file paths, or framework versions. Details go to access-restricted internal logs, with log sanitization so passwords and tokens never leak into logs themselves.",
            "Size limits at every level: field length, request body size, list item count, upload size. Limits turn exhaustion attacks into cheap early rejections.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Toy stand-ins so this sketch runs on its own; production swaps in the real service.\ndef log_internal(request_id, error_type): pass\n# شكل خطأ آمن: عام خارج، مفصل داخل (معقم)\ndef handle_validation_error(exc, request_id):\n    log_internal(request_id, type(exc).__name__)  # لا أسرار، لا مدخل خام\n    return {\"error\": \"invalid_input\", \"request_id\": request_id}, 400\nprint(handle_validation_error(ValueError(\"bad\"), \"req-1\"))",
          explanation: {
            ar: "خارجيًا رسالة عامة، وداخليًا تفاصيل منقاة للتشخيص.",
            en: "Generic outside, sanitized detail inside for diagnosis.",
          },
          expectedOutput:
            "({'error': 'invalid_input', 'request_id': 'req-1'}, 400)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر التحقق بمدخلات حدية وعدائية الشكل",
            en: "Tip: test validation with boundary and hostile-shaped inputs",
          },
          body: {
            ar: "صفر وسالب وضخم وفارغ ومشفر مزدوج وحقول زائدة: اختبارات وحدة رخيصة تصيد ثغرات غالية.",
            en: "Zero, negative, huge, empty, double-encoded, extra fields: cheap unit tests catch expensive flaws.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قائمة حظر كلمات بدل قائمة سماح شكل",
          en: "Mistake: banned-word blocklist instead of shape allowlist",
        },
        body: {
          ar: "صيغة بديلة واحدة تتجاوز الحظر؛ الشكل الشرعي الوحيد لا يُتجاوز.",
          en: "One alternate form bypasses the ban; the single legitimate shape cannot be bypassed.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: التحقق قبل التطبيع",
          en: "Mistake: validating before canonicalization",
        },
        body: {
          ar: "ترميز مزدوج يمر فحصك ثم يفك لاحقًا لما كنت سترفضه.",
          en: "Double encoding passes your check then decodes into what you would reject.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: الثقة ببيانات قاعدة البيانات عند العرض",
          en: "Mistake: trusting database data at display time",
        },
        body: {
          ar: "XSS المخزن يزرع اليوم ويعرض على مدير غدًا؛ رمّز كل مخرج.",
          en: "Stored XSS plants today, displays to an admin tomorrow; encode every output.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مخطط تحقق لنموذج تسجيل",
          en: "Exercise: validation schema for a registration form",
        },
        prompt: {
          ar: "صمم تحققًا خادميًا لاسم وبريد وعمر ودور مختار من قائمة، مع حدود طول وحقول زائدة مرفوضة ورسائل آمنة.",
          en: "Design server validation for name, email, age, and a role chosen from a list, with length limits, rejected extra fields, and safe messages.",
        },
        requirements: {
          ar: [
            "قاعدة لكل حقل: نوع وطول ونطاق أو قيم.",
            "ثلاث حالات اختبار رفض على الأقل.",
          ],
          en: [
            "A rule per field: type, length, range or values.",
            "At least three rejection test cases.",
          ],
        },
        hint: {
          ar: "الدور المسموح للمستخدم العادي قائمة من قيمة أو قيمتين لا نص حر.",
          en: "The self-chosen role is a list of one or two values, never free text.",
        },
        solution: {
          language: "python",
          code: 'ROLES={"member","author"}  # أبدًا إدارة مختارة ذاتيًا\ndef validate_signup(d):\n    assert set(d)<={"name","email","age","role"}, "extra field"\n    assert 1<=len(d["name"])<=60\n    assert "@" in d["email"] and len(d["email"])<=254\n    assert isinstance(d["age"],int) and 13<=d["age"]<=120\n    assert d["role"] in ROLES\n    return True\nprint(validate_signup({"name":"Sara","email":"s@x.io","age":25,"role":"author"}))',
          explanation: {
            ar: "مخطط معلن يرفض الشكل غير الشرعي قبل أي منطق أعمال.",
            en: "A declared schema rejects illegitimate shapes before business logic.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أصلح عرض تعليقات خطير الشكل",
          en: "Exercise: fix dangerous-shaped comment display",
        },
        prompt: {
          ar: "تعليقات تعرض بـinnerHTML وروابط مؤلفين بلا فحص مخطط. أعد كتابة العرض آمنًا مع إبقاء تنسيق غني محدود إن لزم.",
          en: "Comments render via innerHTML and author links have no scheme check. Rewrite display safely, keeping limited rich formatting if needed.",
        },
        requirements: {
          ar: [
            "نص التعليق يعرض كنص أو معقم بقائمة وسوم.",
            "روابط بمخططات مسموحة فقط.",
          ],
          en: [
            "Comment text as text or sanitized with tag allowlist.",
            "Links with allowed schemes only.",
          ],
        },
        hint: {
          ar: "textContent للنص، ومكتبة تعقيم معروفة للغني، وفحص مخطط للروابط.",
          en: "textContent for text, a known sanitizer for rich, scheme check for links.",
        },
        solution: {
          language: "javascript",
          code: "// تصيير تعليق آمن\nbodyEl.textContent = comment.body; // أبدًا innerHTML ببيانات مستخدم\nconst u = new URL(comment.authorUrl, location.origin);\nif (['https:','http:'].includes(u.protocol)) linkEl.href = u.href;\n// Rich text alternative: sanitize with a vetted library + strict allowlist",
          explanation: {
            ar: "ترميز سياقي يغلق XSS دون قتل تجربة القراءة.",
            en: "Contextual encoding closes XSS without killing reading experience.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قائمة سماح الشكل تهزم قائمة حظر الشر دائمًا.",
      "طبّع ثم تحقق ثم استخدم، بلا فك ترميز بعد الفحص.",
      "الترميز بحسب سياق الظهور لا ترميزًا عامًا واحدًا.",
      "تحقق عند الدخول ورمّز عند الخروج ولا تثق بالمخزن.",
      "أخطاء عامة خارجيًا وتفاصيل منقاة داخليًا.",
    ],
    takeawaysEn: [
      "Shape allowlists always beat evil blocklists.",
      "Canonicalize, validate, use—no decoding after the check.",
      "Encoding follows display context, not one general encoding.",
      "Validate on input, encode on output, trust no stored data.",
      "Generic errors outside, sanitized detail inside.",
    ],
    glossary: [
      {
        term: "قائمة السماح (Allowlist)",
        definition: {
          ar: "قائمة سماح: المسموح صراحة فقط وما عداه مرفوض.",
          en: "Only explicitly allowed passes; the rest is rejected.",
        },
      },
      {
        term: "التطبيع (Canonicalization)",
        definition: {
          ar: "تطبيع الصيغة قبل الفحص لكشف الحيل الشكلية.",
          en: "Normalizing form before checking to expose tricks.",
        },
      },
      {
        term: "ترميز المخرجات (Output encoding)",
        definition: {
          ar: "ترميز مخرجات يجعل البيانات نصًا آمنًا بسياقها.",
          en: "Making data safe text in its display context.",
        },
      },
      {
        term: "التعقيم (Sanitization)",
        definition: {
          ar: "تعقيم HTML غني بقائمة وسوم وصفات مسموحة.",
          en: "Cleaning rich HTML with tag/attribute allowlists.",
        },
      },
      {
        term: "التعيين الجماعي (Mass assignment)",
        definition: {
          ar: "تعيين جماعي: حقول زائدة تتسلل للنموذج.",
          en: "Extra fields slipping into the model.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# قائمة سماح تهزم قائمة حظر\nALLOWED={'pending','paid','shipped'}\nprint('paid' in ALLOWED, 'admin' in ALLOWED)",
    quiz: [
      {
        questionAr: "حقل حالة طلب يقبل أي نص مع حظر كلمة admin فقط. الحكم؟",
        questionEn:
          "An order-status field accepts any text, blocking only the word admin. Verdict?",
        optionsAr: [
          "آمن",
          "آمن مع HTTPS",
          "الحظر يكفي دائمًا",
          "قائمة حظر هشة؛ الصواب قيم مسموحة معدودة",
        ],
        optionsEn: [
          "Safe",
          "Safe with HTTPS",
          "Blocking always suffices",
          "Fragile blocklist; correct is enumerated allowed values",
        ],
        answer: 3,
        explanationAr: "الشكل الشرعي قائمة قيم مغلقة لا حظر كلمة.",
        explanationEn:
          "Legitimate shape is a closed value list, not a banned word.",
      },
      {
        questionAr:
          "مدخل مشفر ترميزًا مزدوجًا مرّ الفحص ثم فُك لاحقًا لشكل خطير. العيب؟",
        questionEn:
          "Double-encoded input passed validation then decoded later into a dangerous shape. The flaw?",
        optionsAr: [
          "طول الحقل",
          "لون الخطأ",
          "التحقق قبل التطبيع أو فك ترميز بعد الفحص",
          "غياب شعار",
        ],
        optionsEn: [
          "Field length",
          "Error color",
          "Validating before canonicalization or decoding after check",
          "Missing logo",
        ],
        answer: 2,
        explanationAr: "الترتيب الصحيح: تطبيع ثم تحقق ثم استخدام بلا فك إضافي.",
        explanationEn:
          "Correct order: canonicalize, validate, use, no extra decoding.",
      },
      {
        questionAr: "اسم مستخدم يعرض داخل خاصية title في HTML. الترميز الواجب؟",
        questionEn:
          "A username displays inside an HTML title attribute. Required encoding?",
        optionsAr: [
          "لا شيء، الاسم من قاعدة بياناتنا",
          "ترميز سياق الخاصية شاملًا الاقتباسات",
          "ترميز URL فقط",
          "حذف الاسم",
        ],
        optionsEn: [
          "None, the name is from our database",
          "Attribute-context encoding including quotes",
          "URL encoding only",
          "Delete the name",
        ],
        answer: 1,
        explanationAr: "السياق يحدد الترميز، ومصدر البيانات لا يعفي منه.",
        explanationEn:
          "Context decides encoding; data source grants no exemption.",
      },
      {
        questionAr: "رسالة خطأ تعرض اسم الجدول ومسار الملف للمستخدم. المشكلة؟",
        questionEn:
          "An error message shows the table name and file path to the user. Problem?",
        optionsAr: [
          "تسريب بنية نظام يساعد المهاجم؛ رسالة عامة وتفاصيل داخلية",
          "لا مشكلة، شفافية",
          "الرسالة قصيرة",
          "تحتاج لونًا أحمر",
        ],
        optionsEn: [
          "Leaking system structure aids attackers; generic outside, detail inside",
          "No problem, transparency",
          "Message too short",
          "Needs red color",
        ],
        answer: 0,
        explanationAr: "الأخطاء المفصلة خريطة مجانية لبنية نظامك.",
        explanationEn:
          "Verbose errors are a free map of your system structure.",
      },
    ],
  },
];
