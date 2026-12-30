import type { CourseLesson } from "@/data/course-types";

export const grcUnit1LessonsPart1: CourseLesson[] = [
  {
    slug: "grc-what-and-why-roles",
    titleAr:
      "ما الحوكمة والمخاطر والامتثال (GRC)؟ ولماذا توجد؟ والأدوار من الصفر",
    titleEn: "What Is GRC and Why Does It Exist? Roles from Zero",
    summaryAr:
      "الحوكمة (Governance) تعني من يقرر ومن يُسأل، والمخاطر (Risk) تعني ما قد يضرنا وكم حجمه، والامتثال (Compliance) يعني إثبات أننا نلتزم بقواعد ملزمة. في هذا الدرس من الصفر المطلق تتعرف على الحروف الثلاثة بمثال متجر إلكتروني خيالي واحد يرافقنا طوال الكورس: «متجر نور»، وتفرّق بين أدوار مجلس الإدارة والإدارة ومحلل GRC والمدقق، وتبني أول سطر في سجل مخاطر بيدك.",
    summaryEn:
      "Governance means who decides and who is accountable, risk means what could hurt us and how badly, and compliance means proving we follow binding rules. From absolute zero you meet the three letters through one fictional online store that accompanies the whole course — Noor Store — separate the roles of board, management, GRC analyst, and auditor, and write your first risk-register row by hand.",
    duration: "70 دقيقة",
    source: "https://www.nist.gov/cyberframework",
    prerequisitesAr: [
      "لا خلفية سابقة إطلاقًا: كل مصطلح يُشرح بالعربية مع اسمه الإنجليزي عند أول ظهوره.",
      "محرر نصوص فقط؛ مثال Python قصير اختياري التشغيل.",
    ],
    prerequisitesEn: [
      "No prior background at all: every term is explained in Arabic with its English name at first use.",
      "A text editor only; a short Python example you may run.",
    ],
    objectivesAr: [
      "تعريف الحوكمة والمخاطر والامتثال (GRC) بجملة واحدة لكل حرف وربطها ببعضها.",
      "التمييز بين الأمن السيبراني التقني وإدارة الحوكمة والمخاطر والامتثال كوظيفة قرار وإثبات.",
      "تسمية أدوار مجلس الإدارة والإدارة التنفيذية ومالك المخاطر ومحلل GRC والمدقق الداخلي والخارجي.",
      "شرح خطوط الدفاع الثلاثة (Three Lines) ومن يملك الخطر فعلًا ومن يراقب ومن يؤكد باستقلال.",
      "كتابة أول سطر سجل مخاطر لمتجر نور: خطر ومالك واحتمالية وأثر وموعد مراجعة.",
    ],
    objectivesEn: [
      "Define governance, risk, and compliance (GRC) in one sentence each and connect them.",
      "Distinguish technical cybersecurity from GRC as a decision-and-evidence function.",
      "Name the roles of board, executive management, risk owner, GRC analyst, and internal/external auditor.",
      "Explain the Three Lines model: who owns risk, who oversees, and who assures independently.",
      "Write Noor Store's first risk-register row: risk, owner, likelihood, impact, review date.",
    ],
    explanationAr: [
      "تخيل «متجر نور»: متجر إلكتروني خيالي يبيع إلكترونيات، فيه 25 موظفًا، وموقع يستقبل طلبات ودفعًا بالبطاقات، وبيانات عملاء فيها أسماء وعناوين وأرقام هواتف. سألت صاحبته سؤالًا بسيطًا: «هل نحن آمنون؟» الإجابة الصادقة ليست نعم أو لا؛ بل: آمنون من ماذا؟ وبأي دليل؟ ومن قرر أن هذا المستوى يكفي؟ هذه الأسئلة الثلاثة هي قلب الحوكمة والمخاطر والامتثال (Governance, Risk, and Compliance — GRC): الحوكمة تجيب من يقرر ومن يُسأل، والمخاطر تجيب ما الذي قد يضرنا وكم حجمه، والامتثال يجيب كيف نثبت أننا نلتزم بالقواعد التي تفرضها القوانين والعقود والمعايير.",
      "لاحظ الفرق عن الأمن التقني: مهندس الأمن يركّب جدارًا ناريًا (Firewall) ويصلح ثغرة؛ أما وظيفة GRC فتسأل قبل ذلك وبعده: هل هذا الخطر يستحق المال أصلًا مقارنة بمخاطر أخرى؟ هل توجد قاعدة ملزمة تفرضه؟ ومن وافق على تأجيله إن تأجل؟ ومن سيتحقق بعد ثلاثة أشهر أنه ما زال يعمل؟ دون GRC تصبح الحماية اجتهادات فردية لا يعرف أحد أولويتها ولا يستطيع إثباتها لعميل كبير أو بنك أو جهة تنظيمية. ومع GRC تتحول الحماية إلى قرارات موثقة قابلة للقياس والتدقيق.",
      "أدوار أساسية ستلازمك: مجلس الإدارة أو المالك (Board) يضع شهية المخاطر (Risk Appetite) أي كم خطرًا يقبل لتحقيق الهدف، والإدارة التنفيذية تنفذ، ومالك المخاطر (Risk Owner) شخص مسمى مسؤول عن خطر بعينه لا فريق عام، ومحلل GRC يبني السجلات والسياسات ويتابع الأدلة، والمدقق (Auditor) يفحص باستقلال ولا ينفذ بنفسه ما يفحصه. نموذج خطوط الدفاع الثلاثة (Three Lines Model) يرتب ذلك: الخط الأول من يدير العمل يوميًا ويمتلك الخطر، والثاني وظائف رقابة كـGRC تراقب وتنصح وتضع القواعد، والثالث تدقيق داخلي يؤكد باستقلال لمجلس الإدارة. الخلط بين الخطوط أشهر سبب لفشل البرامج: من ينفذ لا يراجع نفسه وحده.",
    ],
    explanationEn: [
      "Imagine Noor Store: a fictional online electronics store with 25 employees, a website taking orders and card payments, and customer data with names, addresses, and phone numbers. Its owner asks a simple question: 'Are we secure?' The honest answer is not yes or no; it is: secure from what? With what evidence? And who decided this level is enough? Those three questions are the heart of Governance, Risk, and Compliance (GRC): governance answers who decides and who is accountable, risk answers what could hurt us and how badly, and compliance answers how we prove we follow rules imposed by laws, contracts, and standards.",
      "Notice the difference from technical security: a security engineer installs a firewall and patches a flaw; the GRC function asks before and after: is this risk worth the money compared with other risks? Does a binding rule require it? Who approved deferring it, if deferred? Who checks in three months that it still works? Without GRC, protection is individual effort nobody can prioritize or prove to a large customer, a bank, or a regulator. With GRC, protection becomes documented decisions that can be measured and audited.",
      "Core roles will stay with you: the board or owner sets risk appetite — how much risk is accepted to reach the goal; executive management executes; a risk owner is a named person accountable for one specific risk, not a vague team; the GRC analyst builds registers and policies and tracks evidence; the auditor examines independently and never implements what they examine. The Three Lines Model orders this: line one runs the business daily and owns risk, line two is oversight functions such as GRC that set rules and monitor, line three is internal audit assuring the board independently. Mixing the lines is the most common program failure: whoever implements must not be the only one reviewing themselves.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: أول سطر في سجل مخاطر متجر نور",
          en: "From zero: Noor Store's first risk-register row",
        },
        paragraphs: {
          ar: [
            "سجل المخاطر (Risk Register) قائمة حية بالمخاطر المعروفة ومالك كل خطر وتقييمه وخطته. لا تبدأ ببرنامج ضخم؛ ابدأ بجدول بسيط. مثالنا الأول: تسرب بيانات العملاء بسبب حساب موظف بلا تحقق بخطوتين (Multi-Factor Authentication — MFA: إثبات هوية بعاملين ككلمة مرور ورمز هاتف). نكتب الخطر بصيغة سبب وحدث وأثر: «بسبب غياب MFA على حسابات الإدارة، قد يستولي مهاجم على حساب موظف فيسرّب بيانات العملاء، فيتضرر العملاء وسمعة المتجر وغرامات محتملة».",
            "لاحظ أن كل سطر يحتاج مالكًا باسم شخص أو منصب واضح، وتقييمًا أوليًا للاحتمالية والأثر، وموعد مراجعة. سطر بلا مالك أو بلا موعد هو أمنية لا إدارة مخاطر. سنبني هذا السجل درسًا بعد درس حتى يصبح في المشروع الختامي سجلًا كاملًا لمتجر نور.",
          ],
          en: [
            "A risk register is a living list of known risks, each risk's owner, assessment, and plan. Do not start with huge software; start with a simple table. Our first example: customer-data leakage through an employee account without multi-factor authentication (MFA: proving identity with two factors, such as a password plus a phone code). We phrase the risk as cause, event, and impact: 'Because admin accounts lack MFA, an attacker may take over an employee account and leak customer data, harming customers, the store's reputation, and possibly triggering fines.'",
            "Every row needs a named owner or clear role, an initial likelihood and impact rating, and a review date. A row without an owner or date is a wish, not risk management. We will grow this register lesson by lesson until, in the capstone, it becomes Noor Store's complete register.",
          ],
        },
        code: {
          language: "csv",
          snippet:
            "# سجل مخاطر متجر نور - أول سطر (ملف CSV يفتح في أي جدول بيانات)\n# الأعمدة: المعرف, الخطر, المالك, الاحتمالية, الأثر, الدرجة, موعد المراجعة\nid,risk,owner,likelihood,impact,score,review_date\nR-01,Admin account takeover without MFA leaks customer data,IT Manager,4,5,20,2027-01-15",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1-2) تعليقات عربية تشرح الملف وأعمدته. (3) أسماء الأعمدة بالإنجليزية لأن الأدوات تفضلها. (4) سطر الخطر الأول: احتمالية 4 من 5 وأثر 5 من 5 فالدرجة 20 من 25، وهي درجة عالية تستحق معالجة عاجلة. غيّر الاحتمالية إلى 2 بعد تفعيل MFA وستنخفض الدرجة إلى 10: هكذا ترى أثر الضابط رقمًا.",
            en: "Line by line: (1-2) Arabic comments explain the file and columns. (3) column names in English, as tools prefer. (4) the first risk row: likelihood 4 of 5 and impact 5 of 5 give a score of 20 of 25 — high, deserving urgent treatment. Change likelihood to 2 after enabling MFA and the score drops to 10: that is how a control's effect becomes a number.",
          },
          expectedOutput:
            "id,risk,owner,likelihood,impact,score,review_date\nR-01,Admin account takeover without MFA leaks customer data,IT Manager,4,5,20,2027-01-15",
        },
      },
      {
        title: {
          ar: "من يقرر ماذا؟ الحوكمة عمليًا في متجر صغير",
          en: "Who decides what? Governance in a small store",
        },
        paragraphs: {
          ar: [
            "الحوكمة ليست اجتماعات شكلية؛ هي توزيع واضح لسلطة القرار والمساءلة. في متجر نور: المالكة تقرر شهية المخاطر («لا نقبل خطرًا يوقف البيع أكثر من يوم»)، ومدير تقنية المعلومات يملك مخاطر الأنظمة، ومديرة العمليات تملك مخاطر الموردين والشحن، ومحلل GRC — قد يكون موظفًا واحدًا أو مستشارًا جزئيًا — يجمع الصورة ويرفع تقريرًا شهريًا من صفحة واحدة: أعلى خمسة مخاطر، وما تأخر، وما يحتاج قرارًا.",
            "قاعدة ذهبية: كل قرار قبول خطر (Risk Acceptance) يجب أن يصدر ممن يملك صلاحية تحمل أثره. لا يقبل مهندس وحده خطرًا قد يغلق المتجر؛ يرفعه لصاحبة القرار مع بدائل وتكلفة كل بديل. التوثيق هنا ليس بيروقراطية: بعد سنة، حين يسأل مدقق أو عميل «لماذا لم تفعلوا كذا؟» تكون الإجابة قرارًا موقّعًا بتاريخه لا ذاكرة بشرية.",
          ],
          en: [
            "Governance is not ceremonial meetings; it is a clear distribution of decision authority and accountability. At Noor Store: the owner sets risk appetite ('we accept no risk that stops sales for more than a day'), the IT manager owns system risks, the operations manager owns supplier and shipping risks, and the GRC analyst — perhaps one employee or a part-time consultant — assembles the picture and reports monthly on one page: the top five risks, what is late, and what needs a decision.",
            "Golden rule: every risk-acceptance decision must come from whoever has authority to bear its impact. An engineer alone does not accept a risk that could close the store; they escalate it to the decision-maker with options and each option's cost. Documentation here is not bureaucracy: a year later, when an auditor or customer asks 'why didn't you do X?', the answer is a signed, dated decision — not human memory.",
          ],
        },
        table: {
          title: {
            ar: "قرار: من يملك هذا القرار؟",
            en: "Decision: who owns this decision?",
          },
          headers: {
            ar: ["القرار", "المالك الصحيح", "لماذا"],
            en: ["Decision", "Right owner", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "قبول خطر قد يوقف البيع أسبوعًا",
                "المالكة / مجلس الإدارة",
                "الأثر يهدد وجود العمل نفسه",
              ],
              cellsEn: [
                "Accept a risk that may stop sales for a week",
                "Owner / board",
                "Impact threatens the business itself",
              ],
            },
            {
              cellsAr: [
                "تأجيل تحديث خادم أسبوعًا لاختباره",
                "مدير تقنية المعلومات",
                "أثر محدود داخل صلاحيته وموثق",
              ],
              cellsEn: [
                "Defer a server update one week for testing",
                "IT manager",
                "Limited impact within their authority, documented",
              ],
            },
            {
              cellsAr: [
                "فحص أن MFA مفعّل فعلًا على كل الحسابات",
                "مدقق أو خط ثانٍ مستقل عن المنفذ",
                "من نفّذ لا يؤكد عمله وحده",
              ],
              cellsEn: [
                "Verify MFA is truly enabled on all accounts",
                "Auditor or second line independent of implementer",
                "Implementers do not solely assure their own work",
              ],
            },
            {
              cellsAr: [
                "اختيار مورد دفع جديد",
                "الإدارة مع تقييم مخاطر طرف ثالث",
                "قرار عمل ومخاطر معًا لا تقنية فقط",
              ],
              cellsEn: [
                "Choose a new payment provider",
                "Management with third-party risk assessment",
                "A business and risk decision, not only technical",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "تنبيه: هذا الكورس تعليمي لا استشارة قانونية",
            en: "Note: this course is educational, not legal advice",
          },
          body: {
            ar: "سنذكر قوانين ومعايير بأسمائها وإصداراتها الشائعة وقت الكتابة؛ تحقق دائمًا من الإصدار الحالي ومن مستشار قانوني مؤهل قبل أي قرار ملزم لشركتك.",
            en: "We name laws and standards with the versions common at writing time; always verify the current version and consult qualified legal counsel before any binding decision for your company.",
          },
        },
      },
      {
        title: {
          ar: "خريطة الكورس: ثلاث وحدات من القرار إلى الإثبات",
          en: "Course map: three units from decision to evidence",
        },
        paragraphs: {
          ar: [
            "الترتيب جامعي من الأساس إلى التطبيق: الوحدة الأولى الحوكمة والمخاطر والأصول والتصنيف ومشروع سجل مخاطر. الثانية الضوابط وأطرها: ISO 27001 وNIST CSF وSOC 2 وPCI DSS وربطها ببعضها (Control Mapping) ومشروع بيان قابلية تطبيق. الثالثة الخصوصية ومخاطر الموردين والتدقيق والأدلة والمؤشرات واستمرارية الأعمال، ثم مشروع ختامي: نظام إدارة أمن معلومات مدمج كامل لمتجر نور.",
            "كل درس يضيف قطعة حقيقية لملف متجر نور: سياسة، سطر سجل، تصنيف بيانات، ضابط، دليل تدقيق. في النهاية لن تملك معلومات فقط، بل حزمة وثائق مترابطة تستطيع تكييفها لشركة حقيقية صغيرة.",
          ],
          en: [
            "The order is university-style, foundations to application: unit one covers governance, risk, assets, classification, and a risk-register project. Unit two covers controls and their frameworks — ISO 27001, NIST CSF, SOC 2, PCI DSS — and mapping them to each other, plus a Statement of Applicability project. Unit three covers privacy, vendor risk, audit and evidence, metrics, and business continuity, then a capstone: a complete mini information-security management system for Noor Store.",
            "Every lesson adds a real piece to Noor Store's file: a policy, a register row, a data classification, a control, audit evidence. By the end you own not just knowledge but a connected document pack you can adapt for a real small company.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# درجة خطر أولى: احتمالية × أثر (مقياس 1 إلى 5 لكل منهما)\nlikelihood, impact = 4, 5\nscore = likelihood * impact\nlevel = 'HIGH' if score >= 15 else 'MEDIUM' if score >= 8 else 'LOW'\nprint(f'score={score}/25 level={level}')",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق يشرح المقياس. (2) الاحتمالية والأثر لخطر R-01. (3) الدرجة حاصل الضرب. (4) تصنيف الدرجة عاليًا أو متوسطًا أو منخفضًا بحدود متفق عليها. (5) طباعة النتيجة؛ غيّر الاحتمالية إلى 2 وسترى الدرجة 10 والمستوى متوسطًا.",
            en: "Line by line: (1) a comment explains the scale. (2) likelihood and impact for risk R-01. (3) score is their product. (4) classify the score high/medium/low by agreed thresholds. (5) print the result; change likelihood to 2 and you will see score 10, level medium.",
          },
          expectedOutput: "score=20/25 level=HIGH",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: GRC يعني أوراقًا للمدقق فقط",
          en: "Mistake: GRC means paperwork for the auditor only",
        },
        body: {
          ar: "الأوراق نتيجة لا هدف؛ الهدف قرارات أفضل قبل الحادث. سجل مخاطر لا يغير أي قرار هو زخرفة مكلفة.",
          en: "Paperwork is a by-product, not the goal; the goal is better decisions before an incident. A risk register that changes no decision is expensive decoration.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مالك الخطر هو فريق تقنية المعلومات دائمًا",
          en: "Mistake: the risk owner is always the IT team",
        },
        body: {
          ar: "خطر توقف الشحن يملكه مدير العمليات، وخطر تسرب بيانات العملاء يملكه من يقرر جمعها واستخدامها. التقنية تنفذ ضوابط، والعمل يملك الخطر.",
          en: "A shipping-stoppage risk is owned by operations; a customer-data leak risk by whoever decides to collect and use that data. Technology implements controls; the business owns risk.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الامتثال يساوي الأمن",
          en: "Mistake: compliance equals security",
        },
        body: {
          ar: "قد تجتاز قائمة فحص وتظل مخترقًا بثغرة لم تشملها القائمة. الامتثال حد أدنى ملزم، وإدارة المخاطر تسأل عما وراء الحد الأدنى.",
          en: "You can pass a checklist and still be breached through a flaw it never covered. Compliance is a binding floor; risk management asks what lies beyond the floor.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ثلاثة مخاطر لمتجر نور بصيغة سبب وحدث وأثر",
          en: "Exercise: three Noor Store risks as cause, event, impact",
        },
        prompt: {
          ar: "اكتب ثلاثة مخاطر مختلفة: واحد تقني، وواحد مورد خارجي، وواحد بشري. كل خطر بصيغة «بسبب... قد يحدث... فيؤدي إلى...» مع مالك مسمى وموعد مراجعة.",
          en: "Write three different risks: one technical, one external supplier, one human. Each as 'Because..., ... may happen, leading to...' with a named owner and review date.",
        },
        requirements: {
          ar: [
            "ثلاثة مخاطر بصيغة سبب وحدث وأثر كاملة.",
            "مالك واحد واضح لكل خطر لا فريق عام.",
            "احتمالية وأثر من 1 إلى 5 مع تعليل بسطر.",
          ],
          en: [
            "Three risks in full cause-event-impact form.",
            "One clear owner per risk, not a vague team.",
            "Likelihood and impact 1–5 with one-line reasoning.",
          ],
        },
        hint: {
          ar: "اسأل: ما الذي قد يوقف البيع أو يضر العملاء أو يكلف مالًا؟",
          en: "Ask: what could stop sales, harm customers, or cost money?",
        },
        solution: {
          language: "csv",
          code: "id,risk,owner,likelihood,impact,score,review_date\nR-02,Unpatched store plugin allows site defacement and lost sales,IT Manager,3,4,12,2027-01-15\nR-03,Single shipping supplier outage halts deliveries for days,Operations Manager,2,4,8,2027-02-01\nR-04,Employee clicks phishing link and shares mailbox password,Store Owner,4,4,16,2027-01-15",
          explanation: {
            ar: "ثلاثة مخاطر من عوالم مختلفة بمالكين مختلفين: هكذا يرى مجلس الإدارة الصورة كاملة لا مخاطر التقنية فقط.",
            en: "Three risks from different worlds with different owners: that is how a board sees the whole picture, not only technical risks.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صنّف الأدوار على خطوط الدفاع الثلاثة",
          en: "Exercise: classify roles into the Three Lines",
        },
        prompt: {
          ar: "صنّف: (1) موظف يعالج الطلبات يوميًا، (2) محلل GRC يكتب سياسة كلمات المرور ويراقب الالتزام، (3) مدقق داخلي يفحص عينة حسابات، (4) شركة تدقيق خارجية تصدر تقرير SOC 2.",
          en: "Classify: (1) an employee processing orders daily, (2) a GRC analyst writing the password policy and monitoring adherence, (3) an internal auditor sampling accounts, (4) an external audit firm issuing a SOC 2 report.",
        },
        requirements: {
          ar: [
            "خط لكل دور مع تعليل بسطر.",
            "تحديد من يملك الخطر فعلًا في كل حالة.",
          ],
          en: [
            "A line for each role with one-line reasoning.",
            "Identify who truly owns the risk in each case.",
          ],
        },
        hint: {
          ar: "من ينفذ؟ من يراقب وينصح؟ من يؤكد باستقلال؟",
          en: "Who executes? Who oversees and advises? Who assures independently?",
        },
        solution: {
          language: "bash",
          code: "cat > lines.txt <<'EOF'\n1 line-1  -> runs the process, owns its risk\n2 line-2  -> sets rules and monitors (GRC)\n3 line-3  -> independent internal assurance\n4 external-> independent attestation for customers\nEOF\ncat lines.txt",
          explanation: {
            ar: "الخط الأول يملك الخطر دائمًا؛ الثاني والثالث لا يأخذانه عنه بل يراقبان ويؤكدان.",
            en: "Line one always owns the risk; lines two and three oversee and assure, they do not take ownership away.",
          },
        },
      },
    ],
    takeawaysAr: [
      "GRC ثلاثة أسئلة: من يقرر؟ ما الخطر وحجمه؟ كيف نثبت الالتزام؟",
      "الأمن التقني ينفذ الحماية، وGRC يقرر أولوياتها ويثبتها ويتابعها.",
      "لكل خطر مالك مسمى واحد، والخط الأول يملك الخطر والثاني يراقب والثالث يؤكد باستقلال.",
      "سجل المخاطر يبدأ بسيطًا: خطر بصيغة سبب وحدث وأثر، ومالك، ودرجة، وموعد مراجعة.",
    ],
    takeawaysEn: [
      "GRC is three questions: who decides? what is the risk and its size? how do we prove compliance?",
      "Technical security implements protection; GRC prioritizes it, proves it, and follows it up.",
      "Every risk has one named owner; line one owns risk, line two oversees, line three assures independently.",
      "A risk register starts simple: cause-event-impact wording, owner, score, review date.",
    ],
    glossary: [
      {
        term: "Governance",
        termAr: "الحوكمة",
        definition: {
          ar: "توزيع سلطة القرار والمساءلة: من يقرر، ومن يُسأل، وبأي حدود.",
          en: "Distribution of decision authority and accountability: who decides, who answers, within what limits.",
        },
      },
      {
        term: "Risk appetite",
        termAr: "شهية المخاطر",
        definition: {
          ar: "كمية الخطر التي تقبلها المنظمة لتحقيق أهدافها، يقررها المالك أو مجلس الإدارة.",
          en: "The amount of risk an organization accepts to reach its goals, set by the owner or board.",
        },
      },
      {
        term: "Risk owner",
        termAr: "مالك المخاطر",
        definition: {
          ar: "شخص مسمى مسؤول عن خطر بعينه: تقييمه ومعالجته ورفع تقاريره.",
          en: "A named person accountable for one specific risk: assessing, treating, and reporting it.",
        },
      },
      {
        term: "Compliance",
        termAr: "الامتثال",
        definition: {
          ar: "الالتزام بقواعد ملزمة من قانون أو عقد أو معيار، مع إثبات ذلك بالأدلة.",
          en: "Adhering to binding rules from law, contract, or standard, and proving it with evidence.",
        },
      },
      {
        term: "Three Lines Model",
        termAr: "نموذج خطوط الدفاع الثلاثة",
        definition: {
          ar: "الأول ينفذ ويمتلك الخطر، والثاني يراقب ويضع القواعد، والثالث تدقيق داخلي مستقل.",
          en: "Line one executes and owns risk, line two oversees and sets rules, line three is independent internal audit.",
        },
      },
    ],
    code: '# أول درجة خطر لمتجر نور\nlikelihood, impact = 4, 5\nprint(f"R-01 score={likelihood*impact}/25")',
    quiz: [
      {
        questionAr:
          "سألت مالكة متجر نور: «هل نحن آمنون؟» ما الإجابة المهنية الأولى؟",
        questionEn:
          "Noor Store's owner asks: 'Are we secure?' What is the first professional answer?",
        optionsAr: [
          "آمنون من ماذا، وبأي دليل، ومن قرر أن المستوى يكفي؟",
          "نعم، ركّبنا جدارًا ناريًا حديثًا منذ شهرين",
          "لا أحد آمن تمامًا في هذا العصر الرقمي المتسارع",
          "اسألي مهندس الشبكات فهو وحده يعرف الإجابة الدقيقة، مع الاعتماد على ذلك وحده دون أي مراجعة أو دليل إضافي يثبت صحته",
        ],
        optionsEn: [
          "Secure from what, with what evidence, and who decided the level suffices?",
          "Yes, we installed a modern firewall two months ago",
          "Nobody is fully secure in this fast digital age",
          "Ask the network engineer; only they know the exact answer, relying on that alone without any further review or additional supporting evidence",
        ],
        answer: 0,
        explanationAr:
          "GRC يحوّل سؤالًا عامًا إلى مخاطر محددة وأدلة وقرار قبول موثق.",
        explanationEn:
          "GRC turns a vague question into specific risks, evidence, and a documented acceptance decision.",
      },
      {
        questionAr: "من يملك خطر توقف الشحن بسبب مورد وحيد في متجر نور؟",
        questionEn:
          "Who owns the risk of shipping stopping due to a single supplier at Noor Store?",
        optionsAr: [
          "فريق تقنية المعلومات لأنه يدير الأنظمة",
          "مديرة العمليات صاحبة قرار الشحن والمورد",
          "المدقق الخارجي عند زيارته السنوية القادمة",
          "محلل GRC لأنه كتب سطر الخطر في السجل، واعتبار الأمر محسومًا نهائيًا دون متابعة لاحقة أو قياس لأثره الفعلي",
        ],
        optionsEn: [
          "The IT team, because it runs the systems",
          "The operations manager who decides shipping and supplier",
          "The external auditor at next year's visit",
          "The GRC analyst, because they wrote the register row, treating the matter as finally settled with no later follow-up or impact measurement",
        ],
        answer: 1,
        explanationAr:
          "العمل يملك الخطر؛ GRC يسجل ويراقب، والتقنية تنفذ ضوابط.",
        explanationEn:
          "The business owns risk; GRC records and oversees, technology implements controls.",
      },
      {
        questionAr:
          "موظف نفّذ تفعيل MFA ثم كتب تقريرًا يؤكد نجاحه وحده دون مراجعة. ما المشكلة؟",
        questionEn:
          "An employee enabled MFA then alone wrote the report confirming its success. The problem?",
        optionsAr: [
          "لا مشكلة ما دام التقرير مكتوبًا بوضوح",
          "MFA لا يحتاج تأكيدًا لأنه تقنية ناضجة، بصرف النظر تمامًا عن حجم الخطر الحقيقي أو أثره على استمرار العمل",
          "خلط خطوط الدفاع: المنفذ لا يؤكد عمله وحده",
          "التقرير يجب أن يكون أطول وأكثر تفصيلًا",
        ],
        optionsEn: [
          "No problem if the report is clearly written",
          "MFA needs no assurance because it is mature technology, regardless of the real size of the risk or its actual effect on business continuity",
          "Mixed lines of defense: implementers do not solely assure their own work",
          "The report should simply be longer and more detailed",
        ],
        answer: 2,
        explanationAr:
          "التأكيد المستقل من خط ثانٍ أو ثالث هو ما يجعل الدليل موثوقًا.",
        explanationEn:
          "Independent assurance from line two or three is what makes evidence trustworthy.",
      },
      {
        questionAr:
          "اجتاز متجر نور قائمة فحص امتثال كاملة، ثم اختُرق بثغرة خارج القائمة. الدرس؟",
        questionEn:
          "Noor Store passed a full compliance checklist, then was breached via a flaw outside it. Lesson?",
        optionsAr: [
          "القوائم عديمة الفائدة ويجب إلغاؤها نهائيًا",
          "المدقق وحده مسؤول عن الاختراق الحاصل",
          "يجب شراء قائمة فحص أطول في العام المقبل",
          "الامتثال حد أدنى؛ إدارة المخاطر تنظر لما وراءه",
        ],
        optionsEn: [
          "Checklists are useless and should be abolished",
          "The auditor alone is responsible for the breach",
          "Buy a longer checklist next year",
          "Compliance is a floor; risk management looks beyond it",
        ],
        answer: 3,
        explanationAr:
          "الامتثال يثبت الحد الأدنى الملزم، والمخاطر تسأل عما قد يضر فعلًا.",
        explanationEn:
          "Compliance proves the binding floor; risk asks what could actually hurt.",
      },
    ],
  },
  {
    slug: "governance-policies-standards-procedures",
    titleAr:
      "الحوكمة عمليًا: السياسات والمعايير والإجراءات والأدلة (Policies, Standards, Procedures)",
    titleEn:
      "Governance in Practice: Policies, Standards, Procedures, and Guidelines",
    summaryAr:
      "السياسة (Policy) تقول ما يجب ولماذا، والمعيار (Standard) يحدد الرقم أو الإعداد الملزم، والإجراء (Procedure) يشرح الخطوات، والدليل الإرشادي (Guideline) ينصح دون إلزام. في هذا الدرس تبني هرم وثائق متجر نور من صفحة سياسة أمن معلومات واحدة إلى إجراءات قابلة للتدقيق، مع الاستثناءات والاعتماد والمراجعة الدورية.",
    summaryEn:
      "A policy says what must happen and why, a standard fixes the binding number or setting, a procedure explains the steps, and a guideline advises without mandating. In this lesson you build Noor Store's document hierarchy from a one-page information-security policy down to auditable procedures, including exceptions, approval, and periodic review.",
    duration: "75 دقيقة",
    source: "https://csrc.nist.gov/publications/sp800",
    prerequisitesAr: ["الدرس السابق: أدوار GRC وخطوط الدفاع الثلاثة."],
    prerequisitesEn: ["Previous lesson: GRC roles and the Three Lines."],
    objectivesAr: [
      "التمييز بين سياسة ومعيار وإجراء ودليل إرشادي بمثال واحد متسلسل.",
      "كتابة سياسة قصيرة قابلة للتنفيذ: نطاق ومالك واعتماد وتاريخ مراجعة وعواقب.",
      "تحويل سياسة إلى معايير رقمية قابلة للقياس وإجراءات خطوة بخطوة.",
      "إدارة الاستثناءات (Exceptions) بموافقة ومدة انتهاء وخطة تعويضية.",
      "ربط كل وثيقة بدليل يثبت تنفيذها عند التدقيق.",
    ],
    objectivesEn: [
      "Distinguish policy, standard, procedure, and guideline through one connected example.",
      "Write a short enforceable policy: scope, owner, approval, review date, consequences.",
      "Turn a policy into measurable numeric standards and step-by-step procedures.",
      "Manage exceptions with approval, expiry, and compensating measures.",
      "Link every document to evidence proving its execution at audit time.",
    ],
    explanationAr: [
      "أشهر خطأ في وثائق الحوكمة خلط مستوياتها: وثيقة واحدة من أربعين صفحة تخلط «يجب حماية بيانات العملاء» بـ«انقر الزر الأزرق ثم اختر الإعداد الثالث». النتيجة: لا أحد يقرأها، وكل تغيير زر يتطلب اعتماد مجلس إدارة. الحل هرم من أربع طبقات: السياسة (Policy) وثيقة قصيرة مستقرة تقول ما يجب ولماذا ومن المسؤول، يعتمدها أعلى مستوى. المعيار (Standard) يترجمها أرقامًا وإعدادات ملزمة: كلمة مرور 14 حرفًا على الأقل، تحديثات حرجة خلال 14 يومًا. الإجراء (Procedure) خطوات تنفيذية لمن ينفذ فعلًا. الدليل الإرشادي (Guideline) توصيات حكيمة غير ملزمة: «يُفضّل مدير كلمات مرور».",
      "في متجر نور نبدأ بسياسة أمن معلومات من صفحة واحدة توقّعها المالكة: هدفها حماية بيانات العملاء واستمرار البيع، ونطاقها كل الموظفين والأنظمة والموردين الذين يمسّون بيانات المتجر، ومالكها مدير تقنية المعلومات، وتُراجع سنويًا أو بعد حادث كبير. تحتها سياسات موضوعية أقصر: التحكم بالوصول، النسخ الاحتياطي، الاستخدام المقبول. كل سياسة بلا مالك وتاريخ مراجعة واعتماد موثق هي مسودة رأي لا حوكمة.",
      "الاستثناء (Exception) جزء صحي من الحوكمة لا عدوها: نظام قديم لا يدعم MFA مثلًا يُستثنى كتابةً بموافقة مالك الخطر، لمدة محددة كتسعين يومًا، مع ضابط تعويضي (Compensating Control) كعزل الشبكة ومراقبة مشددة، وخطة إغلاق. الاستثناء بلا انتهاء يتحول ثغرة دائمة منسية. وأخيرًا: كل وثيقة تحتاج دليل تنفيذ (Evidence)؛ سياسة نسخ احتياطي دليلها سجلات نجاح النسخ واختبار استعادة دوري، لا توقيع الموظفين على قراءتها فقط.",
    ],
    explanationEn: [
      "The most common governance-document mistake is mixing levels: one forty-page document blending 'customer data must be protected' with 'click the blue button then choose the third setting'. Result: nobody reads it, and every button change needs board approval. The fix is a four-layer hierarchy: a policy is a short, stable document stating what must happen, why, and who is accountable, approved at the top. A standard translates it into binding numbers and settings: passwords at least 14 characters, critical patches within 14 days. A procedure gives step-by-step instructions for whoever executes. A guideline offers wise, non-mandatory advice: 'a password manager is preferred'.",
      "At Noor Store we start with a one-page information-security policy signed by the owner: its goal is protecting customer data and keeping sales running, its scope is all staff, systems, and suppliers touching store data, its owner is the IT manager, and it is reviewed yearly or after a major incident. Beneath it sit shorter topical policies: access control, backup, acceptable use. Any policy without an owner, review date, and documented approval is a draft opinion, not governance.",
      "An exception is a healthy part of governance, not its enemy: a legacy system that cannot support MFA is excepted in writing with the risk owner's approval, for a fixed period such as ninety days, with a compensating control such as network isolation and heightened monitoring, and a closure plan. An exception without expiry becomes a forgotten permanent hole. Finally, every document needs execution evidence: a backup policy's evidence is successful backup logs and periodic restore tests, not merely staff signatures acknowledging they read it.",
    ],
    sections: [
      {
        title: {
          ar: "هرم الوثائق بمثال واحد: كلمات المرور من السياسة إلى الزر",
          en: "The document hierarchy in one example: passwords from policy to button",
        },
        paragraphs: {
          ar: [
            "تتبع خيطًا واحدًا: سياسة التحكم بالوصول تقول «الوصول لبيانات العملاء لمن يحتاجه فقط وبإثبات هوية قوي». معيار كلمات المرور يحدد: 14 حرفًا على الأقل وMFA إلزامي لحسابات الإدارة والبريد. إجراء إنشاء حساب موظف جديد خطوات: طلب مدير، إنشاء، تفعيل MFA، تسليم، توثيق في سجل. دليل إرشادي ينصح بعبارة مرور طويلة سهلة التذكر. كل طبقة تتغير بسرعة مختلفة: السياسة سنويًا، والإجراء عند تغير الأداة.",
            "لاحظ لغة كل طبقة: السياسة والمعيار بصيغة إلزام «يجب»، والإجراء بصيغة خطوات مرقمة، والدليل بصيغة «يُفضّل». خلط الصيغ يخلط الإلزام: مدقق يسأل «هل خالفتم؟» يحتاج نصًا ملزمًا واضحًا لا نصيحة.",
          ],
          en: [
            "Follow one thread: the access-control policy says 'access to customer data only for those who need it, with strong identity proof'. The password standard specifies: at least 14 characters and mandatory MFA for admin and email accounts. The new-employee account procedure is steps: manager request, create, enable MFA, hand over, record in a log. A guideline recommends a long memorable passphrase. Each layer changes at a different speed: policy yearly, procedure whenever the tool changes.",
            "Notice each layer's language: policy and standard use mandatory 'must', procedure uses numbered steps, guideline uses 'preferred'. Mixing wording mixes obligation: an auditor asking 'did you violate?' needs clear mandatory text, not advice.",
          ],
        },
        code: {
          language: "markdown",
          snippet:
            "# سياسة أمن المعلومات - متجر نور (صفحة واحدة)\n# الهدف: حماية بيانات العملاء واستمرار البيع دون انقطاع مؤثر\nالمالك: مدير تقنية المعلومات | الاعتماد: مالكة المتجر | المراجعة: سنويًا\nالنطاق: كل الموظفين والأنظمة والموردين الذين يمسون بيانات المتجر\n1. الوصول للبيانات لمن يحتاجه فقط وبإثبات هوية قوي (MFA للإدارة)\n2. نسخ احتياطي يومي واختبار استعادة ربع سنوي موثق\n3. الإبلاغ عن أي اشتباه أمني فورًا دون خوف من العقاب على البلاغ الصادق",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1-2) العنوان والهدف بلغة عمل لا تقنية. (3) مالك واعتماد ومراجعة في سطر واحد. (4) نطاق واضح يشمل الموردين. (5-7) ثلاث قواعد ملزمة قصيرة؛ التفاصيل الرقمية في المعايير تحتها لا هنا.",
            en: "Line by line: (1-2) title and goal in business language, not technical. (3) owner, approval, and review in one line. (4) clear scope including suppliers. (5-7) three short mandatory rules; numeric detail lives in standards beneath, not here.",
          },
          expectedOutput:
            "Policy v1.0 approved; owner=IT Manager; next review in 12 months",
        },
      },
      {
        title: {
          ar: "الاستثناءات: صمام أمان موثق لا باب خلفي",
          en: "Exceptions: a documented safety valve, not a back door",
        },
        paragraphs: {
          ar: [
            "واقع متجر نور: جهاز نقاط بيع قديم في المخزن لا يدعم MFA ولا تحديثات حديثة. خيارات: إيقافه فورًا فيتعطل جرد المخزن، أو تجاهل الخطر صامتًا، أو استثناء موثق: عزل الجهاز على شبكة منفصلة، منع الإنترنت عنه، مراقبة تسجيلاته أسبوعيًا، واستبداله خلال تسعين يومًا بموافقة المالكة لأن الأثر قد يمس البيع. الخيار الثالث حوكمة؛ الثاني إهمال؛ الأول قد يكون مبالغة تضر العمل.",
            "سجل الاستثناءات (Exception Register) قائمة بكل استثناء ومالكه وتاريخ انتهائه وضابطه التعويضي. عند انتهاء المدة يُغلق الاستثناء أو يُجدّد بقرار جديد؛ لا يتجدد تلقائيًا بالصمت. راجع السجل شهريًا في تقرير GRC: استثناءات منتهية بلا إغلاق مؤشر خطر بحد ذاته.",
          ],
          en: [
            "Noor Store reality: an old point-of-sale device in the warehouse supports neither MFA nor modern updates. Options: switch it off now and halt warehouse inventory, silently ignore the risk, or a documented exception: isolate it on a separate network, block its internet access, review its logs weekly, and replace it within ninety days with the owner's approval because impact could touch sales. The third is governance; the second is negligence; the first may be overkill harming the business.",
            "An exception register lists every exception, its owner, expiry date, and compensating control. At expiry the exception closes or is renewed by a fresh decision; it never auto-renews by silence. Review the register monthly in the GRC report: expired exceptions left open are themselves a risk indicator.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أين يذهب هذا النص في الهرم؟",
            en: "Decision: where does this text belong in the hierarchy?",
          },
          headers: {
            ar: ["النص", "الطبقة", "لماذا"],
            en: ["Text", "Layer", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "حماية بيانات العملاء مسؤولية كل موظف",
                "سياسة (Policy)",
                "مبدأ مستقر يعتمده الأعلى",
              ],
              cellsEn: [
                "Protecting customer data is every employee's duty",
                "Policy",
                "Stable principle approved at the top",
              ],
            },
            {
              cellsAr: [
                "كلمة المرور 14 حرفًا وMFA للإدارة إلزامي",
                "معيار (Standard)",
                "رقم وإعداد ملزم قابل للقياس",
              ],
              cellsEn: [
                "Passwords 14+ characters; MFA mandatory for admins",
                "Standard",
                "Binding measurable number and setting",
              ],
            },
            {
              cellsAr: [
                "افتح الإعدادات ثم الأمان ثم فعّل التحقق بخطوتين",
                "إجراء (Procedure)",
                "خطوات تنفيذية تتغير مع الأداة",
              ],
              cellsEn: [
                "Open Settings, then Security, enable two-step verification",
                "Procedure",
                "Execution steps that change with the tool",
              ],
            },
            {
              cellsAr: [
                "يُفضّل عبارة مرور من أربع كلمات عشوائية",
                "دليل إرشادي (Guideline)",
                "نصيحة حكيمة غير ملزمة",
              ],
              cellsEn: [
                "A four-random-word passphrase is preferred",
                "Guideline",
                "Wise non-mandatory advice",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سياسة من صفحة تُقرأ خير من أربعين تُنسى",
            en: "Tip: a one-page policy that is read beats forty that are forgotten",
          },
          body: {
            ar: "إن لم يستطع موظف جديد تلخيص السياسة بعد قراءتها، فالمشكلة في الوثيقة لا فيه. اختصر المبدأ هنا وضع التفاصيل في طبقاتها.",
            en: "If a new employee cannot summarize the policy after reading it, the document is the problem, not them. Keep the principle here; put detail in its layers.",
          },
        },
      },
      {
        title: {
          ar: "من الوثيقة إلى الدليل: إثبات التنفيذ",
          en: "From document to evidence: proving execution",
        },
        paragraphs: {
          ar: [
            "مدقق يسأل عن سياسة النسخ الاحتياطي لا يريد قراءة السياسة فقط؛ يريد عينة: سجلات نسخ آخر ثلاثين يومًا، وتقرير اختبار استعادة ناجح بتاريخه، وقائمة من يملك صلاحية حذف النسخ. هذا هو الدليل (Evidence): أثر قابل للفحص ينتجه التنفيذ الطبيعي لا يُصنع ليلة التدقيق. صمّم كل إجراء بحيث ينتج دليله تلقائيًا: تذكرة، سجل نظام، تقرير آلي.",
            "توعية الموظفين (Awareness) جزء من التنفيذ: سياسة لا يعرفها من تنطبق عليهم لا تحكم شيئًا. تدريب قصير عند التوظيف وسنويًا، ورسائل تذكير عند تغير مهم، وقياس بسيط: نسبة من أكمل التدريب ونتيجة محاكاة تصيّد تعليمية. سنفصّل الأدلة والتدقيق في درس لاحق.",
          ],
          en: [
            "An auditor asking about the backup policy does not only want to read it; they want a sample: backup logs for the last thirty days, a dated successful restore-test report, and the list of who can delete backups. That is evidence: an inspectable trace produced by normal execution, not manufactured the night before the audit. Design every procedure to produce its evidence automatically: a ticket, a system log, an automated report.",
            "Staff awareness is part of execution: a policy unknown to those it binds governs nothing. Short training at hiring and yearly, reminders at important changes, and simple measurement: training completion rate and educational phishing-simulation results. We detail evidence and audit in a later lesson.",
          ],
        },
        code: {
          language: "csv",
          snippet:
            "# سجل استثناءات متجر نور: كل استثناء له انتهاء وضابط تعويضي\nid,exception,owner,expires,compensating_control\nEX-01,Old warehouse POS without MFA,IT Manager,2027-04-01,Isolated network; no internet; weekly log review",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق يلخص القاعدة. (2) أعمدة السجل. (3) استثناء واحد بمالك وتاريخ انتهاء وضابط تعويضي ثلاثي؛ بعد 2027-04-01 يجب إغلاقه أو تجديده بقرار موثق جديد.",
            en: "Line by line: (1) a comment summarizing the rule. (2) register columns. (3) one exception with owner, expiry, and a three-part compensating control; after 2027-04-01 it must close or be renewed by a fresh documented decision.",
          },
          expectedOutput:
            "EX-01 expires 2027-04-01; compensating control active",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سياسة منسوخة من الإنترنت باسم الشركة",
          en: "Mistake: a policy copied from the internet with the company name pasted",
        },
        body: {
          ar: "سياسة تذكر أقسامًا لا توجد عندك وأنظمة لا تملكها تنهار عند أول سؤال مدقق. اكتب لمتجرك الحقيقي ولو أقصر.",
          en: "A policy naming departments you do not have and systems you do not own collapses at the auditor's first question. Write for your real store, even if shorter.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إلزام في الدليل الإرشادي ونصيحة في السياسة",
          en: "Mistake: mandates in guidelines, advice in policies",
        },
        body: {
          ar: "حين يختلط «يجب» بـ«يُفضّل» لا يعرف أحد ما المخالفة. وحّد صيغة كل طبقة والتزمها.",
          en: "When 'must' mixes with 'preferred', nobody knows what a violation is. Standardize each layer's wording and stick to it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: استثناء بلا تاريخ انتهاء",
          en: "Mistake: an exception with no expiry date",
        },
        body: {
          ar: "استثناء مفتوح ثغرة دائمة برخصة رسمية. كل استثناء بمدة وضابط تعويضي وخطة إغلاق أو تجديد بقرار.",
          en: "An open-ended exception is a permanent hole with an official license. Every exception needs a duration, compensating control, and closure or renewal decision.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ابنِ هرم وثائق للنسخ الاحتياطي",
          en: "Exercise: build a document hierarchy for backups",
        },
        prompt: {
          ar: "اكتب لمتجر نور: سطر سياسة نسخ احتياطي، ومعيارًا رقميًا، وثلاث خطوات إجراء، ونصيحة إرشادية. حدد مالك كل طبقة وموعد مراجعتها.",
          en: "For Noor Store write: one backup policy line, one numeric standard, three procedure steps, and one guideline tip. Name each layer's owner and review timing.",
        },
        requirements: {
          ar: [
            "أربع طبقات بصيغ لغوية صحيحة لكل طبقة.",
            "معيار رقمي قابل للقياس لا وصف عام.",
            "دليل تنفيذ واحد لكل طبقة.",
          ],
          en: [
            "Four layers with correct wording for each.",
            "A measurable numeric standard, not a vague description.",
            "One piece of execution evidence per layer.",
          ],
        },
        hint: {
          ar: "السياسة لماذا وماذا، المعيار كم، الإجراء كيف، الدليل يُفضّل.",
          en: "Policy why/what, standard how much, procedure how, guideline preferred.",
        },
        solution: {
          language: "markdown",
          code: "Policy: Customer and sales data must survive any single device failure.\nStandard: Daily backup; 30-day retention; restore test every quarter.\nProcedure: 1) Check backup job log 2) Restore sample to test folder 3) Record result\nGuideline: Prefer one offline or immutable copy against ransomware.",
          explanation: {
            ar: "أربع طبقات متسلسلة: مبدأ، رقم، خطوات، نصيحة؛ وكل طبقة تنتج دليلًا مختلفًا عند التدقيق.",
            en: "Four connected layers: principle, number, steps, advice; each produces different audit evidence.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قرار استثناء لنظام قديم",
          en: "Exercise: an exception decision for a legacy system",
        },
        prompt: {
          ar: "نظام محاسبة قديم لا يدعم MFA ويحتاجه المحاسب يوميًا. اكتب طلب استثناء: الخطر، المدة، الضابط التعويضي، خطة الإغلاق، ومن يوافق ولماذا.",
          en: "A legacy accounting system lacks MFA and the accountant needs it daily. Write an exception request: risk, duration, compensating control, closure plan, who approves and why.",
        },
        requirements: {
          ar: [
            "مدة محددة لا مفتوحة.",
            "ضابط تعويضي واحد على الأقل قابل للفحص.",
            "موافقة من مالك يتحمل الأثر.",
          ],
          en: [
            "A fixed duration, not open-ended.",
            "At least one inspectable compensating control.",
            "Approval from an owner who bears the impact.",
          ],
        },
        hint: {
          ar: "عزل شبكة؟ حساب مخصص؟ مراجعة سجلات؟ ترقية مخططة بتاريخ؟",
          en: "Network isolation? Dedicated account? Log review? Dated upgrade plan?",
        },
        solution: {
          language: "csv",
          code: "id,exception,owner,expires,compensating_control\nEX-02,Legacy accounting without MFA,Finance Manager,2027-06-30,Isolated VLAN; dedicated PC; weekly access-log review; upgrade budgeted",
          explanation: {
            ar: "استثناء مقبول لأنه مؤقت ومعزول ومراقب وله خطة إغلاق ممولة، لا لأنه مريح.",
            en: "An acceptable exception because it is temporary, isolated, monitored, and has a funded closure plan — not because it is convenient.",
          },
        },
      },
    ],
    takeawaysAr: [
      "السياسة ما يجب ولماذا، والمعيار الرقم الملزم، والإجراء الخطوات، والدليل نصيحة.",
      "كل سياسة بمالك واعتماد ونطاق وتاريخ مراجعة وإلا فهي مسودة.",
      "الاستثناء الصحي موثق ومؤقت وبضابط تعويضي وخطة إغلاق.",
      "صمّم كل إجراء لينتج دليل تنفيذه تلقائيًا لا ليلة التدقيق.",
    ],
    takeawaysEn: [
      "Policy is what and why, standard the binding number, procedure the steps, guideline advice.",
      "Every policy needs owner, approval, scope, and review date or it is a draft.",
      "A healthy exception is documented, temporary, compensated, and has a closure plan.",
      "Design every procedure to produce its evidence automatically, not audit eve.",
    ],
    glossary: [
      {
        term: "Policy",
        termAr: "السياسة",
        definition: {
          ar: "وثيقة قصيرة مستقرة تقول ما يجب ولماذا ومن المسؤول، باعتماد أعلى مستوى.",
          en: "A short stable document stating what must happen, why, and who is accountable, approved at the top.",
        },
      },
      {
        term: "Standard",
        termAr: "المعيار",
        definition: {
          ar: "رقم أو إعداد ملزم يترجم السياسة قابلًا للقياس والفحص.",
          en: "A binding number or setting translating policy into something measurable and checkable.",
        },
      },
      {
        term: "Procedure",
        termAr: "الإجراء",
        definition: {
          ar: "خطوات تنفيذية مرتبة لمن ينفذ العمل فعلًا.",
          en: "Ordered execution steps for whoever actually performs the work.",
        },
      },
      {
        term: "Exception",
        termAr: "الاستثناء",
        definition: {
          ar: "انحراف موثق مؤقت عن قاعدة ملزمة بموافقة وضابط تعويضي وتاريخ انتهاء.",
          en: "A documented temporary deviation from a binding rule, with approval, compensating control, and expiry.",
        },
      },
      {
        term: "Compensating control",
        termAr: "الضابط التعويضي",
        definition: {
          ar: "حماية بديلة تخفف الخطر حين يتعذر الضابط الأصلي مؤقتًا.",
          en: "Alternative protection reducing risk while the original control is temporarily impossible.",
        },
      },
    ],
    code: "# هرم وثائق متجر نور\nlayers = ['policy','standard','procedure','guideline']\nprint(' > '.join(layers))",
    quiz: [
      {
        questionAr: "نص يقول: «كلمة المرور 14 حرفًا على الأقل». أي طبقة؟",
        questionEn:
          "Text says: 'Passwords at least 14 characters.' Which layer?",
        optionsAr: [
          "معيار لأنه رقم ملزم قابل للقياس",
          "سياسة لأنها قاعدة مهمة جدًا للشركة",
          "دليل إرشادي لأنه نصيحة أمنية عامة، لأن المظهر العام يبدو مطمئنًا بما يكفي ولا يستدعي تحققًا إضافيًا",
          "إجراء لأنه يخص تنفيذ الموظفين يوميًا",
        ],
        optionsEn: [
          "Standard, because it is a binding measurable number",
          "Policy, because it is a very important rule",
          "Guideline, because it is general security advice, because the general appearance seems reassuring enough and needs no further verification",
          "Procedure, because staff execute it daily",
        ],
        answer: 0,
        explanationAr:
          "الأرقام والإعدادات الملزمة مكانها المعايير تحت السياسة.",
        explanationEn:
          "Binding numbers and settings belong in standards beneath policy.",
      },
      {
        questionAr:
          "سياسة بلا مالك ولا تاريخ مراجعة ولا اعتماد موثق. ما وصفها؟",
        questionEn:
          "A policy with no owner, review date, or documented approval. What is it?",
        optionsAr: [
          "سياسة ناضجة لأنها مرنة وسهلة التعديل",
          "مسودة رأي لا وثيقة حوكمة ملزمة بعد",
          "معيار دولي يصلح لأي شركة في العالم",
          "دليل تدقيق كافٍ لأي جهة خارجية تطلبها، مع تأجيل أي إجراء آخر متعلق بالموضوع إلى أجل غير مسمى تمامًا",
        ],
        optionsEn: [
          "A mature policy because it is flexible",
          "A draft opinion, not yet a binding governance document",
          "An international standard fit for any company",
          "Sufficient audit evidence for any external party, while postponing any other related action indefinitely and without a defined owner",
        ],
        answer: 1,
        explanationAr:
          "المالك والاعتماد والمراجعة ما يجعل النص حوكمة لا أمنية.",
        explanationEn:
          "Owner, approval, and review are what make text governance, not a wish.",
      },
      {
        questionAr:
          "جهاز قديم بلا MFA سيبقى ستة أشهر. ما التصرف الحوكمي الصحيح؟",
        questionEn:
          "A legacy device without MFA stays six months. Correct governance action?",
        optionsAr: [
          "تجاهله صامتًا لأن استبداله مكلف حاليًا",
          "حذفه من كل السجلات حتى لا يراه المدقق، مع الاعتماد على ذلك وحده دون أي مراجعة أو دليل إضافي يثبت صحته",
          "استثناء موثق مؤقت بعزل ومراقبة وخطة إغلاق",
          "كتابة سياسة جديدة تسمح بكل الأجهزة القديمة",
        ],
        optionsEn: [
          "Silently ignore it because replacement is costly now",
          "Delete it from all records so the auditor never sees it, relying on that alone without any further review or additional supporting evidence",
          "Documented temporary exception with isolation, monitoring, closure plan",
          "Write a new policy allowing all legacy devices",
        ],
        answer: 2,
        explanationAr:
          "الاستثناء المؤقت الموثق بضابط تعويضي هو صمام الأمان الصحي.",
        explanationEn:
          "A documented temporary exception with compensating control is the healthy safety valve.",
      },
      {
        questionAr: "ما دليل تنفيذ سياسة النسخ الاحتياطي الأقوى عند التدقيق؟",
        questionEn:
          "What is the strongest evidence a backup policy is executed, at audit?",
        optionsAr: [
          "توقيع الموظفين على قراءة السياسة سنويًا",
          "وجود برنامج نسخ مثبت على الخادم الرئيسي",
          "نية مدير تقنية المعلومات الصادقة في التنفيذ",
          "سجلات نسخ ناجح واختبار استعادة موثق بتاريخه",
        ],
        optionsEn: [
          "Staff signatures acknowledging yearly reading",
          "Backup software installed on the main server",
          "The IT manager's sincere intention to execute",
          "Successful backup logs and a dated documented restore test",
        ],
        answer: 3,
        explanationAr:
          "الدليل أثر تنفيذ قابل للفحص: سجلات واختبار استعادة ناجح.",
        explanationEn:
          "Evidence is an inspectable execution trace: logs and a successful restore test.",
      },
    ],
  },
];
