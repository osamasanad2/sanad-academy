import type { CourseLesson } from "@/data/course-types";

export const terraformUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "count-for-each-dynamic",
    titleAr:
      "التكرار الديناميكي: count وfor_each وكتل dynamic (Dynamic repetition: count, for_each, dynamic blocks)",
    titleEn: "Dynamic repetition: count, for_each, and dynamic blocks",
    summaryAr:
      "إنشاء نسخ متعددة من مورد واحد ببيانات لا بنسخ كتل: count بفهرس عددي ومزالقه عند حذف عنصر أوسط، وfor_each بمفاتيح مستقرة للخرائط والمجموعات، وكتل dynamic لتوليد كتل متداخلة، وكتل moved لإعادة هيكلة العناوين دون إعادة إنشاء.",
    summaryEn:
      "Creating many instances of one resource from data, not copied blocks: count with numeric index and its pitfalls when removing a middle element, for_each with stable keys for maps and sets, dynamic blocks generating nested blocks, and moved blocks restructuring addresses without recreation.",
    duration: "60 دقيقة",
    source:
      "https://developer.hashicorp.com/terraform/language/meta-arguments/for_each",
    prerequisitesAr: [
      "رسم اعتماديات ومراجع بين الموارد.",
      "خرائط وقوائم وتعبيرات for للتحويل والتصفية.",
      "عنوان المورد هوية في الحالة والخطة.",
    ],
    prerequisitesEn: [
      "Dependency graph and references between resources.",
      "Maps, lists, and for expressions for transform and filter.",
      "Resource address as identity in state and plan.",
    ],
    objectivesAr: [
      "اختيار count أو for_each بناء على استقرار الهوية.",
      "توقع أثر حذف عنصر أوسط في كل أسلوب.",
      "بناء نسخ من خريطة كائنات غنية الخصائص.",
      "توليد كتل متداخلة بـdynamic من بيانات.",
      "إعادة هيكلة عناوين بـmoved دون إعادة إنشاء.",
    ],
    objectivesEn: [
      "Choose count or for_each based on identity stability.",
      "Predict the effect of removing a middle element in each style.",
      "Build instances from a rich object map.",
      "Generate nested blocks with dynamic from data.",
      "Restructure addresses with moved without recreation.",
    ],
    explanationAr: [
      "count يكرر موردًا بعدد: aws_instance.web[0] و[1] و[2] بهويات فهرسية. مناسب عندما النسخ متماثلة تمامًا والعدد وحده يتغير كخادمات خلف موازن. مزلقه الشهير: قائمة أسماء بفهارس، حذف عنصر أوسط يزيح كل ما بعده فتتغير هوياتهم وتعيد الخطة إنشاء موارد لم تتغير حقيقتها. الفهرس هوية هشة لأي مجموعة ذات معنى.",
      "for_each يكرر بمفاتيح مستقرة من خريطة أو مجموعة نصوص: aws_instance.web[app] و[api] بهوية معنوية لا تتأثر بإضافة أو حذف جيران. كل نسخة تستقبل each.key وeach.value فتختلف خصائصها ببياناتها. القاعدة الحديثة: for_each هو الافتراضي لأي مجموعة مسماة، وcount لعدد متماثل بلا هوية فردية أو شرط إنشاء صفر/واحد.",
      "كتل dynamic تولّد كتلًا متداخلة من بيانات: قواعد جدار ناري من خريطة منافذ، أقراص من قائمة أحجام، بيئات متغيرات لحاويات. صيغتها dynamic باسم الكتلة مع for_each ومحتوى content يشير إلى القيمة الحالية. قوتها إلغاء التكرار، وخطرها إخفاء البنية؛ استخدمها عندما البيانات أبسط من الكتل المولدة فعلًا، وسمِّ المكرر iterator عند التداخل لقراءة واضحة.",
      "عند الانتقال من count إلى for_each أو إعادة تسمية أو نقل مورد إلى وحدة، كتل moved تعلن أن العنوان القديم أصبح الجديد، فينقل Terraform الحالة دون حذف وإنشاء. بدونها ترى الخطة موتًا وولادة. moved أداة إعادة هيكلة آمنة تترك في الكود حتى يطبقها كل من يملك حالة، ثم تحذف. سنعمقها مع import وremoved في درس إعادة الهيكلة ودورة الحياة.",
    ],
    explanationEn: [
      "count repeats a resource by number: aws_instance.web[0], [1], [2] with index identities. It suits perfectly identical instances where only the number changes, like servers behind a balancer. Its famous pitfall: a name list by index, removing a middle element shifts everything after it, changing their identities and recreating resources whose reality never changed. An index is fragile identity for any meaningful set.",
      "for_each repeats with stable keys from a map or set of strings: aws_instance.web[app] and [api] with meaningful identity unaffected by adding or removing neighbours. Each instance receives each.key and each.value so its attributes differ by its data. The modern rule: for_each is the default for any named set, count for identical numbers with no individual identity or zero/one conditional creation.",
      "Dynamic blocks generate nested blocks from data: firewall rules from a port map, disks from a size list, container environment variables. Their form is dynamic with the block name, for_each, and content referencing the current value. Their power is eliminating repetition; their danger is hiding structure. Use them when the data is truly simpler than the generated blocks, and name the iterator when nesting for clear reading.",
      "When migrating from count to for_each, renaming, or moving a resource into a module, moved blocks declare the old address became the new one, so Terraform moves state without destroy and create. Without them the plan sees death and birth. Moved is a safe refactoring tool left in code until everyone holding state has applied, then removed. We deepen it with import and removed in the refactoring and lifecycle lesson.",
    ],
    sections: [
      {
        title: {
          ar: "مزلق الفهرس وحل المفتاح المستقر (The index pitfall and the stable-key cure)",
          en: "The index pitfall and the stable-key cure",
        },
        paragraphs: {
          ar: [
            "ثلاثة خوادم بقائمة أسماء وcount: حذف الاسم الأوسط يزيح الثالث إلى فهرس الثاني فيعيد Terraform إنشاءه رغم أنه لم يتغير. بنفس البيانات وfor_each على خريطة، حذف مفتاح يحذف نسخته وحدها ويبقى الجيران بعناوينهم وخصائصهم. هذا الفرق وحده يبرر قاعدة for_each أولًا في كل مراجعة كود.",
            "شرط الإنشاء الاختياري حالة count المشروعة الشهيرة: count = var.enable ? 1 : 0 لمورد قد يوجد أو لا. لكن حتى هنا for_each بمجموعة فارغة أو أحادية يعطي عنوانًا مفتاحيًا أوضح أحيانًا. اختر بوعي الهوية لا بالعادة، ووثق سبب count عند استخدامه لمجموعة مسماة.",
          ],
          en: [
            "Three servers with a name list and count: deleting the middle name shifts the third into the second's index, recreating it though it never changed. With the same data and for_each over a map, deleting a key deletes only its instance and neighbours keep addresses and attributes. This difference alone justifies the for_each-first rule in every code review.",
            "Optional creation is count's famous legitimate case: count = var.enable ? 1 : 0 for a resource that may or may not exist. Even here for_each with an empty or single set sometimes gives a clearer keyed address. Choose by identity awareness, not habit, and document why count is used for a named set.",
          ],
        },
        code: {
          language: "hcl",
          snippet:
            'variable "servers" {\n  type = map(object({ instance_type = string, public = bool }))\n  default = {\n    app = { instance_type = "t3.small",  public = false }\n    api = { instance_type = "t3.medium", public = true }\n    job = { instance_type = "t3.small",  public = false }\n  }\n}\n\nresource "aws_instance" "web" {\n  for_each      = var.servers          # stable keys: ["app"] ["api"] ["job"]\n  instance_type = each.value.instance_type\n  tags = merge(local.common_tags, {\n    Name   = "${local.name_prefix}-${each.key}"\n    Public = tostring(each.value.public)\n  })\n}\n# Removing "api" destroys only aws_instance.web["api"]. Neighbours untouched.',
          explanation: {
            ar: "خريطة كائنات تولّد نسخًا مستقرة الهوية مختلفة الخصائص.",
            en: "An object map generating stable-identity instances with differing attributes.",
          },
          expectedOutput: "Plan: 3 to add, 0 to change, 0 to destroy.",
        },
        table: {
          title: {
            ar: "جدول إرشاد: count أم for_each؟ (Decision guide: count or for_each?)",
            en: "Decision guide: count or for_each?",
          },
          headers: {
            ar: ["الحالة", "الأسلوب", "السبب"],
            en: ["Case", "Style", "Reason"],
          },
          rows: [
            {
              cellsAr: ["نسخ متماثلة بعدد فقط", "count", "لا هوية فردية تهم"],
              cellsEn: [
                "Identical instances by number only",
                "count",
                "No individual identity matters",
              ],
            },
            {
              cellsAr: [
                "مجموعة مسماة مختلفة الخصائص",
                "for_each خريطة",
                "مفاتيح مستقرة وبيانات لكل نسخة",
              ],
              cellsEn: [
                "Named set with differing attributes",
                "for_each map",
                "Stable keys and per-instance data",
              ],
            },
            {
              cellsAr: [
                "مجموعة أسماء بسيطة",
                "for_each مجموعة",
                "هوية بالاسم لا بالفهرس",
              ],
              cellsEn: [
                "Simple name set",
                "for_each set",
                "Identity by name, not index",
              ],
            },
            {
              cellsAr: [
                "إنشاء اختياري صفر/واحد",
                "count شرطي أو for_each",
                "اختر الأوضح لعنوان النتيجة",
              ],
              cellsEn: [
                "Optional zero/one creation",
                "Conditional count or for_each",
                "Choose the clearer result address",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حذف أوسط بقائمة count (Warning: middle deletion with a count list)",
            en: "Warning: middle deletion with a count list",
          },
          body: {
            ar: "إزاحة الفهارس تعيد إنشاء جيران أبرياء؛ أي مجموعة مسماة مكانها for_each بمفاتيح مستقرة.",
            en: "Index shifting recreates innocent neighbours; any named set belongs in for_each with stable keys.",
          },
        },
      },
      {
        title: {
          ar: "كتل dynamic من بيانات منافذ (Dynamic blocks from port data)",
          en: "Dynamic blocks from port data",
        },
        paragraphs: {
          ar: [
            "مجموعة أمان بقواعد دخول من خريطة خدمات: dynamic ingress تولّد قاعدة لكل خدمة بمنفذها ونطاقها. إضافة خدمة سطر بيانات، ومراجعة سطح الفتح قراءة خريطة واحدة. لاحظ أن العمومية قرار بيانات صريح: SSH من نطاق إداري فقط لا من العالم، وHTTPS وحده عام.",
            "عند تداخل dynamic داخل dynamic سمِّ المكررات iterator بأسماء معنوية بدل الافتراضي الغامض. وإذا أصبحت البيانات أعقد من الكتل المولدة فقدت الأداة مبررها؛ اكتب الكتل صراحة. المعيار دائمًا: هل يقرأ المراجع النتيجة النهائية بثقة من البيانات؟",
          ],
          en: [
            "A security group with ingress rules from a service map: dynamic ingress generates a rule per service with its port and range. Adding a service is a data line, and reviewing the opening surface is reading one map. Notice publicness is an explicit data decision: SSH from an admin range only, never the world; HTTPS alone is public.",
            "When dynamic nests inside dynamic, name iterators meaningfully instead of the vague default. If the data becomes more complex than the generated blocks, the tool lost its justification; write blocks explicitly. The criterion is always: can the reviewer confidently read the final result from the data?",
          ],
        },
        code: {
          language: "hcl",
          snippet:
            'variable "ingress_rules" {\n  type = map(object({ port = number, cidr = string }))\n  default = {\n    https = { port = 443, cidr = "0.0.0.0/0" }      # public by decision\n    ssh   = { port = 22,  cidr = "10.0.0.0/8" }     # admin range only\n    app   = { port = 8080, cidr = "10.0.1.0/24" }   # app subnet only\n  }\n}\n\nresource "aws_security_group" "web" {\n  name   = "${local.name_prefix}-web"\n  vpc_id = aws_vpc.main.id\n\n  dynamic "ingress" {\n    for_each = var.ingress_rules\n    content {\n      description = ingress.key\n      from_port   = ingress.value.port\n      to_port     = ingress.value.port\n      protocol    = "tcp"\n      cidr_blocks = [ingress.value.cidr]\n    }\n  }\n}',
          explanation: {
            ar: "قواعد جدار ناري مولدة من خريطة قرارات فتح صريحة.",
            en: "Firewall rules generated from an explicit opening-decision map.",
          },
          expectedOutput: "Plan: 1 to add (3 ingress rules generated)",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: سطح الفتح خريطة واحدة (Security: the opening surface is one map)",
            en: "Security: the opening surface is one map",
          },
          body: {
            ar: "عندما تولّد القواعد من بيانات، تدقيق ما هو مفتوح للعالم قراءة خريطة لا مطاردة كتل متناثرة.",
            en: "When rules generate from data, auditing what is open to the world is reading one map, not chasing scattered blocks.",
          },
        },
      },
      {
        title: {
          ar: "moved: إعادة هيكلة بلا موت وولادة (Moved: refactoring without death and birth)",
          en: "Moved: refactoring without death and birth",
        },
        paragraphs: {
          ar: [
            "نقلت موردًا إلى وحدة أو غيّرت count إلى for_each فتغيرت العناوين. كتلة moved من العنوان القديم إلى الجديد تخبر Terraform أن المورد نفسه انتقل، فيحدّث الحالة ويعرض خطة بلا حذف وإنشاء. هذه هي الطريقة المهنية الوحيدة لإعادة هيكلة بنية حية؛ البديل اليدوي أوامر حالة خطرة أو إعادة إنشاء مؤلمة.",
            "اترك كتل moved في الكود حتى يطبقها كل صاحب حالة، ثم احذفها في تغيير لاحق منفصل. حذفها مبكرًا قبل أن يطبق زميل يعيد مشكلة الموت والولادة عنده. وثّق في طلب السحب: العناوين المنقولة وخطة تثبت صفر حذف وإنشاء بسبب النقل وحده.",
          ],
          en: [
            "You moved a resource into a module or changed count to for_each, so addresses changed. A moved block from old address to new tells Terraform the same resource relocated, so it updates state and shows a plan with no destroy and create. This is the only professional way to refactor live infrastructure; alternatives are dangerous state commands or painful recreation.",
            "Leave moved blocks in code until everyone holding state has applied, then remove them in a separate later change. Removing early before a teammate applies recreates the death-and-birth problem for them. Document in the pull request: moved addresses and a plan proving zero destroy/create from the move alone.",
          ],
        },
        code: {
          language: "hcl",
          snippet:
            '# Refactor: count list -> for_each map, without recreating servers\nmoved {\n  from = aws_instance.web[0]\n  to   = aws_instance.web["app"]\n}\nmoved {\n  from = aws_instance.web[1]\n  to   = aws_instance.web["api"]\n}\n# Plan must show: aws_instance.web[0] has moved to aws_instance.web["app"]\n# and zero destroy/create caused by the refactor itself.',
          explanation: {
            ar: "نقل عناوين معلن يحفظ الموارد الحية أثناء إعادة الهيكلة.",
            en: "Declared address moves preserving live resources during refactoring.",
          },
          expectedOutput:
            "Plan: 0 to add, 0 to change, 0 to destroy. (moves only)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: خطة النقل صفرية أو لا نقل (Tip: a move plan is zero-change or no move)",
            en: "Tip: a move plan is zero-change or no move",
          },
          body: {
            ar: "إعادة هيكلة صحيحة خطتها فارغة عدا النقل؛ أي حذف وإنشاء فيها يعني عنوانًا منسيًا يجب إصلاحه.",
            en: "A correct refactor's plan is empty except moves; any destroy/create means a forgotten address to fix.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: count لقائمة أسماء حية (Mistake: count for a live name list)",
          en: "Mistake: count for a live name list",
        },
        body: {
          ar: "حذف أوسط يزيح الفهارس ويعيد إنشاء جيران؛ المجموعات المسماة بـfor_each دائمًا.",
          en: "Middle deletion shifts indexes and recreates neighbours; named sets always with for_each.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: dynamic يخفي أكثر مما يبسّط (Mistake: dynamic hiding more than it simplifies)",
          en: "Mistake: dynamic hiding more than it simplifies",
        },
        body: {
          ar: "بيانات أعقد من الكتل المولدة تلغي مبرر الأداة؛ اكتب الكتل صراحة عندها.",
          en: "Data more complex than generated blocks cancels the tool's justification; write blocks explicitly then.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: حذف moved مبكرًا (Mistake: removing moved too early)",
          en: "Mistake: removing moved too early",
        },
        body: {
          ar: "من لم يطبق بعد سيرى موتًا وولادة؛ اتركها حتى يطبق كل أصحاب الحالة ثم احذف منفصلًا.",
          en: "Whoever has not applied yet sees death and birth; leave them until all state holders applied, then remove separately.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: من قائمة إلى خريطة (Exercise: from list to map)",
          en: "Exercise: from list to map",
        },
        prompt: {
          ar: "حوّل ثلاثة خوادم count بقائمة أسماء إلى for_each بخريطة كائنات، مع كتل moved وخطة صفرية الحذف والإنشاء.",
          en: "Convert three count servers with a name list to for_each with an object map, with moved blocks and a zero destroy/create plan.",
        },
        requirements: {
          ar: ["مفاتيح مستقرة لكل خادم.", "moved لكل عنوان قديم."],
          en: [
            "Stable keys for every server.",
            "A moved block for every old address.",
          ],
        },
        hint: {
          ar: "طابق ترتيب القائمة القديم بمفاتيح الخريطة الجديدة.",
          en: "Match the old list order to the new map keys.",
        },
        solution: {
          language: "hcl",
          code: 'resource "aws_instance" "web" {\n  for_each      = { app = "t3.small", api = "t3.medium", job = "t3.small" }\n  instance_type = each.value\n  tags = { Name = each.key }\n}\nmoved {\n  from = aws_instance.web[0]\n  to   = aws_instance.web["app"]\n}\nmoved {\n  from = aws_instance.web[1]\n  to   = aws_instance.web["api"]\n}\nmoved {\n  from = aws_instance.web[2]\n  to   = aws_instance.web["job"]\n}',
          explanation: {
            ar: "هجرة هوية آمنة من فهارس هشة إلى مفاتيح مستقرة.",
            en: "Safe identity migration from fragile indexes to stable keys.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قواعد من بيانات (Exercise: rules from data)",
          en: "Exercise: rules from data",
        },
        prompt: {
          ar: "ولّد قواعد دخول مجموعة أمان بـdynamic من خريطة خدمات، مع SSH مقيدًا بنطاق إداري وHTTPS عامًا فقط.",
          en: "Generate security group ingress rules with dynamic from a service map, SSH restricted to an admin range and only HTTPS public.",
        },
        requirements: {
          ar: ["خريطة قرارات فتح صريحة.", "لا منفذ إداري مفتوح للعالم."],
          en: [
            "An explicit opening-decision map.",
            "No admin port open to the world.",
          ],
        },
        hint: {
          ar: "العمومية حقل بيانات يراجع لا صدفة كتلة.",
          en: "Publicness is a reviewed data field, not a block accident.",
        },
        solution: {
          language: "hcl",
          code: 'dynamic "ingress" {\n  for_each = {\n    https = { port = 443, cidr = "0.0.0.0/0" }\n    ssh   = { port = 22,  cidr = "10.0.0.0/8" }\n  }\n  content {\n    description = ingress.key\n    from_port   = ingress.value.port\n    to_port     = ingress.value.port\n    protocol    = "tcp"\n    cidr_blocks = [ingress.value.cidr]\n  }\n}',
          explanation: {
            ar: "قاعدتان مولدتان بسطح فتح مقروء من البيانات.",
            en: "Two generated rules with an opening surface readable from data.",
          },
        },
      },
    ],
    takeawaysAr: [
      "count فهرس هش وfor_each مفتاح مستقر.",
      "المجموعات المسماة بـfor_each افتراضيًا دائمًا.",
      "dynamic يولّد كتلًا متداخلة من بيانات بسيطة.",
      "moved ينقل العناوين بلا حذف وإنشاء.",
      "خطة إعادة هيكلة صحيحة صفرية عدا النقل.",
    ],
    takeawaysEn: [
      "Count is a fragile index; for_each a stable key.",
      "Named sets use for_each by default, always.",
      "Dynamic generates nested blocks from simple data.",
      "Moved relocates addresses with no destroy and create.",
      "A correct refactor plan is zero except moves.",
    ],
    glossary: [
      {
        term: "تكرار عددي (Count)",
        definition: {
          ar: "تكرار عددي: نسخ بفهارس رقمية.",
          en: "Instances with numeric indexes.",
        },
      },
      {
        term: "تكرار مفتاحي (For Each)",
        definition: {
          ar: "تكرار مفتاحي: نسخ بمفاتيح مستقرة معنوية.",
          en: "Instances with stable meaningful keys.",
        },
      },
      {
        term: "كتلة ديناميكية (Dynamic Block)",
        definition: {
          ar: "كتلة ديناميكية: كتل متداخلة مولدة من بيانات.",
          en: "Nested blocks generated from data.",
        },
      },
      {
        term: "نقل عنوان (Moved Block)",
        definition: {
          ar: "نقل عنوان: إعلان انتقال مورد بلا إعادة إنشاء.",
          en: "Declaring a resource moved without recreation.",
        },
      },
      {
        term: "هوية مستقرة (Stable Identity)",
        definition: {
          ar: "هوية مستقرة: عنوان لا يتأثر بتغير الجيران.",
          en: "An address unaffected by neighbour changes.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Terraform demo: for_each stable keys\nvariable "servers" {\n  type    = map(string)\n  default = { app = "t3.small", api = "t3.medium" }\n}\nresource "random_pet" "server" {\n  for_each = var.servers\n  keepers  = { size = each.value }\n}\noutput "names" { value = { for k, v in random_pet.server : k => v.id } }',
    quiz: [
      {
        questionAr:
          "حذفت اسمًا أوسط من قائمة count فأعيد إنشاء خادم لم يتغير. السبب؟",
        questionEn:
          "You deleted a middle name from a count list and an unchanged server was recreated. Cause?",
        optionsAr: [
          "عطل مزود عشوائي",
          "انتهاء صلاحية الحالة",
          "إزاحة الفهارس غيّرت هوية الجار فاعتُبر موردًا مختلفًا",
          "خطأ في الشبكة",
        ],
        optionsEn: [
          "Random provider bug",
          "State expiry",
          "Index shifting changed the neighbour's identity so it counted as a different resource",
          "Network error",
        ],
        answer: 2,
        explanationAr: "الفهرس هوية؛ إزاحته موت وولادة عند Terraform.",
        explanationEn:
          "The index is identity; shifting it is death and birth to Terraform.",
      },
      {
        questionAr:
          "مجموعة خوادم مسماة مختلفة الأحجام تتغير عضويتها. الأسلوب الصحيح؟",
        questionEn:
          "A named server set with differing sizes and changing membership. Correct style?",
        optionsAr: [
          "count على قائمة أسماء",
          "نسخ كتلة لكل خادم يدويًا",
          "depends_on بين الخوادم",
          "for_each على خريطة كائنات بمفاتيح مستقرة",
        ],
        optionsEn: [
          "count over a name list",
          "Hand-copy a block per server",
          "depends_on between servers",
          "for_each over an object map with stable keys",
        ],
        answer: 3,
        explanationAr: "المفاتيح المستقرة تحفظ هوية الجيران عند تغير العضوية.",
        explanationEn:
          "Stable keys preserve neighbour identity when membership changes.",
      },
      {
        questionAr:
          "قواعد جدار ناري كثيرة متشابهة البنية مختلفة المنافذ والنطاقات. الأداة؟",
        questionEn:
          "Many firewall rules similar in structure, differing in ports and ranges. The tool?",
        optionsAr: [
          "كتلة dynamic تولّد القواعد من خريطة بيانات",
          "متغير لكل قاعدة",
          "حذف القواعد",
          "count على المجموعة كلها",
        ],
        optionsEn: [
          "A dynamic block generating rules from a data map",
          "A variable per rule",
          "Delete the rules",
          "count on the whole group",
        ],
        answer: 0,
        explanationAr:
          "الكتل المتداخلة المتكررة من بيانات بسيطة حالة dynamic المثالية.",
        explanationEn:
          "Repeated nested blocks from simple data are dynamic's ideal case.",
      },
      {
        questionAr:
          "نقلت موردًا حيًا إلى وحدة فعرضت الخطة حذفًا وإنشاءً. الحل المهني؟",
        questionEn:
          "You moved a live resource into a module and the plan shows destroy and create. Professional fix?",
        optionsAr: [
          "تطبيق الحذف والإنشاء",
          "كتلة moved من العنوان القديم إلى الجديد حتى تصبح الخطة صفرية",
          "حذف الحالة",
          "تحرير الحالة يدويًا",
        ],
        optionsEn: [
          "Apply the destroy and create",
          "A moved block from old address to new until the plan is zero-change",
          "Delete state",
          "Hand-edit state",
        ],
        answer: 1,
        explanationAr:
          "moved يعلن الانتقال فينقل الحالة دون مساس بالمورد الحي.",
        explanationEn:
          "Moved declares relocation, transferring state without touching the live resource.",
      },
    ],
  },
  {
    slug: "state-deep-dive",
    titleAr: "الحالة بعمق: ذاكرة Terraform وجراحتها الآمنة (State deep dive)",
    titleEn: "State deep dive: Terraform's memory and its safe surgery",
    summaryAr:
      "لماذا توجد الحالة (State) أصلًا، وبنيتها من تسلسل ونسب ومعرفات، والمقارنة الثلاثية بين الكود والحالة والواقع، واكتشاف الانحراف، وأوامر الجراحة الآمنة state list/show/mv/rm وimport blocks، ولماذا الحالة سر يجب حمايته لا ملف يشارك بلا ضابط.",
    summaryEn:
      "Why state exists at all, its structure of serial, lineage, and IDs, the three-way comparison between code, state, and reality, drift detection, safe surgery commands state list/show/mv/rm and import blocks, and why state is a secret to protect, not a file to share uncontrolled.",
    duration: "65 دقيقة",
    source: "https://developer.hashicorp.com/terraform/language/state",
    prerequisitesAr: [
      "تكرار بـfor_each وعناوين مستقرة ونقل بـmoved.",
      "قراءة خطط فيها إنشاء وتعديل واستبدال وحذف.",
      "فهم أن الحالة تربط الكود بمعرفات حقيقية.",
    ],
    prerequisitesEn: [
      "for_each repetition, stable addresses, and moved refactoring.",
      "Reading plans with create, update, replace, and destroy.",
      "Understanding state mapping code to real IDs.",
    ],
    objectivesAr: [
      "شرح وظائف الحالة: ربط وذاكرة خصائص وأداء واعتماديات.",
      "قراءة بنية الحالة: تسلسل ونسب وعناوين ومعرفات.",
      "تفسير المقارنة الثلاثية واكتشاف الانحراف بالخطة.",
      "تنفيذ جراحة آمنة: نقل وإزالة واستيراد بأوامر معلنة.",
      "حماية الحالة كسر: تشفير ووصول ونسخ احتياطي.",
    ],
    objectivesEn: [
      "Explain state functions: mapping, attribute memory, performance, dependencies.",
      "Read state structure: serial, lineage, addresses, and IDs.",
      "Interpret the three-way comparison and drift detection by plan.",
      "Perform safe surgery: move, remove, and import with declared commands.",
      "Protect state as a secret: encryption, access, and backup.",
    ],
    explanationAr: [
      "الحالة (State) ملف JSON يربط كل عنوان في كودك بمورد حقيقي: aws_instance.web هو i-0123 بخصائصه الكاملة المسجلة. بدونها لا يعرف Terraform أن المورد في الكود هو نفسه في السحابة، فينشئ نسخًا مكررة كل مرة. الحالة أيضًا ذاكرة خصائص محسوبة كالعناوين والمعرفات، ومسرّع أداء يجنب استعلام كل شيء من الصفر، وسجل اعتماديات يساعد ترتيب الحذف حتى لو حذفت الكود.",
      "بنية الحالة: رقم إصدار صيغة، وتسلسل (Serial) يزداد مع كل كتابة فيكشف الكتابات المتزامنة، ونسب (Lineage) معرف فريد يميز هذه الحالة عن أي حالة أخرى فيمنع خلط بيئات، وقائمة موارد بعناوينها ونسخها ومعرفاتها وخصائصها ومخرجات المشروع. فهم البنية يجعلك تقرأ الحالة تشخيصيًا بثقة، لا تحررها؛ التحرير اليدوي يكسر التسلسل والاتساق ويخفي أخطاءه حتى خطة كارثية.",
      "كل خطة مقارنة ثلاثية: الكود المرغوب، والحالة المسجلة، والواقع بعد تحديث (Refresh) من واجهات السحابة. اختلاف الواقع عن الحالة انحراف: مورد عُدّل يدويًا أو حُذف خارجيًا. الخطة تعرض إعادة الواقع إلى الكود افتراضيًا؛ قرارك اعتماد الانحراف في الكود أو إلغاؤه بالتطبيق. خطة دورية مجدولة بلا تطبيق هي رادار انحراف إنتاجي أساسي سنبنيه في درس CI/CD.",
      "الجراحة الآمنة بأدوات معلنة لا بمحرر: state list وshow للقراءة، وstate mv لنقل عنوان عند تعذر moved، وstate rm لإخراج مورد من الإدارة دون حذفه حقيقيًا، وكتل import لضم مورد موجود إلى الإدارة بخطة مراجعة. كل جراحة تسبقها نسخة احتياطية من الحالة وخطة تثبت النتيجة المتوقعة. والحالة سر: تحوي كلمات مرور وخصائص حساسة نصًا واضحًا، فتشفيرها وتقييد وصولها ونسخها الاحتياطي واجبات لا خيارات.",
    ],
    explanationEn: [
      "State is a JSON file mapping every address in your code to a real resource: aws_instance.web is i-0123 with its full recorded attributes. Without it Terraform cannot know the resource in code is the same one in the cloud, so it would create duplicates every time. State is also memory of computed attributes like addresses and IDs, a performance accelerator avoiding querying everything from zero, and a dependency record helping destruction order even if you delete code.",
      "State structure: a format version, a serial increasing with every write exposing concurrent writes, a lineage unique ID distinguishing this state from any other preventing environment mixing, and a resource list with addresses, instances, IDs, attributes, and project outputs. Understanding the structure lets you read state diagnostically with confidence, not edit it; hand-editing breaks serial and consistency, hiding errors until a catastrophic plan.",
      "Every plan is a three-way comparison: desired code, recorded state, and reality after refresh from cloud APIs. Reality differing from state is drift: a resource manually changed or externally deleted. The plan by default shows returning reality to code; your decision is adopting drift into code or reverting it by apply. A scheduled plan with no apply is a core production drift radar we build in the CI/CD lesson.",
      "Safe surgery uses declared tools, not an editor: state list and show for reading, state mv to move an address when moved cannot, state rm to remove a resource from management without deleting it in reality, and import blocks to bring an existing resource under management with a reviewed plan. Every surgery is preceded by a state backup and a plan proving the expected result. And state is a secret: it holds passwords and sensitive attributes in plain text, so encrypting it, restricting access, and backing it up are duties, not options.",
    ],
    sections: [
      {
        title: {
          ar: "المقارنة الثلاثية واكتشاف الانحراف (Three-way comparison and drift detection)",
          en: "Three-way comparison and drift detection",
        },
        paragraphs: {
          ar: [
            "كود يقول منفذ SSH مقيد، وحالة سجلته مقيدًا، وواقع بعد التحديث يقول مفتوح للعالم: هذا انحراف أمني تكشفه خطة واحدة. Terraform يقترح إعادة التقييد؛ قرارك تحقيق من فتحه ولماذا قبل الإلغاء أو الاعتماد. بلا حالة لا توجد ذاكرة يقارن بها، وبلا تحديث لا يوجد واقع حديث؛ الثلاثية معًا هي رادار الحقيقة.",
            "أحيانًا يكون الانحراف شرعيًا: خدمة سحابية تدير خاصية تلقائيًا كتوسع تلقائي يغير عدد نسخ. الحل ليس محاربة الواقع كل خطة، بل ignore_changes ضيق موثق لتلك الخاصية وحدها، أو إعادة تصميم الملكية. الانحراف المتكرر في كل خطة ضجيج يخفي الانحراف الحقيقي الخطر؛ عالجه تصميمًا لا تجاهلًا.",
          ],
          en: [
            "Code says SSH is restricted, state recorded it restricted, reality after refresh says open to the world: a security drift one plan exposes. Terraform proposes re-restricting; your decision is investigating who opened it and why before reverting or adopting. Without state there is no memory to compare against, and without refresh no current reality; the three together are the truth radar.",
            "Sometimes drift is legitimate: a cloud service manages an attribute automatically, like autoscaling changing instance count. The answer is not fighting reality every plan, but narrow documented ignore_changes for that attribute alone, or redesigning ownership. Recurring drift in every plan is noise hiding truly dangerous drift; treat it by design, not ignoring.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "terraform plan -refresh-only   # reality vs state only: pure drift report\n# aws_security_group.web: ingress 22 cidr 10.0.0.0/8 -> 0.0.0.0/0  (drift!)\nterraform plan                 # code vs reality: proposed correction\n# Decision: investigate who opened SSH, then apply to re-restrict,\n# or adopt into code with a reviewed security justification. Never ignore.",
          explanation: {
            ar: "خطة تحديث فقط تقرير انحراف نقي قبل قرار الاعتماد أو الإلغاء.",
            en: "A refresh-only plan is a pure drift report before the adopt-or-revert decision.",
          },
          expectedOutput:
            "Plan: 0 to add, 1 to change, 0 to destroy. (re-restrict SSH)",
        },
        table: {
          title: {
            ar: "جدول إرشاد: أي أداة جراحة حالة؟ (Decision guide: which state surgery tool?)",
            en: "Decision guide: which state surgery tool?",
          },
          headers: {
            ar: ["المهمة", "الأداة", "الأثر على الواقع"],
            en: ["Task", "Tool", "Effect on reality"],
          },
          rows: [
            {
              cellsAr: [
                "معرفة ما يُدار وخصائصه",
                "state list / show",
                "قراءة فقط، صفر أثر",
              ],
              cellsEn: [
                "Know what is managed and its attributes",
                "state list / show",
                "Read only, zero effect",
              ],
            },
            {
              cellsAr: [
                "إعادة تسمية أو نقل عنوان",
                "moved block",
                "نقل حالة، صفر مساس بالواقع",
              ],
              cellsEn: [
                "Rename or move an address",
                "moved block",
                "State move, zero reality touch",
              ],
            },
            {
              cellsAr: [
                "إخراج من الإدارة دون حذف",
                "removed block / state rm",
                "يبقى حقيقيًا غير مدار",
              ],
              cellsEn: [
                "Remove from management without deleting",
                "removed block / state rm",
                "Stays real, unmanaged",
              ],
            },
            {
              cellsAr: [
                "ضم موجود إلى الإدارة",
                "import block",
                "يُدار من الآن بخطة مراجعة",
              ],
              cellsEn: [
                "Bring existing under management",
                "import block",
                "Managed from now, reviewed plan",
              ],
            },
            {
              cellsAr: [
                "إصلاح حالة تالفة",
                "نسخة احتياطية ثم أوامر معلنة",
                "آخر ملاذ موثق بعناية",
              ],
              cellsEn: [
                "Repair damaged state",
                "Backup, then declared commands",
                "Documented last resort",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: انحراف أمني تحقيق لا إلغاء صامت (Security: security drift is investigation, not silent revert)",
            en: "Security: security drift is investigation, not silent revert",
          },
          body: {
            ar: "منفذ فتح يدويًا قد يكون اختراقًا أو إصلاحًا عاجلًا؛ حقق في السبب قبل أن تمسح الدليل بالتطبيق.",
            en: "A manually opened port may be compromise or urgent fix; investigate the cause before erasing evidence by applying.",
          },
        },
      },
      {
        title: {
          ar: "الاستيراد: ضم الموجود إلى الإدارة (Import: bringing existing under management)",
          en: "Import: bringing existing under management",
        },
        paragraphs: {
          ar: [
            "بنية بنيت يدويًا لسنوات لا تُهدم لتبدأ من الصفر؛ تُستورد. كتل import تعلن عنوانًا ومعرفًا حقيقيًا، وخطة تعرض ما سيُضم وما فروق الكود عن الواقع، وتوليد إعداد مساعد ينتج كتل موارد أولية تراجعها وتكملها. الهدف خطة صفرية بعد الاستيراد: كود يصف الواقع كما هو قبل أي تحسين.",
            "استورد على دفعات صغيرة بحدود مسؤولية: شبكة ثم أمان ثم حوسبة، مع خطة صفرية بعد كل دفعة. محاولة استيراد كل شيء دفعة واحدة تنتج خطة عملاقة لا تراجع بثقة. وبعد الاستيراد يبدأ التحسين التدريجي بالكود كأي بنية مدارة؛ الاستيراد بداية انضباط لا نهاية مشروع.",
          ],
          en: [
            "Infrastructure built manually for years is not demolished to start from zero; it is imported. Import blocks declare an address and a real ID, a plan shows what will be adopted and code-versus-reality differences, and generated configuration produces initial resource blocks you review and complete. The goal is a zero plan after import: code describing reality as it is before any improvement.",
            "Import in small batches by responsibility boundary: network, then security, then compute, with a zero plan after each batch. Importing everything at once produces a giant plan nobody reviews confidently. After import, gradual improvement by code begins like any managed infrastructure; import is the start of discipline, not the end of a project.",
          ],
        },
        code: {
          language: "hcl",
          snippet:
            'import {\n  to = aws_vpc.main\n  id = "vpc-0123456789abcdef0"   # existing hand-built VPC\n}\n\nimport {\n  to = aws_s3_bucket.logs\n  id = "sanad-logs-prod"\n}\n# terraform plan -generate-config-out=generated.tf\n# Review generated blocks, complete them, iterate until plan is empty:\n# "No changes" = code now truthfully describes reality.',
          explanation: {
            ar: "استيراد معلن بخطة مراجعة وهدف خطة صفرية بعد الضم.",
            en: "Declared import with a reviewed plan and a zero-plan goal after adoption.",
          },
          expectedOutput:
            "Plan: 2 to import, 0 to add, 0 to change, 0 to destroy.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: خطة صفرية بعد كل دفعة استيراد (Tip: zero plan after each import batch)",
            en: "Tip: zero plan after each import batch",
          },
          body: {
            ar: "لا تحسّن أثناء الاستيراد؛ صف الواقع كما هو أولًا ثم حسّن بتغييرات منفصلة مراجعة.",
            en: "Do not improve during import; describe reality as it is first, then improve in separate reviewed changes.",
          },
        },
      },
      {
        title: {
          ar: "الحالة سر ونسخة احتياطية (State as secret and backup)",
          en: "State as secret and backup",
        },
        paragraphs: {
          ar: [
            "الحالة تحوي كل خصائص الموارد بما فيها كلمات مرور ومفاتيح مولدة وعناوين داخلية؛ من يقرأها يعرف خريطة بنيتك وأسرارها. لذلك: تخزين مشفر، وصول بأقل امتياز، سجل وصول، ونسخ احتياطية بإصدارات تتيح العودة لنقطة سليمة. حالة محلية على لابتوب بلا نسخ مخاطرة مهنية لا بساطة.",
            "قبل أي جراحة: terraform state pull إلى ملف مؤرخ محمي، وخطة متوقعة مكتوبة، وتنفيذ، وخطة تحقق بعدها. إن ساءت النتيجة تعود بالنسخة بأمر state push بحذر شديد وتوثيق. الجراحة بلا نسخة احتياطية مقامرة بذاكرة البنية كلها.",
          ],
          en: [
            "State holds all resource attributes including passwords, generated keys, and internal addresses; whoever reads it knows your infrastructure map and its secrets. Therefore: encrypted storage, least-privilege access, access logging, and versioned backups allowing return to a sound point. Local state on a laptop with no backup is professional risk, not simplicity.",
            "Before any surgery: terraform state pull to a dated protected file, a written expected plan, execution, and a verification plan after. If the result goes wrong, return with state push under extreme care and documentation. Surgery without a backup gambles the whole infrastructure memory.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "terraform state pull > state-backup-$(date +%F-%H%M).json  # protect this file\nterraform state list\nterraform state rm aws_instance.legacy   # unmanaged, still running in reality\nterraform plan                           # verify: no surprise destroy/create",
          explanation: {
            ar: "نسخة مؤرخة قبل الجراحة وخطة تحقق بعدها دائمًا.",
            en: "A dated backup before surgery and a verification plan after, always.",
          },
          expectedOutput:
            "Removed aws_instance.legacy (still exists in reality, now unmanaged)",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: state rm لا يحذف الواقع (Warning: state rm does not delete reality)",
            en: "Warning: state rm does not delete reality",
          },
          body: {
            ar: "المورد يبقى يعمل ويكلف بلا إدارة؛ وثّق مالكه الجديد أو احذفه صراحة إن كان ذلك القصد.",
            en: "The resource keeps running and costing unmanaged; document its new owner or delete it explicitly if that is the intent.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحرير الحالة بمحرر نصوص (Mistake: editing state in a text editor)",
          en: "Mistake: editing state in a text editor",
        },
        body: {
          ar: "يكسر التسلسل والاتساق ويخفي أخطاءه حتى خطة كارثية؛ الجراحة بأوامر معلنة ونسخة احتياطية فقط.",
          en: "It breaks serial and consistency, hiding errors until a catastrophic plan; surgery only with declared commands and a backup.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مشاركة حالة محلية عبر Git (Mistake: sharing local state through Git)",
          en: "Mistake: sharing local state through Git",
        },
        body: {
          ar: "أسرار في التاريخ وكتابات متزامنة متصارعة؛ الحالة البعيدة المقفلة هي الحل الجماعي.",
          en: "Secrets in history and conflicting concurrent writes; locked remote state is the team answer.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: تجاهل انحراف متكرر (Mistake: ignoring recurring drift)",
          en: "Mistake: ignoring recurring drift",
        },
        body: {
          ar: "ضجيج كل خطة يخفي انحرافًا خطرًا؛ عالج الملكية أو ignore_changes ضيقًا موثقًا.",
          en: "Noise in every plan hides dangerous drift; fix ownership or narrow documented ignore_changes.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تقرير انحراف (Exercise: drift report)",
          en: "Exercise: drift report",
        },
        prompt: {
          ar: "غيّر ملفًا محليًا مدارًا يدويًا ثم شغّل خطة تحديث فقط وخطة كاملة، ووثق قرار اعتماد أو إلغاء مبررًا.",
          en: "Manually change a managed local file, then run refresh-only and full plans, documenting a justified adopt-or-revert decision.",
        },
        requirements: {
          ar: [
            "فرق واضح بين تقرير الانحراف وخطة التصحيح.",
            "قرار مبرر لا إلغاء تلقائي صامت.",
          ],
          en: [
            "Clear difference between drift report and correction plan.",
            "A justified decision, not silent automatic revert.",
          ],
        },
        hint: {
          ar: "الملف المحلي مختبر آمن لمحاكاة انحراف سحابي.",
          en: "The local file is a safe lab simulating cloud drift.",
        },
        solution: {
          language: "bash",
          code: 'echo "manual edit" >> welcome.txt\nterraform plan -refresh-only   # drift: content differs from state\nterraform plan                 # correction: restore coded content\nterraform apply                # decision: REVERT (code is source of truth)\nterraform plan                 # clean again',
          explanation: {
            ar: "انحراف مكشوف وقرار إلغاء مبرر وعودة للتقارب.",
            en: "Drift exposed, justified revert decision, return to convergence.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: استيراد مورد محلي (Exercise: import a local resource)",
          en: "Exercise: import a local resource",
        },
        prompt: {
          ar: "أنشئ ملفًا يدويًا خارج Terraform ثم ضمه بكتلة import وخطة مراجعة حتى خطة صفرية.",
          en: "Create a file manually outside Terraform, then adopt it with an import block and reviewed plan to a zero plan.",
        },
        requirements: {
          ar: ["كتلة import بعنوان ومعرف صحيحين.", "خطة صفرية بعد الضم موثقة."],
          en: [
            "An import block with correct address and ID.",
            "A documented zero plan after adoption.",
          ],
        },
        hint: {
          ar: "معرف local_file هو اسم الملف نفسه.",
          en: "A local_file ID is the filename itself.",
        },
        solution: {
          language: "hcl",
          code: 'import {\n  to = local_file.adopted\n  id = "adopted.txt"\n}\nresource "local_file" "adopted" {\n  filename = "adopted.txt"\n  content  = "created by hand, now managed"\n}\n# plan: 1 to import; then iterate code until "No changes"',
          explanation: {
            ar: "ضم موجود إلى الإدارة دون إعادة إنشائه.",
            en: "Adopting existing into management without recreating it.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الحالة ربط وذاكرة خصائص وسجل اعتماديات.",
      "تسلسل ونسب يكشفان التزامن وخلط البيئات.",
      "الخطة مقارنة ثلاثية تكشف الانحراف.",
      "جراحة بأوامر معلنة ونسخة احتياطية قبلها.",
      "الحالة سر مشفر مقيد الوصول منسوخ احتياطيًا.",
    ],
    takeawaysEn: [
      "State is mapping, attribute memory, and dependency record.",
      "Serial and lineage expose concurrency and environment mixing.",
      "A plan is a three-way comparison exposing drift.",
      "Surgery with declared commands and a backup before.",
      "State is an encrypted, access-restricted, backed-up secret.",
    ],
    glossary: [
      {
        term: "حالة (State)",
        definition: {
          ar: "حالة: ذاكرة ربط الكود بالموارد الحقيقية.",
          en: "Memory mapping code to real resources.",
        },
      },
      {
        term: "تسلسل (Serial)",
        definition: {
          ar: "تسلسل: عداد كتابات يكشف التزامن.",
          en: "A write counter exposing concurrency.",
        },
      },
      {
        term: "نسب (Lineage)",
        definition: {
          ar: "نسب: معرف فريد يميز حالة عن غيرها.",
          en: "A unique ID distinguishing one state from another.",
        },
      },
      {
        term: "تحديث (Refresh)",
        definition: {
          ar: "تحديث: قراءة الواقع الحالي من السحابة.",
          en: "Reading current reality from the cloud.",
        },
      },
      {
        term: "استيراد (Import)",
        definition: {
          ar: "استيراد: ضم موجود إلى إدارة Terraform.",
          en: "Bringing existing under Terraform management.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Terraform demo: state commands (read-only here)\n# terraform state list\n# terraform state show local_file.welcome\n# terraform plan -refresh-only   # pure drift report\nresource "local_file" "welcome" {\n  filename = "${path.module}/welcome.txt"\n  content  = "managed content; manual edits are drift"\n}',
    quiz: [
      {
        questionAr:
          "حذفت ملف الحالة وموارد الإنتاج تعمل. ماذا يحدث في الخطة التالية؟",
        questionEn:
          "You deleted state while production resources run. What happens in the next plan?",
        optionsAr: [
          "لا شيء، يكتشفها تلقائيًا كلها",
          "تُحذف الموارد الحقيقية",
          "تتجدد الحالة من الكود وحده",
          "يرى Terraform الموارد غير موجودة فيقترح إنشاء نسخ مكررة فوق يتامى حقيقيين",
        ],
        optionsEn: [
          "Nothing, it auto-discovers them all",
          "Real resources get deleted",
          "State regenerates from code alone",
          "Terraform sees resources as nonexistent and proposes duplicates above real orphans",
        ],
        answer: 3,
        explanationAr: "بلا ذاكرة ربط لا يعرف الكود موارده الحقيقية.",
        explanationEn:
          "Without mapping memory, code does not know its real resources.",
      },
      {
        questionAr:
          "منفذ SSH مفتوح للعالم في الواقع ومقيد في الكود والحالة. اسم الظاهرة وخطوتك الأولى؟",
        questionEn:
          "SSH open to the world in reality, restricted in code and state. Name and first step?",
        optionsAr: [
          "انحراف أمني؛ تحقيق في من فتحه ولماذا قبل الإلغاء أو الاعتماد",
          "خطأ مزود؛ تجاهله",
          "تقارب؛ طبّق فورًا صامتًا",
          "استبدال؛ احذف المورد",
        ],
        optionsEn: [
          "Security drift; investigate who opened it and why before reverting or adopting",
          "Provider bug; ignore it",
          "Convergence; apply silently at once",
          "Replacement; delete the resource",
        ],
        answer: 0,
        explanationAr: "الانحراف الأمني قد يكون اختراقًا؛ الدليل قبل المسح.",
        explanationEn:
          "Security drift may be compromise; evidence before erasure.",
      },
      {
        questionAr:
          "تريد إخراج خادم قديم من الإدارة مع بقائه يعمل مؤقتًا. الأداة؟",
        questionEn:
          "You want a legacy server out of management while it keeps running temporarily. The tool?",
        optionsAr: [
          "terraform destroy",
          "removed block أو state rm مع توثيق مالكه الجديد",
          "حذف الحالة",
          "تحرير الحالة يدويًا",
        ],
        optionsEn: [
          "terraform destroy",
          "A removed block or state rm, documenting its new owner",
          "Delete state",
          "Hand-edit state",
        ],
        answer: 1,
        explanationAr: "الإخراج من الإدارة يبقي الواقع؛ الحذف الشامل يقتله.",
        explanationEn:
          "Removing from management keeps reality; destroy kills it.",
      },
      {
        questionAr: "لماذا الحالة سر رغم sensitive في المتغيرات؟",
        questionEn: "Why is state a secret despite sensitive variables?",
        optionsAr: [
          "لأنها ملف كبير",
          "لأن اسمها مخيف",
          "تحفظ كل الخصائص نصًا واضحًا بما فيها الأسرار وخريطة البنية",
          "ليست سرًا إطلاقًا",
        ],
        optionsEn: [
          "Because it is a large file",
          "Because its name is scary",
          "It stores all attributes in plain text including secrets and the infrastructure map",
          "It is not a secret at all",
        ],
        answer: 2,
        explanationAr: "sensitive يخفي من الشاشة فقط؛ الحالة ذاكرة كاملة.",
        explanationEn:
          "Sensitive hides from screen only; state is complete memory.",
      },
    ],
  },
  {
    slug: "remote-backends-locking",
    titleAr:
      "الخلفيات البعيدة والقفل وبيئات منفصلة (Remote backends, locking, and separate environments)",
    titleEn: "Remote backends, locking, and separate environments",
    summaryAr:
      "نقل الحالة من لابتوب إلى خلفية بعيدة (Backend) مشفرة مقفلة مشتركة: S3 مع قفل، وGCS، وAzure Blob، وHCP Terraform، ومشكلة الإقلاع الأولى (Bootstrap)، والإعداد الجزئي للخلفية، ومساحات العمل (Workspaces) وحدودها مقابل حالات وحسابات منفصلة للبيئات.",
    summaryEn:
      "Moving state from a laptop to an encrypted, locked, shared remote backend: S3 with locking, GCS, Azure Blob, and HCP Terraform; the bootstrap problem; partial backend configuration; and workspaces with their limits versus separate states and accounts for environments.",
    duration: "65 دقيقة",
    source: "https://developer.hashicorp.com/terraform/language/backend",
    prerequisitesAr: [
      "حالة محلية وفهم بنيتها وحساسيتها وجراحتها.",
      "فكرة تخزين كائنات سحابي وصلاحيات وصول أساسية.",
      "عمل جماعي بطلبات سحب ومراجعات.",
    ],
    prerequisitesEn: [
      "Local state with its structure, sensitivity, and surgery understood.",
      "A basic idea of cloud object storage and access permissions.",
      "Team work with pull requests and reviews.",
    ],
    objectivesAr: [
      "اختيار خلفية بعيدة مناسبة لمزودك وفريقك.",
      "حل مشكلة الإقلاع: إنشاء مخزن الحالة قبل استخدامه.",
      "شرح قفل الحالة ومنع الكتابات المتزامنة المتصارعة.",
      "استخدام إعداد خلفية جزئي لبيئات متعددة بأمان.",
      "الحكم على workspaces مقابل حالات وحسابات منفصلة.",
    ],
    objectivesEn: [
      "Choose a remote backend fitting your provider and team.",
      "Solve bootstrap: creating the state store before using it.",
      "Explain state locking preventing conflicting concurrent writes.",
      "Use partial backend configuration for multiple environments safely.",
      "Judge workspaces versus separate states and accounts.",
    ],
    explanationAr: [
      "حالة على لابتوب واحد تعني فريقًا أعمى: لا مشاركة، لا قفل، لا نسخ، وأسرار على قرص فردي. الخلفية البعيدة (Backend) تنقل الحالة إلى مخزن مشترك مشفر: S3 في AWS، وGCS في Google، وBlob في Azure، أو HCP Terraform المدارة. عندها يعمل الفريق وCI على ذاكرة واحدة متسقة، وتصبح الحالة أصلًا مؤسسيًا محميًا لا ملفًا شخصيًا.",
      "القفل (Locking) يمنع كارثة الكتابة المتزامنة: مهندسان يطبقان معًا فيكتب كل منهما حالة لا تعرف عمل الآخر فتضيع موارد من الذاكرة. الخلفية تمنح قفلًا حصريًا أثناء العمليات؛ من يأتي ثانيًا ينتظر أو يفشل برسالة واضحة بمالك القفل ووقته. قفل عالق بعد انهيار عملية يُفك بـforce-unlock بحذر شديد بعد التأكد أن لا عملية حية تعمل فعلًا.",
      "مشكلة الإقلاع (Bootstrap): مخزن الحالة نفسه بنية تحتاج إنشاءً، لكن Terraform يحتاجه قبل أول حالة. الحل مشروع إقلاع صغير منفصل بحالة محلية مؤقتة ينشئ المخزن والقفل والتشفير والصلاحيات، ثم تهاجر حالته هو أيضًا أو توثق كاستثناء وحيد محمي. بديل عملي إنشاء المخزن بأدوات سحابية موثقة مرة واحدة. المهم ألا يبقى مخزن الحالة نفسه بلا مالك ولا حماية.",
      "مساحات العمل (Workspaces) حالات متعددة لنفس الكود بأسماء، مغرية لبيئات dev وprod. لكنها تتشارك حسابًا وصلاحيات وحدود خطأ واحدة، واسم المساحة المنسي قد يطبق على إنتاج بظنها تطويرًا. الممارسة الإنتاجية الأقوى: حالة منفصلة لكل بيئة، وحساب أو اشتراك أو مشروع سحابي منفصل للإنتاج، وإعداد خلفية جزئي يمرر ملف بيئة عند init. الفصل الحقيقي حدود صلاحيات لا أسماء.",
    ],
    explanationEn: [
      "State on one laptop means a blind team: no sharing, no locking, no backup, secrets on an individual disk. A remote backend moves state to shared encrypted storage: S3 on AWS, GCS on Google, Blob on Azure, or managed HCP Terraform. Then team and CI work on one consistent memory, and state becomes a protected organizational asset, not a personal file.",
      "Locking prevents the concurrent-write disaster: two engineers apply together, each writing state ignorant of the other's work, and resources vanish from memory. The backend grants an exclusive lock during operations; whoever comes second waits or fails with a clear message naming lock owner and time. A stuck lock after a crashed process is released with force-unlock under extreme care after confirming no live process truly runs.",
      "The bootstrap problem: the state store itself is infrastructure needing creation, but Terraform needs it before the first state. The answer is a small separate bootstrap project with temporary local state creating the store, lock, encryption, and permissions, then migrating its own state too or documenting it as a sole protected exception. A practical alternative is creating the store with documented cloud tools once. What matters is the state store itself never remains ownerless and unprotected.",
      "Workspaces are multiple named states for the same code, tempting for dev and prod environments. But they share one account, permissions, and error boundary, and a forgotten workspace name can apply to production believing it is development. Stronger production practice: separate state per environment, a separate cloud account, subscription, or project for production, and partial backend configuration passing an environment file at init. Real separation is permission boundaries, not names.",
    ],
    sections: [
      {
        title: {
          ar: "خلفية S3 مقفلة مشفرة بإصدارات (Locked, encrypted, versioned S3 backend)",
          en: "Locked, encrypted, versioned S3 backend",
        },
        paragraphs: {
          ar: [
            "مثال AWS النموذجي: مخزن S3 بإصدارات ملفات تتيح العودة لحالة سابقة، وتشفير خادمي، وحظر وصول عام، وقفل عبر ملف قفل S3 الأصلي في الإصدارات الحديثة أو جدول DynamoDB في الإعدادات الأقدم. الصلاحيات بأقل امتياز: من يقرأ الحالة يقرأ الأسرار، فعامل إذن المخزن كإذن إنتاج كامل.",
            "إعداد الخلفية جزئيًا: كتلة backend فارغة في الكود وملف إعداد لكل بيئة يمرر عند init بـ-backend-config. هكذا نفس الكود يخدم بيئات بحالات منفصلة دون تحرير ملفات عند كل تبديل، ودون أسرار في الكود. وثّق أمر init لكل بيئة في README حتى لا يخمّن أحد وجهة حالته.",
          ],
          en: [
            "The typical AWS example: an S3 bucket with file versioning allowing return to a prior state, server-side encryption, public access blocked, and locking via native S3 lockfile in recent versions or a DynamoDB table in older setups. Least-privilege permissions: whoever reads state reads secrets, so treat bucket permission as full production permission.",
            "Partial backend configuration: an empty backend block in code and a per-environment config file passed at init with -backend-config. Thus the same code serves environments with separate states without editing files at each switch, and no secrets in code. Document the init command per environment in the README so nobody guesses their state destination.",
          ],
        },
        code: {
          language: "hcl",
          snippet:
            'terraform {\n  backend "s3" {}   # partial config: values come from -backend-config files\n}\n\n# env/prod.backend.hcl  (committed: no secrets, just locations)\n# bucket       = "sanad-tfstate-prod"\n# key          = "platform/terraform.tfstate"\n# region       = "eu-west-1"\n# encrypt      = true\n# use_lockfile = true\n#\n# terraform init -backend-config=env/prod.backend.hcl\n# terraform init -backend-config=env/staging.backend.hcl -reconfigure',
          explanation: {
            ar: "خلفية جزئية تفصل الكود عن مواقع حالات البيئات.",
            en: "Partial backend separating code from environment state locations.",
          },
          expectedOutput: 'Successfully configured the backend "s3"!',
        },
        table: {
          title: {
            ar: "جدول إرشاد: أي خلفية لفريقك؟ (Decision guide: which backend for your team?)",
            en: "Decision guide: which backend for your team?",
          },
          headers: {
            ar: ["الخلفية", "تناسب", "ملاحظة"],
            en: ["Backend", "Fits", "Note"],
          },
          rows: [
            {
              cellsAr: ["S3 + قفل", "فرق AWS", "إصدارات وتشفير وقفل أصلي حديث"],
              cellsEn: [
                "S3 + lock",
                "AWS teams",
                "Versioning, encryption, modern native lock",
              ],
            },
            {
              cellsAr: ["GCS", "فرق Google Cloud", "قفل مدمج وإصدارات كائنات"],
              cellsEn: [
                "GCS",
                "Google Cloud teams",
                "Built-in locking and object versioning",
              ],
            },
            {
              cellsAr: ["Azure Blob", "فرق Azure", "قفل بعقود إيجار الكائنات"],
              cellsEn: ["Azure Blob", "Azure teams", "Locking via blob leases"],
            },
            {
              cellsAr: [
                "HCP Terraform",
                "فرق تريد إدارة جاهزة",
                "تشغيل بعيد وسياسات وواجهة فريق",
              ],
              cellsEn: [
                "HCP Terraform",
                "Teams wanting managed service",
                "Remote runs, policies, team UI",
              ],
            },
            {
              cellsAr: [
                "محلية",
                "تعلم وتجربة فردية فقط",
                "لا فريق ولا إنتاج أبدًا",
              ],
              cellsEn: [
                "Local",
                "Learning and solo experiments only",
                "Never team or production",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: إذن مخزن الحالة إذن إنتاج (Security: state bucket permission is production permission)",
            en: "Security: state bucket permission is production permission",
          },
          body: {
            ar: "قارئ الحالة يرى الأسرار وخريطة البنية؛ أقل امتياز وتشفير وسجل وصول وحظر عام بلا استثناء.",
            en: "A state reader sees secrets and the infrastructure map; least privilege, encryption, access logging, and public block without exception.",
          },
        },
      },
      {
        title: {
          ar: "الإقلاع والهجرة إلى البعيد (Bootstrap and migrating to remote)",
          en: "Bootstrap and migrating to remote",
        },
        paragraphs: {
          ar: [
            "مشروع إقلاع صغير ينشئ مخزن الحالة بخصائصه الأمنية كاملة: إصدارات وتشفير وحظر عام وصلاحيات وقفل، بحالة محلية مؤقتة محمية. ثم المشروع الرئيسي يضيف كتلة backend ويشغّل init فيعرض هجرة الحالة المحلية إلى البعيدة؛ توافق بعد نسخة احتياطية وتتحقق بخطة فارغة. الهجرة لحظة حساسة تنفذ بهدوء وتوثيق لا بين اجتماعين.",
            "بعد الهجرة احذف الحالة المحلية من القرص ومن أي نسخ متداولة، ووثق أن البعيدة هي الوحيدة. حالة محلية منسية قديمة قد يعيدها أحدهم خطأً فتتراجع الذاكرة أسابيع. واختبر استعادة إصدار سابق من المخزن في بيئة تدريب قبل أن تحتاجها في حادث حقيقي.",
          ],
          en: [
            "A small bootstrap project creates the state store with full security properties: versioning, encryption, public block, permissions, and locking, with temporary protected local state. Then the main project adds a backend block and runs init, offering migration of local state to remote; approve after a backup and verify with an empty plan. Migration is a sensitive moment executed calmly with documentation, not between meetings.",
            "After migration delete local state from disk and any circulating copies, documenting that remote is the only one. A forgotten old local state restored by mistake rolls memory back weeks. Test restoring a prior version from the store in a training environment before needing it in a real incident.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# 1) bootstrap project (temporary local state, protected):\n#    creates bucket + versioning + encryption + public block + lock\n# 2) main project: add backend block, then migrate:\nterraform state pull > pre-migration-backup.json\nterraform init -backend-config=env/prod.backend.hcl   # offers state migration\nterraform plan   # must be empty: same memory, new home\n# 3) delete local terraform.tfstate copies; remote is now the only truth",
          explanation: {
            ar: "هجرة حالة موثقة بنسخة احتياطية وتحقق بخطة فارغة.",
            en: "Documented state migration with backup and empty-plan verification.",
          },
          expectedOutput: "No changes. (state migrated, memory intact)",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قفل عالق لا يُكسر بالعجلة (Warning: a stuck lock is not broken in haste)",
            en: "Warning: a stuck lock is not broken in haste",
          },
          body: {
            ar: "force-unlock أثناء عملية حية يفتح باب كتابة متزامنة مدمرة؛ تأكد من موت العملية ومالك القفل أولًا.",
            en: "Force-unlock during a live operation opens destructive concurrent writing; confirm the process is dead and identify the lock owner first.",
          },
        },
      },
      {
        title: {
          ar: "بيئات منفصلة فصلًا حقيقيًا (Truly separate environments)",
          en: "Truly separate environments",
        },
        paragraphs: {
          ar: [
            "بيئة إنتاج تستحق حسابًا سحابيًا منفصلًا بصلاحياتها وفواتيرها وحدود معدلاتها، وحالة منفصلة، وبيانات اعتماد منفصلة في CI. خطأ في تطوير عندها لا يمس إنتاجًا بحدود مزود لا بوعود انتباه. نفس الكود والوحدات تخدم البيئات بملفات متغيرات وخلفية مختلفة؛ التطابق بالكود والفصل بالحدود.",
            "مساحات العمل ليست شرًا مطلقًا: نسخ مؤقتة قصيرة العمر لاختبار تغيير في حساب تطوير حالة مشروعة. الخطر تسميتها فصل بيئات إنتاج. اسأل دائمًا: لو أخطأت وطبقت على الهدف الخاطئ، ما الذي يوقفني؟ إن كان الجواب انتباهي فقط فالفصل وهمي.",
          ],
          en: [
            "A production environment deserves a separate cloud account with its permissions, billing, and rate limits, separate state, and separate CI credentials. A development mistake then cannot touch production by provider boundaries, not promises of attention. The same code and modules serve environments with different variable and backend files; sameness by code, separation by boundaries.",
            "Workspaces are not absolute evil: short-lived temporary copies to test a change in a development account are a legitimate case. The danger is calling them production environment separation. Always ask: if I err and apply to the wrong target, what stops me? If the answer is only my attention, the separation is illusory.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Same code, real boundaries:\n#   accounts:  sanad-dev  |  sanad-staging  |  sanad-prod   (separate credentials)\n#   states:    dev bucket |  staging bucket |  prod bucket  (separate locks)\n#   init:      -backend-config=env/<env>.backend.hcl\n#   vars:      -var-file=env/<env>.tfvars\n# A dev mistake physically cannot write prod state or prod resources.",
          explanation: {
            ar: "فصل بحدود مزود وحالة واعتماد لا بأسماء مساحات.",
            en: "Separation by provider, state, and credential boundaries, not workspace names.",
          },
          expectedOutput:
            "prod state untouched by dev apply (different account)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر الاستعادة قبل الحادث (Tip: test restore before the incident)",
            en: "Tip: test restore before the incident",
          },
          body: {
            ar: "إصدارات المخزن لا تنفع إن لم تمارس استعادتها؛ تدريب استعادة ربع سنوي في بيئة آمنة.",
            en: "Store versioning is useless if restore is unpractised; quarterly restore drills in a safe environment.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حالة إنتاج على لابتوب (Mistake: production state on a laptop)",
          en: "Mistake: production state on a laptop",
        },
        body: {
          ar: "لا مشاركة ولا قفل ولا نسخ وأسرار على قرص فردي؛ خلفية بعيدة مقفلة مشفرة من أول يوم فريق.",
          en: "No sharing, locking, or backup, secrets on an individual disk; locked encrypted remote backend from the first team day.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: workspaces فصل إنتاج (Mistake: workspaces as production separation)",
          en: "Mistake: workspaces as production separation",
        },
        body: {
          ar: "حساب وصلاحيات واحدة واسم منسي يطبق على إنتاج؛ الفصل حسابات وحالات واعتماد منفصل.",
          en: "One account and permissions, and a forgotten name applies to production; separation is accounts, states, and credentials.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: مخزن حالة بلا إصدارات (Mistake: state store without versioning)",
          en: "Mistake: state store without versioning",
        },
        body: {
          ar: "كتابة خاطئة واحدة بلا عودة؛ الإصدارات والنسخ الاحتياطي شبكة أمان ذاكرة البنية.",
          en: "One bad write with no return; versioning and backup are the infrastructure memory safety net.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تصميم خلفية فريق (Exercise: design a team backend)",
          en: "Exercise: design a team backend",
        },
        prompt: {
          ar: "صمم خلفية بعيدة لفريق AWS بثلاث بيئات: مخازن وقفل وتشفير وصلاحيات وإعداد جزئي وأوامر init موثقة.",
          en: "Design a remote backend for an AWS team with three environments: stores, locking, encryption, permissions, partial config, and documented init commands.",
        },
        requirements: {
          ar: ["فصل حساب أو مخزن لكل بيئة.", "صلاحيات أقل امتياز مبررة."],
          en: [
            "Account or store separation per environment.",
            "Justified least-privilege permissions.",
          ],
        },
        hint: {
          ar: "عامل إذن الحالة كإذن إنتاج كامل.",
          en: "Treat state permission as full production permission.",
        },
        solution: {
          language: "hcl",
          code: 'terraform {\n  backend "s3" {}  # partial; per-env files below\n}\n# env/prod.backend.hcl:\n# bucket = "sanad-tfstate-prod"  key = "platform/terraform.tfstate"\n# region = "eu-west-1"  encrypt = true  use_lockfile = true\n# Bucket policy: platform team + CI role only, TLS required,\n# versioning on, public access blocked, access logging on.',
          explanation: {
            ar: "تصميم خلفية بفصل بيئات وحماية حالة كاملة.",
            en: "Backend design with environment separation and full state protection.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: محاكاة قفل متصارع (Exercise: simulate lock contention)",
          en: "Exercise: simulate lock contention",
        },
        prompt: {
          ar: "مهندسان يطبقان معًا على حالة مقفلة: وثق ما يراه الثاني، ومتى يكون force-unlock مشروعًا ومتى يكون كارثة.",
          en: "Two engineers apply together on locked state: document what the second sees, and when force-unlock is legitimate versus disaster.",
        },
        requirements: {
          ar: ["رسالة قفل بمالك ووقت مفسرة.", "شروط كسر قفل آمنة صريحة."],
          en: [
            "Lock message with owner and time explained.",
            "Explicit safe lock-breaking conditions.",
          ],
        },
        hint: {
          ar: "القفل حماية لا إزعاج؛ كسره قرار تحقيق.",
          en: "The lock is protection, not annoyance; breaking it is an investigation decision.",
        },
        solution: {
          language: "bash",
          code: "# Engineer B runs apply while A holds the lock:\n# Error: Error acquiring the state lock\n#   Lock Info: ID: abc-123  Who: a@ci  Created: 2026-12-28T10:00:00Z\n# Correct: wait for A, or confirm A's process is dead, then:\nterraform force-unlock abc-123   # only after confirming no live operation\nterraform plan                   # verify memory consistency after",
          explanation: {
            ar: "تصارع قفل موثق وشروط كسر آمنة بعد تحقق.",
            en: "Documented lock contention and safe breaking conditions after verification.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الحالة البعيدة ذاكرة فريق واحدة متسقة.",
      "القفل يمنع كتابات متزامنة مدمرة للذاكرة.",
      "الإقلاع مشروع صغير ينشئ مخزن الحالة بحماية.",
      "إعداد جزئي يفصل الكود عن مواقع البيئات.",
      "فصل البيئات حسابات وحالات لا أسماء مساحات.",
    ],
    takeawaysEn: [
      "Remote state is one consistent team memory.",
      "Locking prevents memory-destroying concurrent writes.",
      "Bootstrap is a small project creating the protected state store.",
      "Partial config separates code from environment locations.",
      "Environment separation is accounts and states, not workspace names.",
    ],
    glossary: [
      {
        term: "خلفية بعيدة (Remote Backend)",
        definition: {
          ar: "خلفية بعيدة: مخزن حالة مشترك مشفر مقفل.",
          en: "Shared encrypted locked state storage.",
        },
      },
      {
        term: "قفل حالة (State Locking)",
        definition: {
          ar: "قفل حالة: منع كتابة متزامنة متصارعة.",
          en: "Preventing conflicting concurrent writes.",
        },
      },
      {
        term: "إقلاع (Bootstrap)",
        definition: {
          ar: "إقلاع: إنشاء مخزن الحالة قبل استخدامه.",
          en: "Creating the state store before using it.",
        },
      },
      {
        term: "إعداد جزئي (Partial Configuration)",
        definition: {
          ar: "إعداد جزئي: قيم خلفية تمرر عند init.",
          en: "Backend values passed at init time.",
        },
      },
      {
        term: "مساحة عمل (Workspace)",
        definition: {
          ar: "مساحة عمل: حالة مسماة بديلة لنفس الكود.",
          en: "An alternate named state for the same code.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Terraform demo: partial backend configuration\nterraform {\n  backend "s3" {}\n}\n# terraform init -backend-config=env/prod.backend.hcl\n# prod.backend.hcl: bucket/key/region/encrypt/use_lockfile (no secrets)\noutput "backend_note" { value = "remote, locked, encrypted, versioned" }',
    quiz: [
      {
        questionAr:
          "مهندسان طبّقا معًا على حالة محلية مشتركة عبر Git فضاعت موارد من الذاكرة. الحل الجذري؟",
        questionEn:
          "Two engineers applied together on Git-shared local state and resources vanished from memory. Root fix?",
        optionsAr: [
          "خلفية بعيدة مقفلة تمنع الكتابة المتزامنة وتوحد الذاكرة",
          "تنسيق شفهي أشد",
          "حالة لكل مهندس",
          "حذف الحالة دوريًا",
        ],
        optionsEn: [
          "A locked remote backend preventing concurrent writes and unifying memory",
          "Stricter verbal coordination",
          "A state per engineer",
          "Periodically delete state",
        ],
        answer: 0,
        explanationAr: "القفل والذاكرة الواحدة يعالجان السبب لا العرَض.",
        explanationEn:
          "Locking and one memory treat the cause, not the symptom.",
      },
      {
        questionAr: "عملية تطبيق انهارت وبقي القفل. خطوتك قبل force-unlock؟",
        questionEn:
          "An apply process crashed and the lock remains. Your step before force-unlock?",
        optionsAr: [
          "كسر القفل فورًا دائمًا",
          "التأكد أن لا عملية حية تعمل وتحديد مالك القفل ووقته",
          "حذف مخزن الحالة",
          "تطبيق بهدف جزئي",
        ],
        optionsEn: [
          "Always break the lock immediately",
          "Confirm no live process runs and identify lock owner and time",
          "Delete the state store",
          "Apply with a partial target",
        ],
        answer: 1,
        explanationAr: "كسر قفل عملية حية يفتح كتابة متزامنة مدمرة.",
        explanationEn:
          "Breaking a live process's lock opens destructive concurrent writing.",
      },
      {
        questionAr:
          "فريق يفصل prod وdev بمساحات عمل في حساب واحد. التقييم المهني؟",
        questionEn:
          "A team separates prod and dev with workspaces in one account. Professional assessment?",
        optionsAr: [
          "فصل مثالي كافٍ",
          "أفضل من الحسابات المنفصلة",
          "فصل وهمي؛ يلزم حسابات وحالات واعتماد منفصلة للإنتاج",
          "لا فرق إطلاقًا",
        ],
        optionsEn: [
          "Perfect sufficient separation",
          "Better than separate accounts",
          "Illusory separation; production needs separate accounts, states, and credentials",
          "No difference at all",
        ],
        answer: 2,
        explanationAr: "اسم منسي يطبق على إنتاج؛ الحدود الحقيقية صلاحيات مزود.",
        explanationEn:
          "A forgotten name applies to production; real boundaries are provider permissions.",
      },
      {
        questionAr: "لماذا إصدارات ملفات مخزن الحالة ضرورة لا رفاهية؟",
        questionEn:
          "Why is state store file versioning a necessity, not luxury?",
        optionsAr: [
          "تسرّع الخطة",
          "تقلل الكلفة دائمًا",
          "تغني عن القفل",
          "تتيح العودة لحالة سليمة بعد كتابة خاطئة أو جراحة فاشلة",
        ],
        optionsEn: [
          "It speeds plans",
          "It always reduces cost",
          "It replaces locking",
          "It allows returning to sound state after a bad write or failed surgery",
        ],
        answer: 3,
        explanationAr: "ذاكرة البنية بلا عودة مقامرة بكتابة واحدة خاطئة.",
        explanationEn:
          "Infrastructure memory with no return gambles on one bad write.",
      },
    ],
  },
];
