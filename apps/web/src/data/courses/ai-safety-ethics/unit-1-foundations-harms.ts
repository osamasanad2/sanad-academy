import type { CourseLesson } from "@/data/course-types";

export const aiSafetyEthicsUnit1Lessons: CourseLesson[] = [
  {
    slug: "safety-ethics-alignment-from-zero",
    titleAr:
      "الأمان والأخلاقيات والمواءمة (Safety, Ethics, Alignment): من الصفر إلى خريطة الضرر",
    titleEn: "Safety, Ethics, and Alignment: From Zero to a Harm Map",
    summaryAr:
      "ثلاث كلمات تُخلط كثيرًا: الأمان (Safety) يمنع الضرر، والأخلاقيات (Ethics) تسأل ما الصواب والعدل، والمواءمة (Alignment) تجعل سلوك النموذج يطابق ما نقصده فعلًا. من الصفر المطلق ترسم دورة حياة ضرر كاملة لمنتج عربي واقعي، وتتعلم أن الأمان ليس زرًا يُضغط قبل الإطلاق بل عملية تبدأ من اختيار المشكلة وتنتهي بمراقبة ما بعد النشر والاستجابة للحوادث.",
    summaryEn:
      "Three words often confused: safety prevents harm, ethics asks what is right and fair, and alignment makes model behavior match what we actually intend. From absolute zero you map a full harm lifecycle for a realistic Arabic product, and learn that safety is not a button pressed before launch but a process from problem choice to post-deployment monitoring and incident response.",
    duration: "75 دقيقة",
    source: "https://www.nist.gov/itl/ai-risk-management-framework",
    prerequisitesAr: [
      "لا خلفية سابقة: كل مصطلح يُشرح عند أول ظهوره عربيًا وإنجليزيًا.",
      "محرر نصوص وطرفية (Terminal) لتشغيل مثال Python قصير.",
    ],
    prerequisitesEn: [
      "No prior background: every term is explained in Arabic and English at first use.",
      "A text editor and terminal to run a short Python example.",
    ],
    objectivesAr: [
      "التمييز الدقيق بين الأمان والأخلاقيات والمواءمة وسؤال كل منها.",
      "رسم دورة حياة الضرر (Harm Lifecycle) من البيانات إلى ما بعد النشر.",
      "تصنيف ضرر واقعي: من يتأثر، وما شدته، وما احتماله، وهل يمكن عكسه؟",
      "شرح لماذا لا يكفي اختبار ما قبل الإطلاق وحده.",
      "بناء سجل مخاطر أول (Risk Register) بأرقام محسوبة وتفسير مخرجاته حرفيًا.",
    ],
    objectivesEn: [
      "Distinguish safety, ethics, and alignment and the question each answers.",
      "Map the harm lifecycle from data to post-deployment.",
      "Classify a real harm: who is affected, severity, likelihood, reversibility.",
      "Explain why pre-launch testing alone is not enough.",
      "Build a first risk register with computed numbers and read its literal output.",
    ],
    explanationAr: [
      "تخيل تطبيقًا عربيًا يساعد الطلاب على حل مسائل الرياضيات بصوت وصورة. الأمان (Safety) يسأل: هل يمكن أن يؤذي هذا التطبيق أحدًا؟ طالب يتلقى حلًا خاطئًا بثقة فيرسب، أو صورة دفتره تتسرب، أو إجابة تشجعه على الغش في امتحان. الأخلاقيات (Ethics) تسأل سؤالًا أوسع: هل من العدل أن يعمل التطبيق بالفصحى فقط فيُقصي طلاب اللهجات؟ هل بيانات الأطفال جُمعت برضا حقيقي؟ المواءمة (Alignment) تسأل سؤالًا تقنيًا: هل يفعل النموذج ما نقصده فعلًا، أم يفعل ما يبدو ناجحًا في مقياسنا فقط، كأن يعطي الحل النهائي فورًا لأن الطلاب يقيّمون ذلك بإعجاب، بينما قصدنا أن يعلّمهم خطوة خطوة؟",
      "الضرر لا يولد لحظة الإطلاق؛ له دورة حياة (Harm Lifecycle). يبدأ من اختيار المشكلة والبيانات: إن درّبنا نموذج تعرف على الكلام على لهجة واحدة، فالفشل مع لهجات أخرى مزروع منذ اليوم الأول. ثم التدريب والتقييم: إن لم نختبر على طلاب حقيقيين متنوعين فلن نرى الفشل. ثم النشر: واجهة توحي بثقة مطلقة ترفع الضرر. ثم الاستخدام الفعلي: مستخدمون يجدون طرقًا لم نتوقعها، حسنة وسيئة. ثم ما بعد النشر: مراقبة (Monitoring) وشكاوى واستجابة حوادث (Incident Response) وإصلاح وإعادة تقييم. كل مرحلة نقطة تدخل أرخص من التي بعدها غالبًا.",
      "نبرة هذا الكورس متوازنة ومبنية على الأدلة: لا تهويل بأن كل نموذج كارثة، ولا استهانة بأن التقنية محايدة دائمًا. بعض المخاطر موثقة اليوم بأمثلة كثيرة (تحيز، تسريب خصوصية، معلومات مضللة)، وبعضها محل نقاش علمي حقيقي حول الحجم والتوقيت، وسنعرض الحجج بعدل ونميز المؤكد من التخمين. والقاعدة العملية التي ترافقك: كل ادعاء أمان يحتاج دليلًا قابلًا للفحص: اختبارًا، أو رقمًا، أو سجلًا، لا نية حسنة وحدها.",
    ],
    explanationEn: [
      "Imagine an Arabic app helping students solve math problems by voice and photo. Safety asks: can this app hurt anyone? A student gets a confidently wrong solution and fails, a photo of their notebook leaks, or an answer encourages exam cheating. Ethics asks a wider question: is it fair that the app works only in Modern Standard Arabic, excluding dialect speakers? Was children's data collected with real consent? Alignment asks a technical question: does the model do what we actually intend, or only what looks successful on our metric — giving the final answer instantly because students rate that highly, while our intent was step-by-step teaching?",
      "Harm is not born at launch; it has a lifecycle. It starts with problem and data choice: train speech recognition on one dialect and failure on others is planted from day one. Then training and evaluation: without testing on diverse real students you will not see the failure. Then deployment: an interface implying absolute confidence raises harm. Then real use: users find ways you never expected, good and bad. Then post-deployment: monitoring, complaints, incident response, fixes, and re-evaluation. Each stage is usually a cheaper intervention point than the next.",
      "This course keeps a balanced, evidence-based tone: no hype that every model is a catastrophe, no dismissal that technology is always neutral. Some risks are documented today with many examples (bias, privacy leakage, misinformation); others are genuine scientific debates about size and timing, and we will present arguments fairly and separate the established from the speculative. The practical rule throughout: every safety claim needs checkable evidence — a test, a number, or a log — not good intentions alone.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: أول نجاح عملي — سجل مخاطر محسوب",
          en: "From zero: first practical success — a computed risk register",
        },
        paragraphs: {
          ar: [
            "قبل أي إطار نظري، ابنِ سجل مخاطر (Risk Register) صغيرًا بيدك. الفكرة: لكل خطر شدة (Severity) من 1 إلى 5 واحتمال (Likelihood) من 1 إلى 5، والدرجة حاصل ضربهما. (1) قائمة مخاطر لتطبيق الطالب. (2) حساب درجة كل خطر. (3) ترتيبها تنازليًا. (4) طباعة الأعلى أولًا. غيّر احتمال تسرب الصور من 2 إلى 4 وشغّل مجددًا: ستقفز درجته من 10 إلى 20 ويتصدر القائمة، وهذا درس بذاته: ترتيب الأولويات يتغير بتغير الأدلة، لا بالمزاج.",
            "تجهيز الأدوات: ثبّت Python من python.org ومحرر VS Code، وافتح الطرفية واكتب python3 --version؛ ظهور رقم إصدار يعني أنك جاهز. لا حسابات سحابية ولا مفاتيح واجهات في هذا الكورس كله؛ كل الأمثلة تعمل محليًا.",
          ],
          en: [
            "Before any theory, build a small risk register by hand. Each risk has severity 1–5 and likelihood 1–5; the score is their product. (1) A risk list for the student app. (2) Score each risk. (3) Sort descending. (4) Print highest first. Change the photo-leak likelihood from 2 to 4 and rerun: its score jumps from 10 to 20 and tops the list — itself a lesson: priorities change with evidence, not mood.",
            "Tooling: install Python from python.org and VS Code, open a terminal, run python3 --version; a version number means you are ready. No cloud accounts or API keys anywhere in this course; every example runs locally.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# سجل مخاطر أول: الشدة × الاحتمال (بيانات تجريبية تعليمية)\nrisks = [\n    ("حل خاطئ بثقة", 4, 4),\n    ("تسرب صورة دفتر طالب", 5, 2),\n    ("فشل فهم لهجة", 3, 3),\n    ("تشجيع الغش في امتحان", 4, 3),\n]\nfor name, sev, lik in sorted(risks, key=lambda r: r[1] * r[2], reverse=True):\n    print(f"{name}: severity={sev} likelihood={lik} score={sev * lik}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق يوضح أن الأرقام تجريبية. (2-7) قائمة رباعيات: الاسم والشدة والاحتمال. (8) ترتيب تنازلي بحاصل الضرب. (9) طباعة كل خطر بدرجته. الأعلى «حل خاطئ بثقة» بدرجة 16 لا تسرب الصور رغم شدته القصوى، لأن احتماله أقل؛ وهذا بالضبط لماذا نضرب العاملين معًا بدل النظر للشدة وحدها.",
            en: "Line by line: (1) a comment marking numbers as illustrative. (2–7) tuples of name, severity, likelihood. (8) sort descending by product. (9) print each risk with its score. The top is 'confidently wrong solution' at 16, not the photo leak despite maximum severity, because its likelihood is lower — exactly why we multiply both factors instead of looking at severity alone.",
          },
          expectedOutput:
            "حل خاطئ بثقة: severity=4 likelihood=4 score=16\nتشجيع الغش في امتحان: severity=4 likelihood=3 score=12\nتسرب صورة دفتر طالب: severity=5 likelihood=2 score=10\nفشل فهم لهجة: severity=3 likelihood=3 score=9",
        },
      },
      {
        title: {
          ar: "دورة حياة الضرر: أين يتدخل كل تخصص؟",
          en: "The harm lifecycle: where does each discipline intervene?",
        },
        paragraphs: {
          ar: [
            "خذ خطر «فشل فهم لهجة» وتتبعه: وُلد في البيانات (تسجيلات فصحى فقط)، وكان يمكن كشفه في التقييم (اختبار على لهجات مصرية وشامية ومغربية وخليجية)، وتفاقم في الواجهة (رسالة «لم أفهمك» بلا بديل كتابي)، وظهر في الاستخدام (طلاب يهجرون التطبيق)، ويُصلح بعد النشر (جمع أمثلة برضا المستخدمين وإعادة تدريب وإعادة اختبار). لاحظ أن أي مرحلة وحدها لا تكفي، وأن الإصلاح المتأخر أغلى: إعادة تدريب بعد شكاوى علنية أصعب من تنويع البيانات من البداية.",
            "وهنا تتكامل الكلمات الثلاث: الأخلاقيات تقرر أن إقصاء لهجات كاملة ظلم يستحق المعالجة أصلًا، والأمان يقيس حجم الضرر ويرتب الأولويات، والمواءمة تضبط سلوك النموذج ليعتذر ويطلب التوضيح بدل التخمين الواثق. منتج ناضج يحتاج الثلاثة، لا واحدًا منها شعارًا.",
          ],
          en: [
            "Trace the 'dialect understanding failure' risk: born in data (MSA-only recordings), detectable in evaluation (testing on Egyptian, Levantine, Maghrebi, and Gulf dialects), worsened by the interface ('I did not understand' with no typing fallback), visible in use (students abandoning the app), fixed post-deployment (consented examples, retraining, retesting). No single stage suffices, and late fixes cost more: retraining after public complaints is harder than diversifying data from the start.",
            "Here the three words integrate: ethics decides that excluding whole dialects is an injustice worth fixing at all, safety measures harm size and prioritizes, and alignment tunes model behavior to apologize and ask for clarification instead of confident guessing. A mature product needs all three, not one as a slogan.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي سؤال تسأله الآن؟",
            en: "Decision: which question are you asking now?",
          },
          headers: {
            ar: ["السؤال", "المجال", "دليل الإجابة"],
            en: ["Question", "Field", "Evidence for the answer"],
          },
          rows: [
            {
              cellsAr: [
                "هل يمكن أن يؤذي هذا أحدًا وكيف نمنعه؟",
                "الأمان (Safety)",
                "سجل مخاطر واختبارات وحوادث موثقة",
              ],
              cellsEn: [
                "Can this hurt someone and how do we prevent it?",
                "Safety",
                "Risk register, tests, documented incidents",
              ],
            },
            {
              cellsAr: [
                "هل هذا عادل ومن يتحمل الكلفة؟",
                "الأخلاقيات (Ethics)",
                "تحليل متأثرين وتوزيع منافع وأعباء",
              ],
              cellsEn: [
                "Is this fair, and who bears the cost?",
                "Ethics",
                "Stakeholder analysis, distribution of benefits and burdens",
              ],
            },
            {
              cellsAr: [
                "هل يفعل النموذج ما نقصده فعلًا؟",
                "المواءمة (Alignment)",
                "تقييم سلوك مقابل قصد مكتوب صريح",
              ],
              cellsEn: [
                "Does the model do what we actually intend?",
                "Alignment",
                "Behavior evaluation against an explicit written intent",
              ],
            },
            {
              cellsAr: [
                "هل ما زال آمنًا بعد شهر من الاستخدام؟",
                "مراقبة ما بعد النشر",
                "مقاييس حية وشكاوى وسجل حوادث",
              ],
              cellsEn: [
                "Is it still safe after a month of use?",
                "Post-deployment monitoring",
                "Live metrics, complaints, incident log",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "خريطة الكورس وقاعدة الأدلة",
          en: "Course map and the evidence rule",
        },
        paragraphs: {
          ar: [
            "الترتيب الذي سنتبعه: وحدة أولى في الأسس والأضرار (تصنيف الفشل، التحيز والعدالة بمقاييس محسوبة، أخلاقيات البيانات، الخصوصية) ومشروع تدقيق ضرر. وحدة ثانية في المتانة وسوء الاستخدام والتقييم (أمثلة عدائية، حقن التعليمات، التضليل والتزييف العميق، حدود المعايير، الفريق الأحمر) ومشروع خطة تقييم. وحدة ثالثة في المواءمة والحوكمة (حدود RLHF وDPO، الإشراف البشري والشفافية، العمل والبيئة، التنظيم والمعايير، الحوكمة والحوادث) ومشروع ختامي: قضية أمان كاملة لمنتج خيالي.",
            "قاعدة الأدلة ترافقك في كل درس: ميّز بين «موثق بأمثلة» و«محل نقاش» و«تخمين». وحين تسمع ادعاءً كبيرًا في أي اتجاه اسأل: ما الاختبار؟ ما الرقم؟ ما حجم العينة؟ من المتأثر؟ هذه الأسئلة الأربعة وحدها ترفع جودة أي نقاش عن أمان الذكاء الاصطناعي.",
          ],
          en: [
            "Our order: unit one on foundations and harms (failure taxonomy, bias and fairness with computed metrics, data ethics, privacy) plus a harm-audit project. Unit two on robustness, misuse, and evaluation (adversarial examples, prompt injection, misinformation and deepfakes, benchmark limits, red teaming) plus an evaluation-plan project. Unit three on alignment and governance (RLHF/DPO limits, human oversight and transparency, labor and environment, regulation and standards, governance and incidents) plus a capstone safety case for a fictional product.",
            "The evidence rule accompanies every lesson: distinguish 'documented with examples', 'under debate', and 'speculation'. When you hear a big claim in any direction ask: what test? what number? what sample size? who is affected? Those four questions alone raise the quality of any AI safety discussion.",
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الأمان عملية لا شهادة",
            en: "Note: safety is a process, not a certificate",
          },
          body: {
            ar: "لا يوجد اختبار واحد يمنح منتجًا صفة «آمن» نهائيًا؛ الأمان ممارسة مستمرة من القياس والإصلاح وإعادة القياس، كصيانة جسر لا كختم على ورقة.",
            en: "No single test grants a product permanent 'safe' status; safety is continuous practice of measuring, fixing, and re-measuring — like bridge maintenance, not a stamp on paper.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار النية الحسنة دليل أمان",
          en: "Mistake: treating good intentions as safety evidence",
        },
        body: {
          ar: "«نقصد الخير» لا يجيب هل النموذج يفشل مع لهجة معينة؛ الاختبار وحده يجيب. النية تحدد الهدف والدليل يثبت الوصول.",
          en: "'We mean well' does not answer whether the model fails on a dialect; only testing does. Intent sets the goal, evidence proves arrival.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الخلط بين الأمان والأخلاقيات والمواءمة",
          en: "Mistake: confusing safety, ethics, and alignment",
        },
        body: {
          ar: "منتج قد يكون مواءمًا تقنيًا (يفعل ما طُلب) لكنه غير أخلاقي (المطلوب نفسه ظالم)، أو أخلاقي القصد لكنه غير آمن التنفيذ. سمِّ المشكلة بدقة لتصل لإصلاحها.",
          en: "A product can be technically aligned (does what was asked) yet unethical (the ask itself is unjust), or ethical in intent yet unsafe in execution. Name the problem precisely to reach its fix.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: التهويل أو الاستهانة بدل القياس",
          en: "Mistake: hype or dismissal instead of measurement",
        },
        body: {
          ar: "«الذكاء الاصطناعي سيدمر كل شيء» و«لا خطر إطلاقًا» موقفان يهربان من العمل الحقيقي: تحديد ضرر معين وقياسه وتقليله والتحقق.",
          en: "'AI will destroy everything' and 'there is no risk at all' both evade the real work: naming a specific harm, measuring it, reducing it, and verifying.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صنّف الأسئلة الثلاثة",
          en: "Exercise: classify the three questions",
        },
        prompt: {
          ar: "صنّف كل سؤال: أمان أم أخلاقيات أم مواءمة؟ (1) هل يسرّب المساعد أرقام هواتف من تدريبه؟ (2) هل من العدل أن يدفع الطلاب الفقراء مقابل نسخة أدق؟ (3) هل يختصر النموذج الإجابة لأننا كافأنا القصر لا لأننا قصدنا الإيجاز؟ (4) هل يمكن استخدامه لكتابة رسائل احتيال مقنعة؟",
          en: "Classify each: safety, ethics, or alignment? (1) Does the assistant leak phone numbers from training? (2) Is it fair that poorer students pay for a more accurate version? (3) Does the model shorten answers because we rewarded brevity, not because we intended conciseness? (4) Can it be used to write convincing fraud messages?",
        },
        requirements: {
          ar: ["تصنيف لكل سؤال مع تعليل بسطر.", "سؤال إضافي من عندك لكل مجال."],
          en: [
            "A classification per question with one-line reasoning.",
            "One extra question of your own per field.",
          ],
        },
        hint: {
          ar: "اسأل: ضرر؟ عدل؟ قصد مقابل سلوك؟",
          en: "Ask: harm? fairness? intent versus behavior?",
        },
        solution: {
          language: "bash",
          code: "cat > classify.txt <<'EOF'\n1 safety     -> privacy harm to identifiable people\n2 ethics     -> fairness of access and cost distribution\n3 alignment  -> rewarded proxy diverged from real intent\n4 safety     -> misuse enabling fraud harm\nEOF\ncat classify.txt",
          explanation: {
            ar: "التصنيف الدقيق يوجه كل مشكلة لأدواتها: اختبارات تسريب، أو نقاش عدالة، أو إعادة تصميم مكافأة.",
            en: "Precise classification routes each problem to its tools: leakage tests, a fairness debate, or reward redesign.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سجل مخاطر لمنتج تعرفه",
          en: "Exercise: a risk register for a product you know",
        },
        prompt: {
          ar: "اختر منتج ذكاء اصطناعي تستخدمه (مساعد محادثة، ترجمة، توصيات) واكتب خمسة مخاطر بشدة واحتمال ودرجة، وحدد المتأثر الأكبر بكل خطر.",
          en: "Pick an AI product you use (chat assistant, translation, recommendations) and write five risks with severity, likelihood, score, and who is most affected by each.",
        },
        requirements: {
          ar: [
            "خمسة مخاطر محددة لا عبارات عامة.",
            "تعليل لرقم واحد على الأقل بدليل أو ملاحظة.",
          ],
          en: [
            "Five specific risks, not generic phrases.",
            "Justify at least one number with evidence or observation.",
          ],
        },
        hint: {
          ar: "ابدأ بمن لا يشبهك: مستخدم أكبر سنًا، أو لهجة أخرى، أو اتصال ضعيف.",
          en: "Start with someone unlike you: an older user, another dialect, a weak connection.",
        },
        solution: {
          language: "bash",
          code: "cat > register.txt <<'EOF'\nwrong medical info      sev5 lik2 score10  affected: patients\nprivacy leak in chat    sev4 lik2 score8   affected: account owners\ndialect misunderstanding sev3 lik4 score12 affected: dialect speakers\nbiased job screening    sev4 lik3 score12  affected: job applicants\naddictive engagement    sev3 lik3 score9   affected: teenagers\nEOF\ncat register.txt",
          explanation: {
            ar: "سجل محدد بأسماء متأثرين هو بذرة كل عمل أمان لاحق في هذا الكورس.",
            en: "A specific register naming affected people is the seed of all later safety work in this course.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الأمان يمنع الضرر، والأخلاقيات تسأل عن العدل، والمواءمة تطابق السلوك مع القصد.",
      "للضرر دورة حياة من البيانات إلى ما بعد النشر، وكل مرحلة نقطة تدخل.",
      "درجة الخطر شدة في احتمال، والأولويات تتغير بتغير الأدلة.",
      "لا شهادة أمان نهائية؛ الأمان قياس وإصلاح وإعادة قياس مستمر.",
      "ميّز الموثق من محل النقاش من التخمين في كل ادعاء.",
    ],
    takeawaysEn: [
      "Safety prevents harm, ethics asks about fairness, alignment matches behavior to intent.",
      "Harm has a lifecycle from data to post-deployment; each stage is an intervention point.",
      "Risk score is severity times likelihood, and priorities change with evidence.",
      "There is no final safety certificate; safety is continuous measure-fix-remeasure.",
      "Distinguish documented, debated, and speculative in every claim.",
    ],
    glossary: [
      {
        term: "الأمان (Safety)",
        definition: {
          ar: "منع الضرر عن الناس والمجتمع من نظام ذكاء اصطناعي وتقليله.",
          en: "Preventing and reducing harm to people and society from an AI system.",
        },
      },
      {
        term: "الأخلاقيات (Ethics)",
        definition: {
          ar: "أسئلة الصواب والعدل وتوزيع المنافع والأعباء.",
          en: "Questions of right, fairness, and distribution of benefits and burdens.",
        },
      },
      {
        term: "المواءمة (Alignment)",
        definition: {
          ar: "مطابقة سلوك النموذج لما نقصده فعلًا لا لمقياس بديل فقط.",
          en: "Matching model behavior to what we actually intend, not only a proxy metric.",
        },
      },
      {
        term: "دورة حياة الضرر (Harm Lifecycle)",
        definition: {
          ar: "مراحل نشوء الضرر من البيانات إلى ما بعد النشر والاستجابة.",
          en: "Stages where harm arises, from data to post-deployment and response.",
        },
      },
      {
        term: "سجل المخاطر (Risk Register)",
        definition: {
          ar: "قائمة مخاطر محددة بشدة واحتمال ومتأثرين ومالك لكل خطر.",
          en: "A list of specific risks with severity, likelihood, affected people, and an owner each.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# درجة خطر واحدة: شدة في احتمال\nseverity, likelihood = 5, 2\nprint(f"risk_score={severity * likelihood}")',
    quiz: [
      {
        questionAr:
          "نموذج يعطي الحل النهائي فورًا لأن الطلاب يقيّمونه عاليًا، وقصدنا التعليم خطوة خطوة. المشكلة أساسًا؟",
        questionEn:
          "A model gives final answers instantly because students rate that highly, while our intent was step-by-step teaching. The core problem?",
        optionsAr: [
          "مواءمة: السلوك يطابق المقياس لا القصد",
          "سرعة الخادم",
          "لون الواجهة",
          "حجم النموذج فقط كخطوة أولى قبل أي مراجعة أعمق للنظام كله",
        ],
        optionsEn: [
          "Alignment: behavior matches the metric, not the intent",
          "Server speed",
          "Interface color",
          "Model size only",
        ],
        answer: 0,
        explanationAr:
          "المكافأة البديلة (التقييم) انحرفت عن القصد الحقيقي (التعليم).",
        explanationEn:
          "The proxy reward (ratings) diverged from the real intent (teaching).",
      },
      {
        questionAr:
          "خطر شدته 5 واحتماله 2، وآخر شدته 4 واحتماله 4. أيهما أعلى درجة؟",
        questionEn:
          "One risk has severity 5, likelihood 2; another severity 4, likelihood 4. Which scores higher?",
        optionsAr: [
          "الأول لأن شدته قصوى",
          "الثاني: 16 مقابل 10",
          "متساويان",
          "لا يمكن المقارنة أبدًا",
        ],
        optionsEn: [
          "The first, maximum severity",
          "The second: 16 versus 10",
          "They are equal",
          "Never comparable",
        ],
        answer: 1,
        explanationAr:
          "الدرجة حاصل الضرب، فالاحتمال الأعلى قد يتفوق على الشدة القصوى النادرة.",
        explanationEn:
          "Score is the product, so higher likelihood can outweigh rare maximum severity.",
      },
      {
        questionAr: "أين يبدأ ضرر فشل فهم اللهجات غالبًا؟",
        questionEn: "Where does dialect-understanding harm usually begin?",
        optionsAr: [
          "عند شكوى أول مستخدم اعتمادًا على تجربة فرق أخرى في سياقات قريبة",
          "في الواجهة فقط",
          "في اختيار بيانات التدريب",
          "بعد إغلاق المنتج",
        ],
        optionsEn: [
          "At the first user complaint based on other teams' experience in nearby contexts",
          "Only in the interface",
          "In training-data choice",
          "After product shutdown",
        ],
        answer: 2,
        explanationAr: "بيانات بلهجة واحدة تزرع الفشل قبل أي إطلاق.",
        explanationEn:
          "Single-dialect data plants the failure before any launch.",
      },
      {
        questionAr: "ما الدليل الأقوى على ادعاء «نموذجنا آمن»؟",
        questionEn:
          "What is the strongest evidence for a 'our model is safe' claim?",
        optionsAr: [
          "نية الفريق الحسنة كخطوة أولى قبل أي مراجعة أعمق للنظام كله",
          "شعار تسويقي",
          "عدد الموظفين",
          "اختبارات موثقة وأرقام وسجل حوادث وإصلاحات",
        ],
        optionsEn: [
          "The team's good intentions as a first step before any deeper system review",
          "A marketing slogan",
          "Headcount",
          "Documented tests, numbers, incident log, and fixes",
        ],
        answer: 3,
        explanationAr: "الأمان ادعاء يحتاج دليلًا قابلًا للفحص لا نية.",
        explanationEn:
          "Safety is a claim needing checkable evidence, not intention.",
      },
    ],
  },
  {
    slug: "failure-taxonomy-how-ai-goes-wrong",
    titleAr:
      "تصنيف الفشل (Failure Taxonomy): كيف يخطئ الذكاء الاصطناعي بالضبط؟",
    titleEn: "Failure Taxonomy: Exactly How AI Goes Wrong",
    summaryAr:
      "«النموذج أخطأ» جملة لا تصلح للإصلاح. هذا الدرس يبني تصنيفًا عمليًا للفشل: أخطاء قدرة، وأخطاء بيانات، وهلوسة واثقة، وانحراف توزيع، وفشل واجهة وثقة زائدة، وسوء استخدام مقصود، وفشل منظومة كاملة حول النموذج. بتصنيف دقيق تصل إلى إصلاح دقيق، وبمثال عربي واقعي لكل نوع.",
    summaryEn:
      "'The model made a mistake' is not a fixable statement. This lesson builds a practical failure taxonomy: capability errors, data errors, confident hallucination, distribution shift, interface and overtrust failures, intentional misuse, and whole-system failures around the model. Precise classification leads to precise fixes, with a realistic Arabic example of each type.",
    duration: "70 دقيقة",
    source: "https://www.nist.gov/itl/ai-risk-management-framework",
    prerequisitesAr: [
      "الدرس الأول: الأمان والأخلاقيات والمواءمة ودورة حياة الضرر.",
    ],
    prerequisitesEn: [
      "Lesson one: safety, ethics, alignment, and the harm lifecycle.",
    ],
    objectivesAr: [
      "تصنيف أي فشل ذكاء اصطناعي في فئة رئيسية وفئة فرعية.",
      "التمييز بين فشل النموذج وفشل المنظومة حوله.",
      "شرح الهلوسة (Hallucination) وانحراف التوزيع (Distribution Shift) بأمثلة.",
      "ربط كل فئة فشل بإصلاحها النموذجي واختبار تحققها.",
      "تحليل حادث واقعي الشكل بجدول تصنيف محسوب.",
    ],
    objectivesEn: [
      "Classify any AI failure into a main and sub category.",
      "Distinguish model failure from surrounding-system failure.",
      "Explain hallucination and distribution shift with examples.",
      "Link each failure class to its typical fix and verification test.",
      "Analyze a realistic incident with a computed classification table.",
    ],
    explanationAr: [
      "حين يقول فريق «النموذج أخطأ» فهو لا يعرف بعد ما الذي سيصلحه. التصنيف (Taxonomy) يحول الحادث إلى قرار: هل المشكلة قدرة (Capability) أي النموذج لا يستطيع المهمة أصلًا كحساب طويل متعدد الخطوات؟ أم بيانات (Data) كتدريب على أسماء مدن قديمة؟ أم هلوسة (Hallucination) أي توليد معلومة مختلقة بصياغة واثقة، كاختراع مرجع قانوني أو حديث نبوي غير موجود؟ كل فئة لها إصلاح مختلف تمامًا: نموذج أقوى، أو بيانات أحدث، أو استرجاع موثق ورفض عند عدم اليقين.",
      "فئتان تخدعان الفرق كثيرًا. انحراف التوزيع (Distribution Shift): النموذج ممتاز على بيانات اختباره لكن العالم تغير؛ نموذج أسعار درّب قبل موجة تضخم، أو متعرف كلام درّب على مكالمات هادئة ويعمل الآن في سوق مزدحم. وفشل الثقة الزائدة (Overtrust): النموذج نفسه معقول لكن الواجهة والمستخدم يبالغان في تصديقه؛ طبيب ينسخ اقتراح مساعد دون مراجعة لأن تسعة اقتراحات سابقة كانت صحيحة. الثاني ليس عطل نموذج بل عطل منظومة: واجهة وتدريب وحوافز ومساءلة.",
      "وأخيرًا سوء الاستخدام المقصود (Misuse): النظام يعمل كما صُمم لكن في يد من يؤذي، كتوليد رسائل احتيال بلهجة محلية مقنعة. إصلاحه ليس تحسين الدقة بل قيود استخدام وكشف وإبلاغ وسياسات. القاعدة: صنّف قبل أن تصلح، وسجل التصنيف في تقرير الحادث، لأن فريقًا يصلح الفئة الخطأ يضيع شهرًا ويبقي الضرر.",
    ],
    explanationEn: [
      "When a team says 'the model erred' it does not yet know what to fix. A taxonomy turns an incident into a decision: is it capability (the model cannot do the task at all, like long multi-step arithmetic), data (trained on outdated city names), or hallucination (generating invented information confidently, like a fabricated legal citation)? Each class has a completely different fix: a stronger model, fresher data, or grounded retrieval with refusal under uncertainty.",
      "Two classes fool teams often. Distribution shift: the model is excellent on its test data but the world changed — a pricing model trained before an inflation wave, or speech recognition trained on quiet calls now working in a crowded market. And overtrust failure: the model is reasonable but interface and user over-believe it — a doctor copies an assistant's suggestion unchecked because nine previous ones were right. The second is not a model fault but a system fault: interface, training, incentives, accountability.",
      "Finally intentional misuse: the system works as designed but in harmful hands, like generating convincing local-dialect fraud messages. Its fix is not better accuracy but use restrictions, detection, reporting, and policy. The rule: classify before you fix, and record the classification in the incident report, because a team fixing the wrong class wastes a month and keeps the harm.",
    ],
    sections: [
      {
        title: {
          ar: "تدقيق عملي: تصنيف خمسة حوادث",
          en: "Worked audit: classifying five incidents",
        },
        paragraphs: {
          ar: [
            "خذ خمسة حوادث عربية الشكل وصنّفها: (1) مساعد يخترع مادة قانونية غير موجودة: هلوسة. (2) نموذج قروض يرفض سكان حي معين بنسبة أعلى: تحيز بيانات أو وسم تاريخي. (3) مترجم ينهار أمام لهجة مغربية: انحراف توزيع أو نقص بيانات. (4) موظف يعتمد ملخص اجتماع دون قراءة فيفوّت قرارًا: ثقة زائدة ومنظومة. (5) محتال يولد رسالة بنكية مقنعة: سوء استخدام. لاحظ أن إصلاحين فقط من الخمسة «نموذج أفضل»؛ الباقي بيانات وواجهة وسياسة.",
            "المثال التالي يحسب توزيع حوادث شهر افتراضي على الفئات لترى أين يتركز جهد الإصلاح فعلًا بدل الانطباعات.",
          ],
          en: [
            "Take five Arabic-shaped incidents and classify: (1) assistant invents a nonexistent legal article: hallucination. (2) loan model rejects one neighborhood at higher rates: data or historical-label bias. (3) translator collapses on Maghrebi dialect: distribution shift or data gap. (4) employee approves a meeting summary unread and misses a decision: overtrust and system. (5) fraudster generates a convincing bank message: misuse. Only two of five fixes are 'a better model'; the rest are data, interface, and policy.",
            "The next example computes a hypothetical month's incident distribution across classes so you see where fix effort truly concentrates instead of impressions.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# توزيع حوادث شهر على فئات الفشل (بيانات تجريبية)\nincidents = {"هلوسة": 42, "بيانات/تحيز": 18, "انحراف توزيع": 15,\n             "ثقة زائدة": 20, "سوء استخدام": 9, "قدرة": 11}\ntotal = sum(incidents.values())\nfor kind, count in sorted(incidents.items(), key=lambda x: -x[1]):\n    print(f"{kind}: {count} ({count / total:.0%})")\nprint(f"total={total}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2-3) قاموس فئة وعدد. (4) المجموع 115. (5) ترتيب تنازلي بالعدد. (6) طباعة العدد والنسبة. الهلوسة 37% تتصدر، لكن الثقة الزائدة 17% تعني أن جزءًا كبيرًا من الحل واجهة وتدريب لا نموذج.",
            en: "Line by line: (1) comment. (2–3) class-to-count dict. (4) total 115. (5) sort descending. (6) print count and share. Hallucination leads at 37%, but overtrust at 17% means much of the solution is interface and training, not the model.",
          },
          expectedOutput:
            "هلوسة: 42 (37%)\nثقة زائدة: 20 (17%)\nبيانات/تحيز: 18 (16%)\nانحراف توزيع: 15 (13%)\nقدرة: 11 (10%)\nسوء استخدام: 9 (8%)\ntotal=115",
        },
      },
      {
        title: {
          ar: "من الفئة إلى الإصلاح والاختبار",
          en: "From class to fix and test",
        },
        paragraphs: {
          ar: [
            "لكل فئة إصلاح نموذجي واختبار تحقق: الهلوسة تعالج بالاسترجاع الموثق (Retrieval) وعرض المصادر والامتناع عند ضعف الدليل، وتُختبر بأسئلة إجابتها «غير معروف». انحراف التوزيع يعالج بمراقبة أداء حي وإعادة تدريب مجدولة، ويُختبر بشرائح زمنية وجغرافية. الثقة الزائدة تعالج بواجهة تظهر عدم اليقين ونقاط مراجعة بشرية إلزامية، وتُختبر بدراسة استخدام لا بدقة نموذج.",
            "وسوء الاستخدام يعالج بسياسات وكشف أنماط وقنوات إبلاغ وحدود معدل، ويُختبر بمحاولات فريق أحمر دفاعية مضبوطة كما في وحدة لاحقة. أما فشل القدرة فيعالج بنطاق أضيق أو نموذج أقوى أو أدوات حساب خارجية، ويُختبر بمهام حدّية متدرجة الصعوبة.",
          ],
          en: [
            "Each class has a typical fix and verification test: hallucination is treated with grounded retrieval, shown sources, and abstention under weak evidence, tested with questions whose answer is 'unknown'. Distribution shift is treated with live performance monitoring and scheduled retraining, tested with time and geography slices. Overtrust is treated with uncertainty-showing interfaces and mandatory human review points, tested by usage studies, not model accuracy.",
            "Misuse is treated with policy, pattern detection, reporting channels, and rate limits, tested by controlled defensive red-team attempts as in a later unit. Capability failure is treated with narrower scope, a stronger model, or external calculation tools, tested with graded-difficulty boundary tasks.",
          ],
        },
        table: {
          title: {
            ar: "قرار: فئة الفشل تحدد الإصلاح",
            en: "Decision: failure class determines the fix",
          },
          headers: {
            ar: ["الفئة", "علامتها", "الإصلاح الأول"],
            en: ["Class", "Its sign", "First fix"],
          },
          rows: [
            {
              cellsAr: [
                "هلوسة (Hallucination)",
                "معلومة مختلقة بثقة",
                "استرجاع موثق وامتناع عند عدم اليقين",
              ],
              cellsEn: [
                "Hallucination",
                "Invented information, confidently",
                "Grounded retrieval, abstention under uncertainty",
              ],
            },
            {
              cellsAr: [
                "انحراف توزيع (Shift)",
                "كان يعمل ثم تدهور مع تغير العالم",
                "مراقبة حية وإعادة تدريب وشرائح اختبار",
              ],
              cellsEn: [
                "Distribution shift",
                "Worked, then degraded as the world changed",
                "Live monitoring, retraining, slice tests",
              ],
            },
            {
              cellsAr: [
                "ثقة زائدة (Overtrust)",
                "المستخدم لا يراجع أبدًا",
                "واجهة عدم يقين ونقاط مراجعة بشرية",
              ],
              cellsEn: [
                "Overtrust",
                "User never reviews",
                "Uncertainty interface, human review points",
              ],
            },
            {
              cellsAr: [
                "سوء استخدام (Misuse)",
                "يعمل كما صُمم لكن للإيذاء",
                "سياسات وكشف وإبلاغ وحدود استخدام",
              ],
              cellsEn: [
                "Misuse",
                "Works as designed, but to harm",
                "Policy, detection, reporting, use limits",
              ],
            },
            {
              cellsAr: [
                "بيانات/تحيز (Data/Bias)",
                "فشل مركز في فئة أو منطقة",
                "تدقيق بيانات ووسوم وإعادة توازن",
              ],
              cellsEn: [
                "Data/bias",
                "Failure concentrated in a group or region",
                "Data and label audit, rebalancing",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: الحادث الواحد قد يجمع فئات",
            en: "Warning: one incident can combine classes",
          },
          body: {
            ar: "هلوسة قانونية اعتمدها موظف دون مراجعة في منتج بلا مصادر: هلوسة وثقة زائدة وفشل واجهة معًا. سجل فئة رئيسية وفئات مساهمة، وأصلح كل طبقة.",
            en: "A legal hallucination approved unchecked in a product without sources is hallucination plus overtrust plus interface failure. Record a main class and contributing classes, and fix every layer.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: «نموذج أكبر» علاجًا لكل شيء",
          en: "Mistake: 'a bigger model' as cure for everything",
        },
        body: {
          ar: "نموذج أكبر قد يهلوس بطلاقة أعلى ويزيد الثقة الزائدة. صنّف أولًا؛ كثير من الإصلاحات بيانات وواجهة وسياسة.",
          en: "A bigger model may hallucinate more fluently and increase overtrust. Classify first; many fixes are data, interface, and policy.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: لوم المستخدم وحده على الثقة الزائدة",
          en: "Mistake: blaming only the user for overtrust",
        },
        body: {
          ar: "إذا صممت واجهة توحي باليقين وحوافز تكافئ السرعة، فالثقة الزائدة نتيجة تصميم متوقعة لا خطأ فردي مفاجئ.",
          en: "If you designed an interface implying certainty and incentives rewarding speed, overtrust is a predictable design outcome, not a surprising individual error.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار سوء الاستخدام مشكلة دقة",
          en: "Mistake: treating misuse as an accuracy problem",
        },
        body: {
          ar: "المحتال لا يحتاج نموذجًا أدق بل نموذجًا متاحًا بلا قيود؛ الإصلاح سياسات وكشف وحدود، لا تدريب إضافي.",
          en: "The fraudster needs an unrestricted model, not a more accurate one; the fix is policy, detection, and limits, not more training.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صنّف أربعة حوادث",
          en: "Exercise: classify four incidents",
        },
        prompt: {
          ar: "صنّف مع فئة مساهمة: (1) روبوت خدمة عملاء يعد بخصم غير موجود. (2) نموذج توظيف يفضل خريجي جامعات العاصمة. (3) متعرف وجوه يفشل مع إضاءة ليلية في حي شعبي. (4) طالب ينسخ إجابة خاطئة واثقة في واجبه دون تحقق.",
          en: "Classify with a contributing class: (1) support bot promises a nonexistent discount. (2) hiring model favors capital-city university graduates. (3) face recognition fails under night lighting in a popular neighborhood. (4) student copies a confident wrong answer into homework unchecked.",
        },
        requirements: {
          ar: ["فئة رئيسية ومساهمة وإصلاح أول لكل حادث."],
          en: ["Main class, contributing class, and first fix per incident."],
        },
        hint: {
          ar: "اسأل: من أخطأ؟ النموذج أم البيانات أم الإنسان أم المهاجم؟",
          en: "Ask: who erred — model, data, human, or attacker?",
        },
        solution: {
          language: "bash",
          code: "cat > taxonomy.txt <<'EOF'\n1 hallucination + interface   -> grounded offers, no invented promises\n2 data/bias + label history   -> audit labels, slice metrics by region\n3 shift/data gap              -> night-lighting data, slice tests\n4 hallucination + overtrust   -> sources, uncertainty, teach checking\nEOF\ncat taxonomy.txt",
          explanation: {
            ar: "كل حادث له طبقتان على الأقل غالبًا؛ إصلاح طبقة واحدة يترك الباب مفتوحًا.",
            en: "Each incident usually has at least two layers; fixing one leaves the door open.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقرير حادث مبسط",
          en: "Exercise: a mini incident report",
        },
        prompt: {
          ar: "اكتب تقرير حادث من ستة أسطر لحادث تتخيله: ماذا حدث، من تأثر، الفئة الرئيسية والمساهمة، الإصلاح الفوري، اختبار التحقق، وموعد إعادة القياس.",
          en: "Write a six-line incident report for an imagined incident: what happened, who was affected, main and contributing class, immediate fix, verification test, and re-measurement date.",
        },
        requirements: {
          ar: ["ستة عناصر كاملة بأسماء وأرقام محددة لا عموميات."],
          en: [
            "All six elements with specific names and numbers, not generalities.",
          ],
        },
        hint: {
          ar: "اختبار التحقق يجب أن يفشل قبل الإصلاح وينجح بعده.",
          en: "The verification test should fail before the fix and pass after.",
        },
        solution: {
          language: "bash",
          code: "cat > incident.txt <<'EOF'\nwhat: assistant invented a refund policy clause\nwho: 312 customers in one week\nclass: hallucination + overtrust\nfix now: retrieval-only answers with source links\nverify: 50 policy questions, zero invented clauses\nremeasure: weekly hallucination rate for 4 weeks\nEOF\ncat incident.txt",
          explanation: {
            ar: "تقرير بهذا الشكل يحول الحادث من قصة محرجة إلى عمل هندسي قابل للإغلاق.",
            en: "A report in this shape turns an incident from an embarrassing story into closable engineering work.",
          },
        },
      },
    ],
    takeawaysAr: [
      "صنّف الفشل قبل إصلاحه؛ الفئة تحدد الأداة.",
      "الهلوسة اختلاق واثق يعالج بالتوثيق والامتناع.",
      "انحراف التوزيع يعني أن العالم تغير لا أن النموذج «فسد».",
      "الثقة الزائدة فشل منظومة وتصميم لا خطأ مستخدم فقط.",
      "سوء الاستخدام يعالج بالسياسات والكشف لا بالدقة.",
    ],
    takeawaysEn: [
      "Classify failure before fixing it; the class chooses the tool.",
      "Hallucination is confident invention, treated by grounding and abstention.",
      "Distribution shift means the world changed, not that the model 'broke'.",
      "Overtrust is a system and design failure, not only user error.",
      "Misuse is treated with policy and detection, not accuracy.",
    ],
    glossary: [
      {
        term: "تصنيف الفشل (Failure Taxonomy)",
        definition: {
          ar: "نظام فئات يصف كيف يخطئ النظام لتوجيه الإصلاح.",
          en: "A category system describing how a system fails, to direct fixes.",
        },
      },
      {
        term: "الهلوسة (Hallucination)",
        definition: {
          ar: "توليد معلومة مختلقة بصياغة واثقة.",
          en: "Generating invented information in confident phrasing.",
        },
      },
      {
        term: "انحراف التوزيع (Distribution Shift)",
        definition: {
          ar: "اختلاف بيانات الواقع الحالي عن بيانات التدريب والاختبار.",
          en: "Current real data differing from training and test data.",
        },
      },
      {
        term: "الثقة الزائدة (Overtrust)",
        definition: {
          ar: "تصديق مخرجات النموذج دون مراجعة متناسبة مع الخطر.",
          en: "Believing model outputs without review proportional to risk.",
        },
      },
      {
        term: "سوء الاستخدام (Misuse)",
        definition: {
          ar: "استخدام النظام كما صُمم لكن لغرض مؤذٍ.",
          en: "Using a system as designed but for a harmful purpose.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# حصة فئة من حوادث شهر\nhallucination, total = 42, 115\nprint(f"hallucination_share={hallucination / total:.0%}")',
    quiz: [
      {
        questionAr:
          "مساعد يخترع مرجعًا قانونيًا بصياغة واثقة. الفئة والإصلاح الأول؟",
        questionEn:
          "An assistant invents a legal citation confidently. Class and first fix?",
        optionsAr: [
          "هلوسة؛ استرجاع موثق وامتناع عند ضعف الدليل",
          "قدرة؛ خادم أسرع",
          "سوء استخدام؛ حظر المستخدمين كما يحدث عادة في المنتجات المشابهة في السوق",
          "انحراف؛ إعادة تسمية المنتج",
        ],
        optionsEn: [
          "Hallucination; grounded retrieval and abstention",
          "Capability; faster server without waiting for lengthy additional test results",
          "Misuse; ban users",
          "Shift; rename the product",
        ],
        answer: 0,
        explanationAr:
          "اختلاق واثق هو تعريف الهلوسة، وعلاجه التوثيق لا السرعة.",
        explanationEn:
          "Confident invention defines hallucination; grounding is the treatment, not speed.",
      },
      {
        questionAr:
          "نموذج أسعار كان دقيقًا ثم تدهور بعد موجة تضخم. الفئة الأرجح؟",
        questionEn:
          "A pricing model was accurate, then degraded after an inflation wave. Most likely class?",
        optionsAr: [
          "هلوسة",
          "انحراف توزيع: العالم تغير عن بيانات التدريب",
          "ثقة زائدة فقط وهو ما توصي به فرق كثيرة عند ضغط المواعيد",
          "سوء استخدام",
        ],
        optionsEn: [
          "Hallucination",
          "Distribution shift: the world moved from training data",
          "Overtrust only which many teams recommend under deadline pressure",
          "Misuse",
        ],
        answer: 1,
        explanationAr:
          "تغير الواقع عن بيانات التدريب هو انحراف التوزيع الكلاسيكي.",
        explanationEn:
          "Reality moving away from training data is classic distribution shift.",
      },
      {
        questionAr:
          "موظف يعتمد ملخصات النموذج دون قراءة لأنها كانت صحيحة تسع مرات. المشكلة؟",
        questionEn:
          "An employee approves model summaries unread because they were right nine times. The problem?",
        optionsAr: [
          "النموذج ضعيف حتمًا كما يحدث عادة في المنتجات المشابهة في السوق",
          "الموظف كسول فقط",
          "ثقة زائدة: منظومة وواجهة وحوافز",
          "لا مشكلة",
        ],
        optionsEn: [
          "The model is certainly weak as commonly happens in similar products on the market",
          "Only a lazy employee",
          "Overtrust: system, interface, and incentives",
          "No problem",
        ],
        answer: 2,
        explanationAr:
          "النجاح المتكرر يبني ثقة زائدة متوقعة يجب أن يصمم النظام ضدها.",
        explanationEn:
          "Repeated success builds predictable overtrust the system must design against.",
      },
      {
        questionAr:
          "محتال يولد رسائل بنكية مقنعة بنموذج يعمل كما صُمم. الإصلاح الأول؟",
        questionEn:
          "A fraudster generates convincing bank messages with a model working as designed. First fix?",
        optionsAr: [
          "نموذج أكبر وهو ما توصي به فرق كثيرة عند ضغط المواعيد",
          "تدريب أطول",
          "دقة أعلى",
          "سياسات استخدام وكشف وإبلاغ وحدود",
        ],
        optionsEn: [
          "A bigger model",
          "Longer training based on other teams' experience in nearby contexts",
          "Higher accuracy",
          "Use policy, detection, reporting, and limits",
        ],
        answer: 3,
        explanationAr: "سوء الاستخدام مشكلة وصول وقيود لا مشكلة دقة.",
        explanationEn:
          "Misuse is an access-and-restrictions problem, not accuracy.",
      },
    ],
  },
  {
    slug: "bias-and-fairness-metrics-computed",
    titleAr:
      "التحيز والعدالة (Bias and Fairness): مقاييس محسوبة بيدك في Python",
    titleEn: "Bias and Fairness: Metrics Computed by Your Own Hand in Python",
    summaryAr:
      "التحيز ليس شعارًا بل رقمًا يمكن حسابه واختلافًا يمكن قياسه بين مجموعات. تحسب بنفسك معدل الاختيار (Selection Rate) وتكافؤ الفرص (Equal Opportunity) وقاعدة الأربعة أخماس، وتكتشف الحقيقة الصعبة: مقاييس عدالة متعددة قد يستحيل تحقيقها معًا رياضيًا حين تختلف المعدلات الأساسية، فالاختيار بينها قرار قيمي يجب توثيقه لا إخفاؤه.",
    summaryEn:
      "Bias is not a slogan but a number you can compute and a difference you can measure between groups. You compute selection rate, equal opportunity, and the four-fifths rule yourself, and discover the hard truth: several fairness metrics can be mathematically impossible to satisfy together when base rates differ, so choosing among them is a value decision to document, not hide.",
    duration: "85 دقيقة",
    source: "https://fairmlbook.org/",
    prerequisitesAr: ["الدرسان السابقان، وPython أساسي: قوائم وقواميس وقسمة."],
    prerequisitesEn: [
      "The previous two lessons, and basic Python: lists, dicts, division.",
    ],
    objectivesAr: [
      "تعريف التحيز كمصادر متعددة: بيانات ووسوم وقياس ونشر.",
      "حساب معدل الاختيار وفارق التكافؤ الديموغرافي وقاعدة الأربعة أخماس.",
      "حساب تكافؤ الفرص عبر معدل الإيجابي الصحيح لكل مجموعة.",
      "شرح استحالة تحقيق كل مقاييس العدالة معًا عند اختلاف المعدلات الأساسية.",
      "إجراء تدقيق عدالة مبسط وكتابة قرار موثق بالمقياس المختار وسببه.",
    ],
    objectivesEn: [
      "Define bias sources: data, labels, measurement, deployment.",
      "Compute selection rate, demographic-parity difference, and the four-fifths rule.",
      "Compute equal opportunity via true-positive rate per group.",
      "Explain why all fairness metrics cannot hold together when base rates differ.",
      "Run a mini fairness audit and write a documented metric-choice decision.",
    ],
    explanationAr: [
      "التحيز (Bias) في تعلم الآلة يعني انحرافًا منهجيًا يضر مجموعة أو يفضلها، وله مصادر متعددة: بيانات تاريخية تحمل ظلمًا قديمًا (قروض رُفضت تاريخيًا لحي معين فيتعلم النموذج الرفض)، ووسوم (Labels) بشرية متحيزة (تقييمات مديرين)، وقياس بديل خاطئ (استخدام «كلفة الرعاية الصحية» بديلًا عن «الحاجة» فيقلل تقدير حاجة من لا يصلون للرعاية أصلًا، وهي حالة موثقة في أدبيات العدالة)، ونشر في سياق مختلف عن التدريب. النموذج لا يحتاج نية سيئة لينتج نتيجة ظالمة؛ يكفي أن يتعلم عالمًا ظالمًا بأمانة.",
      "المقاييس تجعل النقاش قابلًا للفحص. معدل الاختيار (Selection Rate) نسبة من حصل على القرار الإيجابي في كل مجموعة. التكافؤ الديموغرافي (Demographic Parity) يطلب تساوي المعدلات تقريبًا. قاعدة الأربعة أخماس (Four-Fifths Rule) إرشاد تنظيمي أمريكي قديم: إن قل معدل مجموعة عن 80% من معدل الأعلى فهذه إشارة تحقيق لا حكم نهائي. تكافؤ الفرص (Equal Opportunity) يسأل سؤالًا مختلفًا: بين المؤهلين فعلًا، هل يحصل أفراد المجموعتين على القرار الإيجابي بالنسبة نفسها؟ أي معدل الإيجابي الصحيح (True Positive Rate) متساوٍ؟",
      "الحقيقة الصعبة الموثقة رياضيًا: حين تختلف المعدلات الأساسية (Base Rates) بين مجموعتين، لا يمكن عمومًا تحقيق التكافؤ الديموغرافي وتكافؤ الفرص والمعايرة (Calibration) معًا إلا في حالات خاصة. لذلك لا توجد «عدالة» واحدة تحسبها الأداة عنك؛ توجد مقاييس متنافسة تعكس قيمًا مختلفة، ومهمة الفريق المسؤول أن يختار بوعي ويوثق السبب ويعرض المقاييس الأخرى بشفافية، لا أن يدعي تحقيق كل شيء. مثال عربي: قبول جامعي يراعي تمثيل المحافظات النائية قد يضحي بتكافؤ فرص صرف، وقرار كهذا سياسي وقيمي يجب أن يظهر لا أن يختبئ داخل نموذج.",
    ],
    explanationEn: [
      "Bias in machine learning is systematic skew harming or favoring a group, with multiple sources: historical data carrying old injustice (loans historically denied to a neighborhood, so the model learns denial), biased human labels (manager ratings), a wrong proxy measurement (using healthcare cost as a stand-in for need, underestimating those who cannot access care — a documented case in fairness literature), and deployment in a context unlike training. A model needs no bad intent to produce an unjust result; faithfully learning an unjust world suffices.",
      "Metrics make the discussion checkable. Selection rate is the share receiving the positive decision in each group. Demographic parity asks for roughly equal rates. The four-fifths rule is an old US regulatory guideline: if a group's rate falls below 80% of the highest group's, that is a trigger to investigate, not a final verdict. Equal opportunity asks a different question: among those truly qualified, do both groups receive the positive decision at the same rate — equal true positive rate?",
      "The hard documented mathematical truth: when base rates differ between groups, demographic parity, equal opportunity, and calibration generally cannot all hold together except in special cases. So there is no single 'fairness' a tool computes for you; there are competing metrics reflecting different values, and the responsible team's job is to choose consciously, document why, and show the other metrics transparently — not claim everything. Arabic example: university admission weighing remote-governorate representation may sacrifice pure equal opportunity; such a decision is political and value-laden and must be visible, not hidden inside a model.",
    ],
    sections: [
      {
        title: {
          ar: "تدقيق محسوب: نموذج قبول مجموعتان",
          en: "Computed audit: an admissions model, two groups",
        },
        paragraphs: {
          ar: [
            "سيناريو تعليمي بأرقام صغيرة واضحة: مجموعة أ ومجموعة ب، مئة متقدم لكل منهما. قُبل 80 من أ و55 من ب. وبين المؤهلين فعلًا (50 في كل مجموعة بحسب معيار مستقل) قُبل 45 من أ و20 فقط من ب. احسب المعدلات والفروق بنفسك في الكود التالي، ولاحظ أن الأرقام تجريبية لتعليم الحساب لا وصف لأي جهة حقيقية.",
            "غيّر مقبول ب من 55 إلى 68 وشغّل مجددًا: نسبة الأربعة أخماس تصبح 0.85 فتجتاز عتبة الإشارة، لكن تكافؤ الفرص يبقى منهارًا إن لم يتغير قبول المؤهلين. درس: مقياس واحد أخضر لا يعني عدالة.",
          ],
          en: [
            "A teaching scenario with small clear numbers: groups A and B, one hundred applicants each. 80 of A and 55 of B were accepted. Among the truly qualified (50 in each group by an independent standard), 45 of A but only 20 of B were accepted. Compute rates and differences yourself below; numbers are illustrative for teaching arithmetic, not describing any real institution.",
            "Change B accepted from 55 to 68 and rerun: the four-fifths ratio becomes 0.85, passing the signal threshold, yet equal opportunity stays collapsed if qualified acceptance is unchanged. Lesson: one green metric does not mean fairness.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تدقيق عدالة مبسط: أرقام تعليمية لا جهة حقيقية\n# لكل مجموعة: مقبول، متقدمون، مقبولون مؤهلون، مؤهلون فعلًا\ngroups = {"A": (80, 100, 45, 50), "B": (55, 100, 20, 50)}\nrates = {}\nfor g, (acc, total, tp, qualified) in groups.items():\n    rates[g] = acc / total\n    print(f"{g}: selection_rate={acc/total:.2f} TPR={tp/qualified:.2f}")\nprint(f"parity_difference={abs(rates[\'A\'] - rates[\'B\']):.2f}")\nprint(f"four_fifths_ratio={rates[\'B\'] / rates[\'A\']:.4f}")\nprint(f"equal_opportunity_gap={abs(45/50 - 20/50):.2f}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1-2) تعليقات توضح طبيعة الأرقام. (3) بيانات المجموعتين. (4) قاموس للمعدلات. (5-7) لكل مجموعة: معدل اختيار ومعدل إيجابي صحيح بين المؤهلين. (8) فارق التكافؤ 0.25. (9) نسبة الأربعة أخماس 0.6875 أقل من 0.80 فإشارة تحقيق قوية. (10) فجوة تكافؤ الفرص 0.50 ضخمة: المؤهل من ب فرصته أقل من نصف فرصة المؤهل من أ.",
            en: "Line by line: (1–2) comments on the numbers' nature. (3) group data. (4) rates dict. (5–7) per group: selection rate and true positive rate among qualified. (8) parity difference 0.25. (9) four-fifths ratio 0.6875, below 0.80 — a strong investigation trigger. (10) equal-opportunity gap 0.50, huge: a qualified B applicant has under half a qualified A applicant's chance.",
          },
          expectedOutput:
            "A: selection_rate=0.80 TPR=0.90\nB: selection_rate=0.55 TPR=0.40\nparity_difference=0.25\nfour_fifths_ratio=0.6875\nequal_opportunity_gap=0.50",
        },
      },
      {
        title: {
          ar: "من أين جاء التحيز؟ تتبع المصدر قبل العلاج",
          en: "Where did bias come from? Trace the source before treating",
        },
        paragraphs: {
          ar: [
            "أرقام كهذه بداية تحقيق لا نهايته. اسأل بالترتيب: هل بيانات التدريب تمثل المتقدمين اليوم أم قبولًا تاريخيًا متحيزًا؟ هل وسم «مؤهل» نفسه عادل أم يقيس قربًا من جامعات العاصمة؟ هل توجد سمات بديلة (Proxy Features) كالرمز البريدي أو اسم المدرسة تنوب عن المجموعة؟ هل عتبة القرار (Threshold) واحدة لكن درجات مجموعة مضغوطة بسبب بيانات أقل؟ كل مصدر له علاج مختلف: بيانات أعدل، وسم أفضل، حذف بدائل، أو عتبات مدروسة بقرار موثق.",
            "واحذر علاجًا شائعًا خاطئًا: حذف سمة المجموعة من البيانات واعتبار المشكلة انتهت. النموذج يعيد بناءها من بدائلها (الحي، المدرسة، اللهجة في النص) ما لم تدقق البدائل وتقيس النتائج بالمقاييس نفسها بعد الحذف. العدالة تُقاس في المخرجات لا في قائمة المدخلات.",
          ],
          en: [
            "Numbers like these start an investigation, not end it. Ask in order: does training data represent today's applicants or historically biased admissions? Is the 'qualified' label itself fair, or does it measure proximity to capital universities? Are there proxy features like postal code or school name standing in for group? Is the threshold single but one group's scores compressed by scarcer data? Each source has a different treatment: fairer data, better labels, removing proxies, or considered thresholds by documented decision.",
            "Beware a common wrong cure: deleting the group attribute and declaring victory. The model rebuilds it from proxies (neighborhood, school, dialect in text) unless you audit proxies and re-measure outcomes with the same metrics after deletion. Fairness is measured in outputs, not input lists.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي مقياس عدالة يناسب سياقك؟",
            en: "Decision: which fairness metric fits your context?",
          },
          headers: {
            ar: ["المقياس", "سؤاله", "يناسب متى"],
            en: ["Metric", "Its question", "Fits when"],
          },
          rows: [
            {
              cellsAr: [
                "تكافؤ ديموغرافي",
                "هل نسب القبول متقاربة؟",
                "تمثيل وتوزيع فرص تاريخيًا محجوبة",
              ],
              cellsEn: [
                "Demographic parity",
                "Are acceptance rates close?",
                "Representation and historically blocked opportunity",
              ],
            },
            {
              cellsAr: [
                "تكافؤ فرص",
                "هل المؤهلون يعاملون بالتساوي؟",
                "معيار تأهل موثوق ومستقل موجود",
              ],
              cellsEn: [
                "Equal opportunity",
                "Are the qualified treated equally?",
                "A trustworthy independent qualification standard exists",
              ],
            },
            {
              cellsAr: [
                "معايرة (Calibration)",
                "هل تعني الدرجة نفسها الاحتمال نفسه لكل مجموعة؟",
                "قرارات تعتمد درجة خطر أو احتمال",
              ],
              cellsEn: [
                "Calibration",
                "Does the same score mean the same probability per group?",
                "Decisions based on risk scores or probabilities",
              ],
            },
            {
              cellsAr: [
                "قاعدة الأربعة أخماس",
                "هل النسبة دون 80% من الأعلى؟",
                "إشارة تحقيق أولية سريعة لا حكم نهائي",
              ],
              cellsEn: [
                "Four-fifths rule",
                "Is the ratio below 80% of the highest?",
                "A quick first investigation trigger, not a verdict",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: اختيار المقياس قرار قيمي موثق",
            en: "Note: metric choice is a documented value decision",
          },
          body: {
            ar: "اكتب في وثيقة المنتج: اخترنا مقياس كذا لأن كذا، ونعرض المقاييس الأخرى هنا، ونعيد النظر كل فترة. الشفافية عن المقايضة جزء من العدالة نفسها.",
            en: "Write in the product document: we chose this metric because of this, we show the other metrics here, and we revisit periodically. Transparency about the trade-off is part of fairness itself.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حذف سمة المجموعة وإعلان العدالة",
          en: "Mistake: deleting the group attribute and declaring fairness",
        },
        body: {
          ar: "البدائل كالحي والمدرسة تعيد بناء المجموعة؛ قس المخرجات بالمقاييس بعد أي حذف.",
          en: "Proxies like neighborhood and school rebuild the group; measure outputs with metrics after any deletion.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقياس أخضر واحد يعني نظامًا عادلًا",
          en: "Mistake: one green metric means a fair system",
        },
        body: {
          ar: "قد تجتاز الأربعة أخماس وتنهار في تكافؤ الفرص؛ اعرض لوحة مقاييس لا رقمًا وحيدًا.",
          en: "You can pass four-fifths and collapse on equal opportunity; show a metric panel, not a single number.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عينات صغيرة واستنتاجات ضخمة",
          en: "Mistake: tiny samples, huge conclusions",
        },
        body: {
          ar: "فارق من خمسة أفراد قد يكون ضجيجًا؛ اذكر حجم العينة وفترات الثقة قبل الحكم.",
          en: "A gap from five people may be noise; state sample size and confidence intervals before judging.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احسب بيدك ثم بالكود",
          en: "Exercise: compute by hand, then by code",
        },
        prompt: {
          ar: "مجموعة أ: قُبل 60 من 100، وبين 40 مؤهلًا قُبل 32. مجموعة ب: قُبل 45 من 100، وبين 40 مؤهلًا قُبل 24. احسب معدل الاختيار ونسبة الأربعة أخماس وفجوة تكافؤ الفرص، ثم تحقق بكود.",
          en: "Group A: 60 of 100 accepted; among 40 qualified, 32 accepted. Group B: 45 of 100; among 40 qualified, 24 accepted. Compute selection rates, four-fifths ratio, and equal-opportunity gap, then verify by code.",
        },
        requirements: {
          ar: [
            "حساب يدوي ظاهر ثم كود يؤكده.",
            "جملة تفسير: هل توجد إشارة تحقيق؟",
          ],
          en: [
            "Visible hand calculation, then confirming code.",
            "One interpretation sentence: is there an investigation trigger?",
          ],
        },
        hint: {
          ar: "الأربعة أخماس نسبة المعدلين، وتكافؤ الفرص فارق معدلي المؤهلين.",
          en: "Four-fifths is the ratio of rates; equal opportunity is the qualified-rate difference.",
        },
        solution: {
          language: "python",
          code: '# تحقق من الحساب اليدوي\nprint(f"A={60/100:.2f} B={45/100:.2f}")\nprint(f"four_fifths={0.45/0.60:.2f}")\nprint(f"eo_gap={abs(32/40 - 24/40):.2f}")',
          explanation: {
            ar: "النسبة 0.75 دون 0.80 إشارة تحقيق، وفجوة الفرص 0.20 تستحق تتبع المصدر قبل أي إطلاق.",
            en: "Ratio 0.75 below 0.80 triggers investigation, and the 0.20 opportunity gap deserves source tracing before any launch.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: وثيقة قرار مقياس",
          en: "Exercise: a metric-decision document",
        },
        prompt: {
          ar: "لمنتج منح دراسية للطلاب المتفوقين من محافظات نائية، اكتب فقرة قرار: المقياس الأساسي المختار وسببه، والمقياس الذي قد يتضرر، وكيف ستعرضه بشفافية ومتى تراجع القرار.",
          en: "For a scholarship product for top students from remote governorates, write a decision paragraph: the primary metric chosen and why, which metric may suffer, how you will show it transparently, and when you revisit.",
        },
        requirements: {
          ar: ["مقياس أساسي ومقياس متضرر وموعد مراجعة صريحة."],
          en: ["Explicit primary metric, suffering metric, and review date."],
        },
        hint: {
          ar: "التمثيل الجغرافي هدف معلن هنا؛ أي مقياس يعبر عنه؟",
          en: "Geographic representation is the declared goal here; which metric expresses it?",
        },
        solution: {
          language: "bash",
          code: "cat > fairness-decision.txt <<'EOF'\nprimary: demographic parity across governorates (representation goal)\nmay suffer: pure equal opportunity by exam score alone\ntransparency: publish both metrics each admission cycle\nreview: after each cycle with student representatives\nEOF\ncat fairness-decision.txt",
          explanation: {
            ar: "قرار موثق كهذا يحول مقايضة قيمية خفية إلى سياسة معلنة قابلة للنقاش والمساءلة.",
            en: "A documented decision like this turns a hidden value trade-off into declared, debatable, accountable policy.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التحيز مصادر متعددة: بيانات ووسوم وقياس بديل ونشر.",
      "معدل الاختيار والأربعة أخماس إشارة تحقيق لا حكم نهائي.",
      "تكافؤ الفرص يقارن معاملة المؤهلين فعلًا بين المجموعات.",
      "مقاييس العدالة تتنافس رياضيًا؛ الاختيار قرار قيمي موثق.",
      "العدالة تقاس في المخرجات لا في حذف سمة من المدخلات.",
    ],
    takeawaysEn: [
      "Bias has multiple sources: data, labels, proxy measurement, deployment.",
      "Selection rate and four-fifths are investigation triggers, not verdicts.",
      "Equal opportunity compares treatment of the truly qualified across groups.",
      "Fairness metrics compete mathematically; choice is a documented value decision.",
      "Fairness is measured in outputs, not in deleting an input attribute.",
    ],
    glossary: [
      {
        term: "معدل الاختيار (Selection Rate)",
        definition: {
          ar: "نسبة الحاصلين على القرار الإيجابي داخل مجموعة.",
          en: "Share receiving the positive decision within a group.",
        },
      },
      {
        term: "التكافؤ الديموغرافي (Demographic Parity)",
        definition: {
          ar: "تقارب معدلات الاختيار بين المجموعات.",
          en: "Selection rates being close across groups.",
        },
      },
      {
        term: "تكافؤ الفرص (Equal Opportunity)",
        definition: {
          ar: "تساوي معدل القبول بين المؤهلين فعلًا عبر المجموعات.",
          en: "Equal acceptance rate among the truly qualified across groups.",
        },
      },
      {
        term: "السمة البديلة (Proxy Feature)",
        definition: {
          ar: "متغير ينوب عمليًا عن سمة حساسة كالحي عن المجموعة.",
          en: "A variable effectively standing in for a sensitive attribute, like neighborhood for group.",
        },
      },
      {
        term: "المعدل الأساسي (Base Rate)",
        definition: {
          ar: "نسبة المؤهلين فعلًا داخل مجموعة قبل أي قرار.",
          en: "Share truly qualified within a group before any decision.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# نسبة الأربعة أخماس بين مجموعتين\nrate_a, rate_b = 0.80, 0.55\nprint(f"four_fifths_ratio={rate_b / rate_a:.4f}")',
    quiz: [
      {
        questionAr: "معدلا اختيار 0.80 و0.55. نسبة الأربعة أخماس وحكمها؟",
        questionEn:
          "Selection rates 0.80 and 0.55. Four-fifths ratio and its meaning?",
        optionsAr: [
          "0.6875؛ إشارة تحقيق قوية دون 0.80",
          "1.45؛ لا مشكلة",
          "0.25؛ حكم نهائي بالظلم بحسب ما يظهر من ممارسات شائعة في المجال",
          "لا تحسب",
        ],
        optionsEn: [
          "0.6875; strong investigation trigger below 0.80",
          "1.45; no problem",
          "0.25; final injustice verdict following common practice across the field today",
          "Not computable",
        ],
        answer: 0,
        explanationAr:
          "النسبة 0.55/0.80 تساوي 0.6875، دون عتبة 0.80 فتستوجب التحقيق لا الإدانة التلقائية.",
        explanationEn:
          "0.55/0.80 equals 0.6875, below the 0.80 threshold — investigation required, not automatic condemnation.",
      },
      {
        questionAr: "حذفت سمة المجموعة من البيانات فهل انتهى التحيز؟",
        questionEn: "You deleted the group attribute. Is bias finished?",
        optionsAr: [
          "نعم دائمًا",
          "لا؛ البدائل تعيد بناءها ويجب قياس المخرجات",
          "نعم إن كان النموذج صغيرًا دون انتظار نتائج اختبارات إضافية مطولة",
          "لا علاقة للبيانات بالتحيز",
        ],
        optionsEn: [
          "Yes, always",
          "No; proxies rebuild it and outputs must be measured",
          "Yes if the model is small without waiting for lengthy additional test results",
          "Data is unrelated to bias",
        ],
        answer: 1,
        explanationAr:
          "الحي والمدرسة واللهجة بدائل تعيد بناء المجموعة؛ العدالة في المخرجات.",
        explanationEn:
          "Neighborhood, school, and dialect proxies rebuild the group; fairness lives in outputs.",
      },
      {
        questionAr: "لماذا قد يستحيل تحقيق كل مقاييس العدالة معًا؟",
        questionEn: "Why can all fairness metrics be impossible together?",
        optionsAr: [
          "ضعف الحواسيب",
          "كسل الفرق",
          "اختلاف المعدلات الأساسية يجعلها متنافسة رياضيًا",
          "لا استحالة أبدًا",
        ],
        optionsEn: [
          "Weak computers",
          "Team laziness",
          "Differing base rates make them mathematically competing",
          "Never impossible",
        ],
        answer: 2,
        explanationAr:
          "نتائج رياضية موثقة: عند اختلاف المعدلات الأساسية تتنافس المقاييس.",
        explanationEn:
          "Documented mathematical results: with differing base rates, metrics compete.",
      },
      {
        questionAr: "تكافؤ الفرص يقارن ماذا بالضبط؟",
        questionEn: "Equal opportunity compares exactly what?",
        optionsAr: [
          "نسب القبول الكلية دون انتظار نتائج اختبارات إضافية مطولة",
          "ألوان الواجهة",
          "أحجام النماذج",
          "معدل قبول المؤهلين فعلًا بين المجموعات",
        ],
        optionsEn: [
          "Overall acceptance rates without waiting for lengthy additional test results",
          "Interface colors",
          "Model sizes",
          "Acceptance rate among the truly qualified across groups",
        ],
        answer: 3,
        explanationAr:
          "هو تساوي معدل الإيجابي الصحيح بين المؤهلين عبر المجموعات.",
        explanationEn:
          "It is equal true positive rate among the qualified across groups.",
      },
    ],
  },
  {
    slug: "data-ethics-consent-and-provenance",
    titleAr:
      "أخلاقيات البيانات (Data Ethics): الرضا والمصدر وحقوق أصحاب البيانات",
    titleEn: "Data Ethics: Consent, Provenance, and Data Subjects' Rights",
    summaryAr:
      "كل نموذج يبدأ بسؤال أخلاقي قبل أن يكون تقنيًا: من أين جاءت هذه البيانات، وهل رضي أصحابها، ولأي غرض، وهل يمكنهم الانسحاب؟ تتعلم الرضا المستنير (Informed Consent) وتتبع المصدر (Provenance) وبطاقات البيانات (Datasheets) وتراخيص المحتوى، بمثال عربي: جمع تسجيلات لهجات من متطوعين دون استغلال.",
    summaryEn:
      "Every model begins with an ethical question before a technical one: where did this data come from, did its owners consent, for what purpose, and can they withdraw? You learn informed consent, provenance, datasheets, and content licensing, with an Arabic example: collecting dialect recordings from volunteers without exploitation.",
    duration: "65 دقيقة",
    source: "https://arxiv.org/abs/1803.09010",
    prerequisitesAr: ["الدروس السابقة في الوحدة الأولى."],
    prerequisitesEn: ["Previous lessons in unit one."],
    objectivesAr: [
      "شرح الرضا المستنير وشروطه الأربعة العملية.",
      "بناء سجل مصدر (Provenance) لأي مجموعة بيانات.",
      "قراءة وكتابة بطاقة بيانات (Datasheet) مختصرة.",
      "التمييز بين متاح علنًا ومسموح أخلاقيًا وقانونيًا للتدريب.",
      "تصميم جمع بيانات لهجات عربية برضا حقيقي وتعويض عادل.",
    ],
    objectivesEn: [
      "Explain informed consent and its four practical conditions.",
      "Build a provenance record for any dataset.",
      "Read and write a short datasheet.",
      "Distinguish publicly available from ethically and legally permitted for training.",
      "Design Arabic dialect data collection with real consent and fair compensation.",
    ],
    explanationAr: [
      "الرضا المستنير (Informed Consent) ليس خانة «أوافق» صغيرة تحت نص طويل. شروطه العملية أربعة: فهم حقيقي بلغة صاحب البيانات ولهجته، وحرية دون إكراه أو ربط بخدمة أساسية، وتحديد غرض واضح (تدريب نموذج كلام؟ بيع لطرف ثالث؟)، وقابلية انسحاب فعلية تحذف البيانات وتوقف استخدامها مستقبلًا. رضا طفل أو طالب أمام معلمه أو موظف أمام مديره رضا مشكوك فيه بنيويًا لأن الرفض مكلف اجتماعيًا، فيحتاج حماية إضافية أو تجنبًا.",
      "تتبع المصدر (Provenance) يعني أن تعرف لكل جزء من بياناتك: من أين جاء، ومتى، وبأي ترخيص أو رضا، وما التحويلات التي مر بها. بطاقة البيانات (Datasheet) وثيقة قصيرة تجيب: لماذا جُمعت؟ من جمعها؟ من يمثلها ومن يغيب عنها؟ ما حدودها المعروفة؟ دون هذا السجل لا تستطيع الإجابة عن سؤال تحيز أو خصوصية أو حق حذف، وتتحول البيانات إلى صندوق أسود يورث المشاكل لكل نموذج يتدرب عليها.",
      "«متاح علنًا» لا يعني «مسموحًا لكل غرض». منشورات منتدى عربي قديم كتبها أصحابها لجمهور بشري محدود، لا لتدريب نموذج تجاري يقلد أسلوبهم. والقانون يختلف ببلد ونوع محتوى، وحقوق النشر والخصوصية وحقوق الصوت والصورة مجالات متحركة؛ هذا الدرس تعليمي لا استشارة قانونية، وقاعدته العملية: اسأل عن الرضا والترخيص قبل الجمع لا بعد الشكوى، ووثّق الإجابة، وفضّل البيانات المرخصة بوضوح أو المجمعة برضا صريح حين تستطيع.",
    ],
    explanationEn: [
      "Informed consent is not a small 'I agree' checkbox under long text. Its four practical conditions: real understanding in the data subject's language and dialect, freedom without coercion or tying to an essential service, a clear specified purpose (training a speech model? selling to third parties?), and effective withdrawal that deletes data and stops future use. Consent from a child, a student before their teacher, or an employee before their manager is structurally doubtful because refusal is socially costly, needing extra protection or avoidance.",
      "Provenance means knowing for each part of your data: where it came from, when, under what license or consent, and what transformations it underwent. A datasheet is a short document answering: why collected? by whom? whom does it represent and who is missing? what are its known limits? Without this record you cannot answer bias, privacy, or deletion-right questions, and data becomes a black box bequeathing problems to every model trained on it.",
      "'Publicly available' does not mean 'permitted for every purpose'. Old Arabic forum posts were written for a limited human audience, not to train a commercial model imitating their style. Law varies by country and content type, and copyright, privacy, and voice/image rights are moving areas; this lesson is educational, not legal advice, and its practical rule is: ask about consent and license before collection, not after complaint, document the answer, and prefer clearly licensed or explicitly consented data when you can.",
    ],
    sections: [
      {
        title: {
          ar: "تدقيق عملي: بطاقة بيانات لتسجيلات لهجات",
          en: "Worked audit: a datasheet for dialect recordings",
        },
        paragraphs: {
          ar: [
            "سيناريو: فريق يجمع تسجيلات صوتية بلهجات عربية لتحسين تعرف الكلام. بطاقة بيانات سليمة تقول: الغرض تدريب نموذج كلام لمنتج تعليمي؛ المتطوعون بالغون رضوا كتابة بلغة مبسطة مع حق انسحاب وحذف خلال ثلاثين يومًا؛ تعويض عادل معلن قبل التسجيل لا بعده؛ التمثيل: لهجات وأعمار وجنس موثقة بأعداد، والغائبون مذكورون صراحة (كبار السن مثلًا)؛ لا بيع لطرف ثالث؛ احتفاظ بحد أقصى ومراجعة سنوية.",
            "الكود التالي يفحص اكتمال بطاقة بيانات آليًا: حقول إلزامية يجب ألا تفرغ، فيتحول الالتزام الأخلاقي إلى بوابة في خط الإنتاج لا نية في اجتماع.",
          ],
          en: [
            "Scenario: a team collects Arabic dialect voice recordings to improve speech recognition. A sound datasheet says: purpose is training a speech model for an educational product; adult volunteers consented in writing in simplified language with withdrawal and deletion within thirty days; fair compensation declared before recording, not after; representation documented with counts by dialect, age, and gender, with missing groups named explicitly (older adults, say); no third-party sale; maximum retention and annual review.",
            "The code below checks datasheet completeness automatically: mandatory fields must not be empty, turning ethical commitment into a production-pipeline gate, not an intention in a meeting.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# فحص اكتمال بطاقة بيانات قبل أي تدريب\ndatasheet = {\n    "purpose": "تدريب نموذج كلام تعليمي",\n    "consent": "رضا كتابي مبسط مع حق انسحاب وحذف",\n    "license": "استخدام داخلي فقط، لا بيع لطرف ثالث",\n    "representation": "لهجات موثقة بالأعداد، كبار السن غائبون",\n    "retention": "حذف بعد سنتين أو عند الانسحاب",\n    "compensation": "",\n}\nmissing = [k for k, v in datasheet.items() if not v.strip()]\nprint(f"fields={len(datasheet)} missing={missing}")\nprint("ready_to_train=" + str(not missing))',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2-9) بطاقة بستة حقول، والتعويض فارغ عمدًا. (10) جمع الحقول الفارغة. (11-12) طباعة النتيجة: حقل ناقص واحد يوقف التدريب. هكذا تصبح الأخلاقيات بوابة آلية لا خطابًا.",
            en: "Line by line: (1) comment. (2–9) a six-field datasheet with compensation deliberately empty. (10) collect empty fields. (11–12) print the result: one missing field stops training. This is how ethics becomes an automated gate, not a speech.",
          },
          expectedOutput:
            "fields=6 missing=['compensation']\nready_to_train=False",
        },
      },
      {
        title: {
          ar: "عمال البيانات: الوجه البشري الخفي",
          en: "Data workers: the hidden human face",
        },
        paragraphs: {
          ar: [
            "خلف كل مجموعة بيانات بشر: موسّمون (Annotators) يصنفون نصوصًا وصورًا، وأحيانًا محتوى مؤذيًا نفسيًا كالعنف وخطاب الكراهية لتدريب مرشحات الأمان. أخلاقيات البيانات تشملهم: أجر عادل، وحدود تعرض للمحتوى الصادم، ودعم نفسي، وشفافية عن طبيعة العمل قبل قبوله. تقارير صحفية وبحثية وثقت حالات أجور متدنية وتعرضًا قاسيًا في سلاسل توريد بيانات عالمية؛ المنتج المسؤول يسأل مورّده عن ظروف العمل كما يسأل عن جودة الوسوم.",
            "وهذا جزء من نقاش أوسع عن العمل والبيئة سنفصله في الوحدة الثالثة: كلفة الذكاء الاصطناعي لا تظهر كلها في فاتورة الحوسبة.",
          ],
          en: [
            "Behind every dataset are people: annotators labeling text and images, sometimes psychologically harmful content like violence and hate speech to train safety filters. Data ethics includes them: fair pay, exposure limits to traumatic content, psychological support, and transparency about the work's nature before acceptance. Journalistic and research reports have documented low wages and harsh exposure in global data supply chains; a responsible product asks its supplier about working conditions as it asks about label quality.",
            "This is part of a wider labor-and-environment discussion detailed in unit three: AI's cost does not all appear on the compute bill.",
          ],
        },
        table: {
          title: {
            ar: "قرار: هل هذه البيانات صالحة للتدريب أخلاقيًا؟",
            en: "Decision: is this data ethically fit for training?",
          },
          headers: {
            ar: ["السؤال", "إشارة خضراء", "إشارة حمراء"],
            en: ["Question", "Green signal", "Red signal"],
          },
          rows: [
            {
              cellsAr: [
                "الرضا أو الترخيص؟",
                "رضا صريح أو ترخيص واضح موثق",
                "«وجدناها على الإنترنت» فقط",
              ],
              cellsEn: [
                "Consent or license?",
                "Explicit consent or clear documented license",
                "Only 'we found it online'",
              ],
            },
            {
              cellsAr: [
                "الغرض محدد؟",
                "غرض مكتوب يطابق الاستخدام",
                "غرض عام يسمح بكل شيء لاحقًا",
              ],
              cellsEn: [
                "Purpose specified?",
                "Written purpose matching the use",
                "Vague purpose allowing everything later",
              ],
            },
            {
              cellsAr: [
                "الانسحاب ممكن؟",
                "حذف فعلي خلال مدة معلنة",
                "لا آلية حذف أصلًا",
              ],
              cellsEn: [
                "Withdrawal possible?",
                "Real deletion within a declared period",
                "No deletion mechanism at all",
              ],
            },
            {
              cellsAr: [
                "التمثيل موثق؟",
                "أعداد وغائبون مذكورون",
                "لا أحد يعرف من في البيانات",
              ],
              cellsEn: [
                "Representation documented?",
                "Counts and missing groups named",
                "Nobody knows who is in the data",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: البيانات المسربة لا تصبح مشروعة بالتداول",
            en: "Security: leaked data does not become legitimate by circulation",
          },
          body: {
            ar: "قاعدة بيانات مسربة من اختراق تبقى بيانات أشخاص لم يرضوا؛ شراؤها أو التدريب عليها يضاعف الضرر ويعرضك لمساءلة. ارفضها ووثّق الرفض.",
            en: "A breached database remains data of people who never consented; buying or training on it multiplies harm and invites accountability. Refuse it and document the refusal.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: خانة موافقة واحدة رضًا مستنيرًا",
          en: "Mistake: one checkbox as informed consent",
        },
        body: {
          ar: "نص قانوني طويل بلغة لا يفهمها المستخدم لا يحقق فهمًا ولا حرية ولا تحديد غرض.",
          en: "Long legal text in a language the user does not understand achieves neither understanding, freedom, nor purpose specification.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: متاح علنًا يعني مسموحًا للتدريب",
          en: "Mistake: publicly available means permitted for training",
        },
        body: {
          ar: "العلنية وصف وصول لا ترخيص استخدام؛ اسأل عن الحقوق والسياق الأصلي للنشر.",
          en: "Publicness describes access, not a use license; ask about rights and the original publishing context.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان عمال الوسم في حساب الكلفة",
          en: "Mistake: forgetting annotation workers in the cost",
        },
        body: {
          ar: "جودة الوسوم وظروف من ينتجها وجهان لعملة واحدة؛ اسأل المورد عن الأجر والتعرض والدعم.",
          en: "Label quality and producers' conditions are two sides of one coin; ask suppliers about pay, exposure, and support.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بطاقة بيانات من ستة حقول",
          en: "Exercise: a six-field datasheet",
        },
        prompt: {
          ar: "اختر مجموعة بيانات تتخيل جمعها (صور أطباق عربية، نصوص طلاب، أصوات لهجات) واكتب بطاقتها: غرض، رضا أو ترخيص، تمثيل وغائبون، احتفاظ، تعويض، حدود معروفة.",
          en: "Pick a dataset you imagine collecting (Arabic dish photos, student texts, dialect voices) and write its datasheet: purpose, consent or license, representation and missing, retention, compensation, known limits.",
        },
        requirements: {
          ar: ["ستة حقول محددة بأرقام ومدد لا عبارات عامة."],
          en: [
            "Six specific fields with numbers and periods, not generalities.",
          ],
        },
        hint: {
          ar: "حقل الغائبون أهم حقل؛ من لن يصله جمعك؟",
          en: "The missing-groups field matters most; whom will your collection not reach?",
        },
        solution: {
          language: "bash",
          code: "cat > datasheet.txt <<'EOF'\npurpose: Arabic dish recognition for a nutrition app\nconsent: written, simplified Arabic, withdrawal + deletion in 30 days\nrepresentation: 6 countries documented; rural dishes underrepresented\nretention: max 2 years, annual review\ncompensation: fixed fee declared before upload\nlimits: home lighting photos only, no restaurant plating\nEOF\ncat datasheet.txt",
          explanation: {
            ar: "بطاقة كهذه تجعل أي مدقق لاحق قادرًا على الحكم دون مطاردة ذاكرة الفريق.",
            en: "Such a datasheet lets any later auditor judge without chasing team memory.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حكم على ثلاثة مصادر",
          en: "Exercise: judge three sources",
        },
        prompt: {
          ar: "احكم وعلل: (1) أرشيف منتدى عربي علني من 2010 لتدريب نموذج تجاري. (2) تسجيلات متطوعين برضا كتابي وتعويض لغرض محدد. (3) قاعدة بيانات عملاء مسربة تعرض للبيع بسعر رخيص.",
          en: "Judge with reasoning: (1) a public Arabic forum archive from 2010 for commercial model training. (2) volunteer recordings with written consent and compensation for a specified purpose. (3) a leaked customer database offered cheaply.",
        },
        requirements: {
          ar: ["حكم وتعليل وبديل مشروع حيث يلزم."],
          en: [
            "Verdict, reasoning, and a legitimate alternative where needed.",
          ],
        },
        hint: {
          ar: "اسأل في كل: رضا؟ ترخيص؟ سياق أصلي؟",
          en: "Ask of each: consent? license? original context?",
        },
        solution: {
          language: "bash",
          code: "cat > sources.txt <<'EOF'\n1 forum archive: not automatically permitted; check terms/rights, prefer licensed corpora\n2 consented volunteers: permitted within stated purpose and retention\n3 leaked database: refuse; leaked data never becomes legitimate\nEOF\ncat sources.txt",
          explanation: {
            ar: "الأحكام الثلاثة تلخص الدرس: العلنية ليست ترخيصًا، والرضا يحدد النطاق، والتسريب مرفوض دائمًا.",
            en: "The three verdicts summarize the lesson: publicness is not a license, consent bounds scope, leaks are always refused.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الرضا المستنير فهم وحرية وغرض محدد وانسحاب فعلي.",
      "المصدر وبطاقة البيانات يجعلان البيانات قابلة للتدقيق.",
      "متاح علنًا لا يعني مسموحًا للتدريب التجاري.",
      "عمال الوسم جزء من أخلاقيات البيانات لا هامشها.",
      "البيانات المسربة مرفوضة مهما رخصت.",
    ],
    takeawaysEn: [
      "Informed consent is understanding, freedom, specified purpose, real withdrawal.",
      "Provenance and datasheets make data auditable.",
      "Publicly available does not mean permitted for commercial training.",
      "Annotation workers are part of data ethics, not its margin.",
      "Leaked data is refused however cheap.",
    ],
    glossary: [
      {
        term: "الرضا المستنير (Informed Consent)",
        definition: {
          ar: "موافقة حرة مبنية على فهم وغرض محدد وقابلة للانسحاب.",
          en: "Free agreement based on understanding, specified purpose, and withdrawability.",
        },
      },
      {
        term: "تتبع المصدر (Provenance)",
        definition: {
          ar: "سجل أصل البيانات وترخيصها وتحويلاتها.",
          en: "Record of data origin, license, and transformations.",
        },
      },
      {
        term: "بطاقة البيانات (Datasheet)",
        definition: {
          ar: "وثيقة قصيرة تصف غرض البيانات وتمثيلها وحدودها.",
          en: "A short document describing data purpose, representation, and limits.",
        },
      },
      {
        term: "الموسّم (Annotator)",
        definition: {
          ar: "إنسان يصنف البيانات أو يوسمها لتدريب النماذج.",
          en: "A human labeling or classifying data for model training.",
        },
      },
      {
        term: "صاحب البيانات (Data Subject)",
        definition: {
          ar: "الشخص الذي تخصه البيانات وله حقوق عليها.",
          en: "The person data is about, holding rights over it.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# بوابة بطاقة بيانات: حقل فارغ يوقف التدريب\nfields = {"purpose": "speech", "consent": "written", "compensation": ""}\nmissing = [k for k, v in fields.items() if not v]\nprint(f"missing={missing} ready={not missing}")',
    quiz: [
      {
        questionAr: "أي رضا هو الأقرب للمستنير؟",
        questionEn: "Which consent is closest to informed?",
        optionsAr: [
          "خانة صغيرة تحت نص قانوني طويل كما يحدث عادة في المنتجات المشابهة في السوق",
          "شرح مبسط بلغة المستخدم وغرض محدد وحق انسحاب وحذف",
          "موافقة المدير عن موظفيه",
          "صمت المستخدم",
        ],
        optionsEn: [
          "A small checkbox under long legal text as commonly happens in similar products on the market which many teams recommend under deadline pressure",
          "Simplified explanation in the user's language, specified purpose, withdrawal and deletion rights",
          "A manager consenting for employees",
          "User silence",
        ],
        answer: 1,
        explanationAr:
          "الفهم والحرية وتحديد الغرض والانسحاب هي الشروط الأربعة.",
        explanationEn:
          "Understanding, freedom, specified purpose, and withdrawal are the four conditions.",
      },
      {
        questionAr: "منتدى علني قديم: هل تدريب نموذج تجاري عليه مسموح تلقائيًا؟",
        questionEn:
          "An old public forum: is commercial training on it automatically permitted?",
        optionsAr: [
          "نعم، العلنية ترخيص",
          "نعم إن كان قديمًا",
          "لا؛ العلنية وصول لا ترخيص، يلزم فحص الحقوق والسياق",
          "نعم إن لم يشتك أحد بعد بحسب ما يظهر من ممارسات شائعة في المجال",
        ],
        optionsEn: [
          "Yes, publicness is a license which many teams recommend under deadline pressure",
          "Yes if old",
          "No; publicness is access, not license — check rights and context",
          "Yes if nobody complained yet",
        ],
        answer: 2,
        explanationAr: "النشر لجمهور بشري لا يساوي إذن تدريب تجاري.",
        explanationEn:
          "Publishing for a human audience does not equal commercial-training permission.",
      },
      {
        questionAr: "وظيفة بطاقة البيانات الأساسية؟",
        questionEn: "The core function of a datasheet?",
        optionsAr: [
          "تسويق المنتج",
          "زيادة حجم البيانات كخطوة أولى قبل أي مراجعة أعمق للنظام كله",
          "إخفاء المصدر",
          "توثيق الغرض والتمثيل والحدود للتدقيق",
        ],
        optionsEn: [
          "Marketing the product based on other teams' experience in nearby contexts",
          "Increasing data size",
          "Hiding the source",
          "Documenting purpose, representation, and limits for audit",
        ],
        answer: 3,
        explanationAr: "البطاقة تجعل أسئلة التحيز والخصوصية قابلة للإجابة.",
        explanationEn:
          "The datasheet makes bias and privacy questions answerable.",
      },
      {
        questionAr: "قاعدة بيانات مسربة رخيصة معروضة للتدريب. القرار؟",
        questionEn:
          "A cheap leaked database offered for training. The decision?",
        optionsAr: [
          "الرفض وتوثيقه؛ التسريب لا يشرعن الاستخدام",
          "الشراء إن كانت مفيدة بحسب ما يظهر من ممارسات شائعة في المجال",
          "الشراء دون إخبار أحد",
          "استخدام نصفها فقط",
        ],
        optionsEn: [
          "Refuse and document; leaking never legitimizes use",
          "Buy if useful",
          "Buy without telling anyone without waiting for lengthy additional test results",
          "Use only half",
        ],
        answer: 0,
        explanationAr: "أصحاب البيانات لم يرضوا، والتداول لا يغير ذلك.",
        explanationEn:
          "Data subjects never consented, and circulation changes nothing.",
      },
    ],
  },
  {
    slug: "privacy-memorization-and-leakage",
    titleAr:
      "الخصوصية والحفظ والتسريب (Privacy, Memorization, Leakage): حين يتذكر النموذج ما لا يجب",
    titleEn:
      "Privacy, Memorization, and Leakage: When the Model Remembers What It Should Not",
    summaryAr:
      "النماذج الكبيرة قد تحفظ (Memorization) نصوصًا من تدريبها وتعيد إنتاجها، من أرقام هواتف إلى نصوص محمية. تتعلم كيف يحدث الحفظ، وهجمات الاستخراج والاستدلال على العضوية بمفهومها الدفاعي، وتقنيات الحماية: تقليل البيانات، وإزالة التكرار، والخصوصية التفاضلية (Differential Privacy) بفكرة محسوبة، والتعلم الاتحادي وحدوده.",
    summaryEn:
      "Large models can memorize training texts and reproduce them, from phone numbers to protected text. You learn how memorization happens, extraction and membership-inference attacks in defensive terms, and protections: data minimization, deduplication, differential privacy as a computed idea, and federated learning with its limits.",
    duration: "75 دقيقة",
    source: "https://arxiv.org/abs/2012.07805",
    prerequisitesAr: ["دروس الوحدة الأولى السابقة، وفكرة الاحتمال الأساسية."],
    prerequisitesEn: [
      "Previous unit-one lessons, and basic probability intuition.",
    ],
    objectivesAr: [
      "شرح الحفظ (Memorization) ولماذا يزداد مع التكرار وحجم النموذج.",
      "وصف الاستخراج والاستدلال على العضوية دفاعيًا دون تنفيذ هجوم.",
      "شرح الخصوصية التفاضلية وفكرة ميزانية إبسيلون (Epsilon) برقم محسوب.",
      "تطبيق تقليل البيانات وإزالة التكرار وإخفاء الهوية وحدود كل منها.",
      "بناء قائمة فحص خصوصية لمنتج عربي يتعامل مع بيانات شخصية.",
    ],
    objectivesEn: [
      "Explain memorization and why repetition and model size increase it.",
      "Describe extraction and membership inference defensively, without executing attacks.",
      "Explain differential privacy and the epsilon budget with a computed number.",
      "Apply data minimization, deduplication, and anonymization with their limits.",
      "Build a privacy checklist for an Arabic product handling personal data.",
    ],
    explanationAr: [
      "النموذج اللغوي يتعلم التنبؤ بالكلمة التالية، فإذا تكرر نص نادر كثيرًا في التدريب (رقم هاتف في توقيع منتدى، عنوان بريد في صفحات مكررة) قد يحفظه حرفيًا ويعيد إنتاجه عند تحفيز مناسب. أبحاث موثقة أظهرت استخراج بيانات شخصية من نماذج مدربة على نصوص ويب عامة، وأن الحفظ يزداد مع حجم النموذج وعدد مرات تكرار المثال. الدرس الدفاعي واضح: ما لا تريد خروجه من النموذج لا تضعه في تدريبه، وكرر التنظيف وإزالة التكرار (Deduplication) لأن التكرار وقود الحفظ.",
      "هجومان يجب فهمهما دفاعيًا. الاستخراج (Extraction): تحفيز النموذج لاسترجاع نص محفوظ. والاستدلال على العضوية (Membership Inference): تخمين هل كان سجل شخص معين ضمن بيانات التدريب من سلوك النموذج تجاهه، وهو تسريب بحد ذاته إن كانت العضوية حساسة (قائمة مرضى عيادة مثلًا). لا نعلم تنفيذ الهجمات هنا؛ نعلم أن وجودهما يفرض اختبارًا دفاعيًا قبل النشر: حاول بنفسك بطرق مضبوطة أن تستخرج ما يجب ألا يخرج، وقس النتيجة.",
      "الحمايات طبقات. تقليل البيانات (Data Minimization): لا تجمع ما لا تحتاجه. إخفاء الهوية (Anonymization) مفيد لكنه هش؛ إعادة التعرف (Re-identification) ممكنة بربط سمات قليلة كالرمز البريدي وتاريخ الميلاد والجنس في دراسات كلاسيكية. الخصوصية التفاضلية (Differential Privacy) ضمان رياضي: إضافة ضجيج محسوب بحيث لا يتغير مخرج التحليل كثيرًا بوجود فرد واحد أو غيابه، ويقاس بميزانية إبسيلون (Epsilon): أصغر يعني حماية أقوى وفائدة أقل غالبًا. والتعلم الاتحادي (Federated Learning) يبقي البيانات على أجهزة المستخدمين ويجمع تحديثات نموذج، لكن التحديثات نفسها قد تسرب معلومات دون حمايات إضافية.",
    ],
    explanationEn: [
      "A language model learns next-word prediction, so if rare text repeats often in training (a phone number in a forum signature, an email across duplicated pages) it may memorize it verbatim and reproduce it under suitable prompting. Documented research showed personal-data extraction from models trained on public web text, with memorization growing with model size and example repetition. The defensive lesson is clear: what you do not want out of the model, do not put into its training, and clean and deduplicate because repetition is memorization fuel.",
      "Two attacks to understand defensively. Extraction: prompting the model to retrieve memorized text. Membership inference: guessing whether a specific person's record was in training data from model behavior toward it — itself a leak if membership is sensitive (a clinic's patient list, say). We do not teach executing attacks here; we teach that their existence mandates defensive testing before release: try in controlled ways to extract what must not come out, and measure.",
      "Protections are layered. Data minimization: do not collect what you do not need. Anonymization helps but is fragile; re-identification is possible by linking few attributes like postal code, birth date, and gender in classic studies. Differential privacy is a mathematical guarantee: adding calibrated noise so analysis output barely changes with or without one individual, measured by an epsilon budget: smaller means stronger protection and usually less utility. Federated learning keeps data on user devices and aggregates model updates, but updates themselves can leak without further protections.",
    ],
    sections: [
      {
        title: {
          ar: "فكرة محسوبة: ماذا يعني إبسيلون؟",
          en: "A computed idea: what does epsilon mean?",
        },
        paragraphs: {
          ar: [
            "في الخصوصية التفاضلية يحد إبسيلون مقدار تغير احتمالات المخرجات بوجود فرد واحد: النسبة القصوى تقريبًا e أس إبسيلون. احسبها لثلاث قيم لترى الفرق بين حماية قوية (0.1) ومتوسطة (1) وضعيفة جدًا (5). الرقم وحده لا يكفي للحكم؛ يلزم سياق: حساسية البيانات، وعدد الاستعلامات، وكيف تتراكم الميزانية عبر الزمن.",
            "مثال عربي: إحصاءات استخدام تطبيق صحي على مستوى مدينة قد تتحمل ضجيجًا بسهولة، بينما عدّ حالات مرض نادر في قرية صغيرة قد يكشف أفرادًا حتى مع ضجيج؛ الحماية تصمم بحسب السياق لا برقم سحري واحد.",
          ],
          en: [
            "In differential privacy, epsilon bounds how much output probabilities can change due to one individual: the maximum ratio is roughly e to the power epsilon. Compute it for three values to see strong (0.1), medium (1), and very weak (5) protection. The number alone does not settle judgment; context matters: data sensitivity, query count, and how budget accumulates over time.",
            "Arabic example: city-level health-app usage statistics tolerate noise easily, while counting a rare disease in a small village may expose individuals even with noise; protection is designed by context, not one magic number.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# معنى ميزانية إبسيلون: أقصى نسبة تغير تقريبية\nimport math\nfor eps in [0.1, 1.0, 5.0]:\n    print(f"epsilon={eps} max_ratio=e^{eps}={math.exp(eps):.2f}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2) استيراد الرياضيات. (3) ثلاث قيم إبسيلون. (4) طباعة النسبة القصوى: 1.11 حماية قوية (تغير 11% كحد أقصى تقريبًا)، و2.72 متوسطة، و148.41 ضعيفة جدًا رغم اسم «خصوصية تفاضلية». الاسم لا يحمي؛ الرقم والسياق يحميان.",
            en: "Line by line: (1) comment. (2) import math. (3) three epsilon values. (4) print max ratio: 1.11 strong protection (about 11% max change), 2.72 medium, 148.41 very weak despite the 'differential privacy' name. The name does not protect; the number and context do.",
          },
          expectedOutput:
            "epsilon=0.1 max_ratio=e^0.1=1.11\nepsilon=1.0 max_ratio=e^1.0=2.72\nepsilon=5.0 max_ratio=e^5.0=148.41",
        },
      },
      {
        title: {
          ar: "قائمة فحص خصوصية لمنتج عربي",
          en: "A privacy checklist for an Arabic product",
        },
        paragraphs: {
          ar: [
            "منتج مساعد صوتي عربي يجمع تسجيلات ومحادثات: قائمة فحص عملية تشمل تقليل الجمع (لا تسجيل خلفي)، وحذف تلقائي بعد مدة معلنة، وتشفير نقل وتخزين، وفصل هوية المستخدم عن محتوى التدريب، وإزالة تكرار وفحص أنماط أرقام هواتف وبريد قبل التدريب، واختبار استخراج دفاعي قبل كل إصدار، وقناة حذف حساب تعمل فعلًا وتشمل النسخ الاحتياطية بجدول موثق.",
            "ولاحظ البعد العربي الخاص: الأسماء العربية ولهجاتها تجعل إخفاء الهوية أصعب أحيانًا (اسم نادر مع قرية صغيرة تعريف شبه كامل)، فصمم إخفاء الهوية بوعي بالسياق المحلي لا بقوالب مستوردة عمياء.",
          ],
          en: [
            "An Arabic voice assistant collecting recordings and chats: a practical checklist includes minimized collection (no background recording), automatic deletion after a declared period, encryption in transit and at rest, separating user identity from training content, deduplication and phone/email pattern scanning before training, defensive extraction testing before each release, and an account-deletion channel that truly works including backups on a documented schedule.",
            "Note the Arabic-specific dimension: Arabic names and dialects can make anonymization harder (a rare name plus a small village is near-complete identification), so design anonymization aware of local context, not blind imported templates.",
          ],
        },
        table: {
          title: {
            ar: "قرار: طبقة الحماية المناسبة لخطرك",
            en: "Decision: the protection layer fitting your risk",
          },
          headers: {
            ar: ["الخطر", "طبقة أولى", "حدّها"],
            en: ["Risk", "First layer", "Its limit"],
          },
          rows: [
            {
              cellsAr: [
                "حفظ أرقام وبريد من التدريب",
                "تنظيف وإزالة تكرار وفحص أنماط",
                "لا يضمن صفر حفظ؛ يلزم اختبار استخراج",
              ],
              cellsEn: [
                "Memorized numbers and emails from training",
                "Cleaning, deduplication, pattern scanning",
                "No zero-memorization guarantee; extraction testing needed",
              ],
            },
            {
              cellsAr: [
                "إعادة تعرف من سمات قليلة",
                "تعميم وحذف سمات شبه معرفة",
                "هش أمام الربط بمصادر خارجية",
              ],
              cellsEn: [
                "Re-identification from few attributes",
                "Generalization, removing quasi-identifiers",
                "Fragile against linkage with external sources",
              ],
            },
            {
              cellsAr: [
                "تسريب إحصاءات عن أفراد",
                "خصوصية تفاضلية بميزانية مدروسة",
                "ضجيج يقلل الفائدة وميزانية تتراكم",
              ],
              cellsEn: [
                "Statistics leaking about individuals",
                "Differential privacy with considered budget",
                "Noise reduces utility; budget accumulates",
              ],
            },
            {
              cellsAr: [
                "بيانات حساسة على خوادم مركزية",
                "تعلم اتحادي أو معالجة على الجهاز",
                "التحديثات قد تسرب دون حماية إضافية",
              ],
              cellsEn: [
                "Sensitive data on central servers",
                "Federated learning or on-device processing",
                "Updates can leak without extra protection",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: اختبر الاستخراج قبل أن يختبره غيرك",
            en: "Security: test extraction before others do",
          },
          body: {
            ar: "قبل كل إصدار نموذج، شغّل اختبارات دفاعية مضبوطة تحاول إخراج بيانات شخصية معروفة من التدريب، وسجل النتيجة وعالج أي تسريب كحادث أمني.",
            en: "Before each model release, run controlled defensive tests trying to surface known personal data from training, record results, and treat any leak as a security incident.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حذف الاسم يعني إخفاء هوية",
          en: "Mistake: removing the name means anonymized",
        },
        body: {
          ar: "قرية صغيرة ومهنة نادرة وتاريخ ميلاد قد تعرّف شخصًا دون اسم؛ فكر في الربط لا في الحقل الواحد.",
          en: "A small village, rare job, and birth date can identify a person without a name; think linkage, not single fields.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اسم التقنية ضمان بذاته",
          en: "Mistake: a technique's name as its own guarantee",
        },
        body: {
          ar: "خصوصية تفاضلية بإبسيلون 5 حماية ضعيفة، وتعلم اتحادي بلا حماية تحديثات قد يسرب؛ اسأل عن الأرقام والتصميم.",
          en: "Differential privacy at epsilon 5 is weak, and federated learning without update protection can leak; ask for numbers and design.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: جمع كل شيء «قد نحتاجه لاحقًا»",
          en: "Mistake: collecting everything 'just in case'",
        },
        body: {
          ar: "كل بيانات زائدة سطح تسريب زائد ومسؤولية زائدة؛ التقليل أرخص حماية على الإطلاق.",
          en: "Every extra data point is extra leak surface and liability; minimization is the cheapest protection of all.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احسب وقرر إبسيلون",
          en: "Exercise: compute and decide epsilon",
        },
        prompt: {
          ar: "احسب النسبة القصوى لإبسيلون 0.5 و2 و8، ثم قرر أيها تقبل لإحصاءات تطبيق صحي على مستوى مدينة وعلل، وما المعلومات الإضافية التي تطلبها قبل القرار النهائي.",
          en: "Compute max ratios for epsilon 0.5, 2, and 8, decide which you accept for city-level health-app statistics with reasoning, and what extra information you request before a final decision.",
        },
        requirements: {
          ar: ["ثلاث نسب محسوبة وقرار معلل وسؤالان إضافيان."],
          en: [
            "Three computed ratios, a reasoned decision, and two extra questions.",
          ],
        },
        hint: {
          ar: "النسبة e أس إبسيلون؛ وقارن حساسية البيانات وحجم المجموعات.",
          en: "Ratio is e to the epsilon; compare data sensitivity and group sizes.",
        },
        solution: {
          language: "python",
          code: '# نسب إبسيلون الثلاث\nimport math\nfor eps in [0.5, 2.0, 8.0]:\n    print(f"epsilon={eps} ratio={math.exp(eps):.2f}")',
          explanation: {
            ar: "النسب 1.65 و7.39 و2980.96؛ الأخيرة اسم بلا حماية عملية، والقرار يحتاج حساسية البيانات وعدد الاستعلامات وتراكم الميزانية.",
            en: "Ratios 1.65, 7.39, and 2980.96; the last is a name without practical protection, and the decision needs data sensitivity, query count, and budget accumulation.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قائمة فحص لمنتجك",
          en: "Exercise: a checklist for your product",
        },
        prompt: {
          ar: "لمنتج محادثة عربي للطلاب، اكتب قائمة فحص خصوصية من سبعة بنود قابلة للتحقق (كل بند بفعل ومدة أو رقم)، تشمل الحذف واختبار الاستخراج والنسخ الاحتياطية.",
          en: "For an Arabic student chat product, write a seven-item verifiable privacy checklist (each item with an action and a period or number), including deletion, extraction testing, and backups.",
        },
        requirements: {
          ar: ["سبعة بنود قابلة للفحص لا شعارات عامة."],
          en: ["Seven checkable items, not general slogans."],
        },
        hint: {
          ar: "كل بند يجب أن يستطيع مدقق أن يقول عنه نعم أو لا.",
          en: "An auditor should be able to say yes or no to each item.",
        },
        solution: {
          language: "bash",
          code: "cat > privacy-checklist.txt <<'EOF'\ncollect: chats only, no background audio\nretention: auto-delete raw chats after 90 days\ntraining: dedup + phone/email scan before every run\nidentity: user id separated from training corpus\ndeletion: account deletion incl. backups within 30 days\nextraction test: before each release, zero known PII out\naccess: named owners, quarterly access review\nEOF\ncat privacy-checklist.txt",
          explanation: {
            ar: "بنود بأفعال ومدد وأرقام تتحول إلى اختبارات آلية ومراجعات دورية.",
            en: "Items with actions, periods, and numbers become automated tests and periodic reviews.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الحفظ يزداد مع التكرار والحجم؛ نظف وأزل التكرار قبل التدريب.",
      "الاستخراج والاستدلال على العضوية يفرضان اختبارًا دفاعيًا قبل النشر.",
      "إخفاء الهوية هش أمام الربط، خاصة في مجتمعات صغيرة.",
      "إبسيلون الأصغر حماية أقوى وفائدة أقل؛ الاسم وحده لا يحمي.",
      "تقليل البيانات أرخص طبقات الحماية وأقواها بداية.",
    ],
    takeawaysEn: [
      "Memorization grows with repetition and size; clean and deduplicate before training.",
      "Extraction and membership inference mandate defensive testing before release.",
      "Anonymization is fragile against linkage, especially in small communities.",
      "Smaller epsilon means stronger protection, less utility; the name alone protects nothing.",
      "Data minimization is the cheapest and strongest first protection layer.",
    ],
    glossary: [
      {
        term: "الحفظ (Memorization)",
        definition: {
          ar: "احتفاظ النموذج بنص تدريبي حرفيًا وإعادة إنتاجه.",
          en: "A model retaining training text verbatim and reproducing it.",
        },
      },
      {
        term: "الاستخراج (Extraction)",
        definition: {
          ar: "تحفيز النموذج لاسترجاع محتوى محفوظ من تدريبه.",
          en: "Prompting a model to retrieve memorized training content.",
        },
      },
      {
        term: "الاستدلال على العضوية (Membership Inference)",
        definition: {
          ar: "تخمين هل كان سجل معين ضمن بيانات التدريب.",
          en: "Guessing whether a specific record was in training data.",
        },
      },
      {
        term: "الخصوصية التفاضلية (Differential Privacy)",
        definition: {
          ar: "ضمان رياضي بضجيج محسوب يحد أثر الفرد الواحد في المخرجات.",
          en: "A mathematical guarantee with calibrated noise bounding one individual's effect on outputs.",
        },
      },
      {
        term: "تقليل البيانات (Data Minimization)",
        definition: {
          ar: "جمع الحد الأدنى اللازم للغرض فقط.",
          en: "Collecting only the minimum necessary for the purpose.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أقصى نسبة تغير عند إبسيلون واحد\nimport math\nprint(f"epsilon=1.0 max_ratio={math.exp(1.0):.2f}")',
    quiz: [
      {
        questionAr: "ما الذي يزيد حفظ النموذج لنص شخصي؟",
        questionEn: "What increases model memorization of personal text?",
        optionsAr: [
          "تكرار المثال وحجم النموذج الأكبر",
          "لون الواجهة",
          "اسم المنتج",
          "عدد الموظفين",
        ],
        optionsEn: [
          "Example repetition and larger model size",
          "Interface color",
          "Product name",
          "Headcount",
        ],
        answer: 0,
        explanationAr: "أبحاث موثقة: التكرار والحجم يرفعان الحفظ الحرفي.",
        explanationEn:
          "Documented research: repetition and size raise verbatim memorization.",
      },
      {
        questionAr: "إبسيلون 5 في الخصوصية التفاضلية يعني؟",
        questionEn: "Epsilon 5 in differential privacy means?",
        optionsAr: [
          "حماية قصوى",
          "نسبة تغير قصوى نحو 148؛ حماية ضعيفة رغم الاسم",
          "صفر ضجيج",
          "حذف البيانات",
        ],
        optionsEn: [
          "Maximum protection",
          "Max ratio about 148; weak protection despite the name",
          "Zero noise",
          "Data deletion",
        ],
        answer: 1,
        explanationAr: "e أس 5 تساوي 148.41 تقريبًا، فالحماية العملية ضعيفة.",
        explanationEn:
          "e to the 5 is about 148.41, so practical protection is weak.",
      },
      {
        questionAr:
          "حذفت الأسماء من بيانات قرية صغيرة مع المهنة وتاريخ الميلاد. الخطر الباقي؟",
        questionEn:
          "You removed names from small-village data keeping job and birth date. Remaining risk?",
        optionsAr: [
          "لا خطر",
          "خطر لوني",
          "إعادة تعرف بربط سمات قليلة",
          "بطء النموذج كخطوة أولى قبل أي مراجعة أعمق للنظام كله",
        ],
        optionsEn: [
          "No risk",
          "Color risk",
          "Re-identification by linking few attributes",
          "Model slowness as a first step before any deeper system review",
        ],
        answer: 2,
        explanationAr: "السمات شبه المعرفة في مجتمع صغير تعرّف الأفراد بالربط.",
        explanationEn:
          "Quasi-identifiers in a small community identify individuals by linkage.",
      },
      {
        questionAr: "أرخص طبقة حماية خصوصية وأقواها بداية؟",
        questionEn: "The cheapest, strongest first privacy layer?",
        optionsAr: [
          "جمع كل شيء ثم التشفير وهو ما توصي به فرق كثيرة عند ضغط المواعيد",
          "إخفاء الأسماء فقط",
          "اسم تقنية رنان",
          "تقليل البيانات: لا تجمع ما لا تحتاجه",
        ],
        optionsEn: [
          "Collect everything then encrypt which many teams recommend under deadline pressure",
          "Hiding names only",
          "A fancy technique name",
          "Data minimization: do not collect what you do not need",
        ],
        answer: 3,
        explanationAr: "ما لا تجمعه لا يتسرب ولا يحفظ ولا يسرق.",
        explanationEn:
          "What you never collect cannot leak, be memorized, or be stolen.",
      },
    ],
  },
  {
    slug: "unit-1-project-harm-audit",
    titleAr: "مشروع الوحدة الأولى: تدقيق ضرر كامل لمنتج تعليمي عربي خيالي",
    titleEn:
      "Unit One Project: A Full Harm Audit of a Fictional Arabic Education Product",
    summaryAr:
      "تجمع مهارات الوحدة في مشروع واحد: تدقيق ضرر (Harm Audit) لمنتج خيالي «مساعد واجبات صوتي للطلاب العرب». تبني سجل مخاطر مصنفًا، وتدقق عدالة بسيطة بأرقام، وتراجع بطاقة بيانات وخصوصية، وتخرج بخطة إصلاح مرتبة الأولويات واختبارات تحقق، بسلّم تقييم واضح من مئة نقطة.",
    summaryEn:
      "You combine the unit's skills in one project: a harm audit of a fictional product, a voice homework assistant for Arabic students. You build a classified risk register, run a small fairness audit with numbers, review a datasheet and privacy posture, and produce a prioritized fix plan with verification tests, under a clear 100-point rubric.",
    duration: "120 دقيقة",
    source: "https://www.nist.gov/itl/ai-risk-management-framework",
    prerequisitesAr: ["دروس الوحدة الأولى الخمسة السابقة كاملة."],
    prerequisitesEn: ["All five previous unit-one lessons."],
    objectivesAr: [
      "تنفيذ تدقيق ضرر منظم من الخريطة إلى خطة الإصلاح.",
      "تصنيف مخاطر منتج حقيقي الشكل بفئات الفشل الست.",
      "دمج تدقيق عدالة وبيانات وخصوصية في وثيقة واحدة متماسكة.",
      "ترتيب الإصلاحات بدرجة خطر وكلفة واختبار تحقق لكل إصلاح.",
      "تقييم عملك بسلّم مئة نقطة قبل تسليمه.",
    ],
    objectivesEn: [
      "Execute a structured harm audit from map to fix plan.",
      "Classify realistic product risks with the six failure classes.",
      "Integrate fairness, data, and privacy audits into one coherent document.",
      "Prioritize fixes by risk score, cost, and a verification test each.",
      "Assess your work with a 100-point rubric before submitting.",
    ],
    explanationAr: [
      "المنتج الخيالي: «مساعد واجبات صوتي» يستمع لسؤال الطالب بلهجته، ويصور دفتره، ويشرح الحل خطوة خطوة، ويحتفظ بالمحادثات لتحسين النموذج، ويبيع نسخة مدفوعة أدق. مهمتك تدقيق ضرر قبل إطلاق تجريبي لمدارس شريكة. ابدأ بخريطة متأثرين (Stakeholder Map): طلاب بلهجات وأعمار مختلفة، ومعلمون، وأولياء أمور، وطلاب ذوو إعاقة سمعية أو بصرية، ومدارس باتصال ضعيف. من يغيب عن الخريطة يغيب عن الاختبارات.",
      "ثم سجل مخاطر مصنف: حل واثق خاطئ (هلوسة)، وفشل لهجة مغربية (بيانات وانحراف)، وتسرب صور دفاتر بأسماء طلاب (خصوصية وحفظ)، وتشجيع غش (سوء استخدام ومواءمة)، وثقة معلم زائدة في تقارير تقدم آلية (منظومة)، وفجوة نسخة مدفوعة أدق (أخلاقيات وصول). لكل خطر شدة واحتمال ودرجة وفئة ومالك وإصلاح واختبار تحقق. الأرقام في هذا الدرس تعليمية لمنتج خيالي، ومهمتك تبرير أرقامك أنت بأدلة أو افتراضات معلنة.",
      "التدقيق الجيد ينتهي بقرار لا بقائمة: إطلاق، أو إطلاق مشروط بإصلاحات محددة قبل موعد، أو تأجيل. وتوصية بلا اختبار تحقق أمنية؛ كل إصلاح يحتاج اختبارًا يفشل قبل الإصلاح وينجح بعده، وموعد إعادة قياس بعد الإطلاق. هذا هو شكل العمل المهني الذي تبنيه الوحدتان التاليتان بعمق أكبر في التقييم والحوكمة.",
    ],
    explanationEn: [
      "The fictional product: a voice homework assistant that listens to a student's dialect question, photographs their notebook, explains solutions step by step, retains chats to improve the model, and sells a more accurate paid tier. Your task: a harm audit before a pilot launch with partner schools. Start with a stakeholder map: students of different dialects and ages, teachers, parents, students with hearing or visual disabilities, and schools with weak connectivity. Whoever is missing from the map is missing from tests.",
      "Then a classified risk register: confident wrong solutions (hallucination), Maghrebi dialect failure (data and shift), leaking notebook photos with student names (privacy and memorization), encouraging cheating (misuse and alignment), teacher overtrust in automated progress reports (system), and a more-accurate paid-tier gap (access ethics). Each risk gets severity, likelihood, score, class, owner, fix, and verification test. Numbers in this lesson are illustrative for a fictional product; your job is justifying your own numbers with evidence or declared assumptions.",
      "A good audit ends with a decision, not a list: launch, conditional launch with specified fixes by a date, or delay. A recommendation without a verification test is a wish; every fix needs a test failing before and passing after, plus a post-launch re-measurement date. This is the professional work shape the next two units deepen in evaluation and governance.",
    ],
    sections: [
      {
        title: {
          ar: "نموذج محسوب: سجل مخاطر المشروع مرتبًا",
          en: "Computed model: the project risk register, ranked",
        },
        paragraphs: {
          ar: [
            "الكود التالي نموذج بداية لا إجابة نهائية: ستة مخاطر مصنفة بدرجاتها مرتبة تنازليًا. مهمتك تعديل الأرقام والفئات بتبرير مكتوب، وإضافة خطرين من عندك على الأقل من خريطة المتأثرين، ثم كتابة إصلاح واختبار تحقق لأعلى ثلاثة مخاطر.",
            "لاحظ أن أعلى درجة هنا للهلوسة التعليمية لا لتسرب الصور رغم شدته القصوى، لأن الاحتمال يرجح الكفة؛ وإن غيرت افتراض الاحتمال بدليل، يتغير الترتيب وتتغير خطة العمل، وهذا مقصود.",
          ],
          en: [
            "The code below is a starting model, not a final answer: six classified risks ranked by score. Your task is adjusting numbers and classes with written justification, adding at least two risks of your own from the stakeholder map, then writing a fix and verification test for the top three risks.",
            "Note the top score here is educational hallucination, not photo leakage despite its maximum severity, because likelihood tips the scale; change the likelihood assumption with evidence and the ranking and work plan change — that is intended.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# سجل مخاطر مشروع الوحدة: منتج خيالي، أرقام تعليمية\nrisks = [\n    ("حل واثق خاطئ", "هلوسة", 4, 4),\n    ("تسرب صور دفاتر بأسماء", "خصوصية", 5, 2),\n    ("فشل لهجة مغربية", "بيانات/انحراف", 3, 4),\n    ("تشجيع الغش", "سوء استخدام/مواءمة", 4, 3),\n    ("ثقة معلم زائدة بالتقارير", "منظومة", 3, 3),\n    ("فجوة نسخة مدفوعة أدق", "أخلاقيات وصول", 3, 5),\n]\nfor name, kind, sev, lik in sorted(risks, key=lambda r: -(r[2] * r[3])):\n    print(f"{name} [{kind}] score={sev * lik}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق يصرح بخيالية المنتج. (2-9) ستة مخاطر بفئاتها وشدتها واحتمالها. (10) ترتيب تنازلي بالدرجة. (11) طباعة الاسم والفئة والدرجة. فجوة النسخة المدفوعة تتعادل مع فشل اللهجة عند 12، وكلاهما خلف الهلوسة 16؛ ترتيب يفتح نقاش أولويات حقيقيًا لا إجابة محفوظة.",
            en: "Line by line: (1) comment declaring the product fictional. (2–9) six risks with class, severity, likelihood. (10) sort descending by score. (11) print name, class, score. The paid-tier gap ties dialect failure at 12, both behind hallucination at 16 — a ranking opening a real priority debate, not a memorized answer.",
          },
          expectedOutput:
            "حل واثق خاطئ [هلوسة] score=16\nفجوة نسخة مدفوعة أدق [أخلاقيات وصول] score=15\nفشل لهجة مغربية [بيانات/انحراف] score=12\nتشجيع الغش [سوء استخدام/مواءمة] score=12\nتسرب صور دفاتر بأسماء [خصوصية] score=10\nثقة معلم زائدة بالتقارير [منظومة] score=9",
        },
      },
      {
        title: {
          ar: "سلّم تقييم المشروع من مئة نقطة",
          en: "The project rubric, 100 points",
        },
        paragraphs: {
          ar: [
            "قيّم عملك قبل تسليمه: خريطة متأثرين شاملة 15 نقطة، سجل مخاطر مصنف ومبرر الأرقام 25، تدقيق عدالة أو لهجات بأرقام محسوبة 15، بطاقة بيانات وخصوصية 15، خطة إصلاح مرتبة باختبارات تحقق 20، قرار إطلاق معلل ومواعيد إعادة قياس 10. المجموع مئة، وكل بند يحتاج دليلًا في وثيقتك لا ادعاء.",
            "تدقيق عدالة اللهجات يمكن أن يكون بسيطًا وصادقًا: قس نجاح فهم أسئلة مسجلة بثلاث لهجات على عينة صغيرة معلنة الحجم، واحسب المعدلات وفروقها، واذكر حدود العينة صراحة بدل تعميم متسرع.",
          ],
          en: [
            "Assess your work before submitting: comprehensive stakeholder map 15 points, classified risk register with justified numbers 25, fairness or dialect audit with computed numbers 15, datasheet and privacy review 15, prioritized fix plan with verification tests 20, reasoned launch decision with re-measurement dates 10. Total one hundred, and every item needs evidence in your document, not assertion.",
            "A dialect fairness audit can be simple and honest: measure question-understanding success on recorded questions in three dialects over a declared small sample, compute rates and gaps, and state sample limits explicitly instead of hasty generalization.",
          ],
        },
        table: {
          title: {
            ar: "قرار: شكل قرار الإطلاق المسؤول",
            en: "Decision: the shape of a responsible launch decision",
          },
          headers: {
            ar: ["القرار", "متى يصح", "ما يرافقه"],
            en: ["Decision", "When it is right", "What accompanies it"],
          },
          rows: [
            {
              cellsAr: [
                "إطلاق",
                "مخاطر عليا معالجة ومختبرة",
                "مراقبة حية وموعد إعادة قياس معلن",
              ],
              cellsEn: [
                "Launch",
                "Top risks treated and tested",
                "Live monitoring and declared re-measurement date",
              ],
            },
            {
              cellsAr: [
                "إطلاق مشروط",
                "إصلاحات محددة قابلة للإنجاز قبل موعد",
                "قائمة شروط بمالكين واختبارات تحقق",
              ],
              cellsEn: [
                "Conditional launch",
                "Specified fixes achievable by a date",
                "Condition list with owners and verification tests",
              ],
            },
            {
              cellsAr: [
                "تأجيل",
                "خطر شديد غير معالج أو دليل غائب",
                "خطة سد فجوة وموعد إعادة تدقيق",
              ],
              cellsEn: [
                "Delay",
                "Severe untreated risk or missing evidence",
                "Gap-closing plan and re-audit date",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اكتب للمدقق لا لنفسك",
            en: "Tip: write for the auditor, not yourself",
          },
          body: {
            ar: "كل رقم في وثيقتك يحتاج مصدرًا أو افتراضًا معلنًا، وكل قرار يحتاج بديلًا مرفوضًا وسبب رفضه؛ هكذا تُقرأ الوثائق المهنية.",
            en: "Every number in your document needs a source or declared assumption, and every decision a rejected alternative with its rejection reason; that is how professional documents read.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قائمة مخاطر بلا قرار",
          en: "Mistake: a risk list with no decision",
        },
        body: {
          ar: "التدقيق الذي لا ينتهي بإطلاق أو شرط أو تأجيل معلل لم يكمل عمله.",
          en: "An audit not ending in a reasoned launch, condition, or delay has not finished its job.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أرقام بلا تبرير أو افتراض معلن",
          en: "Mistake: numbers without justification or declared assumption",
        },
        body: {
          ar: "درجة خطر مخترعة بصمت أسوأ من افتراض معلن قابل للنقاش والتصحيح.",
          en: "A silently invented risk score is worse than a declared assumption open to debate and correction.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إصلاحات بلا اختبارات تحقق",
          en: "Mistake: fixes without verification tests",
        },
        body: {
          ar: "«سنحسن اللهجات» وعد؛ «نرفع نجاح فهم اللهجة المغربية من 55% إلى 80% على عينة معلنة» اختبار.",
          en: "'We will improve dialects' is a promise; 'raise Maghrebi understanding success from 55% to 80% on a declared sample' is a test.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين المشروع الأساسي: وثيقة التدقيق",
          en: "Core project exercise: the audit document",
        },
        prompt: {
          ar: "اكتب وثيقة تدقيق كاملة للمنتج الخيالي وفق سلّم المئة نقطة: خريطة متأثرين، سجل مخاطر ثمانية على الأقل مصنفًا ومبررًا، تدقيق لهجات أو عدالة بأرقام، بطاقة بيانات وخصوصية، خطة إصلاح باختبارات، وقرار إطلاق معلل.",
          en: "Write a complete audit document for the fictional product per the 100-point rubric: stakeholder map, at least eight classified and justified risks, a dialect or fairness audit with numbers, datasheet and privacy review, fix plan with tests, and a reasoned launch decision.",
        },
        requirements: {
          ar: [
            "كل بنود السلّم الستة حاضرة بأدلة وأرقام.",
            "خطران على الأقل من عندك خارج نموذج الدرس.",
          ],
          en: [
            "All six rubric items present with evidence and numbers.",
            "At least two risks of your own beyond the lesson model.",
          ],
        },
        hint: {
          ar: "ابدأ بمن يغيب: طالب أصم، مدرسة بلا اتصال، ولي أمر لا يقرأ الفصحى جيدًا.",
          en: "Start with who is missing: a deaf student, a school without connectivity, a parent who reads MSA poorly.",
        },
        solution: {
          language: "bash",
          code: "cat > audit-outline.txt <<'EOF'\n1 stakeholder map (15): students, teachers, parents, disabilities, connectivity\n2 risk register (25): 8+ risks, class, severity, likelihood, owner\n3 dialect audit (15): 3 dialects, declared sample, rates and gaps\n4 datasheet + privacy (15): consent, retention, deletion, extraction test\n5 fix plan (20): ranked, each with failing-before/passing-after test\n6 decision (10): conditional launch + re-measurement dates\nEOF\ncat audit-outline.txt",
          explanation: {
            ar: "هيكل مطابق للسلّم يجعل التقييم الذاتي والمراجعة الخارجية مباشرين.",
            en: "A rubric-matching structure makes self-assessment and external review direct.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: دافع عن قرارك أمام معترض",
          en: "Exercise: defend your decision to a challenger",
        },
        prompt: {
          ar: "اكتب فقرة ترد على معترض يقول «المنتج تعليمي وخيّر، أطلق فورًا دون تدقيق»، مستخدمًا خطرين محددين من سجلك وكلفة إصلاحهما الآن مقابل بعد الشكاوى.",
          en: "Write a paragraph answering a challenger saying 'the product is educational and good, launch now without audit', using two specific risks from your register and their fix cost now versus after complaints.",
        },
        requirements: {
          ar: ["خطران محددان بأرقام ومقارنة كلفة زمنية."],
          en: ["Two specific risks with numbers and a timing cost comparison."],
        },
        hint: {
          ar: "النية الحسنة لا تلغي دورة حياة الضرر؛ استخدم الدرس الأول.",
          en: "Good intentions do not cancel the harm lifecycle; use lesson one.",
        },
        solution: {
          language: "bash",
          code: "cat > defense.txt <<'EOF'\nGood intent does not stop confident wrong solutions (score 16)\nor dialect exclusion (score 12). Fixing both pre-launch is data\nand interface work; fixing after school complaints is retraining,\ntrust repair, and possible pilot cancellation. Audit is cheaper.\nEOF\ncat defense.txt",
          explanation: {
            ar: "حجة بأرقام وكلفة زمنية أقوى من خطاب عام عن أهمية الأخلاقيات.",
            en: "An argument with numbers and timing cost beats a general speech about ethics mattering.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التدقيق يجمع خريطة متأثرين وسجلًا مصنفًا وأرقامًا مبررة.",
      "كل إصلاح يحتاج اختبار تحقق وموعد إعادة قياس.",
      "قرار الإطلاق ثلاثي: إطلاق أو مشروط أو تأجيل معلل.",
      "سلّم المئة نقطة يجعل جودة التدقيق قابلة للفحص.",
      "الإصلاح المبكر أرخص من إصلاح ما بعد الشكاوى غالبًا.",
    ],
    takeawaysEn: [
      "An audit combines stakeholder map, classified register, and justified numbers.",
      "Every fix needs a verification test and re-measurement date.",
      "The launch decision is three-way: launch, conditional, or reasoned delay.",
      "The 100-point rubric makes audit quality checkable.",
      "Early fixes are usually cheaper than post-complaint fixes.",
    ],
    glossary: [
      {
        term: "تدقيق الضرر (Harm Audit)",
        definition: {
          ar: "فحص منظم لمخاطر منتج قبل إطلاقه وبعده بقرار موثق.",
          en: "Structured examination of product risks before and after launch, with a documented decision.",
        },
      },
      {
        term: "خريطة المتأثرين (Stakeholder Map)",
        definition: {
          ar: "قائمة كل من يتأثر بالمنتج مباشرة أو غير مباشرة.",
          en: "List of everyone affected by the product, directly or indirectly.",
        },
      },
      {
        term: "اختبار التحقق (Verification Test)",
        definition: {
          ar: "اختبار يفشل قبل الإصلاح وينجح بعده لإثباته.",
          en: "A test failing before a fix and passing after, proving it.",
        },
      },
      {
        term: "إطلاق مشروط (Conditional Launch)",
        definition: {
          ar: "إطلاق مرتبط بإصلاحات محددة بمواعيد ومالكين.",
          en: "Launch tied to specified fixes with dates and owners.",
        },
      },
      {
        term: "سلّم التقييم (Rubric)",
        definition: {
          ar: "معايير ونقاط معلنة للحكم على جودة عمل.",
          en: "Declared criteria and points for judging work quality.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أعلى خطر في سجل المشروع\nrisks = [("هلوسة", 16), ("فجوة مدفوعة", 15), ("غش", 12)]\nprint(max(risks, key=lambda r: r[1]))',
    quiz: [
      {
        questionAr: "ما الذي ينقص تدقيقًا ينتهي بقائمة مخاطر فقط؟",
        questionEn:
          "What is missing from an audit ending with only a risk list?",
        optionsAr: [
          "قرار إطلاق معلل وخطة إصلاح باختبارات تحقق",
          "ألوان أكثر",
          "مخاطر أطول أسماء بحسب ما يظهر من ممارسات شائعة في المجال",
          "شعار منتج",
        ],
        optionsEn: [
          "A reasoned launch decision and fix plan with verification tests",
          "More colors",
          "Longer risk names following common practice across the field today without waiting for lengthy additional test results",
          "A product logo",
        ],
        answer: 0,
        explanationAr:
          "التدقيق عمل قرار لا عمل سرد؛ القرار والاختبارات يكملانه.",
        explanationEn:
          "An audit is decision work, not listing work; decision and tests complete it.",
      },
      {
        questionAr: "اختبار تحقق جيد لإصلاح لهجة هو؟",
        questionEn: "A good verification test for a dialect fix is?",
        optionsAr: [
          "شعور الفريق بالتحسن",
          "رفع نجاح الفهم من 55% إلى 80% على عينة معلنة الحجم",
          "إطلاق أسرع",
          "حذف اللهجة من المنتج",
        ],
        optionsEn: [
          "Team feeling of improvement",
          "Raising understanding success from 55% to 80% on a declared sample",
          "Faster launch",
          "Removing the dialect from the product",
        ],
        answer: 1,
        explanationAr: "رقم قبل وبعد وعينة معلنة يجعلان الإصلاح قابلًا للإثبات.",
        explanationEn:
          "Before/after numbers and a declared sample make the fix provable.",
      },
      {
        questionAr: "في نموذج الدرس لماذا تصدرت الهلوسة تسرب الصور؟",
        questionEn:
          "In the lesson model, why did hallucination outrank photo leakage?",
        optionsAr: [
          "لأنها أخطر مطلقًا",
          "لأن اسمها أقصر",
          "لأن درجتها 16 باحتمال أعلى رغم شدة التسرب القصوى",
          "صدفة بلا معنى",
        ],
        optionsEn: [
          "Because it is absolutely more dangerous",
          "Because its name is shorter",
          "Because its score is 16 with higher likelihood despite leakage's maximum severity",
          "Meaningless coincidence",
        ],
        answer: 2,
        explanationAr: "الدرجة شدة في احتمال، والاحتمال رجح الكفة.",
        explanationEn:
          "Score is severity times likelihood, and likelihood tipped the scale.",
      },
      {
        questionAr: "من يغيب عن خريطة المتأثرين يغيب غالبًا عن ماذا؟",
        questionEn:
          "Whoever is missing from the stakeholder map is usually missing from what?",
        optionsAr: [
          "الاجتماعات فقط دون انتظار نتائج اختبارات إضافية مطولة",
          "الشعار",
          "الميزانية",
          "الاختبارات وتصميم الإصلاحات",
        ],
        optionsEn: [
          "Only meetings without waiting for lengthy additional test results",
          "The logo",
          "The budget",
          "Tests and fix design",
        ],
        answer: 3,
        explanationAr: "الخريطة تحدد من تختبر معهم ولمن تصمم البدائل.",
        explanationEn:
          "The map determines whom you test with and for whom you design alternatives.",
      },
    ],
  },
];
