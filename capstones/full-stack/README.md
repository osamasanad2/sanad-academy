# مشروع ختامي: واجهة مهام REST (Full-Stack)

نفّذ نقاط النهاية في `server.mjs` بلا تبعيات: `GET /health`، وإنشاء
المهام وسردها وتحديثها وحذفها كما تصف تعليقات الملف، مع تحقق من
المدخلات (400 لعنوان فارغ، و404 لمهمة غائبة). ثم اربط واجهتك الأمامية
بها واستبدل التخزين الذاكري بقاعدة بيانات حقيقية (PostgreSQL مثلًا) في
نسختك المنشورة، مع مصادقة وصلاحيات قبل أي بيانات مستخدمين حقيقية.

التحقق: `node --test tests/*.test.mjs` ثم ادفع ليعمل التصحيح الآلي.
لا تضع أسرارًا أو كلمات مرور في المستودع أبدًا.

# Capstone: REST Tasks API (Full-Stack, English)

Implement the endpoints in `server.mjs` with no dependencies:
`GET /health`, plus task create/list/update/delete as the file comments
describe, with input validation (400 for an empty title, 404 for a
missing task). Then connect your frontend and replace in-memory storage
with a real database (for example PostgreSQL) in your deployed version,
with authentication and authorization before any real user data.

Verify with `node --test tests/*.test.mjs`, then push for auto-grading.
Never put secrets or passwords in the repository.
