import type { CourseLesson } from "@/data/course-types";

export const phpUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "php-web-security",
    titleAr:
      "أمن تطبيقات الويب: `XSS` وحقن ورفع ملفات وترويسات أمان ودفاع بعمق",
    titleEn:
      "Web application security: XSS, injection, file uploads, security headers, and defense in depth",
    summaryAr:
      "درس أمن جامع يربط خيوط الوحدة: `XSS` بأنواعه وعلاجه هروب عرض وسياسة محتوى، وحقن `SQL` وأوامر وعلاجه معلمات وقوائم، ورفع ملفات آمن بتحقق نوع وإعادة تسمية وعزل، وترويسات أمان (`CSP` و`HSTS` وخيارات إطار)، وأسرار بيئة وتحديث اعتماديات. دفاع بعمق: طبقات متعددة بحيث لا يكفي كسر واحدة لاختراق كامل، ونموذج تهديد قبل كود.",
    summaryEn:
      "A comprehensive security lesson tying the unit's threads: XSS types cured by display escaping and content policy, SQL and command injection cured by parameters and allowlists, safe file uploads with type validation, renaming, and isolation, security headers (CSP, HSTS, frame options), environment secrets, and dependency updates. Defense in depth: multiple layers so breaking one is not a full breach, and a threat model before code.",
    duration: "90 دقيقة",
    source: "https://www.php.net/manual/en/",
    prerequisitesAr: [
      "جلسات ومصادقة و`CSRF` و`PDO` مهيأ.",
      "هروب عرض وتحقق خادمي وقوائم مسموحة.",
      "مسارات ملفات واختراق مجلدات.",
    ],
    prerequisitesEn: [
      "Sessions, authentication, CSRF, and prepared PDO.",
      "Display escaping, server validation, and allowlists.",
      "File paths and directory traversal.",
    ],
    objectivesAr: [
      "تمييز `XSS` مخزن ومنعكس وعلاجه بهروب وسياسة محتوى.",
      "منع حقن `SQL` وأوامر بمعلمات وقوائم وعدم تنفيذ مدخل.",
      "رفع ملفات آمن: تحقق نوع وحجم وإعادة تسمية وعزل تنفيذ.",
      "ضبط ترويسات أمان `CSP` و`HSTS` وحماية إطارات.",
      "بناء دفاع بعمق وأسرار بيئة وتحديث اعتماديات منتظم.",
    ],
    objectivesEn: [
      "Distinguish stored and reflected XSS, curing with escaping and content policy.",
      "Prevent SQL and command injection with parameters, allowlists, never executing input.",
      "Safe uploads: type and size validation, renaming, execution isolation.",
      "Set security headers CSP, HSTS, and frame protection.",
      "Build defense in depth with environment secrets and regular dependency updates.",
    ],
    explanationAr: [
      "`XSS` حقن سكربت في صفحة ضحية: مخزن يحفظ في قاعدة ويعرض لكل زائر، ومنعكس يعكس مدخلًا في استجابة فورية. علاجه الأساسي هروب كل عرض بحسب سياقه — `HTML` وسمات وجافاسكربت وروابط سياقات مختلفة — وسياسة أمان محتوى (`CSP`) طبقة ثانية تمنع سكربتات غريبة حتى لو تسرب وسم. كوكي `HttpOnly` يحد سرقة جلسة إن وقع، فتتكامل الطبقات دفاعًا بعمق.",
      "الحقن عائلة واحدة: مدخل يتحول كودًا في لغة أخرى — `SQL` في استعلام، وأمر نظام في `shell_exec`، ومسار في فتح ملف. العلاج بنيوي موحد: فصل بيانات عن كود بمعلمات مربوطة، وقوائم مسموحة لما لا يُربط، وعدم بناء أوامر نظام من مدخل أصلًا أو تمرير وسائط بأمان صريح. أي دالة تنفيذ (`eval` وأخواتها) بمدخل مستخدم باب خلفي معلن، لا ميزة.",
      "رفع الملفات أخطر مدخل: ملف باسم ونوع يدّعيهما العميل كذبًا محتملًا. تحقق خادمي من نوع فعلي بمحتوى (`finfo`) لا امتداد، وحد حجم، وإعادة تسمية عشوائية بامتداد من قائمة مسموحة، وحفظ خارج جذر الويب أو بمجلد بلا تنفيذ سكربتات، وعرض عبر معالج يتحقق صلاحية. صورة مزعومة تحمل سكربت `PHP` منفذًا على خادم مهيأ خطأً هي اختراق كامل من نموذج رفع مهمل.",
      "ترويسات الأمان درع متصفح: `Content-Security-Policy` يقيد مصادر سكربت وأنماط، و`Strict-Transport-Security` يفرض `HTTPS`، و`X-Content-Type-Options: nosniff` يمنع تخمين نوع، وحماية إطارات تمنع نقرًا مخادعًا (`Clickjacking`). مع أسرار في بيئة لا كود، وتحديث اعتماديات يغلق ثغرات معروفة، وسجلات بلا أسرار، ورسائل خطأ عامة خارجيًا مفصلة داخليًا. نموذج تهديد قصير قبل كل ميزة: من يهاجم، وبأي مدخل، وما الأصل المحمي.",
    ],
    explanationEn: [
      "XSS injects script into a victim's page: stored persists in a database shown to every visitor, reflected echoes input in an immediate response. Its primary cure is escaping every display by context—HTML, attributes, JavaScript, and URLs are different contexts—with a Content Security Policy (CSP) as a second layer blocking foreign scripts even if a tag leaks. An HttpOnly cookie limits session theft if it happens, layers completing defense in depth.",
      "Injection is one family: input becoming code in another language—SQL in a query, a system command in shell_exec, a path in file opening. The unified structural cure: separating data from code with bound parameters, allowlists for what cannot be bound, and never building system commands from input or passing arguments with explicit safety. Any execution function (eval and kin) with user input is a declared backdoor, not a feature.",
      "File upload is the most dangerous input: a file whose name and type the client claims may lie. Server-side validation of actual content type (finfo), not extension, size limits, random renaming with an allowlisted extension, storage outside the web root or in a no-script-execution folder, and serving through a handler checking permission. A claimed image carrying an executable PHP script on a misconfigured server is full compromise from a careless upload form.",
      "Security headers are a browser shield: Content-Security-Policy restricts script and style sources, Strict-Transport-Security enforces HTTPS, X-Content-Type-Options: nosniff blocks type sniffing, and frame protection prevents clickjacking. With secrets in the environment not code, dependency updates closing known vulnerabilities, logs without secrets, and generic external error messages with detailed internal ones. A short threat model before every feature: who attacks, through which input, and what asset is protected.",
    ],
    sections: [
      {
        title: {
          ar: "هروب سياقي وسياسة محتوى",
          en: "Contextual escaping and content policy",
        },
        paragraphs: {
          ar: [
            "عرض اسم مستخدم مهربًا في `HTML` وسمة ورابط بكل سياق علاجه؛ هروب واحد لا يناسب كل السياقات، وقالب يهرب افتراضيًا يمنع النسيان. ترويسة `CSP` طبقة ثانية ترفض سكربتًا غريبًا حتى لو تسرب.",
            "ابدأ `CSP` بوضع تقرير فقط (`Report-Only`) لاكتشاف كسر شرعي قبل فرض حظر يكسر موقعك.",
          ],
          en: [
            "Displaying a username escaped in HTML, attribute, and URL, each context its cure; one escaping does not fit all contexts, and a template escaping by default prevents forgetting. A CSP header is a second layer refusing foreign script even if it leaks.",
            "Start CSP in report-only mode to discover legitimate breakage before enforcing a block that breaks your site.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\n$name = '\"><script>alert(1)</script>';\n\necho 'HTML context: ', htmlspecialchars($name, ENT_QUOTES, 'UTF-8'), PHP_EOL;\necho 'Attribute: title=\"', htmlspecialchars($name, ENT_QUOTES, 'UTF-8'), '\"', PHP_EOL;\necho 'URL param: ?q=', urlencode($name), PHP_EOL;\necho 'JSON context: ', json_encode(['name' => $name], JSON_HEX_TAG | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_THROW_ON_ERROR), PHP_EOL;\n\n// In production, sent before output:\n// header(\"Content-Security-Policy: default-src 'self'; script-src 'self'\");\n// header('X-Content-Type-Options: nosniff');\n// header('Referrer-Policy: strict-origin-when-cross-origin');\necho 'Security headers declared in production bootstrap.', PHP_EOL;",
          explanation: {
            ar: "كل سياق عرض هروبه الخاص وترويسات أمان طبقة ثانية.",
            en: "Each display context its own escaping, security headers a second layer.",
          },
          expectedOutput:
            'HTML context: &quot;&gt;&lt;script&gt;alert(1)&lt;/script&gt;\nAttribute: title="&quot;&gt;&lt;script&gt;alert(1)&lt;/script&gt;"\nURL param: ?q=%22%3E%3Cscript%3Ealert%281%29%3C%2Fscript%3E\nJSON context: {"name":"\\u0022\\u003E\\u003Cscript\\u003Ealert(1)\\u003C\\/script\\u003E"}\nSecurity headers declared in production bootstrap.',
        },
        table: {
          title: {
            ar: "قرار: طبقات دفاع بعمق",
            en: "Decision: defense-in-depth layers",
          },
          headers: {
            ar: ["التهديد", "طبقة أولى", "طبقة ثانية"],
            en: ["Threat", "First layer", "Second layer"],
          },
          rows: [
            {
              cellsAr: ["`XSS`", "هروب عرض سياقي", "`CSP` وكوكي `HttpOnly`"],
              cellsEn: [
                "XSS",
                "Contextual display escaping",
                "CSP and HttpOnly cookie",
              ],
            },
            {
              cellsAr: ["حقن `SQL`", "معلمات مربوطة", "حساب قاعدة بأقل امتياز"],
              cellsEn: [
                "SQL injection",
                "Bound parameters",
                "Least-privilege database account",
              ],
            },
            {
              cellsAr: [
                "رفع ملف خبيث",
                "تحقق نوع فعلي وإعادة تسمية",
                "حفظ بلا تنفيذ خارج الجذر",
              ],
              cellsEn: [
                "Malicious upload",
                "Actual-type validation and renaming",
                "No-execution storage outside root",
              ],
            },
            {
              cellsAr: [
                "سرقة جلسة",
                "كوكي آمن وتجديد معرّف",
                "مهلة خمول وحد عمر",
              ],
              cellsEn: [
                "Session theft",
                "Secure cookie and id regeneration",
                "Idle timeout and lifetime cap",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: طبقة واحدة لا تكفي أبدًا",
            en: "Security: one layer never suffices",
          },
          body: {
            ar: "دفاع بعمق يعني كسر طبقة لا يساوي اختراقًا كاملًا؛ صمم كل حماية بافتراض أن أختها قد تخطئ.",
            en: "Defense in depth means breaking one layer is not full compromise; design each protection assuming its sister may fail.",
          },
        },
      },
      {
        title: {
          ar: "رفع ملفات آمن بنيويًا",
          en: "Structurally safe file uploads",
        },
        paragraphs: {
          ar: [
            "تحقق من خطأ رفع وحجم ونوع فعلي بمحتوى، واسم عشوائي بامتداد قائمة مسموحة، وحفظ خارج جذر ويب. اسم العميل الأصلي يعرض مهربًا فقط ولا يلمس نظام ملفات أبدًا.",
            "عرض ملف مرفوع عبر معالج يتحقق صلاحية ويرسل نوع محتوى آمنًا وترويسة تنزيل عند الحاجة، لا رابطًا مباشرًا لمجلد تنفيذ.",
          ],
          en: [
            "Validating upload error, size, and actual content type, a random name with an allowlisted extension, storage outside the web root. The client's original name is displayed escaped only and never touches the filesystem.",
            "Serving an uploaded file through a handler checking permission, sending a safe content type and download header when needed, not a direct link into an execution folder.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\n/** @return array{ok: bool, error?: string, storedName?: string} */\nfunction validateUpload(array $file, int $maxBytes = 2_000_000): array\n{\n    if (($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {\n        return ['ok' => false, 'error' => 'Upload failed.'];\n    }\n    if (($file['size'] ?? 0) > $maxBytes) {\n        return ['ok' => false, 'error' => 'File too large.'];\n    }\n    $allowed = ['image/png' => 'png', 'image/jpeg' => 'jpg', 'application/pdf' => 'pdf'];\n    $mime = $file['detected_mime'] ?? ''; // production: finfo_file() on tmp_name\n    if (!isset($allowed[$mime])) {\n        return ['ok' => false, 'error' => 'File type not allowed.'];\n    }\n    return ['ok' => true, 'storedName' => bin2hex(random_bytes(16)) . '.' . $allowed[$mime]];\n}\n\n$good = validateUpload(['error' => UPLOAD_ERR_OK, 'size' => 500_000, 'detected_mime' => 'image/png']);\necho $good['ok'] ? 'Accepted as random name.' : $good['error'], PHP_EOL;\n\n$evil = validateUpload(['error' => UPLOAD_ERR_OK, 'size' => 1000, 'detected_mime' => 'application/x-php']);\necho $evil['ok'] ? 'Accepted' : 'Rejected: ' . $evil['error'], PHP_EOL;",
          explanation: {
            ar: "نوع فعلي وقائمة مسموحة واسم عشوائي: رفع لا ينفذ أبدًا.",
            en: "Actual type, allowlist, random name: an upload that never executes.",
          },
          expectedOutput:
            "Accepted as random name.\nRejected: File type not allowed.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: امتداد العميل كذبة محتملة",
            en: "Warning: the client's extension may lie",
          },
          body: {
            ar: "`photo.png` قد يكون سكربتًا؛ نوع محتوى فعلي بـ`finfo` وحفظ بلا تنفيذ هما الحكم، لا اسم مرسل.",
            en: "photo.png may be a script; actual content type via finfo and no-execution storage are the judge, not a sent name.",
          },
        },
      },
      {
        title: {
          ar: "أسرار بيئة وأخطاء لا تفضح",
          en: "Environment secrets and errors that do not expose",
        },
        paragraphs: {
          ar: [
            "أسرار من متغيرات بيئة تقرأ عند تهيئة وترفض غيابها بصوت عالٍ في سجل لا في صفحة مستخدم. رسالة خطأ خارجية عامة برقم مرجع، وتفاصيل كاملة في سجل داخلي بلا كلمات مرور أو رموز.",
            "تحديث اعتماديات منتظم وفحص ثغرات معروف (`composer audit`) جزء أمن لا صيانة اختيارية.",
          ],
          en: [
            "Secrets from environment variables read at bootstrap, refusing absence loudly in a log, not a user page. A generic external error message with a reference id, full details in an internal log without passwords or tokens.",
            "Regular dependency updates and known-vulnerability auditing (composer audit) are security, not optional maintenance.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\nfunction requireEnv(string $name): string\n{\n    $value = getenv($name);\n    if ($value === false || $value === '') {\n        throw new RuntimeException(\"Missing required environment variable: {$name}\");\n    }\n    return $value;\n}\n\nputenv('SANAD_DEMO_SECRET=demo-only-value');\n$secret = requireEnv('SANAD_DEMO_SECRET');\necho 'Secret loaded from environment (length ', strlen($secret), ').', PHP_EOL;\n\ntry {\n    requireEnv('SANAD_MISSING_SECRET');\n} catch (RuntimeException $e) {\n    // Production: log detail internally, show generic message + reference externally.\n    echo 'Configuration error logged; user sees a generic message.', PHP_EOL;\n}",
          explanation: {
            ar: "سر من بيئة وغيابه خطأ تهيئة صارخ داخليًا عام خارجيًا.",
            en: "A secret from the environment; its absence is a loud internal config error, generic externally.",
          },
          expectedOutput:
            "Secret loaded from environment (length 15).\nConfiguration error logged; user sees a generic message.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: لا أسرار في كود أو سجل أو خطأ",
            en: "Security: no secrets in code, log, or error",
          },
          body: {
            ar: "سر في `Git` سر منشور تاريخيًا ولو حذفته لاحقًا؛ بيئة فقط، وتدوير فوري عند أي تسرب مشتبه.",
            en: "A secret in Git is historically published even if later deleted; environment only, immediate rotation on any suspected leak.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: هروب سياق خاطئ",
          en: "Mistake: wrong-context escaping",
        },
        body: {
          ar: "هروب `HTML` لا يحمي سياق جافاسكربت أو رابط؛ كل سياق علاجه وقالب يهرب افتراضيًا.",
          en: "HTML escaping does not protect JavaScript or URL contexts; each context its cure, templates escaping by default.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: ثقة باسم ونوع ملف مرفوع",
          en: "Mistake: trusting an uploaded file's name and type",
        },
        body: {
          ar: "سكربت متنكر صورة ينفذ على خادم مهمل؛ نوع فعلي واسم عشوائي وعزل تنفيذ.",
          en: "A script disguised as an image executes on a careless server; actual type, random name, execution isolation.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: أخطاء مفصلة للمستخدم",
          en: "Mistake: detailed errors for users",
        },
        body: {
          ar: "مسارات واستعلامات في صفحة خطأ خريطة مهاجم؛ عام خارجيًا مفصل في سجل.",
          en: "Paths and queries in an error page are an attacker's map; generic externally, detailed in logs.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ترويسات أمان مركزية",
          en: "Exercise: central security headers",
        },
        prompt: {
          ar: "اكتب دالة تعيد مصفوفة ترويسات أمان (`CSP` و`nosniff` وحماية إطارات ومرجع) واطبعها، مع شرح طبقة كل واحدة تعليقًا.",
          en: "Write a function returning a security-headers array (CSP, nosniff, frame protection, referrer) and print it, commenting each layer's role.",
        },
        requirements: {
          ar: ["قيم صارمة معقولة لا تعطّل موقعًا بسيطًا."],
          en: ["Reasonably strict values not breaking a simple site."],
        },
        hint: {
          ar: "`default-src 'self'` بداية صارمة تختبر بتقرير فقط أولًا.",
          en: "default-src 'self' is a strict start, tested report-only first.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\n/** @return array<string, string> */\nfunction securityHeaders(): array\n{\n    return [\n        // Restrict script/style sources: second layer against XSS.\n        'Content-Security-Policy' => \"default-src 'self'; script-src 'self'; object-src 'none'\",\n        // Block MIME sniffing turning uploads into scripts.\n        'X-Content-Type-Options' => 'nosniff',\n        // Prevent clickjacking in foreign frames.\n        'X-Frame-Options' => 'DENY',\n        // Limit referrer leakage to other sites.\n        'Referrer-Policy' => 'strict-origin-when-cross-origin',\n    ];\n}\n\nforeach (securityHeaders() as $name => $value) {\n    echo \"{$name}: {$value}\", PHP_EOL;\n}",
          explanation: {
            ar: "درع متصفح مركزي يرسل قبل أي إخراج في التهيئة.",
            en: "A central browser shield sent before any output at bootstrap.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نموذج تهديد مصغر",
          en: "Exercise: a miniature threat model",
        },
        prompt: {
          ar: "لميزة تعليقات مستخدمين، اكتب مصفوفة تهديدات: هجوم ومدخل وأصل محمي ودفاع بطبقتين لكل تهديد، واطبعها منظمة.",
          en: "For a user-comments feature, write a threat array: attack, input, protected asset, and two-layer defense per threat; print it organized.",
        },
        requirements: {
          ar: ["ثلاثة تهديدات على الأقل بدفاع مزدوج."],
          en: ["At least three threats with double defense."],
        },
        hint: {
          ar: "فكر `XSS` مخزنًا و`CSRF` وإساءة معدل.",
          en: "Think stored XSS, CSRF, and rate abuse.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\n$threats = [\n    ['attack' => 'Stored XSS', 'input' => 'comment body', 'asset' => 'reader sessions',\n     'defense' => 'escaped display + CSP/HttpOnly'],\n    ['attack' => 'CSRF', 'input' => 'forged POST', 'asset' => 'user account actions',\n     'defense' => 'CSRF token + SameSite cookie'],\n    ['attack' => 'Spam flood', 'input' => 'rapid submissions', 'asset' => 'content quality',\n     'defense' => 'rate-limit middleware + moderation queue'],\n];\n\nforeach ($threats as $t) {\n    echo \"{$t['attack']} via {$t['input']} threatens {$t['asset']}; defense: {$t['defense']}\", PHP_EOL;\n}",
          explanation: {
            ar: "نموذج تهديد قبل كود يجعل الدفاع مقصودًا لا مصادفة.",
            en: "A threat model before code makes defense intentional, not accidental.",
          },
        },
      },
    ],
    takeawaysAr: [
      "هروب سياقي لكل عرض و`CSP` طبقة ثانية ضد `XSS`.",
      "حقن يعالج بفصل بيانات عن كود وقوائم مسموحة.",
      "رفع آمن: نوع فعلي واسم عشوائي وعزل تنفيذ.",
      "ترويسات أمان وأسرار بيئة وتحديث اعتماديات.",
      "دفاع بعمق ونموذج تهديد قبل كل ميزة.",
    ],
    takeawaysEn: [
      "Contextual escaping per display and CSP as second layer against XSS.",
      "Injection cured by separating data from code plus allowlists.",
      "Safe uploads: actual type, random name, execution isolation.",
      "Security headers, environment secrets, dependency updates.",
      "Defense in depth and a threat model before every feature.",
    ],
    glossary: [
      {
        term: "XSS",
        definition: {
          ar: "حقن سكربت في صفحة ضحية مخزنًا أو منعكسًا.",
          en: "Script injection into a victim's page, stored or reflected.",
        },
      },
      {
        term: "CSP",
        definition: {
          ar: "سياسة أمان محتوى تقيد مصادر سكربت وأنماط في متصفح.",
          en: "Content Security Policy restricting script and style sources in the browser.",
        },
      },
      {
        term: "Defense in Depth",
        definition: {
          ar: "طبقات حماية متعددة لا يكفي كسر واحدة لاختراق كامل.",
          en: "Multiple protection layers where breaking one is not full compromise.",
        },
      },
      {
        term: "Clickjacking",
        definition: {
          ar: "خداع نقر بتأطير موقعك شفافًا فوق موقع مهاجم.",
          en: "Click deception by framing your site transparently over an attacker's.",
        },
      },
      {
        term: "Threat Model",
        definition: {
          ar: "تحليل مهاجم ومدخل وأصل محمي قبل بناء ميزة.",
          en: "Analysis of attacker, input, and protected asset before building a feature.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// Sanad Academy — PHP course demo: defense in depth checklist.\n$layers = [\n    'Escaped display (XSS)',\n    'Bound parameters (SQL injection)',\n    'CSRF tokens (forged requests)',\n    'Secure session cookies (theft)',\n    'CSP + nosniff headers (browser shield)',\n];\n\nforeach ($layers as $i => $layer) {\n    printf(\"%d. %s%s\", $i + 1, $layer, PHP_EOL);\n}",
    quiz: [
      {
        questionAr:
          "تعليق مستخدم فيه سكربت حُفظ وعُرض لكل زائر فسرق جلسات. نوع الهجوم ودفاعه المزدوج؟",
        questionEn:
          "A user comment containing script was saved and shown to every visitor, stealing sessions. The attack type and double defense?",
        optionsAr: [
          "`CSRF`؛ رمز نموذج فقط",
          "حقن `SQL`؛ معلمات مربوطة فقط",
          "تثبيت جلسة؛ تجديد معرّف فقط",
          "`XSS` مخزن؛ هروب عرض سياقي و`CSP` مع كوكي `HttpOnly`",
        ],
        optionsEn: [
          "CSRF; form token only",
          "SQL injection; bound parameters only",
          "Session fixation; id regeneration only",
          "Stored XSS; contextual display escaping and CSP with HttpOnly cookie",
        ],
        answer: 3,
        explanationAr:
          "سكربت مخزن يعرض جماعيًا؛ هروب يمنعه وطبقات تحد أثره إن تسرب.",
        explanationEn:
          "Stored script displays en masse; escaping prevents it, layers limit impact if it leaks.",
      },
      {
        questionAr:
          "صورة مرفوعة باسم `avatar.png` نفذت كسكربت على الخادم. أخطاء الرفع؟",
        questionEn:
          "An uploaded image named avatar.png executed as a script on the server. The upload errors?",
        optionsAr: [
          "ثقة بامتداد عميل وحفظ باسم أصلي في مجلد تنفيذ؛ نوع فعلي واسم عشوائي وعزل",
          "حجم ملف كبير فقط",
          "غياب ضغط صورة",
          "اسم ملف عربي",
        ],
        optionsEn: [
          "Trusting client extension and storing original name in an execution folder; actual type, random name, isolation",
          "Only large file size",
          "Missing image compression",
          "Arabic filename",
        ],
        answer: 0,
        explanationAr:
          "رفع آمن بنيويًا يتحقق محتوى ويعزل تنفيذًا مهما ادعى العميل.",
        explanationEn:
          "Structurally safe upload validates content and isolates execution whatever the client claims.",
      },
      {
        questionAr:
          "سر قاعدة بيانات في كود محفوظ بـ`Git` حذف في التزام لاحق. الحكم المهني؟",
        questionEn:
          "A database secret in Git-committed code was deleted in a later commit. The professional verdict?",
        optionsAr: [
          "آمن بعد الحذف",
          "سر منشور تاريخيًا؛ تدوير فوري ونقل لبيئة وفحص سجل كامل",
          "آمن إن كان مستودعًا خاصًا دائمًا",
          "يحذف من السجل بأمر واحد وينتهي",
        ],
        optionsEn: [
          "Safe after deletion",
          "Historically published secret; immediate rotation, move to environment, audit full history",
          "Safe if the repository is always private",
          "One history command deletes it and done",
        ],
        answer: 1,
        explanationAr: "سجل `Git` ذاكرة لا تنسى؛ التدوير وحده يبطل المسرب.",
        explanationEn:
          "Git history never forgets; only rotation invalidates the leaked secret.",
      },
      {
        questionAr:
          "صفحة خطأ إنتاج تعرض مسار ملف واستعلامًا كاملًا للمستخدم. الإصلاح؟",
        questionEn:
          "A production error page shows users a file path and full query. The fix?",
        optionsAr: [
          "إخفاء الصفحة بمزيد من `CSS`",
          "حالة `200` حتى لا تلفت نظرًا",
          "رسالة عامة برقم مرجع خارجيًا وتفاصيل في سجل داخلي بلا أسرار",
          "ترجمة الخطأ للعربية",
        ],
        optionsEn: [
          "Hiding the page with more CSS",
          "Status 200 to avoid attention",
          "Generic message with reference id externally, details in internal log without secrets",
          "Translating the error to Arabic",
        ],
        answer: 2,
        explanationAr: "تفاصيل الخطأ خريطة مهاجم؛ مكانها سجل داخلي محمي.",
        explanationEn:
          "Error details are an attacker's map; their place is a protected internal log.",
      },
    ],
  },
  {
    slug: "php-json-apis-rest",
    titleAr:
      "واجهات `JSON` و`REST`: موارد وحالات وأخطاء موحدة ومصادقة رموز وترقيم",
    titleEn:
      "JSON APIs and REST: resources, statuses, unified errors, token auth, and pagination",
    summaryAr:
      "بناء `API` يستهلكه عميل جوال أو واجهة منفصلة: موارد `REST` بأسماء وطرق `HTTP` صادقة، و`JSON` مرمّز بخيارات صارمة، وأخطاء موحدة بشكل ثابت يبرمج ضده العميل، ومصادقة رموز حامل (`Bearer`) مجزأة التخزين، وترقيم وفرز وتصفية بقوائم مسموحة، وإصدارات وحدود معدل. معايير `PSR-7` رسائل `HTTP` كائنات تربط ما بنيته يدويًا بأطر حديثة.",
    summaryEn:
      "Building an API consumed by a mobile client or separate frontend: REST resources with honest HTTP methods, JSON encoded with strict options, unified errors in a fixed shape clients program against, bearer-token authentication with hashed storage, pagination, sorting, and filtering with allowlists, versioning, and rate limits. PSR-7 HTTP message objects connect what you built manually to modern frameworks.",
    duration: "85 دقيقة",
    source: "https://www.php.net/manual/en/",
    prerequisitesAr: [
      "توجيه و`MVC` ووسطاء و`PDO` مستودعات.",
      "أمن ويب وجلسات ومصادقة.",
      "حالات `HTTP` صادقة وتحقق خادمي.",
    ],
    prerequisitesEn: [
      "Routing, MVC, middleware, and PDO repositories.",
      "Web security, sessions, and authentication.",
      "Honest HTTP statuses and server validation.",
    ],
    objectivesAr: [
      "تصميم موارد `REST` بطرق وحالات `HTTP` صادقة لكل عملية.",
      "ترميز وفك `JSON` بخيارات صارمة ومعالجة أخطاء صيغة.",
      "توحيد شكل أخطاء `API` برمز ورسالة وحقول تحقق.",
      "مصادقة رموز حامل مخزنة مجزأة وصلاحيات لكل مورد.",
      "ترقيم وفرز وتصفية بقوائم مسموحة وحدود معدل وإصدار.",
    ],
    objectivesEn: [
      "Design REST resources with honest HTTP methods and statuses per operation.",
      "Encode and decode JSON with strict options and format-error handling.",
      "Unify API error shape with code, message, and validation fields.",
      "Bearer-token authentication with hashed storage and per-resource authorization.",
      "Pagination, sorting, filtering with allowlists, rate limits, and versioning.",
    ],
    explanationAr: [
      "`REST` أسلوب موارد: أسماء جمع في مسارات (`/api/courses`) وطرق `HTTP` أفعالها — `GET` قراءة آمنة، و`POST` إنشاء يعيد `201` وموقعًا، و`PUT`/`PATCH` تحديث، و`DELETE` حذف يعيد `204` — وحالات صادقة لكل نتيجة كما في الويب. لا أفعال في مسارات (`/getCourses`) ولا كل شيء `POST`؛ الطريقة والمسار معًا عقد يفهمه كل عميل وأداة ومراقبة.",
      "`JSON` عقد بيانات: ترميز بخيارات صارمة (`JSON_THROW_ON_ERROR` وعربية مقروءة) ونوع محتوى `application/json`، وفك جسم طلب مع فحص صيغة يرد `400` لفساد لا `500` غامضًا. شكل أخطاء موحد ثابت — رمز آلي ورسالة بشرية وحقول تحقق عند `422` — يبرمج العميل ضده مرة واحدة بدل تخمين كل نقطة نهاية. تغيير شكل خطأ كسر عقد كتغيير بيانات نجاح.",
      "مصادقة `API` بلا جلسات كوكي غالبًا: رمز حامل (`Bearer Token`) في ترويسة `Authorization` يولد عشوائيًا طويلًا ويخزن مجزأً (`hash('sha256', token)`) فتسرب قاعدة لا يكشف رموزًا صالحة، ويقارن ثابت زمن، وله انتهاء وإبطال وصلاحيات نطاق. مصادقة تثبت من أنت وتفويض يقرر ما تملك؛ فحص ملكية مورد عند كل وصول يمنع تصفح معرّفات غيرك (`IDOR`).",
      "قوائم `API` ترقم وتصفى وتفرز بقوائم مسموحة وحدود قصوى، وبيانات وصفية (`total` وصفحة) في استجابة، وإصدار في مسار أو ترويسة عند كسر عقد، وحد معدل يحمي من إساءة ويرد `429` مع `Retry-After`. معايير `PSR-7` تمثل طلبًا واستجابة كائنات ثابتة تتنقل بين وسطاء وأطر؛ فهمها يجعل `Laravel` و`Slim` مقروءين. توثيق `OpenAPI` عقد منشور يولد عملاء واختبارات.",
    ],
    explanationEn: [
      "REST is a resource style: plural nouns in paths (/api/courses) and HTTP methods as their verbs—GET safe reading, POST creation returning 201 with location, PUT/PATCH update, DELETE returning 204—with honest statuses per outcome as on the web. No verbs in paths (/getCourses) and not everything POST; method and path together are a contract every client, tool, and monitor understands.",
      "JSON is a data contract: encoding with strict options (JSON_THROW_ON_ERROR, readable Arabic) and application/json content type, decoding request bodies with format checks returning 400 for corruption, not a vague 500. A fixed unified error shape—machine code, human message, validation fields at 422—clients program against once instead of guessing per endpoint. Changing error shape breaks the contract like changing success data.",
      "API authentication usually has no cookie sessions: a bearer token in the Authorization header, generated long and random, stored hashed (hash('sha256', token)) so a database leak reveals no usable tokens, compared in constant time, with expiry, revocation, and scope permissions. Authentication proves who you are; authorization decides what you own; ownership checks on every resource access prevent browsing others' ids (IDOR).",
      "API lists paginate, filter, and sort with allowlists and maximum limits, metadata (total and page) in the response, versioning in path or header when breaking the contract, and rate limits protecting from abuse returning 429 with Retry-After. PSR-7 standards represent request and response as immutable objects flowing through middleware and frameworks; understanding them makes Laravel and Slim readable. OpenAPI documentation is a published contract generating clients and tests.",
    ],
    sections: [
      {
        title: {
          ar: "موارد وحالات وأخطاء موحدة",
          en: "Resources, statuses, and unified errors",
        },
        paragraphs: {
          ar: [
            "معالج `API` مصغر يعيد بيانات أو خطأ موحد الشكل بحالة صادقة: نجاح وإنشاء وتحقق وغياب كل له حالته وشكله المتوقع. العميل يبرمج ضد عقد ثابت لا رسائل متغيرة.",
            "رمز خطأ آلي ثابت (`validation_failed`) يترجم عميلًا، ورسالة بشرية للعرض، وحقول عند تحقق فقط.",
          ],
          en: [
            "A miniature API handler returning data or a unified-shape error with honest status: success, creation, validation, and absence each its status and expected shape. The client programs against a fixed contract, not changing messages.",
            "A stable machine error code (validation_failed) the client translates, a human message for display, and fields only on validation.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\n/** @return array{status: int, body: string} */\nfunction apiResponse(int $status, array $data): array\n{\n    return [\n        'status' => $status,\n        'body' => json_encode($data, JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE),\n    ];\n}\n\n/** @return array{status: int, body: string} */\nfunction apiError(int $status, string $code, string $message, array $fields = []): array\n{\n    $error = ['code' => $code, 'message' => $message];\n    if ($fields !== []) {\n        $error['fields'] = $fields;\n    }\n    return apiResponse($status, ['error' => $error]);\n}\n\n$created = apiResponse(201, ['data' => ['id' => 7, 'title' => 'PHP']]);\necho $created['status'], ' ', $created['body'], PHP_EOL;\n\n$invalid = apiError(422, 'validation_failed', 'Validation failed.', ['title' => 'Title is required.']);\necho $invalid['status'], ' ', $invalid['body'], PHP_EOL;\n\n$missing = apiError(404, 'not_found', 'Course not found.');\necho $missing['status'], ' ', $missing['body'], PHP_EOL;",
          explanation: {
            ar: "عقد استجابة وخطأ ثابتان يبرمج العميل ضدهما بثقة.",
            en: "Fixed response and error contracts the client programs against confidently.",
          },
          expectedOutput:
            '201 {"data":{"id":7,"title":"PHP"}}\n422 {"error":{"code":"validation_failed","message":"Validation failed.","fields":{"title":"Title is required."}}}\n404 {"error":{"code":"not_found","message":"Course not found."}}',
        },
        table: {
          title: {
            ar: "قرار: عملية `REST` وحالتها",
            en: "Decision: a REST operation and its status",
          },
          headers: {
            ar: ["العملية", "الطريقة والمسار", "نجاح"],
            en: ["Operation", "Method and path", "Success"],
          },
          rows: [
            {
              cellsAr: [
                "قائمة أو قراءة",
                "`GET /api/courses`",
                "`200` ببيانات وترقيم",
              ],
              cellsEn: [
                "List or read",
                "GET /api/courses",
                "200 with data and pagination",
              ],
            },
            {
              cellsAr: [
                "إنشاء",
                "`POST /api/courses`",
                "`201` وموقع مورد جديد",
              ],
              cellsEn: [
                "Create",
                "POST /api/courses",
                "201 with new resource location",
              ],
            },
            {
              cellsAr: [
                "تحديث جزئي",
                "`PATCH /api/courses/{id}`",
                "`200` بمورد محدث",
              ],
              cellsEn: [
                "Partial update",
                "PATCH /api/courses/{id}",
                "200 with updated resource",
              ],
            },
            {
              cellsAr: ["حذف", "`DELETE /api/courses/{id}`", "`204` بلا جسم"],
              cellsEn: [
                "Delete",
                "DELETE /api/courses/{id}",
                "204 with no body",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: شكل خطأ متغير يكسر عملاء",
            en: "Warning: a changing error shape breaks clients",
          },
          body: {
            ar: "كل نقطة نهاية تخترع خطأها تجعل عميلًا يخمن؛ عقد خطأ موحد ثابت جزء من `API` لا تجميل لاحق.",
            en: "Every endpoint inventing its error makes clients guess; a fixed unified error contract is part of the API, not later polish.",
          },
        },
      },
      {
        title: {
          ar: "رمز حامل مجزأ التخزين وملكية مورد",
          en: "Hashed bearer token and resource ownership",
        },
        paragraphs: {
          ar: [
            "رمز يولد عشوائيًا ويسلم مرة ويخزن تجزئته فقط؛ تحقق يقارن تجزئة مقدم بمخزنة ثابت زمن. تسرب قاعدة يكشف تجزئات لا رموزًا صالحة، وإبطال حذف صف.",
            "بعد مصادقة يأتي تفويض: مالك مورد فقط يصل إليه، وغيره `404` أو `403` بحسب سياسة كشف وجود.",
          ],
          en: [
            "A token generated randomly, delivered once, stored only as its hash; verification compares the presented hash with the stored in constant time. A database leak reveals hashes, not usable tokens; revocation deletes the row.",
            "After authentication comes authorization: only a resource owner reaches it, others get 404 or 403 by existence-disclosure policy.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\nfunction issueToken(): array\n{\n    $plain = bin2hex(random_bytes(32));\n    return ['plain' => $plain, 'storedHash' => hash('sha256', $plain)];\n}\n\nfunction tokenValid(string $presented, string $storedHash): bool\n{\n    return hash_equals($storedHash, hash('sha256', $presented));\n}\n\n$issued = issueToken();\necho 'Token delivered once, length ', strlen($issued['plain']), PHP_EOL;\nvar_export(tokenValid($issued['plain'], $issued['storedHash']));\necho PHP_EOL;\nvar_export(tokenValid('forged-token', $issued['storedHash']));\necho PHP_EOL;\n\nfunction canAccess(int $ownerId, int $currentUserId): bool\n{\n    return $ownerId === $currentUserId;\n}\n\nvar_export(canAccess(42, 42));\necho PHP_EOL;\nvar_export(canAccess(42, 7));\necho PHP_EOL;",
          explanation: {
            ar: "رمز لا يخزن صريحًا وملكية تفحص عند كل مورد.",
            en: "A token never stored in plain and ownership checked per resource.",
          },
          expectedOutput:
            "Token delivered once, length 64\ntrue\nfalse\ntrue\nfalse",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: مصادقة بلا تفويض باب مفتوح",
            en: "Security: authentication without authorization is an open door",
          },
          body: {
            ar: "مسجل يغير معرّفًا في رابط فيصل بيانات غيره (`IDOR`)؛ فحص ملكية عند كل وصول مورد بلا استثناء.",
            en: "A logged-in user changes an id in the URL reaching others' data (IDOR); ownership checks on every resource access without exception.",
          },
        },
      },
      {
        title: {
          ar: "ترقيم وتصفية بقوائم وبيانات وصفية",
          en: "Pagination and filtering with allowlists and metadata",
        },
        paragraphs: {
          ar: [
            "قائمة بحد أقصى وصفحة متحقق منها وفرز قائمة مسموحة وبيانات وصفية كاملة. حد طلب ضخم يقص لحد أقصى بدل إغراق خادم وعميل.",
            "روابط صفحات تالية وسابقة في بيانات وصفية أو ترويسات تجعل عميلًا يتنقل بلا تخمين حساب.",
          ],
          en: [
            "A list with maximum limit, validated page, allowlisted sorting, and complete metadata. An oversized limit request is capped instead of flooding server and client.",
            "Next and previous page links in metadata or headers let a client navigate without guessing arithmetic.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\nfunction paginateParams(array $query): array\n{\n    $page = filter_var($query['page'] ?? 1, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]);\n    $perPage = filter_var($query['per_page'] ?? 20, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]);\n    $allowedSorts = ['newest', 'title', 'lessons'];\n    return [\n        'page' => $page === false ? 1 : $page,\n        'perPage' => min($perPage === false ? 20 : $perPage, 100),\n        'sort' => in_array($query['sort'] ?? '', $allowedSorts, true) ? $query['sort'] : 'newest',\n    ];\n}\n\n$params = paginateParams(['page' => '2', 'per_page' => '5000', 'sort' => 'price; DROP']);\necho json_encode(['params' => $params, 'meta' => ['total' => 72, 'page' => $params['page']]], JSON_THROW_ON_ERROR), PHP_EOL;",
          explanation: {
            ar: "حد أقصى وفرز مسموح وبيانات وصفية: قائمة `API` منضبطة.",
            en: "Maximum cap, allowed sorting, metadata: a disciplined API list.",
          },
          expectedOutput:
            '{"params":{"page":2,"perPage":100,"sort":"newest"},"meta":{"total":72,"page":2}}',
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وثّق العقد بـ`OpenAPI`",
            en: "Tip: document the contract with OpenAPI",
          },
          body: {
            ar: "مواصفة منشورة تولد عملاء واختبارات وتكشف كسر عقد قبل عملاء حقيقيين.",
            en: "A published specification generates clients and tests and exposes contract breaks before real clients.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أفعال في مسارات وكل شيء `POST`",
          en: "Mistake: verbs in paths and everything POST",
        },
        body: {
          ar: "عقد غامض يكسر عملاء وأدوات؛ موارد وطرق وحالات صادقة.",
          en: "A vague contract breaks clients and tools; resources, methods, honest statuses.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: رمز مخزن صريحًا",
          en: "Mistake: a token stored in plain",
        },
        body: {
          ar: "تسرب قاعدة يمنح وصولًا فوريًا؛ تجزئة تخزين ومقارنة ثابتة زمن.",
          en: "A database leak grants immediate access; hashed storage and constant-time comparison.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: مصادقة بلا فحص ملكية",
          en: "Mistake: authentication without ownership checks",
        },
        body: {
          ar: "تغيير معرّف يصل بيانات غيرك (`IDOR`)؛ تفويض عند كل مورد.",
          en: "Changing an id reaches others' data (IDOR); authorization on every resource.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فك جسم `JSON` آمن",
          en: "Exercise: safe JSON body decoding",
        },
        prompt: {
          ar: "اكتب دالة تفك جسم طلب `JSON` وتعيد مصفوفة أو خطأ `400` موحدًا عند صيغة فاسدة أو جذر غير كائن.",
          en: "Write a function decoding a JSON request body returning an array or a unified 400 error on malformed format or non-object root.",
        },
        requirements: {
          ar: ["`JSON_THROW_ON_ERROR` والتقاط `JsonException`."],
          en: ["JSON_THROW_ON_ERROR and catching JsonException."],
        },
        hint: {
          ar: "فساد صيغة خطأ عميل `400` لا عطل خادم `500`.",
          en: "Malformed format is a client 400 error, not a server 500 fault.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\nfunction decodeJsonBody(string $raw): array\n{\n    try {\n        $decoded = json_decode($raw, true, flags: JSON_THROW_ON_ERROR);\n    } catch (JsonException) {\n        return ['status' => 400, 'error' => ['code' => 'invalid_json', 'message' => 'Request body must be valid JSON.']];\n    }\n    if (!is_array($decoded)) {\n        return ['status' => 400, 'error' => ['code' => 'invalid_json', 'message' => 'Request body must be a JSON object.']];\n    }\n    return ['status' => 200, 'data' => $decoded];\n}\n\necho json_encode(decodeJsonBody('{\"title\":\"PHP\"}'), JSON_THROW_ON_ERROR), PHP_EOL;\necho json_encode(decodeJsonBody('{broken'), JSON_THROW_ON_ERROR), PHP_EOL;",
          explanation: {
            ar: "فساد مدخل عميل يرد `400` موحدًا لا انهيارًا غامضًا.",
            en: "Corrupt client input returns a unified 400, not a vague crash.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حد معدل بسيط",
          en: "Exercise: a simple rate limit",
        },
        prompt: {
          ar: "اكتب دالة حد معدل تعيد `429` مع `Retry-After` عند تجاوز طلبات نافذة، وتمرر غير ذلك.",
          en: "Write a rate-limit function returning 429 with Retry-After when window requests are exceeded, passing otherwise.",
        },
        requirements: {
          ar: ["حالة وترويسة انتظار واضحة."],
          en: ["Clear status and wait header."],
        },
        hint: {
          ar: "عدّاد نافذة يأتي محاكاةً؛ إنتاجيًا كاش مشترك ذري.",
          en: "The window counter arrives as simulation; in production, an atomic shared cache.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\nfunction rateLimit(int $requestsInWindow, int $limit = 100, int $retryAfter = 60): array\n{\n    if ($requestsInWindow > $limit) {\n        return ['status' => 429, 'headers' => ['Retry-After' => (string) $retryAfter],\n                'error' => ['code' => 'rate_limited', 'message' => 'Too many requests.']];\n    }\n    return ['status' => 200, 'headers' => [], 'data' => 'ok'];\n}\n\necho json_encode(rateLimit(50), JSON_THROW_ON_ERROR), PHP_EOL;\necho json_encode(rateLimit(101), JSON_THROW_ON_ERROR), PHP_EOL;",
          explanation: {
            ar: "حماية إساءة بحالة صادقة وموعد إعادة محاولة معلن.",
            en: "Abuse protection with honest status and a declared retry time.",
          },
        },
      },
    ],
    takeawaysAr: [
      "موارد وطرق وحالات صادقة عقد `REST` واضح.",
      "`JSON` صارم وأخطاء موحدة ثابتة الشكل.",
      "رموز حامل مجزأة تخزينًا وملكية مورد عند كل وصول.",
      "ترقيم وفرز بقوائم وحدود قصوى وبيانات وصفية.",
      "إصدار وحد معدل وتوثيق `OpenAPI` عقد منشور.",
    ],
    takeawaysEn: [
      "Resources, methods, and honest statuses: a clear REST contract.",
      "Strict JSON and fixed unified error shapes.",
      "Bearer tokens hashed in storage and resource ownership on every access.",
      "Pagination and sorting with allowlists, caps, and metadata.",
      "Versioning, rate limits, and OpenAPI documentation as a published contract.",
    ],
    glossary: [
      {
        term: "REST",
        definition: {
          ar: "أسلوب موارد بطرق وحالات `HTTP` صادقة عقدًا للعملاء.",
          en: "A resource style with honest HTTP methods and statuses as a client contract.",
        },
      },
      {
        term: "Bearer Token",
        definition: {
          ar: "رمز حامل في ترويسة مصادقة يثبت هوية عميل `API`.",
          en: "A bearer token in the authorization header proving an API client's identity.",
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
        term: "PSR-7",
        definition: {
          ar: "معيار كائنات رسائل `HTTP` ثابتة طلبًا واستجابة.",
          en: "Standard for immutable HTTP message objects, request and response.",
        },
      },
      {
        term: "OpenAPI",
        definition: {
          ar: "مواصفة عقد `API` منشورة تولد عملاء واختبارات وتوثيقًا.",
          en: "A published API contract specification generating clients, tests, and docs.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// Sanad Academy — PHP course demo: a REST contract in miniature.\n$endpoints = [\n    'GET    /api/courses' => '200 list with pagination',\n    'POST   /api/courses' => '201 created',\n    'PATCH  /api/courses/{id}' => '200 updated',\n    'DELETE /api/courses/{id}' => '204 no content',\n];\n\nforeach ($endpoints as $endpoint => $result) {\n    printf(\"%-28s -> %s%s\", $endpoint, $result, PHP_EOL);\n}",
    quiz: [
      {
        questionAr:
          "عميل جوال يخمن شكل خطأ كل نقطة نهاية لأن كلًا يخترع صيغته. الإصلاح التعاقدي؟",
        questionEn:
          "A mobile client guesses each endpoint's error shape because each invents its format. The contract fix?",
        optionsAr: [
          "شكل خطأ موحد ثابت برمز ورسالة وحقول تحقق في كل `API`",
          "توثيق كل صيغة على حدة",
          "إرجاع نصوص حرة فقط",
          "حالة `200` مع خطأ في جسم",
        ],
        optionsEn: [
          "A fixed unified error shape with code, message, and validation fields across the API",
          "Documenting each format separately",
          "Returning free text only",
          "Status 200 with an error in the body",
        ],
        answer: 0,
        explanationAr: "عقد ثابت يبرمج مرة واحدة ويصمد أمام نمو نقاط نهاية.",
        explanationEn:
          "A fixed contract is programmed once and survives endpoint growth.",
      },
      {
        questionAr:
          "رموز `API` مخزنة صريحة وتسربت قاعدة فدخل مهاجم بحسابات عملاء. الوقاية؟",
        questionEn:
          "API tokens stored in plain leaked with the database and an attacker entered client accounts. The prevention?",
        optionsAr: [
          "رموز أقصر يسهل تدويرها",
          "تخزين تجزئة رمز فقط ومقارنة ثابتة زمن وانتهاء وإبطال",
          "تشفير قاعدة كاملة فقط",
          "إخفاء جدول رموز",
        ],
        optionsEn: [
          "Shorter tokens easier to rotate",
          "Storing only token hashes, constant-time comparison, expiry, and revocation",
          "Only full-database encryption",
          "Hiding the tokens table",
        ],
        answer: 1,
        explanationAr: "تجزئة تخزين تجعل تسربًا غير قابل استخدام مباشر.",
        explanationEn: "Hashed storage makes a leak not directly usable.",
      },
      {
        questionAr:
          "مستخدم مسجل غيّر معرّف فاتورة في رابط `API` فقرأ فاتورة غيره. الثغرة والدفاع؟",
        questionEn:
          "A logged-in user changed an invoice id in an API URL and read another's invoice. The vulnerability and defense?",
        optionsAr: [
          "`XSS`؛ هروب عرض",
          "`CSRF`؛ رمز نموذج",
          "`IDOR`؛ فحص ملكية مورد عند كل وصول بعد مصادقة",
          "حقن؛ معلمات مربوطة",
        ],
        optionsEn: [
          "XSS; display escaping",
          "CSRF; form token",
          "IDOR; resource ownership checks on every access after authentication",
          "Injection; bound parameters",
        ],
        answer: 2,
        explanationAr: "مصادقة تثبت هوية وتفويض يقرر ملكية؛ الاثنان إلزاميان.",
        explanationEn:
          "Authentication proves identity, authorization decides ownership; both are mandatory.",
      },
      {
        questionAr:
          "قائمة `API` بلا حد أقصى طلب عميل مليون صف فأغرق خادمًا. الضبط الصحيح؟",
        questionEn:
          "An API list with no cap let a client request a million rows, flooding the server. The correct control?",
        optionsAr: [
          "منع قوائم كبيرة عن كل عملاء",
          "حالة `500` عند طلب كبير",
          "ضغط استجابة فقط",
          "حد أقصى ترقيم يقص الطلب وبيانات وصفية وحد معدل",
        ],
        optionsEn: [
          "Banning large lists for all clients",
          "Status 500 on large requests",
          "Response compression only",
          "A pagination cap trimming the request, metadata, and a rate limit",
        ],
        answer: 3,
        explanationAr: "حدود قصوى معلنة تحمي خادمًا وتبقي عقدًا قابل استخدام.",
        explanationEn:
          "Declared caps protect the server while keeping the contract usable.",
      },
    ],
  },
  {
    slug: "php-unit-2-project",
    titleAr: "مشروع الوحدة الثانية: مدونة `MVC` بـ`PDO` ومصادقة وحماية كاملة",
    titleEn:
      "Unit 2 project: an MVC blog with PDO, authentication, and complete protection",
    summaryAr:
      "مشروع وحدة يجمع الويب والبيانات في منتج حقيقي: مدونة متعددة مستخدمين — تسجيل ودخول بجلسات آمنة، ومقالات `CRUD` بملكية صارمة، و`PDO` مهيأ ومعاملات، وقوالب مهربّة، ورموز `CSRF`، وتوجيه ووسطاء، و`API` `JSON` قراءة عامة. معايير قبول أمنية ووظيفية قابلة قياس وبوابة وحدة 60% قبل وحدة الإنتاج.",
    summaryEn:
      "A unit project gathering web and data into a real product: a multi-user blog—registration and login with secure sessions, article CRUD with strict ownership, prepared PDO and transactions, escaped templates, CSRF tokens, routing and middleware, and a public JSON read API. Measurable security and functional acceptance criteria and a 60% unit gate before the production unit.",
    duration: "90 دقيقة",
    source: "https://www.php.net/manual/en/",
    prerequisitesAr: [
      "دروس الوحدة الثانية الستة كلها.",
      "مشروع وحدة أولى وبوابتها.",
      "بنية `Composer` وقاعدة `SQLite` أو `MySQL` محلية.",
    ],
    prerequisitesEn: [
      "All six unit-two lessons.",
      "The unit-one project and gate.",
      "Composer layout and a local SQLite or MySQL database.",
    ],
    objectivesAr: [
      "تجميع توجيه ووسطاء ومتحكمات رفيعة في تطبيق متماسك.",
      "مصادقة جلسات آمنة وملكية مقالات صارمة ضد `IDOR`.",
      "بيانات بـ`PDO` مهيأ ومستودعات ومعاملات عند الحاجة.",
      "حماية `XSS` و`CSRF` وحقن وترويسات أمان معًا.",
      "تحقق معايير قبول أمنية وبوابة 60% قبل إنتاج.",
    ],
    objectivesEn: [
      "Combine routing, middleware, and thin controllers into a cohesive app.",
      "Secure session authentication and strict article ownership against IDOR.",
      "Data via prepared PDO, repositories, and transactions where needed.",
      "XSS, CSRF, injection, and security-header protection together.",
      "Verify security acceptance criteria and the 60% gate before production.",
    ],
    explanationAr: [
      "المشروع مدونة متعددة مستخدمين: زائر يقرأ مقالات منشورة و`API` `JSON`، ومسجل يكتب ويعدل ويحذف مقالاته فقط، ومسودات لا يراها غير صاحبها. بنية `public/` نقطة دخول وحيدة وموجه ووسطاء مصادقة و`CSRF` ومتحكمات رفيعة وخدمات مجال ومستودعات `PDO` وقوالب مهربّة. كل درس وحدة يظهر في مكانه الطبيعي، والمشروع إثبات تكامل لا تجميع مقتطفات.",
      "قرارات أمان غير قابلة تفاوض: كلمات مرور `password_hash`، وجلسة كوكي آمن وتجديد معرّف دخولًا، ورمز `CSRF` كل `POST`، واستعلامات مهيأة كلها، وهروب عرض كل متغير، وفحص ملكية عند كل تعديل وحذف وعرض مسودة، وترويسات أمان، وأسرار بيئة. معيار قبول أمني صريح: مستخدم ثانٍ لا يصل مقال غيره بتغيير معرّف، ونموذج بلا رمز يرفض، وتعليق سكربت يعرض نصًا لا ينفذ.",
      "وظيفيًا: تسجيل بتحقق حقول ورسائل، ودخول وخروج كامل، وإنشاء مقال بعنوان ومحتوى وحالة مسودة أو نشر، وقائمة مرقمة مفرزة، وبحث عنوان بمعلمة مهيأة، و`API` قراءة منشور بأخطاء موحدة وترقيم. معاملات حيث كتابات متعددة، وسجلات أخطاء بلا أسرار، وحالات صادقة في كل مسار. نطاق مقصود الإحكام لا الاتساع؛ عمق أمان واكتمال قبل مزايا إضافية.",
      "بوابة الوحدة اختبار 60% فأعلى وقبول مشروع بمعاييره الأمنية والوظيفية. مراجعة ذاتية بقائمة تهديد: حقن و`XSS` و`CSRF` وتثبيت جلسة و`IDOR` ورفع ملفات إن أضفت صورًا. الوحدة الثالثة تنقل هذا التطبيق لإنتاج: حزم وإطارات واختبارات `PHPUnit` وتحليل ثابت وأداء وطوابير ونشر `FPM` و`Docker`.",
    ],
    explanationEn: [
      "The project is a multi-user blog: a visitor reads published articles and a JSON API; a registered user writes, edits, and deletes only their own articles; drafts are invisible to others. A public/ single entry point, router, auth and CSRF middleware, thin controllers, domain services, PDO repositories, and escaped templates. Every unit lesson appears in its natural place; the project proves integration, not snippet collection.",
      "Non-negotiable security decisions: password_hash passwords, secure session cookie with id regeneration at login, CSRF token on every POST, all queries prepared, every displayed variable escaped, ownership checks on every edit, delete, and draft view, security headers, environment secrets. Explicit security acceptance: a second user cannot reach another's article by changing an id, a tokenless form is rejected, and a script comment displays as text, never executes.",
      "Functionally: registration with field validation and messages, complete login and logout, article creation with title, body, and draft-or-published state, a paginated sorted list, title search with a prepared parameter, and a published-read API with unified errors and pagination. Transactions where writes are multiple, error logs without secrets, honest statuses on every path. Scope deliberately tight, not broad; security depth and completeness before extra features.",
      "The unit gate is an exam at 60% or above plus project acceptance on its security and functional criteria. Self-review with a threat checklist: injection, XSS, CSRF, session fixation, IDOR, and file uploads if you add images. Unit three takes this app to production: packages and frameworks, PHPUnit tests, static analysis, performance, queues, and FPM/Docker deployment.",
    ],
    sections: [
      {
        title: {
          ar: "مستودع مقالات بملكية صارمة",
          en: "An article repository with strict ownership",
        },
        paragraphs: {
          ar: [
            "مستودع يفرض ملكية في الاستعلام نفسه: تعديل وحذف وعرض مسودة بشرط مالك، فلا يعتمد أمان على فحص متحكم قابل نسيان وحده. منشور عام يقرأه زائر، ومسودة لصاحبها فقط.",
            "استعلامات مهيأة كلها وبحث عنوان بمعلمة `LIKE` مربوطة مع هروب أحرف نمط عند الحاجة.",
          ],
          en: [
            "A repository enforcing ownership inside the query itself: edit, delete, and draft view conditioned on owner, so security does not rely solely on a forgettable controller check. Published is public; drafts are owner-only.",
            "All queries prepared, title search with a bound LIKE parameter escaping pattern characters when needed.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\n$pdo = new PDO('sqlite::memory:', options: [\n    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,\n    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,\n]);\n$pdo->exec('CREATE TABLE articles (id INTEGER PRIMARY KEY, owner_id INTEGER, title TEXT, status TEXT)');\n$insert = $pdo->prepare('INSERT INTO articles (owner_id, title, status) VALUES (:o, :t, :s)');\n$insert->execute(['o' => 1, 't' => 'Sara draft', 's' => 'draft']);\n$insert->execute(['o' => 1, 't' => 'Sara published', 's' => 'published']);\n$insert->execute(['o' => 2, 't' => 'Omar published', 's' => 'published']);\n\nfunction findVisible(PDO $pdo, int $articleId, ?int $viewerId): ?array\n{\n    $stmt = $pdo->prepare(\n        \"SELECT id, owner_id, title, status FROM articles\n         WHERE id = :id AND (status = 'published' OR owner_id = :viewer)\"\n    );\n    $stmt->execute(['id' => $articleId, 'viewer' => $viewerId ?? 0]);\n    $row = $stmt->fetch();\n    return $row === false ? null : $row;\n}\n\necho 'Owner sees own draft: ', findVisible($pdo, 1, 1)['title'] ?? 'hidden', PHP_EOL;\necho 'Other user sees draft: ', findVisible($pdo, 1, 2)['title'] ?? 'hidden', PHP_EOL;\necho 'Guest sees published: ', findVisible($pdo, 2, null)['title'] ?? 'hidden', PHP_EOL;",
          explanation: {
            ar: "ملكية داخل استعلام: مسودة غيرك غير موجودة أصلًا لطلبك.",
            en: "Ownership inside the query: another's draft simply does not exist for your request.",
          },
          expectedOutput:
            "Owner sees own draft: Sara draft\nOther user sees draft: hidden\nGuest sees published: Sara published",
        },
        table: {
          title: {
            ar: "معايير قبول أمنية ووظيفية",
            en: "Security and functional acceptance criteria",
          },
          headers: {
            ar: ["المعيار", "التحقق", "الحد"],
            en: ["Criterion", "Verification", "Threshold"],
          },
          rows: [
            {
              cellsAr: [
                "ملكية مقالات",
                "مستخدم ثانٍ يغير معرّف تعديل وحذف ومسودة",
                "رفض كامل `403`/`404`",
              ],
              cellsEn: [
                "Article ownership",
                "Second user changes edit/delete/draft id",
                "Full rejection 403/404",
              ],
            },
            {
              cellsAr: [
                "`CSRF`",
                "إرسال `POST` بلا رمز أو برمز مزور",
                "رفض مسجل",
              ],
              cellsEn: [
                "CSRF",
                "POST without token or with forged token",
                "Logged rejection",
              ],
            },
            {
              cellsAr: [
                "`XSS` وحقن",
                "تعليق سكربت ومدخل حقن في بحث",
                "عرض نص وبحث حرفي",
              ],
              cellsEn: [
                "XSS and injection",
                "Script comment and injection input in search",
                "Text display, literal search",
              ],
            },
            {
              cellsAr: [
                "وظائف أساسية",
                "تسجيل ودخول و`CRUD` وترقيم و`API`",
                "اكتمال بلا أخطاء",
              ],
              cellsEn: [
                "Core functions",
                "Registration, login, CRUD, pagination, API",
                "Complete without errors",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: ملكية في الاستعلام لا في نية",
            en: "Security: ownership in the query, not in intention",
          },
          body: {
            ar: "شرط مالك داخل `WHERE` يحمي حتى لو نسي متحكم فحصًا؛ دفاع بعمق في طبقة بيانات نفسها.",
            en: "An owner condition inside WHERE protects even if a controller forgets a check; defense in depth in the data layer itself.",
          },
        },
      },
      {
        title: {
          ar: "تدفق إنشاء مقال محمي كامل",
          en: "A complete protected article-creation flow",
        },
        paragraphs: {
          ar: [
            "طلب إنشاء يمر وسطاء مصادقة و`CSRF` ثم تحقق حقول ثم مستودع مهيأ ثم إعادة توجيه `PRG` برسالة ومضة. كل طبقة درس سابق في مكانها، وفشل أي طبقة حالة صادقة ورسالة آمنة.",
            "محاكاة مصغرة هنا؛ إنتاجيًا جلسة حقيقية وقاعدة دائمة وقوالب منفصلة.",
          ],
          en: [
            "A creation request passes auth and CSRF middleware, then field validation, then a prepared repository, then PRG redirect with a flash message. Each layer is a previous lesson in place; any layer's failure is an honest status and safe message.",
            "A miniature simulation here; in production a real session, persistent database, and separate templates.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\nfunction createArticleFlow(array $session, array $input): array\n{\n    if (!isset($session['user_id'])) {\n        return ['status' => 302, 'body' => 'Redirect to /login'];\n    }\n    if (!hash_equals($session['csrf_token'] ?? '', (string) ($input['csrf_token'] ?? ''))) {\n        return ['status' => 419, 'body' => 'CSRF token mismatch'];\n    }\n    $title = trim((string) ($input['title'] ?? ''));\n    if ($title === '' || mb_strlen($title, 'UTF-8') > 200) {\n        return ['status' => 422, 'body' => 'Title is required (max 200 characters).'];\n    }\n    // Production: prepared INSERT via repository, owner = session user.\n    return ['status' => 302, 'body' => 'Redirect to /articles (flash: Article created)'];\n}\n\n$session = ['user_id' => 1, 'csrf_token' => 'valid-token'];\necho createArticleFlow([], ['title' => 'Hi', 'csrf_token' => 'valid-token'])['status'], ' guest redirected', PHP_EOL;\necho createArticleFlow($session, ['title' => 'Hi', 'csrf_token' => 'forged'])['status'], ' csrf rejected', PHP_EOL;\necho createArticleFlow($session, ['title' => '', 'csrf_token' => 'valid-token'])['status'], ' validation failed', PHP_EOL;\n$ok = createArticleFlow($session, ['title' => 'Modern PHP', 'csrf_token' => 'valid-token']);\necho $ok['status'], ' ', $ok['body'], PHP_EOL;",
          explanation: {
            ar: "مصادقة و`CSRF` وتحقق و`PRG` في تدفق واحد منظم.",
            en: "Authentication, CSRF, validation, and PRG in one organized flow.",
          },
          expectedOutput:
            "302 guest redirected\n419 csrf rejected\n422 validation failed\n302 Redirect to /articles (flash: Article created)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ترتيب طبقات مقصود",
            en: "Tip: intentional layer ordering",
          },
          body: {
            ar: "مصادقة قبل `CSRF` قبل تحقق قبل بيانات؛ رفض مبكر رخيص قبل عمل مكلف أو حساس.",
            en: "Authentication before CSRF before validation before data; cheap early rejection before costly or sensitive work.",
          },
        },
      },
      {
        title: {
          ar: "`API` قراءة منشور بأخطاء موحدة",
          en: "A published-read API with unified errors",
        },
        paragraphs: {
          ar: [
            "نقطة نهاية عامة تعيد منشورًا مرقمًا فقط، ومسودة أو غائب خطأ موحد `404` لا يكشف وجود مسودة. عقد `JSON` ثابت من درس واجهات يخدم عميلًا منفصلًا.",
            "حد معدل وترقيم أقصى يحميان نقطة عامة من إساءة جمع بيانات.",
          ],
          en: [
            "A public endpoint returning published paginated articles only; a draft or absent article is a unified 404 not revealing draft existence. A fixed JSON contract from the API lesson serving a separate client.",
            "Rate limit and pagination cap protect a public endpoint from data-scraping abuse.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\n// Simulated published-only API read with unified error shape.\n$articles = [\n    1 => ['id' => 1, 'title' => 'Modern PHP', 'status' => 'published'],\n    2 => ['id' => 2, 'title' => 'Secret draft', 'status' => 'draft'],\n];\n\nfunction apiShowArticle(array $articles, int $id): array\n{\n    $article = $articles[$id] ?? null;\n    if ($article === null || $article['status'] !== 'published') {\n        return ['status' => 404, 'body' => json_encode(\n            ['error' => ['code' => 'not_found', 'message' => 'Article not found.']],\n            JSON_THROW_ON_ERROR,\n        )];\n    }\n    return ['status' => 200, 'body' => json_encode(['data' => $article], JSON_THROW_ON_ERROR)];\n}\n\nforeach ([1, 2, 99] as $id) {\n    $result = apiShowArticle($articles, $id);\n    echo \"{$result['status']} {$result['body']}\", PHP_EOL;\n}",
          explanation: {
            ar: "منشور يقرأ ومسودة وغائب `404` موحد لا يكشف وجودًا.",
            en: "Published reads; draft and absent share a unified 404 revealing no existence.",
          },
          expectedOutput:
            '200 {"data":{"id":1,"title":"Modern PHP","status":"published"}}\n404 {"error":{"code":"not_found","message":"Article not found."}}\n404 {"error":{"code":"not_found","message":"Article not found."}}',
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: بوابة الوحدة 60%",
            en: "Note: the 60% unit gate",
          },
          body: {
            ar: "اختبار وحدة بدرجة 60% فأعلى وقبول مشروع بمعايير أمنية قبل وحدة إنتاج واختبار ونشر.",
            en: "A unit exam at 60% or above and project acceptance on security criteria before the production, testing, and deployment unit.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: فحص ملكية في متحكم فقط",
          en: "Mistake: ownership check in controller only",
        },
        body: {
          ar: "نسيان موضع واحد يفتح `IDOR`؛ شرط مالك في استعلام مستودع دفاع أعمق.",
          en: "Forgetting one place opens IDOR; an owner condition in repository queries is deeper defense.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: مسودة تكشف وجودها",
          en: "Mistake: a draft revealing its existence",
        },
        body: {
          ar: "`403` لمسودة غيرك يؤكد وجودها؛ `404` موحد يخفي غيابًا ووجودًا معًا.",
          en: "403 for another's draft confirms existence; unified 404 hides absence and existence together.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مزايا قبل إحكام أمان",
          en: "Mistake: features before security tightness",
        },
        body: {
          ar: "صور وتعليقات قبل ملكية و`CSRF` توسع سطح هجوم؛ عمق قبل اتساع.",
          en: "Images and comments before ownership and CSRF widen attack surface; depth before breadth.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حذف بملكية في الاستعلام",
          en: "Exercise: owner-conditioned delete",
        },
        prompt: {
          ar: "اكتب حذف مقال بشرط معرّف ومالك في `WHERE` يعيد نجاحًا فقط إن حذف صف فعلي، واختبر مالكًا وغير مالك.",
          en: "Write an article delete conditioned on id and owner in WHERE returning success only if a row actually deleted; test owner and non-owner.",
        },
        requirements: {
          ar: ["`rowCount` حكم نجاح لا افتراض."],
          en: ["rowCount as success judge, not assumption."],
        },
        hint: {
          ar: "حذف غير مالك يطابق صفر صفوف فيفشل بأمان.",
          en: "A non-owner delete matches zero rows and fails safely.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\n$pdo = new PDO('sqlite::memory:', options: [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);\n$pdo->exec('CREATE TABLE articles (id INTEGER PRIMARY KEY, owner_id INTEGER, title TEXT)');\n$pdo->exec(\"INSERT INTO articles (id, owner_id, title) VALUES (1, 1, 'Mine'), (2, 1, 'Also mine')\");\n\nfunction deleteOwned(PDO $pdo, int $articleId, int $ownerId): bool\n{\n    $stmt = $pdo->prepare('DELETE FROM articles WHERE id = :id AND owner_id = :owner');\n    $stmt->execute(['id' => $articleId, 'owner' => $ownerId]);\n    return $stmt->rowCount() === 1;\n}\n\nvar_export(deleteOwned($pdo, 1, 2));\necho PHP_EOL;\nvar_export(deleteOwned($pdo, 1, 1));\necho PHP_EOL;\necho 'Remaining: ', $pdo->query('SELECT COUNT(*) FROM articles')->fetchColumn(), PHP_EOL;",
          explanation: {
            ar: "ملكية في `WHERE` تجعل حذف غيرك مستحيلًا بنيويًا.",
            en: "Ownership in WHERE makes deleting another's structurally impossible.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قائمة تهديد مراجعة ذاتية",
          en: "Exercise: a self-review threat checklist",
        },
        prompt: {
          ar: "اكتب قائمة مراجعة أمنية لمشروعك: تهديد وفحص يدوي ونتيجة متوقعة لكل بند، واطبعها.",
          en: "Write a security review checklist for your project: threat, manual check, and expected result per item; print it.",
        },
        requirements: {
          ar: ["خمسة بنود على الأقل تشمل ملكية و`CSRF` و`XSS`."],
          en: ["At least five items including ownership, CSRF, and XSS."],
        },
        hint: {
          ar: "فحص قابل تنفيذ يدويًا في دقائق لكل بند.",
          en: "A check manually executable in minutes per item.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\n$checklist = [\n    ['IDOR', 'Second user opens edit URL of first user article', '404/403, no data'],\n    ['CSRF', 'POST create without token', '419 rejected and logged'],\n    ['Stored XSS', 'Script tag in article title', 'Displayed as text'],\n    ['SQL injection', \"Search with ' OR 1=1 --\", 'Literal search, no leak'],\n    ['Session fixation', 'Compare session id before/after login', 'Id changed'],\n];\n\nforeach ($checklist as [$threat, $check, $expected]) {\n    echo \"[ ] {$threat}: {$check} => {$expected}\", PHP_EOL;\n}",
          explanation: {
            ar: "مراجعة تهديد عملية قبل اعتبار المشروع مقبولًا.",
            en: "A practical threat review before considering the project accepted.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مدونة متكاملة تثبت وحدة ويب وبيانات منظومة واحدة.",
      "ملكية في استعلام و`CSRF` و`XSS` وحقن دفاع بعمق.",
      "مصادقة جلسات آمنة ومسودات مخفية بوجودها.",
      "`API` منشور بأخطاء موحدة وترقيم وحد معدل.",
      "بوابة 60% ومعايير أمنية قبل وحدة إنتاج.",
    ],
    takeawaysEn: [
      "A complete blog proving the web-and-data unit as one system.",
      "Ownership in queries, CSRF, XSS, and injection defense in depth.",
      "Secure session authentication and drafts hidden in existence.",
      "Published API with unified errors, pagination, and rate limits.",
      "A 60% gate and security criteria before the production unit.",
    ],
    glossary: [
      {
        term: "CRUD",
        definition: {
          ar: "إنشاء وقراءة وتحديث وحذف عمليات مورد أساسية.",
          en: "Create, read, update, delete: a resource's basic operations.",
        },
      },
      {
        term: "Ownership Check",
        definition: {
          ar: "فحص مالك مورد قبل وصول أو تعديل أو حذف.",
          en: "Checking a resource owner before access, edit, or delete.",
        },
      },
      {
        term: "Draft",
        definition: {
          ar: "مقال غير منشور لا يراه غير صاحبه.",
          en: "An unpublished article only its owner sees.",
        },
      },
      {
        term: "Acceptance Criteria",
        definition: {
          ar: "شروط أمنية ووظيفية قابلة قياس لقبول مشروع.",
          en: "Measurable security and functional conditions for project acceptance.",
        },
      },
      {
        term: "Unit Gate",
        definition: {
          ar: "اختبار وحدة بحد 60% شرط تقدم لوحدة تالية.",
          en: "A unit exam with a 60% threshold required to advance.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// Sanad Academy — PHP course demo: unit 2 project layers.\n$layers = [\n    'Router + middleware (auth, CSRF)',\n    'Thin controllers + domain services',\n    'PDO repositories (prepared, ownership in WHERE)',\n    'Escaped templates + security headers',\n    'JSON API (published only, unified errors)',\n];\n\nforeach ($layers as $i => $layer) {\n    printf(\"%d. %s%s\", $i + 1, $layer, PHP_EOL);\n}\necho 'Unit 2 gate: score >= 60% to advance.', PHP_EOL;",
    quiz: [
      {
        questionAr:
          "مستخدم ثانٍ عدّل مقال غيره بتغيير معرّف في رابط رغم تسجيل دخوله. الثغرة وإصلاحها الأعمق؟",
        questionEn:
          "A second user edited another's article by changing an id in the URL despite being logged in. The vulnerability and deepest fix?",
        optionsAr: [
          "`XSS`؛ هروب عنوان مقال",
          "`IDOR`؛ شرط مالك في استعلام مستودع مع فحص متحكم دفاعًا بعمق",
          "`CSRF`؛ رمز نموذج تعديل فقط",
          "جلسة منتهية؛ تمديد مهلة",
        ],
        optionsEn: [
          "XSS; escaping the article title",
          "IDOR; owner condition in repository queries plus controller check as defense in depth",
          "CSRF; edit-form token only",
          "Expired session; extending timeout",
        ],
        answer: 1,
        explanationAr:
          "مصادقة لا تعني ملكية؛ استعلام مقيد بمالك يغلق الباب بنيويًا.",
        explanationEn:
          "Authentication is not ownership; an owner-conditioned query closes the door structurally.",
      },
      {
        questionAr:
          "مسودة غيرك تعيد `403` وغائب يعيد `404` فاستنتج مهاجم وجود مسودات حساسة. التحسين؟",
        questionEn:
          "Another's draft returns 403 and absent returns 404, so an attacker inferred sensitive drafts exist. The improvement?",
        optionsAr: [
          "`200` فارغة للاثنين",
          "رسالة أوضح عن مسودة",
          "`404` موحد لمسودة غيرك وغائب معًا إخفاءً للوجود",
          "إعادة توجيه دخول",
        ],
        optionsEn: [
          "Empty 200 for both",
          "A clearer draft message",
          "Unified 404 for another's draft and absent together, hiding existence",
          "Login redirect",
        ],
        answer: 2,
        explanationAr: "عدم كشف وجود مورد خاص جزء من حمايته.",
        explanationEn:
          "Not revealing a private resource's existence is part of protecting it.",
      },
      {
        questionAr:
          "نموذج إنشاء مقال بلا رمز `CSRF` نجح من موقع خارجي بكوكيز ضحية. الطبقة المفقودة؟",
        questionEn:
          "An article-creation form without a CSRF token succeeded from an external site with victim cookies. The missing layer?",
        optionsAr: [
          "هروب عنوان مقال",
          "معلمة مهيأة في إدراج",
          "تجديد جلسة بعد إنشاء",
          "رمز `CSRF` متحقق خادميًا في كل `POST` مع `SameSite` طبقة إضافية",
        ],
        optionsEn: [
          "Escaping the article title",
          "A prepared parameter in insert",
          "Session regeneration after creation",
          "Server-verified CSRF token on every POST with SameSite as an extra layer",
        ],
        answer: 3,
        explanationAr: "كوكيز تسافر تلقائيًا؛ رمز سري يثبت قصد نموذج حقيقي.",
        explanationEn:
          "Cookies travel automatically; a secret token proves the real form's intent.",
      },
      {
        questionAr:
          "طالب أكمل مدونة بمزايا كثيرة لكن اختبار وحدة 50% وملكية غير مفحوصة. الحكم؟",
        questionEn:
          "A student completed a feature-rich blog but scored 50% on the unit exam with ownership unchecked. The verdict?",
        optionsAr: [
          "لا تقدم؛ مراجعة وإصلاح أمان وإعادة حتى بوابة 60% ومعايير قبول",
          "تقدم لأن مزايا كثيرة تعوض",
          "تقدم وفحص أمان في إنتاج لاحقًا",
          "خفض بوابة استثناءً لمشروع كبير",
        ],
        optionsEn: [
          "No advance; review, fix security, and retry until the 60% gate and acceptance criteria",
          "Advance because many features compensate",
          "Advance and check security later in production",
          "Lower the gate as a big-project exception",
        ],
        answer: 0,
        explanationAr: "عمق أمان وإتقان قبل اتساع مزايا ووحدة إنتاج.",
        explanationEn:
          "Security depth and mastery before feature breadth and the production unit.",
      },
    ],
  },
];
