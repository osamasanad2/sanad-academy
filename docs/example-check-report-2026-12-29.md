# تقرير فحص الأمثلة — 29 ديسمبر 2026

فحص آلي بأداة `apps/web/scripts/check-examples.mjs` (انظر `docs/example-checker.md`):
أمثلة Python/JavaScript ذات `expectedOutput` حرفي فقط، كل مثال وحده في عملية معزولة
(بيئة نظيفة، مجلد مؤقت فارغ، مهلة 10 ثوانٍ، توازٍ 4). بيئة القياس: Node 24،
Python 3.12 مع numpy/pandas/matplotlib/scipy/plotly مثبّتة، وبدون
scikit-learn/torch/cv2/django/streamlit — لذلك أعداد `missing-env` مرتبطة بالجهاز.

## الادعاء مقابل القياس

- ادعاء تقرير المراجعة: طابق 1520 من 2240 مثالًا مخرجه من أول محاولة.
- قياسنا قبل أي إصلاح على `origin/main` ‏(`ad37d3d`): **1532 من 2240**.
  المقام مطابق تمامًا (2240)، والفرق +12 يُفسَّر باختلاف البيئة والمهلة والتوازي
  (استيرادات ثقيلة كـpandas/matplotlib تتجاوز مهلات قصيرة تحت التوازي على جهاز صغير).
- بعد الإصلاح: **1904 من 2239** ناجحًا حرفيًا.
  المقام نقص واحدًا: مثال cron في mlops كان مصنّفًا `python` خطأً فأعيد تصنيفه `bash`.

## الأرقام قبل/بعد مصنّفة

| التصنيف | قبل | بعد |
|---|---:|---:|
| ناجح حرفيًا (`pass`) | 1532 | 1904 |
| بيئة ناقصة (حزمة/خادم/متصفح) (`missing-env`) | 218 | 237 |
| مهلة (`timeout`) | 5 | 3 |
| ناتج متغير (`variable-output`) | 32 | 23 |
| مخرج جزئي (`partial-output`) | 226 | 4 |
| ناقص لا يعمل وحده (`incomplete`) | 194 | 64 |
| خطأ حقيقي (`real-error`) | 33 | 4 |
| المجموع | 2240 | 2239 |

ملاحظة قياس: أعداد `timeout` حساسة لحمل الجهاز (1–3 بين تشغيلين متتاليين؛
المتبقي الثابت خادم Node تعليمي لا ينتهي قصدًا). بقية الأعداد مستقرة.

## ما أُصلح

- **مخرج جزئي (223 مثالًا):** أكمل `expectedOutput` إلى المخرج الحرفي الكامل بعد
  التحقق بتشغيلين ثابتين (agile/soc/cloud/ethical وغيرها). بقي 4 جزئيًا لأن مخرجها
  يحمل مسارًا مؤقتًا/زمنًا/معرّف عملية لا يصح تثبيته حرفيًا.
- **أخطاء حقيقية:** أرقام موثقة خاطئة صُححت (منها أخطاء التقرير الثلاثة:
  data-analysis ‏std 280.0/iqr 35.0/cv 1.34، وcomputer-vision ‏receptive field ‏18،
  وgenerative-ai انتباه 80.01%)، وأخطاء كود صُححت في الكود نفسه (عتبة top-p،
  شريحة مرشح الحواف، صيغة كلفة serverless، تقريب cache، `require` داخل ESM في
  rest-openapi، استيراد NinjaAPI وBASE_DIR في django، نقطة توقف debugger معلّقة،
  تسجيل logging إلى stdout).
- **أمثلة ناقصة جُعلت تعمل وحدها:** مقدمات صريحة (استيرادات وبيانات القسم السابق)
  في data-visualization/machine-learning، وبدائل لعب صغيرة موثقة بتعليق
  (toy stand-ins) لرسوم generative-ai/web-security/data-engineering/javascript
  وغيرها، مع استدعاءات عرض وطباعة حرفية. generative-ai صار 63/63،
  وdata-analysis ‏40/40 في تشغيل مستهدف (مهلتان عابرتان تحت الحمل في التشغيل الكامل).
- **متغيرات مبذورة بأرقام خاطئة** صُحح مخرجها؛ وترتيب مجموعة في سياسة SSRF صار مرتبًا.

## المتبقي مصنّفًا (لا بند صامت)

- **بيئة ناقصة (237):** أغلبها حزم غير مثبّتة في بيئة الفحص
  (torch في deep-learning/computer-vision، sklearn في machine-learning، django/ninja،
  cv2، cryptography، playwright/pytest) أو خوادم/متصفح. هذه ليست أخطاء محتوى بذاتها؛
  تثبيت الحزم في بيئة فحص مخصصة يحوّل أغلبها إلى ناجح/قابل للتحقق.
- **ناقص لا يعمل وحده (64):** mongodb ‏54 (أوامر mongosh
  `db.*` تحتاج خادم MongoDB)، django ‏9 (مقاطع ملفات مشروع ومخرجها نص طرفية/curl)،
  nodejs ‏1 (اختبار تكامل يستورد ملف مشروع). لم تُخفَ بإعادة تسمية اللغة.
- **خطأ حقيقي (4):** mongodb ‏3 (`use`/`show` صياغة mongosh
  لا JavaScript) وjavascript ‏1 (رسم متعدد الملفات في كتلة واحدة).
- **متغير (23) وجزئي (4) ومهلة (3):**
  توقيت/عشوائية/منافذ/مسارات مؤقتة شرعية، وخادم تعليمي لا ينتهي.
- **angular وlaravel:** صفر أمثلة Python/JavaScript ذات مخرج حرفي (أمثلتهما
  TypeScript/PHP خارج نطاق هذا الفاحص) — لا يعني ذلك سلامة أمثلتهما، بل غياب تغطية.

## لكل كورس — العاجلة (7)

| الكورس | قبل: مجموع | قبل: ناجح | بعد: مجموع | بعد: ناجح | المتبقي مصنّفًا |
|---|---:|---:|---:|---:|---|
| angular | 0 | 0 | 0 | 0 | — |
| django | 55 | 0 | 55 | 0 | missing-env=46 incomplete=9 |
| laravel | 0 | 0 | 0 | 0 | — |
| ccna | 3 | 0 | 3 | 1 | missing-env=2 |
| data-analysis | 40 | 33 | 40 | 38 | timeout=2 |
| generative-ai | 63 | 21 | 63 | 63 | — |
| computer-vision | 40 | 7 | 40 | 16 | missing-env=24 |

## لكل كورس — المهمة (46)

| الكورس | قبل: مجموع | قبل: ناجح | بعد: مجموع | بعد: ناجح | المتبقي مصنّفًا |
|---|---:|---:|---:|---:|---|
| css | 0 | 0 | 0 | 0 | — |
| nextjs | 0 | 0 | 0 | 0 | — |
| nodejs | 15 | 2 | 15 | 4 | timeout=1 variable-output=9 incomplete=1 |
| rest-openapi | 21 | 17 | 21 | 20 | missing-env=1 |
| git-github | 1 | 1 | 1 | 1 | — |
| cpp | 0 | 0 | 0 | 0 | — |
| csharp | 0 | 0 | 0 | 0 | — |
| go | 0 | 0 | 0 | 0 | — |
| rust | 0 | 0 | 0 | 0 | — |
| tauri | 0 | 0 | 0 | 0 | — |
| php | 0 | 0 | 0 | 0 | — |
| networking-fundamentals | 15 | 14 | 15 | 14 | variable-output=1 |
| ccnp | 1 | 0 | 1 | 0 | missing-env=1 |
| linux | 0 | 0 | 0 | 0 | — |
| cybersecurity-foundations | 23 | 21 | 23 | 23 | — |
| web-security | 32 | 8 | 32 | 29 | missing-env=3 |
| ethical-security-labs | 23 | 0 | 23 | 22 | partial-output=1 |
| soc-incident-response | 48 | 11 | 48 | 47 | variable-output=1 |
| cloud-security | 25 | 4 | 25 | 25 | — |
| postgresql | 0 | 0 | 0 | 0 | — |
| computational-thinking | 36 | 36 | 36 | 36 | — |
| mongodb | 59 | 0 | 59 | 0 | missing-env=2 incomplete=54 real-error=3 |
| data-visualization | 64 | 25 | 64 | 60 | missing-env=4 |
| tableau | 0 | 0 | 0 | 0 | — |
| machine-learning | 63 | 1 | 63 | 9 | missing-env=53 variable-output=1 |
| natural-language-processing | 63 | 63 | 63 | 62 | variable-output=1 |
| mlops | 37 | 27 | 36 | 28 | missing-env=6 variable-output=2 |
| aws | 1 | 0 | 1 | 0 | missing-env=1 |
| azure | 0 | 0 | 0 | 0 | — |
| docker | 0 | 0 | 0 | 0 | — |
| ci-cd | 0 | 0 | 0 | 0 | — |
| kubernetes | 0 | 0 | 0 | 0 | — |
| terraform | 0 | 0 | 0 | 0 | — |
| agile | 48 | 3 | 48 | 48 | — |
| software-testing | 48 | 33 | 48 | 36 | missing-env=12 |
| android-kotlin | 0 | 0 | 0 | 0 | — |
| ui-ux-design | 10 | 0 | 10 | 10 | — |
| data-science | 61 | 61 | 61 | 61 | — |
| business-intelligence | 38 | 38 | 38 | 38 | — |
| data-engineering | 20 | 1 | 20 | 8 | missing-env=12 |
| google-cloud | 4 | 0 | 4 | 1 | missing-env=3 |
| site-reliability-engineering | 63 | 63 | 63 | 63 | — |
| object-oriented-programming | 63 | 63 | 63 | 63 | — |
| design-patterns | 63 | 63 | 63 | 63 | — |
| software-architecture | 63 | 62 | 63 | 62 | variable-output=1 |
| system-design | 21 | 21 | 21 | 21 | — |

## لكل كورس — التحسين (28)

| الكورس | قبل: مجموع | قبل: ناجح | بعد: مجموع | بعد: ناجح | المتبقي مصنّفًا |
|---|---:|---:|---:|---:|---|
| javascript | 87 | 67 | 87 | 79 | missing-env=7 real-error=1 |
| react | 0 | 0 | 0 | 0 | — |
| python | 79 | 64 | 79 | 71 | missing-env=3 variable-output=5 |
| java | 0 | 0 | 0 | 0 | — |
| typescript | 0 | 0 | 0 | 0 | — |
| vue | 0 | 0 | 0 | 0 | — |
| flutter | 0 | 0 | 0 | 0 | — |
| react-native | 0 | 0 | 0 | 0 | — |
| sql | 0 | 0 | 0 | 0 | — |
| computer-science-foundations | 54 | 52 | 54 | 53 | partial-output=1 |
| database-fundamentals | 2 | 1 | 2 | 2 | — |
| algorithms | 66 | 66 | 66 | 66 | — |
| data-structures | 63 | 63 | 63 | 63 | — |
| discrete-math | 63 | 63 | 63 | 63 | — |
| linear-algebra | 63 | 63 | 63 | 63 | — |
| operating-systems | 32 | 16 | 32 | 30 | partial-output=2 |
| cryptography | 28 | 18 | 28 | 19 | missing-env=7 variable-output=2 |
| power-bi | 0 | 0 | 0 | 0 | — |
| deep-learning | 72 | 7 | 72 | 23 | missing-env=49 |
| cloud-fundamentals | 26 | 1 | 26 | 26 | — |
| test-automation | 2 | 0 | 2 | 1 | missing-env=1 |
| ios-swift | 0 | 0 | 0 | 0 | — |
| compilers | 29 | 8 | 29 | 29 | — |
| software-engineering | 54 | 54 | 54 | 54 | — |
| computer-architecture | 84 | 84 | 84 | 84 | — |
| logic | 72 | 72 | 72 | 72 | — |
| probability-statistics | 63 | 63 | 63 | 63 | — |
| calculus | 71 | 71 | 71 | 71 | — |

## لكل كورس — خارج قوائم التقرير

| الكورس | قبل: مجموع | قبل: ناجح | بعد: مجموع | بعد: ناجح | المتبقي مصنّفًا |
|---|---:|---:|---:|---:|---|
| html | 0 | 0 | 0 | 0 | — |
