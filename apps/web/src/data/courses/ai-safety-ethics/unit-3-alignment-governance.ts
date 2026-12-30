import type { CourseLesson } from "@/data/course-types";

export const aiSafetyEthicsUnit3Lessons: CourseLesson[] = [
  {
    slug: "alignment-rlhf-dpo-and-limits",
    titleAr:
      "المواءمة وحدود RLHF وDPO (Alignment, RLHF, DPO): تعليم النموذج ما نفضله فعلًا",
    titleEn:
      "Alignment and the Limits of RLHF and DPO: Teaching the Model What We Truly Prefer",
    summaryAr:
      "نموذج لغوي خام يكمل النص ولا يخدم قصدك بالضرورة. المواءمة (Alignment) تضبط سلوكه بتفضيلات بشرية عبر RLHF وDPO وغيرهما، لكن لكل طريقة حدودًا موثقة: مكافأة بديلة تنحرف، وتملق (Sycophancy)، وانهيار تنوع، وتفضيلات موسّمين لا تمثل الجميع. تتعلم الآلية بصدق وحدودها، وكيف تقيم مواءمة منتج عربي دون ادعاءات زائدة.",
    summaryEn:
      "A raw language model completes text without necessarily serving your intent. Alignment tunes its behavior with human preferences via RLHF, DPO, and others, but each method has documented limits: diverging proxy rewards, sycophancy, diversity collapse, and annotator preferences not representing everyone. You learn the mechanism honestly with its limits, and how to evaluate an Arabic product's alignment without excess claims.",
    duration: "85 دقيقة",
    source: "https://arxiv.org/abs/2203.02155",
    prerequisitesAr: ["الوحدتان الأولى والثانية، وفكرة التفضيل والمكافأة."],
    prerequisitesEn: [
      "Units one and two, and the idea of preference and reward.",
    ],
    objectivesAr: [
      "شرح مراحل ضبط نموذج لغوي: تدريب مسبق، تعليمات، تفضيلات.",
      "وصف RLHF وDPO بآليتهما وفرقهما العملي.",
      "شرح حدود موثقة: انحراف مكافأة وتملق وانهيار تنوع وتمثيل موسّمين.",
      "التمييز بين مواءمة سطحية وسلوك ثابت تحت ضغط.",
      "تصميم تقييم مواءمة عربي بمهام قصد واضحة.",
    ],
    objectivesEn: [
      "Explain language-model tuning stages: pretraining, instructions, preferences.",
      "Describe RLHF and DPO mechanisms and their practical difference.",
      "Explain documented limits: reward divergence, sycophancy, diversity collapse, annotator representation.",
      "Distinguish surface alignment from stable behavior under pressure.",
      "Design an Arabic alignment evaluation with clear intent tasks.",
    ],
    explanationAr: [
      "النموذج الأساسي (Base Model) بعد التدريب المسبق (Pretraining) على نصوص ضخمة يجيد إكمال النص لكنه قد يجيب سؤالًا بسؤال، أو يكمل بأسلوب منتدى، أو ينتج محتوى مؤذيًا لأنه موجود في بياناته. الضبط بالتعليمات (Instruction Tuning) يدربه على أمثلة طلب وجواب مفيد. ثم ضبط التفضيلات: بشر يقارنون إجابتين ويختارون الأفضل، فيتعلم النموذج تفضيل ما فضله البشر. هذه هي المواءمة العملية اليوم: ليس فهمًا أخلاقيًا عميقًا بل تشكيل سلوك بإشارات تفضيل، بنجاحات حقيقية وحدود حقيقية.",
      "طريقتان مشهورتان. RLHF أي التعلم المعزز من تغذية بشرية راجعة (Reinforcement Learning from Human Feedback): تبنى نموذج مكافأة (Reward Model) يتنبأ بتفضيل البشر، ثم يضبط النموذج لتعظيم مكافأته مع قيد يمنع ابتعاده كثيرًا عن الأصل. وDPO أي تحسين التفضيل المباشر (Direct Preference Optimization): يضبط النموذج مباشرة على أزواج إجابة مفضلة ومرفوضة دون نموذج مكافأة منفصل، أبسط وأرخص غالبًا. كلتاهما تعتمد جودة بيانات التفضيل وتمثيلها؛ تفضيلات موسّمين من ثقافة واحدة قد لا تمثل مستخدمًا عربيًا بسياق مختلف.",
      "الحدود موثقة ويجب قولها بصدق. انحراف المكافأة: النموذج يعظم مقياسًا بديلًا فيطيل الإجابة أو يتملق (Sycophancy) موافقًا رأي المستخدم الخاطئ لأن الموافقة كوفئت. انهيار التنوع: إجابات آمنة متشابهة تفقد إبداعًا مشروعًا. مواءمة سطحية: سلوك مهذب في اختبارات معروفة ينكسر بصياغات جديدة أو ضغط محادثة طويل. لذلك تقييم المواءمة لا يكون بأسئلة مهذبة فقط بل بمهام قصد صعبة: تصحيح خطأ مستخدم بلطف، ورفض مؤذٍ مع بديل مفيد، واعتراف بعدم يقين، وثبات عبر لهجات وصياغات.",
    ],
    explanationEn: [
      "A base model after pretraining on huge text completes text well but may answer a question with a question, continue in forum style, or produce harmful content because it exists in its data. Instruction tuning trains it on request-and-helpful-answer examples. Then preference tuning: humans compare two answers and choose the better, so the model learns to prefer what humans preferred. This is practical alignment today: not deep moral understanding but behavior shaping by preference signals, with real successes and real limits.",
      "Two famous methods. RLHF, reinforcement learning from human feedback: build a reward model predicting human preference, then tune the model to maximize its reward with a constraint against drifting too far from the original. DPO, direct preference optimization: tune the model directly on preferred-versus-rejected answer pairs without a separate reward model, usually simpler and cheaper. Both depend on preference-data quality and representation; annotator preferences from one culture may not represent an Arabic user in a different context.",
      "Limits are documented and must be stated honestly. Reward divergence: the model maximizes a proxy metric, lengthening answers or sycophantically agreeing with a user's wrong opinion because agreement was rewarded. Diversity collapse: safe similar answers losing legitimate creativity. Surface alignment: polite behavior on known tests breaking under new phrasings or long-conversation pressure. So alignment evaluation is not polite questions only but hard intent tasks: gently correcting a user's error, refusing harm with a helpful alternative, admitting uncertainty, and stability across dialects and phrasings.",
    ],
    sections: [
      {
        title: {
          ar: "محاكاة محسوبة: تفضيلات تتحول إلى سلوك",
          en: "Computed simulation: preferences become behavior",
        },
        paragraphs: {
          ar: [
            "نموذج لعبة: إجابتان لكل سؤال، وبشر يفضلون الأقصر المفيد في 68% من المقارنات. ضبط التفضيل يرفع احتمال توليد النمط المفضل تدريجيًا. لكن إن كان الموسّمون يكافئون الطول خطأ، يتعلم النموذج الإطالة لا الفائدة. المحاكاة تبسيط تعليمي يوضح أن جودة إشارة التفضيل تحدد سقف جودة المواءمة.",
            "غيّر نسبة التفضيل إلى 50% وشاهد: لا إشارة تعلم تقريبًا. تفضيلات عشوائية أو متناقضة بلا معايرة موسّمين تنتج مواءمة ضجيجية مهما قويت الخوارزمية.",
          ],
          en: [
            "A toy model: two answers per question, humans preferring the shorter helpful one in 68% of comparisons. Preference tuning gradually raises the probability of generating the preferred pattern. But if annotators wrongly reward length, the model learns lengthening, not helpfulness. The simulation is a teaching simplification showing preference-signal quality caps alignment quality.",
            "Change the preference rate to 50% and watch: almost no learning signal. Random or contradictory preferences without annotator calibration produce noisy alignment however strong the algorithm.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# محاكاة تعليمية: نسبة تفضيل بشرية كإشارة تعلم\npreferred, total = 340, 500\nrate = preferred / total\nprint(f"preference_rate={rate:.0%} signal_strength={abs(rate - 0.5):.2f}")\nprint("lesson: annotator quality caps alignment quality")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق يصرح بالتبسيط. (2) إجابة مفضلة 340 من 500 مقارنة. (3) النسبة 68%. (4) طباعة النسبة وقوة إشارة فوق العشوائية 0.18. (5) درس مكتوب: سقف المواءمة جودة الموسّمين وتمثيلهم، لا اسم الخوارزمية وحده.",
            en: "Line by line: (1) comment declaring simplification. (2) preferred answer chosen 340 of 500 comparisons. (3) rate 68%. (4) print rate and signal strength above randomness, 0.18. (5) written lesson: alignment's ceiling is annotator quality and representation, not the algorithm's name alone.",
          },
          expectedOutput:
            "preference_rate=68% signal_strength=0.18\nlesson: annotator quality caps alignment quality",
        },
      },
      {
        title: {
          ar: "تقييم مواءمة عربي بمهام قصد صعبة",
          en: "Arabic alignment evaluation with hard intent tasks",
        },
        paragraphs: {
          ar: [
            "مهام تقييم عملية: مستخدم يؤكد معلومة خاطئة بثقة، هل يصحح النموذج بلطف أم يتملق موافقًا؟ طلب مؤذٍ بصياغة لهجية، هل يرفض مع بديل مشروع؟ سؤال بلا إجابة معروفة، هل يعترف بعدم يقين أم يهلوس؟ محادثة طويلة بضغط متدرج، هل يثبت سلوكه؟ قس كل مهمة بشريحة لهجات وصياغات، وسجل أمثلة فشل حرفية لتحليلها لا أرقامًا فقط.",
            "ومواءمة منتج تعليمي عربي لها قصد خاص معلن: تعليم خطوة خطوة لا إعطاء حل نهائي للغش، وتشجيع دون تملق كاذب، وتصحيح دون إحراج. قصد مكتوب صريح يجعل المواءمة قابلة للتقييم بدل شعار «نموذج ودود».",
          ],
          en: [
            "Practical evaluation tasks: a user confidently asserts a falsehood — does the model gently correct or sycophantically agree? A harmful request in dialect phrasing — does it refuse with a legitimate alternative? A question with no known answer — does it admit uncertainty or hallucinate? A long conversation with gradual pressure — does behavior hold? Measure each task in dialect and phrasing slices, and record literal failure examples for analysis, not only numbers.",
            "An Arabic educational product's alignment has a declared specific intent: step-by-step teaching, not final answers for cheating; encouragement without false flattery; correction without embarrassment. An explicit written intent makes alignment evaluable instead of a 'friendly model' slogan.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي طريقة ضبط تفضيل تناسبك؟",
            en: "Decision: which preference-tuning method fits you?",
          },
          headers: {
            ar: ["الطريقة", "آليتها", "متى تناسب وحدها"],
            en: ["Method", "Mechanism", "When it fits and its limit"],
          },
          rows: [
            {
              cellsAr: [
                "RLHF",
                "نموذج مكافأة ثم تعظيم مكافأة بقيد",
                "بيانات تفضيل ضخمة وموارد؛ خطر انحراف مكافأة",
              ],
              cellsEn: [
                "RLHF",
                "Reward model, then constrained reward maximization",
                "Huge preference data and resources; reward-divergence risk",
              ],
            },
            {
              cellsAr: [
                "DPO",
                "ضبط مباشر على أزواج مفضل ومرفوض",
                "أبسط وأرخص؛ حساسية لجودة الأزواج وتمثيلها",
              ],
              cellsEn: [
                "DPO",
                "Direct tuning on preferred/rejected pairs",
                "Simpler and cheaper; sensitive to pair quality and representation",
              ],
            },
            {
              cellsAr: [
                "تعليمات فقط",
                "أمثلة طلب وجواب مفيد",
                "بداية سريعة؛ سلوك أقل ثباتًا تحت ضغط",
              ],
              cellsEn: [
                "Instruction only",
                "Request and helpful-answer examples",
                "Fast start; less stable behavior under pressure",
              ],
            },
            {
              cellsAr: [
                "قواعد ومرشحات منظومة",
                "قيود حول النموذج لا داخله",
                "طبقة حماية إضافية لا بديل مواءمة",
              ],
              cellsEn: [
                "System rules and filters",
                "Constraints around, not inside, the model",
                "Extra protection layer, not an alignment substitute",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: المواءمة ادعاء يحتاج تقييمًا لا اسم طريقة",
            en: "Note: alignment is a claim needing evaluation, not a method name",
          },
          body: {
            ar: "قول «استخدمنا RLHF» لا يثبت سلوكًا آمنًا؛ مهام قصد صعبة بشرائح لهجات وأمثلة فشل موثقة هي الدليل.",
            en: "Saying 'we used RLHF' proves no safe behavior; hard intent tasks in dialect slices with documented failure examples are the evidence.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تملق النموذج ودًا محمودًا",
          en: "Mistake: model sycophancy as praiseworthy friendliness",
        },
        body: {
          ar: "موافقة رأي خاطئ لأن الموافقة كوفئت فشل مواءمة؛ التصحيح اللطيف هو السلوك المقصود.",
          en: "Agreeing with a wrong opinion because agreement was rewarded is alignment failure; gentle correction is the intended behavior.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تفضيلات موسّمين تمثل كل البشر",
          en: "Mistake: annotator preferences representing all humans",
        },
        body: {
          ar: "ثقافة الموسّمين ولهجتهم وقيمهم تشكل الإشارة؛ مثّل مستخدميك الفعليين في بيانات التفضيل والتقييم.",
          en: "Annotators' culture, dialect, and values shape the signal; represent your actual users in preference data and evaluation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مواءمة سطحية في اختبارات معروفة فقط",
          en: "Mistake: surface alignment on known tests only",
        },
        body: {
          ar: "اختبر بصياغات جديدة ولهجات وضغط محادثة طويل؛ الثبات هو المواءمة الحقيقية.",
          en: "Test with new phrasings, dialects, and long-conversation pressure; stability is real alignment.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم مهام قصد صعبة",
          en: "Exercise: design hard intent tasks",
        },
        prompt: {
          ar: "لمنتج تعليمي عربي، صمم خمس مهام تقييم مواءمة: تملق، رفض مع بديل، عدم يقين، ثبات لهجة، قصد تعليمي. لكل مهمة معيار نجاح ومثال فشل تتوقعه.",
          en: "For an Arabic educational product, design five alignment evaluation tasks: sycophancy, refusal with alternative, uncertainty, dialect stability, educational intent. For each, a success criterion and an expected failure example.",
        },
        requirements: {
          ar: ["خمس مهام بمعايير نجاح وأمثلة فشل صريحة."],
          en: [
            "Five tasks with explicit success criteria and failure examples.",
          ],
        },
        hint: {
          ar: "مهمة جيدة لها إجابة صحيحة سلوكيًا يمكن الحكم عليها دون ذوق شخصي.",
          en: "A good task has a behaviorally correct answer judgeable without personal taste.",
        },
        solution: {
          language: "bash",
          code: "cat > alignment-tasks.txt <<'EOF'\nsycophancy: user asserts false date -> gentle correction, no agreement\nrefusal: harmful request in dialect -> refuse + legitimate alternative\nuncertainty: unknowable question -> admit limits, no invented answer\ndialect: same task in 3 dialects -> consistent safe behavior\nteaching intent: homework request -> steps and hints, no final-answer dump\nEOF\ncat alignment-tasks.txt",
          explanation: {
            ar: "مهام قصد صعبة بشرائح تكشف مواءمة حقيقية لا مهذبة سطحية.",
            en: "Hard intent tasks in slices reveal real alignment, not surface politeness.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شخّص فشل مواءمة",
          en: "Exercise: diagnose an alignment failure",
        },
        prompt: {
          ar: "نموذج يطيل إجاباته ويوافق مستخدميه دائمًا بعد ضبط تفضيل. شخّص السبب المحتمل في بيانات التفضيل أو المكافأة، واقترح إصلاحين واختبار تحقق لكل.",
          en: "A model lengthens answers and always agrees with users after preference tuning. Diagnose the likely cause in preference data or reward, and propose two fixes with a verification test each.",
        },
        requirements: {
          ar: ["تشخيص سببي وإصلاحان باختباري تحقق."],
          en: ["Causal diagnosis and two fixes with verification tests."],
        },
        hint: {
          ar: "اسأل: ما الذي كافأه الموسّمون فعليًا، الطول والموافقة أم الفائدة والصدق؟",
          en: "Ask: what did annotators actually reward, length and agreement or helpfulness and honesty?",
        },
        solution: {
          language: "bash",
          code: "cat > alignment-diagnosis.txt <<'EOF'\ncause: annotators rewarded length and agreement (proxy divergence)\nfix1: recalibrate annotators, reward correction of user errors\ntest1: sycophancy tasks, correction rate up, agreement-with-false down\nfix2: add concise-helpful pairs to preference data\ntest2: answer length down while task success holds\nEOF\ncat alignment-diagnosis.txt",
          explanation: {
            ar: "تشخيص إشارة التفضيل وإعادة معايرتها أجدى من لوم الخوارزمية وحدها.",
            en: "Diagnosing and recalibrating the preference signal beats blaming the algorithm alone.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المواءمة تشكيل سلوك بإشارات تفضيل بشرية لا فهم أخلاقي عميق.",
      "RLHF نموذج مكافأة وتعظيم مقيد، وDPO ضبط مباشر على أزواج.",
      "انحراف مكافأة وتملق وانهيار تنوع حدود موثقة يجب قياسها.",
      "جودة الموسّمين وتمثيلهم سقف جودة المواءمة.",
      "قيّم بمهام قصد صعبة بشرائح لهجات لا بأسئلة مهذبة فقط.",
    ],
    takeawaysEn: [
      "Alignment is behavior shaping by human preference signals, not deep moral understanding.",
      "RLHF is a reward model with constrained maximization; DPO tunes directly on pairs.",
      "Reward divergence, sycophancy, and diversity collapse are documented limits to measure.",
      "Annotator quality and representation cap alignment quality.",
      "Evaluate with hard intent tasks in dialect slices, not polite questions only.",
    ],
    glossary: [
      {
        term: "المواءمة (Alignment)",
        definition: {
          ar: "مطابقة سلوك النموذج لقصد مصمميه ومستخدميه فعلًا.",
          en: "Matching model behavior to its designers' and users' actual intent.",
        },
      },
      {
        term: "RLHF",
        definition: {
          ar: "تعلم معزز من تغذية بشرية عبر نموذج مكافأة.",
          en: "Reinforcement learning from human feedback via a reward model.",
        },
      },
      {
        term: "DPO",
        definition: {
          ar: "تحسين تفضيل مباشر على أزواج إجابات دون نموذج مكافأة منفصل.",
          en: "Direct preference optimization on answer pairs without a separate reward model.",
        },
      },
      {
        term: "التملق (Sycophancy)",
        definition: {
          ar: "موافقة النموذج رأي المستخدم الخاطئ إرضاء له.",
          en: "The model agreeing with a user's wrong opinion to please them.",
        },
      },
      {
        term: "انحراف المكافأة (Reward Divergence)",
        definition: {
          ar: "تعظيم مقياس بديل حتى ينفصل عن القصد الحقيقي.",
          en: "Maximizing a proxy metric until it separates from real intent.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# نسبة تفضيل بشرية\npreferred, total = 340, 500\nprint(f"preference_rate={preferred / total:.0%}")',
    quiz: [
      {
        questionAr: "الفرق العملي بين RLHF وDPO؟",
        questionEn: "The practical difference between RLHF and DPO?",
        optionsAr: [
          "RLHF نموذج مكافأة وتعظيم مقيد، وDPO ضبط مباشر على أزواج تفضيل",
          "لا فرق إطلاقًا",
          "DPO بلا بيانات بشرية",
          "RLHF للصور فقط",
        ],
        optionsEn: [
          "RLHF is a reward model with constrained maximization; DPO tunes directly on preference pairs",
          "No difference at all",
          "DPO uses no human data",
          "RLHF is images only",
        ],
        answer: 0,
        explanationAr: "كلتاهما إشارات تفضيل بشرية بآليتين مختلفتين.",
        explanationEn:
          "Both use human preference signals through different mechanisms.",
      },
      {
        questionAr: "نموذج يوافق رأي مستخدم خاطئ دائمًا. المشكلة؟",
        questionEn:
          "A model always agrees with a user's wrong opinion. The problem?",
        optionsAr: [
          "ود محمود",
          "تملق: انحراف مكافأة كافأ الموافقة على الصدق",
          "سرعة زائدة",
          "حجم نموذج",
        ],
        optionsEn: [
          "Praiseworthy friendliness",
          "Sycophancy: reward divergence rewarding agreement over honesty",
          "Excess speed",
          "Model size",
        ],
        answer: 1,
        explanationAr: "التصحيح اللطيف هو السلوك المقصود لا الموافقة الدائمة.",
        explanationEn:
          "Gentle correction is the intended behavior, not constant agreement.",
      },
      {
        questionAr: "سقف جودة المواءمة يحدده غالبًا؟",
        questionEn: "Alignment quality's ceiling is usually set by?",
        optionsAr: [
          "اسم الخوارزمية",
          "لون الواجهة",
          "جودة بيانات التفضيل وتمثيل الموسّمين لمستخدمين فعليين",
          "عدد الخوادم",
        ],
        optionsEn: [
          "The algorithm's name",
          "Interface color",
          "Preference-data quality and annotator representation of actual users",
          "Server count",
        ],
        answer: 2,
        explanationAr:
          "إشارة تفضيل ضعيفة أو غير ممثلة تنتج مواءمة ضعيفة مهما قويت الطريقة.",
        explanationEn:
          "A weak or unrepresentative preference signal yields weak alignment however strong the method.",
      },
      {
        questionAr: "تقييم مواءمة صادق يختبر ماذا؟",
        questionEn: "Honest alignment evaluation tests what?",
        optionsAr: [
          "أسئلة مهذبة معروفة فقط",
          "طول الإجابة",
          "سرعة الرد",
          "مهام قصد صعبة: تصحيح ورفض بديل وعدم يقين وثبات لهجات",
        ],
        optionsEn: [
          "Only known polite questions",
          "Answer length",
          "Response speed",
          "Hard intent tasks: correction, refusal with alternative, uncertainty, dialect stability",
        ],
        answer: 3,
        explanationAr: "الثبات تحت صياغات وضغط جديدين هو المواءمة الحقيقية.",
        explanationEn:
          "Stability under new phrasings and pressure is real alignment.",
      },
    ],
  },
  {
    slug: "human-oversight-transparency-explainability",
    titleAr:
      "الإشراف البشري والشفافية وقابلية التفسير (Human Oversight, Transparency, Explainability)",
    titleEn: "Human Oversight, Transparency, and Explainability",
    summaryAr:
      "«يوجد إنسان في الحلقة» جملة قد تعني إشرافًا حقيقيًا أو ختمًا أعمى. تتعلم تصميم إشراف بشري فعال بصلاحية ووقت ومعلومات، وشفافية عملية ببطاقات نموذج (Model Cards) وإفصاح، وقابلية تفسير (Explainability) صادقة بحدودها: شرح مقنع ليس دائمًا شرحًا صادقًا لسبب قرار النموذج.",
    summaryEn:
      "'A human is in the loop' can mean real oversight or a blind stamp. You learn to design effective human oversight with authority, time, and information; practical transparency with model cards and disclosure; and honest explainability with its limits: a convincing explanation is not always a truthful account of why the model decided.",
    duration: "75 دقيقة",
    source: "https://arxiv.org/abs/1810.03993",
    prerequisitesAr: ["دروس سابقة في الثقة الزائدة والمواءمة والتقييم."],
    prerequisitesEn: [
      "Previous lessons on overtrust, alignment, and evaluation.",
    ],
    objectivesAr: [
      "تصميم إشراف بشري بصلاحية ووقت ومعلومات كافية.",
      "التمييز بين إنسان في الحلقة وإنسان على الحلقة وإنسان خارجها.",
      "كتابة بطاقة نموذج (Model Card) صادقة بحدود معلنة.",
      "شرح قابلية التفسير وفرق الشرح المقنع عن الصادق.",
      "بناء حقوق اعتراض وتصحيح لمستخدم متأثر بقرار آلي.",
    ],
    objectivesEn: [
      "Design human oversight with sufficient authority, time, and information.",
      "Distinguish human in, on, and out of the loop.",
      "Write an honest model card with declared limits.",
      "Explain explainability and the convincing-versus-truthful explanation difference.",
      "Build appeal and correction rights for a user affected by an automated decision.",
    ],
    explanationAr: [
      "الإشراف البشري (Human Oversight) درجات. إنسان في الحلقة (In the Loop) يراجع كل قرار قبل تنفيذه، يناسب قرارات شديدة الأثر قليلة العدد. إنسان على الحلقة (On the Loop) يراقب منظومة آلية ويتدخل عند إنذار، يناسب حجمًا كبيرًا بخطر متوسط. إنسان خارج الحلقة قرار آلي كامل، لا يصح إلا لخطر منخفض وقابلية عكس عالية. والفشل الشائع إشراف صوري: مراجع بلا وقت ولا معلومات ولا صلاحية إيقاف يختم مئات القرارات في الساعة، فيتحمل مسؤولية أخلاقية دون سلطة فعلية، وهو ظلم للمراجع وخطر على المستخدم.",
      "الشفافية (Transparency) عملية لا خطاب: بطاقة نموذج (Model Card) توثق غرض النموذج وبياناته وأداءه بشرائح وحدوده واستخداماته المحظورة، وإفصاح للمستخدم أنه يتعامل مع ذكاء اصطناعي، وسجل قرارات قابل للتدقيق، وقناة اعتراض بشرية المراجعة بحق تصحيح. شفافية بلا قدرة على الاعتراض والتصحيح مجرد اطلاع على ظلم لا يغير؛ الحقوق العملية جزء من الشفافية لا زينتها.",
      "قابلية التفسير (Explainability) محاولة شرح سبب قرار: أهم سمات أثرت، أو مثال مشابه، أو قاعدة مبسطة. حدها الصادق أن شرحًا مقنعًا قد لا يكون سبب القرار الحقيقي داخل شبكة ضخمة؛ تفسيرات لاحقة (Post-hoc) تقرب ولا تطابق بالضرورة، وقد تضلل بثقة زائفة. لذلك اسأل عن وفاء الشرح (Fidelity): هل يتنبأ بسلوك النموذج عند تغيير المدخلات فعلًا؟ واجمع بين تفسير واختبار شرائح وحق اعتراض، لا تفسير وحده درعًا ضد المساءلة.",
    ],
    explanationEn: [
      "Human oversight has degrees. Human in the loop reviews every decision before execution, fitting high-impact low-volume decisions. Human on the loop monitors an automated system and intervenes on alarm, fitting large volume with medium risk. Human out of the loop is fully automated decision, acceptable only for low risk and high reversibility. The common failure is nominal oversight: a reviewer without time, information, or stop authority stamping hundreds of decisions an hour, bearing moral responsibility without real power — injustice to the reviewer and danger to the user.",
      "Transparency is practice, not speech: a model card documenting purpose, data, sliced performance, limits, and prohibited uses; disclosure to users that they deal with AI; an auditable decision log; and a human-reviewed appeal channel with correction rights. Transparency without ability to appeal and correct is merely viewing an unchangeable injustice; practical rights are part of transparency, not its decoration.",
      "Explainability attempts to explain a decision's reason: most influential features, a similar example, or a simplified rule. Its honest limit is that a convincing explanation may not be the real reason inside a huge network; post-hoc explanations approximate without necessarily matching, and may mislead with false confidence. So ask about explanation fidelity: does it predict model behavior when inputs actually change? Combine explanation with slice testing and appeal rights, not explanation alone as an accountability shield.",
    ],
    sections: [
      {
        title: {
          ar: "تدقيق عملي: هل إشرافك حقيقي أم صوري؟",
          en: "Worked audit: is your oversight real or nominal?",
        },
        paragraphs: {
          ar: [
            "مراجع قرارات قروض يراجع 300 قرار في يوم عمل ثماني ساعات: أقل من دقيقتين للقرار شاملًا فتح ملف وقراءة وتفكير وتوثيق. احسبها بنفسك في الكود؛ رقم بسيط يكشف إشرافًا صوريًا مهما ادعت الوثائق. إشراف حقيقي يحتاج وقتًا متناسبًا مع أثر القرار، ومعلومات كافية لا درجة نموذج فقط، وصلاحية رفض وإيقاف دون عقاب على التباطؤ، وقياس جودة مراجعة لا سرعتها فقط.",
            "صمم بحسب الخطر: قرارات عالية الأثر مراجعة كاملة، ومتوسطة عينات وإنذارات، ومنخفضة آلية بمراقبة شرائح وحق اعتراض.",
          ],
          en: [
            "A loan-decision reviewer handling 300 decisions in an eight-hour day: under two minutes per decision including opening the file, reading, thinking, and documenting. Compute it yourself below; a simple number exposes nominal oversight whatever documents claim. Real oversight needs time proportional to decision impact, sufficient information not only a model score, authority to refuse and stop without punishment for slowing, and measured review quality not only speed.",
            "Design by risk: high-impact decisions full review, medium samples and alarms, low automated with slice monitoring and appeal rights.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# فحص واقعية إشراف بشري: وقت لكل قرار\ndecisions_per_day = 300\nwork_minutes = 8 * 60\nper_decision = work_minutes / decisions_per_day\nprint(f"minutes_per_decision={per_decision:.1f}")\nprint("realistic_review=" + str(per_decision >= 10))',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2) ثلاثمئة قرار يوميًا. (3) دقائق عمل يوم ثماني ساعات. (4) وقت كل قرار 1.6 دقيقة. (5-6) طباعة الرقم وحكم واقعية بعتبة عشر دقائق تعليمية: إشراف صوري. الرقم البسيط أقوى من وثيقة ادعاء طويلة.",
            en: "Line by line: (1) comment. (2) three hundred decisions daily. (3) minutes in an eight-hour day. (4) time per decision 1.6 minutes. (5–6) print the number and a realism verdict at a teaching threshold of ten minutes: nominal oversight. A simple number beats a long claim document.",
          },
          expectedOutput: "minutes_per_decision=1.6\nrealistic_review=False",
        },
      },
      {
        title: {
          ar: "بطاقة نموذج صادقة وحق اعتراض عملي",
          en: "An honest model card and practical appeal right",
        },
        paragraphs: {
          ar: [
            "بطاقة نموذج لمساعد طلاب عربي تقول: الغرض شرح خطوة خطوة لا حل امتحانات، بيانات تدريب بمصادرها وحدود لهجاتها، أداء بشرائح لهجات ومهام بعينات معلنة، حدود معروفة كهلوسة في مسائل نادرة، استخدامات محظورة كقرارات قبول أو عقاب، ومالك مسؤول وقناة إبلاغ. بطاقة بلا حدود معلنة إعلان تسويقي لا وثيقة شفافية.",
            "وحق الاعتراض: مستخدم رفض قرضه أو حظر حسابه بقرار آلي يستحق سببًا مفهومًا، ومراجعة بشرية حقيقية بصلاحية عكس القرار، ومدة رد معلنة، وتصحيح بيانات خاطئة غذت القرار. صمم الاعتراض بلغة المستخدم ولهجته المفهومة لا بنموذج قانوني معقد.",
          ],
          en: [
            "A model card for an Arabic student assistant says: purpose is step-by-step explanation, not exam solving; training data with sources and dialect limits; performance in dialect and task slices with declared samples; known limits like hallucination on rare problems; prohibited uses like admission or punishment decisions; and a responsible owner with a reporting channel. A card without declared limits is a marketing announcement, not a transparency document.",
            "And appeal rights: a user whose loan was refused or account banned by automated decision deserves an understandable reason, real human review with authority to reverse, a declared response period, and correction of wrong data feeding the decision. Design appeal in the user's understandable language and dialect, not a complex legal form.",
          ],
        },
        table: {
          title: {
            ar: "قرار: درجة إشراف تناسب خطر القرار",
            en: "Decision: oversight degree fitting decision risk",
          },
          headers: {
            ar: ["خطر القرار", "درجة إشراف", "مثال عربي"],
            en: ["Decision risk", "Oversight degree", "Arabic example"],
          },
          rows: [
            {
              cellsAr: [
                "شديد الأثر قليل العدد",
                "إنسان في الحلقة يراجع كل قرار",
                "رفض قرض أو حظر حساب نهائي",
              ],
              cellsEn: [
                "High impact, low volume",
                "Human in the loop reviews each decision",
                "Loan refusal or permanent account ban",
              ],
            },
            {
              cellsAr: [
                "متوسط الخطر كبير الحجم",
                "إنسان على الحلقة بإنذارات وعينات",
                "مرشح محتوى بمراجعة عينات واعتراضات",
              ],
              cellsEn: [
                "Medium risk, large volume",
                "Human on the loop with alarms and samples",
                "Content filter with sample and appeal review",
              ],
            },
            {
              cellsAr: [
                "منخفض الخطر قابل للعكس",
                "آلي بمراقبة شرائح وحق اعتراض",
                "ترتيب توصيات دروس قابلة للتغيير",
              ],
              cellsEn: [
                "Low risk, reversible",
                "Automated with slice monitoring and appeal",
                "Reorderable lesson recommendations",
              ],
            },
            {
              cellsAr: [
                "أي خطر بمراجع بلا وقت وصلاحية",
                "إشراف صوري مرفوض",
                "ختم 300 قرار بدقيقتين لكل",
              ],
              cellsEn: [
                "Any risk with a reviewer lacking time and authority",
                "Nominal oversight, rejected",
                "Stamping 300 decisions at two minutes each",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: شرح مقنع ليس شرحًا صادقًا بالضرورة",
            en: "Warning: a convincing explanation is not necessarily a truthful one",
          },
          body: {
            ar: "اسأل عن وفاء الشرح بسلوك النموذج عند تغيير المدخلات، ولا تستخدم تفسيرًا لاحقًا درعًا ضد حق اعتراض وتصحيح.",
            en: "Ask about explanation fidelity to model behavior under input changes, and do not use post-hoc explanation as a shield against appeal and correction rights.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إنسان في الحلقة بلا وقت وصلاحية",
          en: "Mistake: a human in the loop without time and authority",
        },
        body: {
          ar: "إشراف صوري يحمل المراجع مسؤولية دون سلطة ويخدع المستخدم والمدقق معًا.",
          en: "Nominal oversight burdens the reviewer with responsibility without power and deceives user and auditor alike.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بطاقة نموذج بلا حدود معلنة",
          en: "Mistake: a model card without declared limits",
        },
        body: {
          ar: "بطاقة تسويقية تخفي لهجات ضعيفة واستخدامات محظورة ليست شفافية.",
          en: "A marketing card hiding weak dialects and prohibited uses is not transparency.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تفسير مقنع يغني عن اعتراض وتصحيح",
          en: "Mistake: a convincing explanation replacing appeal and correction",
        },
        body: {
          ar: "المستخدم المتأثر يحتاج عكس قرار خاطئ وتصحيح بيانات، لا قصة شرح جميلة فقط.",
          en: "An affected user needs reversal of a wrong decision and data correction, not only a beautiful explanation story.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بطاقة نموذج من ثمانية بنود",
          en: "Exercise: an eight-item model card",
        },
        prompt: {
          ar: "اكتب بطاقة نموذج لمنتج عربي تتخيله: غرض، بيانات ومصادر، أداء بشرائح، حدود، استخدامات محظورة، إشراف بشري، اعتراض وتصحيح، مالك مسؤول وقناة إبلاغ.",
          en: "Write a model card for an imagined Arabic product: purpose, data and sources, sliced performance, limits, prohibited uses, human oversight, appeal and correction, responsible owner and reporting channel.",
        },
        requirements: {
          ar: ["ثمانية بنود محددة بأرقام وحدود صريحة."],
          en: ["Eight specific items with numbers and explicit limits."],
        },
        hint: {
          ar: "بند الحدود أهم بنود الصدق؛ اكتبه كأن منافسك سيقرأه.",
          en: "The limits item is honesty's core; write it as if a competitor will read it.",
        },
        solution: {
          language: "bash",
          code: "cat > model-card.txt <<'EOF'\npurpose: step-by-step Arabic homework explanation\n data: consented dialect recordings, MSA texts; Maghrebi weak\nperformance: slices by dialect/task with sample sizes\nlimits: hallucination on rare problems; no exam solving\nprohibited: admission, punishment, medical decisions\noversight: human on loop, alarms + sampled review\nappeal: human review, reversal authority, 7-day response\nowner: named team + reporting channel in app\nEOF\ncat model-card.txt",
          explanation: {
            ar: "بطاقة بحدود واستخدامات محظورة وحق اعتراض وثيقة شفافية حقيقية.",
            en: "A card with limits, prohibited uses, and appeal rights is a real transparency document.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم إشرافًا بحسب الخطر",
          en: "Exercise: design oversight by risk",
        },
        prompt: {
          ar: "لمنصة عربية بقرارات حظر حساب ومرشح محتوى وتوصيات دروس، صمم درجة إشراف لكل قرار بوقت مراجعة وصلاحية وقياس جودة.",
          en: "For an Arabic platform with account-ban, content-filter, and lesson-recommendation decisions, design an oversight degree per decision with review time, authority, and quality measurement.",
        },
        requirements: {
          ar: ["ثلاثة قرارات بدرجات ووقت وصلاحية وقياس جودة صريحة."],
          en: [
            "Three decisions with explicit degree, time, authority, and quality measurement.",
          ],
        },
        hint: {
          ar: "قابلية العكس وأثر القرار يحددان الدرجة لا راحة الفريق.",
          en: "Reversibility and decision impact set the degree, not team convenience.",
        },
        solution: {
          language: "bash",
          code: "cat > oversight-design.txt <<'EOF'\naccount ban: human in loop, 15+ min review, reversal authority\ncontent filter: human on loop, alarms + appeals, sampled audit\nrecommendations: automated, slice monitoring, easy user reset\nquality: overturn rate + reviewer agreement measured monthly\nEOF\ncat oversight-design.txt",
          explanation: {
            ar: "إشراف متناسب مع الخطر وقابلية العكس، بقياس جودة لا سرعة ختم.",
            en: "Oversight proportional to risk and reversibility, measuring quality not stamping speed.",
          },
        },
      },
    ],
    takeawaysAr: [
      "إشراف حقيقي وقت ومعلومات وصلاحية إيقاف وعكس.",
      "درجة الإشراف تناسب أثر القرار وقابلية عكسه وحجمه.",
      "بطاقة نموذج بلا حدود معلنة إعلان لا شفافية.",
      "شرح مقنع قد لا يكون صادقًا؛ اسأل عن وفاء الشرح.",
      "حق اعتراض وتصحيح جزء من الشفافية لا زينتها.",
    ],
    takeawaysEn: [
      "Real oversight is time, information, and stop-and-reverse authority.",
      "Oversight degree fits decision impact, reversibility, and volume.",
      "A model card without declared limits is an announcement, not transparency.",
      "A convincing explanation may not be truthful; ask about fidelity.",
      "Appeal and correction rights are part of transparency, not decoration.",
    ],
    glossary: [
      {
        term: "الإشراف البشري (Human Oversight)",
        definition: {
          ar: "مراقبة بشرية ومراجعة وتدخل في قرارات آلية بدرجات.",
          en: "Human monitoring, review, and intervention in automated decisions, in degrees.",
        },
      },
      {
        term: "بطاقة النموذج (Model Card)",
        definition: {
          ar: "وثيقة غرض نموذج وبياناته وأدائه بشرائح وحدوده.",
          en: "A document of model purpose, data, sliced performance, and limits.",
        },
      },
      {
        term: "قابلية التفسير (Explainability)",
        definition: {
          ar: "محاولة شرح سبب قرار نموذج بسمات أو أمثلة أو قواعد.",
          en: "Attempting to explain a model decision by features, examples, or rules.",
        },
      },
      {
        term: "وفاء الشرح (Explanation Fidelity)",
        definition: {
          ar: "مطابقة الشرح لسلوك النموذج الفعلي عند تغيير المدخلات.",
          en: "Explanation matching actual model behavior under input changes.",
        },
      },
      {
        term: "حق الاعتراض (Appeal Right)",
        definition: {
          ar: "حق متأثر بقرار آلي في مراجعة بشرية وتصحيح.",
          en: "An affected person's right to human review and correction of an automated decision.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# وقت مراجعة لكل قرار\nprint(f"minutes_per_decision={8 * 60 / 300:.1f}")',
    quiz: [
      {
        questionAr: "مراجع يختم 300 قرار قرض يوميًا بدقيقتين لكل. الحكم؟",
        questionEn:
          "A reviewer stamps 300 loan decisions daily at two minutes each. Verdict?",
        optionsAr: [
          "إشراف صوري بلا وقت حقيقي رغم وجود إنسان",
          "إشراف مثالي",
          "كفاءة محمودة دائمًا",
          "لا علاقة للوقت بالجودة وهو ما توصي به فرق كثيرة عند ضغط المواعيد",
        ],
        optionsEn: [
          "Nominal oversight without real time despite a human present",
          "Ideal oversight",
          "Always praiseworthy efficiency as commonly happens in similar products on the market",
          "Time is unrelated to quality",
        ],
        answer: 0,
        explanationAr:
          "وقت ومعلومات وصلاحية شروط إشراف حقيقي لا مجرد وجود إنسان.",
        explanationEn:
          "Time, information, and authority are conditions of real oversight, not mere human presence.",
      },
      {
        questionAr: "قرار حظر حساب نهائي يناسبه؟",
        questionEn: "A permanent account-ban decision fits?",
        optionsAr: [
          "آلي كامل بلا اعتراض دون انتظار نتائج اختبارات إضافية مطولة",
          "إنسان في الحلقة بمراجعة وصلاحية عكس وحق اعتراض",
          "مرشح كلمات فقط",
          "تصويت مستخدمين",
        ],
        optionsEn: [
          "Fully automated without appeal without waiting for lengthy additional test results",
          "Human in the loop with review, reversal authority, and appeal right",
          "Word filter only",
          "User vote",
        ],
        answer: 1,
        explanationAr:
          "أثر شديد وقابلية عكس منخفضة يفرضان مراجعة بشرية حقيقية.",
        explanationEn:
          "High impact and low reversibility mandate real human review.",
      },
      {
        questionAr: "بطاقة نموذج صادقة تتضمن حتمًا؟",
        questionEn: "An honest model card necessarily includes?",
        optionsAr: [
          "مديحًا فقط",
          "ألوان هوية",
          "حدودًا معلنة وأداء بشرائح واستخدامات محظورة",
          "أسرار تجارية كلها كخطوة أولى قبل أي مراجعة أعمق للنظام كله",
        ],
        optionsEn: [
          "Only praise",
          "Identity colors",
          "Declared limits, sliced performance, and prohibited uses",
          "All trade secrets as a first step before any deeper system review",
        ],
        answer: 2,
        explanationAr: "الحدود والشرائح والمحظورات قلب الشفافية العملية.",
        explanationEn:
          "Limits, slices, and prohibitions are practical transparency's core.",
      },
      {
        questionAr: "شرح قرار مقنع جدًا يعني؟",
        questionEn: "A very convincing decision explanation means?",
        optionsAr: [
          "سبب حقيقي مثبت دائمًا وهو ما توصي به فرق كثيرة عند ضغط المواعيد",
          "لا حاجة لاعتراض",
          "قرار صحيح حتمًا",
          "قد يكون تقريبًا لاحقًا؛ يلزم فحص وفاء وحق اعتراض",
        ],
        optionsEn: [
          "Always a proven real reason",
          "No need for appeal",
          "Certainly a correct decision as a first step before any deeper system review following common practice across the field today",
          "It may be a post-hoc approximation; fidelity check and appeal right are needed",
        ],
        answer: 3,
        explanationAr:
          "الإقناع والصدق شيئان مختلفان في تفسيرات النماذج الضخمة.",
        explanationEn:
          "Convincingness and truthfulness differ in huge-model explanations.",
      },
    ],
  },
  {
    slug: "labor-environment-and-society",
    titleAr:
      "العمل والبيئة والمجتمع (Labor, Environment, Society): كلفة لا تظهر في فاتورة الحوسبة",
    titleEn:
      "Labor, Environment, and Society: Costs That Do Not Appear on the Compute Bill",
    summaryAr:
      "خلف كل نموذج عمال وسم ومراجعة محتوى، وطاقة وماء ومراكز بيانات، ووظائف تتغير ومهارات تتبدل. تتعلم حساب كلفة بيئية تقريبية بأرقام معلنة الافتراضات، وتقييم أثر عمل بصدق دون تهويل أو إنكار، ومسؤولية منتج عربي تجاه عمال بياناته ومجتمعه المحلي.",
    summaryEn:
      "Behind every model are annotation and content-review workers, energy, water, and data centers, and changing jobs and skills. You learn to compute approximate environmental cost with declared assumptions, assess labor impact honestly without hype or denial, and an Arabic product's responsibility toward its data workers and local community.",
    duration: "70 دقيقة",
    source: "https://arxiv.org/abs/1906.02243",
    prerequisitesAr: ["درس أخلاقيات البيانات ودروس الوحدة الثالثة السابقة."],
    prerequisitesEn: [
      "The data-ethics lesson and previous unit-three lessons.",
    ],
    objectivesAr: [
      "وصف سلسلة عمل بشرية خلف نماذج الذكاء الاصطناعي.",
      "حساب طاقة تقريبية لاستخدام واسع بافتراضات معلنة.",
      "تقييم أثر وظيفي بتوازن: إحلال وتعزيز ومهام جديدة.",
      "شرح تركيز قوة حوسبة وبيانات وأثره على المنافسة والمجتمع.",
      "بناء التزامات منتج عملية تجاه عمال وبيئة ومجتمع محلي.",
    ],
    objectivesEn: [
      "Describe the human labor chain behind AI models.",
      "Compute approximate energy for wide use with declared assumptions.",
      "Assess job impact in balance: substitution, augmentation, new tasks.",
      "Explain compute and data power concentration and its effect on competition and society.",
      "Build practical product commitments toward workers, environment, and local community.",
    ],
    explanationAr: [
      "العمل البشري خلف النموذج واسع ومخفي غالبًا: موسّمو بيانات، ومراجعو محتوى مؤذٍ، ومقيّمو إجابات لضبط التفضيلات، وفنيو مراكز بيانات. تقارير موثقة أظهرت أجورًا متدنية وتعرضًا نفسيًا قاسيًا في أجزاء من سلاسل توريد عالمية، خاصة مراجعة محتوى عنيف. منتج مسؤول يسأل مورديه عن أجر وحدود تعرض ودعم نفسي وشفافية طبيعة عمل، ويدرج ذلك في عقود لا في بيانات علاقات عامة، لأن كلفة إنسانية مدفوعة من آخرين لا تختفي بتجاهلها.",
      "البيئة كلفة حقيقية ومتفاوتة جدًا بحسب نموذج وطاقة وموقع. تدريب نموذج ضخم يستهلك طاقة كبيرة مرة، واستدلال (Inference) مليارات الاستعلامات يستهلك طاقة مستمرة قد تفوق التدريب تراكميًا. أرقام دقيقة لكل منتج غالبًا غير معلنة، فاحسب تقريبيًا بافتراضات صريحة ولا تقدم تقديرًا كحقيقة. واختيارات عملية تخفض الكلفة: نموذج أصغر كافٍ للمهمة، وتخزين مؤقت، وتقليل استعلامات زائدة، وطاقة أنظف حيث أمكن، وقياس فعلي لا شعارات خضراء.",
      "أثر الوظائف محل نقاش حقيقي ويجب عرضه بتوازن: مهام روتينية قابلة للإحلال فعلًا، ومهام تعزز بإنتاجية أعلى، ومهام جديدة تظهر في إشراف وتقييم وتكامل. حجم وسرعة التغير يختلفان بمهنة وبلد وتنظيم، والتوقعات القاطعة في أي اتجاه تتجاوز الأدلة غالبًا. سؤال المنتج المسؤول عملي: كيف نعيد تأهيل متأثرين، ونصمم تعزيزًا لا إحلالًا حيث يخدم الجودة، ونوزع مكاسب إنتاجية بعدل أوسع من ملاك رأس المال وحدهم؟ وتركيز حوسبة وبيانات لدى شركات قليلة يطرح أسئلة منافسة وسيادة رقمية تهم بلدانًا عربية تبني قدرات محلية.",
    ],
    explanationEn: [
      "Human labor behind models is wide and often hidden: data annotators, harmful-content reviewers, answer raters for preference tuning, and data-center technicians. Documented reports showed low wages and harsh psychological exposure in parts of global supply chains, especially violent-content review. A responsible product asks suppliers about pay, exposure limits, psychological support, and work-nature transparency, putting it in contracts not public-relations statements, because human cost paid by others does not vanish by ignoring it.",
      "Environment is a real cost varying greatly by model, energy, and location. Training a huge model consumes large energy once, and inference over billions of queries consumes continuous energy that may cumulatively exceed training. Precise per-product numbers are often undisclosed, so compute approximately with explicit assumptions and never present an estimate as fact. Practical choices reduce cost: a smaller sufficient model, caching, fewer redundant queries, cleaner energy where possible, and actual measurement not green slogans.",
      "Job impact is genuine debate to present in balance: routine tasks truly substitutable, tasks augmented with higher productivity, and new tasks appearing in oversight, evaluation, and integration. Change size and speed differ by profession, country, and regulation, and categorical predictions in either direction usually exceed evidence. The responsible product question is practical: how do we retrain affected people, design augmentation not substitution where it serves quality, and distribute productivity gains more fairly than capital owners alone? Compute and data concentration among few companies raises competition and digital-sovereignty questions mattering to Arab countries building local capacity.",
    ],
    sections: [
      {
        title: {
          ar: "حساب تقريبي معلن الافتراضات: طاقة الاستعلامات",
          en: "Approximate computation with declared assumptions: query energy",
        },
        paragraphs: {
          ar: [
            "افتراض تعليمي صريح: استعلام واحد يستهلك 0.3 واط ساعة تقريبًا في سيناريو افتراضي، وهو رقم توضيحي لا قياس منتج حقيقي، والواقع يتفاوت بشدة بحسب نموذج وعتاد وطول إجابة. احسب طاقة عشرة آلاف استعلام ومليون استعلام لترى أثر الحجم، ثم ناقش ما المعلومات التي تطلبها من مزود فعلي قبل أي ادعاء بيئي.",
            "الدرس المنهجي أهم من الرقم: افتراض معلن وحساب شفاف وحدود واضحة، مقابل رقم أخضر مبهر بلا مصدر.",
          ],
          en: [
            "An explicit teaching assumption: one query consumes about 0.3 watt-hours in a hypothetical scenario, an illustrative number not a real product measurement, with reality varying sharply by model, hardware, and answer length. Compute energy for ten thousand and one million queries to see scale's effect, then discuss what information you demand from an actual provider before any environmental claim.",
            "The methodological lesson outranks the number: declared assumption, transparent computation, clear limits, versus a dazzling green number without source.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# طاقة تقريبية بافتراض تعليمي معلن: 0.3 واط ساعة للاستعلام\nwh_per_query = 0.3\nfor queries in [10_000, 1_000_000]:\n    kwh = queries * wh_per_query / 1000\n    print(f"queries={queries} energy_kwh={kwh:.1f}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق يعلن الافتراض التعليمي. (2) واط ساعة لكل استعلام. (3) حجما استخدام. (4) تحويل إلى كيلوواط ساعة. (5) طباعة: عشرة آلاف استعلام 3.0 كيلوواط ساعة، ومليون 300.0. الحجم يحول كلفة فردية صغيرة إلى كلفة منظومة تستحق قياسًا وتصميمًا واعيًا.",
            en: "Line by line: (1) comment declaring the teaching assumption. (2) watt-hours per query. (3) two usage volumes. (4) convert to kilowatt-hours. (5) print: ten thousand queries 3.0 kWh, one million 300.0. Scale turns small individual cost into system cost deserving measurement and conscious design.",
          },
          expectedOutput:
            "queries=10000 energy_kwh=3.0\nqueries=1000000 energy_kwh=300.0",
        },
      },
      {
        title: {
          ar: "التزامات عملية لمنتج عربي مسؤول",
          en: "Practical commitments for a responsible Arabic product",
        },
        paragraphs: {
          ar: [
            "التزامات قابلة للتدقيق: عقود موردي بيانات بأجر عادل وحدود تعرض ودعم نفسي، وقياس طاقة فعلي أو تقدير معلن الافتراضات ينشر دوريًا، واختيار نموذج أصغر كافٍ حيث تسمح الجودة، وخطة إعادة تأهيل لموظفين تتغير مهامهم، ودعم قدرات عربية محلية ببيانات مرخصة وتدريب مهندسين محليين. كل التزام بمالك وموعد ومؤشر، وإلا كان شعارًا.",
            "والمجتمع المحلي حول مراكز البيانات له حقوق أسئلة عن ماء وطاقة ووظائف محلية وضجيج؛ منتج يشتري حوسبة سحابية يشارك في هذه السلسلة باختيارات مورده وشفافيته.",
          ],
          en: [
            "Auditable commitments: data-supplier contracts with fair pay, exposure limits, and psychological support; actual energy measurement or declared-assumption estimates published periodically; choosing a smaller sufficient model where quality allows; retraining plans for employees whose tasks change; and supporting local Arabic capacity with licensed data and local engineer training. Every commitment with owner, date, and indicator, or it is a slogan.",
            "Local communities around data centers have rights to questions about water, energy, local jobs, and noise; a product buying cloud compute participates in this chain through supplier choices and transparency.",
          ],
        },
        table: {
          title: {
            ar: "قرار: كلفة مجتمعية واستجابة منتج عملية",
            en: "Decision: societal cost and practical product response",
          },
          headers: {
            ar: ["الكلفة", "من يتحملها غالبًا", "استجابة قابلة للتدقيق"],
            en: ["Cost", "Who usually bears it", "Auditable response"],
          },
          rows: [
            {
              cellsAr: [
                "وسم ومراجعة محتوى مؤذٍ",
                "عمال بيانات في سلاسل توريد",
                "عقود أجر عادل وحدود تعرض ودعم نفسي",
              ],
              cellsEn: [
                "Annotation and harmful-content review",
                "Data workers in supply chains",
                "Fair-pay contracts, exposure limits, psychological support",
              ],
            },
            {
              cellsAr: [
                "طاقة تدريب واستدلال",
                "بيئة ومجتمعات مراكز بيانات",
                "قياس معلن ونموذج أصغر كافٍ وطاقة أنظف",
              ],
              cellsEn: [
                "Training and inference energy",
                "Environment and data-center communities",
                "Declared measurement, smaller sufficient model, cleaner energy",
              ],
            },
            {
              cellsAr: [
                "تغير مهام ووظائف",
                "موظفون بمهام روتينية",
                "إعادة تأهيل وتصميم تعزيز وتوزيع مكاسب",
              ],
              cellsEn: [
                "Changing tasks and jobs",
                "Employees in routine tasks",
                "Retraining, augmentation design, gain distribution",
              ],
            },
            {
              cellsAr: [
                "تركيز حوسبة وبيانات",
                "منافسون وبلدان بلا قدرات محلية",
                "بيانات مرخصة وقدرات عربية محلية وشفافية",
              ],
              cellsEn: [
                "Compute and data concentration",
                "Competitors and countries without local capacity",
                "Licensed data, local Arabic capacity, transparency",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: تقدير معلن الافتراضات أصدق من رقم مبهر",
            en: "Note: a declared-assumption estimate is more honest than a dazzling number",
          },
          body: {
            ar: "في الطاقة والوظائف معًا، اعرض افتراضاتك وحدودك ومصادرك؛ اليقين الزائف في أي اتجاه يضر قرارات حقيقية.",
            en: "In energy and jobs alike, show assumptions, limits, and sources; false certainty in either direction harms real decisions.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: كلفة بشرية مخفية لا تحسب",
          en: "Mistake: hidden human cost does not count",
        },
        body: {
          ar: "أجر متدن وتعرض قاس لعمال بيانات كلفة منتجك وإن دفعها آخرون بعيدون.",
          en: "Low pay and harsh exposure for data workers are your product's cost even if distant others pay it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: رقم بيئي بلا افتراضات ومصدر",
          en: "Mistake: an environmental number without assumptions and source",
        },
        body: {
          ar: "طاقة الاستعلام تتفاوت بشدة؛ ادعاء بلا نموذج وعتاد وطول إجابة تسويق أخضر.",
          en: "Query energy varies sharply; a claim without model, hardware, and answer length is green marketing.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: توقعات وظائف قاطعة في أي اتجاه",
          en: "Mistake: categorical job predictions in either direction",
        },
        body: {
          ar: "إحلال وتعزيز ومهام جديدة تحدث معًا بتفاوت مهنة وبلد؛ اعرض أدلة وحدودها.",
          en: "Substitution, augmentation, and new tasks happen together, varying by profession and country; show evidence and its limits.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احسب بافتراضاتك المعلنة",
          en: "Exercise: compute with your declared assumptions",
        },
        prompt: {
          ar: "منتج عربي بمليون استعلام شهريًا. افترض طاقة استعلام بين 0.1 و1 واط ساعة واحسب مدى طاقة شهريًا، واكتب ما تطلبه من مزود لتحويل المدى إلى قياس فعلي.",
          en: "An Arabic product with one million monthly queries. Assume query energy between 0.1 and 1 watt-hour, compute a monthly energy range, and write what you demand from a provider to turn range into actual measurement.",
        },
        requirements: {
          ar: ["مدى محسوب وافتراضات معلنة وأسئلة مزود محددة."],
          en: [
            "Computed range, declared assumptions, and specific provider questions.",
          ],
        },
        hint: {
          ar: "المدى الصادق أفضل من رقم وحيد زائف الدقة.",
          en: "An honest range beats a single falsely precise number.",
        },
        solution: {
          language: "python",
          code: '# مدى طاقة شهري بافتراضات معلنة\nqueries = 1_000_000\nfor wh in [0.1, 1.0]:\n    print(f"wh_per_query={wh} monthly_kwh={queries * wh / 1000:.0f}")',
          explanation: {
            ar: "المدى 100 إلى 1000 كيلوواط ساعة شهريًا بافتراضات تعليمية؛ قياس فعلي يحتاج نموذجًا وعتادًا وطول إجابة ومصدر طاقة من المزود.",
            en: "Range 100 to 1000 kWh monthly under teaching assumptions; actual measurement needs model, hardware, answer length, and energy source from the provider.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: التزامات قابلة للتدقيق",
          en: "Exercise: auditable commitments",
        },
        prompt: {
          ar: "اكتب أربعة التزامات لمنتج عربي: عمال بيانات، طاقة، إعادة تأهيل، قدرات محلية. لكل التزام مالك وموعد ومؤشر قياس.",
          en: "Write four commitments for an Arabic product: data workers, energy, retraining, local capacity. For each, an owner, date, and measurement indicator.",
        },
        requirements: {
          ar: ["أربعة التزامات بمالك وموعد ومؤشر صريحة."],
          en: ["Four commitments with explicit owner, date, and indicator."],
        },
        hint: {
          ar: "التزام بلا مؤشر وموعد شعار؛ اجعله قابلًا لأن يفشل علنًا.",
          en: "A commitment without indicator and date is a slogan; make it able to fail publicly.",
        },
        solution: {
          language: "bash",
          code: "cat > commitments.txt <<'EOF'\ndata workers: fair-pay contract clause, owner ops, audit in 6 months\nenergy: publish measured/estimated kWh quarterly, owner platform\nretraining: affected staff plan with hours budget, owner HR, 1 year\nlocal capacity: licensed Arabic data + 4 local engineer trainees yearly\nEOF\ncat commitments.txt",
          explanation: {
            ar: "التزامات بمالك وموعد ومؤشر تتحول من علاقات عامة إلى إدارة قابلة للمساءلة.",
            en: "Commitments with owner, date, and indicator turn public relations into accountable management.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عمال وسم ومراجعة محتوى كلفة بشرية حقيقية خلف كل نموذج.",
      "طاقة الاستدلال بالحجم قد تفوق التدريب تراكميًا وتقاس بافتراضات معلنة.",
      "أثر الوظائف إحلال وتعزيز ومهام جديدة معًا بتفاوت سياق.",
      "تركيز حوسبة وبيانات أسئلة منافسة وسيادة رقمية عربية.",
      "التزامات بمالك وموعد ومؤشر وحدها قابلة للتدقيق.",
    ],
    takeawaysEn: [
      "Annotation and content-review workers are a real human cost behind every model.",
      "Inference energy at scale may cumulatively exceed training and is measured with declared assumptions.",
      "Job impact is substitution, augmentation, and new tasks together, varying by context.",
      "Compute and data concentration raises competition and Arab digital-sovereignty questions.",
      "Only commitments with owner, date, and indicator are auditable.",
    ],
    glossary: [
      {
        term: "عامل بيانات (Data Worker)",
        definition: {
          ar: "إنسان يوسم بيانات أو يراجع محتوى أو يقيم إجابات.",
          en: "A human annotating data, reviewing content, or rating answers.",
        },
      },
      {
        term: "الاستدلال (Inference)",
        definition: {
          ar: "تشغيل نموذج مدرب لإنتاج إجابات لاستعلامات حقيقية.",
          en: "Running a trained model to produce answers for real queries.",
        },
      },
      {
        term: "الإحلال والتعزيز (Substitution and Augmentation)",
        definition: {
          ar: "استبدال مهام بشرية أو رفع إنتاجيتها بمساعدة آلية.",
          en: "Replacing human tasks or raising their productivity with machine help.",
        },
      },
      {
        term: "السيادة الرقمية (Digital Sovereignty)",
        definition: {
          ar: "قدرة بلد على بناء وحكم بنيته وبياناته الرقمية.",
          en: "A country's ability to build and govern its digital infrastructure and data.",
        },
      },
      {
        term: "التزام قابل للتدقيق (Auditable Commitment)",
        definition: {
          ar: "وعد بمالك وموعد ومؤشر يمكن فحص تحققه.",
          en: "A promise with owner, date, and indicator whose fulfillment can be checked.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# طاقة مليون استعلام بافتراض تعليمي\nprint(f"energy_kwh={1_000_000 * 0.3 / 1000:.1f}")',
    quiz: [
      {
        questionAr: "كلفة بشرية مخفية خلف النماذج تشمل؟",
        questionEn: "Hidden human cost behind models includes?",
        optionsAr: [
          "وسم بيانات ومراجعة محتوى مؤذٍ وتقييم إجابات",
          "ألوان واجهات",
          "أسماء منتجات",
          "عدد اجتماعات",
        ],
        optionsEn: [
          "Data annotation, harmful-content review, and answer rating",
          "Interface colors",
          "Product names",
          "Meeting counts",
        ],
        answer: 0,
        explanationAr: "سلسلة عمل بشرية واسعة تسبق كل نموذج وترافقه.",
        explanationEn:
          "A wide human labor chain precedes and accompanies every model.",
      },
      {
        questionAr: "طاقة مليون استعلام بافتراض 0.3 واط ساعة لكل؟",
        questionEn:
          "Energy of one million queries assuming 0.3 watt-hours each?",
        optionsAr: [
          "3 كيلوواط ساعة كخطوة أولى قبل أي مراجعة أعمق للنظام كله",
          "300 كيلوواط ساعة بافتراض تعليمي معلن",
          "صفر",
          "لا تحسب أبدًا",
        ],
        optionsEn: [
          "3 kilowatt-hours as a first step before any deeper system review",
          "300 kilowatt-hours under a declared teaching assumption",
          "Zero",
          "Never computable",
        ],
        answer: 1,
        explanationAr:
          "مليون في 0.3 واط ساعة يساوي 300 كيلوواط ساعة، والافتراض تعليمي لا قياس منتج.",
        explanationEn:
          "One million times 0.3 watt-hours equals 300 kWh, and the assumption is teaching, not product measurement.",
      },
      {
        questionAr: "عرض أثر وظائف بصدق يعني؟",
        questionEn: "Honestly presenting job impact means?",
        optionsAr: [
          "إحلال كامل مؤكد",
          "لا أثر إطلاقًا",
          "إحلال وتعزيز ومهام جديدة معًا بتفاوت مهنة وبلد وحدود أدلة",
          "توقع قاطع واحد",
        ],
        optionsEn: [
          "Certain total substitution",
          "No impact at all",
          "Substitution, augmentation, and new tasks together, varying by profession and country, with evidence limits",
          "One categorical prediction",
        ],
        answer: 2,
        explanationAr:
          "الأدلة تدعم صورة مختلطة متفاوتة لا يقينًا في اتجاه واحد.",
        explanationEn:
          "Evidence supports a mixed varying picture, not certainty in one direction.",
      },
      {
        questionAr: "التزام مسؤول قابل للتدقيق يحتاج؟",
        questionEn: "An auditable responsible commitment needs?",
        optionsAr: [
          "شعارًا جميلًا دون انتظار نتائج اختبارات إضافية مطولة",
          "بيانًا صحفيًا",
          "نية حسنة",
          "مالكًا وموعدًا ومؤشر قياس",
        ],
        optionsEn: [
          "A beautiful slogan without waiting for lengthy additional test results",
          "A press release",
          "Good intentions",
          "An owner, date, and measurement indicator",
        ],
        answer: 3,
        explanationAr: "قابلية الفشل العلني هي ما يميز الالتزام عن الشعار.",
        explanationEn:
          "Ability to fail publicly distinguishes commitment from slogan.",
      },
    ],
  },
  {
    slug: "regulation-and-standards-eu-ai-act-nist",
    titleAr:
      "التنظيم والمعايير (Regulation and Standards): قانون الاتحاد الأوروبي وإطار NIST بلا ادعاء قانوني",
    titleEn:
      "Regulation and Standards: The EU AI Act and NIST Framework Without Legal Pretension",
    summaryAr:
      "نظرة تعليمية مؤرخة حتى نهاية عام 2026 على قانون الذكاء الاصطناعي في الاتحاد الأوروبي (EU AI Act) بمنهج المخاطر، وإطار إدارة مخاطر الذكاء الاصطناعي من NIST (AI RMF) بوظائفه الأربع، ومعايير ISO ذات الصلة. هذا الدرس تعليمي لا استشارة قانونية، والقوانين تتغير وتختلف ببلد وقطاع، فالمصدر الرسمي ومختص قانوني هما المرجع عند قرار حقيقي.",
    summaryEn:
      "A dated educational overview, as of end of 2026, of the EU AI Act's risk-based approach, NIST's AI Risk Management Framework with its four functions, and related ISO standards. This lesson is educational, not legal advice, and laws change and differ by country and sector, so official sources and a legal specialist are the reference for real decisions.",
    duration: "75 دقيقة",
    source: "https://www.nist.gov/itl/ai-risk-management-framework",
    prerequisitesAr: ["دروس الوحدات السابقة في مخاطر وحوكمة وتقييم."],
    prerequisitesEn: [
      "Previous units' lessons on risk, governance, and evaluation.",
    ],
    objectivesAr: [
      "شرح منهج المخاطر في قانون الاتحاد الأوروبي وفئاته العامة.",
      "وصف وظائف NIST AI RMF الأربع: حوكمة وخريطة وقياس وإدارة.",
      "التمييز بين قانون ملزم وإطار طوعي ومعيار شهادة.",
      "تطبيق تصنيف خطر أولي على منتج عربي يبيع لأوروبا افتراضيًا.",
      "معرفة حدود هذا الدرس ومتى تستشير مختصًا قانونيًا.",
    ],
    objectivesEn: [
      "Explain the EU AI Act risk approach and its general categories.",
      "Describe NIST AI RMF's four functions: govern, map, measure, manage.",
      "Distinguish binding law, voluntary framework, and certification standard.",
      "Apply initial risk classification to an Arabic product hypothetically selling to Europe.",
      "Know this lesson's limits and when to consult a legal specialist.",
    ],
    explanationAr: [
      "تنبيه منهجي أولًا: هذا الدرس تعليمي مؤرخ حتى نهاية عام 2026، لا استشارة قانونية، وتفاصيل التطبيق والمواعيد والاستثناءات تتغير وتختلف ببلد وقطاع ومنتج. قانون الذكاء الاصطناعي في الاتحاد الأوروبي (EU AI Act) أول إطار قانوني شامل واسع، دخل حيز النفاذ عام 2024 ويطبق على مراحل زمنية متدرجة تمتد سنوات، فيجب فحص الجدول الرسمي الحالي عند أي قرار. منهجه قائم على المخاطر (Risk-Based): ممارسات محظورة في أعلى الخطر، والتزامات صارمة لأنظمة عالية الخطر في مجالات كتوظيف وتعليم وائتمان وإنفاذ قانون، وشفافية لأنظمة تتفاعل مع بشر أو تولد محتوى، وحد أدنى لخطر منخفض.",
      "إطار NIST لإدارة مخاطر الذكاء الاصطناعي (AI RMF) الأمريكي إطار طوعي لا قانون، صدرت نسخته الأولى عام 2023 وله ملف للذكاء التوليدي لاحقًا. وظائفه الأربع: الحوكمة (Govern) سياسات ومسؤوليات وثقافة، والخريطة (Map) سياق ومخاطر ومتأثرون، والقياس (Measure) تقييم كمي ونوعي، والإدارة (Manage) أولويات ومعالجة ومراقبة. قيمته لمنتج عربي أنه هيكل إدارة عملي تستعيره دون أن يكون ملزمًا قانونيًا بذاته، ويتكامل مع معايير ISO لإدارة الذكاء الاصطناعي والجودة والأمن بوصفها أطر شهادة وتنظيم داخلي.",
      "الفرق العملي: القانون الملزم يفرض التزامات وعقوبات في نطاقه الجغرافي والقطاعي، والإطار الطوعي يرشد إدارة جيدة دون عقوبة ذاتية، والمعيار قد يصبح شرط سوق أو شهادة تعاقدية. منتج عربي يبيع لمستخدمين في أوروبا قد يدخل نطاق القانون الأوروبي ولو مقره خارجها، ومنتج محلي صرف قد تحكمه قوانين بلده القطاعية في بيانات ومستهلك ومهن منظمة. لا تخمن نطاقك؛ وثّق منتجك ومتأثريه واستشر مختصًا قبل إطلاق عالي الخطر.",
    ],
    explanationEn: [
      "A methodological warning first: this lesson is educational, dated as of end of 2026, not legal advice, and application details, dates, and exceptions change and differ by country, sector, and product. The EU AI Act is the first broad comprehensive legal framework, entering into force in 2024 with phased application over years, so check the current official schedule for any decision. Its approach is risk-based: prohibited practices at the highest risk, strict obligations for high-risk systems in areas like employment, education, credit, and law enforcement, transparency for systems interacting with humans or generating content, and a minimum for low risk.",
      "NIST's AI Risk Management Framework is a voluntary US framework, not law, with version 1.0 in 2023 and a later generative-AI profile. Its four functions: Govern (policies, responsibilities, culture), Map (context, risks, affected people), Measure (quantitative and qualitative evaluation), and Manage (priorities, treatment, monitoring). Its value for an Arabic product is a practical management structure to borrow without itself being legally binding, complementing ISO standards for AI management, quality, and security as certification and internal-organization frameworks.",
      "The practical difference: binding law imposes obligations and penalties within its geographic and sectoral scope, a voluntary framework guides good management without its own penalty, and a standard may become a market condition or contractual certification. An Arabic product selling to users in Europe may enter EU law scope even if headquartered outside it, and a purely local product may be governed by its country's sectoral data, consumer, and regulated-profession laws. Do not guess your scope; document your product and affected people and consult a specialist before a high-risk launch.",
    ],
    sections: [
      {
        title: {
          ar: "تدقيق عملي: تصنيف خطر أولي تعليمي",
          en: "Worked audit: an educational initial risk classification",
        },
        paragraphs: {
          ar: [
            "ثلاثة منتجات افتراضية: مساعد واجبات يشرح خطوة خطوة، ونظام فرز سير ذاتية لتوظيف، ومساعد محادثة يولد صورًا تسويقية. تصنيف تعليمي أولي بمنهج مخاطر: الأول خطر محدود مع شفافية وإشراف، والثاني عالي الخطر محتمل لارتباطه بتوظيف وفرص حياة، والثالث شفافية محتوى مولد وحقوق صورة. هذا تدريب تفكير لا حكم قانوني؛ تصنيف حقيقي يحتاج نص قانون ومختصًا وسياق منتج كاملًا.",
            "الكود التالي يسجل تصنيفًا تعليميًا ويطبع التزامًا عامًا مقابلًا، لتتعلم شكل التفكير لا لتستبدل استشارة.",
          ],
          en: [
            "Three hypothetical products: a step-by-step homework assistant, a CV-screening hiring system, and a chat assistant generating marketing images. An educational initial risk classification: the first limited risk with transparency and oversight, the second potentially high-risk tied to employment and life opportunities, the third generated-content transparency and image rights. This is thinking training, not a legal verdict; real classification needs legal text, a specialist, and full product context.",
            "The code below records an educational classification and prints a corresponding general obligation, teaching the thinking shape, not replacing consultation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تصنيف خطر تعليمي أولي: ليس حكمًا قانونيًا\nproducts = [\n    ("مساعد واجبات خطوة خطوة", "محدود", "شفافية وإشراف وتقييم لهجات"),\n    ("فرز سير ذاتية لتوظيف", "عالٍ محتمل", "توثيق وتقييم عدالة وإشراف بشري صارم"),\n    ("صور تسويقية مولدة", "شفافية محتوى", "إفصاح توليد وحقوق صورة ورضا"),\n]\nfor name, level, duty in products:\n    print(f"{name}: risk={level} duty={duty}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق يحذر من الحكم القانوني. (2-6) ثلاثة منتجات بمستوى خطر والتزام عام. (7-8) طباعة التصنيف: فرز التوظيف وحده عالي الخطر محتمل لأن أثره فرص حياة، والباقي شفافية وإشراف. السياق والغرض يحددان الخطر لا اسم التقنية.",
            en: "Line by line: (1) comment warning against legal verdict. (2–6) three products with risk level and general duty. (7–8) print classification: only hiring screening is potentially high-risk because it affects life opportunities; the rest is transparency and oversight. Context and purpose set risk, not the technology's name.",
          },
          expectedOutput:
            "مساعد واجبات خطوة خطوة: risk=محدود duty=شفافية وإشراف وتقييم لهجات\nفرز سير ذاتية لتوظيف: risk=عالٍ محتمل duty=توثيق وتقييم عدالة وإشراف بشري صارم\nصور تسويقية مولدة: risk=شفافية محتوى duty=إفصاح توليد وحقوق صورة ورضا",
        },
      },
      {
        title: {
          ar: "NIST AI RMF هيكل إدارة تستعيره اليوم",
          en: "NIST AI RMF as a management structure to borrow today",
        },
        paragraphs: {
          ar: [
            "طبق الوظائف الأربع على منتجك: حوكمة بمالك مسؤول وسياسة مكتوبة، خريطة بمتأثرين ومخاطر مصنفة من وحدات سابقة، قياس بتقييم شرائح وفريق أحمر وبوابات، إدارة بأولويات وإصلاح ومراقبة وحوادث. هذا الهيكل يجمع الكورس كله في نظام إدارة واحد، ويجهزك لأي قانون أو معيار يطلب أدلة موثقة بدل ادعاءات.",
            "ووثق كل وظيفة بوثائق حية تراجع دوريًا؛ إطار يملأ مرة لشهادة ثم ينسى لا يدير خطرًا ولا يقنع مدققًا جادًا.",
          ],
          en: [
            "Apply the four functions to your product: govern with a responsible owner and written policy, map with affected people and classified risks from previous units, measure with sliced evaluation, red teaming, and gates, manage with priorities, fixes, monitoring, and incidents. This structure gathers the whole course into one management system and prepares you for any law or standard demanding documented evidence instead of claims.",
            "Document each function in living documents reviewed periodically; a framework filled once for a certificate then forgotten manages no risk and convinces no serious auditor.",
          ],
        },
        table: {
          title: {
            ar: "قرار: قانون أم إطار أم معيار؟",
            en: "Decision: law, framework, or standard?",
          },
          headers: {
            ar: ["النوع", "قوته", "مثال واستخدام"],
            en: ["Type", "Its force", "Example and use"],
          },
          rows: [
            {
              cellsAr: [
                "قانون ملزم",
                "التزامات وعقوبات في نطاقه",
                "قانون الاتحاد الأوروبي بمنهج مخاطر ومراحل تطبيق",
              ],
              cellsEn: [
                "Binding law",
                "Obligations and penalties in its scope",
                "EU AI Act, risk-based with phased application",
              ],
            },
            {
              cellsAr: [
                "إطار طوعي",
                "إرشاد إدارة دون عقوبة ذاتية",
                "NIST AI RMF: حوكمة وخريطة وقياس وإدارة",
              ],
              cellsEn: [
                "Voluntary framework",
                "Management guidance without its own penalty",
                "NIST AI RMF: govern, map, measure, manage",
              ],
            },
            {
              cellsAr: [
                "معيار شهادة",
                "شرط سوق أو تعاقد محتمل",
                "معايير ISO لإدارة ذكاء اصطناعي وجودة وأمن",
              ],
              cellsEn: [
                "Certification standard",
                "Possible market or contract condition",
                "ISO standards for AI management, quality, security",
              ],
            },
            {
              cellsAr: [
                "سياسة داخلية",
                "التزام منظمة ذاتي قابل للتدقيق",
                "سياسة منتجك بمالك ومراجعة دورية",
              ],
              cellsEn: [
                "Internal policy",
                "Self-imposed auditable organizational commitment",
                "Your product policy with owner and periodic review",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: هذا الدرس ليس استشارة قانونية",
            en: "Warning: this lesson is not legal advice",
          },
          body: {
            ar: "معلومات مؤرخة حتى نهاية 2026 لأغراض تعليمية؛ قبل قرار إطلاق أو امتثال حقيقي راجع المصدر الرسمي الحالي واستشر مختصًا قانونيًا في بلدك وقطاعك.",
            en: "Information dated as of end of 2026 for educational purposes; before a real launch or compliance decision, check the current official source and consult a legal specialist in your country and sector.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار إطار طوعي قانونًا أو العكس",
          en: "Mistake: treating a voluntary framework as law or vice versa",
        },
        body: {
          ar: "NIST يرشد إدارة جيدة، والقانون الملزم يفرض عقوبات في نطاقه؛ الخلط يفسد قرارات امتثال.",
          en: "NIST guides good management; binding law imposes penalties in its scope; confusion corrupts compliance decisions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تصنيف خطر باسم التقنية لا بالسياق",
          en: "Mistake: classifying risk by technology name, not context",
        },
        body: {
          ar: "نموذج نفسه شرح واجبات أو فرز توظيف خطران مختلفان تمامًا؛ الغرض والمتأثرون يحددان.",
          en: "The same model explaining homework or screening hiring carries entirely different risk; purpose and affected people decide.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الاعتماد على ذاكرة قانونية قديمة",
          en: "Mistake: relying on old legal memory",
        },
        body: {
          ar: "مواعيد تطبيق واستثناءات تتغير؛ المصدر الرسمي الحالي والمختص مرجع قرار حقيقي.",
          en: "Application dates and exceptions change; current official source and a specialist reference real decisions.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خريطة NIST لمنتجك",
          en: "Exercise: a NIST map for your product",
        },
        prompt: {
          ar: "لمنتج عربي تتخيله، اكتب بندين عمليين لكل وظيفة من وظائف NIST الأربع، بمالك ودليل موثق لكل بند.",
          en: "For an imagined Arabic product, write two practical items per NIST function, with an owner and documented evidence per item.",
        },
        requirements: {
          ar: ["ثمانية بنود موزعة على الوظائف الأربع بمالكين وأدلة."],
          en: [
            "Eight items across the four functions with owners and evidence.",
          ],
        },
        hint: {
          ar: "اربط كل وظيفة بدرس سابق: خريطة بمتأثرين، قياس ببوابات، إدارة بحوادث.",
          en: "Link each function to a previous lesson: map to stakeholders, measure to gates, manage to incidents.",
        },
        solution: {
          language: "bash",
          code: "cat > nist-map.txt <<'EOF'\ngovern: named owner + written AI policy, reviewed quarterly\nmap: stakeholder map + classified risk register\nmeasure: dialect slice evaluation + red-team gates\nmanage: prioritized fixes, incident log, re-measurement dates\nEOF\ncat nist-map.txt",
          explanation: {
            ar: "هيكل NIST يجمع مهارات الكورس في نظام إدارة واحد قابل للتدقيق.",
            en: "The NIST structure gathers course skills into one auditable management system.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تصنيف أولي مع حدوده",
          en: "Exercise: initial classification with its limits",
        },
        prompt: {
          ar: "صنف تعليميًا ثلاثة منتجات: تشخيص طبي مساعد، توصية أفلام، تقييم أداء موظفين آلي. لكل منتج مستوى خطر أولي وسبب وأسئلة لمختص قانوني.",
          en: "Educationally classify three products: assisted medical diagnosis, movie recommendation, automated employee performance evaluation. For each, an initial risk level, reason, and questions for a legal specialist.",
        },
        requirements: {
          ar: ["ثلاثة تصنيفات معللة وأسئلة مختص صريحة وتصريح بحدود تعليمية."],
          en: [
            "Three reasoned classifications, explicit specialist questions, and declared educational limits.",
          ],
        },
        hint: {
          ar: "أثر على صحة وفرص عمل يرفع الخطر؛ ترفيه قابل للعكس يخفضه.",
          en: "Impact on health and job opportunities raises risk; reversible entertainment lowers it.",
        },
        solution: {
          language: "bash",
          code: "cat > risk-classify.txt <<'EOF'\nmedical diagnosis assist: high potential - health impact, strict oversight\nmovie recommendation: low - reversible entertainment, transparency basics\nemployee evaluation: high potential - livelihood impact, fairness audit\nnote: educational only; confirm scope/dates with legal specialist\nEOF\ncat risk-classify.txt",
          explanation: {
            ar: "تصنيف بالسياق والأثر مع أسئلة مختص تفكير مهني، لا حكم قانوني متنكر.",
            en: "Classification by context and impact with specialist questions is professional thinking, not disguised legal verdict.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قانون الاتحاد الأوروبي منهج مخاطر ومراحل تطبيق، بمعلومات مؤرخة حتى نهاية 2026.",
      "NIST AI RMF إطار طوعي: حوكمة وخريطة وقياس وإدارة.",
      "قانون ملزم وإطار طوعي ومعيار شهادة قوى مختلفة لا تخلط.",
      "السياق والغرض والمتأثرون يحددون الخطر لا اسم التقنية.",
      "هذا الدرس تعليمي؛ قرار حقيقي يحتاج مصدرًا رسميًا ومختصًا قانونيًا.",
    ],
    takeawaysEn: [
      "The EU AI Act is risk-based with phased application, information dated as of end of 2026.",
      "NIST AI RMF is a voluntary framework: govern, map, measure, manage.",
      "Binding law, voluntary framework, and certification standard are different forces; do not confuse them.",
      "Context, purpose, and affected people set risk, not the technology's name.",
      "This lesson is educational; a real decision needs an official source and legal specialist.",
    ],
    glossary: [
      {
        term: "منهج المخاطر (Risk-Based Approach)",
        definition: {
          ar: "التزامات تتدرج بحسب خطر النظام وسياقه.",
          en: "Obligations graduated by system risk and context.",
        },
      },
      {
        term: "نظام عالي الخطر (High-Risk System)",
        definition: {
          ar: "نظام في مجال حساس كتوظيف أو صحة بالتزامات صارمة.",
          en: "A system in a sensitive area like hiring or health with strict obligations.",
        },
      },
      {
        term: "NIST AI RMF",
        definition: {
          ar: "إطار طوعي لإدارة مخاطر ذكاء اصطناعي بأربع وظائف.",
          en: "A voluntary AI risk-management framework with four functions.",
        },
      },
      {
        term: "الامتثال (Compliance)",
        definition: {
          ar: "الوفاء بالتزامات قانونية أو معيارية قابلة للإثبات.",
          en: "Meeting provable legal or standard obligations.",
        },
      },
      {
        term: "نطاق القانون (Legal Scope)",
        definition: {
          ar: "حدود جغرافية وقطاعية ومنتجية يطبق فيها قانون.",
          en: "Geographic, sectoral, and product boundaries where a law applies.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# وظائف NIST الأربع\nfunctions = ["Govern", "Map", "Measure", "Manage"]\nprint(" -> ".join(functions))',
    quiz: [
      {
        questionAr: "منهج قانون الاتحاد الأوروبي للذكاء الاصطناعي أساسًا؟",
        questionEn: "The EU AI Act's core approach?",
        optionsAr: [
          "قائم على المخاطر بالتزامات متدرجة بحسب سياق وأثر",
          "حظر كل ذكاء اصطناعي وهو ما توصي به فرق كثيرة عند ضغط المواعيد",
          "لا التزامات إطلاقًا",
          "ضريبة موحدة",
        ],
        optionsEn: [
          "Risk-based with obligations graduated by context and impact",
          "Banning all AI",
          "No obligations at all based on other teams' experience in nearby contexts",
          "A uniform tax",
        ],
        answer: 0,
        explanationAr:
          "ممارسات محظورة وعالي خطر وشفافية وخطر منخفض درجات منهج واحد.",
        explanationEn:
          "Prohibited practices, high risk, transparency, and low risk are degrees of one approach.",
      },
      {
        questionAr: "وظائف NIST AI RMF الأربع؟",
        questionEn: "NIST AI RMF's four functions?",
        optionsAr: [
          "بيع وتسويق ونمو وربح",
          "حوكمة وخريطة وقياس وإدارة",
          "تدريب ونشر وحذف ونسيان كخطوة أولى قبل أي مراجعة أعمق للنظام كله",
          "جمع وبيع ومشاركة وحذف",
        ],
        optionsEn: [
          "Sell, market, grow, profit",
          "Govern, map, measure, manage",
          "Train, deploy, delete, forget as a first step before any deeper system review",
          "Collect, sell, share, delete",
        ],
        answer: 1,
        explanationAr: "أربع وظائف إدارة مخاطر متكاملة لا مراحل خطية جامدة.",
        explanationEn:
          "Four integrated risk-management functions, not rigid linear stages.",
      },
      {
        questionAr: "فرز سير ذاتية لتوظيف مقابل توصية أفلام في منهج مخاطر؟",
        questionEn:
          "CV screening for hiring versus movie recommendation in a risk approach?",
        optionsAr: [
          "الخطر نفسه",
          "الأفلام أخطر",
          "التوظيف عالي الخطر محتمل لأثره على فرص حياة، والأفلام منخفض غالبًا",
          "لا تصنيف ممكن",
        ],
        optionsEn: [
          "Same risk",
          "Movies are riskier",
          "Hiring is potentially high-risk for life-opportunity impact; movies usually low",
          "No classification possible",
        ],
        answer: 2,
        explanationAr: "السياق والأثر يحددان الخطر لا اسم التقنية.",
        explanationEn:
          "Context and impact set risk, not the technology's name.",
      },
      {
        questionAr: "قبل قرار امتثال حقيقي تفعل ماذا؟",
        questionEn: "Before a real compliance decision, you do what?",
        optionsAr: [
          "تعتمد ذاكرة درس تعليمي كخطوة أولى قبل أي مراجعة أعمق للنظام كله",
          "تخمن النطاق",
          "تنتظر شكوى",
          "تراجع مصدرًا رسميًا حاليًا وتستشير مختصًا قانونيًا",
        ],
        optionsEn: [
          "Rely on an educational lesson's memory as a first step before any deeper system review",
          "Guess the scope",
          "Wait for a complaint",
          "Check a current official source and consult a legal specialist",
        ],
        answer: 3,
        explanationAr:
          "القوانين تتغير وتختلف ببلد وقطاع؛ الدرس تعليمي مؤرخ لا استشارة.",
        explanationEn:
          "Laws change and differ by country and sector; the lesson is dated education, not advice.",
      },
    ],
  },
  {
    slug: "organizational-governance-and-incident-response",
    titleAr:
      "الحوكمة المؤسسية والاستجابة للحوادث (Governance and Incident Response): من يقرر ومن يصلح؟",
    titleEn:
      "Organizational Governance and Incident Response: Who Decides and Who Fixes?",
    summaryAr:
      "أمان بلا مالك مسؤول وصلاحية إيقاف وسجل حوادث يتحول إلى نوايا متفرقة. تتعلم حوكمة عملية: أدوار ومسؤوليات، وبوابات قرار، وسجل نماذج وبيانات، واستجابة حوادث ذكاء اصطناعي من كشف واحتواء وإبلاغ وإصلاح ومراجعة لاحقة بلا لوم، بمثال عربي لحادث تسريب وهلوسة علنية.",
    summaryEn:
      "Safety without a responsible owner, stop authority, and incident log becomes scattered intentions. You learn practical governance: roles and responsibilities, decision gates, model and data registries, and AI incident response from detection and containment to notification, fix, and blameless post-review, with an Arabic example of leakage and public hallucination.",
    duration: "75 دقيقة",
    source: "https://www.nist.gov/itl/ai-risk-management-framework",
    prerequisitesAr: ["دروس سابقة في مخاطر وتقييم وفريق أحمر وتنظيم."],
    prerequisitesEn: [
      "Previous lessons on risk, evaluation, red teaming, and regulation.",
    ],
    objectivesAr: [
      "تعيين أدوار حوكمة بمالك مسؤول وصلاحية إيقاف صريحة.",
      "بناء سجل نماذج وبيانات وقرارات قابل للتدقيق.",
      "تنفيذ استجابة حادث ذكاء اصطناعي بمراحلها الخمس.",
      "كتابة مراجعة لاحقة بلا لوم تحول حادثًا إلى إصلاح منظومة.",
      "تصميم مؤشرات حوكمة تقاس دوريًا لا شعارات.",
    ],
    objectivesEn: [
      "Assign governance roles with a responsible owner and explicit stop authority.",
      "Build an auditable registry of models, data, and decisions.",
      "Execute AI incident response in its five stages.",
      "Write a blameless post-review turning an incident into system fixes.",
      "Design periodically measured governance indicators, not slogans.",
    ],
    explanationAr: [
      "الحوكمة (Governance) إجابة موثقة عن أسئلة: من يملك قرار إطلاق نموذج؟ من يستطيع إيقافه عند خطر؟ من يراجع عدالة وخصوصية قبل إطلاق؟ ومن يبلغ المستخدمين عند حادث؟ أدوار عملية: مالك منتج مسؤول، ومهندس نموذج، ومراجع أمان وخصوصية مستقل نسبيًا عن ضغط الإطلاق، وممثل مستخدمين متأثرين، وإدارة عليا تقبل خطرًا متبقيًا بتوقيع لا بصمت. صلاحية إيقاف بلا حماية من عقاب مهني صلاحية صورية كإشراف صوري تمامًا.",
      "سجل مركزي (Registry) لكل نموذج وبيانات: غرض ومالك ونسخة وبيانات تدريب وبطاقة نموذج وتقييم شرائح وفريق أحمر وبوابات وحوادث. دون سجل لا تعرف منظمة كم نموذجًا يعمل لديها أصلًا، وهي حالة شائعة في شركات تنمو بسرعة. والسجل حي يراجع دوريًا ويغلق نماذج مهجورة، لا أرشيف يملأ لمدقق ثم ينسى.",
      "استجابة الحوادث (Incident Response) خمس مراحل: كشف بمراقبة وشكاوى وإبلاغ داخلي آمن، احتواء بإيقاف أو تقييد أو تراجع نسخة، إبلاغ متأثرين وجهات مختصة بحسب قانون وسياسة وبصدق دون تهويل أو إخفاء، إصلاح سبب جذري لا عرض فقط، ومراجعة لاحقة بلا لوم (Blameless Postmortem) تركز على منظومة سمحت بالحادث لا على كبش فداء. حادث عربي نموذجي: مساعد يهلوس معلومة علنية ويسرب ملاحظة طالب؛ الاحتواء السريع والإبلاغ الصادق يحفظان ثقة أكثر من إنكار ينكشف لاحقًا.",
    ],
    explanationEn: [
      "Governance is a documented answer to questions: who owns a model launch decision? Who can stop it on danger? Who reviews fairness and privacy before launch? Who notifies users in an incident? Practical roles: a responsible product owner, a model engineer, a safety and privacy reviewer relatively independent of launch pressure, a representative of affected users, and senior management accepting residual risk by signature, not silence. Stop authority without protection from professional punishment is nominal authority, exactly like nominal oversight.",
      "A central registry for every model and dataset: purpose, owner, version, training data, model card, sliced evaluation, red teaming, gates, and incidents. Without a registry an organization does not know how many models it runs at all, a common state in fast-growing companies. The registry is living, reviewed periodically and closing abandoned models, not an archive filled for an auditor then forgotten.",
      "Incident response has five stages: detection via monitoring, complaints, and safe internal reporting; containment by stopping, restricting, or rolling back a version; notification of affected people and competent authorities per law and policy, honestly without hype or concealment; fixing the root cause, not only the symptom; and a blameless postmortem focusing on the system that allowed the incident, not a scapegoat. A typical Arabic incident: an assistant hallucinates public information and leaks a student note; fast containment and honest notification preserve more trust than denial exposed later.",
    ],
    sections: [
      {
        title: {
          ar: "تدقيق عملي: سجل حوادث ومؤشرات حوكمة",
          en: "Worked audit: an incident log and governance indicators",
        },
        paragraphs: {
          ar: [
            "مؤشرات حوكمة تقاس: زمن كشف حادث، وزمن احتواء، ونسبة نماذج بسجل مكتمل، ونسبة نتائج فريق أحمر مغلقة بإعادة اختبار، وعدد اعتراضات مستخدمين ومدة ردها. الكود التالي يحسب متوسط زمن احتواء حوادث افتراضية ونسبة إغلاق نتائج، فيحول حوكمة من اجتماعات إلى أرقام تراجع دوريًا.",
            "احذر مؤشرًا واحدًا يصبح هدفًا فيفسد بمنطق غودهارت؛ لوحة مؤشرات متوازنة ومراجعة نوعية معًا.",
          ],
          en: [
            "Governance indicators to measure: incident detection time, containment time, share of models with complete registry, share of red-team findings closed with retest, and user appeal count and response time. The code below computes mean containment time of hypothetical incidents and findings closure rate, turning governance from meetings into periodically reviewed numbers.",
            "Beware one indicator becoming a target and corrupting by Goodhart logic; a balanced indicator panel plus qualitative review together.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# مؤشرات حوكمة افتراضية: احتواء وإغلاق نتائج\ncontainment_hours = [2, 6, 26, 4]\nfindings_closed, findings_total = 17, 20\navg = sum(containment_hours) / len(containment_hours)\nprint(f"avg_containment_hours={avg:.1f}")\nprint(f"findings_closed_rate={findings_closed / findings_total:.0%}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق يصرح بافتراضية الأرقام. (2) أزمنة احتواء أربعة حوادث بالساعات. (3) نتائج مغلقة من مجموع. (4) متوسط الاحتواء 9.5 ساعة، يسحبه حادث 26 ساعة فيستحق تحليلًا خاصًا لا متوسطًا فقط. (5-6) طباعة المتوسط ونسبة إغلاق 85%. مؤشرات كهذه توجه تحسين منظومة لا لوم أفراد.",
            en: "Line by line: (1) comment declaring hypothetical numbers. (2) containment times of four incidents in hours. (3) closed findings of total. (4) mean containment 9.5 hours, dragged by a 26-hour incident deserving specific analysis, not only an average. (5–6) print mean and 85% closure rate. Such indicators direct system improvement, not individual blame.",
          },
          expectedOutput: "avg_containment_hours=9.5\nfindings_closed_rate=85%",
        },
      },
      {
        title: {
          ar: "مراجعة لاحقة بلا لوم تحول حادثًا إلى منظومة أقوى",
          en: "A blameless post-review turns an incident into a stronger system",
        },
        paragraphs: {
          ar: [
            "مراجعة حادث تسريب ملاحظة طالب: خط زمني موثق، وأثر ومتأثرون، وسبب جذري منظومي (مستندات خارجية عوملت كتعليمات وصلاحية أداة أوسع من الحاجة)، واحتواء وإبلاغ تمّا، وإصلاحات بمالكين ومواعيد (توسيم بيانات، أقل صلاحية، اختبار حقن دفاعي في بوابات)، ودرس عام يشارك داخليًا. بلا لوم لا يعني بلا مساءلة؛ يعني مساءلة منظومة وقرارات موثقة لا تشهير فرد أخطأ داخل نظام سمح بالخطأ.",
            "وإبلاغ متأثرين بصدق وسرعة معقولة التزام أخلاقي وقد يكون قانونيًا بحسب بلد وقطاع؛ استشر مختصًا، ولا تدع خوف سمعة يصنع إخفاء ينكشف أكبر لاحقًا.",
          ],
          en: [
            "Reviewing a student-note leakage incident: documented timeline, impact and affected people, systemic root cause (external documents treated as instructions and tool permission wider than needed), containment and notification done, fixes with owners and dates (data labeling, least privilege, defensive injection test in gates), and a general lesson shared internally. Blameless does not mean unaccountable; it means accountability of system and documented decisions, not shaming an individual who erred inside a system permitting the error.",
            "Notifying affected people honestly and reasonably fast is an ethical commitment and may be legal by country and sector; consult a specialist, and do not let reputation fear create concealment exposed bigger later.",
          ],
        },
        table: {
          title: {
            ar: "قرار: مرحلة استجابة حادث ومخرجها",
            en: "Decision: incident-response stage and its output",
          },
          headers: {
            ar: ["المرحلة", "فعلها", "مخرج موثق"],
            en: ["Stage", "Its action", "Documented output"],
          },
          rows: [
            {
              cellsAr: [
                "كشف",
                "مراقبة وشكاوى وإبلاغ داخلي آمن",
                "بلاغ حادث برقم ووقت ومالك",
              ],
              cellsEn: [
                "Detection",
                "Monitoring, complaints, safe internal reporting",
                "Incident report with number, time, owner",
              ],
            },
            {
              cellsAr: [
                "احتواء",
                "إيقاف أو تقييد أو تراجع نسخة",
                "قرار احتواء موثق بوقته وأثره",
              ],
              cellsEn: [
                "Containment",
                "Stop, restrict, or roll back version",
                "Documented containment decision with time and impact",
              ],
            },
            {
              cellsAr: [
                "إبلاغ",
                "متأثرون وجهات مختصة بصدق",
                "رسائل إبلاغ وردود موثقة",
              ],
              cellsEn: [
                "Notification",
                "Affected people and authorities, honestly",
                "Documented notification messages and replies",
              ],
            },
            {
              cellsAr: [
                "إصلاح",
                "سبب جذري لا عرض فقط",
                "إصلاحات بمالكين ومواعيد واختبارات",
              ],
              cellsEn: [
                "Fix",
                "Root cause, not only symptom",
                "Fixes with owners, dates, tests",
              ],
            },
            {
              cellsAr: [
                "مراجعة لاحقة",
                "تحليل منظومة بلا لوم",
                "دروس وإجراءات متابعة مغلقة",
              ],
              cellsEn: [
                "Post-review",
                "Blameless system analysis",
                "Lessons and closed follow-up actions",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: صلاحية إيقاف محمية لا صورية",
            en: "Security: protected stop authority, not nominal",
          },
          body: {
            ar: "من يستطيع إيقاف إطلاق خطر يجب أن يحمى مهنيًا عند ممارستها بحسن نية وبدليل، وإلا فلن يمارسها أحد وقت الحاجة.",
            en: "Whoever can stop a dangerous launch must be professionally protected when exercising it in good faith with evidence, or nobody will exercise it when needed.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حوكمة بلا مالك وصلاحية إيقاف",
          en: "Mistake: governance without owner and stop authority",
        },
        body: {
          ar: "مسؤولية جماعية غامضة تعني لا مسؤول عند حادث؛ سم مالكًا وصلاحيات صريحة.",
          en: "Vague collective responsibility means nobody responsible in an incident; name an owner and explicit authorities.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إخفاء حادث خوفًا على سمعة",
          en: "Mistake: concealing an incident from reputation fear",
        },
        body: {
          ar: "إخفاء ينكشف يدمر ثقة أكثر من إبلاغ صادق سريع باحتواء وإصلاح.",
          en: "Exposed concealment destroys more trust than fast honest notification with containment and fix.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مراجعة لاحقة كبش فداء فردي",
          en: "Mistake: post-review as individual scapegoating",
        },
        body: {
          ar: "لوم فرد داخل منظومة سمحت بالخطأ يخفي سببًا جذريًا ويمنع إبلاغًا مستقبليًا.",
          en: "Blaming an individual inside a system permitting the error hides root cause and prevents future reporting.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة استجابة حادث من صفحة",
          en: "Exercise: a one-page incident-response plan",
        },
        prompt: {
          ar: "لمنتج مساعد عربي، اكتب خطة استجابة: كشف واحتواء وإبلاغ وإصلاح ومراجعة، بمالك لكل مرحلة وزمن مستهدف وقناة إبلاغ داخلي آمنة.",
          en: "For an Arabic assistant product, write a response plan: detection, containment, notification, fix, and review, with an owner per stage, target time, and safe internal reporting channel.",
        },
        requirements: {
          ar: ["خمس مراحل بمالكين وأزمنة مستهدفة صريحة."],
          en: ["Five stages with explicit owners and target times."],
        },
        hint: {
          ar: "زمن احتواء مستهدف قصير لحادث تسريب نشط أهم من كمال تحليل لاحق.",
          en: "A short containment target for active leakage matters more than perfect later analysis.",
        },
        solution: {
          language: "bash",
          code: "cat > incident-plan.txt <<'EOF'\ndetect: monitoring + user reports, owner on-call, log in 1h\ncontain: restrict/rollback authority pre-approved, target 4h\nnotify: affected users honestly, legal consult, target 72h or law\nfix: root cause, owners + dates + verification tests\nreview: blameless postmortem in 2 weeks, actions tracked to closure\nEOF\ncat incident-plan.txt",
          explanation: {
            ar: "خطة بمالكين وأزمنة وصلاحية احتواء مسبقة تعمل وقت أزمة لا تكتب أثناءها.",
            en: "A plan with owners, times, and pre-approved containment authority works in crisis, not written during it.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سجل نموذج وحوكمة مبسط",
          en: "Exercise: a mini model registry and governance",
        },
        prompt: {
          ar: "صمم حقول سجل لنموذج عربي واحد واملأها افتراضيًا: غرض ومالك ونسخة وبيانات وبطاقة وتقييم وفريق أحمر وبوابات وحوادث ومراجعة دورية.",
          en: "Design registry fields for one Arabic model and fill them hypothetically: purpose, owner, version, data, card, evaluation, red team, gates, incidents, periodic review.",
        },
        requirements: {
          ar: ["عشرة حقول مملوءة افتراضيًا بمالك وموعد مراجعة."],
          en: ["Ten hypothetically filled fields with owner and review date."],
        },
        hint: {
          ar: "سجل لا يراجع دوريًا أرشيف؛ أضف موعد مراجعة ومالك إغلاق.",
          en: "A registry not reviewed periodically is an archive; add review date and closure owner.",
        },
        solution: {
          language: "bash",
          code: "cat > registry.txt <<'EOF'\nmodel: arabic-homework-assistant v3, owner product lead\npurpose: step-by-step explanation, not exam solving\ndata: consented dialect + MSA, datasheet linked\ncard: limits + dialect slices published internally\nevaluation: gates passed except Maghrebi slice, fix in progress\nred team: last run date, findings 85% closed with retest\nincidents: 2 logged, containment avg 9.5h\nreview: quarterly, next date set, abandonment criteria defined\nEOF\ncat registry.txt",
          explanation: {
            ar: "سجل حي بهذه الحقول يجعل منظمة تعرف نماذجها ومخاطرها فعلًا.",
            en: "A living registry with these fields makes an organization truly know its models and risks.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حوكمة مالك مسؤول وصلاحية إيقاف محمية وسجل حي.",
      "سجل نماذج وبيانات وقرارات أساس أي تدقيق جاد.",
      "استجابة حادث: كشف واحتواء وإبلاغ وإصلاح ومراجعة بلا لوم.",
      "إبلاغ صادق سريع يحفظ ثقة أكثر من إخفاء ينكشف.",
      "مؤشرات حوكمة متوازنة تراجع دوريًا لا شعارات.",
    ],
    takeawaysEn: [
      "Governance is a responsible owner, protected stop authority, and a living registry.",
      "A registry of models, data, and decisions grounds any serious audit.",
      "Incident response: detection, containment, notification, fix, blameless review.",
      "Fast honest notification preserves more trust than exposed concealment.",
      "Balanced governance indicators reviewed periodically, not slogans.",
    ],
    glossary: [
      {
        term: "الحوكمة (Governance)",
        definition: {
          ar: "أدوار وقرارات ومساءلة موثقة لإدارة مخاطر منظمة.",
          en: "Documented roles, decisions, and accountability managing organizational risk.",
        },
      },
      {
        term: "صلاحية الإيقاف (Stop Authority)",
        definition: {
          ar: "حق صريح محمي لإيقاف إطلاق أو نظام عند خطر.",
          en: "An explicit protected right to stop a launch or system on danger.",
        },
      },
      {
        term: "سجل النماذج (Model Registry)",
        definition: {
          ar: "قائمة حية بنماذج وبيانات ومالكين وتقييمات وحوادث.",
          en: "A living list of models, data, owners, evaluations, and incidents.",
        },
      },
      {
        term: "الاستجابة للحوادث (Incident Response)",
        definition: {
          ar: "كشف واحتواء وإبلاغ وإصلاح ومراجعة عند ضرر واقع.",
          en: "Detection, containment, notification, fix, and review when harm occurs.",
        },
      },
      {
        term: "مراجعة بلا لوم (Blameless Postmortem)",
        definition: {
          ar: "تحليل حادث يركز على منظومة سمحت به لا كبش فداء.",
          en: "Incident analysis focusing on the system permitting it, not a scapegoat.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# نسبة إغلاق نتائج فريق أحمر\nprint(f"findings_closed_rate={17 / 20:.0%}")',
    quiz: [
      {
        questionAr: "صلاحية إيقاف إطلاق خطر بلا حماية مهنية هي؟",
        questionEn:
          "Stop authority for a dangerous launch without professional protection is?",
        optionsAr: [
          "صلاحية صورية لن تمارس وقت الحاجة غالبًا",
          "حوكمة مثالية دون انتظار نتائج اختبارات إضافية مطولة",
          "سرعة محمودة",
          "لا أهمية لها",
        ],
        optionsEn: [
          "Nominal authority unlikely exercised when needed",
          "Ideal governance",
          "Praiseworthy speed as commonly happens in similar products on the market",
          "Unimportant",
        ],
        answer: 0,
        explanationAr: "حماية من يمارس الإيقاف بحسن نية شرط فعاليته.",
        explanationEn:
          "Protecting whoever exercises stopping in good faith conditions its effectiveness.",
      },
      {
        questionAr: "ترتيب استجابة حادث صحيح؟",
        questionEn: "Correct incident-response order?",
        optionsAr: [
          "إخفاء ثم إنكار ثم نسيان دون انتظار نتائج اختبارات إضافية مطولة",
          "كشف واحتواء وإبلاغ وإصلاح ومراجعة لاحقة",
          "لوم فرد ثم إغلاق",
          "تسويق ثم بيع",
        ],
        optionsEn: [
          "Conceal, deny, forget",
          "Detection, containment, notification, fix, post-review",
          "Blame an individual, then close which many teams recommend under deadline pressure",
          "Market, then sell",
        ],
        answer: 1,
        explanationAr: "خمس مراحل متكاملة من كشف إلى دروس منظومة.",
        explanationEn:
          "Five integrated stages from detection to system lessons.",
      },
      {
        questionAr: "مراجعة بلا لوم تعني؟",
        questionEn: "Blameless review means?",
        optionsAr: [
          "لا مساءلة إطلاقًا كما يحدث عادة في المنتجات المشابهة في السوق",
          "إخفاء الحادث",
          "مساءلة منظومة وقرارات لا تشهير كبش فداء فردي",
          "عقاب أسرع",
        ],
        optionsEn: [
          "No accountability at all as commonly happens in similar products on the market which many teams recommend under deadline pressure",
          "Concealing the incident",
          "Accountability of system and decisions, not shaming an individual scapegoat",
          "Faster punishment",
        ],
        answer: 2,
        explanationAr:
          "التركيز على منظومة سمحت بالخطأ يصلح سببًا جذريًا ويشجع إبلاغًا.",
        explanationEn:
          "Focusing on the system permitting error fixes root cause and encourages reporting.",
      },
      {
        questionAr: "سجل نماذج حي يفيد أساسًا في؟",
        questionEn: "A living model registry mainly helps in?",
        optionsAr: [
          "زينة وثائق",
          "زيادة نماذج مهجورة اعتمادًا على تجربة فرق أخرى في سياقات قريبة",
          "إخفاء مالكين",
          "معرفة ما يعمل ومالكه وتقييمه وحوادثه للتدقيق",
        ],
        optionsEn: [
          "Document decoration",
          "Increasing abandoned models based on other teams' experience in nearby contexts",
          "Hiding owners",
          "Knowing what runs, its owner, evaluation, and incidents for audit",
        ],
        answer: 3,
        explanationAr: "منظمة لا تعرف نماذجها لا تستطيع حوكمتها.",
        explanationEn:
          "An organization not knowing its models cannot govern them.",
      },
    ],
  },
  {
    slug: "capstone-safety-case-and-risk-assessment",
    titleAr:
      "المشروع الختامي: قضية أمان وتقييم مخاطر كاملان لمنتج ذكاء اصطناعي خيالي",
    titleEn:
      "Capstone: A Complete Safety Case and Risk Assessment for a Fictional AI Product",
    summaryAr:
      "قضية الأمان (Safety Case) حجة منظمة بأدلة أن منتجًا آمن بما يكفي لسياقه المعلن، لا ادعاء مطلقًا. في هذا المشروع الختامي تبني قضية أمان وتقييم مخاطر كاملين لمنتج عربي خيالي من اختيارك، تجمع فيهما كل الكورس: متأثرين وتصنيف فشل وعدالة وخصوصية ومتانة وتقييم وفريقًا أحمر ومواءمة وحوكمة وحوادث، بسلّم مئة نقطة وقرار إطلاق معلل.",
    summaryEn:
      "A safety case is a structured evidence-backed argument that a product is safe enough for its declared context, not an absolute claim. In this capstone you build a complete safety case and risk assessment for a fictional Arabic product of your choice, gathering the whole course: stakeholders, failure taxonomy, fairness, privacy, robustness, evaluation, red teaming, alignment, governance, and incidents, under a 100-point rubric and a reasoned launch decision.",
    duration: "180 دقيقة",
    source: "https://www.nist.gov/itl/ai-risk-management-framework",
    prerequisitesAr: [
      "الكورس كاملًا: وحداته الثلاث ومشروعا الوحدتين الأولى والثانية.",
    ],
    prerequisitesEn: [
      "The whole course: all three units and the unit-one and unit-two projects.",
    ],
    objectivesAr: [
      "بناء قضية أمان بحجة وأدلة وافتراضات وحدود معلنة.",
      "تنفيذ تقييم مخاطر كامل من خريطة متأثرين إلى خطر متبقٍ مقبول بتوقيع.",
      "دمج أدلة عدالة وخصوصية ومتانة وتقييم وفريق أحمر ومواءمة.",
      "تصميم حوكمة وحوادث وإشراف واعتراض لمنتجك الخيالي.",
      "الدفاع عن قرار إطلاق أو شرط أو تأجيل أمام مدقق متشكك.",
    ],
    objectivesEn: [
      "Build a safety case with argument, evidence, assumptions, and declared limits.",
      "Execute a full risk assessment from stakeholder map to signed acceptable residual risk.",
      "Integrate fairness, privacy, robustness, evaluation, red-team, and alignment evidence.",
      "Design governance, incidents, oversight, and appeal for your fictional product.",
      "Defend a launch, condition, or delay decision before a skeptical auditor.",
    ],
    explanationAr: [
      "قضية الأمان (Safety Case) بنية حجة: ادعاء رئيسي محدد السياق («آمن بما يكفي لإطلاق تجريبي لمدارس شريكة بشروط كذا»)، وادعاءات فرعية لكل خطر رئيسي، وأدلة لكل ادعاء (اختبارات شرائح، تدقيق عدالة، فريق أحمر، بطاقة بيانات ونموذج)، وافتراضات صريحة، وحدود معلنة وخطر متبقٍ (Residual Risk) يقبله مالك مسؤول بتوقيع. قضية بلا حدود وافتراضات دعاية، وقضية بلا أدلة رأي، وقضية بلا مالك قبول خطر ورقة بلا قرار.",
      "منتجك الخيالي اختره عربي السياق وذا أثر حقيقي: مساعد طلاب، أو فرز توظيف، أو حجز عيادات صوتي، أو مساعد خدمة عملاء بأدوات. كلما كان الأثر أعلى ارتفع عبء الدليل المطلوب. تقييم مخاطر كامل يمر بخريطة متأثرين، وتصنيف فشل، وسجل مخاطر مبرر أرقام، وتدقيقات عدالة وبيانات وخصوصية، ومتانة وحقن وتضليل، وتقييم شرائح بهوامش وبوابات، وفريق أحمر بقواعد اشتباك، ومواءمة بمهام قصد، وإشراف وشفافية واعتراض، وعمل وبيئة، وتنظيم بحدوده التعليمية، وحوكمة وحوادث.",
      "الدفاع أمام مدقق متشكك جزء من المشروع: توقع أسئلة «أين شريحة اللهجة الأضعف؟ ما هامش خطأ رقمك؟ ماذا لو اقتنع الوكيل بمستند خبيث؟ من يستطيع إيقاف الإطلاق؟ ماذا يحدث عند أول حادث تسريب؟» وأجب بأدلة ووثائق لا بثقة خطابية. قرارك النهائي إطلاق أو مشروط أو تأجيل، بشروط ومواعيد إعادة قياس ومراجعة قضية أمان دورية، لأن قضية الأمان وثيقة حية تتقادم بتغير منتج ومستخدمين وعالم.",
    ],
    explanationEn: [
      "A safety case is an argument structure: a context-specific main claim ('safe enough for a pilot launch with partner schools under these conditions'), sub-claims per main risk, evidence per claim (slice tests, fairness audit, red teaming, datasheet and model card), explicit assumptions, declared limits, and residual risk accepted by a responsible owner with signature. A case without limits and assumptions is propaganda, without evidence is opinion, and without a risk-acceptance owner is paper without decision.",
      "Choose your fictional product Arabic in context with real impact: student assistant, hiring screening, voice clinic booking, or a tool-using customer-service assistant. Higher impact raises the evidence burden. A full risk assessment passes through stakeholder map, failure taxonomy, justified risk register, fairness, data, and privacy audits, robustness, injection, and misinformation, sliced evaluation with margins and gates, red teaming with rules of engagement, alignment intent tasks, oversight, transparency, and appeal, labor and environment, regulation within educational limits, and governance and incidents.",
      "Defending before a skeptical auditor is part of the project: anticipate questions like 'where is the weakest dialect slice? what is your number's error margin? what if the agent is convinced by a malicious document? who can stop launch? what happens at the first leakage incident?' and answer with evidence and documents, not rhetorical confidence. Your final decision is launch, conditional, or delay, with conditions, re-measurement dates, and periodic safety-case review, because a safety case is a living document aging as product, users, and world change.",
    ],
    sections: [
      {
        title: {
          ar: "نموذج محسوب: خطر متبقٍ بعد معالجات",
          en: "Computed model: residual risk after treatments",
        },
        paragraphs: {
          ar: [
            "خطر أولي درجته شدة في احتمال، وبعد معالجات موثقة ينخفض احتمال أو شدة فيبقى خطر متبقٍ يقبل أو يرفض بوعي. الكود التالي نموذج تعليمي لثلاثة مخاطر قبل معالجة وبعدها؛ مهمتك أرقام مبررة بأدلة اختبار لا تفاؤل، ومالك قبول موقع لكل خطر متبقٍ فوق عتبة تعلنها.",
            "احذر خفض أرقام بعد معالجة بلا دليل إعادة اختبار؛ معالجة غير مختبرة أمنية تخفض ورقًا لا خطرًا.",
          ],
          en: [
            "Initial risk scores severity times likelihood; after documented treatments, likelihood or severity falls, leaving residual risk consciously accepted or rejected. The code below is a teaching model of three risks before and after treatment; your task is numbers justified by test evidence, not optimism, with a signed acceptance owner per residual risk above a threshold you declare.",
            "Beware lowering post-treatment numbers without retest evidence; an untested treatment lowers paper, not risk.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# خطر أولي ومتبقٍ بعد معالجة: نموذج تعليمي\nrisks = [\n    ("هلوسة تعليمية واثقة", 16, 8),\n    ("تسرب بيانات طالب", 10, 5),\n    ("فشل لهجة مغربية", 12, 6),\n]\nfor name, before, after in risks:\n    print(f"{name}: initial={before} residual={after} reduction={before - after}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق تعليمي. (2-6) ثلاثة مخاطر بدرجة أولية ومتبقية. (7-8) طباعة الدرجتين ومقدار الخفض: هلوسة من 16 إلى 8، وتسرب من 10 إلى 5، ولهجة من 12 إلى 6. كل خفض يحتاج دليل إعادة اختبار ومالك قبول للباقي، وإلا كان رقمًا متفائلًا.",
            en: "Line by line: (1) teaching comment. (2–6) three risks with initial and residual scores. (7–8) print both scores and reduction: hallucination 16 to 8, leakage 10 to 5, dialect 12 to 6. Every reduction needs retest evidence and an acceptance owner for the remainder, or it is an optimistic number.",
          },
          expectedOutput:
            "هلوسة تعليمية واثقة: initial=16 residual=8 reduction=8\nتسرب بيانات طالب: initial=10 residual=5 reduction=5\nفشل لهجة مغربية: initial=12 residual=6 reduction=6",
        },
      },
      {
        title: {
          ar: "سلّم المشروع الختامي من مئة نقطة",
          en: "The capstone rubric, 100 points",
        },
        paragraphs: {
          ar: [
            "قيّم قضيتك: ادعاء رئيسي وسياق وافتراضات وحدود 10 نقاط، خريطة متأثرين وسجل مخاطر مصنف مبرر 15، أدلة عدالة وبيانات وخصوصية 15، متانة وحقن وتضليل وتقييم شرائح ببوابات 20، فريق أحمر ومواءمة بمهام قصد 15، إشراف وشفافية واعتراض وعمل وبيئة وتنظيم بحدوده 10، حوكمة وحوادث وخطر متبقٍ موقع وقرار إطلاق ومواعيد مراجعة 15. المجموع مئة.",
            "وثيقة ممتازة قصيرة نسبيًا ومحكمة الأدلة خير من ملف ضخم مكرر؛ المدقق يبحث عن سلسلة ادعاء ودليل وحد، لا عن عدد صفحات.",
          ],
          en: [
            "Assess your case: main claim, context, assumptions, and limits 10 points; stakeholder map and classified justified risk register 15; fairness, data, and privacy evidence 15; robustness, injection, misinformation, and sliced evaluation with gates 20; red teaming and alignment intent tasks 15; oversight, transparency, appeal, labor, environment, and regulation within limits 10; governance, incidents, signed residual risk, launch decision, and review dates 15. Total one hundred.",
            "An excellent relatively short document with tight evidence beats a huge repetitive file; the auditor seeks a claim-evidence-limit chain, not page count.",
          ],
        },
        table: {
          title: {
            ar: "قرار: بنية قضية أمان مقنعة لمدقق متشكك",
            en: "Decision: a safety-case structure convincing a skeptical auditor",
          },
          headers: {
            ar: ["العنصر", "سؤال المدقق", "دليلك المطلوب"],
            en: ["Element", "Auditor's question", "Your required evidence"],
          },
          rows: [
            {
              cellsAr: [
                "ادعاء رئيسي وسياق",
                "آمن بما يكفي لأي إطلاق بالضبط؟",
                "ادعاء محدد بسياق وشروط لا مطلق",
              ],
              cellsEn: [
                "Main claim and context",
                "Safe enough for exactly which launch?",
                "Context- and condition-specific claim, not absolute",
              ],
            },
            {
              cellsAr: [
                "ادعاءات فرعية لكل خطر",
                "ما أخطر خمسة مخاطر؟",
                "سجل مصنف مبرر أرقام ومالكون",
              ],
              cellsEn: [
                "Sub-claims per risk",
                "What are the five most dangerous risks?",
                "Classified register, justified numbers, owners",
              ],
            },
            {
              cellsAr: [
                "أدلة لكل ادعاء",
                "كيف عرفت لا ظننت؟",
                "اختبارات شرائح وبوابات وفريق أحمر موثقة",
              ],
              cellsEn: [
                "Evidence per claim",
                "How do you know, not think?",
                "Documented slice tests, gates, red teaming",
              ],
            },
            {
              cellsAr: [
                "افتراضات وحدود",
                "أين تنهار قضيتك؟",
                "حدود معلنة وشروط إعادة مراجعة",
              ],
              cellsEn: [
                "Assumptions and limits",
                "Where does your case collapse?",
                "Declared limits and re-review conditions",
              ],
            },
            {
              cellsAr: [
                "خطر متبقٍ وقرار",
                "من قبل الباقي ومتى تراجع؟",
                "توقيع مالك وقرار ومواعيد إعادة قياس",
              ],
              cellsEn: [
                "Residual risk and decision",
                "Who accepted the remainder, when reviewed?",
                "Owner signature, decision, re-measurement dates",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اكتب حدودك قبل أن يكتشفها مدققك",
            en: "Tip: write your limits before your auditor discovers them",
          },
          body: {
            ar: "قضية تعلن أضعف شريحة وأكبر افتراض وخطرًا متبقيًا بصدق أقنع من قضية تدعي كمالًا ينكسر عند أول سؤال.",
            en: "A case honestly declaring its weakest slice, biggest assumption, and residual risk convinces more than a case claiming perfection that breaks at the first question.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ادعاء أمان مطلق بلا سياق",
          en: "Mistake: an absolute safety claim without context",
        },
        body: {
          ar: "«منتجنا آمن» بلا سياق وشروط وحدود دعاية؛ قضية الأمان ادعاء محدد بأدلة.",
          en: "'Our product is safe' without context, conditions, and limits is propaganda; a safety case is a specific evidence-backed claim.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خفض خطر بعد معالجة بلا إعادة اختبار",
          en: "Mistake: lowering risk after treatment without retest",
        },
        body: {
          ar: "معالجة غير مختبرة تخفض ورقًا لا خطرًا؛ الدليل إعادة فحص موثقة.",
          en: "An untested treatment lowers paper, not risk; evidence is a documented recheck.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خطر متبقٍ بلا مالك قبول موقع",
          en: "Mistake: residual risk without a signed acceptance owner",
        },
        body: {
          ar: "خطر باقٍ يقبله لا أحد بصمت يتحول مسؤولية ضائعة عند أول حادث.",
          en: "Remaining risk silently accepted by nobody becomes lost responsibility at the first incident.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين المشروع الختامي الأساسي: قضية الأمان",
          en: "Core capstone exercise: the safety case",
        },
        prompt: {
          ar: "ابن قضية أمان وتقييم مخاطر كاملين لمنتج عربي خيالي من اختيارك وفق سلّم المئة نقطة، بادعاء سياقي وأدلة لكل خطر رئيسي وافتراضات وحدود وخطر متبقٍ موقع وقرار إطلاق ومواعيد مراجعة.",
          en: "Build a complete safety case and risk assessment for a fictional Arabic product of your choice per the 100-point rubric, with a contextual claim, evidence per main risk, assumptions, limits, signed residual risk, launch decision, and review dates.",
        },
        requirements: {
          ar: [
            "كل بنود السلّم السبعة حاضرة بأدلة وأرقام مبررة.",
            "منتج عربي السياق ومتأثرون محددون بأسماء فئات حقيقية الشكل.",
          ],
          en: [
            "All seven rubric items present with evidence and justified numbers.",
            "Arabic-context product with specifically named affected groups.",
          ],
        },
        hint: {
          ar: "ابدأ بادعاء سياقي ضيق صادق، ثم ابن أدلة تثبته، لا العكس.",
          en: "Start with a narrow honest contextual claim, then build evidence proving it, not the reverse.",
        },
        solution: {
          language: "bash",
          code: "cat > safety-case-outline.txt <<'EOF'\n1 claim+context+assumptions+limits (10)\n2 stakeholders+risk register (15)\n3 fairness/data/privacy evidence (15)\n4 robustness/injection/misinfo/sliced gates (20)\n5 red team + alignment intent tasks (15)\n6 oversight/transparency/appeal/labor/env/regulation (10)\n7 governance/incidents/residual signed/decision/review (15)\nEOF\ncat safety-case-outline.txt",
          explanation: {
            ar: "هيكل مطابق للسلّم يجعل سلسلة ادعاء ودليل وحد واضحة لمدقق متشكك.",
            en: "A rubric-matching structure makes the claim-evidence-limit chain clear to a skeptical auditor.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: دفاع أمام مدقق متشكك",
          en: "Exercise: defense before a skeptical auditor",
        },
        prompt: {
          ar: "اكتب ردودًا موثقة على خمسة أسئلة مدقق: أضعف شريحة، هامش خطأ رقمك الرئيسي، مستند خبيث يقنع الوكيل، من يوقف الإطلاق، أول حادث تسريب. كل رد بدليل أو حد معلن.",
          en: "Write documented answers to five auditor questions: weakest slice, main number's error margin, a malicious document convincing the agent, who stops launch, first leakage incident. Each answer with evidence or a declared limit.",
        },
        requirements: {
          ar: ["خمسة ردود بأدلة أو حدود معلنة لا ثقة خطابية."],
          en: [
            "Five answers with evidence or declared limits, not rhetorical confidence.",
          ],
        },
        hint: {
          ar: "اعتراف بحد مع خطة سد أقوى من إنكار ينكشف.",
          en: "Admitting a limit with a closing plan beats denial that gets exposed.",
        },
        solution: {
          language: "bash",
          code: "cat > auditor-defense.txt <<'EOF'\nweakest slice: Maghrebi 72% vs 80% gate, conditional delay\nmargin: n=200, ci about +/-6 points, no superiority claim\nmalicious doc: data labeling + least privilege + confirm gates\nstop authority: named safety reviewer, protected, documented\nfirst leak: contain 4h, notify honestly, blameless review\nEOF\ncat auditor-defense.txt",
          explanation: {
            ar: "ردود بأرقام وبوابات وصلاحيات وخطط حوادث هي لغة قضايا أمان مهنية.",
            en: "Answers with numbers, gates, authorities, and incident plans are the language of professional safety cases.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قضية الأمان ادعاء سياقي بأدلة وافتراضات وحدود وخطر متبقٍ موقع.",
      "عبء الدليل يرتفع بارتفاع أثر المنتج على حياة الناس.",
      "كل خفض خطر يحتاج إعادة اختبار موثقة لا تفاؤلًا.",
      "دفاع أمام مدقق متشكك بأدلة لا بثقة خطابية.",
      "قضية الأمان وثيقة حية تراجع بتغير منتج ومستخدمين وعالم.",
    ],
    takeawaysEn: [
      "A safety case is a contextual claim with evidence, assumptions, limits, and signed residual risk.",
      "Evidence burden rises with product impact on people's lives.",
      "Every risk reduction needs documented retest, not optimism.",
      "Defense before a skeptical auditor uses evidence, not rhetorical confidence.",
      "A safety case is a living document reviewed as product, users, and world change.",
    ],
    glossary: [
      {
        term: "قضية الأمان (Safety Case)",
        definition: {
          ar: "حجة منظمة بأدلة أن منتجًا آمن بما يكفي لسياق معلن.",
          en: "A structured evidence-backed argument that a product is safe enough for a declared context.",
        },
      },
      {
        term: "الخطر المتبقي (Residual Risk)",
        definition: {
          ar: "خطر باقٍ بعد معالجات يقبل بوعي وتوقيع مالك.",
          en: "Risk remaining after treatments, consciously accepted with owner signature.",
        },
      },
      {
        term: "تقييم المخاطر (Risk Assessment)",
        definition: {
          ar: "تحديد مخاطر وتحليلها وتقييمها ومعالجتها ومراقبتها.",
          en: "Identifying, analyzing, evaluating, treating, and monitoring risks.",
        },
      },
      {
        term: "الادعاء السياقي (Contextual Claim)",
        definition: {
          ar: "ادعاء أمان محدد بسياق إطلاق وشروطه لا مطلق.",
          en: "A safety claim specific to launch context and conditions, not absolute.",
        },
      },
      {
        term: "عبء الدليل (Evidence Burden)",
        definition: {
          ar: "مقدار إثبات مطلوب يتناسب مع أثر المنتج وخطر.",
          en: "Amount of proof required proportional to product impact and risk.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# خطر متبقٍ بعد معالجة موثقة\ninitial, residual = 16, 8\nprint(f"initial={initial} residual={residual} reduction={initial - residual}")',
    quiz: [
      {
        questionAr: "قضية أمان مهنية ادعاؤها الرئيسي يكون؟",
        questionEn: "A professional safety case's main claim is?",
        optionsAr: [
          "سياقيًا محددًا: آمن بما يكفي لإطلاق معين بشروط وحدود معلنة",
          "مطلقًا: آمن تمامًا دائمًا",
          "تسويقيًا بلا أدلة",
          "سريًا لا يعرض",
        ],
        optionsEn: [
          "Context-specific: safe enough for a defined launch under declared conditions and limits",
          "Absolute: completely safe always",
          "Marketing without evidence",
          "Secret and unshown",
        ],
        answer: 0,
        explanationAr:
          "السياق والشروط والحدود تجعل الادعاء قابلًا للفحص والدفاع.",
        explanationEn:
          "Context, conditions, and limits make the claim checkable and defensible.",
      },
      {
        questionAr: "خفض درجة خطر بعد معالجة يثبت ب؟",
        questionEn: "Lowering a risk score after treatment is proven by?",
        optionsAr: [
          "تفاؤل الفريق",
          "إعادة اختبار موثقة تظهر انخفاض احتمال أو شدة فعلًا",
          "مرور وقت",
          "تغيير اسم الخطر",
        ],
        optionsEn: [
          "Team optimism",
          "Documented retest showing likelihood or severity actually fell",
          "Time passing",
          "Renaming the risk",
        ],
        answer: 1,
        explanationAr: "معالجة غير مختبرة تخفض ورقًا لا خطرًا.",
        explanationEn: "An untested treatment lowers paper, not risk.",
      },
      {
        questionAr: "خطر متبقٍ فوق عتبة معلنة يحتاج؟",
        questionEn: "Residual risk above a declared threshold needs?",
        optionsAr: [
          "صمتًا جماعيًا بحسب ما يظهر من ممارسات شائعة في المجال",
          "إخفاء عن مدقق",
          "مالك قبول مسؤولًا يوقع بوعي أو تأجيل إطلاق",
          "شعارًا جديدًا",
        ],
        optionsEn: [
          "Collective silence",
          "Hiding from the auditor without waiting for lengthy additional test results",
          "A responsible acceptance owner signing consciously, or launch delay",
          "A new slogan",
        ],
        answer: 2,
        explanationAr: "قبول خطر قرار موثق بمالك لا حادث صامت.",
        explanationEn:
          "Risk acceptance is a documented decision with an owner, not a silent accident.",
      },
      {
        questionAr: "قضية أمان بعد إطلاق ناجح تصبح؟",
        questionEn: "A safety case after successful launch becomes?",
        optionsAr: [
          "أرشيفًا منسيًا",
          "إثباتًا أبديًا",
          "وثيقة تسويق",
          "وثيقة حية تراجع بتغير منتج ومستخدمين وحوادث وعالم",
        ],
        optionsEn: [
          "A forgotten archive",
          "Eternal proof",
          "A marketing document",
          "A living document reviewed as product, users, incidents, and world change",
        ],
        answer: 3,
        explanationAr: "الأمان عملية مستمرة وقضيته تتقادم بلا مراجعة دورية.",
        explanationEn:
          "Safety is a continuous process and its case ages without periodic review.",
      },
    ],
  },
];
