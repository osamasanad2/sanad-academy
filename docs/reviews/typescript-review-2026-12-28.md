# تدقيق كورس TypeScript مقابل خطة هندسة البرمجيات — 2026-12-28

المرجع: خطة تصميم مسار هندسة البرمجيات ولغات البرمجة المعتمدة 2026-12-28 (أنواع متقدمة، strict/tsconfig، narrowing، decorators بمدخل، تكامل React/Node، صفحة لماذا/متى). JavaScript يُدقَّق في موجة Full Stack فلم يُكرَّر هنا.
النطاق: الكورس الحي على `main` (25 درسًا في 3 وحدات).
القاعدة: لا كسر ترتيب منشور أو روابط أو فيديوهات؛ الإضافة درس جديد قبل المشروع الختامي.

## جدول التغطية قبل/بعد (دليل: slug الدرس + عدد مرات الذكر)

| الموضوع المطلوب | قبل | الدليل قبل | بعد |
|---|---|---|---|
| union/intersection/generics | ✅ قوي | `typescript-unions-narrowing`، `typescript-generics-constraints`؛ union×203، intersection×20، generic×83 | ✅ |
| utility/conditional/mapped | ✅ قوي | `typescript-utility-types`، `typescript-mapped-types`، `typescript-conditional-types-infer`، `typescript-template-literal-types`؛ Partial×42، infer×162 | ✅ |
| strict وtsconfig | ✅ قوي | `typescript-setup-tsconfig`؛ strict×153، tsconfig×78، noUncheckedIndexedAccess×35، verbatimModuleSyntax×25 | ✅ |
| narrowing | ✅ قوي | `typescript-unions-narrowing`؛ narrowing×34، discriminated×33، type predicate×17 | ✅ + asserts |
| decorators بمدخل | ❌ غائب تمامًا | decorator×0، experimentalDecorators×0 | ✅ درس جديد |
| تكامل React/Node | ✅ قوي | `typescript-react-nextjs-patterns`، `typescript-nodejs-api-contracts`، `typescript-openapi-type-generation`؛ React×97، Node×159 | ✅ |
| لماذا/متى تُستخدم | ⚠️ ضمني في الدرس الأول | ملخص الدرس الأول عن التصنيف البنيوي ومحو الأنواع، بلا صفحة قرار صريحة | ✅ جدول قرار ختامي |
| دوال تأكيد asserts | ❌ غائب | asserts×0 | ✅ درس جديد |

## ما سُدّ

درس جديد `typescript-decorators-why-when` قبل `typescript-capstone-typed-lms-client` (الكورس 25 ← 26 درسًا): صفحة قرار لماذا/متى بجدول، مزخرفات TC39 القياسية بمثال مزخرف دالة عام يحفظ التوقيع، خريطة الصيغة القديمة experimentalDecorators وأطرها (Angular/NestJS/TypeORM) وreflect-metadata، دوال تأكيد asserts عند حدود البيانات، وحدود محو الأنواع مع React/Node. بمعايير المنصة كاملة: ثنائي اللغة، أهداف، 5 أقسام بكود ومخرجات وجدول وتنبيه، أخطاء شائعة، تمرينان، خلاصات، مصطلحات، اختبار 4 أسئلة.

## ملاحظة قائمة قبل المراجعة (لم تُلمس)

slug مكرر `typescript-openapi-type-generation` يظهر مرتين في `unit-3-part-1.ts` (درسا `ts-core`/`ts-architecture` المجاوران يوحيان بدمج دفعات). إعادة التسمية قد تكسر روابط/فيديوهات منشورة، فتحتاج قرار Dam: أيّهما صاحب الرابط الحي، وما slug البديل للثاني.

## فجوات متبقية (موجة لاحقة)

- فيديو للدرس الجديد.
- مزخرفات خصائص/كلاسات بعمق أكبر وبيانات metadata عمليًا إن طلب Dam توسعة.
- حسم slug المكرر أعلاه.
