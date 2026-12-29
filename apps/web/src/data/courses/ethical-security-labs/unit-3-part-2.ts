import type { CourseLesson } from "@/data/course-types";

export const ethicalUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "reporting-remediation",
    titleAr:
      "التقارير والإصلاح وإعادة الاختبار (Reporting & Remediation): تحويل ملاحظة إلى قرار",
    titleEn: "Reporting and remediation: turning a finding into a decision",
    summaryAr:
      "نكتب تقرير اختبار أخلاقي يقنع ويفيد: ملخص تنفيذي لغير التقنيين، وملاحظات بدرجة وخطوات إعادة إنتاج داخل المختبر وأثر وإصلاح مقترح ومالك ومهلة، وملحق أدلة نظيف من الأسرار، وخطة إعادة اختبار تثبت الإغلاق — لأن ثغرة بلا تقرير واضح لا تُصلح.",
    summaryEn:
      "We write an ethical testing report that persuades and helps: an executive summary for non-technical readers, findings with severity, in-lab reproduction steps, impact, proposed fix, owner, and deadline, a secret-clean evidence appendix, and a retest plan proving closure—because a flaw without a clear report does not get fixed.",
    duration: "65 دقيقة",
    source: "https://owasp.org/www-project-web-security-testing-guide/",
    prerequisitesAr: [
      "ملاحظات مختبر موثقة بأدلة من دروس سابقة.",
      "فهم درجات الشدة وسياق أولوية محلية من درس الفرز.",
      "قارئ التقرير مزيج: إدارة ومطورون وفريق أمن.",
    ],
    prerequisitesEn: [
      "Documented lab findings with evidence from prior lessons.",
      "Understanding severity and local priority context from the triage lesson.",
      "The report's readers are mixed: management, developers, and security team.",
    ],
    objectivesAr: [
      "كتابة ملخص تنفيذي يشرح الخطر والقرار المطلوب بلغة واضحة.",
      "صياغة ملاحظة كاملة: عنوان ودرجة وأثر وخطوات وإصلاح ومالك ومهلة.",
      "تنظيف الأدلة من الأسرار والبيانات الحساسة قبل المشاركة.",
      "ترتيب الملاحظات بخطر محلي وخطة إصلاح قابلة للمتابعة.",
      "إغلاق التقرير بإعادة اختبار موثقة لكل ملاحظة معتمدة.",
    ],
    objectivesEn: [
      "Write an executive summary explaining risk and required decision in clear language.",
      "Formulate a complete finding: title, severity, impact, steps, fix, owner, deadline.",
      "Clean evidence of secrets and sensitive data before sharing.",
      "Order findings by local risk with a trackable fix plan.",
      "Close the report with documented retest per accepted finding.",
    ],
    explanationAr: [
      "التقرير منتج الاختبار الأخلاقي الحقيقي؛ الثغرة المكتشفة بلا تقرير مقنع تبقى مفتوحة. قراؤه ثلاثة: إدارة تحتاج خطرًا وقرارًا وكلفة تأجيل بلغة أعمال، ومطورون يحتاجون خطوات إعادة إنتاج وإصلاحًا دقيقًا، وفريق أمن يحتاج منهجية ونطاقًا وحدودًا. تقرير جيد يخدم الثلاثة بطبقات: ملخص تنفيذي صفحة، وملاحظات مفصلة، وملحق أدلة ومنهجية.",
      "الملاحظة الكاملة وحدة قرار: عنوان يسمي المشكلة ومكانها، درجة شدة معللة بسياق محلي، وصف أثر بسيناريو واقعي دون مبالغة، خطوات إعادة إنتاج داخل المختبر أو النطاق المصرح بحسابات اختبار، دليل نظيف، إصلاح مقترح محدد قابل للتنفيذ، ومالك ومهلة. ملاحظة بلا إصلاح مقترح شكوى، وبلا مالك ومهلة أمنية، وبلا خطوات لغز يعيد المطور اكتشافه.",
      "الأدلة تنظف قبل المشاركة: حذف كلمات ورموز كاملة، وطمس بيانات شخصية، واقتصار على الحد الأدنى المثبت. تقرير يتسرب منه سر يخلق حادثًا جديدًا أثناء شرح حادث قديم. وزّع التقرير بقناة آمنة وقائمة قراء محددة، واحفظ نسخته الأصلية بأدلة كاملة في مكان محمي بصلاحيات ضيقة ومدة حفظ معلومة.",
      "إعادة الاختبار تغلق الحلقة: لكل ملاحظة معتمدة خطوات نفسها بعد الإصلاح ونتيجة موثقة بجانب الأصلية، وملاحظات لم تُصلح بمهل جديدة معللة أو قبول خطر موقّع من مالك القرار. تقرير متابعة قصير باتجاه إغلاق وعمر مفتوح يحول أمنًا من حدث سنوي إلى عملية حية تراها الإدارة وتدعمها.",
    ],
    explanationEn: [
      "The report is ethical testing's real product; a discovered flaw without a persuasive report stays open. Its readers are three: management needing risk, decision, and delay cost in business language; developers needing reproduction steps and precise fixes; and a security team needing methodology, scope, and limits. A good report serves all three in layers: a one-page executive summary, detailed findings, and an evidence and methodology appendix.",
      "A complete finding is a decision unit: a title naming problem and place, severity justified by local context, impact description with a realistic scenario without exaggeration, reproduction steps inside the lab or authorized scope with test accounts, clean evidence, a specific implementable proposed fix, and owner and deadline. A finding without a proposed fix is a complaint, without owner and deadline a wish, without steps a riddle developers rediscover.",
      "Evidence is cleaned before sharing: removing passwords and full tokens, masking personal data, limiting to the proving minimum. A report leaking a secret creates a new incident while explaining an old one. Distribute via a secure channel to a defined reader list, and keep the original with full evidence in a tightly permissioned place with known retention.",
      "Retesting closes the loop: for each accepted finding, identical steps after the fix with documented result beside the original, and unremediated findings with new justified deadlines or risk acceptance signed by the decision owner. A short follow-up report with closure trend and open age turns security from an annual event into a living process management sees and supports.",
    ],
    sections: [
      {
        title: {
          ar: "ملخص تنفيذي يطلب قرارًا لا يبث خوفًا",
          en: "An executive summary requesting a decision, not spreading fear",
        },
        paragraphs: {
          ar: [
            "صفحة واحدة: نطاق وما اختُبر، أهم ثلاث ملاحظات بلغة أثر أعمال، قرار مطلوب وكلفة تأجيله، وخطة إصلاح بمهل. بلا مصطلحات غير مشروحة وبلا مبالغة رعب؛ إدارة تخاف تصاب بالشلل أو التجاهل، وإدارة تفهم تقرر وتمول.",
            "اذكر حدود الاختبار بصدق: ما لم يُختبر ولماذا، حتى لا يقرأ التقرير شهادة أمان شاملة. الصدق في الحدود يبني ثقة تجعل الملاحظات نفسها أصدق.",
          ],
          en: [
            "One page: scope and what was tested, top three findings in business-impact language, required decision and delay cost, and fix plan with deadlines. No unexplained jargon and no terror exaggeration; frightened management freezes or ignores, understanding management decides and funds.",
            "State testing limits honestly: what was not tested and why, so the report is not read as a total security certificate. Honesty about limits builds trust making the findings themselves more credible.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# هيكل ملخص تنفيذي (صفحة واحدة)\ncat > executive-summary.txt <<'EOF'\nScope: local lab target, authorized accounts, dates\nTop risks: 1) object authorization 2) session invalidation 3) old TLS\nDecision needed: approve fix sprint + retest window\nDelay cost: exposed door stays open; plan deadlines per finding\nLimits: business-logic depth and load testing out of scope\nEOF\ncat executive-summary.txt",
          explanation: {
            ar: "هيكل ملخص يخدم قرار الإدارة بلا رعب ولا تجميل.",
            en: "A summary skeleton serving management decision without terror or cosmetics.",
          },
          expectedOutput: "Scope: local lab target",
        },
        table: {
          title: {
            ar: "قرار: صياغة ملاحظة مقنعة أم ضعيفة؟",
            en: "Decision: persuasive finding formulation or weak?",
          },
          headers: {
            ar: ["الصياغة", "الحكم", "التعليل"],
            en: ["Formulation", "Verdict", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "عنوان ودرجة وأثر وخطوات وإصلاح ومالك ومهلة",
                "كاملة مقنعة",
                "وحدة قرار قابلة للتنفيذ والمتابعة",
              ],
              cellsEn: [
                "Title, severity, impact, steps, fix, owner, deadline",
                "Complete, persuasive",
                "An implementable, trackable decision unit",
              ],
            },
            {
              cellsAr: [
                "«الموقع غير آمن جدًا» بلا تفاصيل",
                "ضعيفة",
                "خوف بلا قرار ولا خطوات",
              ],
              cellsEn: [
                "'The site is very insecure' without details",
                "Weak",
                "Fear without decision or steps",
              ],
            },
            {
              cellsAr: [
                "خطوات إعادة إنتاج ببيانات أشخاص حقيقية",
                "مرفوضة",
                "دليل يخلق حادث تسريب جديدًا",
              ],
              cellsEn: [
                "Reproduction steps with real people's data",
                "Rejected",
                "Evidence creating a new leak incident",
              ],
            },
            {
              cellsAr: [
                "إصلاح «حسّنوا الأمان» عام",
                "ضعيفة",
                "لا إجراء محدد يملكه أحد",
              ],
              cellsEn: [
                "Fix: 'improve security' generally",
                "Weak",
                "No specific action anyone owns",
              ],
            },
            {
              cellsAr: [
                "درجة قصوى لكل ملاحظة تحفيزًا",
                "مضللة",
                "تضخم يفقد الدرجات معناها وثقة القراء",
              ],
              cellsEn: [
                "Maximum severity for every finding as motivation",
                "Misleading",
                "Inflation empties severity of meaning and reader trust",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مبالغة الشدة تقتل مصداقية التقرير",
            en: "Warning: severity exaggeration kills report credibility",
          },
          body: {
            ar: "درجة معللة بسياق محلي تقنع؛ تضخيم كل شيء يعلم تجاهل كل شيء.",
            en: "Context-justified severity persuades; inflating everything teaches ignoring everything.",
          },
        },
      },
      {
        title: {
          ar: "ملاحظة كاملة وأدلة نظيفة",
          en: "A complete finding and clean evidence",
        },
        paragraphs: {
          ar: [
            "اكتب ملاحظتك الأقوى من مختبرك بصيغة كاملة، ثم اقرأها بعين مطور لم يحضر الجلسة: هل يعيد إنتاجها؟ هل يعرف الإصلاح ومالكه ومهلته؟ هل الدليل نظيف من أسرار؟ كل سؤال بلا إجابة فجوة تحررها قبل الإرسال.",
            "رتب الملاحظات بخطر محلي لا بترتيب اكتشافها، واجمع المتشابهة جذريًا تحت إصلاح واحد إن اشتركت سببًا؛ عشر ملاحظات تفويض سببها غياب فحص مركزي إصلاحها واحد معماري لا عشر رقع.",
          ],
          en: [
            "Write your strongest lab finding in complete form, then read it with a developer's eye who never attended the session: can they reproduce it? Do they know the fix, owner, and deadline? Is evidence secret-clean? Every unanswered question is a gap to edit before sending.",
            "Order findings by local risk, not discovery order, and group root-similar ones under one fix if they share a cause; ten authorization findings from missing central checks have one architectural fix, not ten patches.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# قالب نتيجة كامل\ncat > finding-template.md <<'EOF'\n## [Severity] Title naming problem and place\nImpact: realistic scenario, who is affected, how badly\nReproduction: numbered steps, test accounts, in authorized scope\nEvidence: cleaned request/response, screenshot, timestamps\nFix: specific implementable change + preventive test\nOwner: name/team | Deadline: date | Retest: same steps\nEOF\ncat finding-template.md",
          explanation: {
            ar: "قالب ملاحظة كاملة يجعل كل ثغرة وحدة قرار.",
            en: "A complete finding template making each flaw a decision unit.",
          },
          expectedOutput: "## [Severity]",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اجمع الملاحظات ذات الجذر الواحد",
            en: "Tip: group findings sharing one root",
          },
          body: {
            ar: "إصلاح معماري واحد يغلق عائلة ملاحظات ويمنع عودتها بصور جديدة.",
            en: "One architectural fix closes a finding family and prevents return in new forms.",
          },
        },
      },
      {
        title: {
          ar: "إعادة اختبار وقبول خطر موقّع",
          en: "Retesting and signed risk acceptance",
        },
        paragraphs: {
          ar: [
            "بعد الإصلاح أعد خطوات الملاحظة نفسها بحسابات الاختبار نفسها ووثق النتيجة بجانب الأصلية بتاريخين. ملاحظة لم تُصلح إما مهلة جديدة معللة أو قبول خطر يوقعه مالك قرار يفهم أثره؛ صمت بلا قرار هو الخيار الوحيد المرفوض.",
            "تقرير متابعة قصير بعد دورة إصلاح: مغلق ومفتوح وعمر واتجاه، يبني ثقة إدارة ترى تقدمًا مقاسًا وتدعم دورة تالية. الأمن عملية حية بتقارير متابعة لا حدث تقرير واحد ينسى.",
          ],
          en: [
            "After the fix repeat the finding's identical steps with the same test accounts and document the result beside the original with both dates. An unremediated finding gets either a new justified deadline or risk acceptance signed by a decision owner understanding its impact; silence without decision is the only rejected option.",
            "A short follow-up report after a fix cycle: closed, open, age, and trend, building management trust that sees measured progress and supports the next cycle. Security is a living process with follow-up reports, not a one-report event forgotten.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# متتبع إغلاق إعادة اختبار\nfindings = [("object-authz", "closed", "retest 404"),\n            ("session-logout", "closed", "retest 401"),\n            ("old-tls", "open", "new deadline, owner signed")]\nfor name, status, note in findings:\n    print(f"{name:16s} {status:7s} {note}")\nprint("silence without decision: not an option")',
          explanation: {
            ar: "متتبع إغلاق بإعادة اختبار أو قرار موقّع لكل ملاحظة.",
            en: "A closure tracker with retest or signed decision per finding.",
          },
          expectedOutput: "object-authz     closed  retest 404\nsession-logout   closed  retest 401\nold-tls          open    new deadline, owner signed\nsilence without decision: not an option",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: قبول الخطر قرار مالك لا قرار مختبر",
            en: "Note: risk acceptance is an owner's decision, not the tester's",
          },
          body: {
            ar: "المختبر يشرح الخطر ويوصي؛ مالك العمل يقبل أو يصلح ويوقع.",
            en: "The tester explains risk and recommends; the business owner accepts or fixes and signs.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقرير رعب بلا قرار مطلوب",
          en: "Mistake: a terror report without a required decision",
        },
        body: {
          ar: "إدارة خائفة تشل أو تتجاهل؛ لغة أثر وقرار ومهلة تقنع.",
          en: "Frightened management freezes or ignores; impact, decision, and deadline language persuades.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: أدلة فيها أسرار أو بيانات أشخاص",
          en: "Mistake: evidence containing secrets or people's data",
        },
        body: {
          ar: "التقرير يخلق حادث تسريب أثناء شرح حادث آخر.",
          en: "The report creates a leak incident while explaining another.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ملاحظات بلا مالك ومهلة وإعادة اختبار",
          en: "Mistake: findings without owner, deadline, and retest",
        },
        body: {
          ar: "تبقى أمنيات في تقرير لا عملًا يغلق أبوابًا.",
          en: "They remain wishes in a report, not work closing doors.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اكتب ملاحظة كاملة من مختبرك",
          en: "Exercise: write a complete finding from your lab",
        },
        prompt: {
          ar: "اختر أقوى ملاحظة موثقة عندك واكتبها بقالب كامل: عنوان ودرجة معللة وأثر وخطوات ودليل نظيف وإصلاح ومالك ومهلة وإعادة اختبار.",
          en: "Choose your strongest documented finding and write it in complete template: title, justified severity, impact, steps, clean evidence, fix, owner, deadline, and retest.",
        },
        requirements: {
          ar: ["كل عناصر القالب حاضرة.", "دليل نظيف من أي سر."],
          en: [
            "All template elements present.",
            "Evidence clean of any secret.",
          ],
        },
        hint: {
          ar: "اقرأها بعين مطور غائب عن جلستك.",
          en: "Read it with an absent developer's eye.",
        },
        solution: {
          language: "bash",
          code: "cat > finding-complete.md <<'EOF'\n## [High] Missing object authorization on notes\nImpact: any logged-in user reads others' private notes by id change\nReproduction: login user-b, request user-a note id via proxy (lab)\nEvidence: cleaned request/response pair, timestamps, no secrets\nFix: server-side ownership check per object + two-account tests\nOwner: app team | Deadline: 7 days | Retest: same steps expect 404\nEOF\ncat finding-complete.md",
          explanation: {
            ar: "ملاحظة كاملة وحدة قرار قابلة للتنفيذ والتحقق.",
            en: "A complete finding is an implementable, verifiable decision unit.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ملخص تنفيذي صفحة واحدة",
          en: "Exercise: a one-page executive summary",
        },
        prompt: {
          ar: "اكتب ملخصًا تنفيذيًا لنتائج مختبرك: نطاق وأهم مخاطر وقرار مطلوب وكلفة تأجيل وخطة مهل وحدود اختبار.",
          en: "Write an executive summary of your lab results: scope, top risks, required decision, delay cost, deadline plan, and testing limits.",
        },
        requirements: {
          ar: ["لغة أعمال بلا مصطلح غير مشروح.", "حدود اختبار صادقة مذكورة."],
          en: [
            "Business language without unexplained jargon.",
            "Honest testing limits stated.",
          ],
        },
        hint: {
          ar: "تخيل مديرًا يقرأ دقيقتين ويقرر تمويل إصلاح.",
          en: "Imagine a manager reading two minutes and deciding fix funding.",
        },
        solution: {
          language: "python",
          code: 'summary = {\n "scope": "local lab target, test accounts",\n "top_risk": "private notes readable by other users",\n "decision": "approve one-week fix sprint",\n "delay_cost": "exposed door remains open",\n "limits": "load and business-logic depth not tested",\n}\nfor k, v in summary.items():\n    print(f"{k}: {v}")',
          explanation: {
            ar: "ملخص يطلب قرارًا محددًا بكلفة تأجيل واضحة.",
            en: "A summary requesting a specific decision with clear delay cost.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التقرير منتج الاختبار الحقيقي بطبقات لقرائه الثلاثة.",
      "ملاحظة كاملة وحدة قرار: درجة وأثر وخطوات وإصلاح ومالك ومهلة.",
      "أدلة نظيفة من الأسرار وتوزيع آمن بقائمة قراء محددة.",
      "شدة معللة بسياق محلي بلا مبالغة تقتل المصداقية.",
      "إعادة اختبار أو قبول خطر موقّع يغلق كل ملاحظة، لا صمت.",
    ],
    takeawaysEn: [
      "The report is testing's real product, layered for its three readers.",
      "A complete finding is a decision unit: severity, impact, steps, fix, owner, deadline.",
      "Secret-clean evidence and secure distribution to a defined reader list.",
      "Severity justified by local context without credibility-killing exaggeration.",
      "Retest or signed risk acceptance closes every finding, never silence.",
    ],
    glossary: [
      {
        term: "الملخص التنفيذي (Executive Summary)",
        definition: {
          ar: "صفحة خطر وقرار وكلفة تأجيل بلغة أعمال للإدارة.",
          en: "A page of risk, decision, and delay cost in business language for management.",
        },
      },
      {
        term: "الملاحظة (Finding)",
        definition: {
          ar: "وحدة قرار كاملة بدرجة وأثر وخطوات وإصلاح ومالك ومهلة.",
          en: "A complete decision unit with severity, impact, steps, fix, owner, deadline.",
        },
      },
      {
        term: "قبول الخطر (Risk Acceptance)",
        definition: {
          ar: "قرار موقّع من مالك العمل بتحمل خطر موثق بمهلة مراجعة.",
          en: "A signed business-owner decision to bear a documented risk with review date.",
        },
      },
      {
        term: "دليل نظيف (Clean Evidence)",
        definition: {
          ar: "أدلة حد أدنى مثبت بلا أسرار أو بيانات شخصية.",
          en: "Minimum proving evidence without secrets or personal data.",
        },
      },
      {
        term: "تقرير المتابعة (Follow-up Report)",
        definition: {
          ar: "حالة إغلاق وعمر واتجاه بعد دورة إصلاح.",
          en: "Closure, age, and trend status after a fix cycle.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# بوابة اكتمال نتيجة\nfinding = {"title": True, "severity": True, "impact": True, "steps": True,\n           "clean_evidence": True, "fix": True, "owner": True, "deadline": True}\nmissing = [k for k, v in finding.items() if not v]\nprint("READY TO SEND" if not missing else f"missing: {missing}")',
    quiz: [
      {
        questionAr: "ملاحظة قوية بلا مالك ولا مهلة في تقريرك. مصيرها الغالب؟",
        questionEn:
          "A strong finding without owner or deadline in your report. Its likely fate?",
        optionsAr: [
          "تُصلح تلقائيًا لخطورتها",
          "تغلق بمرور الوقت",
          "تنتقل للإدارة وحدها",
          "تبقى أمنية مفتوحة؛ المالك والمهلة يحولانها عملًا متابَعًا",
        ],
        optionsEn: [
          "Fixed automatically for its severity",
          "Closed by time passing",
          "Moves to management alone",
          "It stays an open wish; owner and deadline turn it into tracked work",
        ],
        answer: 3,
        explanationAr: "القرار يحتاج مالكًا وتاريخًا وإعادة اختبار وإلا ضاع.",
        explanationEn:
          "A decision needs owner, date, and retest or it is lost.",
      },
      {
        questionAr: "دليل ملاحظتك يحتوي رمز جلسة كاملًا. قبل الإرسال؟",
        questionEn:
          "Your finding evidence contains a full session token. Before sending?",
        optionsAr: [
          "تنظيفه واقتصار الدليل على الحد الأدنى المثبت",
          "إرساله فهو دليل أقوى",
          "إخفاؤه في ملحق",
          "مشاركته بقناة عادية",
        ],
        optionsEn: [
          "Clean it and limit evidence to the proving minimum",
          "Send it; stronger evidence",
          "Hide it in an appendix",
          "Share via ordinary channel",
        ],
        answer: 0,
        explanationAr: "تقرير يسرب سرًا يخلق حادثًا جديدًا أثناء شرح قديم.",
        explanationEn:
          "A report leaking a secret creates a new incident while explaining an old one.",
      },
      {
        questionAr: "كل ملاحظاتك درجتها قصوى لتحفيز الإصلاح. الأثر؟",
        questionEn:
          "All your findings are maximum severity to motivate fixing. Effect?",
        optionsAr: [
          "تحفيز مضمون",
          "تضخم يقتل مصداقية الدرجات وثقة القراء بالترتيب",
          "أولوية أوضح",
          "إصلاح أسرع دائمًا",
        ],
        optionsEn: [
          "Guaranteed motivation",
          "Inflation killing severity credibility and reader trust in ordering",
          "Clearer priority",
          "Always faster fixing",
        ],
        answer: 1,
        explanationAr: "الشدة المعللة بسياق تقنع؛ التضخيم يعلم التجاهل.",
        explanationEn:
          "Context-justified severity persuades; inflation teaches ignoring.",
      },
      {
        questionAr: "ملاحظة لم تُصلح بمهلتها. الخياران المهنيان؟",
        questionEn:
          "A finding unremediated by its deadline. The two professional options?",
        optionsAr: [
          "صمت حتى تنسى",
          "حذفها من التقرير",
          "مهلة جديدة معللة أو قبول خطر موقّع من مالك القرار",
          "خفض درجتها تجميلًا",
        ],
        optionsEn: [
          "Silence until forgotten",
          "Deleting it from the report",
          "A new justified deadline or signed risk acceptance by the decision owner",
          "Lowering severity cosmetically",
        ],
        answer: 2,
        explanationAr: "كل ملاحظة تغلق بإعادة اختبار أو قرار موقّع، لا بصمت.",
        explanationEn:
          "Every finding closes by retest or signed decision, never silence.",
      },
    ],
  },
  {
    slug: "bug-bounty-disclosure",
    titleAr:
      "مكافآت الثغرات والإفصاح المسؤول (Bug Bounty & Responsible Disclosure): إذن معلن بحدود دقيقة",
    titleEn:
      "Bug bounty and responsible disclosure: published permission with precise limits",
    summaryAr:
      "ندخل عالم برامج مكافآت الثغرات (Bug Bounty) والإفصاح المسؤول بمهنية: قراءة نطاق البرنامج وقواعده وملاذه الآمن (Safe Harbor)، اختيار أهداف داخل النطاق فقط، كتابة تقارير قابلة لإعادة الإنتاج، التعامل مع الرفض والتكرار بأدب، وحدود لا تُكسر حتى لو بدت الثغرة خارج النطاق مغرية.",
    summaryEn:
      "We enter bug bounty programs and responsible disclosure professionally: reading program scope, rules, and safe harbor, choosing in-scope targets only, writing reproducible reports, handling rejection and duplicates gracefully, and limits never broken even when an out-of-scope flaw looks tempting.",
    duration: "65 دقيقة",
    source: "https://www.cisa.gov/coordinated-vulnerability-disclosure-process",
    prerequisitesAr: [
      "منهجية اختبار وتوثيق أدلة وتقارير من دروس سابقة.",
      "فهم أن إذن البرنامج مشروط بنطاقه وقواعده حرفيًا.",
      "لا نشاط على أي هدف قبل قراءة نطاقه المعلن كاملًا.",
    ],
    prerequisitesEn: [
      "Testing methodology, evidence documentation, and reporting from prior lessons.",
      "Understanding program permission is conditioned literally on its scope and rules.",
      "No activity on any target before reading its full published scope.",
    ],
    objectivesAr: [
      "قراءة نطاق برنامج وقواعده وملاذه الآمن قبل أي نشاط.",
      "التمييز بين داخل النطاق وخارجه وأنواع تقارير مرفوضة سلفًا.",
      "كتابة تقرير برنامج قابل لإعادة الإنتاج بأثر واضح وخطوات آمنة.",
      "التعامل مع تكرار ورفض وتقييم مختلف بمهنية وأدب.",
      "إفصاح مسؤول خارج البرامج بقنوات رسمية ومهل معقولة.",
    ],
    objectivesEn: [
      "Read a program's scope, rules, and safe harbor before any activity.",
      "Distinguish in-scope from out-of-scope and pre-rejected report types.",
      "Write a reproducible program report with clear impact and safe steps.",
      "Handle duplicates, rejection, and differing assessment professionally and politely.",
      "Responsible disclosure outside programs via official channels and reasonable deadlines.",
    ],
    explanationAr: [
      "برنامج مكافآت الثغرات (Bug Bounty Program) إذن معلن مشروط: جهة تدعو باحثين لاختبار أهداف محددة بقواعد محددة مقابل مكافأة أو تقدير، مع ملاذ آمن (Safe Harbor) يعد بعدم ملاحقة من يلتزم القواعد. الإذن هنا عقد دقيق لا رخصة عامة: هدف خارج القائمة، أو نوع اختبار محظور، أو بيانات أشخاص تُلمس، يخرجك من الملاذ إلى مسؤولية قانونية. قراءة النطاق كاملًا أول مهارة وأهمها.",
      "داخل النطاق أهداف وأنواع ثغرات مقبولة، وخارجه أهداف وأنواع مرفوضة سلفًا تعلنها برامج كثيرة: تقارير بلا أثر مثبت، إعدادات نظرية، أو نتائج أدوات خام بلا تحقق. الباحث المهني يتحقق يدويًا بأقل إثبات، لا يصل لبيانات أشخاص، لا يعطل خدمة، ويتوقف عند إثبات الأثر. جودة التقرير — عنوان وخطوات وأثر وإصلاح مقترح — تحدد سرعة الفرز وقيمة المكافأة أكثر من غرابة الثغرة.",
      "التكرار (Duplicate) والرفض جزء طبيعي من العمل: باحث آخر سبقك، أو أثر قيمته الشركة أقل من تقييمك، أو سلوك مقصود تصميميًا. رد مهني يطلب تعليلًا بأدب، يقدم دليل أثر إضافي إن وجد، ويقبل قرار البرنامج دون تهديد نشر أو إساءة. سمعة الباحث رأس ماله؛ برامج تدعو الموثوقين لبرامج خاصة أثمن من مكافأة نزاع واحد.",
      "خارج البرامج يبقى الإفصاح المسؤول طريقك الوحيد: اكتشاف صدفي يوقفك عند الحد الأدنى، وقناة رسمية تبلغها بوصف هادئ، ومهلة معقولة للإصلاح قبل أي حديث علني، وبلا مطالبة مال أو تهديد. شركات كثيرة تنشر صفحة أمان أو ملف security.txt يرشدك لقناتها؛ احترام القناة والمهلة يحمي الناس ويحميك قانونيًا ومهنيًا.",
    ],
    explanationEn: [
      "A bug bounty program is published conditional permission: an organization invites researchers to test defined targets under defined rules for reward or recognition, with a safe harbor promising not to pursue those following rules. Permission here is a precise contract, not a general license: a target outside the list, a banned test type, or touching people's data exits you from harbor into legal liability. Reading the full scope is the first and most important skill.",
      "In scope are targets and accepted flaw types; out of scope are targets and pre-rejected types many programs declare: reports without proven impact, theoretical settings, or raw tool output without verification. The professional researcher verifies manually with minimal proof, reaches no people's data, disrupts no service, and stops at proving impact. Report quality—title, steps, impact, proposed fix—determines triage speed and reward value more than flaw exoticness.",
      "Duplicates and rejection are a natural part of the work: another researcher preceded you, or the company values impact below your assessment, or behavior is intentional by design. A professional response politely asks reasoning, offers additional impact evidence if any, and accepts the program's decision without publication threats or abuse. A researcher's reputation is their capital; programs invite the trusted to private programs worth more than one disputed reward.",
      "Outside programs, responsible disclosure remains your only path: accidental discovery stopping you at the minimum, an official channel notified with a calm description, reasonable fix time before any public talk, and no money demand or threat. Many companies publish a security page or security.txt file guiding you to their channel; respecting channel and deadline protects people and protects you legally and professionally.",
    ],
    sections: [
      {
        title: {
          ar: "قراءة النطاق والقواعد والملاذ الآمن",
          en: "Reading scope, rules, and safe harbor",
        },
        paragraphs: {
          ar: [
            "قبل أي نشاط اقرأ صفحة البرنامج كاملة وسجل: أهداف داخل النطاق بعناوينها، أهداف خارجة صراحة، أنواع اختبار محظورة، أنواع تقارير مرفوضة سلفًا، وقواعد بيانات الأشخاص والإفصاح. إن غاب بند أو التبس، اسأل البرنامج أو امتنع؛ الالتباس لا يفسر لصالح التجربة.",
            "الملاذ الآمن وعد مشروط بالالتزام الحرفي؛ نشاط واحد خارج القواعد قد يلغي حمايته كلها. عامل النطاق كقواعد اشتباك موقعة من الطرفين لأن هذا ما هو عليه فعلًا.",
          ],
          en: [
            "Before any activity read the full program page and record: in-scope targets by address, explicitly out targets, banned test types, pre-rejected report types, and rules on people's data and disclosure. If an item is absent or ambiguous, ask the program or abstain; ambiguity is never interpreted in favor of experimenting.",
            "Safe harbor is a promise conditioned on literal compliance; one activity outside rules may cancel its whole protection. Treat scope as rules of engagement signed by both sides, because that is what it is.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# سجل قراءة نطاق برنامج (قبل أي نشاط)\ncat > program-scope.txt <<'EOF'\nin scope: (exact targets from program page)\nout of scope: (explicit exclusions)\nbanned tests: (types the program forbids)\nrejected reports: (pre-declared non-qualifying types)\ndata rule: never access other people's data; stop at proof\ndisclosure: program channel only, no public talk without permission\nEOF\ncat program-scope.txt",
          explanation: {
            ar: "سجل قراءة نطاق يسبق أي نشاط ويحمي ملاذك الآمن.",
            en: "A scope-reading record preceding any activity and protecting your safe harbor.",
          },
          expectedOutput: "in scope:",
        },
        table: {
          title: {
            ar: "قرار: نشاط داخل إذن البرنامج أم خارجه؟",
            en: "Decision: activity inside program permission or outside?",
          },
          headers: {
            ar: ["النشاط", "الحكم", "التعليل"],
            en: ["Activity", "Verdict", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "اختبار هدف مدرج بنوع مسموح",
                "داخل الإذن",
                "التزام حرفي بالنطاق والقواعد",
              ],
              cellsEn: [
                "Testing a listed target with an allowed type",
                "Inside permission",
                "Literal compliance with scope and rules",
              ],
            },
            {
              cellsAr: [
                "هدف فرعي غير مدرج يبدو تابعًا للشركة",
                "خارج الإذن",
                "غير المدرج خارج افتراضيًا",
              ],
              cellsEn: [
                "Unlisted subdomain seemingly belonging to the company",
                "Outside permission",
                "Unlisted means out by default",
              ],
            },
            {
              cellsAr: [
                "الوصول لبيانات مستخدمين حقيقيين لإثبات أثر",
                "خارج الإذن",
                "إثبات بأقل خطوة وحساباتك فقط",
              ],
              cellsEn: [
                "Accessing real users' data to prove impact",
                "Outside permission",
                "Proof with smallest step, your accounts only",
              ],
            },
            {
              cellsAr: [
                "نوع اختبار محظور صراحة في القواعد",
                "خارج الإذن",
                "الحظر الصريح يلغي الملاذ",
              ],
              cellsEn: [
                "Test type explicitly banned in rules",
                "Outside permission",
                "Explicit ban cancels harbor",
              ],
            },
            {
              cellsAr: [
                "تقرير أداة خام بلا تحقق يدوي",
                "مرفوض غالبًا",
                "بلا أثر مثبت لا قيمة فرز",
              ],
              cellsEn: [
                "Raw tool report without manual verification",
                "Usually rejected",
                "No proven impact, no triage value",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير: غير المدرج خارج النطاق افتراضيًا",
            en: "Warning: unlisted means out of scope by default",
          },
          body: {
            ar: "انتماء هدف لشركة لا يدخله برنامجها؛ القائمة المعلنة وحدها تحكم.",
            en: "A target belonging to a company does not enter its program; the published list alone governs.",
          },
        },
      },
      {
        title: {
          ar: "تقرير برنامج قابل لإعادة الإنتاج",
          en: "A reproducible program report",
        },
        paragraphs: {
          ar: [
            "تقريرك يقرأه فارز مشغول: عنوان يسمي الثغرة وأثرها، ملخص سطرين، خطوات مرقمة بحسابات اختبارك، دليل نظيف، أثر واقعي بلا مبالغة، وإصلاح مقترح. كل غموض يؤخر فرزك أو يرفضه؛ الوضوح مهارة مكافأة بحد ذاته.",
            "أثبت الأثر بأقل خطوة: حساباك الاختباريان يكفيان عادة لإثبات تفويض مكسور، وعلامة آمنة تكفي لإثبات تفسير مدخل. تجاوز الإثبات إلى بيانات أشخاص أو تعطيل يحوّل تقريرًا قيمًا إلى مخالفة قواعد.",
          ],
          en: [
            "Your report is read by a busy triager: a title naming flaw and impact, a two-line summary, numbered steps with your test accounts, clean evidence, realistic impact without exaggeration, and a proposed fix. Every ambiguity delays or rejects your triage; clarity is itself a reward skill.",
            "Prove impact with the smallest step: your two test accounts usually suffice to prove broken authorization, and a safe marker suffices to prove input interpretation. Going beyond proof to people's data or disruption turns a valuable report into a rule violation.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# هيكل تقرير برنامج\ncat > bounty-report.md <<'EOF'\nTitle: [flaw] allows [impact] on [in-scope target]\nSummary: two lines, who is affected and how\nSteps: numbered, my test accounts only, minimal proof\nEvidence: cleaned request/response, timestamps, no secrets\nImpact: realistic scenario without exaggeration\nFix suggestion: specific control + preventive test\nEOF\ncat bounty-report.md",
          explanation: {
            ar: "هيكل تقرير يحترم وقت الفارز ويثبت الأثر بأقل خطوة.",
            en: "A report skeleton respecting triager time and proving impact minimally.",
          },
          expectedOutput: "Title: [flaw]",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الوضوح مهارة مكافأة",
            en: "Tip: clarity is a reward skill",
          },
          body: {
            ar: "تقرير يعاد إنتاجه في دقائق يفرز أسرع ويقيم أعلى من لغز عبقري.",
            en: "A report reproduced in minutes triages faster and values higher than a genius riddle.",
          },
        },
      },
      {
        title: {
          ar: "تكرار ورفض وإفصاح خارج البرامج",
          en: "Duplicates, rejection, and disclosure outside programs",
        },
        paragraphs: {
          ar: [
            "عند تكرار أو رفض اطلب تعليلًا بأدب وقدم دليل أثر إضافيًا إن امتلكته، ثم اقبل القرار وسجل درسك: نطاق أضيق؟ أثر أضعف؟ تقرير أوضح؟ سمعة مهنية تبنى في الرفض أكثر مما تبنى في القبول، وبرامج خاصة تدعو من يثق بهم.",
            "خارج البرامج: قناة رسمية ووصف هادئ ومهلة معقولة وبلا تهديد أو مطالبة. إن لم تجد قناة أمان، ابحث عن security.txt أو بريد أمني معلن أو نموذج تواصل رسمي، ووثق محاولاتك بتاريخها. حماية الناس أولًا وسمعتك وقانونك معًا.",
          ],
          en: [
            "On duplicate or rejection politely ask reasoning and offer additional impact evidence if you have it, then accept the decision and record your lesson: narrower scope? weaker impact? clearer report? Professional reputation is built in rejection more than acceptance, and private programs invite the trusted.",
            "Outside programs: official channel, calm description, reasonable deadline, no threat or demand. If no security channel exists, look for security.txt, a published security mail, or an official contact form, documenting attempts with dates. Protecting people first, and your reputation and legal standing together.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# متتبع استجابة مهنية لنتائج برنامج\noutcomes = [("accepted", "thank, learn fix, retest if invited"),\n            ("duplicate", "ask politely, record lesson, move on"),\n            ("rejected", "request reasoning, offer impact evidence once"),\n            ("no program", "official channel, calm disclosure, reasonable deadline")]\nfor outcome, action in outcomes:\n    print(f"{outcome:12s} -> {action}")\nprint("never: threats, public pressure, or touching people\'s data")',
          explanation: {
            ar: "ردود مهنية لكل نتيجة تحفظ سمعتك وملاذك.",
            en: "Professional responses per outcome preserving reputation and harbor.",
          },
          expectedOutput: "accepted     -> thank, learn fix, retest if invited\nduplicate    -> ask politely, record lesson, move on\nrejected     -> request reasoning, offer impact evidence once\nno program   -> official channel, calm disclosure, reasonable deadline\nnever: threats, public pressure, or touching people's data",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: السمعة رأس مال الباحث",
            en: "Note: reputation is the researcher's capital",
          },
          body: {
            ar: "برامج خاصة أثمن من نزاع مكافأة واحد؛ الأدب استثمار طويل.",
            en: "Private programs are worth more than one reward dispute; politeness is a long investment.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: اختبار هدف غير مدرج لأنه تابع للشركة",
          en: "Mistake: testing an unlisted target because it belongs to the company",
        },
        body: {
          ar: "غير المدرج خارج الإذن والملاذ الآمن مهما بدا الانتماء واضحًا.",
          en: "Unlisted is outside permission and safe harbor however clear belonging seems.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: إثبات أثر ببيانات أشخاص حقيقيين",
          en: "Mistake: proving impact with real people's data",
        },
        body: {
          ar: "حساباك الاختباريان وأقل إثبات يكفيان؛ تجاوزهما مخالفة.",
          en: "Your two test accounts and minimal proof suffice; exceeding them is a violation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تهديد نشر عند رفض أو تكرار",
          en: "Mistake: threatening publication on rejection or duplicate",
        },
        body: {
          ar: "يدمر سمعة وملاذًا؛ أدب ودرس وقبول قرار البرنامج.",
          en: "It destroys reputation and harbor; politeness, lesson, and accepting the decision.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اقرأ نطاق برنامج وهمي واحكم",
          en: "Exercise: read a hypothetical program scope and judge",
        },
        prompt: {
          ar: "اكتب نطاق برنامج افتراضيًا بأهداف داخلة وخارجة ومحظورات، ثم احكم على خمسة أنشطة مقترحة داخلًا أو خارجًا بتعليل.",
          en: "Write a hypothetical program scope with in and out targets and prohibitions, then judge five proposed activities in or out with reasoning.",
        },
        requirements: {
          ar: ["نطاق مكتوب قبل الأحكام.", "تعليل لكل حكم من نص النطاق."],
          en: [
            "Written scope before verdicts.",
            "Reasoning per verdict from scope text.",
          ],
        },
        hint: {
          ar: "الالتباس يحكم بالامتناع أو السؤال لا بالتجربة.",
          en: "Ambiguity is judged by abstaining or asking, not experimenting.",
        },
        solution: {
          language: "python",
          code: 'activities = [\n ("listed target, allowed test", "IN"),\n ("unlisted subdomain", "OUT"),\n ("banned test type", "OUT"),\n ("own test accounts proof", "IN"),\n ("real user data access", "OUT"),\n]\nfor name, verdict in activities:\n    print(f"{name:32s} {verdict}")',
          explanation: {
            ar: "حكم من نص النطاق عادة تحمي ملاذك الآمن.",
            en: "Judging from scope text is a habit protecting your safe harbor.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقرير برنامج من ملاحظة مختبرك",
          en: "Exercise: a program report from your lab finding",
        },
        prompt: {
          ar: "حوّل ملاحظة مختبر موثقة إلى تقرير برنامج: عنوان وملخص وخطوات حسابات اختبار ودليل نظيف وأثر وإصلاح مقترح.",
          en: "Turn a documented lab finding into a program report: title, summary, test-account steps, clean evidence, impact, and proposed fix.",
        },
        requirements: {
          ar: ["أقل إثبات بحساباتك فقط.", "أثر واقعي بلا مبالغة."],
          en: [
            "Minimal proof with your accounts only.",
            "Realistic impact without exaggeration.",
          ],
        },
        hint: {
          ar: "اقرأه بعين فارز مشغول يعيد إنتاجه في دقائق.",
          en: "Read it with a busy triager's eye reproducing it in minutes.",
        },
        solution: {
          language: "bash",
          code: "cat > program-report-example.md <<'EOF'\nTitle: Missing object authorization allows reading others' notes\nSummary: logged-in user changes note id, reads another user's note\nSteps: login test-b, request test-a note id (own accounts, minimal proof)\nEvidence: cleaned pair of responses, timestamps\nImpact: private notes of any user readable by any account\nFix: server-side ownership check + two-account regression tests\nEOF\ncat program-report-example.md",
          explanation: {
            ar: "تقرير واضح سريع الفرز مهارة مهنية قابلة للنقل.",
            en: "A clear fast-triaging report is a transferable professional skill.",
          },
        },
      },
    ],
    takeawaysAr: [
      "إذن البرنامج عقد دقيق بنطاق وقواعد وملاذ مشروط بالالتزام الحرفي.",
      "غير المدرج خارج النطاق، وبيانات الأشخاص لا تُلمس لإثبات أثر.",
      "تقرير واضح قابل لإعادة الإنتاج بأقل إثبات يفرز أسرع ويقيم أعلى.",
      "تكرار ورفض يقابلان بأدب ودرس؛ السمعة رأس مال الباحث.",
      "خارج البرامج إفصاح مسؤول بقناة رسمية ومهلة معقولة وبلا تهديد.",
    ],
    takeawaysEn: [
      "Program permission is a precise contract of scope, rules, and compliance-conditioned harbor.",
      "Unlisted is out of scope, and people's data is never touched to prove impact.",
      "A clear reproducible report with minimal proof triages faster and values higher.",
      "Duplicates and rejection are met with politeness and lessons; reputation is capital.",
      "Outside programs, responsible disclosure via official channel, reasonable deadline, no threats.",
    ],
    glossary: [
      {
        term: "برنامج مكافآت الثغرات (Bug Bounty Program)",
        definition: {
          ar: "إذن معلن مشروط باختبار أهداف محددة مقابل مكافأة أو تقدير.",
          en: "Published conditional permission to test defined targets for reward or recognition.",
        },
      },
      {
        term: "الملاذ الآمن (Safe Harbor)",
        definition: {
          ar: "وعد بعدم ملاحقة من يلتزم قواعد البرنامج حرفيًا.",
          en: "A promise not to pursue those literally following program rules.",
        },
      },
      {
        term: "التكرار (Duplicate)",
        definition: {
          ar: "ملاحظة سبقك إليها باحث آخر في البرنامج نفسه.",
          en: "A finding another researcher reported before you in the same program.",
        },
      },
      {
        term: "الفرز (Triage)",
        definition: {
          ar: "تقييم البرنامج لملاحظة ودرجتها وقبولها أو رفضها.",
          en: "Program assessment of a finding, its severity, acceptance or rejection.",
        },
      },
      {
        term: "ملف الأمان (security.txt)",
        definition: {
          ar: "ملف معلن يرشد الباحثين لقناة إبلاغ أمنية رسمية.",
          en: "A published file guiding researchers to an official security reporting channel.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# بوابة نطاق قبل أي نشاط برنامج\nscope = {"app.example.test", "api.example.test"}\nfor target in ["app.example.test", "admin.example.test", "other.example"]:\n    print(target, "IN SCOPE" if target in scope else "OUT: do not touch")',
    quiz: [
      {
        questionAr: "هدف فرعي غير مدرج في برنامج شركة يبدو ضعيفًا. حكمك؟",
        questionEn:
          "An unlisted subdomain in a company's program looks weak. Your verdict?",
        optionsAr: [
          "خارج الإذن والملاذ؛ لا تلمسه وربما اسأل البرنامج عن نطاقه",
          "داخل لأنه تابع للشركة",
          "اختبره بلطف فقط",
          "اختبره وأبلغ إن وجدت ثغرة",
        ],
        optionsEn: [
          "Outside permission and harbor; do not touch it, perhaps ask the program about scope",
          "Inside because it belongs to the company",
          "Test it gently only",
          "Test it and report if you find a flaw",
        ],
        answer: 0,
        explanationAr: "غير المدرج خارج افتراضيًا؛ الانتماء لا يصنع إذنًا.",
        explanationEn:
          "Unlisted is out by default; belonging creates no permission.",
      },
      {
        questionAr:
          "لإثبات تفويض مكسور يكفي حساباك الاختباريان لكن بيانات حقيقية أقوى دليلًا. قرارك؟",
        questionEn:
          "Your two test accounts suffice to prove broken authorization, but real data is stronger evidence. Decision?",
        optionsAr: [
          "عينة صغيرة من بيانات حقيقية",
          "أقل إثبات بحساباتك فقط؛ بيانات الأشخاص لا تُلمس",
          "بيانات حقيقية إن حذفت بعدها",
          "بيانات مديرين فقط",
        ],
        optionsEn: [
          "A small sample of real data",
          "Minimal proof with your accounts only; people's data is never touched",
          "Real data if deleted afterward",
          "Managers' data only",
        ],
        answer: 1,
        explanationAr: "تجاوز الإثبات مخالفة قواعد وخصوصية مهما قوي الدليل.",
        explanationEn:
          "Exceeding proof violates rules and privacy however strong the evidence.",
      },
      {
        questionAr: "رُفض تقريرك كتكرار. الرد المهني؟",
        questionEn:
          "Your report was rejected as duplicate. Professional response?",
        optionsAr: [
          "تهديد بنشر الثغرة",
          "إعادة إرسال بعنوان مختلف",
          "شكر وطلب تعليل بأدب إن لزم وتسجيل درس والمضي",
          "إساءة للفارز علنًا",
        ],
        optionsEn: [
          "Threaten to publish the flaw",
          "Resubmit under a different title",
          "Thank, politely ask reasoning if needed, record a lesson, and move on",
          "Publicly abuse the triager",
        ],
        answer: 2,
        explanationAr: "السمعة رأس مال يدعوك لبرامج خاصة أثمن من نزاع.",
        explanationEn:
          "Reputation is capital inviting you to private programs worth more than a dispute.",
      },
      {
        questionAr: "اكتشفت صدفة ثغرة في موقع بلا برنامج مكافآت. الطريق؟",
        questionEn:
          "You accidentally discovered a flaw on a site with no bounty program. Path?",
        optionsAr: [
          "استكشاف كامل ثم إبلاغ",
          "مطالبة مال مقابل الصمت",
          "نشر فوري للضغط",
          "توقف عند الحد الأدنى وإفصاح هادئ بقناة رسمية ومهلة معقولة بلا مطالبة",
        ],
        optionsEn: [
          "Full exploration then report",
          "Demand money for silence",
          "Immediate publication for pressure",
          "Stop at the minimum, calm disclosure via official channel, reasonable deadline, no demand",
        ],
        answer: 3,
        explanationAr: "الإفصاح المسؤول يحمي الناس ويحميك قانونيًا ومهنيًا.",
        explanationEn:
          "Responsible disclosure protects people and you, legally and professionally.",
      },
    ],
  },
  {
    slug: "ethical-labs-capstone",
    titleAr:
      "المشروع الختامي: تقييم مختبر مصرح وتحصينه (Capstone: Authorized Lab Assessment & Hardening) بروبرك 100 نقطة",
    titleEn:
      "Capstone: authorized lab assessment and hardening with a 100-point rubric",
    summaryAr:
      "مشروع ختامي يجمع الكورس كله على مختبرك المعزول: قواعد اشتباك ونطاق، جرد واستطلاع، اختبار مصادقة وتفويض ومدخلات بعلامات آمنة، فحص ثغرات وفرز، تحصين وقياس قبل وبعد، سجلات وكشف، وتقرير مهني بملخص تنفيذي وإعادة اختبار — مقيمًا بروبرك 100 نقطة وشهادة إتمام عند الاجتياز.",
    summaryEn:
      "A capstone gathering the whole course on your isolated lab: rules of engagement and scope, inventory and reconnaissance, authentication, authorization, and input testing with safe markers, vulnerability scanning and triage, hardening with before-after measurement, logs and detection, and a professional report with executive summary and retest—assessed by a 100-point rubric with a completion certificate on passing.",
    duration: "180 دقيقة",
    source: "https://csrc.nist.gov/pubs/sp/800/115/final",
    prerequisitesAr: [
      "إتمام دروس الكورس ومختبر معزول متحقق وهدف محلي جاهز.",
      "دفتر ملاحظات وأدلة منظمة من جلسات سابقة تستفيد منها.",
      "كل العمل داخل مختبرك المصرح؛ لا أهداف خارجية في المشروع.",
    ],
    prerequisitesEn: [
      "Completing course lessons with a verified isolated lab and ready local target.",
      "Organized notebook and evidence from prior sessions to build on.",
      "All work inside your authorized lab; no external targets in the project.",
    ],
    objectivesAr: [
      "تنفيذ تقييم مختبر كامل بمنهجية من النطاق إلى إعادة الاختبار.",
      "دمج اختبارات شبكة وويب ومدخلات وسجلات في صورة خطر واحدة.",
      "تحصين الهدف وقياس التحسن قبل وبعد بأدوات متماثلة.",
      "كتابة تقرير مهني بملخص تنفيذي وملاحظات كاملة وأدلة نظيفة.",
      "تقييم عملك بروبرك 100 نقطة وتحديد خطوة تعلم تالية.",
    ],
    objectivesEn: [
      "Execute a complete lab assessment methodically from scope to retest.",
      "Integrate network, web, input, and log tests into one risk picture.",
      "Harden the target and measure improvement before-after with identical tools.",
      "Write a professional report with executive summary, complete findings, and clean evidence.",
      "Assess your work with a 100-point rubric and define a next learning step.",
    ],
    explanationAr: [
      "المشروع الختامي محاكاة مهنية مصغرة داخل مختبرك: عميل افتراضي هو أنت مالك الهدف، وقواعد اشتباك مكتوبة، ونطاق بأجهزة وعناوين موثقة، وجدول زمني بمراحل. تبدأ بجرد واستطلاع يرسمان خريطة سطح، ثم فرضيات مرتبة بالأثر تختبرها بعلامات آمنة وحسابات اختبار، ثم فحص ثغرات يوسع الرؤية وفرز يرتب الخطر الحقيقي. كل خطوة موثقة فورًا بدليل نظيف كما تعلمت.",
      "النصف الثاني دفاعي: تحصين بمجموعات صغيرة وأقل امتياز وترقيع، وسجلات وقواعد كشف ترى جلستك بعين زرقاء، وقياس قبل وبعد بأدوات وإعدادات متماثلة يثبت التحسن أرقامًا. ثم إعادة اختبار كل ملاحظة معتمدة بخطواتها نفسها، وملاحظات باقية بمهل أو قبول خطر موقّع منك كمالك افتراضي بتعليل صريح.",
      "التقرير النهائي منتجك القابل للعرض في معرض أعمالك: ملخص تنفيذي صفحة، منهجية ونطاق وحدود، ملاحظات كاملة مرتبة بخطر محلي، خطة إصلاح ونتائج إعادة اختبار، وملحق أدلة نظيف. احذف أي سر أو بيانات حساسة، واذكر أن الهدف مختبر تعليمي ضعيف عمدًا بصدق؛ معرض أعمال أمين يبني ثقة أكثر من ادعاء اختراق أنظمة حقيقية.",
      "الروبرك 100 نقطة يوزع على: نطاق وأخلاقيات وعزل 15، جرد واستطلاع ومنهجية 15، اختبارات مصادقة وتفويض ومدخلات 20، فحص وفرز وتحقق 15، تحصين وقياس وسجلات وكشف 20، تقرير وإعادة اختبار وعرض 15. قيّم نفسك بصدق بدليل لكل بند، وحدد أضعف بندين كخطة تعلم تالية — كورسات لاحقة في المراقبة والاستجابة أو التشفير أو أمن السحابة بحسب اهتمامك وهدفك المهني.",
    ],
    explanationEn: [
      "The capstone is a miniature professional simulation inside your lab: a hypothetical client who is you, the target owner, written rules of engagement, scope with documented machines and addresses, and a phased schedule. You start with inventory and reconnaissance mapping the surface, then impact-ranked hypotheses tested with safe markers and test accounts, then vulnerability scanning widening vision and triage ordering real risk. Every step documented immediately with clean evidence as you learned.",
      "The second half is defensive: hardening in small groups with least privilege and patching, logs and detection rules seeing your session with blue eyes, and before-after measurement with identical tools and settings proving improvement in numbers. Then retesting each accepted finding with identical steps, and remaining findings with deadlines or risk acceptance signed by you as hypothetical owner with explicit reasoning.",
      "The final report is your portfolio-presentable product: one-page executive summary, methodology, scope, and limits, complete findings ordered by local risk, fix plan and retest results, and a clean evidence appendix. Remove any secret or sensitive data, and honestly state the target is a deliberately weak educational lab; an honest portfolio builds more trust than claiming real-system breaches.",
      "The 100-point rubric distributes: scope, ethics, and isolation 15; inventory, reconnaissance, and methodology 15; authentication, authorization, and input tests 20; scanning, triage, and verification 15; hardening, measurement, logs, and detection 20; report, retest, and presentation 15. Assess yourself honestly with evidence per item, and identify your two weakest items as a next learning plan—later courses in monitoring and response, cryptography, or cloud security according to your interest and career goal.",
    ],
    sections: [
      {
        title: {
          ar: "خطة المشروع ومراحله وروبرك التقييم",
          en: "Project plan, phases, and assessment rubric",
        },
        paragraphs: {
          ar: [
            "جدول مشروع واقعي: جلسة نطاق وجرد واستطلاع، جلسة اختبارات ويب ومدخلات، جلسة فحص وفرز وتحصين، جلسة سجلات وكشف وقياس، وجلسة تقرير وإعادة اختبار وعرض. كل جلسة بملاحظات وأدلة تحفظ فورًا؛ مشروع يوثق في النهاية من الذاكرة يفقد نصف قيمته.",
            "الروبرك خريطة جودة لا رقم تجميلي: لكل بند دليل يقابله في ملفاتك — قواعد اشتباك، خريطة جرد، سجلات اختبار حسابين، تقرير فاحص وفرز، أرقام قبل وبعد، تقرير نهائي. بند بلا دليل نقاط بلا أساس.",
          ],
          en: [
            "A realistic project schedule: a scope, inventory, and reconnaissance session; a web and input testing session; a scanning, triage, and hardening session; a logs, detection, and measurement session; and a report, retest, and presentation session. Each session with notes and evidence saved immediately; a project documented at the end from memory loses half its value.",
            "The rubric is a quality map, not a cosmetic number: each item matched by evidence in your files—rules of engagement, inventory map, two-account test records, scanner report and triage, before-after numbers, final report. An item without evidence is points without foundation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# سلّم مشروع ختامي: 100 نقطة بدليل لكل بند\nrubric = {\n "scope_ethics_isolation": 15,\n "inventory_recon_methodology": 15,\n "auth_authz_input_tests": 20,\n "scanning_triage_verification": 15,\n "hardening_measurement_logs_detection": 20,\n "report_retest_presentation": 15,\n}\nassert sum(rubric.values()) == 100\nfor item, points in rubric.items():\n    print(f"{item:38s} {points} pts - evidence required")\nprint("total: 100 points")',
          explanation: {
            ar: "روبرك موزع بدليل لكل بند يجعل التقييم الذاتي صادقًا.",
            en: "A distributed rubric with evidence per item makes self-assessment honest.",
          },
          expectedOutput: "scope_ethics_isolation                 15 pts - evidence required\ninventory_recon_methodology            15 pts - evidence required\nauth_authz_input_tests                 20 pts - evidence required\nscanning_triage_verification           15 pts - evidence required\nhardening_measurement_logs_detection   20 pts - evidence required\nreport_retest_presentation             15 pts - evidence required\ntotal: 100 points",
        },
        table: {
          title: {
            ar: "قرار: توزيع روبرك المشروع الختامي",
            en: "Decision: capstone rubric distribution",
          },
          headers: {
            ar: ["البند", "النقاط", "الدليل المطلوب"],
            en: ["Item", "Points", "Required evidence"],
          },
          rows: [
            {
              cellsAr: [
                "نطاق وأخلاقيات وعزل",
                "15",
                "قواعد اشتباك واختبار عزل موثق",
              ],
              cellsEn: [
                "Scope, ethics, isolation",
                "15",
                "Rules of engagement and documented isolation test",
              ],
            },
            {
              cellsAr: [
                "جرد واستطلاع ومنهجية",
                "15",
                "خريطة سطح وفرضيات مرتبة بالأثر",
              ],
              cellsEn: [
                "Inventory, reconnaissance, methodology",
                "15",
                "Surface map and impact-ranked hypotheses",
              ],
            },
            {
              cellsAr: [
                "مصادقة وتفويض ومدخلات",
                "20",
                "مصفوفة حسابين وعلامات آمنة موثقة",
              ],
              cellsEn: [
                "Authentication, authorization, inputs",
                "20",
                "Two-account matrix and documented safe markers",
              ],
            },
            {
              cellsAr: [
                "فحص وفرز وتحقق",
                "15",
                "تقرير فاحص وتحقق يدوي وأولويات محلية",
              ],
              cellsEn: [
                "Scanning, triage, verification",
                "15",
                "Scanner report, manual verification, local priorities",
              ],
            },
            {
              cellsAr: [
                "تحصين وقياس وسجلات وكشف",
                "20",
                "أرقام قبل وبعد وخط زمني أزرق وقاعدة كشف",
              ],
              cellsEn: [
                "Hardening, measurement, logs, detection",
                "20",
                "Before-after numbers, blue timeline, detection rule",
              ],
            },
            {
              cellsAr: [
                "تقرير وإعادة اختبار وعرض",
                "15",
                "ملخص تنفيذي وملاحظات كاملة وإعادة اختبار",
              ],
              cellsEn: [
                "Report, retest, presentation",
                "15",
                "Executive summary, complete findings, retest",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: صدق معرض الأعمال يبني ثقة",
            en: "Note: portfolio honesty builds trust",
          },
          body: {
            ar: "اذكر أن هدفك مختبر تعليمي ضعيف عمدًا؛ أمانة العرض مهارة مهنية.",
            en: "State your target is a deliberately weak educational lab; honest presentation is a professional skill.",
          },
        },
      },
      {
        title: {
          ar: "تنفيذ التقييم والتحصين بقياس متماثل",
          en: "Executing assessment and hardening with identical measurement",
        },
        paragraphs: {
          ar: [
            "نفذ مراحل خطتك بترتيبها ولا تقفز للتحصين قبل اكتمال خريطة الخطر؛ إصلاح ما تراه أولًا قد يخفي ما لم تره بعد. قس خط أساس قبل أي تغيير: منافذ وملاحظات وبنود معيار، واحفظ مخرجات خام بإعدادات موثقة تعيدها حرفيًا بعد التحصين.",
            "أثناء التنفيذ حدّث سجل ملاحظاتك أولًا بأول: فرضية وخطوة ونتيجة ودليل وحكم. مشروع ختامي ناجح يبدو مملًا من الخارج — قوائم وقياسات وتوثيق — وهذا بالضبط شكل العمل المهني الحقيقي.",
          ],
          en: [
            "Execute your plan phases in order and do not jump to hardening before the risk map is complete; fixing what you see first may hide what you have not seen yet. Measure a baseline before any change: ports, findings, benchmark items, saving raw outputs with documented settings you repeat literally after hardening.",
            "During execution update your findings log continuously: hypothesis, step, result, evidence, verdict. A successful capstone looks boring from outside—checklists, measurements, documentation—and that is exactly the shape of real professional work.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# متتبع تنفيذ مشروع ختامي\ncat > capstone-tracker.txt <<'EOF'\n[ ] scope + isolation verified        [ ] inventory + recon map\n[ ] auth/authz two-account matrix    [ ] input safe markers\n[ ] scanner + triage + verification  [ ] hardening groups + function tests\n[ ] logs blue timeline + detection   [ ] before/after identical measurement\n[ ] report + retest + presentation   [ ] rubric self-assessment with evidence\nEOF\ncat capstone-tracker.txt",
          explanation: {
            ar: "متتبع مراحل يمنع قفزات تنسى فئات كاملة.",
            en: "A phase tracker preventing leaps that forget whole categories.",
          },
          expectedOutput: "[ ] scope + isolation",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: خط أساس قبل أول تغيير",
            en: "Tip: baseline before the first change",
          },
          body: {
            ar: "قياس قبل متماثل مع بعد هو دليل تحسنك الوحيد القابل للعرض.",
            en: "A before measurement identical to after is your only presentable improvement evidence.",
          },
        },
      },
      {
        title: {
          ar: "التقرير النهائي والعرض وخطوة التعلم التالية",
          en: "Final report, presentation, and next learning step",
        },
        paragraphs: {
          ar: [
            "اكتب تقريرك بطبقاته الثلاث وراجعه بعين قرائه: إدارة تقرأ الملخص وتقرر، مطور يعيد إنتاج ملاحظة ويصلحها، وفارز أمن يرى منهجية وحدودًا صادقة. نظف الأدلة، رتب بخطر محلي، واختم بإعادة اختبار وخطة متابعة.",
            "قيّم نفسك بالروبرك بدليل لكل بند وحدد أضعف بندين وخطة تعلمهما: مراقبة واستجابة إن جذبك الدفاع الأزرق، تشفير إن جذبك الأساس الرياضي، أمن سحابة إن جذبك البنية الحديثة، أو تعمق ويب إن جذبك التطبيق. مشروع ختامي جيد ينتهي بخريطة طريق لا بشهادة فقط.",
          ],
          en: [
            "Write your report in its three layers and review with its readers' eyes: management reads the summary and decides, a developer reproduces and fixes a finding, a security triager sees honest methodology and limits. Clean evidence, order by local risk, and close with retest and follow-up plan.",
            "Assess yourself by the rubric with evidence per item and identify your two weakest items and their learning plan: monitoring and response if blue defense attracts you, cryptography if mathematical foundations attract you, cloud security if modern infrastructure attracts you, or deeper web if applications attract you. A good capstone ends with a roadmap, not only a certificate.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تقييم ذاتي بدليل وخطة خطوة تالية\nscores = {"scope_ethics": 14, "inventory_recon": 12, "auth_input": 17,\n          "scan_triage": 12, "hardening_logs": 16, "report_retest": 13}\ntotal = sum(scores.values())\nprint("self-assessment total:", total, "/ 100 (example - use your evidence)")\nweakest = sorted(scores, key=scores.get)[:2]\nprint("weakest items -> next learning plan:", weakest)',
          explanation: {
            ar: "تقييم ذاتي بدليل يحدد خطوة تعلم تالية واقعية.",
            en: "Evidence-based self-assessment defining a realistic next learning step.",
          },
          expectedOutput: "self-assessment total: 84 / 100 (example - use your evidence)\nweakest items -> next learning plan: ['inventory_recon', 'scan_triage']",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نقاط بلا دليل تقييم بلا أساس",
            en: "Warning: points without evidence are baseless assessment",
          },
          body: {
            ar: "كل بند روبرك يقابله ملف أو قياس أو سجل في مشروعك.",
            en: "Every rubric item is matched by a file, measurement, or record in your project.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قفز للتحصين قبل اكتمال خريطة الخطر",
          en: "Mistake: jumping to hardening before completing the risk map",
        },
        body: {
          ar: "إصلاح المرئي أولًا يخفي غير المرئي؛ منهجية مرتبة تحميك.",
          en: "Fixing the visible first hides the unseen; ordered methodology protects you.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قياس بعد بإعدادات مختلفة عن قبل",
          en: "Mistake: after-measurement with different settings than before",
        },
        body: {
          ar: "فرق غير قابل للمقارنة يبطل دليل التحسن.",
          en: "An incomparable difference invalidates improvement evidence.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: عرض مشروع بادعاء اختراق أنظمة حقيقية",
          en: "Mistake: presenting the project claiming real-system breaches",
        },
        body: {
          ar: "هدفك مختبر تعليمي؛ أمانة العرض تبني ثقة مهنية دائمة.",
          en: "Your target is an educational lab; honest presentation builds lasting professional trust.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نفّذ تقييم مختبرك الكامل",
          en: "Exercise: execute your complete lab assessment",
        },
        prompt: {
          ar: "نفّذ مراحل المشروع على مختبرك المعزول: نطاق وجرد واختبارات وفحص وتحصين وسجلات، موثقًا كل مرحلة بدليل نظيف فور حدوثها.",
          en: "Execute project phases on your isolated lab: scope, inventory, tests, scanning, hardening, and logs, documenting each phase with clean evidence as it happens.",
        },
        requirements: {
          ar: ["متتبع مراحل مكتمل بلا قفزات.", "خط أساس وقياس بعد متماثلان."],
          en: [
            "A completed phase tracker without leaps.",
            "Identical baseline and after-measurement.",
          ],
        },
        hint: {
          ar: "جلسات قصيرة موثقة خير من جلسة واحدة مرهقة بلا سجل.",
          en: "Short documented sessions beat one exhausting unrecorded session.",
        },
        solution: {
          language: "bash",
          code: "cat > capstone-evidence-index.txt <<'EOF'\n01 rules-of-engagement + isolation test\n02 inventory map + hypotheses\n03 two-account matrix + safe markers\n04 scanner report + triage\n05 hardening groups + before/after numbers\n06 blue timeline + detection rule\n07 final report + retest results\nEOF\ncat capstone-evidence-index.txt",
          explanation: {
            ar: "فهرس أدلة مرتب يجعل مشروعك قابلًا للمراجعة والعرض.",
            en: "An ordered evidence index makes your project reviewable and presentable.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقرير نهائي وتقييم روبرك",
          en: "Exercise: final report and rubric assessment",
        },
        prompt: {
          ar: "اكتب تقريرك النهائي بملخص تنفيذي وملاحظات كاملة وإعادة اختبار، وقيّم نفسك بروبرك 100 بدليل لكل بند وخطة لأضعف بندين.",
          en: "Write your final report with executive summary, complete findings, and retest; assess yourself with the 100-point rubric, evidence per item, and a plan for the two weakest.",
        },
        requirements: {
          ar: ["تقرير بطبقات قرائه الثلاثة.", "تقييم بدليل لا بانطباع."],
          en: [
            "A report layered for its three readers.",
            "Assessment by evidence, not impression.",
          ],
        },
        hint: {
          ar: "أضعف بندين خطة تعلمك التالية لا مصدر إحباط.",
          en: "Your two weakest items are your next learning plan, not a frustration source.",
        },
        solution: {
          language: "python",
          code: 'rubric = {"scope": (15, 14), "recon": (15, 12), "tests": (20, 17),\n          "triage": (15, 12), "hardening": (20, 16), "report": (15, 13)}\ntotal = sum(got for _, got in rubric.values())\nprint("total", total, "/100")\nfor item, (full, got) in rubric.items():\n    print(item, f"{got}/{full}", "evidence in project files")',
          explanation: {
            ar: "روبرك بدليل يحول مشروعًا إلى خريطة نمو مهني.",
            en: "An evidence rubric turns a project into a professional growth map.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع ختامي منهجي من نطاق مكتوب إلى إعادة اختبار موثقة.",
      "خريطة خطر كاملة قبل تحصين، وقياس متماثل قبل وبعد.",
      "تقرير بطبقات قرائه وأدلة نظيفة وعرض أمين لمختبر تعليمي.",
      "روبرك 100 بدليل لكل بند يحدد أضعف بندين وخطة تعلم تالية.",
      "أخلاقيات الكورس كلها حاضرة: إذن وعزل وأقل إثبات وإفصاح مسؤول.",
    ],
    takeawaysEn: [
      "A methodical capstone from written scope to documented retest.",
      "A complete risk map before hardening, identical before-after measurement.",
      "A report layered for its readers, clean evidence, honest educational-lab presentation.",
      "A 100-point evidence rubric identifying two weakest items and a next learning plan.",
      "All course ethics present: permission, isolation, minimal proof, responsible disclosure.",
    ],
    glossary: [
      {
        term: "المشروع الختامي (Capstone)",
        definition: {
          ar: "تقييم مختبر كامل يجمع مهارات الكورس بمنتج قابل للعرض.",
          en: "A complete lab assessment gathering course skills into a presentable product.",
        },
      },
      {
        term: "الروبرك (Rubric)",
        definition: {
          ar: "معايير تقييم موزعة النقاط بدليل مطلوب لكل بند.",
          en: "Point-distributed assessment criteria with required evidence per item.",
        },
      },
      {
        term: "خط الأساس (Baseline)",
        definition: {
          ar: "قياس قبل التغيير يقارن به قياس بعد متماثل الإعدادات.",
          en: "Pre-change measurement compared with identically configured after-measurement.",
        },
      },
      {
        term: "معرض الأعمال (Portfolio)",
        definition: {
          ar: "عرض أمين لمشاريعك ومهاراتك بأدلة قابلة للمراجعة.",
          en: "Honest presentation of your projects and skills with reviewable evidence.",
        },
      },
      {
        term: "خطة المتابعة (Follow-up Plan)",
        definition: {
          ar: "مهل ومسؤوليات وإعادة قياس بعد تقرير نهائي.",
          en: "Deadlines, responsibilities, and remeasurement after a final report.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# فحص مجموع سلّم مشروع ختامي\nrubric = [15, 15, 20, 15, 20, 15]\nprint("rubric items:", rubric)\nprint("total points:", sum(rubric))\nassert sum(rubric) == 100\nprint("capstone ready: evidence per item required")',
    quiz: [
      {
        questionAr:
          "بدأت مشروعك بتحصين أول ثغرة رأيتها قبل إكمال الجرد والاختبارات. الخلل؟",
        questionEn:
          "You began your project hardening the first flaw seen before completing inventory and tests. Flaw?",
        optionsAr: [
          "لا خلل، السرعة فضيلة",
          "قفز منهجي يخفي خطرًا غير مرئي؛ خريطة كاملة قبل إصلاح",
          "التحصين يسبق النطاق دائمًا",
          "الجرد لا يلزم مشروعًا ختاميًا",
        ],
        optionsEn: [
          "No flaw; speed is virtue",
          "A methodological leap hiding unseen risk; complete map before fixing",
          "Hardening always precedes scope",
          "Inventory is unnecessary in a capstone",
        ],
        answer: 1,
        explanationAr: "الترتيب المنهجي يحمي من إصلاح المرئي ونسيان الأخطر.",
        explanationEn:
          "Methodological order protects against fixing the visible and forgetting the graver.",
      },
      {
        questionAr:
          "قياس بعد التحصين بأداة وإعدادات مختلفة عن خط الأساس. قيمة الفرق؟",
        questionEn:
          "After-hardening measurement with different tool and settings than baseline. Value of the difference?",
        optionsAr: [
          "مقبول إن تحسنت الأرقام",
          "أقوى لأنه أداة أخرى",
          "غير قابل للمقارنة؛ دليل تحسن باطل حتى يعاد بقياس متماثل",
          "يكفي وصف التحسن نصيًا",
        ],
        optionsEn: [
          "Acceptable if numbers improved",
          "Stronger for being another tool",
          "Incomparable; improvement evidence invalid until repeated with identical measurement",
          "Describing improvement in text suffices",
        ],
        answer: 2,
        explanationAr: "القياس المتماثل وحده يجعل قبل وبعد دليلًا.",
        explanationEn:
          "Identical measurement alone makes before-after evidence.",
      },
      {
        questionAr: "بند روبرك منحت نفسك نقاطه كاملة بلا ملف دليل. الحكم؟",
        questionEn:
          "A rubric item you awarded yourself full points without an evidence file. Verdict?",
        optionsAr: [
          "مقبول بثقة ذاتية",
          "الدليل شكلي لا يهم",
          "النقاط الكاملة تحفز التعلم",
          "تقييم بلا أساس؛ كل بند يقابله دليل أو نقاط أقل بصدق",
        ],
        optionsEn: [
          "Acceptable with self-confidence",
          "Evidence is formal, unimportant",
          "Full points motivate learning",
          "Baseless assessment; each item needs evidence or honestly fewer points",
        ],
        answer: 3,
        explanationAr: "روبرك بدليل خريطة نمو؛ بلا دليل رقم تجميلي.",
        explanationEn:
          "An evidence rubric is a growth map; without evidence, a cosmetic number.",
      },
      {
        questionAr: "عرض مشروعك في معرض أعمالك بصدق يعني؟",
        questionEn: "Presenting your project honestly in your portfolio means?",
        optionsAr: [
          "ذكر أن الهدف مختبر تعليمي ضعيف عمدًا وعرض منهجية وأدلة نظيفة",
          "ادعاء اختراق أنظمة حقيقية",
          "إخفاء طبيعة الهدف",
          "نشر أسرار المختبر كاملة",
        ],
        optionsEn: [
          "Stating the target is a deliberately weak educational lab and showing methodology and clean evidence",
          "Claiming real-system breaches",
          "Hiding the target's nature",
          "Publishing full lab secrets",
        ],
        answer: 0,
        explanationAr: "أمانة العرض تبني ثقة مهنية تدوم أكثر من ادعاء مثير.",
        explanationEn:
          "Honest presentation builds professional trust lasting longer than an exciting claim.",
      },
    ],
  },
];
