import type { CourseLesson } from "@/data/course-types";

export const grcUnit2LessonsPart1: CourseLesson[] = [
  {
    slug: "control-types-frameworks-mapping",
    titleAr: "الضوابط وأنواعها وربط الأطر (Controls and Framework Mapping)",
    titleEn: "Controls, Their Types, and Framework Mapping",
    summaryAr:
      "الضابط (Control) إجراء يخفض خطرًا، وله أنواع: وقائي وكشفي وتصحيحي، وتقني وإداري ومادي. أطر كـCIS Controls وNIST 800-53 وCOBIT قوائم ضوابط جاهزة تختلف بجمهورها، وربط الأطر (Control Mapping) يترجم ضابطًا واحدًا بينها حتى لا تنفذ الشيء نفسه أربع مرات. في هذا الدرس تصنف ضوابط متجر نور وتبني جدول ربط CSV بيدك وببرنامج Python.",
    summaryEn:
      "A control is a measure that reduces risk, typed as preventive, detective, or corrective, and technical, administrative, or physical. Frameworks such as CIS Controls, NIST SP 800-53, and COBIT are ready control catalogs differing by audience; control mapping translates one control across them so you never implement the same thing four times. In this lesson you classify Noor Store's controls and build a mapping CSV by hand and with Python.",
    duration: "85 دقيقة",
    source: "https://www.cisecurity.org/controls",
    prerequisitesAr: ["الوحدة الأولى: مخاطر مقيّمة ومعالجات وسياسات."],
    prerequisitesEn: ["Unit one: assessed risks, treatments, and policies."],
    objectivesAr: [
      "تصنيف ضابط وقائيًا أو كشفيًا أو تصحيحيًا وتقنيًا أو إداريًا أو ماديًا.",
      "شرح جمهور وروح CIS Controls وNIST 800-53 وCOBIT دون حفظ بنودها.",
      "اختيار ضوابط من إطار بما يناسب خطرًا وحجم شركة لا نسخ القائمة كلها.",
      "بناء جدول ربط يترجم ضابطًا واحدًا بين أطر متعددة مع دليل واحد.",
      "تجنب فخ الامتثال المتعدد: تنفيذ واحد وأدلة تُعاد استخدامها.",
    ],
    objectivesEn: [
      "Classify a control as preventive/detective/corrective and technical/administrative/physical.",
      "Explain the audience and spirit of CIS Controls, NIST SP 800-53, and COBIT without memorizing items.",
      "Select framework controls fitting a risk and company size, not copying the whole list.",
      "Build a mapping table translating one control across frameworks with one evidence set.",
      "Avoid the multi-compliance trap: implement once, reuse evidence.",
    ],
    explanationAr: [
      "الضابط (Control) أي إجراء مقصود يخفض احتمالية خطر أو أثره. تصنيفان يرافقانك: بحسب التوقيت — وقائي (Preventive) يمنع قبل الحدوث كـMFA وقفل باب، وكشفي (Detective) يكتشف أثناءه أو بعده كسجلات ومراقبة وتنبيه، وتصحيحي (Corrective) يعيد الوضع بعد الحادث كاستعادة نسخة احتياطية وخطة استجابة. وبحسب الطبيعة — تقني (Technical) في الأنظمة كتشفير وجدار ناري، وإداري (Administrative) في الناس والعمليات كسياسة وتدريب وفصل مهام، ومادي (Physical) في العالم الحقيقي كقفل مخزن وكاميرا. ضابط قوي غالبًا مزيج: MFA تقني وقائي، ومراجعة سجلاته كشفية إدارية.",
      "الأطر (Frameworks) قوائم ضوابط مجربة بدل اختراع العجلة. ضوابط CIS (CIS Controls) قائمة عملية مرتبة أولوية لشركات بكل الأحجام، تبدأ بجرد الأصول والبرامج وتحديثات وحماية بيانات — مناسبة بداية لمتجر نور. NIST SP 800-53 كتالوج ضوابط ضخم مفصل نشأ لحكومة الولايات المتحدة، تختار منه مجموعات بحسب حساسية النظام؛ قوته العمق وخطرته الغرق إن نسخته كله. COBIT إطار حوكمة تقنية معلومات يربط أهداف العمل بعمليات التقنية وضوابطها، جمهورُه مجالس وإدارات أكثر من مهندسين. وISO 27002 وNIST CSF وSOC 2 وPCI DSS دروس قادمة؛ لكل إطار سؤال مختلف: ماذا نفعل؟ كيف ننظم؟ ماذا نثبت لعميل؟ ماذا يفرض عقد دفع؟",
      "حين تطلب جهات مختلفة أطرًا مختلفة يظهر ربط الأطر (Control Mapping): جدول يترجم متطلبًا واحدًا بين الأطر. «MFA لحسابات الإدارة» عندنا ضابط واحد بدليل واحد — تقرير إعدادات وتقرير حسابات — لكنه يخدم بندًا في CIS ووظيفة حماية في NIST CSF وضوابط وصول في ISO وSOC 2 وPCI. تنفذ مرة، وتجمع دليلًا مرة، وتشير إليه في كل إطار. دون ربط تنفذ فرق مختلفة الشيء نفسه بأسماء مختلفة وتدفع كلفة تدقيق مضاعفة. الربط تقريبي لا تطابق حرفي: اقرأ نص كل متطلب ووثّق درجة التغطية كاملة أو جزئية.",
    ],
    explanationEn: [
      "A control is any deliberate measure reducing a risk's likelihood or impact. Two classifications stay with you: by timing — preventive stops before occurrence, like MFA or a locked door; detective discovers during or after, like logs, monitoring, and alerts; corrective restores after an incident, like backup restore and a response plan. And by nature — technical in systems, like encryption and firewalls; administrative in people and process, like policy, training, and separation of duties; physical in the real world, like a warehouse lock and camera. A strong control is often a blend: MFA is technical-preventive, reviewing its logs is detective-administrative.",
      "Frameworks are battle-tested control catalogs instead of reinventing the wheel. CIS Controls are a practical, prioritized list for companies of all sizes, starting with asset and software inventory, patching, and data protection — a fitting start for Noor Store. NIST SP 800-53 is a huge detailed control catalog born for the US government; you select baselines by system sensitivity — its strength is depth, its danger drowning if you copy it all. COBIT is an IT-governance framework linking business goals to IT processes and their controls; its audience is boards and management more than engineers. ISO 27002, NIST CSF, SOC 2, and PCI DSS come in later lessons; each framework answers a different question: what do we do? how do we organize? what do we prove to a customer? what does a payment contract impose?",
      "When different parties demand different frameworks, control mapping appears: a table translating one requirement across frameworks. 'MFA for admin accounts' is for us one control with one evidence set — a settings report and an account report — yet it serves a CIS item, a NIST CSF protect function, and access controls in ISO, SOC 2, and PCI. Implement once, collect evidence once, reference it in every framework. Without mapping, different teams implement the same thing under different names and you pay multiplied audit cost. Mapping is approximate, not literal identity: read each requirement's text and document full or partial coverage.",
    ],
    sections: [
      {
        title: {
          ar: "صنّف ضوابط متجر نور الحالية قبل شراء جديد",
          en: "Classify Noor Store's current controls before buying new ones",
        },
        paragraphs: {
          ar: [
            "قائمة متجر نور: MFA للإدارة (تقني وقائي)، جدار ناري (تقني وقائي)، سجلات موقع تُراجع أسبوعيًا (كشفي)، نسخ احتياطي يومي واختبار استعادة (تصحيحي)، تدريب تصيد (إداري وقائي)، قفل مخزن وكاميرا (مادي وقائي وكشفي)، فصل مهام: من يطلب شراء لا يعتمد دفعه وحده (إداري وقائي). لاحظ فجوة: كشفيات قليلة؛ متجر يمنع كثيرًا ويرى قليلًا قد يُخترق ولا يعلم أسابيع.",
            "توازن الأنواع سؤال تصميم: وقاية بلا كشف عمى، وكشف بلا تصحيح مشاهدة كارثة بجودة عالية. كل خطر أحمر يحتاج غالبًا طبقة من كل توقيت.",
          ],
          en: [
            "Noor Store's list: MFA for admins (technical preventive), firewall (technical preventive), website logs reviewed weekly (detective), daily backup with restore tests (corrective), phishing training (administrative preventive), warehouse lock and camera (physical preventive and detective), separation of duties — who requests a purchase does not alone approve its payment (administrative preventive). Notice a gap: few detectives; a store that prevents much and sees little may be breached unknowingly for weeks.",
            "Type balance is a design question: prevention without detection is blindness; detection without correction is watching a disaster in high quality. Every red risk usually needs a layer of each timing.",
          ],
        },
        code: {
          language: "csv",
          snippet:
            "# ضوابط متجر نور مصنفة: توقيت وطبيعة وخطر تخفضه\ncontrol,timing,nature,risk_reduced\nMFA for admins,preventive,technical,R-01 account takeover\nWeekly log review,detective,administrative,R-01 R-02 undetected intrusion\nBackup + restore test,corrective,technical,R-05 restore failure\nWarehouse lock + camera,preventive+detective,physical,Stock theft",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2) أعمدة التصنيف. (3-6) أربعة ضوابط بتوقيت وطبيعة وخطر محدد تخفضه؛ ضابط لا يرتبط بخطر أو متطلب مرشح إلغاء أو إعادة نظر.",
            en: "Line by line: (1) comment. (2) classification columns. (3-6) four controls with timing, nature, and a specific risk reduced; a control tied to no risk or requirement is a candidate for removal or rethink.",
          },
          expectedOutput: "4 controls classified; detective coverage thin",
        },
      },
      {
        title: {
          ar: "اختر من الإطار ما يناسب خطرك وحجمك",
          en: "Select from the framework what fits your risk and size",
        },
        paragraphs: {
          ar: [
            "متجر نور 25 موظفًا لا يبدأ بكتالوج 800-53 كاملًا؛ يبدأ بضوابط CIS الأساسية: جرد أصول وبرامج (فعلناه)، إدارة ثغرات وتحديثات، حماية بيانات ونسخ واستعادة، إدارة حسابات ووصول. كل ضابط يُختار لأنه يخفض خطرًا في سجلنا أو يفرضه عميل أو عقد. إطار يُنسخ كاملًا بلا أولوية ينتج امتثالًا ورقيًا وإرهاق فريق وضوابط شكلية لا تعمل.",
            "حين يكبر المتجر أو يطلب عميل كبير إطارًا بعينه، نوسّع بالربط لا بالبدء من صفر: ضوابطنا الحالية تُترجم للإطار الجديد ونبني الفجوات فقط.",
          ],
          en: [
            "A 25-person Noor Store does not start with the full 800-53 catalog; it starts with CIS basic controls: asset and software inventory (done), vulnerability and patch management, data protection and backup/recovery, account and access management. Each control is chosen because it reduces a register risk or a customer/contract imposes it. A framework copied whole without priority produces paper compliance, team exhaustion, and formal controls that do not work.",
            "When the store grows or a large customer demands a specific framework, we expand by mapping, not restarting from zero: current controls translate to the new framework and we build only the gaps.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي إطار لسؤالك؟",
            en: "Decision: which framework for your question?",
          },
          headers: {
            ar: ["سؤالك", "الإطار الأنسب بداية", "روحه"],
            en: ["Your question", "Best starting framework", "Its spirit"],
          },
          rows: [
            {
              cellsAr: [
                "شركة صغيرة: من أين نبدأ عمليًا؟",
                "CIS Controls",
                "قائمة عملية مرتبة أولوية",
              ],
              cellsEn: [
                "Small company: where do we start practically?",
                "CIS Controls",
                "Practical prioritized list",
              ],
            },
            {
              cellsAr: [
                "نظام حساس يحتاج ضوابط مفصلة عميقة",
                "NIST SP 800-53",
                "كتالوج ضخم تختار منه بمستوى",
              ],
              cellsEn: [
                "Sensitive system needing deep detailed controls",
                "NIST SP 800-53",
                "Huge catalog selected by baseline",
              ],
            },
            {
              cellsAr: [
                "مجلس إدارة يربط تقنية بأهداف عمل",
                "COBIT",
                "حوكمة تقنية معلومات وأهداف",
              ],
              cellsEn: [
                "Board linking IT to business goals",
                "COBIT",
                "IT governance and goals",
              ],
            },
            {
              cellsAr: [
                "عميل يطلب إثبات ضوابط تشغيلية",
                "SOC 2 (درس قادم)",
                "تقرير مدقق لعملاء الشركة",
              ],
              cellsEn: [
                "Customer demands proof of operating controls",
                "SOC 2 (later lesson)",
                "Auditor report for the company's customers",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أسماء وإصدارات الأطر تتغير",
            en: "Note: framework names and versions change",
          },
          body: {
            ar: "نذكر الأطر بروحها وجمهورها لا بنصوص بنودها المحمية أو المتغيرة؛ تحقق من الإصدار الحالي ونص المتطلب من مصدره الرسمي قبل أي التزام.",
            en: "We describe frameworks by spirit and audience, not their protected or changing item texts; verify the current version and requirement text from the official source before any commitment.",
          },
        },
      },
      {
        title: {
          ar: "جدول ربط ببرنامج: نفّذ مرة واثبت لكل إطار",
          en: "Mapping table by program: implement once, prove for every framework",
        },
        paragraphs: {
          ar: [
            "ابنِ جدول ربط أعمدته: ضابطنا الداخلي، ومرجعه التقريبي في كل إطار، ودرجة التغطية، والدليل الواحد. المثال يولّد CSV ببرنامج Python من قائمة ضوابط؛ وسّعه لضوابط متجر نور كلها وسيصبح عظم مشروع الوحدة الثانية وبيان قابلية التطبيق.",
            "درجة التغطية صدق مهني: «جزئي» تعني فجوة معروفة بخطة، لا عيبًا يُخفى. مدقق يجد جزئيًا موثقًا يثق ببقية الجدول.",
          ],
          en: [
            "Build a mapping table with columns: our internal control, its approximate reference in each framework, coverage degree, and the single evidence. The example generates CSV with Python from a control list; expand it to all Noor Store controls and it becomes the spine of the unit-two project and Statement of Applicability.",
            "Coverage degree is professional honesty: 'partial' means a known gap with a plan, not a flaw to hide. An auditor finding a documented partial trusts the rest of the table.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# توليد جدول ربط ضوابط متجر نور بين أطر متعددة (CSV)\nimport csv, sys\nrows = [\n    # ضابطنا، CIS، NIST CSF، ISO 27001 Annex A، SOC 2، التغطية، الدليل\n    ['CTRL-01 MFA admins', 'CIS 5/6 accounts', 'PR.AA identity', 'A.5.17 authentication', 'CC6.1 logical access', 'full', 'MFA settings + account report'],\n    ['CTRL-02 Backup+restore test', 'CIS 11 recovery', 'PR.DS data security', 'A.8.13 backup', 'A1.2 availability', 'full', 'Backup log + restore report'],\n    ['CTRL-03 Weekly log review', 'CIS 8 audit logs', 'DE.CM monitoring', 'A.8.15 logging', 'CC7.2 monitoring', 'partial', 'Review checklist; no SIEM yet'],\n]\nw = csv.writer(sys.stdout)\nw.writerow(['our_control','cis','nist_csf','iso27001','soc2','coverage','evidence'])\nw.writerows(rows)",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2) استيراد كاتب CSV. (3-8) ثلاثة ضوابط بمراجع تقريبية في أربعة أطر وتغطية ودليل واحد. (9-11) كتابة العناوين والأسطر؛ المراجع إرشادية للتعلم وتحقق من نصوص الإصدارات الحالية رسميًا.",
            en: "Line by line: (1) comment. (2) import CSV writer. (3-8) three controls with approximate references in four frameworks, coverage, one evidence. (9-11) write header and rows; references are learning guides — verify current-version texts officially.",
          },
          expectedOutput:
            "our_control,cis,nist_csf,iso27001,soc2,coverage,evidence\nCTRL-01 MFA admins,CIS 5/6 accounts,PR.AA identity,A.5.17 authentication,CC6.1 logical access,full,MFA settings + account report\nCTRL-02 Backup+restore test,CIS 11 recovery,PR.DS data security,A.8.13 backup,A1.2 availability,full,Backup log + restore report\nCTRL-03 Weekly log review,CIS 8 audit logs,DE.CM monitoring,A.8.15 logging,CC7.2 monitoring,partial,Review checklist; no SIEM yet",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ إطار كامل لشركة صغيرة",
          en: "Mistake: copying a whole framework for a small company",
        },
        body: {
          ar: "مئات البنود بلا أولوية تنتج ورقًا وإرهاقًا وضوابط شكلية. ابدأ بما يخفض مخاطر سجلك ووسّع بالربط.",
          en: "Hundreds of items without priority produce paper, exhaustion, and formal controls. Start with what reduces your register risks; expand by mapping.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: وقاية كثيفة بلا كشف ولا تصحيح",
          en: "Mistake: heavy prevention with no detection or correction",
        },
        body: {
          ar: "اختراق لا تراه أسابيع أسوأ من اختراق تراه ساعة وتستعيد منه. وازن التوقيتات الثلاثة لكل خطر أحمر.",
          en: "A breach unseen for weeks is worse than one seen in an hour and recovered from. Balance the three timings per red risk.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ربط يدّعي تطابقًا حرفيًا كاملًا",
          en: "Mistake: mapping claiming perfect literal identity",
        },
        body: {
          ar: "المتطلبات تتشابه ولا تتطابق؛ وثّق كاملًا أو جزئيًا بعد قراءة النص الحالي لكل إطار.",
          en: "Requirements resemble, never identical; document full or partial after reading each framework's current text.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صنّف عشرة ضوابط ووازن التوقيتات",
          en: "Exercise: classify ten controls and balance timings",
        },
        prompt: {
          ar: "اكتب عشرة ضوابط لمتجر نور مصنفة توقيتًا وطبيعة وخطرًا تخفضه، وحدد فجوة التوازن الأكبر وخطة سدها بضابط واحد جديد.",
          en: "Write ten Noor Store controls classified by timing, nature, and risk reduced; identify the biggest balance gap and a plan to close it with one new control.",
        },
        requirements: {
          ar: [
            "عشرة ضوابط مصنفة بالبعدين مع خطر لكل منها.",
            "فجوة توازن مشخصة بأدلة من القائمة.",
            "ضابط جديد مقترح بكلفة تقريبية.",
          ],
          en: [
            "Ten controls classified on both dimensions with a risk each.",
            "Balance gap diagnosed from the list evidence.",
            "One proposed new control with rough cost.",
          ],
        },
        hint: {
          ar: "عدّ الوقائي والكشفي والتصحيحي؛ الأقل هو فجوتك غالبًا.",
          en: "Count preventive, detective, corrective; the smallest is usually your gap.",
        },
        solution: {
          language: "csv",
          code: "control,timing,nature,risk_reduced\nPatch critical in 14 days,preventive,technical,R-02 unpatched plugin\nAlert on admin login abroad,detective,technical,R-01 account takeover\nIncident response plan,corrective,administrative,All red risks",
          explanation: {
            ar: "ثلاثة أمثلة بتوازن توقيتات؛ أكمل سبعة وحلل الفجوة.",
            en: "Three examples balanced across timings; complete seven and analyze the gap.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: وسّع جدول الربط لثمانية ضوابط",
          en: "Exercise: expand the mapping table to eight controls",
        },
        prompt: {
          ar: "ببرنامج الدرس أو يدويًا وسّع جدول الربط لثمانية ضوابط متجر نور عبر CIS وNIST CSF وISO وSOC 2 مع تغطية ودليل واحد لكل ضابط، وعلّم جزئيًا واحدًا على الأقل بخطة سد.",
          en: "With the lesson program or by hand, expand the mapping to eight Noor Store controls across CIS, NIST CSF, ISO, and SOC 2 with coverage and one evidence each; mark at least one partial with a closure plan.",
        },
        requirements: {
          ar: [
            "ثمانية ضوابط بمراجع أربعة أطر ودليل واحد.",
            "جزئي واحد على الأقل موثق بخطة.",
            "لا ادعاء تطابق حرفي بين المتطلبات.",
          ],
          en: [
            "Eight controls with four-framework references and one evidence.",
            "At least one documented partial with a plan.",
            "No claim of literal identity between requirements.",
          ],
        },
        hint: {
          ar: "المراجع تقريبية للتعلم؛ تحقق من نصوص الإصدارات الحالية عند التطبيق.",
          en: "References are approximate for learning; verify current texts when applying.",
        },
        solution: {
          language: "csv",
          code: "our_control,cis,nist_csf,iso27001,soc2,coverage,evidence\nCTRL-04 Patch critical 14d,CIS 7 vulnerabilities,PR.PS platform security,A.8.8 vulnerabilities,CC7.1 change,partial,Patch report; warehouse POS excepted EX-01",
          explanation: {
            ar: "سطر رابع بتغطية جزئية مرتبطة باستثناء موثق؛ أكمل أربعة أخرى.",
            en: "A fourth row, partial coverage tied to a documented exception; complete four more.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الضابط وقائي أو كشفي أو تصحيحي، وتقني أو إداري أو مادي؛ وازنها.",
      "CIS بداية عملية، و800-53 عمق مختار، وCOBIT حوكمة أهداف؛ لكل إطار سؤاله.",
      "الربط ينفذ مرة ويثبت لكل إطار بدليل واحد وتغطية صادقة كاملة أو جزئية.",
      "اختر ضوابط تخفض مخاطر سجلك لا قائمة منسوخة كاملة بلا أولوية.",
    ],
    takeawaysEn: [
      "Controls are preventive/detective/corrective and technical/administrative/physical; balance them.",
      "CIS is a practical start, 800-53 selected depth, COBIT goal governance; each framework its question.",
      "Mapping implements once and proves for every framework with one evidence and honest coverage.",
      "Choose controls reducing your register risks, not a whole copied list without priority.",
    ],
    glossary: [
      {
        term: "Control",
        termAr: "الضابط",
        definition: {
          ar: "إجراء مقصود تقني أو إداري أو مادي يخفض احتمالية خطر أو أثره.",
          en: "A deliberate technical, administrative, or physical measure reducing a risk's likelihood or impact.",
        },
      },
      {
        term: "Preventive / detective / corrective",
        termAr: "وقائي / كشفي / تصحيحي",
        definition: {
          ar: "يمنع قبل الحدوث، أو يكتشف أثناءه وبعده، أو يعيد الوضع بعد الحادث.",
          en: "Prevents before occurrence, detects during/after, or restores after an incident.",
        },
      },
      {
        term: "CIS Controls",
        termAr: "ضوابط CIS",
        definition: {
          ar: "قائمة ضوابط عملية مرتبة أولوية مناسبة بداية لشركات بكل الأحجام.",
          en: "A practical prioritized control list fitting as a start for companies of all sizes.",
        },
      },
      {
        term: "NIST SP 800-53",
        termAr: "نيست 800-53",
        definition: {
          ar: "كتالوج ضوابط مفصل ضخم يُختار منه بحسب حساسية النظام لا يُنسخ كله.",
          en: "A huge detailed control catalog selected by system sensitivity, never copied whole.",
        },
      },
      {
        term: "Control mapping",
        termAr: "ربط الضوابط",
        definition: {
          ar: "جدول يترجم ضابطًا واحدًا بين أطر متعددة بدليل واحد وتغطية موثقة.",
          en: "A table translating one control across frameworks with one evidence and documented coverage.",
        },
      },
    ],
    code: "# ربط سريع\nprint('CTRL-01 MFA -> CIS + CSF + ISO + SOC2 (one evidence)')",
    quiz: [
      {
        questionAr: "مراجعة سجلات الموقع أسبوعيًا بحثًا عن دخول غريب. أي توقيت؟",
        questionEn:
          "Weekly website-log review hunting strange logins. Which timing?",
        optionsAr: [
          "كشفي لأنه يكتشف أثناء الحدث أو بعده",
          "وقائي لأنه يمنع الدخول الغريب أصلًا، مع الاعتماد على ذلك وحده دون أي مراجعة أو دليل إضافي يثبت صحته",
          "تصحيحي لأنه يعيد البيانات بعد فقدها",
          "مادي لأنه يخص أجهزة الخادم الفعلية",
        ],
        optionsEn: [
          "Detective, because it discovers during or after the event",
          "Preventive, because it stops strange logins entirely, relying on that alone without any further review or additional supporting evidence",
          "Corrective, because it restores lost data",
          "Physical, because it concerns actual server hardware",
        ],
        answer: 0,
        explanationAr: "السجلات والمراقبة كشفية: ترى ما حدث لتنبّه وتستجيب.",
        explanationEn:
          "Logs and monitoring are detective: they see what happened to alert and respond.",
      },
      {
        questionAr: "متجر 25 موظفًا يبدأ ضوابطه من الصفر. الأنسب بداية؟",
        questionEn:
          "A 25-person store starts controls from zero. Best starting point?",
        optionsAr: [
          "كتالوج NIST 800-53 كاملًا بكل بنوده",
          "ضوابط CIS الأساسية مرتبة الأولوية",
          "COBIT وحده دون أي ضوابط تقنية عملية",
          "اختراع قائمة خاصة دون أي إطار مرجعي، واعتبار الأمر محسومًا نهائيًا دون متابعة لاحقة أو قياس لأثره الفعلي",
        ],
        optionsEn: [
          "The full NIST 800-53 catalog, every item",
          "CIS basic controls in priority order",
          "COBIT alone with no practical technical controls",
          "Inventing a private list with no reference framework, treating the matter as finally settled with no later follow-up or impact measurement",
        ],
        answer: 1,
        explanationAr:
          "CIS عملية مرتبة تناسب البداية الصغيرة؛ العمق يُوسّع بالربط لاحقًا.",
        explanationEn:
          "CIS is practical and prioritized for a small start; depth expands later by mapping.",
      },
      {
        questionAr: "عميل يطلب ISO وآخر SOC 2 وضابط MFA عندنا واحد. الحل؟",
        questionEn:
          "One customer wants ISO, another SOC 2, and our MFA control is one. Solution?",
        optionsAr: [
          "تنفيذ MFA مرتين بأدوات مختلفة لكل عميل، بصرف النظر تمامًا عن حجم الخطر الحقيقي أو أثره على استمرار العمل",
          "اختيار عميل واحد ورفض الآخر نهائيًا",
          "ربط الضابط الواحد بالإطارين بدليل واحد وتغطية موثقة",
          "كتابة سياستين متعارضتين لإرضاء الطرفين",
        ],
        optionsEn: [
          "Implement MFA twice with different tools per customer, regardless of the real size of the risk or its actual effect on business continuity",
          "Choose one customer and refuse the other entirely",
          "Map the one control to both frameworks with one evidence and documented coverage",
          "Write two conflicting policies to please both",
        ],
        answer: 2,
        explanationAr:
          "الربط ينفذ مرة ويثبت لكل إطار؛ هذا جوهر إدارة الامتثال المتعدد.",
        explanationEn:
          "Mapping implements once and proves per framework; that is multi-compliance management.",
      },
      {
        questionAr: "جدول ربط يقول كل التغطيات «كاملة» دائمًا. ما الشك المهني؟",
        questionEn:
          "A mapping table always says every coverage is 'full'. Professional suspicion?",
        optionsAr: [
          "الجدول ممتاز ولا يحتاج أي مراجعة أبدًا",
          "يجب حذف الجدول والبدء من صفر فورًا",
          "التغطية الكاملة تعني غياب أي خطر متبقٍّ",
          "المتطلبات تتشابه لا تتطابق؛ جزئي موثق أصدق من كامل دائم",
        ],
        optionsEn: [
          "The table is excellent and needs no review ever",
          "Delete the table and restart from zero immediately",
          "Full coverage means zero residual risk remains",
          "Requirements resemble, not identical; documented partial is honester than always-full",
        ],
        answer: 3,
        explanationAr:
          "صدق التغطية الجزئية بخطة سد يبني ثقة المدقق ببقية الجدول.",
        explanationEn:
          "Honest partial coverage with a closure plan builds auditor trust in the rest.",
      },
    ],
  },
  {
    slug: "iso-27001-isms-annex-a",
    titleAr: "ISO 27001: نظام إدارة أمن المعلومات وملحق A وبيان قابلية التطبيق",
    titleEn: "ISO 27001: The ISMS, Annex A, and Statement of Applicability",
    summaryAr:
      "ISO/IEC 27001 معيار نظام إدارة أمن المعلومات (ISMS): منظومة قرارات وعمليات تحسّن الأمن باستمرار، لا قائمة ضوابط فقط. ملحق A مرجع ضوابط، وISO 27002 إرشاد تنفيذها، وبيان قابلية التطبيق (SoA) وثيقة تقول أي ضوابط اخترنا ولماذا. في هذا الدرس تبني هيكل ISMS مدمجًا لمتجر نور: نطاق وسياسة ومخاطر وأهداف ومراجعة إدارة وتحسين.",
    summaryEn:
      "ISO/IEC 27001 is the information security management system (ISMS) standard: a system of decisions and processes continually improving security, not merely a control list. Annex A is a control reference, ISO 27002 guides implementing them, and the Statement of Applicability (SoA) states which controls we chose and why. In this lesson you build Noor Store's mini-ISMS structure: scope, policy, risk, objectives, management review, and improvement.",
    duration: "85 دقيقة",
    source: "https://www.iso.org/standard/27001",
    prerequisitesAr: ["الوحدة الأولى كاملة ودرس الضوابط والربط."],
    prerequisitesEn: ["All of unit one and the controls-and-mapping lesson."],
    objectivesAr: [
      "شرح ISMS كمنظومة إدارة وتحسين مستمر لا شهادة على حائط.",
      "تحديد نطاق ISMS لمتجر نور وحدوده واستثناءاته المبررة.",
      "التمييز بين متطلبات المعيار وملحق A وإرشاد ISO 27002.",
      "كتابة بيان قابلية تطبيق SoA: ضابط مختار أو مستبعد بسبب موثق.",
      "وصف دورة: سياسة ومخاطر وأهداف وتدقيق داخلي ومراجعة إدارة وتحسين.",
    ],
    objectivesEn: [
      "Explain the ISMS as a management system of continual improvement, not a wall certificate.",
      "Define Noor Store's ISMS scope, boundaries, and justified exclusions.",
      "Distinguish the standard's requirements, Annex A, and ISO 27002 guidance.",
      "Write a Statement of Applicability: chosen or excluded control with documented reason.",
      "Describe the cycle: policy, risk, objectives, internal audit, management review, improvement.",
    ],
    explanationAr: [
      "نظام إدارة أمن المعلومات (Information Security Management System — ISMS) في ISO/IEC 27001 ليس منتجًا تشتريه ولا قائمة ضوابط تنفذها مرة؛ هو منظومة إدارة: قيادة تلتزم، ونطاق محدد، وسياسة وأهداف، وتقييم مخاطر ومعالجتها، وضوابط مختارة، وكفاءة وتوعية، ومراقبة وقياس، وتدقيق داخلي، ومراجعة إدارة تقرر تحسينات، ثم دورة جديدة. روحه قريبة من دورة خطط-نفّذ-تحقق-حسّن (Plan-Do-Check-Act). شهادة ISO 27001 من جهة اعتماد تثبت أن منظومتك تعمل وتتحسن، لا أنك لا تُخترق أبدًا؛ فرق جوهري يفهمه العملاء الناضجون.",
      "النطاق (Scope) أول قرار: ما الذي يشمله ISMS متجر نور؟ الموقع وقاعدة العملاء والمخزن وأنظمة الدفع عبر المورد والموظفون الذين يمسّونها. ما خارجه؟ نشاط شخصي للمالكة لا علاقة له بالمتجر. نطاق ضيق مصطنع يستبعد أخطر أنظمتك لاجتياز تدقيق خداع ينكشف ويفقد الثقة؛ نطاق صادق قابل للإدارة هو الهدف. داخل النطاق: سياق المنظمة والأطراف المهتمة كعملاء وبنك وجهات تنظيمية، وقيادة توفر موارد، وأدوار واضحة كما بنينا في الوحدة الأولى.",
      "ملحق A (Annex A) قائمة مرجعية بضوابط مصنفة تنظيمية وبشرية ومادية وتقنية، وISO/IEC 27002 دليل إرشادي يشرح كل ضابط وكيف يُنفذ. بيان قابلية التطبيق (Statement of Applicability — SoA) وثيقة محورية تقول لكل ضابط في الملحق: مختار أم لا، ولماذا، وحالة تنفيذه. اختيارك يبرره تقييم مخاطر أو متطلب قانوني أو عقدي؛ واستبعادك يبرره غياب الخطر أو النشاط — متجر لا يطوّر برمجيات داخليًا قد يستبعد ضوابط تطوير آمن معينة بسبب موثق لا كسلًا. SoA صلة الوصل بين سجل مخاطرنا وضوابطنا وتدقيقنا.",
    ],
    explanationEn: [
      "The information security management system (ISMS) in ISO/IEC 27001 is not a product you buy nor a control list you execute once; it is a management system: committed leadership, defined scope, policy and objectives, risk assessment and treatment, chosen controls, competence and awareness, monitoring and measurement, internal audit, management review deciding improvements, then a new cycle. Its spirit is close to plan-do-check-act. An ISO 27001 certificate from a certification body proves your system works and improves, not that you are never breached — a crucial difference mature customers understand.",
      "Scope is the first decision: what does Noor Store's ISMS include? The website, customer database, warehouse, payment systems via the provider, and staff touching them. What is outside? The owner's personal activity unrelated to the store. An artificially narrow scope excluding your most dangerous systems to pass an audit is deception that surfaces and destroys trust; an honest, manageable scope is the goal. Inside scope: organizational context and interested parties such as customers, bank, and regulators; leadership providing resources; clear roles as built in unit one.",
      "Annex A is a reference list of controls grouped organizational, people, physical, and technological, and ISO/IEC 27002 is guidance explaining each control and how to implement it. The Statement of Applicability (SoA) is a pivotal document stating for each Annex A control: selected or not, why, and implementation status. Selection is justified by risk assessment or legal/contractual requirement; exclusion by absent risk or activity — a store not developing software in-house may exclude certain secure-development controls with a documented reason, not laziness. The SoA connects our risk register, controls, and audit.",
    ],
    sections: [
      {
        title: {
          ar: "نطاق ISMS متجر نور مكتوبًا بصدق قابل للإدارة",
          en: "Noor Store ISMS scope, written honestly and manageably",
        },
        paragraphs: {
          ar: [
            "وثيقة نطاق من فقرة: «يشمل ISMS متجر نور موقع التجارة الإلكترونية وقاعدة بيانات العملاء والطلبات وأنظمة المخزن ونقاط البيع وحسابات البريد والتواصل الرسمية والموردين الذين يعالجون بيانات المتجر، في مقره الرئيسي ومخزنه، وكل الموظفين والمتعاقدين الذين يصلون لهذه الأصول». استثناء مبرر واحد: أجهزة شخصية للموظفين لا تصل لأنظمة المتجر. لاحظ أن المورد داخل النطاق بمعالجته بياناتنا ولو خارج مبنانا.",
            "النطاق يُراجع عند تغيير كبير: تطبيق جوال جديد، فرع جديد، مورد دفع جديد. نطاق لا يتغير مع العمل يصبح كذبة بطيئة.",
          ],
          en: [
            "A one-paragraph scope document: 'Noor Store's ISMS covers the e-commerce website, customer and order database, warehouse and point-of-sale systems, official email and social accounts, and suppliers processing store data, at its head office and warehouse, and all staff and contractors accessing these assets.' One justified exclusion: staff personal devices with no access to store systems. Note the supplier is in scope through processing our data, though outside our building.",
            "Scope is reviewed at major change: new mobile app, new branch, new payment provider. A scope that never changes with the business becomes a slow lie.",
          ],
        },
        code: {
          language: "markdown",
          snippet:
            "# نطاق ISMS متجر نور v1.0\nيشمل: الموقع، قاعدة العملاء والطلبات، المخزن ونقاط البيع، البريد والتواصل الرسمي\nيشمل: الموردين المعالجين لبيانات المتجر وكل من يصل لهذه الأصول\nيستثنى: أجهزة شخصية لا تصل لأنظمة المتجر (تبرير: لا مسار بيانات)\nالمالك: مدير تقنية المعلومات | الاعتماد: مالكة المتجر | مراجعة عند تغيير كبير",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) العنوان والإصدار. (2-3) ما يشمله النطاق أنظمة وموردين وبشرًا. (4) استثناء واحد مبرر بغياب مسار بيانات. (5) مالك واعتماد ومحفز مراجعة واضح.",
            en: "Line by line: (1) title and version. (2-3) scope covering systems, suppliers, and people. (4) one exclusion justified by no data path. (5) owner, approval, and a clear review trigger.",
          },
          expectedOutput: "ISMS scope v1.0 approved; review on major change",
        },
      },
      {
        title: {
          ar: "بيان قابلية التطبيق: كل ضابط بقرار وسبب",
          en: "Statement of Applicability: every control with a decision and reason",
        },
        paragraphs: {
          ar: [
            "SoA جدول أعمدته: ضابط ملحق A، مختار نعم/لا، سبب الاختيار أو الاستبعاد، حالة التنفيذ، ومرجع دليل أو خطة. أمثلة متجر نور: MFA والتحقق مختار لخطر R-01 ومنفذ؛ النسخ الاحتياطي مختار لخطر R-05 ومنفذ باختبار استعادة؛ أمن التطوير مختار جزئيًا لأننا نعدّل قالب موقع لا نطوّر منتجًا برمجيًا؛ ضوابط مناطق آمنة مادية متقدمة مستبعدة جزئيًا لأن مقرنا مكتب ومخزن صغيران بضوابط قفل وكاميرا متناسبة. كل سطر قرار يقرأه مدقق فيسأل عن سببه ودليله.",
            "لا تنسخ SoA شركة أخرى؛ أسبابك من سجل مخاطر متجرك ونطاقه. SoA بلا أسباب قائمة أمنيات، وبأسباب موثقة خريطة قرارات.",
          ],
          en: [
            "The SoA is a table: Annex A control, selected yes/no, reason for selection or exclusion, implementation status, evidence or plan reference. Noor Store examples: authentication/MFA selected for risk R-01, implemented; backup selected for R-05, implemented with restore tests; secure development partially selected because we customize a website theme, not build a software product; advanced physical secure-area controls partially excluded because our premises are a small office and warehouse with proportionate lock and camera controls. Each row is a decision an auditor reads and questions for reason and evidence.",
            "Never copy another company's SoA; your reasons come from your store's risk register and scope. An SoA without reasons is a wish list; with documented reasons, a decision map.",
          ],
        },
        table: {
          title: {
            ar: "قرار: سطر SoA مقبول أم مرفوض؟",
            en: "Decision: acceptable SoA row or not?",
          },
          headers: {
            ar: ["سطر SoA", "الحكم", "لماذا"],
            en: ["SoA row", "Verdict", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "نسخ احتياطي: مختار، خطر R-05، منفذ، دليل تقرير استعادة",
                "مقبول",
                "قرار وسبب وحالة ودليل مترابطة",
              ],
              cellsEn: [
                "Backup: selected, risk R-05, implemented, restore-report evidence",
                "Acceptable",
                "Decision, reason, status, evidence connected",
              ],
            },
            {
              cellsAr: [
                "كل ضوابط الملحق مختارة لأنها مهمة عمومًا",
                "مرفوض",
                "لا أسباب ولا أولوية ولا تناسب حجم",
              ],
              cellsEn: [
                "All Annex controls selected because generally important",
                "Rejected",
                "No reasons, priority, or size proportionality",
              ],
            },
            {
              cellsAr: [
                "تطوير آمن: مستبعد جزئيًا، لا تطوير داخلي، تعديل قالب فقط",
                "مقبول",
                "استبعاد مبرر بنشاط فعلي موثق",
              ],
              cellsEn: [
                "Secure development: partially excluded, no in-house development, theme edits only",
                "Acceptable",
                "Exclusion justified by actual documented activity",
              ],
            },
            {
              cellsAr: [
                "ضابط مستبعد: لا سبب مكتوب",
                "مرفوض",
                "استبعاد صامت لا يصمد أمام مدقق",
              ],
              cellsEn: [
                "Control excluded: no written reason",
                "Rejected",
                "Silent exclusion collapses before an auditor",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: تحقق من إصدار المعيار الحالي",
            en: "Note: verify the current standard version",
          },
          body: {
            ar: "ISO 27001 و27002 يُحدّثان دوريًا وتتغير ترقيمات الضوابط؛ اعمل دائمًا على الإصدار الحالي من مصدره الرسمي، ولا تنسخ نصوص المعيار المحمية في وثائقك بل اشر إليها.",
            en: "ISO 27001 and 27002 update periodically and control numbering changes; always work from the current version via its official source, and reference the standard rather than copying its protected text into your documents.",
          },
        },
      },
      {
        title: {
          ar: "دورة ISMS السنوية: من الهدف إلى مراجعة الإدارة",
          en: "The yearly ISMS cycle: from objectives to management review",
        },
        paragraphs: {
          ar: [
            "أهداف أمن قابلة للقياس: صفر حسابات إدارة بلا MFA، استعادة مختبرة ربع سنويًا، تحديثات حرجة خلال 14 يومًا بنسبة 95%. مراقبة شهرية بمؤشرات، وتدقيق داخلي سنوي يفحص عينة ضوابط ووثائق باستقلال نسبي عن منفذيها، ومراجعة إدارة نصف سنوية تعرض على المالكة: نتائج تدقيق وحوادث ومؤشرات ومخاطر متبقية وقرارات موارد وتحسين. مخرجات المراجعة قرارات بمالكين ومواعيد لا محضر اجتماع يُنسى.",
            "عدم المطابقة (Nonconformity) عند اكتشاف خلل ليست فضيحة بل وقود تحسين: سجّل، صحّح، ابحث عن سبب جذري، امنع التكرار. منظومة تخفي أخطاءها لا تتحسن ولا تستحق شهادة.",
          ],
          en: [
            "Measurable security objectives: zero admin accounts without MFA, restore tested quarterly, critical patches within 14 days at 95%. Monthly monitoring with indicators, a yearly internal audit sampling controls and documents with relative independence from implementers, and a semiannual management review presenting to the owner: audit results, incidents, indicators, residual risks, resource and improvement decisions. Review outputs are decisions with owners and dates, not forgotten minutes.",
            "A nonconformity found is not a scandal but improvement fuel: record, correct, find root cause, prevent recurrence. A system hiding its errors never improves and deserves no certificate.",
          ],
        },
        code: {
          language: "csv",
          snippet:
            "# بيان قابلية تطبيق مدمج لمتجر نور (SoA): قرار وسبب وحالة ودليل\ncontrol,selected,reason,status,evidence\nAuthentication incl. MFA,yes,Risk R-01 account takeover,implemented,MFA account report\nBackup,yes,Risk R-05 restore failure,implemented,Restore test report\nSecure development,partial,Theme edits only no product dev,planned,Change checklist",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2) أعمدة SoA. (3-4) ضابطان مختاران بسبب خطر من سجلنا ودليل. (5) اختيار جزئي مبرر بنشاطنا الفعلي وخطة؛ هكذا يُبنى SoA كاملًا سطرًا سطرًا.",
            en: "Line by line: (1) comment. (2) SoA columns. (3-4) two controls selected for register risks with evidence. (5) a partial selection justified by our actual activity with a plan; that is how a full SoA is built row by row.",
          },
          expectedOutput: "SoA mini: 2 selected implemented, 1 partial planned",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ISO 27001 يعني تنفيذ كل ضوابط الملحق",
          en: "Mistake: ISO 27001 means implementing every Annex control",
        },
        body: {
          ar: "المعيار منظومة إدارة واختيار مبرر بالمخاطر عبر SoA، لا نسخ قائمة كاملة بلا أولوية أو تناسب.",
          en: "The standard is a management system with risk-justified selection via SoA, not copying a full list without priority or proportionality.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نطاق ضيق يستبعد أخطر الأنظمة لاجتياز تدقيق",
          en: "Mistake: narrow scope excluding the most dangerous systems to pass audit",
        },
        body: {
          ar: "نطاق مصطنع خداع ينكشف عند أول حادث أو سؤال عميل. نطاق صادق قابل للإدارة ويتوسع مع العمل.",
          en: "An artificial scope is deception surfacing at the first incident or customer question. Honest manageable scope, expanding with the business.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الشهادة تعني أننا لا نُخترق أبدًا",
          en: "Mistake: the certificate means we are never breached",
        },
        body: {
          ar: "الشهادة تثبت منظومة تعمل وتتحسن وتستجيب، لا مناعة مطلقة. وعد المناعة كذب يهدم الثقة عند أول حادث.",
          en: "Certification proves a working, improving, responding system, not absolute immunity. Promising immunity is a lie destroying trust at the first incident.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اكتب نطاق ISMS وأهدافًا قابلة للقياس",
          en: "Exercise: write an ISMS scope and measurable objectives",
        },
        prompt: {
          ar: "لشركة صغيرة تختارها أو متجر نور: فقرة نطاق باستثناء مبرر واحد، وثلاثة أهداف أمن قابلة للقياس بموعد ومالك ومؤشر متابعة.",
          en: "For a small company of your choice or Noor Store: a scope paragraph with one justified exclusion, and three measurable security objectives with date, owner, and tracking indicator.",
        },
        requirements: {
          ar: [
            "نطاق يشمل موردين وبشرًا لا أنظمة فقط.",
            "استثناء واحد مبرر بغياب مسار خطر.",
            "أهداف بأرقام ومواعيد لا شعارات عامة.",
          ],
          en: [
            "Scope covering suppliers and people, not systems only.",
            "One exclusion justified by absent risk path.",
            "Objectives with numbers and dates, not slogans.",
          ],
        },
        hint: {
          ar: "هدف قابل للقياس يجيب: كم؟ بحلول متى؟ كيف نعرف؟",
          en: "A measurable objective answers: how much? by when? how do we know?",
        },
        solution: {
          language: "markdown",
          code: "Scope: website, customer data, warehouse systems, suppliers processing store data, all staff accessing them. Excluded: personal devices with no system access.\nObjective 1: zero admin accounts without MFA by 2027-02-01 (Owner: IT Manager; indicator: monthly MFA report).",
          explanation: {
            ar: "نطاق صادق وهدف برقم وموعد ومالك ومؤشر؛ أكمل هدفين بنفس الانضباط.",
            en: "Honest scope and an objective with number, date, owner, indicator; complete two more with the same discipline.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عشرة أسطر SoA بأسباب من سجل المخاطر",
          en: "Exercise: ten SoA rows with reasons from the risk register",
        },
        prompt: {
          ar: "اكتب عشرة أسطر SoA لمتجر نور: ضوابط متنوعة تنظيمية وبشرية ومادية وتقنية، لكل سطر اختيار أو استبعاد بسبب مرتبط بخطر أو نشاط، وحالة ودليل أو خطة.",
          en: "Write ten SoA rows for Noor Store: varied organizational, people, physical, technological controls, each selected or excluded with a risk- or activity-linked reason, status, and evidence or plan.",
        },
        requirements: {
          ar: [
            "تنوع فئات الضوابط الأربع.",
            "سبب كل سطر من خطر أو نشاط فعلي.",
            "استبعاد أو جزئي واحد على الأقل مبرر.",
          ],
          en: [
            "Variety across the four control categories.",
            "Each row's reason from a risk or actual activity.",
            "At least one justified exclusion or partial.",
          ],
        },
        hint: {
          ar: "اربط السبب برقم خطر من سجل الوحدة الأولى حيث أمكن.",
          en: "Link reasons to a unit-one risk ID where possible.",
        },
        solution: {
          language: "csv",
          code: "control,selected,reason,status,evidence\nSupplier agreements,yes,Payment+shipping process customer data,implemented,Signed DPAs on file\nClear desk/screen,yes,Shared office screens visible to visitors,planned,Awareness note + spot checks",
          explanation: {
            ar: "سطران بفئتين مختلفتين وأسباب واقعية؛ أكمل ثمانية أخرى.",
            en: "Two rows, different categories, realistic reasons; complete eight more.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ISMS منظومة إدارة وتحسين مستمر، والشهادة تثبت عملها لا مناعة مطلقة.",
      "النطاق الصادق القابل للإدارة أول قرار، ويشمل موردين وبشرًا.",
      "ملحق A مرجع ضوابط و27002 إرشاد تنفيذ وSoA قرارات مبررة بالمخاطر.",
      "أهداف قابلة للقياس وتدقيق داخلي ومراجعة إدارة بقرارات ومواعيد.",
    ],
    takeawaysEn: [
      "The ISMS is a management system of continual improvement; certification proves it works, not immunity.",
      "Honest manageable scope is the first decision, covering suppliers and people.",
      "Annex A is the control reference, 27002 implementation guidance, SoA risk-justified decisions.",
      "Measurable objectives, internal audit, and management review with decisions and dates.",
    ],
    glossary: [
      {
        term: "ISMS",
        termAr: "نظام إدارة أمن المعلومات",
        definition: {
          ar: "منظومة قيادة وعمليات وضوابط وقياس وتحسين مستمر لأمن المعلومات.",
          en: "A system of leadership, processes, controls, measurement, and continual improvement for information security.",
        },
      },
      {
        term: "Annex A",
        termAr: "ملحق A",
        definition: {
          ar: "قائمة مرجعية بضوابط ISO 27001 مصنفة تنظيمية وبشرية ومادية وتقنية.",
          en: "ISO 27001's reference control list grouped organizational, people, physical, technological.",
        },
      },
      {
        term: "ISO 27002",
        termAr: "آيزو 27002",
        definition: {
          ar: "دليل إرشادي يشرح ضوابط ملحق A وكيف تُنفذ عمليًا.",
          en: "Guidance explaining Annex A controls and how to implement them practically.",
        },
      },
      {
        term: "Statement of Applicability (SoA)",
        termAr: "بيان قابلية التطبيق",
        definition: {
          ar: "وثيقة تقول لكل ضابط مختار أم لا ولماذا وحالة تنفيذه ودليله.",
          en: "Document stating per control selected or not, why, implementation status, and evidence.",
        },
      },
      {
        term: "Nonconformity",
        termAr: "عدم المطابقة",
        definition: {
          ar: "خلل مكتشف مقابل متطلب، يُصحح ويُبحث سببه الجذري لمنع تكراره.",
          en: "A found deviation from a requirement, corrected with root-cause analysis to prevent recurrence.",
        },
      },
    ],
    code: "# ISMS مدمج\ncycle = ['scope','risk','controls/SoA','audit','review','improve']\nprint(' -> '.join(cycle))",
    quiz: [
      {
        questionAr: "ما جوهر ISO 27001 الذي يميزه عن قائمة ضوابط؟",
        questionEn:
          "What is ISO 27001's essence distinguishing it from a control list?",
        optionsAr: [
          "منظومة إدارة بقيادة ومخاطر وقياس وتحسين مستمر",
          "قائمة أطول من ضوابط كل الأطر الأخرى",
          "شهادة تمنع الاختراق منعًا مطلقًا مضمونًا",
          "برنامج تقني يُثبّت على الخوادم والشبكات، لأن المظهر العام يبدو مطمئنًا بما يكفي ولا يستدعي تحققًا إضافيًا",
        ],
        optionsEn: [
          "A management system with leadership, risk, measurement, continual improvement",
          "A longer control list than every other framework",
          "A certificate absolutely guaranteeing no breach",
          "Technical software installed on servers and networks, because the general appearance seems reassuring enough and needs no further verification",
        ],
        answer: 0,
        explanationAr:
          "ISMS منظومة قرارات ودورة تحسين؛ الضوابط جزء منها لا كلها.",
        explanationEn:
          "The ISMS is a decision system and improvement cycle; controls are part, not all.",
      },
      {
        questionAr: "ضابط في ملحق A لا ينطبق على نشاط متجرك. تصرف SoA الصحيح؟",
        questionEn:
          "An Annex A control does not fit your store's activity. Correct SoA action?",
        optionsAr: [
          "تنفيذه شكليًا حتى لا يغضب المدقق",
          "استبعاده أو جزئيته بسبب موثق مرتبط بنشاطك الفعلي",
          "حذفه من الوثيقة وكأنه غير موجود أصلًا",
          "نسخ سبب استبعاد شركة أخرى مختلفة النشاط، مع تأجيل أي إجراء آخر متعلق بالموضوع إلى أجل غير مسمى تمامًا",
        ],
        optionsEn: [
          "Implement it formally so the auditor is not angered",
          "Exclude or partially select it with a documented reason tied to your actual activity",
          "Delete it from the document as if it never existed",
          "Copy another different-activity company's exclusion reason, while postponing any other related action indefinitely and without a defined owner",
        ],
        answer: 1,
        explanationAr:
          "SoA قرارات مبررة؛ الاستبعاد الموثق بنشاط حقيقي مشروع ومهني.",
        explanationEn:
          "The SoA is justified decisions; documented exclusion by real activity is legitimate and professional.",
      },
      {
        questionAr: "ما دور ISO 27002 بجانب ISO 27001؟",
        questionEn: "What is ISO 27002's role beside ISO 27001?",
        optionsAr: [
          "معيار شهادة منفصل ينافس 27001 مباشرة",
          "قائمة أسعار جهات الاعتماد العالمية المعتمدة",
          "إرشاد يشرح ضوابط ملحق A وكيف تُنفذ عمليًا",
          "بديل قانوني عن تقييم مخاطر الشركة الخاص، مع الاعتماد على ذلك وحده دون أي مراجعة أو دليل إضافي يثبت صحته",
        ],
        optionsEn: [
          "A separate certification standard competing with 27001",
          "A price list of global certification bodies",
          "Guidance explaining Annex A controls and practical implementation",
          "A legal substitute for the company's own risk assessment, relying on that alone without any further review or additional supporting evidence",
        ],
        answer: 2,
        explanationAr:
          "27001 متطلبات منظومة وملحق مرجعي، و27002 شرح تنفيذ إرشادي.",
        explanationEn:
          "27001 holds system requirements and reference annex; 27002 is implementation guidance.",
      },
      {
        questionAr: "اكتشف تدقيق داخلي عدم مطابقة في ضابط مهم. التعامل الناضج؟",
        questionEn:
          "Internal audit finds a nonconformity in an important control. Mature handling?",
        optionsAr: [
          "إخفاؤها حتى لا تتأثر الشهادة أو السمعة",
          "معاقبة المدقق الداخلي على اكتشافها أصلًا",
          "إلغاء الضابط من SoA بأثر رجعي فورًا",
          "تسجيلها وتصحيحها وبحث سببها الجذري ومنع تكرارها",
        ],
        optionsEn: [
          "Hide it so certificate and reputation are unaffected",
          "Punish the internal auditor for finding it",
          "Remove the control from the SoA retroactively at once",
          "Record, correct, find root cause, prevent recurrence",
        ],
        answer: 3,
        explanationAr:
          "عدم المطابقة وقود تحسين المنظومة؛ إخفاؤها يقتل التحسين والثقة.",
        explanationEn:
          "Nonconformity fuels system improvement; hiding it kills improvement and trust.",
      },
    ],
  },
];
