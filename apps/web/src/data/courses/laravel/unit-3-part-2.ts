import type { CourseLesson } from "@/data/course-types";

export const laravelUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "laravel-security-deep-dive",
    titleAr:
      "أمان `Laravel` العميق: `CSRF` و`XSS` وحقن وإسناد جماعي وتشفير وترويسات",
    titleEn:
      "Deep Laravel security: CSRF, XSS, injection, mass assignment, encryption, and headers",
    summaryAr:
      "أمان تطبيق ويب طبقات متكاملة لا خاصية واحدة: `CSRF` بنماذج موقّعة رمز، و`XSS` بتهريب عرض وتطهير محتوى غني، وحقن `SQL` بمعاملات مهيأة، وإسناد جماعي بقائمة بيضاء، ورفع ملفات متحقق، وتشفير بيانات حساسة بمفتاح تطبيق، وترويسات أمان و`HTTPS`، وتبعيات محدثة وفحص ثغرات. نبني هنا مراجعة أمان منصة كاملة بقائمة فحص قابلة تنفيذ واختبارات أمان آلية لأهم ثغرات.",
    summaryEn:
      "Web application security is integrated layers, not one feature: CSRF with token-signed forms, XSS via output escaping and rich-content sanitization, SQL injection via prepared parameters, mass assignment via whitelists, validated uploads, sensitive-data encryption with the app key, security headers and HTTPS, and updated dependencies with vulnerability scanning. Here we build a complete platform security review with an executable checklist and automated security tests for the top holes.",
    duration: "85 دقيقة",
    source: "https://laravel.com/docs/11.x/security",
    prerequisitesAr: [
      "أمان ويب كورس `PHP` وسياسات وصلاحيات وحدة ثانية.",
      "تهريب `Blade` وتحقق وإسناد جماعي من أساسيات.",
      "مفهوم نموذج تهديد وأدنى صلاحية.",
    ],
    prerequisitesEn: [
      "Web security from the PHP course and unit two policies and authorization.",
      "Blade escaping, validation, and mass assignment from foundations.",
      "Threat model and least-privilege concepts.",
    ],
    objectivesAr: [
      "حماية `CSRF` و`XSS` وحقن بطبقات إطار ووعي حدودها.",
      "إسناد جماعي ورفع ملفات وروابط موقّعة بلا ثغرات كلاسيكية.",
      "تشفير وتجزئة وسرية مفاتيح وبيانات حساسة بتصميم.",
      "ترويسات أمان و`HTTPS` وكوكيز محمية وسياسة محتوى.",
      "تبعيات محدثة وفحص ثغرات ومراجعة أمان قبل إطلاق.",
    ],
    objectivesEn: [
      "CSRF, XSS, and injection protection via framework layers, aware of their limits.",
      "Mass assignment, uploads, and signed URLs without classic holes.",
      "Encryption, hashing, and key/sensitive-data secrecy by design.",
      "Security headers, HTTPS, protected cookies, and content policy.",
      "Updated dependencies, vulnerability scanning, and pre-launch security review.",
    ],
    explanationAr: [
      "إطار `Laravel` يحمل طبقات أمان افتراضية قوية — رمز `CSRF` لكل نموذج ويب، وتهريب `Blade`، ومعاملات استعلام مهيأة في `Eloquent`، وتجزئة كلمات مرور، وكوكيز مشفرة موقّعة — لكن كل طبقة تُهزم بسوء استخدام: خام `{!! !!}` لمدخل مستخدم، واستعلام خام ملصق، وإسناد مفتوح، ورفع بلا تحقق. أمان إطار بداية ممتازة لا شهادة سلامة تطبيقك.",
      "حقن يتنوع: `SQL` بمعاملات مهيأة وربط قيم لا لصق نص، و`XSS` بتهريب افتراضي وتطهير محتوى غني بمكتبة موثوقة وقائمة وسوم بيضاء، و`CSRF` برمز جلسة و`SameSite`، وأوامر نظام بلا تمرير مدخل لقشرة. محتوى غني من مستخدم أخطر سطح: محرر يعرض `HTML` يحتاج تطهيرًا خادميًا صارمًا وسياسة محتوى (`CSP`) تحد سكربتات.",
      "بيانات حساسة تصميم: كلمات مرور تجزئة لا تشفير، ورموز مجزّأة تخزينًا، وحقول حساسة مشفرة بمفتاح تطبيق (`encrypted` cast) مع خطة تدوير مفتاح، وأسرار بيئة خارج `Git`، وسجلات بلا كلمات مرور ورموز وبيانات دفع. أدنى صلاحية لقاعدة بيانات وتخزين وخدمات خارجية، ونسخ احتياطي مشفر مختبر استعادة.",
      "تشغيل آمن: `HTTPS` قسري وترويسات (`HSTS`/`nosniff`/إطار/`CSP`) وكوكيز `Secure`/`HttpOnly`/`SameSite`، وتصحيح معطل إنتاجًا فلا تسرب أخطاء، وتبعيات محدثة بفحص ثغرات (`composer audit`) وتحديثات أمان سريعة، وتحديد معدل ومراقبة محاولات. مراجعة قبل إطلاق بقائمة فحص واختبارات أمان آلية لسياسات وإسناد ورفع وروابط.",
    ],
    explanationEn: [
      "Laravel carries strong default security layers—CSRF token per web form, Blade escaping, prepared query parameters in Eloquent, password hashing, encrypted signed cookies—but each layer is defeated by misuse: raw {!! !!} for user input, glued raw queries, open assignment, unvalidated uploads. Framework security is an excellent start, not a certificate for your application.",
      "Injection varies: SQL via prepared parameters and value binding, never text gluing; XSS via default escaping and rich-content sanitization with a trusted library and tag whitelist; CSRF via session token and SameSite; system commands never passing input to a shell. Rich user content is the most dangerous surface: an editor rendering HTML needs strict server sanitization and a Content Security Policy (CSP) limiting scripts.",
      "Sensitive data is design: passwords hashed not encrypted, tokens hashed at rest, sensitive fields encrypted with the app key (encrypted cast) with a key-rotation plan, environment secrets outside Git, and logs without passwords, tokens, or payment data. Least privilege for database, storage, and external services, and encrypted backups with tested restore.",
      "Secure operations: forced HTTPS and headers (HSTS/nosniff/frame/CSP), Secure/HttpOnly/SameSite cookies, debug off in production so no error leakage, updated dependencies with vulnerability scanning (composer audit) and prompt security updates, rate limiting and attempt monitoring. A pre-launch review with a checklist and automated security tests for policies, assignment, uploads, and links.",
    ],
    sections: [
      {
        title: {
          ar: "محتوى غني مطهّر وسياسة محتوى",
          en: "Sanitized rich content and content policy",
        },
        paragraphs: {
          ar: [
            "مقال بمحرر غني يطهر خادميًا بقائمة وسوم وسمات بيضاء قبل حفظ أو عرض، فلا سكربت ولا معالج حدث يتسلل. سياسة محتوى تحد مصادر سكربت كطبقة ثانية.",
            "تطهير عميل وحده لا يكفي؛ طلب مباشر يتجاوز محررًا لواجهة خادم.",
          ],
          en: [
            "A rich-editor post is server-sanitized with a tag/attribute whitelist before save or render, so no script or event handler slips through. A content policy limits script sources as a second layer.",
            "Client-only sanitization never suffices; a direct request bypasses the editor to the server.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\n// تعقيم جانب خادم بمنقٍ موثوق (مثل HTMLPurifier عبر حزمة)\n// قبل تخزين جسم غني؛ حقول عادية دائمًا مهربة في Blade {{ }}.\n$cleanBody = $purifier->purify($request->validated('body'));\n\n// وسيط SecurityHeaders يضيف CSP (اضبط مصادر لأصولك):\n$response->headers->set('Content-Security-Policy',\n    \"default-src 'self'; script-src 'self'; object-src 'none'; base-uri 'self'\");",
          explanation: {
            ar: "مثال عملي: محتوى غني مطهّر وسياسة محتوى",
            en: "Practical example: Sanitized rich content and content policy",
          },
          expectedOutput:
            "Rich post renders formatting, script and onerror stripped",
        },
        table: {
          title: {
            ar: "قائمة فحص أمان قبل إطلاق",
            en: "Pre-launch security checklist",
          },
          headers: {
            ar: ["السطح", "الحكم", "الدليل"],
            en: ["Surface", "Verdict", "Evidence"],
          },
          rows: [
            {
              cellsAr: [
                "نماذج ويب ومدخلات",
                "`CSRF` وتحقق وتهريب عرض",
                "اختبارات تحقق وبحث خام `{!! !!}` مبرر فقط",
              ],
              cellsEn: [
                "Web forms and input",
                "CSRF, validation, escaped output",
                "Validation tests; raw {!! !!} search, justified only",
              ],
            },
            {
              cellsAr: [
                "استعلامات ورفع وإسناد",
                "معاملات مهيأة وتحقق ملف وقائمة بيضاء",
                "بحث استعلام خام وإسناد مفتوح صفر",
              ],
              cellsEn: [
                "Queries, uploads, assignment",
                "Prepared parameters, file validation, whitelist",
                "Raw-query and open-assignment search: zero",
              ],
            },
            {
              cellsAr: [
                "هوية وصلاحيات ورموز",
                "سياسات وقدرات وتحديد معدل وانتهاء",
                "اختبارات فاعلين ورمز قراءة خضراء",
              ],
              cellsEn: [
                "Identity, permissions, tokens",
                "Policies, abilities, rate limits, expiry",
                "Actor and read-token tests green",
              ],
            },
            {
              cellsAr: [
                "تشغيل وتبعيات وأسرار",
                "`HTTPS` وترويسات وتصحيح معطل وتدقيق تبعيات",
                "فحص ترويسات و`composer audit` نظيف",
              ],
              cellsEn: [
                "Operations, dependencies, secrets",
                "HTTPS, headers, debug off, dependency audit",
                "Header check and clean composer audit",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: محتوى غني أخطر سطح عرض",
            en: "Security: rich content is the most dangerous render surface",
          },
          body: {
            ar: "كل `HTML` مستخدم يعرض خامًا بلا تطهير خادمي وقائمة بيضاء ثغرة `XSS` مخزّنة تنتظر ضحية.",
            en: "Every user HTML rendered raw without server sanitization and whitelist is stored XSS awaiting a victim.",
          },
        },
      },
      {
        title: {
          ar: "تشفير حقول حساسة وتدوير مفتاح",
          en: "Encrypting sensitive fields and key rotation",
        },
        paragraphs: {
          ar: [
            "حقل حساس كرقم هوية يشفر بتحويل `encrypted` بمفتاح تطبيق، وكلمات مرور ورموز تجزئة لا تشفير قابل عكس. تدوير مفتاح بخطة إعادة تشفير ومهلة مفاتيح سابقة.",
            "تسرب مفتاح تطبيق يفك جلسات وحقولًا مشفرة؛ سرية وتدوير ووصول أدنى صلاحية.",
          ],
          en: [
            "A sensitive field like a national id encrypts via the encrypted cast with the app key; passwords and tokens are hashed, not reversibly encrypted. Key rotation with a re-encryption plan and previous-key grace.",
            "App-key leakage decrypts sessions and encrypted fields; secrecy, rotation, and least-privilege access.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\nprotected function casts(): array\n{\n    return [\n        'password' => 'hashed',          // اتجاه واحد، أبدًا فك تشفير\n        'national_id' => 'encrypted',    // قابل عكس بـAPP_KEY، بتصميم\n        'email_verified_at' => 'datetime',\n    ];\n}\n\n// Tokens: stored hashed by Sanctum; plain shown once at issuance.",
          explanation: {
            ar: "مثال عملي: تشفير حقول حساسة وتدوير مفتاح",
            en: "Practical example: Encrypting sensitive fields and key rotation",
          },
          expectedOutput:
            "Sensitive field encrypted at rest; password and tokens hashed",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تشفير بلا خطة مفتاح قفل ذاتي",
            en: "Warning: encryption without a key plan is self-locking",
          },
          body: {
            ar: "فقد مفتاح يعني فقد بيانات مشفرة للأبد؛ نسخ مفتاح آمن وتدوير مختبر قبل اعتماد تشفير واسع.",
            en: "Losing the key means losing encrypted data forever; secure key backup and tested rotation before wide encryption reliance.",
          },
        },
      },
      {
        title: {
          ar: "تدقيق تبعيات ومراجعة قبل إطلاق",
          en: "Dependency audit and pre-launch review",
        },
        paragraphs: {
          ar: [
            "فحص ثغرات تبعيات وتحديثات أمان وبحث شيفرة عن أنماط خطرة: خام عرض واستعلام ملصق وإسناد مفتوح وتصحيح إنتاج.",
            "اختبارات أمان آلية لسياسات ورموز ورفع وروابط تعمل في `CI` فلا تراجع صامت.",
          ],
          en: [
            "Vulnerability scanning, security updates, and code search for dangerous patterns: raw output, glued queries, open assignment, production debug.",
            "Automated security tests for policies, tokens, uploads, and links run in CI so no silent regression.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "composer audit\ngrep -rn '{!!' resources/views/ || true        # كل مبرر + معقم\ngrep -rn 'guarded = \\[\\]' app/Models/ || true  # توقع لا حساس\ngrep -rn 'whereRaw' app/ || true               # كل مُعامَل، مراجع\n# Production: APP_DEBUG=false, HTTPS forced, headers verified",
          explanation: {
            ar: "مثال عملي: تدقيق تبعيات ومراجعة قبل إطلاق",
            en: "Practical example: Dependency audit and pre-launch review",
          },
          expectedOutput:
            "Audit clean or patched; dangerous patterns zero or justified",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أمان عادة دفع لا مشروع إطلاق",
            en: "Tip: security is a push habit, not a launch project",
          },
          body: {
            ar: "تدقيق تبعيات واختبارات أمان في `CI` كل دفع أرخص من مراجعة ذعر قبل إطلاق.",
            en: "Dependency audit and security tests in CI on every push are cheaper than a panic review before launch.",
          },
        },
      },
      {
        title: {
          ar: "مراجعة أمان بيدك: خمسة فحوص قبل الإطلاق",
          en: "Hands-on security review: five checks before launch",
        },
        paragraphs: {
          ar: [
            "نفّذ هذه الفحوص الخمسة على منصتك بنفسك قبل أي إطلاق. أولًا ابحث في القوالب عن العرض الخام {!! !!}؛ كل نتيجة يجب أن تكون لمحتوى مطهّر خادميًا ومبررة كتابة، وغير ذلك ثغرة XSS تنتظر أول تعليق خبيث. ثانيًا جرّب نموذجًا بلا رمز CSRF عبر curl؛ يجب أن يُرفض بـ419، فإذا مرّ فحمايتك معطلة. ثالثًا حاول إسناد حقل is_admin عند التسجيل؛ يجب أن يُتجاهل لأن قائمة الإسناد البيضاء لا تشمله. رابعًا افتح صفحة خطأ في بيئة الإنتاج وتأكد أنها لا تعرض مسارات ملفات ولا استعلامات، لأن APP_DEBUG مفعّلًا في الإنتاج يهدي المهاجم خريطة تطبيقك.",
            "خامسًا شغّل composer audit وعالج كل ثغرة معروفة في تبعياتك، فأغلب اختراقات التطبيقات الصغيرة تأتي من مكتبة قديمة لا من شيفرتك. ثم حوّل الفحوص اليدوية إلى اختبارات آلية تعمل في CI: اختبار سياسة، واختبار إسناد، واختبار رفع متنكّر، واختبار رابط خاص لغريب. المراجعة اليدوية مرة واحدة تنسى، والاختبار الآلي يحرس كل دفع. وتذكّر أن الأمان طبقات: تهريب Blade وتطهير المحتوى الغني وسياسة محتوى CSP وترويسات وHTTPS، فإذا سقطت طبقة أمسكت أخرى، وهذا هو معنى الدفاع بعمق عمليًا لا شعاريًا.",
          ],
          en: [
            "Run these five checks on your platform yourself before any launch. First, search templates for raw output {!! !!}; every hit must be for server-sanitized content and justified in writing, otherwise it is an XSS hole awaiting the first malicious comment. Second, submit a form without a CSRF token via curl; it must be refused with 419, and if it passes your protection is disabled. Third, try assigning an is_admin field at registration; it must be ignored because the mass-assignment whitelist does not include it. Fourth, open an error page in production and confirm it shows no file paths or queries, because APP_DEBUG enabled in production hands an attacker a map of your application.",
            "Fifth, run composer audit and fix every known vulnerability in your dependencies, since most small-application breaches come from an old library, not your code. Then turn the manual checks into automated tests running in CI: a policy test, a mass-assignment test, a disguised-upload test, and a private-link-for-stranger test. A one-time manual review is forgotten; an automated test guards every push. Remember security is layers: Blade escaping, rich-content sanitization, a Content Security Policy, headers, and HTTPS, so if one layer falls another catches it, and that is defense in depth in practice, not as a slogan.",
          ],
        },
        code: {
          language: "bash",
          snippet: "grep -rn '{!!' resources/views/        # each hit: sanitized + justified?\ncurl -s -o /dev/null -w \"%{http_code}\\n\" -X POST http://localhost:8000/posts \\\n  -d \"title=x&body=y\"                    # no CSRF token -> expect 419\ncomposer audit                          # known dependency vulnerabilities\n# production .env: APP_DEBUG=false, APP_ENV=production, HTTPS forced",
          explanation: {
            ar: "البحث عن العرض الخام يكشف أسطح XSS، وطلب بلا رمز يثبت حماية CSRF، وتدقيق التبعيات يغلق ثغرات المكتبات، وإطفاء التصحيح يمنع تسرب خريطة التطبيق.",
            en: "Searching for raw output exposes XSS surfaces, a tokenless request proves CSRF protection, dependency auditing closes library holes, and disabling debug prevents leaking your application's map.",
          },
          expectedOutput: "grep {!! -> 1 hit, rich body, sanitized server-side, justified\nPOST without token -> 419 Page Expired\ncomposer audit -> No security vulnerability advisories found",
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: ثقة أمان إطار بلا مراجعة استخدام",
          en: "Mistake: trusting framework security without reviewing usage",
        },
        body: {
          ar: "خام عرض واستعلام ملصق وإسناد مفتوح تهزم طبقات افتراضية؛ بحث أنماط خطرة واختبارات أمان.",
          en: "Raw output, glued queries, and open assignment defeat default layers; dangerous-pattern search and security tests.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: أسرار في `Git` أو سجلات",
          en: "Mistake: secrets in Git or logs",
        },
        body: {
          ar: "مفتاح ورموز وكلمات مرور مسربة تفتح تطبيقًا؛ بيئة خارج مستودع وسجلات منقحة وتدوير عند شك.",
          en: "Leaked keys, tokens, and passwords open the app; environment outside repo, redacted logs, rotation on suspicion.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تصحيح مفعل إنتاجًا",
          en: "Mistake: debug enabled in production",
        },
        body: {
          ar: "صفحات أخطاء تسرب مسارات وإعدادات وبيانات؛ `APP_DEBUG=false` ومراقبة أخطاء خاصة.",
          en: "Error pages leak paths, config, and data; APP_DEBUG=false and private error monitoring.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بحث أنماط خطرة وإصلاحها",
          en: "Exercise: dangerous-pattern hunt and fix",
        },
        prompt: {
          ar: "ابحث مشروعك عن خام عرض واستعلام خام وإسناد مفتوح ورفع بلا تحقق، وأصلح أو برر كل موضع كتابة.",
          en: "Search your project for raw output, raw queries, open assignment, and unvalidated uploads; fix or justify each in writing.",
        },
        requirements: {
          ar: ["صفر مواضع غير مبررة في تقرير.", "اختبار أمان لكل إصلاح حساس."],
          en: [
            "Zero unjustified locations in the report.",
            "A security test per sensitive fix.",
          ],
        },
        hint: {
          ar: "بحث نصي بداية، مراجعة سياق كل موضع حكم نهائي.",
          en: "Text search starts; context review of each location is the final judgment.",
        },
        solution: {
          language: "bash",
          code: "grep -rn '{!!' resources/views/\ngrep -rnE 'whereRaw|DB::raw|selectRaw' app/\ngrep -rn 'guarded' app/Models/\ngrep -rn '->all()' app/Http/Controllers/",
          explanation: {
            ar: "سطح خطر معروف ومحكوم لا مخفي.",
            en: "A known, governed danger surface, not a hidden one.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختبارات أمان فاعلين ورموز",
          en: "Exercise: actor and token security tests",
        },
        prompt: {
          ar: "حوّل قائمة فحص أمان لاختبارات: غير مالك ورمز قراءة ورفع متنكر ورابط منتهٍ كلها مرفوضة.",
          en: "Turn the security checklist into tests: non-owner, read token, disguised upload, and expired link all denied.",
        },
        requirements: {
          ar: [
            "كل رفض حالة صحيحة `403`/`422`/انتهاء.",
            "تعمل في `CI` عند كل دفع.",
          ],
          en: [
            "Each denial with correct status 403/422/expiry.",
            "Running in CI on every push.",
          ],
        },
        hint: {
          ar: "اختبار أمان مكتوب مرة يحرس كل تغيير قادم.",
          en: "A security test written once guards every coming change.",
        },
        solution: {
          language: "php",
          code: "<?php\nit('rejects a disguised executable upload', function () {\n    $user = User::factory()->create();\n    $file = UploadedFile::fake()->create('photo.jpg', 10, 'application/x-php');\n\n    $this->actingAs($user)->post(route('posts.store'), [\n        'title' => 'x', 'slug' => 'x', 'body' => str_repeat('a ', 30),\n        'cover' => $file,\n    ])->assertSessionHasErrors('cover');\n});",
          explanation: {
            ar: "ثغرات كلاسيكية محروسة آليًا بلا ذاكرة بشرية.",
            en: "Classic holes guarded automatically without human memory.",
          },
        },
      },
    ],
    takeawaysAr: [
      "طبقات إطار قوية تهزمها أنماط استخدام خطرة معروفة.",
      "محتوى غني يطهر خادميًا بقائمة بيضاء وسياسة محتوى.",
      "كلمات مرور ورموز تجزئة، وحقول حساسة تشفير بخطة مفتاح.",
      "تشغيل آمن: `HTTPS` وترويسات وكوكيز وتصحيح معطل وتبعيات مدققة.",
      "قائمة فحص واختبارات أمان في `CI` عادة كل دفع.",
    ],
    takeawaysEn: [
      "Strong framework layers are defeated by known dangerous usage patterns.",
      "Rich content is server-sanitized with a whitelist and content policy.",
      "Passwords and tokens hashed; sensitive fields encrypted with a key plan.",
      "Secure operations: HTTPS, headers, cookies, debug off, audited dependencies.",
      "Checklist and security tests in CI as an every-push habit.",
    ],
    glossary: [
      {
        term: "CSRF",
        definition: {
          ar: "تزوير طلب عبر موقع يستغل جلسة مسجل بلا رمز نموذج.",
          en: "Cross-site request forgery exploiting a logged-in session without a form token.",
        },
      },
      {
        term: "XSS",
        definition: {
          ar: "حقن سكربت في عرض يصيب متصفحات زوار.",
          en: "Script injection in rendering hitting visitors' browsers.",
        },
      },
      {
        term: "SQL Injection",
        definition: {
          ar: "حقن استعلام بمدخل ملصق بدل معامل مهيأ مربوط.",
          en: "Query injection via glued input instead of a bound prepared parameter.",
        },
      },
      {
        term: "CSP",
        definition: {
          ar: "سياسة محتوى تحد مصادر سكربت وموارد صفحة.",
          en: "Content Security Policy limiting page script and resource sources.",
        },
      },
      {
        term: "Dependency Audit",
        definition: {
          ar: "فحص تبعيات عن ثغرات معروفة وتحديثات أمان.",
          en: "Scanning dependencies for known vulnerabilities and security updates.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// مصغر PHP نقي: هروب وربط محضر وفحص رمز CSRF.\nfunction e(string $v): string\n{\n    return htmlspecialchars($v, ENT_QUOTES, 'UTF-8');\n}\n\n$comment = '<script>alert(1)</script>';\necho 'escaped: ', e($comment), PHP_EOL;\n\n// عبارة محضرة: قيمة مربوطة، أبدًا ملصقة في نص SQL.\n$pdo = new PDO('sqlite::memory:');\n$pdo->exec('CREATE TABLE users (id INTEGER PRIMARY KEY, email TEXT)');\n$pdo->exec(\"INSERT INTO users (email) VALUES ('a@example.com')\");\n$stmt = $pdo->prepare('SELECT COUNT(*) FROM users WHERE email = ?');\n$stmt->execute([\"' OR '1'='1\"]); // محاولة حقن كبيانات\necho 'injection matches: ', $stmt->fetchColumn(), PHP_EOL;\n\n$sessionToken = bin2hex(random_bytes(16));\nvar_dump(hash_equals($sessionToken, $sessionToken)); // فحص CSRF، زمن ثابت\nvar_dump(hash_equals($sessionToken, 'forged'));",
    quiz: [
      {
        questionAr:
          "محتوى غني مستخدم يعرض خامًا فظهر سكربت للزوار. طبقات العلاج؟",
        questionEn:
          "Rich user content renders raw and a script appeared to visitors. The cure layers?",
        optionsAr: [
          "تطهير متصفح فقط",
          "إخفاء محتوى غني",
          "تطهير خادمي بقائمة بيضاء وسياسة محتوى، وتهريب ما عداه",
          "كاش صفحة",
        ],
        optionsEn: [
          "Browser sanitization only",
          "Hide rich content",
          "Server sanitization with whitelist and CSP, escape everything else",
          "Page cache",
        ],
        answer: 2,
        explanationAr: "خادم يطهر، وسياسة محتوى طبقة ثانية.",
        explanationEn: "Server sanitizes; CSP is a second layer.",
      },
      {
        questionAr: "استعلام خام يلصق بحث مستخدم في نص `SQL`. الخطر والعلاج؟",
        questionEn:
          "A raw query glues user search into SQL text. Risk and cure?",
        optionsAr: [
          "بطء فقط",
          "كاش استعلام",
          "فهرس إضافي",
          "حقن `SQL`؛ معاملات مهيأة وربط قيم دائمًا",
        ],
        optionsEn: [
          "Only slowness",
          "Query cache",
          "An extra index",
          "SQL injection; prepared parameters and value binding always",
        ],
        answer: 3,
        explanationAr: "قيمة بيانات لا شيفرة استعلام أبدًا.",
        explanationEn: "A value is data, never query code.",
      },
      {
        questionAr: "مفتاح تطبيق تسرب في مستودع. إجراءات فورية؟",
        questionEn: "The app key leaked in a repository. Immediate actions?",
        optionsAr: [
          "تدوير مفتاح وإلغاء جلسات ورموز ومراجعة بيانات مشفرة وسجلات وصول",
          "حذف ملف من مستودع فقط",
          "تجاهل إن كان مستودعًا خاصًا",
          "تغيير اسم تطبيق",
        ],
        optionsEn: [
          "Rotate key, revoke sessions/tokens, review encrypted data and access logs",
          "Only delete the file from repo",
          "Ignore if the repo is private",
          "Rename the app",
        ],
        answer: 0,
        explanationAr: "سر مسرب يعد مكشوفًا؛ تدوير وإلغاء ومراجعة.",
        explanationEn: "A leaked secret is exposed; rotate, revoke, review.",
      },
      {
        questionAr: "تصحيح إنتاج مفعل وصفحات أخطاء تعرض إعدادات. الحكم؟",
        questionEn:
          "Production debug enabled and error pages show configuration. The verdict?",
        optionsAr: [
          "مفيد لمستخدمين",
          "تسرب معلومات؛ عطّل تصحيحًا وراقب أخطاء خاصة",
          "يسرّع تطبيقًا",
          "يحمي من حقن",
        ],
        optionsEn: [
          "Useful for users",
          "Information leakage; disable debug and monitor errors privately",
          "Speeds the app",
          "Protects from injection",
        ],
        answer: 1,
        explanationAr: "أخطاء للمطورين في مراقبة خاصة لا للزوار.",
        explanationEn:
          "Errors for developers in private monitoring, not visitors.",
      },
    ],
  },
  {
    slug: "laravel-deployment-ci-monitoring",
    titleAr:
      "النشر و`CI/CD` والمراقبة: من دفع شيفرة إلى إنتاج مراقب قابل تراجع",
    titleEn:
      "Deployment, CI/CD, and monitoring: from code push to monitored, rollback-ready production",
    summaryAr:
      "نشر `Laravel` إنتاجيًا عملية مؤتمتة قابلة تكرار وتراجع: خادم `Nginx` و`PHP-FPM` أو منصة مدارة (`Forge`/`Vapor`/حاويات)، وخط `CI` يختبر ويفحص ويدقق، ونشر بلا توقف بهجرات آمنة وكاش مبني وعمال يعاد تشغيلهم، ومراقبة أخطاء وأداء وطوابير وتنبيهات، ونسخ احتياطي مختبر استعادة. نبني هنا خط نشر منصة كامل من دفع إلى إنتاج مراقب، بقائمة إطلاق وتراجع مجرب.",
    summaryEn:
      "Production Laravel deployment is an automated, repeatable, rollback-ready process: Nginx and PHP-FPM server or a managed platform (Forge/Vapor/containers), a CI pipeline testing, checking, and auditing, zero-downtime deployment with safe migrations, built caches, and restarted workers, error/performance/queue monitoring with alerts, and tested-restore backups. Here we build a complete platform deployment pipeline from push to monitored production, with a launch checklist and rehearsed rollback.",
    duration: "85 دقيقة",
    source: "https://laravel.com/docs/11.x/deployment",
    prerequisitesAr: [
      "اختبار وأداء وأمان دروس وحدة الإنتاج السابقة.",
      "`Git` وفروع وطلبات دمج من كورس `Git/GitHub`.",
      "بيئات تطوير واختبار وإنتاج منفصلة أسرارًا وبيانات.",
    ],
    prerequisitesEn: [
      "Testing, performance, and security from previous production lessons.",
      "Git, branches, and pull requests from the Git/GitHub course.",
      "Development, test, and production environments separated in secrets and data.",
    ],
    objectivesAr: [
      "بيئة إنتاج `Nginx`/`PHP-FPM` أو مدارة باختيار مبرر كلفة وتشغيل.",
      "خط `CI`: اختبار وتحليل ثابت وتدقيق تبعيات وبناء أصول.",
      "نشر بلا توقف بهجرات آمنة وكاش وعمال وجدولة مضبوطة.",
      "مراقبة أخطاء وأداء وطوابير وسجلات وتنبيهات قابلة فعل.",
      "نسخ احتياطي وتراجع مجربان قبل حاجة حقيقية.",
    ],
    objectivesEn: [
      "Production Nginx/PHP-FPM or managed environment by justified cost/operations choice.",
      "CI pipeline: tests, static analysis, dependency audit, asset build.",
      "Zero-downtime deployment with safe migrations, caches, workers, and scheduler set.",
      "Error, performance, queue, and log monitoring with actionable alerts.",
      "Backups and rollback rehearsed before real need.",
    ],
    explanationAr: [
      "اختيار بيئة نشر مفاضلة تشغيل: خادم `Nginx`+`PHP-FPM` بتحكم كامل وكلفة إدارة، و`Forge` يدير خوادمك بنشر وشهادات وعمال بلا ألم، و`Vapor` بلا خادم على `AWS` بتوسع تلقائي وقيود نموذج، وحاويات `Docker` بتوحيد بيئات وكلفة تنسيق. لا اختيار صحيح مطلقًا؛ فريق وحركة وميزانية وخبرة تشغيل تقرر، ومنصة مدارة غالبًا أرخص من وقت مهندس يدير خادمًا هشًا.",
      "خط `CI` عند كل دفع وطلب دمج: تثبيت تبعيات مقفلة، واختبارات، وتحليل ثابت (`PHPStan`/تنسيق)، وتدقيق ثغرات، وبناء أصول واجهة، فيمنع دمج مكسور قبل إنتاج. نشر (`CD`) بعد دمج رئيسي بموافقة أو تلقائيًا حسب نضج فريق: سحب شيفرة، وتبعيات إنتاج، وهجرات، وبناء أصول وكاش، وإعادة تشغيل عمال طوابير و`Octane` إن وجد، وفحص صحة بعد نشر.",
      "هجرات نشر آمنة توافق خلفيًا: إضافة عمود قبل شيفرة تستخدمه، وحذف بعد شيفرة تركته، فلا نافذة كسر بين شيفرة قديمة وجديدة أثناء نشر بلا توقف. نشر ذري بمجلدات إصدار ورابط رمزي أو منصة مدارة يتيح تراجعًا فوريًا لإصدار سابق، وهجرة مدمرة لا تتراجع بسهولة فتخطط بمراحل. فحص صحة `/up` وصفحة حقيقية وطابور بعد كل نشر.",
      "مراقبة إنتاج عيون لا رفاهية: تتبع أخطاء (`Sentry`/`Flare`) بتنبيه، وأداء واستعلامات بطيئة، وطوابير تراكم وفشل، وسجلات مجمعة منقحة أسرار، وفحص توفر خارجي. نسخ احتياطي قاعدة وملفات مجدول مشفر خارج خادم، واستعادة مجربة دوريًا بزمن مقاس؛ نسخ لم يختبر استعادة أمل لا خطة. قائمة إطلاق وتراجع مكتوبة قبل حاجة ذعر.",
    ],
    explanationEn: [
      "Deployment environment choice is an operations trade-off: Nginx+PHP-FPM server with full control and management cost, Forge managing your servers with deployment, certificates, and workers painlessly, Vapor serverless on AWS with auto-scaling and model constraints, and Docker containers with environment uniformity and orchestration cost. No absolutely right choice; team, traffic, budget, and operations experience decide, and a managed platform is often cheaper than engineer time managing a fragile server.",
      "CI pipeline on every push and pull request: locked dependency install, tests, static analysis (PHPStan/formatting), vulnerability audit, and frontend asset build, preventing broken merges before production. CD after main merge, approved or automatic by team maturity: pull code, production dependencies, migrations, asset and cache builds, queue worker and Octane restarts if present, and post-deploy health check.",
      "Safe deploy migrations are backward-compatible: add a column before code uses it, remove after code leaves it, so no breakage window between old and new code during zero-downtime deployment. Atomic deployment with release folders and a symlink, or a managed platform, enables instant rollback to a previous release; a destructive migration does not roll back easily, so plan in stages. Health-check /up, a real page, and the queue after every deploy.",
      "Production monitoring is eyes, not luxury: error tracking (Sentry/Flare) with alerts, performance and slow queries, queue backlog and failures, aggregated secret-redacted logs, and external uptime checks. Scheduled encrypted database and file backups off-server, with periodically rehearsed restore in measured time; an untested backup is hope, not a plan. A written launch and rollback checklist before panic need.",
    ],
    sections: [
      {
        title: {
          ar: "خط `CI` يمنع دمج مكسور",
          en: "A CI pipeline preventing broken merges",
        },
        paragraphs: {
          ar: [
            "كل دفع يشغّل اختبارات وتحليلًا وتدقيقًا وبناء أصول بتبعيات مقفلة، فلا يصل رئيسي إلا أخضر. زمن خط معقول بتوازٍ وكاش تبعيات.",
            "أسرار `CI` في خزنة المنصة لا شيفرة، وصلاحيات أدنى لخط نشر.",
          ],
          en: [
            "Every push runs tests, analysis, audit, and asset build with locked dependencies, so only green reaches main. Reasonable pipeline time via parallelism and dependency caching.",
            "CI secrets in the platform vault, not code, with least-privilege deploy permissions.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# .github/workflows/ci.yml (abridged)\nname: CI\non: [push, pull_request]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: shivammathur/setup-php@v2\n        with: { php-version: '8.3', extensions: mbstring, pdo_sqlite }\n      - run: composer install --no-interaction --prefer-dist\n      - run: cp .env.example .env && php artisan key:generate\n      - run: php artisan test --parallel\n      - run: vendor/bin/phpstan analyse --no-progress\n      - run: composer audit",
          explanation: {
            ar: "مثال عملي: خط `CI` يمنع دمج مكسور",
            en: "Practical example: A CI pipeline preventing broken merges",
          },
          expectedOutput:
            "Red pipeline blocks merge; green is the merge contract",
        },
        table: {
          title: {
            ar: "قرار: بيئة نشر `Laravel`؟",
            en: "Decision: which Laravel deployment environment?",
          },
          headers: {
            ar: ["الحالة", "الحكم", "السبب"],
            en: ["Situation", "Verdict", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "فريق صغير يريد نشرًا بلا إدارة خادم",
                "`Forge` على خادم سحابي",
                "نشر وشهادات وعمال مدارة بتحكم خادم",
              ],
              cellsEn: [
                "Small team wanting deployment without server management",
                "Forge on a cloud server",
                "Managed deploy, certificates, workers with server control",
              ],
            },
            {
              cellsAr: [
                "حركة متذبذبة وتوسع تلقائي `AWS`",
                "`Vapor` بلا خادم",
                "دفع حسب استخدام وقيود نموذج معروفة",
              ],
              cellsEn: [
                "Spiky traffic and AWS auto-scaling",
                "Vapor serverless",
                "Pay per use with known model constraints",
              ],
            },
            {
              cellsAr: [
                "تحكم كامل وخبرة تشغيل وميزانية ضيقة",
                "`Nginx` + `PHP-FPM` يدوي مضبوط",
                "كلفة مال أقل وكلفة وقت إدارة أعلى",
              ],
              cellsEn: [
                "Full control, ops experience, tight budget",
                "Tuned manual Nginx + PHP-FPM",
                "Lower money cost, higher management-time cost",
              ],
            },
            {
              cellsAr: [
                "بيئات موحدة فرق وحاويات قائمة",
                "`Docker` بتنسيق مناسب حجم",
                "توحيد بيئة بكلفة تنسيق ومراقبة",
              ],
              cellsEn: [
                "Unified team environments, existing containers",
                "Docker with size-appropriate orchestration",
                "Environment uniformity at orchestration cost",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: خط سريع يعمل، بطيء يُتجاوز",
            en: "Tip: a fast pipeline runs; a slow one gets bypassed",
          },
          body: {
            ar: "توازٍ وكاش تبعيات واختبارات حتمية تبقي خطًا دقائق لا ساعة فيحترمه فريق.",
            en: "Parallelism, dependency caching, and deterministic tests keep the pipeline minutes, not an hour, so the team respects it.",
          },
        },
      },
      {
        title: {
          ar: "نشر ذري بهجرات آمنة وعمال",
          en: "Atomic deployment with safe migrations and workers",
        },
        paragraphs: {
          ar: [
            "إصدار جديد مجلد مستقل، تبعيات وهجرات متوافقة وبناء وكاش، ثم تبديل رابط وفحص صحة وإعادة عمال. فشل أي خطوة يبقي إصدارًا قديمًا حيًا.",
            "عمال طوابير يعاد تشغيلهم بعد نشر فلا شيفرة قديمة تعالج مهام جديدة الشكل.",
          ],
          en: [
            "A new release in its own folder, dependencies, compatible migrations, build and caches, then symlink switch, health check, and worker restart. Any step failing keeps the old release live.",
            "Queue workers restart after deploy so no old code processes new-shaped jobs.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# مخطط سكربت نشر (Forge/Envoyer/ذرّي يدوي)\ngit pull origin main\ncomposer install --no-dev --optimize-autoloader\nnpm ci && npm run build\nphp artisan migrate --force\nphp artisan config:cache && php artisan route:cache && php artisan view:cache\nphp artisan queue:restart\nphp artisan octane:reload   # إن Octane\ncurl -fs https://example.com/up",
          explanation: {
            ar: "مثال عملي: نشر ذري بهجرات آمنة وعمال",
            en: "Practical example: Atomic deployment with safe migrations and workers",
          },
          expectedOutput: "New release live, health green, workers on new code",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: هجرة مدمرة ونشر بلا توقف يتصادمان",
            en: "Warning: destructive migrations and zero-downtime collide",
          },
          body: {
            ar: "حذف عمود تستخدمه شيفرة قديمة أثناء تبديل يكسر طلبات؛ مراحل توافق خلفي قبل حذف نهائي.",
            en: "Dropping a column old code uses during switch breaks requests; backward-compatible stages before final removal.",
          },
        },
      },
      {
        title: {
          ar: "مراقبة ونسخ وتراجع مجرب",
          en: "Monitoring, backups, and rehearsed rollback",
        },
        paragraphs: {
          ar: [
            "أخطاء بتنبيه، وطوابير تراكم وفشل، وتوفر خارجي، وسجلات منقحة. نسخ قاعدة وملفات مشفر خارج خادم واستعادة مجربة بزمن مقاس.",
            "تراجع إصدار سابق بخطوة موثقة مجربة، وهجرات مدمرة بخطة مراحل لا أمل عكسي.",
          ],
          en: [
            "Errors with alerts, queue backlog and failures, external uptime, redacted logs. Encrypted database and file backups off-server with rehearsed, timed restore.",
            "Rollback to a previous release by a documented rehearsed step; destructive migrations by staged plan, not reverse hope.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# انضباط صحة + نسخ احتياطي\ncurl -fs https://example.com/up\nphp artisan queue:failed\n# نسخ احتياطية مشفرة مجدولة خارج خادم؛ تمرين استعادة ربع سنوي موقّت\n# Rollback: switch release symlink back + queue:restart + health check",
          explanation: {
            ar: "مثال عملي: مراقبة ونسخ وتراجع مجرب",
            en: "Practical example: Monitoring, backups, and rehearsed rollback",
          },
          expectedOutput:
            "Incidents detected by alerts, recovery rehearsed not improvised",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: نسخ لم يختبر استعادة أمل",
            en: "Note: an untested backup is hope",
          },
          body: {
            ar: "استعادة دورية لبيئة معزولة بزمن مقاس تثبت خطة؛ اكتشاف نسخ فاسد يوم كارثة فوات أوان.",
            en: "Periodic restore to an isolated environment in measured time proves the plan; discovering corrupt backups on disaster day is too late.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نشر يدوي غير قابل تكرار",
          en: "Mistake: manual non-repeatable deployment",
        },
        body: {
          ar: "خطوات منسية وبيئات متناقضة وذعر تراجع؛ خط مؤتمت وقائمة إطلاق مكتوبة.",
          en: "Forgotten steps, contradictory environments, rollback panic; an automated pipeline and written launch checklist.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: هجرة مدمرة مع شيفرة جديدة دفعة واحدة",
          en: "Mistake: a destructive migration with new code at once",
        },
        body: {
          ar: "شيفرة قديمة تنكسر أثناء تبديل؛ مراحل توافق خلفي إضافة ثم استخدام ثم حذف.",
          en: "Old code breaks during switch; backward-compatible stages: add, use, then remove.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إنتاج بلا مراقبة ونسخ مجرب",
          en: "Mistake: production without monitoring and rehearsed backups",
        },
        body: {
          ar: "عطل يكتشفه مستخدم واستعادة تكتشف فسادها يوم كارثة؛ تنبيهات واستعادة دورية.",
          en: "Users discover outages and restore discovers corruption on disaster day; alerts and periodic restore.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خط `CI` كامل",
          en: "Exercise: a complete CI pipeline",
        },
        prompt: {
          ar: "ابنِ خطًا باختبار وتحليل وتدقيق وبناء أصول، واكسره عمدًا باختبار فاشل فتأكد منع دمج.",
          en: "Build a pipeline with tests, analysis, audit, and asset build; deliberately break it with a failing test and confirm merge blocking.",
        },
        requirements: {
          ar: [
            "تبعيات مقفلة وإصدار `PHP` مطابق إنتاج.",
            "زمن خط دقائق بتوازٍ وكاش.",
          ],
          en: [
            "Locked dependencies and PHP version matching production.",
            "Pipeline time in minutes via parallelism and caching.",
          ],
        },
        hint: {
          ar: "حماية فرع رئيسي باشتراط خط أخضر في منصة `Git`.",
          en: "Protect the main branch requiring a green pipeline in the Git platform.",
        },
        solution: {
          language: "bash",
          code: "# تحقق محليًا ما يشغّله CI:\nphp artisan test --parallel\nvendor/bin/phpstan analyse\ncomposer audit\nnpm run build",
          explanation: {
            ar: "رئيسي أخضر دائمًا عقد فريق لا أمنية.",
            en: "Always-green main as a team contract, not a wish.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تراجع واستعادة مجربان",
          en: "Exercise: rehearsed rollback and restore",
        },
        prompt: {
          ar: "انشر إصدارًا تجريبيًا وتراجع عنه، واستعد نسخة احتياطية لبيئة معزولة بزمن مقاس ووثّق خطوات.",
          en: "Deploy a trial release and roll it back; restore a backup to an isolated environment in measured time and document steps.",
        },
        requirements: {
          ar: [
            "زمن تراجع واستعادة مقاسان مكتوبان.",
            "بيانات وملفات مستعادة مفحوصة سلامة.",
          ],
          en: [
            "Measured rollback and restore times written down.",
            "Restored data and files integrity-checked.",
          ],
        },
        hint: {
          ar: "تجربة بلا ضغط كارثة تكشف ثغرات خطة بأمان.",
          en: "A no-disaster-pressure rehearsal safely exposes plan gaps.",
        },
        solution: {
          language: "markdown",
          code: "Rollback drill: release v42 -> v41 in 2m10s, health green, queue restarted.\nRestore drill: backup 2026-12-27 restored isolated in 18m, posts/files verified.\nGaps found: worker restart missing from checklist -> fixed.",
          explanation: {
            ar: "استرداد مثبت بزمن لا خطة ورقية.",
            en: "Recovery proven by time, not a paper plan.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بيئة نشر مفاضلة فريق وحركة وميزانية وتشغيل لا عقيدة.",
      "`CI` أخضر عقد دمج: اختبار وتحليل وتدقيق وبناء.",
      "نشر ذري بهجرات متوافقة خلفيًا وكاش وعمال وفحص صحة.",
      "مراقبة أخطاء وطوابير وتوفر بتنبيهات قابلة فعل.",
      "نسخ وتراجع مجربان بزمن مقاس قبل كارثة.",
    ],
    takeawaysEn: [
      "Deployment environment trades team, traffic, budget, and operations—not doctrine.",
      "Green CI is the merge contract: tests, analysis, audit, build.",
      "Atomic deployment with backward-compatible migrations, caches, workers, health check.",
      "Error, queue, and uptime monitoring with actionable alerts.",
      "Backups and rollback rehearsed in measured time before disaster.",
    ],
    glossary: [
      {
        term: "CI/CD",
        definition: {
          ar: "تكامل ونشر مستمران بخط مؤتمت اختبار وبناء ونشر.",
          en: "Continuous integration and delivery via automated test, build, deploy pipeline.",
        },
      },
      {
        term: "Zero-Downtime Deploy",
        definition: {
          ar: "نشر بلا توقف خدمة بتبديل ذري وهجرات متوافقة.",
          en: "Deploying without service downtime via atomic switch and compatible migrations.",
        },
      },
      {
        term: "Health Check",
        definition: {
          ar: "فحص نقطة صحة وصفحة حقيقية بعد نشر.",
          en: "Checking a health endpoint and a real page after deploy.",
        },
      },
      {
        term: "Rollback",
        definition: {
          ar: "عودة فورية لإصدار سابق عند عطل نشر.",
          en: "Immediate return to a previous release on deploy failure.",
        },
      },
      {
        term: "Restore Drill",
        definition: {
          ar: "تجربة استعادة نسخة احتياطية دورية بزمن مقاس.",
          en: "Periodic backup-restore rehearsal in measured time.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// مصغر PHP نقي: مراحل خط نشر بتراجع عند فشل.\n$stages = ['tests', 'analysis', 'audit', 'build', 'migrate', 'cache', 'workers', 'health'];\n$failAt = null; // عيّن اسم مرحلة لمحاكاة فشل\n\n$live = 'v41';\nforeach ($stages as $stage) {\n    if ($stage === $failAt) {\n        echo \"FAIL {$stage}: keeping {$live} live (rollback)\\n\";\n        exit(0);\n    }\n    echo \"ok   {$stage}\\n\";\n}\n$live = 'v42';\necho \"deployed {$live}, health green\\n\";",
    quiz: [
      {
        questionAr:
          "نشر حذف عمودًا تستخدمه شيفرة قديمة أثناء تبديل فانكسرت طلبات. الوقاية؟",
        questionEn:
          "A deploy dropped a column old code uses during switch and requests broke. Prevention?",
        optionsAr: [
          "نشر أسرع",
          "إيقاف موقع ساعات دائمًا",
          "حذف اختبارات",
          "هجرات مراحل متوافقة: إضافة ثم استخدام ثم حذف لاحق",
        ],
        optionsEn: [
          "Faster deployment",
          "Always stop the site for hours",
          "Delete tests",
          "Staged compatible migrations: add, use, remove later",
        ],
        answer: 3,
        explanationAr: "توافق خلفي يلغي نافذة كسر تبديل.",
        explanationEn:
          "Backward compatibility removes the switch breakage window.",
      },
      {
        questionAr:
          "عطل إنتاج اكتشفه مستخدمون بعد ساعات ونسخة احتياطية فاسدة. غياب أي انضباط؟",
        questionEn:
          "A production outage discovered by users hours later and a corrupt backup. Which discipline was absent?",
        optionsAr: [
          "مراقبة بتنبيهات واستعادة مجربة دوريًا",
          "واجهة أجمل",
          "كاش أطول",
          "عمال أكثر بلا مراقبة",
        ],
        optionsEn: [
          "Monitoring with alerts and periodic rehearsed restore",
          "Prettier UI",
          "Longer cache",
          "More workers without monitoring",
        ],
        answer: 0,
        explanationAr: "عيون تنبيه وخطة استرداد مثبتة قبل كارثة.",
        explanationEn:
          "Alerting eyes and a proven recovery plan before disaster.",
      },
      {
        questionAr: "طلب دمج بكسر اختبار دخل رئيسيًا ونشر. حارس غائب؟",
        questionEn:
          "A merge request breaking tests reached main and deployed. The absent guard?",
        optionsAr: [
          "مراجعة بصرية فقط",
          "خط `CI` أخضر شرط دمج محمي",
          "نشر يدوي أسرع",
          "حذف فرع",
        ],
        optionsEn: [
          "Visual review only",
          "Green CI as a protected merge condition",
          "Faster manual deploy",
          "Branch deletion",
        ],
        answer: 1,
        explanationAr: "رئيسي أخضر عقد آلي لا ذاكرة بشرية.",
        explanationEn: "Green main is an automated contract, not human memory.",
      },
      {
        questionAr: "فريق صغير يغرق إدارة خادم يدوي هش. خيار تشغيل أرشد غالبًا؟",
        questionEn:
          "A small team drowns managing a fragile manual server. The usually wiser operations choice?",
        optionsAr: [
          "مزيد سكربتات يدوية",
          "بلا نسخ احتياطي توفيرًا",
          "منصة مدارة ك`Forge` بكلفة مال مقابل وقت مهندس",
          "إنتاج على جهاز مطوّر",
        ],
        optionsEn: [
          "More manual scripts",
          "No backups to save",
          "A managed platform like Forge, money cost versus engineer time",
          "Production on a developer machine",
        ],
        answer: 2,
        explanationAr: "وقت مهندس أغلى من إدارة مدارة غالبًا.",
        explanationEn:
          "Engineer time usually costs more than managed operations.",
      },
    ],
  },
  {
    slug: "laravel-capstone-project",
    titleAr:
      "المشروع الختامي: منصة `Laravel` إنتاجية بسلّم التقييم 100 وشهادة ومعرض أعمال",
    titleEn:
      "Capstone project: a production Laravel platform with a 100-point rubric, certificate, and portfolio",
    summaryAr:
      "مشروع ختامي يجمع كورس `Laravel` كاملًا في منصة إنتاجية قابلة عرض ونشر: مجال حقيقي، ومسارات وقوالب أو واجهة حديثة، وبيانات وعلاقات، ومصادقة وصلاحيات، و`API` أو تفاعلية، وطوابير وإشعارات وكاش، واختبار وأداء مقاس وأمان مراجع، ونشر مراقب ونسخ وتراجع. سلّم التقييم 100 نقطة ومعايير قبول وبوابات وحدات 60% طريق شهادة ومعرض أعمال مهني يثبت مهارة لا شهادة حضور.",
    summaryEn:
      "A capstone gathering the whole Laravel course into a presentable, deployable production platform: a real domain, routes with templates or a modern frontend, data and relations, authentication and authorization, an API or interactivity, queues, notifications, and caching, testing, measured performance, reviewed security, and monitored deployment with backups and rollback. A 100-point rubric, acceptance criteria, and 60% unit gates are the path to a certificate and a professional portfolio proving skill, not attendance.",
    duration: "240 دقيقة",
    source: "https://laravel.com/docs/11.x",
    prerequisitesAr: [
      "وحدات الكورس الثلاث وبواباتها 60% ومشروعا وحدتين.",
      "مجال منتج حقيقي تختاره: محتوى أو متجر أو حجوزات أو مجتمع.",
      "بيئة نشر أو خطة نشر موثقة إن تعذر إنتاج حي.",
    ],
    prerequisitesEn: [
      "The course's three units, their 60% gates, and both unit projects.",
      "A real product domain you choose: content, store, bookings, or community.",
      "A deployment environment or documented deployment plan if live production is impossible.",
    ],
    objectivesAr: [
      "منصة مجال حقيقي بطبقات كورس كاملة متكاملة.",
      "معايير قبول وسلّم التقييم 100 بتقييم ذاتي صادق ودليل.",
      "اختبار وأداء مقاس وأمان مراجع قبل إطلاق.",
      "نشر مراقب ونسخ وتراجع أو خطة موثقة مجربة محليًا.",
      "عرض معرض أعمال: مشكلة ومنتج ومعمارية وقرارات ودروس.",
    ],
    objectivesEn: [
      "A real-domain platform with the course's full layers integrated.",
      "Acceptance criteria and a 100-point rubric with honest self-assessment and evidence.",
      "Testing, measured performance, and reviewed security before launch.",
      "Monitored deployment, backups, and rollback, or a documented locally rehearsed plan.",
      "Portfolio presentation: problem, product, architecture, decisions, and lessons.",
    ],
    explanationAr: [
      "اختر مجالًا حقيقيًا يهمك ويتسع لطبقات الكورس بلا حشو: منصة محتوى مجتمع، متجر صغير بطلبات ودفع هيكلي، حجوزات عيادة أو مساحات، إدارة مهام فرق. نطاق ضيق متقن يهزم واسعًا نصف مكسور: رحلات مستخدم أساسية كاملة أمانًا واختبارًا ونشرًا، وميزات إضافية بعد قبول أساس. وثّق مجالًا ومستخدمين ورحلات قبل شيفرة.",
      "سلّم التقييم 100: صحة ووظائف 25، وأمان وصلاحيات 20، وبيانات وعلاقات وأداء مقاس 15، واختبار 15، وطوابير وكاش وتخزين 10، ونشر ومراقبة ونسخ 10، وتوثيق وعرض 5. كل بند بدليل: اختبار أخضر، وقياس قبل/بعد، وقائمة أمان، ورابط حي أو فيديو، و`README` تشغيل. تقييم ذاتي صادق بلا تضخيم؛ فجوة معلنة بخطة أفضل مهنيًا من كمال مدعى.",
      "بوابات وحدات 60% ومشروع بمستوى سلّم التقييم معلن طريق شهادة؛ شهادة بلا مشروع مثبت ورقة، ومشروع بلا فهم أساسيات هش. راجع أخطاء بواباتك في سياق مشروعك: سياسة نسيتها، و`N+1` تسلل، ورمز بلا قدرة، فتتحول أخطاء اختبار لدروس منتج حقيقي.",
      "عرض معرض أعمال: مشكلة ومستخدم، ومنتج حي أو فيديو قصير، ومعمارية طبقات، وقرارات أمان وأداء مقاس، واختبار ونشر ومراقبة، وحدود صادقة وخطوات تالية. صاحب عمل يقرأ قرارات ومفاضلات لا قائمة تقنيات. مشروع ختامي بداية منتج ومهنة، لا نهاية تعلم؛ خطط تاليًا: تعمق مجال أو مساهمة مفتوحة أو منتج عميل حقيقي.",
    ],
    explanationEn: [
      "Choose a real domain you care about, wide enough for the course layers without padding: a community content platform, a small store with orders and structural payment, clinic or space bookings, team task management. A narrow polished scope beats a wide half-broken one: core user journeys complete in security, testing, and deployment, extra features after core acceptance. Document domain, users, and journeys before code.",
      "A 100-point rubric: correctness and function 25, security and authorization 20, data, relations, and measured performance 15, testing 15, queues, cache, and storage 10, deployment, monitoring, and backups 10, documentation and presentation 5. Each item with evidence: green tests, before/after measurements, a security checklist, a live link or video, and a run README. Honest self-assessment without inflation; a declared gap with a plan is professionally better than claimed perfection.",
      "Unit gates at 60% and a capstone at a declared rubric level are the certificate path; a certificate without a proven project is paper, and a project without foundation understanding is fragile. Review your gate mistakes in your project's context—a forgotten policy, a sneaked N+1, a token without ability—turning test errors into real product lessons.",
      "Portfolio presentation: problem and user, live product or short video, layer architecture, security decisions and measured performance, testing, deployment, and monitoring, honest limits and next steps. An employer reads decisions and trade-offs, not a technology list. A capstone is the start of a product and career, not the end of learning; plan next: domain depth, open-source contribution, or a real client product.",
    ],
    sections: [
      {
        title: {
          ar: "نطاق مجال ورحلات أساسية",
          en: "Domain scope and core journeys",
        },
        paragraphs: {
          ar: [
            "وثيقة نطاق صفحة: مشكلة ومستخدمون وثلاث رحلات أساسية وميزات مؤجلة صراحة. نطاق ضيق متقن يطلق، وواسع نصف مكسور يعتذر.",
            "كل رحلة بفاعلين وقبول وأمان واختبار منذ تعريفها، لا إضافات لاحقة.",
          ],
          en: [
            "A one-page scope document: problem, users, three core journeys, and explicitly deferred features. Narrow polished scope launches; wide half-broken apologizes.",
            "Each journey with actors, acceptance, security, and tests from its definition, not later additions.",
          ],
        },
        code: {
          language: "markdown",
          snippet:
            "# مشروع ختامي: منصة حجوزات مجتمع\nUsers: members, space owners, admin.\nCore journeys: discover+book, owner manages spaces/bookings, admin moderates.\nDeferred: payments (structural only), mobile app, multi-language UI.\nLayers: Blade+Livewire, policies, Sanctum API for partners,\nqueues (reminders), cache (availability), private contracts storage.",
          explanation: {
            ar: "مثال عملي: نطاق مجال ورحلات أساسية",
            en: "Practical example: Domain scope and core journeys",
          },
          expectedOutput: "Scope that fits course layers without padding",
        },
        table: {
          title: {
            ar: "سلّم التقييم المشروع الختامي 100 نقطة",
            en: "Capstone rubric: 100 points",
          },
          headers: {
            ar: ["البند", "النقاط", "الدليل"],
            en: ["Item", "Points", "Evidence"],
          },
          rows: [
            {
              cellsAr: [
                "صحة ووظائف رحلات أساسية",
                "25",
                "قبول فاعلين ومنتج حي أو فيديو",
              ],
              cellsEn: [
                "Core-journey correctness and function",
                "25",
                "Actor acceptance and live product or video",
              ],
            },
            {
              cellsAr: [
                "أمان وصلاحيات ورموز ورفع",
                "20",
                "قائمة فحص واختبارات أمان خضراء",
              ],
              cellsEn: [
                "Security, authorization, tokens, uploads",
                "20",
                "Checklist and green security tests",
              ],
            },
            {
              cellsAr: [
                "بيانات وعلاقات وأداء مقاس",
                "15",
                "قياس قبل/بعد واستعلامات ثابتة",
              ],
              cellsEn: [
                "Data, relations, measured performance",
                "15",
                "Before/after measurement, constant queries",
              ],
            },
            {
              cellsAr: [
                "اختبار ميزة ووحدة ووهميات",
                "15",
                "مجموعة خضراء في `CI`",
              ],
              cellsEn: [
                "Feature/unit tests and fakes",
                "15",
                "Green suite in CI",
              ],
            },
            {
              cellsAr: [
                "طوابير وكاش وتخزين",
                "10",
                "عامل مراقب وإبطال وروابط مؤقتة",
              ],
              cellsEn: [
                "Queues, cache, storage",
                "10",
                "Supervised worker, invalidation, temporary URLs",
              ],
            },
            {
              cellsAr: [
                "نشر ومراقبة ونسخ وتراجع",
                "10",
                "رابط حي وتنبيهات واستعادة مجربة",
              ],
              cellsEn: [
                "Deployment, monitoring, backups, rollback",
                "10",
                "Live link, alerts, rehearsed restore",
              ],
            },
            {
              cellsAr: [
                "توثيق وعرض معرض أعمال",
                "5",
                "`README` وعرض قرارات وحدود",
              ],
              cellsEn: [
                "Documentation and portfolio presentation",
                "5",
                "README and decisions/limits presentation",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أطلق نواة متقنة ثم وسّع",
            en: "Tip: launch a polished core, then expand",
          },
          body: {
            ar: "رحلات أساسية كاملة أمانًا واختبارًا ونشرًا قبل ميزة إضافية واحدة.",
            en: "Core journeys complete in security, testing, and deployment before one extra feature.",
          },
        },
      },
      {
        title: {
          ar: "تقييم سلّم التقييم بدليل لكل بند",
          en: "Rubric assessment with evidence per item",
        },
        paragraphs: {
          ar: [
            "جدول سلّم التقييم بنقاط ودليل رابط أو أمر أو قياس لكل بند، وفجوات معلنة بخطة إغلاق وتاريخ. صدق تقييم مهارة مهنية بحد ذاته.",
            "مراجعة أخطاء بوابات وحدات في سياق مشروع قبل تقييم نهائي.",
          ],
          en: [
            "A rubric table with points and link/command/measurement evidence per item, and declared gaps with a closing plan and date. Honest assessment is itself a professional skill.",
            "Review unit-gate mistakes in project context before final assessment.",
          ],
        },
        code: {
          language: "markdown",
          snippet:
            "| Rubric item | Max | Self | Evidence |\n| Function | 25 | 22 | live link, actor acceptance log |\n| Security | 20 | 18 | checklist + security tests green |\n| Data/performance | 15 | 13 | queries 61->5, 480ms->90ms |\n| Testing | 15 | 12 | CI green, feature+unit+fakes |\n| Queues/cache/storage | 10 | 9 | worker supervised, invalidation, temp URLs |\n| Deploy/monitor/backup | 10 | 8 | live, alerts, restore drill 18m |\n| Docs/presentation | 5 | 5 | README + demo video |\n| Total | 100 | 87 | gaps: payment real integration deferred |",
          explanation: {
            ar: "مثال عملي: تقييم سلّم التقييم بدليل لكل بند",
            en: "Practical example: Rubric assessment with evidence per item",
          },
          expectedOutput: "87/100 honest, evidence-backed, gaps declared",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: فجوة معلنة بخطة أفضل من كمال مدعى",
            en: "Note: a declared gap with a plan beats claimed perfection",
          },
          body: {
            ar: "صاحب عمل يثق مهندسًا يعرف حدود منتجه ويخطط إغلاقها.",
            en: "An employer trusts an engineer who knows their product's limits and plans closing them.",
          },
        },
      },
      {
        title: {
          ar: "عرض معرض أعمال وقرارات",
          en: "Portfolio presentation and decisions",
        },
        paragraphs: {
          ar: [
            "عرض قصير: مشكلة ومنتج ومعمارية وقرار أمان وأداء مقاس واختبار ونشر وحدود وتالٍ. قرارات ومفاضلات لا قائمة تقنيات.",
            "رابط حي أو فيديو و`README` تشغيل من استنساخ نظيف مجرب.",
          ],
          en: [
            "A short presentation: problem, product, architecture, a security decision, measured performance, testing, deployment, limits, and next. Decisions and trade-offs, not a technology list.",
            "A live link or video and a run README tested from a clean clone.",
          ],
        },
        code: {
          language: "markdown",
          snippet:
            "## سكربت عرض (5 دقائق)\n1. Problem + user (30s)  2. Core journey live (2m)\n3. Architecture layers (1m)  4. Security + performance numbers (1m)\n5. Tests/CI/deploy/monitoring (30s)  6. Limits + next steps (30s)",
          explanation: {
            ar: "مثال عملي: عرض معرض أعمال وقرارات",
            en: "Practical example: Portfolio presentation and decisions",
          },
          expectedOutput: "A portfolio story an employer follows in minutes",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: عرض بلا منتج يعمل ادعاء",
            en: "Warning: presentation without a working product is a claim",
          },
          body: {
            ar: "رابط حي أو فيديو منتج فعلي و`README` مجرب قبل أي شرائح جميلة.",
            en: "A live link or real product video and a tested README before any pretty slides.",
          },
        },
      },
      {
        title: {
          ar: "أسبوعك الأخير: خطة إنهاء المشروع الختامي بلا انهيار",
          en: "Your final week: a capstone finishing plan without collapse",
        },
        paragraphs: {
          ar: [
            "أكثر المشاريع الختامية تموت في أسبوعها الأخير بسبب ميزة جديدة مغرية. اقسم الأسبوع بصرامة: اليومان الأولان إغلاق رحلات أساسية فقط، لا ميزات جديدة مهما بدت صغيرة، وكل رحلة تُختبر بفاعليها: غريب ومالك ومدير. اليوم الثالث أمان وأداء مقاس: قائمة فحص الأمان، وعدّ استعلامات أثقل صفحة قبل الإصلاح وبعده، وسجّل الرقمين. اليوم الرابع اختبارات ونشر: مجموعة خضراء في CI، ونشر على بيئة حقيقية أو محاكاة موثقة، ونسخة احتياطية تُستعاد مرة واحدة على الأقل لتثبت أنها تعمل، لأن نسخة لم تُستعد أمل لا خطة.",
            "اليوم الخامس توثيق وعرض فقط: README بتشغيل من استنساخ نظيف تجربه بنفسك في مجلد جديد، ولقطات أو فيديو قصير لرحلة أساسية، وجدول سلّم تقييم بدليل لكل بند وفجوات معلنة بخطة إغلاق. ثم قيّم نفسك بصدق مؤلم قليلًا: بند بلا دليل صفر مهما كنت واثقًا، لأن المراجع لا يرى نيتك بل دليلك. واختم بفقرة «ما التالي» بثلاث خطوات واقعية. مشروع ينهي أسبوعه بهذا الانضباط يُعرض بثقة، ومشروع يضيف ميزة في اليوم الأخير ينهار عرضه كله عند أول خطأ حي.",
          ],
          en: [
            "Most capstones die in their final week because of one tempting new feature. Split the week strictly: the first two days close core journeys only, no new features however small, and each journey is tested with its actors: stranger, owner, admin. Day three is security and measured performance: the security checklist, counting queries on the heaviest page before and after fixing, recording both numbers. Day four is tests and deployment: a green suite in CI, deployment to a real environment or a documented simulation, and a backup restored at least once to prove it works, because a backup never restored is hope, not a plan.",
            "Day five is documentation and presentation only: a README with run instructions from a clean clone that you test yourself in a fresh folder, screenshots or a short video of a core journey, and a rubric table with evidence per item and declared gaps with a closing plan. Then grade yourself with slightly painful honesty: an item without evidence scores zero however confident you are, because the reviewer sees your evidence, not your intention. Finish with a 'what next' paragraph of three realistic steps. A project ending its week with this discipline presents confidently, while one adding a feature on the last day collapses its whole demo at the first live error.",
          ],
        },
        code: {
          language: "bash",
          snippet: "# final-week gates, in order:\nphp artisan test                 # suite green\ncomposer audit                   # no known vulnerabilities\nphp artisan migrate:fresh --seed # clean rebuild works\n# restore yesterday's backup into a scratch database once\n# clone your own repo into a new folder and follow the README literally",
          explanation: {
            ar: "بوابات الأسبوع الأخير مرتبة: اختبارات خضراء، تدقيق تبعيات نظيف، إعادة بناء من الصفر، استعادة نسخة احتياطية فعلية، وتجربة README من استنساخ نظيف كغريب.",
            en: "Final-week gates in order: green tests, clean dependency audit, rebuild from zero, an actual backup restore, and following your own README from a clean clone as a stranger.",
          },
          expectedOutput: "tests -> all green; audit -> clean; rebuild -> seeded demo ready\nbackup restore -> scratch DB matches production counts\nfresh clone + README -> app running, no undocumented steps",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نطاق واسع نصف مكسور",
          en: "Mistake: wide half-broken scope",
        },
        body: {
          ar: "ميزات كثيرة بلا أمان واختبار ونشر؛ نواة ضيقة متقنة تطلق وتتوسع.",
          en: "Many features without security, testing, and deployment; a narrow polished core launches and expands.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سلّم التقييم مضخم بلا دليل",
          en: "Mistake: an inflated rubric without evidence",
        },
        body: {
          ar: "نقاط بلا اختبار وقياس ورابط ادعاء؛ دليل لكل بند وفجوة معلنة.",
          en: "Points without tests, measurements, and links are claims; evidence per item and declared gaps.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مشروع بلا نشر أو خطة نشر مجربة",
          en: "Mistake: a project without deployment or a rehearsed deployment plan",
        },
        body: {
          ar: "محلي فقط لا يثبت إنتاجًا؛ رابط حي أو خطة وتراجع واستعادة مجربة محليًا.",
          en: "Local-only does not prove production; a live link or a locally rehearsed plan, rollback, and restore.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: وثيقة نطاق وقبول",
          en: "Exercise: scope and acceptance document",
        },
        prompt: {
          ar: "اكتب نطاق مشروعك ورحلاته وقبول فاعليه وميزات مؤجلة في صفحة واحدة قبل شيفرة ختامية.",
          en: "Write your project scope, journeys, actor acceptance, and deferred features in one page before capstone code.",
        },
        requirements: {
          ar: [
            "ثلاث رحلات أساسية كحد أقصى إطلاقًا.",
            "كل رحلة قبول وأمان واختبار معرف.",
          ],
          en: [
            "At most three core journeys at launch.",
            "Each journey with defined acceptance, security, and test.",
          ],
        },
        hint: {
          ar: "صفحة نطاق تمنع زحف ميزات يقتل إطلاقًا.",
          en: "A scope page prevents feature creep killing launch.",
        },
        solution: {
          language: "markdown",
          code: "Domain / Users / Core journeys (3) / Deferred list /\nAcceptance per journey (actor, steps, expected) /\nSecurity notes / Performance targets / Deploy plan",
          explanation: {
            ar: "نطاق يحكم مشروعًا لا يطارده.",
            en: "Scope governing the project, not chasing it.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عرض خمس دقائق مجرب",
          en: "Exercise: a rehearsed five-minute presentation",
        },
        prompt: {
          ar: "سجل عرض منتجك خمس دقائق بمشكلة ورحلة ومعمارية وأرقام وحدود، وراجعه كصاحب عمل.",
          en: "Record a five-minute product presentation with problem, journey, architecture, numbers, and limits; review it as an employer.",
        },
        requirements: {
          ar: [
            "منتج فعلي يعمل في عرض لا شرائح فقط.",
            "حدود وخطوات تالية صريحة.",
          ],
          en: [
            "A real working product in the presentation, not slides only.",
            "Explicit limits and next steps.",
          ],
        },
        hint: {
          ar: "زمن صارم يجبر وضوح قصة وقرارات.",
          en: "Strict time forces story and decision clarity.",
        },
        solution: {
          language: "markdown",
          code: "0:00 problem/user | 0:30 core journey live | 2:30 architecture\n3:30 security + performance numbers | 4:30 tests/deploy/limits/next",
          explanation: {
            ar: "قصة مهنية مقنعة في خمس دقائق.",
            en: "A convincing professional story in five minutes.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مجال حقيقي ونطاق ضيق متقن يطلق ويتوسع.",
      "سلّم التقييم 100 بدليل لكل بند وفجوات معلنة بخطة.",
      "بوابات 60% ومشروع مثبت طريق شهادة ذات معنى.",
      "عرض قرارات ومفاضلات وأرقام لا قائمة تقنيات.",
      "ختامي بداية منتج ومهنة وخطوة تالية مخططة.",
    ],
    takeawaysEn: [
      "A real domain and narrow polished scope launch and expand.",
      "A 100-point rubric with evidence per item and declared gaps with a plan.",
      "60% gates and a proven project are the meaningful certificate path.",
      "Present decisions, trade-offs, and numbers, not a technology list.",
      "The capstone starts a product and career with a planned next step.",
    ],
    glossary: [
      {
        term: "Capstone",
        definition: {
          ar: "مشروع ختامي يجمع مهارات كورس في منتج حقيقي مثبت.",
          en: "A final project gathering course skills into a proven real product.",
        },
      },
      {
        term: "Rubric",
        definition: {
          ar: "معايير تقييم مرقمة بنقاط ودليل لكل بند.",
          en: "Numbered assessment criteria with points and evidence per item.",
        },
      },
      {
        term: "Scope",
        definition: {
          ar: "نطاق منتج ورحلاته وميزات مؤجلة صراحة.",
          en: "Product scope, its journeys, and explicitly deferred features.",
        },
      },
      {
        term: "Portfolio",
        definition: {
          ar: "معرض أعمال يعرض منتجًا وقرارات وحدودًا لصاحب عمل.",
          en: "A portfolio showing product, decisions, and limits to an employer.",
        },
      },
      {
        term: "Acceptance Evidence",
        definition: {
          ar: "دليل فحص معيار: اختبار وقياس ورابط وسجل.",
          en: "Criterion-check evidence: test, measurement, link, and log.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// مصغر PHP نقي: تقييم سلّم مشروع ختامي بفحوص دليل.\n$rubric = [\n    'function' => [25, 22, true],\n    'security' => [20, 18, true],\n    'data_performance' => [15, 13, true],\n    'testing' => [15, 12, true],\n    'queues_cache_storage' => [10, 9, true],\n    'deploy_monitor_backup' => [10, 8, true],\n    'docs_presentation' => [5, 5, true],\n];\n\n$total = 0;\n$max = 0;\nforeach ($rubric as $item => [$itemMax, $score, $hasEvidence]) {\n    if (!$hasEvidence) {\n        $score = 0; // لا دليل، لا نقاط\n    }\n    printf(\"%-24s %2d/%2d %s\\n\", $item, $score, $itemMax,\n        $hasEvidence ? '(evidence)' : '(NO EVIDENCE)');\n    $total += $score;\n    $max += $itemMax;\n}\nprintf(\"Capstone: %d/%d\\n\", $total, $max);",
    quiz: [
      {
        questionAr:
          "مشروع ختامي واسع بميزات كثيرة نصف مكسورة بلا اختبار ونشر. الحكم والعلاج؟",
        questionEn:
          "A wide capstone with many half-broken features, no testing or deployment. Verdict and cure?",
        optionsAr: [
          "نطاق ضيق متقن رحلات أساسية كاملة أمانًا واختبارًا ونشرًا",
          "مزيد ميزات لإبهار",
          "شرائح أجمل",
          "حذف توثيق",
        ],
        optionsEn: [
          "Narrow polished scope, core journeys complete in security, testing, deployment",
          "More features to impress",
          "Prettier slides",
          "Delete documentation",
        ],
        answer: 0,
        explanationAr: "إطلاق متقن يهزم اتساعًا مكسورًا مهنيًا.",
        explanationEn: "Polished launch beats broken breadth professionally.",
      },
      {
        questionAr: "سلّم التقييم ذاتي 100/100 بلا اختبارات وقياسات وروابط. قيمته؟",
        questionEn:
          "A self-rubric of 100/100 without tests, measurements, or links. Its value?",
        optionsAr: [
          "ثقة ممتازة",
          "ادعاء بلا دليل؛ نقاط بدليل وفجوات معلنة",
          "شهادة فورية",
          "يعفي من عرض",
        ],
        optionsEn: [
          "Excellent confidence",
          "A claim without evidence; points need evidence and declared gaps",
          "Instant certificate",
          "Exempts from presentation",
        ],
        answer: 1,
        explanationAr: "دليل لكل بند صدق تقييم مهني.",
        explanationEn: "Evidence per item is honest professional assessment.",
      },
      {
        questionAr:
          "عرض معرض أعمال قائمة تقنيات بلا مشكلة وقرارات وأرقام وحدود. إصلاحه؟",
        questionEn:
          "A portfolio presentation listing technologies without problem, decisions, numbers, or limits. Its fix?",
        optionsAr: [
          "تقنيات أكثر",
          "ألوان أكثر",
          "قصة مشكلة ومنتج ومعمارية وقرارات وأداء مقاس وحدود وتالٍ",
          "إخفاء حدود",
        ],
        optionsEn: [
          "More technologies",
          "More colors",
          "A story of problem, product, architecture, decisions, measured performance, limits, next",
          "Hide limits",
        ],
        answer: 2,
        explanationAr: "صاحب عمل يقرأ مفاضلات ومهارة مثبتة.",
        explanationEn: "An employer reads trade-offs and proven skill.",
      },
      {
        questionAr: "شهادة كورس بلا مشروع مثبت وبوابات فهم. قيمتها المهنية؟",
        questionEn:
          "A course certificate without a proven project and understanding gates. Its professional value?",
        optionsAr: [
          "توظيف مضمون",
          "تغني عن معرض أعمال",
          "تثبت إنتاجًا",
          "ورقة ضعيفة؛ مشروع مثبت وبوابات 60% معنى شهادة",
        ],
        optionsEn: [
          "Guaranteed employment",
          "Replaces a portfolio",
          "Proves production",
          "Weak paper; a proven project and 60% gates give a certificate meaning",
        ],
        answer: 3,
        explanationAr: "مهارة مثبتة منتجًا لا حضورًا.",
        explanationEn: "Skill proven by product, not attendance.",
      },
    ],
  },
];
