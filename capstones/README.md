# المشاريع الختامية القابلة للتصحيح الآلي (Auto-Graded Capstones)

قوالب بداية باختبارات آلية بلا تبعيات (Node.js فقط) لمسار الويب، ومواصفات
وسلالم تقييم لكل التخصصات الأخرى في صفحة المسارات الموجهة `/paths`
وبياناتها `apps/web/src/data/guided-paths.ts`.

## كيف تستخدم قالبًا؟

1. انسخ مجلد القالب إلى مستودع GitHub جديد خاص بك (اجعل `.github` في جذر مستودعك).
2. نفّذ متطلبات README القالب وملفات TODO.
3. شغّل محليًا: `node --test tests/*.test.mjs`
4. ادفع إلى GitHub؛ يعمل سير عمل `grade.yml` ويصحح تلقائيًا عند كل دفع.

الاختبارات الخضراء شرط لازم لا كافٍ: سلّم التقييم في صفحة المسار يقيّم أيضًا
جودة التنظيم والتوثيق والأمان والإتاحة. لا تدّعِ شهادة موثقة خادميًا قبل أن
تكون حية فعلًا.

## التغطية

| التخصص                    | قالب بداية + اختبارات آلية       | مواصفة + سلّم 100 |
| ------------------------- | -------------------------------- | ---------------- |
| تطوير الويب (HTML/CSS/JS) | `web-foundations/` (8 اختبارات)  | نعم              |
| React/Next                | `react-next/` (6 اختبارات)       | نعم              |
| Full-Stack (REST)         | `full-stack/` (3 اختبارات تكامل) | نعم              |
| باقي التخصصات الـ14       | مواصفة قالب في بيانات المسار     | نعم، لكل مسار    |

المجموع: 17 مسارًا موجهًا، 3 قوالب مصححة آليًا بـ17 اختبارًا، و17 مواصفة
مشروع ختامي بسلّم 100 نقطة.

---

# Auto-Graded Capstones (English)

Dependency-free starter templates (Node.js only) for the web path, plus a
spec and 100-point rubric for every other specialization on the guided
paths page (`/paths`, data in `apps/web/src/data/guided-paths.ts`).

Copy a template folder into your own new GitHub repository (with `.github`
at your repository root), implement the TODOs, run
`node --test tests/*.test.mjs`, and push: the `grade.yml` workflow grades
automatically on every push. Green tests are necessary, not sufficient:
the path rubric also grades organization, documentation, security, and
accessibility. Do not claim a server-verified certificate before it is
actually live.

Coverage: 17 guided paths, 3 auto-graded templates with 17 tests, and 17
capstone specs with 100-point rubrics.
