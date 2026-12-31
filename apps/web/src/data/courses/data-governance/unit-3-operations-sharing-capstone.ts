import type { CourseLesson } from "@/data/course-types";

export const dataGovernanceUnit3Lessons: CourseLesson[] = [
  {
    slug: "retention-deletion-legal-hold",
    titleAr: "الاحتفاظ والحذف (Retention & Deletion) والحجز القانوني",
    titleEn: "Retention, Deletion, and Legal Hold",
    summaryAr:
      "البيانات لا تعيش للأبد. ابنِ جدول احتفاظ (Retention Schedule) لكل أصل في متجر نور، وحذفًا آليًا موثقًا يشمل النسخ الاحتياطية، وحجزًا قانونيًا (Legal Hold) يوقف الحذف عند نزاع، بتوازن بين حق الحذف والتزامات المحاسبة.",
    summaryEn:
      "Data does not live forever. Build a retention schedule per asset at Noor Store, documented automated deletion including backups, and legal hold pausing deletion during disputes, balancing erasure rights and accounting duties.",
    duration: "75 دقيقة",
    source: "https://www.nist.gov/privacy-framework",
    prerequisitesAr: [
      "التصنيف وحقوق الحذف والأسس المشروعة.",
      "جرد الأصول ومالكوها.",
    ],
    prerequisitesEn: [
      "Classification, erasure rights, and lawful bases.",
      "Asset inventory and owners.",
    ],
    objectivesAr: [
      "بناء جدول احتفاظ بمدة وأساس ومالك لكل أصل بيانات.",
      "تنفيذ حذف آلي موثق يشمل الأنظمة والنسخ الاحتياطية بجدولة.",
      "التمييز بين حذف وتجهيل وأرشفة وحجز قانوني (Legal Hold).",
      "معالجة تعارض حق حذف عميلة مع احتفاظ محاسبي قانوني.",
      "برمجة فحص احتفاظ Python يحدد ما حان حذفه أو تجهيله.",
    ],
    objectivesEn: [
      "Build a retention schedule with period, basis, and owner per data asset.",
      "Implement documented automated deletion covering systems and scheduled backups.",
      "Distinguish deletion, anonymization, archiving, and legal hold.",
      "Handle conflict between customer erasure and legal accounting retention.",
      "Program a Python retention check identifying what is due for deletion or anonymization.",
    ],
    explanationAr: [
      "الاحتفاظ (Retention) قرار كم تبقى البيانات ولماذا، والحذف (Deletion) تنفيذ نهاية حياتها فعلًا لا نية مؤجلة. جدول الاحتفاظ (Retention Schedule) وثيقة لكل أصل: المدة، الأساس (عقد، قانون، موافقة)، حدث بدء العد كآخر طلب أو إغلاق حساب، إجراء النهاية حذفًا أو تجهيلًا، والمالك المسؤول. بلا جدول، تعيش البيانات للأبد افتراضيًا لأن لا أحد يجرؤ على حذفها، فتتراكم كلفة تخزين وخطر تسريب ومسؤولية حقوق، وتصبح كل عملية بحث وحذف أثقل. بيانات قديمة بلا قيمة عبء صافٍ.",
      "في متجر نور أمثلة متوازنة: حساب عميلة نشط يبقى ما دامت العلاقة، وبعد إغلاق وسنتين بلا نشاط يُحذف أو يُجهَّل؛ فواتير محاسبية تبقى مدة يحددها قانون بلدك الحالي وتتحقق منه ثم تُجهَّل هويتها؛ رسائل دعم سنتين للجودة والنزاعات ثم حذف؛ سجلات تدقيق سنة للتحقيق ثم حذف؛ نسخ احتياطية دورة قصيرة كثلاثين يومًا تُطهَّر تلقائيًا. الأرشفة (Archiving) نقل لبيانات نادرة الاستخدام أرخص تخزينًا وأضيق وصولًا، ليست حيلة للاحتفاظ الأبدي باسم آخر؛ للأرشيف مدة نهاية أيضًا.",
      "الحجز القانوني (Legal Hold) استثناء منظم: عند نزاع أو تحقيق متوقع، تُجمَّد بيانات محددة ذات صلة ويُوقف حذفها المجدول حتى انتهاء الأمر، بتوثيق نطاق ومسؤول وتاريخ رفع. حذف بيانات تحت حجز قد يكون إتلاف أدلة خطيرًا، وتعميم الحجز على كل شيء للأبد إساءة. التوازن كله في التحديد: أصل محدد، مدة محددة، أساس موثق، تنفيذ آلي مسجل. حذف يدوي يعتمد ذاكرة موظف يفشل؛ جدولة آلية بسجل حذف (Deletion Log) تثبت ما حُذف ومتى وبأي قاعدة، دون حفظ المحتوى المحذوف نفسه في السجل.",
    ],
    explanationEn: [
      "Retention is deciding how long data stays and why; deletion is actually executing its end of life, not a postponed intention. A retention schedule documents per asset: period, basis (contract, law, consent), countdown-start event like last order or account closure, end action deletion or anonymization, and accountable owner. Without a schedule, data lives forever by default because nobody dares delete it, accumulating storage cost, leak risk, and rights liability, making every search and deletion heavier. Old valueless data is pure burden.",
      "Balanced Noor Store examples: an active customer account stays while the relationship lasts; after closure and two inactive years it is deleted or anonymized; accounting invoices stay a period set by your country's current law, which you verify, then identity is anonymized; support messages two years for quality and disputes then deletion; audit logs one year for investigation then deletion; backups on a short cycle like thirty days purged automatically. Archiving moves rarely used data to cheaper storage with narrower access; it is not a trick for eternal retention under another name — archives have an end date too.",
      "Legal hold is an organized exception: when dispute or investigation is anticipated, defined relevant data is frozen and its scheduled deletion paused until the matter ends, with documented scope, owner, and release date. Deleting data under hold may be serious evidence destruction; generalizing hold to everything forever is abuse. Balance lies in specificity: defined asset, defined period, documented basis, logged automated execution. Manual deletion relying on employee memory fails; automated scheduling with a deletion log proves what was deleted, when, under which rule, without storing the deleted content itself in the log.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: فحص احتفاظ يقرر مصير سجلات",
          en: "From zero: retention check deciding record fates",
        },
        paragraphs: {
          ar: [
            "سجلات خيالية بأعمار وأساس وحجز قانوني. دالة تقرر: إبقاء، حذف، تجهيل، أو تجميد بحجز. غيّر عمر فاتورة إلى ما بعد مدتها ولاحظ انتقالها للتجهيل: الجدول يتحول لقرار آلي قابل للتدقيق.",
            "لاحظ أن الحجز القانوني يتغلب على الحذف المجدول مؤقتًا وبنطاق محدد، وأن التجهيل حل وسط للمحاسبة لا حذف مبالغ لازمة.",
          ],
          en: [
            "Fictional records with ages, basis, and legal hold. A function decides keep, delete, anonymize, or freeze under hold. Age an invoice past its period and watch it move to anonymize: the schedule becomes an auditable automated decision.",
            "Notice legal hold temporarily overrides scheduled deletion within defined scope, and anonymization is the accounting compromise, not deleting needed amounts.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# فحص احتفاظ متجر نور: إبقاء أو حذف أو تجهيل أو حجز\nrecords = [\n    {'name': 'support_chat', 'age_years': 3, 'limit': 2, 'hold': False, 'action': 'DELETE'},\n    {'name': 'invoice', 'age_years': 8, 'limit': 7, 'hold': False, 'action': 'ANONYMIZE'},\n    {'name': 'disputed_order', 'age_years': 4, 'limit': 2, 'hold': True, 'action': 'DELETE'},\n    {'name': 'active_account', 'age_years': 1, 'limit': 2, 'hold': False, 'action': 'DELETE'},\n]\nfor r in records:\n    if r['hold']:\n        print(f\"{r['name']}: HOLD (legal freeze)\")\n    elif r['age_years'] > r['limit']:\n        print(f\"{r['name']}: {r['action']} (age {r['age_years']}y > limit {r['limit']}y)\")\n    else:\n        print(f\"{r['name']}: KEEP\")",
          explanation: {
            ar: "سطرًا سطرًا: (1-6) أربعة سجلات بحدود وإجراءات، واحد تحت حجز. (7-13) قرار مرتب: الحجز أولًا، ثم تجاوز الحد بإجراء الجدول، وإلا إبقاء. النتيجة: محادثة تُحذف، فاتورة تُجهَّل، طلب متنازع يُجمَّد، حساب نشط يبقى. أربعة مصائر صحيحة من جدول واحد.",
            en: "Line by line: (1-6) four records with limits and actions, one under hold. (7-13) ordered decision: hold first, then over-limit with schedule action, else keep. Result: chat deleted, invoice anonymized, disputed order frozen, active account kept. Four correct fates from one schedule.",
          },
          expectedOutput:
            "support_chat: DELETE (age 3y > limit 2y)\ninvoice: ANONYMIZE (age 8y > limit 7y)\ndisputed_order: HOLD (legal freeze)\nactive_account: KEEP",
        },
      },
      {
        title: {
          ar: "جدول احتفاظ عملي وحذف يشمل النسخ",
          en: "Practical retention schedule and deletion including backups",
        },
        paragraphs: {
          ar: [
            "الجدول التالي نموذج يكيَّف بقانون بلدك الحالي المتحقق منه ومشورة مختص، لا يُنسخ أعمى. لكل صف حدث بدء عدّ واضح، لأن «خمس سنوات» بلا بداية محددة مدة وهمية.",
            "الحذف الكامل يشمل: قاعدة الإنتاج، أدوات تسويق ودعم، ملفات تصدير، ونسخًا احتياطية بجدولة تطهير معلنة كدورة 30 يومًا، مع توثيق أن النسخ الاحتياطية لا تُستخدم لاستعادة محذوف عمدًا إلا لاسترداد كارثة وبإعادة حذف بعدها. سجل حذف يثبت التنفيذ دون حفظ المحتوى.",
          ],
          en: [
            "The table is a model adapted to your country's verified current law with specialist advice, not copied blindly. Each row has a clear countdown-start event, because 'five years' without a defined start is an imaginary period.",
            "Complete deletion covers production database, marketing and support tools, export files, and backups on an announced purge cycle like 30 days, documenting that backups are not used to restore deliberately deleted data except disaster recovery with re-deletion after. A deletion log proves execution without storing content.",
          ],
        },
        table: {
          title: {
            ar: "قرار: جدول احتفاظ متجر نور النموذجي",
            en: "Decision: Noor Store model retention schedule",
          },
          headers: {
            ar: ["الأصل", "المدة وبدايتها", "إجراء النهاية"],
            en: ["Asset", "Period and start", "End action"],
          },
          rows: [
            {
              cellsAr: [
                "حساب عميلة",
                "سنتان بعد إغلاق وبلا نشاط",
                "حذف هوية وتجهيل طلبات",
              ],
              cellsEn: [
                "Customer account",
                "Two years after closure, inactive",
                "Delete identity, anonymize orders",
              ],
            },
            {
              cellsAr: [
                "فواتير محاسبية",
                "مدة قانون بلدك الحالي المتحقق منها",
                "تجهيل هوية وإبقاء مبالغ",
              ],
              cellsEn: [
                "Accounting invoices",
                "Your verified current national-law period",
                "Anonymize identity, keep amounts",
              ],
            },
            {
              cellsAr: ["رسائل دعم", "سنتان من إغلاق التذكرة", "حذف"],
              cellsEn: [
                "Support messages",
                "Two years from ticket closure",
                "Delete",
              ],
            },
            {
              cellsAr: ["سجلات تدقيق", "سنة من الحدث", "حذف"],
              cellsEn: ["Audit logs", "One year from event", "Delete"],
            },
            {
              cellsAr: [
                "نسخ احتياطية",
                "دورة 30 يومًا متدحرجة",
                "تطهير آلي موثق",
              ],
              cellsEn: [
                "Backups",
                "Rolling 30-day cycle",
                "Documented automatic purge",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تعارضات الاحتفاظ وحلها بشفافية",
          en: "Retention conflicts and resolving them transparently",
        },
        paragraphs: {
          ar: [
            "عميلة تطلب حذفًا وفواتيرها تحت احتفاظ قانوني: نحذف ما يمكن، نجهّل ما يجب بقاؤه، ونشرح لها ما بقي ولماذا ومتى ينتهي. نزاع قضائي يجمد طلبًا محددًا لا قاعدة العملاء كلها. تحقيق أمني يحتاج سجلات أطول قليلًا بتوثيق استثناء مؤقت.",
            "كل استثناء له مالك وسبب وتاريخ انتهاء ومراجعة؛ استثناء بلا انتهاء قاعدة جديدة مقنعة. وراجع الجدول سنويًا وعند تغير قانون أو منتج، لأن احتفاظًا كان مبررًا قد يصبح عبئًا بلا أساس.",
          ],
          en: [
            "A customer requests erasure while her invoices are under legal retention: delete what we can, anonymize what must stay, explain to her what remained, why, and when it ends. A lawsuit freezes a specific order, not the whole customer database. A security investigation needs logs slightly longer via documented temporary exception.",
            "Every exception has owner, reason, end date, and review; an exception without end is a disguised new rule. Review the schedule yearly and on law or product change, because once-justified retention may become baseless burden.",
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: مدد الاحتفاظ قانونية محلية",
            en: "Note: retention periods are local law",
          },
          body: {
            ar: "مدد المحاسبة والضرائب والقطاعات تختلف ببلدك وتتغير؛ تحقق من القانون الحالي واستشر مختصًا قبل اعتماد جدولك، ولا تنسخ مدد هذا الدرس النموذجية كحكم ملزم.",
            en: "Accounting, tax, and sector periods differ by country and change; verify current law and consult a specialist before adopting your schedule, and do not copy this lesson's model periods as binding ruling.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الاحتفاظ بكل شيء للأبد احتياطًا",
          en: "Mistake: keeping everything forever just in case",
        },
        body: {
          ar: "كل سنة إضافية خطر وكلفة ومسؤولية بلا قيمة. جدول بمدد وأسس وحذف آلي هو الاحتياط الحقيقي.",
          en: "Every extra year is risk, cost, and liability without value. A schedule with periods, bases, and automated deletion is the real precaution.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حذف إنتاج ونسيان نسخ احتياطية وتصدير",
          en: "Mistake: deleting production, forgetting backups and exports",
        },
        body: {
          ar: "المحذوف العائد من نسخة أو ملف لم يُحذف. قائمة أنظمة الجرد هي قائمة الحذف.",
          en: "Deleted data returning from a backup or file was never deleted. The inventory system list is the deletion list.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حجز قانوني شامل أبدي",
          en: "Mistake: blanket eternal legal hold",
        },
        body: {
          ar: "حجز محدد بنطاق وسبب وانتهاء، وإلا صار ذريعة احتفاظ شامل. راجع وارفع عند انتهاء النزاع.",
          en: "Hold is specific in scope, reason, and end, else it becomes a blanket-retention excuse. Review and release when dispute ends.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: جدول احتفاظ لنشاطك",
          en: "Exercise: retention schedule for your activity",
        },
        prompt: {
          ar: "ابنِ جدول احتفاظ من 6 أصول: مدة وحدث بداية وأساس وإجراء نهاية ومالك. ضع علامة على مدة تحتاج تحققًا قانونيًا حاليًا ولا تخمنها.",
          en: "Build a retention schedule of 6 assets: period, start event, basis, end action, owner. Mark one period needing current legal verification; do not guess it.",
        },
        requirements: {
          ar: [
            "6 أصول ببدايات عدّ واضحة.",
            "علامة تحقق قانوني صريحة واحدة على الأقل.",
          ],
          en: [
            "6 assets with clear countdown starts.",
            "At least one explicit legal-verification mark.",
          ],
        },
        hint: {
          ar: "اسأل لكل أصل: ما آخر لحظة قد نحتاجه فيها فعلًا؟ بعدها عبء.",
          en: "Ask per asset: what is the last moment we might truly need it? After that, burden.",
        },
        solution: {
          language: "bash",
          code: "cat > retention.txt <<'EOF'\nasset          period/start              basis      end action   owner\naccount        2y after closure inactive contract   delete+anon  cx_director\ninvoices       VERIFY current law        legal      anonymize    finance\nsupport chats  2y after ticket close     legitimate delete       support_lead\naudit logs     1y after event            security   delete       platform\nbackups        30d rolling               recovery   auto-purge   platform\nmarketing list until withdrawal          consent    suppress     marketing\nEOF\ncat retention.txt",
          explanation: {
            ar: "جدول بعلامة تحقق صادقة خير من مدد واثقة مخمنة قد تخالف قانون بلدك.",
            en: "A schedule with an honest verification mark beats confidently guessed periods that may violate your country's law.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سجل حذف موثق",
          en: "Exercise: documented deletion log",
        },
        prompt: {
          ar: "صمم سجل حذف لتشغيل شهري: حقول تثبت ما حُذف ومتى وبأي قاعدة وكم صفًا ومن وافق، دون حفظ محتوى محذوف. املأ 3 صفوف مثال خيالية.",
          en: "Design a deletion log for a monthly run: fields proving what was deleted, when, under which rule, how many rows, who approved, without storing deleted content. Fill 3 fictional example rows.",
        },
        requirements: {
          ar: [
            "حقول إثبات كاملة بلا محتوى حساس.",
            "3 صفوف بقواعد جدول احتفاظ.",
          ],
          en: [
            "Complete proof fields with no sensitive content.",
            "3 rows tied to retention-schedule rules.",
          ],
        },
        hint: {
          ar: "السجل يجيب مدققًا بعد سنة: ماذا حُذف ولماذا وبأي صلاحية؟",
          en: "The log answers an auditor a year later: what was deleted, why, by what authority?",
        },
        solution: {
          language: "bash",
          code: "cat > deletion-log.txt <<'EOF'\ndate        asset         rule              rows  approved_by\n2027-02-01  support_chats retention 2y      1340  support_lead\n2027-02-01  audit_logs    retention 1y      88210 platform_lead\n2027-02-01  backups       30d purge         1 set platform_lead\nEOF\ncat deletion-log.txt",
          explanation: {
            ar: "سجل كهذا يحوّل الحذف من ادعاء إلى عملية قابلة للتدقيق والمساءلة.",
            en: "A log like this turns deletion from claim into auditable, accountable process.",
          },
        },
      },
    ],
    takeawaysAr: [
      "جدول احتفاظ: مدة وبداية عدّ وأساس وإجراء نهاية ومالك لكل أصل.",
      "حذف آلي موثق يشمل أنظمة وتصديرًا ونسخًا احتياطية بجدولة.",
      "حجز قانوني محدد النطاق والسبب والانتهاء يجمد الحذف مؤقتًا.",
      "تعارض حذف ومحاسبة يُحل بتجهيل وشرح شفاف.",
      "مدد قانونية محلية تُتحقق حاليًا، لا تُنسخ من درس.",
    ],
    takeawaysEn: [
      "Retention schedule: period, countdown start, basis, end action, owner per asset.",
      "Documented automated deletion covering systems, exports, scheduled backups.",
      "Legal hold specific in scope, reason, end freezes deletion temporarily.",
      "Erasure-accounting conflict resolved by anonymization and transparent explanation.",
      "Legal periods are local and currently verified, not copied from a lesson.",
    ],
    glossary: [
      {
        term: "الاحتفاظ (Retention)",
        definition: {
          ar: "قرار مدة بقاء البيانات وأساسه وحدث بدء عدّه وإجراء نهايته.",
          en: "Decision on how long data stays, its basis, countdown start, and end action.",
        },
      },
      {
        term: "جدول الاحتفاظ (Retention Schedule)",
        definition: {
          ar: "وثيقة مدد وأسس وإجراءات نهاية لكل أصل بيانات ومالكه.",
          en: "Document of periods, bases, and end actions per data asset and owner.",
        },
      },
      {
        term: "الحجز القانوني (Legal Hold)",
        definition: {
          ar: "تجميد حذف بيانات محددة ذات صلة بنزاع أو تحقيق حتى انتهائه.",
          en: "Freezing deletion of defined dispute- or investigation-relevant data until it ends.",
        },
      },
      {
        term: "الأرشفة (Archiving)",
        definition: {
          ar: "نقل بيانات نادرة الاستخدام لتخزين أرخص وأضيق وصولًا بمدة نهاية.",
          en: "Moving rarely used data to cheaper narrower-access storage with an end date.",
        },
      },
      {
        term: "سجل الحذف (Deletion Log)",
        definition: {
          ar: "إثبات ما حُذف ومتى وبأي قاعدة وكم صفًا دون حفظ المحتوى.",
          en: "Proof of what was deleted, when, under which rule, how many rows, without content.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# قرار احتفاظ سريع\nage, limit, hold = 3, 2, False\nprint('HOLD' if hold else 'DELETE' if age > limit else 'KEEP')",
    quiz: [
      {
        questionAr:
          "بيانات بلا جدول احتفاظ تعيش للأبد لأن لا أحد يحذفها. الخطر؟",
        questionEn:
          "Data without retention schedule lives forever because nobody deletes it. The risk?",
        optionsAr: [
          "لا خطر، التخزين رخيص، مهما كانت حساسية البيانات أو حجمها",
          "كلفة وتسريب ومسؤولية حقوق متراكمة بلا قيمة",
          "سرعة أعلى",
          "امتثال تلقائي",
        ],
        optionsEn: [
          "No risk, storage is cheap, whatever the data sensitivity or volume",
          "Accumulating cost, leak, and rights liability without value",
          "Higher speed",
          "Automatic compliance",
        ],
        answer: 1,
        explanationAr: "الاحتفاظ الافتراضي الأبدي عبء صافٍ يمنعه جدول وحذف آلي.",
        explanationEn:
          "Default eternal retention is pure burden prevented by schedule and automated deletion.",
      },
      {
        questionAr: "نزاع على طلب محدد والحذف المجدول غدًا. الإجراء؟",
        questionEn:
          "Dispute over a specific order; scheduled deletion tomorrow. Action?",
        optionsAr: [
          "حذف فوري، اعتمادًا على الانطباع العام وحده، دون توثيق أو مسؤول محدد",
          "حجز قانوني محدد النطاق يجمد هذا الطلب حتى انتهاء النزاع بتوثيق",
          "تجميد كل البيانات للأبد",
          "تجاهل النزاع",
        ],
        optionsEn: [
          "Delete immediately, relying on general impression alone, without documentation or a named owner",
          "Specific legal hold freezing this order until dispute ends, documented",
          "Freeze all data forever",
          "Ignore dispute",
        ],
        answer: 1,
        explanationAr: "الحجز محدد ومؤقت وموثق، لا شامل ولا مهمل.",
        explanationEn:
          "Hold is specific, temporary, documented — neither blanket nor ignored.",
      },
      {
        questionAr:
          "حُذفت عميلة من الإنتاج وعادت من نسخة احتياطية بعد استعادة. الخلل؟",
        questionEn:
          "Customer deleted from production, returned from backup after restore. The flaw?",
        optionsAr: [
          "النسخ الاحتياطية ممنوعة، دون توثيق أو مسؤول محدد، في كل الأنظمة والبلدان بالطريقة نفسها",
          "لا جدولة تطهير ولا إعادة حذف بعد استرداد؛ الحذف لم يشمل النسخ",
          "العميلة عادت بنفسها",
          "الحذف سريع",
        ],
        optionsEn: [
          "Backups are banned, without documentation or a named owner, in all systems and countries identically",
          "No purge schedule or re-deletion after recovery; deletion did not cover copies",
          "Customer returned herself",
          "Deletion is fast",
        ],
        answer: 1,
        explanationAr:
          "الحذف الكامل يشمل النسخ بجدولة معلنة وإعادة حذف بعد كارثة.",
        explanationEn:
          "Complete deletion covers backups with announced schedule and re-deletion after disaster.",
      },
      {
        questionAr: "مدة فواتير في جدولك نسختها من درس تعليمي. الحكم؟",
        questionEn:
          "Invoice period in your schedule copied from an educational lesson. Verdict?",
        optionsAr: [
          "امتثال مضمون",
          "خطر؛ مدد المحاسبة قانون محلي حالي يُتحقق منه بمختص",
          "أسرع طريق",
          "لا أهمية للمدد",
        ],
        optionsEn: [
          "Guaranteed compliance",
          "Risky; accounting periods are current local law verified with a specialist",
          "Fastest path",
          "Periods do not matter",
        ],
        answer: 1,
        explanationAr: "التعليم العام لا يغني عن تحقق قانون بلدك الحالي.",
        explanationEn:
          "General education does not replace verifying your country's current law.",
      },
    ],
  },
  {
    slug: "data-sharing-contracts-processors",
    titleAr: "المشاركة وعقود البيانات (Sharing & Data Contracts) والمعالجون",
    titleEn: "Sharing, Data Contracts, and Processors",
    summaryAr:
      "البيانات تتحرك بين فرق وشركاء: مشاركة (Sharing) منضبطة، معالجون (Processors) بعقود معالجة، وعقود بيانات (Data Contracts) تقنية تضمن الشكل والجودة والتغيير المعلن، حتى لا يكسر منتجٌ مستهلكيه بصمت في متجر نور وخارجه.",
    summaryEn:
      "Data moves between teams and partners: disciplined sharing, processors under processing contracts, and technical data contracts guaranteeing shape, quality, and announced change, so a producer never silently breaks consumers inside Noor Store or beyond.",
    duration: "85 دقيقة",
    source: "https://datacontract.com/",
    prerequisitesAr: [
      "النسب وتحليل الأثر والجودة وSLAs.",
      "الأسس المشروعة والموافقة والمشاركة التسويقية.",
    ],
    prerequisitesEn: [
      "Lineage, impact analysis, quality, and SLAs.",
      "Lawful bases, consent, and marketing sharing.",
    ],
    objectivesAr: [
      "التمييز بين متحكم (Controller) ومعالج (Processor) ومسؤوليات كل منهما.",
      "صياغة بنود عقد معالجة بيانات أساسية وفحص معالج قبل التعاقد.",
      "بناء عقد بيانات تقني (Data Contract) بشكل وجودة وملكية وتغيير معلن.",
      "إدارة مشاركة داخلية وخارجية بأقل بيانات وغرض موثق.",
      "كتابة عقد بيانات YAML واختبار مطابقة Python بمخرجات حرفية.",
    ],
    objectivesEn: [
      "Distinguish controller and processor and each one's responsibilities.",
      "Draft essential data-processing contract clauses and vet a processor before contracting.",
      "Build a technical data contract with shape, quality, ownership, announced change.",
      "Manage internal and external sharing with minimum data and documented purpose.",
      "Write a YAML data contract and Python conformance test with literal output.",
    ],
    explanationAr: [
      "متحكم البيانات (Data Controller) يقرر لماذا وكيف تُعالج البيانات الشخصية ويتحمل المسؤولية أمام الناس والقانون؛ متجر نور متحكم في بيانات عملائه. معالج البيانات (Data Processor) يعالج نيابة عنه بتعليماته: شركة شحن تستلم عنوانًا لتوصيل طلب، مزود بريد يرسل رسائل، منصة دفع تعالج بطاقة. المعالج لا يستخدم البيانات لغرضه الخاص، ويحميها بضوابط متفق عليها، ويساعد المتحكم في حقوق العملاء والاختراقات، ويحذفها أو يعيدها عند انتهاء العقد، ولا يوظف معالجين فرعيين خفية. اختيار معالج بلا فحص أمني وخصوصي وعقد معالجة (Data Processing Agreement - DPA) تسليم مفاتيح بلا سؤال.",
      "عقد البيانات التقني (Data Contract) اتفاق آخر بين منتج بيانات ومستهلكيها داخل الشركة وخارجها: ما الجدول أو الواجهة، الحقول وأنواعها ومعانيها، ضمانات جودة وحداثة، مالك ومسؤول، وسياسة تغيير معلن بمهلة وإصدارات. بلا عقد، يغيّر فريق عمودًا أو معناه فيتكسر تقرير مالية ونموذج توصية بصمت، ويبدأ لوم متبادل. بعقد واختبارات مطابقة آلية في خط النقل، يفشل التغيير الكاسر قبل النشر ويُعلن التغيير المشروع بمهلة. عقد البيانات هو SLA الجودة من درس سابق وقد صار قابلًا للتنفيذ الآلي.",
      "المشاركة المنضبطة تسأل قبل أي إرسال: ما الغرض والأساس؟ ما أقل حقول لازمة؟ هل تكفي بيانات مجمعة أو معماة؟ من المستلم وصلاحياته ومدة احتفاظه؟ كيف يُنقل مشفرًا ويُسجل؟ ومتى يُحذف عنده؟ مشاركة داخلية بين فرق ليست استثناء من الحوكمة؛ التسويق فريق داخلي لكنه لا يأخذ عناوين شحن بلا غرض. وكل مشاركة خارجية تُسجل في الجرد وسجل المعالجة، لأن حق حذف عميلة يمتد لمعالجيك، واختراق معالجك يصبح أزمتك أمام عملائك ولو كان خطؤه تقنيًا.",
    ],
    explanationEn: [
      "The data controller decides why and how personal data is processed and bears responsibility to people and law; Noor Store controls its customer data. A data processor processes on its behalf under its instructions: a carrier receiving an address to deliver an order, an email provider sending messages, a payment platform processing a card. The processor does not use data for its own purpose, protects it with agreed controls, assists the controller with customer rights and breaches, deletes or returns it at contract end, and does not secretly hire sub-processors. Choosing a processor without security and privacy vetting and a data processing agreement (DPA) is handing over keys without asking.",
      "A technical data contract is another agreement between a data producer and its consumers inside and outside the company: which table or interface, fields, types, meanings, quality and freshness guarantees, owner, and announced-change policy with notice and versions. Without a contract, a team changes a column or its meaning and finance reports and recommendation models break silently, blame begins. With a contract and automated conformance tests in the pipeline, breaking change fails before release and legitimate change is announced with notice. The data contract is the earlier quality SLA become machine-enforceable.",
      "Disciplined sharing asks before any send: what purpose and basis? What minimum fields? Do aggregated or pseudonymized data suffice? Who is the recipient, their permissions and retention? How is it transferred encrypted and logged? When is it deleted there? Internal sharing between teams is no governance exception; marketing is internal but does not take shipping addresses without purpose. Every external share is recorded in inventory and processing record, because a customer's erasure right extends to your processors, and your processor's breach becomes your crisis before your customers even if technically their fault.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: عقد بيانات واختبار مطابقة",
          en: "From zero: data contract and conformance test",
        },
        paragraphs: {
          ar: [
            "عقد مبسط لجدول طلبات: حقول مطلوبة وأنواع وحداثة. اختبار Python يفحص صفًا واردًا ضد العقد ويطبع مطابقة أو كسرًا محددًا. غيّر amount إلى نص ولاحظ الفشل الواضح قبل وصوله لتقرير: هذا هو العقد يعمل.",
            "في الإنتاج تعمل الاختبارات في خط النقل وترفض نشر كسر، وتُوثق إصدارات العقد وتغييراته بمهلة إعلان للمستهلكين.",
          ],
          en: [
            "A miniature contract for the orders table: required fields, types, freshness. A Python test checks an incoming row against the contract and prints conformance or a specific break. Change amount to text and watch clear failure before reaching a report: that is the contract working.",
            "In production tests run in the pipeline and reject breaking releases; contract versions and changes are documented with consumer notice periods.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# اختبار مطابقة عقد بيانات لصف طلبات وارد\ncontract = {'order_id': int, 'amount': (int, float), 'city': str}\nrow = {'order_id': 1042, 'amount': 450.0, 'city': 'Cairo'}\nerrors = []\nfor field, types in contract.items():\n    if field not in row:\n        errors.append(f'missing {field}')\n    elif not isinstance(row[field], types):\n        errors.append(f'wrong type {field}')\nprint('CONTRACT OK' if not errors else f'CONTRACT BREAK: {errors}')",
          explanation: {
            ar: "سطرًا سطرًا: (1) عقد بحقول وأنواع. (2) صف وارد سليم. (3-8) فحص وجود ونوع كل حقل وجمع أخطاء محددة. (9) طباعة مطابقة أو كسر. النتيجة مطابقة؛ لو تغيّر نوع amount لرفض العقد الصف قبل إفساد تقرير مالية.",
            en: "Line by line: (1) contract with fields and types. (2) valid incoming row. (3-8) check presence and type per field, collect specific errors. (9) print conformance or break. Result conforms; if amount type changed, the contract would reject the row before corrupting a finance report.",
          },
          expectedOutput: "CONTRACT OK",
        },
      },
      {
        title: {
          ar: "عقد بيانات YAML وعقد معالجة DPA",
          en: "YAML data contract and processing agreement DPA",
        },
        paragraphs: {
          ar: [
            "عقد البيانات وثيقة مقروءة بشرًا وآلة: مالك، حقول، جودة، حداثة، تغيير. المثال أسفل لجدول mart_sales. أما DPA مع معالج خارجي فبنوده الجوهرية: غرض ونطاق، تعليمات متحكم فقط، سرية وأمن، مساعدة حقوق واختراق بمهل، معالجون فرعيون معلنون، حذف أو إعادة عند الانتهاء، وتدقيق أو شهادات أمنية.",
            "افحص المعالج قبل العقد: شهادات أمنية كـISO 27001 أو SOC 2 إن وجدت، مكان تخزين ونقل عبر حدود، تاريخ اختراقات وإفصاح، وضوابط وصول وتشفير. أرخص معالج بلا أمن قد يكون أغلى اختراق.",
          ],
          en: [
            "A data contract is human- and machine-readable: owner, fields, quality, freshness, change. Example below for mart_sales. A DPA with an external processor has essential clauses: purpose and scope, controller instructions only, confidentiality and security, rights and breach assistance on deadlines, declared sub-processors, deletion or return at end, audit or security certifications.",
            "Vet the processor before contract: security certifications like ISO 27001 or SOC 2 if present, storage location and cross-border transfer, breach history and disclosure, access and encryption controls. The cheapest insecure processor may be the most expensive breach.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# عقد بيانات: جدول مبيعات متجر نور\ncontract: mart_sales\nversion: 2.1\nowner: data_analyst\nfields:\n  - name: order_id\n    type: integer\n    required: true\n  - name: amount\n    type: number\n    required: true\n    quality: amount >= 0\nfreshness: updated daily before 07:00 Cairo\nchange_policy: announce breaking changes 30 days ahead",
          explanation: {
            ar: "اقرأه: جدول بإصدار ومالك وحقلين مطلوبين وقاعدة جودة وحداثة يومية وسياسة إعلان تغيير كاسر قبل 30 يومًا. مستهلك يبني على هذا بثقة، ومنتج يغيّر بمسؤولية.",
            en: "Read it: table with version, owner, two required fields, quality rule, daily freshness, and 30-day breaking-change announcement policy. Consumers build on this confidently; producers change responsibly.",
          },
        },
      },
      {
        title: {
          ar: "مشاركة بأقل بيانات وغرض موثق",
          en: "Sharing with minimum data and documented purpose",
        },
        paragraphs: {
          ar: [
            "شركة شحن تحتاج اسمًا وعنوانًا وهاتفًا لطلب محدد، لا تاريخ شراء العميلة كاملًا. مزود تحليلات قد يكفيه بيانات معماة مجمعة. كل حقل زائد في مشاركة خطر زائد عند المستلم بلا فائدة عندك. اسأل دائمًا عن بديل أقل: مجمع، معمى، عينة، أو وصول مقيد بدل ملف كامل.",
            "سجّل كل مشاركة خارجية في الجرد: مستلم وغرض وأساس وحقول ومدة حذف عنده وتاريخ مراجعة. عند طلب حذف عميلة أو انتهاء عقد، هذا السجل قائمة تنفيذك؛ بدونه وعودك للعميلة ناقصة مهما حسنت نيتك.",
          ],
          en: [
            "A carrier needs name, address, and phone for a specific order, not the customer's full purchase history. An analytics provider may suffice with aggregated pseudonymized data. Every excess field in a share is excess risk at the recipient with no benefit to you. Always ask for a lesser alternative: aggregated, pseudonymized, sample, or restricted access instead of a full file.",
            "Record every external share in the inventory: recipient, purpose, basis, fields, their deletion period, review date. At customer erasure or contract end, this record is your execution list; without it your promises to the customer are incomplete however good your intent.",
          ],
        },
        table: {
          title: {
            ar: "قرار: قبل أي مشاركة بيانات",
            en: "Decision: before any data sharing",
          },
          headers: {
            ar: ["السؤال", "إجابة مقبولة", "علامة خطر"],
            en: ["Question", "Acceptable answer", "Red flag"],
          },
          rows: [
            {
              cellsAr: [
                "ما الغرض والأساس؟",
                "غرض محدد وأساس موثق",
                "قد نحتاجها لاحقًا",
              ],
              cellsEn: [
                "Purpose and basis?",
                "Defined purpose, documented basis",
                "We might need it later",
              ],
            },
            {
              cellsAr: [
                "ما أقل حقول؟",
                "حقول لازمة أو مجمع/معمى",
                "الجدول كاملًا أسهل",
              ],
              cellsEn: [
                "Minimum fields?",
                "Necessary fields or aggregated/pseudonymized",
                "Full table is easier",
              ],
            },
            {
              cellsAr: [
                "من المستلم وضوابطه؟",
                "معالج مفحوص بعقد DPA",
                "رابط ملف عام بلا صلاحيات",
              ],
              cellsEn: [
                "Recipient and controls?",
                "Vetted processor with DPA",
                "Public file link, no permissions",
              ],
            },
            {
              cellsAr: [
                "متى تُحذف عنده؟",
                "مدة وحذف موثق عند الانتهاء",
                "يحتفظ بها للأبد",
              ],
              cellsEn: [
                "When deleted there?",
                "Period and documented deletion at end",
                "Keeps it forever",
              ],
            },
            {
              cellsAr: [
                "كيف يُعلن التغيير؟",
                "عقد بيانات وإعلان مسبق",
                "تغيير صامت يكسر المستهلكين",
              ],
              cellsEn: [
                "How is change announced?",
                "Data contract and advance notice",
                "Silent change breaking consumers",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مشاركة بلا سجل وعد ناقص",
            en: "Warning: sharing without a record is an incomplete promise",
          },
          body: {
            ar: "كل مشاركة خارجية تُسجل بمستلم وغرض وحقول ومدة حذف؛ عند طلب حذف عميلة هذا السجل قائمة تنفيذك.",
            en: "Every external share is recorded with recipient, purpose, fields, and deletion period; at customer erasure this record is your execution list.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: معالج بلا عقد DPA ولا فحص",
          en: "Mistake: processor with no DPA and no vetting",
        },
        body: {
          ar: "بيانات عملائك عند شركة لا تعرف ضوابطها ولا التزاماتها. افحص وتعاقد قبل أول إرسال.",
          en: "Your customer data at a company whose controls and duties you do not know. Vet and contract before first send.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مشاركة الجدول كاملًا لأنه أسهل",
          en: "Mistake: sharing the full table because it is easier",
        },
        body: {
          ar: "حقول زائدة خطر زائد عند المستلم. أقل بيانات للغرض قاعدة لا استثناء.",
          en: "Excess fields are excess risk at the recipient. Minimum data for purpose is a rule, not exception.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تغيير كاسر صامت",
          en: "Mistake: silent breaking change",
        },
        body: {
          ar: "عمود أعيدت تسميته بلا إعلان يكسر تقارير ونماذج ويثق. عقد واختبار وإعلان مسبق.",
          en: "A column renamed without notice breaks reports, models, and trust. Contract, test, advance announcement.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فحص معالج قبل التعاقد",
          en: "Exercise: vet a processor before contracting",
        },
        prompt: {
          ar: "صمم قائمة فحص من 8 أسئلة لمزود بريد تسويقي: أمن وتشفير ومكان تخزين ومعالجون فرعيون واختراقات سابقة وحذف عند انتهاء ومساعدة حقوق ومهلة إبلاغ اختراق. ضع عتبة رفض واحدة صريحة.",
          en: "Design an 8-question checklist for a marketing email provider: security, encryption, storage location, sub-processors, past breaches, deletion at end, rights assistance, breach-notification deadline. Set one explicit rejection threshold.",
        },
        requirements: {
          ar: ["8 أسئلة محددة قابلة للإجابة بوثائق.", "عتبة رفض صريحة واحدة."],
          en: [
            "8 specific questions answerable with documents.",
            "One explicit rejection threshold.",
          ],
        },
        hint: {
          ar: "اسأل ما يثبت بالوثيقة أو الشهادة، لا ما يُوعد بالكلام.",
          en: "Ask what is proven by document or certification, not promised in words.",
        },
        solution: {
          language: "bash",
          code: "cat > processor-vetting.txt <<'EOF'\n1 encryption in transit/at rest? evidence?\n2 storage countries + cross-border transfer basis?\n3 sub-processors list + change notice?\n4 breach history + notification deadline to us?\n5 access controls + MFA + audit logs?\n6 deletion/return at contract end, documented?\n7 rights assistance (erasure/export) timelines?\n8 security certification ISO27001/SOC2 or equivalent?\nREJECT if: no DPA or no breach-notification commitment\nEOF\ncat processor-vetting.txt",
          explanation: {
            ar: "قائمة فحص بعتبة رفض تحميك من أرخص عرض وأغلى اختراق.",
            en: "A vetting checklist with rejection threshold protects you from the cheapest offer and costliest breach.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عقد بيانات لجدول عملاء",
          en: "Exercise: data contract for customers table",
        },
        prompt: {
          ar: "اكتب عقد YAML لجدول customers: مالك وإصدار و4 حقول بأنواع ومتطلبات وقاعدة جودة وحداثة وسياسة تغيير. ثم اكتب اختبار مطابقة Python لصف ناقص حقل واطبع الكسر.",
          en: "Write a YAML contract for customers table: owner, version, 4 fields with types and requirements, quality rule, freshness, change policy. Then write a Python conformance test for a row missing a field and print the break.",
        },
        requirements: {
          ar: ["عقد كامل الحقول والسياسات.", "اختبار يكشف نقصًا محددًا بمخرجات."],
          en: [
            "Complete contract fields and policies.",
            "Test revealing a specific missing field with output.",
          ],
        },
        hint: {
          ar: "اجعل الحقول الحساسة موسومة في العقد بدرجة تصنيفها.",
          en: "Mark sensitive fields in the contract with their classification level.",
        },
        solution: {
          language: "python",
          code: "contract = {'customer_id': str, 'email': str, 'city': str, 'consent_marketing': bool}\nrow = {'customer_id': 'C1', 'email': 'sara@example.com', 'city': 'Cairo'}\nmissing = [f for f in contract if f not in row]\nprint(f'CONTRACT BREAK missing={missing}' if missing else 'CONTRACT OK')",
          explanation: {
            ar: "نقص حقل موافقة التسويق كسر واضح يمنع إرسالًا تسويقيًا بلا أساس موثق.",
            en: "Missing marketing-consent field is a clear break preventing marketing sends without documented basis.",
          },
        },
      },
    ],
    takeawaysAr: [
      "متحكم يقرر ويُسأل، معالج ينفذ بتعليمات وعقد DPA وفحص مسبق.",
      "عقد بيانات تقني: شكل وجودة وحداثة ومالك وتغيير معلن مختبر آليًا.",
      "مشاركة بأقل حقول وغرض وأساس ومدة حذف عند المستلم.",
      "مشاركة داخلية خاضعة للحوكمة كالخارجية.",
      "سجل مشاركات خارجية شرط تنفيذ حذف وانتهاء عقود.",
    ],
    takeawaysEn: [
      "Controller decides and answers; processor executes under instructions, DPA, prior vetting.",
      "Technical data contract: shape, quality, freshness, owner, announced change, machine-tested.",
      "Share minimum fields with purpose, basis, recipient deletion period.",
      "Internal sharing is governed like external.",
      "External-share record is required to execute erasure and contract ends.",
    ],
    glossary: [
      {
        term: "متحكم البيانات (Data Controller)",
        definition: {
          ar: "من يقرر غرض معالجة البيانات الشخصية ووسيلتها ويتحمل المسؤولية.",
          en: "Who decides purpose and means of personal-data processing and bears responsibility.",
        },
      },
      {
        term: "معالج البيانات (Data Processor)",
        definition: {
          ar: "من يعالج نيابة عن المتحكم بتعليماته وعقد معالجة.",
          en: "Who processes on the controller's behalf under instructions and processing contract.",
        },
      },
      {
        term: "عقد معالجة البيانات (DPA)",
        definition: {
          ar: "اتفاق يلزم المعالج بغرض وأمن ومساعدة حقوق وحذف عند الانتهاء.",
          en: "Agreement binding processor to purpose, security, rights assistance, deletion at end.",
        },
      },
      {
        term: "عقد البيانات (Data Contract)",
        definition: {
          ar: "اتفاق تقني على شكل بيانات وجودتها وحداثتها ومالكها وتغييرها المعلن.",
          en: "Technical agreement on data shape, quality, freshness, owner, announced change.",
        },
      },
      {
        term: "اختبار مطابقة (Conformance Test)",
        definition: {
          ar: "فحص آلي يرفض بيانات تخالف عقدها قبل وصولها للمستهلكين.",
          en: "Automated check rejecting data violating its contract before reaching consumers.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# مطابقة عقد سريعة\nrequired = {'order_id', 'amount'}\nrow = {'order_id': 1, 'amount': 450}\nprint('OK' if required <= row.keys() else 'BREAK')",
    quiz: [
      {
        questionAr:
          "شركة شحن تستلم عنوانًا لتوصيل طلب بتعليمات متجر نور. دورها؟",
        questionEn:
          "Carrier receives address to deliver order under Noor Store instructions. Its role?",
        optionsAr: [
          "متحكم مستقل يبيع العناوين، ولو تعارض ذلك مع غرض الجمع الأصلي",
          "معالج بيانات (Processor) بعقد DPA وغرض محدد",
          "مالك بيانات",
          "لا دور قانوني",
        ],
        optionsEn: [
          "Independent controller selling addresses, even if it conflicts with the original collection purpose",
          "Data processor under DPA with defined purpose",
          "Data owner",
          "No legal role",
        ],
        answer: 1,
        explanationAr: "المعالج ينفذ لغرض المتحكم ولا يستخدم البيانات لغرضه.",
        explanationEn:
          "Processor executes for controller's purpose and does not use data for its own.",
      },
      {
        questionAr: "فريق غيّر معنى عمود amount بصمت فتكسر تقرير مالية. الغائب؟",
        questionEn:
          "Team silently changed amount meaning; finance report broke. What was missing?",
        optionsAr: [
          "اجتماعات أكثر، دون قياس أثره على العملاء أو الفرق، لأن الأداة وحدها تضمن النتيجة دائمًا",
          "عقد بيانات باختبار مطابقة وإعلان تغيير مسبق",
          "بيانات أكثر",
          "خادم أسرع",
        ],
        optionsEn: [
          "More meetings, without measuring impact on customers or teams, because the tool alone always guarantees the outcome",
          "Data contract with conformance test and advance change announcement",
          "More data",
          "Faster server",
        ],
        answer: 1,
        explanationAr: "العقد يجعل التغيير الكاسر مرئيًا قبل النشر لا بعده.",
        explanationEn:
          "Contract makes breaking change visible before release, not after.",
      },
      {
        questionAr:
          "مزود تحليلات يطلب جدول عملاء كاملًا بأسماء وعناوين لتحليل مبيعات مجمعة. الرد؟",
        questionEn:
          "Analytics provider requests full customer table with names/addresses for aggregated sales analysis. Reply?",
        optionsAr: [
          "إرسال كامل أسهل، لأن الأداة وحدها تضمن النتيجة دائمًا، دون أي استثناء أو مراجعة لاحقة",
          "أقل بيانات: مجمع أو معمى بلا أسماء وعناوين، بعقد وغرض موثق",
          "إرسال بلا عقد",
          "رفض أي تحليل",
        ],
        optionsEn: [
          "Send full, easier, because the tool alone always guarantees the outcome, with no exception or later review",
          "Minimum data: aggregated or pseudonymized without names/addresses, with contract and documented purpose",
          "Send without contract",
          "Refuse all analysis",
        ],
        answer: 1,
        explanationAr: "الغرض المجمع لا يحتاج هوية، فلا تُشارك.",
        explanationEn:
          "Aggregated purpose needs no identity, so do not share it.",
      },
      {
        questionAr: "انتهى عقد معالج بريد. التزام الحذف؟",
        questionEn: "Email processor contract ended. Deletion duty?",
        optionsAr: [
          "يحتفظ بالبيانات للأبد",
          "حذف أو إعادة موثقة حسب DPA، مع تأكيد تنفيذ",
          "بيعها لمعالج آخر",
          "نسيانها",
        ],
        optionsEn: [
          "Keeps data forever",
          "Documented deletion or return per DPA, with execution confirmation",
          "Sell to another processor",
          "Forget it",
        ],
        answer: 1,
        explanationAr: "نهاية العقد نهاية احتفاظ المعالج، موثقة لا مفترضة.",
        explanationEn:
          "Contract end is processor retention end, documented not assumed.",
      },
    ],
  },
  {
    slug: "ai-data-governance-ethics",
    titleAr: "حوكمة بيانات الذكاء الاصطناعي (AI Data Governance) والأخلاقيات",
    titleEn: "AI Data Governance and Ethics",
    summaryAr:
      "نماذج ذكاء اصطناعي (AI) تتعلم من بياناتك فترث عيوبها وانحيازها. ابنِ حوكمة بيانات AI لمتجر نور: بيانات تدريب موثقة المصدر والموافقة، انحياز (Bias) وعدالة، شفافية وإشراف بشري، وحوكمة نماذج من التجربة إلى الإنتاج والمراقبة.",
    summaryEn:
      "AI models learn from your data and inherit its flaws and bias. Build AI data governance for Noor Store: training data with documented source and consent, bias and fairness, transparency and human oversight, and model governance from experiment to production and monitoring.",
    duration: "85 دقيقة",
    source: "https://www.nist.gov/itl/ai-risk-management-framework",
    prerequisitesAr: [
      "الموافقة وتحديد الغرض والتصنيف والجودة.",
      "معرفة عامة بتوصيات وتنبؤات آلية.",
    ],
    prerequisitesEn: [
      "Consent, purpose limitation, classification, quality.",
      "General familiarity with automated recommendations and predictions.",
    ],
    objectivesAr: [
      "توثيق بيانات تدريب: مصدر وأساس وحقوق وتصنيف وجودة وانحياز محتمل.",
      "كشف انحياز (Bias) في بيانات ونموذج وقياس عدالة بين مجموعات.",
      "تطبيق شفافية وإشراف بشري (Human Oversight) على قرارات مؤثرة.",
      "حوكمة دورة نموذج: تجربة واعتماد ونشر ومراقبة انحراف (Drift) وإيقاف.",
      "تقييم استخدام رسائل دعم متجر نور لتدريب نموذج بقرار معلل.",
    ],
    objectivesEn: [
      "Document training data: source, basis, rights, classification, quality, potential bias.",
      "Detect bias in data and model and measure fairness across groups.",
      "Apply transparency and human oversight to impactful decisions.",
      "Govern model lifecycle: experiment, approval, deployment, drift monitoring, retirement.",
      "Assess using Noor Store support chats to train a model with a reasoned decision.",
    ],
    explanationAr: [
      "نموذج ذكاء اصطناعي (Artificial Intelligence - AI) مرآة بيانات تدريبه: إن كانت بيانات متجر نور التاريخية تعكس تمييزًا في عروض أو أخطاء تصنيف أو غياب فئة عملاء، سيتعلم النموذج تكرارها بسرعة وحجم. حوكمة بيانات AI تبدأ قبل النموذج: ما مصدر بيانات التدريب؟ بأي أساس مشروع وموافقة؟ هل تسمح حقوق أصحابها بهذا الغرض الجديد؟ ما حساسيتها؟ كيف نُظفت ووُسمت ومن راجع الوسم؟ بطاقة بيانات (Datasheet) توثق هذا لكل مجموعة تدريب، كما توثق بطاقة نموذج (Model Card) غرض النموذج وحدوده وأداءه بين المجموعات. بلا توثيق، نموذج دقيق ظاهريًا صندوق أسود مسؤوليته ضائعة.",
      "الانحياز (Bias) انحراف منهجي يظلم مجموعة: نموذج توصية يعرض منتجات أرخص لعملاء منطقة، أو كشف احتيال يرفض طلبات مدينة بمعدل أعلى بلا مبرر خطر حقيقي. قياس العدالة (Fairness) يقارن معدلات قرار وخطأ بين مجموعات ذات صلة، ويفحص متغيرات وكيلة (Proxy Variables) كالرمز البريدي الذي يخفي صفة محمية. إصلاح الانحياز قد يكون بيانات متوازنة، أو إزالة متغير وكيل، أو عتبات مدروسة، أو إشرافًا بشريًا على قرارات مؤثرة، وكل إصلاح يُقاس لا يُدّعى. ودقة إجمالية عالية تخفي ظلمًا مركزًا في مجموعة صغيرة إن لم تُفكك النتائج.",
      "حوكمة النموذج دورة حياة كاملة: تجربة ببيانات معتمدة، تقييم دقة وعدالة وأمن وخصوصية، اعتماد مالك مسؤول قبل إنتاج، نشر تدريجي بمراقبة أداء وانحراف بيانات (Data Drift) حين يتغير سلوك العملاء عن بيانات التدريب، وإيقاف أو إعادة تدريب عند تدهور. قرارات مؤثرة على الناس كائتمان أو توظيف أو أسعار شخصية تحتاج شفافية: أن يعرف الإنسان أن قرارًا آليًا اتُخذ، وأسبابه الرئيسة، وطريق اعتراض ومراجعة بشرية. إطار NIST لإدارة مخاطر AI ينظم هذا: حوكمة وتخطيط وقياس وإدارة. القاعدة: لا نموذج بلا مالك وبيانات موثقة وحدود معلنة وزر إيقاف.",
    ],
    explanationEn: [
      "An AI model mirrors its training data: if Noor Store's historical data reflects discriminatory offers, labeling errors, or a missing customer segment, the model learns to repeat them at speed and scale. AI data governance starts before the model: what is the training-data source? On what lawful basis and consent? Do owners' rights permit this new purpose? How sensitive is it? How was it cleaned and labeled, and who reviewed labeling? A datasheet documents this per training set, as a model card documents purpose, limits, and performance across groups. Without documentation, an apparently accurate model is a black box with lost accountability.",
      "Bias is systematic skew wronging a group: a recommendation model showing cheaper products to one region's customers, or fraud detection rejecting one city's orders at higher rate without real risk justification. Fairness measurement compares decision and error rates across relevant groups and examines proxy variables like postcode hiding a protected attribute. Bias repair may be balanced data, removing a proxy variable, considered thresholds, or human oversight of impactful decisions; every repair is measured, not claimed. High overall accuracy hides concentrated injustice in a small group if results are not disaggregated.",
      "Model governance is a full lifecycle: experiment on approved data, evaluate accuracy, fairness, security, privacy, accountable-owner approval before production, gradual deployment monitoring performance and data drift as customer behavior changes from training data, retirement or retraining on degradation. Decisions impacting people — credit, hiring, personalized pricing — need transparency: the person knows an automated decision was made, its main reasons, and a path to objection and human review. The NIST AI Risk Management Framework organizes this: govern, map, measure, manage. Rule: no model without owner, documented data, declared limits, and an off switch.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: قياس انحياز قرارات بين مدينتين",
          en: "From zero: measuring decision bias between two cities",
        },
        paragraphs: {
          ar: [
            "نموذج كشف احتيال خيالي يرفض طلبات مدينتين بمعدلين. نحسب معدل الرفض لكل مدينة والفرق، وننبّه عند تجاوز عتبة عدالة. غيّر رفض المدينة الثانية ليقارب الأولى ولاحظ اختفاء التنبيه: العدالة قياس مستمر لا شهادة مرة.",
            "فرق معدل وحده لا يثبت ظلمًا؛ قد تختلف مخاطر حقيقية. لكنه إشارة تحقيق إلزامية: هل الفرق مبرر بمتغيرات خطر مشروعة أم وكيل لصفة محمية؟",
          ],
          en: [
            "A fictional fraud model rejects two cities' orders at two rates. We compute rejection rate per city and the gap, alerting beyond a fairness threshold. Change the second city's rejections to near the first and watch the alert vanish: fairness is continuous measurement, not a one-time certificate.",
            "A rate gap alone does not prove injustice; real risks may differ. But it is a mandatory investigation signal: is the gap justified by legitimate risk variables or a proxy for a protected attribute?",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# قياس فرق رفض بين مدينتين في نموذج احتيال خيالي\ndata = {'Cairo': (1000, 40), 'SmallCity': (200, 30)}  # (طلبات، مرفوض)\nrates = {city: rejected / total for city, (total, rejected) in data.items()}\nfor city, rate in rates.items():\n    print(f'{city}: reject_rate={rate:.0%}')\ngap = abs(rates['Cairo'] - rates['SmallCity'])\nprint(f'gap={gap:.0%} threshold=5%')\nprint('INVESTIGATE bias' if gap > 0.05 else 'within threshold')",
          explanation: {
            ar: "سطرًا سطرًا: (1) طلبات ومرفوض مدينتين خياليتين. (2) معدل رفض كل مدينة: القاهرة 4% والمدينة الصغيرة 15%. (3-4) طباعة المعدلين. (5-7) فرق 11% فوق عتبة 5% فينطلق تحقيق انحياز. دقة إجمالية قد تبدو جيدة، لكن التفكيك كشف ظلمًا محتملًا مركزًا.",
            en: "Line by line: (1) orders and rejections for two fictional cities. (2) rejection rate per city: Cairo 4%, SmallCity 15%. (3-4) print both rates. (5-7) gap 11% above 5% threshold triggers bias investigation. Overall accuracy might look fine, but disaggregation revealed concentrated potential injustice.",
          },
          expectedOutput:
            "Cairo: reject_rate=4%\nSmallCity: reject_rate=15%\ngap=11% threshold=5%\nINVESTIGATE bias",
        },
      },
      {
        title: {
          ar: "بيانات تدريب موثقة وغرض مشروع",
          en: "Documented training data and lawful purpose",
        },
        paragraphs: {
          ar: [
            "رسائل دعم متجر نور كنز لغوي لكنها مليئة أسماء وهواتف وشكاوى حساسة، وجُمعت لحل مشكلات لا لتدريب نموذج. استخدامها تدريبًا غرض جديد يحتاج أساسًا وتقييم توافق وتقليلًا: إزالة معرفات، تعمية، عينات مراجعة، وربما موافقة أو أساس موثق آخر بمشورة مختص، وحق اعتراض فعّال.",
            "بطاقة بيانات لكل مجموعة تدريب: مصدر وتاريخ جمع وأساس وحقول وحساسية وتنظيف ووسم ومراجع وانحيازات معروفة وحدود استخدام. وبطاقة نموذج: غرض وأداء مفكك بين مجموعات وحدود وفشل معروف ومالك وزر إيقاف. وثيقتان قصيرتان تمنعان مسؤولية ضائعة.",
          ],
          en: [
            "Noor Store support chats are a linguistic treasure but full of names, phones, and sensitive complaints, collected to solve problems, not train a model. Training use is a new purpose needing basis, compatibility assessment, and minimization: remove identifiers, pseudonymize, review samples, possibly consent or another documented basis with specialist advice, and effective objection right.",
            "A datasheet per training set: source, collection date, basis, fields, sensitivity, cleaning, labeling, reviewer, known biases, usage limits. A model card: purpose, disaggregated performance across groups, limits, known failures, owner, off switch. Two short documents prevent lost accountability.",
          ],
        },
        table: {
          title: {
            ar: "قرار: قبل تدريب نموذج على بيانات موجودة",
            en: "Decision: before training a model on existing data",
          },
          headers: {
            ar: ["السؤال", "دليل مطلوب", "علامة توقف"],
            en: ["Question", "Required evidence", "Stop sign"],
          },
          rows: [
            {
              cellsAr: [
                "بأي أساس وغرض؟",
                "أساس موثق وتقييم توافق غرض",
                "جُمعت لغرض آخر بلا تقييم",
              ],
              cellsEn: [
                "On what basis and purpose?",
                "Documented basis, purpose-compatibility assessment",
                "Collected for another purpose, unassessed",
              ],
            },
            {
              cellsAr: [
                "ما الحساسية والمعرفات؟",
                "تصنيف وإزالة/تعمية معرفات",
                "أسماء وهواتف خام في تدريب",
              ],
              cellsEn: [
                "Sensitivity and identifiers?",
                "Classification, identifier removal/pseudonymization",
                "Raw names and phones in training",
              ],
            },
            {
              cellsAr: [
                "أين الانحياز المحتمل؟",
                "أداء مفكك بين مجموعات وعتبات",
                "دقة إجمالية فقط",
              ],
              cellsEn: [
                "Where is potential bias?",
                "Disaggregated group performance and thresholds",
                "Overall accuracy only",
              ],
            },
            {
              cellsAr: [
                "من المالك وزر الإيقاف؟",
                "مالك مسؤول وخطة إيقاف ومراقبة انحراف",
                "نموذج بلا مالك في إنتاج",
              ],
              cellsEn: [
                "Owner and off switch?",
                "Accountable owner, retirement plan, drift monitoring",
                "Ownerless model in production",
              ],
            },
            {
              cellsAr: [
                "كيف يعترض الإنسان؟",
                "شفافية قرار ومراجعة بشرية",
                "قرار مؤثر صامت بلا اعتراض",
              ],
              cellsEn: [
                "How does a person object?",
                "Decision transparency and human review",
                "Silent impactful decision, no objection",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مراقبة انحراف وإشراف بشري",
          en: "Drift monitoring and human oversight",
        },
        paragraphs: {
          ar: [
            "نموذج توصية دُرّب على سلوك شتاء قد يضل في صيف، ونموذج احتيال يتقادم مع حيل جديدة؛ انحراف البيانات والأداء يُراقب بمؤشرات وتنبيهات وإعادة تدريب مجدولة أو إيقاف. نموذج لا يُراقب يتدهور بصمت ويثق به الجميع لأنه «كان دقيقًا».",
            "الإشراف البشري (Human Oversight) ليس إنسانًا يوقّع بلا فهم، بل مراجع مخوّل يرى أسباب القرار ويستطيع قلب النتيجة ويُقاس أثر مراجعته. قرارات عالية الأثر بلا مراجعة بشرية حقيقية مخاطرة أخلاقية وقانونية وسمعة، مهما بلغت دقة النموذج المعلنة.",
          ],
          en: [
            "A recommendation model trained on winter behavior may stray in summer; a fraud model ages with new tricks; data and performance drift are monitored with metrics, alerts, scheduled retraining, or retirement. An unmonitored model degrades silently while everyone trusts it because it 'was accurate'.",
            "Human oversight is not a person signing without understanding, but an authorized reviewer seeing decision reasons, able to overturn outcomes, whose review impact is measured. High-impact decisions without real human review are ethical, legal, and reputational risk, whatever the model's claimed accuracy.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: بيانات عامة على الإنترنت ليست بلا حقوق",
            en: "Warning: public internet data is not rights-free",
          },
          body: {
            ar: "كون نص أو صورة متاحة علنًا لا يعني حرية تدريب أي نموذج عليها لأي غرض؛ حقوق نشر وخصوصية وشروط منصات قد تنطبق. تحقق من المصدر والترخيص والأساس قبل التدريب.",
            en: "Text or images being publicly available does not mean freedom to train any model on them for any purpose; copyright, privacy, and platform terms may apply. Verify source, license, and basis before training.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: دقة إجمالية تخفي ظلم مجموعة",
          en: "Mistake: overall accuracy hiding group injustice",
        },
        body: {
          ar: "فكّك الأداء بين مجموعات ذات صلة دائمًا؛ مجموعة صغيرة مظلومة لا تظهر في المتوسط.",
          en: "Always disaggregate performance across relevant groups; a wronged small group does not show in the average.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تدريب على بيانات غرض آخر بلا تقييم",
          en: "Mistake: training on other-purpose data without assessment",
        },
        body: {
          ar: "رسائل دعم لحل مشكلات ليست تلقائيًا وقود تدريب. أساس وتوافق وتقليل وتوثيق أولًا.",
          en: "Support chats for solving problems are not automatically training fuel. Basis, compatibility, minimization, documentation first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نموذج إنتاج بلا مالك ولا إيقاف",
          en: "Mistake: production model with no owner or off switch",
        },
        body: {
          ar: "عند تدهور أو ظلم، من يوقف ومن يُسأل؟ مالك ومراقبة انحراف وزر إيقاف شروط إطلاق.",
          en: "On degradation or injustice, who stops it and who answers? Owner, drift monitoring, and off switch are launch conditions.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بطاقة بيانات وبطاقة نموذج",
          en: "Exercise: datasheet and model card",
        },
        prompt: {
          ar: "لأي نموذج مقترح في نشاطك، اكتب بطاقة بيانات من 7 حقول وبطاقة نموذج من 6 حقول، مع انحياز محتمل واحد وحد استخدام صريح ومالك وزر إيقاف.",
          en: "For any proposed model in your activity, write a 7-field datasheet and 6-field model card, with one potential bias, explicit usage limit, owner, and off switch.",
        },
        requirements: {
          ar: ["بطاقتان كاملتا الحقول.", "حد استخدام ومالك وإيقاف صريحون."],
          en: [
            "Two complete cards.",
            "Explicit usage limit, owner, and off switch.",
          ],
        },
        hint: {
          ar: "اكتب ما لا يصلح له النموذج بوضوح ما يصلح له نفسه.",
          en: "Write what the model is not fit for as clearly as what it is fit for.",
        },
        solution: {
          language: "bash",
          code: "cat > model-docs.txt <<'EOF'\nDATASHEET source=support chats 2025-26 basis=assessed, de-identified\nfields=text+category sensitivity=confidential cleaning=PII removed\nlabeling=2 reviewers known bias=formal Arabic overrepresented\nMODEL purpose=suggest reply drafts, human approves before send\nperformance by dialect group reported; limit: no auto-send\nowner=support_lead off-switch=disable suggestions flag\nEOF\ncat model-docs.txt",
          explanation: {
            ar: "وثيقتان قصيرتان تجعلان نموذجًا قابلًا للمساءلة والتحسين والإيقاف عند الحاجة.",
            en: "Two short documents make a model accountable, improvable, and stoppable when needed.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قرار تدريب على رسائل دعم",
          en: "Exercise: decision on training on support chats",
        },
        prompt: {
          ar: "قيّم تدريب نموذج على رسائل دعم متجر نور: أساس وغرض، معرفات وحساسية، انحياز محتمل، بديل أقل بيانات، وقرار إطلاق مشروط أو رفض معلل في فقرة مرتبة.",
          en: "Assess training a model on Noor Store support chats: basis and purpose, identifiers and sensitivity, potential bias, less-data alternative, and a conditional-launch or reasoned-reject decision in an organized paragraph.",
        },
        requirements: {
          ar: [
            "تقييم بالأبعاد الخمسة كلها.",
            "قرار مشروط بضمانات محددة لا موافقة عامة.",
          ],
          en: [
            "Assessment across all five dimensions.",
            "Decision conditioned on defined safeguards, not blanket approval.",
          ],
        },
        hint: {
          ar: "فكّر في مسودات ردود بإشراف بشري بدل إرسال آلي كامل.",
          en: "Consider reply drafts with human oversight instead of full automated sending.",
        },
        solution: {
          language: "bash",
          code: "cat > ai-decision.txt <<'EOF'\nbasis: new purpose assessed, specialist review, objection honored\ndata: de-identify names/phones, sample human review\nbias: measure by dialect/region, threshold alerts\nalternative: templates + search before generative model\ndecision: conditional pilot, drafts only, human approves, off-switch ready\nEOF\ncat ai-decision.txt",
          explanation: {
            ar: "قرار مشروط بضمانات وإشراف بشري هو حوكمة AI عملية، لا حماسًا ولا رفضًا أعمى.",
            en: "A safeguard-conditioned decision with human oversight is practical AI governance, neither hype nor blind refusal.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نموذج مرآة بياناته: مصدر وأساس وحساسية وانحياز موثقة قبل تدريب.",
      "عدالة تُقاس مفككة بين مجموعات، والدقة الإجمالية قد تخفي ظلمًا.",
      "بطاقة بيانات وبطاقة نموذج ومالك وحدود وزر إيقاف شروط إطلاق.",
      "مراقبة انحراف وإعادة تدريب أو إيقاف عند تدهور.",
      "قرار مؤثر بشفافية واعتراض ومراجعة بشرية حقيقية.",
    ],
    takeawaysEn: [
      "Model mirrors its data: source, basis, sensitivity, bias documented before training.",
      "Fairness measured disaggregated across groups; overall accuracy may hide injustice.",
      "Datasheet, model card, owner, limits, off switch are launch conditions.",
      "Drift monitoring and retraining or retirement on degradation.",
      "Impactful decisions with transparency, objection, real human review.",
    ],
    glossary: [
      {
        term: "انحياز (Bias)",
        definition: {
          ar: "انحراف منهجي في بيانات أو نموذج يظلم مجموعة بلا مبرر مشروع.",
          en: "Systematic skew in data or model wronging a group without legitimate justification.",
        },
      },
      {
        term: "بطاقة بيانات (Datasheet)",
        definition: {
          ar: "توثيق مصدر مجموعة تدريب وأساسها وحساسيتها وانحيازاتها وحدودها.",
          en: "Documentation of training-set source, basis, sensitivity, biases, limits.",
        },
      },
      {
        term: "بطاقة نموذج (Model Card)",
        definition: {
          ar: "توثيق غرض نموذج وأدائه المفكك وحدوده ومالكه وفشله المعروف.",
          en: "Documentation of model purpose, disaggregated performance, limits, owner, known failures.",
        },
      },
      {
        term: "انحراف البيانات (Data Drift)",
        definition: {
          ar: "تغير بيانات الواقع عن بيانات التدريب فيتدهور أداء النموذج.",
          en: "Real-world data changing from training data, degrading model performance.",
        },
      },
      {
        term: "إشراف بشري (Human Oversight)",
        definition: {
          ar: "مراجع مخوّل يفهم أسباب قرار آلي ويستطيع قلبه ويُقاس أثره.",
          en: "Authorized reviewer understanding automated-decision reasons, able to overturn, impact measured.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# فرق معدلات سريع بين مجموعتين\nrates = {'A': 0.04, 'B': 0.15}\nprint(f\"gap={abs(rates['A']-rates['B']):.0%}\")",
    quiz: [
      {
        questionAr:
          "نموذج دقته الإجمالية 95% ويرفض مدينة صغيرة بمعدل 15% مقابل 4%. الإجراء؟",
        questionEn:
          "Model 95% overall accurate, rejects small city at 15% vs 4%. Action?",
        optionsAr: [
          "احتفال بالدقة، مهما كانت حساسية البيانات أو حجمها، اعتمادًا على الانطباع العام وحده",
          "تحقيق انحياز مفكك: مبرر خطر مشروع أم متغير وكيل ظالم؟",
          "حذف المدينة من التقارير",
          "رفع العتبة للجميع",
        ],
        optionsEn: [
          "Celebrate accuracy, whatever the data sensitivity or volume, relying on general impression alone",
          "Disaggregated bias investigation: legitimate risk justification or unjust proxy variable?",
          "Remove city from reports",
          "Raise threshold for all",
        ],
        answer: 1,
        explanationAr: "التفكيك بين مجموعات يكشف ما يخفيه المتوسط.",
        explanationEn:
          "Disaggregation across groups reveals what the average hides.",
      },
      {
        questionAr: "رسائل دعم جُمعت لحل مشكلات؛ تدريب نموذج عليها مباشرة؟",
        questionEn:
          "Support chats collected to solve problems; train a model directly?",
        optionsAr: [
          "نعم، بياناتنا ملكنا مطلقًا، اعتمادًا على الانطباع العام وحده، دون توثيق أو مسؤول محدد",
          "لا؛ غرض جديد يحتاج أساسًا وتقييم توافق وتقليل معرفات وتوثيقًا",
          "نعم إن حذفنا الأسماء فقط بلا تقييم",
          "ممنوع أي AI",
        ],
        optionsEn: [
          "Yes, our data absolutely, relying on general impression alone, without documentation or a named owner",
          "No; new purpose needs basis, compatibility assessment, identifier minimization, documentation",
          "Yes if names removed only, no assessment",
          "All AI banned",
        ],
        answer: 1,
        explanationAr: "تحديد الغرض يسري على التدريب كما يسري على التسويق.",
        explanationEn:
          "Purpose limitation applies to training as to marketing.",
      },
      {
        questionAr:
          "نموذج إنتاج تدهور أداؤه مع تغير سلوك عملاء ولا مالك له. الخللان؟",
        questionEn:
          "Production model degraded as customer behavior changed, no owner. The two flaws?",
        optionsAr: [
          "لا خلل، دون توثيق أو مسؤول محدد، في كل الأنظمة والبلدان بالطريقة نفسها",
          "لا مراقبة انحراف ولا مالك مسؤول وزر إيقاف؛ شروط إطلاق غائبة",
          "عملاء تغيروا فقط",
          "نموذج سريع",
        ],
        optionsEn: [
          "No flaw, without documentation or a named owner, in all systems and countries identically",
          "No drift monitoring and no accountable owner/off switch; launch conditions missing",
          "Customers changed only",
          "Model is fast",
        ],
        answer: 1,
        explanationAr: "حوكمة نموذج دورة حياة كاملة لا لحظة إطلاق.",
        explanationEn:
          "Model governance is a full lifecycle, not a launch moment.",
      },
      {
        questionAr: "قرار آلي مؤثر على عميلة بلا تفسير ولا اعتراض. الحكم؟",
        questionEn:
          "Impactful automated decision on a customer with no explanation or objection. Verdict?",
        optionsAr: [
          "كفاءة مثالية",
          "نقص شفافية وإشراف بشري؛ حق معرفة واعتراض ومراجعة مطلوب عمليًا",
          "سرية تجارية كاملة",
          "لا أهمية للفرد",
        ],
        optionsEn: [
          "Perfect efficiency",
          "Missing transparency and human oversight; knowledge, objection, review practically required",
          "Full trade secrecy",
          "Individual does not matter",
        ],
        answer: 1,
        explanationAr: "الأثر على الناس يفرض شفافية ومساءلة بشرية.",
        explanationEn:
          "Impact on people demands transparency and human accountability.",
      },
    ],
  },
  {
    slug: "governance-metrics-maturity-audit-evidence",
    titleAr: "المقاييس والنضج (Metrics & Maturity) والتدقيق والأدلة",
    titleEn: "Metrics, Maturity, Audit, and Evidence",
    summaryAr:
      "حوكمة لا تُقاس لا تتحسن. ابنِ مؤشرات (Metrics) حوكمة لمتجر نور، ونموذج نضج (Maturity Model) صادقًا من فوضى إلى تحسين مستمر، وأدلة تدقيق (Audit Evidence) تثبت الامتثال دون مسرحية وثائق.",
    summaryEn:
      "Governance unmeasured does not improve. Build governance metrics for Noor Store, an honest maturity model from chaos to continuous improvement, and audit evidence proving compliance without document theatre.",
    duration: "80 دقيقة",
    source: "https://www.nist.gov/cyberframework",
    prerequisitesAr: [
      "وحدتا الأساس والوصول والخصوصية والأمن.",
      "جودة وSLAs ومؤشرات قابلة للقياس.",
    ],
    prerequisitesEn: [
      "Foundation and access/privacy/security units.",
      "Quality, SLAs, and measurable indicators.",
    ],
    objectivesAr: [
      "اختيار مؤشرات حوكمة قليلة مؤثرة وربطها بقرارات إدارية.",
      "بناء لوحة مؤشرات: تغطية كتالوج وجودة وحقوق ووصول وحوادث.",
      "تقييم نضج حوكمة بمستويات صادقة وخطة انتقال واقعية.",
      "تجهيز أدلة تدقيق حية من أنظمة لا وثائق مجمعة قبل التدقيق.",
      "حساب مؤشرات Python وتفسيرها واتخاذ قرار تحسين.",
    ],
    objectivesEn: [
      "Choose few impactful governance metrics tied to management decisions.",
      "Build a metrics dashboard: catalog coverage, quality, rights, access, incidents.",
      "Assess governance maturity in honest levels with a realistic transition plan.",
      "Prepare living audit evidence from systems, not documents assembled before audit.",
      "Compute Python metrics, interpret them, and decide an improvement.",
    ],
    explanationAr: [
      "مؤشر حوكمة جيد يجيب سؤال قرار: هل بياناتنا المهمة معروفة المالك؟ هل حقوق العملاء تُنفذ في مهلتها؟ هل صلاحيات سرية تُراجع؟ هل جودة جداول حاسمة ضمن SLA؟ مؤشرات كتغطية كتالوج الأصول المهمة بمالك وحساسية، نسبة اختبارات جودة ناجحة، زمن تنفيذ طلبات حقوق، صلاحيات سرية بلا مراجعة، وحوادث وتكرار أسبابها. قليل مؤثر خير من لوحة مزدحمة لا يقرأها أحد؛ كل مؤشر له مالك وعتبة وإجراء عند كسرها، وإلا فهو زخرفة رقمية.",
      "نموذج النضج (Maturity Model) سلم صادق: مستوى فوضوي (Ad Hoc) يعتمد أبطالًا وذاكرة، ثم مُعرَّف (Defined) بسياسات وأدوار مكتوبة، ثم مُدار (Managed) بقياس ومراجعة دورية، ثم مُحسَّن (Optimized) بأتمتة وتحسين مستمر وتنبؤ. معظم الشركات الصغيرة بين الأول والثاني، والاعتراف الصادق بداية تقدم؛ ادعاء نضج عالٍ بوثائق جميلة وعمليات ميتة خداع ذاتي يكشفه أول حادث أو تدقيق. خطة انتقال واقعية تختار فجوتين مؤثرتين كل ربع، لا قفزة سحرية لكل شيء.",
      "التدقيق (Audit) فحص مستقل أن الضوابط موجودة وتعمل فعلًا، وأدلته (Evidence) سجلات حية: مراجعات وصول موقعة بتاريخ، سجل حذف آلي، اختبارات جودة ونتائجها، سجل موافقات وكبح، تمرين اختراق ودروسه، قرارات مجلس حوكمة. أدلة تُولَّد من العمل اليومي أصدق وأرخص من وثائق تُجمَّع في أسبوع ذعر قبل مدقق. وهدف التدقيق تحسين لا صيد أخطاء؛ ملاحظة تدقيق تُغلق بإصلاح جذر وموعد ومالك، لا برد إنشائي. حوكمة ناضجة ترحب بسؤال «أرني الدليل» لأن الدليل موجود قبل السؤال.",
    ],
    explanationEn: [
      "A good governance metric answers a decision question: are our important data owner-known? Are customer rights fulfilled on deadline? Are confidential permissions reviewed? Is critical-table quality within SLA? Metrics like catalog coverage of important assets with owner and sensitivity, quality-test pass rate, rights-request fulfilment time, unreviewed confidential permissions, incidents and repeat causes. Few and impactful beats a crowded dashboard nobody reads; every metric has owner, threshold, and action on breach, else it is digital decoration.",
      "A maturity model is an honest ladder: ad hoc, depending on heroes and memory; defined, with written policies and roles; managed, with measurement and periodic review; optimized, with automation, continuous improvement, prediction. Most small companies sit between first and second, and honest admission starts progress; claiming high maturity with pretty documents and dead processes is self-deception exposed by the first incident or audit. A realistic transition plan picks two impactful gaps per quarter, not a magic leap at everything.",
      "Audit is independent checking that controls exist and actually work; its evidence is living records: dated signed access reviews, automated deletion log, quality tests and results, consent and suppression registry, breach drill and lessons, governance-council decisions. Evidence generated from daily work is truer and cheaper than documents assembled in a panic week before an auditor. Audit's goal is improvement, not fault-hunting; an audit finding closes with root fix, date, and owner, not an essay reply. Mature governance welcomes 'show me the evidence' because evidence exists before the question.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: لوحة مؤشرات حوكمة صغيرة",
          en: "From zero: miniature governance metrics dashboard",
        },
        paragraphs: {
          ar: [
            "مؤشرات خيالية لمتجر نور: تغطية كتالوج، نجاح اختبارات جودة، طلبات حقوق في مهلتها، صلاحيات بلا مراجعة. نحسب ونقارن بعتبات ونطبع قرارًا. غيّر صلاحيات بلا مراجعة إلى صفر ولاحظ تحسن اللوحة: مؤشر جيد يقود فعلًا محددًا.",
            "لاحظ أن كل مؤشر نسبة أو عدد قابل للتحقق من نظام، لا انطباع مدير. هذا ما يجعل اللوحة أداة إدارة وتدقيق معًا.",
          ],
          en: [
            "Fictional Noor Store metrics: catalog coverage, quality-test pass, rights requests on deadline, unreviewed permissions. We compute, compare thresholds, print a decision. Set unreviewed permissions to zero and watch the dashboard improve: a good metric drives a defined action.",
            "Notice every metric is a ratio or count verifiable from a system, not a manager's impression. That makes the dashboard a management and audit tool together.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# لوحة مؤشرات حوكمة صغيرة لمتجر نور\nmetrics = {\n    'catalog_coverage': (86, 100, 90),   # (قيمة، مقام، عتبة %)\n    'quality_tests_pass': (47, 50, 95),\n    'rights_on_time': (18, 20, 100),\n}\nunreviewed_access = 7\nfor name, (value, total, threshold) in metrics.items():\n    pct = value / total * 100\n    status = 'OK' if pct >= threshold else 'ACTION'\n    print(f'{name}: {pct:.0f}% (threshold {threshold}%) {status}')\nprint(f'unreviewed_access: {unreviewed_access} (threshold 0) ACTION')",
          explanation: {
            ar: "سطرًا سطرًا: (1-5) ثلاثة مؤشرات بقيم وعتبات. (6) سبع صلاحيات سرية بلا مراجعة. (7-10) حساب نسبة ومقارنة وطباعة حالة. النتيجة: تغطية 86% دون 90، جودة 94% دون 95، حقوق 90% دون 100، وصلاحيات معلقة؛ لوحة تقول أين يعمل الفريق هذا الربع بدقة.",
            en: "Line by line: (1-5) three metrics with values and thresholds. (6) seven unreviewed confidential permissions. (7-10) compute ratio, compare, print status. Result: coverage 86% below 90, quality 94% below 95, rights 90% below 100, pending permissions; a dashboard saying exactly where the team works this quarter.",
          },
          expectedOutput:
            "catalog_coverage: 86% (threshold 90%) ACTION\nquality_tests_pass: 94% (threshold 95%) ACTION\nrights_on_time: 90% (threshold 100%) ACTION\nunreviewed_access: 7 (threshold 0) ACTION",
        },
      },
      {
        title: {
          ar: "نموذج نضج صادق وخطة انتقال",
          en: "Honest maturity model and transition plan",
        },
        paragraphs: {
          ar: [
            "قيّم كل مجال على حدة: جرد وتصنيف قد يكون مُعرَّفًا، وحقوق عملاء مُدارة، وحوكمة AI فوضوية. متوسط واحد يخفي الفجوات. خطة انتقال تختار أخطر فجوة وأسهل مكسب سريع كل ربع، بمالك وموعد ومؤشر نجاح.",
            "احذر نضجًا ورقيًا: سياسة مكتوبة لا يعرفها الفريق مستوى فوضوي بغلاف جميل. الدليل سلوك وسجلات ومؤشرات، لا مجلد وثائق.",
          ],
          en: [
            "Assess each domain separately: inventory and classification may be defined, customer rights managed, AI governance ad hoc. One average hides gaps. A transition plan picks the riskiest gap and easiest quick win each quarter, with owner, date, success metric.",
            "Beware paper maturity: a written policy the team does not know is ad-hoc level in a pretty cover. Evidence is behavior, records, and metrics, not a document folder.",
          ],
        },
        table: {
          title: {
            ar: "قرار: مستويات نضج الحوكمة",
            en: "Decision: governance maturity levels",
          },
          headers: {
            ar: ["المستوى", "علامته", "خطوة تالية"],
            en: ["Level", "Its sign", "Next step"],
          },
          rows: [
            {
              cellsAr: [
                "فوضوي (Ad Hoc)",
                "أبطال وذاكرة ورد فعل",
                "جرد أهم أصول ومالكون",
              ],
              cellsEn: [
                "Ad hoc",
                "Heroes, memory, reaction",
                "Inventory top assets and owners",
              ],
            },
            {
              cellsAr: [
                "مُعرَّف (Defined)",
                "سياسات وأدوار مكتوبة معروفة",
                "قياس مؤشرات ومراجعة دورية",
              ],
              cellsEn: [
                "Defined",
                "Known written policies and roles",
                "Measure metrics, periodic review",
              ],
            },
            {
              cellsAr: [
                "مُدار (Managed)",
                "مؤشرات وعتبات وإجراءات كسر",
                "أتمتة اختبارات وتنبيهات",
              ],
              cellsEn: [
                "Managed",
                "Metrics, thresholds, breach actions",
                "Automate tests and alerts",
              ],
            },
            {
              cellsAr: [
                "مُحسَّن (Optimized)",
                "تحسين مستمر وتنبؤ بمخاطر",
                "تجريب مضبوط وقياس أثر",
              ],
              cellsEn: [
                "Optimized",
                "Continuous improvement, risk prediction",
                "Controlled experiments, impact measurement",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "أدلة تدقيق حية لا مسرحية وثائق",
          en: "Living audit evidence, not document theatre",
        },
        paragraphs: {
          ar: [
            "لكل ضابط دليل مولّد من تشغيله: مراجعة وصول بتاريخ وتوقيع مالك، سجل حذف آلي، نتائج اختبارات جودة، سجل موافقات، محضر مجلس قرارات، تمرين اختراق. اجمع الأدلة في مكان معروف بصلاحيات، وراجع اكتمالها ربع سنويًا قبل أن يطلبها مدقق أو عميل كبير أو جهة رقابية.",
            "ملاحظة تدقيق جيدة تُعامل كهدية تحسين: جذر ومالك وموعد وإغلاق بدليل. تكرار الملاحظة نفسها سنة بعد سنة علامة حوكمة ميتة مهما جملت الوثائق.",
          ],
          en: [
            "Every control has evidence generated by its operation: dated owner-signed access review, automated deletion log, quality-test results, consent registry, council decision minutes, breach drill. Gather evidence in a known permissioned place; review completeness quarterly before an auditor, large customer, or regulator asks.",
            "A good audit finding is treated as an improvement gift: root, owner, date, closure with evidence. The same finding repeating year after year signals dead governance however pretty the documents.",
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مؤشر واحد يقود قرارًا خير من عشرة للزينة",
            en: "Tip: one metric driving a decision beats ten for decoration",
          },
          body: {
            ar: "اسأل عن كل مؤشر: ما القرار الذي يتغير لو كسر عتبته؟ إن لم يوجد قرار، احذف المؤشر ووفّر انتباه الفريق لما يهم.",
            en: "Ask of every metric: what decision changes if it breaches threshold? If none, delete the metric and save team attention for what matters.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: لوحة مؤشرات بلا عتبات وإجراءات",
          en: "Mistake: metrics dashboard without thresholds and actions",
        },
        body: {
          ar: "أرقام بلا قرار عند كسرها زخرفة. مالك وعتبة وإجراء لكل مؤشر.",
          en: "Numbers with no decision on breach are decoration. Owner, threshold, action per metric.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ادعاء نضج عالٍ بوثائق جميلة",
          en: "Mistake: claiming high maturity with pretty documents",
        },
        body: {
          ar: "النضج سلوك وسجلات ومؤشرات يعرفها الفريق. سياسة مجهولة مستوى فوضوي مقنع.",
          en: "Maturity is behavior, records, and metrics the team knows. An unknown policy is disguised ad hoc.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجميع أدلة في أسبوع ذعر قبل تدقيق",
          en: "Mistake: assembling evidence in a panic week before audit",
        },
        body: {
          ar: "أدلة مولّدة من عمل يومي أصدق وأرخص. ابنِ السجل في العملية نفسها.",
          en: "Evidence generated from daily work is truer and cheaper. Build the record into the process itself.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خمسة مؤشرات بقرارات",
          en: "Exercise: five metrics with decisions",
        },
        prompt: {
          ar: "اختر 5 مؤشرات حوكمة لنشاطك: تعريف ومصدر قياس وعتبة ومالك وإجراء عند الكسر. احذف أي مؤشر لا يغير قرارًا وبرّر حذفه.",
          en: "Choose 5 governance metrics for your activity: definition, measurement source, threshold, owner, breach action. Delete any metric changing no decision and justify deletion.",
        },
        requirements: {
          ar: ["5 مؤشرات كاملة العناصر.", "إجراء محدد عند كل كسر عتبة."],
          en: [
            "5 metrics with complete elements.",
            "Defined action at every threshold breach.",
          ],
        },
        hint: {
          ar: "غطِّ كتالوج وجودة وحقوق ووصول وحوادث، مؤشرًا لكل مجال.",
          en: "Cover catalog, quality, rights, access, incidents — one metric per domain.",
        },
        solution: {
          language: "bash",
          code: "cat > metrics.txt <<'EOF'\ncatalog_coverage >=90% owner=steward action=inventory sprint\nquality_pass >=95% owner=analyst action=fix source tests\nrights_on_time =100% owner=cx action=escalate overdue daily\nunreviewed_access =0 owner=owners action=revoke unconfirmed\nrepeat_incidents =0 owner=council action=root-cause review\nEOF\ncat metrics.txt",
          explanation: {
            ar: "خمسة مؤشرات بهذا الوضوح تقود اجتماع حوكمة شهريًا منتجًا في نصف ساعة.",
            en: "Five metrics this clear run a productive monthly governance meeting in half an hour.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقييم نضج وخطة ربع",
          en: "Exercise: maturity assessment and quarter plan",
        },
        prompt: {
          ar: "قيّم 5 مجالات حوكمة في نشاطك على سلم النضج بدليل واحد لكل تقييم، واختر فجوتين لربع قادم بمالك وموعد ومؤشر نجاح.",
          en: "Assess 5 governance domains in your activity on the maturity ladder with one evidence per assessment; pick two gaps for next quarter with owner, date, success metric.",
        },
        requirements: {
          ar: [
            "5 مجالات مقيمة بأدلة لا انطباعات.",
            "فجوتان بخطة قابلة للقياس.",
          ],
          en: [
            "5 domains assessed with evidence, not impressions.",
            "Two gaps with measurable plan.",
          ],
        },
        hint: {
          ar: "كن صادقًا قاسيًا؛ تقييم منفوخ يلغي قيمة الخطة كلها.",
          en: "Be honestly harsh; an inflated assessment cancels the whole plan's value.",
        },
        solution: {
          language: "bash",
          code: "cat > maturity.txt <<'EOF'\ninventory: defined (top-20 catalog with owners)\nclassification: defined (ladder + labels on key tables)\nrights: managed (14d flow, on-time metric)\naccess review: ad hoc (no quarterly record yet) <- gap 1\nai governance: ad hoc (no model cards) <- gap 2\nQ plan: quarterly access review by owners; model cards for 2 models\nEOF\ncat maturity.txt",
          explanation: {
            ar: "تقييم صادق بفجوتين محددتين خطة تقدم حقيقية، لا شهادة نضج وهمية.",
            en: "Honest assessment with two defined gaps is a real progress plan, not a fake maturity certificate.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مؤشر بمالك وعتبة وإجراء قرار، أو زخرفة تُحذف.",
      "نضج صادق بمجالات منفصلة وأدلة سلوك وسجلات.",
      "أدلة تدقيق مولّدة من عمل يومي لا أسبوع ذعر.",
      "ملاحظة تدقيق تُغلق بجذر ومالك وموعد ودليل.",
      "فجوتان مؤثرتان كل ربع خير من قفزة سحرية.",
    ],
    takeawaysEn: [
      "A metric with owner, threshold, action is a decision; else decoration to delete.",
      "Honest maturity by separate domains with behavior and record evidence.",
      "Audit evidence generated from daily work, not panic week.",
      "Audit finding closes with root, owner, date, evidence.",
      "Two impactful gaps per quarter beat a magic leap.",
    ],
    glossary: [
      {
        term: "مؤشر حوكمة (Governance Metric)",
        definition: {
          ar: "قياس قابل للتحقق بعتبة ومالك وإجراء عند كسرها.",
          en: "Verifiable measurement with threshold, owner, and breach action.",
        },
      },
      {
        term: "نموذج النضج (Maturity Model)",
        definition: {
          ar: "سلم مستويات من فوضوي إلى محسّن لتقييم قدرة وتخطيط تقدم.",
          en: "Level ladder from ad hoc to optimized assessing capability and planning progress.",
        },
      },
      {
        term: "التدقيق (Audit)",
        definition: {
          ar: "فحص مستقل أن الضوابط موجودة وتعمل فعلًا بأدلة.",
          en: "Independent checking that controls exist and actually work, with evidence.",
        },
      },
      {
        term: "دليل تدقيق (Audit Evidence)",
        definition: {
          ar: "سجل حي يثبت تشغيل ضابط كمراجعة موقعة أو سجل حذف آلي.",
          en: "Living record proving a control operated, like signed review or automated deletion log.",
        },
      },
      {
        term: "ملاحظة تدقيق (Audit Finding)",
        definition: {
          ar: "فجوة موثقة تُغلق بإصلاح جذر ومالك وموعد ودليل إغلاق.",
          en: "Documented gap closed with root fix, owner, date, closure evidence.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# مؤشر واحد بعتبة\ncoverage, threshold = 86, 90\nprint('OK' if coverage >= threshold else 'ACTION: inventory sprint')",
    quiz: [
      {
        questionAr: "لوحة مؤشرات جميلة بلا عتبات ولا إجراءات كسر. الحكم؟",
        questionEn:
          "Pretty metrics dashboard with no thresholds or breach actions. Verdict?",
        optionsAr: [
          "حوكمة ناضجة، ولو تعارض ذلك مع غرض الجمع الأصلي",
          "زخرفة رقمية؛ مؤشر بلا قرار يُحذف",
          "تدقيق كامل",
          "أتمتة",
        ],
        optionsEn: [
          "Mature governance, even if it conflicts with the original collection purpose",
          "Digital decoration; a metric without decision gets deleted",
          "Complete audit",
          "Automation",
        ],
        answer: 1,
        explanationAr: "قيمة المؤشر في القرار الذي يغيره عند كسر عتبته.",
        explanationEn:
          "A metric's value is the decision it changes on threshold breach.",
      },
      {
        questionAr:
          "سياسات مكتوبة ممتازة لا يعرفها الفريق ولا سجلات تشغيل. النضج؟",
        questionEn:
          "Excellent written policies the team does not know, no operating records. Maturity?",
        optionsAr: [
          "محسّن، دون قياس أثره على العملاء أو الفرق",
          "فوضوي مقنع؛ النضج سلوك وسجلات ومؤشرات",
          "مُدار",
          "مثالي",
        ],
        optionsEn: [
          "Optimized, without measuring impact on customers or teams",
          "Disguised ad hoc; maturity is behavior, records, metrics",
          "Managed",
          "Perfect",
        ],
        answer: 1,
        explanationAr: "وثائق جميلة وعمليات ميتة خداع ذاتي يكشفه أول حادث.",
        explanationEn:
          "Pretty documents and dead processes are self-deception exposed by first incident.",
      },
      {
        questionAr: "مدقق يطلب دليل مراجعات وصول. الأقوى؟",
        questionEn: "Auditor asks for access-review evidence. Strongest?",
        optionsAr: [
          "وعد شفهي، لأن الأداة وحدها تضمن النتيجة دائمًا، دون أي استثناء أو مراجعة لاحقة",
          "مراجعات ربع سنوية موقعة بتاريخ مولّدة من العملية اليومية",
          "وثيقة جُمعت أمس",
          "سياسة عامة",
        ],
        optionsEn: [
          "Verbal promise, because the tool alone always guarantees the outcome, with no exception or later review",
          "Dated signed quarterly reviews generated from daily process",
          "Document assembled yesterday",
          "Generic policy",
        ],
        answer: 1,
        explanationAr: "أدلة حية من التشغيل أصدق من تجميع ذعر قبل تدقيق.",
        explanationEn:
          "Living operating evidence is truer than panic assembly before audit.",
      },
      {
        questionAr: "ملاحظة تدقيق تتكرر ثلاث سنوات. علامة؟",
        questionEn: "Audit finding repeats three years. A sign of?",
        optionsAr: [
          "تدقيق صارم فقط",
          "حوكمة ميتة: لا إغلاق بجذر ومالك وموعد ودليل",
          "فريق مشغول مبرر دائمًا",
          "مؤشرات كثيرة",
        ],
        optionsEn: [
          "Only strict audit",
          "Dead governance: no closure with root, owner, date, evidence",
          "Busy team, always justified",
          "Too many metrics",
        ],
        answer: 1,
        explanationAr: "تكرار الملاحظة فشل نظام إغلاق لا فشل وثيقة.",
        explanationEn:
          "Repeated finding is closure-system failure, not document failure.",
      },
    ],
  },
  {
    slug: "operating-model-policy-as-code-change",
    titleAr: "نموذج التشغيل (Operating Model) والسياسة ككود وإدارة التغيير",
    titleEn: "Operating Model, Policy as Code, and Change Management",
    summaryAr:
      "حوكمة تعيش في العمليات اليومية لا في وثائق: نموذج تشغيل (Operating Model) بأدوار وإيقاع وقرارات، سياسة ككود (Policy as Code) تُختبر آليًا، وإدارة تغيير (Change Management) تقنع الفرق بدل فرض قواعد عليها، في متجر نور النامي.",
    summaryEn:
      "Governance living in daily operations, not documents: an operating model with roles, rhythm, and decisions, policy as code tested automatically, and change management persuading teams instead of imposing rules, at growing Noor Store.",
    duration: "80 دقيقة",
    source: "https://www.openpolicyagent.org/docs/latest/",
    prerequisitesAr: [
      "الأدوار والمجلس والمقاييس والنضج من دروس سابقة.",
      "وصول وتصنيف وعقود بيانات.",
    ],
    prerequisitesEn: [
      "Roles, council, metrics, and maturity from previous lessons.",
      "Access, classification, and data contracts.",
    ],
    objectivesAr: [
      "تصميم نموذج تشغيل حوكمة: مجلس ومالكون ومشرفون وإيقاع اجتماعات وقرارات.",
      "تحويل سياسات مكتوبة إلى سياسة ككود (Policy as Code) قابلة للاختبار والإصدار.",
      "إدارة تغيير بشرية: إقناع وتدريب وأبطال فرق ومكاسب سريعة.",
      "دمج الحوكمة في دورة تطوير المنتج والبيانات لا بوابة أخيرة معطلة.",
      "بناء فحص سياسة Python يرفض نشر جدول سري بلا مالك أو تصنيف.",
    ],
    objectivesEn: [
      "Design a governance operating model: council, owners, stewards, meeting rhythm, decisions.",
      "Turn written policies into policy as code that is testable and versioned.",
      "Manage human change: persuasion, training, team champions, quick wins.",
      "Embed governance in product and data development cycles, not a blocking final gate.",
      "Build a Python policy check rejecting publication of a confidential table with no owner or classification.",
    ],
    explanationAr: [
      "نموذج التشغيل (Operating Model) إجابة عملية عن: من يقرر ماذا، بأي إيقاع، وبأي أدلة، وكيف يُصعَّد الخلاف. في متجر نور النامي: مجلس حوكمة شهري نصف ساعة بجدول ثابت ومؤشرات، مالكون لأهم الأصول، مشرفون في الفرق، وقناة طلبات وصول وحقوق بمهل معلنة، وسجل قرارات يمنع إعادة نقاش محسوم كل شهر. نموذج بلا إيقاع يموت، وإيقاع بلا قرارات مسرح اجتماعات. وكلما كبرت الشركة، زادت الحاجة لاتحادية (Federated Governance): قواعد مركزية قليلة صارمة للخطر العالي، وحرية فرق في التنفيذ ضمنها، بدل مركزية تخنق أو فوضى فرق تتناقض.",
      "السياسة ككود (Policy as Code) ترجمة قاعدة حوكمة إلى كود قابل للاختبار والإصدار والمراجعة كأي برمجية: «لا جدول سري بلا مالك وتصنيف وتشفير» تصبح فحصًا آليًا في خط النشر يرفض المخالفة قبل وصولها لإنتاج، بأدوات مثل Open Policy Agent بلغة Rego أو فحوص بسيطة في خطوطك. مزاياها: اتساق لا يعتمد ذاكرة مراجع، سجل تغييرات بمن ومتى ولماذا، واختبارات تثبت أن السياسة تعمل. حدودها: كود سياسة خاطئ يمنع عملًا مشروعًا بسرعة، لذا تُختبر السياسات وتُراجع وتُنشر تدريجيًا بتنبيه قبل منع، كأي تغيير إنتاجي.",
      "إدارة التغيير (Change Management) النصف البشري الذي يفشل بدونه كل نظام: فرق ترى الحوكمة عبئًا إضافيًا إن قُدمت قواعد وعقوبات، وتراها مساعدة إن حلت ألمها: تعريف موحد ينهي خلاف تقارير، كتالوج يختصر بحثًا، طلب وصول سريع موثق بدل انتظار غامض. أبطال حوكمة (Champions) في كل فريق، تدريب قصير عملي بأمثلة فريقهم، مكاسب سريعة مرئية، وقياس تبنٍّ لا فرض صامت. قاعدة ذهبية: اجعل الطريق الصحيح أسهل طريق، بقوالب جاهزة وأتمتة ومهل رد سريعة؛ إن كان الامتثال أصعب من الالتفاف، سيلتف الناس ولو حسنت نياتهم.",
    ],
    explanationEn: [
      "An operating model answers practically: who decides what, on what rhythm, with what evidence, and how conflict escalates. At growing Noor Store: monthly thirty-minute governance council with fixed agenda and metrics, owners for key assets, stewards inside teams, access and rights request channels with announced deadlines, and a decision log preventing re-debating settled matters monthly. A model without rhythm dies; rhythm without decisions is meeting theatre. As the company grows, federated governance matters more: few strict central rules for high risk, team freedom in execution within them, instead of suffocating centralization or contradictory team chaos.",
      "Policy as code translates a governance rule into testable, versioned, reviewable code like any software: 'no confidential table without owner, classification, and encryption' becomes an automated check in the release pipeline rejecting violations before production, with tools like Open Policy Agent in Rego or simple checks in your pipelines. Benefits: consistency not depending on reviewer memory, change history of who/when/why, tests proving the policy works. Limits: wrong policy code blocks legitimate work fast, so policies are tested, reviewed, and rolled out gradually with alert before block, like any production change.",
      "Change management is the human half without which every system fails: teams see governance as extra burden if presented as rules and penalties, and as help if it solves their pain — a unified definition ending report disputes, a catalog shortening search, a fast documented access request instead of opaque waiting. Governance champions in each team, short practical training with their own examples, visible quick wins, and measured adoption, not silent imposition. Golden rule: make the right path the easiest path, with ready templates, automation, and fast response deadlines; if compliance is harder than circumvention, people will circumvent however good their intentions.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: فحص سياسة ككود قبل النشر",
          en: "From zero: policy-as-code check before release",
        },
        paragraphs: {
          ar: [
            "سياسة متجر نور: جدول سري يحتاج مالكًا وتصنيفًا وتشفيرًا. فحص Python يقيّم جدولًا مقترحًا ويطبع قبولًا أو رفضًا بأسباب محددة. أضف مالكًا وشغّل مجددًا لترى الرفض ينكمش: السياسة تشرح نفسها لمن يصلح.",
            "في الإنتاج يعمل الفحص في خط نشر البيانات ويرفض أو ينبّه حسب مرحلة التدرج، وتُحفظ السياسة في مستودع كود بمراجعة وإصدارات واختبارات.",
          ],
          en: [
            "Noor Store policy: a confidential table needs owner, classification, and encryption. A Python check evaluates a proposed table and prints accept or reject with specific reasons. Add an owner and rerun to watch rejection shrink: the policy explains itself to whoever fixes it.",
            "In production the check runs in the data release pipeline, rejecting or alerting by rollout stage; policy lives in a code repository with review, versions, and tests.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# فحص سياسة ككود: لا جدول سري بلا مالك وتصنيف وتشفير\ntable = {'name': 'customer_notes', 'sensitivity': 'confidential',\n         'owner': '', 'classification': 'confidential', 'encrypted': True}\nviolations = []\nif table['sensitivity'] == 'confidential':\n    if not table['owner']:\n        violations.append('missing owner')\n    if not table['classification']:\n        violations.append('missing classification')\n    if not table['encrypted']:\n        violations.append('not encrypted')\nprint(f\"{table['name']}: \" + ('REJECT ' + str(violations) if violations else 'ACCEPT'))",
          explanation: {
            ar: "سطرًا سطرًا: (1-2) جدول سري بلا مالك لكن مصنف ومشفر. (3-9) فحوص سياسة تجمع مخالفات محددة. (10) طباعة رفض بسبب واحد واضح قابل للإصلاح فورًا. سياسة تشرح رفضها تعلّم الفريق، وسياسة صامتة تولّد التفافًا.",
            en: "Line by line: (1-2) confidential table with no owner but classified and encrypted. (3-9) policy checks collecting specific violations. (10) print rejection with one clear fixable reason. A policy explaining its rejection teaches the team; a silent one breeds circumvention.",
          },
          expectedOutput: "customer_notes: REJECT ['missing owner']",
        },
      },
      {
        title: {
          ar: "نموذج تشغيل اتحادي وإيقاع قرارات",
          en: "Federated operating model and decision rhythm",
        },
        paragraphs: {
          ar: [
            "قواعد مركزية قليلة صارمة: تصنيف ووصول سرّي وحقوق عملاء واحتفاظ واختراق. تنفيذ فرقي حر ضمنها: أدوات جودة محلية وتعريفات مجال بمشرف فريق. مجلس يحسم تعارضًا ويعتمد استثناءات مؤقتة بمواعيد انتهاء، لا يدير كل تفصيلة.",
            "إيقاع عملي: طلبات يومية بمهل، مراجعة مشرفين أسبوعية قصيرة، مجلس شهري بمؤشرات وقرارات، مراجعة نضج وسياسات ربع سنوية. كل اجتماع بمخرجات مكتوبة أو يُلغى؛ احترام وقت الفرق جزء من إقناعها بالحوكمة.",
          ],
          en: [
            "Few strict central rules: classification, confidential access, customer rights, retention, breach. Free team execution within them: local quality tools and domain definitions by team steward. Council resolves conflict and approves temporary exceptions with end dates; it does not manage every detail.",
            "Practical rhythm: daily requests on deadlines, short weekly steward review, monthly council with metrics and decisions, quarterly maturity and policy review. Every meeting has written outputs or is cancelled; respecting team time is part of persuading them on governance.",
          ],
        },
        table: {
          title: {
            ar: "قرار: مركزي صارم أم فرقي حر؟",
            en: "Decision: strict central or free team?",
          },
          headers: {
            ar: ["المجال", "النموذج", "لماذا"],
            en: ["Domain", "Model", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تصنيف ووصول سري وحقوق",
                "مركزي صارم",
                "خطر قانوني وثقة موحد",
              ],
              cellsEn: [
                "Classification, confidential access, rights",
                "Strict central",
                "Unified legal and trust risk",
              ],
            },
            {
              cellsAr: [
                "تعريفات مجال وجودة محلية",
                "فرقي بمشرف ومعايير مركزية",
                "خبرة مجال أسرع وأدق",
              ],
              cellsEn: [
                "Domain definitions, local quality",
                "Team with steward, central standards",
                "Domain expertise faster and more precise",
              ],
            },
            {
              cellsAr: [
                "استثناء سياسة مؤقت",
                "مجلس بموعد انتهاء",
                "منع استثناء يصبح قاعدة",
              ],
              cellsEn: [
                "Temporary policy exception",
                "Council with end date",
                "Prevent exception becoming rule",
              ],
            },
            {
              cellsAr: [
                "أدوات فريق داخلية",
                "حرية ضمن أمن وتصنيف",
                "ابتكار بلا خطر متناقض",
              ],
              cellsEn: [
                "Internal team tools",
                "Freedom within security/classification",
                "Innovation without contradictory risk",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "إدارة تغيير تجعل الصحيح أسهل طريق",
          en: "Change management making right the easiest path",
        },
        paragraphs: {
          ar: [
            "قوالب جاهزة لبطاقة دور وعقد بيانات وطلب وصول، أتمتة فحوص، مهل رد سريعة، وتدريب بأمثلة فريق حقيقية. بطل حوكمة في كل فريق يترجم القاعدة للغة عملهم ويرفع احتكاكًا غير مقصود لمجلس يصلحه بدل لوم الفريق.",
            "قِس التبني: نسبة جداول جديدة بمالك وتصنيف من أول نشر، زمن طلب وصول، رضا فرق. إن هبط التبني، اسأل عن احتكاك العملية قبل تشديد العقوبة؛ غالبًا العملية هي المشكلة.",
          ],
          en: [
            "Ready templates for role card, data contract, and access request; automated checks; fast response deadlines; training with real team examples. A governance champion per team translates rules into their work language and raises unintended friction to a council that fixes it instead of blaming the team.",
            "Measure adoption: share of new tables with owner and classification at first release, access-request time, team satisfaction. If adoption drops, ask about process friction before tightening penalties; usually the process is the problem.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: سياسة ككود خاطئة تمنع بسرعة",
            en: "Warning: wrong policy code blocks fast",
          },
          body: {
            ar: "أتمتة قاعدة خاطئة تعمم الخطأ فورًا. اختبر السياسات وراجعها وانشرها بتنبيه قبل منع، مع مسار استثناء سريع موثق للعمل المشروع العاجل.",
            en: "Automating a wrong rule generalizes error instantly. Test and review policies, roll out alert-before-block, with a fast documented exception path for urgent legitimate work.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مركزية تخنق كل قرار",
          en: "Mistake: centralization suffocating every decision",
        },
        body: {
          ar: "مجلس يوافق على كل تفصيلة عنق زجاجة يقتل سرعة وتبنيًا. قواعد مركزية للخطر العالي وحرية فرق ضمنها.",
          en: "A council approving every detail is a bottleneck killing speed and adoption. Central rules for high risk, team freedom within them.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قواعد وعقوبات بلا حل ألم فرق",
          en: "Mistake: rules and penalties without solving team pain",
        },
        body: {
          ar: "حوكمة لا تختصر بحثًا ولا تنهي خلاف تعريف تُرى عبئًا. ابدأ بمكاسب تحل ألمًا حقيقيًا.",
          en: "Governance shortening no search and ending no definition dispute looks like burden. Start with wins solving real pain.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: منع آلي فوري بلا تدرج",
          en: "Mistake: immediate automated blocking without graduation",
        },
        body: {
          ar: "تنبيه وتوعية ومهلة إصلاح قبل منع، إلا خطرًا مقيدًا صارخًا. التدرج يبني تبنيًا وثقة.",
          en: "Alert, educate, fix window before blocking, except glaring restricted risk. Graduation builds adoption and trust.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ثلاث سياسات ككود",
          en: "Exercise: three policies as code",
        },
        prompt: {
          ar: "اكتب 3 قواعد سياسة قابلة للفحص الآلي لمتجر نور: جدول سري، تصدير خارجي، نموذج AI بلا بطاقة. لكل قاعدة شرط ورفض أو تنبيه واستثناء موثق.",
          en: "Write 3 machine-checkable policy rules for Noor Store: confidential table, external export, AI model without card. Per rule: condition, reject or alert, documented exception.",
        },
        requirements: {
          ar: ["3 قواعد بشروط محددة قابلة للبرمجة.", "تدرج تنبيه ومنع معلل."],
          en: [
            "3 rules with programmable defined conditions.",
            "Reasoned alert/block graduation.",
          ],
        },
        hint: {
          ar: "صيغ كل قاعدة «إذا... فإن...» بلا كلمات غامضة كمناسب وكافٍ.",
          en: "Phrase each rule 'if... then...' with no vague words like appropriate or enough.",
        },
        solution: {
          language: "bash",
          code: "cat > policies.txt <<'EOF'\nIF sensitivity=confidential AND (no owner OR not encrypted) THEN reject publish\nIF export rows>1000 to external THEN alert owner + require approval\nIF ai model in production AND no model card THEN alert, block after 14d\nExceptions: council-approved, dated, logged\nEOF\ncat policies.txt",
          explanation: {
            ar: "قواعد بهذا الوضوح تُبرمج وتُختبر وتُراجع ككود، لا تُفسر كل مرة من جديد.",
            en: "Rules this clear are programmed, tested, and reviewed as code, not reinterpreted each time.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة تغيير لفريق مقاوم",
          en: "Exercise: change plan for a resistant team",
        },
        prompt: {
          ar: "فريق يرى الحوكمة عبئًا ويؤخر تصنيف جداوله. اكتب خطة تغيير 30 يومًا: ألم تحله، مكسب سريع، بطل فريق، قالب يسهل العمل، ومؤشر تبنٍّ تقيسه.",
          en: "A team sees governance as burden and delays classifying its tables. Write a 30-day change plan: pain you solve, quick win, team champion, template easing work, adoption metric you measure.",
        },
        requirements: {
          ar: [
            "خطة بأيام ومسؤولين ومؤشر تبنٍّ.",
            "حل ألم فريق حقيقي لا خطاب امتثال.",
          ],
          en: [
            "Plan with days, owners, adoption metric.",
            "Solving real team pain, not compliance speech.",
          ],
        },
        hint: {
          ar: "اسأل الفريق ما أكثر ما يضيع وقته في البيانات، وابدأ من إجابته.",
          en: "Ask the team what wastes most of their data time, and start from their answer.",
        },
        solution: {
          language: "bash",
          code: "cat > change-plan.txt <<'EOF'\nweek1: listen - report definition disputes waste 6h/week\nweek2: quick win - one approved definition + catalog search\nweek3: champion + role-card template, classify top 5 tables together\nweek4: measure adoption + request time, fix friction, report win\nmetric: new tables classified at first release >=90%\nEOF\ncat change-plan.txt",
          explanation: {
            ar: "تغيير يبدأ بألم الفريق ومكسب مرئي يبني تبنيًا لا تصنعه عقوبات.",
            en: "Change starting with team pain and visible win builds adoption penalties cannot.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نموذج تشغيل: مجلس ومالكون ومشرفون وإيقاع وسجل قرارات.",
      "اتحادية: قواعد مركزية صارمة للخطر العالي وحرية فرق ضمنها.",
      "سياسة ككود مختبرة ومصدّرة ومتدرجة تنبيهًا قبل منع.",
      "إدارة تغيير: حل ألم فرق وأبطال وقوالب ومكاسب سريعة.",
      "اجعل الطريق الصحيح أسهل طريق وقِس التبني.",
    ],
    takeawaysEn: [
      "Operating model: council, owners, stewards, rhythm, decision log.",
      "Federated: strict central rules for high risk, team freedom within them.",
      "Policy as code tested, versioned, graduated alert-before-block.",
      "Change management: solve team pain, champions, templates, quick wins.",
      "Make the right path easiest and measure adoption.",
    ],
    glossary: [
      {
        term: "نموذج التشغيل (Operating Model)",
        definition: {
          ar: "ترتيب أدوار وقرارات وإيقاع وتصعيد يدير الحوكمة يوميًا.",
          en: "Arrangement of roles, decisions, rhythm, and escalation running governance daily.",
        },
      },
      {
        term: "حوكمة اتحادية (Federated Governance)",
        definition: {
          ar: "قواعد مركزية للخطر العالي وتنفيذ فرقي حر ضمنها.",
          en: "Central rules for high risk with free team execution within them.",
        },
      },
      {
        term: "السياسة ككود (Policy as Code)",
        definition: {
          ar: "قاعدة حوكمة مبرمجة قابلة للاختبار والإصدار والتنفيذ الآلي.",
          en: "Governance rule programmed, testable, versioned, automatically enforced.",
        },
      },
      {
        term: "إدارة التغيير (Change Management)",
        definition: {
          ar: "قيادة تبني الناس نظامًا جديدًا بإقناع وتدريب ومكاسب سريعة.",
          en: "Leading people to adopt a new system via persuasion, training, quick wins.",
        },
      },
      {
        term: "بطل حوكمة (Governance Champion)",
        definition: {
          ar: "عضو فريق يترجم القواعد لعمل فريقه ويرفع الاحتكاك للإصلاح.",
          en: "Team member translating rules to their team's work and raising friction for fixing.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# فحص سياسة سريع\nowner, encrypted = '', True\nprint('REJECT missing owner' if not owner else 'ACCEPT')",
    quiz: [
      {
        questionAr:
          "مجلس حوكمة يوافق على كل تفصيلة صغيرة فيتأخر كل عمل. الخلل؟",
        questionEn:
          "Governance council approves every small detail; all work delays. The flaw?",
        optionsAr: [
          "مجلس نشيط، مهما كانت حساسية البيانات أو حجمها، اعتمادًا على الانطباع العام وحده",
          "مركزية خانقة؛ قواعد صارمة للخطر العالي وحرية فرق ضمنها اتحاديًا",
          "اجتماعات قليلة",
          "مالكون كثيرون",
        ],
        optionsEn: [
          "Active council, whatever the data sensitivity or volume, relying on general impression alone",
          "Suffocating centralization; strict rules for high risk, federated team freedom within them",
          "Too few meetings",
          "Too many owners",
        ],
        answer: 1,
        explanationAr: "الاتحادية توازن رقابة خطر وسرعة تنفيذ.",
        explanationEn: "Federation balances risk control and execution speed.",
      },
      {
        questionAr: "قاعدة «لا جدول سري بلا مالك» فحص آلي في خط نشر. هذا؟",
        questionEn:
          "Rule 'no confidential table without owner' as automated pipeline check. This is?",
        optionsAr: [
          "وثيقة سياسة، اعتمادًا على الانطباع العام وحده",
          "سياسة ككود (Policy as Code) مختبرة ومصدّرة",
          "اجتماع",
          "تدقيق سنوي",
        ],
        optionsEn: [
          "Policy document, relying on general impression alone",
          "Policy as code, tested and versioned",
          "Meeting",
          "Annual audit",
        ],
        answer: 1,
        explanationAr: "قاعدة مبرمجة تتنفذ باتساق وتشرح رفضها.",
        explanationEn:
          "Programmed rule enforces consistently and explains rejection.",
      },
      {
        questionAr: "فريق يلتف حول عملية امتثال بطيئة معقدة. أول سؤال؟",
        questionEn:
          "Team circumvents a slow complex compliance process. First question?",
        optionsAr: [
          "من نعاقب؟، دون توثيق أو مسؤول محدد، في كل الأنظمة والبلدان بالطريقة نفسها",
          "أين احتكاك العملية وكيف نجعل الصحيح أسهل طريق؟",
          "كيف نزيد المنع؟",
          "من أبلغ؟",
        ],
        optionsEn: [
          "Who do we punish?, without documentation or a named owner, in all systems and countries identically",
          "Where is process friction and how do we make right the easiest path?",
          "How do we block more?",
          "Who reported?",
        ],
        answer: 1,
        explanationAr: "إدارة تغيير تصلح العملية قبل لوم الناس.",
        explanationEn: "Change management fixes process before blaming people.",
      },
      {
        questionAr: "سياسة ككود جديدة تمنع نشرًا مشروعًا واسعًا أول يوم. الدرس؟",
        questionEn:
          "New policy code blocks wide legitimate publishing on day one. Lesson?",
        optionsAr: [
          "ألغِ كل سياسات",
          "اختبر وراجع وانشر متدرجًا بتنبيه قبل منع ومسار استثناء موثق",
          "زد المنع",
          "اخفِ السياسة",
        ],
        optionsEn: [
          "Cancel all policies",
          "Test, review, roll out graduated alert-before-block with documented exception path",
          "Block more",
          "Hide the policy",
        ],
        answer: 1,
        explanationAr: "أتمتة خطأ تعممه فورًا؛ تدرج واختبار شرطا سياسة ككود.",
        explanationEn:
          "Automating error generalizes it instantly; graduation and testing condition policy as code.",
      },
    ],
  },
  {
    slug: "capstone-governance-program",
    titleAr: "المشروع الختامي (Capstone): برنامج حوكمة كامل لشركة خيالية",
    titleEn: "Capstone: A Complete Governance Program for a Fictional Company",
    summaryAr:
      "اجمع الكورس كله في برنامج حوكمة (Governance Program) قابل للتنفيذ لشركة خيالية: جرد وتصنيف ونسب وجودة ووصول وخصوصية وأمن واحتفاظ ومشاركة وAI ومقاييس، بخطة 90 يومًا وميزانية جهد وروبرك تقييم من 100 نقطة.",
    summaryEn:
      "Assemble the whole course into an executable governance program for a fictional company: inventory, classification, lineage, quality, access, privacy, security, retention, sharing, AI, and metrics, with a 90-day plan, effort budget, and a 100-point assessment rubric.",
    duration: "180 دقيقة",
    source: "https://www.dama.org/cpages/body-of-knowledge",
    prerequisitesAr: [
      "كل دروس الكورس ومشروعا الوحدتين السابقتين.",
      "حزم الحوكمة التأسيسية والوصول والخصوصية والأمن.",
    ],
    prerequisitesEn: [
      "All course lessons and both previous unit projects.",
      "Foundational governance and access/privacy/security packs.",
    ],
    objectivesAr: [
      "تصميم برنامج حوكمة متكامل بأهداف ونطاق وأدوار ومجلس وقرارات.",
      "ترتيب مبادرات بخطة 90 يومًا بأولويات خطر وقيمة وجهد واقعي.",
      "دمج ضوابط وصول وخصوصية وأمن واحتفاظ ومشاركة وAI في نظام واحد.",
      "تعريف مؤشرات نجاح وأدلة تدقيق ومراجعة دورية للبرنامج.",
      "تقديم عرض تنفيذي مقنع وروبرك تقييم ذاتي من 100 نقطة.",
    ],
    objectivesEn: [
      "Design an integrated governance program with goals, scope, roles, council, decisions.",
      "Sequence initiatives in a 90-day plan by risk, value, and realistic effort.",
      "Integrate access, privacy, security, retention, sharing, and AI controls in one system.",
      "Define success metrics, audit evidence, and periodic program review.",
      "Present a convincing executive pitch and 100-point self-assessment rubric.",
    ],
    explanationAr: [
      "برنامج الحوكمة (Governance Program) ليس مجلد سياسات، بل نظام تشغيل مستمر: أهداف عمل واضحة كثقة عملاء وقرارات أسرع وامتثال أسواق، نطاق محدد بأهم الأصول والعمليات أولًا، أدوار ومجلس بصلاحية وسجل قرارات، ضوابط متناسبة مع تصنيف، مؤشرات وعتبات وإجراءات، وأدلة مولّدة من عمل يومي. مشروعك الختامي يبني هذا لشركة خيالية تختارها أو لمتجر نور وقد كبر: فروع وبلدان ومنتجات رقمية ونماذج AI، فيظهر تعقيد واقعي بلا تعريض بيانات حقيقية. افترض موارد محدودة وفريقًا صغيرًا؛ برنامج يحتاج جيشًا لا يبدأ أبدًا.",
      "خطة 90 يومًا ترتب بالأثر والخطر: أيام 1-30 تأسيس: جرد أهم أصول ومالكون وتصنيف ومجلس ومؤشرات أساسية وإصلاح خطر صارخ كصلاحيات تصدير واسعة. أيام 31-60 ضوابط: وصول ومراجعة، حقوق وموافقات، احتفاظ وحذف آلي، عقود معالجين وبيانات. أيام 61-90 نضج: جودة SLA واختبارات، أمن وتمرين اختراق، حوكمة AI، لوحة مؤشرات وأدلة تدقيق وعرض إدارة. كل مبادرة بمالك وجهد تقديري ومؤشر نجاح واعتماد على غيرها؛ خطة بلا موارد ومواعيد أمنية مكتوبة بصيغة جدول.",
      "التقييم بروبرك 100 نقطة: أساس جرد وتصنيف ونسب وأدوار 20، جودة وSLA وعقود بيانات 15، وصول وأمن وDLP واستجابة اختراق 20، خصوصية وحقوق وموافقة وقوانين أسواق 20، احتفاظ ومشاركة ومعالجون 10، حوكمة AI 5، مقاييس ونضج وأدلة وخطة 90 يومًا وعرض 10. قدّم وثيقة برنامج وعرضًا تنفيذيًا قصيرًا وملحق أدلة نموذجية، واذكر صراحة افتراضاتك وما لم تتحقق منه قانونيًا أو تقنيًا وخطوات تحققه. برنامج صادق الحدود أقنع من برنامج يدعي الكمال.",
    ],
    explanationEn: [
      "A governance program is not a policy folder but a continuous operating system: clear business goals like customer trust, faster decisions, market compliance; defined scope starting with key assets and processes; roles and a council with authority and decision log; controls proportionate to classification; metrics, thresholds, actions; evidence generated from daily work. Your capstone builds this for a fictional company you choose or Noor Store grown up: branches, countries, digital products, AI models, showing realistic complexity without exposing real data. Assume limited resources and a small team; a program needing an army never starts.",
      "A 90-day plan sequences by impact and risk: days 1-30 foundation — top-asset inventory, owners, classification, council, baseline metrics, fix a glaring risk like wide export permissions. Days 31-60 controls — access and review, rights and consents, retention and automated deletion, processor and data contracts. Days 61-90 maturity — quality SLAs and tests, security and breach drill, AI governance, metrics dashboard, audit evidence, management presentation. Every initiative has owner, effort estimate, success metric, dependencies; a plan without resources and dates is a wish written as a table.",
      "Assessment by 100-point rubric: foundation inventory/classification/lineage/roles 20, quality/SLA/data contracts 15, access/security/DLP/breach response 20, privacy/rights/consent/market laws 20, retention/sharing/processors 10, AI governance 5, metrics/maturity/evidence/90-day plan/presentation 10. Present a program document, short executive pitch, and sample-evidence appendix, stating plainly your assumptions, what you did not verify legally or technically, and verification steps. A program honest about limits convinces more than one claiming perfection.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: هيكل برنامج حوكمة في صفحة واحدة",
          en: "From zero: governance program structure on one page",
        },
        paragraphs: {
          ar: [
            "ابدأ بصفحة تنفيذية: لماذا البرنامج بلغة عمل، نطاقه، مجلسه، أهم خمسة مخاطر يعالجها، مؤشرات نجاحه، وخطة 90 يومًا بعناوين. إن لم تستطع شرح البرنامج في صفحة، فهو غير مفهوم بما يكفي لتنفيذه. التفاصيل ملاحق بعد الصفحة.",
            "سنبرمج فحص اكتمال برنامج: أقسام مطلوبة ونسبة تغطية، كقائمة تحقق قبل التسليم. غيّر قسمًا إلى ناقص ولاحظ هبوط النسبة: فحص بسيط يمنع نسيان ركن كامل كالاحتفاظ أو AI.",
          ],
          en: [
            "Start with an executive page: why the program in business language, scope, council, top five risks it addresses, success metrics, 90-day plan headlines. If you cannot explain the program on one page, it is not understood enough to execute. Details are appendices after the page.",
            "We program a program-completeness check: required sections and coverage ratio, as a pre-delivery checklist. Mark a section missing and watch the ratio drop: a simple check preventing forgetting a whole pillar like retention or AI.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# فحص اكتمال برنامج حوكمة قبل التسليم\nsections = {\n    'inventory_roles': True, 'classification_lineage': True,\n    'quality_sla_contracts': True, 'access_security': True,\n    'privacy_rights_consent': True, 'retention_sharing': True,\n    'ai_governance': True, 'metrics_audit_plan90': True,\n}\ndone = sum(sections.values())\nprint(f'sections_done={done}/{len(sections)} coverage={done/len(sections):.0%}')\nmissing = [s for s, ok in sections.items() if not ok]\nprint(f'missing={missing}')",
          explanation: {
            ar: "سطرًا سطرًا: (1-6) ثمانية أقسام برنامج مكتملة. (7) عدّ المنجز. (8) نسبة تغطية 100%. (9-10) قائمة ناقص فارغة. فحص كهذا قبل تسليم يمنع برنامجًا قويًا في الأمن منسيًا في حقوق العملاء أو الاحتفاظ.",
            en: "Line by line: (1-6) eight complete program sections. (7) count done. (8) coverage 100%. (9-10) empty missing list. Such a pre-delivery check prevents a program strong in security but forgetful of customer rights or retention.",
          },
          expectedOutput: "sections_done=8/8 coverage=100%\nmissing=[]",
        },
      },
      {
        title: {
          ar: "خطة 90 يومًا بأولويات وجهد واقعي",
          en: "90-day plan with priorities and realistic effort",
        },
        paragraphs: {
          ar: [
            "الجدول التالي هيكل يكيَّف لشركتك الخيالية بمالكين وجهد ومؤشرات. لاحظ البدء بخطر صارخ ومكسب سريع لبناء ثقة، لا بسياسة شاملة تستغرق الربع كله بلا أثر مرئي.",
            "جهد واقعي لفريق صغير: مجلس نصف ساعة شهريًا، مشرف بيانات جزئيًا، ومهندس منصة بساعات أسبوعية محددة. برنامج يفترض وقتًا لا يملكه أحد يموت في الأسبوع الثاني.",
          ],
          en: [
            "The table is a structure adapted to your fictional company with owners, effort, metrics. Notice starting with a glaring risk and quick win to build trust, not a comprehensive policy consuming the whole quarter with no visible effect.",
            "Realistic effort for a small team: council thirty minutes monthly, part-time data steward, platform engineer with defined weekly hours. A program assuming time nobody has dies in week two.",
          ],
        },
        table: {
          title: {
            ar: "قرار: خطة 90 يومًا لبرنامج الحوكمة",
            en: "Decision: 90-day governance program plan",
          },
          headers: {
            ar: ["المرحلة", "مبادرات", "مؤشر نجاح"],
            en: ["Phase", "Initiatives", "Success metric"],
          },
          rows: [
            {
              cellsAr: [
                "أيام 1-30 تأسيس",
                "جرد أهم 20 أصلًا ومالكون وتصنيف ومجلس وإغلاق تصدير واسع",
                "تغطية كتالوج 90% وصلاحيات تصدير مراجعة",
              ],
              cellsEn: [
                "Days 1-30 foundation",
                "Top-20 inventory, owners, classification, council, close wide export",
                "Catalog coverage 90%, export permissions reviewed",
              ],
            },
            {
              cellsAr: [
                "أيام 31-60 ضوابط",
                "مراجعة وصول وحقوق وموافقات واحتفاظ وحذف آلي وعقود معالجين",
                "حقوق في مهلة 100% وحذف مجدول يعمل",
              ],
              cellsEn: [
                "Days 31-60 controls",
                "Access review, rights, consents, retention, automated deletion, processor contracts",
                "Rights on time 100%, scheduled deletion running",
              ],
            },
            {
              cellsAr: [
                "أيام 61-90 نضج",
                "جودة SLA واختبارات وتمرين اختراق وحوكمة AI ولوحة مؤشرات",
                "اختبارات جودة 95% وتمرين موثق بدروس",
              ],
              cellsEn: [
                "Days 61-90 maturity",
                "Quality SLA/tests, breach drill, AI governance, metrics dashboard",
                "Quality tests 95%, documented drill with lessons",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "عرض تنفيذي وروبرك 100 نقطة",
          en: "Executive pitch and 100-point rubric",
        },
        paragraphs: {
          ar: [
            "اعرض البرنامج بلغة إدارة: مخاطر تقل، قرارات تسرع، أسواق تُفتح بامتثال، وكلفة جهد محددة مقابل كلفة حادث واحد أو تقرير خاطئ متكرر. لا تعرض مصطلحات؛ اعرض نتائج وأرقامًا وخطة وطلب قرار محدد: اعتماد مجلس ومالكين وساعات فريق.",
            "روبرك التقييم الذاتي: أساس 20، جودة وعقود 15، وصول وأمن 20، خصوصية وقوانين 20، احتفاظ ومشاركة 10، AI 5، مقاييس وخطة وعرض 10. قيّم بصدق واذكر أدلة كل درجة؛ درجة بلا دليل صفر عمليًا.",
          ],
          en: [
            "Pitch the program in management language: risks reduced, decisions accelerated, markets opened by compliance, defined effort cost versus one incident or repeated wrong report. Do not pitch terminology; pitch outcomes, numbers, plan, and a specific decision request: approve council, owners, team hours.",
            "Self-assessment rubric: foundation 20, quality/contracts 15, access/security 20, privacy/laws 20, retention/sharing 10, AI 5, metrics/plan/pitch 10. Assess honestly, citing evidence per score; a score without evidence is practically zero.",
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: برنامج صغير حي خير من شامل ميت",
            en: "Tip: a small living program beats a comprehensive dead one",
          },
          body: {
            ar: "ابدأ بأهم أصول وأخطر مخاطر وإيقاع مجلس ومؤشرات، ووسّع كل ربع. الحوكمة عادة تشغيل تنمو، لا مشروع وثائق ينتهي بتسليم مجلد.",
            en: "Start with key assets, riskiest gaps, council rhythm, and metrics; expand quarterly. Governance is an operating habit that grows, not a document project ending with folder delivery.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: برنامج بلا مالكين وساعات فريق",
          en: "Mistake: program with no owners or team hours",
        },
        body: {
          ar: "مبادرات بلا مالك وجهد مخصص أمنيات مجدولة. كل مبادرة بمالك وساعات ومؤشر.",
          en: "Initiatives without owner and allocated effort are scheduled wishes. Every initiative: owner, hours, metric.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: البدء بسياسة شاملة بلا مكسب سريع",
          en: "Mistake: starting with comprehensive policy, no quick win",
        },
        body: {
          ar: "ربع كامل بلا أثر مرئي يقتل دعم الإدارة. أصلح خطرًا صارخًا أولًا واعرض النتيجة.",
          en: "A full quarter with no visible effect kills management support. Fix a glaring risk first and show the result.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ادعاء تحقق قانوني لم يحدث",
          en: "Mistake: claiming legal verification that never happened",
        },
        body: {
          ar: "اذكر افتراضاتك وحدود تحققك صراحة وخطوات إغلاقها بمختص. صدق الحدود قوة عرض لا ضعفه.",
          en: "State assumptions and verification limits plainly with specialist closure steps. Honest limits strengthen a pitch, not weaken it.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين ختامي 1: وثيقة برنامج الحوكمة",
          en: "Capstone exercise 1: governance program document",
        },
        prompt: {
          ar: "اكتب وثيقة برنامج كاملة لشركة خيالية: صفحة تنفيذية، جرد وتصنيف ونسب وأدوار، جودة وSLA وعقود، وصول وأمن واستجابة، خصوصية وحقوق وموافقة وقوانين، احتفاظ ومشاركة، AI، مقاييس ونضج وأدلة. اذكر افتراضات وحدود تحقق.",
          en: "Write a complete program document for a fictional company: executive page, inventory/classification/lineage/roles, quality/SLA/contracts, access/security/response, privacy/rights/consent/laws, retention/sharing, AI, metrics/maturity/evidence. State assumptions and verification limits.",
        },
        requirements: {
          ar: [
            "الأقسام الثمانية كلها موجودة بأرقام ومالكين.",
            "حدود تحقق قانوني وتقني صريحة.",
          ],
          en: [
            "All eight sections present with numbers and owners.",
            "Explicit legal and technical verification limits.",
          ],
        },
        hint: {
          ar: "وحّد حزم الوحدات ووسّعها لشركة أكبر؛ لا تبدأ من الصفر ولا تنسخ بلا تكييف.",
          en: "Unify unit packs and scale to a larger company; do not start over or copy without adaptation.",
        },
        solution: {
          language: "bash",
          code: "cat > governance-program.md <<'EOF'\n# Governance Program (fictional company)\nExecutive page: trust, faster decisions, market compliance\n1 Inventory/roles/classification/lineage (top assets, owners)\n2 Quality SLA + data contracts + tests\n3 Access/security/DLP + breach plan + drill\n4 Privacy/rights/consent + market-law matrix (verify current law)\n5 Retention schedule + sharing/processors DPA\n6 AI governance: datasheets, model cards, fairness, off-switch\n7 Metrics dashboard + maturity + audit evidence\nAssumptions/limits: legal periods unverified -> specialist review\nEOF\ncat governance-program.md",
          explanation: {
            ar: "وثيقة بهذا الهيكل والأدلة برنامج قابل للتنفيذ والتدقيق، لا مجلد سياسات للرف.",
            en: "A document with this structure and evidence is an executable, auditable program, not a shelf policy folder.",
          },
        },
      },
      {
        title: {
          ar: "تمرين ختامي 2: خطة 90 يومًا وعرض وتقييم ذاتي",
          en: "Capstone exercise 2: 90-day plan, pitch, self-assessment",
        },
        prompt: {
          ar: "قدّم خطة 90 يومًا بثلاث مراحل ومبادرات ومالكين وجهد ومؤشرات، وعرضًا تنفيذيًا من فقرة تطلب قرارًا محددًا، وتقييمًا ذاتيًا بروبرك 100 نقطة بأدلة لكل قسم.",
          en: "Present a 90-day plan in three phases with initiatives, owners, effort, metrics; a one-paragraph executive pitch requesting a specific decision; and self-assessment on the 100-point rubric with evidence per section.",
        },
        requirements: {
          ar: [
            "خطة بمراحل ومالكين وجهد ومؤشرات.",
            "روبرك مجموعها 100 بأدلة لا درجات مجردة.",
          ],
          en: [
            "Plan with phases, owners, effort, metrics.",
            "Rubric totaling 100 with evidence, not bare scores.",
          ],
        },
        hint: {
          ar: "اربط كل مرحلة بمؤشر لوحة حوكمة يتحسن بنهايتها.",
          en: "Tie each phase to a governance-dashboard metric improving by its end.",
        },
        solution: {
          language: "bash",
          code: "cat > plan90-rubric.txt <<'EOF'\nDays1-30 foundation: inventory/owners/classification/council (steward 6h/wk)\nDays31-60 controls: access review/rights/retention/DPA (platform 4h/wk)\nDays61-90 maturity: quality SLA/drill/AI cards/dashboard (analyst 4h/wk)\nPitch: approve council+owners+hours; cut leak risk, speed decisions\nRubric: foundation20 quality15 access20 privacy20 retention10 ai5 metrics10 = 100\nEOF\ncat plan90-rubric.txt",
          explanation: {
            ar: "خطة وعرض وروبرك بهذا الترابط تختم الكورس ببرنامج يُعتمد ويُنفذ ويُقاس.",
            en: "Plan, pitch, and rubric this connected close the course with a program approved, executed, and measured.",
          },
        },
      },
    ],
    takeawaysAr: [
      "برنامج حوكمة نظام تشغيل مستمر بأهداف ومجلس وضوابط ومؤشرات وأدلة.",
      "خطة 90 يومًا: تأسيس ثم ضوابط ثم نضج، بمكسب سريع وخطر صارخ أولًا.",
      "كل مبادرة بمالك وجهد واقعي ومؤشر نجاح واعتماد واضح.",
      "روبرك 100 نقطة بأدلة لكل درجة وحدود تحقق صريحة.",
      "برنامج صغير حي يتوسع ربعيًا خير من شامل ميت.",
    ],
    takeawaysEn: [
      "Governance program is a continuous operating system: goals, council, controls, metrics, evidence.",
      "90-day plan: foundation, controls, maturity, with quick win and glaring risk first.",
      "Every initiative with owner, realistic effort, success metric, clear dependency.",
      "100-point rubric with evidence per score and explicit verification limits.",
      "A small living program expanding quarterly beats a comprehensive dead one.",
    ],
    glossary: [
      {
        term: "برنامج الحوكمة (Governance Program)",
        definition: {
          ar: "نظام تشغيل مستمر بأهداف وأدوار وضوابط ومؤشرات وأدلة لحوكمة البيانات.",
          en: "Continuous operating system with goals, roles, controls, metrics, evidence for data governance.",
        },
      },
      {
        term: "خطة 90 يومًا (90-Day Plan)",
        definition: {
          ar: "تسلسل مبادرات بمراحل ومالكين وجهد ومؤشرات نجاح لربع أول.",
          en: "Sequenced initiatives in phases with owners, effort, success metrics for a first quarter.",
        },
      },
      {
        term: "روبرك التقييم (Assessment Rubric)",
        definition: {
          ar: "معايير درجات موزعة بأدلة لتقييم عمل بموضوعية وشفافية.",
          en: "Distributed scoring criteria with evidence for objective transparent assessment.",
        },
      },
      {
        term: "عرض تنفيذي (Executive Pitch)",
        definition: {
          ar: "تقديم قصير بلغة نتائج ومخاطر وكلفة يطلب قرارًا محددًا.",
          en: "Short presentation in outcome, risk, and cost language requesting a specific decision.",
        },
      },
      {
        term: "مكسب سريع (Quick Win)",
        definition: {
          ar: "إصلاح خطر واضح بأثر مرئي سريع يبني ثقة لبرنامج أطول.",
          en: "Fixing a clear risk with fast visible effect building trust for a longer program.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# روبرك ختامي سريع\nrubric = {'foundation':20,'quality':15,'access':20,'privacy':20,'retention':10,'ai':5,'metrics':10}\nprint(f\"total={sum(rubric.values())}\")",
    quiz: [
      {
        questionAr:
          "برنامج حوكمة يبدأ بسياسة شاملة ربعًا كاملًا بلا أثر مرئي. الخلل؟",
        questionEn:
          "Governance program starts with comprehensive policy for a full quarter, no visible effect. The flaw?",
        optionsAr: [
          "لا خلل، ولو تعارض ذلك مع غرض الجمع الأصلي، دون قياس أثره على العملاء أو الفرق",
          "لا مكسب سريع ولا إصلاح خطر صارخ؛ دعم الإدارة يموت قبل الأثر",
          "سياسة قصيرة",
          "مجلس صغير",
        ],
        optionsEn: [
          "No flaw, even if it conflicts with the original collection purpose, without measuring impact on customers or teams",
          "No quick win or glaring-risk fix; management support dies before effect",
          "Policy too short",
          "Council too small",
        ],
        answer: 1,
        explanationAr: "ابدأ بخطر واضح ونتيجة مرئية ثم وسّع النظام.",
        explanationEn:
          "Start with clear risk and visible result, then expand the system.",
      },
      {
        questionAr: "مبادرة في خطة 90 يومًا بلا مالك ولا ساعات فريق. تقييمها؟",
        questionEn:
          "90-day initiative with no owner or team hours. Assessment?",
        optionsAr: [
          "خطة محكمة، دون قياس أثره على العملاء أو الفرق، لأن الأداة وحدها تضمن النتيجة دائمًا",
          "أمنية مجدولة؛ مالك وجهد واقعي ومؤشر شروط تنفيذ",
          "أتمتة كاملة",
          "نضج محسّن",
        ],
        optionsEn: [
          "Solid plan, without measuring impact on customers or teams, because the tool alone always guarantees the outcome",
          "Scheduled wish; owner, realistic effort, metric are execution conditions",
          "Full automation",
          "Optimized maturity",
        ],
        answer: 1,
        explanationAr: "الموارد والمساءلة ما يحول جدولًا إلى برنامج.",
        explanationEn:
          "Resources and accountability turn a table into a program.",
      },
      {
        questionAr: "درجة روبرك عالية بلا دليل مذكور. قيمتها العملية؟",
        questionEn:
          "High rubric score with no cited evidence. Practical value?",
        optionsAr: [
          "كاملة، لأن الأداة وحدها تضمن النتيجة دائمًا",
          "صفر عمليًا؛ درجة بأدلة أو ادعاء",
          "نصف درجة",
          "تُضاعف",
        ],
        optionsEn: [
          "Full, because the tool alone always guarantees the outcome",
          "Practically zero; score with evidence or it is a claim",
          "Half score",
          "Doubled",
        ],
        answer: 1,
        explanationAr: "أدلة حية شرط مصداقية أي تقييم حوكمة.",
        explanationEn:
          "Living evidence is the credibility condition of any governance assessment.",
      },
      {
        questionAr: "أفضل ختام لعرض برنامج حوكمة على إدارة؟",
        questionEn:
          "Best close for pitching a governance program to management?",
        optionsAr: [
          "مصطلحات كثيرة",
          "طلب قرار محدد: اعتماد مجلس ومالكين وساعات، بنتائج ومخاطر وكلفة واضحة",
          "وعد كمال بلا حدود",
          "تأجيل القرار سنة",
        ],
        optionsEn: [
          "Many terms",
          "Specific decision request: approve council, owners, hours, with clear outcomes, risks, cost",
          "Promise perfection without limits",
          "Postpone decision a year",
        ],
        answer: 1,
        explanationAr: "عرض تنفيذي ينتهي بقرار قابل للاعتماد والتنفيذ والقياس.",
        explanationEn:
          "Executive pitch ends with an approvable, executable, measurable decision.",
      },
    ],
  },
];
