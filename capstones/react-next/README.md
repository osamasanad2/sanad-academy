# مشروع ختامي: تطبيق مهام React/Next

أكمل منطق المهام النقي في `src/lib/tasks.js` (إضافة بلا عنوان فارغ، وقلب
حالة دون تعديل الأصل، وتصفية، وإحصاءات)، ثم ابنِ واجهة Next.js في
`app/page.jsx` تستخدمه: نموذج إضافة بـlabel، وأزرار تصفية
الكل/النشطة/المنجزة، وقائمة مهام، وحالة فارغة واضحة، وحفظ محلي اختياري.

التحقق: `node --test tests/*.test.mjs` (بلا تبعيات؛ اختبارات المنطق
وبنية الصفحة). لتشغيل Next فعليًا أنشئ تطبيق Next.js في مستودعك وانقل
`src/lib` و`app` إليه، ثم انشره برابط عام.

# Capstone: React/Next Task App (English)

Complete the pure task logic in `src/lib/tasks.js` (add with empty-title
rejection, immutable toggle, filtering, stats), then build the Next.js UI
in `app/page.jsx` using it: an add form with a label, all/active/done
filter buttons, a task list, a clear empty state, and optional local
persistence.

Verify with `node --test tests/*.test.mjs` (dependency-free logic and page
structure tests). To run Next for real, create a Next.js app in your
repository, move `src/lib` and `app` into it, and deploy at a public link.
