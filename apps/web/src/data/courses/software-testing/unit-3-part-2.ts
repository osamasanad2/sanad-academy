import type { CourseLesson } from "@/data/course-types";

export const softwareTestingUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "defect-reporting-lifecycle-severity-priority",
    titleAr: "تقارير العيوب ودورة حياتها (Defect Reporting & Lifecycle)",
    titleEn: "Defect reporting and lifecycle",
    summaryAr:
      "عيب وجدته ولم تبلغه جيدًا عيب ضائع. تقرير عيب (Defect Report) مهني عنوان أثر وخطوات إعادة إنتاج ومتوقع وفعلي وبيئة وبناء ودليل وخطورة وأولوية منفصلتان. دورة حياة العيب (Defect Lifecycle) من جديد إلى مؤكد ومصلح ومعاد اختباره ومغلق أو معاد فتحه، مع فرز (Triage) واتفاق مستوى خدمة (SLA) وتراجع بعد إصلاح. نكتب بلاغ خصم متجر سند كاملًا ونفرز بلاغات متنافسة.",
    summaryEn:
      "A defect found but badly reported is a lost defect. A professional defect report has impact title, reproduction steps, expected and actual, environment and build, evidence, and separate severity and priority. Defect lifecycle runs new to confirmed, fixed, retested, closed or reopened, with triage, service level agreement (SLA), and regression after fix. We write a complete Sanad Store discount report and triage competing reports.",
    duration: "85 دقيقة",
    source:
      "https://www.istqb.org/certifications/certified-tester-foundation-level",
    prerequisitesAr: [
      "الدروس السابقة: حالة اختبار وأحكامها، وبيئة وبناء ودليل، وبلاغ أمان مسؤول.",
      "مثالنا الجاري: خصم يظهر 110 بدل 90 في متجر سند QA.",
    ],
    prerequisitesEn: [
      "Previous lessons: test case and verdicts, environment/build/evidence, responsible security report.",
      "Running example: discount showing 110 instead of 90 in Sanad Store QA.",
    ],
    objectivesAr: [
      "كتابة تقرير عيب قابل إعادة إنتاج بعنوان أثر وخطوات وبيانات ودليل.",
      "التمييز بين خطورة (Severity) وأولوية (Priority) وفرز بلاغات متنافسة.",
      "رسم دورة حياة عيب وحالاتها وانتقالات إغلاق وإعادة فتح صحيحة.",
      "إعادة اختبار إصلاح وتأكيده وتراجع جيرانه قبل إغلاق.",
      "تحليل أسباب جذرية وتسرب عيوب (Defect Leakage) لتحسين عملية لا لوم أفراد.",
    ],
    objectivesEn: [
      "Write a reproducible defect report with impact title, steps, data, and evidence.",
      "Distinguish severity and priority and triage competing reports.",
      "Draw defect lifecycle, statuses, and correct close/reopen transitions.",
      "Retest a fix, confirm it, and regress neighbors before closing.",
      "Analyze root causes and defect leakage to improve process, not blame individuals.",
    ],
    explanationAr: [
      "تقرير عيب جيد يجيب مطورًا مشغولًا في دقيقة: ماذا كسر وأثره؟ كيف أعيد إنتاجه خطوة وبيانات؟ ما المتوقع والفعلي؟ أين بيئة وبناء ومتصفح وحساب وهمي؟ ما الدليل لقطة أو سجل أو رقم طلب؟ عنوان «الخصم لا يعمل» ضعيف؛ «خصم 10% على 100 يظهر 110 بدل 90 في سلة QA بناء 1.4.2» عنوان أثر قابل فرز وإصلاح وتراجع.",
      "خطورة (Severity) أثر عيب تقنيًا وعلى مستخدم: حرجة تمنع دفعًا أو تسرب بيانات، كبرى وظيفة أساسية خاطئة بلا بديل، صغرى إزعاج ببديل، تافهة شكلية. أولوية (Priority) ترتيب إصلاح بسياق عمل وموعد ومخاطر: خطأ شعار صفحة رئيسية قبل حملة قد يسبق عيبًا أخطر في منطقة نادرة، وكلاهما يوثق بلا خلط. فرز (Triage) اجتماع أو عملية تقرر قبولًا وخطورة وأولوية ومالكًا وموعدًا أو رفضًا مبررًا كمكرر أو ليس عيبًا.",
      "دورة حياة عيب: جديد (New) يفرز فيؤكد (Confirmed) أو يرفض مبررًا، يعين ويصلح (Fixed) في بناء محدد، يعاد اختباره (Retest) بحالة أصلية وجيران تراجع، فيغلق (Closed) إن نجح أو يعاد فتحه (Reopened) بدليل إن بقي أو عاد. إغلاق بلا إعادة اختبار على بناء إصلاح ثقة ورقية، وإعادة فتح بلا دليل جديد جدل. كل انتقال له مالك وتاريخ وبناء ودليل.",
      "تحليل سبب جذري (Root Cause) يسأل لماذا حدث ولماذا لم يكشف مبكرًا: متطلب غامض؟ حد لم يختبر؟ مراجعة غابت؟ بيئة مختلفة؟ تسرب عيوب (Defect Leakage) عيوب مرت مرحلة كان يجب أن تكشفها إلى مرحلة لاحقة أو إنتاج. الهدف تحسين عملية وحالات وتراجع، لا لوم فرد يخفي عيوبًا مستقبلًا خوفًا. عيب مهم بلا حالة تراجع ودرس عملية فرصة ضائعة مضاعفة.",
    ],
    explanationEn: [
      "A good defect report answers a busy developer in a minute: what broke and its impact? How do I reproduce it, steps and data? Expected and actual? Where—environment, build, browser, fake account? What evidence—screenshot, log, order number? Title 'discount does not work' is weak; '10% discount on 100 shows 110 instead of 90 in QA cart build 1.4.2' is an impact title triageable, fixable, regressable.",
      "Severity is defect impact technically and on users: critical blocks payment or leaks data, major core function wrong with no workaround, minor annoyance with workaround, trivial cosmetic. Priority is fix order by business context, deadline, and risk: a home-page logo error before a campaign may precede a more severe defect in a rare area, both documented without mixing. Triage is a meeting/process deciding acceptance, severity, priority, owner, date, or justified rejection as duplicate or not-a-defect.",
      "Defect lifecycle: new is triaged, confirmed or justifiably rejected, assigned and fixed in a named build, retested with original case and regression neighbors, closed if passing or reopened with evidence if remaining or returned. Closing without retest on the fix build is paper confidence; reopening without new evidence is debate. Every transition has owner, date, build, and evidence.",
      "Root-cause analysis asks why it happened and why it was not caught earlier: vague requirement? Untested boundary? Missing review? Different environment? Defect leakage is defects passing a stage that should have caught them to a later stage or production. The goal is improving process, cases, and regression, not blaming an individual who then hides future defects in fear. An important defect with no regression case and process lesson is a doubly lost opportunity.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — بلاغ خصم كامل في دقيقة",
          en: "Start here: an easy example first — complete discount report in a minute",
        },
        paragraphs: {
          ar: [
            "اقرأ بلاغًا كما مطور سيصلحه: عنوان أثر، بيئة وبناء، خطوات مرقمة ببيانات وهمية، متوقع وفعلي، دليل، خطورة وأولوية مقترحتان. هل تستطيع إعادة إنتاجه دون سؤال؟ هذا اختبار جودة بلاغ كما كان اختبار حالة.",
            "شرح سطرًا سطرًا: (1) title أثر وسياق وبناء في سطر. (2) env بيئة QA ومتصفح وحساب وهمي. (3) steps خطوات إعادة إنتاج مرقمة ببيانات محددة. (4) expected متوقع تسعون من متطلب خصم. (5) actual فعلي مئة وعشرة. (6) evidence لقطة ورقم سلة. (7) severity وpriority منفصلتان بمبرر ضمني أثر دفع. بلاغ بهذا الشكل يفرز ويصلح ويعاد اختباره بلا اجتماع استيضاح.",
          ],
          en: [
            "Read a report as the developer fixing it: impact title, environment and build, numbered steps with fake data, expected and actual, evidence, suggested severity and priority. Can you reproduce it without a question? That is the report quality test, as it was for a case.",
            "Line by line: (1) title is impact, context, and build in one line. (2) env is QA environment, browser, fake account. (3) steps are numbered reproduction with concrete data. (4) expected ninety from discount requirement. (5) actual one hundred ten. (6) evidence screenshot and cart number. (7) severity and priority separate, with payment impact rationale implicit. A report in this shape triages, fixes, and retests without a clarification meeting.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Title: 10% discount on 100 shows 110 instead of 90 (QA build 1.4.2)\nEnv: QA, Chrome, fake user sara@test.example, cart 55\nSteps: 1) add product price 100 2) apply SAVE10 3) open cart\nExpected: total 90. Actual: total 110.\nEvidence: screenshot cart-55.png, coupon line +10\nSeverity: Major (wrong charge). Priority: High (checkout path).",
          explanation: {
            ar: "بلاغ عيب قابل إعادة إنتاج وفرز وإصلاح وتراجع في دقيقة قراءة.",
            en: "Defect report reproducible, triageable, fixable, regressable in one minute's reading.",
          },
          expectedOutput: "Report ready for triage",
        },
        table: {
          title: {
            ar: "قرار: خطورة أم أولوية؟",
            en: "Decision: severity or priority?",
          },
          headers: {
            ar: ["الموقف", "خطورة", "أولوية وسبب"],
            en: ["Situation", "Severity", "Priority and reason"],
          },
          rows: [
            {
              cellsAr: [
                "دفع يفشل لكل عملاء",
                "حرجة",
                "عاجلة: إيراد وثقة يتوقفان",
              ],
              cellsEn: [
                "Payment fails for all customers",
                "Critical",
                "Urgent: revenue and trust stop",
              ],
            },
            {
              cellsAr: [
                "شعار قديم صفحة رئيسية قبل حملة غدًا",
                "تافهة/صغرى",
                "عالية مؤقتًا: واجهة حملة علنية",
              ],
              cellsEn: [
                "Old logo on home before tomorrow campaign",
                "Trivial/minor",
                "Temporarily high: public campaign face",
              ],
            },
            {
              cellsAr: [
                "تسريب طلب عميل آخر",
                "حرجة",
                "عاجلة: خصوصية وأمان وقانون",
              ],
              cellsEn: [
                "Another customer's order leaks",
                "Critical",
                "Urgent: privacy, security, law",
              ],
            },
            {
              cellsAr: [
                "لون زر ثانوي غير متناسق",
                "تافهة",
                "منخفضة: لا أثر مهمة أو موعد",
              ],
              cellsEn: [
                "Secondary button color inconsistent",
                "Trivial",
                "Low: no task or deadline impact",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: خطورة أثر وأولوية ترتيب إصلاح",
            en: "Note: severity is impact, priority is fix order",
          },
          body: {
            ar: "خلطهما يجعل كل بلاغ عاجلًا حرجًا فلا يفرز شيء فعلًا.",
            en: "Mixing them makes every report urgent-critical, so nothing truly triages.",
          },
        },
      },
      {
        title: {
          ar: "دورة حياة وفرز وإعادة اختبار",
          en: "Lifecycle, triage, and retest",
        },
        paragraphs: {
          ar: [
            "فرز يومي أو أسبوعي بحسب إيقاع إصدار يراجع جديدًا: مكرر يربط بأصله، ليس عيبًا يبرر بمتطلب، مؤكد يعين بمالك وموعد وخطورة وأولوية، ومانع إطلاق يصعد فورًا. بلاغات بلا فرز تتكدس وتفقد سياق إعادة إنتاج وذاكرة مبلغ. SLA زمن استجابة وإصلاح بحسب خطورة اتفاق توقع لا وعد سحري بلا موارد.",
            "إعادة اختبار على بناء إصلاح محدد بحالة أصلية وبياناتها، ثم تراجع جيران: قسيمة صالحة ومنتهية وحد أقصى ودفع. نجاح يغلق بدليل بناء ونتيجة، فشل يعيد فتحًا بخطوات وفعلي جديد لا «ما زال لا يعمل». عيب عاد بعد إغلاق يفتح جديدًا مرتبطًا أو يعاد فتحه بحسب سياسة فريق موثقة.",
          ],
          en: [
            "Daily or weekly triage by release rhythm reviews new reports: duplicate links to original, not-a-defect justified by requirement, confirmed assigned owner/date/severity/priority, release blocker escalated immediately. Untriaged reports pile up and lose reproduction context and reporter memory. SLA response/fix time by severity is an expectation agreement, not a magic promise without resources.",
            "Retest on the named fix build with original case and data, then neighbor regression: valid, expired, cap coupons and payment. Pass closes with build/result evidence; fail reopens with steps and new actual, not 'still does not work.' A defect returning after closure opens new linked or reopens per documented team policy.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'lifecycle = ["new", "confirmed", "fixed", "retest", "closed"]\nfor i, state in enumerate(lifecycle, 1):\n    print(i, state)\nprint("if retest fails -> reopened with new evidence")',
          explanation: {
            ar: "دورة حياة عيب من جديد إلى إغلاق أو إعادة فتح بدليل.",
            en: "Defect lifecycle from new to closure or evidence-based reopening.",
          },
          expectedOutput:
            "1 new\n2 confirmed\n3 fixed\n4 retest\n5 closed\nif retest fails -> reopened with new evidence",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أغلق بدليل بناء وإعادة اختبار",
            en: "Tip: close with build and retest evidence",
          },
          body: {
            ar: "«أصلح» من مطور فرضية حتى يعاد اختبار حالة أصلية وجيرانها على بناء إصلاح.",
            en: "'Fixed' from a developer is a hypothesis until original case and neighbors retest on fix build.",
          },
        },
      },
      {
        title: {
          ar: "سبب جذري وتسرب عيوب: تعلم بلا لوم",
          en: "Root cause and defect leakage: learn without blame",
        },
        paragraphs: {
          ar: [
            "عيب خصم وصل إنتاجًا: لماذا حدث؟ معادلة جمع بدل طرح. لماذا لم يكشف؟ لا اختبار وحدة حدي، وحالة سلة لم تشمل قسيمة، ومراجعة متطلب بلا مثال عددي. إجراءات: حالة تراجع دائمة، اختبار وحدة سقف وحدود، مثال عددي في متطلبات مال، وبوابة CI. تحليل ينتج تغيير عملية قابل قياس، لا اسم مذنب.",
            "مقاييس عيوب بصدق: تسرب لمرحلة لاحقة وإنتاج، زمن إصلاح بحسب خطورة، إعادة فتح، ومكرر ورفض. مقياس يعاقب مبلغين على عدد بلاغات يعلم إخفاء عيوب. استخدم مقاييس لتحسين كشف مبكر وتغطية مخاطر، لا لترتيب أفراد في لوحة لوم.",
          ],
          en: [
            "Discount defect reached production: why happened? Formula added instead of subtracting. Why not caught? No boundary unit test, cart case excluded coupon, requirement review had no numeric example. Actions: permanent regression case, cap/boundary unit tests, numeric example in money requirements, CI gate. Analysis produces measurable process change, not a culprit name.",
            "Honest defect metrics: leakage to later stage/production, fix time by severity, reopening, duplicates and rejections. A metric punishing reporters by report count teaches hiding defects. Use metrics to improve early detection and risk coverage, not rank individuals on a blame board.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'found = {"unit": 40, "integration": 25, "system": 20, "production": 5}\ntotal = sum(found.values())\nprint("production leakage", round(found["production"] / total * 100, 1), "%")',
          explanation: {
            ar: "تسرب عيوب إنتاج نسبة من كل مكتشف يوجه تحسين كشف مبكر.",
            en: "Production defect leakage as share of all found, directing early-detection improvement.",
          },
          expectedOutput: "production leakage 5.6 %",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لوم أفراد يعلم إخفاء عيوب",
            en: "Warning: blaming individuals teaches hiding defects",
          },
          body: {
            ar: "حلل عملية ومتطلبًا وفحصًا غائبًا؛ أمان نفسي شرط كشف مبكر صادق.",
            en: "Analyze process, requirement, and missing check; psychological safety conditions honest early detection.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: عنوان غامض وخطوات بلا بيانات",
          en: "Mistake: vague title and steps without data",
        },
        body: {
          ar: "مطور لا يعيد إنتاج فيتأخر إصلاح. أثر وبيئة وخطوات وبيانات ومتوقع وفعلي ودليل.",
          en: "Developer cannot reproduce, fix delays. Impact, environment, steps, data, expected, actual, evidence.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط خطورة بأولوية وكل شيء عاجل حرج",
          en: "Mistake: mixing severity/priority, everything urgent-critical",
        },
        body: {
          ar: "فرز ينهار. خطورة أثر وأولوية ترتيب سياق عمل وموعد وخطر.",
          en: "Triage collapses. Severity is impact; priority is business-context/deadline/risk order.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: إغلاق بلا إعادة اختبار وتراجع جيران",
          en: "Mistake: closing without retest and neighbor regression",
        },
        body: {
          ar: "إصلاح فرضية حتى حالة أصلية وجيران على بناء إصلاح بدليل.",
          en: "A fix is a hypothesis until original case and neighbors on fix build with evidence.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بلاغ دفع مكرر",
          en: "Exercise: duplicate payment report",
        },
        prompt: {
          ar: "اكتب بلاغًا كاملًا: ضغط دفع مرتين أنشأ طلبين وخصم مرتين في QA. عنوان أثر وبيئة وخطوات ومتوقع وفعلي ودليل وخطورة وأولوية.",
          en: "Write a complete report: double-clicking pay created two orders and charged twice in QA. Impact title, environment, steps, expected, actual, evidence, severity, priority.",
        },
        requirements: {
          ar: [
            "بيانات وهمية ورقما طلب كدليل.",
            "خطورة وأولوية منفصلتان بمبرر مال وثقة.",
          ],
          en: [
            "Fake data and two order numbers as evidence.",
            "Separate severity/priority with money/trust rationale.",
          ],
        },
        hint: {
          ar: "تكرار وتزامن وحالة طلب مفاتيح إعادة إنتاج.",
          en: "Repetition, concurrency, and order state are reproduction keys.",
        },
        solution: {
          language: "text",
          code: "Title: Double-click pay creates 2 orders and charges twice (QA 1.4.2)\nEnv: QA Chrome fake sara@test.example cart 55\nSteps: checkout, double-click Pay, wait confirmation\nExpected: 1 order, 1 charge. Actual: orders 101+102, 2 charges.\nEvidence: order ids, payment test log. Severity Critical,\nPriority Urgent: money/trust impact.",
          explanation: {
            ar: "بلاغ مال حرج قابل إعادة إنتاج وفرز وإصلاح وتراجع.",
            en: "Critical money report, reproducible, triageable, fixable, regressable.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فرز أربعة بلاغات",
          en: "Exercise: triage four reports",
        },
        prompt: {
          ar: "فرز ورتب إصلاحًا: تسريب طلب غيرك، شعار قديم قبل حملة غدًا، خصم خاطئ نادر، لون زر ثانوي. خطورة وأولوية ومالك وموعد لكل منها.",
          en: "Triage and rank fixes: another's order leak, old logo before tomorrow campaign, rare wrong discount, secondary button color. Severity, priority, owner, date for each.",
        },
        requirements: {
          ar: ["تمييز خطورة من أولوية سياقية.", "مانع إطلاق يصعد فورًا بمبرر."],
          en: [
            "Distinguish severity from contextual priority.",
            "Release blocker escalated immediately with rationale.",
          ],
        },
        hint: {
          ar: "خصوصية ومال قبل شكل، وموعد حملة قد يرفع أولوية تافه مؤقتًا.",
          en: "Privacy and money before cosmetics; campaign deadline may temporarily raise trivial priority.",
        },
        solution: {
          language: "text",
          code: "1 Leak: Critical/Urgent, security owner, today, release blocker.\n2 Wrong discount: Major/High, checkout owner, this sprint.\n3 Old logo: Minor/High until campaign, design owner, tomorrow.\n4 Button color: Trivial/Low, backlog with review date.",
          explanation: {
            ar: "فرز يفصل أثرًا عن ترتيب سياق وموعد وخطر.",
            en: "Triage separating impact from context, deadline, and risk order.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بلاغ جيد أثر وبيئة وخطوات وبيانات ومتوقع وفعلي ودليل في دقيقة.",
      "خطورة أثر مستخدم وتقنية، وأولوية ترتيب إصلاح بسياق عمل.",
      "دورة حياة فرز وتأكيد وإصلاح وإعادة اختبار وإغلاق أو إعادة فتح بدليل.",
      "إعادة حالة أصلية وتراجع جيران على بناء إصلاح قبل إغلاق.",
      "سبب جذري وتسرب عيوب يحسنان عملية وحالات بلا لوم أفراد.",
    ],
    takeawaysEn: [
      "Good report: impact, environment, steps, data, expected, actual, evidence in a minute.",
      "Severity is user/technical impact; priority is fix order by business context.",
      "Lifecycle: triage, confirm, fix, retest, close or reopen with evidence.",
      "Original case and neighbor regression on fix build before closing.",
      "Root cause and leakage improve process and cases without blaming individuals.",
    ],
    glossary: [
      {
        term: "تقرير عيب (Defect Report)",
        definition: {
          ar: "وثيقة أثر وخطوات إعادة ومتوقع وفعلي وبيئة ودليل لعيب.",
          en: "Document of impact, reproduction steps, expected/actual, environment, evidence for a defect.",
        },
      },
      {
        term: "الخطورة (Severity)",
        definition: {
          ar: "أثر عيب على مستخدم ونظام من حرج إلى تافه.",
          en: "Defect impact on user/system, critical to trivial.",
        },
      },
      {
        term: "الأولوية (Priority)",
        definition: {
          ar: "ترتيب إصلاح بسياق عمل وموعد ومخاطر وموارد.",
          en: "Fix order by business context, deadline, risk, resources.",
        },
      },
      {
        term: "الفرز (Triage)",
        definition: {
          ar: "قرار قبول وخطورة وأولوية ومالك وموعد أو رفض مبرر لبلاغات.",
          en: "Decision on acceptance, severity, priority, owner, date, or justified rejection of reports.",
        },
      },
      {
        term: "تسرب العيوب (Defect Leakage)",
        definition: {
          ar: "عيوب تمر مرحلة كان يجب كشفها إلى لاحقة أو إنتاج.",
          en: "Defects passing a stage that should have caught them to later stage or production.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Title: 10% discount on 100 shows 110 instead of 90 (QA build 1.4.2)\nEnv: QA, Chrome, fake user sara@test.example, cart 55\nSteps: 1) add product price 100 2) apply SAVE10 3) open cart\nExpected: total 90. Actual: total 110.\nEvidence: screenshot cart-55.png, coupon line +10\nSeverity: Major (wrong charge). Priority: High (checkout path).",
    quiz: [
      {
        questionAr:
          "بلاغ «الدفع لا يعمل» بلا بيئة وخطوات وبيانات. مشكلته الأولى؟",
        questionEn:
          "Report 'payment does not work' with no environment, steps, or data. First problem?",
        optionsAr: [
          "عنوان قصير جدًا فقط",
          "يحتاج لونًا",
          "لا يعاد إنتاجه فيتأخر فرز وإصلاح وتراجع",
          "خطورة منخفضة حتمًا",
        ],
        optionsEn: [
          "Only title too short",
          "Needs color",
          "Not reproducible, delaying triage, fix, and regression",
          "Certainly low severity",
        ],
        answer: 2,
        explanationAr: "إعادة إنتاج بدليل أساس بلاغ مهني قابل عمل.",
        explanationEn:
          "Reproduction with evidence is the basis of an actionable professional report.",
      },
      {
        questionAr: "شعار قديم تافه خطورة لكن حملة علنية غدًا. أولويته؟",
        questionEn:
          "Old logo trivial severity but public campaign tomorrow. Its priority?",
        optionsAr: [
          "حرجة خطورة لأن موعد قريب",
          "منخفضة دائمًا بلا سياق",
          "احذف بلاغًا",
          "عالية مؤقتًا بسياق موعد، وخطورتها تبقى صغرى",
        ],
        optionsEn: [
          "Critical severity because deadline near",
          "Always low, no context",
          "Delete report",
          "Temporarily high by deadline context; severity stays minor",
        ],
        answer: 3,
        explanationAr: "أولوية ترتيب سياقي لا تغير أثر عيب نفسه.",
        explanationEn:
          "Priority is contextual order; it does not change defect impact itself.",
      },
      {
        questionAr:
          "مطور قال أصلح خصمًا ولم يعاد اختبار على بناء إصلاح. حالة عيب؟",
        questionEn:
          "Developer says discount fixed, no retest on fix build. Defect status?",
        optionsAr: [
          "مصلح بانتظار إعادة اختبار، لا مغلق",
          "مغلق نهائيًا",
          "جديد",
          "مرفوض ليس عيبًا",
        ],
        optionsEn: [
          "Fixed awaiting retest, not closed",
          "Finally closed",
          "New",
          "Rejected not-a-defect",
        ],
        answer: 0,
        explanationAr: "إغلاق بدليل إعادة حالة أصلية وجيران على بناء محدد.",
        explanationEn:
          "Closure requires original-case and neighbor evidence on a named build.",
      },
      {
        questionAr: "عيب إنتاج مهم أصلح بلا حالة تراجع ولا تحليل سبب. خسارة؟",
        questionEn:
          "Important production defect fixed with no regression case or root-cause analysis. Loss?",
        optionsAr: [
          "لا خسارة ما دام أصلح",
          "عودة صامتة محتملة ودرس عملية ضائع مضاعف",
          "يحتاج لوم فرد فقط",
          "تغطية زادت تلقائيًا",
        ],
        optionsEn: [
          "No loss if fixed",
          "Possible silent return and doubly lost process lesson",
          "Only needs individual blame",
          "Coverage automatically increased",
        ],
        answer: 1,
        explanationAr: "تراجع دائم وتحسين كشف مبكر قيمة عيب مؤلمة.",
        explanationEn:
          "Permanent regression and early-detection improvement are a painful defect's value.",
      },
    ],
  },
  {
    slug: "qa-metrics-test-summary-release-career",
    titleAr:
      "مقاييس الجودة وتقرير اختبار وقرار إطلاق (QA Metrics & Release Report)",
    titleEn: "QA metrics, test summary report, and release decision",
    summaryAr:
      "أرقام جودة قد تنير قرارًا أو تزيفه. نتعلم مقاييس ذات معنى: تغطية متطلبات ومخاطر، نجاح وفشل وحظر، عيوب وتسرب وإعادة فتح، تقلب اختبارات، زمن بوابة، ورضا مستخدم، بلا مطاردة رقم وحيد. تقرير ملخص اختبار (Test Summary Report) يجمع نطاقًا وأدلة ومخاطر متبقية وتوصية إطلاق لمالك قرار. ونختم بخارطة مهنة مختبر ومعرض أعمال وشهادات بصدق حدودها.",
    summaryEn:
      "Quality numbers can illuminate a decision or fake it. We learn meaningful metrics: requirement/risk coverage, pass/fail/blocked, defects/leakage/reopening, test flakiness, gate time, and user satisfaction, without chasing a single number. A test summary report gathers scope, evidence, residual risks, and release recommendation for the decision owner. We close with a tester career map, portfolio, and certifications with honest limits.",
    duration: "85 دقيقة",
    source:
      "https://www.istqb.org/certifications/certified-tester-foundation-level",
    prerequisitesAr: [
      "الدروس السابقة: خطة ومخاطر وتتبع، وعيوب ودورة حياة، وبوابات CI وتقلب.",
      "مثالنا الجاري: تقرير إطلاق حملة قسائم متجر سند لمالك منتج.",
    ],
    prerequisitesEn: [
      "Previous lessons: plan/risk/traceability, defects/lifecycle, CI gates and flakiness.",
      "Running example: Sanad Store coupon campaign release report for a product owner.",
    ],
    objectivesAr: [
      "اختيار مقاييس جودة مرتبطة بقرار وخطر لا أرقام زخرفية.",
      "قراءة تغطية ونجاح وعيوب وتقلب معًا بسياق نطاق وبيئة وبناء.",
      "كتابة تقرير ملخص اختبار بتوصية إطلاق ومخاطر متبقية ومالك قرار.",
      "كشف مقاييس مضللة أو محفزات منحرفة تعلم إخفاء عيوب أو تضخيم حالات.",
      "بناء خارطة مهنة ومعرض أعمال مختبر بأدلة مشاريع ومهارات قابلة تحقق.",
    ],
    objectivesEn: [
      "Choose quality metrics tied to decision and risk, not decorative numbers.",
      "Read coverage, pass, defects, and flakiness together with scope/environment/build context.",
      "Write a test summary report with release recommendation, residual risks, decision owner.",
      "Spot misleading metrics or perverse incentives teaching defect hiding or case inflation.",
      "Build a tester career map and portfolio with verifiable project evidence and skills.",
    ],
    explanationAr: [
      "مقياس جيد يرتبط بسؤال قرار: هل غطينا متطلبات ومخاطر إطلاق؟ تغطية متطلبات ومخاطر أهم من عدد حالات. هل بناء مستقر؟ نجاح وفشل وحظر وتقلب بوابة وزمنها. هل عيوب تتسرب؟ تسرب إنتاج وإعادة فتح وزمن إصلاح خطورة. هل مستخدم راضٍ؟ إكمال مهمة وشكاوى وتقييم. رقم بلا سؤال ونطاق وبناء وفترة زخرفة لوحة لا دليل قرار.",
      "نسبة نجاح مئة بالمئة قد تعني حالات سهلة أو محظورة محذوفة من مقام أو متقلبًا أعيد حتى أخضر. تغطية أسطر عالية قد تخفي تأكيدات ضعيفة. عيوب قليلة قد تعني فحصًا قليلًا لا منتجًا نظيفًا. اقرأ مقاييس حزمة متقاطعة: تغطية مخاطر مع نجاح وحظر، عيوب مع جهد فحص، تقلب مع زمن بوابة، وإنتاج مع تسرب. تقاطع يكشف تزييف رقم وحيد.",
      "محفزات منحرفة (Perverse Incentives) تفسد مقاييس: مكافأة عدد حالات تولد حالات مكررة تافهة، عقاب بلاغات عيوب يعلم إخفاء، هدف تغطية مئة يولد تأكيدات مسرحية، وهدف صفر فشل بوابة يعلم حذف فحوص صعبة. صمم مقاييس فريق تعلم وتحسين، وراجع سلوكًا تولده لا رقمًا فقط. ما يقاس بلا حكمة يلعب به بلا جودة.",
      "تقرير ملخص اختبار (Test Summary Report) وثيقة قرار قصيرة: هدف ونطاق داخل وخارج، بيئة وبناء وبيانات، تغطية متطلبات ومخاطر، نتائج نجاح وفشل وحظر، عيوب مفتوحة بخطورة، أداء وأمان وإتاحة وتوافق ملخصة، مخاطر متبقية وخيارات، وتوصية إطلاق أو تأجيل أو مشروط لمالك قرار. ملحق أدلة يربط حالات وبلاغات وتقارير أدوات؛ متن تقرير يقرأ في دقائق ويحسم قرارًا.",
    ],
    explanationEn: [
      "A good metric ties to a decision question: did we cover release requirements and risks? Requirement/risk coverage beats case count. Is the build stable? Gate pass/fail/blocked, flakiness, and duration. Are defects leaking? Production leakage, reopening, severity fix time. Is the user satisfied? Task completion, complaints, ratings. A number without question, scope, build, and period is dashboard decoration, not decision evidence.",
      "One hundred percent pass may mean easy cases, blocked removed from denominator, or flaky rerun to green. High line coverage may hide weak assertions. Few defects may mean little checking, not a clean product. Read metrics as a cross-checking bundle: risk coverage with pass/blocked, defects with checking effort, flakiness with gate time, production with leakage. Cross-checking reveals single-number fakery.",
      "Perverse incentives corrupt metrics: rewarding case count breeds trivial duplicates, punishing defect reports teaches hiding, a one-hundred coverage target breeds theater assertions, and a zero gate-failure target teaches deleting hard checks. Design team learning/improvement metrics and review the behavior they breed, not only the number. What is measured without wisdom is gamed without quality.",
      "A test summary report is a short decision document: goal and in/out scope, environment/build/data, requirement/risk coverage, pass/fail/blocked results, open defects by severity, summarized performance/security/accessibility/compatibility, residual risks and options, and release/delay/conditional recommendation for the decision owner. An evidence appendix links cases, reports, and tool reports; the body reads in minutes and settles a decision.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — أرقام إطلاق تقرأ معًا",
          en: "Start here: an easy example first — release numbers read together",
        },
        paragraphs: {
          ar: [
            "إطلاق قسائم: مئة حالة، اثنتان وتسعون ناجحة، ثلاث فاشلة، خمس محظورة، وتغطية متطلبات تسعين بالمئة، وعيب كبير مفتوح. نسبة نجاح منفذ فقط تبدو عالية، لكن حظرًا ومتطلبًا غير مغطى وعيبًا كبيرًا يغيرون قرار إطلاق. اقرأ حزمة لا رقمًا بطوليًا وحيدًا.",
            "شرح سطرًا سطرًا: (1) results قاموس نجاح وفشل وحظر. (2) executed مجموع ناجح وفاشل فقط. (3) pass_rate نسبة نجاح منفذ. (4) طباعة نسبة وحظر وتغطية متطلبات معًا. لاحظ أن حذف محظور من مقام يرفع نسبة ظاهريًا؛ تقرير صادق يعرض مقامًا وحظرًا وسببًا بجانب نسبة.",
          ],
          en: [
            "Coupon release: one hundred cases, ninety-two passed, three failed, five blocked, ninety percent requirement coverage, and one open major defect. Executed-only pass rate looks high, but blocked, an uncovered requirement, and a major defect change the release decision. Read a bundle, not a single heroic number.",
            "Line by line: (1) results is a pass/fail/blocked dictionary. (2) executed sums passed and failed only. (3) pass_rate is executed pass percentage. (4) Print rate, blocked, and requirement coverage together. Notice removing blocked from denominator inflates apparent rate; an honest report shows denominator, blocked, and cause beside the rate.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'results = {"pass": 92, "fail": 3, "blocked": 5}\nexecuted = results["pass"] + results["fail"]\npass_rate = results["pass"] / executed * 100\nprint(f"pass_rate={pass_rate:.1f}% blocked={results[\'blocked\']} req_coverage=90%")',
          explanation: {
            ar: "نسبة نجاح منفذ تقرأ مع حظر وتغطية متطلبات لا وحدها.",
            en: "Executed pass rate read with blocked and requirement coverage, not alone.",
          },
          expectedOutput: "pass_rate=96.8% blocked=5 req_coverage=90%",
        },
        table: {
          title: {
            ar: "قرار: مقياس وسؤال قراره وتحذير تزييفه",
            en: "Decision: metric, decision question, fakery warning",
          },
          headers: {
            ar: ["المقياس", "سؤال قرار", "تحذير"],
            en: ["Metric", "Decision question", "Warning"],
          },
          rows: [
            {
              cellsAr: [
                "تغطية متطلبات ومخاطر",
                "هل غطينا ما يهم إطلاقًا؟",
                "عدد حالات وحده يضخم تافهًا مكررًا",
              ],
              cellsEn: [
                "Requirement/risk coverage",
                "Did we cover what matters for release?",
                "Case count alone inflates trivial duplicates",
              ],
            },
            {
              cellsAr: [
                "نجاح/فشل/حظر",
                "هل بناء مستقر وقابل حكم؟",
                "حذف حظر من مقام يزيف نسبة",
              ],
              cellsEn: [
                "Pass/fail/blocked",
                "Is build stable and judgeable?",
                "Removing blocked from denominator fakes rate",
              ],
            },
            {
              cellsAr: [
                "عيوب وتسرب وإعادة فتح",
                "هل نكشف مبكرًا ونصلح بثبات؟",
                "عيوب قليلة قد تعني فحصًا قليلًا",
              ],
              cellsEn: [
                "Defects/leakage/reopen",
                "Do we detect early and fix stably?",
                "Few defects may mean little checking",
              ],
            },
            {
              cellsAr: [
                "تقلب وزمن بوابة",
                "هل إشارة CI موثوقة وسريعة؟",
                "إعادة حتى أخضر تخفي تقلبًا",
              ],
              cellsEn: [
                "Flakiness and gate time",
                "Is CI signal trusted and fast?",
                "Rerun to green hides flakiness",
              ],
            },
            {
              cellsAr: [
                "إكمال مهمة ورضا مستخدم",
                "هل منتج نافع سهل فعلًا؟",
                "عينة صغيرة لا تثبت سكانًا كاملين",
              ],
              cellsEn: [
                "Task completion and user satisfaction",
                "Is product truly useful and easy?",
                "Small sample does not prove whole population",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: رقم بلا نطاق وبناء وفترة زخرفة",
            en: "Note: a number without scope, build, and period is decoration",
          },
          body: {
            ar: "كل مقياس في تقرير يسمي نطاقه وبناءه وفترته ومقامه حتى يقارن ويحكم بصدق.",
            en: "Every report metric names scope, build, period, and denominator so it compares and judges honestly.",
          },
        },
      },
      {
        title: {
          ar: "تقرير ملخص وتوصية إطلاق مشروطة",
          en: "Summary report and conditional release recommendation",
        },
        paragraphs: {
          ar: [
            "توصية إطلاق ليست نعم أو لا فقط؛ خيارات: إطلاق كامل، إطلاق مشروط بإصلاح وتراجع ومراقبة، إطلاق جزئي بلا ميزة خطرة، أو تأجيل بعيب مانع. كل خيار مخاطر وكلفة ومالك قبول. مختبر يقدم أدلة وتوصية مهنية، ومالك منتج يقرر قبول خطر عمل ويوثق قراره وتاريخه.",
            "مراقبة بعد إطلاق جزء تقرير: مؤشرات خطأ ودفع وأداء وشكاوى، وحدود تراجع (Rollback) أو إيقاف ميزة، ومالك مناوب. إطلاق بلا مراقبة وتراجع مقامرة؛ عيب متبق مقبول يحتاج عينًا وخطة خروج لا أملًا.",
          ],
          en: [
            "Release recommendation is not only yes or no; options: full release, conditional release with fix/regression/monitoring, partial release without risky feature, or delay for a blocker. Each option has risks, cost, and acceptance owner. Tester provides evidence and professional recommendation; product owner decides business risk acceptance and documents decision and date.",
            "Post-release monitoring is part of the report: error, payment, performance, and complaint indicators; rollback or feature-disable limits; on-call owner. Release without monitoring and rollback is gambling; an accepted residual defect needs eyes and an exit plan, not hope.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Test Summary: coupon campaign, staging build 1.4.3\nScope in: coupon math/expiry/cap/checkout. Out: redesign.\nCoverage: requirements 90%, critical risks 100%.\nResults: 92 pass, 3 fail, 5 blocked (payment sandbox down).\nOpen: 1 major expired-message wording. Perf/security/a11y: pass.\nRecommendation: conditional GO after wording fix + regression,\nmonitor payment errors, rollback flag ready. Owner: PM.",
          explanation: {
            ar: "ملخص قرار بنطاق وتغطية ونتائج ومخاطر وتوصية ومراقبة ومالك.",
            en: "Decision summary with scope, coverage, results, risks, recommendation, monitoring, owner.",
          },
          expectedOutput:
            "Release recommendation ready for product owner decision",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: توصية بخيارات ومخاطر لا بوابة صماء",
            en: "Tip: recommendation with options and risks, not a deaf gate",
          },
          body: {
            ar: "مالك قرار يختار بين إطلاق مشروط وجزئي وتأجيل بأدلة واضحة وكلفة كل خيار.",
            en: "Decision owner chooses conditional, partial, or delay with clear evidence and each option's cost.",
          },
        },
      },
      {
        title: {
          ar: "مهنة مختبر ومعرض أعمال وشهادات بصدق",
          en: "Tester career, portfolio, and certifications honestly",
        },
        paragraphs: {
          ar: [
            "مسار مهنة يتدرج من تنفيذ حالات وبلاغات دقيقة، إلى تصميم مخاطر وأتمتة وAPI وواجهة، إلى استراتيجية جودة وقيادة وقياس وتحسين عملية. مهارات مركبة: تفكير نقدي وفضول منظم، برمجة وأدوات، مجال عمل كتجارة أو مصرفية، تواصل كتابة وفرز وقرار، وأخلاق أمان وخصوصية. أدوات تتغير، وحكم جودة ومخاطر يبقى أصل مهنة.",
            "معرض أعمال (Portfolio) أدلة قابلة تحقق لا شعارات: مشروع اختبار متجر بمستودع حالات وpytest وPlaywright وPostman وتقارير عيوب وتقرير إطلاق، ببيانات وهمية وشرح قرارات مخاطر وهرم. شهادة ISTQB أساس مصطلحات ومفاهيم مفيد وحدودها أنها لا تثبت مهارة عملية وحدها؛ مشروع موثق ومقابلة تفكير يثبتان أكثر. لا تدع خبرة أو أدوات لم تمارسها فعلًا.",
          ],
          en: [
            "Career path grows from executing cases and precise reports, to risk design, automation, API and UI, to quality strategy, leadership, measurement, and process improvement. Compound skills: critical thinking and organized curiosity, programming and tools, business domain like commerce or banking, communication writing/triage/decision, and security/privacy ethics. Tools change; quality and risk judgment remain the career asset.",
            "A portfolio is verifiable evidence, not slogans: a store testing project with case repository, pytest, Playwright, Postman, defect reports, and release report, with fake data and explained risk/pyramid decisions. ISTQB certification is a useful terminology/concept foundation whose limit is not proving practical skill alone; a documented project and thinking interview prove more. Do not claim experience or tools you have not actually practiced.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Portfolio: Sanad Store QA project (fake data)\n- Test plan, risk matrix, traceability\n- pytest unit/API, Playwright journeys, Postman collection\n- Defect reports, exploratory charters, a11y/perf/security notes\n- CI gate, flaky policy, release summary with residual risks",
          explanation: {
            ar: "معرض أعمال بأدلة مشاريع وقرارات جودة قابلة تحقق ومقابلة.",
            en: "Portfolio with verifiable project evidence and quality decisions for interview.",
          },
          expectedOutput: "Portfolio evidence ready, no inflated claims",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: شهادة بلا ممارسة لا تصنع مختبرًا",
            en: "Warning: a certificate without practice does not make a tester",
          },
          body: {
            ar: "مفاهيم ISTQB أساس، ومشروع موثق وبلاغات وحالات وأتمتة عاملة دليل مهارة.",
            en: "ISTQB concepts are a foundation; documented project, reports, cases, and working automation are skill evidence.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: رقم وحيد بطولي بلا مقام ونطاق وبناء",
          en: "Mistake: single heroic number with no denominator, scope, or build",
        },
        body: {
          ar: "نسبة نجاح أو تغطية وحدها تزيف قرارًا. حزمة مقاييس متقاطعة بسياق كامل.",
          en: "Pass rate or coverage alone fakes a decision. Cross-checking metric bundle with full context.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: محفزات تعلم إخفاء عيوب وتضخيم حالات",
          en: "Mistake: incentives teaching defect hiding and case inflation",
        },
        body: {
          ar: "مقاييس تعلم فريق وتحسين عملية، ومراجعة سلوك تولده لا رقم فقط.",
          en: "Team learning and process-improvement metrics, reviewing bred behavior, not only numbers.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تقرير إطلاق بلا مخاطر متبقية ومالك قرار",
          en: "Mistake: release report with no residual risks or decision owner",
        },
        body: {
          ar: "توصية بخيارات ومراقبة وتراجع ومالك قبول خطر موثق.",
          en: "Recommendation with options, monitoring, rollback, and documented risk-acceptance owner.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اقرأ لوحة مقاييس بصدق",
          en: "Exercise: read a metrics dashboard honestly",
        },
        prompt: {
          ar: "لوحة: نجاح 100% من 20 حالة سهلة، حظر محذوف، تغطية متطلبات 40%، عيوب إنتاج متزايدة. اكتب تشخيصًا وتوصية قرار بأسئلة إضافية.",
          en: "Dashboard: 100% pass from 20 easy cases, blocked removed, requirement coverage 40%, production defects rising. Write diagnosis and decision recommendation with additional questions.",
        },
        requirements: {
          ar: [
            "كشف تزييف مقام ونطاق صغير.",
            "حزمة مقاييس بديلة مرتبطة بمخاطر إطلاق.",
          ],
          en: [
            "Expose denominator fakery and small scope.",
            "Alternative metric bundle tied to release risks.",
          ],
        },
        hint: {
          ar: "اسأل ما لم يفحص وما حذف من مقام وأين تسرب عيوب.",
          en: "Ask what was not checked, what was removed from denominator, where defects leaked.",
        },
        solution: {
          language: "text",
          code: "Diagnosis: easy narrow scope, blocked hidden, risk coverage low,\nproduction leakage rising -> green is misleading.\nAsk: critical requirement coverage? blocked causes? flaky rate?\nRecommendation: no release confidence until risk coverage and\nblocked resolved; report bundle with scope/build/denominator.",
          explanation: {
            ar: "قراءة متقاطعة تكشف رقمًا بطوليًا زائفًا وتعيد قرارًا لمخاطر.",
            en: "Cross-reading exposes a fake heroic number and returns decision to risks.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقرير إطلاق صفحة واحدة",
          en: "Exercise: one-page release report",
        },
        prompt: {
          ar: "اكتب تقرير ملخص لإطلاق ميزة استرداد: نطاق وتغطية ونتائج وعيوب مفتوحة وأداء وأمان وإتاحة ومخاطر وتوصية ومراقبة ومالك.",
          en: "Write a summary report for a refund feature release: scope, coverage, results, open defects, performance/security/accessibility, risks, recommendation, monitoring, owner.",
        },
        requirements: {
          ar: [
            "توصية خيارات لا نعم صماء أو لا صماء.",
            "مخاطر متبقية ومراقبة وتراجع صريحة.",
          ],
          en: [
            "Options recommendation, not deaf yes or no.",
            "Explicit residual risks, monitoring, and rollback.",
          ],
        },
        hint: {
          ar: "متن يقرأ دقائق وملحق أدلة يربط حالات وبلاغات.",
          en: "Body reads in minutes; evidence appendix links cases and reports.",
        },
        solution: {
          language: "text",
          code: "Refund release, staging build 2.1.0. Scope in: full/partial/\nduplicate refund. Out: exchanges. Req coverage 95%, critical\nrisks 100%. Results 88 pass 2 fail 1 blocked. Open major:\nduplicate refund guard under concurrency. Perf/sec/a11y pass.\nRecommendation: NO-GO until duplicate guard fixed+regressed;\nthen conditional GO with payment monitoring and rollback flag.",
          explanation: {
            ar: "تقرير قرار قصير بأدلة ومخاطر وتوصية ومراقبة ومالك.",
            en: "Short decision report with evidence, risks, recommendation, monitoring, owner.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مقياس جيد يرتبط بسؤال قرار ونطاق وبناء وفترة ومقام صريح.",
      "حزمة مقاييس متقاطعة تكشف تزييف نجاح أو تغطية أو عيوب وحيدة.",
      "محفزات منحرفة تعلم إخفاء وتضخيمًا؛ صمم مقاييس تعلم وتحسين.",
      "تقرير ملخص قرار بنطاق وأدلة ومخاطر متبقية وتوصية ومراقبة ومالك.",
      "مهنة مختبر حكم مخاطر ومهارات مركبة ومعرض أدلة، وشهادة أساس لا بديل ممارسة.",
    ],
    takeawaysEn: [
      "Good metric ties to decision question, scope, build, period, explicit denominator.",
      "Cross-checking metric bundle reveals faked pass, coverage, or defect numbers alone.",
      "Perverse incentives teach hiding and inflation; design learning/improvement metrics.",
      "Summary report is a decision with scope, evidence, residual risks, recommendation, monitoring, owner.",
      "Tester career is risk judgment, compound skills, evidence portfolio; certification is foundation, not practice substitute.",
    ],
    glossary: [
      {
        term: "مقياس جودة (Quality Metric)",
        definition: {
          ar: "رقم مرتبط بسؤال قرار ونطاق وبناء وفترة ومقام صريح.",
          en: "Number tied to decision question, scope, build, period, explicit denominator.",
        },
      },
      {
        term: "تقرير ملخص اختبار (Test Summary Report)",
        definition: {
          ar: "وثيقة قرار بنطاق وأدلة ونتائج ومخاطر متبقية وتوصية إطلاق.",
          en: "Decision document with scope, evidence, results, residual risks, release recommendation.",
        },
      },
      {
        term: "مخاطر متبقية (Residual Risks)",
        definition: {
          ar: "مخاطر معروفة باقية عند إطلاق يقبلها مالك قرار موثقًا.",
          en: "Known risks remaining at release, accepted documented by decision owner.",
        },
      },
      {
        term: "محفز منحرف (Perverse Incentive)",
        definition: {
          ar: "مكافأة أو عقاب يولد سلوك إخفاء أو تضخيم ضد جودة.",
          en: "Reward or punishment breeding hiding/inflation behavior against quality.",
        },
      },
      {
        term: "معرض أعمال (Portfolio)",
        definition: {
          ar: "أدلة مشاريع وقرارات جودة قابلة تحقق تثبت مهارة عملية.",
          en: "Verifiable project evidence and quality decisions proving practical skill.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'results = {"pass": 92, "fail": 3, "blocked": 5}\nexecuted = results["pass"] + results["fail"]\npass_rate = results["pass"] / executed * 100\nprint(f"pass_rate={pass_rate:.1f}% blocked={results[\'blocked\']} req_coverage=90%")',
    quiz: [
      {
        questionAr: "نجاح 100% من عشر حالات سهلة وتغطية متطلبات 30%. الحكم؟",
        questionEn:
          "100% pass from ten easy cases, requirement coverage 30%. Verdict?",
        optionsAr: [
          "جودة كاملة مثبتة",
          "احذف متطلبات غير مغطاة",
          "عيوب إنتاج مستحيلة",
          "ثقة إطلاق ضعيفة؛ نطاق ضيق ومخاطر غير مغطاة",
        ],
        optionsEn: [
          "Complete quality proven",
          "Delete uncovered requirements",
          "Production defects impossible",
          "Weak release confidence; narrow scope, uncovered risks",
        ],
        answer: 3,
        explanationAr: "رقم وحيد بلا نطاق وتغطية مخاطر يزيف قرارًا.",
        explanationEn:
          "Single number without scope and risk coverage fakes a decision.",
      },
      {
        questionAr:
          "فريق يعاقب على عدد بلاغات عيوب فقلت بلاغات وازداد إنتاج عيوبًا. الظاهرة؟",
        questionEn:
          "Team punished by defect report count; reports fell, production defects rose. Phenomenon?",
        optionsAr: [
          "محفز منحرف علم إخفاء عيوب لا تحسين جودة",
          "تحسين عملية ناجح",
          "تغطية كاملة",
          "فرز مثالي",
        ],
        optionsEn: [
          "Perverse incentive taught hiding defects, not improving quality",
          "Successful process improvement",
          "Complete coverage",
          "Perfect triage",
        ],
        answer: 0,
        explanationAr: "مقياس بلا حكمة يلعب به بسلوك ضد هدف جودة.",
        explanationEn:
          "Metric without wisdom is gamed by behavior against quality goal.",
      },
      {
        questionAr: "تقرير إطلاق بلا مخاطر متبقية ومالك قرار ومراقبة. نقصه؟",
        questionEn:
          "Release report with no residual risks, decision owner, or monitoring. Its gap?",
        optionsAr: [
          "يحتاج لونًا فقط",
          "وثيقة أرقام لا قرار إطلاق قابل قبول ومتابعة",
          "مثالي لأنه قصير",
          "يلغي اختبارًا",
        ],
        optionsEn: [
          "Only needs color",
          "Number document, not an acceptable followable release decision",
          "Perfect because short",
          "Cancels testing",
        ],
        answer: 1,
        explanationAr:
          "قرار إطلاق يحتاج خيارات ومخاطر ومالك قبول ومراقبة وتراجعًا.",
        explanationEn:
          "Release decision needs options, risks, acceptance owner, monitoring, rollback.",
      },
      {
        questionAr:
          "شهادة ISTQB وحدها في سيرة بلا مشروع أو أتمتة عاملة. تقييم صادق؟",
        questionEn:
          "ISTQB certificate alone on a CV, no project or working automation. Honest assessment?",
        optionsAr: [
          "خبرة مختبر كاملة مثبتة",
          "عديمة قيمة إطلاقًا",
          "أساس مفاهيم مفيد لا يثبت مهارة عملية وحده",
          "تغني عن معرض أعمال ومقابلة تفكير",
        ],
        optionsEn: [
          "Complete tester experience proven",
          "Completely worthless",
          "Useful concept foundation, does not alone prove practical skill",
          "Replaces portfolio and thinking interview",
        ],
        answer: 2,
        explanationAr:
          "أدلة مشاريع وقرارات وحالات وبلاغات تثبت ممارسة فوق مفاهيم.",
        explanationEn:
          "Project evidence, decisions, cases, and reports prove practice beyond concepts.",
      },
    ],
  },
  {
    slug: "capstone-qa-release-audit-rubric",
    titleAr: "المشروع الختامي (Capstone): تدقيق جودة وإطلاق متجر كامل",
    titleEn: "Capstone: complete store quality and release audit",
    summaryAr:
      "مشروع ختامي يجمع الكورس كله في تدقيق جودة (QA Audit) لمتجر سند قبل حملة موسمية: خطة ومخاطر وتتبع، حالات تصميم حدود وقرار وحالة، وحدة وتكامل وAPI وواجهة وتوافق، أداء وأمان وإتاحة واستكشاف وقابلية وقبول، بيانات وبيئات وبوابة CI، عيوب وفرز، وتقرير إطلاق بمخاطر متبقية. سلّم تقييم (Rubric) مئة نقطة ونجاح ستين بلا صفر محور، وشهادة إتمام مسار سند لا شهادة مهنية خارجية.",
    summaryEn:
      "A capstone gathering the whole course in a QA audit of Sanad Store before a seasonal campaign: plan, risks, traceability; boundary/decision/state design cases; unit, integration, API, UI, compatibility; performance, security, accessibility, exploratory, usability, acceptance; data, environments, CI gate; defects and triage; and a release report with residual risks. A 100-point rubric, sixty to pass with no zero axis, and a Sanad track completion certificate, not an external professional certification.",
    duration: "180 دقيقة",
    source:
      "https://www.istqb.org/certifications/certified-tester-foundation-level",
    prerequisitesAr: [
      "كل دروس الكورس: أساسيات وتصميم وأتمتة وتخصصات وتقارير وقرار إطلاق.",
      "بيئة QA مصرحة وبيانات وهمية وحسابات اختبار فقط؛ لا إنتاج ولا أسرار حقيقية.",
    ],
    prerequisitesEn: [
      "All course lessons: foundations, design, automation, specialties, reports, release decision.",
      "Authorized QA environment, fake data, test accounts only; no production or real secrets.",
    ],
    objectivesAr: [
      "بناء خطة تدقيق بمخاطر ونطاق وتتبع متطلبات حملة موسمية.",
      "تنفيذ طبقات فحص وحدة وتكامل وAPI وواجهة وتوافق بأدلة قابلة إعادة.",
      "فحص أداء وأمان وإتاحة واستكشاف وقابلية وقبول بحدود مصرحة آمنة.",
      "فرز عيوب وخطورة وأولوية وإعادة اختبار وتراجع قبل قرار إطلاق.",
      "تقديم تقرير إطلاق وتوصية ومخاطر متبقية ومراقبة وتراجع لمالك قرار.",
    ],
    objectivesEn: [
      "Build an audit plan with risks, scope, and seasonal campaign requirement traceability.",
      "Execute unit, integration, API, UI, and compatibility check layers with repeatable evidence.",
      "Check performance, security, accessibility, exploratory, usability, and acceptance within safe authorized limits.",
      "Triage defects by severity/priority, retest, and regress before release decision.",
      "Present a release report, recommendation, residual risks, monitoring, and rollback to decision owner.",
    ],
    explanationAr: [
      "سيناريو مشروع: متجر سند يطلق حملة قسائم موسمية بعد أسبوع، ومالك منتج يطلب تدقيق جودة مستقلًا وقرار إطلاق مدعومًا بأدلة. نطاق داخل: دخول وسلة وقسيمة ودفع واسترداد وبحث وإشعارات، وخارج: إعادة تصميم رئيسية ومنتج رقمي جديد لم يبن بعد. كل قرار نطاق ومخاطر يوثق بمالك ومبرر؛ تدقيق بلا نطاق يتمدد حتى يفقد موعد حملة معناه.",
      "خطة تدقيق ترتب مخاطر: مال دفع واسترداد وتكديس قسائم، أمان حسابات وطلبات، أداء ذروة حملة، إتاحة وتوافق هاتف عربي، وقابلية اكتشاف قسيمة. مصفوفة تتبع تربط كل متطلب حملة بحالات وطبقات ونتائج وعيوب. هرم فحص يوزع قواعد لوحدة وAPI، تعاونًا لتكامل وعقد، رحلات حرجة لواجهة، وقيمة لقبول؛ لا طبقة واحدة تحمل تدقيقًا كاملًا.",
      "تنفيذ منظم ببيانات اصطناعية حتمية وبيئة QA متكافئة وبوابة CI: دخان بناء، وحدة حدود، تكامل طلب ومخزون، عقد API وحراس أمان، رحلات Playwright دلالية، مصفوفة توافق هاتف، k6 حمل مصرح، ZAP ويدوي صلاحيات، axe ولوحة وقارئ، ميثاق استكشافي تكديس، جلسات قابلية صغيرة، وسيناريوهات قبول BDD. كل نتيجة بدليل وبناء وبيئة وحكم دقيق.",
      "خاتمة تدقيق تقرير قرار لا كومة لقطات: تغطية متطلبات ومخاطر، نتائج وحظر، عيوب مفتوحة بخطورة وأولوية، أداء وأمان وإتاحة وتوافق وقابلية ملخصة، مخاطر متبقية وخيارات إطلاق مشروط أو جزئي أو تأجيل، مراقبة وتراجع ومالك قبول. سلّم مئة نقطة يقيم خطة وتصميمًا وأتمتة وتخصصات وتقارير وقرارًا؛ نجاح ستين بلا صفر محور حتى لا يعوض تقرير جميل غياب أمان أو أتمتة.",
    ],
    explanationEn: [
      "Project scenario: Sanad Store launches a seasonal coupon campaign in a week; the product owner requests an independent quality audit and evidence-backed release decision. In scope: login, cart, coupon, payment, refund, search, notifications. Out: home redesign and a new digital product not yet built. Every scope/risk decision is documented with owner and rationale; an audit without scope expands until the campaign date loses meaning.",
      "Audit plan ranks risks: payment/refund money and coupon stacking, account/order security, campaign peak performance, Arabic phone accessibility/compatibility, and coupon discoverability usability. Traceability matrix links each campaign requirement to cases, layers, results, defects. Check pyramid distributes rules to unit/API, cooperation to integration/contract, critical journeys to UI, value to acceptance; no single layer carries a full audit.",
      "Organized execution with deterministic synthetic data, parity QA environment, and CI gate: build smoke, boundary unit, order/stock integration, API contract and security guards, semantic Playwright journeys, phone compatibility matrix, authorized k6 load, ZAP and manual permissions, axe/keyboard/reader, stacking exploratory charter, small usability sessions, and BDD acceptance scenarios. Every result with evidence, build, environment, and precise verdict.",
      "Audit conclusion is a decision report, not a pile of screenshots: requirement/risk coverage, results and blocked, open defects by severity/priority, summarized performance/security/accessibility/compatibility/usability, residual risks and conditional/partial/delay options, monitoring, rollback, acceptance owner. A 100-point rubric assesses plan, design, automation, specialties, reports, and decision; sixty to pass with no zero axis so a pretty report cannot compensate for absent security or automation.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — خطة تدقيق في صفحة",
          en: "Start here: an easy example first — audit plan on one page",
        },
        paragraphs: {
          ar: [
            "قبل أي تشغيل، صفحة خطة تحسم نطاقًا ومخاطر وطبقات ومعايير خروج ومالك قرار. إن لم تستطع شرح تدقيقك في صفحة، فهو تجميع أنشطة لا خطة. صفحة واضحة توجه أسبوع عمل وتمنع توسع نطاق صامتًا وضياع مخاطر مال وأمان وأداء.",
            "شرح سطرًا سطرًا: (1) scope_in رحلات حملة داخل تدقيق. (2) scope_out مستبعد صريح بمبرر ضمني عدم بناء أو عدم تغيير. (3) top_risks مال وأمان وأداء وإتاحة هاتف مرتبة. (4) layers طبقات فحص هرمية. (5) exit معايير خروج حرجة ومانع ومخاطر مقبولة. اطبع خطة وشاركها مالكًا قبل تنفيذ؛ اتفاق مبكر يمنع جدل تقرير أخير.",
          ],
          en: [
            "Before any run, a one-page plan settles scope, risks, layers, exit criteria, and decision owner. If you cannot explain your audit on one page, it is an activity pile, not a plan. A clear page directs a week of work and prevents silent scope expansion and lost money/security/performance risks.",
            "Line by line: (1) scope_in is campaign journeys inside audit. (2) scope_out is explicit exclusion, implicitly not built or unchanged. (3) top_risks are money, security, performance, phone accessibility ranked. (4) layers are pyramid check layers. (5) exit is critical criteria, blockers, accepted risks. Print the plan and share with owner before execution; early agreement prevents final-report debate.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'audit = {\n    "scope_in": ["login", "cart", "coupon", "pay", "refund", "search"],\n    "scope_out": ["home redesign", "new digital product"],\n    "top_risks": ["money", "security", "peak performance", "phone a11y"],\n    "layers": ["unit", "integration", "api", "ui", "acceptance"],\n    "exit": "critical pass, no blocker, residual risks accepted",\n}\nfor key, value in audit.items():\n    print(key, ":", value)',
          explanation: {
            ar: "خطة تدقيق صفحة واحدة بنطاق ومخاطر وطبقات ومعايير خروج.",
            en: "One-page audit plan with scope, risks, layers, and exit criteria.",
          },
          expectedOutput:
            "scope_in : ['login', 'cart', 'coupon', 'pay', 'refund', 'search']\nscope_out : ['home redesign', 'new digital product']\ntop_risks : ['money', 'security', 'peak performance', 'phone a11y']\nlayers : ['unit', 'integration', 'api', 'ui', 'acceptance']\nexit : critical pass, no blocker, residual risks accepted",
        },
        table: {
          title: {
            ar: "سلّم تقييم المشروع الختامي (Rubric)",
            en: "Capstone rubric",
          },
          headers: {
            ar: ["المحور", "نقاط", "دليل نجاح"],
            en: ["Axis", "Points", "Success evidence"],
          },
          rows: [
            {
              cellsAr: [
                "خطة ومخاطر وتتبع ونطاق",
                "15",
                "صفحة خطة ومصفوفة متطلب-حالة-نتيجة",
              ],
              cellsEn: [
                "Plan, risks, traceability, scope",
                "15",
                "One-page plan and requirement-case-result matrix",
              ],
            },
            {
              cellsAr: [
                "تصميم حالات حدود وقرار وحالة وسلبية",
                "15",
                "حالات محسوبة مبررة لا عشوائية",
              ],
              cellsEn: [
                "Boundary/decision/state/negative design",
                "15",
                "Counted justified cases, not random",
              ],
            },
            {
              cellsAr: [
                "أتمتة وحدة وتكامل وAPI وواجهة وCI",
                "25",
                "مجموعة عاملة موثوقة وبوابة وتقارير",
              ],
              cellsEn: [
                "Unit/integration/API/UI/CI automation",
                "25",
                "Working reliable suite, gate, and reports",
              ],
            },
            {
              cellsAr: [
                "أداء وأمان وإتاحة وتوافق واستكشاف وقابلية",
                "20",
                "فحوص مصرحة آمنة بأدلة وحدود",
              ],
              cellsEn: [
                "Performance/security/a11y/compatibility/exploratory/usability",
                "20",
                "Safe authorized checks with evidence and limits",
              ],
            },
            {
              cellsAr: [
                "عيوب وفرز وإعادة اختبار وتراجع",
                "10",
                "بلاغات قابلة إعادة وخطورة وأولوية منفصلتان",
              ],
              cellsEn: [
                "Defects, triage, retest, regression",
                "10",
                "Reproducible reports, separate severity/priority",
              ],
            },
            {
              cellsAr: [
                "تقرير إطلاق وتوصية ومخاطر ومراقبة",
                "15",
                "قرار خيارات لمالك بمخاطر متبقية وتراجع",
              ],
              cellsEn: [
                "Release report, recommendation, risks, monitoring",
                "15",
                "Options decision for owner with residual risks and rollback",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: نجاح ستين بلا صفر محور",
            en: "Note: sixty to pass with no zero axis",
          },
          body: {
            ar: "تقرير جميل لا يعوض غياب أمان أو أتمتة أو خطة؛ كل محور حد أدنى دليل.",
            en: "A pretty report does not compensate for absent security, automation, or plan; every axis needs minimum evidence.",
          },
        },
      },
      {
        title: {
          ar: "تنفيذ طبقات بأدلة: من وحدة إلى قبول",
          en: "Executing layers with evidence: unit to acceptance",
        },
        paragraphs: {
          ar: [
            "نفذ بترتيب هرمي وخطورة: دخان بناء وبيئة، وحدة قواعد مال وحدود، تكامل طلب ومخزون وعقد API وحراس، رحلات واجهة حرجة وتوافق هاتف، ثم تخصصات أداء وأمان وإتاحة واستكشاف وقابلية وقبول. سجل كل طبقة ببناء وبيئة وبيانات وحكم ودليل، وحظر بسبب لا يخفى في نسبة نجاح.",
            "عيوب أثناء تدقيق تفرز فورًا بحسب مانع إطلاق: تسريب طلب أو دفع مكرر يوقف ويصعد، رسالة قسيمة مربكة تجدول بإصلاح وتراجع، لون ثانوي يسجل منخفضًا. إعادة اختبار وتراجع جيران قبل تقرير أخير؛ تدقيق يكتشف ولا يغلق حلقة إصلاح نصف قيمة.",
          ],
          en: [
            "Execute in pyramid and risk order: build/environment smoke, money-rule and boundary unit, order/stock integration, API contract and guards, critical UI journeys and phone compatibility, then performance/security/accessibility/exploratory/usability/acceptance specialties. Record each layer with build, environment, data, verdict, evidence, and blocked with cause not hidden in pass rate.",
            "Defects during audit triage immediately by release blocker: order leak or duplicate payment stops and escalates, confusing coupon message schedules with fix/regression, secondary color records low. Retest and neighbor regression before final report; an audit that discovers without closing the fix loop is half value.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# بوابة تدقيق مرتبة سريعًا أولًا في CI مصرحة\npytest tests/unit tests/api -q\npytest tests/ui/test_purchase_journey.py -q\n# تقارير: coverage, axe, k6 thresholds, ZAP alerts reviewed manually",
          explanation: {
            ar: "طبقات أتمتة عاملة بترتيب هرمي وتقارير تخصصات تراجع يدويًا.",
            en: "Working automation layers in pyramid order, specialty reports reviewed manually.",
          },
          expectedOutput:
            "unit/api passed, purchase journey passed, reports attached",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: دليل كل طبقة يربط متطلبًا وخطرًا",
            en: "Tip: each layer's evidence links requirement and risk",
          },
          body: {
            ar: "لقطة أو تقرير بلا متطلب وخطر وبناء وحكم ضجيج؛ اربطه بمصفوفة تتبع.",
            en: "A screenshot or report without requirement, risk, build, and verdict is noise; link it to the traceability matrix.",
          },
        },
      },
      {
        title: {
          ar: "قرار إطلاق وشهادة مسار وخطوة مهنية تالية",
          en: "Release decision, track certificate, and next professional step",
        },
        paragraphs: {
          ar: [
            "قدم تقريرًا لمالك قرار بخيارات: إطلاق كامل إن تحققت معايير خروج، مشروط بإصلاح وتراجع ومراقبة، جزئي بلا قسائم إن خطر مال باقٍ، أو تأجيل بمانع أمان أو دفع. كل خيار كلفة ومخاطر ومالك قبول وحد تراجع. توصية مهنية واضحة مع أدلة أقوى من نعم خجولة أو لا صماء.",
            "شهادة إتمام مسار سند تثبت إكمال كورس ومشروع ختامي بسلّم، ولا تدعي شهادة ISTQB أو خبرة مهنية خارجية. خطوة تالية معرض أعمال بمشروع تدقيق منقح ببيانات وهمية، وتعمق أتمتة أو أمان أو أداء بحسب هدف مهني، وممارسة بلاغات وتصميم على منتجات مصرحة. جودة مهنة حكم مخاطر مستمر لا درس أخير منتهٍ.",
          ],
          en: [
            "Present a report to the decision owner with options: full release if exit criteria met, conditional with fix/regression/monitoring, partial without coupons if money risk remains, or delay for a security/payment blocker. Each option has cost, risks, acceptance owner, and rollback limit. A clear professional recommendation with evidence beats a shy yes or deaf no.",
            "A Sanad track completion certificate proves completing the course and capstone by rubric; it does not claim ISTQB certification or external professional experience. Next step is a portfolio with a revised audit project using fake data, deepening automation/security/performance by career goal, and practicing reports/design on authorized products. Quality as a profession is continuous risk judgment, not a finished final lesson.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Capstone decision: conditional GO\nEvidence: plan/traceability, layered automation, specialty checks\nOpen: 1 major coupon message, fix + regression before launch\nResidual: peak payment monitored, rollback flag ready\nRubric: 82/100, no zero axis. Owner decision documented.",
          explanation: {
            ar: "قرار ختامي مشروط بأدلة ومخاطر وسلّم ومالك موثق.",
            en: "Conditional capstone decision with evidence, risks, rubric, documented owner.",
          },
          expectedOutput: "Capstone ready for owner decision and portfolio",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: شهادة مسار لا تدعي اعتمادًا خارجيًا",
            en: "Warning: track certificate must not claim external accreditation",
          },
          body: {
            ar: "صدق حدود شهادة وخبرة في سيرة ومعرض أعمال جزء أخلاق مهنة جودة.",
            en: "Honesty about certificate and experience limits on CV and portfolio is part of quality profession ethics.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تدقيق بلا نطاق ومخاطر وتتبع",
          en: "Mistake: audit with no scope, risks, or traceability",
        },
        body: {
          ar: "أنشطة متناثرة لا قرار. صفحة خطة ومصفوفة متطلب-حالة-نتيجة قبل تنفيذ.",
          en: "Scattered activities, no decision. One-page plan and requirement-case-result matrix before execution.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: طبقة واحدة تحمل كل ثقة إطلاق",
          en: "Mistake: one layer carrying all release confidence",
        },
        body: {
          ar: "واجهة فقط أو API فقط يترك أبواب عيوب. هرم طبقات وتخصصات بأدلة مرتبطة.",
          en: "UI only or API only leaves defect doors. Layer pyramid and specialties with linked evidence.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تقرير كومة لقطات بلا توصية ومخاطر ومالك",
          en: "Mistake: report as screenshot pile with no recommendation, risks, or owner",
        },
        body: {
          ar: "قرار خيارات ومخاطر متبقية ومراقبة وتراجع ومالك قبول موثق.",
          en: "Options decision, residual risks, monitoring, rollback, documented acceptance owner.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين ختامي: تدقيق كامل بسلّم",
          en: "Capstone exercise: full audit by rubric",
        },
        prompt: {
          ar: "نفذ تدقيق متجر سند أو منتج مصرح تملكه: خطة وتتبع وتصميم وأتمتة طبقات وتخصصات وعيوب وتقرير إطلاق، وقيم نفسك بسلّم مئة بلا صفر محور.",
          en: "Execute an audit of Sanad Store or an authorized product you own: plan, traceability, design, layered automation, specialties, defects, release report; self-assess by 100-point rubric with no zero axis.",
        },
        requirements: {
          ar: [
            "أدلة قابلة إعادة لكل محور سلّم.",
            "بيانات وهمية وبيئة مصرحة وأسرار خارج ملفات.",
          ],
          en: [
            "Repeatable evidence for every rubric axis.",
            "Fake data, authorized environment, secrets outside files.",
          ],
        },
        hint: {
          ar: "ابدأ صفحة خطة ومخاطر، ودع هرمًا يوزع جهدًا لا حماس أداة.",
          en: "Start with one-page plan and risks; let the pyramid distribute effort, not tool enthusiasm.",
        },
        solution: {
          language: "text",
          code: "Deliverables: audit plan + traceability matrix; design cases;\npytest/Playwright/Postman suite + CI gate; k6/ZAP/axe notes;\nexploratory charter + usability sessions + BDD acceptance;\ndefect reports with retest/regression; release report with\nresidual risks, monitoring, rollback, owner decision; rubric.",
          explanation: {
            ar: "حزمة تدقيق كاملة بأدلة طبقات وتخصصات وقرار إطلاق.",
            en: "Complete audit package with layer/specialty evidence and release decision.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عرض قرار لمالك منتج",
          en: "Exercise: present decision to product owner",
        },
        prompt: {
          ar: "اعرض تقرير إطلاق في صفحة أو شرائح قليلة: توصية وخيارات ومخاطر متبقية وكلفة ومراقبة وتراجع، واطلب قرار قبول موثقًا.",
          en: "Present a release report in one page or few slides: recommendation, options, residual risks, cost, monitoring, rollback; request a documented acceptance decision.",
        },
        requirements: {
          ar: [
            "توصية واضحة لا كومة أرقام بلا حكم.",
            "مالك قرار وحد تراجع ومراقبة صريحة.",
          ],
          en: [
            "Clear recommendation, not a number pile with no verdict.",
            "Explicit decision owner, rollback limit, and monitoring.",
          ],
        },
        hint: {
          ar: "مالك يقرر خطر عمل؛ أنت تقدم أدلة وخيارات وتوصية مهنية.",
          en: "Owner decides business risk; you provide evidence, options, professional recommendation.",
        },
        solution: {
          language: "text",
          code: "Recommendation: conditional GO after major fix + regression.\nOptions: full / conditional / partial no-coupon / delay,\neach with risk and cost. Monitor payment errors and p95;\nrollback flag if error >2% for 10m. Owner sign-off dated.",
          explanation: {
            ar: "عرض قرار خيارات بمخاطر ومراقبة وتراجع ومالك موثق.",
            en: "Options decision presentation with risks, monitoring, rollback, documented owner.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تدقيق جودة خطة ومخاطر وتتبع قبل أنشطة متناثرة بلا قرار.",
      "هرم طبقات وتخصصات بأدلة مرتبطة بمتطلب وخطر وبناء وحكم.",
      "عيوب تفرز وتصلح ويعاد اختبارها وتراجع جيرانها قبل تقرير أخير.",
      "تقرير إطلاق خيارات ومخاطر متبقية ومراقبة وتراجع ومالك قبول.",
      "سلّم مئة ونجاح ستين بلا صفر محور، وشهادة مسار بحدود صادقة.",
    ],
    takeawaysEn: [
      "Quality audit is plan, risks, and traceability before scattered activities with no decision.",
      "Layer pyramid and specialties with evidence linked to requirement, risk, build, verdict.",
      "Defects triaged, fixed, retested, and neighbor-regressed before final report.",
      "Release report: options, residual risks, monitoring, rollback, acceptance owner.",
      "100-point rubric, sixty to pass with no zero axis, track certificate with honest limits.",
    ],
    glossary: [
      {
        term: "تدقيق جودة (QA Audit)",
        definition: {
          ar: "فحص مستقل منظم بنطاق ومخاطر وأدلة وقرار إطلاق.",
          en: "Organized independent check with scope, risks, evidence, release decision.",
        },
      },
      {
        term: "المشروع الختامي (Capstone)",
        definition: {
          ar: "مشروع جامع يطبق مهارات كورس كاملة بسلّم تقييم.",
          en: "Integrative project applying full course skills by an assessment rubric.",
        },
      },
      {
        term: "سلّم تقييم (Rubric)",
        definition: {
          ar: "محاور ونقاط وأدلة نجاح معلنة قبل تقييم مشروع.",
          en: "Axes, points, and success evidence declared before project assessment.",
        },
      },
      {
        term: "قرار إطلاق (Go/No-Go)",
        definition: {
          ar: "قرار مالك بإطلاق أو مشروط أو جزئي أو تأجيل بأدلة ومخاطر.",
          en: "Owner decision to release, conditional, partial, or delay with evidence and risks.",
        },
      },
      {
        term: "التراجع عن إطلاق (Rollback)",
        definition: {
          ar: "خطة عودة آمنة أو إيقاف ميزة عند تجاوز حدود مراقبة.",
          en: "Safe return plan or feature disable when monitoring limits are exceeded.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'audit = {\n    "scope_in": ["login", "cart", "coupon", "pay", "refund", "search"],\n    "scope_out": ["home redesign", "new digital product"],\n    "top_risks": ["money", "security", "peak performance", "phone a11y"],\n    "layers": ["unit", "integration", "api", "ui", "acceptance"],\n    "exit": "critical pass, no blocker, residual risks accepted",\n}\nfor key, value in audit.items():\n    print(key, ":", value)',
    quiz: [
      {
        questionAr: "تدقيق اكتشف تسريب طلب غيرك قبل حملة. قرار إطلاق مهني؟",
        questionEn:
          "Audit found another customer's order leak before campaign. Professional release decision?",
        optionsAr: [
          "مانع إطلاق: تأجيل أو جزئي بلا مسار مكشوف حتى إصلاح وتراجع أمان",
          "إطلاق كامل لأن حملة قريبة",
          "إخفاء بلاغ حتى بعد حملة",
          "لون تقرير أخضر",
        ],
        optionsEn: [
          "Release blocker: delay or partial without exposed path until fix and security regression",
          "Full release because campaign is near",
          "Hide report until after campaign",
          "Green report color",
        ],
        answer: 0,
        explanationAr:
          "خصوصية وأمان مانعان لا يوازنهما موعد حملة بلا قبول خطر غير مشروع.",
        explanationEn:
          "Privacy and security are blockers a campaign date cannot outweigh with illegitimate risk acceptance.",
      },
      {
        questionAr: "مشروع تقرير جميل وصفر أمان وأتمتة بسلّم مئة. نجاح؟",
        questionEn:
          "Project with pretty report, zero security and automation, 100-point rubric. Pass?",
        optionsAr: [
          "نعم إن مجموع فوق ستين",
          "لا؛ نجاح ستين بلا صفر محور وأدلة كل محور مطلوبة",
          "نعم لأن تقرير مقنع",
          "شهادة خارجية تلقائية",
        ],
        optionsEn: [
          "Yes if total above sixty",
          "No; sixty to pass with no zero axis, evidence required per axis",
          "Yes because report is convincing",
          "Automatic external certification",
        ],
        answer: 1,
        explanationAr: "سلّم يمنع تعويض غياب تخصص حرج بجمال عرض.",
        explanationEn:
          "Rubric prevents compensating absent critical specialty with presentation beauty.",
      },
      {
        questionAr: "أدلة طبقات بلا ربط متطلب وخطر وبناء وحكم قيمتها؟",
        questionEn:
          "Layer evidence with no requirement, risk, build, or verdict link: its value?",
        optionsAr: [
          "تدقيق كامل",
          "تتبع مثالي",
          "ضجيج لقطات لا يثبت تغطية ولا يدعم قرار إطلاق",
          "قرار مالك جاهز",
        ],
        optionsEn: [
          "Complete audit",
          "Perfect traceability",
          "Screenshot noise proving no coverage and supporting no release decision",
          "Owner decision ready",
        ],
        answer: 2,
        explanationAr: "مصفوفة تتبع تحول أنشطة إلى أدلة قرار قابلة فحص.",
        explanationEn:
          "Traceability matrix turns activities into checkable decision evidence.",
      },
      {
        questionAr: "شهادة إتمام مسار سند تدعي ماذا بصدق؟",
        questionEn:
          "What does a Sanad track completion certificate honestly claim?",
        optionsAr: [
          "اعتماد مهني عالمي تلقائي",
          "خبرة سنوات مثبتة",
          "ضمان وظيفة",
          "إكمال كورس ومشروع ختامي بسلّم، لا اعتماد ISTQB أو خبرة خارجية",
        ],
        optionsEn: [
          "Automatic global professional accreditation",
          "Proven years of experience",
          "Job guarantee",
          "Course and capstone completion by rubric, not ISTQB accreditation or external experience",
        ],
        answer: 3,
        explanationAr: "صدق حدود شهادة وخبرة أخلاق مهنة جودة ومعرض أعمال.",
        explanationEn:
          "Honesty about certificate/experience limits is quality-profession and portfolio ethics.",
      },
    ],
  },
];
