import type { CourseLesson } from "@/data/course-types";

export const phpUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "php-http-forms-validation",
    titleAr:
      "`HTTP` والنماذج والتحقق: متغيرات شاملة وطلب واستجابة ومدخلات لا تُوثق",
    titleEn:
      "HTTP, forms, and validation: superglobals, request and response, and untrusted input",
    summaryAr:
      "بداية وحدة الويب والبيانات: كيف يصل طلب `HTTP` إلى `PHP` عبر متغيرات شاملة (`$_GET` و`$_POST` و`$_SERVER` و`$_FILES`)، وكيف تبني استجابة بحالات وترويسات صحيحة، ولماذا كل مدخل قادم من المتصفح مشتبه حتى يتحقق منه الخادم. نماذج بتحقق خادمي كامل ورسائل حقول واضحة وإعادة عرض آمنة، ونمط `POST` ثم إعادة توجيه ثم `GET` يمنع إعادة إرسال مكررة.",
    summaryEn:
      "Start of the web-and-data unit: how an HTTP request reaches PHP through superglobals ($_GET, $_POST, $_SERVER, $_FILES), how to build a response with correct statuses and headers, and why every browser input is suspect until the server validates it. Forms with full server-side validation, clear field messages, safe redisplay, and the POST-redirect-GET pattern preventing duplicate resubmission.",
    duration: "85 دقيقة",
    source: "https://www.php.net/manual/en/",
    prerequisitesAr: [
      "اجتياز بوابة الوحدة الأولى ومشروعها.",
      "فكرة طلب واستجابة `HTTP` ونماذج `HTML`.",
      "الأنواع الصارمة والتحقق عند الحدود.",
    ],
    prerequisitesEn: [
      "Passing the unit-one gate and project.",
      "The HTTP request/response idea and HTML forms.",
      "Strict types and boundary validation.",
    ],
    objectivesAr: [
      "قراءة الطلب من متغيرات شاملة بوعي بمصدر كل قيمة وخطرها.",
      "بناء استجابات بحالات `HTTP` وترويسات وإعادة توجيه صحيحة.",
      "تحقق خادمي كامل من نماذج برسائل حقول وإعادة عرض آمنة.",
      "تطبيق نمط `POST`-إعادة توجيه-`GET` ضد الإرسال المكرر.",
      "التمييز بين تحقق عميل للتجربة وتحقق خادم للأمان.",
    ],
    objectivesEn: [
      "Read the request from superglobals aware of each value's source and risk.",
      "Build responses with correct HTTP statuses, headers, and redirects.",
      "Full server-side form validation with field messages and safe redisplay.",
      "Apply POST-redirect-GET against duplicate submission.",
      "Distinguish client validation for experience from server validation for security.",
    ],
    explanationAr: [
      "عند وصول طلب، يملأ محرك `PHP` متغيرات شاملة: `$_GET` من سلسلة الاستعلام، و`$_POST` من جسم نموذج مرمّز، و`$_SERVER` ببيانات الطلب والخادم، و`$_COOKIE` و`$_FILES` للملفات المرفوعة. كلها قادمة من المتصفح أو قابلة للتلاعب به — حتى ترويسات تبدو رسمية — فالقاعدة الذهبية: لا قيمة تُوثق حتى تتحقق. وكلها نصوص أو مصفوفات نصوص؛ التحويل لأنواع نظيفة قرارك الصريح عند الحدود كما تعلمت في الأنواع الصارمة.",
      "الاستجابة نصف العقد الآخر: حالة `HTTP` صادقة (`200` نجاح، `201` إنشاء، `302` إعادة توجيه، `404` غير موجود، `422` تحقق فاشل، `500` خطأ خادم)، وترويسات قبل أي إخراج — `header()` بعد طباعة حرف واحد يفشل بتحذير «ترويسات مرسلة» — ونوع محتوى صحيح. كذب الحالة (صفحة خطأ بحالة `200`) يكسر عملاء ومراقبة ومحركات بحث؛ الصدق في الحالة احتراف أساسي.",
      "تحقق النماذج خادميًا كاملًا مهما فعل العميل: حقول مطلوبة وأطوال وصيغ ونطاقات وقوائم مسموحة، ورسائل لكل حقل بلغة المستخدم، وإعادة عرض القيم المدخلة مهربّة (`htmlspecialchars`) حتى لا تتحول إعادة العرض ثغرة `XSS`. تحقق المتصفح (`required` و`type=email`) تجربة استخدام فقط؛ مهاجم يرسل طلبًا مباشرًا يتجاوزه كله، فالأمان خادمي حصرًا.",
      "نمط `POST`-إعادة توجيه-`GET` (`PRG`) يحل إعادة الإرسال: نموذج ناجح لا يعرض صفحة مباشرة بل يعيد توجيه `302` لصفحة نجاح، فتحديث المتصفح يعيد `GET` آمنًا لا دفعًا مكررًا. مع رسالة ومضة (`Flash`) في الجلسة تعرض مرة واحدة. هذا النمط الصغير يفرق بين تطبيق هاوٍ ومنتج يحترم سلوك المتصفح الحقيقي.",
    ],
    explanationEn: [
      "When a request arrives, the PHP engine fills superglobals: $_GET from the query string, $_POST from an encoded form body, $_SERVER with request and server data, $_COOKIE and $_FILES for uploads. All come from or are manipulable by the browser—even seemingly official headers—so the golden rule: no value is trusted until validated. All are strings or string arrays; conversion to clean types is your explicit boundary decision as learned in strict types.",
      "The response is the contract's other half: an honest HTTP status (200 success, 201 created, 302 redirect, 404 not found, 422 validation failed, 500 server error), headers before any output—header() after printing one character fails with 'headers already sent'—and correct content type. Lying status (an error page with 200) breaks clients, monitoring, and search engines; status honesty is basic professionalism.",
      "Form validation is fully server-side whatever the client does: required fields, lengths, formats, ranges, allowlists, per-field messages in the user's language, and redisplaying entered values escaped (htmlspecialchars) so redisplay does not become an XSS hole. Browser validation (required, type=email) is user experience only; an attacker sending a direct request bypasses it all, so security is server-side exclusively.",
      "The POST-redirect-GET (PRG) pattern solves resubmission: a successful form does not render a page directly but redirects 302 to a success page, so browser refresh repeats a safe GET, not a duplicate payment. With a flash message in the session shown once. This small pattern separates an amateur app from a product respecting real browser behavior.",
    ],
    sections: [
      {
        title: {
          ar: "قراءة الطلب بلا ثقة عمياء",
          en: "Reading the request without blind trust",
        },
        paragraphs: {
          ar: [
            "استخراج معلمات استعلام بتحقق وتحويل صريحين: صفحة رقمية ضمن نطاق، وترتيب من قائمة مسموحة فقط. أي قيمة خارج المتوقع تعود لافتراضي آمن أو خطأ واضح، لا تتسلل لاستعلام أو مسار ملف.",
            "لاحظ أن `$_SERVER['REQUEST_METHOD']` ومسار الطلب يوجّهان المنطق، وأن ترويسات العميل بيانات غير موثوقة مهما بدت رسمية.",
          ],
          en: [
            "Extracting query parameters with explicit validation and conversion: a numeric page within range, sorting from an allowlist only. Any unexpected value falls back to a safe default or clear error, never sneaking into a query or file path.",
            "Note $_SERVER['REQUEST_METHOD'] and the request path directing logic, and client headers being untrusted data however official they look.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\n// Simulated request data (in production: $_GET / $_SERVER).\n$query = ['page' => '3', 'sort' => 'price; DROP TABLE products'];\n$method = 'GET';\n\n$page = filter_var($query['page'] ?? '1', FILTER_VALIDATE_INT, [\n    'options' => ['min_range' => 1, 'max_range' => 1000],\n]);\n$page = $page === false ? 1 : $page;\n\n$allowedSorts = ['name', 'price', 'newest'];\n$sort = in_array($query['sort'] ?? '', $allowedSorts, true) ? $query['sort'] : 'newest';\n\necho \"Method: {$method}\", PHP_EOL;\necho \"Page: {$page}\", PHP_EOL;\necho \"Sort: {$sort}\", PHP_EOL;",
          explanation: {
            ar: "تحقق نطاق وقائمة مسموحة يحوّلان مدخلًا مشبوهًا لقيم آمنة.",
            en: "Range validation and an allowlist turn suspect input into safe values.",
          },
          expectedOutput: "Method: GET\nPage: 3\nSort: newest",
        },
        table: {
          title: {
            ar: "قرار: حالة `HTTP` الصادقة",
            en: "Decision: the honest HTTP status",
          },
          headers: {
            ar: ["الموقف", "الحالة", "المعنى"],
            en: ["Situation", "Status", "Meaning"],
          },
          rows: [
            {
              cellsAr: [
                "نجاح عرض أو معالجة",
                "`200`",
                "الطلب اكتمل كما هو متوقع",
              ],
              cellsEn: [
                "Successful display or processing",
                "200",
                "Request completed as expected",
              ],
            },
            {
              cellsAr: ["إنشاء مورد جديد", "`201`", "أُنشئ بنجاح مع موقعه"],
              cellsEn: [
                "New resource created",
                "201",
                "Created successfully with its location",
              ],
            },
            {
              cellsAr: [
                "تحقق نموذج فاشل",
                "`422`",
                "الطلب مفهوم لكن بياناته غير صالحة",
              ],
              cellsEn: [
                "Form validation failed",
                "422",
                "Request understood but data invalid",
              ],
            },
            {
              cellsAr: [
                "غير موجود أو خطأ خادم",
                "`404` / `500`",
                "غياب مورد أو عطل داخلي مسجل",
              ],
              cellsEn: [
                "Not found or server error",
                "404 / 500",
                "Missing resource or logged internal fault",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: كل مدخل مشتبه",
            en: "Security: every input is suspect",
          },
          body: {
            ar: "`$_GET` و`$_POST` و`$_COOKIE` والترويسات كلها بيد العميل؛ تحقق وتحويل صريحان قبل أي استخدام في منطق أو استعلام أو عرض.",
            en: "$_GET, $_POST, $_COOKIE, and headers are all in the client's hand; explicit validation and conversion before any use in logic, query, or display.",
          },
        },
      },
      {
        title: {
          ar: "تحقق نموذج كامل برسائل حقول",
          en: "Full form validation with field messages",
        },
        paragraphs: {
          ar: [
            "محقق يجمع أخطاء لكل حقل بدل التوقف عند أول خطأ، فيصلح المستخدم كل شيء دفعة واحدة. قواعد: اسم مطلوب بطول معقول، وبريد بصيغة، وعمر بنطاق — وكلها خادمية مهما تحقق المتصفح.",
            "إعادة العرض تهرب القيم بـ`htmlspecialchars` مع `ENT_QUOTES` وترميز `UTF-8`، فلا يكسر اقتباس أو وسم بنية الصفحة ولا يفتح `XSS`.",
          ],
          en: [
            "A validator collecting errors per field instead of stopping at the first, so the user fixes everything at once. Rules: required name of reasonable length, email format, age range—all server-side whatever the browser checked.",
            "Redisplay escapes values with htmlspecialchars using ENT_QUOTES and UTF-8, so no quote or tag breaks page structure or opens XSS.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\n/** @return array<string, string> field => error message */\nfunction validateRegistration(array $input): array\n{\n    $errors = [];\n    $name = trim((string) ($input['name'] ?? ''));\n    if ($name === '' || mb_strlen($name, 'UTF-8') > 80) {\n        $errors['name'] = 'Name is required (max 80 characters).';\n    }\n    $email = trim((string) ($input['email'] ?? ''));\n    if (filter_var($email, FILTER_VALIDATE_EMAIL) === false) {\n        $errors['email'] = 'A valid email is required.';\n    }\n    $age = filter_var($input['age'] ?? null, FILTER_VALIDATE_INT, [\n        'options' => ['min_range' => 0, 'max_range' => 150],\n    ]);\n    if ($age === false) {\n        $errors['age'] = 'Age must be between 0 and 150.';\n    }\n    return $errors;\n}\n\n$errors = validateRegistration(['name' => '', 'email' => 'not-an-email', 'age' => '200']);\nforeach ($errors as $field => $message) {\n    echo \"{$field}: {$message}\", PHP_EOL;\n}\n\n$old = '<script>alert(1)</script>';\necho 'Safe redisplay: ', htmlspecialchars($old, ENT_QUOTES, 'UTF-8'), PHP_EOL;",
          explanation: {
            ar: "أخطاء مجمعة لكل حقل وإعادة عرض مهربّة آمنة.",
            en: "Collected per-field errors and safe escaped redisplay.",
          },
          expectedOutput:
            "name: Name is required (max 80 characters).\nemail: A valid email is required.\nage: Age must be between 0 and 150.\nSafe redisplay: &lt;script&gt;alert(1)&lt;/script&gt;",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تحقق العميل ليس أمانًا",
            en: "Warning: client validation is not security",
          },
          body: {
            ar: "`required` في المتصفح تجربة استخدام؛ طلب مباشر بأداة يتجاوزه كله. الأمان تحقق خادمي كامل دائمًا.",
            en: "required in the browser is user experience; a direct tool request bypasses it all. Security is always full server-side validation.",
          },
        },
      },
      {
        title: {
          ar: "`POST` ثم إعادة توجيه ثم `GET`",
          en: "POST, then redirect, then GET",
        },
        paragraphs: {
          ar: [
            "معالج نموذج ناجح يعيد توجيهًا لا صفحة: تحديث المتصفح بعدها آمن، ورسالة ومضة في الجلسة تؤكد النجاح مرة واحدة. فشل التحقق بالمقابل يعيد عرض النموذج بحالة `422` وأخطاء حقول وقيم مهربّة.",
            "الترويسات قبل أي إخراج قاعدة صلبة؛ بنية نقطة دخول وحيدة بلا طباعة مبكرة تحميك من تحذير «ترويسات مرسلة».",
          ],
          en: [
            "A successful form handler redirects, not renders: browser refresh afterwards is safe, and a session flash message confirms success once. Validation failure instead redisplays the form with status 422, field errors, and escaped values.",
            "Headers before any output is a hard rule; a single-entry structure with no early printing protects you from 'headers already sent'.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\n// Simulated PRG flow (in production: header('Location: ...'); exit;).\nfunction validateRegistration(array $input): array\n{\n    $errors = [];\n    if (trim((string) ($input['name'] ?? '')) === '') {\n        $errors['name'] = 'Name is required.';\n    }\n    if (filter_var($input['email'] ?? '', FILTER_VALIDATE_EMAIL) === false) {\n        $errors['email'] = 'A valid email is required.';\n    }\n    return $errors;\n}\n\nfunction handlePost(array $input): array\n{\n    $errors = validateRegistration($input);\n    if ($errors !== []) {\n        return ['status' => 422, 'action' => 'redisplay form', 'errors' => $errors];\n    }\n    return ['status' => 302, 'action' => 'redirect to /welcome', 'flash' => 'Welcome!'];\n}\n\n$bad = handlePost(['name' => '', 'email' => 'x', 'age' => '9']);\necho \"Invalid: {$bad['status']} {$bad['action']}\", PHP_EOL;\n\n$good = handlePost(['name' => 'Sara', 'email' => 'sara@example.com', 'age' => '30']);\necho \"Valid: {$good['status']} {$good['action']} ({$good['flash']})\", PHP_EOL;",
          explanation: {
            ar: "فشل يعيد عرضًا بـ`422` ونجاح يعيد توجيهًا بـ`302`: نمط `PRG` كاملًا.",
            en: "Failure redisplays with 422, success redirects with 302: the full PRG pattern.",
          },
          expectedOutput:
            "Invalid: 422 redisplay form\nValid: 302 redirect to /welcome (Welcome!)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: نجاح `POST` لا يعرض صفحة أبدًا",
            en: "Tip: a successful POST never renders a page",
          },
          body: {
            ar: "إعادة التوجيه بعد كل `POST` ناجح تمنع دفعًا مكررًا عند التحديث وتحفظ سلوك متصفح متوقعًا.",
            en: "Redirecting after every successful POST prevents duplicate payment on refresh and preserves expected browser behavior.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: ثقة بمدخل متصفح",
          en: "Mistake: trusting browser input",
        },
        body: {
          ar: "كل متغير شامل بيد العميل؛ تحقق وتحويل وقوائم مسموحة قبل الاستخدام.",
          en: "Every superglobal is in the client's hand; validation, conversion, and allowlists before use.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حالة `200` لصفحة خطأ",
          en: "Mistake: status 200 for an error page",
        },
        body: {
          ar: "كذب الحالة يكسر عملاء ومراقبة؛ حالة صادقة لكل نتيجة.",
          en: "Lying status breaks clients and monitoring; an honest status per outcome.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عرض نجاح `POST` مباشرة",
          en: "Mistake: rendering POST success directly",
        },
        body: {
          ar: "تحديث المتصفح يعيد الإرسال مكررًا؛ نمط `PRG` بإعادة توجيه يحسمه.",
          en: "Browser refresh resubmits duplicately; the PRG redirect pattern settles it.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: محقق منتج",
          en: "Exercise: a product validator",
        },
        prompt: {
          ar: "اكتب محققًا لمنتج: اسم مطلوب، وسعر سنتات موجب، وفئة من قائمة مسموحة، يعيد أخطاء لكل حقل.",
          en: "Write a product validator: required name, positive price in cents, category from an allowlist, returning per-field errors.",
        },
        requirements: {
          ar: ["تجميع أخطاء لا توقف مبكر."],
          en: ["Collect errors, no early stop."],
        },
        hint: {
          ar: "انسخ بنية محقق التسجيل بقواعد منتج.",
          en: "Copy the registration validator's structure with product rules.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\n/** @return array<string, string> */\nfunction validateProduct(array $input): array\n{\n    $errors = [];\n    if (trim((string) ($input['name'] ?? '')) === '') {\n        $errors['name'] = 'Name is required.';\n    }\n    $price = filter_var($input['price_cents'] ?? null, FILTER_VALIDATE_INT, [\n        'options' => ['min_range' => 1],\n    ]);\n    if ($price === false) {\n        $errors['price_cents'] = 'Price must be a positive integer of cents.';\n    }\n    if (!in_array($input['category'] ?? '', ['food', 'books', 'other'], true)) {\n        $errors['category'] = 'Unknown category.';\n    }\n    return $errors;\n}\n\nforeach (validateProduct(['name' => '', 'price_cents' => '-5', 'category' => 'weapons']) as $f => $m) {\n    echo \"{$f}: {$m}\", PHP_EOL;\n}\necho validateProduct(['name' => 'Book', 'price_cents' => '4999', 'category' => 'books']) === [] ? 'valid' . PHP_EOL : 'invalid' . PHP_EOL;",
          explanation: {
            ar: "قواعد خادمية كاملة بأخطاء حقول واضحة.",
            en: "Complete server-side rules with clear field errors.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: هروب عرض آمن",
          en: "Exercise: safe display escaping",
        },
        prompt: {
          ar: "اكتب دالة `e()` تهرب نصًا للعرض في `HTML` واختبرها بنص فيه وسوم واقتباسات وعربية.",
          en: "Write an e() function escaping text for HTML display and test it with tags, quotes, and Arabic.",
        },
        requirements: {
          ar: ["`ENT_QUOTES` و`UTF-8` صراحة."],
          en: ["ENT_QUOTES and UTF-8 explicitly."],
        },
        hint: {
          ar: "اختصار صغير يمنع نسيان الخيارات في كل موضع عرض.",
          en: "A small shortcut prevents forgetting options at every display site.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\nfunction e(string $text): string\n{\n    return htmlspecialchars($text, ENT_QUOTES, 'UTF-8');\n}\n\necho e('<b title=\"x\">سلام</b>'), PHP_EOL;\necho e(\"O'Brien & Sons\"), PHP_EOL;",
          explanation: {
            ar: "دالة هروب واحدة موحدة لكل عرض مدخل مستخدم.",
            en: "One unified escaping function for every user-input display.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كل متغير شامل مدخل مشتبه حتى يتحقق الخادم.",
      "حالة `HTTP` صادقة وترويسات قبل أي إخراج.",
      "تحقق خادمي كامل بأخطاء حقول وإعادة عرض مهربّة.",
      "نمط `PRG`: نجاح `POST` يعيد توجيهًا دائمًا.",
      "تحقق المتصفح تجربة، وتحقق الخادم أمان.",
    ],
    takeawaysEn: [
      "Every superglobal is suspect input until the server validates.",
      "Honest HTTP status and headers before any output.",
      "Full server-side validation with field errors and escaped redisplay.",
      "PRG pattern: successful POST always redirects.",
      "Browser validation is experience; server validation is security.",
    ],
    glossary: [
      {
        term: "Superglobal",
        definition: {
          ar: "متغير شامل يملؤه المحرك ببيانات طلب مثل `$_GET` و`$_POST`.",
          en: "A global variable the engine fills with request data like $_GET and $_POST.",
        },
      },
      {
        term: "Allowlist",
        definition: {
          ar: "قائمة قيم مسموحة صراحة يرفض ما عداها.",
          en: "An explicit list of permitted values rejecting everything else.",
        },
      },
      {
        term: "PRG Pattern",
        definition: {
          ar: "`POST` ثم إعادة توجيه ثم `GET` لمنع إرسال مكرر.",
          en: "POST then redirect then GET preventing duplicate submission.",
        },
      },
      {
        term: "Flash Message",
        definition: {
          ar: "رسالة جلسة تعرض مرة واحدة بعد إعادة توجيه.",
          en: "A session message displayed once after a redirect.",
        },
      },
      {
        term: "Escaping",
        definition: {
          ar: "تهريب أحرف خاصة عند العرض لمنع كسر `HTML` و`XSS`.",
          en: "Escaping special characters on display preventing HTML breakage and XSS.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// Sanad Academy — PHP course demo: honest statuses and safe input.\nfunction respond(int $status, string $body): string\n{\n    return \"HTTP {$status} — {$body}\";\n}\n\necho respond(200, 'Course catalog'), PHP_EOL;\necho respond(422, 'Validation failed: email is invalid'), PHP_EOL;\necho respond(302, 'Redirect to /welcome'), PHP_EOL;\necho 'Escaped: ', htmlspecialchars('<b>سلام</b>', ENT_QUOTES, 'UTF-8'), PHP_EOL;",
    quiz: [
      {
        questionAr:
          "نموذج يعتمد `required` و`type=email` في المتصفح فقط، ومهاجم أرسل طلبًا مباشرًا ببيانات فاسدة فحُفظت. الدرس؟",
        questionEn:
          "A form relies only on browser required and type=email; an attacker sent a direct request with corrupt data and it saved. The lesson?",
        optionsAr: [
          "إضافة مزيد من سمات `HTML`",
          "إخفاء النموذج عن غير المسجلين فقط",
          "تشفير الطلب في المتصفح",
          "تحقق العميل تجربة استخدام؛ الأمان تحقق خادمي كامل دائمًا",
        ],
        optionsEn: [
          "Adding more HTML attributes",
          "Hiding the form from guests only",
          "Encrypting the request in the browser",
          "Client validation is user experience; security is always full server-side validation",
        ],
        answer: 3,
        explanationAr: "من يملك العميل يتجاوز فحوصه؛ الخادم وحده حكم الأمان.",
        explanationEn:
          "Whoever owns the client bypasses its checks; the server alone judges security.",
      },
      {
        questionAr:
          "بعد دفع ناجح عرض التطبيق صفحة شكر مباشرة، فحدّث المستخدم فدفع مرتين. الإصلاح؟",
        questionEn:
          "After successful payment the app rendered a thank-you page directly; the user refreshed and paid twice. The fix?",
        optionsAr: [
          "نمط `PRG`: إعادة توجيه `302` لصفحة نجاح بعد `POST`",
          "تعطيل زر التحديث بجافاسكربت",
          "تحذير نصي بعدم التحديث",
          "حالة `200` مع ترويسة كاش",
        ],
        optionsEn: [
          "PRG pattern: 302 redirect to a success page after POST",
          "Disabling the refresh button with JavaScript",
          "A text warning not to refresh",
          "Status 200 with a cache header",
        ],
        answer: 0,
        explanationAr: "إعادة التوجيه تجعل التحديث `GET` آمنًا لا دفعًا مكررًا.",
        explanationEn:
          "Redirect makes refresh a safe GET, not a duplicate payment.",
      },
      {
        questionAr:
          "معلمة ترتيب `sort` تصل من `$_GET` وتُلصق في استعلام. المعالجة الآمنة؟",
        questionEn:
          "A sort parameter arrives from $_GET and is glued into a query. The safe handling?",
        optionsAr: [
          "تهريب اقتباسات فقط",
          "قائمة مسموحة بقيم معروفة ورفض ما عداها لافتراضي آمن",
          "تحويلها لأحرف صغيرة",
          "فحص طولها فقط",
        ],
        optionsEn: [
          "Escaping quotes only",
          "An allowlist of known values, rejecting others to a safe default",
          "Lowercasing it",
          "Checking its length only",
        ],
        answer: 1,
        explanationAr: "معرفات واتجاهات لا تُربط بمعلمات؛ قائمة مسموحة هي الحل.",
        explanationEn:
          "Identifiers and directions cannot be bound as parameters; an allowlist is the solution.",
      },
      {
        questionAr:
          "صفحة «غير موجود» تعيد حالة `200` فتؤرشف محركات البحث آلاف الروابط الفارغة. الخطأ؟",
        questionEn:
          "A 'not found' page returns status 200, so search engines index thousands of empty links. The error?",
        optionsAr: [
          "نقص خريطة موقع",
          "غياب ترويسة كاش",
          "كذب الحالة؛ الغياب `404` صادقة دائمًا",
          "عنوان الصفحة غير واضح",
        ],
        optionsEn: [
          "Missing sitemap",
          "Missing cache header",
          "Lying status; absence is always an honest 404",
          "Unclear page title",
        ],
        answer: 2,
        explanationAr: "الحالة عقد مع عملاء ومراقبة ومحركات؛ الصدق أساسي.",
        explanationEn:
          "Status is a contract with clients, monitoring, and engines; honesty is fundamental.",
      },
    ],
  },
  {
    slug: "php-routing-mvc",
    titleAr:
      "التوجيه و`MVC`: نقطة دخول وحيدة ومسارات بمعلمات ومتحكمات رفيعة وقوالب",
    titleEn:
      "Routing and MVC: a single entry point, parameterized routes, thin controllers, and templates",
    summaryAr:
      "بنية تطبيق ويب منظمة: نقطة دخول وحيدة تستقبل كل الطلبات، وموجه يطابق مسارًا وطريقة بمعلمات مكتوبة، ومتحكمات رفيعة تنسق ولا تحتوي منطق عمل، ونماذج تحمل المجال، وقوالب عرض مهربّة منفصلة عن المنطق — نمط `MVC` الذي تبنيه بنفسك قبل أن تراه جاهزًا في `Laravel`. ووسطاء (`Middleware`) يعترضون الطلب للمصادقة والسجلات قبل المتحكم.",
    summaryEn:
      "An organized web application structure: a single entry point receiving all requests, a router matching path and method with typed parameters, thin controllers coordinating without holding business logic, models carrying the domain, and escaped view templates separated from logic—the MVC pattern you build yourself before seeing it ready-made in Laravel. Middleware intercepts requests for authentication and logging before the controller.",
    duration: "85 دقيقة",
    source: "https://www.php.net/manual/en/",
    prerequisitesAr: [
      "درس `HTTP` والنماذج والتحقق.",
      "كائنات وواجهات وحقن اعتماديات.",
      "بنية `public/` ونقطة دخول وحيدة.",
    ],
    prerequisitesEn: [
      "The HTTP, forms, and validation lesson.",
      "Objects, interfaces, and dependency injection.",
      "public/ layout and a single entry point.",
    ],
    objectivesAr: [
      "بناء موجه يطابق طريقة ومسارًا بمعلمات مستخرجة ومتحقق منها.",
      "فصل `MVC`: متحكم رفيع ونموذج مجال وقالب عرض مهرب.",
      "كتابة وسطاء يعترضون الطلب قبل المتحكم وبعده.",
      "معالجة مسار مجهول وطريقة خاطئة بحالات صادقة `404` و`405`.",
      "توليد روابط من أسماء مسارات بدل نصوص متناثرة.",
    ],
    objectivesEn: [
      "Build a router matching method and path with extracted, validated parameters.",
      "Separate MVC: thin controller, domain model, escaped view template.",
      "Write middleware intercepting requests before and after the controller.",
      "Handle unknown paths and wrong methods with honest 404 and 405.",
      "Generate links from route names instead of scattered strings.",
    ],
    explanationAr: [
      "نقطة الدخول الوحيدة (`public/index.php`) تستقبل كل طلب — خادم الويب يحوّل ما ليس ملفًا ثابتًا إليها — فتبني التطبيق وتسلم الطلب لموجه. الموجه جدول مسارات: طريقة و نمط مسار بمعلمات (`/courses/{slug}`) ومعالج. المطابقة تستخرج المعلمات نصوصًا تتحقق منها وتحوّلها قبل المنطق. مسار مجهول `404`، ومسار معروف بطريقة خاطئة `405` مع ترويسة `Allow` — صدق حالات كما تعلمت.",
      "`MVC` فصل مسؤوليات: النموذج (`Model`) مجال وبيانات وقواعد، والعرض (`View`) قالب يرندر بيانات مهربّة بلا منطق عمل، والمتحكم (`Controller`) رفيع ينسق: يقرأ مدخلًا متحققًا، يستدعي خدمة مجال، يختار عرضًا أو إعادة توجيه. متحكم منتفخ بمنطق عمل واستعلامات وعرض مخلوط هو «كلاس إله» الويب؛ الرفع عنه بنقل المنطق لخدمات مجال قابلة اختبار بلا `HTTP`.",
      "الوسطاء (`Middleware`) طبقات تعترض الطلب في طريقه للمتحكم: مصادقة ترفض غير المسجل، وسجلات تقيس زمنًا، و`CSRF` يتحقق رمزًا. كل وسيط يقرر: مرّر للتالي أو أوقف باستجابة. ترتيبها تصميم أمان: مصادقة قبل منطق، وتسجيل حول الكل. هذا النمط — سلسلة معالجات — هو ما ستجده في كل إطار، وفهمه يدويًا يجعل إعدادات الأطر مقروءة لا سحرية.",
      "قوالب العرض ملفات `PHP` بسيطة أو محرك قوالب (`Twig`/`Blade`) يهرب افتراضيًا؛ القاعدة هروب كل متغير يعرض، ومنطق عرض فقط — حلقات وشروط تقديم — بلا استعلامات أو حسابات عمل. وأسماء مسارات تولّد روابط (`route('courses.show', slug)`) فتغيير مسار في مكان واحد يحدّث كل الروابط. بنية صغيرة منضبطة كهذه تحمل تطبيقًا متوسطًا، والأطر توسعها لا تستبدل فهمها.",
    ],
    explanationEn: [
      "The single entry point (public/index.php) receives every request—the web server rewrites non-static paths to it—boots the app, and hands the request to a router. The router is a route table: method, path pattern with parameters (/courses/{slug}), and handler. Matching extracts parameters as strings you validate and convert before logic. Unknown path is 404, known path with wrong method is 405 with an Allow header—status honesty as you learned.",
      "MVC separates responsibilities: the model is domain, data, and rules; the view is a template rendering escaped data with no business logic; the controller is thin, coordinating: reading validated input, calling a domain service, choosing a view or redirect. A bloated controller mixing business logic, queries, and display is the web's god class; slim it by moving logic to domain services testable without HTTP.",
      "Middleware layers intercept the request on its way to the controller: authentication rejecting guests, logging measuring time, CSRF verifying a token. Each middleware decides: pass to next or stop with a response. Their order is security design: authentication before logic, logging around everything. This chain-of-handlers pattern is what you will find in every framework, and understanding it manually makes framework configuration readable, not magical.",
      "View templates are plain PHP files or a template engine (Twig/Blade) escaping by default; the rule is escaping every displayed variable and presentation logic only—loops and display conditions—with no queries or business calculations. Named routes generate links (route('courses.show', slug)) so changing a path in one place updates all links. A small disciplined structure like this carries a medium application, and frameworks extend it rather than replace understanding it.",
    ],
    sections: [
      {
        title: {
          ar: "موجه بمعلمات وحالات صادقة",
          en: "A router with parameters and honest statuses",
        },
        paragraphs: {
          ar: [
            "موجه مصغر يطابق طريقة ونمطًا ويستخرج معلمة `slug`، ويميز مجهولًا `404` من طريقة خاطئة `405`. الأنماط تتحول تعبيرًا منتظمًا داخليًا في الأطر؛ هنا مطابقة مقاطع واضحة تكفي للفهم.",
            "المعلمة المستخرجة نص مشتبه: تحقق من صيغتها قبل استخدامها مفتاح بحث أو مسارًا.",
          ],
          en: [
            "A miniature router matching method and pattern, extracting a slug parameter, distinguishing unknown 404 from wrong-method 405. Frameworks compile patterns to regex internally; clear segment matching suffices for understanding here.",
            "An extracted parameter is suspect text: validate its format before using it as a lookup key or path.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\nfinal class Router\n{\n    /** @var array<array{method: string, pattern: string, handler: callable}> */\n    private array $routes = [];\n\n    public function add(string $method, string $pattern, callable $handler): void\n    {\n        $this->routes[] = ['method' => $method, 'pattern' => $pattern, 'handler' => $handler];\n    }\n\n    /** @return array{status: int, body: string} */\n    public function dispatch(string $method, string $path): array\n    {\n        $pathMatched = false;\n        foreach ($this->routes as $route) {\n            $params = $this->match($route['pattern'], $path);\n            if ($params === null) {\n                continue;\n            }\n            $pathMatched = true;\n            if ($route['method'] !== $method) {\n                continue;\n            }\n            return ['status' => 200, 'body' => ($route['handler'])($params)];\n        }\n        return $pathMatched\n            ? ['status' => 405, 'body' => 'Method Not Allowed']\n            : ['status' => 404, 'body' => 'Not Found'];\n    }\n\n    /** @return array<string, string>|null */\n    private function match(string $pattern, string $path): ?array\n    {\n        $patternParts = explode('/', trim($pattern, '/'));\n        $pathParts = explode('/', trim($path, '/'));\n        if (count($patternParts) !== count($pathParts)) {\n            return null;\n        }\n        $params = [];\n        foreach ($patternParts as $i => $part) {\n            if (str_starts_with($part, '{') && str_ends_with($part, '}')) {\n                $params[trim($part, '{}')] = $pathParts[$i];\n            } elseif ($part !== $pathParts[$i]) {\n                return null;\n            }\n        }\n        return $params;\n    }\n}\n\n$router = new Router();\n$router->add('GET', '/courses/{slug}', fn(array $p): string => \"Course: {$p['slug']}\");\n$router->add('POST', '/courses', fn(array $p): string => 'Created');\n\nforeach ([['GET', '/courses/php'], ['DELETE', '/courses/php'], ['GET', '/missing']] as [$m, $p]) {\n    $result = $router->dispatch($m, $p);\n    echo \"{$m} {$p} -> {$result['status']} {$result['body']}\", PHP_EOL;\n}",
          explanation: {
            ar: "مطابقة طريقة ومسار بمعلمات وتمييز `404` من `405` بصدق.",
            en: "Method and path matching with parameters, honestly distinguishing 404 from 405.",
          },
          expectedOutput:
            "GET /courses/php -> 200 Course: php\nDELETE /courses/php -> 405 Method Not Allowed\nGET /missing -> 404 Not Found",
        },
        table: {
          title: {
            ar: "قرار: أين يعيش هذا الكود؟",
            en: "Decision: where does this code live?",
          },
          headers: {
            ar: ["المسؤولية", "الطبقة", "السبب"],
            en: ["Responsibility", "Layer", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "قاعدة عمل وحساب سعر",
                "نموذج/خدمة مجال",
                "قابلة اختبار بلا `HTTP`",
              ],
              cellsEn: [
                "Business rule and price calculation",
                "Model/domain service",
                "Testable without HTTP",
              ],
            },
            {
              cellsAr: [
                "قراءة مدخل واختيار استجابة",
                "متحكم رفيع",
                "تنسيق فقط بلا منطق",
              ],
              cellsEn: [
                "Reading input and choosing response",
                "Thin controller",
                "Coordination only, no logic",
              ],
            },
            {
              cellsAr: [
                "رندر `HTML` مهرب",
                "قالب عرض",
                "تقديم فقط بلا استعلامات",
              ],
              cellsEn: [
                "Rendering escaped HTML",
                "View template",
                "Presentation only, no queries",
              ],
            },
            {
              cellsAr: [
                "رفض غير مسجل قبل المنطق",
                "وسيط مصادقة",
                "اعتراض مبكر موحد",
              ],
              cellsEn: [
                "Rejecting guests before logic",
                "Auth middleware",
                "Unified early interception",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: متحكم منتفخ كلاس إله",
            en: "Warning: a bloated controller is a god class",
          },
          body: {
            ar: "منطق عمل واستعلامات وعرض في متحكم واحد يمنع الاختبار وإعادة الاستخدام؛ انقل المنطق لخدمات مجال وأبقِ المتحكم منسقًا رفيعًا.",
            en: "Business logic, queries, and display in one controller block testing and reuse; move logic to domain services and keep the controller a thin coordinator.",
          },
        },
      },
      {
        title: {
          ar: "متحكم رفيع وقالب مهرب",
          en: "A thin controller and an escaped template",
        },
        paragraphs: {
          ar: [
            "متحكم ينسق: يستدعي خدمة كتالوج ويمرر بيانات لقالب يرندر مهربًا. لا استعلام في القالب ولا `HTML` في الخدمة؛ كل طبقة تختبر وحدها.",
            "الهروب عند العرض افتراض لا استثناء، حتى لبيانات «موثوقة» من قاعدة بيانات قد تحمل مدخل مستخدم قديمًا.",
          ],
          en: [
            "A controller coordinating: calling a catalog service and passing data to a template rendering escaped. No query in the template, no HTML in the service; each layer tests alone.",
            "Escaping on display is the default, not the exception, even for 'trusted' database data that may carry old user input.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\nfinal class CatalogService\n{\n    /** @return array<array{title: string, lessons: int}> */\n    public function courses(): array\n    {\n        return [\n            ['title' => 'PHP 8.3+', 'lessons' => 21],\n            ['title' => '<script>alert(1)</script>', 'lessons' => 1],\n        ];\n    }\n}\n\nfunction renderCourseList(array $courses): string\n{\n    $html = '<ul>';\n    foreach ($courses as $course) {\n        $title = htmlspecialchars($course['title'], ENT_QUOTES, 'UTF-8');\n        $html .= \"<li>{$title} ({$course['lessons']} lessons)</li>\";\n    }\n    return $html . '</ul>';\n}\n\nfinal class CourseController\n{\n    public function __construct(private readonly CatalogService $catalog) {}\n\n    public function index(): string\n    {\n        return renderCourseList($this->catalog->courses());\n    }\n}\n\necho (new CourseController(new CatalogService()))->index(), PHP_EOL;",
          explanation: {
            ar: "خدمة مجال ومتحكم منسق وقالب مهرب: فصل `MVC` عملي.",
            en: "Domain service, coordinating controller, escaped template: practical MVC separation.",
          },
          expectedOutput:
            "<ul><li>PHP 8.3+ (21 lessons)</li><li>&lt;script&gt;alert(1)&lt;/script&gt; (1 lessons)</li></ul>",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: الهروب عند العرض دائمًا",
            en: "Security: escape on display always",
          },
          body: {
            ar: "بيانات قاعدة البيانات قد تحمل مدخل مهاجم مخزنًا؛ هروب العرض يمنع `XSS` المخزن مهما كان المصدر.",
            en: "Database data may carry stored attacker input; display escaping prevents stored XSS whatever the source.",
          },
        },
      },
      {
        title: {
          ar: "وسطاء يعترضون قبل المتحكم",
          en: "Middleware intercepting before the controller",
        },
        paragraphs: {
          ar: [
            "سلسلة وسطاء: سجل يقيس ويمرر، ومصادقة ترفض ضيفًا قبل بلوغ المنطق. كل وسيط دالة تستقبل طلبًا وتاليًا وتقرر تمريرًا أو إيقافًا باستجابة.",
            "ترتيب السلسلة أمان: مصادقة قبل أي منطق حساس، وتسجيل حول الكل لالتقاط الرفض نفسه.",
          ],
          en: [
            "A middleware chain: logging measuring and passing, authentication rejecting a guest before logic is reached. Each middleware is a function receiving a request and next, deciding pass or stop with a response.",
            "Chain order is security: authentication before any sensitive logic, logging around everything to capture the rejection itself.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\n// Request as array for simulation; frameworks use PSR-7 objects.\nfunction authMiddleware(array $request, callable $next): array\n{\n    if (($request['user'] ?? null) === null) {\n        return ['status' => 401, 'body' => 'Login required'];\n    }\n    return $next($request);\n}\n\nfunction loggingMiddleware(array $request, callable $next): array\n{\n    $result = $next($request);\n    $result['body'] .= ' [logged]';\n    return $result;\n}\n\n$handler = fn(array $request): array => ['status' => 200, 'body' => 'Dashboard for ' . $request['user']];\n$pipeline = fn(array $request): array => loggingMiddleware(\n    $request,\n    fn(array $r): array => authMiddleware($r, $handler),\n);\n\nforeach ([['user' => null], ['user' => 'Sara']] as $request) {\n    $result = $pipeline($request);\n    echo \"{$result['status']} {$result['body']}\", PHP_EOL;\n}",
          explanation: {
            ar: "اعتراض متسلسل: رفض مبكر للضيف ومرور مسجل للمسجل.",
            en: "Chained interception: early guest rejection and logged pass for the authenticated.",
          },
          expectedOutput:
            "401 Login required [logged]\n200 Dashboard for Sara [logged]",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وسيط لكل قلق عابر",
            en: "Tip: one middleware per cross-cutting concern",
          },
          body: {
            ar: "مصادقة وسجلات و`CSRF` وحدود معدل وسطاء منفصلون مرتبون، لا شروط متناثرة في كل متحكم.",
            en: "Authentication, logging, CSRF, and rate limits are separate ordered middleware, not conditions scattered in every controller.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: منطق عمل في متحكم أو قالب",
          en: "Mistake: business logic in controller or template",
        },
        body: {
          ar: "يمنع الاختبار ويكرر القواعد؛ خدمات مجال تحمل المنطق والباقي تنسيق وعرض.",
          en: "It blocks testing and duplicates rules; domain services carry logic, the rest coordinates and displays.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: عرض بلا هروب",
          en: "Mistake: display without escaping",
        },
        body: {
          ar: "مدخل مخزن يتحول `XSS`؛ هروب كل متغير معروض افتراض مطلق.",
          en: "Stored input becomes XSS; escaping every displayed variable is an absolute default.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: `404` لطريقة خاطئة",
          en: "Mistake: 404 for a wrong method",
        },
        body: {
          ar: "مسار معروف بطريقة خاطئة `405` مع `Allow`؛ صدق الحالة عقد عملاء.",
          en: "A known path with wrong method is 405 with Allow; status honesty is a client contract.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مسار بمعلمتين",
          en: "Exercise: a route with two parameters",
        },
        prompt: {
          ar: "وسّع الموجه المصغر أو اكتب مطابقًا يستخرج `course` و`lesson` من `/courses/{course}/lessons/{lesson}` ويتحقق أن الدرس رقمي.",
          en: "Extend the miniature router or write a matcher extracting course and lesson from /courses/{course}/lessons/{lesson}, validating lesson is numeric.",
        },
        requirements: {
          ar: ["رفض درس غير رقمي بـ`404` أو خطأ واضح."],
          en: ["Reject a non-numeric lesson with 404 or a clear error."],
        },
        hint: {
          ar: "`ctype_digit` يفحص النص الرقمي قبل التحويل.",
          en: "ctype_digit checks numeric text before conversion.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\nfunction matchLessonPath(string $path): ?array\n{\n    $parts = explode('/', trim($path, '/'));\n    if (count($parts) !== 4 || $parts[0] !== 'courses' || $parts[2] !== 'lessons') {\n        return null;\n    }\n    if (!ctype_digit($parts[3])) {\n        return null;\n    }\n    return ['course' => $parts[1], 'lesson' => (int) $parts[3]];\n}\n\nvar_export(matchLessonPath('/courses/php/lessons/7'));\necho PHP_EOL;\nvar_export(matchLessonPath('/courses/php/lessons/abc'));\necho PHP_EOL;",
          explanation: {
            ar: "استخراج معلمات مع تحقق صيغة قبل أي منطق.",
            en: "Parameter extraction with format validation before any logic.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: وسيط حد معدل بسيط",
          en: "Exercise: a simple rate-limit middleware",
        },
        prompt: {
          ar: "اكتب وسيطًا يرفض بـ`429` إن تجاوز عدّاد طلبات حدًا معينًا، ويمرر غير ذلك للتالي.",
          en: "Write middleware rejecting with 429 if a request counter exceeds a limit, passing otherwise to next.",
        },
        requirements: {
          ar: ["قرار تمرير أو إيقاف واضح."],
          en: ["A clear pass-or-stop decision."],
        },
        hint: {
          ar: "العدّاد يأتي في الطلب محاكاةً؛ إنتاجيًا في كاش مشترك.",
          en: "The counter arrives in the request as simulation; in production, a shared cache.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\nfunction rateLimitMiddleware(array $request, callable $next): array\n{\n    if (($request['requestsThisMinute'] ?? 0) > 60) {\n        return ['status' => 429, 'body' => 'Too Many Requests'];\n    }\n    return $next($request);\n}\n\n$handler = fn(array $r): array => ['status' => 200, 'body' => 'OK'];\n\nforeach ([10, 61] as $count) {\n    $result = rateLimitMiddleware(['requestsThisMinute' => $count], $handler);\n    echo \"{$count}/min -> {$result['status']} {$result['body']}\", PHP_EOL;\n}",
          explanation: {
            ar: "اعتراض مبكر يحمي المنطق من إساءة استخدام.",
            en: "Early interception protecting logic from abuse.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نقطة دخول وحيدة وموجه طريقة ومسار بمعلمات متحقق منها.",
      "`MVC`: نموذج مجال ومتحكم رفيع وقالب مهرب.",
      "وسطاء مرتبون لقلق عابر: مصادقة وسجلات و`CSRF`.",
      "`404` مجهول و`405` طريقة خاطئة بصدق حالة.",
      "روابط من أسماء مسارات لا نصوص متناثرة.",
    ],
    takeawaysEn: [
      "Single entry point and a method/path router with validated parameters.",
      "MVC: domain model, thin controller, escaped template.",
      "Ordered middleware for cross-cutting concerns: auth, logging, CSRF.",
      "404 unknown and 405 wrong method with status honesty.",
      "Links from route names, not scattered strings.",
    ],
    glossary: [
      {
        term: "Router",
        definition: {
          ar: "مطابق طريقة ومسار بمعالج مستخرجًا معلمات الطريق.",
          en: "Matcher of method and path to a handler, extracting path parameters.",
        },
      },
      {
        term: "MVC",
        definition: {
          ar: "فصل نموذج مجال وعرض قالب ومتحكم منسق.",
          en: "Separation of domain model, template view, and coordinating controller.",
        },
      },
      {
        term: "Middleware",
        definition: {
          ar: "طبقة تعترض الطلب قبل المتحكم تمريرًا أو إيقافًا.",
          en: "A layer intercepting the request before the controller, passing or stopping.",
        },
      },
      {
        term: "Front Controller",
        definition: {
          ar: "نقطة دخول وحيدة تستقبل كل الطلبات وتوزعها.",
          en: "Single entry point receiving and dispatching all requests.",
        },
      },
      {
        term: "Named Route",
        definition: {
          ar: "اسم مسار تولّد منه الروابط مركزيًا.",
          en: "A route name from which links are generated centrally.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// Sanad Academy — PHP course demo: routing table in miniature.\n$routes = [\n    'GET /' => 'Home',\n    'GET /courses' => 'Catalog',\n    'GET /courses/php' => 'PHP course',\n];\n\nforeach (['GET /', 'GET /courses/php', 'GET /missing'] as $key) {\n    printf(\"%-18s -> %s%s\", $key, $routes[$key] ?? '404 Not Found', PHP_EOL);\n}",
    quiz: [
      {
        questionAr:
          "متحكم فيه استعلامات وحساب أسعار و`HTML` مخلوط، واختباره يحتاج خادمًا كاملًا. إعادة الهيكلة؟",
        questionEn:
          "A controller mixes queries, price calculation, and HTML; testing it needs a full server. The restructuring?",
        optionsAr: [
          "منطق لخدمات مجال، ومتحكم رفيع منسق، وقالب عرض مهرب",
          "نقل كل شيء لقالب واحد",
          "نسخ المتحكم لنسخة اختبار",
          "تعطيل الاختبارات لهذا الجزء",
        ],
        optionsEn: [
          "Logic to domain services, a thin coordinating controller, an escaped view template",
          "Moving everything into one template",
          "Copying the controller into a test version",
          "Disabling tests for this part",
        ],
        answer: 0,
        explanationAr: "فصل `MVC` يجعل المنطق قابل اختبار بلا `HTTP`.",
        explanationEn: "MVC separation makes logic testable without HTTP.",
      },
      {
        questionAr:
          "طلب `DELETE` على مسار موجود يدعم `GET` فقط أعاد `404`. الصحيح؟",
        questionEn:
          "A DELETE request to an existing GET-only path returned 404. The correct response?",
        optionsAr: [
          "`200` فارغة",
          "`405` مع ترويسة `Allow: GET`",
          "`500`",
          "إعادة توجيه للرئيسية",
        ],
        optionsEn: [
          "Empty 200",
          "405 with an Allow: GET header",
          "500",
          "Redirect to home",
        ],
        answer: 1,
        explanationAr: "المسار موجود والطريقة مرفوضة؛ الحالة الصادقة `405`.",
        explanationEn:
          "The path exists and the method is refused; the honest status is 405.",
      },
      {
        questionAr:
          "فحص تسجيل دخول مكرر في أول كل متحكم حساس ونُسي في واحد فتسربت بيانات. الحل البنيوي؟",
        questionEn:
          "A login check repeated atop every sensitive controller was forgotten in one, leaking data. The structural solution?",
        optionsAr: [
          "قائمة تحقق يدوية قبل النشر",
          "تعليق تحذيري في كل متحكم",
          "وسيط مصادقة واحد يعترض المسارات الحساسة كلها",
          "إخفاء الروابط عن الضيوف فقط",
        ],
        optionsEn: [
          "A manual pre-deploy checklist",
          "A warning comment in each controller",
          "One auth middleware intercepting all sensitive routes",
          "Only hiding links from guests",
        ],
        answer: 2,
        explanationAr: "قلق عابر في وسيط موحد لا يُنسى في موضع.",
        explanationEn:
          "Cross-cutting concern in unified middleware cannot be forgotten in one place.",
      },
      {
        questionAr:
          "تغيير مسار `/courses` إلى `/catalog` كسر روابط في عشرات القوالب. الوقاية التصميمية؟",
        questionEn:
          "Changing /courses to /catalog broke links in dozens of templates. The design prevention?",
        optionsAr: [
          "بحث واستبدال شامل كل مرة",
          "روابط نسبية فقط",
          "ثوابت نصية في كل قالب",
          "روابط مولدة من أسماء مسارات مركزية",
        ],
        optionsEn: [
          "Global search-and-replace each time",
          "Relative links only",
          "String constants in every template",
          "Links generated from central route names",
        ],
        answer: 3,
        explanationAr:
          "اسم المسار مصدر واحد للحقيقة؛ تغييره يحدث الروابط كلها.",
        explanationEn:
          "The route name is one source of truth; changing it updates all links.",
      },
    ],
  },
  {
    slug: "php-pdo-prepared-transactions",
    titleAr:
      "قواعد البيانات بـ`PDO`: عبارات مهيأة ومعاملات ومستودعات آمنة ضد الحقن",
    titleEn:
      "Databases with PDO: prepared statements, transactions, and injection-safe repositories",
    summaryAr:
      "طبقة بيانات آمنة: `PDO` واجهة موحدة لقواعد البيانات، وعبارات مهيأة (`Prepared Statements`) بمعلمات مربوطة تجعل حقن `SQL` مستحيلًا بنيويًا، ومعاملات (`Transactions`) ذرية لعمليات متعددة الخطوات، ونمط مستودع (`Repository`) يعزل الاستعلامات عن المجال. إعدادات أخطاء صارمة وجلب مكتوب وترقيم صفحات، بلا أي لصق مدخلات في `SQL` أبدًا.",
    summaryEn:
      "A safe data layer: PDO as a unified database interface, prepared statements with bound parameters making SQL injection structurally impossible, atomic transactions for multi-step operations, and a repository pattern isolating queries from the domain. Strict error settings, typed fetching, and pagination, with no input ever glued into SQL.",
    duration: "85 دقيقة",
    source: "https://www.php.net/manual/en/",
    prerequisitesAr: [
      "توجيه و`MVC` وخدمات مجال.",
      "أساسيات `SQL`: جداول واستعلامات وإدراج.",
      "استثناءات مكتوبة ومعالجة أخطاء.",
    ],
    prerequisitesEn: [
      "Routing, MVC, and domain services.",
      "SQL basics: tables, queries, inserts.",
      "Typed exceptions and error handling.",
    ],
    objectivesAr: [
      "الاتصال بـ`PDO` بإعدادات أخطاء استثنائية وجلب ترابطي.",
      "كتابة استعلامات مهيأة بمعلمات مسماة ضد حقن `SQL`.",
      "تنفيذ عمليات متعددة الخطوات داخل معاملات ذرية.",
      "عزل الاستعلامات في مستودعات تعيد كائنات مجال.",
      "ترقيم صفحات بحد وإزاحة متحقق منهما عددًا صحيحًا.",
    ],
    objectivesEn: [
      "Connect with PDO using exception error mode and associative fetching.",
      "Write prepared queries with named parameters against SQL injection.",
      "Execute multi-step operations inside atomic transactions.",
      "Isolate queries in repositories returning domain objects.",
      "Paginate with validated integer limit and offset.",
    ],
    explanationAr: [
      "`PDO` واجهة `PHP` الموحدة لقواعد البيانات: اتصال بسلسلة `DSN` تحدد المحرك والمضيف والقاعدة، وبيانات اعتماد من بيئة لا من كود، وإعدادات حاسمة: وضع أخطاء الاستثناءات (`ERRMODE_EXCEPTION`) حتى لا يمر فشل صامتًا، وجلب ترابطي افتراضيًا، وتعطيل محاكاة التهيئة حيث يدعم المحرك تهيئة حقيقية. اتصال واحد يُحقن في المستودعات، لا اتصالات متناثرة في كل دالة.",
      "العبارات المهيأة تفصل بنية الاستعلام عن البيانات فصلًا تامًا: ترسل `SQL` بمواضع معلمات (`:email`) لقاعدة البيانات تترجمها خطة، ثم ترسل القيم بياناتٍ لا كودًا، فمدخل مثل `' OR 1=1 --` يبحث عن بريد بهذا النص حرفيًا ولا يغير منطق الاستعلام. هذا يجعل حقن `SQL` مستحيلًا بنيويًا لا بمجرد تهريب حذر. الاستثناء الوحيد معرفات واتجاهات ترتيب لا تُربط، وعلاجها قوائم مسموحة كما تعلمت.",
      "المعاملات (`Transactions`) تجعل خطوات متعددة وحدة ذرية: تحويل رصيد يخصم ويضيف معًا أو لا شيء، وإنشاء طلب وبنوده ينجح كاملًا أو يتراجع كاملًا. `beginTransaction` ثم `commit` عند النجاح و`rollBack` في `catch` عند أي فشل. بلا معاملة، انقطاع منتصف عملية يترك بيانات نصف مكتملة تفسد حسابات وثقة؛ معها، قاعدة البيانات تضمن الكل أو لا شيء.",
      "نمط المستودع (`Repository`) يعزل `SQL` في كلاسات متخصصة تعيد كائنات مجال لا صفوفًا خامًا، فيبقى منطق العمل نظيفًا وقابل اختبار ببديل ذاكري، وتبديل قاعدة أو استعلام في مكان واحد. ترقيم الصفحات بحد وإزاحة أعداد صحيحة متحقق منها تربط كأعداد لا نصوص، وعدّ كلي منفصل لواجهة الترقيم. وفهارس على أعمدة بحث وفرز متكررة قرار أداء يراجع بخطط تنفيذ لا تخمين.",
    ],
    explanationEn: [
      "PDO is PHP's unified database interface: connection via a DSN string naming engine, host, and database, credentials from the environment not code, and decisive settings: exception error mode (ERRMODE_EXCEPTION) so no failure passes silently, associative fetching by default, and disabling prepare emulation where the engine supports real prepares. One connection injected into repositories, not scattered connections in every function.",
      "Prepared statements separate query structure from data completely: you send SQL with parameter placeholders (:email) for the database to compile into a plan, then send values as data, not code, so input like ' OR 1=1 -- searches for an email with that literal text and never changes query logic. This makes SQL injection structurally impossible, not merely carefully escaped. The sole exception is identifiers and sort directions, which cannot be bound; their cure is allowlists as you learned.",
      "Transactions make multiple steps an atomic unit: a balance transfer debits and credits together or not at all; creating an order and its items succeeds wholly or rolls back wholly. beginTransaction, then commit on success and rollBack in catch on any failure. Without a transaction, interruption mid-operation leaves half-complete data corrupting accounts and trust; with one, the database guarantees all or nothing.",
      "The repository pattern isolates SQL in specialized classes returning domain objects, not raw rows, keeping business logic clean and testable with an in-memory substitute, and database or query changes in one place. Pagination with validated integer limit and offset bound as integers, not strings, plus a separate total count for the pager UI. Indexes on frequent search and sort columns are a performance decision reviewed with execution plans, not guessing.",
    ],
    sections: [
      {
        title: {
          ar: "اتصال صارم واستعلام مهيأ",
          en: "A strict connection and a prepared query",
        },
        paragraphs: {
          ar: [
            "اتصال `SQLite` ذاكري للتجربة بإعدادات إنتاجية نفسها: استثناءات عند الخطأ وجلب ترابطي. إدراج وبحث بمعلمات مسماة؛ مدخل حقن يبحث حرفيًا ولا يجد شيئًا.",
            "في الإنتاج `DSN` لـ`MySQL` أو `PostgreSQL` وبيانات اعتماد من متغيرات بيئة، والكود نفسه لا يتغير تقريبًا.",
          ],
          en: [
            "An in-memory SQLite connection for practice with the same production settings: exceptions on error, associative fetching. Insert and search with named parameters; injection input searches literally and finds nothing.",
            "In production, a MySQL or PostgreSQL DSN with credentials from environment variables, and the code barely changes.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\n$pdo = new PDO('sqlite::memory:', options: [\n    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,\n    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,\n    PDO::ATTR_EMULATE_PREPARES => false,\n]);\n\n$pdo->exec('CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, email TEXT UNIQUE)');\n\n$insert = $pdo->prepare('INSERT INTO users (name, email) VALUES (:name, :email)');\n$insert->execute(['name' => 'Sara', 'email' => 'sara@example.com']);\n$insert->execute(['name' => 'Omar', 'email' => 'omar@example.com']);\n\n$find = $pdo->prepare('SELECT id, name, email FROM users WHERE email = :email');\n$find->execute(['email' => 'sara@example.com']);\n$user = $find->fetch();\necho $user['name'], ' <', $user['email'], '>', PHP_EOL;\n\n$find->execute(['email' => \"' OR 1=1 --\"]);\nvar_export($find->fetch());\necho PHP_EOL;",
          explanation: {
            ar: "معلمات مربوطة تجعل مدخل الحقن نص بحث حرفيًا لا منطق استعلام.",
            en: "Bound parameters make injection input literal search text, not query logic.",
          },
          expectedOutput: "Sara <sara@example.com>\nfalse",
        },
        table: {
          title: {
            ar: "قرار: إعدادات `PDO` الحاسمة",
            en: "Decision: decisive PDO settings",
          },
          headers: {
            ar: ["الإعداد", "القيمة", "السبب"],
            en: ["Setting", "Value", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "وضع الأخطاء",
                "`ERRMODE_EXCEPTION`",
                "لا فشل صامتًا أبدًا",
              ],
              cellsEn: [
                "Error mode",
                "ERRMODE_EXCEPTION",
                "No silent failure ever",
              ],
            },
            {
              cellsAr: [
                "الجلب الافتراضي",
                "`FETCH_ASSOC`",
                "صفوف واضحة المفاتيح",
              ],
              cellsEn: ["Default fetch", "FETCH_ASSOC", "Clearly keyed rows"],
            },
            {
              cellsAr: [
                "محاكاة التهيئة",
                "معطلة حيث أمكن",
                "تهيئة حقيقية في المحرك",
              ],
              cellsEn: [
                "Prepare emulation",
                "Disabled where possible",
                "Real prepares in the engine",
              ],
            },
            {
              cellsAr: [
                "بيانات الاعتماد",
                "متغيرات بيئة",
                "لا أسرار في كود أو `Git`",
              ],
              cellsEn: [
                "Credentials",
                "Environment variables",
                "No secrets in code or Git",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: لا لصق مدخلات في `SQL` أبدًا",
            en: "Security: never glue input into SQL",
          },
          body: {
            ar: "أي استعلام فيه متغير ملصق ثغرة حقن محتملة مهما هربت؛ معلمات مربوطة دائمًا، وقوائم مسموحة للمعرفات والاتجاهات.",
            en: "Any query with a glued variable is a potential injection hole however you escape; bound parameters always, allowlists for identifiers and directions.",
          },
        },
      },
      {
        title: {
          ar: "معاملة ذرية: الكل أو لا شيء",
          en: "An atomic transaction: all or nothing",
        },
        paragraphs: {
          ar: [
            "تحويل بين حسابين داخل معاملة: خصم وإضافة ينجحان معًا، وفشل مقصود في المنتصف يتراجع بالكل فيبقى الرصيدان كما كانا. هذا ضمان قاعدة بيانات لا أمل كود.",
            "نمط ثابت: ابدأ، نفّذ، أكّد؛ وفي `catch` تراجع وأعد الرمي أو ترجم رسالة.",
          ],
          en: [
            "A transfer between accounts inside a transaction: debit and credit succeed together, and a deliberate mid failure rolls back everything, leaving balances as they were. This is a database guarantee, not code hope.",
            "A fixed pattern: begin, execute, commit; in catch, roll back and rethrow or translate a message.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\n$pdo = new PDO('sqlite::memory:', options: [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);\n$pdo->exec('CREATE TABLE accounts (id INTEGER PRIMARY KEY, balance INTEGER)');\n$pdo->exec('INSERT INTO accounts (id, balance) VALUES (1, 10000), (2, 5000)');\n\nfunction transfer(PDO $pdo, int $from, int $to, int $cents, bool $failMidway = false): void\n{\n    $pdo->beginTransaction();\n    try {\n        $debit = $pdo->prepare('UPDATE accounts SET balance = balance - :c WHERE id = :id');\n        $debit->execute(['c' => $cents, 'id' => $from]);\n        if ($failMidway) {\n            throw new RuntimeException('Simulated failure mid-transfer.');\n        }\n        $credit = $pdo->prepare('UPDATE accounts SET balance = balance + :c WHERE id = :id');\n        $credit->execute(['c' => $cents, 'id' => $to]);\n        $pdo->commit();\n    } catch (Throwable $e) {\n        $pdo->rollBack();\n        throw $e;\n    }\n}\n\ntransfer($pdo, 1, 2, 3000);\ntry {\n    transfer($pdo, 1, 2, 2000, failMidway: true);\n} catch (RuntimeException) {\n    echo 'Failed transfer rolled back.', PHP_EOL;\n}\n\nforeach ($pdo->query('SELECT id, balance FROM accounts ORDER BY id') as $row) {\n    echo \"Account {$row['id']}: {$row['balance']}\", PHP_EOL;\n}",
          explanation: {
            ar: "نجاح يؤكد وفشل يتراجع: أرصدة لا تنصف أبدًا.",
            en: "Success commits, failure rolls back: balances never half-apply.",
          },
          expectedOutput:
            "Failed transfer rolled back.\nAccount 1: 7000\nAccount 2: 8000",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: خطوات متعددة بلا معاملة فساد مؤجل",
            en: "Warning: multi-step without a transaction is deferred corruption",
          },
          body: {
            ar: "طلب بلا بنود أو خصم بلا إضافة عند أول انقطاع؛ أي عملية متعددة الكتابات معاملة واحدة.",
            en: "An order without items or a debit without credit at the first interruption; any multi-write operation is one transaction.",
          },
        },
      },
      {
        title: {
          ar: "مستودع يعيد كائنات مجال وترقيم آمن",
          en: "A repository returning domain objects and safe pagination",
        },
        paragraphs: {
          ar: [
            "مستودع دورات يعزل `SQL` ويعيد كائنات مكتوبة، وترقيم بحد وإزاحة مربوطين كأعداد صحيحة صراحة. منطق العمل يتعامل كائنات لا صفوفًا، والاختبار يستبدل المستودع بذاكري.",
            "ربط الأعداد بـ`PARAM_INT` يمنع تحويلها نصوصًا مقتبسة في بعض المحركات، وعدّ كلي منفصل يغذي واجهة ترقيم صادقة.",
          ],
          en: [
            "A course repository isolating SQL and returning typed objects, pagination with limit and offset explicitly bound as integers. Business logic handles objects, not rows, and tests substitute an in-memory repository.",
            "Binding integers with PARAM_INT prevents them becoming quoted strings in some engines, and a separate total count feeds an honest pager UI.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\nfinal class Course\n{\n    public function __construct(\n        public readonly int $id,\n        public readonly string $title,\n        public readonly int $lessons,\n    ) {}\n}\n\nfinal class CourseRepository\n{\n    public function __construct(private readonly PDO $pdo) {}\n\n    /** @return array<Course> */\n    public function page(int $limit, int $offset): array\n    {\n        $stmt = $this->pdo->prepare(\n            'SELECT id, title, lessons FROM courses ORDER BY id LIMIT :limit OFFSET :offset'\n        );\n        $stmt->bindValue('limit', $limit, PDO::PARAM_INT);\n        $stmt->bindValue('offset', $offset, PDO::PARAM_INT);\n        $stmt->execute();\n        return array_map(\n            fn(array $row): Course => new Course((int) $row['id'], (string) $row['title'], (int) $row['lessons']),\n            $stmt->fetchAll(PDO::FETCH_ASSOC),\n        );\n    }\n}\n\n$pdo = new PDO('sqlite::memory:', options: [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);\n$pdo->exec('CREATE TABLE courses (id INTEGER PRIMARY KEY, title TEXT, lessons INTEGER)');\n$pdo->exec(\"INSERT INTO courses (title, lessons) VALUES ('PHP', 21), ('Rust', 21), ('Go', 21)\");\n\n$repo = new CourseRepository($pdo);\nforeach ($repo->page(2, 0) as $course) {\n    echo \"{$course->id}. {$course->title} ({$course->lessons})\", PHP_EOL;\n}",
          explanation: {
            ar: "`SQL` معزول في مستودع وكائنات مجال وترقيم مربوط كأعداد.",
            en: "SQL isolated in a repository, domain objects, integer-bound pagination.",
          },
          expectedOutput: "1. PHP (21)\n2. Rust (21)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مستودع لكل كيان جوهري",
            en: "Tip: one repository per essential entity",
          },
          body: {
            ar: "استعلامات كيان واحد في مكان واحد تعيد كائناته؛ منطق العمل نظيف والتبديل والاختبار سهلان.",
            en: "One entity's queries in one place returning its objects; business logic stays clean, swapping and testing easy.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: لصق مدخل في `SQL`",
          en: "Mistake: gluing input into SQL",
        },
        body: {
          ar: "حقن يسرق أو يدمر قاعدة كاملة؛ عبارات مهيأة بمعلمات مربوطة دائمًا.",
          en: "Injection steals or destroys a whole database; prepared statements with bound parameters always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كتابات متعددة بلا معاملة",
          en: "Mistake: multiple writes without a transaction",
        },
        body: {
          ar: "انقطاع منتصف عملية يترك نصف بيانات؛ معاملة ذرية للكل أو لا شيء.",
          en: "Mid-operation interruption leaves half data; an atomic transaction for all or nothing.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أخطاء `PDO` صامتة",
          en: "Mistake: silent PDO errors",
        },
        body: {
          ar: "وضع صامت يخفي فشل استعلامات؛ `ERRMODE_EXCEPTION` إعداد إلزامي.",
          en: "Silent mode hides query failures; ERRMODE_EXCEPTION is a mandatory setting.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بحث آمن بالبريد",
          en: "Exercise: safe search by email",
        },
        prompt: {
          ar: "ابنِ جدول مستخدمين ذاكريًا ودالة بحث ببريد مهيأة تعيد صفًا أو خلوًا، واختبر بريدًا موجودًا ومدخل حقن.",
          en: "Build an in-memory users table and a prepared email-search function returning a row or null; test an existing email and injection input.",
        },
        requirements: {
          ar: ["معلمة مسماة مربوطة لا لصق."],
          en: ["A bound named parameter, no gluing."],
        },
        hint: {
          ar: "`fetch` يعيد `false` عند الغياب؛ حوّله خلوًا صريحًا.",
          en: "fetch returns false when absent; convert to explicit null.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\n$pdo = new PDO('sqlite::memory:', options: [\n    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,\n    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,\n]);\n$pdo->exec('CREATE TABLE users (id INTEGER PRIMARY KEY, email TEXT)');\n$pdo->prepare('INSERT INTO users (email) VALUES (:email)')\n    ->execute(['email' => 'sara@example.com']);\n\nfunction findByEmail(PDO $pdo, string $email): ?array\n{\n    $stmt = $pdo->prepare('SELECT id, email FROM users WHERE email = :email');\n    $stmt->execute(['email' => $email]);\n    $row = $stmt->fetch();\n    return $row === false ? null : $row;\n}\n\nvar_export(findByEmail($pdo, 'sara@example.com')['email'] ?? null);\necho PHP_EOL;\nvar_export(findByEmail($pdo, \"' OR 1=1 --\"));\necho PHP_EOL;",
          explanation: {
            ar: "بحث مهيأ يجعل الحقن نصًا حرفيًا لا منطقًا.",
            en: "Prepared search makes injection literal text, not logic.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إنشاء طلب وبنوده بمعاملة",
          en: "Exercise: creating an order with items transactionally",
        },
        prompt: {
          ar: "أنشئ جدولي طلبات وبنود، ودالة تنشئ طلبًا ببندين داخل معاملة وتتراجع عند بند فاسد.",
          en: "Create orders and items tables and a function creating an order with two items inside a transaction, rolling back on a corrupt item.",
        },
        requirements: {
          ar: ["`lastInsertId` وتراجع عند فشل."],
          en: ["lastInsertId and rollback on failure."],
        },
        hint: {
          ar: "قيد `CHECK` على كمية موجبة يفشل البند الفاسد داخل المعاملة.",
          en: "A CHECK constraint on positive quantity fails the corrupt item inside the transaction.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\n$pdo = new PDO('sqlite::memory:', options: [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);\n$pdo->exec('CREATE TABLE orders (id INTEGER PRIMARY KEY, customer TEXT)');\n$pdo->exec('CREATE TABLE items (id INTEGER PRIMARY KEY, order_id INTEGER, qty INTEGER CHECK (qty > 0))');\n\nfunction createOrder(PDO $pdo, string $customer, array $quantities): int\n{\n    $pdo->beginTransaction();\n    try {\n        $pdo->prepare('INSERT INTO orders (customer) VALUES (:c)')->execute(['c' => $customer]);\n        $orderId = (int) $pdo->lastInsertId();\n        $item = $pdo->prepare('INSERT INTO items (order_id, qty) VALUES (:oid, :qty)');\n        foreach ($quantities as $qty) {\n            $item->execute(['oid' => $orderId, 'qty' => $qty]);\n        }\n        $pdo->commit();\n        return $orderId;\n    } catch (Throwable $e) {\n        $pdo->rollBack();\n        throw $e;\n    }\n}\n\necho 'Order ', createOrder($pdo, 'Sara', [2, 1]), ' created', PHP_EOL;\ntry {\n    createOrder($pdo, 'Omar', [1, 0]);\n} catch (PDOException) {\n    echo 'Corrupt order rolled back.', PHP_EOL;\n}\necho 'Orders in DB: ', $pdo->query('SELECT COUNT(*) FROM orders')->fetchColumn(), PHP_EOL;",
          explanation: {
            ar: "طلب وبنوده وحدة ذرية: كامل أو لا شيء.",
            en: "Order and items as an atomic unit: complete or nothing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`PDO` باستثناءات أخطاء وجلب ترابطي واعتماد من بيئة.",
      "عبارات مهيأة بمعلمات مربوطة: حقن مستحيل بنيويًا.",
      "معاملات ذرية لأي كتابات متعددة الخطوات.",
      "مستودعات تعزل `SQL` وتعيد كائنات مجال.",
      "ترقيم بأعداد مربوطة وقوائم مسموحة للمعرفات.",
    ],
    takeawaysEn: [
      "PDO with exception errors, associative fetching, credentials from environment.",
      "Prepared statements with bound parameters: injection structurally impossible.",
      "Atomic transactions for any multi-step writes.",
      "Repositories isolating SQL and returning domain objects.",
      "Pagination with bound integers and allowlists for identifiers.",
    ],
    glossary: [
      {
        term: "PDO",
        definition: {
          ar: "واجهة `PHP` الموحدة للوصول لقواعد بيانات متعددة.",
          en: "PHP's unified interface for accessing multiple databases.",
        },
      },
      {
        term: "Prepared Statement",
        definition: {
          ar: "استعلام مهيأ بمعلمات مربوطة تفصل البنية عن البيانات.",
          en: "A prepared query with bound parameters separating structure from data.",
        },
      },
      {
        term: "SQL Injection",
        definition: {
          ar: "حقن كود `SQL` عبر مدخل ملصق يغير منطق الاستعلام.",
          en: "Injecting SQL code via glued input changing query logic.",
        },
      },
      {
        term: "Transaction",
        definition: {
          ar: "وحدة كتابات ذرية تنجح كلها أو تتراجع كلها.",
          en: "An atomic unit of writes succeeding wholly or rolling back wholly.",
        },
      },
      {
        term: "Repository",
        definition: {
          ar: "كلاس يعزل استعلامات كيان ويعيد كائنات مجاله.",
          en: "A class isolating an entity's queries and returning its domain objects.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// Sanad Academy — PHP course demo: prepared statements in miniature.\n$pdo = new PDO('sqlite::memory:', options: [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);\n$pdo->exec('CREATE TABLE courses (slug TEXT PRIMARY KEY, lessons INTEGER)');\n$insert = $pdo->prepare('INSERT INTO courses (slug, lessons) VALUES (:slug, :lessons)');\n$insert->execute(['slug' => 'php', 'lessons' => 21]);\n\n$stmt = $pdo->prepare('SELECT lessons FROM courses WHERE slug = :slug');\n$stmt->execute(['slug' => 'php']);\necho 'PHP lessons: ', $stmt->fetchColumn(), PHP_EOL;",
    quiz: [
      {
        questionAr:
          "بحث بريد ملصق في `SQL` سمح لمدخل `' OR 1=1 --` بإرجاع كل المستخدمين. الإصلاح البنيوي؟",
        questionEn:
          "An email search glued into SQL let input ' OR 1=1 -- return all users. The structural fix?",
        optionsAr: [
          "تهريب اقتباسات يدويًا بحذر أكبر",
          "عبارة مهيأة بمعلمة مربوطة تفصل البنية عن البيانات",
          "حذف كلمة `OR` من المدخل",
          "إخفاء صفحة البحث",
        ],
        optionsEn: [
          "Escaping quotes manually more carefully",
          "A prepared statement with a bound parameter separating structure from data",
          "Deleting the word OR from input",
          "Hiding the search page",
        ],
        answer: 1,
        explanationAr: "الربط يجعل المدخل بيانات حرفية لا كود استعلام أبدًا.",
        explanationEn: "Binding makes input literal data, never query code.",
      },
      {
        questionAr:
          "إنشاء طلب نجح وإدراج بنوده فشل فبقي طلب فارغ يظهر للعميل. الوقاية؟",
        questionEn:
          "Order creation succeeded and item insertion failed, leaving an empty order visible to the customer. The prevention?",
        optionsAr: [
          "حذف الطلبات الفارغة ليلًا",
          "إعادة محاولة البنود فقط",
          "معاملة واحدة للطلب وبنوده: تأكيد كامل أو تراجع كامل",
          "عرض الطلب بعد يوم",
        ],
        optionsEn: [
          "Deleting empty orders nightly",
          "Retrying items only",
          "One transaction for order and items: full commit or full rollback",
          "Showing the order after a day",
        ],
        answer: 2,
        explanationAr: "الذرية تمنع نصف عمليات من الوجود أصلًا.",
        explanationEn:
          "Atomicity prevents half-operations from existing at all.",
      },
      {
        questionAr:
          "استعلام فشل بصمت وعرض التطبيق قائمة فارغة كأن لا بيانات. إعداد مفقود؟",
        questionEn:
          "A query failed silently and the app showed an empty list as if no data. The missing setting?",
        optionsAr: [
          "جلب ترابطي افتراضي",
          "ترميز اتصال `UTF-8`",
          "فهرس على عمود البحث",
          "`PDO::ATTR_ERRMODE` على `ERRMODE_EXCEPTION`",
        ],
        optionsEn: [
          "Associative default fetching",
          "UTF-8 connection charset",
          "An index on the search column",
          "PDO::ATTR_ERRMODE set to ERRMODE_EXCEPTION",
        ],
        answer: 3,
        explanationAr:
          "استثناءات الأخطاء تجعل الفشل صارخًا مسجلًا لا صمتًا مضللًا.",
        explanationEn:
          "Exception errors make failure loud and logged, not misleading silence.",
      },
      {
        questionAr:
          "اتجاه ترتيب `sort_dir` من المستخدم لا يمكن ربطه معلمة. المعالجة الآمنة؟",
        questionEn:
          "A sort_dir direction from the user cannot be bound as a parameter. The safe handling?",
        optionsAr: [
          "قائمة مسموحة `asc`/`desc` ورفض ما عداها لافتراضي",
          "لصقه بعد تهريب اقتباسات",
          "تحويله لأحرف كبيرة",
          "فحص طوله حرفين أو ثلاثة",
        ],
        optionsEn: [
          "An asc/desc allowlist rejecting others to a default",
          "Gluing it after escaping quotes",
          "Uppercasing it",
          "Checking its length is two or three",
        ],
        answer: 0,
        explanationAr: "المعرفات والاتجاهات قوائم مسموحة حصرًا، لا ربط ولا لصق.",
        explanationEn:
          "Identifiers and directions are allowlists exclusively, never binding or gluing.",
      },
    ],
  },
  {
    slug: "php-sessions-auth-csrf",
    titleAr:
      "الجلسات والمصادقة و`CSRF`: كلمات مرور مجزأة وكوكيز آمنة وتجديد معرّف",
    titleEn:
      "Sessions, authentication, and CSRF: hashed passwords, secure cookies, and id regeneration",
    summaryAr:
      "هوية مستخدم آمنة عبر طلبات بلا حالة: جلسات خادمية بمعرّف في كوكي `HttpOnly` آمن، وكلمات مرور مجزأة بـ`password_hash` خوارزميات حديثة لا نصًا ولا `md5`، وتجديد معرّف جلسة عند تسجيل الدخول ضد التثبيت، ورموز `CSRF` تحمي كل نموذج مغيّر حالة. مصادقة كاملة: تسجيل ودخول وخروج وحماية مسارات بوسيط.",
    summaryEn:
      "Secure user identity across stateless requests: server-side sessions with an id in a secure HttpOnly cookie, passwords hashed with password_hash modern algorithms—never plaintext or md5—session id regeneration at login against fixation, and CSRF tokens protecting every state-changing form. Complete authentication: registration, login, logout, and route protection via middleware.",
    duration: "85 دقيقة",
    source: "https://www.php.net/manual/en/",
    prerequisitesAr: [
      "`HTTP` ونماذج وتحقق وتوجيه ووسطاء.",
      "`PDO` وعبارات مهيأة لمستخدمين.",
      "هروب عرض وحالات صادقة.",
    ],
    prerequisitesEn: [
      "HTTP, forms, validation, routing, and middleware.",
      "PDO and prepared statements for users.",
      "Display escaping and honest statuses.",
    ],
    objectivesAr: [
      "بدء جلسات بإعدادات كوكي آمنة `HttpOnly` و`SameSite`.",
      "تجزئة كلمات مرور بـ`password_hash` والتحقق بـ`password_verify`.",
      "تجديد معرّف جلسة عند الدخول وإتلافها كاملة عند الخروج.",
      "حماية نماذج مغيّرة حالة برموز `CSRF` متحقق منها خادميًا.",
      "حماية مسارات بوسيط مصادقة وإعادة توجيه ضيوف.",
    ],
    objectivesEn: [
      "Start sessions with secure HttpOnly and SameSite cookie settings.",
      "Hash passwords with password_hash and verify with password_verify.",
      "Regenerate the session id at login and destroy it fully at logout.",
      "Protect state-changing forms with server-verified CSRF tokens.",
      "Protect routes with auth middleware redirecting guests.",
    ],
    explanationAr: [
      "طلبات `HTTP` بلا ذاكرة؛ الجلسة ذاكرة خادمية مربوطة بمعرّف عشوائي طويل في كوكي. إعدادات الكوكي أمان لا تفصيل: `HttpOnly` يمنع جافاسكربت من قراءته فيحد سرقة `XSS`، و`Secure` يقصره على `HTTPS`، و`SameSite=Lax` أو `Strict` يحد إرساله عبر مواقع. بيانات الجلسة على الخادم لا في الكوكي نفسه، ومعرّفها سر بمنزلة كلمة مرور مؤقتة يعامل بحذر في سجلات وروابط.",
      "كلمات المرور لا تُحفظ أبدًا — لا نصًا ولا تشفيرًا قابل فك ولا تجزئة سريعة (`md5`/`sha1`) تُكسر بمليارات المحاولات ثانية. `password_hash` بخوارزمية حديثة (`Argon2id` أو `bcrypt`) بملح عشوائي وكلفة مقصودة تجعل التخمين الجماعي باهظًا، و`password_verify` يقارن بأمان، و`password_needs_rehash` يرقّي تجزئات قديمة عند الدخول. حتى تسرب قاعدة البيانات لا يكشف كلمات مرور صالحة مباشرة.",
      "تثبيت الجلسة (`Session Fixation`) هجوم يزرع معرّفًا معروفًا قبل الدخول ثم يستخدمه بعده؛ علاجه تجديد المعرّف (`session_regenerate_id(true)`) عند كل تصعيد امتياز: دخول وتغيير كلمة مرور. والخروج إتلاف كامل: مسح بيانات وإبطال كوكي وتدمير جلسة خادمية، لا مجرد حذف متغير مستخدم يبقي معرّفًا حيًا. مهلة خمول وحد عمر مطلق يقللان نافذة سرقة.",
      "`CSRF` هجوم يجعل متصفح ضحية مسجلة ينفذ طلبًا مغيّر حالة لموقعك من موقع مهاجم، مستغلًا إرسال الكوكيز تلقائيًا. الدفاع رمز عشوائي في كل نموذج مغيّر حالة يتحقق خادميًا بمقارنة ثابتة زمن، مع `SameSite` طبقة إضافية لا بديلًا وحيدًا. طلبات `GET` لا تغيّر حالة أبدًا — حذف برابط `GET` ثغرة تصميم — وكل `POST` محمي برمز بلا استثناء مريح.",
    ],
    explanationEn: [
      "HTTP requests have no memory; a session is server-side memory bound to a long random id in a cookie. Cookie settings are security, not detail: HttpOnly blocks JavaScript reading it, limiting XSS theft; Secure restricts it to HTTPS; SameSite=Lax or Strict limits cross-site sending. Session data lives on the server, not in the cookie itself, and its id is a secret on par with a temporary password, handled carefully in logs and links.",
      "Passwords are never stored—not plaintext, not reversible encryption, not fast hashing (md5/sha1) broken at billions of guesses per second. password_hash with a modern algorithm (Argon2id or bcrypt), random salt, and deliberate cost makes mass guessing expensive; password_verify compares safely, and password_needs_rehash upgrades old hashes at login. Even a database leak does not directly reveal usable passwords.",
      "Session fixation plants a known id before login then uses it after; its cure is regenerating the id (session_regenerate_id(true)) at every privilege escalation: login and password change. Logout is full destruction: clearing data, expiring the cookie, destroying the server session—not merely unsetting a user variable leaving a live id. Idle timeout and absolute lifetime limit the theft window.",
      "CSRF makes a logged-in victim's browser execute a state-changing request to your site from an attacker's site, exploiting automatic cookie sending. The defense is a random token in every state-changing form verified server-side with constant-time comparison, with SameSite as an extra layer, not sole substitute. GET requests never change state—deletion via GET link is a design vulnerability—and every POST is token-protected with no convenient exceptions.",
    ],
    sections: [
      {
        title: {
          ar: "تجزئة كلمة مرور حديثة",
          en: "Modern password hashing",
        },
        paragraphs: {
          ar: [
            "تجزئة بملح وكلفة وتحقق آمن: كلمة صحيحة تنجح وخاطئة تفشل، والتجزئة نفسها لا تكشف الكلمة ولا تتكرر بين مستخدمين بكلمة واحدة بفضل الملح العشوائي.",
            "خوارزمية افتراضية حديثة تتطور مع إصدارات `PHP`، و`password_needs_rehash` يرقّي عند الدخول دون إزعاج مستخدم.",
          ],
          en: [
            "Salted, costly hashing with safe verification: the correct password passes, a wrong one fails, and the hash itself reveals nothing and never repeats between users sharing a password thanks to random salt.",
            "The modern default algorithm evolves with PHP versions, and password_needs_rehash upgrades at login without bothering the user.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\n$hash = password_hash('correct horse battery staple', PASSWORD_DEFAULT);\necho 'Hash prefix: ', substr($hash, 0, 7), PHP_EOL;\n\nvar_export(password_verify('correct horse battery staple', $hash));\necho PHP_EOL;\nvar_export(password_verify('wrong password', $hash));\necho PHP_EOL;\n\n$hash2 = password_hash('correct horse battery staple', PASSWORD_DEFAULT);\nvar_export($hash === $hash2);\necho PHP_EOL;\necho 'Same password, different salted hashes.', PHP_EOL;",
          explanation: {
            ar: "ملح عشوائي يجعل تجزئتين لكلمة واحدة مختلفتين دائمًا.",
            en: "Random salt makes two hashes of one password always different.",
          },
          expectedOutput:
            "Hash prefix: $2y$10$\ntrue\nfalse\nfalse\nSame password, different salted hashes.",
        },
        table: {
          title: {
            ar: "قرار: حماية كلمة مرور",
            en: "Decision: password protection",
          },
          headers: {
            ar: ["الأسلوب", "الحكم", "السبب"],
            en: ["Approach", "Verdict", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "`password_hash` حديث",
                "إلزامي",
                "ملح وكلفة وخوارزمية مصممة لكلمات مرور",
              ],
              cellsEn: [
                "Modern password_hash",
                "Mandatory",
                "Salt, cost, and an algorithm designed for passwords",
              ],
            },
            {
              cellsAr: [
                "`md5` / `sha1`",
                "ممنوع",
                "سريع يُكسر بمليارات تخمينات ثانية",
              ],
              cellsEn: [
                "md5 / sha1",
                "Forbidden",
                "Fast, broken at billions of guesses per second",
              ],
            },
            {
              cellsAr: [
                "تشفير قابل فك",
                "ممنوع",
                "مفتاح مسرب يكشف الكل دفعة واحدة",
              ],
              cellsEn: [
                "Reversible encryption",
                "Forbidden",
                "A leaked key reveals all at once",
              ],
            },
            {
              cellsAr: [
                "نص صريح",
                "جريمة مهنية",
                "تسرب واحد يفضح مستخدمين في كل مكان",
              ],
              cellsEn: [
                "Plaintext",
                "Professional crime",
                "One leak exposes users everywhere",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: لا تخترع تجزئة كلمات مرور",
            en: "Security: never invent password hashing",
          },
          body: {
            ar: "`password_hash` و`password_verify` وحدهما؛ أي تجزئة منزلية أو سريعة ثغرة مؤجلة الانفجار عند أول تسرب.",
            en: "password_hash and password_verify only; any homemade or fast hashing is a delayed-explosion vulnerability at the first leak.",
          },
        },
      },
      {
        title: {
          ar: "جلسة آمنة وتجديد معرّف",
          en: "A secure session and id regeneration",
        },
        paragraphs: {
          ar: [
            "بدء جلسة بإعدادات كوكي صارمة ثم تجديد معرّف عند الدخول مع حذف القديم. في `CLI` تعمل الجلسة للتجربة؛ إنتاجيًا الكوكي يسافر عبر `HTTPS` فقط.",
            "بيانات جلسة قليلة: معرّف مستخدم ووقت دخول ورمز `CSRF`، لا كائنات ضخمة ولا أسرار زائدة.",
          ],
          en: [
            "Starting a session with strict cookie settings, then regenerating the id at login deleting the old. In CLI the session works for practice; in production the cookie travels over HTTPS only.",
            "Little session data: user id, login time, CSRF token—no huge objects or excess secrets.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\nsession_start([\n    'cookie_httponly' => true,\n    'cookie_samesite' => 'Lax',\n    // 'cookie_secure' => true, // enable behind HTTPS in production\n]);\n\n$beforeLogin = session_id();\n$_SESSION['user_id'] = 42;\nsession_regenerate_id(true);\n$afterLogin = session_id();\n\necho 'Session id regenerated at login: ', $beforeLogin !== $afterLogin ? 'yes' : 'no', PHP_EOL;\necho 'User id in session: ', $_SESSION['user_id'], PHP_EOL;\n\n$_SESSION = [];\nsession_destroy();\necho 'Session destroyed at logout.', PHP_EOL;",
          explanation: {
            ar: "تجديد معرّف عند تصعيد امتياز وإتلاف كامل عند خروج.",
            en: "Id regeneration at privilege escalation and full destruction at logout.",
          },
          expectedOutput:
            "Session id regenerated at login: yes\nUser id in session: 42\nSession destroyed at logout.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: خروج ناقص يبقي بابًا مفتوحًا",
            en: "Warning: partial logout leaves a door open",
          },
          body: {
            ar: "حذف متغير مستخدم فقط يبقي معرّف جلسة حيًا قابل إعادة استخدام؛ امسح بيانات وأبطل كوكي ودمّر جلسة.",
            en: "Unsetting only a user variable leaves a live reusable session id; clear data, expire the cookie, destroy the session.",
          },
        },
      },
      {
        title: {
          ar: "رمز `CSRF` لكل نموذج مغيّر حالة",
          en: "A CSRF token for every state-changing form",
        },
        paragraphs: {
          ar: [
            "رمز عشوائي في الجلسة يُضمّن حقلًا مخفيًا ويُتحقق بمقارنة ثابتة زمن عند كل `POST`. موقع مهاجم لا يعرف الرمز فلا يستطيع تزوير طلب صالح رغم إرسال كوكيز الضحية.",
            "تدوير الرمز بعد دخول وتجديد جلسة، ورفض غيابه أو اختلافه بحالة `419` أو `403` واضحة مسجلة.",
          ],
          en: [
            "A random session token embedded as a hidden field and verified with constant-time comparison on every POST. An attacker site does not know the token, so it cannot forge a valid request despite the victim's cookies being sent.",
            "Rotate the token after login and session regeneration, and reject absence or mismatch with a clear logged 419 or 403.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\nfunction csrfToken(array &$session): string\n{\n    if (empty($session['csrf_token'])) {\n        $session['csrf_token'] = bin2hex(random_bytes(32));\n    }\n    return $session['csrf_token'];\n}\n\nfunction csrfValid(array $session, ?string $given): bool\n{\n    return is_string($given)\n        && isset($session['csrf_token'])\n        && hash_equals($session['csrf_token'], $given);\n}\n\n$session = [];\n$token = csrfToken($session);\necho 'Token length: ', strlen($token), PHP_EOL;\nvar_export(csrfValid($session, $token));\necho PHP_EOL;\nvar_export(csrfValid($session, 'forged-token'));\necho PHP_EOL;\nvar_export(csrfValid($session, null));\necho PHP_EOL;",
          explanation: {
            ar: "رمز عشوائي طويل ومقارنة ثابتة زمن ترفض التزوير والغياب.",
            en: "A long random token and constant-time comparison rejecting forgery and absence.",
          },
          expectedOutput: "Token length: 64\ntrue\nfalse\nfalse",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: `GET` لا يغيّر حالة أبدًا",
            en: "Security: GET never changes state",
          },
          body: {
            ar: "حذف أو تحويل برابط `GET` ينفذ بمجرد فتح صورة في موقع مهاجم؛ تغيير الحالة `POST` محمي برمز حصرًا.",
            en: "Deletion or transfer via GET link executes merely by loading an image on an attacker site; state change is token-protected POST exclusively.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: تجزئة سريعة أو نص صريح",
          en: "Mistake: fast hashing or plaintext",
        },
        body: {
          ar: "تسرب قاعدة يكشف كلمات مرور جماعيًا؛ `password_hash` حديث وحده.",
          en: "A database leak exposes passwords en masse; modern password_hash only.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: معرّف جلسة لا يتجدد عند دخول",
          en: "Mistake: session id not regenerated at login",
        },
        body: {
          ar: "تثبيت جلسة يزرع معرّفًا معروفًا؛ جدّد عند كل تصعيد امتياز.",
          en: "Fixation plants a known id; regenerate at every privilege escalation.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: نموذج `POST` بلا رمز `CSRF`",
          en: "Mistake: a POST form without a CSRF token",
        },
        body: {
          ar: "موقع مهاجم يزور طلبات بكوكيز ضحية؛ رمز متحقق خادميًا لكل تغيير حالة.",
          en: "An attacker site forges requests with victim cookies; a server-verified token for every state change.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: دخول كامل مصغر",
          en: "Exercise: a miniature complete login",
        },
        prompt: {
          ar: "محاكاة دخول: تحقق كلمة مرور من تجزئة مخزنة، وعند النجاح ضع معرّف مستخدم في جلسة مصفوفة وجدّد رمز `CSRF`، وعند الفشل رسالة عامة لا تكشف وجود البريد.",
          en: "Simulate login: verify a password against a stored hash; on success put the user id in a session array and rotate the CSRF token; on failure a generic message not revealing whether the email exists.",
        },
        requirements: {
          ar: ["رسالة فشل موحدة للحالتين."],
          en: ["A unified failure message for both cases."],
        },
        hint: {
          ar: "لا تفرّق بين بريد مجهول وكلمة خاطئة في الرسالة أو التوقيت الظاهر.",
          en: "Do not distinguish unknown email from wrong password in message or visible timing.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\n$storedHash = password_hash('s3cret-pass', PASSWORD_DEFAULT);\n$session = ['csrf_token' => 'old-token'];\n\nfunction attemptLogin(?string $hash, string $password, array &$session): string\n{\n    if ($hash === null || !password_verify($password, $hash)) {\n        return 'Invalid email or password.';\n    }\n    $session['user_id'] = 42;\n    $session['csrf_token'] = bin2hex(random_bytes(32));\n    return 'Welcome back!';\n}\n\necho attemptLogin($storedHash, 'wrong', $session), PHP_EOL;\necho attemptLogin(null, 's3cret-pass', $session), PHP_EOL;\necho attemptLogin($storedHash, 's3cret-pass', $session), PHP_EOL;\necho 'Session user: ', $session['user_id'], PHP_EOL;",
          explanation: {
            ar: "فشل موحد ونجاح يجدد رمزًا: مصادقة بلا تسريب معلومات.",
            en: "Unified failure and success rotating the token: authentication without information leak.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: وسيط حماية مسارات",
          en: "Exercise: a route-protection middleware",
        },
        prompt: {
          ar: "اكتب وسيطًا يعيد توجيه ضيف بلا `user_id` في جلسة إلى `/login` بحالة `302`، ويمرر المسجل للتالي.",
          en: "Write middleware redirecting a guest without user_id in session to /login with status 302, passing the authenticated to next.",
        },
        requirements: {
          ar: ["قرار تمرير أو إعادة توجيه واضح."],
          en: ["A clear pass-or-redirect decision."],
        },
        hint: {
          ar: "نمط وسيط الدرس السابق بفحص جلسة.",
          en: "The previous lesson's middleware pattern with a session check.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\nfunction authGuard(array $session, callable $next): array\n{\n    if (!isset($session['user_id'])) {\n        return ['status' => 302, 'body' => 'Redirect to /login'];\n    }\n    return $next($session);\n}\n\n$handler = fn(array $s): array => ['status' => 200, 'body' => 'Dashboard'];\n\nforeach ([[], ['user_id' => 42]] as $session) {\n    $result = authGuard($session, $handler);\n    echo \"{$result['status']} {$result['body']}\", PHP_EOL;\n}",
          explanation: {
            ar: "حماية موحدة بوسيط لا شروط منسية في متحكمات.",
            en: "Unified protection by middleware, not forgotten conditions in controllers.",
          },
        },
      },
    ],
    takeawaysAr: [
      "جلسة خادمية بكوكي `HttpOnly` و`Secure` و`SameSite`.",
      "كلمات مرور بـ`password_hash` حديث فقط، أبدًا نصًا أو سريعًا.",
      "تجديد معرّف عند تصعيد وإتلاف كامل عند خروج.",
      "رمز `CSRF` متحقق لكل `POST` مغيّر حالة.",
      "`GET` لا يغيّر حالة، ومسارات حساسة بوسيط مصادقة.",
    ],
    takeawaysEn: [
      "Server-side session with HttpOnly, Secure, SameSite cookie.",
      "Passwords with modern password_hash only, never plaintext or fast hashes.",
      "Id regeneration at escalation and full destruction at logout.",
      "A verified CSRF token for every state-changing POST.",
      "GET never changes state; sensitive routes behind auth middleware.",
    ],
    glossary: [
      {
        term: "Session",
        definition: {
          ar: "ذاكرة خادمية مربوطة بمعرّف عشوائي في كوكي عميل.",
          en: "Server-side memory bound to a random id in a client cookie.",
        },
      },
      {
        term: "password_hash",
        definition: {
          ar: "دالة تجزئة كلمات مرور حديثة بملح وكلفة مقصودة.",
          en: "Modern password hashing function with salt and deliberate cost.",
        },
      },
      {
        term: "Session Fixation",
        definition: {
          ar: "زرع معرّف جلسة معروف قبل دخول لاستخدامه بعده.",
          en: "Planting a known session id before login to use after it.",
        },
      },
      {
        term: "CSRF",
        definition: {
          ar: "تزوير طلب عبر موقع يجعل متصفح ضحية ينفذ تغيير حالة.",
          en: "Cross-site request forgery making a victim browser execute a state change.",
        },
      },
      {
        term: "HttpOnly",
        definition: {
          ar: "سمة كوكي تمنع جافاسكربت من قراءته فتحد سرقة `XSS`.",
          en: "A cookie attribute blocking JavaScript reading, limiting XSS theft.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// Sanad Academy — PHP course demo: password hashing done right.\n$hash = password_hash('demo-password', PASSWORD_DEFAULT);\nprintf(\"Stored: %s...%s\", substr($hash, 0, 20), PHP_EOL);\nprintf(\"Correct password: %s%s\", password_verify('demo-password', $hash) ? 'accepted' : 'rejected', PHP_EOL);\nprintf(\"Wrong password:   %s%s\", password_verify('guess', $hash) ? 'accepted' : 'rejected', PHP_EOL);",
    quiz: [
      {
        questionAr:
          "قاعدة بيانات مسربة فيها كلمات مرور مجزأة `md5` فكُسرت معظمها خلال ساعات. السبب والبديل؟",
        questionEn:
          "A leaked database had md5-hashed passwords and most cracked within hours. The cause and alternative?",
        optionsAr: [
          "غياب تشفير اتصال؛ البديل `HTTPS` فقط",
          "كلمات مرور قصيرة؛ البديل فرض طول فقط",
          "تجزئة سريعة بلا كلفة؛ البديل `password_hash` بملح وكلفة حديثة",
          "تسرب بلا نسخ احتياطي؛ البديل نسخ أكثر",
        ],
        optionsEn: [
          "Missing connection encryption; HTTPS only",
          "Short passwords; forcing length only",
          "Fast hashing with no cost; the alternative is password_hash with salt and modern cost",
          "Leak without backup; more backups",
        ],
        answer: 2,
        explanationAr: "سرعة التجزئة عدو كلمات المرور؛ الكلفة المقصودة دفاعها.",
        explanationEn:
          "Hash speed is passwords' enemy; deliberate cost is their defense.",
      },
      {
        questionAr:
          "مهاجم زرع معرّف جلسة معروفًا في متصفح ضحية قبل دخولها ثم دخل بحسابها. الدفاع؟",
        questionEn:
          "An attacker planted a known session id in a victim's browser before login, then entered her account. The defense?",
        optionsAr: [
          "كوكي أطول عمرًا",
          "إخفاء معرّف الجلسة من الرابط فقط",
          "كلمة مرور أقوى",
          "تجديد معرّف الجلسة مع حذف القديم عند تسجيل الدخول",
        ],
        optionsEn: [
          "A longer-lived cookie",
          "Only hiding the session id from the URL",
          "A stronger password",
          "Regenerating the session id deleting the old at login",
        ],
        answer: 3,
        explanationAr: "تصعيد الامتياز يستبدل المعرّف فيبطل المزروع.",
        explanationEn:
          "Privilege escalation replaces the id, invalidating the planted one.",
      },
      {
        questionAr:
          "موقع مهاجم فيه نموذج مخفي يرسل تحويلًا لبنك ضحية مسجلة عند زيارتها. اسم الهجوم ودفاعه؟",
        questionEn:
          "An attacker site has a hidden form submitting a transfer to a logged-in victim's bank when she visits. The attack name and defense?",
        optionsAr: [
          "`CSRF`؛ رمز عشوائي متحقق خادميًا في كل نموذج مغيّر حالة",
          "`XSS`؛ هروب عرض فقط",
          "حقن `SQL`؛ عبارات مهيأة",
          "تثبيت جلسة؛ تجديد معرّف",
        ],
        optionsEn: [
          "CSRF; a random server-verified token in every state-changing form",
          "XSS; display escaping only",
          "SQL injection; prepared statements",
          "Session fixation; id regeneration",
        ],
        answer: 0,
        explanationAr:
          "الكوكيز تسافر تلقائيًا؛ الرمز السري يثبت قصد النموذج الحقيقي.",
        explanationEn:
          "Cookies travel automatically; the secret token proves the real form's intent.",
      },
      {
        questionAr:
          "حذف حساب برابط `GET` نفّذه محرك بحث زاحف تتبع الرابط. خطأ التصميم؟",
        questionEn:
          "Account deletion via GET link was executed by a crawler following the link. The design error?",
        optionsAr: [
          "رابط الحذف كان ظاهرًا",
          "`GET` يجب ألا يغيّر حالة؛ حذف بـ`POST` محمي برمز `CSRF` وتأكيد",
          "غياب خريطة موقع",
          "حالة الاستجابة خاطئة فقط",
        ],
        optionsEn: [
          "The delete link was visible",
          "GET must never change state; deletion via CSRF-token-protected POST with confirmation",
          "Missing sitemap",
          "Only the response status was wrong",
        ],
        answer: 1,
        explanationAr: "طلبات آمنة قابلة زحف وتكرار لا تحمل تغيير حالة أبدًا.",
        explanationEn:
          "Safe, crawlable, repeatable requests never carry state change.",
      },
    ],
  },
];
