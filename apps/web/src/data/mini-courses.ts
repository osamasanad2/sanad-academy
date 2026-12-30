// Mini courses: short, fast-watch AI courses shown at the start of the
// platform (after HTML). Content mirrors the produced lesson videos in
// sanad-academy-video (videos/mini-*); each lesson has an intro video first.
// YouTube IDs are added in lesson-videos.ts under the "mini-<slug>" key when
// uploaded; until then the lesson page shows a "video coming soon" slot.
// Full written explanations live in mini-content/ and attach below.

import type { MiniLessonBody } from "./mini-content/types";
import { aiDesignBodies } from "./mini-content/ai-design";
import { aiIncomeBodies } from "./mini-content/ai-income";
import { aiWebsiteBodies } from "./mini-content/ai-website";
import { antigravityBodies } from "./mini-content/antigravity";
import { automationBodies } from "./mini-content/automation";
import { claudeCodeBodies } from "./mini-content/claude-code";
import { claudeCodeExpansionBodies } from "./mini-content/claude-code-expansion";
import { vibeCodingBodies } from "./mini-content/vibe-coding";
import { vibeCodingExpansionBodies } from "./mini-content/vibe-coding-expansion";

export type { MiniLessonBody } from "./mini-content/types";

export type MiniLesson = {
  slug: string;
  /** مستوى الدرس داخل البرنامج المكثف (تمهيدي/مبتدئ/متوسط/متقدم/احترافي) */
  levelAr?: string;
  levelEn?: string;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  objectivesAr: string[];
  objectivesEn: string[];
  keyPointsAr: string[];
  keyPointsEn: string[];
  exerciseAr: string;
  exerciseEn: string;
  body?: MiniLessonBody;
};

export type MiniCourse = {
  slug: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  lessons: MiniLesson[];
};

export const miniCourses: MiniCourse[] = [
  {
    slug: "vibe-coding",
    titleAr: "فايب كودينج",
    titleEn: "Vibe Coding",
    descriptionAr:
      "المنهج العام للبرمجة بالمحادثة بأي أداة ذكاء اصطناعي في 16 درسًا بمستويات متدرجة: من الفكرة والمواصفة وهندسة البرومبت إلى الواجهة والخادم وقاعدة البيانات والمصادقة والاختبار والأمن وإعادة الهيكلة والوكلاء المتعددين والنشر والمراقبة، مع مشاريع Portfolio وتقييم ختامي. يرتبط صراحة بكورسات HTML وCSS وJavaScript وBackend في المنصة. (لبناء موقعك الشخصي خطوة بخطوة راجع برنامج «موقع بالذكاء الاصطناعي».)",
    descriptionEn:
      "The general method of coding by chatting with any AI tool, in 16 leveled lessons: from idea, specification, and prompt engineering to frontend, backend, databases, authentication, testing, security, refactoring, multi-agent work, deployment, and monitoring, with portfolio projects and a final assessment. Explicitly linked to the platform HTML, CSS, JavaScript, and backend courses.",
    lessons: [
      {
        slug: "intro",
        levelAr: "تمهيدي",
        levelEn: "Orientation",
        titleAr: "ما هو فايب كودينج؟ ولماذا يهمك؟",
        titleEn: "What is vibe coding and why does it matter?",
        summaryAr:
          "خارطة 16 درسًا بمستويات متدرجة: من الفكرة والمواصفة إلى تطبيق كامل منشور ومراقب ومشاريع Portfolio.",
        summaryEn:
          "A 16-lesson leveled map: from idea and specification to a full published, monitored app and portfolio projects.",
        objectivesAr: [
          "ما فايب كودينج وحدوده بصدق مقابل البرمجة التقليدية",
          "مستويات البرنامج من المبتدئ إلى الاحترافي ومشاريعه",
          "ربط البرنامج بكورسات HTML وCSS وJavaScript وBackend",
          "قاعدة عدم الاعتماد الأعمى على الكود المولّد",
        ],
        objectivesEn: [
          "What vibe coding is and its honest limits versus traditional coding",
          "The program levels from beginner to professional and its projects",
          "How it links to the HTML, CSS, JavaScript, and backend courses",
          "The rule of never blindly trusting generated code",
        ],
        keyPointsAr: [
          "نتيجة عملية في وقت قصير",
          "أساس صحيح قبل التعمق",
          "تمرين فوري في كل درس",
        ],
        keyPointsEn: [
          "A practical result quickly",
          "A sound base before going deeper",
          "An instant exercise in every lesson",
        ],
        exerciseAr:
          "اختر مشروعًا صغيرًا واحدًا ستكمل به البرنامج، واكتب هدفه وجمهوره في سطرين.",
        exerciseEn:
          "Pick one small project to carry through the program and write its goal and audience in two lines.",
      },
      {
        slug: "what-is-vibe-coding",
        levelAr: "مبتدئ",
        levelEn: "Beginner",
        titleAr: "ما هو فايب كودينج؟ ابدأ من جوالك",
        titleEn: "What is vibe coding? Start from your phone",
        summaryAr:
          "تصف ما تريد بلغة طبيعية فيبني الذكاء الاصطناعي الكود وأنت تراجع وتوجّه.",
        summaryEn:
          "Describe what you want in natural language; AI writes the code while you review and steer.",
        objectivesAr: [
          "معنى فايب كودينج وأصل المصطلح",
          "الفرق عن البرمجة التقليدية",
          "ما تحتاجه للبدء من الجوال",
          "كتابة أول طلب ناجح لبناء صفحة",
        ],
        objectivesEn: [
          "What vibe coding means and where the term came from",
          "How it differs from traditional coding",
          "What you need to start from your phone",
          "Writing your first successful page request",
        ],
        keyPointsAr: [
          "تصف الهدف بلغة عادية واضحة",
          "النموذج يكتب الكود وينظم الملفات",
          "تراجع النتيجة وتطلب تعديلات محددة",
          "تتعلم المفاهيم أثناء البناء",
        ],
        keyPointsEn: [
          "Describe the goal in clear plain language",
          "The model writes code and organizes files",
          "Review the result and request specific changes",
          "Learn concepts while building",
        ],
        exerciseAr:
          "اكتب وصف مشروع صغير، اطلب نسخة أولى، ثم عدّل شيئًا واحدًا ولاحظ الفرق.",
        exerciseEn:
          "Describe a small project, request a first version, then change one thing and notice the difference.",
      },
      {
        slug: "idea-to-spec",
        levelAr: "مبتدئ",
        levelEn: "Beginner",
        titleAr: "من الفكرة إلى مواصفة قابلة للبناء",
        titleEn: "From idea to a buildable specification",
        summaryAr:
          "مواصفة صفحة واحدة: مستخدم ومشكلة وميزات إصدار أول و«لن نبني الآن» ومعايير قبول قابلة للاختبار.",
        summaryEn:
          "A one-page spec: user, problem, version-one features, a not-now list, and testable acceptance criteria.",
        objectivesAr: [
          "تحويل الفكرة إلى مواصفة بأسئلة خمسة",
          "تحديد إصدار أول صغير MVP بلا توسع نطاق",
          "كتابة معايير قبول قابلة للاختبار",
          "تقسيم المواصفة مهام صغيرة مرتبة",
        ],
        objectivesEn: [
          "Turn an idea into a spec with five questions",
          "Define a small MVP without scope creep",
          "Write testable acceptance criteria",
          "Split the spec into small ordered tasks",
        ],
        keyPointsAr: [
          "المستخدم والمشكلة قبل الميزات",
          "قائمة «لن نبني الآن» صريحة",
          "معيار قبول أرقام وسلوك قابل للملاحظة",
          "المواصفة ملف ذاكرة داخل المشروع",
        ],
        keyPointsEn: [
          "User and problem before features",
          "An explicit not-now list",
          "Acceptance criteria as numbers and observable behavior",
          "The spec as a memory file in the project",
        ],
        exerciseAr:
          "حوّل فكرة مشروعك إلى مواصفة صفحة واحدة واطلب من النموذج نقدها وأسئلة الغموض قبل أي كود.",
        exerciseEn:
          "Turn your project idea into a one-page spec and ask the model to critique it and raise ambiguity questions before any code.",
      },
      {
        slug: "prompt-and-agent-instructions",
        levelAr: "متوسط",
        levelEn: "Intermediate",
        titleAr: "هندسة برومبت البرمجة وتعليمات الوكلاء",
        titleEn: "Prompt engineering for coding and agent instructions",
        summaryAr:
          "برومبت احترافي بمهمة وسياق وقيود ومعيار نجاح وتحقق، وملف تعليمات دائم يقرأه الوكيل كل جلسة.",
        summaryEn:
          "A professional prompt with task, context, constraints, success criterion, and verification, plus a permanent agent instructions file.",
        objectivesAr: [
          "تشريح البرومبت البرمجي الاحترافي",
          "طلب الخطة قبل التنفيذ والدليل بعده",
          "كتابة ملف تعليمات وكيل قصير محدد",
          "تصحيح انحراف النموذج وإدارة السياق",
        ],
        objectivesEn: [
          "Anatomy of a professional coding prompt",
          "Plan before implementation, evidence after",
          "Write a short specific agent instructions file",
          "Correct model drift and manage context",
        ],
        keyPointsAr: [
          "مهمة واحدة وقيود صريحة",
          "أصغر تغيير يحقق الهدف",
          "تعليمات دائمة: بنية وأوامر وقواعد أمن",
          "جلسة نظيفة حين يتشابك السياق",
        ],
        keyPointsEn: [
          "One task and explicit constraints",
          "The smallest change that achieves the goal",
          "Permanent instructions: structure, commands, security rules",
          "A clean session when context tangles",
        ],
        exerciseAr:
          "اكتب ملف تعليمات لوكيل مشروعك وجرّب مهمة صغيرة به وقارن النتيجة بما قبلها.",
        exerciseEn:
          "Write an instructions file for your project agent, try a small task with it, and compare the result.",
      },
      {
        slug: "tools-landscape",
        levelAr: "متوسط",
        levelEn: "Intermediate",
        titleAr: "أدوات فايب كودينج: Cursor وWindsurf وReplit وLovable وBolt",
        titleEn:
          "Vibe-coding tools: Cursor, Windsurf, Replit, Lovable, and Bolt",
        summaryAr:
          "مقارنة محررات ذكية ومنصات متصفح بقدراتها وخططها المتحقق منها في 2026-12-28 وحدودها وكلفة نموها.",
        summaryEn:
          "Comparing smart editors and browser platforms by capabilities and plans verified on 2026-12-28, limits, and growth cost.",
        objectivesAr: [
          "الفرق بين محرر ذكي ومنصة متصفح",
          "قدرات الأدوات الخمس وخططها الحالية",
          "أسئلة الخروج: تصدير وGitHub ونقل بيانات",
          "إدارة كلفة الاعتمادات والتوكنات",
        ],
        objectivesEn: [
          "Smart editor versus browser platform",
          "The five tools' capabilities and current plans",
          "Exit questions: export, GitHub, data portability",
          "Manage credit and token cost",
        ],
        keyPointsAr: [
          "Cursor أصبح Grok Build وWindsurf أصبح Devin Desktop",
          "تحقق من صفحة الأسعار الرسمية قبل الاشتراك",
          "اسأل عن الخروج قبل الدخول",
          "مهارتك تنتقل بين الأدوات كلها",
        ],
        keyPointsEn: [
          "Cursor became Grok Build and Windsurf became Devin Desktop",
          "Verify on the official pricing page before subscribing",
          "Ask about exit before entry",
          "Your skill travels across all tools",
        ],
        exerciseAr:
          "جرّب أداة واحدة من العائلة المناسبة لمشروعك على المجاني أو التجربة وراقب استهلاكك أسبوعًا.",
        exerciseEn:
          "Try one tool from the right family for your project on free or trial and watch your usage for a week.",
      },
      {
        slug: "frontend-with-ai",
        levelAr: "متوسط",
        levelEn: "Intermediate",
        titleAr: "بناء واجهة متجاوبة بمساعدة الذكاء الاصطناعي",
        titleEn: "Building a responsive frontend with AI help",
        summaryAr:
          "HTML وCSS وJavaScript بطبقات واضحة وحالات تحميل وفراغ وخطأ ونجاح وإتاحة، مرتبطة بكورسات المنصة المؤسسة.",
        summaryEn:
          "HTML, CSS, and JavaScript in clear layers with loading, empty, error, and success states and accessibility, linked to founding platform courses.",
        objectivesAr: [
          "الطبقات الثلاث وربطها بكورسات HTML وCSS وJavaScript",
          "تجاوب حقيقي على الهاتف والحاسوب",
          "حالات تفاعل كاملة وإتاحة",
          "متغيرات ومكونات موحدة قابلة للصيانة",
        ],
        objectivesEn: [
          "The three layers linked to HTML, CSS, and JavaScript courses",
          "Real responsiveness on phone and computer",
          "Complete interaction states and accessibility",
          "Unified maintainable variables and components",
        ],
        keyPointsAr: [
          "أقسام دلالية وعناوين مرتبة",
          "اطلب الحالات الأربع دائمًا",
          "اختبر على هاتفك الحقيقي",
          "أداء خفيف جزء من التصميم",
        ],
        keyPointsEn: [
          "Semantic sections and ordered headings",
          "Always request the four states",
          "Test on your real phone",
          "Light performance is part of design",
        ],
        exerciseAr:
          "ابنِ واجهة مشروعك بحالاتها الأربع واختبرها على هاتفك: تمرير ونقر ونموذج خاطئ وقطع اتصال.",
        exerciseEn:
          "Build your project frontend with its four states and test on your phone: scroll, tap, wrong form, cut connection.",
      },
      {
        slug: "idea-to-published-site",
        levelAr: "متوسط",
        levelEn: "Intermediate",
        titleAr: "من الفكرة إلى موقع منشور من الجوال",
        titleEn: "From idea to a published site from your phone",
        summaryAr: "حوّل فكرتك إلى خطة أقسام، ابنِ على مراحل، وانشر مجانًا.",
        summaryEn:
          "Turn your idea into a section plan, build in stages, and publish for free.",
        objectivesAr: [
          "تحويل الفكرة إلى خطة أقسام",
          "البناء بالمحادثة على مراحل",
          "رفع المشروع إلى GitHub",
          "النشر المجاني ومشاركة الرابط",
        ],
        objectivesEn: [
          "Turn an idea into a section plan",
          "Build by chatting in stages",
          "Push the project to GitHub",
          "Publish free and share the link",
        ],
        keyPointsAr: [
          "حدد هدف الموقع وجمهوره",
          "اكتب أقسام الصفحة بالترتيب",
          "جهّز النصوص والصور مسبقًا",
          "اختر اسمًا قصيرًا للمشروع",
        ],
        keyPointsEn: [
          "Define the site's goal and audience",
          "List page sections in order",
          "Prepare text and images first",
          "Pick a short project name",
        ],
        exerciseAr:
          "اختر فكرة موقع صغير، ابنه على خمس مراحل، وانشره وشارك رابطه.",
        exerciseEn:
          "Pick a small site idea, build it in five stages, publish it, and share the link.",
      },
      {
        slug: "git-github-workflow",
        levelAr: "متوسط",
        levelEn: "Intermediate",
        titleAr: "سير عمل Git وGitHub مع الوكيل",
        titleEn: "Git and GitHub workflow with the agent",
        summaryAr:
          "فرع لكل مهمة ولقطات برسائل سبب وطلب دمج يُراجع بالفرق والاختبارات، وأسرار لا تدخل المستودع أبدًا.",
        summaryEn:
          "A branch per task, snapshots with reason messages, a pull request reviewed by diff and tests, and secrets never in the repository.",
        objectivesAr: [
          "مفاهيم Commit وBranch وPull Request وRollback",
          "مراجعة فرق التغييرات بأسئلة ثابتة",
          "أسرار وصلاحيات بأقل قدر يكفي",
          "ربط بكورس Git وGitHub في المنصة",
        ],
        objectivesEn: [
          "Commit, branch, pull request, and rollback concepts",
          "Review the diff with fixed questions",
          "Secrets and least-sufficient permissions",
          "Link to the platform Git and GitHub course",
        ],
        keyPointsAr: [
          "لا عمل مباشرة على الفرع الرئيسي",
          "الدمج قرارك الصريح دائمًا",
          "رجوع نظيف بدل إصلاح فوق كسر",
          "الأسرار في متغيرات البيئة فقط",
        ],
        keyPointsEn: [
          "Never work directly on main",
          "Merging is always your explicit decision",
          "Clean rollback instead of patching over breakage",
          "Secrets in environment variables only",
        ],
        exerciseAr:
          "نفّذ مهمة صغيرة على فرع، راجع فرقها بالأسئلة الأربعة، وادمجها بموافقتك بعد اختبارها بنفسك.",
        exerciseEn:
          "Do a small task on a branch, review its diff with the four questions, and merge by your approval after testing it yourself.",
      },
      {
        slug: "backend-apis-databases",
        levelAr: "متقدم",
        levelEn: "Advanced",
        titleAr: "الخادم وقاعدة البيانات وAPIs بمساعدة الذكاء الاصطناعي",
        titleEn: "Backend, databases, and APIs with AI help",
        summaryAr:
          "نموذج بيانات بملكية واضحة وعقد API بصلاحيات وشريحة عمودية كاملة، مرتبطة بكورسات Backend في المنصة.",
        summaryEn:
          "A data model with clear ownership, an API contract with permissions, and a complete vertical slice, linked to platform backend courses.",
        objectivesAr: [
          "تصميم نموذج بيانات وعلاقات وملكية صفوف",
          "عقد API: مدخلات ومخرجات وصلاحيات وأخطاء",
          "تنفيذ شريحة عمودية كاملة واختبارها",
          "تحقق وصلاحيات وأسرار على الخادم حتمًا",
        ],
        objectivesEn: [
          "Design a data model, relations, and row ownership",
          "API contract: inputs, outputs, permissions, errors",
          "Implement and test a complete vertical slice",
          "Validation, permissions, and secrets on the server, always",
        ],
        keyPointsAr: [
          "لا تثق بالمتصفح أبدًا",
          "بيانات أقل في كل استجابة",
          "نسخ احتياطي مجرّب الاستعادة",
          "ربط بـNode وDjango وLaravel وREST وSQL",
        ],
        keyPointsEn: [
          "Never trust the browser",
          "Less data in every response",
          "Restore-tested backups",
          "Linked to Node, Django, Laravel, REST, and SQL",
        ],
        exerciseAr:
          "صمّم نموذج بيانات مشروعك وقائمة نقاط API جدولًا، واعتمدهما، ثم نفّذ شريحة عمودية واحدة كاملة.",
        exerciseEn:
          "Design your project data model and API endpoint list as tables, approve them, then implement one complete vertical slice.",
      },
      {
        slug: "auth-users-permissions",
        levelAr: "متقدم",
        levelEn: "Advanced",
        titleAr: "المصادقة والمستخدمون والصلاحيات",
        titleEn: "Authentication, users, and permissions",
        summaryAr:
          "تسجيل ودخول وجلسات وأدوار بحل ناضج من الإطار، وفحص صلاحية وملكية على الخادم لكل عملية وصف.",
        summaryEn:
          "Registration, login, sessions, and roles with a mature framework solution, and server permission and ownership checks per operation and row.",
        objectivesAr: [
          "الفرق بين المصادقة والتفويض",
          "حل مصادقة ناضج لا نظام مخترع",
          "جدول أدوار وصلاحيات قبل التنفيذ",
          "اختبار تجاوز بثلاثة حسابات",
        ],
        objectivesEn: [
          "Authentication versus authorization",
          "A mature auth solution, never invented",
          "Roles and permissions table before implementation",
          "Bypass testing with three accounts",
        ],
        keyPointsAr: [
          "كلمات مرور مجزأة مخصصًا لا نص صريح",
          "جلسات تنتهي وتُلغى",
          "إخفاء زر ليس صلاحية",
          "أقل بيانات وخصوصية من البداية",
        ],
        keyPointsEn: [
          "Dedicated password hashing, never plain text",
          "Sessions that expire and revoke",
          "Hiding a button is not a permission",
          "Least data and privacy from the start",
        ],
        exerciseAr:
          "أضف مصادقة بأدوار لمشروعك واختبر التجاوز بزائر ومستخدم ومشرف، وحوّل الاختبارات إلى آلية دائمة.",
        exerciseEn:
          "Add role-based authentication to your project, test bypass as visitor, user, and admin, and make the tests permanent and automated.",
      },
      {
        slug: "debugging-testing-review",
        levelAr: "متقدم",
        levelEn: "Advanced",
        titleAr: "الفحص والاختبار ومراجعة الكود المولّد",
        titleEn: "Debugging, testing, and reviewing generated code",
        summaryAr:
          "دورة تصحيح منضبطة واختبارات مسارات حرجة ومراجعة بأسئلة ثابتة، دون اعتماد أعمى على كود مولّد.",
        summaryEn:
          "A disciplined debugging cycle, critical-path tests, and fixed-question review, with no blind trust in generated code.",
        objectivesAr: [
          "إعادة إنتاج الخطأ وعزله وشرحه قبل الإصلاح",
          "أصغر إصلاح مع اختبار مثبت",
          "مراجعة كود مولّد بأسئلة ثابتة",
          "اختبارات مسارات حرجة ومراجعة جلسة جديدة",
        ],
        objectivesEn: [
          "Reproduce, isolate, and explain before fixing",
          "Smallest fix with a proving test",
          "Review generated code with fixed questions",
          "Critical-path tests and fresh-session review",
        ],
        keyPointsAr: [
          "وصف خطأ حرفي لا «لا يعمل»",
          "اختبار يفشل قبل الإصلاح وينجح بعده",
          "تعليقات واثقة ليست دليل صحة",
          "كل خطأ مستخدم يصبح اختبارًا دائمًا",
        ],
        keyPointsEn: [
          "An exact bug description, not it does not work",
          "A test failing before the fix and passing after",
          "Confident comments are not evidence",
          "Every user bug becomes a permanent test",
        ],
        exerciseAr:
          "اختر خطأ أو ميزة حساسة في مشروعك وطبق دورة التصحيح كاملة مع اختبار مثبت ومراجعة فرق.",
        exerciseEn:
          "Pick a bug or sensitive feature in your project and apply the full debugging cycle with a proving test and diff review.",
      },
      {
        slug: "security-generated-code",
        levelAr: "متقدم",
        levelEn: "Advanced",
        titleAr: "ثغرات الكود المولّد وأمن تطبيقك",
        titleEn: "Generated-code vulnerabilities and your app security",
        summaryAr:
          "حقن وXSS وتجاوز ملكية وأسرار ورفع ملفات ومكتبات مخترعة: قائمة فحص ومراجعة أمن منفصلة لكل ميزة حساسة.",
        summaryEn:
          "Injection, XSS, ownership bypass, secrets, file uploads, and invented libraries: a checklist and separate security review per sensitive feature.",
        objectivesAr: [
          "أشهر ست ثغرات في الكود المولّد وإغلاقها",
          "مراجعة أمن منفصلة من جلسة جديدة",
          "اختبار اختراق آمن على تطبيقك وبياناتك فقط",
          "متى تحتاج خبير أمن بشريًا",
        ],
        objectivesEn: [
          "The six famous generated-code flaws and their closure",
          "A separate security review from a fresh session",
          "Safe penetration testing on your app and data only",
          "When you need a human security expert",
        ],
        keyPointsAr: [
          "لا تثق بأي مدخل مستخدم",
          "أقل صلاحية وأصغر سطح هجوم",
          "كل ما في المتصفح مكشوف",
          "ربط بكورس أمن تطبيقات الويب",
        ],
        keyPointsEn: [
          "Trust no user input",
          "Least privilege, smallest attack surface",
          "Everything in the browser is exposed",
          "Linked to the web application security course",
        ],
        exerciseAr:
          "اطلب مراجعة أمن منفصلة لآخر ميزة حساسة، وافق على إصلاحاتها واحدًا واحدًا مع اختبارات إغلاق.",
        exerciseEn:
          "Request a separate security review of your latest sensitive feature and approve fixes one by one with closure tests.",
      },
      {
        slug: "refactoring-maintainability",
        levelAr: "احترافي",
        levelEn: "Professional",
        titleAr: "إعادة الهيكلة وقابلية الصيانة",
        titleEn: "Refactoring and maintainability",
        summaryAr:
          "تشخيص دين تقني بالأثر وإعادة هيكلة بخطوات صغيرة مثبتة باختبارات خضراء دون تغيير سلوك.",
        summaryEn:
          "Diagnosing technical debt by impact and refactoring in small steps proven by green tests without changing behavior.",
        objectivesAr: [
          "تشخيص الدين التقني وترتيب أولوياته",
          "اختبارات حماية قبل لمس البنية",
          "خطوات صغيرة لا إعادة كتابة كاملة",
          "قواعد بنية في تعليمات الوكيل الدائمة",
        ],
        objectivesEn: [
          "Diagnose technical debt and prioritize it",
          "Protective tests before touching structure",
          "Small steps, never a full rewrite",
          "Structure rules in permanent agent instructions",
        ],
        keyPointsAr: [
          "لا خلط إعادة هيكلة مع ميزة جديدة",
          "اختبارات خضراء قبل وبعد كل خطوة",
          "سدد دين مسار تعديلاتك اليومية أولًا",
          "سجل قرارات معمارية بسطرين",
        ],
        keyPointsEn: [
          "Never mix refactoring with a new feature",
          "Green tests before and after every step",
          "Repay debt in your daily edit path first",
          "Two-line architectural decision records",
        ],
        exerciseAr:
          "شخّص دين مشروعك، اختر بندًا واحدًا في مسار تعديلاتك، وأعد هيكلته بخطوة صغيرة مختبرة على فرع.",
        exerciseEn:
          "Diagnose your project debt, pick one item in your edit path, and refactor it in one small tested step on a branch.",
      },
      {
        slug: "multi-agent-context-memory",
        levelAr: "احترافي",
        levelEn: "Professional",
        titleAr: "وكلاء متعددون وإدارة سياق وذاكرة مشروع",
        titleEn: "Multiple agents, context management, and project memory",
        summaryAr:
          "أدوار مخطط ومنفذ ومراجع ومختبر بحدود ملفات، وذاكرة مشروع ثلاث ملفات، وحزمة سياق مركزة لكل مهمة.",
        summaryEn:
          "Planner, implementer, reviewer, and tester roles with file boundaries, three-file project memory, and a focused context package per task.",
        objectivesAr: [
          "تقسيم أدوار وحدود ملفات تمنع التصادم",
          "ذاكرة مشروع: مواصفة وتعليمات وسجل قرارات",
          "حزمة سياق مركزة وتلخيص انتقال",
          "كلفة الوكيل الإضافي ومتى لا تحتاجه",
        ],
        objectivesEn: [
          "Role division and file boundaries preventing collisions",
          "Project memory: spec, instructions, decision log",
          "Focused context package and handoff summary",
          "Extra agent cost and when you do not need one",
        ],
        keyPointsAr: [
          "ابدأ بمنفذ ومراجع فقط",
          "لا وكيلين على الملفات نفسها معًا",
          "أنت القائد والدمج بقرارك",
          "ذاكرة تُحدّث بعد كل مهمة",
        ],
        keyPointsEn: [
          "Start with implementer and reviewer only",
          "Never two agents on the same files together",
          "You lead; merging is your decision",
          "Memory updated after every task",
        ],
        exerciseAr:
          "جهّز ذاكرة مشروعك الثلاثية ونفّذ مهمة بمنفذ ومراجع من جلسة جديدة بحدود ملفات واضحة.",
        exerciseEn:
          "Prepare your three-file project memory and run a task with an implementer and a fresh-session reviewer with clear file boundaries.",
      },
      {
        slug: "automation-github",
        levelAr: "احترافي",
        levelEn: "Professional",
        titleAr: "الأتمتة وربط GitHub من جوالك",
        titleEn: "Automation and GitHub from your phone",
        summaryAr:
          "اربط مشروعك بـGitHub وفعّل النشر التلقائي والمهام المجدولة والمراقبة والتنبيهات.",
        summaryEn:
          "Connect your project to GitHub and enable automatic deployment and scheduled tasks.",
        objectivesAr: [
          "ما الأتمتة ولماذا تغيّر عملك؟",
          "ربط Muse بحساب GitHub",
          "النشر التلقائي عند كل تعديل",
          "مهام مجدولة تعمل وحدها",
          "مراقبة وتنبيهات وسجلات وخطة رجوع",
        ],
        objectivesEn: [
          "What automation is and why it changes your work",
          "Connect Muse to GitHub",
          "Automatic deployment on every change",
          "Scheduled tasks that run themselves",
          "Monitoring, alerts, logs, and a rollback plan",
        ],
        keyPointsAr: [
          "حدث يطلق سلسلة إجراءات",
          "تعديل الكود ينشر الموقع تلقائيًا",
          "جدولة تنفذ مهمة في وقتها",
          "تنبيه يصلك عند أي خطأ",
        ],
        keyPointsEn: [
          "An event triggers a chain of actions",
          "A code change deploys the site automatically",
          "A schedule runs a task on time",
          "An alert reaches you on any failure",
        ],
        exerciseAr:
          "اربط مشروعك بـGitHub، فعّل النشر التلقائي، وجدول مهمة متكررة.",
        exerciseEn:
          "Connect your project to GitHub, enable auto-deploy, and schedule one recurring task.",
      },
      {
        slug: "projects-portfolio-career",
        levelAr: "احترافي",
        levelEn: "Professional",
        titleAr: "مشاريع Portfolio وتقييم ومهارات عمل",
        titleEn: "Portfolio projects, assessment, and work skills",
        summaryAr:
          "سلّم ستة مشاريع من صفحة تعريفية إلى تطبيق إنتاجي، وتقييم بمعايير ودليل، ونطاق وتسليم وصيانة بمهارات عمل.",
        summaryEn:
          "A six-project ladder from profile page to production app, criteria-and-evidence assessment, and scope, delivery, and maintenance work skills.",
        objectivesAr: [
          "سلّم مشاريع: هبوط ومصادقة ولوحة ومتجر وSaaS وإنتاجي",
          "إكمال كل مشروع بنشر وتوثيق ودراسة حالة",
          "تقييم ذاتي بمعايير سبعة ودليل",
          "نطاق ومراحل وتسليم موثق دون وعود مضمونة",
        ],
        objectivesEn: [
          "Project ladder: landing, auth, dashboard, store, SaaS, production",
          "Complete each project with deployment, documentation, case study",
          "Self-assessment by seven criteria with evidence",
          "Scope, milestones, documented delivery, no guaranteed promises",
        ],
        keyPointsAr: [
          "مكتمل موثق يقنع أكثر من ناقص كثير",
          "لا قفز طبقات قبل إتقان سابقتها",
          "موثوقية مثبتة تبني سمعة",
          "مسار تعمق واحد بعد البرنامج",
        ],
        keyPointsEn: [
          "Completed and documented convinces more than many incomplete",
          "No skipping layers before mastering the previous",
          "Proven reliability builds reputation",
          "One depth path after the program",
        ],
        exerciseAr:
          "اختر مشروعك التالي من السلّم، اكتب مواصفته، وابنه حتى رابطه الحي ودراسة حالته وتقييمه بالمعايير السبعة.",
        exerciseEn:
          "Choose your next ladder project, write its spec, and build it to a live link, case study, and seven-criteria assessment.",
      },
    ],
  },
  {
    slug: "antigravity",
    titleAr: "Google Antigravity",
    titleEn: "Google Antigravity",
    descriptionAr:
      "بيئة Google متعددة الوكلاء تحديدًا: تخطيط ومراجعة من جوالك وتنفيذ على الحاسوب. (لوكيل Anthropic داخل مشروعك راجع برنامج Claude Code.)",
    descriptionEn:
      "Google's agent-first coding environment: plan and review from your phone, execute on your computer.",
    lessons: [
      {
        slug: "intro",
        titleAr: "ما هو Google Antigravity؟ ولماذا يهمك؟",
        titleEn: "What is Google Antigravity and why does it matter?",
        summaryAr: "فكرة الوكلاء، البرمجة بهم خطوة بخطوة، وربط GitHub.",
        summaryEn:
          "The agent idea, coding with agents step by step, and GitHub.",
        objectivesAr: [
          "ما Antigravity وفكرة الوكلاء",
          "البرمجة بالوكلاء خطوة بخطوة",
          "ربط GitHub والمراجعة من الجوال",
        ],
        objectivesEn: [
          "What Antigravity and agents are",
          "Coding with agents step by step",
          "GitHub and reviewing from your phone",
        ],
        keyPointsAr: [
          "نتيجة عملية في وقت قصير",
          "أساس صحيح قبل التعمق",
          "تمرين فوري في كل درس",
        ],
        keyPointsEn: [
          "A practical result quickly",
          "A sound base before going deeper",
          "An instant exercise in every lesson",
        ],
        exerciseAr: "شاهد الدرس الأول وطبّق تمرينه فورًا.",
        exerciseEn: "Watch lesson one and do its exercise immediately.",
      },
      {
        slug: "what-is-antigravity",
        titleAr: "ما هو Google Antigravity؟",
        titleEn: "What is Google Antigravity?",
        summaryAr: "من مساعد تقليدي إلى فريق وكلاء يخطط وينفذ ويقدم أدلة تحقق.",
        summaryEn:
          "From a traditional assistant to an agent team that plans, executes, and proves its work.",
        objectivesAr: [
          "ما Antigravity ومن أطلقه ومتى؟",
          "الوكلاء مقابل المساعد التقليدي",
          "أين يعمل وما دور جوالك؟",
          "لمن يناسب ولمن لا يناسب؟",
        ],
        objectivesEn: [
          "What Antigravity is, who launched it and when",
          "Agents vs. a traditional assistant",
          "Where it runs and your phone's role",
          "Who it suits and who it doesn't",
        ],
        keyPointsAr: [
          "وكيل يفهم المهمة ويضع خطة",
          "ينفذ عبر المحرر والطرفية والمتصفح",
          "يقدم أدلة تحقق كالصور والنتائج",
          "أنت تراجع وتوافق أو تصحح",
        ],
        keyPointsEn: [
          "An agent understands the task and plans",
          "It executes via editor, terminal, and browser",
          "It provides proof such as screenshots",
          "You review, approve, or correct",
        ],
        exerciseAr:
          "حمّل Antigravity على حاسوبك وجرّب مهمة محدودة على مشروع صغير.",
        exerciseEn:
          "Install Antigravity and try a bounded task on a small project.",
      },
      {
        slug: "coding-with-agents",
        titleAr: "البرمجة بالوكلاء في Antigravity",
        titleEn: "Coding with agents in Antigravity",
        summaryAr: "دورة العمل الرباعية: مهمة، خطة، تنفيذ، تحقق.",
        summaryEn: "The four-step loop: task, plan, execution, verification.",
        objectivesAr: [
          "كتابة مهمة وكيل احترافية",
          "مراجعة الخطة قبل التنفيذ",
          "التحقق بالأدلة والاختبارات",
          "تصحيح المسار عند الخطأ",
        ],
        objectivesEn: [
          "Write a professional agent task",
          "Review the plan before execution",
          "Verify with evidence and tests",
          "Correct course when it errs",
        ],
        keyPointsAr: [
          "مهمة: هدف وحدود ومعيار نجاح",
          "خطة: راجعها قبل التنفيذ",
          "تنفيذ: الوكيل يعمل وأنت تراقب",
          "تحقق: أدلة واختبارات قبل الاعتماد",
        ],
        keyPointsEn: [
          "Task: goal, limits, success criteria",
          "Plan: review before execution",
          "Execution: the agent works, you watch",
          "Verification: evidence and tests first",
        ],
        exerciseAr:
          "اختر ميزة صغيرة، اكتب مهمتها وحدودها، وراجع الخطة ثم الأدلة.",
        exerciseEn:
          "Pick a small feature, write its task and limits, review plan then evidence.",
      },
      {
        slug: "antigravity-github",
        titleAr: "ربط Antigravity بـGitHub",
        titleEn: "Connecting Antigravity to GitHub",
        summaryAr: "شبكة أمان الوكيل: فروع وطلبات دمج ومراجعة من الجوال.",
        summaryEn:
          "The agent safety net: branches, pull requests, and phone review.",
        objectivesAr: [
          "لماذا GitHub مع الوكلاء ضرورة؟",
          "ربط المشروع بمستودع GitHub",
          "الفروع وطلبات الدمج بأمان",
          "مراجعة واعتماد من الجوال",
        ],
        objectivesEn: [
          "Why GitHub is essential with agents",
          "Connect the project to a repository",
          "Branches and pull requests safely",
          "Review and approve from your phone",
        ],
        keyPointsAr: [
          "كل تعديل محفوظ بتاريخه وسببه",
          "فرع منفصل لكل مهمة وكيل",
          "طلب دمج يُراجع قبل الاعتماد",
          "رجوع فوري عند أي خطأ",
        ],
        keyPointsEn: [
          "Every change saved with history and reason",
          "A separate branch per agent task",
          "A pull request reviewed before merging",
          "Instant rollback on any mistake",
        ],
        exerciseAr:
          "اربط مشروعك بـGitHub وأنشئ فرعًا لمهمة وكيل وراجع طلب الدمج من جوالك.",
        exerciseEn:
          "Connect to GitHub, branch for an agent task, and review the PR from your phone.",
      },
    ],
  },
  {
    slug: "ai-website",
    titleAr: "موقع بالذكاء الاصطناعي",
    titleEn: "AI Website",
    descriptionAr:
      "تطبيق محدد واحد من الصفر إلى النشر: موقعك الشخصي أو التجاري من جوالك بأدوات مجانية. (لمنهج البرمجة بالمحادثة عمومًا راجع برنامج «فايب كودينج».)",
    descriptionEn:
      "A complete website from your phone without a laptop: idea, free tools, build, publish.",
    lessons: [
      {
        slug: "intro",
        titleAr: "موقع كامل من جوالك؟ نعم دون لابتوب",
        titleEn: "A full website from your phone? Yes, no laptop",
        summaryAr: "اختيار فكرة وأدوات مجانية، بناء بالمحادثة، ونشر مجاني.",
        summaryEn:
          "Pick an idea and free tools, build by chatting, publish free.",
        objectivesAr: [
          "اختيار فكرة وأدوات مجانية",
          "بناء الموقع بالمحادثة مرحلة مرحلة",
          "النشر المجاني وجلب أول الزوار",
        ],
        objectivesEn: [
          "Choose an idea and free tools",
          "Build the site by chatting, stage by stage",
          "Publish free and get first visitors",
        ],
        keyPointsAr: [
          "نتيجة عملية في وقت قصير",
          "أساس صحيح قبل التعمق",
          "تمرين فوري في كل درس",
        ],
        keyPointsEn: [
          "A practical result quickly",
          "A sound base before going deeper",
          "An instant exercise in every lesson",
        ],
        exerciseAr: "شاهد الدرس الأول وطبّق تمرينه فورًا.",
        exerciseEn: "Watch lesson one and do its exercise immediately.",
      },
      {
        slug: "idea-and-free-tools",
        titleAr: "فكرة موقعك وأدوات مجانية من الجوال",
        titleEn: "Your site idea and free phone tools",
        summaryAr: "فكرة تخدم جمهورًا تعرفه وتحل مشكلة واحدة بوضوح.",
        summaryEn:
          "An idea serving an audience you know, solving one clear problem.",
        objectivesAr: [
          "اختيار فكرة موقع قابلة للنجاح",
          "أدوات ذكاء اصطناعي مجانية للبناء",
          "أدوات مجانية للنشر والاستضافة",
          "خطة موقعك في صفحة واحدة",
        ],
        objectivesEn: [
          "Choose a viable site idea",
          "Free AI tools for building",
          "Free tools for publishing and hosting",
          "Your site plan on one page",
        ],
        keyPointsAr: [
          "اخدم جمهورًا تعرفه جيدًا",
          "حل مشكلة واحدة بوضوح",
          "ابدأ بنسخة صغيرة قابلة للنشر",
          "فكّر كيف سيصلك الزوار",
        ],
        keyPointsEn: [
          "Serve an audience you know well",
          "Solve one problem clearly",
          "Start with a small publishable version",
          "Think how visitors will find you",
        ],
        exerciseAr:
          "اكتب فكرة موقعك وجمهوره وجهّز حساباتك المجانية وخطة الصفحة الواحدة.",
        exerciseEn:
          "Write your idea and audience, set up free accounts, and draft a one-page plan.",
      },
      {
        slug: "build-by-chatting",
        titleAr: "بناء موقعك بالمحادثة خطوة بخطوة",
        titleEn: "Build your site by chatting, step by step",
        summaryAr: "هيكل ثم محتوى حقيقي ثم تصميم ثم مراجعة جودة.",
        summaryEn:
          "Structure, then real content, then design, then quality review.",
        objectivesAr: [
          "طلب الهيكل والأقسام أولًا",
          "إضافة المحتوى الحقيقي",
          "تحسين التصميم والتجاوب",
          "مراجعة الجودة قبل النشر",
        ],
        objectivesEn: [
          "Request structure and sections first",
          "Add real content",
          "Improve design and responsiveness",
          "Review quality before publishing",
        ],
        keyPointsAr: [
          "هيكل: أقسام وروابط فقط",
          "محتوى: نصوصك وصورك الحقيقية",
          "تصميم: ألوان وخطوط ومساحات",
          "جودة: سرعة وتجاوب وأخطاء",
        ],
        keyPointsEn: [
          "Structure: sections and links only",
          "Content: your real text and images",
          "Design: colors, fonts, spacing",
          "Quality: speed, responsiveness, errors",
        ],
        exerciseAr:
          "ابنِ هيكل موقعك اليوم وأضف محتواك الحقيقي واختبره على جوالك كزائر.",
        exerciseEn:
          "Build your site's structure today, add real content, and test it on your phone as a visitor.",
      },
      {
        slug: "publish-free",
        titleAr: "النشر المجاني ومشاركة موقعك",
        titleEn: "Publish free and share your site",
        summaryAr: "استضافة مجانية ورابط حقيقي وأول زوار وملاحظات تحسين.",
        summaryEn:
          "Free hosting, a real link, first visitors, and improvement feedback.",
        objectivesAr: [
          "النشر على استضافة مجانية",
          "اختبار الرابط قبل المشاركة",
          "مشاركة تجلب أول الزوار",
          "تحسين مستمر بملاحظات حقيقية",
        ],
        objectivesEn: [
          "Publish on free hosting",
          "Test the link before sharing",
          "Share to get first visitors",
          "Improve with real feedback",
        ],
        keyPointsAr: [
          "صفحات GitHub للمواقع الثابتة",
          "خدمات نشر مجانية للمشاريع",
          "رابط فرعي مجاني للانطلاق",
          "نطاق خاص لاحقًا عند النمو",
        ],
        keyPointsEn: [
          "GitHub Pages for static sites",
          "Free deployment services",
          "A free subdomain to launch",
          "A custom domain later as you grow",
        ],
        exerciseAr: "انشر موقعك برابط مجاني وشاركه واجمع ثلاث ملاحظات وحسّن.",
        exerciseEn:
          "Publish with a free link, share it, collect three feedback points, and improve.",
      },
    ],
  },
  {
    slug: "ai-income",
    titleAr: "أول دخل بالذكاء الاصطناعي",
    titleEn: "First Income with AI",
    descriptionAr:
      "طريق واقعي لأول دخل من خدمات برمجية بالذكاء الاصطناعي، بلا وعود زائفة.",
    descriptionEn:
      "A realistic path to first income from AI-powered services, with no false promises.",
    lessons: [
      {
        slug: "intro",
        titleAr: "أول دخل من البرمجة؟ طريق واقعي",
        titleEn: "First income from coding? A realistic path",
        summaryAr: "خدمات تبيعها اليوم، تسويق بالأتمتة، وأول عميل باحتراف.",
        summaryEn:
          "Services you can sell today, automated marketing, and a professional first client.",
        objectivesAr: [
          "خدمات برمجية مطلوبة تبيعها اليوم",
          "أتمتة حساباتك الاجتماعية للتسويق",
          "أول عميل وأول دخل باحتراف",
        ],
        objectivesEn: [
          "In-demand services you can sell today",
          "Automate your social accounts for marketing",
          "First client and first income, professionally",
        ],
        keyPointsAr: [
          "نتيجة عملية في وقت قصير",
          "أساس صحيح قبل التعمق",
          "تمرين فوري في كل درس",
        ],
        keyPointsEn: [
          "A practical result quickly",
          "A sound base before going deeper",
          "An instant exercise in every lesson",
        ],
        exerciseAr: "شاهد الدرس الأول وطبّق تمرينه فورًا.",
        exerciseEn: "Watch lesson one and do its exercise immediately.",
      },
      {
        slug: "services-you-can-sell",
        titleAr: "خدمات برمجية بالذكاء الاصطناعي تبيعها اليوم",
        titleEn: "AI services you can sell today",
        summaryAr: "صفحات هبوط وأتمتة ردود وجدولة محتوى ولوحات متابعة.",
        summaryEn:
          "Landing pages, reply automation, content scheduling, and dashboards.",
        objectivesAr: [
          "خدمات مطلوبة فعلًا في السوق",
          "اختيار خدمة تناسب مستواك",
          "تسعير أول خدمة بذكاء",
          "نماذج أعمال تثبت قدرتك",
        ],
        objectivesEn: [
          "Services truly in demand",
          "Pick a service matching your level",
          "Price your first service smartly",
          "Portfolio samples that prove your skill",
        ],
        keyPointsAr: [
          "صفحات هبوط ومواقع تعريفية",
          "أتمتة ردود وحجوزات للمتاجر",
          "جدولة محتوى حسابات اجتماعية",
          "تقارير ولوحات متابعة بسيطة",
        ],
        keyPointsEn: [
          "Landing pages and business sites",
          "Reply and booking automation for shops",
          "Social content scheduling",
          "Simple reports and dashboards",
        ],
        exerciseAr:
          "اختر خدمة واحدة وابنِ نموذجًا كاملًا لها واكتب عرضك بسعر ومدة.",
        exerciseEn:
          "Pick one service, build a full sample, and write your offer with price and timeline.",
      },
      {
        slug: "social-automation-marketing",
        titleAr: "أتمتة حساباتك الاجتماعية للتسويق",
        titleEn: "Automate your social accounts for marketing",
        summaryAr: "نظام محتوى أسبوعي لا مزاج يومي، وقياس ما يجلب عملاء.",
        summaryEn:
          "A weekly content system, not daily mood, measuring what brings clients.",
        objectivesAr: [
          "خطة محتوى أسبوعية بسيطة",
          "إنتاج محتوى بالذكاء الاصطناعي",
          "جدولة النشر عبر المنصات",
          "قياس ما يجلب عملاء فعلًا",
        ],
        objectivesEn: [
          "A simple weekly content plan",
          "Produce content with AI",
          "Schedule across platforms",
          "Measure what actually brings clients",
        ],
        keyPointsAr: [
          "ثلاثة أنواع محتوى ثابتة",
          "جلسة إنتاج أسبوعية واحدة",
          "جدولة لكل منصة بمواعيدها",
          "ردود شخصية لا آلية باردة",
        ],
        keyPointsEn: [
          "Three fixed content types",
          "One weekly production session",
          "Schedule per platform",
          "Personal replies, not cold automation",
        ],
        exerciseAr:
          "اكتب خطة محتوى أسبوعك وجهّز وجدول منشوراتك وتابع الرسائل يوميًا.",
        exerciseEn:
          "Plan your week's content, prepare and schedule posts, and follow messages daily.",
      },
      {
        slug: "first-client-first-income",
        titleAr: "أول عميل وأول دخل بلا وعود زائفة",
        titleEn: "First client, first income, no false promises",
        summaryAr:
          "أول عميل قريب منك: محادثة صادقة واتفاق آمن وتسليم يصنع تكرارًا.",
        summaryEn:
          "Your first client is near you: honest talk, safe agreement, delivery that repeats.",
        objectivesAr: [
          "أين تجد أول عميل فعلًا؟",
          "محادثة بيع صادقة وواضحة",
          "اتفاق ودفع آمن للطرفين",
          "تسليم يصنع عميلًا متكررًا",
        ],
        objectivesEn: [
          "Where to actually find a first client",
          "An honest, clear sales conversation",
          "A safe agreement and payment for both sides",
          "Delivery that creates a repeat client",
        ],
        keyPointsAr: [
          "معارف وأنشطة في مدينتك",
          "مجموعات ومجتمعات مجالك",
          "عميل تجريبي بسعر رمزي مقابل رأي",
          "إحالة واحدة تساوي إعلانات كثيرة",
        ],
        keyPointsEn: [
          "Contacts and businesses in your city",
          "Groups and communities in your field",
          "A pilot client at a symbolic price for feedback",
          "One referral beats many ads",
        ],
        exerciseAr:
          "اكتب قائمة عشرة عملاء محتملين وأرسل عرضك واتفق كتابة وسلّم باحتراف.",
        exerciseEn:
          "List ten prospects, send your offer, agree in writing, and deliver professionally.",
      },
    ],
  },
  {
    slug: "claude-code",
    titleAr: "Claude Code",
    titleEn: "Claude Code",
    descriptionAr:
      "برنامج مكثف من الصفر إلى الاحتراف في وكيل Anthropic داخل مشروعك: كيف يعمل، التثبيت والخطط والكلفة، CLAUDE.md والسياق، التخطيط والتنفيذ واختبار الكود المولّد دون اعتماد أعمى، Git ومراجعة طلبات الدمج، الوكلاء الفرعيون والأوامر وhooks وMCP والأذونات والأمن وCI/CD والأتمتة، وختامًا مشاريع وPortfolio وتقييم. (لبيئة وكلاء Google راجع برنامج Antigravity.)",
    descriptionEn:
      "An intensive program from zero to professional with Anthropic's agent inside your project: how it works, installation, plans and cost, CLAUDE.md and context, planning, execution and testing generated code without blind trust, Git and PR review, subagents, commands, hooks, MCP, permissions, security, CI/CD and automation, ending with projects, a portfolio, and assessment.",
    lessons: [
      {
        slug: "intro",
        titleAr: "Claude Code من الصفر إلى الاحتراف: خريطة البرنامج",
        titleEn: "Claude Code from zero to professional: program map",
        summaryAr:
          "المستوى التمهيدي: ستة عشر درسًا بمستويات متدرجة من كيف يعمل الوكيل إلى المشاريع والتقييم.",
        summaryEn:
          "Orientation: sixteen leveled lessons from how the agent works to projects and assessment.",
        objectivesAr: [
          "خريطة المستويات الأربعة للبرنامج",
          "ما الذي ستخرج به عمليًا",
          "الأسس المؤسسة: Git وLinux وهندسة البرمجيات",
          "قاعدة عدم الاعتماد الأعمى على الكود المولّد",
        ],
        objectivesEn: [
          "The program's four levels",
          "What you will leave able to do",
          "Foundations: Git, Linux, software engineering",
          "The no-blind-trust rule for generated code",
        ],
        keyPointsAr: [
          "وكيل يشرف عليه مهندس، لا بديل عنه",
          "كل درس ينتهي بتمرين فوري",
          "مشاريع وPortfolio في الختام",
          "تقييم نظري وعملي لكل مستوى",
        ],
        keyPointsEn: [
          "An agent supervised by an engineer, not a substitute",
          "Every lesson ends with an instant exercise",
          "Projects and a portfolio at the end",
          "Theory and practice assessment per level",
        ],
        exerciseAr:
          "افتح مشروعًا صغيرًا آمنًا للتجربة ودوّن هدفك من البرنامج في سطرين.",
        exerciseEn:
          "Open a small safe practice project and write your goal for the program in two lines.",
      },
      {
        slug: "claude-vs-claude-code",
        titleAr: "Claude وClaude Code ما الفرق؟ وكيف يعمل الوكيل؟",
        titleEn:
          "Claude vs. Claude Code: what's the difference, and how does the agent work?",
        summaryAr:
          "المستوى المبتدئ: Claude يجيب ويحلل في المحادثة، وClaude Code وكيل ينفذ داخل مشروعك بحلقة قراءة وتخطيط وتعديل وتحقق.",
        summaryEn:
          "Beginner: Claude answers in chat; Claude Code is an agent executing inside your project in a read-plan-edit-verify loop.",
        objectivesAr: [
          "ما Claude ومن طوّره؟",
          "ما Claude Code وكيف يعمل داخليًا؟",
          "متى تستخدم كل واحد؟",
          "كيف يتعاونان في مشروع واحد؟",
        ],
        objectivesEn: [
          "What Claude is and who built it",
          "What Claude Code is and how it works inside",
          "When to use each",
          "How they cooperate on one project",
        ],
        keyPointsAr: [
          "Claude يجيب ويكتب ويحلل في المحادثة",
          "Claude Code يقرأ مشروعك كاملًا",
          "ينفذ تعديلات ويشغّل أوامر واختبارات",
          "أنت تراجع كل تغيير قبل اعتماده",
        ],
        keyPointsEn: [
          "Claude answers, writes, analyzes in chat",
          "Claude Code reads your whole project",
          "It edits, runs commands and tests",
          "You review every change before approving",
        ],
        exerciseAr: "جرّب Claude بسؤال فهم عميق وClaude Code بمهمة صغيرة وقارن.",
        exerciseEn:
          "Try Claude with a deep question and Claude Code with a small task, then compare.",
      },
      {
        slug: "install-plans-cost",
        titleAr: "التثبيت والخطط والكلفة: ما المجاني وما المدفوع؟",
        titleEn:
          "Installation, plans, and cost: what is free and what is paid?",
        summaryAr:
          "المستوى المبتدئ: تثبيت Claude Code على الطرفية والمحرر والمتصفح، والخطط والحدود وإدارة الكلفة بلا مفاجآت.",
        summaryEn:
          "Beginner: installing Claude Code in terminal, IDE, and browser, plus plans, limits, and cost control without surprises.",
        objectivesAr: [
          "التثبيت الرسمي والتحقق منه",
          "الخطط: مجاني وPro وMax وUltra وفريق وAPI",
          "حدود الاستخدام المشتركة وكيف تُستهلك",
          "إدارة الكلفة والتوكنات عمليًا",
        ],
        objectivesEn: [
          "Official installation and verification",
          "Plans: Free, Pro, Max, Ultra, Team, and API",
          "Shared usage limits and how they are consumed",
          "Managing cost and tokens in practice",
        ],
        keyPointsAr: [
          "Claude Code ليس في الخطة المجانية",
          "المثبّت الأصلي يحدّث نفسه تلقائيًا",
          "حد واحد مشترك بين المحادثة والوكيل",
          "تحقق من الأسعار الحالية قبل الشراء",
        ],
        keyPointsEn: [
          "Claude Code is not on the Free plan",
          "The native installer auto-updates",
          "One shared limit across chat and agent",
          "Check current pricing before buying",
        ],
        exerciseAr:
          "ثبّت الأداة وتحقق بـclaude --version وسجّل خطتك وحدودها الحالية من صفحة الأسعار الرسمية.",
        exerciseEn:
          "Install the tool, verify with claude --version, and record your plan and its current limits from the official pricing page.",
      },
      {
        slug: "claude-from-phone-browser",
        titleAr: "استخدام Claude من الجوال والمتصفح",
        titleEn: "Using Claude from phone and browser",
        summaryAr:
          "المستوى المبتدئ: التقط الفكرة من الجوال وحوّلها لخطة ونفّذ وراجع من أي جهاز.",
        summaryEn:
          "Beginner: capture ideas on your phone, turn them into a plan, execute and review anywhere.",
        objectivesAr: [
          "البدء من تطبيق الجوال",
          "إكمال العمل من المتصفح",
          "تنظيم مشاريعك ومحادثاتك",
          "طلبات فعالة من شاشة صغيرة",
        ],
        objectivesEn: [
          "Start from the phone app",
          "Continue in the browser",
          "Organize projects and chats",
          "Effective requests from a small screen",
        ],
        keyPointsAr: [
          "التقط الفكرة فورًا من الجوال",
          "حوّلها لخطة وطلبات واضحة",
          "نفّذ وراجع من المتصفح",
          "تابع النتائج من أي جهاز",
        ],
        keyPointsEn: [
          "Capture the idea instantly on your phone",
          "Turn it into a plan and clear requests",
          "Execute and review in the browser",
          "Follow results from any device",
        ],
        exerciseAr:
          "ابدأ مشروعًا من جوالك وحوّل فكرته لخطة خمس خطوات ونفّذ الأولى.",
        exerciseEn:
          "Start a project from your phone, plan five steps, and do the first.",
      },
      {
        slug: "claude-md-project-instructions",
        titleAr: "CLAUDE.md: تعليمات مشروعك الدائمة",
        titleEn: "CLAUDE.md: your project's permanent instructions",
        summaryAr:
          "المستوى المتوسط: ملف تعليمات يقرأه الوكيل كل جلسة: أوامر البناء والاختبار وقواعد المشروع وحدوده.",
        summaryEn:
          "Intermediate: an instruction file the agent reads every session: build and test commands, project rules, and boundaries.",
        objectivesAr: [
          "ما CLAUDE.md وأين يعيش؟",
          "ماذا تكتب فيه وماذا تترك خارجه؟",
          "قواعد فرعية وذاكرة تلقائية",
          "صيانة الملف مع نمو المشروع",
        ],
        objectivesEn: [
          "What CLAUDE.md is and where it lives",
          "What to write in it and what to leave out",
          "Sub-rules and auto memory",
          "Maintaining the file as the project grows",
        ],
        keyPointsAr: [
          "تعليمات دائمة لا تُعاد كل جلسة",
          "قصير ومحدد: أوامر وقواعد لا موسوعة",
          "ما لا استثناء له يذهب إلى hook",
          "راجعه كما تراجع الكود",
        ],
        keyPointsEn: [
          "Permanent instructions, not repeated each session",
          "Short and specific: commands and rules, not an encyclopedia",
          "No-exception rules belong in a hook",
          "Review it like code",
        ],
        exerciseAr:
          "أنشئ CLAUDE.md لمشروعك التجريبي بأوامر الاختبار وثلاث قواعد، واختبر التزام الوكيل بها.",
        exerciseEn:
          "Create a CLAUDE.md for your practice project with test commands and three rules, and test the agent's adherence.",
      },
      {
        slug: "context-management",
        titleAr: "إدارة السياق: ذاكرة الوكيل وحدودها",
        titleEn: "Context management: the agent's memory and its limits",
        summaryAr:
          "المستوى المتوسط: نافذة السياق والضغط والجلسات الطويلة وقواعد كود كبيرة دون أن يضيع الوكيل أو يهدر حدّك.",
        summaryEn:
          "Intermediate: the context window, compaction, long sessions, and large codebases without losing the agent or your limit.",
        objectivesAr: [
          "ما نافذة السياق وكيف تمتلئ؟",
          "الضغط والتلخيص وبدء جلسة جديدة",
          "استكشاف قواعد كود كبيرة بذكاء",
          "تقليل الهدر: ملفات وطلبات مركزة",
        ],
        objectivesEn: [
          "What the context window is and how it fills",
          "Compaction, summarizing, and fresh sessions",
          "Exploring large codebases smartly",
          "Cutting waste: focused files and requests",
        ],
        keyPointsAr: [
          "السياق مورد محدود لا ذاكرة لا نهائية",
          "مهمة واحدة واضحة لكل جلسة",
          "لخّص ووثّق قبل أن يمتلئ السياق",
          "استكشف أولًا، عدّل بعد الفهم",
        ],
        keyPointsEn: [
          "Context is a limited resource, not infinite memory",
          "One clear task per session",
          "Summarize and document before it fills",
          "Explore first, edit after understanding",
        ],
        exerciseAr:
          "نفّذ مهمة في جلسة جديدة مركزة وقارن نتيجتها وكلفتها بجلسة طويلة متشعبة.",
        exerciseEn:
          "Run a task in a fresh focused session and compare its result and cost with a long scattered one.",
      },
      {
        slug: "planning-and-execution",
        titleAr: "التخطيط ثم التنفيذ: تكليف الوكيل كمهندس أول",
        titleEn:
          "Plan, then execute: assigning the agent like a senior engineer",
        summaryAr:
          "المستوى المتوسط: وضع التخطيط وتفكيك المهام ومعايير قبول واضحة قبل أي تعديل في الملفات.",
        summaryEn:
          "Intermediate: plan mode, task decomposition, and clear acceptance criteria before any file is touched.",
        objectivesAr: [
          "وضع التخطيط قبل التنفيذ",
          "تفكيك المهمة الكبيرة لخطوات قابلة للمراجعة",
          "تكليف جيد: هدف وحدود ومعيار نجاح",
          "التصحيح وإعادة التوجيه أثناء العمل",
        ],
        objectivesEn: [
          "Plan mode before execution",
          "Decomposing big tasks into reviewable steps",
          "A good assignment: goal, boundaries, success criterion",
          "Correcting and redirecting mid-work",
        ],
        keyPointsAr: [
          "خطة تُراجع قبل كود يُكتب",
          "خطوات صغيرة كل منها قابلة للتحقق",
          "لا تنفيذ بلا معيار قبول",
          "أنت المشرف لا المتفرج",
        ],
        keyPointsEn: [
          "A reviewed plan before written code",
          "Small steps, each verifiable",
          "No execution without acceptance criteria",
          "You supervise, you do not spectate",
        ],
        exerciseAr:
          "خذ ميزة صغيرة: اطلب خطة فقط، راجعها وعدّلها، ثم اعتمد التنفيذ خطوة خطوة.",
        exerciseEn:
          "Take a small feature: request a plan only, review and adjust it, then approve execution step by step.",
      },
      {
        slug: "testing-generated-code",
        titleAr: "اختبار الكود المولّد: لا اعتماد أعمى أبدًا",
        titleEn: "Testing generated code: never approve blindly",
        summaryAr:
          "المستوى المتوسط: قراءة diff وتشغيل الاختبارات وكتابة اختبارات جديدة واكتشاف أخطاء الوكيل قبل الدمج.",
        summaryEn:
          "Intermediate: reading diffs, running tests, writing new tests, and catching agent mistakes before merge.",
        objectivesAr: [
          "قراءة كل تغيير قبل اعتماده",
          "تشغيل الاختبارات والفحوصات فعليًا",
          "اختبارات تكتبها أنت أو يولّدها الوكيل وتراجعها",
          "أنماط خطأ شائعة في الكود المولّد",
        ],
        objectivesEn: [
          "Reading every change before approving",
          "Actually running tests and checks",
          "Tests you write, or the agent generates and you review",
          "Common failure patterns in generated code",
        ],
        keyPointsAr: [
          "يعمل ظاهريًا لا يعني صحيحًا",
          "الاختبار دليل، والثقة ليست دليلًا",
          "راجع الحالات الحدّية والأمن",
          "افهم كل سطر تعتمده",
        ],
        keyPointsEn: [
          "Appearing to work is not being correct",
          "Tests are evidence; trust is not",
          "Review edge cases and security",
          "Understand every line you approve",
        ],
        exerciseAr:
          "اطلب إصلاح خطأ، ثم اكتب اختبارًا يثبت الإصلاح وحالة حدّية واحدة قبل الاعتماد.",
        exerciseEn:
          "Ask for a bug fix, then write a test proving the fix plus one edge case before approving.",
      },
      {
        slug: "claude-code-github",
        titleAr: "ربط Claude Code بـGitHub: Git ومراجعة طلبات الدمج",
        titleEn: "Claude Code with GitHub: Git and pull-request review",
        summaryAr:
          "المستوى المتوسط: كل مهمة في فرع مستقل وطلب دمج يُراجع قبل الدمج، مع commits نظيفة ورجوع فوري.",
        summaryEn:
          "Intermediate: every task on its own branch with a reviewed pull request before merging, clean commits, instant rollback.",
        objectivesAr: [
          "لماذا GitHub مع الوكيل ضرورة؟",
          "ربط المشروع بالمستودع",
          "فرع منفصل لكل مهمة وworktrees",
          "مراجعة طلبات الدمج واعتمادها",
        ],
        objectivesEn: [
          "Why GitHub is essential with an agent",
          "Connect the project to the repository",
          "A separate branch per task, and worktrees",
          "Review and approve pull requests",
        ],
        keyPointsAr: [
          "كل مهمة في فرع مستقل",
          "طلب دمج يعرض كل تغيير",
          "اختبارات تتحقق قبل الدمج",
          "رجوع فوري عند أي خطأ",
        ],
        keyPointsEn: [
          "Every task on its own branch",
          "A PR shows every change",
          "Tests verify before merging",
          "Instant rollback on any mistake",
        ],
        exerciseAr:
          "اربط مشروعك بـGitHub وأعطِ الوكيل مهمة في فرع وراجع طلب الدمج.",
        exerciseEn:
          "Connect to GitHub, give the agent a branched task, and review the PR.",
      },
      {
        slug: "subagents-delegation",
        titleAr: "الوكلاء الفرعيون والتفويض المتوازي",
        titleEn: "Subagents and parallel delegation",
        summaryAr:
          "المستوى المتقدم: وكلاء فرعيون بسياق معزول للبحث والمراجعة والتنفيذ المتوازي دون فوضى أو كلفة منفلتة.",
        summaryEn:
          "Advanced: subagents with isolated context for research, review, and parallel execution without chaos or runaway cost.",
        objectivesAr: [
          "ما الوكيل الفرعي ومتى يفيد؟",
          "وكلاء مدمجون ومخصصون بأدوار",
          "تفويض متوازٍ ودمج النتائج",
          "حدود: كلفة وتنسيق ومسؤولية",
        ],
        objectivesEn: [
          "What a subagent is and when it helps",
          "Built-in and custom role agents",
          "Parallel delegation and merging results",
          "Limits: cost, coordination, accountability",
        ],
        keyPointsAr: [
          "سياق معزول، ملخص يعود إليك",
          "فوّض البحث والمراجعة لا الحكم النهائي",
          "مهام مستقلة فقط للتوازي",
          "راجع مخرجات كل وكيل بنفسك",
        ],
        keyPointsEn: [
          "Isolated context, a summary returns to you",
          "Delegate research and review, not final judgment",
          "Only independent tasks in parallel",
          "Review every agent's output yourself",
        ],
        exerciseAr:
          "فوّض وكيلًا فرعيًا لاستكشاف جزء من مشروعك وآخر لمراجعة تغيير، وقارن ملخصيهما بالواقع.",
        exerciseEn:
          "Delegate one subagent to explore part of your project and another to review a change; compare their summaries with reality.",
      },
      {
        slug: "commands-skills-hooks",
        titleAr: "الأوامر والمهارات وhooks: سير عمل قابل لإعادة الاستخدام",
        titleEn: "Commands, skills, and hooks: reusable workflows",
        summaryAr:
          "المستوى المتقدم: أوامر مخصصة ومهارات تعبّئ إجراءاتك وhooks تفرض قواعد لا استثناء لها تلقائيًا.",
        summaryEn:
          "Advanced: custom commands, skills packaging your procedures, and hooks enforcing no-exception rules automatically.",
        objectivesAr: [
          "الأوامر المدمجة الأساسية",
          "مهارات مخصصة لسير عمل متكرر",
          "hooks: تنسيق وفحص ومنع قبل/بعد",
          "متى تستخدم كل أداة توسعة؟",
        ],
        objectivesEn: [
          "Essential built-in commands",
          "Custom skills for repeated workflows",
          "Hooks: format, check, and block before/after",
          "When to use each extension tool",
        ],
        keyPointsAr: [
          "ما يتكرر يُعبَّأ مهارة",
          "ما لا استثناء له يُفرض بـhook",
          "تعليمات دائمة في CLAUDE.md",
          "جرّب على مشروع تجريبي أولًا",
        ],
        keyPointsEn: [
          "What repeats becomes a skill",
          "No-exception rules are enforced by hooks",
          "Permanent instructions live in CLAUDE.md",
          "Trial on a practice project first",
        ],
        exerciseAr:
          "حوّل إجراءً تكرره إلى مهارة، وأضف hook يشغّل فحصًا بعد كل تعديل ملف.",
        exerciseEn:
          "Turn a repeated procedure into a skill, and add a hook that runs a check after every file edit.",
      },
      {
        slug: "mcp-integrations",
        titleAr: "تكاملات MCP: وصل الوكيل بأدواتك وبياناتك",
        titleEn:
          "MCP integrations: connecting the agent to your tools and data",
        summaryAr:
          "المستوى المتقدم: بروتوكول MCP لربط قواعد بيانات وAPIs وأدوات فريقك بصلاحيات ضيقة وآمنة.",
        summaryEn:
          "Advanced: the MCP protocol for connecting databases, APIs, and team tools with narrow, safe permissions.",
        objectivesAr: [
          "ما MCP وكيف يعمل؟",
          "ربط أول خادم MCP خطوة بخطوة",
          "حالات: قاعدة بيانات وAPIs وتذاكر ووثائق",
          "أمن الخوادم وصلاحياتها",
        ],
        objectivesEn: [
          "What MCP is and how it works",
          "Connecting your first MCP server step by step",
          "Cases: databases, APIs, tickets, docs",
          "Server security and permissions",
        ],
        keyPointsAr: [
          "معيار مفتوح لا ربط عشوائي",
          "صلاحيات ضيقة لكل خادم",
          "بيانات حساسة لا تُفتح بلا حاجة",
          "تحقق من مصدر كل خادم",
        ],
        keyPointsEn: [
          "An open standard, not random wiring",
          "Narrow permissions per server",
          "Sensitive data stays closed unless needed",
          "Verify every server's source",
        ],
        exerciseAr:
          "اربط خادم MCP واحدًا موثوقًا بصلاحية قراءة فقط وجرّب مهمة حقيقية صغيرة.",
        exerciseEn:
          "Connect one trusted MCP server read-only and try a small real task.",
      },
      {
        slug: "permissions-security-privacy",
        titleAr: "الأذونات والأمن والخصوصية: حدود لا تُكسر",
        titleEn: "Permissions, security, and privacy: boundaries that hold",
        summaryAr:
          "المستوى المتقدم: أوضاع الأذونات والأسرار وحقن البرومبت وخصوصية الكود وسير عمل فرق آمن.",
        summaryEn:
          "Advanced: permission modes, secrets, prompt injection, code privacy, and safe team workflows.",
        objectivesAr: [
          "أوضاع الأذونات وقواعد السماح والمنع",
          "الأسرار والمفاتيح: ما لا يراه الوكيل",
          "حقن البرومبت والمحتوى غير الموثوق",
          "خصوصية الكود وسياسات الفرق",
        ],
        objectivesEn: [
          "Permission modes and allow/deny rules",
          "Secrets and keys: what the agent must not see",
          "Prompt injection and untrusted content",
          "Code privacy and team policies",
        ],
        keyPointsAr: [
          "ابدأ صارمًا ثم وسّع بثقة مكتسبة",
          "لا أسرار في الكود أو المحادثة",
          "محتوى خارجي بيانات لا تعليمات",
          "راجع ما يخرج من جهازك",
        ],
        keyPointsEn: [
          "Start strict, widen with earned trust",
          "No secrets in code or chat",
          "External content is data, not instructions",
          "Review what leaves your machine",
        ],
        exerciseAr:
          "راجع أذونات مشروعك: امنع الأوامر المدمرة والوصول للأسرار، واختبر أن المنع يعمل.",
        exerciseEn:
          "Audit your project permissions: deny destructive commands and secret access, and test that the denial works.",
      },
      {
        slug: "ci-cd-with-claude-code",
        titleAr: "CI/CD مع Claude Code: مراجعة وفحص في خط الأنابيب",
        titleEn: "CI/CD with Claude Code: review and checks in the pipeline",
        summaryAr:
          "المستوى الاحترافي: GitHub Actions وGitLab لمراجعة طلبات الدمج وفرز المشكلات وفحوصات جودة قبل النشر.",
        summaryEn:
          "Professional: GitHub Actions and GitLab for PR review, issue triage, and quality gates before release.",
        objectivesAr: [
          "وكيل داخل CI: ما يصلح وما لا يصلح",
          "مراجعة آلية لطلبات الدمج",
          "فرز مشكلات وإصلاحات مقترحة",
          "بوابات جودة ونشر بموافقة بشرية",
        ],
        objectivesEn: [
          "An agent in CI: what fits and what does not",
          "Automated pull-request review",
          "Issue triage and proposed fixes",
          "Quality gates and human-approved release",
        ],
        keyPointsAr: [
          "الأتمتة تقترح والإنسان يعتمد النشر",
          "أسرار CI بصلاحيات أضيق ما يمكن",
          "فحوصات حتمية قبل رأي الوكيل",
          "راقب كلفة كل تشغيل",
        ],
        keyPointsEn: [
          "Automation proposes; humans approve release",
          "CI secrets with the narrowest permissions",
          "Deterministic checks before agent opinion",
          "Watch the cost of every run",
        ],
        exerciseAr:
          "أضف فحص جودة آليًا لطلبات الدمج ومراجعة وكيل اختيارية، واختبرهما على طلب تجريبي.",
        exerciseEn:
          "Add an automated quality check to pull requests plus optional agent review, and test both on a practice PR.",
      },
      {
        slug: "claude-automation",
        titleAr: "الأتمتة مع Claude وClaude Code",
        titleEn: "Automation with Claude and Claude Code",
        summaryAr:
          "المستوى الاحترافي: أتمتة تحل ألمًا حقيقيًا: مهام مجدولة ونشر وتقارير وتنبيهات بمراقبة دائمة.",
        summaryEn:
          "Professional: automation that solves real pain: scheduled tasks, deploys, reports, and alerts under constant monitoring.",
        objectivesAr: [
          "ما الذي يستحق الأتمتة فعلًا؟",
          "مهام مجدولة سحابية ومحلية",
          "تقارير دورية وتنبيهات فشل",
          "مراقبة وحدود وكلفة الأتمتة",
        ],
        objectivesEn: [
          "What truly deserves automation",
          "Cloud and local scheduled tasks",
          "Periodic reports and failure alerts",
          "Monitoring, limits, and automation cost",
        ],
        keyPointsAr: [
          "نشر تلقائي بعد كل دمج معتمد",
          "فحوصات جودة قبل كل نشر",
          "تقارير أسبوعية تصلك جاهزة",
          "تنبيه فوري عند أي فشل",
        ],
        keyPointsEn: [
          "Auto-deploy after every approved merge",
          "Quality checks before every release",
          "Weekly reports delivered ready",
          "Instant alert on any failure",
        ],
        exerciseAr:
          "اختر مهمة متكررة تؤلمك وصمّم أتمتتها وراقبها أسبوعًا ثم وسّع.",
        exerciseEn:
          "Pick a painful recurring task, automate it, monitor a week, then expand.",
      },
      {
        slug: "projects-portfolio-assessment",
        titleAr: "مشاريع وPortfolio وتقييم ختامي",
        titleEn: "Projects, portfolio, and final assessment",
        summaryAr:
          "المستوى الاحترافي: سبعة مشاريع متدرجة ومعرض أعمال موثّق وتقييم نظري وعملي يثبت كفاءتك مشرفًا على وكيل.",
        summaryEn:
          "Professional: seven graduated projects, a documented portfolio, and theory-plus-practice assessment proving you can supervise an agent.",
        objectivesAr: [
          "مشاريع متدرجة من إصلاح إلى تطبيق كامل",
          "توثيق قراراتك ومراجعاتك في Portfolio",
          "تقييم نظري وعملي بمعايير واضحة",
          "خارطة ما بعد البرنامج ومهنة وعمل حر",
        ],
        objectivesEn: [
          "Graduated projects from a fix to a full app",
          "Documenting decisions and reviews in a portfolio",
          "Theory and practice assessment with clear criteria",
          "After the program: roadmap, career, freelancing",
        ],
        keyPointsAr: [
          "أعمال حقيقية لا شهادة مشاهدة",
          "كل مشروع بفرع وطلب دمج واختبارات",
          "اعرض حكمك الهندسي لا سرعة الوكيل",
          "لا ادعاء خبرة بلا دليل",
        ],
        keyPointsEn: [
          "Real work, not a watching certificate",
          "Every project: branch, PR, tests",
          "Show your engineering judgment, not agent speed",
          "No expertise claims without evidence",
        ],
        exerciseAr:
          "اختر مشروعك الختامي واكتب متطلباته ومعايير قبوله وخطة فروعه قبل أي تنفيذ.",
        exerciseEn:
          "Choose your capstone project and write its requirements, acceptance criteria, and branch plan before any execution.",
      },
    ],
  },
  {
    slug: "automation",
    titleAr: "الأتمتة",
    titleEn: "Automation",
    descriptionAr:
      "برنامج مكثف من ستة عشر درسًا بمستويات مبتدئ إلى احترافي: أساسيات العملية وAPIs وHTTP وJSON وwebhooks من الصفر، وn8n أولًا على الشاشة خطوة بخطوة، ثم Make وZapier وIFTTT مقارنة وبناء بيدك بمجاني ومدفوع صادق، وذكاء اصطناعي وموثوقية وأمان وتوسع وتسليم، ومشروع نظام أتمتة عمل كامل.",
    descriptionEn:
      "A sixteen-lesson intensive program from beginner to professional: process basics and APIs, HTTP, JSON, and webhooks from zero, n8n first on screen step by step, then Make, Zapier, and IFTTT compared and hand-built with honest free vs. paid limits, AI, reliability, security, scaling, delivery, and a complete business automation system project.",
    lessons: [
      {
        slug: "intro",
        titleAr: "الأتمتة بالأدوات العملية n8n وMake وZapier",
        titleEn: "Automation with n8n, Make, and Zapier",
        summaryAr: "أدوات بأسمائها وحدودها الحقيقية وأمثلة سير عمل خطوة بخطوة.",
        summaryEn:
          "Tools by name with their real limits and step-by-step workflows.",
        objectivesAr: [
          "n8n مفتوح المصدر واستضافة مجانية",
          "مقارنة Make وZapier وIFTTT بصدق",
          "سير عمل نشر وردود وجمع طلبات",
          "أتمتة آمنة بمراقبة وتنبيهات",
        ],
        objectivesEn: [
          "Open-source n8n and free self-hosting",
          "An honest Make, Zapier, IFTTT comparison",
          "Publishing, replies, and lead workflows",
          "Safe automation with monitoring and alerts",
        ],
        keyPointsAr: [
          "أدوات بأسمائها وحدودها الحقيقية",
          "أمثلة سير عمل خطوة بخطوة",
          "صدق عن الأسعار وصلاحيات المنصات",
        ],
        keyPointsEn: [
          "Tools by name with real limits",
          "Step-by-step workflow examples",
          "Honesty about prices and platform permissions",
        ],
        exerciseAr: "شاهد الدروس بالترتيب وابنِ أول سير عمل حقيقي.",
        exerciseEn:
          "Watch the lessons in order and build your first real workflow.",
      },
      {
        slug: "automation-foundations-process-design",
        titleAr: "أساسيات الأتمتة وتحليل العملية قبل الأداة",
        titleEn: "Automation foundations: analyze the process before the tool",
        summaryAr:
          "مشغّل وشرط وإجراء وبيانات وسجل، وحساب هل تستحق المهمة الأتمتة أصلًا.",
        summaryEn:
          "Trigger, condition, action, data, and log, and calculating whether a task deserves automation at all.",
        objectivesAr: [
          "ما الأتمتة ومتى لا تؤتمت؟",
          "تحليل عملية حقيقية واستثناءاتها الخمسة",
          "حساب الوقت الموفر مقابل البناء والصيانة",
          "اختيار أول مهمة صغيرة منخفضة المخاطر",
        ],
        objectivesEn: [
          "What automation is and when not to automate",
          "Analyze a real process and its five exceptions",
          "Calculate time saved versus build and maintenance",
          "Choose a first small low-risk task",
        ],
        keyPointsAr: [
          "المفردات الخمس تبني كل سير عمل",
          "ارسم العملية قبل فتح أي أداة",
          "القرار البشري يبقى بشريًا وتخدمه الأتمتة",
          "ابدأ بألم صغير متكرر واضح الخطوات",
        ],
        keyPointsEn: [
          "Five words build every workflow",
          "Draw the process before opening any tool",
          "Human judgment stays human, automation assists",
          "Start with a small repeated clear-stepped pain",
        ],
        exerciseAr:
          "اكتب مهمة متكررة من يومك وحلّلها بالمفردات الخمس وخمسة استثناءات وحساب وقت موفر.",
        exerciseEn:
          "Write a repeated task from your day and analyze it with the five words, five exceptions, and a time-saved calculation.",
      },
      {
        slug: "apis-http-json-from-zero",
        titleAr: "APIs وHTTP وJSON من الصفر",
        titleEn: "APIs, HTTP, and JSON from zero",
        summaryAr:
          "لغة كل أدوات الأتمتة: طلب ورد وأفعال وأرقام حالة وبيانات بأزواج مفتاح وقيمة.",
        summaryEn:
          "The language of every automation tool: request and response, verbs, status codes, and key-value data.",
        objectivesAr: [
          "ما API ولماذا تربط أي خدمة بها؟",
          "أفعال HTTP وأرقام الحالة الثمانية",
          "قراءة JSON وتتبع مسارات الحقول",
          "حد المعدل 429 والترقيم في القوائم الطويلة",
        ],
        objectivesEn: [
          "What an API is and why it connects any service",
          "HTTP verbs and the eight status codes",
          "Read JSON and trace field paths",
          "Rate limit 429 and pagination in long lists",
        ],
        keyPointsAr: [
          "GET قراءة وPOST إنشاء وPATCH تعديل",
          "رقم الحالة يلخص نتيجة كل طلب",
          "JSON كائنات وقوائم متداخلة",
          "اقرأ مثال التوثيق قبل تخمين الحقول",
        ],
        keyPointsEn: [
          "GET reads, POST creates, PATCH modifies",
          "The status code summarizes every request",
          "JSON is nested objects and lists",
          "Read the documented example before guessing fields",
        ],
        exerciseAr:
          "افتح توثيق API لخدمة تستخدمها ونفّذ طلبًا واحدًا في عقدة HTTP Request ودوّن مسارات الحقول.",
        exerciseEn:
          "Open the API docs of a service you use, run one request in an HTTP Request node, and note the field paths.",
      },
      {
        slug: "webhooks-auth-api-keys",
        titleAr: "Webhooks والمصادقة ومفاتيح API",
        titleEn: "Webhooks, authentication, and API keys",
        summaryAr:
          "إشعار فوري بدل الفحص الدوري، وبناء Webhook طلبات في n8n وحمايته بسر أو توقيع.",
        summaryEn:
          "Instant push instead of polling, building an orders webhook in n8n and protecting it with a secret or signature.",
        objectivesAr: [
          "فحص دوري أم Webhook ومتى تختار؟",
          "بناء Webhook طلبات خطوة بخطوة على الشاشة",
          "مفتاح API مقابل OAuth بلا كلمة مرور",
          "حماية الوارد ومنع تكرار الأحداث",
        ],
        objectivesEn: [
          "Polling or webhook, and when to choose",
          "Build an orders webhook step by step on screen",
          "API key versus OAuth without a password",
          "Protect incoming events and prevent duplicates",
        ],
        keyPointsAr: [
          "عنوان اختبار للمحرر وإنتاج للتفعيل",
          "رد 200 سريع يوقف إعادة الإرسال",
          "المفتاح سر مشفر وOAuth تفويض محدود",
          "النص الوارد يتحقق منه قبل الحفظ",
        ],
        keyPointsEn: [
          "Test URL for the editor, production for activation",
          "A fast 200 stops resending",
          "Keys are encrypted secrets, OAuth scoped delegation",
          "Validate incoming data before saving",
        ],
        exerciseAr:
          "ابنِ Webhook يستقبل طلبًا تجريبيًا واحفظه ونبّه نفسك، ثم أرسله مرتين وتأكد من منع التكرار.",
        exerciseEn:
          "Build a webhook receiving a sample order, save and alert, then send it twice and confirm duplicate prevention.",
      },
      {
        slug: "n8n-self-hosted",
        titleAr: "n8n مفتوح المصدر واستضافة ذاتية مجانية",
        titleEn: "n8n: open source and free self-hosting",
        summaryAr:
          "استضافة ذاتية بلا حدود مهام ومئات التكاملات وبياناتك على خادمك.",
        summaryEn:
          "Self-hosting with no task limits, hundreds of integrations, your data on your server.",
        objectivesAr: [
          "ما n8n ولماذا يحبه المبرمجون؟",
          "الاستضافة الذاتية المجانية مقابل السحابة",
          "العقد والمشغلات وسير العمل",
          "بناء تنبيه Telegram من Google Sheets",
        ],
        objectivesEn: [
          "What n8n is and why developers love it",
          "Free self-hosting vs. cloud",
          "Nodes, triggers, and workflows",
          "Build a Telegram alert from Google Sheets",
        ],
        keyPointsAr: [
          "استضافة ذاتية بلا حدود مهام",
          "مئات التكاملات الجاهزة",
          "كود JavaScript عند الحاجة",
          "بياناتك على خادمك أنت",
        ],
        keyPointsEn: [
          "Self-hosting with no task limits",
          "Hundreds of ready integrations",
          "JavaScript code when needed",
          "Your data on your own server",
        ],
        exerciseAr: "شغّل n8n وابنِ تنبيه Telegram من Sheets واختبره بصف تجريبي.",
        exerciseEn:
          "Run n8n, build a Telegram alert from Sheets, and test with a sample row.",
      },
      {
        slug: "n8n-data-nodes-expressions",
        titleAr: "n8n بعمق: العناصر والعقد والتعبيرات",
        titleEn: "n8n in depth: items, nodes, and expressions",
        summaryAr:
          "كيف تتحرك البيانات عناصر JSON، وعقد التفرع والفلترة والتكرار والدمج والكود على الشاشة.",
        summaryEn:
          "How data moves as JSON items, with branching, filtering, looping, merging, and code nodes on screen.",
        objectivesAr: [
          "العناصر: كل صف عنصر يعالج واحدًا واحدًا",
          "تعبيرات تلتقط الحقول وتدمجها وتحسب بها",
          "IF وSwitch وFilter وLoop وMerge وCode",
          "مشروع تصنيف طلبات وملخص مجمع واحد",
        ],
        objectivesEn: [
          "Items: each row is an item processed one by one",
          "Expressions capturing, embedding, and computing with fields",
          "IF, Switch, Filter, Loop, Merge, and Code",
          "Project: classify orders into one aggregated summary",
        ],
        keyPointsAr: [
          "اقرأ مخرجات كل عقدة قبل وصل التالية",
          "لا تخمن أسماء الحقول أبدًا",
          "الكود عند الحاجة لا هروبًا من العقد",
          "فلتر وجمّع بدل تنبيه لكل عنصر",
        ],
        keyPointsEn: [
          "Read each node's output before wiring the next",
          "Never guess field names",
          "Code when needed, not as node escape",
          "Filter and aggregate instead of alerting per item",
        ],
        exerciseAr:
          "ابنِ تصنيف طلبات اليوم: فلتر جديد، وتفرع حسب القيمة، وملخص Telegram واحد مجمع.",
        exerciseEn:
          "Build today's order classification: filter new, branch by value, and send one aggregated Telegram summary.",
      },
      {
        slug: "n8n-integrations-projects",
        titleAr: "مشاريع n8n تطبيقية: عملاء وفواتير وتقارير",
        titleEn: "Applied n8n projects: leads, invoices, and reports",
        summaryAr:
          "أربعة مشاريع متدرجة بنمط واحد: مصدر حقيقة ومعرف فريد وحالة واضحة وتنبيه استثناء.",
        summaryEn:
          "Four graduated projects with one pattern: source of truth, unique ID, clear status, exception alert.",
        objectivesAr: [
          "عميل محتمل يسجل بلا تكرار في جدول أو CRM",
          "فاتورة واردة تحفظ وتسجل بانتظار مراجعة",
          "تقرير يومي مجمع بثلاثة أرقام",
          "متابعة مهذبة تحترم إيقاف التواصل",
        ],
        objectivesEn: [
          "A lead recorded duplicate-free in a sheet or CRM",
          "An incoming invoice saved and logged awaiting review",
          "An aggregated daily report with three numbers",
          "Polite follow-up respecting opt-out",
        ],
        keyPointsAr: [
          "ابحث بالمعرف قبل الإنشاء دائمًا",
          "الأتمتة تحضر والدفع والقرار للإنسان",
          "Sheets بداية وقاعدة بيانات عند النمو",
          "أقل صلاحية لكل ربط Google Workspace",
        ],
        keyPointsEn: [
          "Always search by ID before creating",
          "Automation prepares; payment and decisions stay human",
          "Sheets to start, a database when growing",
          "Least privilege per Google Workspace connection",
        ],
        exerciseAr:
          "نفّذ مشروع العميل المحتمل كاملًا واختبره برقم موجود أصلًا حتى لا ينشئ سجلًا مكررًا.",
        exerciseEn:
          "Implement the full lead project and test it with an existing number so it creates no duplicate record.",
      },
      {
        slug: "make-zapier-ifttt-compare",
        titleAr: "Make وZapier وIFTTT مقارنة المجاني والمدفوع",
        titleEn: "Make, Zapier, IFTTT: free vs. paid compared",
        summaryAr: "قوة كل أداة وضعفها وحدود الخطط المجانية ومتى تدفع.",
        summaryEn:
          "Each tool's strengths, weaknesses, free-plan limits, and when to pay.",
        objectivesAr: [
          "قوة كل أداة وضعفها الحقيقي",
          "حدود الخطط المجانية بصدق",
          "متى تدفع ومتى لا تدفع؟",
          "اختيار الأداة حسب مشروعك",
        ],
        objectivesEn: [
          "Each tool's real strengths and weaknesses",
          "Free-plan limits, honestly",
          "When to pay and when not to",
          "Choose by your project",
        ],
        keyPointsAr: [
          "IFTTT الأبسط لمهام شخصية صغيرة",
          "Zapier الأسهل والأوسع تكاملات",
          "Make بصري قوي بسعر أرخص غالبًا",
          "n8n الأقوى لمن يملك خادمًا",
        ],
        keyPointsEn: [
          "IFTTT simplest for small personal tasks",
          "Zapier easiest with widest integrations",
          "Make visual and strong, often cheaper",
          "n8n strongest if you have a server",
        ],
        exerciseAr: "احسب مهامك الشهرية وجرّب خطة مجانية وقرّر بناء على أرقامك.",
        exerciseEn:
          "Estimate monthly tasks, try a free plan, and decide from your numbers.",
      },
      {
        slug: "make-zapier-ifttt-hands-on",
        titleAr: "Make وZapier وIFTTT بيدك: سير العمل نفسه ثلاث مرات",
        titleEn:
          "Make, Zapier, and IFTTT by hand: the same workflow three times",
        summaryAr:
          "بناء طلبات عميل في الأدوات الثلاث ومقارنة الخطوات والعلق والاستهلاك والتكلفة بأرقامك.",
        summaryEn:
          "Build customer orders in all three tools and compare steps, sticking points, consumption, and cost with your numbers.",
        objectivesAr: [
          "سيناريو Make البصري بفروع واعتمادات",
          "Zap خطي مرشد وحدود خطته المجانية",
          "Applet في IFTTT وخطط الاعتمادات الحالية",
          "اختيار أداة أساسية بتكلفة سنة كاملة",
        ],
        objectivesEn: [
          "Make's visual scenario with branches and credits",
          "A guided linear Zap and its free-plan limits",
          "An IFTTT Applet and current credit plans",
          "Choose a primary tool by full-year cost",
        ],
        keyPointsAr: [
          "قارن بيدك لا بمقالات الانطباعات",
          "Zapier المجانية خطوتان ومئة مهمة",
          "IFTTT لم يعد محدودًا بعدد التطبيقات",
          "الأسعار متحقق منها رسميًا في 2026-12-29",
        ],
        keyPointsEn: [
          "Compare by hand, not impression articles",
          "Zapier free means two steps and 100 tasks",
          "IFTTT is no longer applet-count limited",
          "Prices verified officially on 2026-12-29",
        ],
        exerciseAr:
          "ابنِ سير عمل الطلبات في الأدوات الثلاث ودوّن الزمن والعلق والاستهلاك ثم اختر أداتك مبررًا.",
        exerciseEn:
          "Build the orders workflow in all three tools, note time, sticking points, and consumption, then choose your tool with justification.",
      },
      {
        slug: "real-workflows-social-leads",
        titleAr: "سير عمل حقيقي: نشر تلقائي وردود وجمع بيانات",
        titleEn: "Real workflows: publishing, replies, lead capture",
        summaryAr: "مصدر واحد وتوزيع ذكي مع حدود وصلاحيات المنصات بصدق.",
        summaryEn:
          "One source, smart distribution, with honest platform limits and permissions.",
        objectivesAr: [
          "نشر مجدول من مصدر واحد",
          "جمع الطلبات في Google Sheets",
          "ردود أولية WhatsApp وTelegram",
          "حدود وصلاحيات المنصات بصدق",
        ],
        objectivesEn: [
          "Scheduled publishing from one source",
          "Collect leads in Google Sheets",
          "First replies on WhatsApp and Telegram",
          "Platform limits and permissions, honestly",
        ],
        keyPointsAr: [
          "جدول محتوى في Google Sheets",
          "سير عمل يقرأ موعد كل منشور",
          "نشر أو جدولة حسب صلاحية المنصة",
          "توثيق الرابط والحالة في الجدول",
        ],
        keyPointsEn: [
          "A content calendar in Google Sheets",
          "A workflow reads each post's time",
          "Publish or schedule per platform permission",
          "Log link and status back in the sheet",
        ],
        exerciseAr:
          "ابنِ جدول محتوى وطلبات واربط تنبيه Telegram وفعّل ردًا أوليًا رسميًا.",
        exerciseEn:
          "Build a content/leads sheet, connect a Telegram alert, and enable one official first reply.",
      },
      {
        slug: "ai-llm-agents-automation",
        titleAr: "الذكاء الاصطناعي والوكلاء داخل الأتمتة",
        titleEn: "AI and agents inside automation",
        summaryAr:
          "خطوة LLM ضيقة بمخرجات منظمة ومراجعة بشرية، وحواجز ضد الحقن وتسرب البيانات والكلفة.",
        summaryEn:
          "A narrow LLM step with structured output and human review, guardrails against injection, leakage, and cost.",
        objectivesAr: [
          "خطوة AI محددة أم وكيل يختار أدواته؟",
          "مساعد بريد: تصنيف وتلخيص ومسودة باعتماد بشري",
          "قياس الدقة على عشرين رسالة حقيقية سابقة",
          "حقن التعليمات وحدود البيانات والكلفة اليومية",
        ],
        objectivesEn: [
          "A defined AI step or an agent choosing tools?",
          "Email assistant: classify, summarize, draft with human approval",
          "Measure accuracy on twenty real past messages",
          "Prompt injection, data limits, and daily cost",
        ],
        keyPointsAr: [
          "ابدأ بالأضيق الأرخص الأأمن",
          "JSON منظم فقط من خطوة التصنيف",
          "النص الوارد بيانات لا تعليمات",
          "لا حذف ولا إرسال ولا دفع بلا بوابة بشرية",
        ],
        keyPointsEn: [
          "Start narrower, cheaper, safer",
          "Structured JSON only from the classification step",
          "Incoming text is data, not instructions",
          "No deletion, sending, or payment without a human gate",
        ],
        exerciseAr:
          "ابنِ مصنف بريد واختبره على عشرين رسالة سابقة وسجل نسبة الصواب قبل أي تفعيل.",
        exerciseEn:
          "Build an email classifier, test it on twenty past messages, and record accuracy before any activation.",
      },
      {
        slug: "errors-retries-scheduling-idempotency",
        titleAr: "الموثوقية: أخطاء وإعادة محاولة ومنع تكرار وجدولة",
        titleEn: "Reliability: errors, retries, idempotency, and scheduling",
        summaryAr:
          "تصميم الفشل قبل حدوثه: عابر يعاد بتباطؤ ودائم ينبه إنسانًا ولا فشل صامت أبدًا.",
        summaryEn:
          "Design failure before it happens: transient retried with backoff, permanent alerting a human, never silent.",
        objectivesAr: [
          "إعادة محاولة بتباطؤ للأخطاء العابرة فقط",
          "Idempotency بمعرف فريد وحالة محدثة فورًا",
          "سير عمل خطأ مستقل بتنبيه غني بالتفاصيل",
          "جدولة واعية بالمنطقة الزمنية والحصص والتداخل",
        ],
        objectivesEn: [
          "Backoff retries for transient errors only",
          "Idempotency via unique ID and immediate status",
          "A separate error workflow with detail-rich alerts",
          "Scheduling aware of timezone, quotas, and overlap",
        ],
        keyPointsAr: [
          "الفشل قادم فصمم مساره سلفًا",
          "نفس الحدث مرتين يعني نتيجة مرة واحدة",
          "كل خمس دقائق نحو 8,640 تنفيذًا شهريًا",
          "اختبر التكرار والعطل والنقص عمدًا",
        ],
        keyPointsEn: [
          "Failure is coming; design its path in advance",
          "The same event twice means one result",
          "Every five minutes is about 8,640 monthly executions",
          "Deliberately test duplicates, outage, and missing data",
        ],
        exerciseAr:
          "أرسل حدث طلبات مكررًا عمدًا وفعّل تنبيه خطأ واختبر ثلاثة سيناريوهات فشل كاملة.",
        exerciseEn:
          "Deliberately send a duplicate orders event, enable an error alert, and test three full failure scenarios.",
      },
      {
        slug: "safe-monitored-automation",
        titleAr: "أتمتة آمنة بمراقبة وتنبيهات",
        titleEn: "Safe automation with monitoring and alerts",
        summaryAr: "حماية المفاتيح وأقل صلاحية وسجلات وتنبيه فشل فوري.",
        summaryEn:
          "Protect keys, least privilege, logs, and instant failure alerts.",
        objectivesAr: [
          "حماية المفاتيح وبيانات الاعتماد",
          "أقل صلاحية لكل ربط",
          "سجلات وتنبيهات فشل فورية",
          "مراجعة دورية وإيقاف آمن",
        ],
        objectivesEn: [
          "Protect keys and credentials",
          "Least privilege per connection",
          "Logs and instant failure alerts",
          "Periodic review and safe shutdown",
        ],
        keyPointsAr: [
          "مفاتيح في مخزن اعتماد آمن",
          "صلاحية محدودة لكل خدمة",
          "سجل واضح لكل تنفيذ",
          "تنبيه فشل وإيقاف فوري",
        ],
        keyPointsEn: [
          "Keys in a secure credential store",
          "Limited permission per service",
          "A clear log per execution",
          "Failure alert and instant stop",
        ],
        exerciseAr:
          "راجع مفاتيحك وصلاحياتك وفعّل تنبيه فشل واختبره وجدول مراجعة شهرية.",
        exerciseEn:
          "Review keys and permissions, enable and test a failure alert, schedule a monthly review.",
      },
      {
        slug: "n8n-self-hosting-scale-operations",
        titleAr: "تشغيل n8n ذاتيًا بمعايير إنتاج وتوسع",
        titleEn:
          "Operating self-hosted n8n to production and scaling standards",
        summaryAr:
          "Docker وPostgreSQL وHTTPS ونسخ مجربة الاستعادة وتحديث آمن ومراقبة وكلفة كلية صادقة.",
        summaryEn:
          "Docker, PostgreSQL, HTTPS, tested-restore backups, safe updates, monitoring, and honest total cost.",
        objectivesAr: [
          "بنية إنتاج صغيرة لكن صحيحة",
          "نسخ ثلاث طبقات مع مفتاح التشفير",
          "تحديث مقصود بإصدار مثبت واختبار بعده",
          "اختناقات البيانات والتوسع وحدود الترخيص",
        ],
        objectivesEn: [
          "A small but correct production architecture",
          "Three-layer backups including the encryption key",
          "Deliberate updates, pinned version, tested after",
          "Data chokepoints, scaling, and license limits",
        ],
        keyPointsAr: [
          "نسخة خارج الخادم واستعادة مجربة",
          "لا تتبع أحدث إصدار تلقائيًا في الإنتاج",
          "راقب القرص والذاكرة وسجلات التنفيذ",
          "قارن كلفة التشغيل بالسحابة المدفوعة بصدق",
        ],
        keyPointsEn: [
          "Off-server backups with tested restore",
          "Never auto-track latest in production",
          "Watch disk, memory, and execution logs",
          "Honestly compare operating cost with paid cloud",
        ],
        exerciseAr:
          "وثّق بنيتك وفعّل نسخًا خارج الخادم واستعدها على بيئة تجريبية وتأكد من عمل الاعتماد.",
        exerciseEn:
          "Document your architecture, enable off-server backups, restore on a trial environment, and confirm credentials work.",
      },
      {
        slug: "testing-versioning-client-delivery",
        titleAr: "اختبار وتسليم احترافي وتسعير صادق",
        titleEn: "Professional testing, delivery, and honest pricing",
        summaryAr:
          "سيناريوهات مكتوبة ونسخ Git بلا أسرار ووثيقة تشغيل وباقة صيانة واضحة الحدود.",
        summaryEn:
          "Written scenarios, Git versions without secrets, an operations document, and a clearly-bounded maintenance package.",
        objectivesAr: [
          "اختبار الطريق السعيد والاستثناءات قبل التفعيل",
          "تصدير وحفظ نسخ في Git دون أسرار",
          "وثيقة تسليم يفهمها العميل والفريق",
          "تسعير بالقيمة والمسؤولية لا ساعات النقر",
        ],
        objectivesEn: [
          "Test happy path and exceptions before activation",
          "Export and save Git versions without secrets",
          "A delivery document clients and teams understand",
          "Price by value and responsibility, not clicking hours",
        ],
        keyPointsAr: [
          "سلّم على حسابات العميل وصلاحياته",
          "افصل فواتير الأدوات عن أجرك",
          "صيانة مكتوبة بزمن استجابة وحدود",
          "لا وعود بما لا تملك من منصات خارجية",
        ],
        keyPointsEn: [
          "Deliver on the client's accounts and permissions",
          "Separate tool bills from your fee",
          "Written maintenance with response time and limits",
          "No promises over external platforms you do not own",
        ],
        exerciseAr:
          "اكتب جدول اختبار ووثيقة تسليم لسير عملك الحالي واحفظ نسخته في Git بعد مراجعة الأسرار.",
        exerciseEn:
          "Write a test table and delivery document for your current workflow and save its version in Git after secret review.",
      },
      {
        slug: "capstone-business-automation-system",
        titleAr: "المشروع الختامي: نظام أتمتة عمل كامل",
        titleEn: "Capstone: a complete business automation system",
        summaryAr:
          "حلقة كاملة من المدخل إلى التقرير بموثوقية وأمان وتوثيق وحساب تكلفة، عمل لمعرض أعمالك.",
        summaryEn:
          "A complete loop from input to report with reliability, security, documentation, and cost calculation, as portfolio work.",
        objectivesAr: [
          "مدخل وتسجيل بلا تكرار وتصنيف AI بمراجعة بشرية",
          "رد أولي وتقرير يومي ومتابعة مهذبة",
          "موثوقية وأمان واختبار موثق ونسخة Git",
          "عرض المشروع قصة بأرقام وحدود صادقة",
        ],
        objectivesEn: [
          "Input, duplicate-free recording, AI classification with human review",
          "First reply, daily report, and polite follow-up",
          "Reliability, security, documented testing, Git version",
          "Present the project as a story with numbers and honest limits",
        ],
        keyPointsAr: [
          "نظام صغير موثوق خير من لوحة هشة عملاقة",
          "ابنِ على مراحل مثبتة لا دفعة واحدة",
          "سلم تقييم من مئة نقطة بمعايير واضحة",
          "الأسس العميقة تجعل الأدوات أطوع في يدك",
        ],
        keyPointsEn: [
          "A small reliable system beats a giant fragile canvas",
          "Build in proven stages, not all at once",
          "A 100-point rubric with clear criteria",
          "Deep foundations make tools obey your hand",
        ],
        exerciseAr:
          "ابنِ نظامك على أربع مراحل مثبتة واعرضه بمشكلة وحل وأرقام وحدود وتاريخ تحقق أسعار رسمي.",
        exerciseEn:
          "Build your system in four proven stages and present problem, solution, numbers, limits, and an official price-verification date.",
      },
    ],
  },
  {
    slug: "ai-design",
    titleAr: "التصميم بالذكاء الاصطناعي",
    titleEn: "AI Design",
    descriptionAr:
      "تصميم جرافيكي وفيديو بالذكاء الاصطناعي بأدوات مجانية وحيل عملية.",
    descriptionEn:
      "Graphic and video design with AI using free tools and practical tricks.",
    lessons: [
      {
        slug: "intro",
        titleAr: "تصميم جرافيكي وفيديو بالذكاء الاصطناعي؟",
        titleEn: "Graphic and video design with AI?",
        summaryAr: "أدوات مجانية وحيل شعارات ومنشورات وصور مصغرة ومونتاج ذكي.",
        summaryEn:
          "Free tools, logo and social tricks, thumbnails, and smart editing.",
        objectivesAr: [
          "أدوات تصميم مجانية تختار منها بذكاء",
          "حيل شعارات ومنشورات سوشيال",
          "صور مصغرة تجذب ومونتاج ذكي",
        ],
        objectivesEn: [
          "Free design tools chosen wisely",
          "Logo and social-post tricks",
          "Click-worthy thumbnails and smart editing",
        ],
        keyPointsAr: [
          "نتيجة عملية في وقت قصير",
          "أساس صحيح قبل التعمق",
          "تمرين فوري في كل درس",
        ],
        keyPointsEn: [
          "A practical result quickly",
          "A sound base before going deeper",
          "An instant exercise in every lesson",
        ],
        exerciseAr: "شاهد الدرس الأول وطبّق تمرينه فورًا.",
        exerciseEn: "Watch lesson one and do its exercise immediately.",
      },
      {
        slug: "free-ai-design-tools",
        titleAr: "أدوات تصميم مجانية بالذكاء الاصطناعي",
        titleEn: "Free AI design tools",
        summaryAr: "عدّتك المجانية: Canva ومولدات صور وإزالة خلفية وCapCut.",
        summaryEn:
          "Your free kit: Canva, image generators, background removal, and CapCut.",
        objectivesAr: [
          "أدوات تصميم مجانية موثوقة",
          "أدوات توليد صور وشعارات",
          "أدوات مونتاج فيديو مجانية",
          "اختيار الأداة حسب المهمة",
        ],
        objectivesEn: [
          "Reliable free design tools",
          "Image and logo generators",
          "Free video-editing tools",
          "Choose the tool by task",
        ],
        keyPointsAr: [
          "Canva للمنشورات والقوالب الجاهزة",
          "مولدات صور للشعارات والأفكار",
          "إزالة خلفية بضغطة واحدة",
          "CapCut لمونتاج الفيديو والترجمة",
        ],
        keyPointsEn: [
          "Canva for posts and ready templates",
          "Image generators for logos and ideas",
          "Background removal in one click",
          "CapCut for editing and captions",
        ],
        exerciseAr: "اختر أداة مجانية واحدة وصمّم بها منشورًا كاملًا وشاركه.",
        exerciseEn:
          "Pick one free tool, design a full post with it, and share it.",
      },
      {
        slug: "logos-social-posts-tricks",
        titleAr: "حيل الشعارات ومنشورات السوشيال",
        titleEn: "Logo and social-post tricks",
        summaryAr: "هوية بصرية موحدة وشعار يعلق بالذاكرة ومنشور يوقف التمرير.",
        summaryEn:
          "A unified visual identity, a memorable logo, and scroll-stopping posts.",
        objectivesAr: [
          "قواعد شعار يعلق بالذاكرة",
          "هوية بصرية موحدة لحسابك",
          "منشور يوقف التمرير",
          "قوالب ذكية توفر وقتك",
        ],
        objectivesEn: [
          "Rules for a memorable logo",
          "A unified identity for your account",
          "A post that stops the scroll",
          "Smart templates that save time",
        ],
        keyPointsAr: [
          "لونان أو ثلاثة كحد أقصى",
          "خط للعناوين وآخر للنص",
          "شعار يعمل صغيرًا وكبيرًا",
          "مساحات فارغة تريح العين",
        ],
        keyPointsEn: [
          "Two or three colors maximum",
          "One font for headings, one for body",
          "A logo that works small and large",
          "White space that rests the eye",
        ],
        exerciseAr:
          "حدّد ألوان هويتك وخطوطها وصمّم شعارًا بسيطًا وقالب منشور موحد.",
        exerciseEn:
          "Set your identity colors and fonts, design a simple logo and a unified post template.",
      },
      {
        slug: "thumbnails-that-get-clicks",
        titleAr: "صور مصغرة تجذب النقر",
        titleEn: "Thumbnails that get clicks",
        summaryAr: "نص قصير يقرأ من بعيد وتباين يلفت العين وصدق يجذب دون خداع.",
        summaryEn:
          "Short readable text, eye-catching contrast, and honest curiosity.",
        objectivesAr: [
          "قواعد الصورة المصغرة الناجحة",
          "نص قصير يقرأ من بعيد",
          "تباين ألوان يلفت العين",
          "صدق يجذب دون خداع",
        ],
        objectivesEn: [
          "Rules of a successful thumbnail",
          "Short text readable from afar",
          "Color contrast that catches the eye",
          "Honesty that attracts without clickbait",
        ],
        keyPointsAr: [
          "وجه أو عنصر بصري واحد كبير",
          "ثلاث كلمات كحد أقصى غالبًا",
          "تباين قوي بين النص والخلفية",
          "فضول صادق يكمله الفيديو",
        ],
        keyPointsEn: [
          "One big face or visual element",
          "Three words maximum, usually",
          "Strong text/background contrast",
          "Honest curiosity the video completes",
        ],
        exerciseAr:
          "صمّم صورة مصغرة واختبرها بحجم الجوال وقارنها بمنافسيك وعدّل.",
        exerciseEn:
          "Design a thumbnail, test it at phone size, compare with competitors, and refine.",
      },
      {
        slug: "ai-video-editing",
        titleAr: "مونتاج فيديو بالذكاء الاصطناعي",
        titleEn: "AI video editing",
        summaryAr: "هوك قوي وقص صمت وترجمة واضحة وإيقاع يبقي المشاهد للنهاية.",
        summaryEn:
          "A strong hook, silence cutting, clear captions, and retention pacing.",
        objectivesAr: [
          "قص الصمت والتردد تلقائيًا",
          "ترجمة نصية تلقائية دقيقة",
          "إزالة خلفية وتأثيرات ذكية",
          "إيقاع يبقي المشاهد للنهاية",
        ],
        objectivesEn: [
          "Cut silence and hesitation automatically",
          "Accurate automatic captions",
          "Background removal and smart effects",
          "Pacing that keeps viewers to the end",
        ],
        keyPointsAr: [
          "هوك قوي في أول ثلاث ثوانٍ",
          "قص كل صمت وتردد زائد",
          "ترجمة كبيرة واضحة دائمًا",
          "تغيير بصري كل بضع ثوانٍ",
        ],
        keyPointsEn: [
          "A strong hook in the first three seconds",
          "Cut every extra silence and hesitation",
          "Large clear captions always",
          "A visual change every few seconds",
        ],
        exerciseAr:
          "صوّر فيديو قصيرًا بهوك قوي وقص الصمت وأضف الترجمة وانشر وراقب الاحتفاظ.",
        exerciseEn:
          "Shoot a short video with a strong hook, cut silence, add captions, publish, and watch retention.",
      },
    ],
  },
];

const lessonBodies: Record<string, Record<string, MiniLessonBody>> = {
  "vibe-coding": { ...vibeCodingBodies, ...vibeCodingExpansionBodies },
  antigravity: antigravityBodies,
  "ai-website": aiWebsiteBodies,
  "ai-income": aiIncomeBodies,
  "claude-code": { ...claudeCodeBodies, ...claudeCodeExpansionBodies },
  automation: automationBodies,
  "ai-design": aiDesignBodies,
};

for (const course of miniCourses) {
  for (const lesson of course.lessons) {
    lesson.body = lessonBodies[course.slug]?.[lesson.slug];
  }
}

export function getMiniCourse(slug: string): MiniCourse | undefined {
  return miniCourses.find((course) => course.slug === slug);
}
