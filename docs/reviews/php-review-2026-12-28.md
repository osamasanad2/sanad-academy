# تدقيق كورس PHP مقابل خطة هندسة البرمجيات — 2026-12-28

المرجع: خطة تصميم مسار هندسة البرمجيات ولغات البرمجة المعتمدة 2026-12-28 (بند PHP/Laravel: Composer، PDO/MySQL، دورة طلب HTTP، أمان، اختبار ونشر وأداء + صفحة لماذا/متى/نظام بيئي لكل لغة).
النطاق: الكورس الحي على `main` (21 درسًا في 3 وحدات) + صلة Laravel (21 درسًا) قراءةً فقط.
القاعدة: لا كسر ترتيب منشور أو روابط أو فيديوهات؛ الإضافة درس جديد قبل المشروع الختامي.

## جدول التغطية قبل/بعد (دليل: slug الدرس + عدد مرات الذكر في ملفات الكورس)

| الموضوع المطلوب | قبل | الدليل قبل | بعد |
|---|---|---|---|
| Composer وPSR وautoload | ✅ قوي | `php-toolchain-composer`، `php-composer-packages-frameworks`؛ Composer×139، PSR×92، PSR-4×33، autoload×39 | ✅ + PSR-12 |
| PSR-12 أسلوب شيفرة | ❌ غائب | PSR-12×0 | ✅ درس جديد |
| PDO/MySQL وعبارات مهيأة | ✅ قوي جزئيًا | `php-pdo-prepared-transactions`؛ PDO×199، prepared×29، لكن MySQL×11 فقط وبلا utf8mb4/تعطيل محاكاة | ✅ خصوصيات MySQL |
| دورة طلب HTTP | ✅ قوي | `php-mental-model`، `php-http-forms-validation`، `php-routing-mvc`؛ HTTP×131 | ✅ |
| جلسات وأمان XSS/CSRF/تجزئة | ✅ قوي | `php-sessions-auth-csrf`، `php-web-security`؛ CSRF×109، XSS×55، password_hash×23، session_regenerate×3، SameSite×12 | ✅ |
| OOP حديث وأنواع | ✅ قوي | `php-oop-interfaces-traits-enums`؛ enum×54، readonly×77، strict_types×149 | ✅ + readonly class |
| سمات Attributes #[...] | ⚠️ ذكر بلا صيغة | attribute×8، `#[`×0 | ✅ درس جديد بانعكاس |
| استدعاء درجة أولى / خطافات 8.4 | ❌ غائب | كلاهما ×0 | ✅ درس جديد |
| اختبار ونشر وأداء | ✅ قوي | `php-phpunit-testing`، `php-performance-opcache`، `php-deployment-fpm-docker-ci`؛ PHPUnit×28، OPcache×39 | ✅ |
| لماذا/متى/نظام بيئي وعلاقة Laravel | ⚠️ في الدرس الأول فقط | `php-mental-model` مقارنة Node/Django؛ Laravel×19 متناثرة | ✅ درس قرار ختامي + جدول مقارنة |

## ما سُدّ

درس جديد `php-ecosystem-why-when-modern-features` قبل `php-capstone-project` (الكورس 21 ← 22 درسًا، ترتيب القائم وروابطه كما هي): خريطة قرار PHP صِرفة/Laravel/Symfony/WordPress/لغة أخرى، PSR-12 وفرض الأسلوب آليًا، سمات `#[Route]` بالانعكاس، `readonly class` واستدعاء الدرجة الأولى وخطافات PHP 8.4، ضبط PDO/MySQL الآمن (utf8mb4، تعطيل المحاكاة، أخطاء استثنائية)، وعلاقة Laravel بما دُرس. بمعايير المنصة: عربي+إنجليزي، أهداف، 6 أقسام بكود ومخرجات، جدول، تنبيه أمان، أخطاء شائعة، تمرينان، خلاصات، مصطلحات، اختبار 4 أسئلة.

## فجوات متبقية (موجة لاحقة)

- فيديو مقدمة/درس للدرس الجديد (خارج نطاق فرع المحتوى النصي).
- تعميق Swoole/RoadRunner/FrankenPHP كنموذج تنفيذ بديل (ذُكرت حدوده فقط).
- ترجمة/مراجعة بشرية للعربية في الدرس الجديد قبل النشر العام إن رغب Dam.
