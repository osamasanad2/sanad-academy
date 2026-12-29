import type { CourseLesson } from "@/data/course-types";

export const powerBiUnit4Part1Lessons: CourseLesson[] = [
  {
    slug: "row-level-security-static",
    titleAr:
      "أمن مستوى الصف الثابت (Static Row-Level Security): كل منطقة ترى بياناتها فقط",
    titleEn: "Static row-level security: each region sees only its data",
    summaryAr:
      "إنشاء أدوار RLS بفلاتر DAX على أبعاد، واختبار View as Role، وربط أدوار بمستخدمين/مجموعات في Service، وحدود: RLS لا يحمي ملف ‎.pbix‎ ولا يغني صلاحيات workspace، بمثال North ‏210 وSouth ‏90.",
    summaryEn:
      "Creating RLS roles with DAX filters on dimensions, testing View as Role, mapping roles to users/groups in the Service, and limits: RLS does not protect a .pbix file nor replace workspace permissions, with North 210 and South 90 example.",
    duration: "85 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/power-bi/enterprise/service-admin-rls",
    objectivesAr: [
      "إنشاء دور RLS ثابت بفلتر منطقة صحيح.",
      "اختبار دور بـView as Role قبل النشر.",
      "ربط أدوار بمستخدمين ومجموعات أمنية في Service.",
      "شرح حدود RLS مع ‎.pbix‎ وصلاحيات workspace وتصدير.",
      "تجنب فلاتر RLS على حقائق بلا بعد وعلاقات غامضة.",
    ],
    objectivesEn: [
      "Create a static RLS role with a correct region filter.",
      "Test a role with View as Role before publishing.",
      "Map roles to users and security groups in the Service.",
      "Explain RLS limits with .pbix, workspace permissions, and export.",
      "Avoid RLS filters on facts without dimensions and ambiguous relationships.",
    ],
    explanationAr: [
      'أمن مستوى الصف (Row-Level Security - RLS) يفلتر صفوف نموذج بحسب دور مستخدم: دور North يرى طلبات عملاء North فقط فيعطي إيراد 210، ودور South يعطي 90، ومدير بلا دور مقيد أو بدور All يرى 300. يُعرّف الدور في Desktop بـModeling ← Manage Roles وفلتر DAX على جدول بعد: Customer[Region]="North"، ويسري عبر العلاقات للحقائق.',
      "في Service بعد النشر تربط كل دور بأعضاء (أفراد أو مجموعات أمنية Microsoft Entra) من إعدادات Dataset ← Security. مجموعات أمنية أفضل من أفراد لصيانة انضمام/مغادرة. مستخدم في دورين يرى اتحاد صفوفهما غالبًا؛ صمم بوعي واختبر حسابات حقيقية محدودة.",
      "حدود صريحة: RLS يحمي عرض نموذج منشور، لا ملف ‎.pbix‎ يملكه مستخدم فيفتحه ويرى كل شيء؛ لا ترسل ملفًا حساسًا ظنًا أن RLS يحميه. أعضاء Workspace بدور Admin/Member قد يتجاوزون RLS بحسب صلاحياتهم؛ امنح المستهلكين Viewer وRLS معًا. تصدير بيانات يخضع لإعدادات حوكمة منفصلة.",
    ],
    explanationEn: [
      'Row-level security (RLS) filters model rows by user role: North role sees only North customers\' orders giving revenue 210, South role 90, and an unrestricted manager or All role sees 300. Roles are defined in Desktop via Modeling → Manage Roles with a DAX filter on a dimension table: Customer[Region]="North", flowing through relationships to facts.',
      "In the Service after publishing, map each role to members (individuals or Microsoft Entra security groups) from dataset Security settings. Security groups beat individuals for joiner/leaver maintenance. A user in two roles generally sees the union of rows; design deliberately and test with real limited accounts.",
      "Explicit limits: RLS protects a published model view, not a .pbix file a user owns and opens seeing everything; never send a sensitive file thinking RLS protects it. Workspace Admin/Member roles may bypass RLS by their permissions; give consumers Viewer plus RLS together. Data export is governed by separate settings.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — دور North واختباره",
          en: "Start here: easy example first—North role and testing it",
        },
        paragraphs: {
          ar: [
            'Modeling ← Manage Roles ← Create: اسم North وفلتر على Customer: ‏[Region] = "North". أنشئ South بالمثل. ثم Modeling ← View as Roles واختر North: بطاقة إيراد 210 ورسم منطقة عمود واحد North وعملاء Sara وLina فقط. View as South: ‏90 وOmar فقط. إلغاء العرض يعيد 300.',
            "اختبر مقياسًا ثابتًا North Revenue داخل دور South: CALCULATE بفلتر North قد يعيد فراغًا لأن RLS يقيّد الصفوف قبل DAX؛ أمن لا يتجاوزه مقياس ذكي. هذا مطمئن ومقصود.",
          ],
          en: [
            'Modeling → Manage Roles → Create: name North, filter on Customer: [Region] = "North". Create South similarly. Then Modeling → View as Roles choose North: revenue card 210, region chart one North bar, customers Sara and Lina only. View as South: 90 and Omar only. Clearing view returns 300.',
            "Test a fixed North Revenue measure inside South role: CALCULATE with North filter returns blank because RLS restricts rows before DAX; clever measures do not bypass security. Reassuring and intended.",
          ],
        },
        code: {
          language: "dax",
          snippet:
            '// Role: North  ->  Customer[Region] = "North"  -> Revenue 210\n// Role: South  ->  Customer[Region] = "South"  -> Revenue 90\n// No role / All -> Revenue 300',
          explanation: {
            ar: "دورا منطقة ثابتان بقيم تحقق.",
            en: "Two static region roles with check values.",
          },
          expectedOutput: "North 210, South 90, All 300",
        },
      },
      {
        title: {
          ar: "نشر وربط أعضاء وصلاحيات workspace",
          en: "Publishing, member mapping, and workspace permissions",
        },
        paragraphs: {
          ar: [
            "انشر إلى Workspace، ثم Dataset ← Security وأضف مجموعة «Sales-North» لدور North و«Sales-South» لدور South. امنح المستهلكين Viewer على Workspace أو عبر App، لا Member/Admin إلا لمن يحرر فعلًا. اختبر بحساب مستهلك حقيقي لا بحسابك المسؤول الذي يرى كل شيء فيخفي خللًا.",
            "وثّق مصفوفة أدوار: دور وفلتر ومجموعة ومالك ومراجعة دورية. مغادرة موظف من مجموعة يجب أن تلغي وصوله تلقائيًا بإدارة هوية لا بذاكرة محلل.",
          ],
          en: [
            "Publish to a workspace, then Dataset → Security and add 'Sales-North' group to North role and 'Sales-South' to South role. Give consumers Viewer on the workspace or via an App, not Member/Admin except actual editors. Test with a real consumer account, not your admin account that sees everything and hides flaws.",
            "Document a role matrix: role, filter, group, owner, periodic review. An employee leaving a group must lose access automatically via identity management, not an analyst's memory.",
          ],
        },
        table: {
          title: {
            ar: "قرار: حماية بيانات بحسب جمهور",
            en: "Decision: protecting data by audience",
          },
          headers: {
            ar: ["الجمهور", "الحماية", "تحذير"],
            en: ["Audience", "Protection", "Warning"],
          },
          rows: [
            {
              cellsAr: [
                "مستهلك منطقة منشور",
                "Viewer + RLS دور منطقة",
                "اختبر بحساب مستهلك",
              ],
              cellsEn: [
                "Published region consumer",
                "Viewer + region RLS role",
                "Test with consumer account",
              ],
            },
            {
              cellsAr: [
                "محرر نموذج",
                "Member/Admin مقيد العدد",
                "قد يتجاوز RLS",
              ],
              cellsEn: [
                "Model editor",
                "Limited Member/Admin count",
                "May bypass RLS",
              ],
            },
            {
              cellsAr: [
                "ملف ‎.pbix‎ مرسل بريدًا",
                "لا RLS يحميه",
                "لا ترسل حساسًا",
              ],
              cellsEn: [
                "Emailed .pbix file",
                "RLS does not protect it",
                "Do not send sensitive files",
              ],
            },
            {
              cellsAr: [
                "تصدير بيانات",
                "إعدادات حوكمة تصدير",
                "راجع سياسة مؤسسة",
              ],
              cellsEn: [
                "Data export",
                "Export governance settings",
                "Check organization policy",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "فلاتر RLS على أبعاد وعلاقات نظيفة",
          en: "RLS filters on dimensions with clean relationships",
        },
        paragraphs: {
          ar: [
            "فلتر RLS على بعد (Customer) يسري لحقائق بعلاقة Single نظيفة. فلاتر معقدة على حقائق وBoth وكثير-لكثير قد تسرب أو تخفي صفوفًا بغير قصد. أبقِ نجمة نظيفة واختبر كل دور بأرقام قبول معروفة قبل نشر.",
            "دور بلا أعضاء في Service يعني لا أحد يراه بذلك الدور؛ ودور All صريح لمديرين بفلتر TRUE() أو بلا فلتر موثق أفضل من غياب دور غامض.",
          ],
          en: [
            "An RLS filter on a dimension (Customer) flows to facts via a clean Single relationship. Complex filters on facts, Both direction, and many-to-many may leak or hide rows unintentionally. Keep a clean star and test each role with known acceptance numbers before publishing.",
            "A role with no Service members means nobody sees via that role; an explicit All role for managers with TRUE() or documented no-filter is better than ambiguous absence.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: RLS لا يحمي ملفًا تملكه",
            en: "Security: RLS does not protect a file you own",
          },
          body: {
            ar: "من يملك ‎.pbix‎ يفتح نموذجه كاملًا؛ الحماية نشر مؤسسي بصلاحيات وأدوار، لا إرسال ملفات حساسة.",
            en: "Whoever owns a .pbix opens its full model; protection is organizational publishing with permissions and roles, not sending sensitive files.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: إرسال ‎.pbix‎ ظنًا أن RLS يحميه",
          en: "Mistake: sending .pbix thinking RLS protects it",
        },
        body: {
          ar: "مالك ملف يرى كل شيء؛ انشر بخدمة وصلاحيات.",
          en: "File owner sees everything; publish via service and permissions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختبار بحساب مسؤول فقط",
          en: "Mistake: testing only with admin account",
        },
        body: {
          ar: "مسؤول يتجاوز فيخفي خلل مستهلك؛ حساب محدود حقيقي.",
          en: "Admin bypass hides consumer flaws; use a real limited account.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مستهلكون Member في Workspace",
          en: "Mistake: consumers as workspace Members",
        },
        body: {
          ar: "صلاحية تحرير تتجاوز/تعدل؛ Viewer للمستهلك.",
          en: "Edit permission bypasses/changes; Viewer for consumers.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: دور South تحقق",
          en: "Exercise: South role verification",
        },
        prompt: {
          ar: "قيم View as South: إيراد وعملاء ومنتج وحصة من كلي ظاهر؟",
          en: "View as South values: revenue, customers, product, share of visible total?",
        },
        requirements: {
          ar: ["Omar وMouse فقط."],
          en: ["Omar and Mouse only."],
        },
        hint: {
          ar: "90 وحصة ظاهر 100% داخل دوره.",
          en: "90 and 100% of visible within role.",
        },
        solution: {
          language: "text",
          code: "South role: Revenue 90 | Customer Omar only | Product Mouse only\nShare within role view = 100% (RLS restricts rows before measures)",
          explanation: {
            ar: "RLS يقيد صفوفًا قبل أي مقياس.",
            en: "RLS restricts rows before any measure.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مصفوفة أدوار",
          en: "Exercise: role matrix",
        },
        prompt: {
          ar: "اكتب مصفوفة North/South/All: فلتر ومجموعة وقيمة قبول.",
          en: "Write North/South/All matrix: filter, group, acceptance value.",
        },
        requirements: {
          ar: ["ثلاثة أدوار."],
          en: ["Three roles."],
        },
        hint: {
          ar: "210 و90 و300.",
          en: "210, 90, 300.",
        },
        solution: {
          language: "text",
          code: 'North | Customer[Region]="North" | Sales-North group | 210\nSouth | Customer[Region]="South" | Sales-South group | 90\nAll | TRUE() documented | Managers group | 300',
          explanation: {
            ar: "أدوار موثقة قابلة مراجعة دورية.",
            en: "Documented roles ready for periodic review.",
          },
        },
      },
    ],
    takeawaysAr: [
      "RLS يفلتر صفوف نموذج منشور بحسب دور.",
      "North ‏210 وSouth ‏90 وAll ‏300 أرقام اختبار.",
      "مجموعات أمنية وViewer للمستهلكين.",
      "RLS لا يحمي ‎.pbix‎ مملوكًا لمستخدم.",
      "اختبر بحساب مستهلك محدود حقيقي.",
    ],
    takeawaysEn: [
      "RLS filters published model rows by role.",
      "North 210, South 90, All 300 are test numbers.",
      "Security groups and Viewer for consumers.",
      "RLS does not protect a user-owned .pbix.",
      "Test with a real limited consumer account.",
    ],
    glossary: [
      {
        term: "Row-Level Security",
        definition: {
          ar: "أمن صفوف يفلتر نموذجًا بحسب دور.",
          en: "Row security filtering a model by role.",
        },
      },
      {
        term: "Role",
        definition: {
          ar: "دور بفلتر DAX وأعضاء خدمة.",
          en: "Role with DAX filter and service members.",
        },
      },
      {
        term: "View as Role",
        definition: {
          ar: "معاينة نموذج كما يراه دور.",
          en: "Previewing model as a role sees it.",
        },
      },
      {
        term: "Security group",
        definition: {
          ar: "مجموعة هوية تمنح وصولًا جماعيًا.",
          en: "Identity group granting collective access.",
        },
      },
      {
        term: "Workspace Viewer",
        definition: {
          ar: "صلاحية عرض بلا تحرير نموذج.",
          en: "View permission without model editing.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '-- Sanad Academy — Power BI demo: static RLS\n-- Role North: Customer[Region]="North" -> 210\n-- Role South: Customer[Region]="South" -> 90',
    quiz: [
      {
        questionAr: "دور South يرى إيرادًا؟",
        questionEn: "South role sees revenue?",
        optionsAr: ["210", "90", "300", "160"],
        optionsEn: ["210", "90", "300", "160"],
        answer: 1,
        explanationAr: "طلبا Omar ‏60+30=90.",
        explanationEn: "Omar's orders 60+30=90.",
      },
      {
        questionAr: "إرسال ‎.pbix‎ حساس لزميل مع RLS داخله؟",
        questionEn: "Sending sensitive .pbix to colleague with RLS inside?",
        optionsAr: [
          "آمن تمامًا",
          "يحذف بيانات تلقائيًا",
          "غير آمن؛ مالك ملف يرى الكل",
          "يحتاج Mac",
        ],
        optionsEn: [
          "Fully safe",
          "Auto-deletes data",
          "Unsafe; file owner sees all",
          "Needs Mac",
        ],
        answer: 2,
        explanationAr: "RLS يحمي منشورًا لا ملفًا مملوكًا.",
        explanationEn: "RLS protects published, not owned file.",
      },
      {
        questionAr: "صلاحية مستهلك Workspace المناسبة مع RLS؟",
        questionEn: "Appropriate consumer workspace permission with RLS?",
        optionsAr: ["Admin", "Member للجميع", "بلا حساب", "Viewer"],
        optionsEn: ["Admin", "Member for everyone", "No account", "Viewer"],
        answer: 3,
        explanationAr: "عرض بلا تحرير أو تجاوز.",
        explanationEn: "View without editing or bypass.",
      },
      {
        questionAr: "مقياس North ثابت داخل دور South يعيد؟",
        questionEn: "Fixed North measure inside South role returns?",
        optionsAr: [
          "فراغًا؛ RLS قبل DAX",
          "210 متجاوزًا أمنًا",
          "300",
          "90 شمالًا",
        ],
        optionsEn: [
          "Blank; RLS before DAX",
          "210 bypassing security",
          "300",
          "90 as North",
        ],
        answer: 0,
        explanationAr: "صفوف North غير مرئية أصلًا لدور South.",
        explanationEn: "North rows are invisible to South role.",
      },
    ],
  },
  {
    slug: "row-level-security-dynamic-userprincipalname",
    titleAr:
      "أمن ديناميكي بـUSERPRINCIPALNAME (Dynamic RLS): دور واحد لكل المستخدمين",
    titleEn: "Dynamic RLS with USERPRINCIPALNAME: one role for all users",
    summaryAr:
      "جدول صلاحيات يربط بريد مستخدم بمنطقة/عميل، ودور واحد بفلتر ديناميكي بـUSERPRINCIPALNAME وLOOKUPVALUE أو علاقة أمن، وتوسع لعشرات مناطق بلا عشرات أدوار، واختبار مستخدمين وحدود أداء وصيانة.",
    summaryEn:
      "A permissions table mapping user email to region/customer, one role with dynamic filter via USERPRINCIPALNAME and LOOKUPVALUE or a security relationship, scaling to dozens of regions without dozens of roles, user testing, and performance/maintenance limits.",
    duration: "90 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/power-bi/enterprise/service-admin-rls",
    objectivesAr: [
      "بناء جدول صلاحيات مستخدم-منطقة موثوق المصدر.",
      "كتابة فلتر RLS ديناميكي بـUSERPRINCIPALNAME.",
      "مقارنة أدوار ثابتة كثيرة بدور ديناميكي واحد.",
      "اختبار مستخدمين متعددين ومدير شامل.",
      "صيانة صلاحيات بانضمام/مغادرة ومراجعة دورية.",
    ],
    objectivesEn: [
      "Build a user-region permissions table from a trusted source.",
      "Write dynamic RLS filter with USERPRINCIPALNAME.",
      "Compare many static roles with one dynamic role.",
      "Test multiple users and an all-seeing manager.",
      "Maintain permissions with joiners/leavers and periodic review.",
    ],
    explanationAr: [
      "RLS ثابت بدور لكل منطقة ينهار صيانة عند 50 منطقة. ديناميكي: جدول UserAccess فيه UserEmail وRegion (صف لكل سماح)، ودور واحد فلتره يقارن USERPRINCIPALNAME() ببريد مسجل فيرى المستخدم مناطق سماحه فقط. USERPRINCIPALNAME يعيد هوية دخول مستخدم الخدمة (UPN غالبًا كبريد عمل).",
      "نمطان: فلتر DAX بـLOOKUPVALUE أو IN على جدول صلاحيات، أو علاقة أمن بين UserAccess وأبعاد بفلتر مستخدم. نمط علاقة أنظف أداءً غالبًا إن صمم بحذر واتجاه فلترة مقصود، وفلتر DAX أوضح تعليميًا. اختبر أداءً على حجم حقيقي؛ فلتر أمن معقد على حقائق ضخمة يبطئ كل استعلام.",
      "مصدر جدول صلاحيات يجب أن يكون موثوقًا ومحكومًا (نظام HR/هوية أو جدول يديره مالك أمن) لا Excel يحرره محلل بلا مراجعة. بريد خاطئ يعني إما لا بيانات أو بيانات غيره؛ اختبار ومراجعة دورية وتدقيق تغييرات إلزامي.",
    ],
    explanationEn: [
      "Static RLS with a role per region collapses in maintenance at 50 regions. Dynamic: a UserAccess table with UserEmail and Region (row per allowance), and one role whose filter compares USERPRINCIPALNAME() to registered email so users see only allowed regions. USERPRINCIPALNAME returns the service user's login identity (usually UPN like work email).",
      "Two patterns: DAX filter with LOOKUPVALUE or IN over permissions table, or a security relationship between UserAccess and dimensions with a user filter. Relationship pattern is often cleaner performance-wise if designed carefully with intended filter direction; DAX filter is clearer educationally. Test performance at real scale; complex security filters on huge facts slow every query.",
      "Permissions table source must be trusted and governed (HR/identity system or security-owner-managed table), not an Excel edited by an analyst without review. Wrong email means either no data or someone else's; testing, periodic review, and change audit are mandatory.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — جدول صلاحيات ودور واحد",
          en: "Start here: easy example first—permissions table and one role",
        },
        paragraphs: {
          ar: [
            'UserAccess صفوف: north.manager@company.example | North، وsouth.manager@company.example | South، وdirector@company.example | North وصف ثانٍ South (سماحان). دور DynamicRegion فلتره على Customer: ‏[Region] IN SELECTCOLUMNS(FILTER(UserAccess, UserAccess[UserEmail]=USERPRINCIPALNAME()), "Region", UserAccess[Region]) بصيغة مبسطة تعليمية. مدير شمال يرى 210 وجنوب 90 ومدير شامل بصفين يرى 300.',
            "في Desktop اختبر View as Role مع Other user وأدخل بريدًا تجريبيًا مطابقًا لصف صلاحيات؛ بلا تطابق ترى فراغًا وهو سلوك آمن افتراضيًا (deny by default).",
          ],
          en: [
            "UserAccess rows: north.manager@company.example | North; south.manager@company.example | South; director@company.example | North plus a second South row (two allowances). DynamicRegion role filter on Customer uses IN over FILTER(UserAccess, UserAccess[UserEmail]=USERPRINCIPALNAME()) in simplified educational form. North manager sees 210, South 90, director with two rows sees 300.",
            "In Desktop test View as Role with Other user entering a test email matching a permission row; no match sees blank, which is safe deny-by-default behavior.",
          ],
        },
        code: {
          language: "dax",
          snippet:
            '// UserAccess: UserEmail | Region (one row per allowance)\n// Role DynamicRegion filter on Customer:\n[Region] IN\n    SELECTCOLUMNS (\n        FILTER ( UserAccess, UserAccess[UserEmail] = USERPRINCIPALNAME () ),\n        "Region", UserAccess[Region]\n    )\n// north.manager -> 210 | south.manager -> 90 | director (2 rows) -> 300',
          explanation: {
            ar: "دور ديناميكي واحد بجدول صلاحيات وهوية مستخدم.",
            en: "One dynamic role with permissions table and user identity.",
          },
          expectedOutput: "210 / 90 / 300 by user",
        },
      },
      {
        title: {
          ar: "ثابت أم ديناميكي ومتى كل منهما",
          en: "Static or dynamic and when each",
        },
        paragraphs: {
          ar: [
            "منطقتان ثابتتان نادرتا التغير: أدوار ثابتة أبسط. عشرات مناطق/عملاء وتغير موظفين متكرر: ديناميكي بجدول صلاحيات محكوم. مدير شامل بصفوف كل المناطق أو دور All منفصل موثق؛ لا تمنح شاملًا ضمنيًا بلا صف.",
            "صلاحية على عميل محدد (مندوب يرى عملاءه) بنفس نمط بجدول UserCustomer؛ حبة صلاحية تطابق حبة مسؤولية عمل.",
          ],
          en: [
            "Two stable rarely-changing regions: static roles are simpler. Dozens of regions/customers with frequent staff changes: dynamic with governed permissions table. All-seeing manager via rows for all regions or a separate documented All role; never grant implicit all without a row.",
            "Permission on specific customers (rep sees own customers) uses same pattern with UserCustomer table; permission grain matches business responsibility grain.",
          ],
        },
        table: {
          title: {
            ar: "قرار: RLS ثابت أم ديناميكي؟",
            en: "Decision: static or dynamic RLS?",
          },
          headers: {
            ar: ["السيناريو", "الاختيار", "سبب"],
            en: ["Scenario", "Choice", "Reason"],
          },
          rows: [
            {
              cellsAr: ["منطقتان ثابتتان", "أدوار ثابتة", "بساطة ووضوح"],
              cellsEn: [
                "Two stable regions",
                "Static roles",
                "Simplicity and clarity",
              ],
            },
            {
              cellsAr: [
                "50 منطقة وتغير موظفين",
                "ديناميكي بجدول صلاحيات",
                "دور واحد صيانة مركزية",
              ],
              cellsEn: [
                "50 regions, staff changes",
                "Dynamic permissions table",
                "One role, central maintenance",
              ],
            },
            {
              cellsAr: [
                "مندوب وعملاؤه فقط",
                "ديناميكي UserCustomer",
                "حبة مسؤولية",
              ],
              cellsEn: [
                "Rep and own customers only",
                "Dynamic UserCustomer",
                "Responsibility grain",
              ],
            },
            {
              cellsAr: ["مدير شامل", "صفوف كل أو دور All موثق", "لا شامل ضمني"],
              cellsEn: [
                "All-seeing manager",
                "All rows or documented All role",
                "No implicit all",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "صيانة وتدقيق وأداء",
          en: "Maintenance, audit, and performance",
        },
        paragraphs: {
          ar: [
            "انضمام موظف يضيف صف صلاحية، ومغادرته تحذفه أو تعطله بمصدر هوية؛ مراجعة ربع سنوية لمالك أمن تؤكد كل صف. سجل تغييرات صلاحيات من/متى/لماذا. اختبر أداء فلتر أمن على حجم إنتاج؛ علاقة أمن مصممة قد تتفوق على FILTER معقد.",
            "إخفاء جدول UserAccess من عرض تقرير حتى لا يراه مستهلكون، لكن إخفاء ليس أمنًا؛ RLS وصلاحيات workspace هما الحماية.",
          ],
          en: [
            "Joiner adds a permission row; leaver removes/disables it via identity source; quarterly security-owner review confirms every row. Log permission changes who/when/why. Test security-filter performance at production scale; a designed security relationship may beat complex FILTER.",
            "Hide UserAccess table from report view so consumers do not see it, but hiding is not security; RLS and workspace permissions are the protection.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: جدول صلاحيات مصدر ثقة",
            en: "Security: permissions table is a trust source",
          },
          body: {
            ar: "من يحرر UserAccess يمنح وصول بيانات؛ حوكمة تحرير وتدقيق ومراجعة كصلاحية أمن لا كجدول عادي.",
            en: "Whoever edits UserAccess grants data access; govern editing, audit, and review as a security permission, not an ordinary table.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: جدول صلاحيات Excel بلا حوكمة",
          en: "Mistake: ungoverned Excel permissions table",
        },
        body: {
          ar: "تحريره منح وصول؛ مالك أمن وتدقيق ومراجعة.",
          en: "Editing it grants access; security owner, audit, review.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بريد/UPN غير مطابق لهوية دخول",
          en: "Mistake: email/UPN not matching login identity",
        },
        body: {
          ar: "مستخدم يرى فراغًا؛ طابق USERPRINCIPALNAME فعليًا واختبر.",
          en: "User sees blank; match actual USERPRINCIPALNAME and test.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شامل ضمني بلا صف صلاحية",
          en: "Mistake: implicit all without permission row",
        },
        body: {
          ar: "وصول غير موثق؛ صفوف كل أو دور All صريح.",
          en: "Undocumented access; all rows or explicit All role.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صلاحيات مدير إقليمي",
          en: "Exercise: regional manager permissions",
        },
        prompt: {
          ar: "مدير يرى North فقط ومدير عام يرى الاثنتين. صفوف UserAccess وقيمهما؟",
          en: "Manager sees North only; general manager sees both. UserAccess rows and values?",
        },
        requirements: {
          ar: ["صف وصفان."],
          en: ["One row and two rows."],
        },
        hint: {
          ar: "210 و300.",
          en: "210 and 300.",
        },
        solution: {
          language: "text",
          code: "regional@company.example | North -> 210\ngeneral@company.example | North ; general@company.example | South -> 300",
          explanation: {
            ar: "سماح لكل صف وقيمة قبول لكل مستخدم.",
            en: "Allowance per row and acceptance value per user.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مستخدم بلا صف",
          en: "Exercise: user with no row",
        },
        prompt: {
          ar: "مستخدم خدمة بلا صف UserAccess يفتح تقريرًا ديناميكيًا. ماذا يرى ولماذا آمن؟",
          en: "Service user with no UserAccess row opens dynamic report. What do they see and why is it safe?",
        },
        requirements: {
          ar: ["فراغ deny by default."],
          en: ["Blank, deny by default."],
        },
        hint: {
          ar: "لا مناطق مسموحة.",
          en: "No allowed regions.",
        },
        solution: {
          language: "text",
          code: "Sees blank/no rows: no allowance row matches USERPRINCIPALNAME\nSafe deny-by-default; grant explicitly if intended",
          explanation: {
            ar: "غياب سماح يعني غياب وصول.",
            en: "No allowance means no access.",
          },
        },
      },
    ],
    takeawaysAr: [
      "دور ديناميكي واحد يتسع لمناطق كثيرة.",
      "USERPRINCIPALNAME هوية دخول تطابق جدول صلاحيات.",
      "شمال 210 وجنوب 90 وشامل بصفين 300.",
      "جدول صلاحيات مصدر ثقة محكوم ومدقق.",
      "بلا صف سماح فراغ آمن افتراضيًا.",
    ],
    takeawaysEn: [
      "One dynamic role scales to many regions.",
      "USERPRINCIPALNAME login identity matches permissions table.",
      "North 210, South 90, all with two rows 300.",
      "Permissions table is a governed, audited trust source.",
      "No allowance row means safe blank by default.",
    ],
    glossary: [
      {
        term: "USERPRINCIPALNAME",
        definition: {
          ar: "دالة هوية دخول مستخدم الخدمة.",
          en: "Service user login identity function.",
        },
      },
      {
        term: "Dynamic RLS",
        definition: {
          ar: "أمن صفوف بجدول صلاحيات وهوية.",
          en: "Row security via permissions table and identity.",
        },
      },
      {
        term: "Permissions table",
        definition: {
          ar: "جدول سماح مستخدم-نطاق.",
          en: "User-to-scope allowance table.",
        },
      },
      {
        term: "Deny by default",
        definition: {
          ar: "رفض وصول بلا سماح صريح.",
          en: "Denying access without explicit allowance.",
        },
      },
      {
        term: "UPN",
        definition: {
          ar: "اسم مستخدم رئيسي لهوية عمل.",
          en: "User principal name for work identity.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Power BI demo: dynamic RLS\n-- UserAccess(UserEmail, Region) + USERPRINCIPALNAME()\n-- north.manager -> 210 | south.manager -> 90 | director -> 300",
    quiz: [
      {
        questionAr: "50 منطقة وتغير موظفين متكرر. نمط RLS؟",
        questionEn: "50 regions and frequent staff changes. RLS pattern?",
        optionsAr: [
          "50 دورًا ثابتًا يدويًا",
          "بلا RLS",
          "ديناميكي بجدول صلاحيات ودور واحد",
          "ملف لكل منطقة",
        ],
        optionsEn: [
          "50 manual static roles",
          "No RLS",
          "Dynamic permissions table, one role",
          "File per region",
        ],
        answer: 2,
        explanationAr: "دور واحد وصيانة مركزية تتسع.",
        explanationEn: "One role and central maintenance scale.",
      },
      {
        questionAr: "مدير شامل بصفَّي North وSouth يرى؟",
        questionEn: "All manager with North and South rows sees?",
        optionsAr: ["210 فقط", "90 فقط", "فراغ", "300"],
        optionsEn: ["210 only", "90 only", "Blank", "300"],
        answer: 3,
        explanationAr: "اتحاد سماحين 210+90=300.",
        explanationEn: "Union of allowances 210+90=300.",
      },
      {
        questionAr: "مستخدم بلا صف صلاحية يرى؟",
        questionEn: "User with no permission row sees?",
        optionsAr: [
          "فراغًا آمنًا افتراضيًا",
          "كل شيء",
          "North فقط",
          "خطأ ترخيص حتمًا",
        ],
        optionsEn: [
          "Safe blank by default",
          "Everything",
          "North only",
          "Certainly a license error",
        ],
        answer: 0,
        explanationAr: "لا سماح يعني لا وصول.",
        explanationEn: "No allowance means no access.",
      },
      {
        questionAr: "من يحرر UserAccess عمليًا؟",
        questionEn: "Whoever edits UserAccess practically does what?",
        optionsAr: [
          "يغير ألوانًا فقط",
          "يمنح وصول بيانات؛ حوكمة أمن",
          "لا أثر له",
          "يحذف تراخيص",
        ],
        optionsEn: [
          "Only changes colors",
          "Grants data access; security governance",
          "Has no effect",
          "Deletes licenses",
        ],
        answer: 1,
        explanationAr: "جدول صلاحيات مصدر ثقة.",
        explanationEn: "Permissions table is a trust source.",
      },
    ],
  },
  {
    slug: "power-bi-service-publish-workspaces-apps",
    titleAr:
      "خدمة Power BI: نشر ومساحات عمل وتطبيقات (Service, Publish, Workspaces, Apps)",
    titleEn: "Power BI Service: publishing, workspaces, and apps",
    summaryAr:
      "نشر من Desktop إلى Workspace، وأدوار Admin/Member/Contributor/Viewer، وApp للمستهلكين، وDataset/Report/Dashboard في الخدمة، وتراخيص وحساب عمل بصدق، وسير عمل تطوير/اختبار/إنتاج بمساحات منفصلة.",
    summaryEn:
      "Publishing from Desktop to a workspace, Admin/Member/Contributor/Viewer roles, apps for consumers, dataset/report/dashboard in the service, honest licensing and work-account requirements, and dev/test/prod workflow with separate workspaces.",
    duration: "85 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/power-bi/collaboration-share/service-basic-concepts-for-designers",
    objectivesAr: [
      "نشر تقرير من Desktop إلى Workspace صحيح.",
      "تمييز أدوار Workspace وصلاحيات كل دور.",
      "توزيع للمستهلكين عبر App بدل Workspace تحرير.",
      "شرح Dataset وReport وDashboard في الخدمة.",
      "تنظيم تطوير واختبار وإنتاج بمساحات وتراخيص صادقة.",
    ],
    objectivesEn: [
      "Publish a report from Desktop to the correct workspace.",
      "Distinguish workspace roles and each role's permissions.",
      "Distribute to consumers via an app instead of an editing workspace.",
      "Explain dataset, report, and dashboard in the service.",
      "Organize dev/test/prod workspaces with honest licensing.",
    ],
    explanationAr: [
      "النشر (Publish) من Desktop يرفع نموذجًا (Dataset/Semantic Model) وتقريرًا إلى Workspace في Service بحساب عمل. Workspace حاوية تعاون وصلاحيات لفريق بناء، لا واجهة مستهلك نهائي بالضرورة. App حزمة منشورة من Workspace للمستهلكين بتنقل منظم وصلاحيات عرض وRLS.",
      "أدوار Workspace: Admin يدير كل شيء، وMember يحرر وينشر، وContributor يحرر محتوى بلا إدارة أعضاء، وViewer يعرض فقط. أقل امتياز: بناة قليلون بأدوار تحرير، ومستهلكون Viewer/App. منح Member للجميع راحة اليوم وكارثة حذف/تجاوز غدًا.",
      "تراخيص بصدق: بناء محلي Desktop مجاني، ونشر/مشاركة مؤسسية تحتاج حساب عمل/مدرسة وترخيصًا مدفوعًا عادة للناشر والمستهلك (Pro/PPU) أو سعة مدفوعة (Premium/Fabric) تسمح بمستهلكين مجانيين بحسب شروطها. الأسعار والشروط تتغير؛ تحقق رسميًا قبل وعد إدارة بكلفة صفر.",
    ],
    explanationEn: [
      "Publishing from Desktop uploads a dataset/semantic model and report to a workspace in the Service with a work account. A workspace is a collaboration and permissions container for a building team, not necessarily the end-consumer interface. An app is a published package from a workspace for consumers with organized navigation, view permissions, and RLS.",
      "Workspace roles: Admin manages everything, Member edits and publishes, Contributor edits content without managing members, Viewer only views. Least privilege: few builders with edit roles, consumers Viewer/App. Giving everyone Member is today's convenience and tomorrow's deletion/bypass disaster.",
      "Honest licensing: local Desktop building is free; organizational publishing/sharing needs a work/school account and usually paid licensing for publisher and consumer (Pro/PPU) or paid capacity (Premium/Fabric) allowing free consumers under its terms. Prices and terms change; verify officially before promising management zero cost.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — نشر أول تقرير",
          en: "Start here: easy example first—publishing a first report",
        },
        paragraphs: {
          ar: [
            "Home ← Publish واختر Workspace تطوير وسجّل بحساب عمل، ثم افتح الرابط في Service وتحقق: Dataset وReport ظهرا، وبطاقة إيراد 300، وRLS أدوار موجودة. أعد نشر بعد تعديل يستبدل تقريرًا/نموذجًا بحسب خيارات؛ حذار استبدال نموذج إنتاج بتجربة بلا نسخة/مساحة اختبار.",
            "سمِّ Workspace وDataset وتقريرًا بأسماء عمل وبيئة: «Sales-Dev» و«Sales-Prod» لا «Test2». اسم واضح يمنع نشر إنتاجي بالخطأ.",
          ],
          en: [
            "Home → Publish, choose a development workspace, sign in with a work account, then open the link in the Service and verify: dataset and report appeared, revenue card 300, RLS roles present. Republishing after edits replaces report/model per options; beware replacing a production model with an experiment without a copy/test workspace.",
            "Name workspace, dataset, and report with business and environment: 'Sales-Dev' and 'Sales-Prod', not 'Test2'. Clear names prevent accidental production publishing.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Desktop > Publish > Workspace: Sales-Dev (work account)\nService check: Dataset + Report present | Card 300 | RLS roles present\nConsumers: App from Sales-Prod, Viewer + RLS",
          explanation: {
            ar: "نشر وتحقق خدمة وتوزيع مستهلكين.",
            en: "Publish, service verification, consumer distribution.",
          },
          expectedOutput: "Published; card 300",
        },
      },
      {
        title: {
          ar: "مساحات تطوير واختبار وإنتاج وترقية",
          en: "Dev, test, and production workspaces and promotion",
        },
        paragraphs: {
          ar: [
            "مساحة Dev للبناء، وTest لقبول مستخدمين بأرقام معروفة وRLS حسابات محدودة، وProd للمستهلكين عبر App. ترقية بوعي: نشر/خط نشر (Deployment Pipeline) بترخيص مناسب أو عملية يدوية موثقة، ولا تحرير مباشر في Prod إلا طارئ موثق.",
            "نسخة احتياطية ‎.pbix‎ بإصدار وتاريخ في مستودع فريق بلا أسرار؛ خدمة ليست نظام إصدارات وحده.",
          ],
          en: [
            "Dev workspace for building, Test for user acceptance with known numbers and limited-account RLS, Prod for consumers via App. Promote deliberately: deployment pipeline with suitable licensing or a documented manual process, and no direct Prod editing except documented emergency.",
            "Versioned dated .pbix backup in a team repository without secrets; the service alone is not a version system.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أين يعيش المحتوى ومن يصل؟",
            en: "Decision: where content lives and who accesses",
          },
          headers: {
            ar: ["الجمهور/المرحلة", "المكان", "الدور"],
            en: ["Audience/stage", "Place", "Role"],
          },
          rows: [
            {
              cellsAr: [
                "بناة يحررون",
                "Workspace Dev",
                "Member/Contributor قليلون",
              ],
              cellsEn: [
                "Builders editing",
                "Dev workspace",
                "Few Members/Contributors",
              ],
            },
            {
              cellsAr: [
                "قبول واختبار RLS",
                "Workspace Test",
                "Viewer حسابات محدودة",
              ],
              cellsEn: [
                "Acceptance and RLS test",
                "Test workspace",
                "Limited Viewer accounts",
              ],
            },
            {
              cellsAr: ["مستهلكون نهائيون", "App من Prod", "Viewer + RLS"],
              cellsEn: ["End consumers", "App from Prod", "Viewer + RLS"],
            },
            {
              cellsAr: ["إدارة مساحة", "Workspace", "Admin واحد/اثنان موثقان"],
              cellsEn: [
                "Workspace management",
                "Workspace",
                "One/two documented Admins",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "Dataset وReport وDashboard في الخدمة",
          en: "Dataset, report, and dashboard in the service",
        },
        paragraphs: {
          ar: [
            "Dataset نموذج بيانات ومقاييس وRLS وتحديث، وReport صفحات تفاعلية فوقه، وDashboard لوحة Tiles مثبتة من تقارير لمراقبة وتنبيه. تقارير متعددة قد تشارك Dataset واحدًا موثوقًا بدل نسخ نموذج لكل تقرير؛ تغيير مقياس مركزي ينعكس للكل بمسؤولية مالك نموذج.",
            "تصديق محتوى (Certified Dataset) ووسوم حساسية (Sensitivity Labels) حوكمة مؤسسية عند توفر ترخيص/سياسة؛ علّم مستهلكًا مصدرًا موثوقًا من تجربة شخصية.",
          ],
          en: [
            "A dataset is the data model, measures, RLS, and refresh; a report is interactive pages above it; a dashboard pins tiles from reports for monitoring and alerts. Multiple reports can share one trusted dataset instead of copying a model per report; a central measure change reflects everywhere under model-owner responsibility.",
            "Certified datasets and sensitivity labels are enterprise governance when licensing/policy allows; teach consumers to distinguish a trusted source from a personal experiment.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: مشاركة ليست نشرًا مؤسسيًا دائمًا",
            en: "Warning: sharing is not always organizational publishing",
          },
          body: {
            ar: "رابط مشاركة فردي أو ملف مرسل لا يغني Workspace/App وRLS وتراخيص؛ اختر قناة توزيع محكومة.",
            en: "An individual share link or emailed file does not replace workspace/app, RLS, and licensing; choose a governed distribution channel.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الجميع Member في Workspace إنتاج",
          en: "Mistake: everyone Member in production workspace",
        },
        body: {
          ar: "حذف وتجاوز وتعديل بلا ضبط؛ أقل امتياز وViewer مستهلك.",
          en: "Deletion, bypass, uncontrolled edits; least privilege and consumer Viewer.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحرير مباشر في Prod",
          en: "Mistake: direct editing in Prod",
        },
        body: {
          ar: "تجربة تصير إنتاجًا بلا قبول؛ Dev/Test ثم ترقية.",
          en: "Experiment becomes production without acceptance; Dev/Test then promote.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: وعد مشاركة مجانية بلا ترخيص",
          en: "Mistake: promising free sharing without licensing",
        },
        body: {
          ar: "نشر مؤسسي مرخص عادة؛ تحقق رسميًا قبل وعد.",
          en: "Organizational publishing is usually licensed; verify officially before promising.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أدوار فريق",
          en: "Exercise: team roles",
        },
        prompt: {
          ar: "محللة تبني، ومدير يراجع أرقامًا، و50 مستهلك منطقة، ومسؤول مساحة. عيّن دورًا وقناة لكل.",
          en: "Analyst builds, manager reviews numbers, 50 region consumers, workspace owner. Assign role and channel each.",
        },
        requirements: {
          ar: ["أقل امتياز."],
          en: ["Least privilege."],
        },
        hint: {
          ar: "App للمستهلكين.",
          en: "App for consumers.",
        },
        solution: {
          language: "text",
          code: "Analyst: Contributor/Member in Dev\nManager: Viewer in Test/Prod App\n50 consumers: App Viewer + RLS\nOwner: Admin (documented, few)",
          explanation: {
            ar: "أدوار بحسب مهمة لا راحة.",
            en: "Roles by task, not convenience.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تحقق بعد نشر",
          en: "Exercise: post-publish verification",
        },
        prompt: {
          ar: "قائمة تحقق 5 بنود بعد نشر تقرير مبيعاتنا.",
          en: "Five-item checklist after publishing our sales report.",
        },
        requirements: {
          ar: ["أرقام وRLS وصلاحيات وتحديث."],
          en: ["Numbers, RLS, permissions, refresh."],
        },
        hint: {
          ar: "300 و210 و90.",
          en: "300, 210, 90.",
        },
        solution: {
          language: "text",
          code: "1 Card total 300\n2 North role 210, South 90 (limited accounts)\n3 Consumers Viewer/App only\n4 Refresh schedule + credentials set\n5 App navigation and titles clear",
          explanation: {
            ar: "نشر لا يكتمل بلا تحقق مستهلك.",
            en: "Publishing is incomplete without consumer verification.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Workspace بناء وتعاون وApp مستهلكين.",
      "أقل امتياز: بناة قليلون وViewer مستهلكون.",
      "Dev/Test/Prod ترقية واعية لا تحرير إنتاج مباشر.",
      "Dataset نموذج وReport تفاعلي وDashboard مراقبة.",
      "مشاركة مؤسسية مرخصة عادة وحساب عمل لازم.",
    ],
    takeawaysEn: [
      "Workspace for building/collaboration; App for consumers.",
      "Least privilege: few builders, Viewer consumers.",
      "Dev/Test/Prod deliberate promotion, no direct prod editing.",
      "Dataset is model, report interactive, dashboard monitoring.",
      "Organizational sharing usually licensed; work account required.",
    ],
    glossary: [
      {
        term: "Workspace",
        definition: {
          ar: "حاوية محتوى وصلاحيات فريق في خدمة.",
          en: "Content and team-permissions container in service.",
        },
      },
      {
        term: "App",
        definition: {
          ar: "حزمة توزيع مستهلكين من Workspace.",
          en: "Consumer distribution package from a workspace.",
        },
      },
      {
        term: "Dataset / Semantic model",
        definition: {
          ar: "نموذج بيانات ومقاييس وRLS وتحديث.",
          en: "Data model, measures, RLS, and refresh.",
        },
      },
      {
        term: "Deployment pipeline",
        definition: {
          ar: "خط ترقية محتوى بين بيئات.",
          en: "Content promotion pipeline between environments.",
        },
      },
      {
        term: "Sensitivity label",
        definition: {
          ar: "وسم حساسية بيانات حوكمي.",
          en: "Governance data-sensitivity label.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Power BI demo: service\n-- Publish to Sales-Dev -> verify Card 300 + RLS -> promote Prod -> App consumers",
    quiz: [
      {
        questionAr: "50 مستهلك منطقة في إنتاج. قناة ودور؟",
        questionEn: "50 region consumers in production. Channel and role?",
        optionsAr: [
          "Member في Workspace",
          "ملف ‎.pbix‎ لكل واحد",
          "Admin مشترك",
          "App وViewer مع RLS",
        ],
        optionsEn: [
          "Member in workspace",
          "A .pbix for each",
          "Shared Admin",
          "App and Viewer with RLS",
        ],
        answer: 3,
        explanationAr: "توزيع محكوم بأقل امتياز.",
        explanationEn: "Governed distribution with least privilege.",
      },
      {
        questionAr: "Dataset في خدمة هو؟",
        questionEn: "A dataset in the service is?",
        optionsAr: [
          "نموذج ومقاييس وRLS وتحديث",
          "صفحة رسوم فقط",
          "لوحة Tiles فقط",
          "حساب عمل",
        ],
        optionsEn: [
          "Model, measures, RLS, and refresh",
          "Chart page only",
          "Tiles dashboard only",
          "Work account",
        ],
        answer: 0,
        explanationAr: "تقارير تبنى فوق Dataset.",
        explanationEn: "Reports build above a dataset.",
      },
      {
        questionAr: "تحرير تجريبي مباشرة في Prod؟",
        questionEn: "Experimental editing directly in Prod?",
        optionsAr: [
          "نعم دائمًا",
          "لا؛ Dev/Test وقبول ثم ترقية",
          "نعم إن الرقم 300",
          "بلا نسخة أبدًا",
        ],
        optionsEn: [
          "Yes always",
          "No; Dev/Test, acceptance, then promote",
          "Yes if number is 300",
          "Never with a copy",
        ],
        answer: 1,
        explanationAr: "بيئات منفصلة تحمي مستهلكين.",
        explanationEn: "Separate environments protect consumers.",
      },
      {
        questionAr: "مشاركة مؤسسية بكلفة صفر وعد آمن؟",
        questionEn: "Zero-cost organizational sharing a safe promise?",
        optionsAr: [
          "نعم Desktop مجاني يكفي",
          "نعم بحساب Gmail",
          "لا؛ تراخيص عادة وتحقق رسمي",
          "نعم بملف مرسل",
        ],
        optionsEn: [
          "Yes, free Desktop suffices",
          "Yes with Gmail",
          "No; usually licensed, verify officially",
          "Yes by emailed file",
        ],
        answer: 2,
        explanationAr: "بناء مجاني لا يعني مشاركة مؤسسية مجانية.",
        explanationEn:
          "Free building does not mean free organizational sharing.",
      },
    ],
  },
  {
    slug: "scheduled-refresh-gateway-credentials",
    titleAr:
      "تحديث مجدول وبوابة بيانات (Scheduled Refresh and Data Gateway): بيانات حديثة بلا يد بشرية",
    titleEn:
      "Scheduled refresh and data gateway: fresh data without a human hand",
    summaryAr:
      "إعداد تحديث مجدول في Service وبيانات اعتماد مصدر، وبوابة On-premises Data Gateway لمصادر شبكة داخلية بأنماطها، ومراقبة فشل تحديث وتنبيهات، وحدود تحديث بحسب ترخيص وسعة بصدق.",
    summaryEn:
      "Setting scheduled refresh in the Service and source credentials, the On-premises Data Gateway for internal-network sources and its modes, refresh-failure monitoring and alerts, and honest refresh limits by license and capacity.",
    duration: "85 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-scheduled-refresh",
    objectivesAr: [
      "إعداد تحديث مجدول وبيانات اعتماد مصدر بأمان.",
      "شرح دور Gateway ومتى لا تحتاجه مصادر سحابية.",
      "اختيار نمط Gateway شخصي/قياسي وموضعه الشبكي.",
      "مراقبة تاريخ تحديث وفشل وتنبيه مالك.",
      "تقدير حدود تكرار تحديث بحسب ترخيص/سعة.",
    ],
    objectivesEn: [
      "Set scheduled refresh and source credentials securely.",
      "Explain the gateway role and when cloud sources do not need it.",
      "Choose personal/standard gateway mode and network placement.",
      "Monitor refresh history, failures, and owner alerts.",
      "Estimate refresh frequency limits by license/capacity.",
    ],
    explanationAr: [
      "تحديث مجدول (Scheduled Refresh) في Service يعيد تشغيل استعلامات Power Query على مصادر Import بمواعيد مضبوطة وبيانات اعتماد محفوظة مشفرة في الخدمة. تقرير بلا تحديث ناجح لقطة تتقادم؛ اعرض «آخر تحديث» للمستهلك ومالكًا مسؤولًا عن فشل.",
      "مصادر سحابية (Azure SQL وSharePoint Online مثلًا) تصلها الخدمة مباشرة غالبًا بلا Gateway. مصادر داخل شبكة شركة (SQL Server محلي وملفات شبكة) تحتاج On-premises Data Gateway: برنامج على جهاز داخل الشبكة يفتح اتصالًا صادرًا آمنًا للخدمة وينفذ استعلامات محليًا، بلا فتح منافذ واردة لقاعدة البيانات.",
      "نمط قياسي (Standard) لمشاركة مؤسسية وعدة مستخدمين ومصادر، وشخصي (Personal) لمستخدم واحد وتجربة. جهاز Gateway يجب أن يعمل دائمًا وقريبًا شبكيًا من المصدر وبموارد كافية؛ لابتوب يغلق ليلًا بوابة تفشل ليلًا.",
    ],
    explanationEn: [
      "Scheduled refresh in the Service reruns Power Query queries against Import sources at set times with credentials stored encrypted in the service. A report without successful refresh is an aging snapshot; show 'last refreshed' to consumers and an owner responsible for failures.",
      "Cloud sources (Azure SQL, SharePoint Online, for example) are usually reached directly by the service without a gateway. Sources inside a company network (local SQL Server, network files) need the On-premises Data Gateway: software on an in-network machine opening a secure outbound connection to the service and executing queries locally, without opening inbound database ports.",
      "Standard mode for organizational sharing, multiple users and sources; Personal mode for one user and experimentation. The gateway machine must run always, be network-close to the source, and have sufficient resources; a laptop closing at night is a gateway failing at night.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — جدولة تحديث يومي",
          en: "Start here: easy example first—scheduling daily refresh",
        },
        paragraphs: {
          ar: [
            "في Service: Dataset ← Settings ← Data source credentials أدخل حساب قراءة مصدر، ثم Scheduled refresh فعّله واختر يوميًا 06:00 بتوقيت مؤسسة وبريد فشل لمالك. شغّل Refresh now مرة وتحقق: تاريخ تحديث ناجح وبطاقة 300 وصفوف 6. جدولة بلا اختبار فوري وعد لا نظام.",
            "موعد قبل اجتماع صباحي بهامش إصلاح فشل، لا دقيقة قبله. حداثة بلا هامش تشغيل هشاشة.",
          ],
          en: [
            "In the Service: Dataset → Settings → Data source credentials enter the source read account, then enable Scheduled refresh daily 06:00 organization time with failure email to owner. Run Refresh now once and verify: successful refresh timestamp, card 300, rows 6. A schedule without immediate test is a promise, not a system.",
            "Schedule before the morning meeting with failure-repair margin, not a minute before it. Freshness without operational margin is fragility.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Dataset Settings > Credentials (read-only) > Scheduled refresh ON\nDaily 06:00 org time | Failure email: dataset owner\nRefresh now test: success, Card 300, Rows 6",
          explanation: {
            ar: "جدولة واعتماد واختبار فوري وتحقق أرقام.",
            en: "Schedule, credentials, immediate test, number verification.",
          },
          expectedOutput: "Refresh success; 300",
        },
      },
      {
        title: {
          ar: "Gateway لمصدر داخلي خطوة بخطوة بمدخل",
          en: "Gateway for an internal source, step-by-step intro",
        },
        paragraphs: {
          ar: [
            "(1) ثبّت Standard Gateway على خادم داخلي دائم قريب من SQL Server. (2) سجّله بحساب عمل مسؤول بوابة. (3) في Service أضف مصدر بيانات بعنوان خادم/قاعدة مطابق تمامًا لاستعلام Desktop وبيانات اعتماد قراءة. (4) اربط Dataset بالمصدر واختبر تحديثًا. اختلاف اسم خادم حرفيًا سبب فشل شائع.",
            "عنقود بوابات (Gateway Cluster) لتوافر عالٍ عند أهمية؛ بوابة واحدة نقطة فشل واحدة يجب أن يعرفها مالك نظام.",
          ],
          en: [
            "(1) Install Standard Gateway on an always-on internal server near SQL Server. (2) Register it with a gateway-admin work account. (3) In the Service add a data source with server/database exactly matching the Desktop query and read credentials. (4) Bind the dataset to the source and test refresh. A literal server-name mismatch is a common failure cause.",
            "A gateway cluster for high availability when it matters; a single gateway is a single point of failure the system owner must know.",
          ],
        },
        table: {
          title: {
            ar: "قرار: Gateway أم مباشر؟",
            en: "Decision: gateway or direct?",
          },
          headers: {
            ar: ["المصدر", "المسار", "ملاحظة"],
            en: ["Source", "Path", "Note"],
          },
          rows: [
            {
              cellsAr: [
                "Azure SQL / SharePoint Online",
                "مباشر غالبًا",
                "اعتماد خدمة فقط",
              ],
              cellsEn: [
                "Azure SQL / SharePoint Online",
                "Usually direct",
                "Service credentials only",
              ],
            },
            {
              cellsAr: [
                "SQL Server شبكة داخلية",
                "Standard Gateway",
                "خادم دائم قريب مصدر",
              ],
              cellsEn: [
                "Internal-network SQL Server",
                "Standard Gateway",
                "Always-on server near source",
              ],
            },
            {
              cellsAr: [
                "تجربة مستخدم واحد",
                "Personal Gateway",
                "لا إنتاج مؤسسي",
              ],
              cellsEn: [
                "One-user experiment",
                "Personal Gateway",
                "Not organizational production",
              ],
            },
            {
              cellsAr: [
                "ملف على لابتوب شخصي",
                "انقل لمصدر محكوم",
                "لابتوب يغلق فيفشل تحديث",
              ],
              cellsEn: [
                "File on personal laptop",
                "Move to governed source",
                "Laptop closes, refresh fails",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "فشل تحديث وحدود تكرار بصدق",
          en: "Refresh failure and honest frequency limits",
        },
        paragraphs: {
          ar: [
            "Refresh History يعرض نجاح/فشل ورسالة خطأ؛ أسباب شائعة: كلمة مرور منتهية، مصدر نُقل/عمود تغير، Gateway متوقف، مهلة استعلام. تنبيه مالك وبريد فشل وصفحة QA أرقام قبول بعد إصلاح. بيانات قديمة موسومة بآخر تحديث أفضل من صمت يوحي حداثة.",
            "تكرار تحديث مجدول له حدود بحسب ترخيص/سعة (أقل في Pro وأعلى في سعات مدفوعة) وتتغير الشروط؛ تحقق رسميًا وصمم حداثة بحسب قرار عمل لا رغبة «كل دقيقة» بلا كلفة. DirectQuery/تحديث تزايدي بدائل لحالات محددة بتعقيدها.",
          ],
          en: [
            "Refresh History shows success/failure and error message; common causes: expired password, moved source/changed column, stopped gateway, query timeout. Owner alert, failure email, and QA acceptance numbers after repair. Stale data labeled with last refresh beats silence implying freshness.",
            "Scheduled refresh frequency has limits by license/capacity (lower in Pro, higher in paid capacities) and terms change; verify officially and design freshness by business decision, not a costless 'every minute' wish. DirectQuery/incremental refresh are alternatives for specific cases with their complexity.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: تحديث ناجح شكليًا قد يخفي بيانات خاطئة",
            en: "Warning: formally successful refresh can hide wrong data",
          },
          body: {
            ar: "نجاح تشغيل لا يعني أرقامًا صحيحة؛ QA قبول 300/210/90 بعد تغيير مصدر أو إصلاح فشل.",
            en: "Run success does not mean correct numbers; QA acceptance 300/210/90 after source change or failure repair.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: Gateway على لابتوب يغلق",
          en: "Mistake: gateway on a closing laptop",
        },
        body: {
          ar: "تحديث يفشل عند إغلاق؛ خادم دائم قريب مصدر.",
          en: "Refresh fails on close; always-on server near source.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتماد مسؤول قاعدة للتحديث",
          en: "Mistake: database admin credential for refresh",
        },
        body: {
          ar: "امتياز زائد؛ حساب قراءة محدود مخصص.",
          en: "Excess privilege; dedicated limited read account.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: جدولة بلا اختبار وتنبيه فشل",
          en: "Mistake: schedule without test or failure alert",
        },
        body: {
          ar: "فشل صامت وبيانات قديمة؛ Refresh now وبريد مالك.",
          en: "Silent failure and stale data; Refresh now and owner email.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مسار مصدر",
          en: "Exercise: source path",
        },
        prompt: {
          ar: "(أ) SharePoint Online. (ب) SQL Server داخلي. (ج) CSV على لابتوب محلل. مسار تحديث كل؟",
          en: "(a) SharePoint Online. (b) Internal SQL Server. (c) CSV on analyst laptop. Refresh path each?",
        },
        requirements: {
          ar: ["مباشر وبوابة ونقل مصدر."],
          en: ["Direct, gateway, move source."],
        },
        hint: {
          ar: "لابتوب ليس مصدر إنتاج.",
          en: "Laptop is not a production source.",
        },
        solution: {
          language: "text",
          code: "(a) Direct service credentials, usually no gateway\n(b) Standard Gateway on always-on internal server\n(c) Move CSV to governed SharePoint/warehouse, then schedule",
          explanation: {
            ar: "مسار بحسب موقع مصدر وحوكمته.",
            en: "Path by source location and governance.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تشخيص فشل",
          en: "Exercise: failure diagnosis",
        },
        prompt: {
          ar: "تحديث 06:00 فشل وGateway متوقف وبطاقة ما تزال 300 من أمس. ماذا تعلن وتفعل؟",
          en: "06:00 refresh failed, gateway stopped, card still yesterday's 300. What do you announce and do?",
        },
        requirements: {
          ar: ["وسم حداثة وإصلاح وQA."],
          en: ["Freshness label, repair, QA."],
        },
        hint: {
          ar: "لا تدّعِ حداثة.",
          en: "Do not claim freshness.",
        },
        solution: {
          language: "text",
          code: "Announce: data as of yesterday, refresh failed (gateway down)\nFix gateway, Refresh now, verify QA 300/210/90, then announce fresh",
          explanation: {
            ar: "شفافية حداثة وإصلاح وتحقق قبل إعلان.",
            en: "Freshness transparency, repair, verification before announcing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تحديث مجدول باعتماد قراءة واختبار فوري وتنبيه فشل.",
      "سحابي مباشر غالبًا وداخلي عبر Gateway قياسي.",
      "بوابة على خادم دائم قريب مصدر لا لابتوب.",
      "آخر تحديث معلن وQA أرقام بعد إصلاح.",
      "حدود تكرار بترخيص/سعة تتحقق رسميًا.",
    ],
    takeawaysEn: [
      "Scheduled refresh with read credentials, immediate test, failure alert.",
      "Cloud usually direct; internal via standard gateway.",
      "Gateway on always-on server near source, not laptop.",
      "Last refresh displayed; QA numbers after repair.",
      "Frequency limits by license/capacity verified officially.",
    ],
    glossary: [
      {
        term: "Scheduled refresh",
        definition: {
          ar: "تحديث نموذج مجدول في خدمة.",
          en: "Scheduled model refresh in service.",
        },
      },
      {
        term: "Data Gateway",
        definition: {
          ar: "جسر آمن خدمة لمصادر داخلية.",
          en: "Secure bridge from service to internal sources.",
        },
      },
      {
        term: "Standard gateway",
        definition: {
          ar: "نمط بوابة مؤسسي مشترك.",
          en: "Shared organizational gateway mode.",
        },
      },
      {
        term: "Refresh history",
        definition: {
          ar: "سجل نجاح وفشل تحديثات.",
          en: "Log of refresh successes and failures.",
        },
      },
      {
        term: "Incremental refresh",
        definition: {
          ar: "تحديث أجزاء جديدة فقط من نموذج كبير.",
          en: "Refreshing only new parts of a large model.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Power BI demo: refresh\n-- Daily 06:00, read-only credentials, failure email owner\n-- Internal SQL -> Standard Gateway (always-on) | Cloud -> direct",
    quiz: [
      {
        questionAr: "SQL Server داخل شبكة شركة وتحديث خدمة؟",
        questionEn: "Internal-network SQL Server with service refresh?",
        optionsAr: [
          "Standard Gateway على خادم دائم",
          "مباشر بلا جسر دائمًا",
          "ملف مرسل يوميًا",
          "Personal على لابتوب يغلق",
        ],
        optionsEn: [
          "Standard Gateway on always-on server",
          "Always direct without bridge",
          "Daily emailed file",
          "Personal on closing laptop",
        ],
        answer: 0,
        explanationAr: "بوابة تصل خدمة بمصدر داخلي بأمان.",
        explanationEn: "Gateway securely connects service to internal source.",
      },
      {
        questionAr: "تحديث فشل وبطاقة قديمة 300. إعلان صحيح؟",
        questionEn: "Refresh failed, stale card 300. Correct announcement?",
        optionsAr: [
          "بيانات حديثة اليوم",
          "بيانات حتى أمس وفشل قيد إصلاح",
          "حذف تقرير",
          "إخفاء تاريخ تحديث",
        ],
        optionsEn: [
          "Fresh data today",
          "Data as of yesterday, failure being repaired",
          "Delete report",
          "Hide refresh date",
        ],
        answer: 1,
        explanationAr: "شفافية حداثة ثقة مستخدم.",
        explanationEn: "Freshness transparency is user trust.",
      },
      {
        questionAr: "اعتماد تحديث مصدر إنتاج؟",
        questionEn: "Production source refresh credential?",
        optionsAr: [
          "مسؤول قاعدة كامل",
          "حساب شخصي محلل",
          "حساب قراءة محدود مخصص",
          "بلا كلمة مرور",
        ],
        optionsEn: [
          "Full database admin",
          "Analyst personal account",
          "Dedicated limited read account",
          "No password",
        ],
        answer: 2,
        explanationAr: "أقل امتياز لتحديث.",
        explanationEn: "Least privilege for refresh.",
      },
      {
        questionAr: "نجاح Refresh now وحده يثبت صحة أرقام؟",
        questionEn: "Refresh now success alone proves number correctness?",
        optionsAr: [
          "نعم دائمًا",
          "نعم إن سريع",
          "نعم بلا فحص RLS",
          "لا؛ QA أرقام قبول أيضًا",
        ],
        optionsEn: [
          "Yes always",
          "Yes if fast",
          "Yes without RLS check",
          "No; QA acceptance numbers too",
        ],
        answer: 3,
        explanationAr: "تشغيل ناجح قد يحمل بيانات خاطئة.",
        explanationEn: "Successful run can carry wrong data.",
      },
    ],
  },
];
