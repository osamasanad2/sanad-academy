import type { CourseLesson } from "@/data/course-types";

export const phpUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "php-composer-packages-frameworks",
    titleAr:
      "حزم `Composer` ومعايير `PSR` والأطر: `Laravel` و`Symfony` واختيار مكتبة بوعي",
    titleEn:
      "Composer packages, PSR standards, and frameworks: Laravel, Symfony, and choosing libraries consciously",
    summaryAr:
      "بداية وحدة الإنتاج: نظام حزم `Composer` و`Packagist`، ومعايير `PSR` تجعل مكتبات قابلة تبديل، وتقييم مكتبة قبل اعتمادها — صيانة واختبارات وأمان وترخيص — وخريطة أطر `Laravel` و`Symfony` و`Slim` ومتى تختار كلًا أو تبقى بلا إطار. اعتماد خارجي قرار معماري طويل عمر، لا سطر تثبيت عابر.",
    summaryEn:
      "Start of the production unit: the Composer and Packagist package ecosystem, PSR standards making libraries interchangeable, evaluating a library before adopting it—maintenance, tests, security, license—and a map of Laravel, Symfony, and Slim frameworks and when to choose each or stay framework-free. An external dependency is a long-lived architectural decision, not a passing install line.",
    duration: "85 دقيقة",
    source: "https://www.php.net/manual/en/",
    prerequisitesAr: [
      "اجتياز بوابة الوحدة الثانية ومشروع مدونة.",
      "`Composer` أساسي وتحليل تلقائي `PSR-4`.",
      "واجهات وحقن اعتماديات ووسطاء.",
    ],
    prerequisitesEn: [
      "Passing the unit-two gate and blog project.",
      "Basic Composer and PSR-4 autoloading.",
      "Interfaces, dependency injection, and middleware.",
    ],
    objectivesAr: [
      "استخدام `Composer` حزمًا إنتاجية وتطويرية بقيود إصدار واعية.",
      "فهم معايير `PSR` الأساسية وقابلية تبديل مكتبات بها.",
      "تقييم مكتبة: صيانة واختبارات وثغرات وترخيص وحجم.",
      "مقارنة `Laravel` و`Symfony` و`Slim` وبلا إطار بمعايير منتج.",
      "تدقيق اعتماديات وتحديثها بأمان دون كسر عقد.",
    ],
    objectivesEn: [
      "Use Composer production and dev packages with conscious version constraints.",
      "Understand core PSR standards and library interchangeability through them.",
      "Evaluate a library: maintenance, tests, vulnerabilities, license, size.",
      "Compare Laravel, Symfony, Slim, and no framework by product criteria.",
      "Audit dependencies and update them safely without breaking contracts.",
    ],
    explanationAr: [
      "`Packagist` مستودع حزم `PHP` و`Composer` بوابته: `require` إنتاجي يرافق تطبيقًا، و`require-dev` تطويري كاختبار وتحليل لا يشحن إنتاجًا. قيود إصدار دلالية (`^2.1` متوافق حتى رئيسي تالٍ) وقفل دقيق يجعلان بناء قابل تكرار. كل حزمة اعتماد متعدٍ يجلب اعتمادياته؛ شجرة ضخمة سطح أمان وصيانة، فتثبيت حزمة لقص نص قرار يستحق سؤالًا.",
      "معايير `PSR` عقود مجتمع: `PSR-4` تحميل تلقائي، و`PSR-7` رسائل `HTTP`، و`PSR-11` حاوية، و`PSR-15` وسطاء، و`PSR-3` سجلات، و`PSR-6`/`16` كاش. مكتبة تلتزم معيارًا تستبدل بأخرى ملتزمة دون إعادة كتابة تطبيق؛ برمجة ضد واجهة معيارية حرية مستقبلية. إطار يفرض واجهات خاصة بكل شيء يقفلك؛ معايير مفتوحة تحررك.",
      "تقييم مكتبة قبل اعتماد: آخر إصدار ونشاط صيانة، واختبارات وتغطية، وثغرات معروفة وسرعة إصلاح، وترخيص متوافق منتجك، وحجم واعتماديات متعدية، ووثائق وأمثلة، وعدد مستخدمين إنتاجيين. مكتبة مهجورة بثغرة معروفة دين أمان مؤجل. بديل أصغر أو كتابة ذاتية محدودة قد يتفوقان اعتمادًا ضخمًا لوظيفة صغيرة واضحة.",
      "خريطة أطر: `Laravel` إنتاجية شاملة ونظام بيئي ضخم لمنتجات ويب سريعة، و`Symfony` مكونات معيارية صارمة لمشاريع طويلة معقدة، و`Slim` خفيف لواجهات وخدمات صغيرة، وبلا إطار لمكتبة أو أداة محدودة بفهم كامل. اختيار بمعايير فريق وتوظيف وعمر منتج ومتطلبات، لا شهرة فقط. ما بنيته يدويًا — توجيه ووسطاء وحقن — هو ما تجده جاهزًا، فالإطار تسريع فهم لا بديل عنه.",
    ],
    explanationEn: [
      "Packagist is PHP's package repository and Composer its gateway: production require ships with the app, require-dev like testing and analysis does not ship to production. Semantic version constraints (^2.1 compatible until the next major) and an exact lock make builds reproducible. Every package is a transitive dependency bringing its own; a huge tree is security and maintenance surface, so installing a package to trim a string deserves a question.",
      "PSR standards are community contracts: PSR-4 autoloading, PSR-7 HTTP messages, PSR-11 container, PSR-15 middleware, PSR-3 logging, PSR-6/16 cache. A standards-compliant library swaps with another compliant one without rewriting the app; programming against a standard interface is future freedom. A framework forcing proprietary interfaces everywhere locks you in; open standards free you.",
      "Evaluating a library before adoption: latest release and maintenance activity, tests and coverage, known vulnerabilities and fix speed, license compatible with your product, size and transitive dependencies, documentation and examples, and production user count. An abandoned library with a known vulnerability is deferred security debt. A smaller alternative or limited own code may beat a huge dependency for a small clear function.",
      "Framework map: Laravel comprehensive productivity and a huge ecosystem for fast web products, Symfony strict modular components for long complex projects, Slim lightweight for APIs and small services, and no framework for a library or limited tool with full understanding. Choose by team, hiring, product lifetime, and requirements, not fame alone. What you built manually—routing, middleware, injection—is what you find ready-made, so a framework accelerates understanding, never replaces it.",
    ],
    sections: [
      {
        title: {
          ar: "قيود إصدار وشجرة اعتماديات",
          en: "Version constraints and the dependency tree",
        },
        paragraphs: {
          ar: [
            "قراءة قيود دلالية وفرق إنتاجي عن تطويري، وشجرة اعتماديات تكشف كلفة خفية لكل حزمة. تحديث رئيسي كاسر يقرأ سجل تغيير ويختبر، لا يمرر أعمى.",
            "`composer audit` يفحص ثغرات معروفة في قفل حالي؛ تشغيله في `CI` يمنع شحن ثغرة معلنة.",
          ],
          en: [
            "Reading semantic constraints and production versus dev difference, and a dependency tree revealing each package's hidden cost. A breaking major update reads its changelog and tests, never passes blindly.",
            "composer audit checks known vulnerabilities in the current lock; running it in CI prevents shipping a disclosed vulnerability.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n    "require": {\n        "php": "^8.3",\n        "psr/log": "^3.0",\n        "guzzlehttp/guzzle": "^7.8"\n    },\n    "require-dev": {\n        "phpunit/phpunit": "^11.0",\n        "phpstan/phpstan": "^1.12"\n    },\n    "scripts": {\n        "test": "phpunit",\n        "analyse": "phpstan analyse src tests",\n        "audit": "composer audit"\n    }\n}',
          explanation: {
            ar: "إنتاجي يشحن وتطويري يبقى، وقيود متوافقة وأوامر فحص موحدة.",
            en: "Production ships, dev stays; compatible constraints and unified check commands.",
          },
          expectedOutput:
            "composer install --no-dev  -> production vendor only\ncomposer audit              -> known-vulnerability report",
        },
        table: {
          title: {
            ar: "قرار: أي إطار أو لا إطار؟",
            en: "Decision: which framework or none?",
          },
          headers: {
            ar: ["المنتج", "الاختيار", "السبب"],
            en: ["Product", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "منتج ويب سريع بمزايا شاملة",
                "`Laravel`",
                "إنتاجية ونظام بيئي وتوظيف",
              ],
              cellsEn: [
                "Fast web product with comprehensive features",
                "Laravel",
                "Productivity, ecosystem, hiring",
              ],
            },
            {
              cellsAr: [
                "مشروع طويل معقد صارم",
                "`Symfony`",
                "مكونات معيارية ومرونة معمارية",
              ],
              cellsEn: [
                "Long complex strict project",
                "Symfony",
                "Modular components, architectural flexibility",
              ],
            },
            {
              cellsAr: [
                "`API` أو خدمة صغيرة خفيفة",
                "`Slim`",
                "خفة ومعايير `PSR` بلا ثقل",
              ],
              cellsEn: [
                "Lightweight API or small service",
                "Slim",
                "Lightness and PSR standards without weight",
              ],
            },
            {
              cellsAr: [
                "مكتبة أو أداة محدودة",
                "بلا إطار",
                "فهم كامل واعتماديات أقل",
              ],
              cellsEn: [
                "Library or limited tool",
                "No framework",
                "Full understanding, fewer dependencies",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حزمة لكل صغيرة دين متراكم",
            en: "Warning: a package for every trifle is accumulating debt",
          },
          body: {
            ar: "كل اعتماد سطح أمان وتحديث وكسر محتمل؛ وظيفة صغيرة واضحة قد تستحق كودًا ذاتيًا مختبرًا.",
            en: "Every dependency is security, update, and breakage surface; a small clear function may deserve tested own code.",
          },
        },
      },
      {
        title: {
          ar: "واجهة معيارية قابلة تبديل",
          en: "A standard interface, swappable",
        },
        paragraphs: {
          ar: [
            "سجل بواجهة `PSR-3` الشكل: تطبيق يعتمد عقدًا، ومنفذ ملف اليوم وخدمة سحابية غدًا بلا تغيير منطق. هذا جوهر قابلية تبديل معايير.",
            "مستويات سجل من `debug` إلى `emergency` وسياق منظم بلا أسرار يجعل تشخيص إنتاج ممكنًا.",
          ],
          en: [
            "A logger with PSR-3-shaped interface: the app depends on a contract, a file implementation today and a cloud service tomorrow with no logic change. This is the essence of standards interchangeability.",
            "Log levels from debug to emergency and structured context without secrets make production diagnosis possible.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\n// PSR-3-shaped logger contract (production: use psr/log package).\ninterface Logger\n{\n    public function info(string $message, array $context = []): void;\n    public function error(string $message, array $context = []): void;\n}\n\nfinal class ArrayLogger implements Logger\n{\n    /** @var array<string> */\n    public array $records = [];\n\n    public function info(string $message, array $context = []): void\n    {\n        $this->records[] = 'INFO ' . $message;\n    }\n\n    public function error(string $message, array $context = []): void\n    {\n        $this->records[] = 'ERROR ' . $message;\n    }\n}\n\nfunction checkout(Logger $logger, int $orderId): void\n{\n    $logger->info('Order placed', ['order_id' => $orderId]);\n}\n\n$logger = new ArrayLogger();\ncheckout($logger, 7);\necho implode(PHP_EOL, $logger->records), PHP_EOL;",
          explanation: {
            ar: "عقد سجل معياري الشكل يبدل منفذه بلا لمس منطق.",
            en: "A standard-shaped log contract swapping implementation without touching logic.",
          },
          expectedOutput: "INFO Order placed",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: برمج ضد معيار لا منتج",
            en: "Tip: program against a standard, not a product",
          },
          body: {
            ar: "واجهة `PSR` تحفظ حرية تبديل مكتبة وإطار؛ واجهة خاصة بكل شيء قفل مستقبلي.",
            en: "A PSR interface preserves freedom to swap library and framework; proprietary interfaces everywhere are a future lock.",
          },
        },
      },
      {
        title: {
          ar: "تقييم مكتبة قبل اعتماد",
          en: "Evaluating a library before adoption",
        },
        paragraphs: {
          ar: [
            "بطاقة تقييم بمعايير مرجحة: صيانة واختبارات وأمان وترخيص وحجم ووثائق. قرار موثق يراجع عند تحديث رئيسي أو ظهور ثغرة، لا انطباع نجمة واحدة.",
            "تجربة معزولة فرعًا صغيرًا قبل دمج واسع تكشف كلفة حقيقية وواجهة فعلية.",
          ],
          en: [
            "An evaluation card with weighted criteria: maintenance, tests, security, license, size, documentation. A documented decision revisited at major updates or vulnerability disclosure, not a one-star impression.",
            "An isolated small-branch trial before wide integration reveals real cost and actual interface.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\n/** @return array{score: int, verdict: string} */\nfunction evaluateLibrary(array $facts): array\n{\n    $score = 0;\n    $score += ($facts['maintained'] ?? false) ? 25 : 0;\n    $score += ($facts['tested'] ?? false) ? 25 : 0;\n    $score += ($facts['noKnownVulns'] ?? false) ? 25 : 0;\n    $score += ($facts['licenseOk'] ?? false) ? 15 : 0;\n    $score += ($facts['documented'] ?? false) ? 10 : 0;\n    return ['score' => $score, 'verdict' => $score >= 80 ? 'adopt' : ($score >= 50 ? 'trial carefully' : 'reject')];\n}\n\n$healthy = evaluateLibrary([\n    'maintained' => true, 'tested' => true, 'noKnownVulns' => true,\n    'licenseOk' => true, 'documented' => true,\n]);\necho \"Healthy library: {$healthy['score']} ({$healthy['verdict']})\", PHP_EOL;\n\n$abandoned = evaluateLibrary(['licenseOk' => true]);\necho \"Abandoned library: {$abandoned['score']} ({$abandoned['verdict']})\", PHP_EOL;",
          explanation: {
            ar: "تقييم مرجح موثق يحول اعتماد مكتبة قرارًا معماريًا واعيًا.",
            en: "Weighted documented evaluation turns library adoption into a conscious architectural decision.",
          },
          expectedOutput:
            "Healthy library: 100 (adopt)\nAbandoned library: 15 (reject)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: اعتماد قرار طويل عمر",
            en: "Note: a dependency is a long-lived decision",
          },
          body: {
            ar: "ستعيش مع مكتبة سنوات تحديثًا وثغرات وكسرًا؛ قيّم كشريك لا كأداة عابرة.",
            en: "You will live with a library for years of updates, vulnerabilities, and breakage; evaluate it as a partner, not a passing tool.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تثبيت بلا تقييم",
          en: "Mistake: installing without evaluation",
        },
        body: {
          ar: "مكتبة مهجورة بثغرة دين أمان؛ صيانة واختبارات وترخيص قبل اعتماد.",
          en: "An abandoned vulnerable library is security debt; maintenance, tests, and license before adoption.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حزم تطوير في إنتاج",
          en: "Mistake: dev packages in production",
        },
        body: {
          ar: "أدوات اختبار وتحليل سطح هجوم زائد؛ `install --no-dev` نشرًا.",
          en: "Test and analysis tools are extra attack surface; install --no-dev when deploying.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إطار بشهرة لا بمعايير",
          en: "Mistake: a framework by fame, not criteria",
        },
        body: {
          ar: "فريق وعمر منتج ومتطلبات تحكم اختيارًا؛ شهرة وحدها قفل مستقبلي.",
          en: "Team, product lifetime, and requirements govern choice; fame alone is a future lock.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بطاقة تقييم مكتبتين",
          en: "Exercise: evaluating two libraries",
        },
        prompt: {
          ar: "قيّم مكتبتين افتراضيتين بمعايير الدرس واطبع حكمًا مبررًا لكل، مع قرار نهائي موثق تعليقًا.",
          en: "Evaluate two hypothetical libraries by the lesson's criteria, print a justified verdict for each, with a documented final decision as a comment.",
        },
        requirements: {
          ar: ["أوزان صيانة واختبار وأمان وترخيص وتوثيق."],
          en: [
            "Weights for maintenance, tests, security, license, documentation.",
          ],
        },
        hint: {
          ar: "أعد استخدام دالة تقييم القسم الثالث بوقائع مختلفة.",
          en: "Reuse the third section's evaluation function with different facts.",
        },
        solution: {
          language: "php",
          code: '<?php\ndeclare(strict_types=1);\n\n// Decision: adopt Library A; B is abandoned with a known vulnerability.\nfunction scoreLibrary(bool $maintained, bool $tested, bool $safe, bool $license, bool $docs): int\n{\n    return ($maintained ? 25 : 0) + ($tested ? 25 : 0) + ($safe ? 25 : 0)\n        + ($license ? 15 : 0) + ($docs ? 10 : 0);\n}\n\n$a = scoreLibrary(true, true, true, true, true);\n$b = scoreLibrary(false, false, false, true, false);\necho "Library A: {$a} adopt", PHP_EOL;\necho "Library B: {$b} reject", PHP_EOL;',
          explanation: {
            ar: "قرار موثق بمعايير لا انطباع شهرة.",
            en: "A criteria-documented decision, not a fame impression.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تبديل منفذ سجل",
          en: "Exercise: swapping a logger implementation",
        },
        prompt: {
          ar: "نفّذ منفذ سجل ثانيًا يطبع بمستوى ووقت، ومرره لدالة نفسها دون تغييرها إثباتًا لقابلية تبديل.",
          en: "Implement a second logger printing level and time, pass it to the same function unchanged, proving interchangeability.",
        },
        requirements: {
          ar: ["واجهة واحدة ومنفذان."],
          en: ["One interface, two implementations."],
        },
        hint: {
          ar: "الدالة تعتمد واجهة لا كلاسًا ملموسًا.",
          en: "The function depends on an interface, not a concrete class.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\ninterface SimpleLogger\n{\n    public function log(string $level, string $message): void;\n}\n\nfinal class ConsoleLogger implements SimpleLogger\n{\n    public function log(string $level, string $message): void\n    {\n        printf(\"[%s] %s%s\", strtoupper($level), $message, PHP_EOL);\n    }\n}\n\nfinal class NullLogger implements SimpleLogger\n{\n    public function log(string $level, string $message): void\n    {\n        // Intentionally silent for tests.\n    }\n}\n\nfunction placeOrder(SimpleLogger $logger): void\n{\n    $logger->log('info', 'Order placed');\n}\n\nplaceOrder(new ConsoleLogger());\nplaceOrder(new NullLogger());\necho 'Same function, swapped logger.', PHP_EOL;",
          explanation: {
            ar: "عقد واحد ومنفذان يثبتان حرية تبديل معيارية.",
            en: "One contract and two implementations prove standards interchangeability.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حزم إنتاج وتطوير منفصلة وقيود دلالية وقفل دقيق.",
      "معايير `PSR` قابلية تبديل وحرية مستقبلية.",
      "مكتبة تقيم صيانة واختبارًا وأمانًا وترخيصًا قبل اعتماد.",
      "إطار بمعايير منتج وفريق لا شهرة فقط.",
      "تدقيق ثغرات وتحديث واعٍ جزء أمان دائم.",
    ],
    takeawaysEn: [
      "Separate production and dev packages, semantic constraints, exact lock.",
      "PSR standards mean interchangeability and future freedom.",
      "A library is evaluated on maintenance, tests, security, license before adoption.",
      "A framework by product and team criteria, not fame alone.",
      "Vulnerability auditing and conscious updates are permanent security.",
    ],
    glossary: [
      {
        term: "Packagist",
        definition: {
          ar: "مستودع حزم `PHP` الرئيسي الذي يقرأه `Composer`.",
          en: "PHP's main package repository that Composer reads.",
        },
      },
      {
        term: "PSR",
        definition: {
          ar: "معايير واجهات مجتمع تجعل مكتبات قابلة تبديل.",
          en: "Community interface standards making libraries interchangeable.",
        },
      },
      {
        term: "Transitive Dependency",
        definition: {
          ar: "اعتماد تجلبه حزمة معها فيوسع شجرة وسطح أمان.",
          en: "A dependency a package brings along, widening tree and security surface.",
        },
      },
      {
        term: "Semantic Versioning",
        definition: {
          ar: "ترقيم إصدار رئيسي كاسر وفرعي متوافق وتصحيحي.",
          en: "Version numbering: major breaking, minor compatible, patch fixes.",
        },
      },
      {
        term: "composer audit",
        definition: {
          ar: "فحص ثغرات معروفة في اعتماديات مقفلة حالية.",
          en: "Checking known vulnerabilities in currently locked dependencies.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// Sanad Academy — PHP course demo: framework map by product need.\n$choices = [\n    'Fast comprehensive web product' => 'Laravel',\n    'Long complex strict project' => 'Symfony',\n    'Lightweight API service' => 'Slim',\n    'Small library or tool' => 'No framework',\n];\n\nforeach ($choices as $need => $choice) {\n    printf(\"%-34s -> %s%s\", $need, $choice, PHP_EOL);\n}",
    quiz: [
      {
        questionAr:
          "مكتبة شعبية لم تُحدّث منذ سنوات وفيها ثغرة معروفة وترخيص غامض. حكم اعتمادها؟",
        questionEn:
          "A popular library unupdated for years with a known vulnerability and unclear license. The adoption verdict?",
        optionsAr: [
          "اعتماد لأن شعبيتها تحمي",
          "اعتماد ونسخ كودها داخليًا بلا ترخيص",
          "رفض؛ صيانة وأمان وترخيص شروط قبل شهرة",
          "اعتماد في إنتاج فقط لا تطوير",
        ],
        optionsEn: [
          "Adopt because popularity protects",
          "Adopt and copy its code internally without license",
          "Reject; maintenance, security, and license precede fame",
          "Adopt in production only, not development",
        ],
        answer: 2,
        explanationAr: "اعتماد طويل عمر يقيم شريكًا لا نجمة عابرة.",
        explanationEn:
          "A long-lived dependency is evaluated as a partner, not a passing star.",
      },
      {
        questionAr:
          "نشر إنتاج ثبت حزم تطوير اختبار وتحليل مع تطبيق. الخطر والإصلاح؟",
        questionEn:
          "A production deploy installed dev test and analysis packages with the app. The risk and fix?",
        optionsAr: [
          "لا خطر ما دام كود يعمل",
          "حذف `composer.lock`",
          "تثبيت كل شيء مرتين",
          "سطح هجوم وحجم زائدان؛ `composer install --no-dev` نشرًا",
        ],
        optionsEn: [
          "No risk while code works",
          "Deleting composer.lock",
          "Installing everything twice",
          "Extra attack surface and size; composer install --no-dev when deploying",
        ],
        answer: 3,
        explanationAr: "ما لا يحتاجه إنتاج لا يشحن إليه أبدًا.",
        explanationEn: "What production does not need never ships to it.",
      },
      {
        questionAr:
          "تطبيق يعتمد واجهة سجل `PSR-3` ويريد تبديل مكتبة سجلات. كلفة متوقعة؟",
        questionEn:
          "An app depends on the PSR-3 log interface and wants to swap logging libraries. Expected cost?",
        optionsAr: [
          "منخفضة؛ منفذ ملتزم معيارًا يحل محل آخر بلا تغيير منطق",
          "إعادة كتابة كل استدعاء سجل",
          "تغيير قاعدة بيانات",
          "مستحيلة بلا إطار جديد",
        ],
        optionsEn: [
          "Low; a standards-compliant implementation replaces another with no logic change",
          "Rewriting every log call",
          "Changing the database",
          "Impossible without a new framework",
        ],
        answer: 0,
        explanationAr: "برمجة ضد معيار تشتري حرية تبديل مستقبلية.",
        explanationEn:
          "Programming against a standard buys future swapping freedom.",
      },
      {
        questionAr:
          "خدمة `API` صغيرة بفريق يعرف `PSR` اختارت إطارًا شاملًا ضخمًا بشهرته فتباطأت. درس اختيار؟",
        questionEn:
          "A small API service with a PSR-knowing team chose a huge comprehensive framework by fame and slowed. The selection lesson?",
        optionsAr: [
          "إطار أكبر دائمًا أسرع تطويرًا",
          "اختيار بمعايير منتج وفريق؛ خفيف مثل `Slim` أنسب حجمًا",
          "بلا إطار ممنوع دائمًا",
          "شهرة معيار كافٍ وحده",
        ],
        optionsEn: [
          "Bigger framework always develops faster",
          "Choose by product and team criteria; a lightweight option like Slim fits size better",
          "No framework is always forbidden",
          "Fame alone is a sufficient criterion",
        ],
        answer: 1,
        explanationAr: "ملاءمة حجم ومتطلبات تتفوق شهرة في قرار معماري.",
        explanationEn:
          "Fit of size and requirements beats fame in an architectural decision.",
      },
    ],
  },
  {
    slug: "php-phpunit-testing",
    titleAr: "الاختبار بـ`PHPUnit`: وحدات وتكامل وبدائل وهمية وتغطية ذات معنى",
    titleEn:
      "Testing with PHPUnit: unit, integration, fakes, and meaningful coverage",
    summaryAr:
      "شبكة أمان تغيير: اختبارات وحدة سريعة لمنطق مجال، وتكامل لقاعدة و`HTTP`، وبدائل وهمية ومحاكاة عند حدود خارجية فقط، وبنية ترتيب-فعل-تأكيد، وبيانات اختبار معزولة، وتغطية تقاس جودة تأكيدات لا نسبة عمياء. اختبار يكتب مع كود أو قبله في منطق حرج، ويفشل لسبب واضح ويصلح في `CI` قبل دمج.",
    summaryEn:
      "A change safety net: fast unit tests for domain logic, integration tests for database and HTTP, fakes and mocks only at external boundaries, arrange-act-assert structure, isolated test data, and coverage measured by assertion quality, not a blind percentage. Tests written with or before code in critical logic, failing for a clear reason and gating CI before merge.",
    duration: "85 دقيقة",
    source: "https://www.php.net/manual/en/",
    prerequisitesAr: [
      "مشروع مدونة وخدمات مجال وحقن واجهات.",
      "`Composer` تطويري وبنية `tests/`.",
      "استثناءات وملكية وقواعد عمل واضحة.",
    ],
    prerequisitesEn: [
      "Blog project, domain services, and interface injection.",
      "Dev Composer and a tests/ layout.",
      "Exceptions, ownership, and clear business rules.",
    ],
    objectivesAr: [
      "كتابة اختبارات وحدة بترتيب وفعل وتأكيد واسم وصفي.",
      "اختبار حالات حدود واستثناءات وملكية لا نجاح فقط.",
      "استخدام بدائل وهمية عند حدود خارجية دون محاكاة كل شيء.",
      "اختبارات تكامل قاعدة بيانات معزولة قابلة إعادة تشغيل.",
      "قراءة تغطية بوعي ودمج اختبارات في `CI` بوابة دمج.",
    ],
    objectivesEn: [
      "Write unit tests with arrange-act-assert and descriptive names.",
      "Test boundary cases, exceptions, and ownership, not only success.",
      "Use fakes at external boundaries without mocking everything.",
      "Isolated database integration tests, repeatable on every run.",
      "Read coverage consciously and gate merges with tests in CI.",
    ],
    explanationAr: [
      "اختبار وحدة يفحص وحدة منطق معزولة بسرعة أجزاء ثانية: خدمة مجال بمدخلات معلومة ونتيجة متوقعة، بلا قاعدة أو شبكة أو وقت حقيقي. بنية ترتيب-فعل-تأكيد (`Arrange-Act-Assert`) واسم يصف سلوكًا (`testOwnerCannotDeleteOthersArticle`) تجعلان فشلًا رسالة تشخيص لا لغزًا. اختبر سلوكًا عامًا لا تفاصيل تنفيذ، حتى لا يكسر إعادة هيكلة داخلية اختبارات صحيحة.",
      "حالات حدود حيث تعيش أخطاء: صفر وسالب وحد أقصى وفارغ ومكرر وملكية غير مالك واستثناء متوقع. اختبار نجاح وحيد شهادة زور؛ قيمة اختبار في فشل يمنعه. موفرات بيانات (`Data Providers`) تشغل قاعدة واحدة على حالات كثيرة بلا نسخ، وتأكيد استثناء بنوع ورسالة يثبت عقد خطأ لا مجرد انهيار.",
      "بدائل اختبار عند حدود خارجية: وهمي (`Fake`) منفذ عامل مبسط يسجل ويعيد، ومحاكاة (`Mock`) تتحقق تفاعلًا متوقعًا، وجذع (`Stub`) يعيد قيمة معدة. حقن واجهات من دروس سابقة يجعلها تافهة. محاكاة كل متعاون داخلي اختبار هش يثبت تنفيذًا لا سلوكًا؛ احاكِ حدود شبكة ودفع وبريد ووقت، واختبر منطقك الحقيقي كاملًا.",
      "تكامل يفحص طبقات معًا: مستودع على قاعدة اختبار معزولة تعاد تهيئتها، وطلب `HTTP` عبر تطبيق بلا خادم حقيقي حيث يدعم إطار. هرم اختبار: وحدات كثيرة سريعة، وتكامل أقل، وشامل قليل بطيء. تغطية نسبة أسطر منفذة لا جودة تأكيد؛ 100% بلا تأكيدات ذات معنى وهم، و80% مركزة على منطق حرج وأمان أقوى. `CI` يشغل كل شيء عند كل دفع وبوابة دمج لا تتجاوز.",
    ],
    explanationEn: [
      "A unit test checks an isolated logic unit in fractions of a second: a domain service with known inputs and expected result, no database, network, or real time. Arrange-Act-Assert structure and a behavior-describing name (testOwnerCannotDeleteOthersArticle) make failure a diagnostic message, not a riddle. Test public behavior, not implementation details, so internal refactoring does not break correct tests.",
      "Boundary cases are where bugs live: zero, negative, maximum, empty, duplicate, non-owner ownership, expected exception. A single success test is false testimony; a test's value is the failure it prevents. Data providers run one rule over many cases without copying, and asserting an exception by type and message proves an error contract, not mere crashing.",
      "Test doubles at external boundaries: a fake is a simplified working implementation recording and returning, a mock verifies expected interaction, a stub returns a prepared value. Interface injection from earlier lessons makes them trivial. Mocking every internal collaborator is a brittle test proving implementation, not behavior; mock network, payment, mail, and time boundaries, and test your real logic fully.",
      "Integration tests check layers together: a repository on an isolated test database reset per run, an HTTP request through the app without a real server where a framework supports it. A test pyramid: many fast units, fewer integration, few slow end-to-end. Coverage is executed-line percentage, not assertion quality; 100% without meaningful assertions is illusion, and 80% focused on critical logic and security is stronger. CI runs everything on every push as a merge gate never bypassed.",
    ],
    sections: [
      {
        title: {
          ar: "اختبار وحدة بحدود واستثناء",
          en: "A unit test with boundaries and exception",
        },
        paragraphs: {
          ar: [
            "اختبار خدمة خصم بحالات عادية وحدود واستثناء، ببنية ترتيب وفعل وتأكيد وأسماء وصفية. في مشروع حقيقي يعيش في `tests/` ويشغله `PHPUnit`؛ هنا منطق تأكيد مصغر يوضح شكلًا.",
            "موفر بيانات يشغل قاعدة خصم على نسب وحدود كثيرة بلا تكرار جسم اختبار.",
          ],
          en: [
            "Testing a discount service with normal, boundary, and exception cases, in arrange-act-assert with descriptive names. In a real project it lives in tests/ run by PHPUnit; here miniature assertion logic shows the shape.",
            "A data provider runs the discount rule over many rates and boundaries without repeating the test body.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\nfunction discountedCents(int $cents, int $percent): int\n{\n    if ($cents < 0 || $percent < 0 || $percent > 100) {\n        throw new InvalidArgumentException('Invalid discount input.');\n    }\n    return $cents - intdiv($cents * $percent, 100);\n}\n\n// Miniature assertions (production: PHPUnit TestCase with assertSame).\n$cases = [\n    // [cents, percent, expected]\n    [10000, 0, 10000],\n    [10000, 10, 9000],\n    [10000, 100, 0],\n    [999, 50, 500],\n];\n\nforeach ($cases as [$cents, $percent, $expected]) {\n    $actual = discountedCents($cents, $percent);\n    printf(\"[%s] %d at %d%% = %d%s\", $actual === $expected ? 'PASS' : 'FAIL', $cents, $percent, $actual, PHP_EOL);\n}\n\ntry {\n    discountedCents(1000, 101);\n    echo \"[FAIL] exception expected\", PHP_EOL;\n} catch (InvalidArgumentException) {\n    echo \"[PASS] invalid percent throws\", PHP_EOL;\n}",
          explanation: {
            ar: "حدود صفر وكامل وتقريب واستثناء: اختبار يمنع فشلًا حقيقيًا.",
            en: "Zero, full, rounding, and exception boundaries: a test preventing real failure.",
          },
          expectedOutput:
            "[PASS] 10000 at 0% = 10000\n[PASS] 10000 at 10% = 9000\n[PASS] 10000 at 100% = 0\n[PASS] 999 at 50% = 500\n[PASS] invalid percent throws",
        },
        table: {
          title: {
            ar: "قرار: أي مستوى اختبار؟",
            en: "Decision: which test level?",
          },
          headers: {
            ar: ["الهدف", "المستوى", "السرعة والعدد"],
            en: ["Goal", "Level", "Speed and count"],
          },
          rows: [
            {
              cellsAr: ["قاعدة مجال وحساب", "وحدة", "أجزاء ثانية وكثيرة"],
              cellsEn: [
                "Domain rule and calculation",
                "Unit",
                "Fractions of a second, many",
              ],
            },
            {
              cellsAr: ["مستودع وقاعدة وملكية", "تكامل", "ثوانٍ وأقل عددًا"],
              cellsEn: [
                "Repository, database, ownership",
                "Integration",
                "Seconds, fewer",
              ],
            },
            {
              cellsAr: [
                "رحلة مستخدم كاملة",
                "شامل `E2E`",
                "بطيء وقليل حرج فقط",
              ],
              cellsEn: [
                "Complete user journey",
                "End-to-end",
                "Slow, few critical only",
              ],
            },
            {
              cellsAr: [
                "حد خارجي دفع وبريد",
                "وهمي في وحدة وتكامل",
                "لا شبكة حقيقية في `CI`",
              ],
              cellsEn: [
                "External payment/mail boundary",
                "Fake in unit/integration",
                "No real network in CI",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تغطية بلا تأكيدات وهم",
            en: "Warning: coverage without assertions is illusion",
          },
          body: {
            ar: "تنفيذ أسطر دون تأكيد نتيجة يرفع نسبة ولا يمنع خطأ؛ جودة تأكيد وحدود أهم من رقم تغطية.",
            en: "Executing lines without asserting results raises a percentage and prevents no bug; assertion and boundary quality beat a coverage number.",
          },
        },
      },
      {
        title: {
          ar: "وهمي عند حد خارجي",
          en: "A fake at an external boundary",
        },
        paragraphs: {
          ar: [
            "خدمة إشعار تعتمد واجهة بريد؛ اختبار يحقن وهميًا مسجلًا فيتحقق إرسالًا بلا شبكة ولا بريد حقيقي. منطق خدمة حقيقي كامل، وحد خارجي وحده مستبدل.",
            "محاكاة تتحقق تفاعلًا عند عقد خارجي مهم، ووهمي عامل أبسط وأقوى غالبًا من محاكاة هشة.",
          ],
          en: [
            "A notification service depending on a mail interface; a test injects a recording fake verifying sending with no network or real mail. Real service logic in full, only the external boundary substituted.",
            "A mock verifies interaction at an important external contract; a working fake is usually simpler and stronger than a brittle mock.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\ninterface Mailer\n{\n    public function send(string $to, string $subject): void;\n}\n\nfinal class FakeMailer implements Mailer\n{\n    /** @var array<string> */\n    public array $sent = [];\n\n    public function send(string $to, string $subject): void\n    {\n        $this->sent[] = \"{$to}|{$subject}\";\n    }\n}\n\nfinal class Notifier\n{\n    public function __construct(private readonly Mailer $mailer) {}\n\n    public function articlePublished(string $authorEmail, string $title): void\n    {\n        $this->mailer->send($authorEmail, \"Published: {$title}\");\n    }\n}\n\n// Test: arrange fake, act, assert recorded interaction.\n$mailer = new FakeMailer();\n(new Notifier($mailer))->articlePublished('sara@example.com', 'Modern PHP');\n\n$expected = ['sara@example.com|Published: Modern PHP'];\nprintf(\"[%s] mail recorded exactly once%s\", $mailer->sent === $expected ? 'PASS' : 'FAIL', PHP_EOL);",
          explanation: {
            ar: "حد خارجي وهمي ومنطق حقيقي: اختبار سريع حتمي.",
            en: "External boundary faked, real logic: a fast deterministic test.",
          },
          expectedOutput: "[PASS] mail recorded exactly once",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: احاكِ حدودًا لا منطقك",
            en: "Tip: mock boundaries, not your logic",
          },
          body: {
            ar: "محاكاة كل متعاون داخلي تثبت تنفيذًا هشًا؛ حدود شبكة ودفع ووقت تستبدل، ومنطق مجال يختبر حقيقيًا.",
            en: "Mocking every internal collaborator proves brittle implementation; network, payment, and time boundaries are substituted, domain logic tested for real.",
          },
        },
      },
      {
        title: {
          ar: "تكامل مستودع معزول قابل إعادة",
          en: "Isolated repeatable repository integration",
        },
        paragraphs: {
          ar: [
            "اختبار تكامل على قاعدة ذاكرية جديدة كل تشغيل يتحقق ملكية حذف فعليًا في `SQL`، لا بمحاكاة مستودع. عزل بيانات يجعل ترتيب اختبارات غير مهم وإعادة تشغيل حتمية.",
            "قاعدة اختبار منفصلة إنتاجيًا أبدًا، وتهيئة مخطط وبذور صغيرة لكل اختبار أو مجموعة.",
          ],
          en: [
            "An integration test on a fresh in-memory database each run verifying delete ownership actually in SQL, not by mocking the repository. Data isolation makes test order irrelevant and reruns deterministic.",
            "A separate test database, never production, with schema setup and small seeds per test or group.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\n// Integration test: real SQL, isolated in-memory database.\n$pdo = new PDO('sqlite::memory:', options: [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);\n$pdo->exec('CREATE TABLE articles (id INTEGER PRIMARY KEY, owner_id INTEGER, title TEXT)');\n$pdo->exec(\"INSERT INTO articles (id, owner_id, title) VALUES (1, 1, 'Mine')\");\n\nfunction deleteOwned(PDO $pdo, int $id, int $owner): bool\n{\n    $stmt = $pdo->prepare('DELETE FROM articles WHERE id = :id AND owner_id = :owner');\n    $stmt->execute(['id' => $id, 'owner' => $owner]);\n    return $stmt->rowCount() === 1;\n}\n\nprintf(\"[%s] non-owner cannot delete%s\", deleteOwned($pdo, 1, 2) === false ? 'PASS' : 'FAIL', PHP_EOL);\nprintf(\"[%s] owner can delete%s\", deleteOwned($pdo, 1, 1) === true ? 'PASS' : 'FAIL', PHP_EOL);\nprintf(\"[%s] second delete is no-op%s\", deleteOwned($pdo, 1, 1) === false ? 'PASS' : 'FAIL', PHP_EOL);",
          explanation: {
            ar: "`SQL` حقيقي معزول يثبت ملكية لا تحاكيها وحدة.",
            en: "Real isolated SQL proving ownership a unit cannot simulate.",
          },
          expectedOutput:
            "[PASS] non-owner cannot delete\n[PASS] owner can delete\n[PASS] second delete is no-op",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: هرم اختبار متوازن",
            en: "Note: a balanced test pyramid",
          },
          body: {
            ar: "وحدات كثيرة سريعة وتكامل أقل وشامل قليل حرج؛ مقلوب الهرم بطيء هش مكلف صيانة.",
            en: "Many fast units, fewer integration, few critical end-to-end; an inverted pyramid is slow, brittle, and costly to maintain.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختبار نجاح فقط",
          en: "Mistake: success-only tests",
        },
        body: {
          ar: "حدود واستثناءات وملكية حيث أخطاء؛ نجاح وحيد شهادة زور.",
          en: "Boundaries, exceptions, and ownership are where bugs live; lone success is false testimony.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: محاكاة كل شيء",
          en: "Mistake: mocking everything",
        },
        body: {
          ar: "اختبار يثبت تنفيذًا هشًا لا سلوكًا؛ حدود خارجية تستبدل ومنطق حقيقي يختبر.",
          en: "A test proving brittle implementation, not behavior; external boundaries substituted, real logic tested.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختبارات تعتمد ترتيبًا وبيانات مشتركة",
          en: "Mistake: tests depending on order and shared data",
        },
        body: {
          ar: "فشل عشوائي يقتل ثقة مجموعة؛ عزل وتهيئة مستقلة لكل اختبار.",
          en: "Random failure kills suite trust; isolation and independent setup per test.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختبار ملكية وحدود",
          en: "Exercise: ownership and boundary tests",
        },
        prompt: {
          ar: "اكتب تأكيدات مصغرة لدالة `canEdit(ownerId, userId, isAdmin)` تغطي مالكًا وغير مالك ومديرًا، واطبع ناجحًا أو فاشلًا لكل.",
          en: "Write miniature assertions for canEdit(ownerId, userId, isAdmin) covering owner, non-owner, and admin; print pass or fail each.",
        },
        requirements: {
          ar: ["ثلاث حالات على الأقل باسم وصفي."],
          en: ["At least three cases with descriptive labels."],
        },
        hint: {
          ar: "قاعدة: مالك أو مدير فقط يعدل.",
          en: "Rule: only owner or admin may edit.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\nfunction canEdit(int $ownerId, int $userId, bool $isAdmin): bool\n{\n    return $ownerId === $userId || $isAdmin;\n}\n\n$cases = [\n    ['owner can edit', canEdit(1, 1, false), true],\n    ['non-owner cannot edit', canEdit(1, 2, false), false],\n    ['admin can edit others', canEdit(1, 2, true), true],\n];\n\nforeach ($cases as [$label, $actual, $expected]) {\n    printf(\"[%s] %s%s\", $actual === $expected ? 'PASS' : 'FAIL', $label, PHP_EOL);\n}",
          explanation: {
            ar: "سلوك ملكية مثبت بحالات لا بانطباع كود.",
            en: "Ownership behavior proven by cases, not code impression.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: موفر بيانات تحقق بريد",
          en: "Exercise: an email-validation data provider",
        },
        prompt: {
          ar: "اختبر دالة تحقق بريد بقائمة حالات صالحة وفاسدة في حلقة بيانات واحدة واطبع نتيجة كل حالة.",
          en: "Test an email validation function with a list of valid and invalid cases in one data loop; print each result.",
        },
        requirements: {
          ar: ["حالات حدود: فارغ وبلا نطاق وصالح عربي الاسم."],
          en: ["Boundary cases: empty, no domain, valid."],
        },
        hint: {
          ar: "`filter_var` حكم صيغة، وحالاتك تثبت عقد استخدام.",
          en: "filter_var judges format; your cases prove the usage contract.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\nfunction isValidEmail(string $email): bool\n{\n    return filter_var($email, FILTER_VALIDATE_EMAIL) !== false;\n}\n\n$cases = [\n    ['sara@example.com', true],\n    ['', false],\n    ['sara@', false],\n    ['not-an-email', false],\n    ['omar@sanad.example', true],\n];\n\nforeach ($cases as [$email, $expected]) {\n    $actual = isValidEmail($email);\n    printf(\"[%s] %s => %s%s\", $actual === $expected ? 'PASS' : 'FAIL', $email === '' ? '(empty)' : $email, $actual ? 'valid' : 'invalid', PHP_EOL);\n}",
          explanation: {
            ar: "موفر بيانات يغطي حدودًا بلا نسخ أجسام اختبار.",
            en: "A data provider covering boundaries without copying test bodies.",
          },
        },
      },
    ],
    takeawaysAr: [
      "وحدات سريعة بترتيب وفعل وتأكيد وأسماء وصفية.",
      "حدود واستثناءات وملكية قبل نجاح متوقع.",
      "بدائل عند حدود خارجية ومنطق حقيقي كامل.",
      "تكامل معزول قابل إعادة وهرم متوازن.",
      "تغطية جودة تأكيد و`CI` بوابة دمج صارمة.",
    ],
    takeawaysEn: [
      "Fast units with arrange-act-assert and descriptive names.",
      "Boundaries, exceptions, and ownership before expected success.",
      "Doubles at external boundaries, real logic in full.",
      "Isolated repeatable integration and a balanced pyramid.",
      "Coverage as assertion quality and CI as a strict merge gate.",
    ],
    glossary: [
      {
        term: "Unit Test",
        definition: {
          ar: "اختبار وحدة منطق معزولة سريع بلا قاعدة أو شبكة.",
          en: "A fast isolated logic-unit test with no database or network.",
        },
      },
      {
        term: "Fake",
        definition: {
          ar: "منفذ عامل مبسط بديل حد خارجي في اختبار.",
          en: "A simplified working implementation substituting an external boundary in tests.",
        },
      },
      {
        term: "Mock",
        definition: {
          ar: "بديل يتحقق تفاعلًا متوقعًا مع حد خارجي.",
          en: "A double verifying expected interaction with an external boundary.",
        },
      },
      {
        term: "Integration Test",
        definition: {
          ar: "اختبار طبقات معًا كقاعدة ومستودع و`HTTP`.",
          en: "A test of layers together like database, repository, and HTTP.",
        },
      },
      {
        term: "Coverage",
        definition: {
          ar: "نسبة أسطر منفذة باختبارات لا جودة تأكيداتها.",
          en: "Percentage of lines executed by tests, not their assertion quality.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// Sanad Academy — PHP course demo: arrange, act, assert.\nfunction addCents(int $a, int $b): int\n{\n    return $a + $b;\n}\n\n// Arrange\n$price = 4999;\n$shipping = 500;\n\n// Act\n$total = addCents($price, $shipping);\n\n// Assert\nprintf(\"[%s] total is 5499 (got %d)%s\", $total === 5499 ? 'PASS' : 'FAIL', $total, PHP_EOL);",
    quiz: [
      {
        questionAr:
          "مجموعة اختبارات تغطيتها 100% لكنها بلا تأكيدات نتائج، ومر خطأ حسابي. الدرس؟",
        questionEn:
          "A test suite has 100% coverage but no result assertions, and a calculation bug passed. The lesson?",
        optionsAr: [
          "رفع تغطية فوق 100%",
          "حذف اختبارات بطيئة",
          "محاكاة حساب نفسه",
          "تغطية تنفيذ لا جودة؛ تأكيدات حدود ونتائج هي قيمة اختبار",
        ],
        optionsEn: [
          "Raising coverage above 100%",
          "Deleting slow tests",
          "Mocking the calculation itself",
          "Coverage is execution, not quality; boundary and result assertions are test value",
        ],
        answer: 3,
        explanationAr: "سطر منفذ بلا تأكيد لا يمنع أي خطأ.",
        explanationEn: "An executed line without assertion prevents no bug.",
      },
      {
        questionAr:
          "اختبار خدمة يحاكي كل متعاون داخلي وينكسر عند كل إعادة هيكلة رغم صحة سلوك. الإصلاح؟",
        questionEn:
          "A service test mocks every internal collaborator and breaks at each refactoring despite correct behavior. The fix?",
        optionsAr: [
          "اختبار سلوك عام بمنطق حقيقي وبدائل حدود خارجية فقط",
          "محاكاة أدق لكل تفصيل",
          "تثبيت كود من تغيير",
          "حذف اختبار خدمة",
        ],
        optionsEn: [
          "Test public behavior with real logic and doubles at external boundaries only",
          "More precise mocking of every detail",
          "Freezing code from change",
          "Deleting the service test",
        ],
        answer: 0,
        explanationAr: "اختبار سلوك يصمد إعادة هيكلة؛ اختبار تنفيذ يمنعها.",
        explanationEn:
          "Behavior tests survive refactoring; implementation tests prevent it.",
      },
      {
        questionAr:
          "اختبارات تفشل عشوائيًا بحسب ترتيب تشغيل وبيانات متبقية. السبب الجذري؟",
        questionEn:
          "Tests fail randomly by run order and leftover data. The root cause?",
        optionsAr: [
          "خادم `CI` بطيء",
          "غياب عزل؛ تهيئة وبيانات مستقلة وقاعدة اختبار تعاد كل تشغيل",
          "أسماء اختبارات طويلة",
          "تغطية منخفضة",
        ],
        optionsEn: [
          "Slow CI server",
          "Missing isolation; independent setup and data, test database reset per run",
          "Long test names",
          "Low coverage",
        ],
        answer: 1,
        explanationAr: "حتمية اختبار شرط ثقة؛ عزل كامل لكل حالة.",
        explanationEn:
          "Test determinism is a trust condition; full isolation per case.",
      },
      {
        questionAr:
          "قاعدة خصم حرجة اختبرت بنجاح عادي فقط ومر خطأ نسبة 101%. نقص اختبار؟",
        questionEn:
          "A critical discount rule tested only with normal success passed a 101% bug. The test gap?",
        optionsAr: [
          "اختبار شامل متصفح",
          "تغطية أسطر أعلى فقط",
          "حالات حدود واستثناء: صفر وكامل وفوق حد وسالب",
          "محاكاة دالة خصم",
        ],
        optionsEn: [
          "Browser end-to-end test",
          "Higher line coverage only",
          "Boundary and exception cases: zero, full, over-limit, negative",
          "Mocking the discount function",
        ],
        answer: 2,
        explanationAr: "أخطاء تعيش عند حدود؛ اختبرها صراحة دائمًا.",
        explanationEn: "Bugs live at boundaries; always test them explicitly.",
      },
    ],
  },
  {
    slug: "php-static-analysis-di-refactoring",
    titleAr:
      "تحليل ثابت وحقن وحاويات: `PHPStan` وأنواع متقدمة وإعادة هيكلة آمنة",
    titleEn:
      "Static analysis, injection, and containers: PHPStan, advanced types, and safe refactoring",
    summaryAr:
      "جودة قبل تشغيل: تحليل ثابت `PHPStan`/`Psalm` بمستويات متدرجة يكشف أخطاء أنواع وخلو قبل مستخدم، وتعليقات أنواع متقدمة لمصفوفات وأشكال، وحاوية حقن اعتماديات (`DI Container`) تربط واجهات بمنفذين مركزيًا، وإعادة هيكلة آمنة بخطوات صغيرة واختبارات حارسة. كود يفحص آليًا كل دفع يتراكم جودة لا دينًا.",
    summaryEn:
      "Quality before runtime: PHPStan/Psalm static analysis at gradual levels catching type and null errors before users, advanced type annotations for arrays and shapes, a dependency-injection container wiring interfaces to implementations centrally, and safe refactoring in small steps guarded by tests. Code checked automatically on every push accumulates quality, not debt.",
    duration: "85 دقيقة",
    source: "https://www.php.net/manual/en/",
    prerequisitesAr: [
      "اختبارات `PHPUnit` وواجهات وحقن منشئ.",
      "أنواع صارمة وتعدادات وكائنات قيمة.",
      "مشروع مدونة قابل تحليل وإعادة هيكلة.",
    ],
    prerequisitesEn: [
      "PHPUnit tests, interfaces, and constructor injection.",
      "Strict types, enums, and value objects.",
      "A blog project ready for analysis and refactoring.",
    ],
    objectivesAr: [
      "تشغيل `PHPStan` بمستوى متدرج وإصلاح نتائج بلا كتم عشوائي.",
      "كتابة تعليقات أنواع مصفوفات وأشكال وعموميات بسيطة.",
      "ربط واجهات بمنفذين في حاوية حقن مركزية.",
      "إعادة هيكلة خطوات صغيرة تحرسها اختبارات خضراء.",
      "دمج تحليل واختبار وتنسيق في `CI` بوابات جودة.",
    ],
    objectivesEn: [
      "Run PHPStan at a gradual level, fixing findings without random suppression.",
      "Write array, shape, and simple generic type annotations.",
      "Wire interfaces to implementations in a central DI container.",
      "Refactor in small steps guarded by green tests.",
      "Combine analysis, tests, and formatting in CI quality gates.",
    ],
    explanationAr: [
      "تحليل ثابت يقرأ كودًا دون تشغيله فيستنتج أنواعًا ومسارات: متغير قد يكون خاليًا ويستخدم ككائن، ودالة تعيد نوعًا مخالف إعلان، ومصفوفة مفتاح غائب، وفرع ميت. `PHPStan` و`Psalm` مستويات من أساسي لصارم؛ مشروع قديم يبدأ منخفضًا ويرفع تدريجيًا مع خط أساس (`Baseline`) يوثق دينًا قائمًا ويمنع جديدًا. كتم نتيجة بتعليق قرار مبرر موثق، لا عادة إسكات.",
      "أنواع `PHP` المعلنة لا تعبر مصفوفة عناصر أو شكل سجل؛ تعليقات `DocBlock` متقدمة تفعل: `array<Course>` و`array{id: int, title: string}` و`non-empty-string` وعموميات قوالب بسيطة. محلل يتحققها فتصبح توثيقًا حيًا لا تعليقًا يبتعد. كائنات قيمة وتعدادات تقلل حاجة أشكال مصفوفات أصلًا؛ أفضل نوع كائن صغير بقواعد.",
      "حاوية حقن (`DI Container`) تبني كائنات وتربط واجهات بمنفذين مركزيًا: تطلب متحكمًا فتبني اعتمادياته متسلسلة من إعداد واحد. إطارات توفرها بترجمة تلقائية من أنواع منشئ؛ فهم يدوي يمنع سحرًا. حاوية لا تستدعى داخل منطق كمحل خدمة عالمي (`Service Locator`) يخفي اعتماديات؛ حقن منشئ صريح يبقى عقدًا مقروءًا، وحاوية عند حافة تهيئة فقط.",
      "إعادة هيكلة آمنة تغيير بنية بلا تغيير سلوك: اختبارات خضراء قبل وبعد، وخطوات صغيرة كل منها ملتزمة قابلة تراجع، واستخراج دالة وكلاس وتسمية أوضح ونقل منطق متحكم لخدمة. كود بلا اختبارات يعاد هيكلته باختبارات توصيف (`Characterization`) تثبت سلوكًا حاليًا أولًا. بوابات `CI`: تنسيق وتحليل واختبار وتدقيق اعتماديات عند كل دفع.",
    ],
    explanationEn: [
      "Static analysis reads code without running it, inferring types and paths: a variable possibly null used as an object, a function returning a type contradicting its declaration, a missing array key, a dead branch. PHPStan and Psalm have levels from basic to strict; a legacy project starts low and raises gradually with a baseline documenting existing debt and preventing new. Suppressing a finding with a comment is a justified documented decision, not a silencing habit.",
      "Declared PHP types cannot express array element or record shape; advanced DocBlock annotations can: array<Course>, array{id: int, title: string}, non-empty-string, and simple template generics. An analyzer verifies them, making living documentation, not drifting comments. Value objects and enums reduce the need for array shapes in the first place; the best type is a small object with rules.",
      "A DI container builds objects and wires interfaces to implementations centrally: you request a controller and it builds its dependency chain from one configuration. Frameworks provide it with autowiring from constructor types; manual understanding prevents magic. A container must not be called inside logic as a global service locator hiding dependencies; explicit constructor injection remains a readable contract, container only at the bootstrap edge.",
      "Safe refactoring changes structure without behavior: green tests before and after, small steps each committable and revertible, extracting functions and classes, clearer naming, moving controller logic to a service. Code without tests is refactored with characterization tests pinning current behavior first. CI gates: formatting, analysis, tests, and dependency audit on every push.",
    ],
    sections: [
      {
        title: {
          ar: "تحليل ثابت يصطاد خلوًا قبل مستخدم",
          en: "Static analysis catching null before users",
        },
        paragraphs: {
          ar: [
            "دالة قد تعيد خلوًا ومستدعٍ يفترض كائنًا: محلل يعلّم مسارًا بلا فحص، وإصلاح بفحص صريح أو نوع أضيق. تشغيل محلل مستوى متدرج في `CI` يمنع دينًا جديدًا.",
            "خط أساس لمشروع قديم يوثق قائمًا ويركز إصلاحًا على جديد وحرج أولًا.",
          ],
          en: [
            "A function possibly returning null and a caller assuming an object: an analyzer flags the unchecked path; fix with an explicit check or narrower type. Running a gradual-level analyzer in CI prevents new debt.",
            "A baseline for a legacy project documents existing findings, focusing fixes on new and critical first.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\nfinal class Course\n{\n    public function __construct(public readonly string $title) {}\n}\n\n/** @param array<int, Course> $courses */\nfunction findCourse(array $courses, int $id): ?Course\n{\n    return $courses[$id] ?? null;\n}\n\n$courses = [1 => new Course('PHP'), 2 => new Course('Rust')];\n\n// Analyzer-safe: null checked before use.\n$course = findCourse($courses, 3);\necho $course?->title ?? 'Course not found', PHP_EOL;\n\n$found = findCourse($courses, 1);\necho $found?->title ?? 'Course not found', PHP_EOL;",
          explanation: {
            ar: "نوع قابل خلو معلن وفحص صريح يرضيان محللًا ومستخدمًا.",
            en: "Declared nullable type and explicit check satisfying analyzer and user.",
          },
          expectedOutput: "Course not found\nPHP",
        },
        table: {
          title: {
            ar: "قرار: بوابات جودة `CI`",
            en: "Decision: CI quality gates",
          },
          headers: {
            ar: ["البوابة", "تكشف", "عند فشل"],
            en: ["Gate", "Catches", "On failure"],
          },
          rows: [
            {
              cellsAr: [
                "تنسيق كود",
                "أسلوب متناقض ومراجعة صعبة",
                "إصلاح تلقائي محليًا",
              ],
              cellsEn: [
                "Code formatting",
                "Inconsistent style, hard review",
                "Auto-fix locally",
              ],
            },
            {
              cellsAr: [
                "تحليل ثابت",
                "أنواع وخلو ومسارات ميتة",
                "إصلاح أو كتم مبرر موثق",
              ],
              cellsEn: [
                "Static analysis",
                "Types, null, dead paths",
                "Fix or justified documented suppression",
              ],
            },
            {
              cellsAr: [
                "اختبارات",
                "كسر سلوك وحدود وأمان",
                "منع دمج حتى خضراء",
              ],
              cellsEn: [
                "Tests",
                "Behavior, boundary, security breaks",
                "Block merge until green",
              ],
            },
            {
              cellsAr: [
                "تدقيق اعتماديات",
                "ثغرات معروفة في حزم",
                "تحديث أو استبدال مخطط",
              ],
              cellsEn: [
                "Dependency audit",
                "Known package vulnerabilities",
                "Planned update or replacement",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: كتم تحليل عادة دين صامت",
            en: "Warning: habitual analysis suppression is silent debt",
          },
          body: {
            ar: "كل كتم بلا مبرر موثق يخفي خطأ محتملًا؛ أصلح أو وثّق سببًا ومراجعة لاحقة.",
            en: "Every unjustified suppression hides a potential bug; fix it or document a reason and later review.",
          },
        },
      },
      {
        title: {
          ar: "حاوية حقن عند حافة تهيئة",
          en: "A DI container at the bootstrap edge",
        },
        paragraphs: {
          ar: [
            "حاوية مصغرة تربط واجهة بمنفذ وتبني خدمة باعتمادها من إعداد مركزي. إنتاجيًا إطار يترجم تلقائيًا من أنواع منشئ؛ مبدأ واحد: اعتماديات صريحة وبناء مركزي.",
            "لا تستدعِ حاوية داخل منطق؛ حقن منشئ يعلن احتياج كل كلاس في توقيعه.",
          ],
          en: [
            "A miniature container binding an interface to an implementation and building a service with its dependency from central configuration. In production a framework autowires from constructor types; one principle: explicit dependencies, central construction.",
            "Never call the container inside logic; constructor injection declares each class's needs in its signature.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\ninterface Clock\n{\n    public function now(): DateTimeImmutable;\n}\n\nfinal class SystemClock implements Clock\n{\n    public function now(): DateTimeImmutable\n    {\n        return new DateTimeImmutable('now', new DateTimeZone('UTC'));\n    }\n}\n\nfinal class FixedClock implements Clock\n{\n    public function __construct(private readonly DateTimeImmutable $fixed) {}\n\n    public function now(): DateTimeImmutable\n    {\n        return $this->fixed;\n    }\n}\n\nfinal class ExamScheduler\n{\n    public function __construct(private readonly Clock $clock) {}\n\n    public function examDate(): string\n    {\n        return $this->clock->now()->add(new DateInterval('P14D'))->format('Y-m-d');\n    }\n}\n\n// Bootstrap edge wires implementations; logic receives interfaces.\n$testScheduler = new ExamScheduler(new FixedClock(new DateTimeImmutable('2026-12-27', new DateTimeZone('UTC'))));\necho 'Exam date (fixed clock): ', $testScheduler->examDate(), PHP_EOL;",
          explanation: {
            ar: "وقت محقون بواجهة يجعل اختبار تواريخ حتميًا بلا انتظار.",
            en: "Injected clock interface making date tests deterministic without waiting.",
          },
          expectedOutput: "Exam date (fixed clock): 2027-01-10",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وقت وعشوائية اعتماديات تحقن",
            en: "Tip: time and randomness are injected dependencies",
          },
          body: {
            ar: "ساعة ثابتة في اختبار وبذرة عشوائية معلومة تلغيان فشلًا متقطعًا غامضًا.",
            en: "A fixed clock in tests and a known random seed eliminate mysterious intermittent failure.",
          },
        },
      },
      {
        title: {
          ar: "إعادة هيكلة بخطوات محروسة",
          en: "Refactoring in guarded steps",
        },
        paragraphs: {
          ar: [
            "استخراج قاعدة تسعير من متحكم منتفخ لخدمة مجال مختبرة، خطوة صغيرة بسلوك ثابت واختبارات خضراء قبل وبعد. كل خطوة التزام قابل تراجع لا قفزة إعادة كتابة.",
            "كود بلا اختبارات يبدأ اختبارات توصيف تثبت سلوكًا حاليًا حتى لو غريبًا، ثم يحسن بأمان.",
          ],
          en: [
            "Extracting a pricing rule from a bloated controller to a tested domain service, a small step with fixed behavior and green tests before and after. Each step a revertible commit, not a rewrite leap.",
            "Code without tests starts with characterization tests pinning current behavior even if odd, then improves safely.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\n// Before: pricing logic buried in a controller.\n// After: extracted domain service, behavior unchanged, now unit-testable.\nfinal class PricingService\n{\n    public function totalWithShipping(int $subtotalCents): int\n    {\n        $shipping = $subtotalCents >= 10000 ? 0 : 500;\n        return $subtotalCents + $shipping;\n    }\n}\n\n$pricing = new PricingService();\nforeach ([5000, 10000, 15000] as $subtotal) {\n    printf(\"Subtotal %d -> total %d%s\", $subtotal, $pricing->totalWithShipping($subtotal), PHP_EOL);\n}\necho 'Behavior preserved; logic now testable without HTTP.', PHP_EOL;",
          explanation: {
            ar: "استخراج خدمة بسلوك ثابت وحد شحن مجاني مختبر حدوديًا.",
            en: "Extracting a service with fixed behavior and a boundary-tested free-shipping threshold.",
          },
          expectedOutput:
            "Subtotal 5000 -> total 5500\nSubtotal 10000 -> total 10000\nSubtotal 15000 -> total 15000\nBehavior preserved; logic now testable without HTTP.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: إعادة هيكلة بلا اختبارات مقامرة",
            en: "Note: refactoring without tests is gambling",
          },
          body: {
            ar: "اختبارات توصيف أولًا تثبت سلوكًا حاليًا، ثم خطوات صغيرة خضراء دائمًا.",
            en: "Characterization tests first pin current behavior, then small always-green steps.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: كتم تحليل بلا مبرر",
          en: "Mistake: suppressing analysis without justification",
        },
        body: {
          ar: "يخفي خطأ نوع وخلو؛ أصلح أو وثّق سببًا ومراجعة.",
          en: "It hides type and null bugs; fix or document a reason and review.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حاوية محل خدمة عالمي",
          en: "Mistake: container as a global service locator",
        },
        body: {
          ar: "استدعاء حاوية داخل منطق يخفي اعتماديات؛ حقن منشئ صريح وحاوية عند تهيئة.",
          en: "Calling the container inside logic hides dependencies; explicit constructor injection, container at bootstrap.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة كتابة قفزة واحدة",
          en: "Mistake: one-leap rewrite",
        },
        body: {
          ar: "سلوك يتغير بصمت وتراجع مستحيل؛ خطوات صغيرة محروسة اختبارات.",
          en: "Behavior changes silently and rollback is impossible; small test-guarded steps.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أنواع مصفوفة معلنة",
          en: "Exercise: declared array types",
        },
        prompt: {
          ar: "اكتب دالة مجموع أسعار بتعليق نوع `array<int>` وإرجاع `int`، ودالة بحث تعيد `?string` بفحص خلو آمن محلليًا.",
          en: "Write a price-total function with array<int> type annotation returning int, and a search returning ?string with analyzer-safe null checking.",
        },
        requirements: {
          ar: ["تعليقات أنواع دقيقة وفحص خلو."],
          en: ["Precise type annotations and null checking."],
        },
        hint: {
          ar: "شكل مصفوفة عناصر في `DocBlock` يتحققه محلل.",
          en: "Array element shape in DocBlock is analyzer-verified.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\n/** @param array<int> $pricesCents */\nfunction totalCents(array $pricesCents): int\n{\n    return array_sum($pricesCents);\n}\n\n/** @param array<int, string> $titles */\nfunction titleAt(array $titles, int $id): ?string\n{\n    return $titles[$id] ?? null;\n}\n\necho totalCents([4999, 500, 1200]), PHP_EOL;\necho titleAt([1 => 'PHP'], 2) ?? 'not found', PHP_EOL;\necho titleAt([1 => 'PHP'], 1) ?? 'not found', PHP_EOL;",
          explanation: {
            ar: "أنواع معلنة دقيقة تجعل محللًا حارسًا قبل تشغيل.",
            en: "Precise declared types make the analyzer a guard before runtime.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: استخراج خدمة من متحكم",
          en: "Exercise: extracting a service from a controller",
        },
        prompt: {
          ar: "استخرج قاعدة أهلية خصم من دالة متحكم افتراضية لخدمة مجال، واختبر حدودها بثلاث حالات.",
          en: "Extract a discount-eligibility rule from a hypothetical controller function into a domain service; test its boundaries with three cases.",
        },
        requirements: {
          ar: ["سلوك ثابت واختبارات حدود."],
          en: ["Fixed behavior and boundary tests."],
        },
        hint: {
          ar: "قاعدة: خصم عند مجموع 10000 سنت فأكثر.",
          en: "Rule: discount at a total of 10000 cents or more.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\nfinal class DiscountPolicy\n{\n    public function eligible(int $subtotalCents): bool\n    {\n        return $subtotalCents >= 10000;\n    }\n}\n\n$policy = new DiscountPolicy();\nforeach ([9999 => false, 10000 => true, 20000 => true] as $subtotal => $expected) {\n    $actual = $policy->eligible($subtotal);\n    printf(\"[%s] %d eligible=%s%s\", $actual === $expected ? 'PASS' : 'FAIL', $subtotal, $actual ? 'yes' : 'no', PHP_EOL);\n}",
          explanation: {
            ar: "قاعدة مستخرجة مختبرة حدوديًا بلا `HTTP`.",
            en: "An extracted rule boundary-tested without HTTP.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تحليل ثابت متدرج وخط أساس وكتم مبرر فقط.",
      "تعليقات أنواع مصفوفات وأشكال توثيق حي متحقق.",
      "حاوية عند تهيئة وحقن منشئ صريح في منطق.",
      "إعادة هيكلة صغيرة محروسة اختبارات وتوصيف أولًا.",
      "بوابات `CI` تنسيق وتحليل واختبار وتدقيق.",
    ],
    takeawaysEn: [
      "Gradual static analysis, baseline, justified suppression only.",
      "Array and shape type annotations as verified living documentation.",
      "Container at bootstrap, explicit constructor injection in logic.",
      "Small test-guarded refactoring, characterization first.",
      "CI gates: formatting, analysis, tests, audit.",
    ],
    glossary: [
      {
        term: "Static Analysis",
        definition: {
          ar: "فحص كود دون تشغيل لاستنتاج أنواع ومسارات وأخطاء.",
          en: "Checking code without running it to infer types, paths, and errors.",
        },
      },
      {
        term: "Baseline",
        definition: {
          ar: "ملف دين تحليل قائم يمنع جديدًا ويرفع مستوى تدريجيًا.",
          en: "A file of existing analysis debt preventing new and raising level gradually.",
        },
      },
      {
        term: "DI Container",
        definition: {
          ar: "باني كائنات مركزي يربط واجهات بمنفذين عند تهيئة.",
          en: "Central object builder wiring interfaces to implementations at bootstrap.",
        },
      },
      {
        term: "Autowiring",
        definition: {
          ar: "ترجمة اعتماديات تلقائيًا من أنواع منشئ في إطار.",
          en: "Automatically wiring dependencies from constructor types in a framework.",
        },
      },
      {
        term: "Characterization Test",
        definition: {
          ar: "اختبار يثبت سلوكًا حاليًا قبل إعادة هيكلة كود غير مختبر.",
          en: "A test pinning current behavior before refactoring untested code.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// Sanad Academy — PHP course demo: quality gates in order.\n$gates = ['format', 'static analysis', 'unit tests', 'integration tests', 'dependency audit'];\n\nforeach ($gates as $i => $gate) {\n    printf(\"%d. %s%s\", $i + 1, $gate, PHP_EOL);\n}\necho 'All gates green before merge.', PHP_EOL;",
    quiz: [
      {
        questionAr:
          "محلل ثابت علّم متغيرًا قد يكون خاليًا وكتمه مطور بتعليق بلا مبرر فانهار إنتاج. القاعدة؟",
        questionEn:
          "Static analysis flagged a possibly-null variable; a developer suppressed it without justification and production crashed. The rule?",
        optionsAr: [
          "إصلاح أو كتم مبرر موثق بمراجعة؛ كتم عادة دين صامت",
          "رفع مستوى تحليل فجأة لأقصى",
          "حذف محلل من `CI`",
          "كتم كل نتائج خلو",
        ],
        optionsEn: [
          "Fix or justified documented suppression with review; habitual suppression is silent debt",
          "Suddenly raising analysis to maximum",
          "Removing the analyzer from CI",
          "Suppressing all null findings",
        ],
        answer: 0,
        explanationAr: "محلل حارس قبل مستخدم؛ إسكاته بلا سبب إلغاء حماية.",
        explanationEn:
          "The analyzer guards before users; silencing it without reason cancels protection.",
      },
      {
        questionAr:
          "كلاسات تستدعي حاوية عالمية داخل منطقها فاختفت اعتمادياتها عن تواقيع. النمط الخاطئ وبديله؟",
        questionEn:
          "Classes call a global container inside their logic, hiding dependencies from signatures. The wrong pattern and alternative?",
        optionsAr: [
          "حقن منشئ؛ حاوية داخل كل دالة",
          "محل خدمة؛ حقن منشئ صريح وحاوية عند حافة تهيئة فقط",
          "وراثة؛ كلاس أب عالمي",
          "سمة؛ مشاركة حاوية",
        ],
        optionsEn: [
          "Constructor injection; container inside every function",
          "Service locator; explicit constructor injection with container only at bootstrap edge",
          "Inheritance; a global parent class",
          "Trait; sharing the container",
        ],
        answer: 1,
        explanationAr: "اعتماديات معلنة في توقيع عقد مقروء وقابل اختبار.",
        explanationEn:
          "Dependencies declared in signatures are a readable, testable contract.",
      },
      {
        questionAr:
          "إعادة كتابة متحكم ضخم قفزة واحدة بلا اختبارات غيرت سلوك خصم بصمت. الطريق الآمن؟",
        questionEn:
          "A one-leap rewrite of a huge controller without tests silently changed discount behavior. The safe path?",
        optionsAr: [
          "إعادة كتابة أسرع بمراجعة بصرية",
          "تجميد كود نهائيًا",
          "اختبارات توصيف تثبت حاليًا ثم خطوات صغيرة خضراء قابلة تراجع",
          "حذف قاعدة خصم",
        ],
        optionsEn: [
          "Faster rewrite with visual review",
          "Freezing code forever",
          "Characterization tests pinning current behavior, then small green revertible steps",
          "Deleting the discount rule",
        ],
        answer: 2,
        explanationAr: "سلوك ثابت مثبت أولًا يجعل تحسين بنية آمنًا.",
        explanationEn:
          "Pinned fixed behavior first makes structural improvement safe.",
      },
      {
        questionAr:
          "مشروع قديم بآلاف نتائج تحليل يريد بوابة `CI` فورية بلا إيقاف فريق. الاستراتيجية؟",
        questionEn:
          "A legacy project with thousands of analysis findings wants an immediate CI gate without stopping the team. The strategy?",
        optionsAr: [
          "إصلاح آلاف نتائج قبل أي دمج",
          "كتم كل نتائج دائمًا",
          "تحليل ملفات جديدة يدويًا فقط",
          "مستوى منخفض وخط أساس قائم ومنع دين جديد ورفع تدريجي",
        ],
        optionsEn: [
          "Fixing thousands of findings before any merge",
          "Suppressing all findings permanently",
          "Manually analyzing new files only",
          "Low level, existing baseline, prevent new debt, raise gradually",
        ],
        answer: 3,
        explanationAr: "تدرج واقعي يوقف نزيف دين ويرفع جودة بلا شلل.",
        explanationEn:
          "Realistic gradualism stops debt bleeding and raises quality without paralysis.",
      },
    ],
  },
  {
    slug: "php-performance-opcache",
    titleAr: "الأداء و`OPcache`: قياس أولًا وكاش و`JIT` واستعلامات بلا `N+1`",
    titleEn:
      "Performance and OPcache: measure first, caching, JIT, and queries without N+1",
    summaryAr:
      "أداء مقاس لا مخمن: تنميط (`Profiling`) يكشف عنق زجاجة حقيقيًا، و`OPcache` يلغي إعادة ترجمة ملفات، وكاش تطبيق بذاكرة مشتركة ومفاتيح وإبطال واعٍ، و`JIT` حيث ينفع، واستعلامات مفهرسة بلا مشكلة `N+1`، وحمولة أصول مضغوطة. تحسين بلا قياس قبل وبعد ترفيه هندسي قد يبطئ ويعقد.",
    summaryEn:
      "Measured, not guessed, performance: profiling reveals the real bottleneck, OPcache eliminates file recompilation, application cache with shared memory, keys, and conscious invalidation, JIT where it helps, indexed queries without the N+1 problem, and compressed asset payloads. Optimization without before-and-after measurement is engineering entertainment that may slow and complicate.",
    duration: "85 دقيقة",
    source: "https://www.php.net/manual/en/",
    prerequisitesAr: [
      "تطبيق مدونة ومستودعات `PDO` وفهارس أساسية.",
      "نموذج طلب قصير و`FPM` وتهيئة إطار.",
      "اختبارات تحرس سلوكًا أثناء تحسين.",
    ],
    prerequisitesEn: [
      "Blog app, PDO repositories, and basic indexes.",
      "Short request model, FPM, and framework bootstrap.",
      "Tests guarding behavior during optimization.",
    ],
    objectivesAr: [
      "قياس زمن وذاكرة قبل تحسين وتحديد عنق زجاجة حقيقي.",
      "ضبط `OPcache` إنتاجًا وفهم إبطاله عند نشر.",
      "كاش تطبيق بمفاتيح ومهلة وإبطال عند تغيير بيانات.",
      "إصلاح استعلامات `N+1` بضم أو تحميل دفعي وفهارس.",
      "تقييم `JIT` وأصول مضغوطة بقياس لا انطباع.",
    ],
    objectivesEn: [
      "Measure time and memory before optimizing, finding the real bottleneck.",
      "Configure OPcache for production and understand invalidation on deploy.",
      "Application cache with keys, TTL, and invalidation on data change.",
      "Fix N+1 queries with joins or batch loading and indexes.",
      "Evaluate JIT and compressed assets by measurement, not impression.",
    ],
    explanationAr: [
      "أداء يبدأ قياسًا: زمن استجابة عند نسب مئوية (`p95`) لا متوسط يخفي ذيلًا، وتنميط ب`Xdebug` أو أدوات إنتاج يكشف دالة واستعلامًا يستهلكان وقتًا فعليًا. حدس مطور عن عنق زجاجة يخطئ غالبًا؛ قاعدة بيانات وبطء شبكة خارجية وتهيئة إطار تتصدر عادة لا حلقة حسابية. حسن أكبر عنق مقاس، وقس مجددًا، وتوقف عند هدف تجربة مستخدم معلن.",
      "`OPcache` يخزن بايت كود مترجمًا في ذاكرة مشتركة فلا يعيد محرك تحليل ملفات كل طلب؛ تفعيله إنتاجًا إلزامي عمليًا، وضبط ذاكرة وملفات قصوى بحجم تطبيق، وإبطال عند نشر بإعادة تشغيل `FPM` أو طابع زمني بحسب إعداد. تحميل مسبق (`Preloading`) يهيئ كلاسات إطار عند بدء عملية فيقل زمن طلب أول. بلا `OPcache` تدفع ترجمة كاملة كل طلب بلا سبب.",
      "كاش تطبيق يحفظ نتيجة مكلفة — استعلام ثقيل أو حساب أو استجابة خارجية — بمفتاح ومهلة (`TTL`) في ذاكرة مشتركة (`APCu` محلي أو `Redis` موزع). صعوبته إبطال: بيانات تغيرت وكاش قديم يعرض ماضيًا؛ مفاتيح بإصدار أو حذف عند كتابة أو مهلة قصيرة مقبولة تجاريًا قرارات واعية. كاش بلا إبطال مصمم خطأ صحية مؤجل، وقياس نسبة إصابة يثبت نفعه.",
      "مشكلة `N+1`: قائمة مقالات ثم استعلام مؤلف لكل مقال في حلقة، مئة استعلام بدل اثنين. علاج ضم (`JOIN`) أو تحميل دفعي بمعرفات مجمعة وفهارس على مفاتيح ربط وبحث وفرز، وخطة تنفيذ (`EXPLAIN`) تثبت استخدام فهرس. `JIT` يترجم مسارات ساخنة كود آلة ينفع حسابًا مكثفًا أكثر من ويب إدخال وإخراج غالبًا؛ قيّمه بقياس تطبيقك. ضغط أصول وتصغيرها وترويسات كاش متصفح تكمل صورة تحميل.",
    ],
    explanationEn: [
      "Performance starts with measurement: response time at percentiles (p95), not an average hiding a tail, and profiling with Xdebug or production tools revealing the function and query actually consuming time. Developer intuition about bottlenecks is usually wrong; database, external network slowness, and framework bootstrap typically lead, not a compute loop. Optimize the largest measured bottleneck, measure again, and stop at a declared user-experience goal.",
      "OPcache stores compiled bytecode in shared memory so the engine does not re-parse files every request; enabling it in production is practically mandatory, sizing memory and max files to the app, and invalidating on deploy by restarting FPM or timestamps per configuration. Preloading warms framework classes at process start, cutting first-request time. Without OPcache you pay full compilation every request for no reason.",
      "Application cache stores an expensive result—heavy query, computation, or external response—with a key and TTL in shared memory (local APCu or distributed Redis). Its difficulty is invalidation: changed data with stale cache shows the past; versioned keys, delete-on-write, or a commercially acceptable short TTL are conscious decisions. Cache without designed invalidation is a deferred correctness bug, and hit-ratio measurement proves its benefit.",
      "The N+1 problem: an article list then an author query per article in a loop, a hundred queries instead of two. Cure with a JOIN or batch loading by collected ids and indexes on join, search, and sort keys, with an execution plan (EXPLAIN) proving index use. JIT compiles hot paths to machine code, helping intensive computation more than I/O-bound web usually; evaluate it by measuring your app. Asset compression, minification, and browser cache headers complete the loading picture.",
    ],
    sections: [
      {
        title: {
          ar: "قياس قبل تحسين",
          en: "Measure before optimizing",
        },
        paragraphs: {
          ar: [
            "قياس زمن وذاكرة عملية مصغرة وترتيب عمليات بكلفة؛ إنتاجيًا تنميط طلب حقيقي ونسب مئوية وخط أساس قبل تغيير. تحسين بلا رقم قبل وبعد ادعاء لا هندسة.",
            "هدف معلن — `p95` تحت حد معين — يوقف تحسينًا لا نهائيًا عند كفاية تجربة.",
          ],
          en: [
            "Measuring time and memory of a miniature operation and ranking operations by cost; in production, profiling a real request with percentiles and a baseline before change. Optimization without before-and-after numbers is a claim, not engineering.",
            "A declared goal—p95 under a set limit—stops endless optimization at experience sufficiency.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\nfunction measure(string $label, callable $work): void\n{\n    $start = microtime(true);\n    $memoryBefore = memory_get_usage();\n    $result = $work();\n    $elapsedMs = (microtime(true) - $start) * 1000;\n    $memoryKb = (memory_get_usage() - $memoryBefore) / 1024;\n    printf(\"%s: %.2f ms, %.1f KB, result %s%s\", $label, $elapsedMs, $memoryKb, $result, PHP_EOL);\n}\n\nmeasure('sum 1..100000', fn(): int => array_sum(range(1, 100000)));\nmeasure('build 10000 strings', function (): int {\n    $items = [];\n    for ($i = 0; $i < 10000; $i++) {\n        $items[] = \"item-{$i}\";\n    }\n    return count($items);\n});\n\necho 'OPcache enabled: ', (function_exists('opcache_get_status') && opcache_get_status(false) !== false) ? 'check phpinfo' : 'unknown in CLI', PHP_EOL;",
          explanation: {
            ar: "أرقام قبل وبعد تحكم تحسينًا، لا انطباع سرعة.",
            en: "Before-and-after numbers govern optimization, not speed impressions.",
          },
          expectedOutput:
            "sum 1..100000: x.xx ms, x.x KB, result 5000050000\nbuild 10000 strings: x.xx ms, x.x KB, result 10000\nOPcache enabled: check phpinfo",
        },
        table: {
          title: {
            ar: "قرار: عنق زجاجة وعلاجه",
            en: "Decision: bottleneck and its cure",
          },
          headers: {
            ar: ["قياس يشير إلى", "علاج أول", "تحقق"],
            en: ["Measurement points to", "First cure", "Verification"],
          },
          rows: [
            {
              cellsAr: [
                "ترجمة ملفات كل طلب",
                "تفعيل وضبط `OPcache`",
                "زمن طلب قبل وبعد",
              ],
              cellsEn: [
                "File compilation every request",
                "Enable and tune OPcache",
                "Request time before/after",
              ],
            },
            {
              cellsAr: [
                "استعلامات كثيرة صغيرة",
                "ضم أو تحميل دفعي وفهارس",
                "عدد استعلامات وخطة تنفيذ",
              ],
              cellsEn: [
                "Many small queries",
                "Join or batch load and indexes",
                "Query count and execution plan",
              ],
            },
            {
              cellsAr: [
                "حساب أو خارجي مكلف متكرر",
                "كاش بمفتاح ومهلة وإبطال",
                "نسبة إصابة وصحة بيانات",
              ],
              cellsEn: [
                "Repeated costly compute/external",
                "Cache with key, TTL, invalidation",
                "Hit ratio and data correctness",
              ],
            },
            {
              cellsAr: [
                "حمولة أصول ضخمة",
                "ضغط وتصغير وكاش متصفح",
                "حجم نقل وزمن تحميل",
              ],
              cellsEn: [
                "Huge asset payload",
                "Compression, minification, browser cache",
                "Transfer size and load time",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تحسين بلا قياس ترفيه",
            en: "Warning: optimization without measurement is entertainment",
          },
          body: {
            ar: "قد تعقد كودًا وتبطئ ما لم يكن عنقًا؛ قس، حسن أكبر مقاس، قس مجددًا، توقف عند هدف.",
            en: "You may complicate code and slow what was not a bottleneck; measure, optimize the largest measured, remeasure, stop at the goal.",
          },
        },
      },
      {
        title: {
          ar: "كاش بمفتاح ومهلة وإبطال",
          en: "Cache with key, TTL, and invalidation",
        },
        paragraphs: {
          ar: [
            "كاش مصغر بمهلة وحذف عند كتابة: قراءة أولى تحسب وتخزن، وثانية تصيب، وتحديث بيانات يبطل مفتاحًا فلا يعرض ماضيًا. إنتاجيًا `APCu` محلي أو `Redis` موزع بواجهة مشابهة.",
            "مفتاح يشمل كل معلمات نتيجة وإصدار شكلها؛ مفتاح ناقص يعيد بيانات مستخدم لغيره خطأ أمان وصحية.",
          ],
          en: [
            "A miniature cache with TTL and delete-on-write: first read computes and stores, second hits, data update invalidates the key showing no past. In production, local APCu or distributed Redis with a similar interface.",
            "A key includes all result parameters and its shape version; an incomplete key returns one user's data to another—a security and correctness bug.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\nfinal class ArrayCache\n{\n    /** @var array<string, array{value: mixed, expires: int}> */\n    private array $store = [];\n\n    public function get(string $key): mixed\n    {\n        $entry = $this->store[$key] ?? null;\n        if ($entry === null || $entry['expires'] < time()) {\n            unset($this->store[$key]);\n            return null;\n        }\n        return $entry['value'];\n    }\n\n    public function set(string $key, mixed $value, int $ttlSeconds): void\n    {\n        $this->store[$key] = ['value' => $value, 'expires' => time() + $ttlSeconds];\n    }\n\n    public function delete(string $key): void\n    {\n        unset($this->store[$key]);\n    }\n}\n\n$cache = new ArrayCache();\n$computations = 0;\n$expensive = function () use ($cache, &$computations): string {\n    $cached = $cache->get('catalog:v1');\n    if ($cached !== null) {\n        return $cached . ' (cache hit)';\n    }\n    $computations++;\n    $value = 'Catalog computed';\n    $cache->set('catalog:v1', $value, 60);\n    return $value . ' (computed)';\n};\n\necho $expensive(), PHP_EOL;\necho $expensive(), PHP_EOL;\n$cache->delete('catalog:v1'); // data changed: invalidate\necho $expensive(), PHP_EOL;\necho \"Computations: {$computations}\", PHP_EOL;",
          explanation: {
            ar: "إصابة كاش وإبطال عند تغيير: سرعة بلا ماضٍ معروض.",
            en: "Cache hit and invalidation on change: speed without displaying the past.",
          },
          expectedOutput:
            "Catalog computed (computed)\nCatalog computed (cache hit)\nCatalog computed (computed)\nComputations: 2",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: مفتاح كاش ناقص يسرب بيانات",
            en: "Security: an incomplete cache key leaks data",
          },
          body: {
            ar: "نتيجة خاصة بمستخدم بمفتاح عام تعرض لغيره؛ مفتاح يشمل هوية ونطاقًا وإصدارًا دائمًا.",
            en: "A user-specific result under a public key displays to others; keys always include identity, scope, and version.",
          },
        },
      },
      {
        title: {
          ar: "قتل `N+1` بتحميل دفعي",
          en: "Killing N+1 with batch loading",
        },
        paragraphs: {
          ar: [
            "مقالات ومؤلفوها باستعلامين: قائمة ثم مؤلفون بمعرفات مجمعة في خريطة، بدل استعلام لكل مقال. عدد استعلامات ثابت مهما كبرت قائمة، وفهارس تخدم ربطًا وبحثًا.",
            "عدّ استعلامات في تطوير وتنبيه عند تجاوز حد طلب يمنع عودة `N+1` بصمت.",
          ],
          en: [
            "Articles and their authors in two queries: the list, then authors by collected ids into a map, instead of a query per article. Query count fixed however large the list, indexes serving joins and search.",
            "Counting queries in development and alerting past a request limit prevents N+1 silently returning.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\n$pdo = new PDO('sqlite::memory:', options: [\n    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,\n    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,\n]);\n$pdo->exec('CREATE TABLE authors (id INTEGER PRIMARY KEY, name TEXT)');\n$pdo->exec('CREATE TABLE articles (id INTEGER PRIMARY KEY, author_id INTEGER, title TEXT)');\n$pdo->exec(\"INSERT INTO authors VALUES (1, 'Sara'), (2, 'Omar')\");\n$pdo->exec(\"INSERT INTO articles (author_id, title) VALUES (1, 'PHP'), (2, 'Rust'), (1, 'Go')\");\n\n$queryCount = 0;\n$articles = $pdo->query('SELECT id, author_id, title FROM articles ORDER BY id')->fetchAll();\n$queryCount++;\n\n$authorIds = array_values(array_unique(array_column($articles, 'author_id')));\n$placeholders = implode(',', array_fill(0, count($authorIds), '?'));\n$stmt = $pdo->prepare(\"SELECT id, name FROM authors WHERE id IN ({$placeholders})\");\n$stmt->execute($authorIds);\n$queryCount++;\n\n$authorsById = [];\nforeach ($stmt->fetchAll() as $author) {\n    $authorsById[(int) $author['id']] = $author['name'];\n}\n\nforeach ($articles as $article) {\n    echo \"{$article['title']} by {$authorsById[(int) $article['author_id']]}\", PHP_EOL;\n}\necho \"Queries executed: {$queryCount} for \", count($articles), ' articles', PHP_EOL;",
          explanation: {
            ar: "استعلامان ثابتان بدل واحد زائد عدد مقالات.",
            en: "Two fixed queries instead of one plus the article count.",
          },
          expectedOutput:
            "PHP by Sara\nRust by Omar\nGo by Sara\nQueries executed: 2 for 3 articles",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عدّ استعلامات كل طلب تطويريًا",
            en: "Tip: count queries per request in development",
          },
          body: {
            ar: "رقم استعلامات ظاهر في سجل تطوير يكشف `N+1` فور ظهوره قبل إنتاج.",
            en: "A visible query count in development logs exposes N+1 the moment it appears, before production.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحسين بلا قياس",
          en: "Mistake: optimizing without measurement",
        },
        body: {
          ar: "تعقيد وربما إبطاء بلا نفع؛ قس عنقًا حقيقيًا قبل وبعد.",
          en: "Complexity and possibly slowing with no benefit; measure a real bottleneck before and after.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كاش بلا إبطال مصمم",
          en: "Mistake: cache without designed invalidation",
        },
        body: {
          ar: "بيانات قديمة تعرض ماضيًا بثقة؛ مهلة وحذف كتابة ومفتاح كامل.",
          en: "Stale data displays the past confidently; TTL, delete-on-write, complete keys.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: استعلام داخل حلقة قائمة",
          en: "Mistake: a query inside a list loop",
        },
        body: {
          ar: "`N+1` ينمو مع بيانات؛ ضم أو تحميل دفعي وفهارس.",
          en: "N+1 grows with data; joins or batch loading and indexes.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: كاش مهلة قصيرة",
          en: "Exercise: a short-TTL cache",
        },
        prompt: {
          ar: "وسّع كاشًا مصغرًا بعدّ إصابات وإخفاقات واطبع نسبة إصابة بعد قراءات متكررة وإبطال واحد.",
          en: "Extend a miniature cache with hit/miss counting and print hit ratio after repeated reads and one invalidation.",
        },
        requirements: {
          ar: ["قياس نفع كاش لا افتراضه."],
          en: ["Measuring cache benefit, not assuming it."],
        },
        hint: {
          ar: "عدّادان في `get` ونسبة إصابات على مجموع.",
          en: "Two counters in get and hits over total ratio.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\nfinal class CountingCache\n{\n    /** @var array<string, mixed> */\n    private array $store = [];\n    public int $hits = 0;\n    public int $misses = 0;\n\n    public function get(string $key): mixed\n    {\n        if (array_key_exists($key, $this->store)) {\n            $this->hits++;\n            return $this->store[$key];\n        }\n        $this->misses++;\n        return null;\n    }\n\n    public function set(string $key, mixed $value): void\n    {\n        $this->store[$key] = $value;\n    }\n\n    public function delete(string $key): void\n    {\n        unset($this->store[$key]);\n    }\n}\n\n$cache = new CountingCache();\n$cache->get('k');\n$cache->set('k', 'value');\n$cache->get('k');\n$cache->get('k');\n$cache->delete('k');\n$cache->get('k');\n\n$total = $cache->hits + $cache->misses;\nprintf(\"Hits %d, misses %d, hit ratio %.0f%%%s\", $cache->hits, $cache->misses, $cache->hits / $total * 100, PHP_EOL);",
          explanation: {
            ar: "نسبة إصابة تثبت نفع كاش أو تكشف عبثه.",
            en: "Hit ratio proving cache benefit or exposing its futility.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تحميل دفعي تعليقات",
          en: "Exercise: batch-loading comments",
        },
        prompt: {
          ar: "حمّل مقالات وتعليقاتها باستعلامين وخريطة تجميع بعدد تعليقات كل مقال، واطبع عدد استعلامات.",
          en: "Load articles and their comments in two queries with a grouping map of comment counts per article; print query count.",
        },
        requirements: {
          ar: ["لا استعلام داخل حلقة مقالات."],
          en: ["No query inside an article loop."],
        },
        hint: {
          ar: "اجمع معرفات مقالات ثم `IN` واحد وعدّ بخريطة.",
          en: "Collect article ids, one IN query, count by map.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\n$pdo = new PDO('sqlite::memory:', options: [\n    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,\n    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,\n]);\n$pdo->exec('CREATE TABLE articles (id INTEGER PRIMARY KEY, title TEXT)');\n$pdo->exec('CREATE TABLE comments (id INTEGER PRIMARY KEY, article_id INTEGER)');\n$pdo->exec(\"INSERT INTO articles VALUES (1, 'PHP'), (2, 'Rust')\");\n$pdo->exec('INSERT INTO comments (article_id) VALUES (1), (1), (2)');\n\n$queries = 0;\n$articles = $pdo->query('SELECT id, title FROM articles ORDER BY id')->fetchAll();\n$queries++;\n\n$ids = array_column($articles, 'id');\n$placeholders = implode(',', array_fill(0, count($ids), '?'));\n$stmt = $pdo->prepare(\"SELECT article_id, COUNT(*) AS c FROM comments WHERE article_id IN ({$placeholders}) GROUP BY article_id\");\n$stmt->execute($ids);\n$queries++;\n\n$counts = [];\nforeach ($stmt->fetchAll() as $row) {\n    $counts[(int) $row['article_id']] = (int) $row['c'];\n}\n\nforeach ($articles as $article) {\n    echo \"{$article['title']}: \", $counts[(int) $article['id']] ?? 0, ' comments', PHP_EOL;\n}\necho \"Queries: {$queries}\", PHP_EOL;",
          explanation: {
            ar: "تجميع دفعي يبقي استعلامات ثابتة مهما كبرت قائمة.",
            en: "Batch grouping keeps queries fixed however large the list.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قياس نسب مئوية وتنميط قبل أي تحسين.",
      "`OPcache` إنتاجي إلزامي وإبطال نشر واعٍ.",
      "كاش بمفتاح كامل ومهلة وإبطال ونسبة إصابة مقاسة.",
      "`N+1` يقتل بضم أو دفعي وفهارس وخطة تنفيذ.",
      "`JIT` وأصول بقياس تطبيق لا انطباع عام.",
    ],
    takeawaysEn: [
      "Percentile measurement and profiling before any optimization.",
      "Production OPcache mandatory with conscious deploy invalidation.",
      "Cache with complete keys, TTL, invalidation, measured hit ratio.",
      "N+1 killed by joins or batching, indexes, execution plans.",
      "JIT and assets by application measurement, not general impression.",
    ],
    glossary: [
      {
        term: "OPcache",
        definition: {
          ar: "ذاكرة بايت كود مترجم مشتركة تلغي إعادة تحليل ملفات.",
          en: "Shared compiled-bytecode memory eliminating file re-parsing.",
        },
      },
      {
        term: "Profiling",
        definition: {
          ar: "قياس توزيع وقت وذاكرة على دوال واستعلامات طلب.",
          en: "Measuring time and memory distribution across request functions and queries.",
        },
      },
      {
        term: "N+1 Problem",
        definition: {
          ar: "استعلام قائمة ثم استعلام لكل عنصر ينمو مع بيانات.",
          en: "A list query then a query per item growing with data.",
        },
      },
      {
        term: "TTL",
        definition: {
          ar: "مهلة حياة قيمة كاش قبل انتهاء وإعادة حساب.",
          en: "A cache value's lifetime before expiry and recomputation.",
        },
      },
      {
        term: "JIT",
        definition: {
          ar: "مترجم مسارات ساخنة لكود آلة وقت تشغيل.",
          en: "A compiler of hot paths to machine code at runtime.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// Sanad Academy — PHP course demo: measure, then optimize.\n$start = microtime(true);\n$total = 0;\nfor ($i = 1; $i <= 100000; $i++) {\n    $total += $i;\n}\nprintf(\"Sum %d in %.2f ms%s\", $total, (microtime(true) - $start) * 1000, PHP_EOL);\necho 'Rule: profile first, optimize the measured bottleneck.', PHP_EOL;",
    quiz: [
      {
        questionAr:
          "صفحة بطيئة حسن مطور حلقة حسابية أسبوعًا وبقيت بطيئة، وتنميط أظهر استعلامًا 90% وقت. الدرس؟",
        questionEn:
          "A slow page's developer optimized a compute loop for a week and it stayed slow; profiling showed a query at 90% of time. The lesson?",
        optionsAr: [
          "حلقة تحتاج تحسينًا أعمق",
          "قياس وتنميط قبل تحسين؛ عنق حقيقي غالبًا بيانات أو شبكة لا حدس",
          "خادم أضخم فورًا",
          "كاش كل شيء بلا قياس",
        ],
        optionsEn: [
          "The loop needs deeper optimization",
          "Measure and profile before optimizing; the real bottleneck is usually data or network, not intuition",
          "A bigger server immediately",
          "Caching everything without measurement",
        ],
        answer: 1,
        explanationAr: "أكبر عنق مقاس وحده يستحق جهد تحسين.",
        explanationEn:
          "Only the largest measured bottleneck deserves optimization effort.",
      },
      {
        questionAr:
          "قائمة 100 مقال تنفذ 101 استعلام مؤلفين وتتباطأ مع نمو محتوى. الإصلاح؟",
        questionEn:
          "A 100-article list executes 101 author queries and slows as content grows. The fix?",
        optionsAr: [
          "كاش صفحة كاملة فقط بلا إبطال",
          "تقليل مقالات صفحة لعشرة وإخفاء مشكلة",
          "ضم أو تحميل دفعي بمعرفات مجمعة وفهارس، استعلامات ثابتة",
          "خادم قاعدة أضخم فقط",
        ],
        optionsEn: [
          "Full-page cache only without invalidation",
          "Reducing page to ten articles, hiding the problem",
          "Join or batch loading by collected ids plus indexes, fixed query count",
          "Only a bigger database server",
        ],
        answer: 2,
        explanationAr: "`N+1` بنيوي يعالج بنيويًا لا بحجم عتاد.",
        explanationEn:
          "Structural N+1 is cured structurally, not by hardware size.",
      },
      {
        questionAr: "كاش كتالوج يعرض أسعارًا قديمة بعد تحديثها بيوم. نقص تصميم؟",
        questionEn:
          "A catalog cache shows old prices a day after updating them. The design gap?",
        optionsAr: [
          "كاش أكبر حجمًا",
          "مهلة أطول لاستقرار",
          "حذف كاش نهائيًا دائمًا",
          "إبطال عند كتابة أو مهلة قصيرة مقبولة ومفتاح إصدار مصمم مسبقًا",
        ],
        optionsEn: [
          "Larger cache size",
          "Longer TTL for stability",
          "Deleting cache permanently always",
          "Delete-on-write or acceptable short TTL and versioned keys designed ahead",
        ],
        answer: 3,
        explanationAr: "كاش بلا إبطال خطأ صحية مؤجل مهما سرّع.",
        explanationEn:
          "Cache without invalidation is a deferred correctness bug however fast.",
      },
      {
        questionAr: "إنتاج بلا `OPcache` يعيد ترجمة ملفات إطار كل طلب. الحكم؟",
        questionEn:
          "Production without OPcache recompiles framework files every request. The verdict?",
        optionsAr: [
          "تفعيل وضبط `OPcache` إلزامي عمليًا وإبطال واعٍ عند نشر",
          "طبيعي في نموذج طلب قصير",
          "يعالج بكاش تطبيق فقط",
          "`JIT` يغني عنه دائمًا",
        ],
        optionsEn: [
          "Enabling and tuning OPcache is practically mandatory with conscious deploy invalidation",
          "Normal in the short-request model",
          "Cured by application cache only",
          "JIT always replaces it",
        ],
        answer: 0,
        explanationAr: "بايت كود مخزن يلغي كلفة ترجمة متكررة بلا أي مقابل.",
        explanationEn:
          "Cached bytecode removes repeated compilation cost with no downside.",
      },
    ],
  },
];
