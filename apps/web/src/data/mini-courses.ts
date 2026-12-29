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
import { vibeCodingBodies } from "./mini-content/vibe-coding";

export type { MiniLessonBody } from "./mini-content/types";

export type MiniLesson = {
  slug: string;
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
      "المنهج العام للبرمجة بالمحادثة بأي أداة ذكاء اصطناعي: من الفكرة إلى موقع منشور وأتمتة، من جوالك ودون لابتوب. (لبناء موقعك الشخصي خطوة بخطوة راجع برنامج «موقع بالذكاء الاصطناعي».)",
    descriptionEn:
      "Code by chatting from your phone: build a site, publish it, and automate it without a laptop.",
    lessons: [
      {
        slug: "intro",
        titleAr: "ما هو فايب كودينج؟ ولماذا يهمك؟",
        titleEn: "What is vibe coding and why does it matter?",
        summaryAr: "ثلاثة دروس قصيرة من فهم الفكرة إلى موقع منشور وأتمتة.",
        summaryEn:
          "Three short lessons from the idea to a published, automated site.",
        objectivesAr: [
          "ما فايب كودينج وكيف تبدأ من الجوال",
          "من الفكرة إلى موقع منشور برابط حقيقي",
          "الأتمتة وربط GitHub والنشر التلقائي",
        ],
        objectivesEn: [
          "What vibe coding is and how to start from your phone",
          "From idea to a published site with a real link",
          "Automation, GitHub, and automatic deployment",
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
        slug: "what-is-vibe-coding",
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
        slug: "idea-to-published-site",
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
        slug: "automation-github",
        titleAr: "الأتمتة وربط GitHub من جوالك",
        titleEn: "Automation and GitHub from your phone",
        summaryAr: "اربط مشروعك بـGitHub وفعّل النشر التلقائي والمهام المجدولة.",
        summaryEn:
          "Connect your project to GitHub and enable automatic deployment and scheduled tasks.",
        objectivesAr: [
          "ما الأتمتة ولماذا تغيّر عملك؟",
          "ربط Muse بحساب GitHub",
          "النشر التلقائي عند كل تعديل",
          "مهام مجدولة تعمل وحدها",
        ],
        objectivesEn: [
          "What automation is and why it changes your work",
          "Connect Muse to GitHub",
          "Automatic deployment on every change",
          "Scheduled tasks that run themselves",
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
      "أداتا Anthropic تحديدًا: الفرق بين Claude وClaude Code داخل مشروعك، الاستخدام من الجوال، GitHub والأتمتة. (لبيئة وكلاء Google راجع برنامج Antigravity.)",
    descriptionEn: "Claude vs. Claude Code, phone use, GitHub, and automation.",
    lessons: [
      {
        slug: "intro",
        titleAr: "Claude وClaude Code من أين تبدأ؟",
        titleEn: "Claude and Claude Code: where to start?",
        summaryAr:
          "الفرق بينهما والاستخدام من الجوال وربط GitHub والأتمتة الآمنة.",
        summaryEn: "The difference, phone use, GitHub, and safe automation.",
        objectivesAr: [
          "الفرق بين Claude وClaude Code",
          "الاستخدام من الجوال والمتصفح",
          "ربط GitHub والأتمتة الآمنة",
        ],
        objectivesEn: [
          "Claude vs. Claude Code",
          "Use from phone and browser",
          "GitHub and safe automation",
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
        slug: "claude-vs-claude-code",
        titleAr: "Claude وClaude Code ما الفرق؟",
        titleEn: "Claude vs. Claude Code: what's the difference?",
        summaryAr:
          "Claude يجيب ويحلل في المحادثة، وClaude Code ينفذ في مشروعك.",
        summaryEn:
          "Claude answers and analyzes in chat; Claude Code executes in your project.",
        objectivesAr: [
          "ما Claude ومن طوّره؟",
          "ما Claude Code وكيف يعمل؟",
          "متى تستخدم كل واحد؟",
          "كيف يتعاونان في مشروع واحد؟",
        ],
        objectivesEn: [
          "What Claude is and who built it",
          "What Claude Code is and how it works",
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
        slug: "claude-from-phone-browser",
        titleAr: "استخدام Claude من الجوال والمتصفح",
        titleEn: "Using Claude from phone and browser",
        summaryAr: "التقط الفكرة من الجوال وحوّلها لخطة ونفّذ وراجع من أي جهاز.",
        summaryEn:
          "Capture ideas on your phone, turn them into a plan, execute and review anywhere.",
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
        slug: "claude-code-github",
        titleAr: "ربط Claude Code بـGitHub",
        titleEn: "Connecting Claude Code to GitHub",
        summaryAr: "كل مهمة في فرع مستقل وطلب دمج يُراجع قبل الدمج.",
        summaryEn:
          "Every task on its own branch, with a reviewed pull request before merging.",
        objectivesAr: [
          "لماذا GitHub مع الوكيل ضرورة؟",
          "ربط المشروع بالمستودع",
          "فرع منفصل لكل مهمة",
          "مراجعة طلبات الدمج واعتمادها",
        ],
        objectivesEn: [
          "Why GitHub is essential with an agent",
          "Connect the project to the repository",
          "A separate branch per task",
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
        slug: "claude-automation",
        titleAr: "الأتمتة مع Claude وClaude Code",
        titleEn: "Automation with Claude and Claude Code",
        summaryAr: "أتمتة تحل ألمًا حقيقيًا: نشر وفحوصات وتقارير وتنبيهات.",
        summaryEn:
          "Automation that solves real pain: deploys, checks, reports, alerts.",
        objectivesAr: [
          "ما الذي يستحق الأتمتة فعلًا؟",
          "النشر التلقائي عند الاعتماد",
          "مهام مجدولة وتقارير دورية",
          "مراقبة وتنبيهات للأمان",
        ],
        objectivesEn: [
          "What truly deserves automation",
          "Automatic deployment on approval",
          "Scheduled tasks and periodic reports",
          "Monitoring and safety alerts",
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
  "vibe-coding": vibeCodingBodies,
  antigravity: antigravityBodies,
  "ai-website": aiWebsiteBodies,
  "ai-income": aiIncomeBodies,
  "claude-code": claudeCodeBodies,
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
