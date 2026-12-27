import type { CourseLesson } from "@/data/course-types";

export const laravelUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "laravel-authentication-breeze-fortify",
    titleAr: "المصادقة: جلسات آمنة وحزم بدء وتأكيد بريد واستعادة كلمة مرور",
    titleEn:
      "Authentication: secure sessions, starter kits, email verification, and password reset",
    summaryAr:
      "المصادقة في `Laravel` منظومة جاهزة لا تُبنى من الصفر: حارس جلسة (`Session Guard`) بكوكيز مشفرة، وتجزئة كلمات مرور قوية، وحزم بدء (`Breeze`/`Jetstream` بمحرك `Fortify`) تولّد تسجيلًا ودخولًا وتأكيد بريد واستعادة كلمة مرور ومصادقة ثنائية. نبني هنا مصادقة مدونة الوحدة الأولى: تثبيت حزمة بدء، وحماية مسارات، وتأكيد بريد، وتحديد معدل دخول، وجلسات آمنة، وحدود واضحة بين المصادقة والتخويل.",
    summaryEn:
      "Authentication in Laravel is a ready ecosystem, not built from scratch: a session guard with encrypted cookies, strong password hashing, and starter kits (Breeze/Jetstream powered by Fortify) generating registration, login, email verification, password reset, and two-factor authentication. Here we build authentication for the unit 1 blog: installing a starter kit, protecting routes, email verification, login rate limiting, secure sessions, and clear boundaries between authentication and authorization.",
    duration: "70 دقيقة",
    source: "https://laravel.com/docs/11.x/authentication",
    prerequisitesAr: [
      "مشروع الوحدة الأولى: مدونة بمؤلف ثابت بانتظار مستخدم حقيقي.",
      "جلسات وكوكيز و`CSRF` من كورس `PHP`.",
      "تجزئة كلمات مرور: لا تخزين نصيًا أبدًا.",
    ],
    prerequisitesEn: [
      "Unit 1 project: a blog with a fixed author awaiting a real user.",
      "Sessions, cookies, and CSRF from the PHP course.",
      "Password hashing: never plain-text storage.",
    ],
    objectivesAr: [
      "تثبيت حزمة بدء `Breeze` وفهم ما تولّده وما لا تولّده.",
      "حماية مسارات بوسطاء `auth`/`guest`/`verified`.",
      "تأكيد بريد واستعادة كلمة مرور بروابط موقّعة مؤقتة.",
      "تحديد معدل محاولات الدخول وقفل تصاعدي ضد التخمين.",
      "إعداد جلسات آمنة: تجديد معرّف وكوكيز محمية وانتهاء.",
    ],
    objectivesEn: [
      "Install the Breeze starter kit and understand what it generates and does not.",
      "Protect routes with auth/guest/verified middleware.",
      "Email verification and password reset with temporary signed links.",
      "Rate-limit login attempts with progressive lockout against guessing.",
      "Configure secure sessions: id regeneration, protected cookies, expiry.",
    ],
    explanationAr: [
      "قاعدة المصادقة الأولى: لا تبنها بنفسك. تجزئة كلمات المرور وروابط الاستعادة وتأكيد البريد وتحديد المعدل حقول ألغام أمنية حلّها الإطار وحزم البدء واختبرها ملايين التطبيقات. `Breeze` حزمة خفيفة تولّد متحكمات وقوالب `Blade` (أو `Livewire`/`Inertia`) تقرأها وتعدّلها كشيفرتك، و`Jetstream` أثقل بفرق ومصادقة ثنائية وجلسات أجهزة، ومحركهما `Fortify` منطق مصادقة بلا واجهة. اختر الأخف الذي يكفي منتجك.",
      "حارس الجلسة (`web` guard) يخزّن هوية المستخدم في جلسة خادمية وكوكي مشفرة موقّعة، مع تجديد معرّف الجلسة عند الدخول منعًا لتثبيت الجلسة (`Session Fixation`)، وإبطالها عند الخروج. كلمات المرور تُجزّأ بـ`bcrypt`/`argon2id` عبر `Hash::make` وتُفحص بـ`Hash::check` بزمن ثابت. وسطاء `auth` يحمي المسارات ويعيد توجيه الزائر للدخول، و`guest` يبعد المسجل عن صفحات الدخول، و`verified` يشترط بريدًا مؤكدًا.",
      "تأكيد البريد واستعادة كلمة المرور روابط موقّعة مؤقتة ترسل بالبريد؛ انتهاؤها وتوقيعها يمنعان التلاعب وإعادة الاستخدام، ورمز الاستعادة يُخزّن مجزّأ وينتهي سريعًا. تحديد معدل الدخول (`RateLimiter`) يقفل المحاولات المتكررة تصاعديًا ضد تخمين كلمات المرور وحشو بيانات مسربة (`Credential Stuffing`)، مع رسائل لا تكشف وجود الحساب من عدمه.",
      "المصادقة تجيب «من أنت؟» والتخويل «ما المسموح لك؟» — درس التالي. خلطهما ينتج ثغرات: مستخدم مسجل يعدّل مقالات غيره لأنه «داخل» فقط. جلسات آمنة تعني أيضًا كوكيز `HttpOnly` و`SameSite` و`Secure` في الإنتاج، وانتهاء معقول، وإلغاء جلسات عند تغيير كلمة المرور. وحزم البدء شيفرة في مشروعك مسؤوليتك تحديثها ومراجعتها، لا صندوق أسود.",
    ],
    explanationEn: [
      "The first authentication rule: do not build it yourself. Password hashing, reset links, email verification, and rate limiting are security minefields the framework and starter kits solved and millions of apps tested. Breeze is a light kit generating controllers and Blade (or Livewire/Inertia) templates you read and edit as your code; Jetstream is heavier with teams, two-factor, and device sessions; their engine Fortify is auth logic without UI. Choose the lightest that suffices for your product.",
      "The session guard (web) stores user identity in a server session and encrypted signed cookie, regenerating the session id on login against session fixation and invalidating on logout. Passwords hash with bcrypt/argon2id via Hash::make and verify with Hash::check in constant time. The auth middleware protects routes redirecting guests to login, guest keeps logged-in users from login pages, and verified requires a confirmed email.",
      "Email verification and password reset are temporary signed links sent by mail; expiry and signature prevent tampering and reuse, and the reset token is stored hashed and expires quickly. Login rate limiting (RateLimiter) progressively locks repeated attempts against password guessing and credential stuffing, with messages never revealing whether an account exists.",
      "Authentication answers 'who are you?' and authorization 'what may you do?'—next lesson. Mixing them breeds holes: a logged-in user editing others' posts merely for being 'inside'. Secure sessions also mean HttpOnly, SameSite, and Secure cookies in production, reasonable expiry, and session revocation on password change. Starter-kit code lives in your project; updating and reviewing it is your responsibility, not a black box.",
    ],
    sections: [
      {
        title: {
          ar: "تثبيت `Breeze` وحماية مسارات المدونة",
          en: "Installing Breeze and protecting blog routes",
        },
        paragraphs: {
          ar: [
            "أمر واحد يولّد متحكمات وقوالب ومسارات مصادقة ويبني الأصول؛ راجع الملفات المولّدة كشيفرتك لأنها صارت كذلك.",
            "إنشاء مقال وتحريره خلف `auth` و`verified`، والقائمة والعرض عامان. المؤلف الثابت يصبح المستخدم المسجل.",
          ],
          en: [
            "One command generates auth controllers, templates, and routes and builds assets; review generated files as your code because they now are.",
            "Post creation and editing behind auth and verified; list and show public. The fixed author becomes the logged-in user.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "composer require laravel/breeze --dev\nphp artisan breeze:install blade\nphp artisan migrate\nnpm install && npm run build\n\n# routes/web.php\nRoute::middleware(['auth', 'verified'])->group(function () {\n    Route::resource('posts', PostController::class)\n        ->except(['index', 'show']);\n});\nRoute::resource('posts', PostController::class)->only(['index', 'show']);",
          explanation: {
            ar: "مثال عملي: تثبيت `Breeze` وحماية مسارات المدونة",
            en: "Practical example: Installing Breeze and protecting blog routes",
          },
          expectedOutput:
            "Register/login/logout/verify/reset routes live; guests redirected to login",
        },
        table: {
          title: {
            ar: "قرار: أي حزمة بدء مصادقة؟",
            en: "Decision: which auth starter kit?",
          },
          headers: {
            ar: ["الحالة", "الحكم", "السبب"],
            en: ["Situation", "Verdict", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مدونة أو منتج بسيط بـ`Blade`",
                "`Breeze`",
                "خفيف، شيفرة مقروءة تعدّلها",
              ],
              cellsEn: [
                "Blog or simple Blade product",
                "Breeze",
                "Light, readable code you edit",
              ],
            },
            {
              cellsAr: [
                "فرق ومصادقة ثنائية وجلسات أجهزة",
                "`Jetstream`",
                "بطاريات كاملة بثمن تعقيد",
              ],
              cellsEn: [
                "Teams, two-factor, device sessions",
                "Jetstream",
                "Full batteries at complexity cost",
              ],
            },
            {
              cellsAr: [
                "واجهة منفصلة تمامًا أو موبايل",
                "`Fortify` + `Sanctum`",
                "منطق بلا واجهة، رموز للعميل",
              ],
              cellsEn: [
                "Fully separate frontend or mobile",
                "Fortify + Sanctum",
                "Logic without UI, tokens for clients",
              ],
            },
            {
              cellsAr: [
                "تعلم داخليات المصادقة",
                "اقرأ شيفرة `Breeze` المولّدة",
                "تتعلم من كود إنتاجي لا من صفر خطر",
              ],
              cellsEn: [
                "Learning auth internals",
                "Read generated Breeze code",
                "Learn from production code, not dangerous zero",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: شيفرة مولّدة مسؤوليتك",
            en: "Warning: generated code is your responsibility",
          },
          body: {
            ar: "حزمة البدء تنسخ شيفرة لمشروعك؛ حدّثها وراجعها أمنيًا كأي شيفرة كتبتها، لا تنسها.",
            en: "A starter kit copies code into your project; update and security-review it like code you wrote, never forget it.",
          },
        },
      },
      {
        title: {
          ar: "دخول آمن بتجديد جلسة وتحديد معدل",
          en: "Secure login with session regeneration and rate limiting",
        },
        paragraphs: {
          ar: [
            "شيفرة `Breeze` المولّدة تجدد معرّف الجلسة بعد دخول ناجح وتمسح محاولات المعدل، وتقفل بعد محاولات فاشلة متكررة برسالة لا تكشف وجود الحساب.",
            "اقرأ `LoginRequest` المولّد: تحقق وتحديد معدل ومصادقة في طلب نموذج واحد — نمط تتعلمه وتعيد استخدامه.",
          ],
          en: [
            "Generated Breeze code regenerates the session id after successful login, clears rate attempts, and locks after repeated failures with a message revealing nothing about account existence.",
            "Read the generated LoginRequest: validation, rate limiting, and authentication in one form request—a pattern to learn and reuse.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\n// app/Http/Requests/Auth/LoginRequest.php (generated by Breeze, abridged)\npublic function authenticate(): void\n{\n    $this->ensureIsNotRateLimited();\n\n    if (! Auth::attempt($this->only('email', 'password'), $this->boolean('remember'))) {\n        RateLimiter::hit($this->throttleKey());\n        throw ValidationException::withMessages([\n            'email' => trans('auth.failed'), // never reveals account existence\n        ]);\n    }\n\n    RateLimiter::clear($this->throttleKey());\n}\n// Controller then: $request->session()->regenerate();",
          explanation: {
            ar: "مثال عملي: دخول آمن بتجديد جلسة وتحديد معدل",
            en: "Practical example: Secure login with session regeneration and rate limiting",
          },
          expectedOutput:
            "5 failed attempts -> lockout message with retry seconds",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: رسائل دخول لا تكشف الحسابات",
            en: "Security: login messages never reveal accounts",
          },
          body: {
            ar: "«البريد غير مسجل» مقابل «كلمة المرور خاطئة» خريطة تعداد حسابات للمهاجم؛ رسالة واحدة غامضة دائمًا.",
            en: "'Email not registered' versus 'wrong password' is an account-enumeration map for attackers; one vague message always.",
          },
        },
      },
      {
        title: {
          ar: "تأكيد بريد واستعادة كلمة مرور",
          en: "Email verification and password reset",
        },
        paragraphs: {
          ar: [
            "نموذج المستخدم يطبق `MustVerifyEmail` فيُرسل رابط تأكيد موقّع مؤقت عند التسجيل، ووسطاء `verified` يحجب المناطق الحساسة حتى التأكيد.",
            "الاستعادة برمز مجزّأ منتهٍ سريعًا ورابط بريدي؛ بعد تغيير كلمة المرور تُلغى الجلسات والرموز الأخرى.",
          ],
          en: [
            "The user model implements MustVerifyEmail so a temporary signed confirmation link sends at registration, and verified middleware guards sensitive areas until confirmed.",
            "Reset uses a hashed, fast-expiring token and emailed link; after password change other sessions and tokens are revoked.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\nnamespace App\\Models;\n\nuse Illuminate\\Contracts\\Auth\\MustVerifyEmail;\nuse Illuminate\\Foundation\\Auth\\User as Authenticatable;\n\nfinal class User extends Authenticatable implements MustVerifyEmail\n{\n    protected $fillable = ['name', 'email', 'password'];\n\n    protected function casts(): array\n    {\n        return [\n            'email_verified_at' => 'datetime',\n            'password' => 'hashed', // auto-hash on assignment\n        ];\n    }\n}",
          explanation: {
            ar: "مثال عملي: تأكيد بريد واستعادة كلمة مرور",
            en: "Practical example: Email verification and password reset",
          },
          expectedOutput:
            "Registration sends signed verification email; unverified users blocked from writing",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: تحويل `hashed` يجزّئ تلقائيًا",
            en: "Note: the hashed cast hashes automatically",
          },
          body: {
            ar: "تعيين كلمة مرور نصية للنموذج يجزّئها التحويل؛ لا تجزّئ يدويًا فوقه فتجزّئ المجزّأ وتكسر الدخول.",
            en: "Assigning a plain password to the model hashes via the cast; do not hash manually on top or you hash the hash and break login.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: بناء مصادقة من الصفر",
          en: "Mistake: building authentication from scratch",
        },
        body: {
          ar: "تجزئة وروابط استعادة وتحديد معدل حقول ألغام؛ استخدم حزمة بدء واقرأ شيفرتها.",
          en: "Hashing, reset links, and rate limiting are minefields; use a starter kit and read its code.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: كشف وجود الحساب برسائل الدخول",
          en: "Mistake: revealing account existence in login messages",
        },
        body: {
          ar: "رسائل مختلفة تعدّد الحسابات للمهاجم؛ رسالة فشل واحدة غامضة دائمًا.",
          en: "Different messages enumerate accounts for attackers; one vague failure message always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ظن تسجيل الدخول تخويلًا",
          en: "Mistake: mistaking login for authorization",
        },
        body: {
          ar: "المسجل قد لا يملك حق تعديل مقال غيره؛ صلاحيات الملكية درس التالي إلزامية.",
          en: "A logged-in user may not edit another's post; ownership policies next lesson are mandatory.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حماية كتابة المدونة",
          en: "Exercise: protect blog writing",
        },
        prompt: {
          ar: "ثبّت `Breeze`، واحمِ إنشاء وتحرير وحذف المقالات بـ`auth` و`verified`، واجعل المؤلف المستخدم المسجل.",
          en: "Install Breeze, protect post create/edit/delete with auth and verified, and make the author the logged-in user.",
        },
        requirements: {
          ar: [
            "زائر يُعاد توجيهه للدخول عند محاولة إنشاء.",
            "مقال جديد مؤلفه المستخدم الحالي لا بذرة ثابتة.",
          ],
          en: [
            "A guest is redirected to login when attempting creation.",
            "A new post's author is the current user, not a fixed seed.",
          ],
        },
        hint: {
          ar: "استبدل المؤلف الثابت بـ`$request->user()->posts()->create(...)`.",
          en: "Replace the fixed author with $request->user()->posts()->create(...).",
        },
        solution: {
          language: "php",
          code: "<?php\npublic function store(StorePostRequest $request): RedirectResponse\n{\n    $post = DB::transaction(function () use ($request) {\n        $post = $request->user()->posts()\n            ->create($request->safe()->except('tag_ids'));\n        $post->tags()->sync($request->validated('tag_ids', []));\n        return $post;\n    });\n\n    return redirect()->route('posts.show', $post)\n        ->with('status', 'تم نشر المقال بنجاح.');\n}",
          explanation: {
            ar: "مدونة بمستخدمين حقيقيين وكتابة محمية.",
            en: "A blog with real users and protected writing.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: جلسات آمنة في الإنتاج",
          en: "Exercise: secure sessions in production",
        },
        prompt: {
          ar: "راجع إعدادات جلسة وكوكيز: `Secure` و`HttpOnly` و`SameSite` وانتهاء، ووثّق كل قرار.",
          en: "Review session and cookie settings: Secure, HttpOnly, SameSite, expiry, and document each decision.",
        },
        requirements: {
          ar: [
            "كوكيز لا تصلها `JavaScript` ولا تُرسل عبر `HTTP`.",
            "انتهاء جلسة معقول لطبيعة المنتج مبرر كتابة.",
          ],
          en: [
            "Cookies unreachable by JavaScript and never sent over HTTP.",
            "Session expiry reasonable for the product, justified in writing.",
          ],
        },
        hint: {
          ar: "إعدادات في `.env` الإنتاج: `SESSION_SECURE_COOKIE=true`.",
          en: "Production .env: SESSION_SECURE_COOKIE=true.",
        },
        solution: {
          language: "bash",
          code: "# .env (production)\nSESSION_DRIVER=database\nSESSION_LIFETIME=120\nSESSION_SECURE_COOKIE=true\nSESSION_SAME_SITE=lax\n# config/session.php: http_only => true (default)",
          explanation: {
            ar: "جلسات محمية بوعي لا بافتراضات منسية.",
            en: "Sessions protected consciously, not by forgotten defaults.",
          },
        },
      },
    ],
    takeawaysAr: [
      "لا تبنِ مصادقة من الصفر؛ حزمة بدء خفيفة وشيفرة تقرأها.",
      "حارس جلسة بتجديد معرّف وكوكيز محمية وتجزئة قوية.",
      "تأكيد واستعادة بروابط موقّعة مؤقتة ورموز مجزّأة منتهية.",
      "تحديد معدل دخول ورسائل لا تعدّد الحسابات.",
      "المصادقة «من أنت» والتخويل «ما المسموح» — لا تخلطهما.",
    ],
    takeawaysEn: [
      "Never build auth from scratch; a light starter kit with code you read.",
      "A session guard with id regeneration, protected cookies, strong hashing.",
      "Verification and reset via temporary signed links and hashed expiring tokens.",
      "Login rate limiting and messages that never enumerate accounts.",
      "Authentication is 'who', authorization is 'what may'—never mix them.",
    ],
    glossary: [
      {
        term: "Guard",
        definition: {
          ar: "آلية مصادقة: جلسة للويب أو رموز لـ`API`.",
          en: "An authentication mechanism: session for web, tokens for API.",
        },
      },
      {
        term: "Starter Kit",
        definition: {
          ar: "حزمة تولّد مصادقة وواجهة بداية شيفرة في مشروعك.",
          en: "A kit generating auth and starter UI code into your project.",
        },
      },
      {
        term: "Session Fixation",
        definition: {
          ar: "هجوم تثبيت معرّف جلسة قبل الدخول لاختطافها بعده.",
          en: "Attack fixing a session id before login to hijack it after.",
        },
      },
      {
        term: "Rate Limiting",
        definition: {
          ar: "تحديد محاولات بزمن لقفل التخمين والإغراق.",
          en: "Limiting attempts over time to lock guessing and flooding.",
        },
      },
      {
        term: "Credential Stuffing",
        definition: {
          ar: "تجريب بيانات مسربة من مواقع أخرى على دخولك.",
          en: "Trying leaked credentials from other sites against your login.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// Pure-PHP miniature: password hashing + login rate limiting.\n$hash = password_hash('correct horse battery', PASSWORD_BCRYPT);\nvar_dump(password_verify('correct horse battery', $hash)); // true\nvar_dump(password_verify('wrong guess', $hash));            // false\n\n$attempts = 0;\n$lockedUntil = 0;\nfunction attemptLogin(bool $ok, int &$attempts, int &$lockedUntil): string\n{\n    if (time() < $lockedUntil) {\n        return 'Locked. Try again later.';\n    }\n    if ($ok) {\n        $attempts = 0;\n        return 'Welcome back.';\n    }\n    if (++$attempts >= 5) {\n        $lockedUntil = time() + 60;\n        return 'Too many attempts. Locked for 60s.';\n    }\n    return 'These credentials do not match our records.'; // vague on purpose\n}\n\nfor ($i = 0; $i < 6; $i++) {\n    echo attemptLogin(false, $attempts, $lockedUntil), PHP_EOL;\n}",
    quiz: [
      {
        questionAr:
          "فريق يبني تسجيلًا ودخولًا واستعادة من الصفر «للبساطة». الحكم المهني؟",
        questionEn:
          "A team builds registration, login, and reset from scratch 'for simplicity'. The professional verdict?",
        optionsAr: [
          "ممتاز، أقل تبعيات",
          "مناسب إن كان الفريق سريعًا",
          "يحتاج فقط تجزئة `md5`",
          "مرفوض: حقول ألغام أمنية؛ حزمة بدء واقرأ شيفرتها",
        ],
        optionsEn: [
          "Excellent, fewer dependencies",
          "Fine if the team is fast",
          "Only needs md5 hashing",
          "Rejected: security minefields; use a starter kit and read its code",
        ],
        answer: 3,
        explanationAr: "المصادقة منظومة مختبرة لا تمرين برمجة.",
        explanationEn:
          "Authentication is a tested ecosystem, not a coding exercise.",
      },
      {
        questionAr:
          "رسالة دخول تقول «هذا البريد غير مسجل» وأخرى «كلمة المرور خاطئة». الخطر؟",
        questionEn:
          "One login message says 'email not registered', another 'wrong password'. The danger?",
        optionsAr: [
          "تعداد حسابات يرشد المهاجم لأهداف حقيقية",
          "بطء استجابة",
          "كسر `CSRF`",
          "لا خطر، وضوح مفيد",
        ],
        optionsEn: [
          "Account enumeration guiding attackers to real targets",
          "Slow response",
          "Breaking CSRF",
          "No danger, helpful clarity",
        ],
        answer: 0,
        explanationAr: "رسالة فشل واحدة غامضة دائمًا.",
        explanationEn: "One vague failure message always.",
      },
      {
        questionAr: "بعد دخول ناجح لم يتغير معرّف الجلسة. أي هجوم يسهّل؟",
        questionEn:
          "After successful login the session id did not change. Which attack does that ease?",
        optionsAr: [
          "حقن `SQL`",
          "تثبيت الجلسة واختطافها",
          "`XSS` مخزّن",
          "تخمين كلمة مرور",
        ],
        optionsEn: [
          "SQL injection",
          "Session fixation and hijacking",
          "Stored XSS",
          "Password guessing",
        ],
        answer: 1,
        explanationAr: "تجديد المعرّف عند تغير مستوى الثقة قاعدة جلسات.",
        explanationEn:
          "Regenerating the id when trust level changes is a session rule.",
      },
      {
        questionAr:
          "مستخدم مسجل عدّل مقال غيره فنجح لأنه «مسجل دخول». الخلل المفاهيمي؟",
        questionEn:
          "A logged-in user edited another's post successfully because they were 'logged in'. The conceptual flaw?",
        optionsAr: [
          "الجلسة طويلة",
          "البريد غير مؤكد",
          "المصادقة ليست تخويلًا؛ يلزم فحص ملكية وصلاحية",
          "كلمة المرور ضعيفة",
        ],
        optionsEn: [
          "Session too long",
          "Email unverified",
          "Authentication is not authorization; ownership and permission checks are required",
          "Weak password",
        ],
        answer: 2,
        explanationAr: "من أنت لا تعني ما المسموح لك.",
        explanationEn: "Who you are does not mean what you may do.",
      },
    ],
  },
  {
    slug: "laravel-middleware-policies-gates",
    titleAr: "الوسطاء والصلاحيات: خط أنابيب طلب وبوابات وسياسات ملكية",
    titleEn:
      "Middleware and authorization: request pipeline, gates, and ownership policies",
    summaryAr:
      "الوسطاء (`Middleware`) طبقات تعالج الطلب قبل المتحكم والاستجابة بعده: مصادقة و`CSRF` وتحديد معدل وتسجيل وضغط. التخويل في `Laravel` بوابات (`Gates`) لقدرات عامة وسياسات (`Policies`) لقدرات على نموذج بعينه كملكية مقال. نبني هنا حماية مدونة كاملة: وسطاء مخصصون، وسياسة مقال تمنع تعديل الغير، وبوابة إدارة، وفحص صلاحيات في متحكم وقالب ومسار، ورسائل `403` نظيفة.",
    summaryEn:
      "Middleware are layers processing the request before the controller and the response after: authentication, CSRF, rate limiting, logging, compression. Authorization in Laravel is gates for general abilities and policies for abilities on a specific model like post ownership. Here we build complete blog protection: custom middleware, a post policy preventing editing others' work, an admin gate, permission checks in controller, template, and route, and clean 403 responses.",
    duration: "70 دقيقة",
    source: "https://laravel.com/docs/11.x/authorization",
    prerequisitesAr: [
      "مصادقة الدرس السابق: مستخدم مسجل معروف الهوية.",
      "ربط نماذج يجلب ولا يخوّل من درس التوجيه.",
      "حالات `401` و`403` وفرقهما.",
    ],
    prerequisitesEn: [
      "Previous lesson's auth: a known logged-in user.",
      "Model binding fetches, never authorizes, from the routing lesson.",
      "401 vs 403 status codes and their difference.",
    ],
    objectivesAr: [
      "كتابة وسيط مخصص وتسجيله عالميًا أو لمسارات.",
      "سياسة نموذج بقدرات عرض وإنشاء وتحديث وحذف وملكية.",
      "بوابات لقدرات عامة كإدارة وميزات مدفوعة.",
      "فحص صلاحية في مسار ومتحكم وقالب وطلب نموذج.",
      "تمييز `401` غير مسجل عن `403` ممنوع وتجربة كل منهما.",
    ],
    objectivesEn: [
      "Write custom middleware and register it globally or per route.",
      "A model policy with view, create, update, delete, and ownership abilities.",
      "Gates for general abilities like admin and paid features.",
      "Check permissions in route, controller, template, and form request.",
      "Distinguish 401 unauthenticated from 403 forbidden and each experience.",
    ],
    explanationAr: [
      "الوسيط دالة تستقبل طلبًا وإغلاق التالي: تعالج قبل، تمرر، تعالج الاستجابة بعد — بصلة طبقات رأيت محاكاتها في الدرس الأول. وسطاء مدمجون يحملون أثقالًا: `auth` و`verified` و`throttle` و`CSRF` ضمن مجموعة `web`، وتوقيع روابط، وضبط لغة. وسيطك المخصص لمهام عرضية: فرض `HTTPS`، ترويسات أمان، تسجيل طلبات بطيئة، وضع صيانة لقطاع. ما يخص عملية واحدة يبقى في متحكمها، لا وسيطًا عامًا.",
      "التخويل طبقتان: بوابة (`Gate`) قدرة عامة بلا نموذج محدد — `admin`، `export-reports` — تعرّف إغلاقًا في مزوّد. وسياسة (`Policy`) كلاس قدرات نموذج: `update(User $user, Post $post)` يفحص الملكية، و`delete` قد يسمح للمالك أو المدير، و`before` يمنح المدير كل شيء بوعي. السياسة توثق قانون الملكية في مكان واحد مختبر، بدل شروط متناثرة في متحكمات وقوالب تتناقض مع الوقت.",
      "الفحص في كل طبقة لغرض مختلف: وسيط `can:update,post` على المسار يرفض مبكرًا، و`$this->authorize()` في المتحكم أو `authorize()` في طلب النموذج يحمي العملية، و`@can` في القالب يخفي أزرارًا لا يملكها المستخدم تجربةً لا أمانًا — إخفاء زر لا يحمي رابطًا مباشرًا أبدًا. الدفاع الحقيقي على الخادم في مسار العملية نفسها، والعرض مجرد مرآة.",
      "`401` يعني لا هوية (سجل دخولك) و`403` يعني هوية بلا حق (ممنوع). أحيانًا `404` أأمن من `403` لإخفاء وجود مورد خاص أصلًا، قرار منتج واعٍ. أدوار وصلاحيات دقيقة (`Roles/Permissions`) تأتي بحزم ك`spatie/laravel-permission` عند نمو الحاجة، لكن ابدأ بسياسات وبوابات بسيطة؛ نظام أدوار ضخم لمدونة تعقيد سابق لأوانه.",
    ],
    explanationEn: [
      "Middleware is a function receiving a request and the next closure: process before, pass through, process the response after—onion layers you simulated in lesson one. Built-in middleware carry heavy loads: auth, verified, throttle, CSRF inside the web group, signed links, locale setting. Your custom middleware serves cross-cutting tasks: forcing HTTPS, security headers, logging slow requests, maintenance for a segment. What belongs to one operation stays in its controller, not global middleware.",
      "Authorization has two layers: a gate is a general ability without a specific model—admin, export-reports—defined as a closure in a provider. A policy is a model-abilities class: update(User $user, Post $post) checks ownership, delete may allow owner or admin, and before grants admins everything consciously. The policy documents ownership law in one tested place, instead of scattered conditions in controllers and templates contradicting over time.",
      "Checking at each layer serves a different purpose: can:update,post middleware on the route rejects early, $this->authorize() in the controller or authorize() in the form request protects the operation, and @can in the template hides buttons the user lacks as experience, not security—hiding a button never protects a direct link. Real defense is server-side on the operation route itself; the view is only a mirror.",
      "401 means no identity (log in) and 403 means identity without right (forbidden). Sometimes 404 is safer than 403 to hide a private resource's very existence—a conscious product decision. Fine-grained roles/permissions come via packages like spatie/laravel-permission as need grows, but start with simple policies and gates; a huge role system for a blog is premature complexity.",
    ],
    sections: [
      {
        title: {
          ar: "وسيط ترويسات أمان مخصص",
          en: "Custom security-headers middleware",
        },
        paragraphs: {
          ar: [
            "وسيط يضيف ترويسات حماية لكل استجابة ويفرض لغة من تفضيل مستخدم. تسجيله في `bootstrap/app.php` ضمن مجموعة `web` أو عالميًا حسب الحاجة.",
            "الوسيط الرشيق مهمة عرضية واحدة؛ منطق عملية محددة لا يعيش هنا.",
          ],
          en: [
            "Middleware adding protection headers to every response and setting locale from user preference. Register it in bootstrap/app.php in the web group or globally as needed.",
            "Slim middleware, one cross-cutting task; specific operation logic does not live here.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\nnamespace App\\Http\\Middleware;\n\nuse Closure;\nuse Illuminate\\Http\\Request;\nuse Symfony\\Component\\HttpFoundation\\Response;\n\nfinal class SecurityHeaders\n{\n    public function handle(Request $request, Closure $next): Response\n    {\n        $response = $next($request);\n        $response->headers->set('X-Content-Type-Options', 'nosniff');\n        $response->headers->set('X-Frame-Options', 'SAMEORIGIN');\n        $response->headers->set('Referrer-Policy', 'strict-origin-when-cross-origin');\n        return $response;\n    }\n}\n\n// bootstrap/app.php: $middleware->web(append: [SecurityHeaders::class]);",
          explanation: {
            ar: "مثال عملي: وسيط ترويسات أمان مخصص",
            en: "Practical example: Custom security-headers middleware",
          },
          expectedOutput: "Every web response carries security headers",
        },
        table: {
          title: {
            ar: "قرار: وسيط أم بوابة أم سياسة؟",
            en: "Decision: middleware, gate, or policy?",
          },
          headers: {
            ar: ["الحالة", "الحكم", "السبب"],
            en: ["Situation", "Verdict", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "فرض `HTTPS` وترويسات أمان لكل طلب",
                "وسيط عام",
                "مهمة عرضية قبل كل متحكم",
              ],
              cellsEn: [
                "Force HTTPS and security headers per request",
                "Global middleware",
                "Cross-cutting task before every controller",
              ],
            },
            {
              cellsAr: [
                "من يعدّل هذا المقال بعينه؟",
                "سياسة `PostPolicy::update`",
                "قدرة على نموذج وملكية",
              ],
              cellsEn: [
                "Who may edit this specific post?",
                "PostPolicy::update",
                "An ability on a model and ownership",
              ],
            },
            {
              cellsAr: [
                "من يدخل لوحة الإدارة؟",
                "بوابة `admin`",
                "قدرة عامة بلا نموذج محدد",
              ],
              cellsEn: [
                "Who enters the admin panel?",
                "admin gate",
                "A general ability, no specific model",
              ],
            },
            {
              cellsAr: [
                "إخفاء زر حذف عن غير المالك",
                "`@can` في القالب + فحص خادم",
                "تجربة مرآة، والأمان على المسار",
              ],
              cellsEn: [
                "Hide delete button from non-owner",
                "@can in template + server check",
                "Experience mirror; security on the route",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وسيط بوسائط عبر `handle` إضافية",
            en: "Tip: parameterized middleware via extra handle args",
          },
          body: {
            ar: "وسيط دور يقبل وسيطًا (`role:admin`) فيعيد استخدامه لمستويات متعددة بدل نسخ كلاسات.",
            en: "A role middleware accepting an argument (role:admin) reuses across levels instead of copying classes.",
          },
        },
      },
      {
        title: {
          ar: "سياسة مقال بملكية ومدير",
          en: "A post policy with ownership and admin",
        },
        paragraphs: {
          ar: [
            "قانون الملكية في مكان واحد: مالك يعدّل ويحذف، مدير يتجاوز بـ`before`، وغيرهما `403`. مسودة لا يراها إلا مالكها ومدير.",
            "السياسة تُكتشف باتفاقية الاسم `PostPolicy` لنموذج `Post` دون تسجيل يدوي غالبًا.",
          ],
          en: [
            "Ownership law in one place: owner edits and deletes, admin bypasses via before, others 403. A draft is visible only to owner and admin.",
            "The policy is discovered by naming convention PostPolicy for the Post model, usually without manual registration.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\nnamespace App\\Policies;\n\nuse App\\Models\\Post;\nuse App\\Models\\User;\n\nfinal class PostPolicy\n{\n    public function before(User $user, string $ability): ?bool\n    {\n        return $user->is_admin ? true : null; // admin bypass, consciously\n    }\n\n    public function view(?User $user, Post $post): bool\n    {\n        return $post->status === PostStatus::Published\n            || $user?->id === $post->author_id;\n    }\n\n    public function update(User $user, Post $post): bool\n    {\n        return $user->id === $post->author_id;\n    }\n\n    public function delete(User $user, Post $post): bool\n    {\n        return $user->id === $post->author_id;\n    }\n}",
          explanation: {
            ar: "مثال عملي: سياسة مقال بملكية ومدير",
            en: "Practical example: A post policy with ownership and admin",
          },
          expectedOutput: "Non-owner edit attempt -> 403; owner and admin pass",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: `before` تجاوز شامل خطير",
            en: "Warning: before is a sweeping bypass",
          },
          body: {
            ar: "مدير يتجاوز كل قدرة بما فيها ما لم تقصده مستقبلًا؛ وثّق واختبر، أو قيّد التجاوز بقدرات محددة.",
            en: "An admin bypasses every ability including future unintended ones; document and test, or scope the bypass to specific abilities.",
          },
        },
      },
      {
        title: {
          ar: "فحص في مسار ومتحكم وقالب",
          en: "Checking in route, controller, and template",
        },
        paragraphs: {
          ar: [
            "ثلاث طبقات لثلاثة أغراض: رفض مبكر على المسار، حماية عملية في طلب النموذج، وإخفاء تجربة في القالب. أي طبقة وحدها لا تكفي أمانًا وتجربة معًا.",
            "بوابة إدارة عامة تحمي مجموعة مسارات الإدارة كلها بوسيط `can:admin`.",
          ],
          en: [
            "Three layers, three purposes: early rejection on the route, operation protection in the form request, experience hiding in the template. No single layer suffices for security and experience together.",
            "A general admin gate protects the whole admin route group via can:admin middleware.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\n// routes/web.php\nRoute::middleware(['auth', 'can:update,post'])\n    ->get('/posts/{post}/edit', [PostController::class, 'edit']);\n\nRoute::middleware(['auth', 'can:admin'])->prefix('admin')->group(function () {\n    Route::get('/dashboard', AdminDashboardController::class);\n});\n\n// AppServiceProvider::boot(): Gate::define('admin', fn (User $u) => $u->is_admin);\n",
          explanation: {
            ar: "مثال عملي: فحص في مسار ومتحكم وقالب",
            en: "Practical example: Checking in route, controller, and template",
          },
          expectedOutput:
            "Non-owner edit URL -> 403 before controller; non-admin -> 403 on admin",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: إخفاء زر ليس حماية",
            en: "Security: hiding a button is not protection",
          },
          body: {
            ar: "مهاجم يطلب الرابط مباشرة متجاوزًا القالب؛ فحص الخادم على المسار والعملية هو الدفاع الحقيقي وحده.",
            en: "An attacker requests the URL directly bypassing the template; server checks on route and operation are the only real defense.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: حماية بإخفاء عناصر واجهة فقط",
          en: "Mistake: protecting by hiding UI elements only",
        },
        body: {
          ar: "رابط مباشر يتجاوز القالب؛ افحص صلاحية على الخادم في كل عملية حساسة.",
          en: "A direct link bypasses the template; check permission server-side on every sensitive operation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شروط ملكية متناثرة متناقضة",
          en: "Mistake: scattered contradictory ownership conditions",
        },
        body: {
          ar: "متحكم يسمح وقالب يخفي وطلب نموذج يرفض؛ سياسة واحدة قانون موحّد مختبر.",
          en: "Controller allows, template hides, form request denies; one policy is unified tested law.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نظام أدوار ضخم قبل الحاجة",
          en: "Mistake: a huge role system before need",
        },
        body: {
          ar: "تعقيد إدارة واختبار سابق لأوانه؛ بوابات وسياسات بسيطة حتى يفرض النمو أدوارًا دقيقة.",
          en: "Premature management and testing complexity; simple gates and policies until growth demands fine roles.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: سياسة تعليق", en: "Exercise: a comment policy" },
        prompt: {
          ar: "اكتب سياسة تعليق: مالك يحذف تعليقه، ومالك مقال يحذف تعليقات مقالاته، ومدير يتجاوز.",
          en: "Write a comment policy: owner deletes own comment, post owner deletes comments on their posts, admin bypasses.",
        },
        requirements: {
          ar: [
            "قدرة `delete` بفحصي ملكية واضحين.",
            "اختبار ذهني: غريب يحاول حذف تعليق غيره فيُرفض.",
          ],
          en: [
            "A delete ability with two clear ownership checks.",
            "Mental test: a stranger deleting another's comment is denied.",
          ],
        },
        hint: {
          ar: "علاقة التعليق بمقاله تتيح فحص مالك المقال.",
          en: "The comment's post relation enables checking the post owner.",
        },
        solution: {
          language: "php",
          code: "<?php\npublic function delete(User $user, Comment $comment): bool\n{\n    return $user->id === $comment->author_id\n        || $user->id === $comment->post->author_id;\n}\n// plus before() admin bypass as in PostPolicy",
          explanation: {
            ar: "إشراف مجتمعي بقانون ملكية مزدوج واضح.",
            en: "Community moderation with clear dual-ownership law.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: وسيط لغة مستخدم",
          en: "Exercise: a user-locale middleware",
        },
        prompt: {
          ar: "اكتب وسيطًا يضبط لغة التطبيق من تفضيل مستخدم مسجل أو ترويسة متصفح، وسجّله لمجموعة `web`.",
          en: "Write middleware setting app locale from a logged-in user's preference or browser header; register it for the web group.",
        },
        requirements: {
          ar: [
            "لغة مدعومة فقط من قائمة بيضاء عربي/إنجليزي.",
            "لا يكسر زائرًا بلا تفضيل.",
          ],
          en: [
            "Only supported locales from an ar/en whitelist.",
            "Never breaks a guest without preference.",
          ],
        },
        hint: {
          ar: "قائمة بيضاء تمنع لغة ملغومة من ترويسة.",
          en: "A whitelist prevents a crafted locale from the header.",
        },
        solution: {
          language: "php",
          code: "<?php\npublic function handle(Request $request, Closure $next): Response\n{\n    $locale = $request->user()?->locale\n        ?? $request->getPreferredLanguage(['ar', 'en']);\n    if (in_array($locale, ['ar', 'en'], true)) {\n        app()->setLocale($locale);\n    }\n    return $next($request);\n}",
          explanation: {
            ar: "عربي/إنجليزي حسب المستخدم في كل طلب ويب.",
            en: "Arabic/English per user on every web request.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الوسطاء طبقات عرضية قبل المتحكم وبعد الاستجابة.",
      "السياسة قانون ملكية نموذج في مكان واحد مختبر.",
      "البوابة قدرة عامة، والسياسة قدرة على نموذج بعينه.",
      "إخفاء واجهة تجربة، وفحص خادم أمان — كلاهما لازم.",
      "`401` لا هوية و`403` هوية بلا حق، و`404` أحيانًا أأمن.",
    ],
    takeawaysEn: [
      "Middleware are cross-cutting layers before the controller and after the response.",
      "A policy is model ownership law in one tested place.",
      "A gate is a general ability; a policy is an ability on a specific model.",
      "UI hiding is experience, server checking is security—both required.",
      "401 no identity, 403 identity without right, 404 sometimes safer.",
    ],
    glossary: [
      {
        term: "Middleware",
        definition: {
          ar: "طبقة تعالج الطلب قبل المتحكم والاستجابة بعده.",
          en: "A layer processing the request before the controller and response after.",
        },
      },
      {
        term: "Gate",
        definition: {
          ar: "قدرة تخويل عامة بلا نموذج محدد.",
          en: "A general authorization ability without a specific model.",
        },
      },
      {
        term: "Policy",
        definition: {
          ar: "كلاس قدرات تخويل على نموذج بعينه وملكيته.",
          en: "An authorization abilities class for a specific model and its ownership.",
        },
      },
      {
        term: "IDOR",
        definition: {
          ar: "وصول مباشر لمورد غيرك بتغيير معرّف بلا فحص ملكية.",
          en: "Direct access to another's resource by changing an id without ownership checks.",
        },
      },
      {
        term: "Before Hook",
        definition: {
          ar: "دالة سياسة تتجاوز كل القدرات لصنف مستخدم كمدير.",
          en: "A policy method bypassing all abilities for a user class like admin.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// Pure-PHP miniature: middleware onion + ownership policy.\nfunction authorize(array $user, array $post, string $ability): bool\n{\n    if ($user['is_admin']) {\n        return true; // before() bypass\n    }\n    return match ($ability) {\n        'view' => $post['status'] === 'published' || $user['id'] === $post['author_id'],\n        'update', 'delete' => $user['id'] === $post['author_id'],\n        default => false,\n    };\n}\n\n$owner = ['id' => 1, 'is_admin' => false];\n$stranger = ['id' => 2, 'is_admin' => false];\n$admin = ['id' => 3, 'is_admin' => true];\n$draft = ['author_id' => 1, 'status' => 'draft'];\n\nforeach (['owner' => $owner, 'stranger' => $stranger, 'admin' => $admin] as $name => $u) {\n    printf(\"%s update draft: %s\\n\", $name, authorize($u, $draft, 'update') ? 'allow' : '403');\n}",
    quiz: [
      {
        questionAr:
          "زر حذف مخفي عن غير المالك لكن رابط الحذف يعمل مباشرة لأي مسجل. الخلل؟",
        questionEn:
          "The delete button is hidden from non-owners but the delete URL works directly for any logged-in user. The flaw?",
        optionsAr: [
          "إخفاء واجهة ليس أمانًا؛ يلزم فحص سياسة على الخادم",
          "الزر يحتاج لونًا مختلفًا",
          "الجلسة طويلة",
          "القالب غير مخزّن",
        ],
        optionsEn: [
          "UI hiding is not security; a server-side policy check is required",
          "The button needs a different color",
          "Session too long",
          "Template not cached",
        ],
        answer: 0,
        explanationAr: "الدفاع على مسار العملية لا في العرض.",
        explanationEn: "Defense lives on the operation route, not the view.",
      },
      {
        questionAr: "من يعدّل هذا المقال بعينه بناء على ملكيته؟ الأداة الصحيحة؟",
        questionEn:
          "Who may edit this specific post based on ownership? The right tool?",
        optionsAr: [
          "وسيط عام",
          "سياسة `PostPolicy::update`",
          "بوابة عامة فقط",
          "شرط في القالب",
        ],
        optionsEn: [
          "Global middleware",
          "PostPolicy::update",
          "A general gate only",
          "A template condition",
        ],
        answer: 1,
        explanationAr: "قدرة على نموذج محدد مكانها السياسة.",
        explanationEn: "An ability on a specific model belongs in a policy.",
      },
      {
        questionAr:
          "زائر غير مسجل طلب صفحة محمية، ومسجل بلا حق طلب إدارة. الحالتان؟",
        questionEn:
          "A guest requested a protected page; a logged-in user without right requested admin. The statuses?",
        optionsAr: [
          "كلاهما `403`",
          "كلاهما `404` دائمًا",
          "`401` أو إعادة توجيه دخول للأول، و`403` للثاني",
          "كلاهما نجاح",
        ],
        optionsEn: [
          "Both 403",
          "Both always 404",
          "401 or login redirect for the first, 403 for the second",
          "Both succeed",
        ],
        answer: 2,
        explanationAr: "لا هوية تختلف عن هوية بلا حق.",
        explanationEn: "No identity differs from identity without right.",
      },
      {
        questionAr: "ترويسات أمان ولغة مستخدم لكل طلب ويب. المكان الصحيح؟",
        questionEn:
          "Security headers and user locale for every web request. The right place?",
        optionsAr: [
          "كل متحكم على حدة",
          "قالب التخطيط فقط",
          "هجرة قاعدة بيانات",
          "وسيط مجموعة `web`",
        ],
        optionsEn: [
          "Each controller separately",
          "Layout template only",
          "A database migration",
          "Web-group middleware",
        ],
        answer: 3,
        explanationAr: "مهام عرضية لكل طلب مكانها الوسطاء.",
        explanationEn: "Cross-cutting per-request tasks belong in middleware.",
      },
    ],
  },
  {
    slug: "laravel-sanctum-api-resources",
    titleAr:
      "واجهات `API` بـ`Sanctum` وموارد `API`: رموز وقدرات وعقود `JSON` ثابتة",
    titleEn:
      "APIs with Sanctum and API resources: tokens, abilities, and stable JSON contracts",
    summaryAr:
      "`Sanctum` نظام مصادقة `Laravel` الخفيف: رموز وصول شخصية (`Personal Access Tokens`) بقدرات (`Abilities`) لتطبيقات موبايل وعملاء خارجيين، ومصادقة جلسة `SPA` بنفس النطاق بكوكيز `CSRF`. موارد `API` (`API Resources`) طبقة تحويل من نموذج إلى عقد `JSON` ثابت لا يتسرب منه حقل داخلي. نبني هنا `API` مدونة: تثبيت `Sanctum`، وإصدار رموز وإلغاؤها، ومسارات `apiResource`، وموارد ومجموعات وترقيم، وأخطاء `JSON` موحدة وتحديد معدل.",
    summaryEn:
      "Sanctum is Laravel's light authentication system: personal access tokens with abilities for mobile apps and external clients, and same-domain SPA session authentication with CSRF cookies. API resources are a transformation layer from model to stable JSON contract leaking no internal field. Here we build a blog API: installing Sanctum, issuing and revoking tokens, apiResource routes, resources, collections, and pagination, unified JSON errors, and rate limiting.",
    duration: "70 دقيقة",
    source: "https://laravel.com/docs/11.x/sanctum",
    prerequisitesAr: [
      "مصادقة جلسة وصلاحيات الدرسين السابقين.",
      "`REST` وحالات `HTTP` و`JSON` من كورس `REST/OpenAPI`.",
      "فرق عميل متصفح بنفس النطاق وعميل موبايل خارجي.",
    ],
    prerequisitesEn: [
      "Session auth and authorization from the previous lessons.",
      "REST, HTTP statuses, and JSON from the REST/OpenAPI course.",
      "Same-domain browser client vs external mobile client difference.",
    ],
    objectivesAr: [
      "تثبيت `Sanctum` وفهم وضعي الرموز وجلسة `SPA`.",
      "إصدار رموز بقدرات وانتهاء وإلغاء عند الخروج أو الاختراق.",
      "مسارات `apiResource` بمتحكمات `API` رشيقة وسياسات.",
      "موارد `API` ومجموعات وترقيم بعقد `JSON` ثابت آمن.",
      "أخطاء `JSON` موحدة وتحديد معدل وإصدار واجهة.",
    ],
    objectivesEn: [
      "Install Sanctum and understand token mode vs SPA session mode.",
      "Issue tokens with abilities and expiry; revoke on logout or compromise.",
      "apiResource routes with slim API controllers and policies.",
      "API resources, collections, and pagination with a stable safe JSON contract.",
      "Unified JSON errors, rate limiting, and API versioning.",
    ],
    explanationAr: [
      "`Sanctum` يحل مشكلتين ببساطة مقصودة: رموز وصول شخصية يصدرها مستخدم لعميل موبايل أو سكربت، تُخزّن مجزّأة في قاعدة البيانات وتُرسل ترويسة `Bearer`، بقدرات (`abilities`) تحدد ما يسمح به الرمز كقراءة فقط. ومصادقة `SPA` بنفس النطاق تستعمل جلسة وكوكيز `CSRF` العادية بلا رموز. لا `OAuth` كامل هنا؛ إن احتجت تفويض طرف ثالث بموافقة مستخدم فتلك `Passport`، وتعقيدها لا يُستدعى بلا حاجة.",
      "الرمز سر ككلمة مرور: يظهر مرة عند الإصدار، ويُخزّن مجزّأ، وله انتهاء وقدرات دنيا، ويُلغى عند خروج الجهاز أو اشتباه اختراق. قدرات الرمز طبقة فوق صلاحيات المستخدم لا بديل عنها: رمز قراءة لمدير لا يكتب، وسياسات الملكية تسري على `API` كما الويب. تسجيل دخول `API` يصدر رمزًا بعد تحقق بيانات وتحديد معدل، ولا يعيد كلمة مرور أو تجزئتها أبدًا.",
      "موارد `API` (`JsonResource`) عقد تحويل صريح: تختار الحقول وأسماءها وتنسيقها وعلاقاتها المشروطة بتحميلها، فلا يتسرب `password` أو حقول داخلية ولا ينكسر عميل عند تغيير عمود. مجموعة موارد مع ترقيم تعيد `data` و`links` و`meta` بعقد ثابت. إعادة النموذج مباشرة `return $post` اختصار خطر: عقدك يصبح مخطط قاعدتك حرفيًا.",
      "عقد `API` احترافي يشمل أخطاء موحدة: تحقق `422` بأخطاء حقول، ومصادقة `401`، وتخويل `403`، وغير موجود `404`، وتحديد معدل `429` بترويسات، كلها `JSON` بشكل متسق يستهلكه العميل برمجيًا. إصدار الواجهة (`/api/v1`) يحمي عملاء من كسر تغييرات، وتوثيق `OpenAPI` يصف العقد. مسارات `API` بلا جلسة ولا `CSRF` للرموز، وبوسطاء `throttle:api` افتراضيًا.",
    ],
    explanationEn: [
      "Sanctum solves two problems with deliberate simplicity: personal access tokens a user issues to a mobile client or script, stored hashed in the database and sent as a Bearer header, with abilities defining what the token may do like read-only. And same-domain SPA authentication uses the normal session and CSRF cookies without tokens. No full OAuth here; if you need third-party delegation with user consent that is Passport, whose complexity is not summoned without need.",
      "A token is a secret like a password: shown once at issuance, stored hashed, with expiry and minimal abilities, revoked on device logout or suspected compromise. Token abilities layer above user permissions, not replace them: an admin's read token cannot write, and ownership policies apply to API as to web. API login issues a token after credential verification and rate limiting, never returning a password or its hash.",
      "API resources (JsonResource) are an explicit transformation contract: you choose fields, names, formats, and relations conditional on loading, so no password or internal field leaks and no client breaks when a column changes. A resource collection with pagination returns data, links, and meta in a stable contract. Returning the model directly (return $post) is a dangerous shortcut: your contract becomes your database schema literally.",
      "A professional API contract includes unified errors: validation 422 with field errors, authentication 401, authorization 403, not found 404, rate limit 429 with headers—all consistent JSON the client consumes programmatically. API versioning (/api/v1) protects clients from breaking changes, and OpenAPI documentation describes the contract. Token API routes are sessionless without CSRF, with throttle:api middleware by default.",
    ],
    sections: [
      {
        title: {
          ar: "تثبيت `Sanctum` وإصدار رمز",
          en: "Installing Sanctum and issuing a token",
        },
        paragraphs: {
          ar: [
            "أمر التثبيت ينشر إعدادًا وهجرة رموز ويفعّل مسارات `API`. نموذج المستخدم بسمة `HasApiTokens` يصدر رموزًا بقدرات وانتهاء.",
            "الرمز النصي يظهر مرة واحدة في الاستجابة؛ قاعدة البيانات تحفظ تجزئته فقط.",
          ],
          en: [
            "The install command publishes config and a tokens migration and enables API routes. The user model with HasApiTokens issues tokens with abilities and expiry.",
            "The plain token appears once in the response; the database keeps only its hash.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "php artisan install:api   # Sanctum + routes/api.php\n\n# User model: use Laravel\\Sanctum\\HasApiTokens;\n# Login endpoint issues a token after credential check + rate limiting:",
          explanation: {
            ar: "مثال عملي: تثبيت `Sanctum` وإصدار رمز",
            en: "Practical example: Installing Sanctum and issuing a token",
          },
          expectedOutput:
            "personal_access_tokens table migrated; /api routes live",
        },
        table: {
          title: {
            ar: "قرار: أي مصادقة عميل؟",
            en: "Decision: which client authentication?",
          },
          headers: {
            ar: ["الحالة", "الحكم", "السبب"],
            en: ["Situation", "Verdict", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تطبيق موبايل أو سكربت خارجي",
                "رموز `Sanctum` بقدرات",
                "سر قابل للإلغاء والانتهاء لكل جهاز",
              ],
              cellsEn: [
                "Mobile app or external script",
                "Sanctum tokens with abilities",
                "Revocable expiring secret per device",
              ],
            },
            {
              cellsAr: [
                "`SPA` بنفس نطاق `Laravel`",
                "جلسة `Sanctum` وكوكيز `CSRF`",
                "بلا رموز في متصفح عرضة لسرقة",
              ],
              cellsEn: [
                "SPA on the same Laravel domain",
                "Sanctum session + CSRF cookies",
                "No tokens in a theft-prone browser",
              ],
            },
            {
              cellsAr: [
                "تفويض طرف ثالث بموافقة مستخدم",
                "`Passport` (`OAuth2`)",
                "بروتوكول تفويض كامل عند الحاجة فقط",
              ],
              cellsEn: [
                "Third-party delegation with user consent",
                "Passport (OAuth2)",
                "Full delegation protocol only when needed",
              ],
            },
            {
              cellsAr: [
                "عميل قراءة عامة فقط",
                "رمز قدرة `read` أو مسارات عامة محدودة المعدل",
                "أدنى صلاحية ممكنة دائمًا",
              ],
              cellsEn: [
                "Public read-only client",
                "Read-ability token or rate-limited public routes",
                "Least privilege always",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: رمز بأدنى قدرة وانتهاء",
            en: "Security: tokens with least ability and expiry",
          },
          body: {
            ar: "رمز بلا انتهاء وقدرات كاملة سر دائم كامل الصلاحية؛ حدّد قدرة وانتهاء وجهازًا لكل رمز.",
            en: "A non-expiring full-ability token is a permanent full-power secret; scope ability, expiry, and device per token.",
          },
        },
      },
      {
        title: {
          ar: "مسارات ومتحكم `API` بموارد",
          en: "API routes and controller with resources",
        },
        paragraphs: {
          ar: [
            "`apiResource` يولّد أفعال `JSON` بلا صفحات نموذج، ووسطاء `auth:sanctum` يحمي الكتابة، وسياسة الملكية تسري كما الويب.",
            "المورد يختار الحقول ويضمّن علاقات محملة فقط، فلا تسرب ولا استعلامات خفية.",
          ],
          en: [
            "apiResource generates JSON actions without form pages, auth:sanctum middleware protects writing, and ownership policy applies as on web.",
            "The resource chooses fields and includes only loaded relations—no leaks, no hidden queries.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\n// routes/api.php\nuse App\\Http\\Controllers\\Api\\PostController;\nuse Illuminate\\Support\\Facades\\Route;\n\nRoute::prefix('v1')->group(function () {\n    Route::apiResource('posts', PostController::class)->only(['index', 'show']);\n    Route::middleware('auth:sanctum')->group(function () {\n        Route::apiResource('posts', PostController::class)\n            ->except(['index', 'show']);\n        Route::post('/logout', LogoutController::class);\n    });\n});\n\n// app/Http/Resources/PostResource.php\nfinal class PostResource extends JsonResource\n{\n    public function toArray(Request $request): array\n    {\n        return [\n            'id' => $this->id,\n            'title' => $this->title,\n            'slug' => $this->slug,\n            'status' => $this->status->value,\n            'author' => new UserResource($this->whenLoaded('author')),\n            'tags' => TagResource::collection($this->whenLoaded('tags')),\n            'comments_count' => $this->whenCounted('comments'),\n            'published_at' => $this->published_at?->toIso8601String(),\n        ];\n    }\n}",
          explanation: {
            ar: "مثال عملي: مسارات ومتحكم `API` بموارد",
            en: "Practical example: API routes and controller with resources",
          },
          expectedOutput:
            "GET /api/v1/posts -> { data: [...], links: {...}, meta: {...} }",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: `whenLoaded` يمنع تسرب واستعلام خفي",
            en: "Tip: whenLoaded prevents leaks and hidden queries",
          },
          body: {
            ar: "علاقة غير محملة لا تظهر ولا تُجلب كسولًا داخل المورد، فيبقى عقدك وأداؤك متوقعين.",
            en: "An unloaded relation neither appears nor lazy-loads inside the resource, keeping contract and performance predictable.",
          },
        },
      },
      {
        title: {
          ar: "قدرات رمز وإلغاء خروج",
          en: "Token abilities and logout revocation",
        },
        paragraphs: {
          ar: [
            "فحص قدرة الرمز في العملية: رمز قراءة يرفض كتابة ولو كان صاحبه مديرًا. الخروج يلغي رمز الجهاز الحالي فقط لا كل الأجهزة.",
            "عند اشتباه اختراق: إلغاء كل رموز المستخدم وإجباره دخولًا جديدًا وتغيير كلمة مرور.",
          ],
          en: [
            "Check token ability in the operation: a read token refuses writing even if its owner is admin. Logout revokes only the current device token, not all devices.",
            "On suspected compromise: revoke all user tokens, force fresh login and password change.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\n// Issuing with abilities + expiry\n$token = $user->createToken(\n    name: $request->input('device_name'),\n    abilities: ['posts:read', 'posts:write'],\n    expiresAt: now()->addDays(30),\n)->plainTextToken;\n\n// Guarding an operation by ability (in addition to policy)\nabort_unless($request->user()->tokenCan('posts:write'), 403);\n\n// Logout: revoke current device token only\n$request->user()->currentAccessToken()->delete();",
          explanation: {
            ar: "مثال عملي: قدرات رمز وإلغاء خروج",
            en: "Practical example: Token abilities and logout revocation",
          },
          expectedOutput:
            "Read-only token write attempt -> 403; logout kills that device token",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قدرة رمز لا تلغي سياسة ملكية",
            en: "Warning: token ability does not cancel ownership policy",
          },
          body: {
            ar: "رمز كتابة يسمح بنوع العملية، والسياسة تقرر على أي مقال؛ طبقتان معًا دائمًا.",
            en: "A write token permits the operation type; the policy decides on which post—both layers always.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: إعادة نموذج مباشرة في `API`",
          en: "Mistake: returning a model directly in an API",
        },
        body: {
          ar: "حقول داخلية وتجزئات تتسرب وعقدك يرتبط بمخطط قاعدتك؛ مورد صريح دائمًا.",
          en: "Internal fields and hashes leak and your contract binds to your schema; always an explicit resource.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: رمز كامل القدرة بلا انتهاء",
          en: "Mistake: a full-ability non-expiring token",
        },
        body: {
          ar: "سر مسروق واحد صلاحية دائمة كاملة؛ أدنى قدرة وانتهاء وإلغاء جهازي.",
          en: "One stolen secret is permanent full power; least ability, expiry, per-device revocation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كسر عقد `JSON` بلا إصدار",
          en: "Mistake: breaking a JSON contract without versioning",
        },
        body: {
          ar: "عملاء موبايل منشورة تنكسر بصمت؛ إصدار واجهة وتغييرات متوافقة خلفيًا.",
          en: "Published mobile clients break silently; version the API and keep changes backward-compatible.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: `API` مقالات كامل",
          en: "Exercise: a complete posts API",
        },
        prompt: {
          ar: "ابنِ `apiResource` مقالات بموارد وترقيم وكتابة محمية برمز وقدرة وسياسة ملكية.",
          en: "Build a posts apiResource with resources, pagination, and writing protected by token, ability, and ownership policy.",
        },
        requirements: {
          ar: [
            "قراءة عامة، كتابة برمز قدرة كتابة ومالك فقط.",
            "أخطاء `JSON` موحدة الحالات.",
          ],
          en: [
            "Public read; write by write-ability token and owner only.",
            "Unified JSON error statuses.",
          ],
        },
        hint: {
          ar: "اختبر برمز قراءة يحاول كتابة فيُرفض `403`.",
          en: "Test a read token attempting write, rejected 403.",
        },
        solution: {
          language: "bash",
          code: 'curl -H "Accept: application/json" http://localhost:8000/api/v1/posts\ncurl -X POST -H "Authorization: Bearer TOKEN" -H "Accept: application/json" \\\n  -d "title=Hello&slug=hello&body=..." http://localhost:8000/api/v1/posts',
          explanation: {
            ar: "عقد `JSON` ثابت محمي بطبقات مصادقة وتخويل وقدرة.",
            en: "A stable JSON contract protected by auth, authorization, and ability layers.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إدارة رموز أجهزة",
          en: "Exercise: device token management",
        },
        prompt: {
          ar: "اعرض رموز مستخدم بأسماء أجهزة وآخر استخدام، واسمح بإلغاء جهاز بعينه.",
          en: "List a user's tokens with device names and last use; allow revoking a specific device.",
        },
        requirements: {
          ar: [
            "لا يعرض رمزًا نصيًا أبدًا بعد الإصدار.",
            "إلغاء جهاز لا يطرد بقية الأجهزة.",
          ],
          en: [
            "Never displays a plain token after issuance.",
            "Revoking one device does not kick out the rest.",
          ],
        },
        hint: {
          ar: "جدول الرموز يحمل اسمًا وآخر استخدام وانتهاء جاهزة للعرض.",
          en: "The tokens table carries name, last use, and expiry ready to display.",
        },
        solution: {
          language: "php",
          code: "<?php\n$tokens = $user->tokens()\n    ->select(['id', 'name', 'abilities', 'last_used_at', 'expires_at'])\n    ->latest()->get();\n\n$user->tokens()->whereKey($tokenId)->delete(); // revoke one device",
          explanation: {
            ar: "تحكم جهازي برموز كحسابات محترفة.",
            en: "Per-device token control like professional accounts.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`Sanctum` رموز بقدرات للموبايل وجلسة `SPA` بنفس النطاق.",
      "الرمز سر مجزّأ التخزين، أدنى قدرة، منتهٍ، قابل للإلغاء جهازيًا.",
      "موارد `API` عقد `JSON` صريح لا يتسرب منه داخلي.",
      "قدرة رمز وسياسة ملكية طبقتا حماية معًا.",
      "أخطاء موحدة وإصدار واجهة وتحديد معدل عقد احترافي.",
    ],
    takeawaysEn: [
      "Sanctum: ability tokens for mobile, session for same-domain SPA.",
      "Tokens are hashed at rest, least-ability, expiring, per-device revocable.",
      "API resources are an explicit JSON contract leaking nothing internal.",
      "Token ability and ownership policy are two protection layers together.",
      "Unified errors, API versioning, and rate limiting make a professional contract.",
    ],
    glossary: [
      {
        term: "Personal Access Token",
        definition: {
          ar: "سر يصدره مستخدم لعميل، مجزّأ التخزين، بقدرات وانتهاء.",
          en: "A secret a user issues to a client, hashed at rest, with abilities and expiry.",
        },
      },
      {
        term: "Ability",
        definition: {
          ar: "قدرة رمز تحدد نوع عملياته المسموحة.",
          en: "A token ability defining its permitted operation types.",
        },
      },
      {
        term: "API Resource",
        definition: {
          ar: "طبقة تحويل نموذج إلى عقد `JSON` صريح ثابت.",
          en: "A transformation layer from model to explicit stable JSON contract.",
        },
      },
      {
        term: "Bearer Token",
        definition: {
          ar: "رمز يرسل ترويسة `Authorization` لإثبات هوية عميل.",
          en: "A token sent in the Authorization header proving client identity.",
        },
      },
      {
        term: "API Versioning",
        definition: {
          ar: "إصدار واجهة يحمي عملاء من تغييرات كاسرة.",
          en: "API versioning protecting clients from breaking changes.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// Pure-PHP miniature: token abilities + resource transformation.\nfunction tokenCan(array $token, string $ability): bool\n{\n    return in_array($ability, $token['abilities'], true)\n        || in_array('*', $token['abilities'], true);\n}\n\nfunction postResource(array $post): array\n{\n    // Explicit contract: internal fields never leak.\n    return [\n        'id' => $post['id'],\n        'title' => $post['title'],\n        'slug' => $post['slug'],\n        'published_at' => $post['published_at'],\n    ];\n}\n\n$readToken = ['abilities' => ['posts:read']];\necho 'read token can write: ', tokenCan($readToken, 'posts:write') ? 'yes' : 'no (403)', PHP_EOL;\necho json_encode(postResource([\n    'id' => 1, 'title' => 'Hello', 'slug' => 'hello',\n    'published_at' => '2026-12-27T10:00:00+02:00',\n    'internal_notes' => 'never leak this',\n]), JSON_PRETTY_PRINT), PHP_EOL;",
    quiz: [
      {
        questionAr:
          "`API` يعيد نموذج مستخدم مباشرة فظهر حقل داخلي في الاستجابة. الخلل والعلاج؟",
        questionEn:
          "An API returns a user model directly and an internal field appeared in the response. The flaw and cure?",
        optionsAr: [
          "أخفِ الحقل في القالب",
          "عقد ضمني بمخطط القاعدة؛ مورد `API` صريح يختار الحقول",
          "غيّر اسم العمود",
          "فعّل كاش `API`",
        ],
        optionsEn: [
          "Hide the field in the template",
          "Implicit contract from the schema; an explicit API resource choosing fields",
          "Rename the column",
          "Enable API cache",
        ],
        answer: 1,
        explanationAr: "المورد عقد مقصود لا مرآة قاعدة بيانات.",
        explanationEn:
          "A resource is a deliberate contract, not a database mirror.",
      },
      {
        questionAr:
          "رمز قراءة لمدير حاول حذف مقال غيره فماذا يجب أن يحدث ولماذا؟",
        questionEn:
          "An admin's read token tried deleting another's post; what must happen and why?",
        optionsAr: [
          "ينجح لأنه مدير",
          "ينجح إن كان الرمز جديدًا",
          "يُرفض: قدرة الرمز طبقة فوق صلاحية المستخدم",
          "يُرفض فقط ليلًا",
        ],
        optionsEn: [
          "Succeeds because admin",
          "Succeeds if the token is new",
          "Rejected: token ability layers above user permission",
          "Rejected only at night",
        ],
        answer: 2,
        explanationAr: "أدنى قدرة للرمز تقيد حتى صاحب الصلاحية الكاملة.",
        explanationEn:
          "A token's least ability constrains even a fully privileged owner.",
      },
      {
        questionAr:
          "تطبيق موبايل يحتاج مصادقة، و`SPA` بنفس النطاق تحتاج أخرى. الاختيار؟",
        questionEn:
          "A mobile app needs auth; a same-domain SPA needs another. The choice?",
        optionsAr: [
          "رموز للاثنين في متصفح",
          "كلمات مرور محفوظة في العميل",
          "بلا مصادقة",
          "رموز `Sanctum` للموبايل وجلسة `CSRF` لـ`SPA` بنفس النطاق",
        ],
        optionsEn: [
          "Tokens for both in browser",
          "Passwords stored in the client",
          "No authentication",
          "Sanctum tokens for mobile, CSRF session for same-domain SPA",
        ],
        answer: 3,
        explanationAr: "لكل عميل آلية تناسب نموذج تهديده.",
        explanationEn:
          "Each client gets the mechanism fitting its threat model.",
      },
      {
        questionAr:
          "غيّرت شكل `JSON` فانكسر تطبيق موبايل منشور. الوقاية البنيوية؟",
        questionEn:
          "You changed the JSON shape and a published mobile app broke. The structural prevention?",
        optionsAr: [
          "إصدار واجهة وتغييرات متوافقة خلفيًا وعقد مورد ثابت",
          "إجبار تحديث فوري لكل المستخدمين",
          "إخفاء `API`",
          "تغيير الشكل أسبوعيًا",
        ],
        optionsEn: [
          "API versioning, backward-compatible changes, stable resource contract",
          "Force instant update for all users",
          "Hide the API",
          "Change shape weekly",
        ],
        answer: 0,
        explanationAr: "العقد المنشور التزام لا تفصيل داخلي.",
        explanationEn:
          "A published contract is a commitment, not an internal detail.",
      },
    ],
  },
  {
    slug: "laravel-queues-jobs-events-notifications",
    titleAr: "الطوابير والمهام والأحداث والإشعارات: عمل بطيء خارج الطلب",
    titleEn:
      "Queues, jobs, events, and notifications: slow work outside the request",
    summaryAr:
      "طلب `PHP` قصير لا يحمل عملًا بطيئًا: بريد ومعالجة صور وتقارير ونداءات خارجية تُدفع مهام (`Jobs`) إلى طابور (`Queue`) يعمل عماله (`Workers`) في الخلفية، بأعدة محاولة ومهلات ومهام فاشلة مراقبة. الأحداث (`Events`) والمستمعون (`Listeners`) يفصلون آثارًا جانبية عن منطق العملية، والإشعارات (`Notifications`) توصل بريدًا وقاعدة بيانات وقنوات متعددة. نبني هنا نشر مقال يرسل إشعارات ويعالج صورة غلاف خلفيًا بلا إبطاء مستخدم.",
    summaryEn:
      "A short PHP request carries no slow work: mail, image processing, reports, and external calls are dispatched as jobs to a queue whose workers run in the background, with retries, timeouts, and monitored failed jobs. Events and listeners separate side effects from operation logic, and notifications deliver via mail, database, and multiple channels. Here we build post publishing that sends notifications and processes a cover image in the background without slowing the user.",
    duration: "70 دقيقة",
    source: "https://laravel.com/docs/11.x/queues",
    prerequisitesAr: [
      "نموذج طلب `PHP` القصير من كورس `PHP` والدرس الأول.",
      "مدونة بمصادقة وصلاحيات تعمل.",
      "فكرة عملية خلفية و`CLI` طويل العمر.",
    ],
    prerequisitesEn: [
      "PHP's short request model from the PHP course and lesson one.",
      "A working blog with auth and authorization.",
      "The background process and long-lived CLI idea.",
    ],
    objectivesAr: [
      "إنشاء مهام طابور بوسائط قابلة للتسلسل وإرسالها بأنماط.",
      "تشغيل عمال ومراقبة مهام فاشلة وإعادة محاولة ومهلات.",
      "أحداث ومستمعون لفصل آثار جانبية عن منطق عملية.",
      "إشعارات بريد وقاعدة بيانات بتفضيلات مستخدم.",
      "جدولة مهام دورية وحماية من تكرار تنفيذ متزامن.",
    ],
    objectivesEn: [
      "Create queued jobs with serializable arguments and dispatch patterns.",
      "Run workers and monitor failed jobs, retries, and timeouts.",
      "Events and listeners separating side effects from operation logic.",
      "Mail and database notifications with user preferences.",
      "Schedule periodic tasks and guard against concurrent duplicate runs.",
    ],
    explanationAr: [
      "كل عمل بطيء أو قابل للفشل الخارجي داخل طلب يعاقب المستخدم ويحجز عامل `FPM`: إرسال بريد لآلاف، معالجة صورة، توليد تقرير، نداء خدمة دفع. الحل مهمة (`Job`) تُرسل (`dispatch`) إلى طابور (`database` بداية، و`Redis` إنتاجًا غالبًا) فيلتقطها عامل (`queue:work`) عملية `CLI` طويلة تنفذ وتعيد المحاولة عند فشل عابر بتراجع تصاعدي، وتسجل فشلًا نهائيًا في `failed_jobs` للفحص وإعادة التشغيل. الطلب يرد فورًا: «استلمنا، نعالج».",
      "المهمة كلاس بوسائط بسيطة قابلة للتسلسل — معرّفات لا نماذج ضخمة ولا موارد مفتوحة — ودالة `handle` بحقن تبعيات. خصائص تحكم: محاولات (`tries`) ومهلة (`timeout`) وتراجع (`backoff`) وتأخير (`delay`) وطابور أولوية (`onQueue('high')`). مهمة يجب أن تكون آمنة إعادة تنفيذ (`Idempotent`): إعادة محاولة بعد نجاح جزئي لا ترسل بريدين ولا تخصم مرتين، بفحص حالة أو مفتاح فريد.",
      "الأحداث تفصل «حدث شيء» عن «آثاره»: نشر مقال يطلق `PostPublished`، ومستمعون يرسلون إشعارات ويحدّثون فهرس بحث ويمسحون كاشًا، كل مستمع مهمة طابور مستقلة. منطق النشر يبقى نظيفًا، وأثر جديد يُضاف مستمعًا بلا لمس الناشر. لكن إفراط الأحداث يخفي تدفقًا يصعب تتبعه؛ حدث لآثار جانبية حقيقية متعددة، لا لكل سطر.",
      "الإشعارات (`Notifications`) رسالة واحدة قنوات متعددة: بريد وقاعدة بيانات (جرس واجهة) و`SMS`/دفع بحزم، بتفضيلات مستخدم تحدد قنواته، وتُطابَق افتراضيًا فلا تبطئ الطلب. الجدولة (`Scheduler`) في `routes/console.php` تعرّف مهام دورية بسطر لكل مهمة ويشغّلها مدخل `cron` واحد على الخادم، مع قفل منع تداخل (`withoutOverlapping`) وخوادم متعددة بوعي.",
    ],
    explanationEn: [
      "Every slow or externally failable task inside a request punishes the user and blocks an FPM worker: mailing thousands, processing an image, generating a report, calling a payment service. The solution is a job dispatched to a queue (database to start, Redis usually in production) picked by a worker (queue:work), a long CLI process executing and retrying transient failures with backoff, recording final failure in failed_jobs for inspection and rerun. The request replies immediately: 'received, processing'.",
      "A job is a class with simple serializable arguments—ids, not huge models or open resources—and a handle method with dependency injection. Control properties: tries, timeout, backoff, delay, and priority queue (onQueue('high')). A job must be idempotent: retrying after partial success must not send two emails or charge twice, via state checks or a unique key.",
      "Events separate 'something happened' from 'its effects': publishing a post fires PostPublished, and listeners send notifications, update a search index, and clear cache, each listener an independent queued job. Publishing logic stays clean, and a new effect is added as a listener without touching the publisher. But event excess hides flow hard to trace; events for real multiple side effects, not every line.",
      "Notifications are one message, many channels: mail, database (UI bell), SMS/push via packages, with user preferences choosing channels, queued by default so they never slow the request. The scheduler in routes/console.php defines periodic tasks one line each, run by a single server cron entry, with overlap locks (withoutOverlapping) and multi-server awareness.",
    ],
    sections: [
      {
        title: {
          ar: "مهمة إشعار مشتركين آمنة إعادة تنفيذ",
          en: "An idempotent subscriber-notification job",
        },
        paragraphs: {
          ar: [
            "المهمة تحمل معرّف مقال فقط، وتفحص حالة إرسال قبل العمل فلا تكرار عند إعادة محاولة، بمحاولات وتراجع معلنين.",
            "إرسالها بعد نشر ناجح فقط، ويفضل بعد التزام معاملة (`afterCommit`) فلا إشعار عن مقال تراجع.",
          ],
          en: [
            "The job carries only a post id and checks sent state before working, so no duplication on retry, with declared tries and backoff.",
            "Dispatch only after successful publishing, preferably afterCommit, so no notification about a rolled-back post.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\nnamespace App\\Jobs;\n\nuse App\\Models\\Post;\nuse App\\Notifications\\PostPublishedNotification;\nuse Illuminate\\Contracts\\Queue\\ShouldQueue;\nuse Illuminate\\Foundation\\Queue\\Queueable;\n\nfinal class NotifySubscribers implements ShouldQueue\n{\n    use Queueable;\n\n    public int $tries = 3;\n    public array $backoff = [10, 60, 300];\n\n    public function __construct(public int $postId) {}\n\n    public function handle(): void\n    {\n        $post = Post::find($this->postId);\n        if (! $post || $post->subscribers_notified_at) {\n            return; // idempotent: already done or gone\n        }\n        foreach ($post->author->followers()->cursor() as $follower) {\n            $follower->notify(new PostPublishedNotification($post));\n        }\n        $post->forceFill(['subscribers_notified_at' => now()])->save();\n    }\n}\n\n// Dispatch: NotifySubscribers::dispatch($post->id)->afterCommit();",
          explanation: {
            ar: "مثال عملي: مهمة إشعار مشتركين آمنة إعادة تنفيذ",
            en: "Practical example: An idempotent subscriber-notification job",
          },
          expectedOutput:
            "Request returns instantly; worker notifies in background with retries",
        },
        table: {
          title: {
            ar: "قرار: داخل الطلب أم مهمة طابور؟",
            en: "Decision: inside the request or a queued job?",
          },
          headers: {
            ar: ["الحالة", "الحكم", "السبب"],
            en: ["Situation", "Verdict", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "حفظ مقال والرد برابطه",
                "داخل الطلب",
                "سريع وحاسم لتجربة المستخدم",
              ],
              cellsEn: [
                "Saving a post and replying with its link",
                "Inside the request",
                "Fast and decisive for user experience",
              ],
            },
            {
              cellsAr: [
                "إشعار ألف مشترك بمقال جديد",
                "مهمة طابور",
                "بطيء وقابل لفشل خارجي متكرر",
              ],
              cellsEn: [
                "Notifying a thousand subscribers of a new post",
                "Queued job",
                "Slow and repeatedly externally failable",
              ],
            },
            {
              cellsAr: [
                "معالجة صورة غلاف بأحجام",
                "مهمة طابور",
                "حساب ثقيل لا ينتظره رافع الصورة",
              ],
              cellsEn: [
                "Processing cover image sizes",
                "Queued job",
                "Heavy compute the uploader should not await",
              ],
            },
            {
              cellsAr: [
                "فحص صلاحية حذف",
                "داخل الطلب",
                "قرار أمان فوري قبل العملية",
              ],
              cellsEn: [
                "Delete permission check",
                "Inside the request",
                "Instant security decision before the operation",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: عامل طابور يجب أن يعيش مراقبًا",
            en: "Warning: a queue worker must live supervised",
          },
          body: {
            ar: "عامل يموت صامتًا يعني مهام تتراكم بلا تنفيذ؛ شغّله بمشرف (`Supervisor`/`systemd`) وراقب فشلًا وتراكمًا بتنبيه.",
            en: "A silently dying worker means jobs pile unexecuted; run it supervised (Supervisor/systemd) and alert on failures and backlog.",
          },
        },
      },
      {
        title: {
          ar: "حدث نشر ومستمعون مستقلون",
          en: "A publish event with independent listeners",
        },
        paragraphs: {
          ar: [
            "الناشر يطلق حدثًا وينسى الآثار؛ مستمع إشعارات ومستمع فهرس بحث كل منهما مهمة مستقلة تفشل وتعيد وحدها.",
            "تسجيل المستمعين اكتشاف تلقائي أو صريح في مزوّد حسب وضوح فريقك.",
          ],
          en: [
            "The publisher fires an event and forgets effects; notification and search-index listeners are each independent jobs failing and retrying alone.",
            "Listener registration is auto-discovered or explicit in a provider, per your team's clarity.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\n// app/Events/PostPublished.php\nfinal class PostPublished\n{\n    public function __construct(public Post $post) {}\n}\n\n// Publishing code stays clean:\nevent(new PostPublished($post));\n\n// Listeners (each queued): SendPostNotifications, IndexPostForSearch,\n// ClearBlogCache — added without touching the publisher.",
          explanation: {
            ar: "مثال عملي: حدث نشر ومستمعون مستقلون",
            en: "Practical example: A publish event with independent listeners",
          },
          expectedOutput: "New side effect = new listener, publisher untouched",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: حدث لآثار متعددة حقيقية فقط",
            en: "Tip: events only for real multiple side effects",
          },
          body: {
            ar: "أثر واحد بسيط نداء مباشر أوضح؛ الأحداث حين تتعدد الآثار وتستقل فرقها.",
            en: "One simple effect is clearer as a direct call; events when effects multiply and teams separate.",
          },
        },
      },
      {
        title: {
          ar: "إشعار متعدد القنوات وجدولة",
          en: "Multi-channel notification and scheduling",
        },
        paragraphs: {
          ar: [
            "إشعار واحد يصل بريدًا وجرس قاعدة بيانات حسب تفضيل مستخدم، ومطابَق فلا يبطئ أي طلب.",
            "جدولة تنظيف مسودات قديمة وتقارير أسبوعية بسطر لكل مهمة وقفل تداخل.",
          ],
          en: [
            "One notification arrives by mail and database bell per user preference, queued so it slows no request.",
            "Scheduling old-draft cleanup and weekly reports, one line per task with an overlap lock.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\n// app/Notifications/PostPublishedNotification.php\npublic function via(object $notifiable): array\n{\n    return $notifiable->notification_preferences['channels'] ?? ['mail', 'database'];\n}\n\n// routes/console.php\nuse Illuminate\\Support\\Facades\\Schedule;\n\nSchedule::job(new CleanupOldDrafts)->dailyAt('03:00')->withoutOverlapping();\nSchedule::command('reports:weekly')->weeklyOn(1, '08:00');",
          explanation: {
            ar: "مثال عملي: إشعار متعدد القنوات وجدولة",
            en: "Practical example: Multi-channel notification and scheduling",
          },
          expectedOutput:
            "One cron entry on the server runs the whole schedule",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: بريد تطوير يلتقط محليًا",
            en: "Note: development mail is captured locally",
          },
          body: {
            ar: "أدوات ك`Mailpit` أو سجل بريد تريك الرسائل دون إرسال حقيقي؛ لا تختبر بريدًا على عناوين حقيقية من تطوير.",
            en: "Tools like Mailpit or the log driver show messages without real sending; never test mail to real addresses from development.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: عمل بطيء داخل الطلب",
          en: "Mistake: slow work inside the request",
        },
        body: {
          ar: "بريد وصور وتقارير أثناء الطلب تعاقب مستخدمًا وتحجز عاملًا؛ ادفعها طابورًا.",
          en: "Mail, images, and reports during the request punish users and block workers; queue them.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مهمة غير آمنة إعادة تنفيذ",
          en: "Mistake: a non-idempotent job",
        },
        body: {
          ar: "إعادة محاولة ترسل مرتين أو تخصم مرتين؛ فحص حالة أو مفتاح فريد قبل الأثر.",
          en: "A retry sends twice or charges twice; state check or unique key before the effect.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عامل بلا مشرف ولا مراقبة فشل",
          en: "Mistake: a worker without supervision or failure monitoring",
        },
        body: {
          ar: "مهام تتراكم أو تفشل صامتة حتى شكوى مستخدم؛ مشرف وتنبيه وفحص `failed_jobs`.",
          en: "Jobs pile or fail silently until a user complains; supervisor, alerts, and failed_jobs inspection.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مهمة معالجة صورة غلاف",
          en: "Exercise: a cover-image processing job",
        },
        prompt: {
          ar: "اكتب مهمة تولّد أحجام صورة غلاف وتحدّث حالة المقال، آمنة إعادة تنفيذ وبطابور أولوية.",
          en: "Write a job generating cover image sizes and updating post state, idempotent and on a priority queue.",
        },
        requirements: {
          ar: [
            "وسائط معرّفات فقط لا ملف مفتوح.",
            "فشل نهائي يسجل حالة قابلة لعرض مستخدم.",
          ],
          en: [
            "Id arguments only, no open file.",
            "Final failure records a user-visible state.",
          ],
        },
        hint: {
          ar: "دالة `failed()` في المهمة تحدّث حالة عند استنفاد المحاولات.",
          en: "The job's failed() method updates state when tries are exhausted.",
        },
        solution: {
          language: "php",
          code: "<?php\nfinal class ProcessCoverImage implements ShouldQueue\n{\n    use Queueable;\n    public int $tries = 3;\n\n    public function __construct(public int $postId) {}\n\n    public function handle(ImageProcessor $images): void\n    {\n        $post = Post::findOrFail($this->postId);\n        if ($post->cover_processed_at) {\n            return;\n        }\n        $images->generateSizes($post->cover_path);\n        $post->forceFill(['cover_processed_at' => now()])->save();\n    }\n\n    public function failed(\\Throwable $e): void\n    {\n        Post::whereKey($this->postId)\n            ->update(['cover_status' => 'failed']);\n    }\n}\n\n// ProcessCoverImage::dispatch($post->id)->onQueue('media');",
          explanation: {
            ar: "معالجة ثقيلة خلفية بحالة مرئية عند فشل.",
            en: "Heavy processing in background with visible failure state.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حدث ومستمع كاش",
          en: "Exercise: an event and cache listener",
        },
        prompt: {
          ar: "أطلق حدث نشر مقال ومستمعًا يمسح كاش قائمة، وآخر يفهرس بحثًا، دون لمس منطق النشر عند إضافة ثالث.",
          en: "Fire a post-published event with a listener clearing list cache and another indexing search, without touching publishing logic when adding a third.",
        },
        requirements: {
          ar: [
            "مستمعون مطابَقون مستقلو فشل.",
            "ناشر يعرف الحدث فقط لا المستمعين.",
          ],
          en: [
            "Queued listeners with independent failure.",
            "Publisher knows only the event, not listeners.",
          ],
        },
        hint: {
          ar: "كل مستمع يطبق `ShouldQueue` فيصبح مهمة.",
          en: "Each listener implements ShouldQueue, becoming a job.",
        },
        solution: {
          language: "php",
          code: "<?php\nfinal class ClearBlogCache implements ShouldQueue\n{\n    public function handle(PostPublished $event): void\n    {\n        Cache::forget('posts.latest');\n        Cache::tags(['posts'])->flush();\n    }\n}",
          explanation: {
            ar: "آثار جانبية مفصولة قابلة للتوسع بلا تلوث ناشر.",
            en: "Side effects separated, extensible without polluting the publisher.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عمل بطيء أو خارجي مكانه طابور وعمال خلفيون مراقبون.",
      "مهمة آمنة إعادة تنفيذ بوسائط معرّفات ومحاولات وتراجع.",
      "أحداث تفصل آثارًا جانبية متعددة عن منطق العملية.",
      "إشعارات متعددة القنوات بتفضيلات ومطابَقة دائمًا.",
      "جدولة بسطر لكل مهمة وقفل تداخل ومدخل `cron` واحد.",
    ],
    takeawaysEn: [
      "Slow or external work belongs in a queue with supervised background workers.",
      "An idempotent job with id arguments, tries, and backoff.",
      "Events separate multiple side effects from operation logic.",
      "Multi-channel notifications with preferences, always queued.",
      "Scheduling one line per task, overlap locks, one cron entry.",
    ],
    glossary: [
      {
        term: "Job",
        definition: {
          ar: "وحدة عمل خلفي قابلة للإرسال لطابور وإعادة المحاولة.",
          en: "A background work unit dispatchable to a queue and retryable.",
        },
      },
      {
        term: "Queue Worker",
        definition: {
          ar: "عملية `CLI` طويلة تنفذ مهام الطابور باستمرار.",
          en: "A long CLI process continuously executing queued jobs.",
        },
      },
      {
        term: "Idempotent",
        definition: {
          ar: "آمن إعادة تنفيذ: تكراره لا يضاعف الأثر.",
          en: "Safe to re-execute: repetition does not duplicate the effect.",
        },
      },
      {
        term: "Event / Listener",
        definition: {
          ar: "إعلان حدوث شيء ومستمع ينفذ أثرًا جانبيًا مستقلًا.",
          en: "Announcing something happened; a listener executing an independent side effect.",
        },
      },
      {
        term: "Notification",
        definition: {
          ar: "رسالة مستخدم متعددة القنوات بتفضيلات ومطابَقة.",
          en: "A multi-channel user message with preferences, queued.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '<?php\ndeclare(strict_types=1);\n\n// Pure-PHP miniature: a job queue with retries and idempotency.\nfinal class Queue\n{\n    private array $jobs = [];\n    public function dispatch(callable $job, string $key): void\n    {\n        $this->jobs[] = [$key, $job, 0];\n    }\n    public function work(): void\n    {\n        $done = [];\n        while ($this->jobs) {\n            [$key, $job, $tries] = array_shift($this->jobs);\n            if (isset($done[$key])) {\n                echo "skip duplicate {$key}\\n";\n                continue;\n            }\n            try {\n                $job();\n                $done[$key] = true;\n                echo "done {$key}\\n";\n            } catch (RuntimeException) {\n                if (++$tries < 3) {\n                    echo "retry {$key} (attempt {$tries})\\n";\n                    $this->jobs[] = [$key, $job, $tries];\n                } else {\n                    echo "failed {$key} -> failed_jobs\\n";\n                }\n            }\n        }\n    }\n}\n\n$attempts = 0;\n$q = new Queue();\n$q->dispatch(function () use (&$attempts): void {\n    if (++$attempts < 2) {\n        throw new RuntimeException(\'mail server down\');\n    }\n    echo "mail sent\\n";\n}, \'notify-post-1\');\n$q->dispatch(fn() => print("image processed\\n"), \'cover-post-1\');\n$q->work();',
    quiz: [
      {
        questionAr:
          "نشر مقال يرسل بريدًا لألف مشترك داخل الطلب فينتظر الناشر دقيقة. العلاج؟",
        questionEn:
          "Publishing a post emails a thousand subscribers inside the request; the publisher waits a minute. The cure?",
        optionsAr: [
          "خادم بريد أسرع فقط",
          "تقليل مشتركين",
          "مهمة طابور خلفية والطلب يرد فورًا",
          "إرسال متزامن بمزيد عمال `FPM`",
        ],
        optionsEn: [
          "Only a faster mail server",
          "Fewer subscribers",
          "A background queued job; the request replies instantly",
          "Synchronous sending with more FPM workers",
        ],
        answer: 2,
        explanationAr: "عمل بطيء خارجي مكانه الطابور دائمًا.",
        explanationEn: "Slow external work always belongs in the queue.",
      },
      {
        questionAr:
          "مهمة خصم أعيدت محاولتها بعد نجاح خصم وقبل تسجيله فخصمت مرتين. الخلل؟",
        questionEn:
          "A charge job retried after a successful charge but before recording it, charging twice. The flaw?",
        optionsAr: [
          "محاولات كثيرة فقط",
          "طابور خاطئ",
          "عامل بطيء",
          "مهمة غير آمنة إعادة تنفيذ؛ فحص حالة أو مفتاح فريد",
        ],
        optionsEn: [
          "Only too many tries",
          "Wrong queue",
          "Slow worker",
          "Non-idempotent job; state check or unique key required",
        ],
        answer: 3,
        explanationAr: "إعادة التنفيذ واقع طوابير؛ صمم لها.",
        explanationEn: "Re-execution is queue reality; design for it.",
      },
      {
        questionAr: "مهام تتراكم ساعات ولا تنفذ ولا أخطاء ظاهرة. أول فحص؟",
        questionEn:
          "Jobs pile for hours unexecuted with no visible errors. First check?",
        optionsAr: [
          "عامل طابور حي ومراقب بمشرف أم مات صامتًا",
          "لون لوحة الإدارة",
          "اسم الطابور",
          "حجم قاعدة البيانات",
        ],
        optionsEn: [
          "Whether a supervised queue worker is alive or died silently",
          "Admin panel color",
          "Queue name",
          "Database size",
        ],
        answer: 0,
        explanationAr: "بلا عامل حي لا تنفيذ مهما صحت الشيفرة.",
        explanationEn:
          "Without a live worker nothing executes however correct the code.",
      },
      {
        questionAr:
          "نشر مقال يحتاج إشعارات وفهرس بحث ومسح كاش، وآثار تتزايد. البنية الأنظف؟",
        questionEn:
          "Publishing needs notifications, search index, cache clearing, and effects keep growing. The cleanest structure?",
        optionsAr: [
          "كلها أسطر في متحكم النشر",
          "حدث `PostPublished` ومستمع مطابَق لكل أثر",
          "نسخ منطق النشر لكل أثر",
          "تأجيل الآثار يدويًا",
        ],
        optionsEn: [
          "All lines in the publish controller",
          "A PostPublished event with a queued listener per effect",
          "Copy publishing logic per effect",
          "Manual effect postponement",
        ],
        answer: 1,
        explanationAr: "أحداث تفصل آثارًا متعددة مستقلة عن الناشر.",
        explanationEn:
          "Events separate multiple independent effects from the publisher.",
      },
    ],
  },
];
