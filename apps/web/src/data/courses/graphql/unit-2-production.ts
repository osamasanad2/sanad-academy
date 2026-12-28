import type { CourseLesson } from "@/data/course-types";

export const graphqlUnit2Lessons: CourseLesson[] = [
  {
    slug: "authentication-field-authorization",
    titleAr:
      "المصادقة والتفويض على مستوى الحقل (`Authentication` و`Field Authorization`)",
    titleEn: "Authentication and field-level authorization",
    summaryAr:
      "في `GraphQL` نقطة نهاية واحدة تفتح رسم بيانات كاملًا، فالحماية على مستوى المسار لا تكفي: المصادقة (`Authentication`) تثبت من أنت في سياق الطلب، والتفويض (`Authorization`) يقرر لكل حقل وطفرة هل يحق لك. ستطبق فحص صلاحية على حقل حساس وطفرة، وتتعلم أن إخفاء حقل من الواجهة ليس حماية، وأن وجود الحقل في المخطط لا يعني إتاحته للجميع.",
    summaryEn:
      "In GraphQL one endpoint opens a whole data graph, so path-level protection does not suffice: authentication proves who you are in request context, and authorization decides per field and mutation whether you may. You will apply permission checks to a sensitive field and a mutation, and learn that hiding a field in the UI is not protection, and a field existing in the schema does not mean it is open to everyone.",
    duration: "110 دقيقة",
    source: "https://graphql.org/learn/authorization/",
    prerequisitesAr: [
      "إتمام دروس المحللات والسياق والطفرات.",
      "معرفة رموز `JWT` أو جلسات بمدخل من كورس أمان الويب.",
    ],
    prerequisitesEn: [
      "Resolvers, context, and mutations lessons.",
      "Introductory JWT or sessions from the web-security course.",
    ],
    objectivesAr: [
      "بناء هوية المستخدم في سياق الطلب من رمز مصادقة متحقق منه.",
      "تطبيق تفويض على حقل حساس بحسب دور المستخدم وملكيته.",
      "حماية طفرة بفحص صلاحية قبل أي كتابة.",
      "التمييز بين رفض حقل ورفض عملية كاملة وأثر كل في الرد.",
      "اختبار صلاحيات بأدوار متعددة وسياقات وهمية.",
    ],
    objectivesEn: [
      "Build user identity in request context from a verified auth token.",
      "Apply authorization on a sensitive field by user role and ownership.",
      "Protect a mutation with a permission check before any write.",
      "Distinguish field rejection from whole-operation rejection and each response effect.",
      "Test permissions with multiple roles and fake contexts.",
    ],
    explanationAr: [
      "المصادقة والتفويض سؤالان مختلفان: من أنت؟ وهل يحق لك هذا بالذات؟ في `REST` يحمي المسار غالبًا مجموعة بيانات متجانسة، أما في `GraphQL` فاستعلام واحد قد يلمس دورة عامة وبريد مدرّس وتقدم طالب آخر، فالحماية يجب أن تنزل إلى مستوى الحقل والكائن. الهوية تُبنى مرة في سياق الطلب بعد التحقق من الرمز أو الجلسة في طبقة `HTTP`، ثم كل محلل حساس يقرأ `context.user` ويقرر. لا هوية في السياق تعني زائرًا مجهولًا له حقول عامة فقط.",
      "التفويض طبقات: دور (`Role`) مثل طالب ومدرّس ومشرف، وملكية (`Ownership`) مثل تقدمك أنت لا تقدم غيرك، وحالة كيان مثل مسودة لا يراها إلا صاحبها. حقل بريد المدرّس قد يكون للمشرف وصاحبه فقط، فيعيد المحلل `null` أو خطأ صلاحية لغيرهما بحسب سياسة المنتج، بينما بقية الاستعلام تنجح ردًا جزئيًا. وطفرة نشر دورة ترفض قبل الكتابة إن لم يكن المنفذ مالكها أو مشرفًا. إخفاء الزر أو الحقل في واجهة العميل تجربة استخدام، لا حد أمني؛ المهاجم يرسل استعلامه بيده.",
      "أدوات التفويض تتنوع: فحوص داخل المحللات، أو طبقة وسيطة (`Middleware`) تلف المحللات بقواعد، أو توجيهات مخطط مثل `@auth(requires: ADMIN)` تعلن القاعدة في المخطط نفسه. أيًا اخترت فالقاعدة واحدة: قرار قرب البيانات، واختبارات بأدوار متعددة لكل حقل حساس وطفرة، وسجلات رفض بلا تسريب بيانات. واحذر تسريب الوجود: رد «غير موجود» و«ممنوع» المختلفان قد يكشفان وجود كيان خاص، فبعض المنتجات توحدهما عمدًا.",
    ],
    explanationEn: [
      "Authentication and authorization are different questions: who are you, and may you do this specifically? In REST a path usually guards homogeneous data; in GraphQL one query may touch a public course, an instructor email, and another learner's progress, so protection must descend to field and object level. Identity is built once in request context after verifying token or session in the HTTP layer; then each sensitive resolver reads `context.user` and decides. No identity in context means an anonymous visitor with public fields only.",
      "Authorization layers: role such as learner, instructor, admin; ownership such as your progress, not another's; and entity state such as a draft only its owner sees. An instructor email field may be for admin and owner only, its resolver returning `null` or a permission error to others per product policy, while the rest of the query succeeds as a partial response. A publish-course mutation rejects before writing unless the actor is owner or admin. Hiding a button or field in the client UI is user experience, not a security boundary; an attacker sends queries by hand.",
      "Authorization tools vary: checks inside resolvers, middleware wrapping resolvers with rules, or schema directives such as `@auth(requires: ADMIN)` declaring the rule in the schema itself. Whichever you choose, the rule is one: decision near the data, multi-role tests for every sensitive field and mutation, and rejection logs without data leakage. Beware existence leakage: differing 'not found' and 'forbidden' responses may reveal a private entity's existence, so some products deliberately unify them.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "فحص صلاحية حقل حساس في أسطر قليلة: دور أو ملكية. جرّب ذهنيًا ثلاثة سياقات: مشرف وصاحب وطالب.",
            "(1) `Instructor: { email: ... }` محلل صريح لحقل حساس لا محلل افتراضي. (2) `(instructor, _args, ctx)` الأب كائن المدرّس والسياق يحمل هوية الطلب. (3) `ctx.user?.role === 'ADMIN'` سماح بدور المشرف، وعلامة `?.` تحمي غياب مستخدم زائر. (4) `ctx.user?.id === instructor.id` سماح بالملكية لصاحب البريد نفسه. (5) `allowed ? instructor.email : null` غير المسموح يأخذ فراغًا معلنًا وبقية الرد تعيش.",
          ],
          en: [
            "A sensitive-field permission check in a few lines: role or ownership. Mentally try three contexts: admin, owner, learner.",
            "(1) `Instructor: { email: ... }` is an explicit resolver for a sensitive field, not the default. (2) `(instructor, _args, ctx)` parent is the instructor object; context carries request identity. (3) `ctx.user?.role === 'ADMIN'` allows the admin role; `?.` guards an absent visitor user. (4) `ctx.user?.id === instructor.id` allows ownership to the email's owner. (5) `allowed ? instructor.email : null` the disallowed get declared null; the rest of the response lives.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "const resolvers = {\n  Instructor: {\n    email: (instructor, _args, ctx) => {\n      const allowed =\n        ctx.user?.role === 'ADMIN' || ctx.user?.id === instructor.id;\n      return allowed ? instructor.email : null;\n    },\n  },\n};",
          explanation: {
            ar: "تفويض حقلي بدور وملكية، ورفض جزئي لا يسقط الاستعلام كله.",
            en: "Field authorization by role and ownership; partial rejection does not drop the whole query.",
          },
          expectedOutput:
            "# مشرف أو صاحب البريد: يعود البريد\n# طالب عادي أو زائر: يعود null وبقية الاستعلام تنجح",
        },
      },
      {
        title: {
          ar: "حماية طفرة وملكية كيان",
          en: "Protecting a mutation and entity ownership",
        },
        paragraphs: {
          ar: [
            "طفرة النشر تتحقق قبل الكتابة: مستخدم موجود، ودوره مدرّس أو مشرف، والدورة ملكه إن لم يكن مشرفًا. الرفض خطأ صلاحية واضح بلا أثر جانبي، ولا كتابة جزئية قبل اكتمال الفحوص. ترتيب الفحوص مهم: الهوية أولًا، ثم وجود الكيان، ثم الملكية، مع توحيد رد الغياب والمنع حيث يلزم إخفاء الوجود. وكل طفرة جديدة تدخل قائمة مراجعة صلاحيات واختبارات أدوار قبل إطلاقها، فالنسيان هنا ثغرة لا خطأ تجميلي.",
            "حقل تقدم طالب مثال ملكية نقي: `myProgress` يقرأ هوية السياق ولا يأخذ معرّف طالب من العميل أصلًا، فيستحيل طلب تقدم غيرك بتغيير وسيط. تصميم حقل لا يقبل معرّفًا خطيرًا أأمن من فحص بعده؛ اجعل الواجهة الآمنة هي الأسهل.",
          ],
          en: [
            "The publish mutation checks before writing: a user exists, their role is instructor or admin, and the course is theirs if not admin. Rejection is a clear permission error with no side effect, and no partial write before checks complete. Check order matters: identity first, then entity existence, then ownership, unifying absence and denial responses where existence must hide. Every new mutation enters a permission review list and role tests before release; forgetting here is a vulnerability, not a cosmetic bug.",
            "A learner-progress field is pure ownership: `myProgress` reads context identity and takes no learner id from the client at all, making another's progress unrequestable by changing an argument. Designing a field that accepts no dangerous identifier is safer than checking after; make the safe interface the easiest.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "const resolvers = {\n  Mutation: {\n    publishCourse: async (_p, args, ctx) => {\n      if (!ctx.user) throw new Error('UNAUTHENTICATED');\n      const course = await ctx.courses.bySlug(args.input.slug);\n      const allowed = ctx.user.role === 'ADMIN' ||\n        course?.ownerId === ctx.user.id;\n      if (!course || !allowed) throw new Error('FORBIDDEN');\n      return ctx.courses.publish(course.id);\n    },\n  },\n  Query: {\n    myProgress: (_p, _args, ctx) =>\n      ctx.user ? ctx.progress.byLearner(ctx.user.id) : null,\n  },\n};",
          explanation: {
            ar: "فحص قبل الكتابة وحقل ملكية بلا وسيط خطير.",
            en: "Check before writing; ownership field with no dangerous argument.",
          },
          expectedOutput:
            "# نشر محمي بهوية وملكية قبل الكتابة\n# وتقدمي بلا معرّف طالب من العميل أصلًا",
        },
      },
      {
        title: {
          ar: "أين تعيش قواعد التفويض؟",
          en: "Where do authorization rules live?",
        },
        paragraphs: {
          ar: [
            "فحص داخل كل محلل واضح لكنه يتكرر ويُنسى. طبقة وسيطة تلف المحللات بقواعد معلنة لكل حقل فتجمع السياسة في مكان واحد قابل للمراجعة. توجيه مخطط مثل `@auth` يجعل القاعدة مرئية في العقد نفسه لأدوات التوثيق والمراجعة. أي طبقة اخترتها، اختبرها بأدوار: زائر وطالب وصاحب ومشرف، لكل حقل حساس وطفرة، واجعل الاختبار جزءًا من قبول أي حقل جديد.",
            "سجّل الرفض بمعرّف طلب وحقل ودور بلا بيانات حساسة، فرصد محاولات استكشاف الحقول الممنوعة إنذار مبكر. ولا تسجل رموزًا أو بريدًا في سجلات الرفض؛ الأمان في السجلات جزء من الأمان.",
          ],
          en: [
            "Checks inside each resolver are clear but repeat and get forgotten. Middleware wrapping resolvers with declared per-field rules gathers policy in one reviewable place. A schema directive like `@auth` makes the rule visible in the contract itself for documentation and review tools. Whichever layer you choose, test it by roles: visitor, learner, owner, admin, for every sensitive field and mutation, and make the test part of accepting any new field.",
            "Log rejections with request id, field, and role without sensitive data; watching forbidden-field probing is early warning. Never log tokens or emails in rejection logs; log security is part of security.",
          ],
        },
        code: {
          language: "graphql",
          snippet:
            "directive @auth(requires: Role = ADMIN) on FIELD_DEFINITION\n\nenum Role { LEARNER INSTRUCTOR ADMIN }\n\ntype Instructor {\n  id: ID!\n  name: String!\n  email: String @auth(requires: ADMIN)\n}",
          explanation: {
            ar: "توجيه مخطط يعلن صلاحية الحقل في العقد لا في شيفرة مخفية فقط.",
            en: "A schema directive declaring field permission in the contract, not only hidden code.",
          },
          expectedOutput:
            "# قاعدة تفويض معلنة في المخطط نفسه\n# مرئية للتوثيق والمراجعة والأدوات",
        },
      },
      {
        title: {
          ar: "جدول قرار: حماية بحسب حساسية الحقل",
          en: "Decision table: protection by field sensitivity",
        },
        paragraphs: {
          ar: ["صنّف الحقل أولًا ثم طبّق حمايته واختباره."],
          en: ["Classify the field first, then apply its protection and test."],
        },
        table: {
          title: {
            ar: "جدول قرار: حماية بحسب حساسية الحقل",
            en: "Decision table: protection by field sensitivity",
          },
          headers: {
            ar: ["الحقل", "من يراه", "الرفض", "الاختبار"],
            en: ["Field", "Who sees it", "Rejection", "Test"],
          },
          rows: [
            {
              cellsAr: [
                "عنوان دورة منشورة",
                "الجميع بمن فيهم الزائر",
                "لا رفض",
                "زائر يقرأ بنجاح",
              ],
              cellsEn: [
                "Published course title",
                "Everyone including visitors",
                "No rejection",
                "Visitor reads successfully",
              ],
            },
            {
              cellsAr: [
                "بريد مدرّس",
                "المشرف وصاحبه",
                "`null` أو خطأ صلاحية",
                "طالب يأخذ رفضًا جزئيًا",
              ],
              cellsEn: [
                "Instructor email",
                "Admin and owner",
                "`null` or permission error",
                "Learner gets partial rejection",
              ],
            },
            {
              cellsAr: [
                "تقدم طالب",
                "صاحبه فقط بلا وسيط معرّف",
                "`null` لغير المسجل",
                "تغيير وسيط لا يصل لغيرك",
              ],
              cellsEn: [
                "Learner progress",
                "Owner only, no id argument",
                "`null` when signed out",
                "Changing an argument reaches nobody else",
              ],
            },
            {
              cellsAr: [
                "نشر دورة",
                "مالكها أو مشرف",
                "خطأ قبل أي كتابة",
                "مدرّس آخر يرفض بلا أثر",
              ],
              cellsEn: [
                "Publish course",
                "Owner or admin",
                "Error before any write",
                "Another instructor rejected, no effect",
              ],
            },
            {
              cellsAr: [
                "مسودة غير منشورة",
                "صاحبها ومشرف",
                "غياب موحد إخفاءً للوجود",
                "زائر لا يميز غيابًا من منع",
              ],
              cellsEn: [
                "Unpublished draft",
                "Owner and admin",
                "Unified absence hiding existence",
                "Visitor cannot distinguish absent from forbidden",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: { ar: "إخفاء الواجهة حماية", en: "UI hiding as protection" },
        body: {
          ar: "زر مخفي وحقل غير معروض لا يمنعان استعلامًا يدويًا. الحماية على الخادم في المحلل أو طبقة التفويض فقط.",
          en: "A hidden button and unshown field do not stop a hand-sent query. Protection lives server-side in resolver or authorization layer only.",
        },
      },
      {
        kind: "warning",
        title: { ar: "فحص دور بلا ملكية", en: "Role check without ownership" },
        body: {
          ar: "كل مدرّس ينشر دورة أي مدرّس ثغرة ملكية. الدور يفتح الباب والملكية تحدد الكيان.",
          en: "Any instructor publishing any instructor's course is an ownership hole. Role opens the door; ownership scopes the entity.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "تسريب وجود كيان خاص",
          en: "Leaking a private entity's existence",
        },
        body: {
          ar: "«ممنوع» لموجود و«غير موجود» لغائب يكشفان خريطة خاصة. وحّد الرد حيث الوجود نفسه سر.",
          en: "'Forbidden' for existing and 'not found' for absent reveal a private map. Unify responses where existence itself is secret.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "احمِ حقل درجات طالب",
          en: "Protect a learner grades field",
        },
        prompt: {
          ar: "اكتب محلل حقل `grades` على نوع `Learner` لا يراه إلا الطالب نفسه أو مشرف، مع ثلاثة سياقات اختبار ونتائجها المتوقعة.",
          en: "Write a `grades` field resolver on `Learner` visible only to the learner themselves or an admin, with three test contexts and expected results.",
        },
        requirements: {
          ar: [
            "فحص دور وملكية في المحلل.",
            "رفض جزئي لغير المسموح.",
            "سياقات مشرف وصاحب وزميل ونتائجها.",
          ],
          en: [
            "Role and ownership check in resolver.",
            "Partial rejection for the disallowed.",
            "Admin, owner, peer contexts and results.",
          ],
        },
        hint: {
          ar: "انسخ نمط بريد المدرّس وبدّل الكيان والحقل.",
          en: "Copy the instructor-email pattern; change entity and field.",
        },
        solution: {
          language: "javascript",
          code: "const resolvers = {\n  Learner: {\n    grades: (learner, _args, ctx) => {\n      const allowed = ctx.user?.role === 'ADMIN' ||\n        ctx.user?.id === learner.id;\n      return allowed ? learner.grades : null;\n    },\n  },\n};\n// مشرف -> الدرجات | صاحبها -> الدرجات | زميل -> null",
          explanation: {
            ar: "درجات خاصة بدور وملكية ورفض جزئي لا يسقط بقية الرد.",
            en: "Private grades by role and ownership; partial rejection keeps the rest.",
          },
        },
      },
      {
        title: {
          ar: "صمّم حقل تقدم آمنًا بالتصميم",
          en: "Design progress safe by design",
        },
        prompt: {
          ar: "حقل `progress(learnerId:)` يتيح تغيير المعرّف لقراءة تقدم غيرك. أعد تصميمه مخططًا ومحللًا بحيث يستحيل ذلك بنيويًا.",
          en: "Field `progress(learnerId:)` lets changing the id read another's progress. Redesign schema and resolver so that is structurally impossible.",
        },
        requirements: {
          ar: [
            "حقل بلا وسيط معرّف طالب.",
            "هوية من سياق الطلب فقط.",
            "سلوك الزائر غير المسجل مذكور.",
          ],
          en: [
            "Field with no learner-id argument.",
            "Identity from request context only.",
            "Signed-out visitor behavior stated.",
          ],
        },
        hint: {
          ar: "الواجهة الآمنة أسهل من فحص بعد وسيط خطير.",
          en: "Safe interface beats checking after a dangerous argument.",
        },
        solution: {
          language: "javascript",
          code: "// في المخطط: myProgress: Progress  (بلا وسائط)\nconst resolvers = {\n  Query: {\n    myProgress: (_p, _args, ctx) =>\n      ctx.user ? ctx.progress.byLearner(ctx.user.id) : null,\n  },\n};\n// زائر غير مسجل -> null، ولا وسيط يغيّره لغيره",
          explanation: {
            ar: "لا معرّف من العميل فلا قراءة لغيرك بتغيير وسيط.",
            en: "No client identifier, so no reading others by changing an argument.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المصادقة من أنت في السياق، والتفويض هل يحق لك كل حقل وطفرة.",
      "نقطة نهاية واحدة تعني حماية على مستوى الحقل والكائن لا المسار.",
      "دور وملكية وحالة كيان طبقات تفويض تتراكب.",
      "إخفاء الواجهة تجربة استخدام لا حد أمني.",
      "اختبر كل حقل حساس وطفرة بأدوار متعددة قبل الإطلاق.",
    ],
    takeawaysEn: [
      "Authentication is who you are in context; authorization is whether you may per field and mutation.",
      "One endpoint means field- and object-level protection, not path-level.",
      "Role, ownership, and entity state are stacking authorization layers.",
      "UI hiding is user experience, not a security boundary.",
      "Test every sensitive field and mutation across roles before release.",
    ],
    glossary: [
      {
        term: "Authentication",
        definition: {
          ar: "إثبات هوية الطالب وبناؤها في سياق الطلب.",
          en: "Proving requester identity and building it into request context.",
        },
      },
      {
        term: "Authorization",
        definition: {
          ar: "قرار صلاحية كل حقل وطفرة وكيان لهذه الهوية.",
          en: "Permission decision per field, mutation, and entity for that identity.",
        },
      },
      {
        term: "Ownership",
        definition: {
          ar: "حق صاحب الكيان في بياناته دون غيره من الدور نفسه.",
          en: "Entity owner's right to their data over others of the same role.",
        },
      },
      {
        term: "Field-level Security",
        definition: {
          ar: "حماية تنزل للحقل الواحد داخل استعلام مختلط الحساسية.",
          en: "Protection descending to single fields inside mixed-sensitivity queries.",
        },
      },
      {
        term: "Existence Leakage",
        definition: {
          ar: "كشف وجود كيان خاص من اختلاف ردود المنع والغياب.",
          en: "Revealing a private entity's existence via differing denial and absence responses.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "// auth-demo.js — تفويض حقلي بسياقات وهمية\nfunction emailField(instructor, ctx) {\n  const allowed = ctx.user?.role === 'ADMIN' || ctx.user?.id === instructor.id;\n  return allowed ? instructor.email : null;\n}\nconst instructor = { id: 7, email: 'teacher@example.com' };\nconsole.log('admin:', emailField(instructor, { user: { id: 1, role: 'ADMIN' } }));\nconsole.log('owner:', emailField(instructor, { user: { id: 7, role: 'INSTRUCTOR' } }));\nconsole.log('learner:', emailField(instructor, { user: { id: 9, role: 'LEARNER' } }));\nconsole.log('visitor:', emailField(instructor, { user: null }));",
    quiz: [
      {
        questionAr:
          "استعلام يطلب عنوان دورة عامة وبريد مدرّسها لطالب عادي. النتيجة السليمة؟",
        questionEn:
          "A query requests a public course title and instructor email for an ordinary learner. Sound result?",
        optionsAr: [
          "رفض العملية كلها",
          "العنوان يعود والبريد `null` أو خطأ صلاحية ردًا جزئيًا",
          "البريد يعود لأن الحقل في المخطط",
          "العنوان يختفي مع البريد",
        ],
        optionsEn: [
          "Reject whole operation",
          "Title returns, email `null` or permission error as partial response",
          "Email returns because field is in schema",
          "Title vanishes with email",
        ],
        answer: 1,
        explanationAr: "تفويض حقلي يرفض الحساس ويبقي العام.",
        explanationEn:
          "Field authorization rejects the sensitive, keeps the public.",
      },
      {
        questionAr: "زر نشر مخفي عن الطلاب في الواجهة. هل الطفرة محمية؟",
        questionEn:
          "Publish button hidden from learners in UI. Is the mutation protected?",
        optionsAr: [
          "نعم؛ لا يرونه فلا يستدعونه",
          "نعم إن كان الحقل غير موثق",
          "لا؛ الحماية فحص خادم قبل الكتابة والاستعلام اليدوي يتجاوز الواجهة",
          "نعم إن كان الاسم طويلًا",
        ],
        optionsEn: [
          "Yes; unseen means uncallable",
          "Yes if field undocumented",
          "No; protection is server check before writing, hand queries bypass UI",
          "Yes if name is long",
        ],
        answer: 2,
        explanationAr: "الواجهة ليست حدًا أمنيًا أبدًا.",
        explanationEn: "The UI is never a security boundary.",
      },
      {
        questionAr: "مدرّس ينشر دورة مدرّس آخر لأن فحص الدور وحده موجود. الثغرة؟",
        questionEn:
          "An instructor publishes another's course because only role check exists. Hole?",
        optionsAr: [
          "مصادقة مفقودة",
          "تعداد ناقص",
          "تخزين مؤقت",
          "ملكية غير مفحوصة: الدور يفتح الباب والملكية تحدد الكيان",
        ],
        optionsEn: [
          "Missing authentication",
          "Incomplete enum",
          "Caching",
          "Unchecked ownership: role opens door, ownership scopes entity",
        ],
        answer: 3,
        explanationAr: "طبقتا تفويض ناقصتهما الملكية.",
        explanationEn: "Two authorization layers missing ownership.",
      },
      {
        questionAr:
          "حقل `myProgress` بلا وسيط معرّف يقرأ هوية السياق. ميزته الأمنية؟",
        questionEn:
          "`myProgress` with no id argument reads context identity. Security advantage?",
        optionsAr: [
          "يستحيل بنيويًا طلب تقدم غيرك بتغيير وسيط",
          "أسرع في الشبكة دائمًا",
          "يلغي المصادقة",
          "يخفي المخطط",
        ],
        optionsEn: [
          "Structurally impossible to request another's progress by changing an argument",
          "Always faster on network",
          "Removes authentication",
          "Hides the schema",
        ],
        answer: 0,
        explanationAr: "تصميم لا يقبل مدخلًا خطيرًا أأمن من فحص بعده.",
        explanationEn:
          "Design accepting no dangerous input beats checking after it.",
      },
    ],
  },
  {
    slug: "errors-validation-partial-responses",
    titleAr:
      "الأخطاء والتحقق (`Errors` و`Validation`): ردود جزئية ورسائل دقيقة",
    titleEn: "Errors and validation: partial responses and precise messages",
    summaryAr:
      "أخطاء `GraphQL` طبقات: خطأ نحو (`Syntax`)، وخطأ تحقق (`Validation`) ضد المخطط قبل التنفيذ، وخطأ تنفيذ (`Execution`) داخل محلل، وخطأ أعمال متوقع في حمولة طفرة. ستقرأ ردًا فيه `data` جزئية و`errors` بمسارات ورموز امتداد (`extensions.code`)، وتتعلم رسائل لا تسرب داخليات، وتحقق مدخلات على الخادم ولو تحقق العميل.",
    summaryEn:
      "GraphQL errors are layers: syntax errors, validation errors against the schema before execution, execution errors inside resolvers, and expected business errors in mutation payloads. You will read a response with partial `data` and `errors` carrying paths and extension codes, learn messages that leak no internals, and validate inputs server-side even if clients validate.",
    duration: "105 دقيقة",
    source: "https://graphql.org/learn/response/",
    prerequisitesAr: [
      "إتمام دروس الاستعلامات والطفرات والمحللات.",
      "فهم قابلية الفراغ وانهيار الأب من درس المخطط.",
    ],
    prerequisitesEn: [
      "Queries, mutations, and resolvers lessons.",
      "Nullability and parent collapse from the schema lesson.",
    ],
    objectivesAr: [
      "تمييز طبقات الخطأ الأربع وموضع كل في الرد.",
      "قراءة `errors` بمسار ورمز امتداد وربطها بحقلها.",
      "تصميم رسائل خطأ دقيقة للعميل بلا تسريب داخليات.",
      "تحقق مدخلات طفرة على الخادم بقواعد أعمال واضحة.",
      "الحكم على فراغ الحقول لتقليل انهيار الردود الجزئية.",
    ],
    objectivesEn: [
      "Distinguish the four error layers and each one's place in the response.",
      "Read `errors` with path and extension code, tying them to their field.",
      "Design precise client error messages without leaking internals.",
      "Validate mutation inputs server-side with clear business rules.",
      "Judge field nullability to reduce partial-response collapse.",
    ],
    explanationAr: [
      "طبقة النحو أولًا: قوس ناقص أو رمز غريب يرفض العملية كلها قبل أي تنفيذ. ثم التحقق (`Validation`) ضد المخطط: حقل غير موجود، وسيط مفقود إلزامي، متغير نوعه خاطئ، شظية على نوع غلط — كلها ترفض قبل لمس قاعدة البيانات، وهي حماية مجانية من المخطط. هذان النوعان ردّهما `errors` بلا `data` غالبًا، لأن شيئًا لم ينفذ. عميل يرسل استعلامات مولدة من مخططك نادرًا ما يصيبهما، ومهاجم يستكشف يصيبهما كثيرًا، فسجلّهما وراقبهما.",
      "خطأ التنفيذ داخل محلل — مصدر بيانات تعطل، صلاحية مرفوضة — يعود في `errors` مع `path` يحدد الحقل الفاشل بدقة، و`data` جزئية تحمل ما نجح، وفراغ في موضع الفاشل إن كان قابلًا للفراغ. امتدادات الخطأ (`extensions`) تحمل رمزًا ثابتًا للعميل مثل `FORBIDDEN` أو `NOT_FOUND` يبرمج عليه، بينما الرسالة النصية للبشر وقد تتغير. لا تضع في الرسالة أسماء جداول أو تتبع مكدس أو استعلامات داخلية؛ التفاصيل في سجلات الخادم بمعرّف طلب يربطهما.",
      "خطأ الأعمال المتوقع — قسيمة منتهية، دورة ممتلئة — ليس عطلًا بل نتيجة عملية، فيعود بيانات في حمولة الطفرة كما صممته سابقًا، يعرضها العميل بجانب حقولها. وتحقق المدخلات على الخادم دائمًا: طول عنوان، صيغة بريد، حدود أرقام، ولو تحقق العميل، لأن عميلًا آخر أو يدويًا قد يرسل أي شيء. المخطط يتحقق من الأنواع والوجود، وقواعد الأعمال الدقيقة مسؤولية شيفرتك في طبقة خدمة أو محلل طفرة.",
    ],
    explanationEn: [
      "Syntax layer first: a missing brace or stray token rejects the whole operation before any execution. Then validation against the schema: nonexistent field, missing required argument, wrongly typed variable, fragment on wrong type—all rejected before touching the database, free protection from the schema. Both usually return `errors` without `data`, since nothing executed. A client generating queries from your schema rarely hits them; a probing attacker hits them often—log and watch them.",
      "An execution error inside a resolver—data source down, permission denied—returns in `errors` with a `path` pinpointing the failed field, partial `data` carrying what succeeded, and null at the failure if nullable. Error extensions carry a stable code for clients such as `FORBIDDEN` or `NOT_FOUND` to program against, while the text message is for humans and may change. Never put table names, stack traces, or internal queries in messages; details belong in server logs linked by request id.",
      "An expected business error—expired coupon, full course—is not a fault but an operation outcome, returning as data in the mutation payload as you designed earlier, displayed beside its fields. Always validate inputs server-side: title length, email format, numeric bounds, even if clients validate, because another or hand-made client may send anything. The schema validates types and presence; precise business rules are your code's job in a service layer or mutation resolver.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "رد واحد فيه نجاح وفشل معًا، وهو طبيعي في `GraphQL`. حدد أي حقل فشل من المسار وحده قبل قراءة الرسالة.",
            "(1) `data` تحمل ما نجح: عنوان الدورة حاضر رغم فشل قسم آخر. (2) `recommendations: null` فراغ في موضع الفشل لأن الحقل قابل للفراغ. (3) `errors` قائمة أخطاء تنفيذ، كل خطأ عنصر مستقل. (4) `path` يحدد الحقل الفاشل بدقة داخل الشجرة. (5) `extensions.code` رمز ثابت يبرمج عليه العميل، والرسالة للبشر.",
          ],
          en: [
            "One response with success and failure together—normal in GraphQL. Identify the failed field from the path alone before reading the message.",
            "(1) `data` carries what succeeded: course title present despite another section failing. (2) `recommendations: null` is null at the failure because the field is nullable. (3) `errors` is the execution-error list; each error is its own element. (4) `path` pinpoints the failed field inside the tree. (5) `extensions.code` is a stable code clients program against; message is for humans.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "data": {\n    "course": {\n      "title": "Building GraphQL APIs",\n      "recommendations": null\n    }\n  },\n  "errors": [\n    {\n      "message": "Recommendations unavailable",\n      "path": ["course", "recommendations"],\n      "extensions": { "code": "SERVICE_UNAVAILABLE" }\n    }\n  ]\n}',
          explanation: {
            ar: "رد جزئي دقيق الموضع والرمز، بلا تسريب داخليات خادم.",
            en: "Precise partial response by position and code, leaking no server internals.",
          },
          expectedOutput:
            "# رد جزئي: العنوان نجح والتوصيات فراغ\n# وخطأ بمسار ورمز ثابت يبرمج عليه العميل",
        },
      },
      {
        title: {
          ar: "تحقق مدخلات الطفرة على الخادم",
          en: "Validating mutation inputs server-side",
        },
        paragraphs: {
          ar: [
            "المخطط يضمن أن `title` نص موجود، لكنه لا يعرف أن العنوان بين 3 و120 حرفًا وأن `slug` بصيغة معينة وأن السعر غير سالب. هذه قواعد أعمال تتحقق في طبقة خدمة قبل الكتابة، وتعود أخطاؤها أخطاء أعمال في الحمولة بحقل مرتبط لكل خطأ، فيعرضها العميل تحت حقلها. تحقق العميل تجربة استخدام سريعة، وتحقق الخادم حد أمني وسلامة بيانات؛ لا يستغني أحدهما عن الآخر.",
            "اجمع كل أخطاء التحقق في رد واحد بدل رفض أول خطأ وإجبار العميل على جولات إصلاح متسلسلة. وكل خطأ برمز ثابت وحقل ورسالة بشرية، فيبني العميل تجربة إصلاح كاملة من رد واحد.",
          ],
          en: [
            "The schema guarantees `title` is a present string, but does not know titles run 3–120 characters, `slug` follows a format, and price is non-negative. These business rules validate in a service layer before writing, returning as business errors in the payload with a related field each, displayed under their field. Client validation is fast user experience; server validation is a security and data-integrity boundary; neither replaces the other.",
            "Collect all validation errors in one response instead of rejecting on the first and forcing serial fix rounds. Each error with stable code, field, and human message lets clients build a complete fix experience from one response.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "function validateCreateCourse(input) {\n  const errors = [];\n  if (!input.title || input.title.trim().length < 3) {\n    errors.push({ code: 'TITLE_TOO_SHORT', field: 'title',\n      message: 'Title must be at least 3 characters' });\n  }\n  if (!/^[a-z0-9-]+$/.test(input.slug ?? '')) {\n    errors.push({ code: 'SLUG_FORMAT', field: 'slug',\n      message: 'Slug uses lowercase letters, digits, hyphens' });\n  }\n  if (input.price < 0) {\n    errors.push({ code: 'PRICE_NEGATIVE', field: 'price',\n      message: 'Price cannot be negative' });\n  }\n  return errors;\n}",
          explanation: {
            ar: "تحقق خادم يجمع الأخطاء كلها برموز وحقول مرتبطة.",
            en: "Server validation collecting all errors with codes and related fields.",
          },
          expectedOutput:
            "# كل أخطاء التحقق مجموعة في رد واحد\n# برمز وحقل ورسالة لكل خطأ",
        },
      },
      {
        title: {
          ar: "فراغ مصمم يقلل الانهيار",
          en: "Designed nullability reduces collapse",
        },
        paragraphs: {
          ar: [
            "كل حقل غير فارغ نقطة انهيار محتملة تصعّد الفراغ لأبها. حقول تجميلية أو من مصادر خارجية أو توصيات اجعلها قابلة للفراغ حتى يبقى جوهر الشاشة عند فشلها، وحقول هوية وعنوان اجعلها غير فارغة لأن غيابها يعني كيانًا مكسورًا لا يعرض أصلًا. مراجعة فراغ المخطط بعيون فشل المصادر، لا بعيون نجاحها فقط، حرفة تصميم واجهات صامدة.",
            "راقب معدلات أخطاء الحقول في الإنتاج بحسب المسار والرمز؛ حقل يفشل كثيرًا إما مصدره مريض أو فراغه مصمم خطأ أو صلاحيته تستكشف. البيانات تقود إصلاح المخطط لا الانطباعات.",
          ],
          en: [
            "Every non-null field is a potential collapse point propagating null to its parent. Cosmetic fields, external-source fields, and recommendations should be nullable so screen essence survives their failure; identity and title fields non-null because their absence means a broken entity not worth showing. Reviewing schema nullability through source-failure eyes, not only success eyes, is resilient API design craft.",
            "Monitor field error rates in production by path and code; a frequently failing field has a sick source, wrongly designed nullability, or probed permission. Data drives schema fixes, not impressions.",
          ],
        },
        code: {
          language: "graphql",
          snippet:
            "type Course {\n  id: ID!\n  title: String!\n  # تجميلي من مصدر خارجي: فراغه لا يسقط الدورة\n  coverImageUrl: String\n  # توصيات قد تتعطل: فراغها رد جزئي لا انهيار\n  recommendations: [Course!]\n}",
          explanation: {
            ar: "فراغ مصمم بعيون الفشل: الجوهر مضمون والتجميلي قابل للغياب.",
            en: "Nullability designed through failure eyes: essence guaranteed, cosmetic may be absent.",
          },
          expectedOutput:
            "# جوهر غير فارغ وتجميلي قابل للفراغ\n# فشل الثاني لا يسقط الأول",
        },
      },
      {
        title: {
          ar: "جدول قرار: أي خطأ أين يعود؟",
          en: "Decision table: which error returns where?",
        },
        paragraphs: {
          ar: ["موضع الخطأ في الرد يحدد كيف يعالجه العميل."],
          en: [
            "An error's place in the response decides how clients handle it.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: أي خطأ أين يعود؟",
            en: "Decision table: which error returns where?",
          },
          headers: {
            ar: ["الخطأ", "الموضع", "`data`", "معالجة العميل"],
            en: ["Error", "Place", "`data`", "Client handling"],
          },
          rows: [
            {
              cellsAr: [
                "قوس ناقص في النص",
                "`errors` نحو",
                "غائبة",
                "إصلاح الاستعلام نفسه",
              ],
              cellsEn: [
                "Missing brace in text",
                "Syntax `errors`",
                "Absent",
                "Fix the query itself",
              ],
            },
            {
              cellsAr: [
                "حقل غير موجود في المخطط",
                "`errors` تحقق",
                "غائبة",
                "إصلاح الاستعلام ضد المخطط",
              ],
              cellsEn: [
                "Field not in schema",
                "Validation `errors`",
                "Absent",
                "Fix query against schema",
              ],
            },
            {
              cellsAr: [
                "مصدر توصيات متعطل",
                "`errors` تنفيذ بمسار ورمز",
                "جزئية بفراغ الحقل",
                "عرض الباقي وإخفاء القسم",
              ],
              cellsEn: [
                "Recommendations source down",
                "Execution `errors` with path and code",
                "Partial, field null",
                "Show rest, hide section",
              ],
            },
            {
              cellsAr: [
                "قسيمة منتهية",
                "أخطاء أعمال في الحمولة",
                "حمولة بلا كيان",
                "رسالة بجانب حقل القسيمة",
              ],
              cellsEn: [
                "Expired coupon",
                "Business errors in payload",
                "Payload without entity",
                "Message beside coupon field",
              ],
            },
            {
              cellsAr: [
                "صلاحية حقل مرفوضة",
                "`errors` رمز `FORBIDDEN` أو فراغ",
                "جزئية",
                "إخفاء الحقل أو طلب تسجيل",
              ],
              cellsEn: [
                "Field permission denied",
                "`errors` code `FORBIDDEN` or null",
                "Partial",
                "Hide field or prompt sign-in",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: { ar: "رسائل تسرب داخليات", en: "Messages leaking internals" },
        body: {
          ar: "اسم جدول وتتبع مكدس واستعلام داخلي في رسالة العميل خريطة للمهاجم. رسالة بشرية ورمز ثابت للعميل، وتفاصيل في سجلات بمعرّف طلب.",
          en: "Table names, stack traces, and internal queries in client messages map the system for attackers. Human message and stable code for clients; details in logs by request id.",
        },
      },
      {
        kind: "warning",
        title: { ar: "تحقق عميل فقط", en: "Client-only validation" },
        body: {
          ar: "عميل يدوي يتجاوز واجهتك كلها. كل قاعدة سلامة تتحقق على الخادم ولو تحقق العميل للتجربة.",
          en: "A hand-made client bypasses your whole UI. Every integrity rule validates server-side even if clients validate for experience.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "برمجة عميل على نص الرسالة",
          en: "Clients programming on message text",
        },
        body: {
          ar: "النص يتغير بالترجمة والصياغة فينكسر العميل. رمز امتداد ثابت للبرمجة ورسالة للبشر.",
          en: "Text changes with translation and wording, breaking clients. Stable extension code for programming, message for humans.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "صنّف أربعة أخطاء", en: "Classify four errors" },
        prompt: {
          ar: "صنّف: حقل `titel` غير موجود، وقسيمة منتهية، وقاعدة بيانات توصيات متعطلة، وقوس إغلاق ناقص. اذكر طبقة كل وموضعه في الرد وحضور `data`.",
          en: "Classify: nonexistent field `titel`, expired coupon, recommendations database down, missing closing brace. State each layer, response place, and `data` presence.",
        },
        requirements: {
          ar: [
            "أربع طبقات مسماة بمواضعها.",
            "حضور `data` أو غيابها أو جزئيتها لكل.",
            "معالجة عميل لكل نوع.",
          ],
          en: [
            "Four layers named with places.",
            "`data` present, absent, or partial for each.",
            "Client handling per type.",
          ],
        },
        hint: {
          ar: "اسأل: هل نفذ شيء؟ وهل الفشل متوقع أعماليًا؟",
          en: "Ask: did anything execute? Is failure business-expected?",
        },
        solution: {
          language: "javascript",
          code: "// titel غير موجود -> تحقق، errors بلا data، إصلاح استعلام\n// قسيمة منتهية -> أعمال في الحمولة، data حمولة، رسالة حقل\n// قاعدة توصيات متعطلة -> تنفيذ بمسار، data جزئية، إخفاء قسم\n// قوس ناقص -> نحو، errors بلا data، إصلاح نص\nconsole.log('syntax, validation, execution, business');",
          explanation: {
            ar: "أربع طبقات بأربعة مواضع ومعالجات مختلفة.",
            en: "Four layers, four places, different handlings.",
          },
        },
      },
      {
        title: {
          ar: "اكتب تحقق إدخال تسجيل",
          en: "Write enrollment input validation",
        },
        prompt: {
          ar: "اكتب دالة تحقق خادم لإدخال تسجيل فيه `courseSlug` و`couponCode` اختياري، تجمع خطأين محتملين على الأقل برمز وحقل ورسالة.",
          en: "Write a server validation function for enrollment input with `courseSlug` and optional `couponCode`, collecting at least two possible errors with code, field, and message.",
        },
        requirements: {
          ar: [
            "فحص صيغة `slug` وطول قسيمة إن وجدت.",
            "أخطاء مجموعة لا رفض أول فقط.",
            "رمز وحقل ورسالة لكل خطأ.",
          ],
          en: [
            "Slug format and coupon length if present.",
            "Collected errors, not first-only rejection.",
            "Code, field, and message per error.",
          ],
        },
        hint: {
          ar: "الاختياري الغائب سليم، والحاضر يتحقق بصيغته.",
          en: "Absent optional is fine; present optional validates by format.",
        },
        solution: {
          language: "javascript",
          code: "function validateEnroll(input) {\n  const errors = [];\n  if (!/^[a-z0-9-]+$/.test(input.courseSlug ?? '')) {\n    errors.push({ code: 'SLUG_FORMAT', field: 'courseSlug',\n      message: 'Invalid course slug' });\n  }\n  if (input.couponCode && input.couponCode.length < 4) {\n    errors.push({ code: 'COUPON_SHORT', field: 'couponCode',\n      message: 'Coupon code is too short' });\n  }\n  return errors;\n}\nconsole.log(validateEnroll({ courseSlug: 'Bad Slug', couponCode: 'x' }));",
          explanation: {
            ar: "تحقق خادم مجمّع الأخطاء برموز وحقول مرتبطة.",
            en: "Server validation collecting errors with codes and related fields.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أخطاء نحو وتحقق ترفض قبل التنفيذ وبلا `data` غالبًا.",
      "خطأ تنفيذ يعود بمسار ورمز مع `data` جزئية وفراغ موضعي.",
      "خطأ أعمال متوقع بيانات حمولة لا عطل تنفيذ.",
      "رمز امتداد ثابت للبرمجة ورسالة بشرية بلا داخليات.",
      "تحقق الخادم حد سلامة ولو تحقق العميل للتجربة.",
    ],
    takeawaysEn: [
      "Syntax and validation errors reject before execution, usually without `data`.",
      "Execution errors return with path and code, partial `data`, and local null.",
      "Expected business errors are payload data, not execution faults.",
      "Stable extension code for programming; human message without internals.",
      "Server validation is an integrity boundary even if clients validate for experience.",
    ],
    glossary: [
      {
        term: "Validation Error",
        definition: {
          ar: "رفض استعلام ضد المخطط قبل أي تنفيذ.",
          en: "Query rejection against the schema before any execution.",
        },
      },
      {
        term: "Execution Error",
        definition: {
          ar: "فشل محلل أثناء التنفيذ يعود بمسار ورمز.",
          en: "Resolver failure during execution returning with path and code.",
        },
      },
      {
        term: "Error Path",
        definition: {
          ar: "مسار الحقل الفاشل داخل شجرة الرد بدقة.",
          en: "Exact path of the failed field inside the response tree.",
        },
      },
      {
        term: "Extension Code",
        definition: {
          ar: "رمز ثابت في امتدادات الخطأ يبرمج عليه العميل.",
          en: "Stable code in error extensions clients program against.",
        },
      },
      {
        term: "Business Error",
        definition: {
          ar: "نتيجة أعمال متوقعة تعود بيانات في حمولة طفرة.",
          en: "Expected business outcome returning as mutation payload data.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "// errors-demo.js — طبقات الخطأ في رد واحد\nconst response = {\n  data: { course: { title: 'Building GraphQL APIs', recommendations: null } },\n  errors: [{ message: 'Recommendations unavailable',\n    path: ['course', 'recommendations'],\n    extensions: { code: 'SERVICE_UNAVAILABLE' } }],\n};\nconsole.log('title:', response.data.course.title);\nconsole.log('failed path:', response.errors[0].path.join('.'));\nconsole.log('code:', response.errors[0].extensions.code);",
    quiz: [
      {
        questionAr: "حقل غير موجود في المخطط أُرسل في استعلام. الطبقة والموضع؟",
        questionEn:
          "A nonexistent schema field sent in a query. Layer and place?",
        optionsAr: [
          "تنفيذ؛ `data` جزئية",
          "تحقق ضد المخطط قبل التنفيذ؛ `errors` بلا `data` غالبًا",
          "أعمال؛ في حمولة طفرة",
          "نحو؛ بلا أخطاء",
        ],
        optionsEn: [
          "Execution; partial `data`",
          "Validation against schema before execution; `errors` usually without `data`",
          "Business; in mutation payload",
          "Syntax; no errors",
        ],
        answer: 1,
        explanationAr: "المخطط يرفض غير الموجود قبل لمس البيانات.",
        explanationEn: "Schema rejects the nonexistent before touching data.",
      },
      {
        questionAr: "قسيمة منتهية عند تسجيل. أين تعود تصميمًا سليمًا؟",
        questionEn:
          "Expired coupon on enrollment. Where does it return in sound design?",
        optionsAr: [
          "تتبع مكدس للعميل",
          "سجل خادم فقط",
          "أخطاء أعمال بيانات في حمولة الطفرة بحقل مرتبط",
          "انهيار رد كامل",
        ],
        optionsEn: [
          "Stack trace to client",
          "Server log only",
          "Business-error data in mutation payload with related field",
          "Whole response collapse",
        ],
        answer: 2,
        explanationAr: "المتوقع أعماليًا نتيجة عملية لا عطل.",
        explanationEn:
          "Business-expected is an operation outcome, not a fault.",
      },
      {
        questionAr: "لماذا رمز امتداد ثابت بدل برمجة العميل على نص الرسالة؟",
        questionEn:
          "Why a stable extension code instead of clients programming on message text?",
        optionsAr: [
          "الرمز أقصر شبكيًا فقط",
          "النص ممنوع في الردود",
          "الرمز يلغي الترجمة",
          "النص يتغير صياغة وترجمة فينكسر العميل؛ الرمز عقد ثابت",
        ],
        optionsEn: [
          "Code is only shorter on network",
          "Text is forbidden in responses",
          "Code removes translation",
          "Text changes wording and translation breaking clients; code is a stable contract",
        ],
        answer: 3,
        explanationAr: "عقد برمجي ثابت ورسالة بشرية حرة الصياغة.",
        explanationEn:
          "Stable programming contract, freely worded human message.",
      },
      {
        questionAr:
          "حقل توصيات من مصدر خارجي متعطل كثيرًا وهو غير فارغ في المخطط. إصلاح تصميمي؟",
        questionEn:
          "Recommendations field from a frequently failing external source is non-null in schema. Design fix?",
        optionsAr: [
          "جعله قابلًا للفراغ فيبقى جوهر الشاشة ردًا جزئيًا عند فشله",
          "حذف الدورة من المخطط",
          "إخفاء الأخطاء كلها",
          "جعله تعدادًا",
        ],
        optionsEn: [
          "Make it nullable so screen essence survives as partial response on failure",
          "Remove course from schema",
          "Hide all errors",
          "Make it an enum",
        ],
        answer: 0,
        explanationAr: "فراغ التجميلي يحمي الجوهر من انهيار متسلسل.",
        explanationEn:
          "Nullable cosmetic protects essence from cascading collapse.",
      },
    ],
  },
  {
    slug: "pagination-connections-cursors",
    titleAr:
      "الترقيم بالاتصالات والمؤشرات (`Pagination` و`Connections` و`Cursors`)",
    titleEn: "Pagination with connections and cursors",
    summaryAr:
      "قوائم `GraphQL` بلا حد خطر أداء وذاكرة. ستتعلم ترقيم الإزاحة (`Offset`) وحدوده مع بيانات متغيرة، وترقيم المؤشر (`Cursor`) بنمط الاتصال (`Connection`) الشهير من `Relay`: حواف (`Edges`) وعقد (`Nodes`) ومعلومات صفحة (`PageInfo`)، ووسائط `first/after` و`last/before`، وحد أقصى لحجم الصفحة يفرضه الخادم لا العميل.",
    summaryEn:
      "Unbounded GraphQL lists are a performance and memory hazard. You will learn offset pagination and its limits with changing data, and cursor pagination in Relay's famous connection pattern: edges, nodes, and page info, with `first/after` and `last/before` arguments, and a maximum page size enforced by the server, not the client.",
    duration: "110 دقيقة",
    source: "https://relay.dev/graphql/connections.htm",
    prerequisitesAr: [
      "إتمام دروس الاستعلامات والمحللات و`DataLoader`.",
      "معرفة ترقيم قوائم بمدخل من واجهات `REST`.",
    ],
    prerequisitesEn: [
      "Queries, resolvers, and DataLoader lessons.",
      "Introductory list pagination from REST APIs.",
    ],
    objectivesAr: [
      "شرح عيب الإزاحة مع إدخال وحذف أثناء التصفح.",
      "كتابة مخطط اتصال بحواف ومعلومات صفحة كاملة.",
      "استعمال `first/after` للتقدم و`last/before` للرجوع.",
      "فرض حد أقصى لحجم الصفحة على الخادم.",
      "اختيار مؤشر معتم مستقر لا يكشف بنية داخلية.",
    ],
    objectivesEn: [
      "Explain offset's flaw under insertion and deletion while browsing.",
      "Write a connection schema with edges and complete page info.",
      "Use `first/after` forward and `last/before` backward.",
      "Enforce a maximum page size server-side.",
      "Choose an opaque stable cursor revealing no internal structure.",
    ],
    explanationAr: [
      "ترقيم الإزاحة (`Offset Pagination`) بسيط مألوف: `courses(offset: 40, limit: 20)`. عيبه يظهر مع بيانات حية: أُدخلت دورة جديدة في المقدمة أثناء تصفحك فانزاحت الصفحات وتكرر عنصر أو اختفى آخر، وكلما تعمقت الإزاحة دفعت قاعدة البيانات كلفة تخطي صفوف أكثر. لقوائم صغيرة ثابتة أو لوحات إدارية برقم صفحة صريح قد يكفي، لكنه أساس مهتز لتمرير لا نهائي في منتج حي.",
      "ترقيم المؤشر (`Cursor Pagination`) يعلّم موضعك بقيمة معتمة (`Opaque Cursor`) تمثل آخر عنصر رأيته، فتطلب ما بعده بثبات مهما أُدخل قبل موضعك. نمط الاتصال (`Connection`) من مواصفة `Relay` يوحد الشكل: حقل يعيد `edges` كل حافة فيها `node` العنصر و`cursor` موضعه، و`pageInfo` فيه `hasNextPage` ومؤشرا البداية والنهاية. وسائط التقدم `first` عددًا و`after` مؤشرًا، والرجوع `last` و`before`. شكل موحد تعرفه الأدوات والعملاء، فيبنى التمرير اللانهائي مرة ويعاد استعماله.",
      "المؤشر معتم عمدًا: ترميز `base64` لموضع أو معرّف وترتيب، لا يفسره العميل ولا يبني عليه، فيحرر الخادم لتغيير بنيته الداخلية. والحد الأقصى لحجم الصفحة قرار خادم: طلب `first: 10000` يختصر إلى حدك المعلن أو يرفض، لأن قائمة بلا حد مع علاقات متداخلة وصفة استنزاف ستعالجها حدود الكلفة في درس الأمان. وترتيب القائمة يجب أن يكون مستقرًا حتميًا — بتاريخ إنشاء ومعرّف كاسر تعادل — وإلا رقّم المؤشر فوضى.",
    ],
    explanationEn: [
      "Offset pagination is simple and familiar: `courses(offset: 40, limit: 20)`. Its flaw appears with live data: a new course inserted at the front while you browse shifts pages, repeating an item or hiding another, and deeper offsets make the database pay to skip more rows. For small stable lists or admin panels with explicit page numbers it may suffice, but it is a shaky foundation for infinite scroll in a live product.",
      "Cursor pagination marks your position with an opaque cursor representing the last item seen, so you request what follows stably whatever was inserted before your position. Relay's connection pattern unifies the shape: a field returning `edges`, each edge holding a `node` item and its `cursor`, plus `pageInfo` with `hasNextPage` and start/end cursors. Forward arguments are `first` count and `after` cursor; backward `last` and `before`. A unified shape tools and clients know, so infinite scroll is built once and reused.",
      "The cursor is deliberately opaque: base64 encoding of a position or id-plus-ordering, never interpreted or built upon by clients, freeing the server to change internals. Maximum page size is a server decision: `first: 10000` clamps to your declared limit or rejects, because an unbounded list with nested relations is an exhaustion recipe cost limits will treat in the security lesson. List ordering must be stable and deterministic—by creation date with id tiebreaker—or the cursor paginates chaos.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "أول صفحة باتصال: عنصران ومؤشر نهاية تطلب به الصفحة التالية. لاحظ أن المؤشر نص معتم لا تفسره.",
            "(1) `courses(first: 2)` حقل اتصال يطلب أول عنصرين من القائمة المرتبة. (2) `edges` قائمة حواف، كل حافة عنصر وموضعه معًا. (3) `cursor` مؤشر معتم لموضع هذا العنصر يعود للخادم كما هو. (4) `node { title }` العنصر نفسه بحقول تختارها كالعادة. (5) `pageInfo` يخبرك هل توجد صفحة تالية ومؤشر نهايتها لطلبها.",
          ],
          en: [
            "First connection page: two items and an end cursor to request the next page. Notice the cursor is opaque text you do not interpret.",
            "(1) `courses(first: 2)` is a connection field requesting the first two of the ordered list. (2) `edges` is the edge list; each edge pairs an item with its position. (3) `cursor` is an opaque position marker returned to the server as-is. (4) `node { title }` is the item itself with fields you choose as usual. (5) `pageInfo` tells whether a next page exists and its end cursor to request it.",
          ],
        },
        code: {
          language: "graphql",
          snippet:
            "query FirstPage {\n  courses(first: 2) {\n    edges {\n      cursor\n      node { title }\n    }\n    pageInfo {\n      hasNextPage\n      endCursor\n    }\n  }\n}",
          explanation: {
            ar: "صفحة مستقرة بمؤشر معتم ومعلومات صفحة كاملة للتمرير التالي.",
            en: "A stable page with opaque cursor and complete page info for next scrolling.",
          },
          expectedOutput:
            '{\n  "data": {\n    "courses": {\n      "edges": [\n        { "cursor": "Y3Vyc29yOjE=", "node": { "title": "GraphQL" } },\n        { "cursor": "Y3Vyc29yOjI=", "node": { "title": "REST APIs" } }\n      ],\n      "pageInfo": { "hasNextPage": true, "endCursor": "Y3Vyc29yOjI=" }\n    }\n  }\n}',
        },
      },
      {
        title: {
          ar: "مخطط اتصال كامل وصفحة تالية",
          en: "Complete connection schema and next page",
        },
        paragraphs: {
          ar: [
            "عرّف أنواع الاتصال مرة لكل كيان قائم: `CourseConnection` و`CourseEdge` و`PageInfo` المشترك. الوسائط الأربعة على حقل القائمة: `first/after` تقدمًا و`last/before` رجوعًا، مع تحقق خادم يرفض خلط اتجاهين أو عددًا سالبًا أو فوق الحد. الصفحة التالية طلب جديد بـ`after` مؤشر نهاية السابقة، و`hasNextPage` يقرر إيقاف التمرير بلا طلب فارغ أخير.",
            "أدوات توليد الأنواع والعملاء تعرف نمط الاتصال فتولد مساعدات تمرير جاهزة، ولهذا توحيد الشكل مكسب منظومة لا ذوق فريق. قائمة بسيطة صغيرة ثابتة — مستويات أو وسوم — لا تحتاج اتصالًا؛ قائمة بسيطة تكفي وتختصر. الاتصال للقوائم الكبيرة الحية الممررة.",
          ],
          en: [
            "Define connection types once per listed entity: `CourseConnection`, `CourseEdge`, and shared `PageInfo`. Four arguments on the list field: `first/after` forward, `last/before` backward, with server validation rejecting mixed directions, negative counts, or over-limit requests. The next page is a new request with `after` set to the previous end cursor; `hasNextPage` decides stopping scroll without a final empty request.",
            "Type generators and clients know the connection pattern and generate ready scroll helpers, so shape unification is an ecosystem win, not team taste. A small fixed simple list—levels or tags—needs no connection; a plain list suffices and shortens. Connections are for large live scrolled lists.",
          ],
        },
        code: {
          language: "graphql",
          snippet:
            "type PageInfo {\n  hasNextPage: Boolean!\n  hasPreviousPage: Boolean!\n  startCursor: String\n  endCursor: String\n}\n\ntype CourseEdge {\n  cursor: String!\n  node: Course!\n}\n\ntype CourseConnection {\n  edges: [CourseEdge!]!\n  pageInfo: PageInfo!\n  totalCount: Int\n}\n\n# في type Query:\n# courses(first: Int, after: String,\n#         last: Int, before: String): CourseConnection!",
          explanation: {
            ar: "أنواع اتصال موحدة تعرفها الأدوات ووسائط تقدم ورجوع.",
            en: "Unified connection types tools know, with forward and backward arguments.",
          },
          expectedOutput:
            "# اتصال كامل بوسائط اتجاهين\n# ومعلومات صفحة وعدد كلي اختياري",
        },
      },
      {
        title: {
          ar: "مؤشر مستقر وترتيب حتمي وحد خادم",
          en: "Stable cursor, deterministic order, server limit",
        },
        paragraphs: {
          ar: [
            "المؤشر يرمّز موضعًا في ترتيب مستقر: تاريخ إنشاء ومعرّف كاسر تعادل، مرمّزًا معتمًا. إن تغير ترتيب القائمة بمعيار جديد أبطل مؤشرات قديمة بوعي أو صمّم مؤشرًا يحمل معياره. وحد الصفحة الأقصى — خمسون مثلًا — يفرض في المحلل اختصارًا أو رفضًا موثقًا، فلا عميل يطلب عشرة آلاف بعلاقاتها. وعدد كلي `totalCount` قد يكون مكلفًا حسابيًا في قوائم ضخمة؛ اجعله اختياريًا أو احذفه إن لم تحتجه شاشة.",
            "اختبر الترقيم ببيانات تتغير أثناء التصفح: إدخال في المقدمة وحذف من الوسط، وتأكد بلا تكرار ولا فقدان. هذا الاختبار هو الفرق العملي بين مؤشر وإزاحة، لا التعريف النظري.",
          ],
          en: [
            "The cursor encodes a position in a stable order: creation date with id tiebreaker, opaquely encoded. If list ordering changes by a new criterion, consciously invalidate old cursors or design cursors carrying their criterion. Maximum page size—fifty, say—is enforced in the resolver by clamping or documented rejection, so no client requests ten thousand with relations. A `totalCount` may be computationally expensive on huge lists; make it optional or drop it if no screen needs it.",
            "Test pagination with data changing while browsing: insertion at the front, deletion from the middle, confirming no repetition or loss. This test is the practical difference between cursor and offset, not the theoretical definition.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "const MAX_PAGE = 50;\nfunction pageSize(first) {\n  if (first == null) return 20;\n  if (first < 0) throw new Error('first must be non-negative');\n  return Math.min(first, MAX_PAGE);\n}\nconsole.log(pageSize(undefined), pageSize(10), pageSize(10000));",
          explanation: {
            ar: "حد خادم يختصر الطلب الضخم إلى سقف معلن.",
            en: "A server limit clamping huge requests to a declared ceiling.",
          },
          expectedOutput: "20 10 50",
        },
      },
      {
        title: {
          ar: "جدول قرار: أي ترقيم لأي قائمة؟",
          en: "Decision table: which pagination for which list?",
        },
        paragraphs: {
          ar: ["حجم القائمة وحيويتها وطريقة تصفحها تقرر النمط."],
          en: ["List size, liveness, and browsing style decide the pattern."],
        },
        table: {
          title: {
            ar: "جدول قرار: أي ترقيم لأي قائمة؟",
            en: "Decision table: which pagination for which list?",
          },
          headers: {
            ar: ["القائمة", "النمط", "لماذا", "احذر"],
            en: ["List", "Pattern", "Why", "Watch out"],
          },
          rows: [
            {
              cellsAr: [
                "تمرير لا نهائي حي",
                "اتصال بمؤشر",
                "ثبات مع إدخال وحذف",
                "ترتيب غير حتمي يفسده",
              ],
              cellsEn: [
                "Live infinite scroll",
                "Cursor connection",
                "Stable under insert/delete",
                "Non-deterministic order corrupts it",
              ],
            },
            {
              cellsAr: [
                "لوحة إدارية برقم صفحة",
                "إزاحة وحد",
                "قفز مباشر لصفحة مرقمة",
                "انزياح مع بيانات متغيرة",
              ],
              cellsEn: [
                "Admin panel with page numbers",
                "Offset and limit",
                "Direct jump to numbered page",
                "Shifting with changing data",
              ],
            },
            {
              cellsAr: [
                "قائمة صغيرة ثابتة",
                "قائمة بسيطة بلا ترقيم",
                "اختصار بلا تعقيد",
                "نموها صامتًا لتصبح ضخمة",
              ],
              cellsEn: [
                "Small fixed list",
                "Plain list, no pagination",
                "Brevity without complexity",
                "Silently growing huge",
              ],
            },
            {
              cellsAr: [
                "رجوع وتقدم معًا",
                "اتصال بأربعة وسائط",
                "اتجاهان بشكل موحد",
                "خلط اتجاهين في طلب واحد",
              ],
              cellsEn: [
                "Backward and forward",
                "Connection, four arguments",
                "Both directions, unified shape",
                "Mixing directions in one request",
              ],
            },
            {
              cellsAr: [
                "طلب صفحة ضخمة",
                "حد خادم أقصى",
                "حماية أداء وذاكرة",
                "ثقة بحد عميل وحده",
              ],
              cellsEn: [
                "Huge page request",
                "Server maximum",
                "Performance and memory protection",
                "Trusting a client limit alone",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "قائمة بلا حد في المخطط", en: "Unbounded list in schema" },
        body: {
          ar: "حقل قائمة بلا وسائط ترقيم وعد ضمني بكل البيانات دائمًا. حد وترقيم من أول يوم قبل نمو البيانات.",
          en: "A list field without pagination arguments implicitly promises all data always. Limit and paginate from day one before data grows.",
        },
      },
      {
        kind: "note",
        title: { ar: "مؤشر يفسره العميل", en: "Client-interpreted cursor" },
        body: {
          ar: "مؤشر رقم صفحة مكشوف يربط العميل ببنيتك ويمنع تغييرها. معتم مرمّز يعاد كما هو فقط.",
          en: "An exposed page-number cursor couples clients to your structure and blocks changing it. Opaque encoded, returned as-is only.",
        },
      },
      {
        kind: "warning",
        title: { ar: "ترتيب غير مستقر", en: "Unstable ordering" },
        body: {
          ar: "ترتيب بتاريخ وحده مع تعادلات يجعل المؤشر يقفز أو يكرر. كاسر تعادل حتمي كالمعرّف دائمًا.",
          en: "Ordering by date alone with ties makes cursors jump or repeat. A deterministic tiebreaker like id, always.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "صفحة تالية بمؤشر نهاية", en: "Next page by end cursor" },
        prompt: {
          ar: "اكتب استعلام صفحة تالية من الدورات بحجم 20 بعد مؤشر متغير، بحقول عنوان ومستوى ومعلومات صفحة كاملة.",
          en: "Write a next-page courses query of size 20 after a variable cursor, with title and level fields and complete page info.",
        },
        requirements: {
          ar: [
            "متغير مؤشر معلن النوع اختياري أو إلزامي مبرر.",
            "حواف بعقد ومؤشرات ومعلومات صفحة.",
            "حجم صفحة صريح في الوسائط.",
          ],
          en: [
            "Typed cursor variable, optional or required with justification.",
            "Edges with nodes and cursors plus page info.",
            "Explicit page size in arguments.",
          ],
        },
        hint: {
          ar: "`after` يأخذ مؤشر نهاية الصفحة السابقة كما هو.",
          en: "`after` takes the previous page's end cursor as-is.",
        },
        solution: {
          language: "graphql",
          code: "query NextCourses($after: String) {\n  courses(first: 20, after: $after) {\n    edges {\n      cursor\n      node { title level }\n    }\n    pageInfo {\n      hasNextPage\n      endCursor\n    }\n  }\n}",
          explanation: {
            ar: "صفحة تالية مستقرة بمؤشر معتم وحجم صريح.",
            en: "Stable next page with opaque cursor and explicit size.",
          },
        },
      },
      {
        title: {
          ar: "تشخيص تكرار في تمرير",
          en: "Diagnose repetition in scrolling",
        },
        prompt: {
          ar: "تمرير بإزاحة يكرر دورة عند إدخال دورة جديدة في المقدمة أثناء التصفح. فسّر آلية التكرار واقترح علاج مؤشر واختبار تحقق.",
          en: "Offset scrolling repeats a course when a new course is inserted at the front while browsing. Explain the repetition mechanism and propose a cursor treatment and verification test.",
        },
        requirements: {
          ar: [
            "تفسير انزياح الصفحات بالإدخال.",
            "علاج اتصال بمؤشر موضعي.",
            "اختبار إدخال أثناء تصفح بلا تكرار أو فقدان.",
          ],
          en: [
            "Explain page shifting by insertion.",
            "Cursor connection treatment.",
            "Insert-while-browsing test with no repetition or loss.",
          ],
        },
        hint: {
          ar: "الإزاحة تعد من بداية متحركة؛ المؤشر يعلّم عنصرًا بعينه.",
          en: "Offset counts from a moving start; cursor marks a specific item.",
        },
        solution: {
          language: "javascript",
          code: "// إدخال في المقدمة يزيح كل عنصر موضعًا، فآخر عنصر\n// في الصفحة الأولى يصبح أول الثانية فيتكرر.\n// العلاج: اتصال بمؤشر آخر عنصر مرئي وطلب ما بعده.\n// الاختبار: صفحة أولى، إدخال مقدمة، صفحة تالية،\n// تأكيد بلا تكرار ولا فقدان.\nconsole.log('offset repeats; cursor stays');",
          explanation: {
            ar: "آلية انزياح مفسرة وعلاج مؤشر واختبار تغيير أثناء تصفح.",
            en: "Shifting mechanism explained, cursor treatment, change-while-browsing test.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الإزاحة تنزاح مع بيانات حية وتثقل كلما تعمقت.",
      "الاتصال حواف وعقد ومعلومات صفحة بشكل موحد تعرفه الأدوات.",
      "`first/after` تقدمًا و`last/before` رجوعًا بمؤشر معتم.",
      "حد حجم الصفحة قرار خادم يختصر أو يرفض الضخم.",
      "ترتيب حتمي بكاسر تعادل شرط مؤشر صحيح.",
    ],
    takeawaysEn: [
      "Offset shifts with live data and heavies as it deepens.",
      "Connection is edges, nodes, and page info in a unified shape tools know.",
      "`first/after` forward and `last/before` backward with opaque cursors.",
      "Page-size limit is a server decision clamping or rejecting huge requests.",
      "Deterministic ordering with tiebreaker is a correct cursor's precondition.",
    ],
    glossary: [
      {
        term: "Connection",
        definition: {
          ar: "نمط ترقيم موحد: حواف ومعلومات صفحة ووسائط اتجاهين.",
          en: "Unified pagination pattern: edges, page info, two-direction arguments.",
        },
      },
      {
        term: "Edge",
        definition: {
          ar: "حافة تجمع عنصرًا ومؤشر موضعه في القائمة.",
          en: "An edge pairing an item with its list-position cursor.",
        },
      },
      {
        term: "Cursor",
        definition: {
          ar: "مؤشر موضع معتم يعاد للخادم كما هو بلا تفسير عميل.",
          en: "Opaque position marker returned to the server as-is, never client-interpreted.",
        },
      },
      {
        term: "PageInfo",
        definition: {
          ar: "معلومات صفحة: وجود تالية وسابقة ومؤشرا بداية ونهاية.",
          en: "Page information: next/previous existence and start/end cursors.",
        },
      },
      {
        term: "Offset Pagination",
        definition: {
          ar: "ترقيم بتخطي عدد وحد، ينزاح مع بيانات متغيرة.",
          en: "Pagination by skip count and limit, shifting with changing data.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "// pagination-demo.js — إزاحة تنزاح ومؤشر يثبت\nlet items = ['a', 'b', 'c', 'd'];\nconst offsetPage1 = items.slice(0, 2);\nitems = ['new', ...items];\nconst offsetPage2 = items.slice(2, 4);\nconsole.log('offset pages:', offsetPage1, offsetPage2, '(b repeats)');\nconst afterB = items.slice(items.indexOf('b') + 1, items.indexOf('b') + 3);\nconsole.log('cursor after b:', afterB, '(no repeat)');",
    quiz: [
      {
        questionAr:
          "إدخال عنصر في مقدمة قائمة أثناء تمرير بإزاحة. الأثر المتوقع؟",
        questionEn:
          "Inserting an item at a list's front during offset scrolling. Expected effect?",
        optionsAr: [
          "لا أثر أبدًا",
          "تكرار عنصر أو فقدان آخر بانزياح الصفحات",
          "تسريع الاستعلام",
          "حذف المؤشرات",
        ],
        optionsEn: [
          "No effect ever",
          "An item repeats or another is lost as pages shift",
          "Query speeds up",
          "Cursors deleted",
        ],
        answer: 1,
        explanationAr: "الإزاحة تعد من بداية متحركة فتنزاح المواضع.",
        explanationEn: "Offset counts from a moving start, so positions shift.",
      },
      {
        questionAr: "ما دور `pageInfo.hasNextPage`؟",
        questionEn: "What is `pageInfo.hasNextPage` for?",
        optionsAr: [
          "ترتيب العناصر",
          "تسمية الحواف",
          "إخبار العميل بوجود صفحة تالية فيوقف التمرير بلا طلب فارغ",
          "حساب العدد الكلي",
        ],
        optionsEn: [
          "Ordering items",
          "Naming edges",
          "Telling clients a next page exists, stopping scroll without an empty request",
          "Computing total count",
        ],
        answer: 2,
        explanationAr: "معلومات الصفحة تقود قرار طلب التالية أو الوقوف.",
        explanationEn: "Page info drives requesting next or stopping.",
      },
      {
        questionAr: "عميل يطلب `first: 10000` بعلاقات متداخلة. تصرف خادم سليم؟",
        questionEn:
          "A client requests `first: 10000` with nested relations. Sound server behavior?",
        optionsAr: [
          "تنفيذ كامل ثقة بالعميل",
          "رفض المخطط كله",
          "حذف العلاقات بصمت",
          "اختصار لحد أقصى معلن أو رفض موثق حماية للأداء",
        ],
        optionsEn: [
          "Full execution trusting client",
          "Reject whole schema",
          "Silently drop relations",
          "Clamp to declared maximum or documented rejection protecting performance",
        ],
        answer: 3,
        explanationAr: "حد الصفحة قرار خادم لا عميل.",
        explanationEn: "Page limit is a server decision, not client's.",
      },
      {
        questionAr: "لماذا المؤشر معتم مرمّز؟",
        questionEn: "Why is the cursor opaque and encoded?",
        optionsAr: [
          "ليكون أطول",
          "ليعيده العميل كما هو دون ربطه ببنية الخادم الداخلية",
          "ليخفي اسم الحقل",
          "ليلغي الترتيب",
        ],
        optionsEn: [
          "To be longer",
          "So clients return it as-is without coupling to server internals",
          "To hide field names",
          "To remove ordering",
        ],
        answer: 1,
        explanationAr: "إعتام المؤشر يحرر الخادم لتغيير بنيته دون كسر عملاء.",
        explanationEn:
          "Cursor opacity frees the server to change internals without breaking clients.",
      },
    ],
  },
  {
    slug: "subscriptions-realtime",
    titleAr: "الاشتراكات واللحظي (`Subscriptions`): أحداث تدفعها الخوادم",
    titleEn: "Subscriptions and realtime: server-pushed events",
    summaryAr:
      "الاشتراك (`Subscription`) عملية `GraphQL` ثالثة: العميل يشترك في حدث فيدفع الخادم نتائج متتابعة عبر اتصال طويل مثل `WebSocket` أو أحداث خادم (`SSE`). ستكتب اشتراك تعليقات درس، وتفهم تصفية الأحداث بحسب الصلاحية والموضوع، وإعادة الاتصال والاستئناف، ومتى يكفي استطلاع دوري (`Polling`) أبسط من اشتراك كامل.",
    summaryEn:
      "A subscription is GraphQL's third operation: the client subscribes to an event and the server pushes successive results over a long-lived connection such as WebSocket or server-sent events (SSE). You will write a lesson-comments subscription, understand event filtering by permission and topic, reconnection and resumption, and when simple polling beats a full subscription.",
    duration: "105 دقيقة",
    source: "https://graphql.org/learn/subscriptions/",
    prerequisitesAr: [
      "إتمام دروس الاستعلامات والطفرات والتفويض.",
      "معرفة `WebSocket` بمدخل من كورسات الويب.",
    ],
    prerequisitesEn: [
      "Queries, mutations, and authorization lessons.",
      "Introductory WebSocket from web courses.",
    ],
    objectivesAr: [
      "كتابة اشتراك حدث بحقول نتيجة مختارة كالاستعلام.",
      "تصفية أحداث بحسب موضوع وصلاحية المشترك.",
      "شرح نقل الاشتراك عبر `WebSocket` أو `SSE` واختيار بينهما.",
      "تصميم إعادة اتصال واستئناف بلا فقدان أو تكرار صامت.",
      "الحكم متى يكفي استطلاع دوري ومتى يلزم دفع لحظي.",
    ],
    objectivesEn: [
      "Write an event subscription with chosen result fields like a query.",
      "Filter events by topic and subscriber permission.",
      "Explain subscription transport over WebSocket or SSE and choose between them.",
      "Design reconnection and resumption without silent loss or duplication.",
      "Judge when polling suffices and when realtime push is required.",
    ],
    explanationAr: [
      "الاستعلام يسأل مرة، والطفرة تغيّر مرة، والاشتراك (`Subscription`) يفتح قناة: العميل يعلن حدثًا يهمه وحقولًا يريدها من كل وقوع، والخادم يدفع نتيجة بكل حدث عبر اتصال طويل. أمثلة طبيعية: تعليقات درس تظهر لحظيًا، تقدم معالجة فيديو، إشعارات تسجيل. النقل غالبًا `WebSocket` ببروتوكول رسائل اشتراك، أو أحداث خادم (`Server-Sent Events`) أحادية الاتجاه أبسط حين لا يحتاج العميل إرسالًا عبر القناة نفسها. شكل النتيجة شكل استعلام تمامًا، فيعيد العميل استعمال شظاياه ومكوناته.",
      "كل اشتراك مصدر أحداث (`Event Source`) خلفه: ناقل رسائل (`Pub/Sub`) تنشر فيه الطفرات أحداثًا بعد نجاح كتابتها، ومشتركون مصفّون بموضوع — تعليقات درس بعينه — وبصلاحية، فلا يصل حدث خاص لمن لا يحق له ولو اشترك بمعرّفه. التصفية على الخادم قبل الدفع، لا عند العميل بعد الوصول؛ حدث وصل جهازًا غير مصرح تسريب ولو لم يعرض. وكل اشتراك له عمر وكلفة اتصال وذاكرة، فحدّد عدد اشتراكات المستخدم ومعدل أحداثها.",
      "الاتصالات تنقطع: شبكة جوال تتذبذب وخادم يعاد تشغيله. عميل ناضج يعيد الاتصال بتراجع متزايد (`Exponential Backoff`) ويستأنف من آخر حدث رآه بمعرّف تسلسلي إن دعم الخادم، أو يعيد جلب الحالة باستعلام ثم يشترك من جديد، حتى لا يفقد أحداثًا صامتًا أو يكررها. وإن كان التحديث كل دقيقة يكفي — لوحة مؤشرات بطيئة — فاستطلاع دوري (`Polling`) أبسط تشغيلًا وأرخص من قنوات طويلة لكل عميل. اللحظي قرار منتج وكلفة، لا زينة تقنية.",
    ],
    explanationEn: [
      "A query asks once, a mutation changes once, and a subscription opens a channel: the client declares an event it cares about and fields it wants from each occurrence, and the server pushes a result per event over a long-lived connection. Natural examples: lesson comments appearing live, video-processing progress, enrollment notifications. Transport is usually WebSocket with a subscription message protocol, or server-sent events, simpler one-way when clients need no sending over the same channel. Result shape is exactly query shape, so clients reuse fragments and components.",
      "Behind every subscription is an event source: a pub/sub bus where mutations publish events after successful writes, and subscribers filtered by topic—a specific lesson's comments—and by permission, so a private event never reaches the unauthorized even if they subscribe by its id. Filtering happens server-side before pushing, not at the client after arrival; an event reaching an unauthorized device is leakage even if unshown. Every subscription has lifetime, connection cost, and memory, so limit per-user subscription count and event rate.",
      "Connections drop: mobile networks fluctuate, servers restart. A mature client reconnects with exponential backoff and resumes from the last seen event by sequence id if the server supports it, or refetches state by query then resubscribes, so events are neither silently lost nor duplicated. If a minute-level update suffices—a slow metrics dashboard—polling is operationally simpler and cheaper than long-lived channels per client. Realtime is a product and cost decision, not technical decoration.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "اشتراك تعليقات درس واحد: إعلان مرة ونتائج متتابعة بكل تعليق. لاحظ حقول النتيجة مختارة كأي استعلام.",
            "(1) `subscription LessonComments` عملية اشتراك مسماة لا قراءة لمرة واحدة. (2) `($lessonId: ID!)` متغير يحدد موضوع الاشتراك: درس بعينه. (3) `commentAdded(lessonId: $lessonId)` حقل حدث جذري يطلق بكل تعليق جديد في الدرس. (4) `id` و`body` و`author` حقول نتيجة كل حدث تختارها أنت. (5) الخادم يدفع نتيجة بهذا الشكل بكل حدث عبر الاتصال الطويل.",
          ],
          en: [
            "A subscription to one lesson's comments: declared once, successive results per comment. Notice result fields chosen as in any query.",
            "(1) `subscription LessonComments` is a named subscription operation, not a one-time read. (2) `($lessonId: ID!)` variable sets the subscription topic: a specific lesson. (3) `commentAdded(lessonId: $lessonId)` is a root event field firing per new comment in the lesson. (4) `id`, `body`, and `author` are per-event result fields you choose. (5) The server pushes a result in this shape per event over the long-lived connection.",
          ],
        },
        code: {
          language: "graphql",
          snippet:
            "subscription LessonComments($lessonId: ID!) {\n  commentAdded(lessonId: $lessonId) {\n    id\n    body\n    author { name }\n  }\n}",
          explanation: {
            ar: "إعلان اشتراك واحد ونتائج لحظية متتابعة بحقول مختارة.",
            en: "One subscription declaration and successive realtime results with chosen fields.",
          },
          expectedOutput:
            '# عند كل تعليق جديد يدفع الخادم:\n# { "data": { "commentAdded": {\n#   "id": "c_9", "body": "شرح واضح", "author": { "name": "ليلى" } } } }',
        },
      },
      {
        title: {
          ar: "نشر حدث بعد طفرة وتصفيته",
          en: "Publishing an event after a mutation and filtering it",
        },
        paragraphs: {
          ar: [
            "طفرة إضافة تعليق تكتب أولًا ثم تنشر حدثًا في ناقل الرسائل بموضوع الدرس، فلا يصل مشتركًا حدث لكتابة فشلت أو تراجعت. المشتركون المصرح لهم بذلك الدرس يستقبلون، وغيرهم لا يسمع شيئًا ولو عرف معرّفه. ترتيب الكتابة ثم النشر، وتصفية الصلاحية قبل الدفع، قاعدتان تحميان اتساق اللحظي وخصوصيته معًا. وفي أنظمة متعددة الخوادم ناقل الرسائل مشترك بين النسخ، فحدث على نسخة يصل مشتركي نسخة أخرى.",
            "حمولة الحدث تحمل معرّفًا تسلسليًا ووقتًا، فيكشف العميل فجوة عند انقطاع ويطلب استئنافًا أو إعادة جلب. حدث بلا تسلسل يجعل الفقدان صامتًا، والصامت في اللحظي عيب منتج لا تفصيل تقني.",
          ],
          en: [
            "The add-comment mutation writes first, then publishes an event on the bus under the lesson topic, so no subscriber receives an event for a failed or rolled-back write. Subscribers authorized for that lesson receive; others hear nothing even knowing its id. Write-then-publish ordering and permission filtering before pushing protect realtime consistency and privacy together. In multi-server systems the bus is shared across instances, so an event on one instance reaches another's subscribers.",
            "Event payloads carry a sequence id and timestamp, so clients detect gaps after disconnection and request resumption or refetch. Events without sequence make loss silent, and silent in realtime is a product defect, not a technical detail.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "async function addComment(input, ctx) {\n  const comment = await ctx.comments.create(input, ctx.user);\n  await ctx.pubsub.publish('commentAdded:' + input.lessonId, {\n    commentAdded: comment,\n  });\n  return { comment, userErrors: [] };\n}\n\nconst resolvers = {\n  Subscription: {\n    commentAdded: {\n      subscribe: (_p, args, ctx) => {\n        if (!ctx.user) throw new Error('UNAUTHENTICATED');\n        return ctx.pubsub.asyncIterator(\n          'commentAdded:' + args.lessonId);\n      },\n    },\n  },\n};",
          explanation: {
            ar: "نشر بعد كتابة ناجحة وتصفية صلاحية قبل أي دفع.",
            en: "Publish after successful write; permission filtering before any push.",
          },
          expectedOutput:
            "# كتابة ثم نشر بموضوع الدرس\n# واشتراك مصرح به فقط يستقبل",
        },
      },
      {
        title: {
          ar: "إعادة اتصال واستطلاع بديل",
          en: "Reconnection and the polling alternative",
        },
        paragraphs: {
          ar: [
            "عميل الاشتراك يعيد الاتصال بتراجع متزايد مع اهتزاز عشوائي حتى لا تعود آلاف العملاء في اللحظة نفسها بعد عطل خادم فتسقطه مجددًا. عند عودة الاتصال: استئناف من آخر تسلسل إن أمكن، وإلا استعلام حالة حالية ثم اشتراك جديد، ودمج النتائج بمعرّفات تمنع التكرار. اختبر الانقطاع عمدًا في التطوير؛ لحظي لم يختبر انقطاعه وعد غير مختبر.",
            "قارن بصدق مع استطلاع دوري كل ثلاثين ثانية لشاشة مؤشرات: طلبات قصيرة بلا اتصالات طويلة ولا ناقل رسائل، وتأخر مقبول منتجيًا. الاشتراك لما يحتاج ثواني أو أقل وتفاعلًا حيًا، والاستطلاع لما يحتمل دقائق. كلفة التشغيل جزء من قرار المعمارية لا لاحقة له.",
          ],
          en: [
            "Subscription clients reconnect with exponential backoff plus random jitter so thousands of clients do not return the same instant after a server outage and fell it again. On reconnection: resume from last sequence if possible, else query current state then resubscribe, merging results by ids preventing duplication. Deliberately test disconnection in development; realtime whose disconnection is untested is an untested promise.",
            "Compare honestly with polling every thirty seconds for a metrics screen: short requests, no long connections or message bus, product-acceptable delay. Subscriptions for what needs seconds or less and live interaction; polling for what tolerates minutes. Operational cost is part of the architecture decision, not its appendix.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "function backoffDelay(attempt) {\n  const base = Math.min(1000 * 2 ** attempt, 30000);\n  return base + Math.random() * 500;\n}\nfor (let attempt = 0; attempt < 5; attempt++) {\n  console.log(attempt, Math.round(backoffDelay(attempt)), 'ms');\n}",
          explanation: {
            ar: "تراجع متزايد باهتزاز يحمي الخادم العائد من عطل.",
            en: "Exponential backoff with jitter protects a recovering server.",
          },
          expectedOutput:
            "# تأخيرات متزايدة باهتزاز عشوائي\n# حتى لا تعود كل العملاء لحظة واحدة",
        },
      },
      {
        title: {
          ar: "جدول قرار: اشتراك أم استطلاع؟",
          en: "Decision table: subscription or polling?",
        },
        paragraphs: {
          ar: ["زمن التأخر المقبول وكلفة الاتصال يقرران آلية التحديث."],
          en: [
            "Acceptable delay and connection cost decide the update mechanism.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: اشتراك أم استطلاع؟",
            en: "Decision table: subscription or polling?",
          },
          headers: {
            ar: ["الحاجة", "الآلية", "لماذا", "احذر"],
            en: ["Need", "Mechanism", "Why", "Watch out"],
          },
          rows: [
            {
              cellsAr: [
                "تعليقات حية أثناء درس",
                "اشتراك `WebSocket`",
                "دفع فوري باتجاهين عند الحاجة",
                "تصفية صلاحية قبل الدفع",
              ],
              cellsEn: [
                "Live comments during a lesson",
                "WebSocket subscription",
                "Instant push, two-way if needed",
                "Permission filtering before pushing",
              ],
            },
            {
              cellsAr: [
                "إشعارات خادم فقط",
                "اشتراك `SSE`",
                "أحادي اتجاه أبسط تشغيلًا",
                "إعادة اتصال واستئناف",
              ],
              cellsEn: [
                "Server-only notifications",
                "SSE subscription",
                "Simpler one-way operation",
                "Reconnection and resumption",
              ],
            },
            {
              cellsAr: [
                "مؤشرات تتحدث كل دقيقة",
                "استطلاع دوري",
                "لا اتصالات طويلة ولا ناقل",
                "طلبات زائدة بلا تغيير",
              ],
              cellsEn: [
                "Metrics updating each minute",
                "Polling",
                "No long connections or bus",
                "Wasted requests without change",
              ],
            },
            {
              cellsAr: [
                "تقدم معالجة فيديو",
                "اشتراك أو استطلاع قصير",
                "بحسب دقة التقدم المطلوبة",
                "أحداث كثيفة ترهق العميل",
              ],
              cellsEn: [
                "Video processing progress",
                "Subscription or short polling",
                "By required progress granularity",
                "Dense events straining clients",
              ],
            },
            {
              cellsAr: [
                "بيانات خاصة لحظية",
                "اشتراك مصفى صلاحية",
                "حدث لا يصل غير مصرح أبدًا",
                "تصفية عند العميل تسريب",
              ],
              cellsEn: [
                "Private realtime data",
                "Permission-filtered subscription",
                "Event never reaches unauthorized",
                "Client-side filtering is leakage",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "تصفية أحداث عند العميل",
          en: "Filtering events at the client",
        },
        body: {
          ar: "حدث خاص وصل جهازًا غير مصرح تسريب ولو لم يعرض. التصفية بصلاحية وموضوع على الخادم قبل الدفع دائمًا.",
          en: "A private event reaching an unauthorized device is leakage even if unshown. Filter by permission and topic server-side before pushing, always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نشر حدث قبل نجاح الكتابة",
          en: "Publishing before write succeeds",
        },
        body: {
          ar: "مشتركون يرون تعليقًا تراجعت كتابته فيختفي بعد ظهوره. كتابة ناجحة أولًا ثم نشر.",
          en: "Subscribers see a comment whose write rolled back, vanishing after appearing. Successful write first, then publish.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "اشتراك بلا خطة انقطاع",
          en: "Subscription without a disconnection plan",
        },
        body: {
          ar: "فقدان صامت أو تكرار عند عودة الاتصال عيب منتج. تسلسل واستئناف أو إعادة جلب ودمج بمعرّفات.",
          en: "Silent loss or duplication on reconnection is a product defect. Sequence and resume, or refetch and merge by ids.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "اشتراك إشعارات تسجيل",
          en: "Enrollment notifications subscription",
        },
        prompt: {
          ar: "اكتب اشتراك إشعارات تسجيل لمدرّس يرى تسجيلات دوراته فقط، بحقول طالب ودورة ووقت، واشرح تصفية الصلاحية على الخادم.",
          en: "Write an enrollment-notifications subscription for an instructor seeing only their courses' enrollments, with learner, course, and time fields; explain server-side permission filtering.",
        },
        requirements: {
          ar: [
            "اشتراك مسمى بلا وسيط معرّف مدرّس من العميل.",
            "حقول نتيجة مختارة بعلاقات.",
            "تصفية بهوية السياق قبل الدفع.",
          ],
          en: [
            "Named subscription with no instructor-id argument from client.",
            "Chosen result fields with relations.",
            "Filtering by context identity before pushing.",
          ],
        },
        hint: {
          ar: "هوية المشترك من سياقه، والموضوع يشتق منها لا من وسيط خطير.",
          en: "Subscriber identity from context; topic derives from it, not a dangerous argument.",
        },
        solution: {
          language: "graphql",
          code: "subscription MyEnrollmentNotifications {\n  enrollmentCreated {\n    id\n    createdAt\n    learner { name }\n    course { title }\n  }\n}\n# الخادم يصفّي بموضوع مدرّس السياق قبل الدفع،\n# فلا يصل تسجيل دورة غيره إلى جهازه أصلًا.",
          explanation: {
            ar: "اشتراك بلا معرّف خطير وتصفية خادم قبل الوصول.",
            en: "Subscription with no dangerous id; server filtering before arrival.",
          },
        },
      },
      {
        title: {
          ar: "اختر آلية تحديث لوحتين",
          en: "Choose update mechanisms for two dashboards",
        },
        prompt: {
          ar: "لوحة مؤشرات مالية تتحدث كل دقيقة، وغرفة تعليقات درس حي. اختر آلية لكل وبرر بزمن تأخر وكلفة تشغيل وخطة انقطاع.",
          en: "A financial metrics dashboard updating each minute, and a live lesson comment room. Choose a mechanism for each, justifying by delay, operational cost, and disconnection plan.",
        },
        requirements: {
          ar: [
            "اختيار مختلف أو مبرر متماثل لكل لوحة.",
            "زمن تأخر مقبول مذكور لكل.",
            "خطة انقطاع للآلية اللحظية.",
          ],
          en: [
            "Different choice or justified same for each dashboard.",
            "Acceptable delay stated for each.",
            "Disconnection plan for the realtime mechanism.",
          ],
        },
        hint: {
          ar: "دقيقة تأخر تحتمل استطلاعًا؛ تعليق حي يحتاج دفعًا.",
          en: "Minute delay tolerates polling; live comments need push.",
        },
        solution: {
          language: "javascript",
          code: "// مؤشرات دقيقة: استطلاع كل 60 ثانية، بلا اتصالات طويلة.\n// تعليقات حية: اشتراك WebSocket مصفى صلاحية،\n// إعادة اتصال بتراجع متزايد واستئناف بتسلسل أو إعادة جلب.\nconsole.log('polling for minutes, subscription for live');",
          explanation: {
            ar: "آلية بحسب تأخر مقبول وكلفة، لا بحسب حداثة تقنية.",
            en: "Mechanism by acceptable delay and cost, not technical novelty.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الاشتراك قناة دفع أحداث بحقول نتيجة مختارة كالاستعلام.",
      "نشر بعد كتابة ناجحة وتصفية صلاحية وموضوع قبل الدفع.",
      "`WebSocket` لاتجاهين و`SSE` لدفع خادم أبسط.",
      "انقطاع مخطط له: تراجع متزايد واستئناف بتسلسل أو إعادة جلب.",
      "استطلاع دوري أبسط حين تحتمل الدقائق تأخرًا.",
    ],
    takeawaysEn: [
      "Subscriptions push events with result fields chosen like a query.",
      "Publish after successful write; filter permission and topic before pushing.",
      "WebSocket for two-way; SSE for simpler server push.",
      "Planned disconnection: exponential backoff, sequence resumption or refetch.",
      "Polling is simpler when minutes of delay are tolerable.",
    ],
    glossary: [
      {
        term: "Subscription",
        definition: {
          ar: "عملية اشتراك حدث يدفع الخادم نتائجها متتابعة.",
          en: "Event-subscription operation whose results the server pushes successively.",
        },
      },
      {
        term: "Pub/Sub",
        definition: {
          ar: "ناقل رسائل تنشر فيه الطفرات ويشترك فيه المستقبلون بموضوع.",
          en: "Message bus where mutations publish and receivers subscribe by topic.",
        },
      },
      {
        term: "Server-Sent Events",
        definition: {
          ar: "دفع خادم أحادي الاتجاه عبر اتصال `HTTP` طويل.",
          en: "One-way server push over a long HTTP connection.",
        },
      },
      {
        term: "Exponential Backoff",
        definition: {
          ar: "إعادة اتصال بتأخير متضاعف واهتزاز يحمي الخادم العائد.",
          en: "Reconnection with doubling delay and jitter protecting a recovering server.",
        },
      },
      {
        term: "Polling",
        definition: {
          ar: "استطلاع دوري بطلبات قصيرة بدل قناة دفع طويلة.",
          en: "Periodic short requests instead of a long push channel.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "// subscriptions-demo.js — ناقل أحداث مصغر\nconst subscribers = new Map();\nfunction subscribe(topic, fn) {\n  if (!subscribers.has(topic)) subscribers.set(topic, []);\n  subscribers.get(topic).push(fn);\n}\nfunction publish(topic, event) {\n  for (const fn of subscribers.get(topic) ?? []) fn(event);\n}\nsubscribe('lesson:1', (e) => console.log('lesson 1 comment:', e.body));\nsubscribe('lesson:2', (e) => console.log('lesson 2 comment:', e.body));\npublish('lesson:1', { body: 'شرح واضح' });\npublish('lesson:2', { body: 'سؤال عن مثال' });",
    quiz: [
      {
        questionAr:
          "حدث تعليق خاص وصل جهاز طالب غير مصرح ولم يعرضه التطبيق. الحكم؟",
        questionEn:
          "A private comment event reached an unauthorized learner's device and the app did not show it. Verdict?",
        optionsAr: [
          "آمن ما دام غير معروض",
          "تسريب؛ التصفية بصلاحية على الخادم قبل الدفع واجبة",
          "آمن إن كان مشفرًا في الطريق فقط",
          "عيب تجميلي فقط",
        ],
        optionsEn: [
          "Safe while unshown",
          "Leakage; server-side permission filtering before pushing is required",
          "Safe if only encrypted in transit",
          "Cosmetic defect only",
        ],
        answer: 1,
        explanationAr: "الوصول نفسه تسريب؛ العرض ليس الحد الأمني.",
        explanationEn:
          "Arrival itself is leakage; display is not the security boundary.",
      },
      {
        questionAr: "ترتيب سليم بين كتابة تعليق ونشر حدثه؟",
        questionEn:
          "Sound order between writing a comment and publishing its event?",
        optionsAr: [
          "نشر ثم كتابة",
          "معًا بلا ترتيب",
          "كتابة ناجحة أولًا ثم نشر",
          "نشر عند فشل الكتابة",
        ],
        optionsEn: [
          "Publish then write",
          "Together unordered",
          "Successful write first, then publish",
          "Publish on write failure",
        ],
        answer: 2,
        explanationAr: "حدث لكتابة متراجعة يظهر ثم يختفي عند المشتركين.",
        explanationEn:
          "An event for a rolled-back write appears then vanishes for subscribers.",
      },
      {
        questionAr: "لوحة مؤشرات تحتمل دقيقة تأخر. آلية أبسط تشغيلًا؟",
        questionEn:
          "A metrics dashboard tolerating a minute's delay. Operationally simpler mechanism?",
        optionsAr: [
          "اشتراك لكل مؤشر",
          "اتصال طويل لكل عميل",
          "ناقل رسائل عالمي",
          "استطلاع دوري بطلبات قصيرة",
        ],
        optionsEn: [
          "Subscription per metric",
          "Long connection per client",
          "Global message bus",
          "Polling with short requests",
        ],
        answer: 3,
        explanationAr: "تأخر مقبول يعني لا حاجة لقنوات طويلة وكلفتها.",
        explanationEn:
          "Acceptable delay means no need for long channels and their cost.",
      },
      {
        questionAr: "اتصال اشتراك انقطع وعاد. سلوك عميل ناضج؟",
        questionEn:
          "A subscription connection dropped and returned. Mature client behavior?",
        optionsAr: [
          "تراجع متزايد باهتزاز ثم استئناف بتسلسل أو إعادة جلب ودمج بمعرّفات",
          "إعادة اتصال فورية متزامنة لكل العملاء",
          "تجاهل الفجوة صامتًا",
          "تكرار كل الأحداث السابقة",
        ],
        optionsEn: [
          "Exponential backoff with jitter, then sequence resumption or refetch merging by ids",
          "Instant synchronized reconnection for all clients",
          "Silently ignore the gap",
          "Repeat all previous events",
        ],
        answer: 0,
        explanationAr: "حماية خادم عائد ومنع فقدان أو تكرار صامت.",
        explanationEn:
          "Protect the recovering server; prevent silent loss or duplication.",
      },
    ],
  },
  {
    slug: "security-depth-complexity-persisted-queries",
    titleAr:
      "الأمان والحدود (`Security`): عمق وتعقيد واستعلامات محفوظة وإخفاء الاستبطان",
    titleEn:
      "Security and limits: depth, complexity, persisted queries, and hiding introspection",
    summaryAr:
      "استعلام `GraphQL` واحد قد يكون سلاح استنزاف: تداخل عميق، وقوائم ضخمة متفرعة، وحقول مكلفة. ستضع حدود عمق (`Depth Limit`) وتعقيد (`Complexity`) وكلفة، وتستعمل استعلامات محفوظة (`Persisted Queries`) لعملاء معروفين، وتعطّل الاستبطان (`Introspection`) في الإنتاج بحسب سياستك، مع تحديد معدل وحجم طلب ومهلات تنفيذ طبقات دفاع متكاملة.",
    summaryEn:
      "One GraphQL query can be an exhaustion weapon: deep nesting, huge branching lists, expensive fields. You will set depth, complexity, and cost limits, use persisted queries for known clients, disable introspection in production per your policy, with rate limiting, request size, and execution timeouts as integrated defense layers.",
    duration: "115 دقيقة",
    source: "https://graphql.org/learn/security/",
    prerequisitesAr: [
      "إتمام دروس الاستعلامات والترقيم والتفويض.",
      "فهم استنزاف موارد بمدخل من كورس أمان الويب.",
    ],
    prerequisitesEn: [
      "Queries, pagination, and authorization lessons.",
      "Introductory resource exhaustion from the web-security course.",
    ],
    objectivesAr: [
      "حساب عمق استعلام متداخل ووضع حد عمق مبرر.",
      "تقدير تعقيد استعلام بقوائم متفرعة وحقول مكلفة.",
      "استعمال استعلامات محفوظة بهاش لعملاء معروفين.",
      "قرار تعطيل الاستبطان إنتاجيًا بموازنة كشف وفائدة أدوات.",
      "تركيب طبقات دفاع: معدل وحجم ومهلة وحدود كلفة.",
    ],
    objectivesEn: [
      "Compute nested query depth and set a justified depth limit.",
      "Estimate query complexity with branching lists and expensive fields.",
      "Use persisted queries by hash for known clients.",
      "Decide disabling introspection in production balancing exposure and tooling benefit.",
      "Compose defense layers: rate, size, timeout, and cost limits.",
    ],
    explanationAr: [
      "حرية العميل في تشكيل الاستعلام هي قوة `GraphQL` وسطح هجومها: علاقة دائرية — دورة ومدرّس ودوراته ومدرّسها — تتداخل عشرات المستويات، وقائمة مئة دورة بدروسها المئة وتعليقاتها تصنع مليون عقدة من طلب واحد صغير النص. الخادم الذي ينفذ كل ما يطلب بلا حدود يمنح مهاجمًا واحدًا استنزاف قاعدة بيانات وذاكرة بطلبات قليلة. الدفاع يبدأ قبل التنفيذ: تحليل الاستعلام وحساب عمقه وتعقيده ورفض ما يتجاوز حدودًا معلنة برسالة واضحة.",
      "حد العمق (`Depth Limit`) يمنع التداخل العميق، لكنه وحده لا يكفي: استعلام ضحل بقوائم ضخمة متفرعة مكلف بلا عمق. تحليل التعقيد (`Complexity Analysis`) يعطي كل حقل كلفة، ويضرب كلفة القائمة في حجمها المطلوب، ويجمع الكل في درجة تقارن بميزانية. حقول مكلفة بطبيعتها — بحث نصي، توليد تقرير — كلفتها أعلى في الحساب. الحدود تقاس من استعلامات عملائك الشرعيين الحقيقية بهامش، لا تخمن تخمينًا يخنق منتجك أو يفتح بابًا.",
      "لعملاء معروفين تملكهم — تطبيقك وويبك — الاستعلامات المحفوظة (`Persisted Queries`) أقوى: العميل يرسل هاش استعلام مسجل مسبقًا، والخادم ينفذ المسجل فقط ويرفض نصًا حرًا، فيغلق باب استعلامات مخترعة أصلًا ويختصر حجم الطلب. والاستبطان (`Introspection`) الذي يتيح للأدوات قراءة مخططك يعطّل غالبًا في إنتاج واجهات خاصة حتى لا يرسم مهاجم خريطة حقولك، مع بقائه في تطوير لفائدة الأدوات؛ واجهة عامة موثقة قد تبقيه قرارًا واعيًا. حولها طبقات: تحديد معدل لكل هوية، وحد حجم طلب، ومهلة تنفيذ، وحد حجم رد، وسجلات رفض ترصد الاستكشاف.",
    ],
    explanationEn: [
      "Client freedom to shape queries is GraphQL's power and attack surface: a circular relation—course, instructor, their courses, their instructor—nesting dozens of levels, and a list of a hundred courses with their hundred lessons and comments making a million nodes from one small-text request. A server executing everything asked without limits grants one attacker database and memory exhaustion with few requests. Defense starts before execution: analyze the query, compute depth and complexity, reject what exceeds declared limits with a clear message.",
      "A depth limit prevents deep nesting, but alone it does not suffice: a shallow query with huge branching lists is costly without depth. Complexity analysis assigns each field a cost, multiplies list cost by requested size, and sums into a score compared to a budget. Naturally expensive fields—text search, report generation—cost more in the calculation. Limits are measured from your real legitimate clients' queries with headroom, not guessed to strangle your product or leave a door open.",
      "For known clients you own—your app and web—persisted queries are strongest: the client sends a hash of a pre-registered query, the server executes only registered ones and rejects free text, closing the door to invented queries entirely and shrinking request size. Introspection, letting tools read your schema, is usually disabled in private-API production so attackers cannot map your fields, while staying in development for tooling; a documented public API may keep it as a conscious decision. Around them, layers: per-identity rate limiting, request-size limit, execution timeout, response-size limit, and rejection logs watching probing.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "استعلام دائري متداخل يبدو بريئًا وهو نموذج استنزاف. عدّ مستوياته بنفسك قبل قراءة المخرجات.",
            "(1) `course` مستوى أول: دورة واحدة بمعرّفها. (2) `instructor` مستوى ثانٍ: مدرّس الدورة. (3) `courses` مستوى ثالث: كل دورات المدرّس قائمة متفرعة. (4) `instructor` رابعًا ثم `courses` خامسًا: الدائرة تتسع كل لفة. (5) `instructor { name }` سادسًا: ورقة أخيرة بعد عمل ضخم محتمل.",
          ],
          en: [
            "A circular nested query looking innocent while modeling exhaustion. Count its levels yourself before reading the output.",
            "(1) `course` level one: one course by slug. (2) `instructor` level two: the course's instructor. (3) `courses` level three: all instructor's courses, a branching list. (4) `instructor` fourth then `courses` fifth: the circle widens each loop. (5) `instructor { name }` sixth: a final leaf after potentially huge work.",
          ],
        },
        code: {
          language: "graphql",
          snippet:
            'query TooDeep {\n  course(slug: "graphql") {\n    instructor {\n      courses {\n        instructor {\n          courses {\n            instructor { name }\n          }\n        }\n      }\n    }\n  }\n}',
          explanation: {
            ar: "عمق وتفرع معًا يصنعان كلفة لا يراها حجم نص الطلب الصغير.",
            en: "Depth and branching together make cost invisible in the small request text.",
          },
          expectedOutput:
            "# عمق هذا الاستعلام 6 مستويات تداخل\n# حد عمق 5 مثلًا يرفضه قبل أي تنفيذ",
        },
      },
      {
        title: {
          ar: "تحليل تعقيد بقوائم وحقول مكلفة",
          en: "Complexity analysis with lists and expensive fields",
        },
        paragraphs: {
          ar: [
            "درجة التعقيد تجمع كلفة الحقول مضروبة في أحجام قوائمها: مئة دورة في مئة درس في عشرة تعليقات مئة ألف عقدة ولو كان العمق أربعة فقط. أعطِ حقل بحث نصي كلفة عشرة وحقلًا عاديًا واحدًا، وقارن المجموع بميزانية مقاسة من استعلامات شرعية. الرفض قبل التنفيذ برسالة تذكر تجاوز حد الكلفة دون كشف تفاصيل حسابك الداخلية بدقة يستغلها مهاجم للمعايرة.",
            "حدود لكل هوية أيضًا: مستخدم مجاني ميزانية كلفة ومعدل أقل من مشرف أو شريك، لأن الكلفة مورد يوزع بعدل ويحمى من إساءة حساب واحد. وسجل درجات استعلامات مقبولة لتعاير الحدود ببيانات لا انطباعات.",
          ],
          en: [
            "Complexity score sums field costs multiplied by list sizes: a hundred courses times a hundred lessons times ten comments is a hundred thousand nodes even at depth four. Give text-search fields cost ten and ordinary fields one, compare the sum to a budget measured from legitimate queries. Reject before execution with a message noting cost-limit excess without revealing internal calculation details an attacker could calibrate against.",
            "Per-identity limits too: a free user gets lower cost budget and rate than an admin or partner, because cost is a resource distributed fairly and protected from one account's abuse. Log accepted query scores to calibrate limits by data, not impressions.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "function complexity(courses, lessonsPerCourse, commentsPerLesson) {\n  return courses * lessonsPerCourse * commentsPerLesson;\n}\nconst BUDGET = 5000;\nfor (const [c, l, m] of [[20, 20, 5], [100, 100, 10]]) {\n  const score = complexity(c, l, m);\n  console.log(score, score <= BUDGET ? 'accepted' : 'rejected');\n}",
          explanation: {
            ar: "تفرع القوائم يضرب الكلفة ضربًا لا جمعًا.",
            en: "List branching multiplies cost, not adds it.",
          },
          expectedOutput: "2000 accepted\n100000 rejected",
        },
      },
      {
        title: {
          ar: "استعلامات محفوظة واستبطان إنتاجي",
          en: "Persisted queries and production introspection",
        },
        paragraphs: {
          ar: [
            "عميلك المعروف يسجل استعلاماته عند البناء بهاش، ويرسل الهاش والمتغيرات فقط؛ خادمك ينفذ المسجل ويرفض غيره في بيئة صارمة، فلا استعلام مخترع يصل محللاتك أصلًا. هذا أقوى من حدود كلفة وحدها لعملاء تملكهم، وغير مناسب لواجهة عامة لعملاء مجهولين يحتاجون حرية استعلام، فهناك حدود ومراقبة. اختر بحسب من عملاؤك، وهو سؤال الدرس الأول يعود أمنيًا.",
            "تعطيل الاستبطان إنتاجيًا يخفي خريطة المخطط عن مستكشف، لكنه لا يغني عن تفويض حقلي وحدود كلفة؛ مهاجم يعرف حقلًا من وثائق أو تسريب يستعمله إن لم تحمه. أبقه في تطوير لأدوات فريقك، وعطّله في إنتاج خاص، وقرر بوعي في عام موثق. الأمان طبقات، وإخفاء الخريطة طبقة لا جدار وحيد.",
          ],
          en: [
            "Your known client registers its queries at build time by hash, sending only hash and variables; your server executes registered ones and rejects others in strict mode, so no invented query reaches your resolvers at all. This is stronger than cost limits alone for clients you own, and unsuitable for a public API of unknown clients needing query freedom—there, limits and monitoring. Choose by who your clients are, lesson one's question returning as security.",
            "Disabling introspection in production hides the schema map from probers, but never replaces field authorization and cost limits; an attacker knowing a field from docs or leakage uses it if unprotected. Keep it in development for your team's tools, disable it in private production, decide consciously for documented public APIs. Security is layers; hiding the map is one layer, not the only wall.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "// طلب استعلام محفوظ: هاش ومتغيرات بلا نص حر\nconst payload = {\n  extensions: {\n    persistedQuery: { version: 1, sha256Hash: 'abc123...' },\n  },\n  variables: { slug: 'graphql' },\n};\nconsole.log(JSON.stringify(payload));\nconsole.log('server executes only registered hash');",
          explanation: {
            ar: "هاش مسجل ومتغيرات فقط؛ لا نص استعلام حر يصل الخادم.",
            en: "Registered hash and variables only; no free query text reaches the server.",
          },
          expectedOutput:
            '{"extensions":{"persistedQuery":{"version":1,"sha256Hash":"abc123..."}},"variables":{"slug":"graphql"}} \nserver executes only registered hash',
        },
      },
      {
        title: {
          ar: "جدول قرار: طبقات دفاع الاستعلام",
          en: "Decision table: query defense layers",
        },
        paragraphs: {
          ar: ["كل طبقة تسد بابًا مختلفًا؛ لا طبقة وحدها تكفي."],
          en: ["Each layer closes a different door; no single layer suffices."],
        },
        table: {
          title: {
            ar: "جدول قرار: طبقات دفاع الاستعلام",
            en: "Decision table: query defense layers",
          },
          headers: {
            ar: ["التهديد", "الطبقة", "تعمل متى", "احذر"],
            en: ["Threat", "Layer", "When it acts", "Watch out"],
          },
          rows: [
            {
              cellsAr: [
                "تداخل دائري عميق",
                "حد عمق",
                "قبل التنفيذ تحليلًا",
                "ضحل متفرع يمر بلا تعقيد",
              ],
              cellsEn: [
                "Deep circular nesting",
                "Depth limit",
                "Before execution, by analysis",
                "Shallow branching passes without complexity",
              ],
            },
            {
              cellsAr: [
                "قوائم ضخمة متفرعة",
                "تحليل تعقيد وميزانية",
                "قبل التنفيذ حسابًا",
                "حدود مخمنة تخنق شرعيين",
              ],
              cellsEn: [
                "Huge branching lists",
                "Complexity analysis and budget",
                "Before execution, by scoring",
                "Guessed limits strangle legitimate users",
              ],
            },
            {
              cellsAr: [
                "استعلامات مخترعة من عميل معروف",
                "استعلامات محفوظة بهاش",
                "عند قبول الطلب",
                "لا يناسب واجهة عامة مجهولة",
              ],
              cellsEn: [
                "Invented queries from known client",
                "Persisted queries by hash",
                "At request acceptance",
                "Unsuitable for unknown public APIs",
              ],
            },
            {
              cellsAr: [
                "رسم خريطة المخطط",
                "تعطيل استبطان إنتاجيًا",
                "عند استعلام مخطط",
                "لا يغني عن تفويض وحدود",
              ],
              cellsEn: [
                "Schema mapping",
                "Disable introspection in production",
                "On schema queries",
                "Never replaces authorization and limits",
              ],
            },
            {
              cellsAr: [
                "إغراق طلبات كثيرة",
                "تحديد معدل وحجم ومهلة",
                "عند البوابة والتنفيذ",
                "حد لكل هوية لا عنوان فقط",
              ],
              cellsEn: [
                "Request flooding",
                "Rate, size, and timeout limits",
                "At gateway and execution",
                "Per-identity limit, not address only",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "حد عمق وحده حماية كاملة",
          en: "Depth limit alone as full protection",
        },
        body: {
          ar: "استعلام ضحل بمئة في مئة في عشرة يمر عمقًا ويستنزف تعقيدًا. عمق وتعقيد معًا دائمًا.",
          en: "A shallow hundred-by-hundred-by-ten query passes depth and exhausts by complexity. Depth and complexity together, always.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "استبطان إنتاجي لواجهة خاصة",
          en: "Production introspection for a private API",
        },
        body: {
          ar: "خريطة مخطط كاملة هدية لمستكشف يبحث عن حقول حساسة. عطّله إنتاجيًا وأبقه تطويرًا.",
          en: "A complete schema map is a gift to probers hunting sensitive fields. Disable in production, keep in development.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "حدود مخمنة بلا قياس شرعي",
          en: "Guessed limits without legitimate measurement",
        },
        body: {
          ar: "حد أضيق من استعلام شاشة حقيقية يكسر منتجك، وأوسع بكثير يفتح بابًا. قس استعلامات عملائك وضع هامشًا.",
          en: "A limit narrower than a real screen query breaks your product; far wider opens a door. Measure client queries and add headroom.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "احسب تعقيد استعلام متفرع",
          en: "Compute branching query complexity",
        },
        prompt: {
          ar: "استعلام يطلب 50 دورة لكل منها 30 درسًا لكل درس 10 تعليقات. احسب عقد التعليقات وحدها وقارن بميزانية 5000 وقرر قبولًا أو رفضًا مع علاج ترقيم.",
          en: "A query requests 50 courses each with 30 lessons each with 10 comments. Compute comment nodes alone, compare to a 5000 budget, decide accept or reject with a pagination treatment.",
        },
        requirements: {
          ar: [
            "حساب ضرب متفرع صحيح.",
            "قرار قبول أو رفض بميزانية معلنة.",
            "علاج بترقيم مستويات القوائم.",
          ],
          en: [
            "Correct branching multiplication.",
            "Accept/reject decision by declared budget.",
            "Treatment paginating list levels.",
          ],
        },
        hint: {
          ar: "التفرع يضرب: 50 × 30 × 10.",
          en: "Branching multiplies: 50 × 30 × 10.",
        },
        solution: {
          language: "javascript",
          code: "const comments = 50 * 30 * 10;\nconsole.log('comment nodes:', comments);\nconsole.log(comments <= 5000 ? 'accepted' : 'rejected: paginate each level');",
          explanation: {
            ar: "خمسة عشر ألف عقدة تعليقات تتجاوز الميزانية؛ ترقيم كل مستوى علاج.",
            en: "Fifteen thousand comment nodes exceed budget; paginate each level.",
          },
        },
      },
      {
        title: {
          ar: "اختر دفاع عميلين مختلفين",
          en: "Choose defenses for two different clients",
        },
        prompt: {
          ar: "تطبيق جوال تملكه وواجهة عامة لمطورين مجهولين على الخادم نفسه. اختر دفاع استعلامات لكل وبرر، مع موقف الاستبطان لكل.",
          en: "Your own mobile app and a public API for unknown developers on the same server. Choose query defenses for each with justification, including introspection stance per client.",
        },
        requirements: {
          ar: [
            "استعلامات محفوظة للعميل المملوك.",
            "حدود عمق وتعقيد ومعدل للعام.",
            "موقف استبطان مبرر لكل سياق.",
          ],
          en: [
            "Persisted queries for the owned client.",
            "Depth, complexity, and rate limits for public.",
            "Justified introspection stance per context.",
          ],
        },
        hint: {
          ar: "من تملك عميله تسجل استعلاماته؛ من لا تملكه تحد كلفته وتراقبه.",
          en: "Owned clients register queries; unowned get cost limits and monitoring.",
        },
        solution: {
          language: "javascript",
          code: "// تطبيق مملوك: استعلامات محفوظة بهاش فقط، استبطان معطل إنتاجيًا.\n// واجهة عامة: عمق وتعقيد ومعدل لكل هوية، استبطان قرار موثق\n// بحسب علنية الوثائق، وتفويض حقلي في الحالتين.\nconsole.log('owned: persisted; public: limits');",
          explanation: {
            ar: "دفاع بحسب ملكية العميل لا مقاس واحد لكل السياقات.",
            en: "Defense by client ownership, not one size for all contexts.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حرية تشكيل الاستعلام سطح استنزاف بعمق وتفرع وحقول مكلفة.",
      "حد عمق وتحليل تعقيد بميزانية معًا قبل التنفيذ.",
      "استعلامات محفوظة بهاش أقوى دفاع لعملاء تملكهم.",
      "استبطان معطل في إنتاج خاص ومبقى تطويرًا لأدوات الفريق.",
      "معدل وحجم ومهلة وحد رد طبقات حول حدود الكلفة.",
    ],
    takeawaysEn: [
      "Query-shaping freedom is an exhaustion surface by depth, branching, and expensive fields.",
      "Depth limit and complexity analysis with budget together before execution.",
      "Persisted queries by hash are the strongest defense for owned clients.",
      "Introspection disabled in private production, kept in development for team tools.",
      "Rate, size, timeout, and response limits layer around cost limits.",
    ],
    glossary: [
      {
        term: "Depth Limit",
        definition: {
          ar: "حد أقصى لمستويات تداخل الاستعلام يرفض ما فوقه قبل التنفيذ.",
          en: "Maximum query nesting levels; above it rejects before execution.",
        },
      },
      {
        term: "Complexity Analysis",
        definition: {
          ar: "حساب كلفة حقول وقوائم متفرعة ومقارنتها بميزانية.",
          en: "Scoring field and branching-list costs against a budget.",
        },
      },
      {
        term: "Persisted Query",
        definition: {
          ar: "استعلام مسجل بهاش ينفذ الخادم المسجل فقط لعملاء معروفين.",
          en: "Hash-registered query; server executes only registered ones for known clients.",
        },
      },
      {
        term: "Introspection",
        definition: {
          ar: "استعلام المخطط نفسه لقراءة أنواعه وحقوله بالأدوات.",
          en: "Querying the schema itself to read its types and fields with tools.",
        },
      },
      {
        term: "Rate Limiting",
        definition: {
          ar: "حد طلبات أو كلفة لكل هوية في زمن محدد.",
          en: "Limiting requests or cost per identity per time window.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "// security-demo.js — عمق وتعقيد قبل التنفيذ\nfunction depth(node) {\n  if (!node.children?.length) return 1;\n  return 1 + Math.max(...node.children.map(depth));\n}\nconst query = { children: [{ children: [{ children: [{ children: [] }] }] }] };\nconsole.log('depth:', depth(query));\nconst complexity = 50 * 30 * 10;\nconsole.log('complexity:', complexity, complexity > 5000 ? 'rejected' : 'accepted');",
    quiz: [
      {
        questionAr:
          "استعلام ضحل العمق بقوائم 100×100×10. لماذا حد العمق وحده لا يحمي؟",
        questionEn:
          "A shallow-depth query with 100×100×10 lists. Why does depth limit alone not protect?",
        optionsAr: [
          "العمق يحسب الحقول لا العقد",
          "التفرع يضرب العقد لمليون بلا عمق؛ يلزم تحليل تعقيد بميزانية",
          "القوائم لا تنفذ أبدًا",
          "المخطط يرفض القوائم",
        ],
        optionsEn: [
          "Depth counts fields not nodes",
          "Branching multiplies nodes to a million without depth; complexity analysis with budget is required",
          "Lists never execute",
          "Schema rejects lists",
        ],
        answer: 1,
        explanationAr: "الكلفة تفرع مضروب لا عمق فقط.",
        explanationEn: "Cost is multiplied branching, not depth only.",
      },
      {
        questionAr: "تطبيق جوال تملكه بعميل معروف. أقوى دفاع استعلامات؟",
        questionEn:
          "Your own mobile app with a known client. Strongest query defense?",
        optionsAr: [
          "استبطان مفتوح",
          "حد عمق فقط",
          "استعلامات محفوظة بهاش ينفذ المسجل فقط",
          "رسائل خطأ طويلة",
        ],
        optionsEn: [
          "Open introspection",
          "Depth limit only",
          "Persisted queries by hash executing only registered ones",
          "Long error messages",
        ],
        answer: 2,
        explanationAr: "لا استعلام مخترع يصل المحللات أصلًا.",
        explanationEn: "No invented query reaches resolvers at all.",
      },
      {
        questionAr:
          "تعطيل الاستبطان إنتاجيًا لواجهة خاصة. ماذا يغني عنه وماذا لا يغني؟",
        questionEn:
          "Disabling introspection in private production. What does it replace and not replace?",
        optionsAr: [
          "يغني عن كل أمان",
          "يغني عن التفويض",
          "يلغي حدود الكلفة",
          "يخفي خريطة المخطط ولا يغني عن تفويض حقلي وحدود كلفة",
        ],
        optionsEn: [
          "Replaces all security",
          "Replaces authorization",
          "Removes cost limits",
          "Hides schema map, never replaces field authorization and cost limits",
        ],
        answer: 3,
        explanationAr: "إخفاء الخريطة طبقة لا جدار وحيد.",
        explanationEn: "Hiding the map is a layer, not the only wall.",
      },
      {
        questionAr: "كيف تعاير حد تعقيد سليمًا؟",
        questionEn: "How do you calibrate a sound complexity limit?",
        optionsAr: [
          "تخمين رقم مستدير",
          "قياس استعلامات عملاء شرعيين حقيقية ووضع هامش فوقها",
          "أصغر رقم ممكن دائمًا",
          "بلا حد ومراقبة فقط",
        ],
        optionsEn: [
          "Guess a round number",
          "Measure real legitimate client queries and add headroom above them",
          "Smallest possible number always",
          "No limit, monitoring only",
        ],
        answer: 1,
        explanationAr: "حدود مقاسة من شرعي بهامش لا تخنق ولا تفتح.",
        explanationEn:
          "Limits measured from legitimate traffic with headroom neither strangle nor open.",
      },
    ],
  },
  {
    slug: "caching-http-client-cache",
    titleAr: "التخزين المؤقت وحدوده (`Caching`): `HTTP` وعميل وطبقة بيانات",
    titleEn: "Caching and its limits: HTTP, client, and data layers",
    summaryAr:
      "تخزين `GraphQL` المؤقت أصعب من `REST` لأن نقطة واحدة وطلبات `POST` بأشكال متغيرة. ستتعلم متى تعمل استعلامات `GET` القابلة لتخزين `HTTP`، وتخزين عميل معياري (`Normalized Cache`) في `Apollo` و`urql`، وتخزين طبقة بيانات ومحلل، وحدود كل طبقة وإبطالها، ولماذا بيانات خاصة لا تخزن مشتركة أبدًا.",
    summaryEn:
      "GraphQL caching is harder than REST because of one endpoint and POST requests with varying shapes. You will learn when GET queries enable HTTP caching, normalized client cache in Apollo and urql, data- and resolver-layer caching, each layer's limits and invalidation, and why private data never goes in shared caches.",
    duration: "105 دقيقة",
    source: "https://graphql.org/learn/caching/",
    prerequisitesAr: [
      "إتمام دروس الاستعلامات والأمان والحدود.",
      "معرفة تخزين `HTTP` المؤقت بمدخل من كورس `REST`.",
    ],
    prerequisitesEn: [
      "Queries, security, and limits lessons.",
      "Introductory HTTP caching from the REST course.",
    ],
    objectivesAr: [
      "شرح لماذا تخزين `GraphQL` أصعب من `REST` بنيويًا.",
      "استعمال استعلامات `GET` لبيانات عامة قابلة لتخزين `HTTP`.",
      "شرح تخزين عميل معياري بهوية كيان وتحديثه بعد طفرة.",
      "اختيار طبقة تخزين بحسب عمومية البيانات وتغيرها.",
      "تصميم إبطال تخزين لا يعرض بيانات خاصة أو قديمة خطرة.",
    ],
    objectivesEn: [
      "Explain why GraphQL caching is structurally harder than REST.",
      "Use GET queries for public data cacheable by HTTP.",
      "Explain normalized client cache by entity identity and update after mutation.",
      "Choose a cache layer by data publicness and change rate.",
      "Design cache invalidation never showing private or dangerously stale data.",
    ],
    explanationAr: [
      "في `REST` مسار `GET /courses/graphql` مفتاح تخزين طبيعي تفهمه المتصفحات والوسطاء وشبكات التوصيل. في `GraphQL` نقطة واحدة وطلبات `POST` غالبًا بأجسام استعلام متغيرة، فلا مفتاح موحد يفهمه وسيط. الحل الجزئي: استعلامات قراءة عامة عبر `GET` بمعاملات مرمزة أو هاش استعلام محفوظ، فيصبح الرابط مفتاحًا قابلًا لتخزين `HTTP` بترويسات `Cache-Control` و`ETag` كما تعلمت في `REST`. بيانات خاصة بمستخدم لا تدخل تخزينًا مشتركًا أبدًا، وترويساتها `private` أو `no-store` بحسب حساسيتها.",
      "تخزين العميل المعياري (`Normalized Cache`) في `Apollo Client` و`urql` يفكك الردود إلى كيانات بهويتها — دورة بمعرّفها ومدرّس بمعرّفه — فيخزن كل كيان مرة ويشاركه بين شاشات تطلبه بحقول مختلفة، ويحدّث الواجهات عند وصول بيانات أحدث للكيان نفسه. شرطه معرّفات ثابتة في الردود (`id` في كل كيان) وسياسات دمج للقوائم والترقيم. بعد طفرة، رد يحمل الكيان المعدّل بمعرّفه يحدّث ذاكرة العميل تلقائيًا غالبًا، وقوائم تحتاج إضافة أو حذفًا صريحًا في سياسة تحديث.",
      "طبقة بيانات الخادم تخزن نتائج مكلفة — عدّادات، توصيات، قوائم عامة بطيئة التغير — بمفاتيح ومهل وإبطال عند كتابة مرتبطة. حدود كل طبقة: تخزين قديم يعرض سعرًا أو حالة تغيرت، وإبطال منسي بعد طفرة، وتسريب خاص في مشترك. قاعدة قرار: عام بطيء التغير خزّنه قريبًا من العميل و`HTTP`، خاص أو سريع التغير قلّل تخزينه وشدّد إبطاله، ومكلف الحساب خزّنه خادميًا بمهلة قصيرة مقاسة. التخزين قرار صحّة بيانات قبل كونه قرار سرعة.",
    ],
    explanationEn: [
      "In REST, `GET /courses/graphql` is a natural cache key browsers, intermediaries, and CDNs understand. In GraphQL, one endpoint and mostly POST requests with varying query bodies leave no unified key an intermediary understands. Partial solution: public read queries over GET with encoded parameters or persisted-query hash, making the URL an HTTP-cacheable key with `Cache-Control` and `ETag` headers as you learned in REST. User-private data never enters shared caches; its headers are `private` or `no-store` by sensitivity.",
      "Normalized client cache in Apollo Client and urql decomposes responses into entities by identity—course by id, instructor by id—storing each once and sharing across screens requesting it with different fields, updating UIs when fresher data for the same entity arrives. Its precondition is stable ids in responses (`id` on every entity) and merge policies for lists and pagination. After a mutation, a response carrying the changed entity by id usually updates client memory automatically; lists need explicit addition or removal in an update policy.",
      "Server data-layer caching stores expensive results—counters, recommendations, slow-changing public lists—with keys, TTLs, and invalidation on related writes. Every layer's limits: stale cache showing changed price or status, forgotten invalidation after mutation, private leakage into shared stores. Decision rule: public slow-changing data caches near client and HTTP; private or fast-changing data caches less with stricter invalidation; expensive computation caches server-side with short measured TTL. Caching is a data-correctness decision before a speed decision.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "رابط `GET` بهاش استعلام محفوظ يصبح مفتاح تخزين `HTTP` لبيانات عامة. لاحظ غياب نص استعلام حر في الرابط.",
            "(1) تعليق يوضح أن القراءة عامة، فهي وحدها مرشحة لتخزين مشترك. (2) `const url = '/graphql?extensions='` بداية رابط نقطة النهاية بمعاملات استعلام. (3) `encodeURIComponent(JSON.stringify(...))` ترميز هاش الاستعلام المحفوظ بأمان في الرابط. (4) `'&variables='` إضافة متغيرات الطلب مرمزة بجانب الهاش. (5) `console.log(url)` رابط كامل مفتاح تخزين تفهمه طبقات `HTTP`.",
          ],
          en: [
            "A GET URL with persisted-query hash becomes an HTTP cache key for public data. Notice no free query text in the URL.",
            "(1) Comment clarifies the read is public; only such reads candidate for shared caching. (2) `const url = '/graphql?extensions='` starts the endpoint URL with query parameters. (3) `encodeURIComponent(JSON.stringify(...))` safely encodes the persisted-query hash into the URL. (4) `'&variables='` adds encoded request variables beside the hash. (5) `console.log(url)` is a complete URL cache key HTTP layers understand.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "// طلب قراءة عامة عبر GET بهاش استعلام محفوظ\nconst url = '/graphql?extensions=' +\n  encodeURIComponent(JSON.stringify({\n    persistedQuery: { version: 1, sha256Hash: 'abc123' },\n  })) +\n  '&variables=' + encodeURIComponent(JSON.stringify({ slug: 'graphql' }));\nconsole.log(url);",
          explanation: {
            ar: "هاش محفوظ في رابط `GET` يعيد لـ`GraphQL` مفتاح تخزين `HTTP` طبيعيًا.",
            en: "Persisted hash in a GET URL restores a natural HTTP cache key to GraphQL.",
          },
          expectedOutput:
            "/graphql?extensions=%7B%22persistedQuery%22%3A%7B%22version%22%3A1%2C%22sha256Hash%22%3A%22abc123%22%7D%7D&variables=%7B%22slug%22%3A%22graphql%22%7D",
        },
      },
      {
        title: {
          ar: "تخزين عميل معياري بهوية كيان",
          en: "Normalized client cache by entity identity",
        },
        paragraphs: {
          ar: [
            "عميل يطلب دورة في قائمة بعنوانها، ثم في صفحة تفاصيل بوصفها، يخزن معياريًا كيان دورة واحدًا بمعرّفه تندمج حقوله، فتحديث عنوانها بطفرة يظهر في الشاشتين معًا. بلا معرّفات ثابتة في الردود يعجز العميل عن معرفة أن الكيانين واحد، فيكرر ويتباعد. لهذا اطلب `id` في كل كيان وشظية مكون، وعرّف سياسات دمج قوائم ترقيم تصل صفحاتها بلا تكرار عناصر.",
            "بعد طفرة حذف عنصر من قائمة، ذاكرة العميل تحتاج إزالة صريحة أو إعادة جلب قائمة، وإلا بقي شبح عنصر محذوف. سياسات تحديث بعد طفرات قائمة جزء من تصميم عميل ناضج، وستراها في درس عميل `React` التالي عمليًا.",
          ],
          en: [
            "A client requesting a course in a list by title, then on a detail page by description, normalized-caches one course entity by id merging its fields, so a title mutation shows on both screens together. Without stable ids in responses the client cannot know two entities are one, duplicating and diverging. Hence request `id` on every entity and component fragment, and define list merge policies connecting pagination pages without item duplication.",
            "After a mutation deleting a list item, client memory needs explicit removal or list refetch, else a deleted item's ghost remains. Post-mutation list update policies are part of mature client design, seen practically in the next React client lesson.",
          ],
        },
        code: {
          language: "graphql",
          snippet:
            "fragment CourseCard on Course {\n  id\n  title\n  level\n}\n\nquery CourseList {\n  courses(first: 20) {\n    edges { node { ...CourseCard } }\n  }\n}",
          explanation: {
            ar: "معرّف ثابت في الشظية يمكّن ذاكرة عميل معيارية موحدة.",
            en: "Stable id in the fragment enables unified normalized client memory.",
          },
          expectedOutput:
            "# id في كل كيان شرط تخزين معياري\n# يشارك الكيان بين الشاشات ويحدّثها معًا",
        },
      },
      {
        title: {
          ar: "إبطال ومهل وبيانات خاصة",
          en: "Invalidation, TTLs, and private data",
        },
        paragraphs: {
          ar: [
            "كل تخزين وعد قدم مقبول: مهلة (`TTL`) بحسب سرعة تغير البيانات وحساسية قدمها. قائمة دورات عامة دقائق، وسعر أو مقاعد متبقية ثوانٍ أو بلا تخزين مشترك، وتقدم طالب خاص بلا تخزين مشترك أبدًا وترويسة `private`. إبطال عند كتابة مرتبطة — نشر دورة يبطل قائمة عامة — أدق من مهلة وحدها حين الكتابات معروفة. صمّم مفتاح تخزين يحمل أبعاد التغير: لغة ومستوى وصلاحية رؤية، وإلا خدمت نسخة عربية لعميل إنجليزي أو عامة لخاص.",
            "قس أثر التخزين: نسبة إصابة (`Hit Ratio`) وزمن استجابة وشكاوى قدم. تخزين بلا قياس قد يضيف تعقيدًا وقدمًا بلا سرعة، وحذفه حينها قرار هندسي سليم.",
          ],
          en: [
            "Every cache is an accepted-staleness promise: a TTL by data change speed and staleness sensitivity. Public course lists minutes; price or remaining seats seconds or no shared cache; private learner progress never shared-cached with `private` header. Invalidation on related writes—publishing a course invalidates the public list—is more precise than TTL alone when writes are known. Design cache keys carrying variation dimensions: language, level, visibility permission, else you serve an Arabic copy to an English client or public to private.",
            "Measure cache effect: hit ratio, response time, staleness complaints. Unmeasured caching may add complexity and staleness without speed; removing it then is sound engineering.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "const policies = [\n  ['public course list', 'shared HTTP cache, TTL 300s'],\n  ['remaining seats', 'no shared cache, seconds at most'],\n  ['my progress', 'private, no shared cache ever'],\n  ['recommendations', 'server cache, TTL 60s, invalidate on enroll'],\n];\nfor (const [data, policy] of policies) console.log(data, '->', policy);",
          explanation: {
            ar: "سياسة تخزين بحسب عمومية البيانات وسرعة تغيرها وحساسية قدمها.",
            en: "Cache policy by data publicness, change speed, and staleness sensitivity.",
          },
          expectedOutput:
            "public course list -> shared HTTP cache, TTL 300s\nremaining seats -> no shared cache, seconds at most\nmy progress -> private, no shared cache ever\nrecommendations -> server cache, TTL 60s, invalidate on enroll",
        },
      },
      {
        title: {
          ar: "جدول قرار: طبقة تخزين بحسب البيانات",
          en: "Decision table: cache layer by data",
        },
        paragraphs: {
          ar: ["عمومية البيانات وتغيرها وحساسية قدمها تختار الطبقة والمهلة."],
          en: [
            "Data publicness, change rate, and staleness sensitivity choose layer and TTL.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: طبقة تخزين بحسب البيانات",
            en: "Decision table: cache layer by data",
          },
          headers: {
            ar: ["البيانات", "الطبقة", "المهلة والإبطال", "احذر"],
            en: ["Data", "Layer", "TTL and invalidation", "Watch out"],
          },
          rows: [
            {
              cellsAr: [
                "قائمة دورات عامة",
                "`HTTP` عبر `GET` محفوظ",
                "دقائق وإبطال عند نشر",
                "مفتاح بلا لغة يخلط نسخًا",
              ],
              cellsEn: [
                "Public course list",
                "HTTP via persisted GET",
                "Minutes, invalidate on publish",
                "Key without language mixes copies",
              ],
            },
            {
              cellsAr: [
                "كيان في شاشات عميل",
                "ذاكرة عميل معيارية",
                "تحديث بطفرة تحمل معرّفه",
                "بلا `id` تكرار وتباعد",
              ],
              cellsEn: [
                "Entity across client screens",
                "Normalized client cache",
                "Update by mutation carrying its id",
                "Without `id`, duplication and divergence",
              ],
            },
            {
              cellsAr: [
                "توصيات مكلفة",
                "تخزين خادم بيانات",
                "مهلة قصيرة وإبطال عند تسجيل",
                "قدم يوصي بما اشتراه",
              ],
              cellsEn: [
                "Expensive recommendations",
                "Server data cache",
                "Short TTL, invalidate on enroll",
                "Staleness recommending what was bought",
              ],
            },
            {
              cellsAr: [
                "تقدم طالب خاص",
                "بلا مشترك أبدًا",
                "`private` أو `no-store`",
                "تسريب خاص في مشترك كارثة",
              ],
              cellsEn: [
                "Private learner progress",
                "Never shared",
                "`private` or `no-store`",
                "Private leakage into shared is disaster",
              ],
            },
            {
              cellsAr: [
                "مقاعد متبقية سريعة",
                "بلا مشترك أو ثوانٍ",
                "تحقق عند الحجز نفسه",
                "قدم يبيع مقعدًا نفد",
              ],
              cellsEn: [
                "Fast remaining seats",
                "No shared or seconds",
                "Verify at booking itself",
                "Staleness sells an exhausted seat",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "بيانات خاصة في تخزين مشترك",
          en: "Private data in shared cache",
        },
        body: {
          ar: "رد تقدم طالب مخزن في وسيط مشترك قد يصل طالبًا آخر. خاص بترويسة `private` أو `no-store` وبلا مفاتيح مشتركة أبدًا.",
          en: "A learner-progress response in a shared intermediary may reach another learner. Private with `private` or `no-store` headers, never shared keys.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "كيانات بلا معرّفات في الردود",
          en: "Entities without ids in responses",
        },
        body: {
          ar: "ذاكرة عميل معيارية تعجز عن توحيد كيان بلا `id` فيتكرر ويتباعد بين شاشات. معرّف ثابت في كل كيان وشظية.",
          en: "Normalized client cache cannot unify an entity without `id`; it duplicates and diverges across screens. Stable id on every entity and fragment.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "تخزين بلا إبطال عند كتابة",
          en: "Caching without write invalidation",
        },
        body: {
          ar: "قائمة عامة لا تبطل عند نشر دورة تعرض عالمًا قديمًا حتى مهلتها. إبطال مرتبط بالكتابة حيث تعرفها.",
          en: "A public list not invalidated on course publish shows an old world until TTL. Write-linked invalidation where writes are known.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "سياسات تخزين أربع بيانات",
          en: "Cache policies for four data kinds",
        },
        prompt: {
          ar: "ضع سياسة تخزين لقائمة دورات عامة، وبريد مدرّس، ومقاعد متبقية، وتوصيات مكلفة: طبقة ومهلة وإبطال وترويسة حيث تلزم.",
          en: "Set cache policies for public course list, instructor email, remaining seats, and expensive recommendations: layer, TTL, invalidation, and header where needed.",
        },
        requirements: {
          ar: [
            "أربع سياسات متمايزة مبررة.",
            "خاص بلا مشترك صراحة.",
            "إبطال مرتبط بكتابة لواحدة على الأقل.",
          ],
          en: [
            "Four distinct justified policies.",
            "Private explicitly never shared.",
            "Write-linked invalidation for at least one.",
          ],
        },
        hint: {
          ar: "اسأل: عام أم خاص؟ سريع أم بطيء؟ قدمه مؤذٍ أم محتمل؟",
          en: "Ask: public or private? Fast or slow? Staleness harmful or tolerable?",
        },
        solution: {
          language: "javascript",
          code: "const policies = {\n  publicCourses: 'shared HTTP GET cache, TTL 300s, invalidate on publish',\n  instructorEmail: 'private, no-store, never shared',\n  remainingSeats: 'no shared cache; verify at booking',\n  recommendations: 'server cache TTL 60s, invalidate on enroll',\n};\nconsole.log(policies);",
          explanation: {
            ar: "سياسات بحسب عمومية وتغير وحساسية قدم لكل بيانات.",
            en: "Policies by publicness, change, and staleness sensitivity per data.",
          },
        },
      },
      {
        title: {
          ar: "أصلح ذاكرة عميل متباعدة",
          en: "Fix a diverging client cache",
        },
        prompt: {
          ar: "شاشتا قائمة وتفاصيل تعرضان عنوان دورة مختلفًا بعد طفرة تعديل، والشظيتان بلا `id`. شخّص وأصلح شظية ورد طفرة.",
          en: "List and detail screens show different course titles after an edit mutation; both fragments lack `id`. Diagnose and fix fragment and mutation response.",
        },
        requirements: {
          ar: [
            "تشخيص غياب هوية كيان معيارية.",
            "شظية بمعرّف ثابت.",
            "رد طفرة يحمل الكيان المعدّل بمعرّفه.",
          ],
          en: [
            "Diagnose missing normalized entity identity.",
            "Fragment with stable id.",
            "Mutation response carrying changed entity by id.",
          ],
        },
        hint: {
          ar: "بلا هوية لا يعرف العميل أن الكيانين واحد.",
          en: "Without identity the client cannot know two entities are one.",
        },
        solution: {
          language: "graphql",
          code: "fragment CourseCard on Course {\n  id\n  title\n  level\n}\n\nmutation RenameCourse($input: RenameCourseInput!) {\n  renameCourse(input: $input) {\n    course { ...CourseCard }\n    userErrors { code message }\n  }\n}",
          explanation: {
            ar: "هوية ثابتة توحد الكيان ورد طفرة يحدّث كل الشاشات معًا.",
            en: "Stable identity unifies the entity; mutation response updates all screens together.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نقطة واحدة و`POST` متغير الشكل يجعلان تخزين `GraphQL` أصعب من `REST`.",
      "قراءة عامة عبر `GET` بهاش محفوظ مفتاح تخزين `HTTP` طبيعي.",
      "ذاكرة عميل معيارية توحد كيانًا بمعرّفه بين شاشات وطفرات.",
      "خاص لا يدخل مشتركًا أبدًا، وسريع التغير مهلته قصيرة أو معدومة.",
      "التخزين قرار صحّة بيانات وإبطال قبل كونه قرار سرعة.",
    ],
    takeawaysEn: [
      "One endpoint and varying-shape POST make GraphQL caching harder than REST.",
      "Public reads via GET with persisted hash are a natural HTTP cache key.",
      "Normalized client cache unifies an entity by id across screens and mutations.",
      "Private never enters shared caches; fast-changing data gets short or no TTL.",
      "Caching is a data-correctness and invalidation decision before speed.",
    ],
    glossary: [
      {
        term: "Normalized Cache",
        definition: {
          ar: "ذاكرة عميل تفكك الردود كيانات بهوية موحدة بين الشاشات.",
          en: "Client cache decomposing responses into identity-unified entities across screens.",
        },
      },
      {
        term: "Cache Key",
        definition: {
          ar: "مفتاح يميز نسخة مخزنة بأبعاد تغيرها كاللغة والصلاحية.",
          en: "Key distinguishing a cached copy by variation dimensions like language and permission.",
        },
      },
      {
        term: "TTL",
        definition: {
          ar: "مهلة حياة نسخة مخزنة قبل إعادة تحقق أو حذف.",
          en: "Lifetime of a cached copy before revalidation or removal.",
        },
      },
      {
        term: "Invalidation",
        definition: {
          ar: "إبطال نسخة مخزنة عند كتابة مرتبطة قبل مهلتها.",
          en: "Invalidating a cached copy on related write before its TTL.",
        },
      },
      {
        term: "Private Cache",
        definition: {
          ar: "تخزين لعميل واحد فقط لا يشاركه وسيط بين مستخدمين.",
          en: "Cache for one client only, never shared by intermediaries between users.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "// caching-demo.js — ذاكرة معيارية مصغرة\nconst cache = new Map();\nfunction store(course) { cache.set('Course:' + course.id, { ...cache.get('Course:' + course.id), ...course }); }\nstore({ id: '1', title: 'GraphQL' });\nstore({ id: '1', level: 'INTERMEDIATE' });\nstore({ id: '1', title: 'Building GraphQL APIs' });\nconsole.log(cache.get('Course:1'));\nconsole.log('one entity, merged fields, updated everywhere');",
    quiz: [
      {
        questionAr: "لماذا تخزين `GraphQL` المؤقت أصعب من `REST`؟",
        questionEn: "Why is GraphQL caching harder than REST?",
        optionsAr: [
          "لأن الردود أكبر دائمًا",
          "نقطة واحدة وطلبات `POST` متغيرة الشكل بلا مفتاح موحد يفهمه وسيط",
          "لأن المخطط يمنع الترويسات",
          "لأن العملاء لا يخزنون",
        ],
        optionsEn: [
          "Responses always larger",
          "One endpoint and varying-shape POST requests without a unified key intermediaries understand",
          "Schema forbids headers",
          "Clients never cache",
        ],
        answer: 1,
        explanationAr: "غياب مفتاح مسار طبيعي هو العائق البنيوي.",
        explanationEn: "Missing natural path key is the structural obstacle.",
      },
      {
        questionAr: "تقدم طالب خاص في رد استعلام. سياسة تخزين سليمة؟",
        questionEn:
          "Private learner progress in a query response. Sound cache policy?",
        optionsAr: [
          "تخزين مشترك بمهلة طويلة",
          "شبكة توصيل عامة",
          "بلا مشترك أبدًا وترويسة `private` أو `no-store`",
          "مفتاح بلا هوية",
        ],
        optionsEn: [
          "Shared cache, long TTL",
          "Public CDN",
          "Never shared, `private` or `no-store` header",
          "Key without identity",
        ],
        answer: 2,
        explanationAr: "خاص في مشترك تسريب لمستخدم آخر.",
        explanationEn: "Private in shared leaks to another user.",
      },
      {
        questionAr:
          "شاشتان تعرضان عنوان دورة متباعدًا بعد طفرة والشظايا بلا `id`. التشخيص؟",
        questionEn:
          "Two screens show diverging course titles after a mutation; fragments lack `id`. Diagnosis?",
        optionsAr: [
          "حد عمق ضيق",
          "استبطان مفتوح",
          "ترقيم خاطئ",
          "ذاكرة معيارية بلا هوية كيان توحد النسخ",
        ],
        optionsEn: [
          "Narrow depth limit",
          "Open introspection",
          "Wrong pagination",
          "Normalized cache without entity identity unifying copies",
        ],
        answer: 3,
        explanationAr: "بلا معرّف ثابت يتكرر الكيان ويتباعد.",
        explanationEn: "Without stable id the entity duplicates and diverges.",
      },
      {
        questionAr: "قائمة دورات عامة بطيئة التغير. طبقة تخزين أنسب؟",
        questionEn: "Slow-changing public course list. Best cache layer?",
        optionsAr: [
          "`HTTP` مشترك عبر `GET` بهاش محفوظ ومهلة دقائق وإبطال عند نشر",
          "بلا تخزين أبدًا",
          "ذاكرة خاصة لكل زائر فقط",
          "تخزين بلا مهلة ولا إبطال",
        ],
        optionsEn: [
          "Shared HTTP via persisted-hash GET, minutes TTL, invalidate on publish",
          "Never cache",
          "Private memory per visitor only",
          "Cache without TTL or invalidation",
        ],
        answer: 0,
        explanationAr: "عام بطيء يستفيد تخزينًا مشتركًا قريبًا من العميل.",
        explanationEn:
          "Public slow data benefits from shared caching near clients.",
      },
    ],
  },
];
