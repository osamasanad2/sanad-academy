import type { CourseLesson } from "@/data/course-types";

export const dataGovernanceUnit1Lessons: CourseLesson[] = [
  {
    slug: "why-governance-data-lifecycle",
    titleAr:
      "لماذا حوكمة البيانات؟ (Why Data Governance) ودورة حياة البيانات من الصفر",
    titleEn: "Why Data Governance? The Data Lifecycle from Zero",
    summaryAr:
      "من الصفر المطلق: ما البيانات أصلًا، ولماذا تتحول من أصل مفيد إلى عبء خطير بلا حوكمة (Governance)، وكيف تمر البيانات في متجرنا الخيالي «متجر نور» بدورة حياة (Data Lifecycle) من الجمع إلى الحذف، مع أول خريطة عملية ترسمها بيدك.",
    summaryEn:
      "From absolute zero: what data is, why it turns from a useful asset into a dangerous liability without governance, and how data in our fictional Noor Store moves through a lifecycle from collection to deletion, with your first hands-on map.",
    duration: "70 دقيقة",
    source: "https://www.dama.org/cpages/body-of-knowledge",
    prerequisitesAr: [
      "لا خلفية سابقة إطلاقًا: كل مصطلح يُشرح عربيًا وإنجليزيًا عند أول ظهوره.",
      "محرر نصوص وطرفية (Terminal) لتشغيل مثال Python قصير.",
    ],
    prerequisitesEn: [
      "No prior background at all: every term is explained in Arabic and English at first use.",
      "A text editor and terminal to run a short Python example.",
    ],
    objectivesAr: [
      "تعريف حوكمة البيانات (Data Governance) بلا غموض وتمييزها عن إدارة البيانات والأمن.",
      "تتبع دورة حياة البيانات (Data Lifecycle) في متجر إلكتروني من الجمع إلى الحذف.",
      "حساب كلفة غياب الحوكمة: قرارات خاطئة، تسريبات، غرامات، وفقدان ثقة.",
      "رسم خريطة بيانات أولى لجدول عملاء وطلبات ومدفوعات.",
      "بناء نموذج Python صغير يعدّ أصول البيانات ويصنّفها حسب الحساسية.",
    ],
    objectivesEn: [
      "Define data governance precisely and distinguish it from data management and security.",
      "Trace the data lifecycle in an online store from collection to deletion.",
      "Estimate the cost of no governance: wrong decisions, leaks, fines, lost trust.",
      "Draw a first data map for customers, orders, and payments tables.",
      "Build a small Python model that counts data assets and classifies them by sensitivity.",
    ],
    explanationAr: [
      "تخيّل «متجر نور»، متجرًا إلكترونيًا خياليًا يبيع أدوات منزلية. كل طلب يولّد بيانات: اسم العميلة وبريدها وعنوانها، المنتجات، مبلغ الدفع، ورسائل الدعم. البيانات (Data) هي حقائق مسجلة: أرقام ونصوص وتواريخ. وحدها لا تعني شيئًا، لكن حين تُنظَّم وتُفسَّر تصبح معلومات (Information) تقود قرارًا: أي منتج نعيد طلبه؟ أي مدينة تتأخر شحناتها؟ حوكمة البيانات (Data Governance) هي نظام القرارات والمسؤوليات والقواعد الذي يضمن أن البيانات صحيحة وآمنة ومستخدمة بمسؤولية طوال حياتها. ليست برنامجًا تشتريه، بل طريقة إدارة: من يملك هذا الجدول؟ من يحق له رؤيته؟ كم نحتفظ به؟ وماذا نفعل حين يطلب العميل حذفه؟",
      "لماذا الآن؟ لأن البيانات تتكاثر بصمت. في متجر نور بدأ الأمر بجدول عملاء واحد، وبعد سنة صار لديهم نسخ في أداة التسويق، وملفات Excel على أجهزة الموظفين، وسجلات دعم، ونسخ احتياطية منسية. بلا حوكمة تظهر أعراض مؤلمة: تقرير مبيعات يقول رقمين مختلفين في اجتماع واحد، موظف جديد يرى أرقام بطاقات لا يحتاجها، عميلة تطلب حذف بياناتها فلا يعرف أحد أين نسخها، وتسريب واحد يحوّل أصلًا تسويقيًا إلى أزمة ثقة وربما غرامة قانونية. الحوكمة الجيدة ليست بيروقراطية تعيق العمل؛ هي ما يجعل البيانات قابلة للاستخدام بثقة وسرعة، لأن الجميع يعرف مصدرها وجودتها وحدود استخدامها.",
      "كل بيان يمر بدورة حياة (Data Lifecycle): يُجمع (Collect) لغرض واضح، يُخزَّن (Store) بأمان، يُستخدم (Use) ويُشارك (Share) بضوابط، يُؤرشف (Archive) حين تقل الحاجة إليه، ثم يُحذف (Delete) نهائيًا حين تنتهي مدته. في كل مرحلة أسئلة مختلفة: عند الجمع نسأل هل نحتاج هذا الحقل أصلًا؟ عند التخزين نسأل هل هو مشفّر؟ عند المشاركة نسأل مع من وبأي عقد؟ عند الحذف نسأل هل حذفنا النسخ كلها؟ هذا الكورس يبني هذه الأسئلة مرحلة مرحلة، وبأدوات حقيقية وأمثلة عملية من متجر نور، حتى تبني في النهاية برنامج حوكمة كاملًا لشركة خيالية. ابدأ دائمًا من سؤال العمل لا من الأداة: الأدوات تخدم القواعد، والقواعد تخدم الثقة.",
    ],
    explanationEn: [
      "Imagine Noor Store, a fictional online shop selling home goods. Every order generates data: the customer's name, email and address, the products, the payment amount, support messages. Data is recorded facts: numbers, text, dates. Alone it means little, but organized and interpreted it becomes information that drives a decision: which product do we reorder? Which city's shipments run late? Data governance is the system of decisions, responsibilities, and rules ensuring data is correct, safe, and responsibly used throughout its life. It is not software you buy but a way of managing: who owns this table? Who may see it? How long do we keep it? What happens when a customer asks for deletion?",
      "Why now? Because data multiplies silently. Noor Store began with one customers table; a year later there are copies in the marketing tool, Excel files on staff laptops, support logs, and forgotten backups. Without governance, painful symptoms appear: a sales report showing two different numbers in one meeting, a new hire seeing card numbers they do not need, a customer asking for deletion while nobody knows where her copies live, and one leak turning a marketing asset into a trust crisis and possibly a legal fine. Good governance is not bureaucracy slowing work; it is what makes data usable with confidence and speed, because everyone knows its source, quality, and usage limits.",
      "Every record passes through a data lifecycle: it is collected for a clear purpose, stored securely, used and shared under controls, archived when rarely needed, then permanently deleted when its time ends. Each stage asks different questions: at collection, do we even need this field? At storage, is it encrypted? At sharing, with whom and under what contract? At deletion, did we remove every copy? This course builds those questions stage by stage, with real tools and worked examples from Noor Store, until you build a complete governance program for a fictional company. Always start from the business question, not the tool: tools serve rules, and rules serve trust.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: أول نجاح عملي — جرد صغير بيدك",
          en: "From zero: first success — a small inventory by hand",
        },
        paragraphs: {
          ar: [
            "قبل أي أداة، افهم الفكرة بمثال يعمل. سنمثّل ثلاثة جداول في متجر نور كقاموس Python: لكل جدول عدد صفوف ومستوى حساسية (Sensitivity) من 1 إلى 3. ثم نطبع مجموع الصفوف وعدد الجداول عالية الحساسية. غيّر حساسية جدول الطلبات إلى 3 وشغّل مجددًا ولاحظ كيف يتغير العدّ: هكذا تبدأ الحوكمة، بقائمة صادقة بما لديك.",
            "تجهيز الأدوات: ثبّت Python من python.org ومحرر VS Code، وافتح الطرفية واكتب python3 --version؛ ظهور رقم إصدار يعني أنك جاهز. لا خوادم ولا حسابات سحابية في هذا الدرس، وكل البيانات خيالية آمنة.",
          ],
          en: [
            "Before any tool, grasp the idea with a working example. We model three Noor Store tables as a Python dictionary: each has a row count and a sensitivity level from 1 to 3. Then we print total rows and how many tables are highly sensitive. Change the orders sensitivity to 3, rerun, and watch the count change: this is how governance begins, with an honest list of what you hold.",
            "Tooling: install Python from python.org and VS Code, open a terminal, run python3 --version; a version number means you are ready. No servers or cloud accounts in this lesson, and all data is fictional and safe.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# جرد أولي لمتجر نور: جداول وصفوف وحساسية\ntables = {\n    'customers': {'rows': 12400, 'sensitivity': 3},\n    'orders':    {'rows': 48210, 'sensitivity': 2},\n    'products':  {'rows': 860,   'sensitivity': 1},\n}\ntotal = sum(t['rows'] for t in tables.values())\nhigh = [n for n, t in tables.items() if t['sensitivity'] == 3]\nprint(f'tables={len(tables)} total_rows={total}')\nprint(f'high_sensitivity={high}')",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) قاموس فيه ثلاثة جداول. (2-4) لكل جدول عدد صفوف وحساسية: العملاء 3 لأن فيهم أسماء وعناوين، والمنتجات 1 لأنها عامة. (5) مجموع الصفوف. (6) قائمة بالجداول عالية الحساسية فقط. (7-8) طباعة النتيجة: 61470 صفًا وجدول واحد عالي الحساسية يستحق حماية مشددة أولًا.",
            en: "Line by line: (1) a dictionary of three tables. (2-4) each table has rows and sensitivity: customers 3 because names and addresses, products 1 because public. (5) total rows. (6) list of only high-sensitivity tables. (7-8) print: 61,470 rows and one high-sensitivity table deserving strict protection first.",
          },
          expectedOutput:
            "tables=3 total_rows=61470\nhigh_sensitivity=['customers']",
        },
      },
      {
        title: {
          ar: "دورة الحياة مرحلة مرحلة في متجر نور",
          en: "The lifecycle stage by stage at Noor Store",
        },
        paragraphs: {
          ar: [
            "تتبّع طلبًا واحدًا: عميلة تسجّل بريدها وعنوانها (جمع)، يُحفظ في قاعدة البيانات مشفّرًا (تخزين)، يراه فريق الشحن لتنفيذ الطلب ويراه التسويق مجمّعًا بلا أسماء (استخدام ومشاركة)، بعد سنتين ينتقل لأرشيف بارد (أرشفة)، وبعد مدة الاحتفاظ القانونية يُحذف أو يُجهَّل (حذف). كل انتقال قرار له مالك وقاعدة، لا صدفة تقنية.",
            "لاحظ أن الخطر يتراكم مع الزمن والنسخ: كل نسخة جديدة سطح هجوم جديد ومسؤولية حذف جديدة. لذلك تسأل الحوكمة عند كل مرحلة: هل ما زلنا نحتاج هذه البيانات؟ بصيغتها الكاملة؟ عند هؤلاء الأشخاص؟ تقليل البيانات (Data Minimization) منذ الجمع أرخص بكثير من حماية بيانات لا تحتاجها أصلًا.",
          ],
          en: [
            "Follow one order: a customer registers email and address (collect), it is stored encrypted in the database (store), shipping sees it to fulfil the order while marketing sees it aggregated without names (use and share), after two years it moves to cold archive (archive), and after the legal retention period it is deleted or anonymized (delete). Every transition is a decision with an owner and a rule, not a technical accident.",
            "Notice risk accumulates with time and copies: each new copy is a new attack surface and a new deletion duty. So governance asks at every stage: do we still need this data? In full form? With these people? Data minimization at collection is far cheaper than protecting data you never needed.",
          ],
        },
        table: {
          title: {
            ar: "قرار: ماذا تسأل في كل مرحلة؟",
            en: "Decision: what to ask at each stage?",
          },
          headers: {
            ar: ["المرحلة", "السؤال الحاكم", "مثال متجر نور"],
            en: ["Stage", "Governing question", "Noor Store example"],
          },
          rows: [
            {
              cellsAr: [
                "الجمع (Collect)",
                "هل نحتاجه لغرض واضح؟",
                "لا نطلب تاريخ ميلاد لشحن مصباح",
              ],
              cellsEn: [
                "Collect",
                "Do we need it for a clear purpose?",
                "No birthdate needed to ship a lamp",
              ],
            },
            {
              cellsAr: [
                "التخزين (Store)",
                "هل هو محمي ومشفّر؟",
                "عناوين العملاء مشفرة ومقيّدة",
              ],
              cellsEn: [
                "Store",
                "Is it protected and encrypted?",
                "Customer addresses encrypted, restricted",
              ],
            },
            {
              cellsAr: [
                "الاستخدام (Use)",
                "من يراه ولماذا؟",
                "الشحن يرى العنوان، التسويق لا",
              ],
              cellsEn: [
                "Use",
                "Who sees it and why?",
                "Shipping sees address, marketing does not",
              ],
            },
            {
              cellsAr: [
                "المشاركة (Share)",
                "مع من وبأي عقد؟",
                "شركة الشحن بعقد معالجة بيانات",
              ],
              cellsEn: [
                "Share",
                "With whom, under what contract?",
                "Carrier under a data-processing contract",
              ],
            },
            {
              cellsAr: [
                "الحذف (Delete)",
                "هل زالت كل النسخ؟",
                "حذف من القاعدة والنسخ الاحتياطية",
              ],
              cellsEn: [
                "Delete",
                "Are all copies gone?",
                "Removed from database and backups",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "الحوكمة ليست الأمن وحده ولا الجودة وحدها",
          en: "Governance is neither security alone nor quality alone",
        },
        paragraphs: {
          ar: [
            "يخلط كثيرون بين ثلاثة أشياء: إدارة البيانات (Data Management) هي العمل اليومي التقني: نقل وتخزين وتنظيف. أمن البيانات (Data Security) حمايتها من الاختراق والتسريب. الحوكمة (Governance) هي طبقة القرار فوقهما: السياسات والمسؤوليات والمساءلة. أمن بلا حوكمة يقفل الباب ولا يعرف ما خلفه؛ جودة بلا حوكمة تصلح جدولًا وتنسى عشرة.",
            "إطار عملي معروف هو DAMA-DMBOK، مرجع عالمي لمجالات إدارة البيانات: الحوكمة، الجودة، البيانات الوصفية (Metadata)، الأمن، وغيرها. لا تحفظه الآن؛ يكفي أن تعرف أن الحوكمة مهنة منظمة لها مراجع، وأن هذا الكورس يأخذ منها ما يفيد متجرًا صغيرًا وشركة كبيرة على حد سواء، بترتيب من الأساسي إلى المتقدم.",
          ],
          en: [
            "Many confuse three things: data management is daily technical work — moving, storing, cleaning. Data security protects against breach and leakage. Governance is the decision layer above both: policies, responsibilities, accountability. Security without governance locks the door without knowing what is behind it; quality without governance fixes one table and forgets ten.",
            "A well-known practical framework is DAMA-DMBOK, a global reference for data management areas: governance, quality, metadata, security, and more. Do not memorize it now; know that governance is an organized profession with references, and this course takes what serves a small store and a large company alike, ordered from basic to advanced.",
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابدأ بسؤال عمل مؤلم لا بسياسة شاملة",
            en: "Tip: start from a painful business question, not a grand policy",
          },
          body: {
            ar: "أنجح بدايات الحوكمة تحل مشكلة يشعر بها الجميع: رقمان مختلفان للمبيعات، أو طلب حذف لا يعرف أحد تنفيذه. حلّها، وستطلب الفرق المزيد.",
            en: "The most successful governance starts solve a problem everyone feels: two different sales numbers, or a deletion request nobody can fulfil. Solve it, and teams will ask for more.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: شراء أداة واعتبارها الحوكمة",
          en: "Mistake: buying a tool and calling it governance",
        },
        body: {
          ar: "الأداة بلا مالكين وقواعد تصبح مقبرة بيانات وصفية لا يزورها أحد. القواعد والمسؤوليات أولًا، ثم أداة تخدمها.",
          en: "A tool without owners and rules becomes a metadata graveyard nobody visits. Rules and responsibilities first, then a tool serving them.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حماية كل شيء بأقصى درجة",
          en: "Mistake: protecting everything at maximum level",
        },
        body: {
          ar: "حين كل شيء «سري جدًا» لا شيء سري فعلًا، ويتعب الفريق ويتجاوز القواعد. التصنيف المتدرج يجعل الحماية متناسبة مع الخطر.",
          en: "When everything is 'top secret', nothing really is, and teams tire and bypass rules. Graduated classification makes protection proportional to risk.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: جمع بيانات «قد نحتاجها يومًا»",
          en: "Mistake: collecting data 'we might need someday'",
        },
        body: {
          ar: "كل حقل زائد مسؤولية حماية وحذف وربما غرامة، بلا فائدة حالية. اجمع لغرض معلن، وأضف لاحقًا عند الحاجة الحقيقية.",
          en: "Every extra field is a protection and deletion duty and possibly a fine, with no current benefit. Collect for a stated purpose; add later when truly needed.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خريطة بيانات لمتجر صغير",
          en: "Exercise: data map for a small shop",
        },
        prompt: {
          ar: "اختر نشاطًا تعرفه (مقهى، عيادة، متجر) واكتب خمسة أنواع بيانات يجمعها، ولكل نوع: الغرض، وأين يُخزن، ومن يراه، وكم يُحتفظ به.",
          en: "Pick an activity you know (cafe, clinic, shop) and write five data types it collects; for each: purpose, where stored, who sees it, how long kept.",
        },
        requirements: {
          ar: [
            "خمسة أنواع بيانات حقيقية لا عامة.",
            "حساسية مقترحة 1-3 لكل نوع مع تعليل بسطر.",
          ],
          en: [
            "Five real data types, not generic ones.",
            "A proposed sensitivity 1-3 per type with one-line reasoning.",
          ],
        },
        hint: {
          ar: "ابدأ بما يطلبه النشاط من العميل عند أول تعامل، ثم ما يتولد أثناء الخدمة.",
          en: "Start with what the activity asks the customer at first contact, then what is generated during service.",
        },
        solution: {
          language: "bash",
          code: "cat > data-map.txt <<'EOF'\nname+phone      purpose=booking   store=app db    who=reception  keep=2y  sens=3\norder history   purpose=service   store=app db    who=staff      keep=5y  sens=2\nmenu prices     purpose=display   store=website   who=public     keep=live sens=1\npayment amount  purpose=billing   store=provider  who=finance    keep=7y  sens=3\nreviews         purpose=trust     store=website   who=public     keep=live sens=1\nEOF\ncat data-map.txt",
          explanation: {
            ar: "خريطة بهذا الشكل هي بذرة سجل المعالجة وكتالوج البيانات معًا؛ سنبني عليها في دروس الجرد والتصنيف.",
            en: "A map like this seeds both the processing record and the data catalog; we build on it in inventory and classification lessons.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: كلفة غياب الحوكمة بالأرقام",
          en: "Exercise: cost of no governance in numbers",
        },
        prompt: {
          ar: "في متجر نور، تقرير المبيعات الأسبوعي يأخذ 6 ساعات تجميع يدوي لأن تعريف «طلب مكتمل» مختلف بين فريقين، ويتكرر 52 أسبوعًا. احسب الساعات السنوية، واكتب قرارين قد يخطئان بسبب الرقمين المختلفين.",
          en: "At Noor Store, the weekly sales report takes 6 hours of manual assembly because 'completed order' is defined differently by two teams, repeated 52 weeks. Compute annual hours and write two decisions that could go wrong from the two numbers.",
        },
        requirements: {
          ar: ["حساب عددي واضح.", "قراران عمليان مرتبطان بالرقم المختلف."],
          en: [
            "A clear numeric calculation.",
            "Two practical decisions tied to the differing number.",
          ],
        },
        hint: {
          ar: "فكّر في إعادة طلب المخزون وتقييم حملة تسويقية.",
          en: "Think inventory reordering and judging a marketing campaign.",
        },
        solution: {
          language: "python",
          code: "hours_per_week = 6\nweeks = 52\nprint(f'annual_hours={hours_per_week * weeks}')\nprint('risk1: reorder stock from inflated sales')\nprint('risk2: kill a campaign that actually worked')",
          explanation: {
            ar: "312 ساعة سنويًا، أي نحو ثمانية أسابيع عمل، تذهب لخلاف تعريفي تحله الحوكمة مرة واحدة بتعريف موثق ومالك.",
            en: "312 hours a year, about eight working weeks, burned on a definition dispute governance solves once with a documented definition and an owner.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الحوكمة نظام قرارات ومسؤوليات، لا برنامج يُشترى.",
      "البيانات أصل وعبء معًا؛ قيمتها وخطرها يكبران مع النسخ والزمن.",
      "دورة الحياة: جمع، تخزين، استخدام، مشاركة، أرشفة، حذف — ولكل مرحلة سؤالها.",
      "ابدأ بمشكلة عمل مؤلمة وقائمة صادقة بما لديك، لا بسياسة شاملة.",
      "تقليل الجمع أرخص حماية على الإطلاق.",
    ],
    takeawaysEn: [
      "Governance is a system of decisions and responsibilities, not purchased software.",
      "Data is asset and liability together; value and risk grow with copies and time.",
      "Lifecycle: collect, store, use, share, archive, delete — each stage has its question.",
      "Start from a painful business problem and an honest list of what you hold.",
      "Collecting less is the cheapest protection of all.",
    ],
    glossary: [
      {
        term: "حوكمة البيانات (Data Governance)",
        definition: {
          ar: "نظام القرارات والمسؤوليات والقواعد الذي يضمن صحة البيانات وأمنها واستخدامها المسؤول طوال حياتها.",
          en: "The system of decisions, responsibilities, and rules ensuring data is correct, safe, and responsibly used throughout its life.",
        },
      },
      {
        term: "دورة حياة البيانات (Data Lifecycle)",
        definition: {
          ar: "مراحل البيانات من الجمع والتخزين والاستخدام والمشاركة والأرشفة حتى الحذف النهائي.",
          en: "The stages of data from collection, storage, use, sharing, and archiving to final deletion.",
        },
      },
      {
        term: "البيانات الوصفية (Metadata)",
        definition: {
          ar: "بيانات تصف البيانات: مصدرها ومالكها وتعريفها وحساسيتها وتاريخ تحديثها.",
          en: "Data describing data: its source, owner, definition, sensitivity, and update date.",
        },
      },
      {
        term: "تقليل البيانات (Data Minimization)",
        definition: {
          ar: "جمع أقل قدر لازم لغرض معلن فقط، لا أكثر.",
          en: "Collecting only the minimum necessary for a stated purpose, no more.",
        },
      },
      {
        term: "الحساسية (Sensitivity)",
        definition: {
          ar: "درجة الضرر المحتمل لو تسرّبت البيانات أو أُسيء استخدامها.",
          en: "The degree of potential harm if data leaks or is misused.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# دورة حياة طلب واحد في متجر نور\nstages = ['collect','store','use','share','archive','delete']\nfor i, s in enumerate(stages, 1):\n    print(f'{i}. {s}')",
    quiz: [
      {
        questionAr:
          "مدير يقول: «اشترينا أداة كتالوج، إذن عندنا حوكمة». ما الرد الأدق؟",
        questionEn:
          "A manager says: 'We bought a catalog tool, so we have governance.' Best reply?",
        optionsAr: [
          "صحيح، الأداة هي الحوكمة، مهما كانت حساسية البيانات أو حجمها، اعتمادًا على الانطباع العام وحده",
          "الأداة تساعد، لكن الحوكمة قرارات ومالكون وقواعد قبل الأداة وبعدها",
          "نحتاج أداة ثانية أغلى",
          "الحوكمة تخص قسم تقنية المعلومات فقط",
        ],
        optionsEn: [
          "Correct, the tool is governance, whatever the data sensitivity or volume, relying on general impression alone",
          "The tool helps, but governance is decisions, owners, and rules before and after it",
          "We need a second, pricier tool",
          "Governance belongs to IT only",
        ],
        answer: 1,
        explanationAr:
          "الأدوات تنفّذ القواعد ولا تصنعها؛ بلا مالكين وسياسات تصبح الأداة فارغة.",
        explanationEn:
          "Tools enforce rules, they do not create them; without owners and policies the tool sits empty.",
      },
      {
        questionAr:
          "عميلة تطلب حذف بياناتها ولا يعرف أحد أين نسخها. أي مرحلة فشلت أولًا؟",
        questionEn:
          "A customer asks for deletion and nobody knows where her copies are. Which stage failed first?",
        optionsAr: [
          "الجمع والتخزين بلا جرد للنسخ",
          "الحذف وحده، دون توثيق أو مسؤول محدد",
          "التسويق",
          "الأرشفة",
        ],
        optionsEn: [
          "Collection and storage without an inventory of copies",
          "Deletion alone, without documentation or a named owner",
          "Marketing",
          "Archiving",
        ],
        answer: 0,
        explanationAr:
          "غياب الجرد منذ البداية يجعل الحذف مستحيلًا؛ لا تحذف ما لا تعرف مكانه.",
        explanationEn:
          "Missing inventory from the start makes deletion impossible; you cannot delete what you cannot locate.",
      },
      {
        questionAr: "أي مثال على تقليل البيانات (Data Minimization)؟",
        questionEn: "Which is an example of data minimization?",
        optionsAr: [
          "طلب رقم الهوية لشحن منتج عادي، دون توثيق أو مسؤول محدد",
          "الاكتفاء بالبريد والعنوان لتنفيذ الطلب",
          "حفظ كل شيء للأبد",
          "نسخ البيانات لكل فريق",
        ],
        optionsEn: [
          "Asking for national ID to ship a normal product, without documentation or a named owner",
          "Asking only email and address to fulfil the order",
          "Keeping everything forever",
          "Copying data to every team",
        ],
        answer: 1,
        explanationAr: "جمع اللازم للغرض فقط هو جوهر التقليل.",
        explanationEn:
          "Collecting only what the purpose needs is the essence of minimization.",
      },
      {
        questionAr: "لماذا لا نحمي كل البيانات بأقصى درجة؟",
        questionEn: "Why not protect all data at the maximum level?",
        optionsAr: [
          "لأن الحماية ممنوعة قانونًا",
          "لأن التكلفة والاحتكاك يجعلان الفرق تتجاوز القواعد، فتضعف حماية الأهم فعلًا",
          "لأن البيانات العامة سرية",
          "لأن التشفير بطيء دائمًا",
        ],
        optionsEn: [
          "Because protection is legally banned",
          "Because cost and friction make teams bypass rules, weakening protection of what truly matters",
          "Because public data is secret",
          "Because encryption is always slow",
        ],
        answer: 1,
        explanationAr:
          "الحماية المتناسبة مع الخطر عبر التصنيف أفعّل من أقصى حماية للجميع.",
        explanationEn:
          "Risk-proportional protection via classification beats maximum protection for everything.",
      },
    ],
  },
  {
    slug: "roles-owner-steward-custodian-raci",
    titleAr: "الأدوار والمسؤوليات (Roles): المالك والمشرف والحارس ومصفوفة RACI",
    titleEn:
      "Roles and Responsibilities: Owner, Steward, Custodian, and the RACI Matrix",
    summaryAr:
      "الحوكمة بلا أسماء مسؤولة أمنية. تعلّم الفرق بين مالك البيانات (Data Owner) ومشرفها (Data Steward) وحارسها التقني (Data Custodian)، وابنِ مصفوفة RACI لمتجر نور تحسم من يقرر ومن ينفّذ ومن يُستشار.",
    summaryEn:
      "Governance without named accountable people is a wish. Learn the difference between data owner, data steward, and data custodian, and build a RACI matrix for Noor Store that settles who decides, who does, and who is consulted.",
    duration: "65 دقيقة",
    source: "https://www.dama.org/cpages/body-of-knowledge",
    prerequisitesAr: [
      "الدرس السابق: لماذا الحوكمة ودورة حياة البيانات.",
      "معرفة عامة بأقسام شركة: مبيعات، تسويق، تقنية.",
    ],
    prerequisitesEn: [
      "Previous lesson: why governance and the data lifecycle.",
      "General familiarity with company teams: sales, marketing, technology.",
    ],
    objectivesAr: [
      "التمييز بين المالك (Owner) والمشرف (Steward) والحارس (Custodian) والمستخدم.",
      "بناء مصفوفة RACI لقرارات بيانات حقيقية في متجر نور.",
      "تحديد مجلس حوكمة (Governance Council) صغير ومهامه وإيقاع اجتماعاته.",
      "معالجة تعارض: فريق يريد بيانات وفريق يرفض مشاركتها.",
      "كتابة بطاقة دور (Role Card) عملية لجدول العملاء.",
    ],
    objectivesEn: [
      "Distinguish owner, steward, custodian, and user.",
      "Build a RACI matrix for real data decisions at Noor Store.",
      "Define a small governance council, its duties, and meeting rhythm.",
      "Handle a conflict: one team wants data, another refuses to share.",
      "Write a practical role card for the customers table.",
    ],
    explanationAr: [
      "أخطر جملة في الحوكمة: «هذه ليست مسؤوليتي». حين لا مالك لجدول العملاء، لا أحد يوافق على وصول جديد، ولا أحد يصلح تعريفًا خاطئًا، ولا أحد يجيب طلب حذف عميلة. الأدوار الثلاثة المشهورة تحل هذا: مالك البيانات (Data Owner) مسؤول أعمال رفيع يقرر الغرض ومن يحق له الوصول ويتحمل نتيجة القرار، مثل مديرة المبيعات لبيانات العملاء. مشرف البيانات (Data Steward) خبير المجال اليومي: يعرّف الحقول، يراقب الجودة، يراجع طلبات الوصول، ويدرّب المستخدمين. الحارس التقني (Data Custodian) فريق المنصة الذي ينفّذ: صلاحيات، تشفير، نسخ احتياطي، حذف فعلي. المالك يقرر «ماذا ولماذا»، المشرف يضمن «بأي معنى وبأي جودة»، الحارس ينفّذ «كيف تقنيًا».",
      "في متجر نور: مالكة بيانات العملاء هي مديرة تجربة العميل، مشرفتها محللة بيانات تعرف أن حقل «المدينة» يُكتب بعشر صيغ، وحارسها مهندس المنصة الذي يدير قاعدة البيانات. حين يطلب التسويق أرقام هواتف العملاء لحملة رسائل، لا يقرر المهندس وحده ولا التسويق وحده: المشرفة تتحقق من الغرض والموافقة، والمالكة توافق أو ترفض وتتحمل المسؤولية، والحارس ينفّذ الوصول المقيّد ويسجّله. هذا الفصل بين القرار والتنفيذ هو قلب الرقابة الداخلية: من يطلب ليس من يوافق، ومن يوافق ليس من ينفّذ وحده.",
      "لتوثيق هذا نستخدم مصفوفة RACI: مسؤول عن التنفيذ (Responsible)، مساءل عن القرار (Accountable) وهو شخص واحد دائمًا، يُستشار (Consulted)، ويُبلَّغ (Informed). ومجلس الحوكمة (Governance Council) مجموعة صغيرة من المالكين تجتمع دوريًا لحسم التعارضات واعتماد السياسات ومراجعة المؤشرات. في شركة صغيرة قد يكون المجلس ثلاثة أشخاص ونصف ساعة شهريًا؛ المهم الانتظام وسجل قرارات مكتوب، لا الحجم. تذكّر: الدور يُسند لشخص باسم، لا لقسم كامل، لأن «القسم مسؤول» تعني عمليًا لا أحد.",
    ],
    explanationEn: [
      "The most dangerous sentence in governance: 'That is not my responsibility.' When the customers table has no owner, nobody approves new access, fixes a wrong definition, or answers a customer's deletion request. Three famous roles solve this: the data owner is a senior business person who decides purpose and who may access, bearing the outcome — like the sales director for customer data. The data steward is the daily domain expert: defines fields, watches quality, reviews access requests, trains users. The data custodian is the platform team that implements: permissions, encryption, backups, actual deletion. The owner decides 'what and why', the steward ensures 'with what meaning and quality', the custodian implements 'how, technically'.",
      "At Noor Store: the customer-data owner is the customer-experience director, the steward is a data analyst who knows the 'city' field is written ten ways, and the custodian is the platform engineer running the database. When marketing requests customer phone numbers for an SMS campaign, neither the engineer nor marketing decides alone: the steward checks purpose and consent, the owner approves or rejects and bears accountability, the custodian implements restricted access and logs it. This separation between decision and execution is the heart of internal control: the requester is not the approver, and the approver is not the sole executor.",
      "To document this we use the RACI matrix: Responsible (does the work), Accountable (owns the decision, always exactly one person), Consulted, and Informed. A governance council is a small group of owners meeting regularly to resolve conflicts, approve policies, and review metrics. In a small company it may be three people and thirty minutes monthly; what matters is regularity and a written decision log, not size. Remember: a role is assigned to a named person, not a whole department, because 'the department is responsible' means, in practice, nobody.",
    ],
    sections: [
      {
        title: {
          ar: "بطاقة دور عملية لجدول العملاء",
          en: "A practical role card for the customers table",
        },
        paragraphs: {
          ar: [
            "بطاقة الدور وثيقة قصيرة لكل أصل بيانات مهم: الاسم، المالك، المشرف، الحارس، الغرض، الحساسية، ومدة الاحتفاظ. تُحفظ في كتالوج البيانات (سنبنيه في الدرس التالي) وتُراجع عند تغيّر الأشخاص أو الغرض. مثالها أسفل بصيغة YAML، وهي صيغة نصية بسيطة للإعدادات والوثائق المنظمة.",
            "لاحظ أن البطاقة تسمّي أشخاصًا بأدوارهم لا أسماءهم الشخصية فقط، حتى لا تموت المسؤولية برحيل موظف: «مديرة تجربة العميل» دور يبقى، ويُحدَّث اسم شاغله. وكل بطاقة لها تاريخ مراجعة؛ بطاقة لم تُراجع منذ سنتين غالبًا كاذبة.",
          ],
          en: [
            "A role card is a short document per important data asset: name, owner, steward, custodian, purpose, sensitivity, retention. It lives in the data catalog (next lesson) and is reviewed when people or purpose change. Below is an example in YAML, a simple text format for structured configuration and documents.",
            "Note the card names roles, not only personal names, so accountability does not die when someone leaves: 'customer-experience director' is a lasting role whose holder's name is updated. Every card has a review date; a card unreviewed for two years is probably lying.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# بطاقة دور: جدول العملاء في متجر نور\nasset: customers\nowner: customer_experience_director   # يقرر الغرض والوصول\nsteward: data_analyst                 # تعريفات وجودة يومية\ncustodian: platform_engineer          # صلاحيات وتشفير وحذف\npurpose: fulfil orders and support\nsensitivity: confidential\nretention: 5 years after last order\nreview_date: 2027-01-15",
          explanation: {
            ar: "اقرأها سطرًا سطرًا: الأصل customers، مالكته مديرة تجربة العميل، مشرفته محللة البيانات، حارسه مهندس المنصة، الغرض تنفيذ الطلبات والدعم، الحساسية سرية، الاحتفاظ خمس سنوات بعد آخر طلب، ومراجعة بتاريخ محدد. تسعة أسطر تحسم أسئلة كانت تستهلك اجتماعات.",
            en: "Read line by line: asset customers, owner the CX director, steward the data analyst, custodian the platform engineer, purpose order fulfilment and support, sensitivity confidential, retention five years after last order, review on a set date. Nine lines settle questions that used to consume meetings.",
          },
        },
      },
      {
        title: {
          ar: "مصفوفة RACI لقرارات حقيقية",
          en: "RACI matrix for real decisions",
        },
        paragraphs: {
          ar: [
            "المصفوفة الجيدة قصيرة وحاسمة: كل قرار له A واحد فقط. إذا وجدت قرارًا بلا A أو باثنين، فهذا تعارض قادم اكتشفته مبكرًا. طبّقها على قرارات متجر نور التالية ولاحظ أن الحارس التقني نادرًا ما يكون A في قرارات الغرض والوصول، وهذا مقصود.",
            "حين يتعارض فريقان، لا يُحسم الأمر بالأقدمية ولا بالصوت الأعلى، بل يُرفع لمجلس الحوكمة مع ورقة قصيرة: الطلب، الغرض، الخطر، البدائل. قرار المجلس يُوثَّق ويصبح سابقة تسرّع القرارات المشابهة لاحقًا.",
          ],
          en: [
            "A good matrix is short and decisive: every decision has exactly one A. A decision with zero or two A's is a future conflict you caught early. Apply it to Noor Store decisions below and notice the custodian is rarely A for purpose and access decisions — that is intentional.",
            "When two teams conflict, it is not settled by seniority or volume but raised to the governance council with a short paper: request, purpose, risk, alternatives. The council decision is documented and becomes precedent speeding similar decisions later.",
          ],
        },
        table: {
          title: {
            ar: "قرار: مصفوفة RACI في متجر نور",
            en: "Decision: RACI matrix at Noor Store",
          },
          headers: {
            ar: ["القرار", "المالك", "المشرف", "الحارس"],
            en: ["Decision", "Owner", "Steward", "Custodian"],
          },
          rows: [
            {
              cellsAr: [
                "الموافقة على وصول التسويق للهواتف",
                "A (يقرر)",
                "R (يتحقق من الموافقة)",
                "R (ينفّذ ويسجّل)",
              ],
              cellsEn: [
                "Approve marketing access to phones",
                "A (decides)",
                "R (checks consent)",
                "R (implements, logs)",
              ],
            },
            {
              cellsAr: [
                "تعريف حقل «طلب مكتمل»",
                "A",
                "R (يكتب التعريف)",
                "I (يُبلَّغ)",
              ],
              cellsEn: [
                "Define 'completed order' field",
                "A",
                "R (writes definition)",
                "I (informed)",
              ],
            },
            {
              cellsAr: [
                "تشفير قاعدة البيانات",
                "C (يُستشار)",
                "I",
                "A/R (ينفّذ ويقرر تقنيًا)",
              ],
              cellsEn: [
                "Encrypt the database",
                "C (consulted)",
                "I",
                "A/R (implements, technical call)",
              ],
            },
            {
              cellsAr: [
                "حذف بيانات عميلة بطلبها",
                "A",
                "R (يتحقق من الهوية)",
                "R (يحذف من كل النسخ)",
              ],
              cellsEn: [
                "Delete a customer's data on request",
                "A",
                "R (verifies identity)",
                "R (deletes all copies)",
              ],
            },
            {
              cellsAr: [
                "اعتماد سياسة احتفاظ جديدة",
                "A (مجلس الحوكمة)",
                "R (يصيغ)",
                "C",
              ],
              cellsEn: [
                "Approve new retention policy",
                "A (council)",
                "R (drafts)",
                "C",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مجلس حوكمة صغير يشتغل فعلًا",
          en: "A small governance council that actually works",
        },
        paragraphs: {
          ar: [
            "مجلس متجر نور: مديرة تجربة العميل، مدير العمليات، وقائدة المنصة، نصف ساعة كل شهر، جدول أعمال ثابت: طلبات وصول معلّقة، حوادث جودة، طلبات حذف متأخرة، ومؤشرات شهرية. كل قرار يُكتب بسطرين في سجل قرارات (Decision Log) بتاريخ ومالك وسبب.",
            "الفشل الشائع: مجلس كبير بلا صلاحية قرار يتحول لنادٍ للنقاش، أو سياسات تُعتمد ولا تُقاس. علاجنا: صلاحية مكتوبة، إيقاع قصير منتظم، ومؤشرات سنبنيها في درس المقاييس والنضج. الحوكمة عادة تشغيلية، لا حدث سنوي.",
          ],
          en: [
            "Noor Store's council: CX director, operations manager, platform lead; thirty minutes monthly; fixed agenda: pending access requests, quality incidents, overdue deletion requests, monthly metrics. Each decision is written in two lines in a decision log with date, owner, and reason.",
            "Common failure: a large council with no decision authority becomes a discussion club, or policies approved and never measured. Our cure: written authority, short regular rhythm, and metrics we build in the metrics and maturity lesson. Governance is an operating habit, not an annual event.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تجعل تقنية المعلومات مالكة كل البيانات",
            en: "Warning: do not make IT the owner of all data",
          },
          body: {
            ar: "حين تملك تقنية المعلومات كل شيء، تُتخذ قرارات الغرض والوصول بعيدًا عن أصحاب العمل والمساءلة الحقيقية. التقنية حارسة ممتازة، والملكية للأعمال.",
            en: "When IT owns everything, purpose and access decisions are made far from the business and real accountability. Technology is an excellent custodian; ownership belongs to the business.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إسناد الدور لقسم لا لشخص",
          en: "Mistake: assigning the role to a department, not a person",
        },
        body: {
          ar: "«التسويق مسؤول» تعني لا أحد بعينه يوقّع أو يُسأل. سمِّ دورًا وشاغله الحالي وبديله عند الغياب.",
          en: "'Marketing is responsible' means nobody specific signs or answers. Name a role, its current holder, and a deputy.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مالك بلا وقت ولا صلاحية",
          en: "Mistake: an owner with no time or authority",
        },
        body: {
          ar: "لقب مالك بلا ساعات مخصصة ولا حق رفض وصول هو ديكور. اجعل الحوكمة جزءًا من وصف الوظيفة وتقييمها.",
          en: "An owner title with no allocated hours and no right to refuse access is decoration. Make governance part of the job description and its evaluation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: A مزدوج في RACI",
          en: "Mistake: double A in RACI",
        },
        body: {
          ar: "مساءلان يعنيان عند الخلاف صفر مساءل. شخص واحد يقرر، والباقون R أو C أو I.",
          en: "Two accountable people means, at disagreement, zero accountable. One person decides; the rest are R, C, or I.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: RACI لقرارات نشاطك",
          en: "Exercise: RACI for your activity's decisions",
        },
        prompt: {
          ar: "اختر ثلاثة قرارات بيانات في نشاط تعرفه (من يرى أرقام العملاء؟ من يغيّر تعريف تقرير؟ من يحذف حسابًا؟) وابنِ صف RACI لكل قرار بأدوار حقيقية.",
          en: "Pick three data decisions in an activity you know (who sees customer numbers? who changes a report definition? who deletes an account?) and build a RACI row per decision with real roles.",
        },
        requirements: {
          ar: [
            "A واحد فقط في كل صف.",
            "تعليل بسطر لماذا المالك من الأعمال لا التقنية.",
          ],
          en: [
            "Exactly one A per row.",
            "One-line reasoning why the owner is from the business, not technology.",
          ],
        },
        hint: {
          ar: "اسأل: من يتضرر عمله لو كان القرار خاطئًا؟ غالبًا هو المالك.",
          en: "Ask: whose work suffers if the decision is wrong? That is usually the owner.",
        },
        solution: {
          language: "bash",
          code: "cat > raci.txt <<'EOF'\ndecision                 owner(A)      steward(R)    custodian(R)\nsee customer phones      sales_dir     analyst       platform_eng\nchange report definition finance_dir   analyst       bi_eng\ndelete account           cx_director   support_lead  platform_eng\nEOF\ncat raci.txt",
          explanation: {
            ar: "ثلاثة صفوف بهذا الوضوح تنهي معظم نزاعات «من وافق على هذا؟» قبل أن تبدأ.",
            en: "Three rows this clear end most 'who approved this?' disputes before they start.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: بطاقة دور كاملة",
          en: "Exercise: a complete role card",
        },
        prompt: {
          ar: "اكتب بطاقة دور YAML لجدول طلبات متجر نور: مالك ومشرف وحارس وغرض وحساسية واحتفاظ وتاريخ مراجعة، ثم برّر الحساسية والاحتفاظ بسطرين.",
          en: "Write a YAML role card for Noor Store's orders table: owner, steward, custodian, purpose, sensitivity, retention, review date; then justify sensitivity and retention in two lines.",
        },
        requirements: {
          ar: [
            "كل الحقول التسعة موجودة.",
            "تبرير مرتبط بخطر حقيقي لا بعبارات عامة.",
          ],
          en: [
            "All nine fields present.",
            "Justification tied to a real risk, not generic phrases.",
          ],
        },
        hint: {
          ar: "الطلبات فيها عناوين ومبالغ؛ فكّر في ضرر التسريب ومدة الحاجة المحاسبية.",
          en: "Orders hold addresses and amounts; think leak harm and accounting need duration.",
        },
        solution: {
          language: "yaml",
          code: "asset: orders\nowner: operations_manager\nsteward: data_analyst\ncustodian: platform_engineer\npurpose: fulfilment, returns, accounting\nsensitivity: confidential\nretention: 7 years (accounting)\nreview_date: 2027-01-15\n# justification: addresses+amounts harm if leaked;\n# 7y matches typical accounting record needs (verify locally)",
          explanation: {
            ar: "بطاقة كهذه تُنسخ لاحقًا إلى الكتالوج فتصبح مرجعًا حيًا لا وثيقة منسية في مجلد.",
            en: "A card like this is later copied into the catalog, becoming a living reference, not a forgotten document in a folder.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المالك يقرر الغرض والوصول ويُسأل، المشرف يضمن المعنى والجودة، الحارس ينفّذ تقنيًا.",
      "من يطلب ليس من يوافق، ومن يوافق ليس من ينفّذ وحده.",
      "RACI: A واحد دائمًا، وأدوار مسماة بأشخاص لا أقسام.",
      "مجلس صغير منتظم بسجل قرارات خير من لجنة كبيرة بلا صلاحية.",
      "بطاقة دور لكل أصل مهم، بتاريخ مراجعة.",
    ],
    takeawaysEn: [
      "Owner decides purpose and access and answers; steward ensures meaning and quality; custodian implements technically.",
      "Requester is not approver; approver is not sole executor.",
      "RACI: always one A, roles named with people, not departments.",
      "A small regular council with a decision log beats a large powerless committee.",
      "A role card per important asset, with a review date.",
    ],
    glossary: [
      {
        term: "مالك البيانات (Data Owner)",
        definition: {
          ar: "مسؤول أعمال يقرر غرض البيانات ومن يحق له الوصول ويتحمل نتيجة القرار.",
          en: "Business person who decides data purpose and who may access, bearing the outcome.",
        },
      },
      {
        term: "مشرف البيانات (Data Steward)",
        definition: {
          ar: "خبير مجال يومي يعرّف الحقول ويراقب الجودة ويراجع طلبات الوصول.",
          en: "Daily domain expert who defines fields, watches quality, and reviews access requests.",
        },
      },
      {
        term: "الحارس التقني (Data Custodian)",
        definition: {
          ar: "فريق المنصة المنفّذ للصلاحيات والتشفير والنسخ الاحتياطي والحذف.",
          en: "Platform team implementing permissions, encryption, backups, and deletion.",
        },
      },
      {
        term: "مصفوفة RACI (RACI Matrix)",
        definition: {
          ar: "جدول يحدد المنفّذ والمساءل والمستشار والمُبلَّغ لكل قرار.",
          en: "Table naming Responsible, Accountable, Consulted, Informed per decision.",
        },
      },
      {
        term: "مجلس الحوكمة (Governance Council)",
        definition: {
          ar: "مجموعة مالكين تجتمع دوريًا لحسم التعارضات واعتماد السياسات.",
          en: "Group of owners meeting regularly to resolve conflicts and approve policies.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# فحص RACI: A واحد فقط لكل قرار\ndecisions = {'approve_access': ['A','R','R'], 'define_field': ['A','R','I']}\nfor name, roles in decisions.items():\n    print(name, 'OK' if roles.count('A') == 1 else 'FIX')",
    quiz: [
      {
        questionAr: "من يوافق على إعطاء التسويق أرقام هواتف العملاء؟",
        questionEn: "Who approves giving marketing customer phone numbers?",
        optionsAr: [
          "مهندس قاعدة البيانات وحده، ولو تعارض ذلك مع غرض الجمع الأصلي",
          "مالك بيانات العملاء بعد تحقق المشرف من الغرض والموافقة",
          "فريق التسويق نفسه",
          "أي موظف قديم",
        ],
        optionsEn: [
          "The database engineer alone, even if it conflicts with the original collection purpose",
          "The customer-data owner, after the steward checks purpose and consent",
          "The marketing team itself",
          "Any long-serving employee",
        ],
        answer: 1,
        explanationAr: "القرار للمالك، التحقق للمشرف، التنفيذ والتسجيل للحارس.",
        explanationEn:
          "Decision for owner, checking for steward, implementation and logging for custodian.",
      },
      {
        questionAr: "في RACI، كم شخصًا يحمل A لقرار واحد؟",
        questionEn: "In RACI, how many people carry A for one decision?",
        optionsAr: [
          "اثنان للاحتياط",
          "كل الفريق",
          "واحد فقط",
          "لا أحد، القرار جماعي",
        ],
        optionsEn: [
          "Two, as backup",
          "The whole team",
          "Exactly one",
          "Nobody, decisions are collective",
        ],
        answer: 2,
        explanationAr: "مساءل واحد يعني قرارًا حاسمًا ومسؤولية واضحة عند الخطأ.",
        explanationEn:
          "One accountable person means decisive calls and clear responsibility when wrong.",
      },
      {
        questionAr:
          "حقل «المدينة» مكتوب بعشر صيغ ويكسر التقارير. من يقود الإصلاح؟",
        questionEn:
          "The 'city' field is written ten ways and breaks reports. Who leads the fix?",
        optionsAr: [
          "المشرف (Steward) مع المالك",
          "العملاء، دون أي استثناء أو مراجعة لاحقة",
          "شركة الشحن",
          "لا أحد، مشكلة تجميلية",
        ],
        optionsEn: [
          "The steward, with the owner",
          "The customers, with no exception or later review",
          "The shipping company",
          "Nobody, it is cosmetic",
        ],
        answer: 0,
        explanationAr:
          "معنى الحقول وجودتها اليومية عمل المشرف، بدعم قرار المالك.",
        explanationEn:
          "Field meaning and daily quality are the steward's work, backed by the owner's decision.",
      },
      {
        questionAr: "لماذا لا تكون تقنية المعلومات مالكة كل البيانات؟",
        questionEn: "Why should IT not own all data?",
        optionsAr: [
          "لأنها لا تفهم الحواسيب",
          "لأن قرارات الغرض والوصول مسؤولية أعمال ومساءلتها عند أصحابها، والتقنية حارسة منفّذة",
          "لأن الملكية ممنوعة",
          "لأن الأقسام الأخرى أسرع",
        ],
        optionsEn: [
          "Because it does not understand computers",
          "Because purpose and access decisions are business accountability; technology is the implementing custodian",
          "Because ownership is banned",
          "Because other departments are faster",
        ],
        answer: 1,
        explanationAr: "فصل القرار عن التنفيذ رقابة داخلية أساسية.",
        explanationEn:
          "Separating decision from execution is basic internal control.",
      },
    ],
  },
  {
    slug: "data-inventory-catalog-datahub-openmetadata",
    titleAr:
      "الجرد وكتالوج البيانات (Inventory & Catalog): DataHub وOpenMetadata",
    titleEn: "Data Inventory and Catalog: DataHub and OpenMetadata",
    summaryAr:
      "لا تحكم ما لا تراه. ابنِ جردًا (Inventory) صادقًا لأصول متجر نور، وحوّله إلى كتالوج بيانات (Data Catalog) حي بأدوات حقيقية مثل DataHub وOpenMetadata: بحث، مالكون، تعريفات، وحساسية، بدل ملفات متناثرة.",
    summaryEn:
      "You cannot govern what you cannot see. Build an honest inventory of Noor Store assets and turn it into a living data catalog with real tools like DataHub and OpenMetadata: search, owners, definitions, sensitivity, instead of scattered files.",
    duration: "80 دقيقة",
    source: "https://datahubproject.io/docs/",
    prerequisitesAr: [
      "الدرسان السابقان: الحوكمة والأدوار.",
      "معرفة بسيطة بجداول وقواعد بيانات.",
    ],
    prerequisitesEn: [
      "Previous lessons: governance and roles.",
      "Basic familiarity with tables and databases.",
    ],
    objectivesAr: [
      "الفرق بين الجرد (Inventory) والكتالوج (Catalog) وسجل المعالجة.",
      "تحديد ما يُسجَّل لكل أصل: مالك، غرض، حساسية، مصدر، احتفاظ.",
      "مقارنة DataHub وOpenMetadata واختيار ما يناسب حجم فريقك.",
      "اكتشاف الأصول تلقائيًا بالموصّلات (Connectors) ومراجعتها بشريًا.",
      "بناء جرد Python صغير وبحث فيه واكتشاف أصول بلا مالك.",
    ],
    objectivesEn: [
      "Distinguish inventory, catalog, and processing record.",
      "Decide what to record per asset: owner, purpose, sensitivity, source, retention.",
      "Compare DataHub and OpenMetadata and choose for your team size.",
      "Discover assets automatically with connectors and review them humanly.",
      "Build a small Python inventory, search it, and find ownerless assets.",
    ],
    explanationAr: [
      "سؤال بسيط يكشف نضج أي شركة: «أين توجد بيانات عملائنا بالضبط؟» في متجر نور قبل الجرد، الإجابة تخمين: قاعدة الطلبات، أداة التسويق، ملف Excel عند موظفة، نسخ احتياطية، وسجلات محادثات الدعم. الجرد (Data Inventory) قائمة شاملة بأصول البيانات (Data Assets): كل جدول وملف ونظام وتقرير، مع مالكه وغرضه وحساسيته ومكانه. الكتالوج (Data Catalog) هو الجرد حين يصبح أداة حية قابلة للبحث يستخدمها الفريق يوميًا: يبحث المحلل عن «إيراد» فيجد الجدول المعتمد وتعريفه ومالكه وآخر تحديث، بدل سؤال خمسة أشخاص وبناء جدول جديد.",
      "أدوات حقيقية مفتوحة المصدر: DataHub، نشأ في LinkedIn، قوي في النسب (Lineage) والبحث وربط الأنظمة الكبيرة. OpenMetadata أخف بدايةً، بواجهة ودودة وميزات جودة وملكية مدمجة. كلاهما يتصل بمصادر كثيرة عبر موصّلات (Connectors/Ingestion) تجلب أسماء الجداول والأعمدة تلقائيًا، ثم يضيف البشر ما لا تعرفه الآلة: الغرض والمالك والحساسية والتعريف التجاري. الأتمتة تجلب الهيكل، والبشر يضيفون المعنى؛ كتالوج بلا معنى بشري مقبرة، ومعنى بلا أتمتة يموت بتقادمه.",
      "ابدأ صغيرًا وذكيًا: أهم عشرين أصلًا تغطي معظم الخطر والقيمة، لا محاولة جرد كل شيء دفعة واحدة فتموت المبادرة. لكل أصل سجّل الحد الأدنى الحيوي: الاسم، الوصف بجملة، المالك والمشرف، الحساسية، المصدر، مدة الاحتفاظ، وآخر مراجعة. ثم اجعل الكتالوج بوابة العمل اليومي: طلب الوصول يبدأ منه، وتعريف المؤشر يوثَّق فيه، واجتماع الجودة يراجع أصوله بلا مالك. كتالوج يُزار يوميًا يعيش؛ كتالوج يُبنى للتدقيق فقط يموت بعد التدقيق.",
    ],
    explanationEn: [
      "A simple question reveals any company's maturity: 'Where exactly does our customer data live?' At Noor Store before inventory, the answer is guessing: orders database, marketing tool, an Excel file with one employee, backups, support chat logs. A data inventory is a comprehensive list of data assets — every table, file, system, and report — with owner, purpose, sensitivity, and location. A data catalog is that inventory become a living searchable tool the team uses daily: an analyst searches 'revenue' and finds the approved table, its definition, owner, and last update, instead of asking five people and building yet another table.",
      "Real open-source tools: DataHub, born at LinkedIn, strong in lineage, search, and connecting large estates. OpenMetadata is lighter to start, with a friendly UI and built-in quality and ownership features. Both connect to many sources via connectors/ingestion that fetch table and column names automatically; then humans add what machines cannot know: purpose, owner, sensitivity, business definition. Automation brings structure, humans add meaning; a catalog without human meaning is a graveyard, and meaning without automation dies of staleness.",
      "Start small and smart: the top twenty assets cover most risk and value; do not try to inventory everything at once or the initiative dies. Per asset record the vital minimum: name, one-sentence description, owner and steward, sensitivity, source, retention, last review. Then make the catalog the gateway of daily work: access requests start there, metric definitions are documented there, the quality meeting reviews its ownerless assets. A catalog visited daily lives; one built only for audit dies after the audit.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: جرد Python وبحث واكتشاف بلا مالك",
          en: "From zero: Python inventory, search, find ownerless",
        },
        paragraphs: {
          ar: [
            "نمثّل جرد متجر نور كقائمة قواميس، ثم نبحث عن أصول فيها «customer» ونطبع الأصول بلا مالك. هذا هو جوهر الكتالوج مصغّرًا: بيانات وصفية منظمة قابلة للسؤال. غيّر مالك ملف Excel إلى اسم وشغّل مجددًا لترى قائمة الخطر تنكمش.",
            "لاحظ أن أخطر أصل في القائمة ليس أكبرها، بل ملف Excel بلا مالك على جهاز شخصي: لا نسخ احتياطي مضمون، لا صلاحيات، لا حذف منظم. الجرد يكشف هذا النوع من الظلال (Shadow Data) التي لا تظهر في أي مخطط رسمي.",
          ],
          en: [
            "We model Noor Store's inventory as a list of dictionaries, search assets containing 'customer', and print ownerless assets. This is the catalog essence in miniature: structured metadata you can query. Give the Excel file an owner, rerun, and watch the risk list shrink.",
            "Notice the riskiest asset is not the largest but the ownerless Excel file on a personal laptop: no guaranteed backup, no permissions, no organized deletion. Inventory reveals such shadow data that appears in no official diagram.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# جرد مبسط لمتجر نور: بحث واكتشاف بلا مالك\nassets = [\n    {'name': 'customers', 'owner': 'cx_director', 'sensitivity': 'confidential'},\n    {'name': 'orders', 'owner': 'ops_manager', 'sensitivity': 'confidential'},\n    {'name': 'marketing_export.xlsx', 'owner': '', 'sensitivity': 'confidential'},\n    {'name': 'products', 'owner': 'catalog_lead', 'sensitivity': 'public'},\n]\nno_owner = [a['name'] for a in assets if not a['owner']]\nconf = [a['name'] for a in assets if a['sensitivity'] == 'confidential']\nprint(f'assets={len(assets)} confidential={len(conf)}')\nprint(f'no_owner={no_owner}')",
          explanation: {
            ar: "سطرًا سطرًا: (1-6) أربعة أصول بمالك وحساسية، وملف التسويق بلا مالك. (7) جمع الأصول بلا مالك. (8) جمع السرية. (9-10) النتيجة: 4 أصول، 3 سرية، وواحد بلا مالك يجب إسناده أو حذفه فورًا. في كتالوج حقيقي هذه الاستعلامات لوحات متابعة أسبوعية.",
            en: "Line by line: (1-6) four assets with owner and sensitivity; the marketing file has no owner. (7) collect ownerless. (8) collect confidential. (9-10) result: 4 assets, 3 confidential, one ownerless to assign or delete immediately. In a real catalog these queries are weekly dashboards.",
          },
          expectedOutput:
            "assets=4 confidential=3\nno_owner=['marketing_export.xlsx']",
        },
      },
      {
        title: {
          ar: "DataHub أم OpenMetadata؟ قرار عملي",
          en: "DataHub or OpenMetadata? A practical decision",
        },
        paragraphs: {
          ar: [
            "كلاهما مفتوح المصدر وقابل للاستضافة الذاتية، وكلاهما يجلب البيانات الوصفية من قواعد وبحيرات وأدوات ذكاء أعمال. الفرق في الثقل والتركيز: DataHub أعمق في النسب والأنظمة الضخمة وله مجتمع واسع، لكن تشغيله أثقل. OpenMetadata أسرع انطلاقًا لفريق صغير، بواجهة أبسط وميزات جودة واختبارات مدمجة.",
            "قاعدة اختيار: ابدأ بما يستطيع فريقك تشغيله وصيانته فعلًا، لا بما يبهر في العروض. كتالوج خفيف حيّ خير من منصة عظيمة مهجورة. ومهما اخترت، صمّم حقولك الوصفية أولًا على ورقة: الأداة تتغير، والبيانات الوصفية الجيدة تنتقل معك.",
          ],
          en: [
            "Both are open source and self-hostable, and both ingest metadata from databases, lakes, and BI tools. The difference is weight and focus: DataHub is deeper in lineage and huge estates with a wide community, but heavier to run. OpenMetadata starts faster for a small team, with a simpler UI and built-in quality and test features.",
            "Selection rule: start with what your team can actually operate and maintain, not what dazzles in demos. A light living catalog beats a great abandoned platform. Whatever you choose, design your metadata fields on paper first: tools change, good metadata moves with you.",
          ],
        },
        table: {
          title: {
            ar: "قرار: اختيار أداة الكتالوج",
            en: "Decision: choosing a catalog tool",
          },
          headers: {
            ar: ["المعيار", "DataHub", "OpenMetadata"],
            en: ["Criterion", "DataHub", "OpenMetadata"],
          },
          rows: [
            {
              cellsAr: ["البداية لفريق صغير", "أثقل تشغيلًا", "أسرع انطلاقًا"],
              cellsEn: [
                "Small-team start",
                "Heavier to operate",
                "Faster to launch",
              ],
            },
            {
              cellsAr: ["النسب والأنظمة الضخمة", "قوي جدًا", "جيد ومتطور"],
              cellsEn: [
                "Lineage and huge estates",
                "Very strong",
                "Good and evolving",
              ],
            },
            {
              cellsAr: ["الجودة والاختبارات", "عبر تكاملات", "مدمجة بوضوح"],
              cellsEn: [
                "Quality and tests",
                "Via integrations",
                "Clearly built in",
              ],
            },
            {
              cellsAr: [
                "متى تختاره؟",
                "منصة بيانات كبيرة متعددة الفرق",
                "فريق صغير يريد قيمة سريعة",
              ],
              cellsEn: [
                "Choose when?",
                "Large multi-team data platform",
                "Small team wanting quick value",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "اكتشاف تلقائي ومراجعة بشرية: لا أحدهما وحده",
          en: "Automatic discovery plus human review: neither alone",
        },
        paragraphs: {
          ar: [
            "الموصّلات تجلب آلاف الجداول والأعمدة في ساعات، لكنها لا تعرف أن جدول temp_final2 مهم أو مهمل، ولا أن عمود note يحتوي أرقام هواتف كتبها موظفو الدعم. لذلك كل اكتشاف تلقائي يتبعه فرز بشري: مالك مقترح، حساسية، وصف، وقرار إبقاء أو حذف.",
            "احذر فخ الاكتمال الوهمي: كتالوج فيه عشرة آلاف جدول بلا مالكين أسوأ من كتالوج فيه مئة أصل موثّق جيدًا، لأنه يوحي بسيطرة غير موجودة. قِس نسبة الأصول المهمة الموثقة، لا العدد الكلي. الجودة قبل الكمية في البيانات الوصفية كما في البيانات نفسها.",
          ],
          en: [
            "Connectors fetch thousands of tables and columns in hours, but they do not know whether temp_final2 matters or is abandoned, nor that a note column holds phone numbers typed by support staff. So every automatic discovery is followed by human triage: proposed owner, sensitivity, description, keep-or-delete decision.",
            "Beware false completeness: a catalog of ten thousand ownerless tables is worse than one hundred well-documented assets, because it implies control that does not exist. Measure the share of important assets documented, not the total count. Quality before quantity in metadata, as in data itself.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: الكتالوج نفسه خريطة كنز للمهاجم",
            en: "Security: the catalog itself is a treasure map for an attacker",
          },
          body: {
            ar: "كتالوج يصف أين البيانات الحساسة ومن يملكها هدف ثمين؛ احمِه بصلاحيات وتسجيل دخول قوي وتدقيق وصول، ولا تعرضه للعامة أبدًا.",
            en: "A catalog describing where sensitive data lives and who owns it is a valuable target; protect it with permissions, strong sign-in, and access auditing, and never expose it publicly.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: جرد كل شيء قبل أي قيمة",
          en: "Mistake: inventorying everything before any value",
        },
        body: {
          ar: "مشروع جرد شامل بلا أولويات يموت بعد أشهر بلا نتيجة. ابدأ بأهم عشرين أصلًا ووسّع بإيقاع ثابت.",
          en: "An all-at-once inventory with no priorities dies after months with no result. Start with the top twenty assets and expand at a steady rhythm.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بيانات وصفية بلا مالك تحديث",
          en: "Mistake: metadata with no update owner",
        },
        body: {
          ar: "وصف كُتب مرة ولا يُراجع يصبح كذبة رسمية. كل أصل له مشرف وتاريخ مراجعة وتنبيه عند التقادم.",
          en: "A description written once and never reviewed becomes an official lie. Every asset needs a steward, review date, and staleness alert.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان بيانات الظل",
          en: "Mistake: forgetting shadow data",
        },
        body: {
          ar: "ملفات Excel والنسخ على الأجهزة وروابط المشاركة أصول حقيقية بخطر حقيقي. الجرد يشملها أو لا قيمة له.",
          en: "Excel files, laptop copies, and sharing links are real assets with real risk. Inventory includes them or it is worthless.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: جرد عشرين أصلًا",
          en: "Exercise: inventory of twenty assets",
        },
        prompt: {
          ar: "لنشاط تعرفه، اكتب جدول جرد من 10 أصول على الأقل: الاسم، المكان، المالك، الحساسية، الغرض. ضع علامة على الأصول بلا مالك واقترح مالكًا لكل.",
          en: "For an activity you know, write an inventory table of at least 10 assets: name, location, owner, sensitivity, purpose. Mark ownerless assets and propose an owner for each.",
        },
        requirements: {
          ar: [
            "10 أصول حقيقية متنوعة: جداول وملفات وتقارير.",
            "حساسية معللة لكل أصل.",
          ],
          en: [
            "10 real varied assets: tables, files, reports.",
            "Reasoned sensitivity per asset.",
          ],
        },
        hint: {
          ar: "اسأل كل فريق: ما الملف الذي لو اختفى توقف عملك؟ ستكتشف أصولًا خفية.",
          en: "Ask each team: which file, if it vanished, would stop your work? You will discover hidden assets.",
        },
        solution: {
          language: "bash",
          code: "cat > inventory.txt <<'EOF'\nasset                 location        owner         sensitivity\ncustomers             app database    cx_director   confidential\norders                app database    ops_manager   confidential\nmarketing_export.xlsx laptop          NONE          confidential\nsupport_chats         helpdesk tool   support_lead  confidential\nproducts              app database    catalog_lead  public\nEOF\ncat inventory.txt",
          explanation: {
            ar: "حتى خمسة صفوف صادقة تكشف خطرًا واحدًا على الأقل يستحق إجراءً فوريًا؛ هذا هو عائد الجرد الأول.",
            en: "Even five honest rows reveal at least one risk deserving immediate action; that is the first inventory's payoff.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حقول كتالوج مصممة قبل الأداة",
          en: "Exercise: catalog fields designed before the tool",
        },
        prompt: {
          ar: "صمّم قائمة حقول بيانات وصفية لكتالوج متجر نور: 8 حقول على الأقل، لكل حقل تعريف ومن يملؤه ومتى يُراجع. ثم قرر: DataHub أم OpenMetadata لفريق من ثلاثة؟ وعلّل.",
          en: "Design metadata fields for Noor Store's catalog: at least 8 fields, each with definition, who fills it, and review cadence. Then decide: DataHub or OpenMetadata for a team of three? Justify.",
        },
        requirements: {
          ar: [
            "8 حقول بتعريفات واضحة.",
            "قرار أداة معلل بحجم الفريق لا بالشهرة.",
          ],
          en: [
            "8 fields with clear definitions.",
            "Tool decision justified by team size, not fame.",
          ],
        },
        hint: {
          ar: "حقول لا يملؤها أحد بانتظام احذفها من التصميم؛ البساطة تعيش.",
          en: "Delete fields nobody will fill regularly; simplicity survives.",
        },
        solution: {
          language: "yaml",
          code: "fields:\n  - name: owner        # filled by steward, reviewed quarterly\n  - name: steward\n  - name: description  # one sentence, business language\n  - name: sensitivity  # public/internal/confidential/restricted\n  - name: purpose\n  - name: source_system\n  - name: retention\n  - name: last_reviewed\ndecision: OpenMetadata # team of 3, faster start, built-in quality",
          explanation: {
            ar: "تصميم الحقول أولًا يجعل تقييم أي أداة سؤالًا عمليًا: هل تدعم حقولنا وإيقاعنا؟ لا سؤال انبهار.",
            en: "Designing fields first makes evaluating any tool practical: does it support our fields and rhythm? Not a question of dazzle.",
          },
        },
      },
    ],
    takeawaysAr: [
      "لا تحكم ما لا تراه: الجرد أول خطوة حوكمة عملية.",
      "الكتالوج جرد حي قابل للبحث يستخدم يوميًا، لا وثيقة تدقيق.",
      "الأتمتة تجلب الهيكل والبشر يضيفون المعنى والمالك والحساسية.",
      "ابدأ بأهم عشرين أصلًا وقِس نسبة الموثق منها.",
      "بيانات الظل على الأجهزة أصول بخطر كامل.",
    ],
    takeawaysEn: [
      "You cannot govern what you cannot see: inventory is governance's first practical step.",
      "A catalog is a living searchable inventory used daily, not an audit document.",
      "Automation brings structure; humans add meaning, owner, and sensitivity.",
      "Start with the top twenty assets and measure the documented share.",
      "Shadow data on laptops is an asset with full risk.",
    ],
    glossary: [
      {
        term: "جرد البيانات (Data Inventory)",
        definition: {
          ar: "قائمة شاملة بأصول البيانات ومالكيها وأغراضها وحساسيتها وأماكنها.",
          en: "Comprehensive list of data assets with owners, purposes, sensitivity, and locations.",
        },
      },
      {
        term: "كتالوج البيانات (Data Catalog)",
        definition: {
          ar: "أداة حية قابلة للبحث في البيانات الوصفية يستخدمها الفريق يوميًا.",
          en: "Living searchable metadata tool the team uses daily.",
        },
      },
      {
        term: "أصل بيانات (Data Asset)",
        definition: {
          ar: "جدول أو ملف أو تقرير أو نظام له قيمة ومسؤولية محددة.",
          en: "A table, file, report, or system with defined value and accountability.",
        },
      },
      {
        term: "بيانات الظل (Shadow Data)",
        definition: {
          ar: "نسخ بيانات خارج الأنظمة الرسمية: ملفات أجهزة وروابط مشاركة منسية.",
          en: "Data copies outside official systems: laptop files and forgotten sharing links.",
        },
      },
      {
        term: "الموصّل (Connector)",
        definition: {
          ar: "برنامج يجلب البيانات الوصفية تلقائيًا من مصدر إلى الكتالوج.",
          en: "Software automatically ingesting metadata from a source into the catalog.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# بحث في كتالوج مبسط\ncatalog = {'customers': 'cx_director', 'orders': 'ops_manager', 'products': 'catalog_lead'}\nfor name, owner in catalog.items():\n    print(f'{name}: owner={owner}')",
    quiz: [
      {
        questionAr:
          "محللة تبحث «إيراد» في الكتالوج فتجد جدولًا معتمدًا بتعريف ومالك. ما القيمة؟",
        questionEn:
          "An analyst searches 'revenue' and finds an approved table with definition and owner. The value?",
        optionsAr: [
          "زخرفة إدارية، مهما كانت حساسية البيانات أو حجمها، اعتمادًا على الانطباع العام وحده",
          "قرار أسرع بلا جداول مكررة وتعريفات متنازعة",
          "بطء مقصود",
          "إلغاء الحاجة للمحللين",
        ],
        optionsEn: [
          "Administrative decoration, whatever the data sensitivity or volume, relying on general impression alone",
          "Faster decisions without duplicate tables and disputed definitions",
          "Deliberate slowness",
          "Removing the need for analysts",
        ],
        answer: 1,
        explanationAr: "الكتالوج الحي يختصر البحث ويوحّد المعنى.",
        explanationEn: "A living catalog shortens search and unifies meaning.",
      },
      {
        questionAr: "موصّل اكتشف 8000 جدول بلا مالكين. التقييم الصحيح؟",
        questionEn:
          "A connector discovered 8,000 ownerless tables. Correct assessment?",
        optionsAr: [
          "حوكمة ممتازة بالعدد، اعتمادًا على الانطباع العام وحده، دون توثيق أو مسؤول محدد",
          "اكتمال وهمي؛ القيمة في توثيق الأصول المهمة بمالكين وحساسية",
          "نحتاج موصّلًا آخر",
          "احذف الكتالوج",
        ],
        optionsEn: [
          "Excellent governance by count, relying on general impression alone, without documentation or a named owner",
          "False completeness; value is documenting important assets with owners and sensitivity",
          "We need another connector",
          "Delete the catalog",
        ],
        answer: 1,
        explanationAr: "العدد بلا معنى بشري يوحي بسيطرة غير موجودة.",
        explanationEn:
          "Count without human meaning implies control that does not exist.",
      },
      {
        questionAr: "فريق من ثلاثة يبدأ كتالوجًا. الاختيار الأرجح ولماذا؟",
        questionEn:
          "A team of three starts a catalog. Likeliest choice and why?",
        optionsAr: [
          "DataHub لأنه الأشهر دائمًا، دون توثيق أو مسؤول محدد، في كل الأنظمة والبلدان بالطريقة نفسها",
          "OpenMetadata لبداية أسرع وتشغيل أخف يناسب حجم الفريق",
          "لا أداة أبدًا",
          "جدول ورقي",
        ],
        optionsEn: [
          "DataHub because it is always most famous, without documentation or a named owner, in all systems and countries identically",
          "OpenMetadata for faster start and lighter operation fitting team size",
          "No tool ever",
          "A paper table",
        ],
        answer: 1,
        explanationAr: "اختر ما يستطيع فريقك تشغيله وصيانته فعلًا.",
        explanationEn:
          "Choose what your team can actually operate and maintain.",
      },
      {
        questionAr: "لماذا يُحمى الكتالوج نفسه بصلاحيات قوية؟",
        questionEn: "Why protect the catalog itself with strong permissions?",
        optionsAr: [
          "لأنه بطيء",
          "لأنه خريطة بأماكن البيانات الحساسة ومالكيها، هدف ثمين للمهاجم",
          "لأنه عام",
          "لأنه بلا قيمة",
        ],
        optionsEn: [
          "Because it is slow",
          "Because it maps where sensitive data lives and its owners — a valuable attacker target",
          "Because it is public",
          "Because it is worthless",
        ],
        answer: 1,
        explanationAr: "البيانات الوصفية عن الحساسية حساسة بذاتها.",
        explanationEn: "Metadata about sensitivity is itself sensitive.",
      },
    ],
  },
  {
    slug: "classification-labeling-pii-detection",
    titleAr:
      "التصنيف والوسم (Classification & Labeling) واكتشاف البيانات الشخصية PII",
    titleEn: "Classification and Labeling, and Detecting Personal Data (PII)",
    summaryAr:
      "ليست كل البيانات متساوية الخطر. ابنِ سلم تصنيف (Classification) من عام إلى مقيّد، ووسم (Labeling) الأعمدة في متجر نور، واكتشف البيانات الشخصية (PII) آليًا بتعبيرات نمطية (Regex) في Python بمخرجات حرفية.",
    summaryEn:
      "Not all data carries equal risk. Build a classification ladder from public to restricted, label Noor Store's columns, and detect personal data (PII) automatically with regular expressions in Python with literal output.",
    duration: "80 دقيقة",
    source: "https://www.nist.gov/privacy-framework",
    prerequisitesAr: [
      "الدرس السابق: الجرد والكتالوج.",
      "معرفة بسيطة بأنماط النصوص والبريد الإلكتروني.",
    ],
    prerequisitesEn: [
      "Previous lesson: inventory and catalog.",
      "Basic familiarity with text patterns and email addresses.",
    ],
    objectivesAr: [
      "بناء سلم تصنيف من أربع درجات بقواعد معالجة لكل درجة.",
      "تعريف البيانات الشخصية (PII) والحساسة منها وتمييزها عن البيانات العامة.",
      "وسم الأعمدة يدويًا وآليًا ومراجعة الأخطاء البشرية.",
      "كتابة كاشف PII بالتعبيرات النمطية (Regex) واختباره على نصوص خيالية.",
      "معرفة حدود الكشف الآلي: إيجابيات وسلبيات كاذبة.",
    ],
    objectivesEn: [
      "Build a four-level classification ladder with handling rules per level.",
      "Define personal data (PII) and sensitive PII, distinguishing public data.",
      "Label columns manually and automatically, reviewing human errors.",
      "Write a PII detector with regular expressions and test it on fictional text.",
      "Know automated detection limits: false positives and negatives.",
    ],
    explanationAr: [
      "التصنيف (Classification) هو وضع كل بيان في درجة خطر تحدد كيف يُعالج: من يراه، هل يُشفَّر، هل يخرج من الشركة، وكم يُحتفظ به. سلم عملي من أربع درجات: عام (Public) كأسعار المنتجات المنشورة، داخلي (Internal) كتقارير مبيعات مجمعة، سري (Confidential) كأسماء العملاء وعناوينهم، ومقيّد (Restricted) كأرقام بطاقات الدفع وكلمات المرور المشفرة والبيانات الصحية. الدرجة ليست زخرفة؛ كل درجة تربط بقواعد معالجة (Handling Rules) مكتوبة، وإلا صار التصنيف ملصقات ملونة بلا أثر.",
      "البيانات الشخصية (Personally Identifiable Information - PII) أي معلومة تخص شخصًا معروفًا أو قابلًا للتعريف: اسم، بريد، هاتف، عنوان، معرّف جهاز، وحتى تركيبة حقول تبدو بريئة منفردة لكنها تعرّف شخصًا مجتمعة، كالرمز البريدي وتاريخ الميلاد والجنس في قرية صغيرة. وفوقها بيانات حساسة خاصة (Sensitive PII) كالصحة والمعتقدات والبيومترية، حمايتها أشد قانونًا وأخلاقًا. في متجر نور: جدول المنتجات عام، جدول الطلبات سري، وأرقام البطاقات لا تُخزن أصلًا عندنا بل عند مزود دفع متخصص، وهذا بحد ذاته قرار تصنيف حكيم: أخطر بيانات لا تلمسها.",
      "الوسم (Labeling) تطبيق التصنيف فعليًا على الجداول والأعمدة والملفات، يدويًا بخبرة المشرف أو آليًا بأدوات كشف تبحث عن أنماط: بريد إلكتروني، رقم هاتف، رقم بطاقة بصيغة معروفة. الآلي سريع وواسع لكنه يخطئ: رقم طلب من 16 خانة قد يُشبه بطاقة (إيجابية كاذبة False Positive)، واسم مكتوب بحروف عربية قد يفوته الكاشف (سلبية كاذبة False Negative). لذلك النمط الصحيح: كشف آلي يقترح، وبشري يراجع العينات والحدود، وقواعد تتحسن. سنبني كاشفًا صغيرًا بأنفسنا لنفهم حدوده من الداخل لا من الدعاية.",
    ],
    explanationEn: [
      "Classification places each data item on a risk level that determines how it is handled: who sees it, whether it is encrypted, whether it leaves the company, how long it is kept. A practical four-level ladder: public, like published product prices; internal, like aggregated sales reports; confidential, like customer names and addresses; restricted, like payment card numbers, hashed passwords, and health data. The level is not decoration; each level binds to written handling rules, otherwise classification is colored stickers with no effect.",
      "Personally identifiable information (PII) is any information about an identified or identifiable person: name, email, phone, address, device identifier, even a combination of fields innocent alone but identifying together, like postcode, birthdate, and gender in a small village. Above it sits sensitive PII — health, beliefs, biometrics — with stricter legal and ethical protection. At Noor Store: products table is public, orders confidential, and card numbers are not stored with us at all but with a specialist payment provider — itself a wise classification decision: the most dangerous data, you do not touch.",
      "Labeling applies classification actually to tables, columns, and files, manually by steward expertise or automatically by detection tools searching patterns: email, phone, card-shaped numbers. Automation is fast and wide but errs: a 16-digit order number may resemble a card (false positive), and an Arabic-script name may slip past the detector (false negative). So the right pattern: automation proposes, humans review samples and edges, rules improve. We will build a small detector ourselves to understand its limits from inside, not from marketing.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: كاشف PII بالتعبيرات النمطية",
          en: "From zero: a PII detector with regular expressions",
        },
        paragraphs: {
          ar: [
            "التعبير النمطي (Regular Expression - Regex) وصف لشكل نص: البريد حروف ثم @ ثم نطاق، والهاتف أرقام متتالية. سنبحث في ملاحظة دعم خيالية عن بريد وهاتف ورقم طويل يشبه بطاقة، ونطبع ما وُجد. جرّب تغيير رقم الهاتف إلى كلمات ولاحظ اختفاءه من النتيجة: الكاشف يرى الشكل لا المعنى.",
            "كل النصوص هنا خيالية مخترعة للتدريب. في العمل الحقيقي لا تختبر كاشفات على بيانات عملاء حقيقية في بيئة غير محمية؛ استخدم بيانات مصنّعة (Synthetic Data) تشبه الشكل ولا تخص أحدًا.",
          ],
          en: [
            "A regular expression (regex) describes a text shape: email is characters, @, then a domain; phone is consecutive digits. We search a fictional support note for email, phone, and a long card-like number, and print findings. Change the phone to words and watch it vanish: the detector sees shape, not meaning.",
            "All text here is invented for training. In real work never test detectors on real customer data in an unprotected environment; use synthetic data that mimics shape and belongs to nobody.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# كاشف بيانات شخصية بسيط في ملاحظة دعم خيالية\nimport re\nnote = 'تواصلت سارة sara@example.com هاتف 01001234567 وبطاقة 4111 1111 1111 1111'\npatterns = {\n    'email': r'[\\w.]+@[\\w.]+\\.\\w+',\n    'phone': r'01\\d{9}',\n    'card_like': r'\\d{4} \\d{4} \\d{4} \\d{4}',\n}\nfor kind, pat in patterns.items():\n    found = re.findall(pat, note)\n    print(f'{kind}: {found}')",
          explanation: {
            ar: "سطرًا سطرًا: (1) استيراد مكتبة التعبيرات النمطية re. (2) ملاحظة خيالية فيها بريد وهاتف ورقم بطاقة تجريبي مشهور. (3-7) ثلاثة أنماط: بريد، هاتف يبدأ 01 و11 رقمًا، وأربع مجموعات من أربع خانات. (8-10) بحث وطباعة كل نوع. النتيجة تكشف الثلاثة، وتنذر أن ملاحظات الدعم الحرة مخزن PII خفي يجب وسمه سريًا.",
            en: "Line by line: (1) import the regex library re. (2) fictional note with email, phone, and a famous test card number. (3-7) three patterns: email, phone starting 01 with 11 digits, four groups of four digits. (8-10) search and print each kind. All three are found, warning that free-text support notes are a hidden PII store to label confidential.",
          },
          expectedOutput:
            "email: ['sara@example.com']\nphone: ['01001234567']\ncard_like: ['4111 1111 1111 1111']",
        },
      },
      {
        title: {
          ar: "سلم التصنيف وقواعد المعالجة لكل درجة",
          en: "The classification ladder and handling rules per level",
        },
        paragraphs: {
          ar: [
            "الجدول التالي قلب الدرس: درجة بلا قواعد معالجة لا قيمة لها. لاحظ تدرج الصرامة: كلما ارتفعت الدرجة قلّ من يرى، وزاد التشفير والتسجيل، وضاقت المشاركة الخارجية. طبّق هذا السلم على أصول جردك من الدرس السابق وستجد أن معظم الخطر يتركز في أصول قليلة.",
            "قاعدة عملية: صنّف على مستوى العمود لا الجدول فقط حين يختلط المحتوى؛ جدول طلبات فيه مبلغ عام نسبيًا وعنوان سري، ووسم العمود يتيح مشاركة المبالغ مجمعة دون العناوين. وكلما أمكن، اخفض الدرجة بالتجميع أو التجهيل بدل حماية الصيغة الخام للأبد.",
          ],
          en: [
            "The table below is the lesson's heart: a level without handling rules is worthless. Notice strictness graduating: higher level, fewer viewers, more encryption and logging, narrower external sharing. Apply this ladder to your inventory from the previous lesson and most risk concentrates in few assets.",
            "Practical rule: classify at column level, not only table, when content mixes; an orders table holds relatively general amounts and confidential addresses, and column labeling lets you share aggregated amounts without addresses. Whenever possible, lower the level by aggregation or anonymization instead of protecting the raw form forever.",
          ],
        },
        table: {
          title: {
            ar: "قرار: سلم تصنيف متجر نور",
            en: "Decision: Noor Store classification ladder",
          },
          headers: {
            ar: ["الدرجة", "أمثلة", "قواعد المعالجة"],
            en: ["Level", "Examples", "Handling rules"],
          },
          rows: [
            {
              cellsAr: [
                "عام (Public)",
                "أسعار ومنتجات منشورة",
                "نشر حر، لا قيود",
              ],
              cellsEn: [
                "Public",
                "Published prices and products",
                "Free publication, no restrictions",
              ],
            },
            {
              cellsAr: [
                "داخلي (Internal)",
                "مبيعات مجمعة بلا أسماء",
                "موظفون فقط، لا نشر خارجي",
              ],
              cellsEn: [
                "Internal",
                "Aggregated sales, no names",
                "Staff only, no external publication",
              ],
            },
            {
              cellsAr: [
                "سري (Confidential)",
                "أسماء وعناوين وهواتف",
                "صلاحيات ضيقة، تشفير، تسجيل وصول",
              ],
              cellsEn: [
                "Confidential",
                "Names, addresses, phones",
                "Narrow permissions, encryption, access logging",
              ],
            },
            {
              cellsAr: [
                "مقيّد (Restricted)",
                "بطاقات، كلمات مرور، صحة",
                "لا تخزين عندنا إن أمكن، موافقة خاصة، تدقيق مشدد",
              ],
              cellsEn: [
                "Restricted",
                "Cards, passwords, health",
                "Avoid storing if possible, special approval, strict audit",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حدود الكشف الآلي وإدارتها بصدق",
          en: "Automated detection limits, managed honestly",
        },
        paragraphs: {
          ar: [
            "كاشفنا وجد الشكل المعروف وفوّت ما لا شكل ثابت له: اسم شخص، عنوان مكتوب بكلمات، رقم هوية بصيغة محلية لم نبرمجها. أدوات السوق تضيف قواميس وقواعد بلدان وتعلمًا آليًا، لكن المبدأ ثابت: الكشف احتمالي، والمراجعة البشرية للعينات تقيس دقته الحقيقية في بياناتك أنت.",
            "قِس كاشفك برقمين: الدقة (Precision) كم من تنبيهاته صحيحة، والاستدعاء (Recall) كم من الحقيقي التقطه. كاشف يصرخ على كل رقم يُهمل، وكاشف صامت يفوّت الخطر. اضبط العتبة حسب الدرجة: للمقيّد فضّل الاستدعاء العالي ولو زادت المراجعة، وللداخلي فضّل الدقة حتى لا يغرق الفريق.",
          ],
          en: [
            "Our detector found known shapes and missed what has no fixed shape: a person's name, an address in words, a local ID format we did not program. Market tools add dictionaries, country rules, and machine learning, but the principle holds: detection is probabilistic, and human sample review measures its real accuracy on your data.",
            "Measure your detector with two numbers: precision — how many alerts are correct; recall — how much of the real it caught. A detector screaming at every number gets ignored; a silent one misses danger. Tune by level: for restricted prefer high recall even with more review; for internal prefer precision so the team does not drown.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: التركيبات تعرّف الأشخاص",
            en: "Warning: combinations identify people",
          },
          body: {
            ar: "حقول بريئة منفردة قد تعرّف شخصًا مجتمعة في مجموعة صغيرة. قبل مشاركة بيانات «مجهولة» اسأل: كم شخصًا يشارك هذه التركيبة بالضبط؟",
            en: "Innocent fields alone may identify a person combined in a small group. Before sharing 'anonymous' data ask: how many people share exactly this combination?",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تصنيف كل شيء سريًا",
          en: "Mistake: classifying everything confidential",
        },
        body: {
          ar: "حين كل شيء سري لا أولوية لشيء، وتُهدر الحماية على أسعار منشورة بينما العناوين تنتظر. التدرج الصادق هو الحماية.",
          en: "When everything is confidential nothing has priority, and protection is wasted on published prices while addresses wait. Honest graduation is protection.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الثقة العمياء بالكاشف الآلي",
          en: "Mistake: blind trust in the automated detector",
        },
        body: {
          ar: "الكاشف يفوّت الأسماء والعناوين النصية والصيغ المحلية. عينات مراجعة بشرية دورية شرط، لا رفاهية.",
          en: "Detectors miss names, textual addresses, and local formats. Periodic human sample review is a requirement, not a luxury.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: وسم الجدول ونسيان الأعمدة الحرة",
          en: "Mistake: labeling the table, forgetting free-text columns",
        },
        body: {
          ar: "عمود ملاحظات الدعم مليء بهواتف وبطاقات كتبها البشر. النص الحر أخطر أعمدة الجدول غالبًا.",
          en: "The support-notes column is full of phones and cards typed by humans. Free text is usually a table's most dangerous column.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: وسّع كاشف PII",
          en: "Exercise: extend the PII detector",
        },
        prompt: {
          ar: "أضف نمطًا لرقم طويل من 14 خانة متصلة (شكل هوية محتمل) واختبره على نص خيالي فيه رقم طلب من 8 خانات ورقم من 14 خانة، واطبع النتائج وفسّر خطر الإيجابية الكاذبة.",
          en: "Add a pattern for a 14-digit continuous number (possible ID shape), test on fictional text with an 8-digit order number and a 14-digit number, print results, and explain false-positive risk.",
        },
        requirements: {
          ar: [
            "نمط جديد يعمل بمخرجات مطبوعة.",
            "تفسير متى يكون الرقم الطويل ليس هوية.",
          ],
          en: [
            "A working new pattern with printed output.",
            "Explanation of when a long number is not an ID.",
          ],
        },
        hint: {
          ar: "استخدم حدود الكلمة \\b حول النمط حتى لا تلتقط جزءًا من رقم أطول.",
          en: "Use word boundaries \\b around the pattern so you do not catch part of a longer number.",
        },
        solution: {
          language: "python",
          code: "import re\ntext = 'طلب 12345678 ورقم 29001011234567 للتجربة فقط'\nfound = re.findall(r'\\b\\d{14}\\b', text)\nprint(f'id_like: {found}')\nprint('note: shape only; a long order id could match too')",
          explanation: {
            ar: "الكاشف التقط الرقم الطويل وتجاهل رقم الطلب القصير؛ لكن الشكل وحده لا يثبت أنه هوية، فالمراجعة البشرية تحسم.",
            en: "The detector caught the long number and ignored the short order number; but shape alone does not prove identity — human review decides.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صنّف أعمدة جدول الطلبات",
          en: "Exercise: classify orders-table columns",
        },
        prompt: {
          ar: "صنّف أعمدة: order_id, customer_name, address, amount, product, note, created_at إلى درجات السلم الأربع، وعلّل كل عمود بسطر، واقترح عمودًا يمكن خفض درجته بالتجميع.",
          en: "Classify columns order_id, customer_name, address, amount, product, note, created_at into the four ladder levels, justify each in a line, and propose a column whose level aggregation can lower.",
        },
        requirements: {
          ar: ["سبعة أعمدة مصنفة معللة.", "اقتراح تجميع عملي واحد."],
          en: [
            "Seven columns classified with reasoning.",
            "One practical aggregation proposal.",
          ],
        },
        hint: {
          ar: "عمود note حر؛ فكّر فيما قد يكتبه البشر فيه لا فيما صُمم له.",
          en: "The note column is free text; think what humans may write in it, not what it was designed for.",
        },
        solution: {
          language: "bash",
          code: "cat > columns.txt <<'EOF'\norder_id       internal      # meaningless alone, joins to customer\ncustomer_name  confidential  # direct identifier\naddress        confidential  # direct identifier\namount         internal      # aggregate to public-safe totals\nproduct        public        # published catalog\nnote           confidential  # free text may hold phones/cards\ncreated_at     internal      # timing patterns, low alone\nEOF\ncat columns.txt",
          explanation: {
            ar: "تصنيف على مستوى العمود يتيح مشاركة مبالغ مجمعة ومنتجات دون كشف أسماء وعناوين؛ هذه قيمة الوسم الدقيق.",
            en: "Column-level classification lets you share aggregated amounts and products without exposing names and addresses; that is precise labeling's value.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التصنيف درجة خطر مربوطة بقواعد معالجة، لا ملصق لوني.",
      "PII أي ما يعرّف شخصًا، وتركيبات الحقول قد تعرّف مجتمعة.",
      "أخطر البيانات لا تلمسها إن أمكن، كالبطاقات عند مزود متخصص.",
      "الكشف الآلي يقترح والبشري يراجع؛ قِس الدقة والاستدعاء.",
      "النص الحر أخطر الأعمدة غالبًا.",
    ],
    takeawaysEn: [
      "Classification is a risk level bound to handling rules, not a colored label.",
      "PII is whatever identifies a person; field combinations can identify together.",
      "Do not touch the most dangerous data if possible, like cards at a specialist provider.",
      "Automation proposes, humans review; measure precision and recall.",
      "Free text is usually the most dangerous column.",
    ],
    glossary: [
      {
        term: "التصنيف (Classification)",
        definition: {
          ar: "وضع البيانات في درجة خطر تحدد قواعد معالجتها وحمايتها.",
          en: "Placing data on a risk level determining its handling and protection rules.",
        },
      },
      {
        term: "الوسم (Labeling)",
        definition: {
          ar: "تطبيق التصنيف فعليًا على الجداول والأعمدة والملفات.",
          en: "Actually applying classification to tables, columns, and files.",
        },
      },
      {
        term: "البيانات الشخصية (PII)",
        definition: {
          ar: "معلومات تخص شخصًا معروفًا أو قابلًا للتعريف منفردة أو مجتمعة.",
          en: "Information about an identified or identifiable person, alone or combined.",
        },
      },
      {
        term: "التعبير النمطي (Regex)",
        definition: {
          ar: "وصف لشكل نص للبحث عن أنماط كالبريد والهاتف.",
          en: "A text-shape description for searching patterns like email and phone.",
        },
      },
      {
        term: "إيجابية كاذبة (False Positive)",
        definition: {
          ar: "تنبيه كاشف على شيء ليس خطرًا حقيقيًا، كرقم طلب يشبه بطاقة.",
          en: "Detector alert on something not truly risky, like an order number resembling a card.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# تصنيف سريع حسب وجود معرفات\ncols = {'product': 'public', 'address': 'confidential', 'amount': 'internal'}\nfor c, level in cols.items():\n    print(f'{c}: {level}')",
    quiz: [
      {
        questionAr: "جدول فيه أسعار منشورة وعناوين عملاء. التصنيف الصحيح؟",
        questionEn:
          "A table holds published prices and customer addresses. Correct classification?",
        optionsAr: [
          "كل الجدول عام، ولو تعارض ذلك مع غرض الجمع الأصلي",
          "على مستوى العمود: الأسعار عامة والعناوين سرية",
          "كل الجدول مقيّد",
          "بلا تصنيف",
        ],
        optionsEn: [
          "Whole table public, even if it conflicts with the original collection purpose",
          "Column level: prices public, addresses confidential",
          "Whole table restricted",
          "No classification",
        ],
        answer: 1,
        explanationAr:
          "الوسم الدقيق على مستوى العمود يتيح مشاركة الآمن وحماية الخطر.",
        explanationEn:
          "Precise column labeling shares the safe and protects the risky.",
      },
      {
        questionAr: "كاشف وسم رقم طلب من 16 خانة كبطاقة دفع. هذا مثال على؟",
        questionEn:
          "A detector labeled a 16-digit order number as a payment card. This is?",
        optionsAr: [
          "سلبية كاذبة، دون قياس أثره على العملاء أو الفرق",
          "إيجابية كاذبة (False Positive)",
          "تشفير",
          "تجهيل",
        ],
        optionsEn: [
          "False negative, without measuring impact on customers or teams",
          "False positive",
          "Encryption",
          "Anonymization",
        ],
        answer: 1,
        explanationAr:
          "تنبيه على غير خطر حقيقي يهدر مراجعة ويضعف الثقة بالكاشف.",
        explanationEn:
          "Alerting on non-risk wastes review and weakens trust in the detector.",
      },
      {
        questionAr: "لماذا لا يخزّن متجر نور أرقام البطاقات عنده؟",
        questionEn: "Why does Noor Store not store card numbers itself?",
        optionsAr: [
          "لأن البطاقات عامة، لأن الأداة وحدها تضمن النتيجة دائمًا، دون أي استثناء أو مراجعة لاحقة",
          "أخطر البيانات عند مزود متخصص يقلل الخطر والمسؤولية جذريًا",
          "لأن التخزين ممنوع على الجميع",
          "لأن الأرقام طويلة",
        ],
        optionsEn: [
          "Because cards are public, because the tool alone always guarantees the outcome, with no exception or later review",
          "The most dangerous data at a specialist provider radically reduces risk and liability",
          "Because storage is banned for everyone",
          "Because numbers are long",
        ],
        answer: 1,
        explanationAr: "عدم لمس البيانات المقيّدة أقوى حماية وأرخصها.",
        explanationEn:
          "Not touching restricted data is the strongest, cheapest protection.",
      },
      {
        questionAr:
          "بيانات «مجهولة» فيها رمز بريدي وتاريخ ميلاد وجنس لقرية صغيرة. الخطر؟",
        questionEn:
          "'Anonymous' data with postcode, birthdate, and gender for a small village. The risk?",
        optionsAr: [
          "لا خطر، لا أسماء",
          "التركيبة قد تعرّف أشخاصًا بعينهم رغم غياب الاسم",
          "الخطر في الألوان",
          "تحتاج تشفيرًا فقط",
        ],
        optionsEn: [
          "No risk, no names",
          "The combination may identify specific people despite no name",
          "Risk is in colors",
          "It only needs encryption",
        ],
        answer: 1,
        explanationAr: "التعريف بالتركيبة خطر حقيقي في المجموعات الصغيرة.",
        explanationEn:
          "Identification by combination is a real risk in small groups.",
      },
    ],
  },
  {
    slug: "lineage-openlineage-impact-analysis",
    titleAr: "نسب البيانات (Lineage) وتحليل الأثر بـOpenLineage",
    titleEn: "Data Lineage and Impact Analysis with OpenLineage",
    summaryAr:
      "من أين جاء هذا الرقم؟ وأين يذهب لو تغيّر؟ تعلّم نسب البيانات (Lineage) من المصدر إلى التقرير، وبناء رسم تدفق لمتجر نور، واستخدام معيار OpenLineage المفتوح، وتحليل أثر (Impact Analysis) أي تغيير قبل تنفيذه.",
    summaryEn:
      "Where did this number come from? Where does it go if it changes? Learn data lineage from source to report, build a flow graph for Noor Store, use the open OpenLineage standard, and run impact analysis before any change.",
    duration: "75 دقيقة",
    source: "https://openlineage.io/docs/",
    prerequisitesAr: [
      "الدرس السابق: التصنيف والوسم.",
      "معرفة بسيطة بجداول وتقارير وخطوط نقل بيانات.",
    ],
    prerequisitesEn: [
      "Previous lesson: classification and labeling.",
      "Basic familiarity with tables, reports, and data pipelines.",
    ],
    objectivesAr: [
      "تعريف نسب البيانات (Lineage) على مستوى الجدول والعمود.",
      "رسم تدفق بيانات متجر نور من المصدر إلى لوحة المؤشرات.",
      "شرح OpenLineage: أحداث تشغيل (Run Events) ووظائف ومجموعات بيانات.",
      "تنفيذ تحليل أثر قبل تغيير عمود أو حذف جدول.",
      "بناء رسم نسب Python صغير وحساب التابعين (Downstream) لأصل.",
    ],
    objectivesEn: [
      "Define lineage at table and column level.",
      "Draw Noor Store's data flow from source to dashboard.",
      "Explain OpenLineage: run events, jobs, and datasets.",
      "Perform impact analysis before changing a column or deleting a table.",
      "Build a small Python lineage graph and compute an asset's downstream dependents.",
    ],
    explanationAr: [
      "تقرير مبيعات متجر نور يقول إن إيراد أمس انخفض 40%. هل انهارت المبيعات فعلًا، أم توقف خط نقل، أم تغيّر تعريف «طلب مكتمل»، أم حُذف عمود؟ بلا نسب بيانات (Data Lineage) يبدأ تحقيق أثري: سؤال خمسة أشخاص وفتح عشرات الملفات. النسب خريطة تدفق موثقة: هذا التقرير جاء من جدول mart_sales، الذي جاء من orders_clean، الذي جاء من orders الخام، بتحويلات محددة ومسؤولين معروفين. بهذه الخريطة يصبح السؤال الأول «أين انكسر التدفق؟» لا «من المخطئ؟».",
      "النسب مستويان: مستوى الجدول (Table-Level) يكفي لمعظم الأسئلة التشغيلية، ومستوى العمود (Column-Level) يجيب بدقة: عمود revenue في التقرير مشتق من amount ناقص discount في الطلبات، فإذا تغيّر discount تأثر الإيراد وحده لا كل التقرير. الاتجاهان مهمان: المنبع (Upstream) من أين جاء، والمصب (Downstream) أين يذهب ومن يتأثر لو تغيّر. تحليل الأثر (Impact Analysis) استخدام المصب قبل التغيير: قبل حذف عمود أو إعادة تسميته، اعرف كل تقرير ونموذج وعميل بيانات سيتكسر، وخطط معهم بدل مفاجأتهم.",
      "معيار OpenLineage مفتوح المصدر يجعل أدوات النقل المختلفة تتكلم لغة واحدة: كل تشغيل خط (Job Run) يبث حدثًا (Run Event) يقول بدأت، قرأت هذه المجموعات (Datasets)، كتبت تلك، وانتهيت بنجاح أو فشل. أدوات مثل Airflow وSpark وdbt تدعمه بدرجات، والكتالوجات كـDataHub وOpenMetadata تستقبله وترسم الخريطة. القيمة ليست في المعيار ذاته بل في ألا يُرسم النسب يدويًا فيتخلف عن الواقع؛ نسب يُولَّد من التشغيل الفعلي يبقى صادقًا. وابدأ بما لديك: حتى رسم يدوي لأهم خمسة تدفقات خير من لا شيء، على أن يُؤتمت تدريجيًا.",
    ],
    explanationEn: [
      "Noor Store's sales report says yesterday's revenue fell 40%. Did sales truly collapse, or did a pipeline stop, or did the 'completed order' definition change, or was a column dropped? Without data lineage an archaeological investigation begins: asking five people, opening dozens of files. Lineage is a documented flow map: this report came from mart_sales, which came from orders_clean, which came from raw orders, with defined transformations and known owners. With this map the first question becomes 'where did the flow break?' not 'who is to blame?'.",
      "Lineage has two levels: table-level suffices for most operational questions; column-level answers precisely: the report's revenue column derives from amount minus discount in orders, so changing discount affects revenue alone, not the whole report. Both directions matter: upstream, where it came from; downstream, where it goes and who is affected if it changes. Impact analysis uses downstream before a change: before dropping or renaming a column, know every report, model, and data consumer that will break, and plan with them instead of surprising them.",
      "The open-source OpenLineage standard lets different pipeline tools speak one language: each job run emits a run event saying I started, read these datasets, wrote those, finished with success or failure. Tools like Airflow, Spark, and dbt support it to varying degrees, and catalogs like DataHub and OpenMetadata receive it and draw the map. The value is not the standard itself but that lineage is not hand-drawn and left behind reality; lineage generated from actual runs stays honest. Start with what you have: even a hand-drawn map of the top five flows beats nothing, to be automated gradually.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: رسم نسب وحساب المصب في Python",
          en: "From zero: lineage graph and downstream in Python",
        },
        paragraphs: {
          ar: [
            "نمثّل تدفق متجر نور كقاموس: كل أصل وقائمة ما يغذيه مباشرة. ثم دالة تتبع متكررة تجمع كل التابعين في المصب لجدول orders. النتيجة قائمة من سيتأثر لو تغيّر orders. جرّب إضافة تقرير جديد يغذيه mart_sales ولاحظ دخوله تلقائيًا في الأثر.",
            "هذا هو تحليل الأثر مبسطًا: قبل أي تغيير، اسأل الرسم لا الذاكرة. في الأنظمة الحقيقية الرسم أكبر بكثير، لكن المنطق ذاته: عقد وحواف وتتبع.",
          ],
          en: [
            "We model Noor Store's flow as a dictionary: each asset and what it directly feeds. A recursive function collects all downstream dependents of the orders table. The result lists who is affected if orders changes. Add a new report fed by mart_sales and watch it enter the impact automatically.",
            "This is impact analysis in miniature: before any change, ask the graph, not memory. Real systems have far bigger graphs, but the logic is identical: nodes, edges, traversal.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# نسب بيانات متجر نور: من يغذّي من؟\nfeeds = {\n    'orders': ['orders_clean'],\n    'orders_clean': ['mart_sales', 'customer_360'],\n    'mart_sales': ['sales_dashboard', 'finance_report'],\n    'customer_360': ['marketing_segments'],\n}\ndef downstream(asset, seen=None):\n    seen = seen or set()\n    for nxt in feeds.get(asset, []):\n        if nxt not in seen:\n            seen.add(nxt)\n            downstream(nxt, seen)\n    return sorted(seen)\nprint('orders affects:', downstream('orders'))",
          explanation: {
            ar: "سطرًا سطرًا: (1-6) خريطة تغذية: orders يغذي orders_clean، وهكذا حتى اللوحات والتقارير. (7-13) دالة متكررة تزور كل تابع وتابع تابع دون تكرار. (14) طباعة أثر orders: خمسة أصول تتأثر بأي تغيير فيه. قبل حذف عمود من orders، هؤلاء الخمسة هم قائمة التنسيق الإلزامية.",
            en: "Line by line: (1-6) feed map: orders feeds orders_clean, onward to dashboards and reports. (7-13) recursive function visiting every dependent and dependent's dependent without repeats. (14) print orders' impact: five assets affected by any change to it. Before dropping an orders column, these five are the mandatory coordination list.",
          },
          expectedOutput:
            "orders affects: ['customer_360', 'finance_report', 'marketing_segments', 'mart_sales', 'orders_clean', 'sales_dashboard']",
        },
      },
      {
        title: {
          ar: "OpenLineage: أحداث تشغيل بلغة واحدة",
          en: "OpenLineage: run events in one language",
        },
        paragraphs: {
          ar: [
            "حدث OpenLineage وثيقة JSON صغيرة يبثها خط النقل عند بدء التشغيل وانتهائه: اسم الوظيفة، معرّف التشغيل، المدخلات، المخرجات، والوقت. المثال أسفل مبسّط. الكتالوج يستقبل آلاف الأحداث ويرسم خريطة حية، ويعرف أيضًا متى توقف خط عن البث فتتجمد بياناته.",
            "لا تحتاج بناء هذا بنفسك: فعّل تكامل OpenLineage في أداة النقل التي تستخدمها ووجّهه إلى كتالوجك. ابدأ بأهم خطوطك، وراقب اكتمال الأحداث؛ نسب ناقص جزئيًا مع معرفة نقصه خير من نسب يدوي كامل على الورق وكاذب في الواقع.",
          ],
          en: [
            "An OpenLineage event is a small JSON document a pipeline emits at run start and end: job name, run identifier, inputs, outputs, time. The example below is simplified. The catalog receives thousands of events, draws a live map, and also knows when a pipeline stops emitting and its data goes stale.",
            "You do not build this yourself: enable the OpenLineage integration in your pipeline tool and point it at your catalog. Start with your most important pipelines and monitor event completeness; partial lineage with known gaps beats hand-drawn lineage complete on paper and false in reality.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "eventType": "COMPLETE",\n  "job": {"name": "orders_clean_daily"},\n  "run": {"runId": "run-2027-01-10-001"},\n  "inputs": [{"name": "orders"}],\n  "outputs": [{"name": "orders_clean"}],\n  "eventTime": "2027-01-10T02:00:00Z"\n}',
          explanation: {
            ar: "اقرأه: وظيفة orders_clean_daily اكتملت، قرأت orders وكتبت orders_clean في وقت محدد. من آلاف أحداث كهذه تُبنى خريطة النسب وسجل حداثة البيانات معًا.",
            en: "Read it: job orders_clean_daily completed, read orders, wrote orders_clean at a set time. From thousands of such events both the lineage map and data-freshness record are built.",
          },
        },
      },
      {
        title: {
          ar: "تحليل الأثر قبل التغيير: عادة لا استثناء",
          en: "Impact analysis before change: habit, not exception",
        },
        paragraphs: {
          ar: [
            "سيناريو: مهندس يريد إعادة تسمية عمود amount إلى total_amount لتوضيح المعنى. تحليل الأثر يظهر: تقرير المالية ولوحة المبيعات ونموذج توقع يستخدمون العمود. الخطة الصحيحة: إعلان مسبق، فترة دعم للاسمين، تحديث التابعين، ثم إزالة القديم. كلفة التنسيق ساعة، وكلفة المفاجأة تقارير مكسورة وثقة مهزوزة.",
            "اجعل تحليل الأثر جزءًا من مراجعة أي تغيير بيانات، كمراجعة الكود تمامًا: ما المصب؟ من المالكون؟ هل أُبلغوا؟ هل توجد اختبارات عقد (سنصلها في درس عقود البيانات) ستلتقط الكسر آليًا؟ تغيير بلا تحليل أثر هو تغيير بلا فرامل.",
          ],
          en: [
            "Scenario: an engineer wants to rename amount to total_amount for clarity. Impact analysis shows finance report, sales dashboard, and a forecasting model use the column. Right plan: advance notice, a period supporting both names, update dependents, then remove the old. Coordination costs an hour; surprise costs broken reports and shaken trust.",
            "Make impact analysis part of reviewing any data change, exactly like code review: what is downstream? Who are the owners? Were they notified? Are there contract tests (coming in the data contracts lesson) to catch breakage automatically? A change without impact analysis is a change without brakes.",
          ],
        },
        table: {
          title: {
            ar: "قرار: قبل تغيير أي أصل بيانات",
            en: "Decision: before changing any data asset",
          },
          headers: {
            ar: ["السؤال", "أين تجيب؟", "الإجراء"],
            en: ["Question", "Where to answer?", "Action"],
          },
          rows: [
            {
              cellsAr: [
                "من يتأثر في المصب؟",
                "رسم النسب في الكتالوج",
                "أبلغ المالكين ونسّق التوقيت",
              ],
              cellsEn: [
                "Who is affected downstream?",
                "Lineage graph in catalog",
                "Notify owners, coordinate timing",
              ],
            },
            {
              cellsAr: [
                "هل العمود مستخدم فعلًا؟",
                "نسب على مستوى العمود وسجل استعلامات",
                "احذف بثقة إن كان مهجورًا",
              ],
              cellsEn: [
                "Is the column actually used?",
                "Column lineage and query logs",
                "Drop confidently if abandoned",
              ],
            },
            {
              cellsAr: [
                "من أين جاء رقم غريب؟",
                "تتبع المنبع خطوة خطوة",
                "أصلح عند المصدر لا في التقرير",
              ],
              cellsEn: [
                "Where did a strange number come from?",
                "Trace upstream step by step",
                "Fix at source, not in the report",
              ],
            },
            {
              cellsAr: [
                "هل البيانات حديثة؟",
                "أحداث تشغيل OpenLineage",
                "نبّه عند توقف خط عن البث",
              ],
              cellsEn: [
                "Is data fresh?",
                "OpenLineage run events",
                "Alert when a pipeline stops emitting",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اسأل الرسم لا الذاكرة",
            en: "Tip: ask the graph, not memory",
          },
          body: {
            ar: "قبل حذف عمود أو إعادة تسميته، افتح رسم النسب واعرف المصب كاملًا؛ ذاكرة الفريق تنسى التقرير الشهري الصامت دائمًا.",
            en: "Before dropping or renaming a column, open the lineage graph and know the full downstream; team memory always forgets the silent monthly report.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: رسم نسب يدوي مرة ونسيانه",
          en: "Mistake: hand-drawing lineage once and forgetting it",
        },
        body: {
          ar: "رسم يدوي يتخلف عن الواقع خلال أسابيع ويصبح مصدر ثقة كاذبة. ولّده من أحداث التشغيل أو راجعه بإيقاع صارم.",
          en: "A hand-drawn map falls behind reality within weeks and becomes false confidence. Generate it from run events or review it on a strict rhythm.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إصلاح الرقم في التقرير لا في المصدر",
          en: "Mistake: fixing the number in the report, not the source",
        },
        body: {
          ar: "تصحيح التقرير يخفي عطل المصدر فيتكسر كل تابع آخر بصمت. تتبّع المنبع وأصلح الجذر.",
          en: "Patching the report hides the source fault and every other dependent breaks silently. Trace upstream and fix the root.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حذف جدول «لا يستخدمه أحد» بلا تحليل أثر",
          en: "Mistake: deleting a table 'nobody uses' without impact analysis",
        },
        body: {
          ar: "قد يغذّي تقريرًا شهريًا أو نموذجًا صامتًا. الرسم وسجل الاستعلامات يحسمان، لا الانطباع.",
          en: "It may feed a monthly report or a silent model. The graph and query logs decide, not impression.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ارسم نسب نشاطك",
          en: "Exercise: draw your activity's lineage",
        },
        prompt: {
          ar: "اختر تقريرًا أو لوحة في نشاط تعرفه وارسم سلسلة منبعه في 4 خطوات على الأقل حتى المصدر الأصلي، وسمِّ مالك كل خطوة، وحدد خطوة لو تعطلت لاحظها الجميع.",
          en: "Pick a report or dashboard in an activity you know and draw its upstream chain in at least 4 steps to the original source, name each step's owner, and identify a step whose failure everyone would notice.",
        },
        requirements: {
          ar: ["سلسلة 4 خطوات بمالكين.", "نقطة فشل واحدة معللة."],
          en: ["A 4-step chain with owners.", "One reasoned failure point."],
        },
        hint: {
          ar: "ابدأ من الرقم الذي يراه المدير واسأل: من أين جاء؟ كرر السؤال.",
          en: "Start from the number a manager sees and ask: where from? Repeat the question.",
        },
        solution: {
          language: "bash",
          code: "cat > lineage.txt <<'EOF'\napp_orders -> orders_raw -> orders_clean -> mart_sales -> sales_dashboard\nowner: app_team   platform      analyst       analyst      bi_lead\ncritical: orders_clean (definition of completed order lives here)\nEOF\ncat lineage.txt",
          explanation: {
            ar: "سلسلة بهذا الوضوح تحوّل تحقيق «الرقم غريب» من أيام إلى دقائق.",
            en: "A chain this clear turns a 'strange number' investigation from days into minutes.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تحليل أثر حذف عمود",
          en: "Exercise: impact analysis for dropping a column",
        },
        prompt: {
          ar: "باستخدام خريطة feeds في الدرس، اكتب كودًا يطبع أثر حذف mart_sales، ثم اكتب خطة إبلاغ من ثلاث خطوات لمالكي الأصول المتأثرة قبل الحذف.",
          en: "Using the lesson's feeds map, write code printing the impact of deleting mart_sales, then a three-step notification plan for affected asset owners before deletion.",
        },
        requirements: {
          ar: ["كود يعمل بمخرجات صحيحة.", "خطة إبلاغ بتوقيت وبديل."],
          en: [
            "Working code with correct output.",
            "Notification plan with timing and alternative.",
          ],
        },
        hint: {
          ar: "أعد استخدام دالة downstream نفسها مع أصل مختلف.",
          en: "Reuse the same downstream function with a different asset.",
        },
        solution: {
          language: "python",
          code: "feeds = {'mart_sales': ['sales_dashboard', 'finance_report']}\ndef downstream(asset, seen=None):\n    seen = seen or set()\n    for nxt in feeds.get(asset, []):\n        if nxt not in seen:\n            seen.add(nxt); downstream(nxt, seen)\n    return sorted(seen)\nprint('mart_sales affects:', downstream('mart_sales'))\nprint('plan: notify owners, provide replacement, delete after 2 weeks')",
          explanation: {
            ar: "الأثر أصلان فقط هنا، لكن إبلاغ مالكيهما قبل الحذف هو الفرق بين تغيير مهني وحادث.",
            en: "Impact is only two assets here, but notifying their owners before deletion is the difference between a professional change and an incident.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النسب خريطة تدفق من المصدر إلى التقرير، منبعًا ومصبًا.",
      "تحليل الأثر قبل التغيير عادة إلزامية: اسأل الرسم لا الذاكرة.",
      "OpenLineage لغة أحداث موحدة تولّد نسبًا صادقًا من التشغيل الفعلي.",
      "نسب العمود أدق من نسب الجدول عند تغيير الحقول.",
      "أصلح الرقم الغريب عند مصدره لا في التقرير.",
    ],
    takeawaysEn: [
      "Lineage is a flow map from source to report, upstream and downstream.",
      "Impact analysis before change is mandatory habit: ask the graph, not memory.",
      "OpenLineage is a unified event language generating honest lineage from actual runs.",
      "Column lineage is more precise than table lineage when fields change.",
      "Fix a strange number at its source, not in the report.",
    ],
    glossary: [
      {
        term: "نسب البيانات (Data Lineage)",
        definition: {
          ar: "خريطة تدفق البيانات من مصادرها عبر التحويلات إلى التقارير والمستهلكين.",
          en: "Flow map of data from sources through transformations to reports and consumers.",
        },
      },
      {
        term: "المنبع والمصب (Upstream/Downstream)",
        definition: {
          ar: "المنبع من أين جاء الأصل، والمصب أين يذهب ومن يتأثر بتغييره.",
          en: "Upstream is where an asset came from; downstream where it goes and who is affected.",
        },
      },
      {
        term: "تحليل الأثر (Impact Analysis)",
        definition: {
          ar: "تحديد كل التابعين المتأثرين قبل تغيير أصل أو حذفه.",
          en: "Identifying all dependents affected before changing or deleting an asset.",
        },
      },
      {
        term: "OpenLineage",
        definition: {
          ar: "معيار مفتوح لأحداث تشغيل خطوط البيانات يولّد النسب آليًا.",
          en: "Open standard for pipeline run events generating lineage automatically.",
        },
      },
      {
        term: "حدث تشغيل (Run Event)",
        definition: {
          ar: "وثيقة يبثها خط نقل عند بدئه وانتهائه بمدخلاته ومخرجاته.",
          en: "Document a pipeline emits at start and end with its inputs and outputs.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أثر تغيير جدول واحد\nfeeds = {'orders': ['mart_sales'], 'mart_sales': ['dashboard']}\nprint('orders ->', feeds['orders'], '->', feeds['mart_sales'])",
    quiz: [
      {
        questionAr: "إيراد التقرير انخفض 40% فجأة. أول خطوة بالنسب؟",
        questionEn: "Report revenue suddenly fell 40%. First lineage step?",
        optionsAr: [
          "اتهام فريق المبيعات، مهما كانت حساسية البيانات أو حجمها، اعتمادًا على الانطباع العام وحده",
          "تتبع المنبع خطوة خطوة: أي خط توقف أو تعريف تغيّر؟",
          "حذف التقرير",
          "رفع الأسعار",
        ],
        optionsEn: [
          "Blame the sales team, whatever the data sensitivity or volume, relying on general impression alone",
          "Trace upstream step by step: which pipeline stopped or definition changed?",
          "Delete the report",
          "Raise prices",
        ],
        answer: 1,
        explanationAr: "النسب يحوّل الذعر إلى تحقيق منظم عند نقطة الانكسار.",
        explanationEn:
          "Lineage turns panic into organized investigation at the break point.",
      },
      {
        questionAr: "قبل إعادة تسمية عمود amount، ما الإجراء المهني؟",
        questionEn: "Before renaming the amount column, the professional step?",
        optionsAr: [
          "إعادة التسمية فورًا ليلًا، اعتمادًا على الانطباع العام وحده، دون توثيق أو مسؤول محدد",
          "تحليل أثر المصب وإبلاغ المالكين ودعم الاسمين فترة",
          "حذف العمود",
          "سؤال العملاء",
        ],
        optionsEn: [
          "Rename immediately at night, relying on general impression alone, without documentation or a named owner",
          "Downstream impact analysis, notify owners, support both names for a period",
          "Drop the column",
          "Ask customers",
        ],
        answer: 1,
        explanationAr: "التنسيق المسبق أرخص بكثير من تقارير مكسورة.",
        explanationEn:
          "Advance coordination is far cheaper than broken reports.",
      },
      {
        questionAr: "قيمة OpenLineage الأساسية؟",
        questionEn: "OpenLineage's core value?",
        optionsAr: [
          "رسوم أجمل، دون توثيق أو مسؤول محدد، في كل الأنظمة والبلدان بالطريقة نفسها، ولو تعارض ذلك مع غرض الجمع الأصلي",
          "نسب يولَّد من أحداث التشغيل الفعلية فيبقى صادقًا لا رسمًا يدويًا متقادمًا",
          "تشفير البيانات",
          "حذف الجداول",
        ],
        optionsEn: [
          "Prettier charts, without documentation or a named owner, in all systems and countries identically, even if it conflicts with the original collection purpose",
          "Lineage generated from actual run events stays honest, not a stale hand drawing",
          "Encrypting data",
          "Deleting tables",
        ],
        answer: 1,
        explanationAr:
          "النسب الآلي من الواقع يتفوق على التوثيق اليدوي المتخلف.",
        explanationEn:
          "Automated lineage from reality beats lagging manual documentation.",
      },
      {
        questionAr:
          "عمود revenue مشتق من amount ناقص discount. أي نسب يجيب بدقة؟",
        questionEn:
          "Revenue derives from amount minus discount. Which lineage answers precisely?",
        optionsAr: [
          "نسب الجدول فقط",
          "نسب مستوى العمود (Column-Level)",
          "لا نسب",
          "نسب الملفات",
        ],
        optionsEn: [
          "Table-level only",
          "Column-level lineage",
          "No lineage",
          "File lineage",
        ],
        answer: 1,
        explanationAr:
          "نسب العمود يربط الحقول ببعضها فيحدد أثر تغيير discount وحده.",
        explanationEn:
          "Column lineage links fields, isolating the effect of changing discount alone.",
      },
    ],
  },
  {
    slug: "quality-governance-slas-unit-project",
    titleAr:
      "حوكمة الجودة (Quality Governance) واتفاقيات مستوى الخدمة SLAs ومشروع الوحدة",
    titleEn:
      "Quality Governance, Service-Level Agreements (SLAs), and the Unit Project",
    summaryAr:
      "بيانات لا يثق بها أحد لا تُستخدم. ابنِ حوكمة جودة (Quality Governance): أبعاد جودة قابلة للقياس، اختبارات آلية، واتفاقيات مستوى خدمة للبيانات (Data SLAs) بحداثة واكتمال، ثم مشروع وحدة يجمع الجرد والتصنيف والنسب والجودة لمتجر نور.",
    summaryEn:
      "Data nobody trusts goes unused. Build quality governance: measurable quality dimensions, automated tests, and data service-level agreements (SLAs) for freshness and completeness, then a unit project combining inventory, classification, lineage, and quality for Noor Store.",
    duration: "90 دقيقة",
    source: "https://docs.getdbt.com/docs/build/data-tests",
    prerequisitesAr: [
      "دروس الوحدة: الحوكمة والأدوار والجرد والتصنيف والنسب.",
      "معرفة بسيطة بنسب مئوية وجداول.",
    ],
    prerequisitesEn: [
      "Unit lessons: governance, roles, inventory, classification, lineage.",
      "Basic percentages and tables.",
    ],
    objectivesAr: [
      "قياس أبعاد الجودة: اكتمال ودقة وحداثة واتساق وتفرّد وصلاحية.",
      "كتابة اختبارات جودة آلية تفشل بصوت عالٍ قبل وصول الخطأ للتقرير.",
      "صياغة اتفاقية مستوى خدمة بيانات (Data SLA) بأرقام ومسؤول وتصعيد.",
      "إدارة حادث جودة: اكتشاف وإبلاغ وإصلاح عند المصدر وتوثيق.",
      "مشروع وحدة: حزمة حوكمة تأسيسية كاملة لمتجر نور.",
    ],
    objectivesEn: [
      "Measure quality dimensions: completeness, accuracy, freshness, consistency, uniqueness, validity.",
      "Write automated quality tests failing loudly before errors reach reports.",
      "Draft a data SLA with numbers, owner, and escalation.",
      "Manage a quality incident: detect, notify, fix at source, document.",
      "Unit project: a complete foundational governance pack for Noor Store.",
    ],
    explanationAr: [
      "جودة البيانات (Data Quality) ليست شعورًا بأن الأرقام «تبدو صحيحة»، بل قياسات محددة على أبعاد معروفة: الاكتمال (Completeness) هل الحقول المطلوبة ممتلئة؟ الدقة (Accuracy) هل القيم تطابق الواقع؟ الحداثة (Freshness) هل وصلت بيانات اليوم في وقتها؟ الاتساق (Consistency) هل تعريف «طلب مكتمل» واحد في كل مكان؟ التفرّد (Uniqueness) هل توجد طلبات مكررة؟ الصلاحية (Validity) هل البريد بصيغة بريد والمبلغ غير سالب؟ حوكمة الجودة (Quality Governance) هي من يملك هذه القياسات وعتباتها وماذا يحدث عند كسرها، لا مجرد لوحة رسوم حمراء وخضراء يتجاهلها الجميع.",
      "في متجر نور اكتشفنا أن 3% من الطلبات بلا مدينة، وأن خط النقل تأخر مرتين هذا الشهر فقرأ المدير أرقام أمس ظانًا أنها اليوم. العلاج نظام: اختبارات جودة آلية (Data Tests) تعمل مع كل تشغيل خط، كاختبارات البرمجيات تمامًا: لا قيم فارغة في customer_id، لا مبالغ سالبة، لا طلبات مكررة، وحداثة لا تتجاوز ساعتين. أدوات مثل dbt tests وGreat Expectations تنفذ هذا، والكتالوج يعرض النتائج بجانب الأصل. وحين يفشل اختبار، يصل تنبيه لمالك محدد قبل أن يصل الرقم الخاطئ لاجتماع، وهذه هي النقلة من اكتشاف الأخطاء بالصدفة إلى منعها بالنظام.",
      "اتفاقية مستوى خدمة البيانات (Data SLA) وعد مكتوب بين منتج البيانات ومستهلكيها: جدول mart_sales محدّث قبل 7 صباحًا، اكتمال مدينته 99% على الأقل، ومالكه يرد على حادث خلال 4 ساعات عمل. بلا أرقام ومالك وتصعيد (Escalation) عند الكسر، الاتفاقية أمنية. ومع القياس تظهر الحقيقة المريحة والمؤلمة: معظم مشكلات الجودة جذورها عند المصدر، حقل اختياري كان يجب أن يكون إلزاميًا، أو تعريف متنازع. حوكمة الجودة تصلح الجذر وتوثّق الدرس، لا ترقّع التقرير كل أسبوع.",
    ],
    explanationEn: [
      "Data quality is not a feeling that numbers 'look right' but defined measurements on known dimensions: completeness — are required fields filled? Accuracy — do values match reality? Freshness — did today's data arrive on time? Consistency — is 'completed order' defined once everywhere? Uniqueness — are there duplicate orders? Validity — is email email-shaped and amount non-negative? Quality governance is who owns these measurements and thresholds and what happens when they break, not merely a red-green dashboard everyone ignores.",
      "At Noor Store we found 3% of orders lack a city, and the pipeline ran late twice this month so the manager read yesterday's numbers thinking they were today's. The cure is a system: automated data tests running with every pipeline run, exactly like software tests: no null customer_id, no negative amounts, no duplicate orders, freshness within two hours. Tools like dbt tests and Great Expectations implement this, and the catalog shows results beside the asset. When a test fails, an alert reaches a named owner before the wrong number reaches a meeting — the shift from discovering errors by accident to preventing them by system.",
      "A data SLA is a written promise between data producer and consumers: mart_sales updated before 7 a.m., city completeness at least 99%, owner responds to an incident within 4 business hours. Without numbers, owner, and escalation on breach, an SLA is a wish. With measurement, a comforting and painful truth appears: most quality problems root at the source — an optional field that should be required, a disputed definition. Quality governance fixes the root and documents the lesson, not patches the report weekly.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: قياس جودة طلبات بيدك",
          en: "From zero: measuring order quality by hand",
        },
        paragraphs: {
          ar: [
            "سنحسب اكتمال حقل المدينة وتفرّد معرّفات الطلبات في عينة خيالية صغيرة، ونقارن بعتبة 99%. غيّر مدينة فارغة إلى قيمة وشغّل مجددًا لترى النسبة تتحسن: هكذا تُدار الجودة، برقم وعتبة ومالك.",
            "لاحظ أن العينة الصغيرة تجعل النسب قاسية؛ في الإنتاج تُقاس على ملايين الصفوف وتُتتبع عبر الزمن، والانحراف المفاجئ عن النمط أهم من رقم يوم واحد.",
          ],
          en: [
            "We compute city-field completeness and order-ID uniqueness in a small fictional sample and compare against a 99% threshold. Fill an empty city, rerun, and watch the ratio improve: that is how quality is managed — number, threshold, owner.",
            "Note small samples make ratios harsh; in production measurement covers millions of rows tracked over time, and sudden deviation from pattern matters more than one day's number.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# قياس جودة: اكتمال المدينة وتفرّد الطلبات (عينة خيالية)\norders = [\n    {'id': 1, 'city': 'Cairo'}, {'id': 2, 'city': 'Giza'},\n    {'id': 3, 'city': ''},      {'id': 4, 'city': 'Alex'},\n    {'id': 4, 'city': 'Alex'},  {'id': 5, 'city': 'Cairo'},\n]\nfilled = sum(1 for o in orders if o['city'])\ncompleteness = filled / len(orders)\nunique_ids = len({o['id'] for o in orders})\nprint(f'completeness={completeness:.0%} threshold=99%')\nprint(f'rows={len(orders)} unique_ids={unique_ids} duplicates={len(orders)-unique_ids}')",
          explanation: {
            ar: "سطرًا سطرًا: (1-6) ستة طلبات، واحد بلا مدينة وطلب مكرر برقم 4. (7) عدّ المدن الممتلئة: 5. (8) الاكتمال 83% دون عتبة 99%. (9) معرّفات فريدة: 5. (10-11) النتيجة: مشكلتان محددتان برقمين، جاهزتان لتذكرة إصلاح عند المصدر لا لنقاش انطباعي.",
            en: "Line by line: (1-6) six orders, one without city, order 4 duplicated. (7) count filled cities: 5. (8) completeness 83%, below the 99% threshold. (9) unique IDs: 5. (10-11) result: two problems pinned by numbers, ready for a fix-at-source ticket, not an impressionistic debate.",
          },
          expectedOutput:
            "completeness=83% threshold=99%\nrows=6 unique_ids=5 duplicates=1",
        },
      },
      {
        title: {
          ar: "اختبارات آلية واتفاقية SLA مكتوبة",
          en: "Automated tests and a written SLA",
        },
        paragraphs: {
          ar: [
            "اختبار جودة بصيغة SQL بسيطة: عدّ الطلبات بمبلغ سالب؛ المتوقع صفر، وأي عدد أكبر يفشل التشغيل وينبّه المالك. التعليقات العربية داخل SQL تشرح القصد لمن يقرأ بعدك. رتّب اختباراتك من الأهم: مفاتيح واكتمال حقول حاسمة وحداثة، قبل اختبارات تجميلية.",
            "واتفاقية SLA لجدول mart_sales: تحديث قبل 7 صباحًا بتوقيت القاهرة، اكتمال مدينة 99%، صفر مبالغ سالبة، رد مالك خلال 4 ساعات عمل، وتصعيد لمجلس الحوكمة عند كسرين في شهر. تُنشر الاتفاقية في الكتالوج بجانب الجدول، وتُقاس آليًا، وتُراجع ربع سنويًا.",
          ],
          en: [
            "A quality test in simple SQL: count orders with negative amount; expected zero, any more fails the run and alerts the owner. Arabic comments inside SQL explain intent to the next reader. Order tests by importance: keys, critical-field completeness, freshness, before cosmetic tests.",
            "And an SLA for mart_sales: updated before 7 a.m. Cairo time, city completeness 99%, zero negative amounts, owner response within 4 business hours, escalation to the governance council after two breaches in a month. The SLA is published in the catalog beside the table, measured automatically, reviewed quarterly.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- اختبار جودة: لا مبالغ سالبة في الطلبات النظيفة\n-- المتوقع: صفر صفوف؛ أي نتيجة أكبر تفشل التشغيل\nSELECT COUNT(*) AS negative_amounts\nFROM orders_clean\nWHERE amount < 0;\n-- اختبار اكتمال: نسبة الطلبات بلا مدينة\nSELECT ROUND(100.0 * SUM(CASE WHEN city IS NULL OR city = '' THEN 1 ELSE 0 END) / COUNT(*), 2) AS missing_city_pct\nFROM orders_clean;",
          explanation: {
            ar: "الاستعلام الأول يعدّ المبالغ السالبة والمتوقع صفر. الثاني يحسب نسبة غياب المدينة؛ لو ظهر 3.00 فهذا كسر لعتبة 1% ويستحق تذكرة مصدر: لماذا المدينة اختيارية في نموذج الطلب أصلًا؟",
            en: "The first query counts negative amounts, expected zero. The second computes missing-city percentage; 3.00 breaches a 1% threshold and deserves a source ticket: why is city optional in the order form at all?",
          },
        },
      },
      {
        title: {
          ar: "مشروع الوحدة: حزمة حوكمة تأسيسية لمتجر نور",
          en: "Unit project: foundational governance pack for Noor Store",
        },
        paragraphs: {
          ar: [
            "اجمع ما بنيته: (1) جرد أهم 10 أصول بمالكين وحساسية. (2) بطاقات دور للأصول الثلاثة الأهم. (3) سلم تصنيف بقواعد معالجة. (4) رسم نسب من المصدر إلى أهم تقرير. (5) خمسة اختبارات جودة واتفاقية SLA واحدة مكتوبة. هذه الحزمة، ولو في ملفات نصية، حوكمة تأسيسية حقيقية تصلح نواة كتالوج لاحق.",
            "معايير تقييم المشروع من 100: جرد مكتمل بمالكين 25، تصنيف معلل بقواعد 20، نسب صحيح بتحليل أثر 20، اختبارات قابلة للتشغيل 20، SLA بأرقام ومالك وتصعيد 15. قدّمها كوثيقة واحدة مرتبة، واذكر صراحة ما لم تستطع التحقق منه.",
          ],
          en: [
            "Assemble what you built: (1) inventory of top 10 assets with owners and sensitivity. (2) role cards for the three most important. (3) classification ladder with handling rules. (4) lineage drawing from source to the key report. (5) five quality tests and one written SLA. This pack, even as text files, is real foundational governance fit to seed a later catalog.",
            "Project rubric out of 100: complete inventory with owners 25, reasoned classification with rules 20, correct lineage with impact analysis 20, runnable tests 20, SLA with numbers, owner, escalation 15. Present as one organized document, stating plainly what you could not verify.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي بُعد جودة يقيس مشكلتك؟",
            en: "Decision: which quality dimension measures your problem?",
          },
          headers: {
            ar: ["العرض", "البُعد", "القياس"],
            en: ["Symptom", "Dimension", "Measurement"],
          },
          rows: [
            {
              cellsAr: [
                "حقول فارغة تكسر الشحن",
                "الاكتمال (Completeness)",
                "نسبة الممتلئ من المطلوب",
              ],
              cellsEn: [
                "Empty fields break shipping",
                "Completeness",
                "Filled share of required",
              ],
            },
            {
              cellsAr: [
                "أرقام أمس تُقرأ كاليوم",
                "الحداثة (Freshness)",
                "زمن آخر تحديث ناجح",
              ],
              cellsEn: [
                "Yesterday read as today",
                "Freshness",
                "Time of last successful update",
              ],
            },
            {
              cellsAr: [
                "طلبات مزدوجة تضخم الإيراد",
                "التفرّد (Uniqueness)",
                "عدد المعرّفات المكررة",
              ],
              cellsEn: [
                "Double orders inflate revenue",
                "Uniqueness",
                "Count of duplicate identifiers",
              ],
            },
            {
              cellsAr: [
                "تعريفان لطلب مكتمل",
                "الاتساق (Consistency)",
                "تعريف موثق واحد واختبار مطابقة",
              ],
              cellsEn: [
                "Two definitions of completed",
                "Consistency",
                "One documented definition, conformance test",
              ],
            },
            {
              cellsAr: [
                "بريد بلا @ ومبلغ سالب",
                "الصلاحية (Validity)",
                "نسبة الصفوف المطابقة للقاعدة",
              ],
              cellsEn: [
                "Email without @, negative amount",
                "Validity",
                "Share of rows matching the rule",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الجودة وعد قابل للقياس",
            en: "Note: quality is a measurable promise",
          },
          body: {
            ar: "اختبار بلا عتبة ومالك وتنبيه قياس بلا مساءلة؛ اربط كل اختبار جودة باتفاقية SLA وإجراء عند كسرها.",
            en: "A test without threshold, owner, and alert is measurement without accountability; bind every quality test to an SLA and breach action.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: لوحة جودة بلا مالك ولا تصعيد",
          en: "Mistake: quality dashboard with no owner or escalation",
        },
        body: {
          ar: "أحمر يتجاهله الجميع يصبح خلفية. كل اختبار فاشل له مالك وتنبيه ومهلة رد متفق عليها.",
          en: "Red everyone ignores becomes wallpaper. Every failing test needs an owner, alert, and agreed response time.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترقيع التقرير أسبوعيًا",
          en: "Mistake: patching the report weekly",
        },
        body: {
          ar: "إصلاح المصدر مرة أرخص من ترقيع كل تابع للأبد. اسأل لماذا الحقل اختياري أصلًا.",
          en: "Fixing the source once is cheaper than patching every dependent forever. Ask why the field is optional at all.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: SLA بلا أرقام",
          en: "Mistake: an SLA without numbers",
        },
        body: {
          ar: "«بيانات حديثة عادة» ليست اتفاقية. وقت واكتمال ومهلة رد وتصعيد، أو لا اتفاقية.",
          en: "'Usually fresh data' is not an agreement. Time, completeness, response window, escalation — or no SLA.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خمسة اختبارات جودة",
          en: "Exercise: five quality tests",
        },
        prompt: {
          ar: "اكتب خمسة اختبارات لجدول طلبات متجر نور، كل اختبار: البُعد، القاعدة، العتبة، المالك المنبَّه. واحد منها على الأقل بصيغة SQL أو Python قابلة للتشغيل.",
          en: "Write five tests for Noor Store's orders table; each: dimension, rule, threshold, alerted owner. At least one in runnable SQL or Python.",
        },
        requirements: {
          ar: [
            "خمسة أبعاد مختلفة على الأقل أربعة.",
            "عتبات رقمية لا عبارات عامة.",
          ],
          en: [
            "At least four different dimensions across five tests.",
            "Numeric thresholds, not generic phrases.",
          ],
        },
        hint: {
          ar: "ابدأ بالمفاتيح والحقول التي تكسر الشحن أو المال.",
          en: "Start with keys and fields that break shipping or money.",
        },
        solution: {
          language: "sql",
          code: "-- 1) تفرّد: لا معرّفات مكررة (المتوقع صفر)\nSELECT id, COUNT(*) FROM orders GROUP BY id HAVING COUNT(*) > 1;\n-- 2) اكتمال: customer_id لا يكون فارغًا أبدًا\nSELECT COUNT(*) FROM orders WHERE customer_id IS NULL;\n-- 3) صلاحية: لا مبالغ سالبة\nSELECT COUNT(*) FROM orders WHERE amount < 0;\n-- 4) حداثة: آخر طلب خلال ساعتين في أوقات العمل\nSELECT MAX(created_at) FROM orders;\n-- 5) اتساق: حالة الطلب ضمن قائمة معتمدة\nSELECT COUNT(*) FROM orders WHERE status NOT IN ('new','paid','shipped','returned');",
          explanation: {
            ar: "خمسة اختبارات بأبعاد مختلفة، كلها قابلة للتشغيل والتنبيه الآلي؛ هذا هو نظام منع الأخطاء لا اكتشافها بالصدفة.",
            en: "Five tests across dimensions, all runnable and alertable; this is error prevention by system, not discovery by accident.",
          },
        },
      },
      {
        title: {
          ar: "تمرين مشروع الوحدة: الحزمة التأسيسية",
          en: "Exercise, unit project: the foundational pack",
        },
        prompt: {
          ar: "نفّذ مشروع الوحدة كاملًا لنشاط من اختيارك أو لمتجر نور: جرد 10 أصول، 3 بطاقات دور، سلم تصنيف، رسم نسب، 5 اختبارات، وSLA واحدة. وثيقة واحدة بعناوين واضحة وذكر ما لم تتحقق منه.",
          en: "Execute the full unit project for an activity of your choice or Noor Store: 10-asset inventory, 3 role cards, classification ladder, lineage drawing, 5 tests, one SLA. One document with clear headings, stating what you did not verify.",
        },
        requirements: {
          ar: [
            "الأقسام الستة كلها موجودة.",
            "أرقام ومالكون في كل قسم، لا عبارات إنشائية.",
          ],
          en: [
            "All six sections present.",
            "Numbers and owners in every section, no essay filler.",
          ],
        },
        hint: {
          ar: "أعد استخدام مخرجات تمارين الدروس الخمسة السابقة ووحّدها؛ المشروع تجميع وتجويد لا بداية من الصفر.",
          en: "Reuse your five previous exercise outputs and unify them; the project is assembly and refinement, not starting over.",
        },
        solution: {
          language: "bash",
          code: "cat > governance-pack.md <<'EOF'\n# Foundational Governance Pack\n1. Inventory: 10 assets, owners, sensitivity (table)\n2. Role cards: customers, orders, payments (YAML)\n3. Classification ladder + handling rules\n4. Lineage: app -> raw -> clean -> mart -> dashboard\n5. Quality tests: uniqueness, completeness, validity, freshness, consistency\n6. SLA: mart_sales by 07:00, city completeness >=99%,\n   owner response 4 business hours, escalate after 2 breaches/month\nUnverified: actual retention law for our jurisdiction (to confirm)\nEOF\ncat governance-pack.md",
          explanation: {
            ar: "حزمة بهذا الشكل تُعرض على إدارة وتُبنى عليها الوحدة التالية: وصول وخصوصية وأمن فوق أساس موثق.",
            en: "A pack like this is presented to management and built upon next unit: access, privacy, and security over a documented foundation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الجودة أبعاد مقاسة: اكتمال ودقة وحداثة واتساق وتفرّد وصلاحية.",
      "اختبارات آلية تنبّه مالكًا قبل وصول الخطأ لاجتماع.",
      "SLA أرقام ومالك وتصعيد، أو أمنية.",
      "أصلح الجذر عند المصدر ووثّق الدرس.",
      "حزمة الوحدة: جرد وتصنيف ونسب واختبارات وSLA في وثيقة واحدة.",
    ],
    takeawaysEn: [
      "Quality is measured dimensions: completeness, accuracy, freshness, consistency, uniqueness, validity.",
      "Automated tests alert an owner before error reaches a meeting.",
      "An SLA is numbers, owner, escalation — or a wish.",
      "Fix the root at source and document the lesson.",
      "Unit pack: inventory, classification, lineage, tests, SLA in one document.",
    ],
    glossary: [
      {
        term: "جودة البيانات (Data Quality)",
        definition: {
          ar: "مدى اكتمال البيانات ودقتها وحداثتها واتساقها وصلاحيتها لغرضها.",
          en: "How complete, accurate, fresh, consistent, and valid data is for its purpose.",
        },
      },
      {
        term: "الاكتمال (Completeness)",
        definition: {
          ar: "نسبة الحقول المطلوبة الممتلئة فعليًا.",
          en: "Share of required fields actually filled.",
        },
      },
      {
        term: "الحداثة (Freshness)",
        definition: {
          ar: "مدى قرب البيانات من الوقت الحقيقي ووصولها في موعدها.",
          en: "How close data is to real time and whether it arrived on schedule.",
        },
      },
      {
        term: "اتفاقية مستوى خدمة البيانات (Data SLA)",
        definition: {
          ar: "وعد مكتوب بأرقام حداثة وجودة ومهلة رد وتصعيد بين منتج ومستهلك.",
          en: "Written promise with freshness and quality numbers, response window, and escalation between producer and consumer.",
        },
      },
      {
        term: "اختبار بيانات (Data Test)",
        definition: {
          ar: "فحص آلي يفشل بصوت عالٍ عند كسر قاعدة جودة محددة.",
          en: "Automated check failing loudly when a defined quality rule breaks.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# عتبة جودة سريعة\ncompleteness, threshold = 0.83, 0.99\nprint('PASS' if completeness >= threshold else 'FAIL: alert owner')",
    quiz: [
      {
        questionAr: "مدير يقرأ أرقام أمس ظانًا أنها اليوم. أي بُعد كُسر؟",
        questionEn:
          "A manager reads yesterday's numbers as today's. Which dimension broke?",
        optionsAr: [
          "التفرّد، ولو تعارض ذلك مع غرض الجمع الأصلي",
          "الحداثة (Freshness)",
          "الصلاحية",
          "الاكتمال",
        ],
        optionsEn: [
          "Uniqueness, even if it conflicts with the original collection purpose",
          "Freshness",
          "Validity",
          "Completeness",
        ],
        answer: 1,
        explanationAr:
          "تأخر الوصول عن الموعد كسر حداثة يقاس بزمن آخر تحديث ناجح.",
        explanationEn:
          "Late arrival is a freshness breach measured by last successful update time.",
      },
      {
        questionAr: "SLA تقول «بيانات جيدة عادة». الحكم؟",
        questionEn: "An SLA says 'usually good data'. Verdict?",
        optionsAr: [
          "اتفاقية ممتازة، دون قياس أثره على العملاء أو الفرق",
          "ليست اتفاقية؛ لا أرقام ولا مالك ولا تصعيد",
          "تحتاج لونًا",
          "كافية للتدقيق",
        ],
        optionsEn: [
          "Excellent agreement, without measuring impact on customers or teams",
          "Not an agreement; no numbers, owner, or escalation",
          "Needs color",
          "Enough for audit",
        ],
        answer: 1,
        explanationAr: "الاتفاقية وعد قابل للقياس والمساءلة.",
        explanationEn: "An agreement is a measurable, accountable promise.",
      },
      {
        questionAr: "3% من الطلبات بلا مدينة كل أسبوع. الإصلاح الجذري؟",
        questionEn: "3% of orders lack city every week. Root fix?",
        optionsAr: [
          "حذف التقرير، لأن الأداة وحدها تضمن النتيجة دائمًا، دون أي استثناء أو مراجعة لاحقة",
          "جعل المدينة إلزامية عند المصدر مع اختبار اكتمال منبّه",
          "تخمين المدينة",
          "إخفاء العمود",
        ],
        optionsEn: [
          "Delete the report, because the tool alone always guarantees the outcome, with no exception or later review",
          "Make city required at source with an alerting completeness test",
          "Guess the city",
          "Hide the column",
        ],
        answer: 1,
        explanationAr: "إصلاح المصدر مرة ينهي ترقيعًا أسبوعيًا للأبد.",
        explanationEn: "Fixing the source once ends weekly patching forever.",
      },
      {
        questionAr: "اختبار جودة يفشل ولا يصل تنبيه لأحد. ما الناقص؟",
        questionEn:
          "A quality test fails and nobody is alerted. What is missing?",
        optionsAr: [
          "اختبارات أكثر",
          "مالك محدد وتنبيه ومهلة رد متفق عليها",
          "رسوم أجمل",
          "بيانات أكثر",
        ],
        optionsEn: [
          "More tests",
          "A named owner, alert, and agreed response window",
          "Prettier charts",
          "More data",
        ],
        answer: 1,
        explanationAr: "القياس بلا مساءلة خلفية حمراء يتجاهلها الجميع.",
        explanationEn:
          "Measurement without accountability is red wallpaper everyone ignores.",
      },
    ],
  },
];
