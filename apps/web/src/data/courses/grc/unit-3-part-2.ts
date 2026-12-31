import type { CourseLesson } from "@/data/course-types";

export const grcUnit3LessonsPart2: CourseLesson[] = [
  {
    slug: "audit-evidence-lifecycle",
    titleAr:
      "التدقيق والأدلة: دورة حياة التدقيق من التخطيط إلى إغلاق الملاحظات",
    titleEn:
      "Audit and Evidence: The Audit Lifecycle from Planning to Closing Findings",
    summaryAr:
      "التدقيق (Audit) فحص مستقل منهجي بأدلة وعينات، لا تفتيش مفاجئ للعقاب ولا مسرح وثائق. في هذا الدرس تتعلم دورة حياة تدقيق كاملة: تخطيط ونطاق ومعايير وجمع أدلة وعينات وملاحظات وتصنيف خطورة وخطة تصحيح ومتابعة إغلاق، وتجهز متجر نور لتدقيق داخلي وخارجي بأدلة طبيعية مستمرة.",
    summaryEn:
      "An audit is a systematic independent examination with evidence and samples, not a surprise punishment inspection nor document theater. In this lesson you learn the full audit lifecycle: planning, scope, criteria, evidence collection, sampling, findings, severity rating, corrective plan, and closure follow-up, preparing Noor Store for internal and external audit with continuous natural evidence.",
    duration: "85 دقيقة",
    source: "https://www.theiia.org/en/standards/",
    prerequisitesAr: ["دروس الأطر وSOC 2 والموردين وسجلات الوحدة الأولى."],
    prerequisitesEn: [
      "Framework, SOC 2, and supplier lessons and unit-one registers.",
    ],
    objectivesAr: [
      "شرح دورة حياة تدقيق بمراحلها من تخطيط لإغلاق ملاحظات.",
      "التمييز بين معايير تدقيق وأدلة وعينة وملاحظة وسبب جذري.",
      "جمع أدلة طبيعية مستمرة وتجهيز عينات دون تصنيع بأثر رجعي.",
      "تصنيف ملاحظات بخطورة وخطة تصحيح بمالك وموعد ودليل إغلاق.",
      "التعامل مهنيًا مع مدقق: نطاق واضح وردود صادقة وخلاف موثق بأدلة.",
    ],
    objectivesEn: [
      "Explain the audit lifecycle stages from planning to closing findings.",
      "Distinguish audit criteria, evidence, sample, finding, and root cause.",
      "Collect continuous natural evidence and prepare samples without backdated manufacturing.",
      "Rate findings by severity with corrective plan, owner, date, closure evidence.",
      "Deal professionally with an auditor: clear scope, honest answers, evidence-based documented disagreement.",
    ],
    explanationAr: [
      "التدقيق (Audit) فحص مستقل منهجي يقارن واقعًا بمعايير (Criteria) متفق عليها — سياساتنا، ISO 27001، SOC 2، PCI — ويبني حكمه على أدلة (Evidence) وعينات (Samples) لا انطباعات. أنواعه: داخلي من خط ثالث أو من يملك استقلالًا نسبيًا داخل شركة صغيرة، وخارجي من جهة اعتماد أو مدقق SOC 2 أو مقيّم PCI، وتدقيق عميل أو مورد. هدفه تأكيد وتحسين: هل الضوابط مصممة جيدًا؟ هل تعمل فعلًا باستمرار؟ أين الفجوات وخطورتها؟ مدقق جيد خصم للغموض لا للأشخاص.",
      "دورة حياة التدقيق: تخطيط يحدد نطاقًا وأهدافًا ومعايير وفترة وجدولًا وطلبات أدلة أولية؛ اجتماع افتتاحي يوضح قواعد؛ جمع أدلة بمقابلات ووثائق وسجلات أنظمة وملاحظة مباشرة وإعادة تنفيذ عينة كاختبار استعادة؛ تحليل وعينات عبر الفترة لا يوم واحد؛ ملاحظات (Findings) بصيغة معيار وواقع وأثر وسبب؛ تقرير برأي وتصنيف خطورة؛ رد إدارة وخطة تصحيح بمالكين ومواعيد؛ متابعة إغلاق بدليل تنفيذ فعلي لا وعد. ملاحظة بلا أثر وسبب جذري (Root Cause) تُصلح عرضًا ويتكرر؛ اسأل لماذا حدث خمس مرات بعمق عملي.",
      "أدلة قوية طبيعية مستمرة: تذاكر وصول، سجلات أنظمة مختومة بوقت، تقارير آلية، محاضر قرارات، تقارير مراجعة دورية. أدلة ضعيفة: تأكيد شفهي، لقطة شاشة بلا تاريخ أو سياق، وثيقة صُنعت ليلة تدقيق. جهّز ملف أدلة منظمًا بضابط وفترة ومالك طوال السنة، وستتحول زيارة مدقق من أزمة بحث إلى عينات سريعة. وإن اختلفت مع ملاحظة، رد بأدلة وسياق موثق واحترام؛ خلاف مهني موثق مشروع، وإخفاء أو تجميل واقع احتيال يهدم كل ثقة.",
    ],
    explanationEn: [
      "An audit is a systematic independent examination comparing reality with agreed criteria — our policies, ISO 27001, SOC 2, PCI — building judgment on evidence and samples, not impressions. Types: internal, from line three or whoever holds relative independence in a small company; external, from a certification body, SOC 2 auditor, or PCI assessor; and customer or supplier audit. Its goal is assurance and improvement: are controls well designed? Do they truly operate consistently? Where are gaps and their severity? A good auditor opposes ambiguity, not people.",
      "The audit lifecycle: planning defining scope, objectives, criteria, period, schedule, initial evidence requests; an opening meeting clarifying rules; evidence collection via interviews, documents, system logs, direct observation, and re-performing a sample such as a restore test; analysis and sampling across the period, not one day; findings phrased as criteria, condition, effect, cause; a report with opinion and severity ratings; management response and corrective plan with owners and dates; closure follow-up with actual execution evidence, not promises. A finding without effect and root cause fixes a symptom that recurs; ask why it happened, repeatedly, to practical depth.",
      "Strong evidence is natural and continuous: access tickets, timestamped system logs, automated reports, decision minutes, periodic review reports. Weak evidence: verbal assurance, an undated context-free screenshot, a document manufactured audit eve. Keep an evidence file organized by control, period, and owner all year, and an auditor visit turns from search crisis into quick sampling. If you disagree with a finding, respond with evidence, documented context, and respect; documented professional disagreement is legitimate, hiding or beautifying reality is fraud destroying all trust.",
    ],
    sections: [
      {
        title: {
          ar: "تخطيط تدقيق داخلي لمتجر نور في صفحة",
          en: "Planning a Noor Store internal audit on one page",
        },
        paragraphs: {
          ar: [
            "خطة تدقيق ربع سنوية داخلية: نطاق ضوابط وصول ونسخ وموردين حرجين، معايير سياساتنا وجدول ربطنا، فترة آخر ربع سنة، عينات: عشرة منح وصول وخمسة إلغاءات مغادرين وثلاثة اختبارات استعادة ومراجعتا حسابات، ومدقق داخلي لا ينفذ هذه الضوابط بنفسه أو مراجع خارجي جزئي لاستقلال أعلى. جدول طلبات أدلة قبل أسبوعين لا مفاجأة صباح تدقيق.",
            "اجتماع افتتاحي قصير: هدف تحسين لا صيد أخطاء أشخاص، وقواعد أدلة ومواعيد وردود. خوف الموظفين من تدقيق عقابي يخفي واقعًا يحتاج إصلاحًا.",
          ],
          en: [
            "Quarterly internal audit plan: scope of access, backup, and critical-supplier controls; criteria our policies and mapping table; period last quarter; samples: ten access grants, five leaver revocations, three restore tests, two account reviews; internal auditor who does not implement these controls, or a part-time external reviewer for higher independence. Evidence request list two weeks ahead, not an audit-morning surprise.",
            "Short opening meeting: improvement goal, not hunting people's errors; evidence, timing, and response rules. Staff fear of punitive audit hides reality needing repair.",
          ],
        },
        code: {
          language: "csv",
          snippet:
            "# خطة تدقيق داخلي متجر نور: نطاق ومعايير وعينات ومدقق\narea,criteria,period,sample,auditor\nAccess control,Policy + CTRL-01 MFA,Last quarter,10 grants + 5 leavers,External reviewer\nBackup,Policy + CTRL-02,Last quarter,3 restore tests,External reviewer\nCritical suppliers,CTRL mapping + contracts,Last 6 months,2 suppliers evidence,IT Manager (not owner)",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2) أعمدة الخطة. (3) وصول بعينات منح ومغادرين ومراجع مستقل. (4) نسخ باختبارات استعادة معاد تنفيذ عينة منها. (5) موردون حرجون بمدقق ليس مالك العلاقة؛ استقلال نسبي موثق.",
            en: "Line by line: (1) comment. (2) plan columns. (3) access with grant/leaver samples and independent reviewer. (4) backup with restore tests, a sample re-performed. (5) critical suppliers audited by someone not the relationship owner; documented relative independence.",
          },
          expectedOutput:
            "Audit plan ready: 3 areas, samples defined, independence noted",
        },
      },
      {
        title: {
          ar: "ملاحظة مكتوبة جيدًا وخطة تصحيح تغلق فعلًا",
          en: "A well-written finding and a corrective plan that truly closes",
        },
        paragraphs: {
          ar: [
            "ملاحظة ضعيفة: «الوصول يحتاج تحسينًا». ملاحظة قوية: معيار — سياستنا إلغاء وصول مغادر خلال يوم عمل؛ واقع — عينة خمسة مغادرين فيها حسابان فعالان بعد أسبوع؛ أثر — وصول غير مصرح محتمل لبيانات عملاء؛ سبب جذري — لا تذكرة مغادرة تربط موارد بشرية بتقنية؛ خطورة عالية. خطة تصحيح: إلغاء فوري، تذكرة مغادرة إلزامية بموافقة مدير وتنبيه، مراجعة شهرية حسابات مقابل موظفين، مالك مدير تقنية، موعد أسبوعان، دليل إغلاق تقرير حسابات صفر مغادرين فعالين وعينة شهر تالٍ نظيفة.",
            "تصنيف خطورة بأثر واحتمال وتكرار: ملاحظة متكررة من تدقيق سابق تتصاعد خطورتها لأن منظومة تصحيح نفسها فشلت.",
          ],
          en: [
            "Weak finding: 'access needs improvement'. Strong finding: criteria — our policy revokes leaver access within one business day; condition — sample of five leavers has two accounts active after a week; effect — possible unauthorized customer-data access; root cause — no leaver ticket linking HR to IT; severity high. Corrective plan: immediate revocation, mandatory leaver ticket with manager approval and alert, monthly account-vs-staff review, owner IT manager, due two weeks, closure evidence an account report with zero active leavers and a clean next-month sample.",
            "Severity by impact, likelihood, and recurrence: a repeat finding from a prior audit escalates because the correction system itself failed.",
          ],
        },
        table: {
          title: {
            ar: "قرار: دليل قوي أم ضعيف لهذا الضابط؟",
            en: "Decision: strong or weak evidence for this control?",
          },
          headers: {
            ar: ["الدليل", "الحكم", "لماذا"],
            en: ["Evidence", "Verdict", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تذاكر منح وصول بموافقة مدير عبر ربع سنة",
                "قوي",
                "طبيعي مستمر مختوم بوقت ومسؤول",
              ],
              cellsEn: [
                "Access-grant tickets with manager approval across a quarter",
                "Strong",
                "Natural, continuous, timestamped, accountable",
              ],
            },
            {
              cellsAr: [
                "تأكيد شفهي أن MFA مفعّل للجميع",
                "ضعيف",
                "ادعاء بلا أثر قابل فحص أو عينة",
              ],
              cellsEn: [
                "Verbal assurance MFA is enabled for everyone",
                "Weak",
                "Claim with no inspectable trace or sample",
              ],
            },
            {
              cellsAr: [
                "لقطة شاشة إعدادات بلا تاريخ أو حسابات",
                "ضعيف",
                "سياق مفقود ولحظة واحدة لا فترة",
              ],
              cellsEn: [
                "Settings screenshot with no date or accounts",
                "Weak",
                "Missing context, one moment not a period",
              ],
            },
            {
              cellsAr: [
                "تقرير آلي شهري حسابات بلا MFA عبر سنة",
                "قوي",
                "استمرارية فترة وعينات قابلة مقارنة",
              ],
              cellsEn: [
                "Monthly automated report of accounts without MFA over a year",
                "Strong",
                "Period continuity, comparable samples",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ملف أدلة طوال السنة يلغي أزمة تدقيق",
            en: "Tip: a year-round evidence file cancels audit crisis",
          },
          body: {
            ar: "مجلد منظم بضابط وفترة ومالك تُحفظ فيه الأدلة الطبيعية أولًا بأول؛ يوم تدقيق عينات سريعة لا بحث محموم وتصنيع مذعور.",
            en: "A folder organized by control, period, owner storing natural evidence as it occurs; audit day becomes quick sampling, not frantic searching and panicked manufacturing.",
          },
        },
      },
      {
        title: {
          ar: "متابعة إغلاق: لا تُغلق ملاحظة بوعد",
          en: "Closure follow-up: a finding never closes on a promise",
        },
        paragraphs: {
          ar: [
            "سجل ملاحظات بمالك وموعد وخطورة وحالة ودليل إغلاق مطلوب، وتقرير شهري للمالكة بملاحظات عالية متأخرة. إغلاق بفحص دليل تنفيذ وعينة لاحقة نظيفة حيث يلزم، لا ببريد «تم الإصلاح». ملاحظة عالية تتجاوز موعدها تتصاعد لمالكة بقرار موارد أو قبول خطر موثق؛ صمت عن تأخرها قبول صامت تعلمنا رفضه.",
            "تحليل اتجاهات ملاحظات عبر تدقيقات يكشف سببًا جذريًا منظوميًا: مغادرون متكررون يعني عملية موارد بشرية، لا أفراد مهملين متعاقبين.",
          ],
          en: [
            "A findings register with owner, date, severity, status, and required closure evidence, plus a monthly owner report on late high findings. Closure by examining execution evidence and a clean later sample where needed, not an 'fixed' email. A high finding passing its date escalates to the owner for a resource decision or documented risk acceptance; silence about its lateness is the silent acceptance we learned to refuse.",
            "Trend analysis of findings across audits reveals systemic root causes: repeated leaver issues mean an HR process problem, not successive careless individuals.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# سجل ملاحظات تدقيق متجر نور: متأخر عالٍ يتصاعد للمالكة\nfindings = [\n    ('F-01 leaver access', 'High', 20, False),   # الاسم، خطورة، أيام تأخر، أغلق؟\n    ('F-02 log review gap', 'Medium', 5, False),\n    ('F-03 backup evidence', 'High', 0, True),\n]\nfor name, sev, late, closed in findings:\n    if closed:\n        print(f'{name}: CLOSED with evidence')\n    elif sev == 'High' and late > 0:\n        print(f'{name}: ESCALATE to owner, {late}d late')\n    else:\n        print(f'{name}: open, {late}d late')",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2-6) ملاحظات بخطورة وتأخر وإغلاق. (7) حلقة متابعة. (8-9) مغلقة بدليل. (10-11) عالية متأخرة تتصاعد للمالكة. (12-13) مفتوحة عادية بمتابعة؛ لا إغلاق بوعد في هذا السجل.",
            en: "Line by line: (1) comment. (2-6) findings with severity, lateness, closure. (7) follow-up loop. (8-9) closed with evidence. (10-11) late high escalates to owner. (12-13) ordinary open tracked; no promise-closure in this register.",
          },
          expectedOutput:
            "F-01 leaver access: ESCALATE to owner, 20d late\nF-02 log review gap: open, 5d late\nF-03 backup evidence: CLOSED with evidence",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تدقيق صيد أخطاء أشخاص وعقاب",
          en: "Mistake: audit as hunting people's errors for punishment",
        },
        body: {
          ar: "خوف يخفي واقعًا ويمنع تحسينًا. تدقيق ناضج خصم غموض وفجوات منظومة لا أشخاص يبلغون بصدق.",
          en: "Fear hides reality and blocks improvement. Mature audit opposes ambiguity and system gaps, not honestly reporting people.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إغلاق ملاحظة ببريد «تم الإصلاح»",
          en: "Mistake: closing a finding on a 'fixed' email",
        },
        body: {
          ar: "إغلاق بدليل تنفيذ وعينة لاحقة نظيفة؛ وعد بلا أثر قابل فحص يعيد الملاحظة تدقيقًا قادمًا أشد.",
          en: "Closure needs execution evidence and a clean later sample; a promise without inspectable trace returns harsher next audit.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أدلة مصنوعة ليلة تدقيق بأثر رجعي",
          en: "Mistake: evidence manufactured audit eve, backdated",
        },
        body: {
          ar: "توارخ وعينات فترة تكشف تصنيعًا وتهدم ثقة بكل ملفك. أدلة طبيعية مستمرة طوال سنة أو اعتراف بفجوة وخطة.",
          en: "Timestamps and period samples expose manufacturing and destroy trust in your whole file. Continuous natural evidence all year, or admit the gap with a plan.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة تدقيق داخلي وملاحظة قوية",
          en: "Exercise: internal audit plan and a strong finding",
        },
        prompt: {
          ar: "اكتب خطة تدقيق لثلاثة مجالات بمعايير وفترة وعينات ومدقق مستقل نسبيًا، وملاحظة قوية واحدة بمعيار وواقع وأثر وسبب جذري وخطورة وخطة تصحيح ودليل إغلاق.",
          en: "Write an audit plan for three areas with criteria, period, samples, relatively independent auditor, and one strong finding with criteria, condition, effect, root cause, severity, corrective plan, closure evidence.",
        },
        requirements: {
          ar: [
            "خطة بعينات فترة لا يوم واحد.",
            "ملاحظة بأربعة عناصر وسبب جذري منظومي.",
            "خطة تصحيح بمالك وموعد ودليل إغلاق.",
          ],
          en: [
            "Plan with period samples, not one day.",
            "Finding with four elements and systemic root cause.",
            "Corrective plan with owner, date, closure evidence.",
          ],
        },
        hint: {
          ar: "ملاحظة قوية تجيب: مقارنة بماذا؟ ما الواقع؟ فماذا؟ لماذا حدث؟",
          en: "A strong finding answers: compared to what? what is reality? so what? why did it happen?",
        },
        solution: {
          language: "csv",
          code: "area,criteria,period,sample,auditor\nSupplier evidence,Contracts + mapping,Last 6 months,2 critical suppliers,Reviewer not relationship owner\nFinding F-01,Leaver revocation policy,Sample 5 leavers,2 active after week,High severity",
          explanation: {
            ar: "سطر خطة وسطر ملاحظة بداية؛ أكمل مجالات وملاحظة بأثر وسبب وخطة.",
            en: "One plan row and one finding row to start; complete areas and finding with effect, cause, plan.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ملف أدلة سنة لخمسة ضوابط",
          en: "Exercise: a year evidence file for five controls",
        },
        prompt: {
          ar: "صمم هيكل ملف أدلة لخمسة ضوابط: ضابط ومالك ودليل طبيعي وتكرار ومكان حفظ وعينة مدقق محتملة، بحيث لا يُصنع شيء ليلة تدقيق.",
          en: "Design an evidence-file structure for five controls: control, owner, natural evidence, frequency, storage, likely auditor sample — so nothing is manufactured audit eve.",
        },
        requirements: {
          ar: [
            "خمسة ضوابط بأدلة طبيعية مستمرة.",
            "عينة محتملة محددة لكل ضابط.",
            "مالك ومكان حفظ وتكرار صريح.",
          ],
          en: [
            "Five controls with continuous natural evidence.",
            "Likely sample defined per control.",
            "Explicit owner, storage, frequency.",
          ],
        },
        hint: {
          ar: "اسأل: ما أثر تنفيذ هذا الضابط الطبيعي الذي يبقى؟",
          en: "Ask: what natural trace does executing this control leave behind?",
        },
        solution: {
          language: "csv",
          code: "control,owner,evidence,frequency,storage,likely_sample\nCTRL-01 MFA,IT Manager,Monthly MFA account report,Monthly,GRC evidence/MFA,3 months reports\nCTRL-02 Backup,IT Manager,Backup log + restore report,Weekly/quarterly,GRC evidence/Backup,3 restore tests",
          explanation: {
            ar: "سطران بأدلة مستمرة وعينات متوقعة؛ أكمل ثلاثة ضوابط أخرى.",
            en: "Two rows with continuous evidence and expected samples; complete three more controls.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تدقيق فحص مستقل بمعايير وأدلة وعينات فترة لا انطباعات.",
      "دورة حياة: تخطيط وجمع وملاحظات وتقرير وتصحيح ومتابعة إغلاق بدليل.",
      "ملاحظة قوية معيار وواقع وأثر وسبب جذري وخطورة وخطة بمالك وموعد.",
      "أدلة طبيعية مستمرة طوال سنة تلغي أزمة وتصنيع ليلة تدقيق.",
    ],
    takeawaysEn: [
      "Audit is independent examination by criteria, evidence, period samples — not impressions.",
      "Lifecycle: plan, collect, findings, report, correct, closure follow-up with evidence.",
      "A strong finding: criteria, condition, effect, root cause, severity, plan with owner and date.",
      "Continuous natural evidence all year cancels audit-eve crisis and manufacturing.",
    ],
    glossary: [
      {
        term: "Audit criteria",
        termAr: "معايير التدقيق",
        definition: {
          ar: "مرجع مقارنة واقع به كسياسات أو ISO أو SOC 2 أو PCI متفق عليه قبل فحص.",
          en: "Reference reality is compared against — policies, ISO, SOC 2, PCI — agreed before examination.",
        },
      },
      {
        term: "Evidence",
        termAr: "الدليل",
        definition: {
          ar: "أثر قابل فحص يثبت تصميم ضابط أو تشغيله كتذكرة وسجل وتقرير آلي.",
          en: "Inspectable trace proving control design or operation: ticket, log, automated report.",
        },
      },
      {
        term: "Sample",
        termAr: "العينة",
        definition: {
          ar: "جزء مختار عبر فترة يمثل تشغيل ضابط ويبني حكم مدقق عليه.",
          en: "Selected part across a period representing control operation, grounding auditor judgment.",
        },
      },
      {
        term: "Finding",
        termAr: "الملاحظة",
        definition: {
          ar: "فجوة موثقة بمعيار وواقع وأثر وسبب وخطورة وخطة تصحيح ومتابعة إغلاق.",
          en: "Documented gap with criteria, condition, effect, cause, severity, corrective plan, closure follow-up.",
        },
      },
      {
        term: "Root cause",
        termAr: "السبب الجذري",
        definition: {
          ar: "سبب منظومي أعمق من عرض ظاهر، إصلاحه يمنع تكرار ملاحظة.",
          en: "Systemic cause deeper than visible symptom; fixing it prevents finding recurrence.",
        },
      },
    ],
    code: "# دورة تدقيق\nprint('plan -> evidence -> findings -> correct -> close with proof')",
    quiz: [
      {
        questionAr: "ما عناصر ملاحظة تدقيق قوية كاملة؟",
        questionEn: "Elements of a complete strong audit finding?",
        optionsAr: [
          "معيار وواقع وأثر وسبب جذري وخطورة وخطة تصحيح",
          "رأي مدقق عام واسم موظف مسؤول فقط، بصرف النظر تمامًا عن حجم الخطر الحقيقي أو أثره على استمرار العمل",
          "لقطة شاشة واحدة وتاريخ زيارة مدقق",
          "قائمة ضوابط طويلة بلا عينات أو فترة",
        ],
        optionsEn: [
          "Criteria, condition, effect, root cause, severity, corrective plan",
          "Auditor's general opinion and a responsible employee name only, regardless of the real size of the risk or its actual effect on business continuity",
          "One screenshot and the auditor visit date",
          "A long control list with no samples or period",
        ],
        answer: 0,
        explanationAr:
          "ملاحظة كاملة تقارن بمعيار وتشرح أثرًا وسببًا وتقود إصلاحًا يغلق بدليل.",
        explanationEn:
          "A complete finding compares to criteria, explains effect and cause, leads repair closing with evidence.",
      },
      {
        questionAr: "دليل تشغيل ضابط أقوى عند مدقق نوع ثانٍ؟",
        questionEn:
          "Strongest control-operation evidence for a Type II auditor?",
        optionsAr: [
          "تأكيد شفهي من مالك ضابط بثقة عالية، دون أي حاجة لتوثيق القرار أو تعيين مالك مسؤول أو موعد للمراجعة",
          "تقارير آلية شهرية وتذاكر عبر فترة الفحص كلها",
          "وثيقة سياسة موقعة قبل سنوات طويلة",
          "لقطة إعدادات حديثة بلا تاريخ أو حسابات",
        ],
        optionsEn: [
          "Verbal assurance from the control owner, highly confident, with no need to document the decision, assign an accountable owner, or set a review date",
          "Monthly automated reports and tickets across the whole examination period",
          "A policy document signed many years ago",
          "A recent settings screenshot with no date or accounts",
        ],
        answer: 1,
        explanationAr:
          "استمرارية فترة وعينات طبيعية مختومة بوقت هي قلب إثبات تشغيل.",
        explanationEn:
          "Period continuity and natural timestamped samples are operating proof's heart.",
      },
      {
        questionAr: "ملاحظة عالية متأخرة عشرين يومًا عن موعد تصحيحها. التصرف؟",
        questionEn:
          "A high finding is twenty days past its correction date. Action?",
        optionsAr: [
          "إغلاقها لأن وقتًا طويلًا مر عليها أصلًا",
          "خفض خطورتها تلقائيًا مع مرور الوقت وحده",
          "تصعيد لمالكة بقرار موارد أو قبول خطر موثق وموعد جديد",
          "حذفها من سجل ملاحظات قبل تدقيق قادم، لأن المظهر العام يبدو مطمئنًا بما يكفي ولا يستدعي تحققًا إضافيًا",
        ],
        optionsEn: [
          "Close it because a long time has passed anyway",
          "Automatically lower its severity with time alone",
          "Escalate to owner for resource decision or documented risk acceptance and new date",
          "Delete it from the findings register before next audit, because the general appearance seems reassuring enough and needs no further verification",
        ],
        answer: 2,
        explanationAr: "تأخر عالٍ قرار مالك صريح لا صمت ولا إغلاق بوعد أو زمن.",
        explanationEn:
          "Late high severity needs an explicit owner decision, not silence or closure by promise or time.",
      },
      {
        questionAr: "اختلفت مع ملاحظة مدقق وتملك سياقًا موثقًا. التعامل المهني؟",
        questionEn:
          "You disagree with an auditor finding and hold documented context. Professional handling?",
        optionsAr: [
          "إخفاء أدلة مؤيدة للملاحظة عن المدقق",
          "مهاجمة كفاءة المدقق أمام فريق العمل",
          "قبول شكلي ثم تجاهل خطة تصحيح كليًا",
          "رد بأدلة وسياق موثق واحترام وطلب إعادة نظر",
        ],
        optionsEn: [
          "Hide evidence supporting the finding from the auditor",
          "Attack the auditor's competence before the team",
          "Formally accept, then wholly ignore the corrective plan",
          "Respond with evidence, documented context, respect; request reconsideration",
        ],
        answer: 3,
        explanationAr:
          "خلاف موثق بأدلة مشروع؛ إخفاء وتجميل واقع احتيال يهدم ثقة.",
        explanationEn:
          "Evidence-documented disagreement is legitimate; hiding and beautifying reality is trust-destroying fraud.",
      },
    ],
  },
  {
    slug: "metrics-kris-reporting",
    titleAr:
      "المؤشرات ومؤشرات المخاطر الرئيسية وتقارير الإدارة (Metrics and KRIs)",
    titleEn: "Metrics, Key Risk Indicators, and Management Reporting",
    summaryAr:
      "ما لا يُقاس لا يُدار، وما يُقاس خطأ يُدار خطأ: مؤشرات أداء ضوابط ومؤشرات مخاطر رئيسية (KRIs) تنذر قبل حادث، وتقارير إدارة بصفحة تصنع قرارًا. في هذا الدرس تبني لوحة مؤشرات متجر نور بعتبات تنبيه ومالكين، وتفرّق مؤشرًا قائدًا من متأخر، وتتجنب مؤشرات زخرفية تخفي خطرًا أحمر.",
    summaryEn:
      "What is not measured is not managed, and what is measured wrongly is managed wrongly: control performance metrics and key risk indicators (KRIs) warn before an incident, and one-page management reports produce decisions. In this lesson you build Noor Store's indicator dashboard with alert thresholds and owners, distinguish leading from lagging indicators, and avoid decorative metrics hiding a red risk.",
    duration: "80 دقيقة",
    source: "https://csrc.nist.gov/pubs/sp/800/55/r2/final",
    prerequisitesAr: ["دروس تدقيق وأدلة وسجل مخاطر وضوابط."],
    prerequisitesEn: [
      "Audit and evidence lessons, risk register, and controls.",
    ],
    objectivesAr: [
      "التمييز بين مؤشر أداء ضابط ومؤشر خطر رئيسي قائد ومتأخر.",
      "اختيار مؤشرات قليلة مرتبطة بمخاطر حمراء وضوابط حرجة لا زخرفة.",
      "تعريف كل مؤشر بصيغة ومصدر وتكرار ومالك وعتبة تنبيه وإجراء.",
      "بناء لوحة شهرية صفحة واحدة وتقرير مالكة بقرارات مطلوبة.",
      "تجنب تلاعب مؤشرات ومتوسطات تخفي ذيول خطر خطيرة.",
    ],
    objectivesEn: [
      "Distinguish control performance metrics from leading and lagging key risk indicators.",
      "Choose few indicators tied to red risks and critical controls, not decoration.",
      "Define each indicator with formula, source, frequency, owner, alert threshold, action.",
      "Build a one-page monthly dashboard and owner report with decisions needed.",
      "Avoid metric gaming and averages hiding dangerous risk tails.",
    ],
    explanationAr: [
      "مؤشر أداء ضابط (Control Metric) يقيس هل يعمل ضابط كما صُمم: نسبة حسابات إدارة بـMFA، نسبة تحديثات حرجة خلال 14 يومًا، نجاح اختبارات استعادة. مؤشر خطر رئيسي (Key Risk Indicator — KRI) ينذر أن خطرًا يقترب أو يتفاقم: محاولات دخول فاشلة غير معتادة، حسابات مغادرين فعالة، معالجات حمراء متأخرة، شهادات موردين حرجين تنتهي. مؤشر قائد (Leading) يسبق حادثًا كتأخر تحديثات، ومؤشر متأخر (Lagging) يعدّ ما وقع كحوادث مؤكدة وخسائر. برنامج ناضج يوازن: قائد للتدخل المبكر ومتأخر للتعلم وصدق الصورة.",
      "مؤشر جيد قليل العدد مرتبط بقرار: لكل مؤشر تعريف صيغة ومصدر بيانات وتكرار قياس ومالك وعتبة تنبيه (Threshold) خضراء وصفراء وحمراء وإجراء متفق عند تجاوزها. «نسبة MFA» بلا عتبة رقم زخرفي؛ «أي حساب إدارة بلا MFA أحمر فوري يصعّد لمدير تقنية خلال يوم» مؤشر يدير. متجر نور يبدأ بثمانية مؤشرات: MFA إدارة، تحديثات حرجة، حسابات مغادرين، استعادة مختبرة، معالجات حمراء متأخرة، ملاحظات تدقيق عالية متأخرة، أدلة موردين حرجين منتهية، وطلبات حقوق أفراد قريبة موعد قانوني.",
      "تقرير إدارة شهري صفحة واحدة: حالة مؤشرات بألوان واتجاه سهم، أعلى مخاطر متبقية، ما تغير منذ شهر، وقرارات مطلوبة ببدائل وكلفة. احذر متوسطات تخفي ذيولًا: متوسط زمن تحديث 5 أيام يخفي خادمًا بلا تحديث 180 يومًا؛ اعرض أسوأ حالة ونسبة فوق عتبة بجانب متوسط. واحذر تلاعب مؤشر (Gaming): إغلاق تذاكر بسرعة بلا إصلاح يرفع مؤشرًا ويخفض أمنًا؛ اربط مؤشر سرعة بمؤشر جودة كإعادة فتح تذاكر وملاحظات متكررة. مؤشر لا يغير قرارًا عند احمراره احذفه.",
    ],
    explanationEn: [
      "A control metric measures whether a control works as designed: percentage of admin accounts with MFA, percentage of critical patches within 14 days, restore-test success. A key risk indicator (KRI) warns a risk approaches or worsens: unusual failed-login attempts, active leaver accounts, late red treatments, expiring critical-supplier certificates. A leading indicator precedes an incident, like patching delay; a lagging indicator counts what happened, like confirmed incidents and losses. A mature program balances: leading for early intervention, lagging for learning and honest picture.",
      "A good indicator is few in number and tied to a decision: each has a formula definition, data source, measurement frequency, owner, green/yellow/red alert thresholds, and agreed action on breach. 'MFA percentage' without a threshold is a decorative number; 'any admin account without MFA is immediate red escalating to the IT manager within a day' is a managing indicator. Noor Store starts with eight: admin MFA, critical patching, leaver accounts, tested restore, late red treatments, late high audit findings, expired critical-supplier evidence, and rights requests nearing legal deadline.",
      "A monthly one-page management report: indicator status with colors and trend arrows, top residual risks, what changed since last month, decisions needed with options and cost. Beware averages hiding tails: mean patch time of 5 days hides a server unpatched 180 days; show worst case and percentage above threshold beside the mean. Beware gaming: closing tickets fast without fixing raises a metric and lowers security; pair a speed metric with a quality metric like ticket reopening and repeat findings. An indicator changing no decision when red: delete it.",
    ],
    sections: [
      {
        title: {
          ar: "لوحة مؤشرات متجر نور الثمانية بعتبات وإجراءات",
          en: "Noor Store's eight-indicator dashboard with thresholds and actions",
        },
        paragraphs: {
          ar: [
            "كل مؤشر بسطر تعريف: MFA إدارة — مصدر تقرير حسابات شهري، أحمر عند أي حساب بلا MFA، إجراء تفعيل أو تعطيل خلال يوم. تحديثات حرجة — نسبة خلال 14 يومًا، أصفر دون 95% وأحمر دون 85% أو خادم فوق 30 يومًا. حسابات مغادرين فعالة — صفر مقبول فقط. استعادة — اختبار ربع سنوي ناجح أو أحمر. معالجات حمراء وملاحظات عالية متأخرة — أي تأخر أحمر يصعّد مالكة. أدلة موردين حرجين — تنبيه قبل 60 يومًا. طلبات حقوق — تنبيه قبل موعد قانوني بأسبوع.",
            "اتجاه المؤشر أهم من لقطته: أصفر يتحسن ثلاثة أشهر غير أصفر يتدهور. سهم اتجاه بجانب كل لون في تقرير شهري.",
          ],
          en: [
            "Each indicator with a definition line: admin MFA — source monthly account report, red on any account without MFA, action enable or disable within a day. Critical patching — percentage within 14 days, yellow below 95%, red below 85% or a server over 30 days. Active leaver accounts — only zero acceptable. Restore — successful quarterly test or red. Late red treatments and high findings — any lateness red, escalate to owner. Critical-supplier evidence — alert 60 days ahead. Rights requests — alert a week before legal deadline.",
            "Indicator trend matters more than its snapshot: yellow improving three months differs from yellow deteriorating. A trend arrow beside each color in the monthly report.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# لوحة مؤشرات متجر نور الشهرية: قيمة وعتبة وحكم\nmetrics = [\n    ('Admin MFA coverage %', 100, '>=100'),\n    ('Critical patch in 14d %', 92, '>=95'),\n    ('Active leaver accounts', 0, '==0'),\n    ('Late red treatments', 1, '==0'),\n]\nfor name, value, rule in metrics:\n    ok = eval(f'{value}{rule}')  # قاعدة بسيطة موثقة في تعريف المؤشر\n    print(f\"{name}: {value} ({rule}) -> {'GREEN' if ok else 'RED: action required'}\")",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2-7) مؤشرات بقيمة شهر وعتبة. (8) حلقة حكم. (9) تقييم قاعدة بسيطة موثقة؛ في إنتاج حقيقي استخدم دوال صريحة لا eval على مدخلات خارجية. (10) طباعة لون وإجراء؛ تحديثات ومعالجة متأخرة حمراء تحتاج قرارًا.",
            en: "Line by line: (1) comment. (2-7) indicators with month value and threshold. (8) judgment loop. (9) evaluate a simple documented rule; in real production use explicit functions, never eval on external input. (10) print color and action; patching and a late treatment are red needing decision.",
          },
          expectedOutput:
            "Admin MFA coverage %: 100 (>=100) -> GREEN\nCritical patch in 14d %: 92 (>=95) -> RED: action required\nActive leaver accounts: 0 (==0) -> GREEN\nLate red treatments: 1 (==0) -> RED: action required",
        },
      },
      {
        title: {
          ar: "قائد ومتأخر ومتوسطات خادعة وتلاعب مؤشرات",
          en: "Leading, lagging, deceptive averages, and metric gaming",
        },
        paragraphs: {
          ar: [
            "حوادث مؤكدة صفر هذا الربع مؤشر متأخر مريح قد يعني أمنًا جيدًا أو كشفًا أعمى؛ قرنه بمؤشرات قائدة كمحاولات دخول وتأخر تحديث وحسابات مغادرين. متوسط زمن إغلاق تذاكر أمن يومان مع إعادة فتح 40% تلاعب أو جودة ضعيفة؛ اعرضهما معًا. نسبة تحديثات 92% مع خادم واحد 180 يومًا ذيل خطر يخفيه متوسط؛ اعرض أسوأ خادم بالاسم والمالك.",
            "اسأل عن كل مؤشر: ما قرار يتغير عند احمراره؟ من مالكه؟ ما مصدره وهل يُتلاعب به بسهولة؟ مؤشر بلا إجابة زخرفة تحذف.",
          ],
          en: [
            "Zero confirmed incidents this quarter is a comforting lagging indicator possibly meaning good security or blind detection; pair it with leading indicators like login attempts, patch delay, leaver accounts. Mean security-ticket closure of two days with 40% reopening is gaming or poor quality; show both together. Patching at 92% with one server at 180 days is a risk tail hidden by average; show the worst server by name and owner.",
            "Ask of each indicator: what decision changes when it turns red? Who owns it? What is its source and how easily gamed? An indicator without answers is decoration to delete.",
          ],
        },
        table: {
          title: {
            ar: "قرار: مؤشر قائد أم متأخر؟",
            en: "Decision: leading or lagging indicator?",
          },
          headers: {
            ar: ["المؤشر", "النوع", "استخدامه"],
            en: ["Indicator", "Type", "Its use"],
          },
          rows: [
            {
              cellsAr: [
                "تأخر تحديثات حرجة فوق 14 يومًا",
                "قائد Leading",
                "تدخل قبل استغلال ثغرة",
              ],
              cellsEn: [
                "Critical patch delay over 14 days",
                "Leading",
                "Intervene before flaw exploitation",
              ],
            },
            {
              cellsAr: [
                "حوادث مؤكدة وخسائرها هذا الربع",
                "متأخر Lagging",
                "تعلم وصدق صورة وكلفة",
              ],
              cellsEn: [
                "Confirmed incidents and losses this quarter",
                "Lagging",
                "Learning, honest picture, cost",
              ],
            },
            {
              cellsAr: [
                "حسابات مغادرين فعالة اليوم",
                "قائد Leading",
                "إغلاق باب قبل دخول غير مصرح",
              ],
              cellsEn: [
                "Active leaver accounts today",
                "Leading",
                "Close the door before unauthorized entry",
              ],
            },
            {
              cellsAr: [
                "ملاحظات تدقيق متكررة من سنة سابقة",
                "متأخر/منظومي",
                "كشف فشل تصحيح جذري",
              ],
              cellsEn: [
                "Repeat audit findings from prior year",
                "Lagging/systemic",
                "Expose root-cause correction failure",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مؤشر أحمر بلا إجراء متفق ضجيج",
            en: "Warning: a red indicator with no agreed action is noise",
          },
          body: {
            ar: "عتبة بلا مالك وإجراء وتصعيد تعلّم الفريق تجاهل الأحمر. كل مؤشر بإجراء وموعد عند تجاوز عتبته أو احذفه من اللوحة.",
            en: "A threshold without owner, action, and escalation teaches the team to ignore red. Every indicator needs action and timing on breach, or remove it from the dashboard.",
          },
        },
      },
      {
        title: {
          ar: "تقرير مالكة شهري صفحة: حالة واتجاه وقرار",
          en: "Monthly owner report, one page: status, trend, decision",
        },
        paragraphs: {
          ar: [
            "هيكل ثابت كل شهر يقارن بسهولة: لوحة مؤشرات بألوان وأسهم اتجاه، أعلى ثلاثة مخاطر متبقية، تغيرات مهمة كحادث أو مورد أو ملاحظة، وقرارات مطلوبة ببدائل وكلفة وعاقبة تأجيل. لا ترسل جداول خامًا بلا تفسير؛ مالكة تحتاج معنى وقرارًا لا بيانات. أرشف تقارير شهرية لترى اتجاه سنة عند مراجعة إدارة نصف سنوية وتدقيق.",
            "تقرير لا يقرأه أحد أو لا يغير قرارًا أعد تصميمه مع قارئه: أقل مؤشرات وأوضح أثر وأقصر.",
          ],
          en: [
            "A fixed monthly structure comparing easily: indicator dashboard with colors and trend arrows, top three residual risks, important changes such as an incident, supplier, or finding, and decisions needed with options, cost, and deferral consequence. Never send raw tables without interpretation; the owner needs meaning and decision, not data. Archive monthly reports to see a year's trend at semiannual management review and audit.",
            "A report nobody reads or that changes no decision: redesign it with its reader — fewer indicators, clearer impact, shorter.",
          ],
        },
        code: {
          language: "csv",
          snippet:
            "# لوحة شهر متجر نور المختصرة للمالكة: مؤشر وقيمة واتجاه وإجراء\nindicator,value,trend,action\nAdmin MFA,100%,stable,None\nCritical patch 14d,92%,worsening,Patch sprint this week; owner IT Manager\nLate red treatments,1,worsening,Owner decision: fund or accept R-07",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2) أعمدة لوحة. (3) مؤشر أخضر مستقر بلا إجراء. (4) تحديثات تتدهور بإجراء ومالك. (5) معالجة متأخرة بقرار مالكة تمويل أو قبول؛ هكذا تقرأ صفحة في دقائق وتقرر.",
            en: "Line by line: (1) comment. (2) dashboard columns. (3) stable green indicator, no action. (4) worsening patching with action and owner. (5) late treatment with owner fund-or-accept decision; that is how a page is read in minutes and decided.",
          },
          expectedOutput:
            "Dashboard: 1 green, 2 red with actions and owner decision",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: لوحة أربعين مؤشرًا لا يقرأها أحد",
          en: "Mistake: a forty-indicator dashboard nobody reads",
        },
        body: {
          ar: "مؤشرات قليلة مرتبطة بمخاطر حمراء وقرارات؛ كثرة زخرفية تخفي أحمر حقيقيًا بين أخضر كثير.",
          en: "Few indicators tied to red risks and decisions; decorative abundance hides a real red among much green.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: متوسط جميل يخفي أسوأ حالة قاتلة",
          en: "Mistake: a pretty average hiding a lethal worst case",
        },
        body: {
          ar: "اعرض نسبة فوق عتبة وأسوأ حالة بالاسم بجانب متوسط؛ ذيل خطر واحد يكفي لحادث كبير.",
          en: "Show percentage above threshold and worst case by name beside the average; one risk tail suffices for a major incident.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مؤشر سرعة بلا مؤشر جودة يقابله",
          en: "Mistake: a speed metric with no paired quality metric",
        },
        body: {
          ar: "إغلاق تذاكر سريع بإعادة فتح عالية تلاعب. اربط سرعة بجودة كإعادة فتح وملاحظات متكررة وحوادث لاحقة.",
          en: "Fast ticket closure with high reopening is gaming. Pair speed with quality: reopening, repeat findings, later incidents.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: عرّف ثمانية مؤشرات كاملة التعريف",
          en: "Exercise: define eight fully specified indicators",
        },
        prompt: {
          ar: "عرّف ثمانية مؤشرات متجر نور: صيغة ومصدر وتكرار ومالك وعتبات خضراء وصفراء وحمراء وإجراء تجاوز، واربط كلًا بخطر أو ضابط حرج ونوعه قائد أو متأخر.",
          en: "Define eight Noor Store indicators: formula, source, frequency, owner, green/yellow/red thresholds, breach action, each tied to a risk or critical control and typed leading or lagging.",
        },
        requirements: {
          ar: [
            "ثمانية مؤشرات بتعريف كامل لا أسماء فقط.",
            "توازن قائد ومتأخر مبرر.",
            "إجراء صريح عند كل عتبة حمراء.",
          ],
          en: [
            "Eight indicators fully defined, not names only.",
            "Justified leading/lagging balance.",
            "Explicit action at every red threshold.",
          ],
        },
        hint: {
          ar: "مؤشر بلا قرار عند احمراره احذفه قبل كتابته.",
          en: "An indicator with no decision on red: delete it before writing.",
        },
        solution: {
          language: "csv",
          code: "indicator,formula,source,frequency,owner,red_threshold,action,type\nAdmin MFA,% admins with MFA,Account report,Monthly,IT Manager,<100,Enable/disable in 1 day,Leading\nConfirmed incidents,Count per quarter,Incident register,Quarterly,IT Manager,>=1 major,Root-cause review,Lagging",
          explanation: {
            ar: "مؤشران قائد ومتأخر بتعريف كامل؛ أكمل ستة أخرى بنفس الانضباط.",
            en: "One leading and one lagging fully defined; complete six more with the same discipline.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقرير مالكة شهري صفحة واحدة",
          en: "Exercise: one-page monthly owner report",
        },
        prompt: {
          ar: "اكتب تقرير شهر ببيانات افتراضية متسقة مع مؤشراتك: لوحة ألوان واتجاهات، أعلى ثلاثة مخاطر متبقية، تغير مهم واحد، وقرار ببدائل وكلفة وعاقبة تأجيل.",
          en: "Write a monthly report with hypothetical data consistent with your indicators: color dashboard with trends, top three residual risks, one important change, and a decision with options, cost, deferral consequence.",
        },
        requirements: {
          ar: [
            "صفحة واحدة بلغة عمل واتجاهات واضحة.",
            "قرار ببدائل وكلفة لا طلب توقيع أعمى.",
            "اتساق أرقام التقرير مع تعريفات مؤشراتك.",
          ],
          en: [
            "One page, business language, clear trends.",
            "Decision with options and cost, not a blind signature request.",
            "Report numbers consistent with your indicator definitions.",
          ],
        },
        hint: {
          ar: "مالكة تقرأ في ثلاث دقائق وتعرف ما تقرر ولماذا الآن.",
          en: "The owner reads in three minutes and knows what to decide and why now.",
        },
        solution: {
          language: "markdown",
          code: "Status: MFA green stable; patching red worsening (92%); one late red treatment.\nTop residual risks: R-01 (10), R-07 payment provider (8), R-04 phishing (8).\nDecision: fund second payment gateway $600/yr or accept R-07 in writing until next quarter.",
          explanation: {
            ar: "تقرير مضغوط بقرار؛ وسّعه لصفحة بهيكل ثابت قابل مقارنة شهريًا.",
            en: "A compact report with a decision; expand to a page with fixed monthly-comparable structure.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مؤشر ضابط يقيس عمله، وKRI ينذر خطرًا قائدًا أو يعدّ متأخرًا ما وقع.",
      "مؤشرات قليلة بتعريف ومصدر ومالك وعتبة وإجراء أو تُحذف.",
      "متوسطات تخفي ذيولًا وسرعة بلا جودة تلاعب؛ اعرض أسوأ حالة وأزواجًا.",
      "تقرير مالكة صفحة ثابتة الهيكل: ألوان واتجاه ومخاطر وقرار ببدائل.",
    ],
    takeawaysEn: [
      "A control metric measures its operation; a KRI warns leading or counts lagging what happened.",
      "Few indicators with definition, source, owner, threshold, action — or delete them.",
      "Averages hide tails and speed without quality is gaming; show worst case and pairs.",
      "Owner report is a fixed-structure page: colors, trend, risks, decision with options.",
    ],
    glossary: [
      {
        term: "Key risk indicator (KRI)",
        termAr: "مؤشر خطر رئيسي",
        definition: {
          ar: "قياس ينذر اقتراب خطر أو تفاقمه بعتبة وإجراء متفق عند تجاوزها.",
          en: "A measure warning a risk approaches or worsens, with threshold and agreed breach action.",
        },
      },
      {
        term: "Leading / lagging indicator",
        termAr: "مؤشر قائد / متأخر",
        definition: {
          ar: "يسبق حادثًا للتدخل المبكر، مقابل يعدّ ما وقع للتعلم وصدق الصورة.",
          en: "Precedes an incident for early intervention, versus counts what happened for learning and honest picture.",
        },
      },
      {
        term: "Threshold",
        termAr: "العتبة",
        definition: {
          ar: "حد أخضر وأصفر وأحمر لمؤشر يستدعي إجراء وتصعيدًا متفقًا عند تجاوزه.",
          en: "Green/yellow/red limit for an indicator triggering agreed action and escalation on breach.",
        },
      },
      {
        term: "Metric gaming",
        termAr: "تلاعب المؤشرات",
        definition: {
          ar: "تحسين رقم مؤشر بسلوك يضر الهدف الحقيقي كإغلاق تذاكر بلا إصلاح.",
          en: "Improving a metric number by behavior harming the real goal, like closing tickets without fixing.",
        },
      },
      {
        term: "Trend",
        termAr: "الاتجاه",
        definition: {
          ar: "حركة مؤشر عبر فترات تحسنًا أو تدهورًا، أهم من لقطة شهر واحد.",
          en: "An indicator's movement across periods, improving or worsening, mattering more than one month's snapshot.",
        },
      },
    ],
    code: "# مؤشرات متجر نور\nprint('few indicators, thresholds, actions, trends')",
    quiz: [
      {
        questionAr: "حسابات مغادرين فعالة اليوم مؤشر أي نوع؟",
        questionEn: "Active leaver accounts today: which indicator type?",
        optionsAr: [
          "قائد ينذر بابًا مفتوحًا قبل دخول غير مصرح",
          "متأخر يعدّ حوادث وقعت وانتهت فعلًا، مع الاعتماد على ذلك وحده دون أي مراجعة أو دليل إضافي يثبت صحته",
          "زخرفي لا يرتبط بأي خطر أو قرار",
          "مالي يقيس ربحية متجر شهرية فقط",
        ],
        optionsEn: [
          "Leading, warning of an open door before unauthorized entry",
          "Lagging, counting incidents that already ended, relying on that alone without any further review or additional supporting evidence",
          "Decorative, tied to no risk or decision",
          "Financial, measuring monthly store profit only",
        ],
        answer: 0,
        explanationAr: "مؤشر قائد يتيح إغلاق باب قبل حادث لا عدّ خسائره بعده.",
        explanationEn:
          "A leading indicator lets you close the door before an incident, not count losses after.",
      },
      {
        questionAr:
          "متوسط تحديث 5 أيام وخادم واحد بلا تحديث 180 يومًا. العرض الصحيح؟",
        questionEn:
          "Mean patch time 5 days, one server unpatched 180 days. Correct presentation?",
        optionsAr: [
          "المتوسط فقط لأنه يلخص الصورة بعدالة",
          "متوسط ونسبة فوق عتبة وأسوأ خادم بالاسم والمالك",
          "حذف الخادم الشاذ من حساب المؤشر نهائيًا، واعتبار الأمر محسومًا نهائيًا دون متابعة لاحقة أو قياس لأثره الفعلي",
          "تحويل المؤشر لنسبة مئوية بلا أي تفاصيل",
        ],
        optionsEn: [
          "Mean only, because it summarizes fairly",
          "Mean, percentage above threshold, and worst server by name and owner",
          "Remove the outlier server from metric calculation entirely, treating the matter as finally settled with no later follow-up or impact measurement",
          "Convert to a percentage with no detail at all",
        ],
        answer: 1,
        explanationAr:
          "ذيول خطر تخفيها متوسطات؛ أسوأ حالة ونسبة فوق عتبة تكشفانها.",
        explanationEn:
          "Averages hide risk tails; worst case and above-threshold percentage reveal them.",
      },
      {
        questionAr: "مؤشر أحمر كل شهر ولا إجراء يتغير أبدًا. حكمه؟",
        questionEn:
          "An indicator is red every month and no action ever changes. Verdict?",
        optionsAr: [
          "مؤشر ممتاز لأنه حساس جدًا للمخاطر",
          "يجب تلوينه أخضر لتقليل قلق الإدارة",
          "ضجيج يعلّم تجاهل أحمر؛ إجراء وتصعيد أو حذف من لوحة",
          "يُضاعف عدد مؤشرات لوحة لموازنته بصريًا، بصرف النظر تمامًا عن حجم الخطر الحقيقي أو أثره على استمرار العمل",
        ],
        optionsEn: [
          "Excellent indicator because it is very risk-sensitive",
          "Color it green to reduce management anxiety",
          "Noise teaching red-ignoring; add action/escalation or remove from dashboard",
          "Double dashboard indicators to balance it visually, regardless of the real size of the risk or its actual effect on business continuity",
        ],
        answer: 2,
        explanationAr: "مؤشر بلا قرار عند احمراره زخرفة ضارة لا إدارة مخاطر.",
        explanationEn:
          "An indicator with no decision on red is harmful decoration, not risk management.",
      },
      {
        questionAr: "إغلاق تذاكر أمن بيومين وإعادة فتح 40%. التشخيص؟",
        questionEn:
          "Security tickets close in two days with 40% reopening. Diagnosis?",
        optionsAr: [
          "أداء ممتاز سرعة وجودة معًا بلا شك",
          "يجب إلغاء تذاكر أمن واستبدالها ببريد",
          "إعادة فتح تعني عملاء يحبون التواصل فقط",
          "تلاعب أو جودة ضعيفة؛ سرعة تحتاج مؤشر جودة يقابلها",
        ],
        optionsEn: [
          "Excellent speed and quality together, no doubt",
          "Abolish security tickets, replace with email",
          "Reopening only means customers love communicating",
          "Gaming or poor quality; speed needs a paired quality metric",
        ],
        answer: 3,
        explanationAr:
          "أزواج مؤشرات سرعة وجودة تكشف تلاعبًا يخفيه رقم واحد جميل.",
        explanationEn:
          "Paired speed and quality metrics expose gaming one pretty number hides.",
      },
    ],
  },
];
