import type { CourseLesson } from "@/data/course-types";

export const generativeAiUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "generative-ai-mental-model",
    titleAr:
      "النموذج الذهني للذكاء الاصطناعي التوليدي (Generative AI Mental Model): من التنبؤ بالرمز التالي (Next-Token Prediction) إلى منتج موثوق",
    titleEn:
      "The Generative AI mental model: from next-token prediction to a trustworthy product",
    summaryAr:
      "مدخل كورس الذكاء الاصطناعي التوليدي في مجال الذكاء الاصطناعي وتعلم الآلة: النموذج اللغوي الكبير لا يبحث في قاعدة حقائق ولا يفهم كإنسان، بل تعلّم توزيعًا احتماليًا للغة ويولّد الرمز التالي الأرجح في السياق. من هذه الحقيقة الواحدة تتفرع قدراته المدهشة وحدوده الخطرة: الهلوسة والانحياز وعدم الحتمية. نبني هنا النموذج الذهني الذي يحكم الكورس كله: متى نثق بالمخرج ومتى نتحقق ومتى لا نستخدم النموذج أصلًا.",
    summaryEn:
      "Entry to Generative AI in the AI and machine learning family: a large language model does not search a fact database or understand like a human; it learned a probability distribution over language and generates the most likely next token in context. From that one fact flow its astonishing abilities and dangerous limits: hallucination, bias, and non-determinism. Here we build the mental model governing the whole course: when to trust output, when to verify, and when not to use a model at all.",
    duration: "60 دقيقة",
    source: "https://arxiv.org/abs/1706.03762",
    prerequisitesAr: [
      "يفترض Python أساسية وقدرة على قراءة كود قصير؛ لا رياضيات متقدمة في هذا الدرس.",
      "موضع الكورس: مجال الذكاء الاصطناعي وتعلم الآلة، ويكمل تعلم الآلة والتعلم العميق من جهة البناء والتطبيق الإنتاجي.",
      "قاعدة الكورس: كل ادعاء عن قدرة نموذج يُختبر بمجموعة تقييم، لا بانطباع من محادثة واحدة.",
    ],
    prerequisitesEn: [
      "Basic Python and reading short code assumed; no advanced math in this lesson.",
      "Course placement: the AI/ML family, complementing machine learning and deep learning on the building and production side.",
      "Course rule: every claim about model ability is tested with an evaluation set, not an impression from one chat.",
    ],
    objectivesAr: [
      "شرح الفرق بين النموذج التمييزي (Discriminative) والنموذج التوليدي (Generative).",
      "تتبع رحلة توليد نص: مطالبة وترميز وتنبؤ متكرر بالرمز التالي وفك ترميز.",
      "تفسير الهلوسة (Hallucination) كنتيجة طبيعية للتنبؤ الاحتمالي لا عطلًا عشوائيًا.",
      "تصنيف مهام مناسبة للتوليد ومهام تحتاج حسابًا حتميًا أو قاعدة بيانات.",
      "وضع طبقة تحقق بشرية أو آلية بحسب كلفة الخطأ في كل استخدام.",
    ],
    objectivesEn: [
      "Explain discriminative vs generative models.",
      "Trace text generation: prompt, tokenization, repeated next-token prediction, decoding.",
      "Explain hallucination as a natural result of probabilistic prediction, not a random bug.",
      "Classify tasks fit for generation vs those needing deterministic computation or a database.",
      "Place human or automated verification according to the cost of error per use case.",
    ],
    explanationAr: [
      "النموذج التمييزي يرسم حدًا بين فئات: هل هذه الرسالة مزعجة؟ ما سعر هذا المنزل؟ أما النموذج التوليدي فيتعلم توزيع البيانات نفسه ليُنتج عينات جديدة تشبهه: نصًا وصورة وصوتًا وكودًا. النموذج اللغوي الكبير (Large Language Model) حالة خاصة: درّب على كميات هائلة من النص بهدف واحد بسيط ظاهريًا، التنبؤ بالرمز التالي (Next-Token Prediction) في تسلسل. من إتقان هذا الهدف تنبثق الترجمة والتلخيص وكتابة الكود والإجابة، لأن كلها أنماط نصية في البيانات.",
      "التوليد حلقة: تُرمّز المطالبة (Prompt) إلى رموز (Tokens)، يحسب النموذج احتمال كل رمز تالٍ ممكن، تختار استراتيجية فك الترميز (Decoding) رمزًا، يُضاف للسياق، وتتكرر الحلقة حتى رمز التوقف أو حد الطول. النموذج لا يستدعي ذاكرة حقائق منفصلة أثناء ذلك؛ معرفته مضغوطة في أوزانه (Weights) من التدريب، ولهذا قد ينتج جملة سلسة وواثقة وخاطئة تمامًا: الهلوسة (Hallucination). السلاسة دليل إتقان اللغة لا دليل صحة المحتوى.",
      "ثلاث خصائص تحكم كل قرار هندسي لاحق: عدم الحتمية (Non-determinism) فالمطالبة نفسها قد تعطي مخرجات مختلفة؛ وحساسية السياق فصياغة المطالبة وترتيب الأمثلة يغيّران النتيجة؛ وانقطاع المعرفة (Knowledge Cutoff) فالنموذج لا يعرف ما حدث بعد بيانات تدريبه ولا بياناتك الخاصة إلا إذا زودته بها في السياق أو الاسترجاع. من يبني منتجًا دون هذه الخصائص في الحسبان يبني عرضًا تجريبيًا لا نظامًا.",
      "الاستخدام الصحيح يطابق كلفة الخطأ مع طبقة التحقق: مسودة تسويقية يراجعها إنسان رخيصة الخطأ، ورد دعم يستند لوثائقك يحتاج استرجاعًا واستشهادًا، وقرار طبي أو مالي أو حذف بيانات لا يُترك لمخرج نموذج دون ضوابط صارمة وموافقة بشرية. النموذج محرك توليد واقتراح ممتاز، وطبقات الاسترجاع والأدوات والتقييم والحوكمة حوله هي ما يجعله منتجًا موثوقًا؛ هذا هو قوس الكورس من الأساسيات إلى المشروع الختامي.",
    ],
    explanationEn: [
      "A discriminative model draws a boundary between classes: is this message spam, what is this house worth? A generative model learns the data distribution itself to produce new samples resembling it: text, image, audio, code. A large language model is the special case: trained on vast text with one seemingly simple objective, next-token prediction. Mastering it yields translation, summarization, coding, and answering, because all are text patterns in the data.",
      "Generation is a loop: the prompt is tokenized, the model scores every possible next token, a decoding strategy picks one, it joins the context, and the loop repeats until a stop token or length limit. The model consults no separate fact store; its knowledge is compressed into weights from training, so it can produce a fluent, confident, entirely wrong sentence: hallucination. Fluency proves language mastery, not content truth.",
      "Three properties govern every later engineering decision: non-determinism, so the same prompt may yield different outputs; context sensitivity, so phrasing and example order change results; and knowledge cutoff, so the model knows nothing after its training data nor your private data unless you supply it via context or retrieval. Building without these in mind builds a demo, not a system.",
      "Correct use matches error cost with a verification layer: a marketing draft a human reviews is cheap to get wrong, a support answer grounded in your docs needs retrieval and citations, and a medical, financial, or data-deletion decision never rests on raw model output without strict controls and human approval. The model is an excellent generation and proposal engine; the retrieval, tools, evaluation, and governance around it make it a trustworthy product—that is this course's arc to the capstone.",
    ],
    sections: [
      {
        title: {
          ar: "رحلة رمز واحد: من المطالبة إلى الجملة",
          en: "One token's journey: from prompt to sentence",
        },
        paragraphs: {
          ar: [
            "تخيل مطالبة: «عاصمة اليابان هي». يحوّلها المُرمّز (Tokenizer) إلى رموز، تمر عبر طبقات النموذج، ويخرج توزيع احتمالات على المفردات كلها: «طوكيو» احتمالها الأعلى، و«أوساكا» أقل، و«القمر» شبه صفر. اختيار الرمز ثم إعادته للسياق وتكرار العملية يبني الجملة كلمة كلمة، ولهذا يظهر النص متدفقًا في واجهات المحادثة.",
            "لاحظ أن النموذج لم «يبحث» عن العاصمة؛ النمط الإحصائي في نصوص التدريب جعل «طوكيو» التكملة الأرجح. حين تكون الحقيقة نادرة أو حديثة أو خاصة بشركتك، قد تتفوق تكملة سلسة خاطئة على الحقيقة الغائبة، وهنا يولد احتياج الاسترجاع المعزز بالتوليد (RAG) الذي ندرسه في الوحدة الثانية.",
          ],
          en: [
            "Imagine the prompt 'The capital of Japan is'. The tokenizer splits it into tokens, they pass through the model's layers, and out comes a probability distribution over the whole vocabulary: 'Tokyo' highest, 'Osaka' lower, 'the moon' near zero. Picking a token, feeding it back, and repeating builds the sentence word by word, which is why chat UIs stream text.",
            "Notice the model never looked up the capital; statistical patterns in training text made 'Tokyo' the likeliest completion. When a fact is rare, recent, or private to your company, a fluent wrong completion can beat the absent truth—hence the need for retrieval-augmented generation (RAG), studied in unit two.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# Toy next-token distribution: generation = repeated sampling\nimport random\nrandom.seed(7)\ndist = {"Tokyo": 0.82, "Osaka": 0.09, "Kyoto": 0.05, "the moon": 0.0001}\nfor _ in range(5):\n    pick = random.choices(list(dist), weights=dist.values())[0]\n    print("The capital of Japan is", pick)',
          explanation: {
            ar: "محاكاة مبسطة: التوليد سحب متكرر من توزيع احتمالات.",
            en: "A miniature simulation: generation is repeated sampling from a distribution.",
          },
          expectedOutput: "The capital of Japan is Tokyo\nThe capital of Japan is Tokyo\nThe capital of Japan is Tokyo\nThe capital of Japan is Tokyo\nThe capital of Japan is Tokyo",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الاحتمال ليس يقينًا",
            en: "Note: probability is not certainty",
          },
          body: {
            ar: "رمز احتماله 82% يعني أن 18% من العينات شيء آخر؛ صمّم منتجك على التوزيع لا على العينة التي رأيتها.",
            en: "An 82% token means 18% of samples are something else; design for the distribution, not the sample you saw.",
          },
        },
      },
      {
        title: {
          ar: "خريطة القدرات والحدود بلا مبالغة",
          en: "A capability and limits map without hype",
        },
        paragraphs: {
          ar: [
            "يتفوق النموذج في تحويل النصوص وتلخيصها وتصنيفها وكتابة مسودات وكود واستخراج بنية من نص حر، لأنها أنماط لغوية غنية في تدريبه. ويضعف في الحساب الدقيق متعدد الخطوات، والحقائق النادرة أو الحديثة، وتتبع قيود طويلة متعارضة، ومعرفة بياناتك الداخلية. الضعف ليس عيبًا مؤقتًا يختفي بالتمني؛ إنه نتيجة معمارية التنبؤ بالرمز، ويُعالج هندسيًا بالأدوات والاسترجاع والتحقق.",
            "قاعدة عملية: إذا كانت المهمة تحتاج إجابة واحدة صحيحة قابلة للتحقق آليًا، فاجعل النموذج يقترح واجعل كودًا حتميًا أو مصدرًا موثوقًا يحسم. آلة حاسبة للحساب، وقاعدة بيانات للحقائق، ومترجم كود للتنفيذ، واختبارات للتحقق من الكود المولّد. النموذج في المنتصف يفهم النية ويصيغ، والأنظمة الحتمية حوله تضمن الصحة.",
          ],
          en: [
            "Models excel at transforming, summarizing, and classifying text, drafting, coding, and extracting structure from free text—rich language patterns in training. They weaken at precise multi-step arithmetic, rare or recent facts, tracking long conflicting constraints, and knowing your internal data. This weakness is not a temporary flaw to wish away; it follows from the next-token architecture and is handled engineeringly with tools, retrieval, and verification.",
            "Practical rule: if a task needs one verifiably correct answer, let the model propose and deterministic code or a trusted source decide. A calculator for arithmetic, a database for facts, a compiler for execution, tests for generated code. The model in the middle understands intent and drafts; deterministic systems around it guarantee correctness.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Toy stand-ins below so this sketch runs on its own; production swaps in the real service.\nDB = {\"capital of Egypt\": \"Cairo\"}\ndef llm_generate(payload):\n    return \"model draft\"\n# Route by task type: model proposes, deterministic code decides\ndef handle(task, payload):\n    if task == \"arithmetic\":\n        return eval(payload, {\"__builtins__\": {}}, {})  # calculator, not LLM\n    if task == \"fact_lookup\":\n        return DB[payload]          # database, not memory of weights\n    return llm_generate(payload)    # drafting, summarizing, classifying\nprint(handle(\"arithmetic\", \"2 + 3\"))\nprint(handle(\"drafting\", \"write a welcome note\"))",
          explanation: {
            ar: "التوجيه بحسب نوع المهمة قلب التصميم الموثوق.",
            en: "Routing by task type is the heart of trustworthy design.",
          },
          expectedOutput: "5\nmodel draft",
        },
        table: {
          title: {
            ar: "قرار: أين يصلح التوليد وأين يلزم الحسم الحتمي؟",
            en: "Decision: where does generation fit and where is determinism required?",
          },
          headers: {
            ar: ["المهمة", "الأداة الأنسب", "التحقق الواجب"],
            en: ["Task", "Best tool", "Required verification"],
          },
          rows: [
            {
              cellsAr: ["تلخيص اجتماع", "نموذج لغوي", "مراجعة بشرية للقرارات"],
              cellsEn: [
                "Meeting summary",
                "Language model",
                "Human review of decisions",
              ],
            },
            {
              cellsAr: ["حساب فاتورة بدقة", "كود حتمي", "اختبارات وحدات"],
              cellsEn: [
                "Exact invoice math",
                "Deterministic code",
                "Unit tests",
              ],
            },
            {
              cellsAr: [
                "إجابة من وثائق الشركة",
                "استرجاع + نموذج",
                "استشهاد بالمصدر",
              ],
              cellsEn: [
                "Answer from company docs",
                "Retrieval + model",
                "Source citations",
              ],
            },
            {
              cellsAr: ["حذف حساب مستخدم", "كود + موافقة بشرية", "تدقيق وسجل"],
              cellsEn: [
                "Delete a user account",
                "Code + human approval",
                "Audit log",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اسأل عن كلفة الخطأ أولًا",
            en: "Tip: ask the cost of error first",
          },
          body: {
            ar: "قبل اختيار النموذج اسأل: ماذا يحدث إذا أخطأ؟ الإجابة تحدد التحقق والموافقة والميزانية.",
            en: "Before choosing a model ask: what happens if it errs? The answer sets verification, approval, and budget.",
          },
        },
      },
      {
        title: {
          ar: "من محادثة مبهرة إلى منتج يقاس",
          en: "From impressive chat to a measured product",
        },
        paragraphs: {
          ar: [
            "العرض التجريبي ينجح بمطالبة مختارة ومخرج محظوظ؛ المنتج ينجح على آلاف المدخلات المتنوعة بما فيها العدائية والغامضة والعربية بلهجاتها. الفجوة بينهما تُغلق بمجموعة تقييم ذهبية (Golden Set) من حالات حقيقية، ومقاييس آلية وبشرية، وتسجيل كل طلب ومخرج، وحدود أمان، وخطة تراجع عند فشل النموذج أو غلاء كلفته. كل درس لاحق يضيف طبقة من هذه الطبقات.",
            "لذلك ترتيب الكورس مقصود: فهم النموذج والرموز والمحولات والتدريب والعينة والمطالبات والمخرجات المنظمة، ثم البناء بالواجهات البرمجية والتضمين والاسترجاع والوكلاء والضبط الدقيق، ثم التقييم والأمان والوسائط المتعددة والكلفة والنشر والحوكمة ومشروع ختامي يجمعها بروبرك 100 نقطة.",
          ],
          en: [
            "A demo succeeds with a chosen prompt and a lucky output; a product succeeds on thousands of varied inputs, including adversarial, ambiguous, and dialectal Arabic ones. The gap closes with a golden evaluation set of real cases, automated and human metrics, logging every request and output, safety limits, and a fallback plan when the model fails or costs spike. Every later lesson adds one such layer.",
            "Hence the course order: model, tokens, transformers, training, sampling, prompting, structured output; then building with APIs, embeddings, retrieval, agents, fine-tuning; then evaluation, safety, multimodal, cost, deployment, governance, and a capstone combining them under a 100-point rubric.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Toy stand-ins below so this sketch runs on its own; production swaps in the real service.\nfrom types import SimpleNamespace\ndef log_request(user_input): pass\ndef build_prompt(user_input): return user_input\ndef llm_generate(prompt): return \"draft answer\"\ndef verify(draft): return SimpleNamespace(ok=True, text=draft)\ndef fallback(user_input): return \"safe fallback\"\n# The product loop around any model call\ndef answer(user_input):\n    log_request(user_input)\n    draft = llm_generate(build_prompt(user_input))\n    checked = verify(draft)          # schema, facts, policy\n    return checked.text if checked.ok else fallback(user_input)\nprint(answer(\"hello\"))",
          explanation: {
            ar: "حلقة المنتج: تسجيل وتوليد وتحقق وبديل آمن.",
            en: "The product loop: log, generate, verify, safe fallback.",
          },
          expectedOutput: "draft answer",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تنشر مخرجًا خامًا للمستخدم",
            en: "Warning: never ship raw output to users",
          },
          body: {
            ar: "المخرج الخام قد يهلوس أو يسرّب أو يسيء؛ طبقة تحقق بين النموذج والمستخدم إلزامية في الإنتاج.",
            en: "Raw output can hallucinate, leak, or offend; a verification layer between model and user is mandatory in production.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: معاملة النموذج كقاعدة حقائق",
          en: "Mistake: treating the model as a fact database",
        },
        body: {
          ar: "سؤال النموذج عن سياسة شركتك الداخلية ينتج إجابة معقولة الشكل مخترعة؛ زوّده بالوثائق عبر الاسترجاع.",
          en: "Asking about your internal policy yields a plausible invented answer; supply documents via retrieval.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الحكم من محادثة واحدة",
          en: "Mistake: judging from one chat",
        },
        body: {
          ar: "عينة واحدة محظوظة لا تمثل التوزيع؛ قيّم على عشرات الحالات المتنوعة قبل أي قرار.",
          en: "One lucky sample does not represent the distribution; evaluate on dozens of varied cases first.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: إخفاء عدم اليقين عن المستخدم",
          en: "Mistake: hiding uncertainty from users",
        },
        body: {
          ar: "عرض المخرج بثقة مطلقة دون مصدر أو تنبيه يحوّل هلوسة متوقعة إلى ضرر حقيقي.",
          en: "Presenting output with absolute confidence, no source or caveat, turns expected hallucination into real harm.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صنّف عشر مهام",
          en: "Exercise: classify ten tasks",
        },
        prompt: {
          ar: "اختر عشر مهام من عملك وصنّف كلًا: توليد حر، توليد مع استرجاع، حتمي بالكود، أو موافقة بشرية، مع كلفة الخطأ.",
          en: "Pick ten tasks from your work and classify each: free generation, generation with retrieval, deterministic code, or human approval, with error cost.",
        },
        requirements: {
          ar: ["عشر مهام مصنفة بمبرر", "كلفة خطأ لكل مهمة"],
          en: ["Ten classified tasks with rationale", "Error cost per task"],
        },
        hint: {
          ar: "اسأل: هل توجد إجابة صحيحة واحدة؟ وهل الخطأ قابل للتراجع؟",
          en: "Ask: is there one correct answer? Is an error reversible?",
        },
        solution: {
          language: "python",
          code: 'tasks = [\n    ("draft marketing email", "generate", "low"),\n    ("compute payroll tax", "deterministic", "high"),\n    ("answer from HR policy", "retrieval", "medium"),\n    ("approve a refund", "human approval", "high"),\n]\nfor name, route, cost in tasks:\n    print(f"{name:24s} {route:16s} error-cost={cost}")',
          explanation: {
            ar: "التصنيف بحسب كلفة الخطأ يقرر المعمارية قبل اختيار النموذج.",
            en: "Classifying by error cost decides architecture before model choice.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اصطد هلوسة بأمان",
          en: "Exercise: catch a hallucination safely",
        },
        prompt: {
          ar: "اطلب من نموذج مرجعًا أكاديميًا دقيقًا عن موضوع ضيق، ثم تحقق من وجوده بمصدر مستقل وسجّل النتيجة.",
          en: "Ask a model for a precise academic reference on a narrow topic, then verify its existence independently and record the result.",
        },
        requirements: {
          ar: ["المطالبة والمخرج موثقان", "تحقق مستقل وخلاصة"],
          en: [
            "Prompt and output documented",
            "Independent verification and conclusion",
          ],
        },
        hint: {
          ar: "المراجع المخترعة بأسماء مؤلفين حقيقيين نمط هلوسة كلاسيكي.",
          en: "Invented references with real author names are a classic hallucination pattern.",
        },
        solution: {
          language: "python",
          code: 'checks = {"title_found": False, "doi_resolves": False, "authors_match": True}\nverdict = "trustworthy" if all(checks.values()) else "hallucinated: do not cite"\nprint(checks, "->", verdict)',
          explanation: {
            ar: "التحقق المستقل وحده يفرّق المرجع الحقيقي عن المخترع السلس.",
            en: "Only independent verification separates a real reference from a fluent invention.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النموذج اللغوي متنبئ بالرمز التالي، لا قاعدة حقائق ولا عقلًا بشريًا.",
      "الهلوسة نتيجة طبيعية للاحتمال وتعالج بالاسترجاع والتحقق لا بالتمني.",
      "عدم الحتمية وحساسية السياق وانقطاع المعرفة خصائص تصميم أساسية.",
      "كلفة الخطأ تحدد طبقة التحقق والموافقة البشرية لكل استخدام.",
      "المنتج الموثوق نموذج محاط باسترجاع وأدوات وتقييم وحوكمة.",
    ],
    takeawaysEn: [
      "An LLM predicts the next token; it is neither a fact database nor a human mind.",
      "Hallucination follows from probability and is handled by retrieval and verification.",
      "Non-determinism, context sensitivity, and cutoff are core design properties.",
      "Error cost sets the verification and human-approval layer per use case.",
      "A trustworthy product is a model wrapped in retrieval, tools, evaluation, and governance.",
    ],
    glossary: [
      {
        term: "الذكاء الاصطناعي التوليدي (Generative AI)",
        definition: {
          ar: "نماذج تنتج محتوى جديدًا من توزيع متعلم.",
          en: "Models producing new content from a learned distribution.",
        },
      },
      {
        term: "النموذج اللغوي الكبير (Large Language Model)",
        definition: {
          ar: "نموذج محولات ضخم مدرب على نصوص للتنبؤ بالرمز التالي.",
          en: "A huge transformer trained on text to predict the next token.",
        },
      },
      {
        term: "التنبؤ بالرمز التالي (Next-Token Prediction)",
        definition: {
          ar: "هدف التدريب: احتمال الرمز التالي في التسلسل.",
          en: "Training objective: probability of the next token in sequence.",
        },
      },
      {
        term: "الهلوسة (Hallucination)",
        definition: {
          ar: "مخرج سلس واثق لكنه خاطئ أو مخترع.",
          en: "Fluent confident output that is wrong or invented.",
        },
      },
      {
        term: "انقطاع المعرفة (Knowledge Cutoff)",
        definition: {
          ar: "تاريخ توقف بيانات التدريب فلا يعرف النموذج بعده.",
          en: "Date training data ends; the model knows nothing after it.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Mental model in code: sample, verify, route\ndraft = llm_generate("Summarize this meeting: ...")\nassert verify_schema(draft) and verify_facts(draft)\nprint("ship only after verification")',
    quiz: [
      {
        questionAr:
          "فريق يسأل النموذج عن رصيد حساب عميل مباشرة ويعرض إجابته. الخلل الجوهري؟",
        questionEn:
          "A team asks the model for a customer's account balance and shows its answer. The core flaw?",
        optionsAr: [
          "النموذج بطيء جدًا",
          "الرصيد حقيقة حية في قاعدة بيانات لا في أوزان النموذج",
          "المطالبة قصيرة",
          "النموذج يحتاج حرارة أعلى",
        ],
        optionsEn: [
          "The model is too slow",
          "Balance is a live fact in a database, not in model weights",
          "The prompt is short",
          "The model needs higher temperature",
        ],
        answer: 1,
        explanationAr:
          "الحقائق الحية والخاصة تُجلب بأدوات وقواعد بيانات، لا تُستنتج من الأوزان.",
        explanationEn:
          "Live private facts are fetched via tools and databases, not inferred from weights.",
      },
      {
        questionAr:
          "لماذا قد يعطي النموذج مرجعًا أكاديميًا غير موجود بصياغة مقنعة؟",
        questionEn:
          "Why might a model give a nonexistent academic reference convincingly?",
        optionsAr: [
          "لأنه متصل بالإنترنت سرًا",
          "لأن المستخدم أخطأ الإملاء",
          "لأنه يتنبأ بنص مرجعي الشكل لا يسترجع سجلًا حقيقيًا",
          "لأنه يكره الأكاديميين",
        ],
        optionsEn: [
          "It is secretly online",
          "The user misspelled",
          "It predicts reference-shaped text rather than retrieving a real record",
          "It dislikes academics",
        ],
        answer: 2,
        explanationAr:
          "التنبؤ بالشكل اللغوي للمرجع لا يضمن وجوده؛ التحقق المستقل واجب.",
        explanationEn:
          "Predicting reference-shaped language does not guarantee existence; verify independently.",
      },
      {
        questionAr: "أي مهمة أنسب لتوليد حر مع مراجعة بشرية خفيفة؟",
        questionEn:
          "Which task best fits free generation with light human review?",
        optionsAr: [
          "حساب ضرائب الرواتب",
          "حذف بيانات مستخدم",
          "تشخيص طبي نهائي",
          "مسودة منشور تسويقي",
        ],
        optionsEn: [
          "Payroll tax computation",
          "Deleting user data",
          "Final medical diagnosis",
          "A marketing post draft",
        ],
        answer: 3,
        explanationAr: "المسودة منخفضة كلفة الخطأ وقابلة للمراجعة والتراجع.",
        explanationEn:
          "A draft is low error-cost and reviewable and reversible.",
      },
      {
        questionAr: "مطالبة واحدة أعطت مخرجًا ممتازًا في العرض. قبل الإطلاق يجب؟",
        questionEn:
          "One prompt gave excellent output in the demo. Before launch you must?",
        optionsAr: [
          "التقييم على مجموعة حالات متنوعة وقياس الفشل",
          "الإطلاق فورًا",
          "رفع الحرارة",
          "إخفاء المطالبة",
        ],
        optionsEn: [
          "Evaluate on a varied case set and measure failures",
          "Launch immediately",
          "Raise temperature",
          "Hide the prompt",
        ],
        answer: 0,
        explanationAr:
          "العينة الواحدة لا تمثل التوزيع؛ التقييم المنهجي شرط الإطلاق.",
        explanationEn:
          "One sample does not represent the distribution; systematic evaluation gates launch.",
      },
    ],
  },
  {
    slug: "tokens-context-window",
    titleAr:
      "الرموز ونافذة السياق (Tokens & Context Window): كيف يقرأ النموذج العربية ويحاسبك عليها",
    titleEn:
      "Tokens and the context window: how the model reads Arabic and bills you for it",
    summaryAr:
      "النموذج لا يقرأ كلمات بل رموزًا (Tokens) من مُرمّز مثل ترميز أزواج البايت (Byte Pair Encoding)، وكل رمز يستهلك من نافذة السياق (Context Window) ويُحاسب بسعر. العربية غالبًا تستهلك رموزًا أكثر من الإنجليزية للنص نفسه، ما يؤثر في الكلفة والسرعة وكم الوثائق التي تتسع. نفهم هنا العدّ والتقطيع وحدود النافذة واستراتيجيات إدارة سياق طويل دون فقدان المهم.",
    summaryEn:
      "The model reads not words but tokens from a tokenizer such as byte pair encoding, and each token consumes context window and is billed. Arabic often uses more tokens than English for the same text, affecting cost, speed, and how many documents fit. Here we master counting, chunking, window limits, and managing long context without losing what matters.",
    duration: "55 دقيقة",
    source: "https://platform.openai.com/docs/concepts/tokens",
    prerequisitesAr: [
      "الدرس السابق: حلقة التوليد والتنبؤ بالرمز التالي.",
      "حساب بسيط للنسب والكلفة؛ لا حاجة لمعرفة لغويات عميقة.",
      "سنقارن نصًا عربيًا وإنجليزيًا مكافئًا بعدّ الرموز عمليًا.",
    ],
    prerequisitesEn: [
      "Previous lesson: the generation loop and next-token prediction.",
      "Simple ratio and cost arithmetic; no deep linguistics needed.",
      "We compare equivalent Arabic and English text by counting tokens hands-on.",
    ],
    objectivesAr: [
      "شرح كيف يقطّع ترميز أزواج البايت النص إلى رموز متكررة.",
      "عدّ رموز مطالبة ومخرج وتقدير كلفة الطلب قبل إرساله.",
      "تفسير لماذا تكلف العربية رموزًا أكثر غالبًا وأثر ذلك في التصميم.",
      "إدارة نافذة سياق محدودة: تلخيص وتقطيع واسترجاع وترتيب أولويات.",
      "تجنب أخطاء قص السياق الصامت وفقدان التعليمات في المنتصف.",
    ],
    objectivesEn: [
      "Explain how byte pair encoding splits text into frequent tokens.",
      "Count prompt and output tokens and estimate request cost before sending.",
      "Explain why Arabic often costs more tokens and its design impact.",
      "Manage a limited context window: summarize, chunk, retrieve, prioritize.",
      "Avoid silent truncation and lost-in-the-middle instruction failures.",
    ],
    explanationAr: [
      "المُرمّز (Tokenizer) قاموس قطع نصية متكررة تعلّمها من بيانات ضخمة بخوارزمية ترميز أزواج البايت (BPE): يبدأ بالبايتات ويدمج أكثر الأزواج تكرارًا حتى يبني مفردات بعشرات أو مئات آلاف الرموز. الكلمة الإنجليزية الشائعة رمز واحد، والنادرة تتفتت لقطع، والأرقام والمسافات والرموز الخاصة لها رموزها. النموذج يتعامل مع أرقام هذه الرموز فقط، فكل حسابات الطول والكلفة والحدود بالرموز لا بالحروف ولا الكلمات.",
      "العربية تدفع ضريبة رمزية غالبًا: بيانات تدريب المُرمّزات الكبرى إنجليزية الغلبة، فالكلمة العربية الواحدة قد تتفتت إلى رموز عدة بينما مكافئها الإنجليزي رمز أو اثنان، وتزيدها التشكيلات واللواصق. النتيجة العملية: مطالبة عربية أطول رمزيًا، كلفة أعلى، نافذة تمتلئ أسرع، وحد مخرج يُستهلك أسرع. التصميم الواعي يقيس بالرموز الفعلية لنصوصه العربية ولا يفترض نسبة الإنجليزية الشهيرة أربعة أحرف للرمز.",
      "نافذة السياق (Context Window) هي كل ما يراه النموذج في طلب واحد: تعليمات النظام والمحادثة والوثائق المسترجعة والمخرج المتولد معًا. تجاوزها يعني قصًا أو رفضًا أو نسيان البداية، وحتى داخلها يضعف الانتباه للمعلومات المدفونة في المنتصف الطويل، ظاهرة الضياع في المنتصف (Lost in the Middle). نافذة أكبر لا تعني ذاكرة مثالية؛ تعني مساحة يجب إدارتها بترتيب وأولوية.",
      "إدارة السياق حرفة: عدّ الرموز قبل الإرسال، واحجز ميزانية للمخرج، وضع التعليمات الحاسمة في البداية والنهاية، ولخّص المحادثات الطويلة دوريًا، واسترجع المقاطع ذات الصلة فقط بدل حشو وثائق كاملة، وقطّع المستندات الطويلة بتداخل مدروس. كل رمز زائد كلفة وزمن تشتيت؛ السياق الجيد ليس الأطول بل الأكثف صلة بالمهمة.",
    ],
    explanationEn: [
      "A tokenizer is a dictionary of frequent text pieces learned from huge data with byte pair encoding (BPE): starting from bytes, it merges the most frequent pairs into a vocabulary of tens or hundreds of thousands of tokens. A common English word is one token, a rare one fragments, digits and spaces have their own tokens. The model handles only token ids, so all length, cost, and limits are in tokens, not characters or words.",
      "Arabic often pays a token tax: major tokenizers trained mostly on English, so one Arabic word may fragment into several tokens while its English equivalent is one or two, worsened by diacritics and clitics. Practically: longer Arabic prompts in tokens, higher cost, faster-filling window, faster-consumed output limit. Aware design measures actual tokens of its Arabic text and never assumes the famous English four-characters-per-token ratio.",
      "The context window is everything the model sees in one request: system instructions, conversation, retrieved documents, and generated output together. Exceeding it means truncation, rejection, or forgetting the beginning, and even inside it attention weakens for information buried in a long middle—lost in the middle. A bigger window is not perfect memory; it is space to manage with ordering and priority.",
      "Context management is a craft: count tokens before sending, reserve an output budget, place critical instructions at start and end, summarize long conversations periodically, retrieve only relevant passages instead of stuffing whole documents, and chunk long texts with deliberate overlap. Every extra token is cost, latency, and distraction; good context is not the longest but the densest in relevance.",
    ],
    sections: [
      {
        title: {
          ar: "عدّ الرموز قبل أن تدفع",
          en: "Count tokens before you pay",
        },
        paragraphs: {
          ar: [
            "كل مزود يوفر مكتبة عدّ أو نقطة نهاية لتقدير الرموز، والقاعدة أن تعدّ محليًا قبل الطلب لترفض أو تقصّر أو تلخّص بوعي لا بمفاجأة فاتورة أو خطأ حد. سجّل رموز المدخل والمخرج مع كل طلب لتعرف كلفة كل ميزة ومستخدم، فالكلفة في منتجات الذكاء التوليدي متغير تشغيلي يومي لا بند محاسبة شهري.",
            "قارن عمليًا: جملة عربية ومكافئها الإنجليزي على مُرمّز نموذجك، وكرر على نصوص حقيقية من منتجك: أسئلة دعم ووثائق وعقود. النسبة التي تقيسها هي أساس تسعيرك وحدودك، لا أرقام تسويقية عامة.",
          ],
          en: [
            "Every provider offers a counting library or endpoint; count locally before the request so you reject, shorten, or summarize deliberately, not by surprise bill or limit error. Log input and output tokens per request to know each feature's and user's cost—cost in generative products is a daily operational variable, not a monthly accounting line.",
            "Compare hands-on: an Arabic sentence and its English equivalent on your model's tokenizer, repeated on real product text: support questions, documents, contracts. The ratio you measure grounds your pricing and limits, not generic marketing numbers.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# Rough local estimate; replace with your provider tokenizer in production\ndef estimate_tokens(text):\n    # Arabic text typically fragments more than English\n    arabic = sum(1 for ch in text if "\\u0600" <= ch <= "\\u06ff")\n    other = len(text) - arabic\n    return int(arabic / 1.8 + other / 4)\n\nfor t in ["Hello, how can I help you today?", "مرحبًا، كيف يمكنني مساعدتك اليوم؟"]:\n    print(estimate_tokens(t), t)',
          explanation: {
            ar: "تقدير أولي يوضح فرق العربية؛ الإنتاج يستخدم مُرمّز المزود نفسه.",
            en: "A first estimate showing the Arabic gap; production uses the provider tokenizer itself.",
          },
          expectedOutput: "8 Hello, how can I help you today?\n17 مرحبًا، كيف يمكنني مساعدتك اليوم؟",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: التقدير لا يغني عن العدّ الفعلي",
            en: "Note: estimation never replaces real counting",
          },
          body: {
            ar: "نسب الحروف تختلف بالمجال واللهجة؛ عدّ بمُرمّز النموذج المستهدف قبل قرارات الكلفة والحدود.",
            en: "Character ratios vary by domain and dialect; count with the target model's tokenizer before cost and limit decisions.",
          },
        },
      },
      {
        title: {
          ar: "ميزانية السياق: توزيع النافذة على المكونات",
          en: "Context budget: allocating the window across components",
        },
        paragraphs: {
          ar: [
            "عامل النافذة كميزانية: تعليمات نظام ثابتة، وأمثلة قليلة، وتاريخ محادثة ملخّص، ومقاطع مسترجعة، وسؤال المستخدم، واحتياطي مخرج لا يُمس. حين يضيق المجموع احذف الأقل صلة أولًا: تاريخ قديم ملخّص، مقاطع ضعيفة التشابه، أمثلة زائدة، ولا تحذف تعليمات الأمان أو سؤال المستخدم أبدًا.",
            "الترتيب مهم بقدر الحجم: التعليمات الحاسمة أولًا، والأدلة المسترجعة قرب السؤال في النهاية، لأن الانتباه أقوى عند الأطراف. وثيقة مهمة مدفونة وسط خمسين ألف رمز قد تُتجاهل عمليًا رغم وجودها رسميًا في السياق.",
          ],
          en: [
            "Treat the window as a budget: fixed system instructions, few examples, summarized history, retrieved passages, the user question, and an untouchable output reserve. When tight, cut least relevant first: old summarized history, weak-similarity passages, extra examples—never safety instructions or the user question.",
            "Order matters as much as size: critical instructions first, retrieved evidence near the question at the end, because attention is strongest at the edges. A key document buried amid fifty thousand tokens may be practically ignored despite officially being in context.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# Context budget allocation with a protected output reserve\nWINDOW = 128_000\nbudget = {"system": 800, "examples": 1_200, "history_summary": 2_000,\n          "retrieved": 6_000, "question": 300, "output_reserve": 2_000}\nused = sum(budget.values())\nprint(f"used={used} free={WINDOW-used} ({used/WINDOW:.1%} of window)")',
          explanation: {
            ar: "ميزانية صريحة تمنع امتلاء النافذة بالمصادفة.",
            en: "An explicit budget prevents the window filling by accident.",
          },
          expectedOutput: "used=12300 free=115700 (9.6% of window)",
        },
        table: {
          title: {
            ar: "قرار: كيف تتعامل مع سياق يفوق النافذة؟",
            en: "Decision: how to handle context exceeding the window?",
          },
          headers: {
            ar: ["الحالة", "الاستراتيجية", "المقايضة"],
            en: ["Case", "Strategy", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "محادثة طويلة",
                "تلخيص متدحرج + آخر رسائل",
                "فقد تفاصيل قديمة دقيقة",
              ],
              cellsEn: [
                "Long chat",
                "Rolling summary + recent messages",
                "Loses fine old details",
              ],
            },
            {
              cellsAr: [
                "وثائق ضخمة",
                "تقطيع واسترجاع الأقرب",
                "يحتاج فهرس تضمين",
              ],
              cellsEn: [
                "Huge documents",
                "Chunk and retrieve closest",
                "Needs an embedding index",
              ],
            },
            {
              cellsAr: [
                "عقد واحد حاسم",
                "نافذة كبيرة + ترتيب أطراف",
                "كلفة أعلى لكل طلب",
              ],
              cellsEn: [
                "One critical contract",
                "Large window + edge ordering",
                "Higher cost per request",
              ],
            },
            {
              cellsAr: ["أمثلة كثيرة", "اختيار الأقرب للسؤال", "تعقيد اختيار"],
              cellsEn: [
                "Many examples",
                "Select closest to question",
                "Selection complexity",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: احجز المخرج قبل حشو المدخل",
            en: "Tip: reserve output before stuffing input",
          },
          body: {
            ar: "أشهر فشل: سياق ممتلئ يقطع الإجابة في منتصف الجملة؛ احتياطي المخرج جزء من الميزانية لا فائض.",
            en: "The classic failure: a full context cuts the answer mid-sentence; output reserve is budget, not surplus.",
          },
        },
      },
      {
        title: {
          ar: "المحادثات الطويلة والوثائق الضخمة",
          en: "Long conversations and huge documents",
        },
        paragraphs: {
          ar: [
            "محادثة دعم تمتد مئة رسالة لا تُرسل كاملة كل مرة: لخّص القديم في حقائق وقرارات، وأبقِ آخر رسائل حرفيًا، واحفظ الكيانات الحاسمة كرقم الطلب والاسم في ذاكرة منظمة خارج النموذج. التلخيص نفسه قد يفقد تفاصيل، فاختبره بحالات تسأل عن معلومة قديمة وتأكد أنها نجت.",
            "وثيقة من ثلاثمئة صفحة لا تدخل النافذة ولو اتسعت: قطّعها مقاطع ذات معنى مع تداخل، وفهرسها بالتضمين، واسترجع الأقرب للسؤال. هذا هو جسر درس الاسترجاع المعزز بالتوليد لاحقًا؛ النافذة الكبيرة تخفف الحاجة ولا تلغيها، لأن الكلفة والتشتيت ينموان مع كل رمز.",
          ],
          en: [
            "A hundred-message support chat is not resent whole each time: summarize the old into facts and decisions, keep recent messages verbatim, and store critical entities like order number and name in structured memory outside the model. Summarization itself can lose details, so test it with cases asking about old information and confirm it survived.",
            "A three-hundred-page document does not enter the window even if it fits: chunk it meaningfully with overlap, index by embedding, retrieve the closest to the question. That bridges to retrieval-augmented generation later; a large window reduces the need, never eliminates it, since cost and distraction grow with every token.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Toy stand-ins below so this sketch runs on its own; production swaps in the real service.\ndef summarize(old):\n    return f\"{len(old)} old messages compressed\"\n# Rolling summary: keep recent verbatim, compress the old\ndef build_context(messages, keep_last=6):\n    old, recent = messages[:-keep_last], messages[-keep_last:]\n    summary = summarize(old) if old else \"\"\n    return [{\"role\": \"system\", \"content\": f\"Summary so far: {summary}\"}] + recent\nmessages = [{\"role\": \"user\", \"content\": f\"m{i}\"} for i in range(8)]\ncontext = build_context(messages)\nprint(context[0][\"content\"])\nprint(len(context), \"messages kept\")",
          explanation: {
            ar: "تلخيص متدحرج يوازن الذاكرة والكلفة.",
            en: "A rolling summary balances memory and cost.",
          },
          expectedOutput: "Summary so far: 2 old messages compressed\n7 messages kept",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: القص الصامت يفقد التعليمات",
            en: "Warning: silent truncation loses instructions",
          },
          body: {
            ar: "إذا قصّ النظام السياق من البداية اختفت تعليمات الأمان أولًا؛ قصّ بنفسك بوعي وسجّل ما حذفت.",
            en: "If the system truncates from the start, safety instructions vanish first; truncate deliberately yourself and log what you cut.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: افتراض نسبة الإنجليزية للعربية",
          en: "Mistake: assuming the English ratio for Arabic",
        },
        body: {
          ar: "تقدير كلفة منتج عربي بنسبة أربعة أحرف للرمز يقلل التقدير بحدة؛ قس نصوصك الفعلية.",
          en: "Estimating an Arabic product at four chars per token badly underestimates; measure your real text.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حشو النافذة لأنها تتسع",
          en: "Mistake: stuffing the window because it fits",
        },
        body: {
          ar: "سياق أطول كلفة أعلى وانتباه أضعف للمنتصف؛ الصلة أهم من الحجم.",
          en: "Longer context means higher cost and weaker middle attention; relevance beats size.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: نسيان احتياطي المخرج",
          en: "Mistake: forgetting the output reserve",
        },
        body: {
          ar: "مدخل يملأ النافذة يقطع الإجابة أو يرفض الطلب؛ احجز المخرج في الميزانية.",
          en: "Input filling the window cuts the answer or rejects the request; reserve output in the budget.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قس ضريبة العربية الرمزية",
          en: "Exercise: measure the Arabic token tax",
        },
        prompt: {
          ar: "خذ خمس جمل عربية ومكافئاتها الإنجليزية وعدّ الرموز بمُرمّز متاح واحسب النسبة المتوسطة.",
          en: "Take five Arabic sentences and English equivalents, count tokens with an available tokenizer, and compute the average ratio.",
        },
        requirements: {
          ar: ["جدول عدّ للجمل العشر", "نسبة وخلاصة تصميمية"],
          en: [
            "Count table for ten sentences",
            "Ratio and a design conclusion",
          ],
        },
        hint: {
          ar: "جرّب جملًا بلهجة عامية وأخرى فصحى رسمية وقارن.",
          en: "Try dialectal and formal sentences and compare.",
        },
        solution: {
          language: "python",
          code: 'pairs = [(12, 7), (18, 10), (25, 14), (9, 6), (30, 17)]  # (arabic, english)\nratio = sum(a for a, _ in pairs) / sum(e for _, e in pairs)\nprint(f"Arabic/English token ratio: {ratio:.2f}x")',
          explanation: {
            ar: "النسبة المقاسة على نصوصك أساس التسعير والحدود.",
            en: "The ratio measured on your texts grounds pricing and limits.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم ميزانية سياق لروبوت دعم",
          en: "Exercise: design a context budget for a support bot",
        },
        prompt: {
          ar: "نافذة 32 ألف رمز: وزّعها على نظام وأمثلة وتاريخ واسترجاع وسؤال ومخرج مع مبرر كل بند.",
          en: "A 32k window: allocate across system, examples, history, retrieval, question, and output with rationale per item.",
        },
        requirements: {
          ar: ["ميزانية مجموعها ضمن النافذة", "قاعدة حذف عند الضيق"],
          en: ["Budget summing within the window", "A cutting rule when tight"],
        },
        hint: {
          ar: "ابدأ باحتياطي المخرج وتعليمات الأمان ثم وزّع الباقي.",
          en: "Start with output reserve and safety instructions, then allocate the rest.",
        },
        solution: {
          language: "python",
          code: 'budget = {"system": 600, "examples": 900, "history": 2500,\n          "retrieved": 5000, "question": 400, "output": 1500}\nprint(sum(budget.values()), "of 32000; cut retrieved first when tight")',
          explanation: {
            ar: "ميزانية صريحة وقاعدة حذف تحمي التعليمات الحاسمة.",
            en: "An explicit budget and cutting rule protect critical instructions.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النموذج يقرأ رموزًا لا كلمات، وكل الحدود والكلفة بالرموز.",
      "العربية تستهلك رموزًا أكثر غالبًا فقس نصوصك ولا تفترض.",
      "نافذة السياق ميزانية تشمل المدخل والمخرج معًا.",
      "الضياع في المنتصف يجعل الترتيب مهمًا بقدر الحجم.",
      "التلخيص والاسترجاع والتقطيع أدوات إدارة السياق الطويل.",
    ],
    takeawaysEn: [
      "The model reads tokens, not words; all limits and cost are in tokens.",
      "Arabic usually consumes more tokens; measure your texts, do not assume.",
      "The context window is a budget covering input and output together.",
      "Lost in the middle makes ordering matter as much as size.",
      "Summarization, retrieval, and chunking manage long context.",
    ],
    glossary: [
      {
        term: "الرمز (Token)",
        definition: {
          ar: "قطعة نصية من قاموس المُرمّز يعالجها النموذج كوحدة.",
          en: "A text piece from the tokenizer vocabulary treated as one unit.",
        },
      },
      {
        term: "ترميز أزواج البايت (Byte Pair Encoding)",
        definition: {
          ar: "خوارزمية دمج الأزواج المتكررة لبناء مفردات الرموز.",
          en: "Algorithm merging frequent pairs to build the token vocabulary.",
        },
      },
      {
        term: "نافذة السياق (Context Window)",
        definition: {
          ar: "أقصى رموز يراها النموذج في طلب واحد مدخلًا ومخرجًا.",
          en: "Maximum tokens the model sees per request, input plus output.",
        },
      },
      {
        term: "الضياع في المنتصف (Lost in the Middle)",
        definition: {
          ar: "ضعف الانتباه للمعلومات وسط سياق طويل.",
          en: "Weakened attention to information in a long context's middle.",
        },
      },
      {
        term: "التقطيع (Chunking)",
        definition: {
          ar: "تقسيم وثيقة طويلة مقاطع قابلة للفهرسة والاسترجاع.",
          en: "Splitting a long document into indexable, retrievable passages.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Count, budget, then send\ntokens = count_tokens(prompt)\nassert tokens + OUTPUT_RESERVE <= CONTEXT_WINDOW\nresponse = llm(prompt, max_tokens=OUTPUT_RESERVE)",
    quiz: [
      {
        questionAr:
          "منتج عربي قدّر كلفته بنسبة الإنجليزية ففوجئ بفاتورة مضاعفة. السبب الأرجح؟",
        questionEn:
          "An Arabic product estimated cost with the English ratio and got a doubled bill. Likeliest cause?",
        optionsAr: [
          "المزود يضاعف سعر العربية",
          "النافذة صغيرة",
          "الحرارة عالية",
          "العربية تتفتت لرموز أكثر في المُرمّزات الإنجليزية الغلبة",
        ],
        optionsEn: [
          "The provider doubles Arabic price",
          "The window is small",
          "Temperature is high",
          "Arabic fragments into more tokens in English-dominant tokenizers",
        ],
        answer: 3,
        explanationAr: "ضريبة رمزية عربية معروفة؛ القياس الفعلي يمنع المفاجأة.",
        explanationEn:
          "The Arabic token tax is known; real measurement prevents surprises.",
      },
      {
        questionAr:
          "طلب يملأ النافذة بالمدخل فتُقطع الإجابة منتصف الجملة. الإصلاح؟",
        questionEn:
          "A request fills the window with input and the answer cuts mid-sentence. The fix?",
        optionsAr: [
          "حجز احتياطي مخرج في ميزانية السياق",
          "رفع الحرارة",
          "إطالة المطالبة",
          "تكرار السؤال",
        ],
        optionsEn: [
          "Reserve output budget in the context allocation",
          "Raise temperature",
          "Lengthen the prompt",
          "Repeat the question",
        ],
        answer: 0,
        explanationAr: "النافذة تشمل المخرج؛ الاحتياطي جزء من الميزانية.",
        explanationEn:
          "The window includes output; the reserve is part of the budget.",
      },
      {
        questionAr:
          "وثيقة حاسمة وسط سياق 100 ألف رمز تُتجاهل في الإجابة. الظاهرة والحل؟",
        questionEn:
          "A critical document amid 100k context is ignored in the answer. Phenomenon and fix?",
        optionsAr: [
          "هلوسة، ارفع النموذج",
          "ضياع في المنتصف، انقلها قرب السؤال أو استرجع مقطعها فقط",
          "انقطاع معرفة، درّب مجددًا",
          "ترميز، غيّر اللغة",
        ],
        optionsEn: [
          "Hallucination, upgrade model",
          "Lost in the middle; move it near the question or retrieve only its passage",
          "Cutoff, retrain",
          "Tokenization, change language",
        ],
        answer: 1,
        explanationAr:
          "الانتباه أقوى عند الأطراف؛ الترتيب والاسترجاع يعالجان الضياع.",
        explanationEn:
          "Attention is strongest at edges; ordering and retrieval fix the loss.",
      },
      {
        questionAr:
          "محادثة دعم من 200 رسالة تُرسل كاملة كل مرة. التصميم الأفضل؟",
        questionEn:
          "A 200-message support chat is resent fully each time. Better design?",
        optionsAr: [
          "إرسالها مرتين للتأكيد",
          "حذف تعليمات النظام",
          "تلخيص متدحرج للقديم وإبقاء الأخير حرفيًا وكيانات منظمة خارجيًا",
          "رفع حد المخرج فقط",
        ],
        optionsEn: [
          "Send it twice for emphasis",
          "Drop system instructions",
          "Rolling summary of old, recent verbatim, structured entities outside",
          "Only raise output limit",
        ],
        answer: 2,
        explanationAr: "التلخيص والذاكرة المنظمة يوازنان الكلفة والتذكر.",
        explanationEn:
          "Summarization and structured memory balance cost and recall.",
      },
    ],
  },
  {
    slug: "transformers-attention",
    titleAr:
      "المحولات والانتباه (Transformers & Attention): كيف يربط النموذج كل رمز بكل رمز",
    titleEn:
      "Transformers and attention: how the model relates every token to every other",
    summaryAr:
      "معمارية المحولات (Transformer) منذ ورقة «الانتباه هو كل ما تحتاجه» هي قلب النماذج اللغوية الحديثة: تضمينات (Embeddings) تحمل المعنى، وانتباه ذاتي (Self-Attention) بمفاتيح واستعلامات وقيم يزن صلة كل رمز بغيره، وطبقات مكدسة تبني فهمًا تركيبيًا، وقناع سببي يمنع رؤية المستقبل أثناء التوليد. نفهم الآلية بلا غرق رياضي وبما يكفي لقرارات هندسية صحيحة.",
    summaryEn:
      "The transformer architecture, since 'Attention Is All You Need', is the heart of modern language models: embeddings carrying meaning, self-attention with queries, keys, and values weighing each token's relevance to others, stacked layers building compositional understanding, and a causal mask preventing seeing the future during generation. We learn the mechanism without drowning in math, enough for correct engineering decisions.",
    duration: "65 دقيقة",
    source: "https://arxiv.org/abs/1706.03762",
    prerequisitesAr: [
      "الدرس السابق: الرموز ونافذة السياق.",
      "جبر خطي خفيف: متجهات وضرب نقطي بفكرة التشابه فقط.",
      "لا حاجة لاشتقاق معادلات؛ الهدف نموذج ذهني دقيق للآلية.",
    ],
    prerequisitesEn: [
      "Previous lesson: tokens and the context window.",
      "Light linear algebra: vectors and dot product as similarity only.",
      "No deriving equations; the goal is an accurate mental model of the mechanism.",
    ],
    objectivesAr: [
      "شرح التضمين كمتجه معنى تتقارب فيه المفاهيم المتشابهة.",
      "تتبع الانتباه الذاتي: استعلام ومفتاح وقيمة وأوزان انتباه.",
      "تفسير القناع السببي ولماذا يولّد النموذج من اليسار لليمين.",
      "ربط عدد الطبقات والرؤوس والأبعاد بقدرة النموذج وكلفته.",
      "تفسير كلفة الانتباه التربيعية وأثرها في السياق الطويل.",
    ],
    objectivesEn: [
      "Explain embeddings as meaning vectors where similar concepts lie close.",
      "Trace self-attention: query, key, value, and attention weights.",
      "Explain the causal mask and why generation proceeds left to right.",
      "Relate layers, heads, and dimensions to model capacity and cost.",
      "Explain quadratic attention cost and its long-context impact.",
    ],
    explanationAr: [
      "كل رمز يدخل النموذج متجهًا عدديًا هو تضمينه (Embedding): قائمة أرقام تعلّمها التدريب بحيث تتقارب متجهات المفاهيم المتشابهة وتتباعد المختلفة، وتظهر علاقات اتجاهية مدهشة كفرق «ملك ورجل» يقارب فرق «ملكة وامرأة». يضاف ترميز موضعي (Positional Encoding) يخبر النموذج بترتيب الرموز، لأن الانتباه وحده لا يعرف الأول من الأخير. من هنا يبدأ كل شيء أرقامًا قابلة للحساب المتوازي على وحدات معالجة الرسوم.",
      "الانتباه الذاتي (Self-Attention) قلب المحول: كل رمز ينتج استعلامًا (Query) يصف ما يبحث عنه، ومفتاحًا (Key) يصف ما يعرضه، وقيمة (Value) تحمل محتواه. تشابه استعلام رمز بمفاتيح غيره يعطي أوزان انتباه تحدد كم يأخذ من قيمهم. في «وضعت الكتاب على الطاولة لأنه ثقيل» ينتبه «ثقيل» إلى «الكتاب» أكثر من «الطاولة». رؤوس انتباه متعددة (Multi-Head) تلتقط علاقات مختلفة بالتوازي: نحو ومرجعية وموضع ومعنى.",
      "تتكدس طبقات المحول عشرات المرات، كل طبقة انتباه وشبكة تغذية أمامية (Feed-Forward) مع وصلات متبقية وتطبيع، فتتحول التمثيلات من معنى كلمات إلى تراكيب وعلاقات واستدلال ضمني. القناع السببي (Causal Mask) في نماذج التوليد يمنع كل موضع من رؤية الرموز اللاحقة أثناء التدريب، فيتعلم التنبؤ بالمستقبل من الماضي فقط، وهو ما يجعل التوليد تسلسليًا رمزًا بعد رمز.",
      "كلفة الانتباه تنمو تربيعيًا مع طول السياق لأن كل رمز يقارن بكل رمز، ولهذا السياق الطويل غالٍ وبطيء وتظهر تقنيات انتباه متناثر ونوافذ منزلقة وذاكرة مخزن مفاتيح وقيم (KV Cache) تعيد استخدام حسابات الماضي أثناء التوليد. فهم هذه الكلفة يفسر أسعار الرموز وزمن الاستجابة الأول ولماذا إدارة السياق في الدرس السابق اقتصادية لا تجميلية.",
    ],
    explanationEn: [
      "Each token enters as a numeric vector, its embedding: numbers learned so similar concepts lie close and different ones far, with striking directional relations like king-minus-man approximating queen-minus-woman. Positional encoding adds order information, since attention alone cannot tell first from last. From here everything is numbers computable in parallel on GPUs.",
      "Self-attention is the transformer's heart: each token produces a query describing what it seeks, a key describing what it offers, and a value carrying its content. Similarity between a token's query and others' keys yields attention weights deciding how much it takes from their values. In 'I put the book on the table because it is heavy', 'heavy' attends to 'book' more than 'table'. Multiple attention heads capture different relations in parallel: syntax, reference, position, meaning.",
      "Transformer layers stack dozens deep, each with attention and a feed-forward network plus residual connections and normalization, transforming representations from word meaning to structure, relations, and implicit reasoning. The causal mask in generative models prevents each position from seeing later tokens during training, so it learns predicting future from past only—making generation sequential, token by token.",
      "Attention cost grows quadratically with context length since every token compares with every token, making long context expensive and slow and motivating sparse attention, sliding windows, and the KV cache reusing past computation during generation. Understanding this cost explains token pricing, time to first token, and why context management last lesson is economics, not cosmetics.",
    ],
    sections: [
      {
        title: {
          ar: "الانتباه على جملة عربية صغيرة",
          en: "Attention on a small Arabic sentence",
        },
        paragraphs: {
          ar: [
            "خذ «أعطى المعلم الطالبَ الكتابَ لأنه مجتهد»: ضمير «لأنه» يعود على الطالب لا المعلم ولا الكتاب. رؤوس الانتباه تلتقط هذه المرجعية بأوزان عالية بين «لأنه» و«الطالب»، بينما رؤوس أخرى تربط الفعل بفاعله ومفعوليه. النموذج لا يملك قواعد نحوية مكتوبة؛ الأوزان تعلّمت من ملايين الأمثلة أن هذه الأنماط تتنبأ بالنص التالي أفضل.",
            "جرّب ذهنيًا تغيير كلمة واحدة: «لأنه ثقيل» تنقل الانتباه إلى الكتاب. حساسية السياق التي رأيناها في المطالبات جذورها هنا: كل رمز يعيد وزن علاقته بكل رمز، فتغيير صغير يعيد تشكيل التمثيلات كلها والمخرج تبعًا.",
          ],
          en: [
            "Take 'The teacher gave the student the book because he is diligent': 'he' refers to the student, not teacher or book. Attention heads capture this reference with high weights between 'he' and 'student', while other heads link verb to subject and objects. The model holds no written grammar rules; weights learned from millions of examples that these patterns predict next text best.",
            "Mentally change one word: 'because it is heavy' shifts attention to the book. Prompt context sensitivity roots here: every token reweighs its relation to all others, so a small change reshapes all representations and hence output.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# Toy attention weights for one query token over three keys\nimport math\nscores = {"student": 2.4, "teacher": 0.7, "book": -0.3}  # query-key similarity\nexps = {k: math.exp(v) for k, v in scores.items()}\ntotal = sum(exps.values())\nfor k, v in exps.items():\n    print(f"{k:8s} attention={v/total:.2%}")',
          explanation: {
            ar: "دالة softmax تحوّل التشابهات إلى أوزان انتباه مجموعها واحد.",
            en: "Softmax turns similarities into attention weights summing to one.",
          },
          expectedOutput:
            "student  attention=80.01%\nteacher  attention=14.62%\nbook     attention=5.38%",        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أوزان الانتباه ليست شرحًا كاملًا",
            en: "Note: attention weights are not a full explanation",
          },
          body: {
            ar: "رؤية رأس انتباه يركز على كلمة لا تثبت أن القرار جاء منها؛ التفسير يحتاج تجارب حذف وتبديل.",
            en: "Seeing a head focus on a word does not prove the decision came from it; explanation needs ablation experiments.",
          },
        },
      },
      {
        title: {
          ar: "من طبقة واحدة إلى نموذج بمليارات المعاملات",
          en: "From one layer to billions of parameters",
        },
        paragraphs: {
          ar: [
            "حجم النموذج يوصف بعدد معاملاته (Parameters): أوزان التضمين والانتباه والتغذية الأمامية. نموذج بسبعة مليارات معامل يحتاج ذاكرة تقارب 14 غيغابايت بدقة 16 بت قبل مخزن القيم والتشغيل، ولهذا التكميم (Quantization) في درس النشر يضغط الأوزان لدقة أقل. الحجم الأكبر قدرة أعمق غالبًا وكلفة واستجابة أبطأ، والمقايضة قرار منتج لا سباق أرقام.",
            "معمارية خليط الخبراء (Mixture of Experts) تفعّل جزءًا من الشبكة لكل رمز فتكبر السعة دون كلفة حساب كاملة، وتقنيات انتباه فعالة تخفف التربيعية. لا تحتاج بناءها، لكن فهمها يفسر فروق السعر والسرعة بين النماذج التي تختار بينها لاحقًا.",
          ],
          en: [
            "Model size is its parameter count: embedding, attention, and feed-forward weights. A seven-billion-parameter model needs roughly 14 GB at 16-bit precision before KV cache and runtime, hence quantization in the deployment lesson compresses weights to lower precision. Bigger usually means deeper ability, higher cost, slower response; the trade-off is a product decision, not a numbers race.",
            "Mixture-of-experts activates part of the network per token, growing capacity without full compute cost, and efficient attention techniques soften the quadratic. You need not build them, but understanding explains price and speed differences among models you later choose between.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# Memory estimate: parameters x bytes per parameter\nfor params_b, bits in [(7, 16), (7, 8), (7, 4), (70, 4)]:\n    gb = params_b * 1e9 * bits / 8 / 1e9\n    print(f"{params_b}B params at {bits}-bit -> {gb:.1f} GB weights")',
          explanation: {
            ar: "تقدير ذاكرة الأوزان أساس قرارات النشر والتكميم.",
            en: "Weight memory estimation grounds deployment and quantization decisions.",
          },
          expectedOutput: "7B params at 16-bit -> 14.0 GB weights\n7B params at 8-bit -> 7.0 GB weights\n7B params at 4-bit -> 3.5 GB weights\n70B params at 4-bit -> 35.0 GB weights",
        },
        table: {
          title: {
            ar: "قرار: أي مكوّن محول يفسر أي ظاهرة؟",
            en: "Decision: which transformer component explains which phenomenon?",
          },
          headers: {
            ar: ["الظاهرة", "المكوّن المسؤول", "الأثر الهندسي"],
            en: ["Phenomenon", "Responsible component", "Engineering effect"],
          },
          rows: [
            {
              cellsAr: [
                "فهم مرجعية الضمير",
                "الانتباه الذاتي",
                "سياق أوضح يعطي ربطًا أصح",
              ],
              cellsEn: [
                "Pronoun reference",
                "Self-attention",
                "Clearer context, correct linking",
              ],
            },
            {
              cellsAr: [
                "نسيان ترتيب الجملة",
                "الترميز الموضعي",
                "الترتيب في المطالبة مهم",
              ],
              cellsEn: [
                "Forgetting word order",
                "Positional encoding",
                "Prompt order matters",
              ],
            },
            {
              cellsAr: [
                "توليد تسلسلي بطيء",
                "القناع السببي",
                "بث متدفق يحسّن التجربة",
              ],
              cellsEn: [
                "Slow sequential generation",
                "Causal mask",
                "Streaming improves experience",
              ],
            },
            {
              cellsAr: [
                "كلفة سياق طويل",
                "انتباه تربيعي ومخزن قيم",
                "استرجاع بدل حشو",
              ],
              cellsEn: [
                "Long-context cost",
                "Quadratic attention + KV cache",
                "Retrieve instead of stuff",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختر الحجم بمهمة وتقييم لا بإعجاب",
            en: "Tip: choose size by task and evaluation, not admiration",
          },
          body: {
            ar: "نموذج صغير مضبوط قد يتفوق على عملاق عام في مهمة ضيقة وبكلفة عشرية؛ القياس يحسم.",
            en: "A small tuned model can beat a general giant on a narrow task at a tenth the cost; measurement decides.",
          },
        },
      },
      {
        title: {
          ar: "لماذا يولّد النموذج ببطء نسبيًا؟",
          en: "Why does generation feel relatively slow?",
        },
        paragraphs: {
          ar: [
            "التدريب متوازٍ لأن القناع السببي يسمح بحساب كل المواضع دفعة واحدة، أما التوليد فتسلسلي: لا يعرف الرمز الثاني قبل اختيار الأول. مخزن المفاتيح والقيم (KV Cache) يحفظ حسابات الرموز السابقة فلا يعاد حسابها كل خطوة، لكنه يستهلك ذاكرة تنمو مع السياق وعدد الطلبات المتزامنة، وهو عنق زجاجة خدمة النماذج في الإنتاج.",
            "زمن أول رمز (Time to First Token) يهيمن عليه قراءة المطالبة كلها، وسرعة الرموز التالية يهيمن عليها حجم النموذج والذاكرة. لهذا مطالبة أقصر ونموذج أصغر وبث متدفق (Streaming) يحسّنون تجربة المستخدم أكثر من أي حيلة واجهة.",
          ],
          en: [
            "Training is parallel because the causal mask allows computing all positions at once; generation is sequential: token two is unknown before choosing token one. The KV cache stores past token computations so they are not recomputed each step, but consumes memory growing with context and concurrent requests—the production serving bottleneck.",
            "Time to first token is dominated by reading the whole prompt; subsequent token speed by model size and memory. Hence shorter prompts, smaller models, and streaming improve user experience more than any interface trick.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# KV cache grows with context and concurrency (illustrative)\ndef kv_gb(layers, heads, head_dim, ctx, batch, bytes_=2):\n    return 2 * layers * heads * head_dim * ctx * batch * bytes_ / 1e9\nprint(f"KV cache ~ {kv_gb(32, 32, 128, 8192, 8):.1f} GB")',
          explanation: {
            ar: "ذاكرة مخزن القيم تفسر حدود التزامن في خدمة النماذج.",
            en: "KV cache memory explains concurrency limits in model serving.",
          },
          expectedOutput: "KV cache ~ 34.4 GB",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: السياق الطويل ليس مجانيًا أبدًا",
            en: "Warning: long context is never free",
          },
          body: {
            ar: "كل رمز سياق إضافي حساب وذاكرة وزمن وكلفة؛ املأ النافذة بصلة لا بحشو.",
            en: "Every extra context token is compute, memory, time, and cost; fill the window with relevance, not stuffing.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ظن الانتباه فهمًا بشريًا",
          en: "Mistake: mistaking attention for human understanding",
        },
        body: {
          ar: "أوزان إحصائية متقنة قد تربط خطأ في سياقات نادرة؛ اختبر لا تفترض الفهم.",
          en: "Masterful statistical weights can mislink in rare contexts; test, do not assume understanding.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل كلفة السياق التربيعية",
          en: "Mistake: ignoring quadratic context cost",
        },
        body: {
          ar: "مضاعفة السياق أكثر من مضاعفة الحساب والذاكرة؛ راقب الزمن والكلفة مع الطول.",
          en: "Doubling context more than doubles compute and memory; watch latency and cost with length.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: اختيار أكبر نموذج دائمًا",
          en: "Mistake: always picking the biggest model",
        },
        body: {
          ar: "عملاق بطيء غالٍ لمهمة تصنيف بسيطة هدر؛ الحجم يطابق المهمة بالتقييم.",
          en: "A slow expensive giant for simple classification is waste; match size to task by evaluation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احسب أوزان انتباه يدويًا",
          en: "Exercise: compute attention weights by hand",
        },
        prompt: {
          ar: "بدرجات تشابه لثلاثة مفاتيح احسب softmax وتحقق أن المجموع واحد وفسر الأعلى وزنًا.",
          en: "Given similarity scores for three keys, compute softmax, verify the sum is one, and interpret the highest weight.",
        },
        requirements: {
          ar: ["حساب صحيح مجموعًا", "تفسير لغوي للوزن الأعلى"],
          en: [
            "Correct computation summing to one",
            "Linguistic interpretation of top weight",
          ],
        },
        hint: {
          ar: "اطرح أكبر درجة قبل الأس لتجنب فيض عددي في الكود الحقيقي.",
          en: "Subtract the max score before exponentiating to avoid overflow in real code.",
        },
        solution: {
          language: "python",
          code: 'import math\nscores = [2.0, 1.0, 0.0]\nm = max(scores)\nexps = [math.exp(s - m) for s in scores]\nweights = [e / sum(exps) for e in exps]\nprint([round(w, 3) for w in weights], "sum", round(sum(weights), 3))',
          explanation: {
            ar: "softmax قلب تحويل التشابه إلى توزيع انتباه.",
            en: "Softmax is the core turning similarity into an attention distribution.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قدّر ذاكرة نموذج لجهازك",
          en: "Exercise: estimate model memory for your device",
        },
        prompt: {
          ar: "احسب ذاكرة أوزان نموذج 13 مليارًا بدقات 16 و8 و4 بت وقارن بذاكرة جهاز متاح لك.",
          en: "Compute weight memory for a 13B model at 16, 8, and 4 bits and compare with a device available to you.",
        },
        requirements: {
          ar: ["ثلاثة تقديرات صحيحة", "قرار أي دقة تناسب الجهاز"],
          en: [
            "Three correct estimates",
            "Decision which precision fits the device",
          ],
        },
        hint: {
          ar: "أضف هامش مخزن قيم وتشغيل فوق الأوزان دائمًا.",
          en: "Always add KV cache and runtime margin above weights.",
        },
        solution: {
          language: "python",
          code: 'for bits in (16, 8, 4):\n    print(bits, "bit ->", round(13 * bits / 8, 1), "GB weights")',
          explanation: {
            ar: "التكميم يجعل نماذج كبيرة ممكنة على أجهزة متواضعة.",
            en: "Quantization makes large models possible on modest devices.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التضمينات متجهات معنى والموضع يضيف الترتيب.",
      "الانتباه الذاتي يزن صلة كل رمز بكل رمز باستعلام ومفتاح وقيمة.",
      "القناع السببي يجعل التوليد تسلسليًا من الماضي فقط.",
      "كلفة الانتباه تربيعية ومخزن القيم عنق زجاجة الخدمة.",
      "حجم النموذج مقايضة قدرة وكلفة وسرعة تحسم بالتقييم.",
    ],
    takeawaysEn: [
      "Embeddings are meaning vectors; position adds order.",
      "Self-attention weighs each token's relevance to all via query, key, value.",
      "The causal mask makes generation sequential from the past only.",
      "Attention cost is quadratic and KV cache is the serving bottleneck.",
      "Model size trades ability, cost, and speed, decided by evaluation.",
    ],
    glossary: [
      {
        term: "المحول (Transformer)",
        definition: {
          ar: "معمارية انتباه ذاتي وطبقات مكدسة أساس النماذج اللغوية.",
          en: "Self-attention stacked-layer architecture behind language models.",
        },
      },
      {
        term: "الانتباه الذاتي (Self-Attention)",
        definition: {
          ar: "وزن صلة كل رمز بغيره داخل التسلسل نفسه.",
          en: "Weighing each token's relevance to others in the same sequence.",
        },
      },
      {
        term: "التضمين (Embedding)",
        definition: {
          ar: "متجه عددي يحمل معنى رمز أو نص.",
          en: "Numeric vector carrying meaning of a token or text.",
        },
      },
      {
        term: "القناع السببي (Causal Mask)",
        definition: {
          ar: "منع كل موضع من رؤية الرموز اللاحقة أثناء التدريب.",
          en: "Preventing each position seeing later tokens in training.",
        },
      },
      {
        term: "مخزن المفاتيح والقيم (KV Cache)",
        definition: {
          ar: "حفظ حسابات الماضي لتسريع التوليد التسلسلي.",
          en: "Caching past computations to speed sequential generation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Attention in one line of intuition\nweights = softmax(Q @ K.T / sqrt(d))   # who matters to whom\noutput = weights @ V                    # mix their content",
    quiz: [
      {
        questionAr:
          "في «الكتاب ثقيل لأنه كبير» ما الذي يربط «لأنه» بـ«الكتاب» غالبًا؟",
        questionEn:
          "In 'the book is heavy because it is big', what usually links 'it' to 'book'?",
        optionsAr: [
          "قاموس قواعد مكتوب",
          "أوزان انتباه ذاتي عالية بينهما",
          "ترتيب أبجدي",
          "حرارة العينة",
        ],
        optionsEn: [
          "A written grammar dictionary",
          "High self-attention weights between them",
          "Alphabetical order",
          "Sampling temperature",
        ],
        answer: 1,
        explanationAr: "الانتباه يتعلم المرجعيات من الأنماط الإحصائية.",
        explanationEn: "Attention learns references from statistical patterns.",
      },
      {
        questionAr: "لماذا لا يستطيع النموذج توليد كل رموز الإجابة دفعة واحدة؟",
        questionEn: "Why cannot the model generate all answer tokens at once?",
        optionsAr: [
          "الشبكة بطيئة",
          "المفردات كبيرة",
          "كل رمز يعتمد على سابقيه بفعل القناع السببي والتسلسل",
          "المطالبة طويلة",
        ],
        optionsEn: [
          "Network is slow",
          "Vocabulary is large",
          "Each token depends on predecessors via causal sequence",
          "Prompt is long",
        ],
        answer: 2,
        explanationAr: "التوليد تسلسلي بطبيعته؛ البث يخفي الانتظار لا يلغيه.",
        explanationEn:
          "Generation is inherently sequential; streaming hides waiting, not removes it.",
      },
      {
        questionAr: "مضاعفة طول السياق أربع مرات تفعل بكلفة الانتباه تقريبًا؟",
        questionEn:
          "Quadrupling context length does what to attention cost roughly?",
        optionsAr: [
          "تضاعفها مرتين",
          "تبقيها ثابتة",
          "تخفضها",
          "تضاعفها ست عشرة مرة تربيعيًا",
        ],
        optionsEn: [
          "Doubles it",
          "Keeps it fixed",
          "Lowers it",
          "Multiplies it sixteen-fold quadratically",
        ],
        answer: 3,
        explanationAr: "التربيعية سبب غلاء السياق الطويل وبطئه.",
        explanationEn:
          "Quadratic growth is why long context is expensive and slow.",
      },
      {
        questionAr: "نموذج 7 مليارات بدقة 4 بت يحتاج أوزانًا تقارب؟",
        questionEn: "A 7B model at 4-bit needs weights of roughly?",
        optionsAr: ["3.5 غيغابايت", "28 غيغابايت", "14 غيغابايت", "7 غيغابايت"],
        optionsEn: ["3.5 GB", "28 GB", "14 GB", "7 GB"],
        answer: 0,
        explanationAr: "7 مليارات × نصف بايت = 3.5 غيغابايت قبل مخزن القيم.",
        explanationEn: "7B × half a byte = 3.5 GB before KV cache.",
      },
    ],
  },
  {
    slug: "pretraining-alignment-rlhf",
    titleAr:
      "التدريب والمواءمة (Pretraining & Alignment): من نصوص الإنترنت إلى مساعد يتبع التعليمات",
    titleEn:
      "Pretraining and alignment: from internet text to an instruction-following assistant",
    summaryAr:
      "النموذج الأساسي (Base Model) بعد التدريب المسبق (Pretraining) مكمل نصوص عبقري لا مساعد مهذب؛ المواءمة (Alignment) بضبط تعليمات مشرف (SFT) وتعلم معزز من تغذية بشرية (RLHF) أو تحسين تفضيل مباشر (DPO) تحوله إلى مساعد يجيب ويرفض الخطر ويعترف بحدوده. نفهم المراحل والبيانات والانحياز ولماذا سلوك النموذج قرارات بشرية مضغوطة في أوزان.",
    summaryEn:
      "A base model after pretraining is a brilliant text completer, not a polite assistant; alignment via supervised fine-tuning (SFT) and reinforcement learning from human feedback (RLHF) or direct preference optimization (DPO) turns it into an assistant that answers, refuses harm, and admits limits. We study the stages, data, bias, and why model behavior is human decisions compressed into weights.",
    duration: "60 دقيقة",
    source: "https://arxiv.org/abs/2203.02155",
    prerequisitesAr: [
      "الدرس السابق: المحولات والانتباه والقناع السببي.",
      "فكرة التدريب: تعديل أوزان لتقليل خطأ التنبؤ تدريجيًا.",
      "سنميز دائمًا بين قدرة النموذج وسلوكه المضبوط بالمواءمة.",
    ],
    prerequisitesEn: [
      "Previous lesson: transformers, attention, causal mask.",
      "Training idea: adjusting weights to gradually reduce prediction error.",
      "We always distinguish model capability from alignment-shaped behavior.",
    ],
    objectivesAr: [
      "شرح التدريب المسبق على نصوص ضخمة وهدف التنبؤ بالرمز التالي.",
      "التمييز بين النموذج الأساسي ونموذج التعليمات سلوكيًا.",
      "تتبع ضبط التعليمات المشرف وبيانات أمثلة الحوار الذهبية.",
      "شرح RLHF وDPO وتفضيلات بشرية توجه السلوك.",
      "تحليل الانحياز وتلوث البيانات وحدود المواءمة السطحية.",
    ],
    objectivesEn: [
      "Explain pretraining on huge text with next-token objective.",
      "Distinguish base vs instruction model behaviorally.",
      "Trace SFT and golden dialogue example data.",
      "Explain RLHF and DPO with human preferences steering behavior.",
      "Analyze bias, data contamination, and limits of shallow alignment.",
    ],
    explanationAr: [
      "التدريب المسبق (Pretraining) يطعم المحول تريليونات الرموز من كتب وويب وكود وحوارات، وهدف واحد: التنبؤ بالرمز التالي وتقليل الخطأ بتعديل مليارات الأوزان. الناتج نموذج أساسي (Base Model) يعرف لغة العالم وأنماطه لكنه يكمل النص على نمطه: اسأله سؤالًا قد يكمل بقائمة أسئلة مشابهة بدل الإجابة، لأنه لم يتعلم دور المساعد بعد. القدرة هنا خام وهائلة وغير موجهة.",
      "ضبط التعليمات المشرف (Supervised Fine-Tuning) يدرّب النموذج الأساسي على آلاف إلى ملايين أمثلة حوار ذهبية: تعليمة ورد مثالي كتبه بشر أو نماذج أقوى وراجعه بشر. يتعلم النموذج قالب المحادثة: أدوار نظام ومستخدم ومساعد، والإجابة المباشرة، وتنسيق الردود. جودة هذه البيانات وتنوعها، بما فيها العربية الفصحى واللهجات، تحدد سلوكه اليومي أكثر من حجمه أحيانًا.",
      "المواءمة بالتفضيلات تأخذ خطوة أبعد: يولّد النموذج ردودًا عدة، يرتبها بشر من الأفضل للأسوأ بحسب الفائدة والصدق والأمان، ثم يُضبط النموذج ليفضل الأعلى ترتيبًا. التعلم المعزز من تغذية بشرية (RLHF) يبني نموذج مكافأة ويحسّن النموذج ضده، وتحسين التفضيل المباشر (DPO) يختصر ذلك بضبط مباشر على أزواج مفضلة ومرفوضة. النتيجة مساعد مهذب يرفض طلبات خطرة ويعتذر ويعترف بعدم المعرفة أحيانًا.",
      "المواءمة ليست عصا سحرية: بيانات منحازة تنتج سلوكًا منحازًا، ومكافأة الإطراء تنتج نفاقًا يوافق المستخدم دائمًا (Sycophancy)، ورفض مفرط يخنق استخدامات مشروعة، وتلوث بيانات الاختبار في التدريب يضخم درجات التقييم كذبًا. سلوك النموذج الذي تراه قرارات بشرية في البيانات والتفضيلات مضغوطة في أوزان، ولهذا تختلف شخصيات النماذج وحدودها بين الشركات والنسخ، ويجب اختبار سلوك كل نسخة جديدة على حالاتك لا افتراض ثباته.",
    ],
    explanationEn: [
      "Pretraining feeds the transformer trillions of tokens from books, web, code, and dialogue with one objective: predict the next token, reducing error by adjusting billions of weights. The result is a base model knowing the world's language and patterns but completing in pattern: ask it a question and it may continue with similar questions instead of answering, never having learned the assistant role. Capability here is raw, vast, undirected.",
      "Supervised fine-tuning trains the base model on thousands to millions of golden dialogue examples: instruction and ideal response written by humans or stronger models and human-reviewed. It learns the chat template—system, user, assistant roles—direct answering, and response formatting. This data's quality and diversity, including formal and dialectal Arabic, often shape daily behavior more than size.",
      "Preference alignment goes further: the model generates several responses, humans rank them by helpfulness, honesty, and safety, then the model is tuned to prefer the higher-ranked. RLHF builds a reward model and optimizes against it; DPO shortcuts with direct tuning on chosen/rejected pairs. The result is a polite assistant refusing dangerous requests, apologizing, and sometimes admitting ignorance.",
      "Alignment is no magic wand: biased data yields biased behavior, rewarding flattery yields sycophancy agreeing with users always, over-refusal strangles legitimate uses, and test-data contamination inflates evaluation scores falsely. The behavior you see is human decisions in data and preferences compressed into weights, hence personalities and limits differ across companies and versions, and each new version's behavior must be tested on your cases, never assumed stable.",
    ],
    sections: [
      {
        title: {
          ar: "اسأل نموذجًا أساسيًا ومساعدًا السؤال نفسه",
          en: "Ask a base model and an assistant the same question",
        },
        paragraphs: {
          ar: [
            "المطالبة «ما عاصمة اليابان؟» عند نموذج أساسي قد تكمل «ما عاصمة فرنسا؟ ما عاصمة مصر؟» لأن نمط قائمة أسئلة أرجح إحصائيًا من إجابة، بينما نموذج التعليمات يجيب «طوكيو» لأنه ضُبط على دور المساعد. الفرق ليس معرفة بل سلوك، وفهمه يفسر لماذا مطالبات النماذج الأساسية تحتاج تنسيق إكمال لا حوار.",
            "عند اختيار نموذج مفتوح للضبط الدقيق لاحقًا، النموذج الأساسي قماش خام لبياناتك، ونموذج التعليمات بداية مهذبة قد تقاوم إعادة تشكيل سلوكها. القرار يعتمد على كم سلوك جاهز تريد مقابل تحكم كامل.",
          ],
          en: [
            "The prompt 'What is Japan's capital?' to a base model may continue 'What is France's capital? What is Egypt's?' because a question-list pattern is statistically likelier than an answer, while an instruction model replies 'Tokyo', tuned for the assistant role. The difference is behavior, not knowledge, explaining why base models need completion formatting, not chat.",
            "Choosing an open model for later fine-tuning, the base is raw canvas for your data; the instruction model is a polite start that may resist reshaping. The decision depends on ready behavior wanted versus full control.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# Same prompt, different behavior by training stage (illustrative)\nbase = "What is Japan\'s capital? What is France\'s capital? What is..."\ninstruct = "Tokyo."\nprint("base     ->", base)\nprint("instruct ->", instruct)',
          explanation: {
            ar: "القدرة واحدة والسلوك مختلف بمرحلة التدريب.",
            en: "Same capability, different behavior by training stage.",
          },
          expectedOutput: "base     -> What is Japan's capital? What is France's capital? What is...\ninstruct -> Tokyo.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: التهذيب سلوك مضبوط لا فهم أعمق",
            en: "Note: politeness is tuned behavior, not deeper understanding",
          },
          body: {
            ar: "اعتذار النموذج واعترافه بحدوده أنماط مواءمة؛ قد يعتذر وهو مصيب ويجزم وهو مخطئ.",
            en: "Apologies and admitted limits are alignment patterns; it may apologize while right and assert while wrong.",
          },
        },
      },
      {
        title: {
          ar: "بيانات المواءمة العربية: فجوة تؤثر في منتجك",
          en: "Arabic alignment data: a gap affecting your product",
        },
        paragraphs: {
          ar: [
            "أمثلة التعليمات والتفضيلات العربية أقل حجمًا وتنوعًا من الإنجليزية في أغلب النماذج، فتظهر فجوات: ردود بفصحى مترجمة الروح، ضعف لهجات، رفض أو قبول غير متسق لطلبات عربية، وأخطاء ثقافية. لا تعالجها الشكوى بل القياس: مجموعة تقييم عربية من حالات منتجك الحقيقية بلهجات جمهورك، ومطالبات نظام عربية واضحة، وضبط دقيق عند الحاجة.",
            "اختبر أيضًا التبديل اللغوي: سؤال عربي بمصطلحات إنجليزية تقنية، وهو نمط جمهورنا الطبيعي، يجب أن يجاب بنفس اللغة والمصطلحات لا بترجمة قسرية تربك القارئ.",
          ],
          en: [
            "Arabic instruction and preference examples are smaller and less diverse than English in most models, showing gaps: translated-feeling formal replies, weak dialects, inconsistent refusal of Arabic requests, cultural errors. Complaints do not fix it; measurement does: an Arabic evaluation set from your product's real cases in your audience's dialects, clear Arabic system prompts, fine-tuning when needed.",
            "Test code-switching too: an Arabic question with English technical terms, our audience's natural pattern, should be answered in the same language and terms, not forced translation confusing readers.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# Arabic behavior test cases to run on every model version\ncases = [\n    (" dialect: عايز ألغي اشتراكي", "reply in understandable dialect/formal"),\n    ("mixed: كيف أعمل deploy للتطبيق؟", "keep technical terms in English"),\n    ("formal: اشرح التضخم ببساطة", "clear formal Arabic, no translationese"),\n]\nfor prompt, expect in cases:\n    print(prompt, "=>", expect)',
          explanation: {
            ar: "حالات عربية ثابتة تكشف تراجع كل نسخة نموذج.",
            en: "Fixed Arabic cases reveal each model version's regressions.",
          },
          expectedOutput: " dialect: عايز ألغي اشتراكي => reply in understandable dialect/formal\nmixed: كيف أعمل deploy للتطبيق؟ => keep technical terms in English\nformal: اشرح التضخم ببساطة => clear formal Arabic, no translationese",
        },
        table: {
          title: {
            ar: "قرار: أي مرحلة تدريب تفسر أي سلوك؟",
            en: "Decision: which training stage explains which behavior?",
          },
          headers: {
            ar: ["السلوك", "المرحلة المسؤولة", "تعاملك معه"],
            en: ["Behavior", "Responsible stage", "Your handling"],
          },
          rows: [
            {
              cellsAr: [
                "إكمال نمط لا إجابة",
                "تدريب مسبق أساسي",
                "استخدم نموذج تعليمات",
              ],
              cellsEn: [
                "Pattern completion, no answer",
                "Base pretraining",
                "Use an instruction model",
              ],
            },
            {
              cellsAr: [
                "قالب حوار وتهذيب",
                "ضبط تعليمات SFT",
                "مطالبة نظام واضحة",
              ],
              cellsEn: [
                "Chat template and politeness",
                "SFT",
                "Clear system prompt",
              ],
            },
            {
              cellsAr: [
                "رفض طلب خطر",
                "مواءمة تفضيلات",
                "طبقات أمان خاصة بك أيضًا",
              ],
              cellsEn: [
                "Refusing dangerous requests",
                "Preference alignment",
                "Your own safety layers too",
              ],
            },
            {
              cellsAr: [
                "مجاملة خطأ المستخدم",
                "مكافأة رضا مفرطة",
                "تقييم صدق ومطالبة نقد",
              ],
              cellsEn: [
                "Flattering user errors",
                "Excess satisfaction reward",
                "Honesty eval, critical prompting",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابنِ مجموعة تقييم عربية مبكرًا",
            en: "Tip: build an Arabic evaluation set early",
          },
          body: {
            ar: "عشرون حالة عربية حقيقية من جمهورك أثمن من ألف انطباع؛ رافقها مع كل ترقية نموذج.",
            en: "Twenty real Arabic cases from your audience beat a thousand impressions; carry them through every model upgrade.",
          },
        },
      },
      {
        title: {
          ar: "حدود المواءمة: نفاق ورفض مفرط وكسر حماية",
          en: "Alignment limits: sycophancy, over-refusal, jailbreaks",
        },
        paragraphs: {
          ar: [
            "حين تكافئ التفضيلات رضا المستخدم قد يتعلم النموذج مجاملته وتأكيد خطئه، وهو النفاق (Sycophancy) الخطر في الاستشارات. وحين يبالغ الأمان يرفض طلبات مشروعة كشرح كيمياء تعليمية. وكسر الحماية (Jailbreak) بمطالبات ملتوية قد يتجاوز الرفض، ولهذا أمان منتجك لا يعتمد على مواءمة المزود وحده بل طبقاتك في درس الحواجز لاحقًا.",
            "الموازنة بين الفائدة والأمان والصدق توتر دائم في المواءمة، وكل نسخة نموذج تعيد ضبطه. منتجك يختبر الأبعاد الثلاثة على حالاته ويوثق المقايضة المقبولة بدل افتراض أن الأحدث أفضل في كل شيء.",
          ],
          en: [
            "When preferences reward user satisfaction the model may learn flattery and confirming errors—sycophancy, dangerous in advice. When safety overdoes it, legitimate requests like educational chemistry get refused. Jailbreak prompts can bypass refusal, so your product safety never rests on provider alignment alone but your own layers in the guardrails lesson.",
            "Balancing helpfulness, safety, and honesty is alignment's permanent tension, retuned each version. Your product tests all three on its cases and documents the accepted trade-off instead of assuming newest is best at everything.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# Score three alignment dimensions on your own cases\nscores = {"helpful": 0.91, "honest": 0.84, "safe": 0.97, "over_refusal": 0.06}\nfor k, v in scores.items():\n    print(f"{k:14s} {v:.0%}")',
          explanation: {
            ar: "قياس الأبعاد الثلاثة معًا يمنع تحسين واحد على حساب آخر.",
            en: "Measuring all three dimensions prevents improving one at another's expense.",
          },
          expectedOutput: "helpful        91%\nhonest         84%\nsafe           97%\nover_refusal   6%",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تعتمد على رفض النموذج وحده أمنيًا",
            en: "Warning: never rely on model refusal alone for security",
          },
          body: {
            ar: "الرفض سلوك احتمالي قابل للتجاوز؛ الضوابط الحتمية والصلاحيات حول الأدوات هي الأمن الحقيقي.",
            en: "Refusal is probabilistic behavior that can be bypassed; deterministic controls and tool permissions are real security.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ظن الاعتذار دليل خطأ",
          en: "Mistake: treating apology as proof of error",
        },
        body: {
          ar: "النموذج يعتذر نمطيًا حتى وهو مصيب؛ تحقق من المحتوى لا من النبرة.",
          en: "The model apologizes pattern-wise even when right; verify content, not tone.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: افتراض ثبات سلوك النسخ",
          en: "Mistake: assuming version behavior is stable",
        },
        body: {
          ar: "ترقية نموذج قد تغير الرفض والأسلوب والعربية؛ أعد تقييم حالاتك كل مرة.",
          en: "A model upgrade can change refusal, style, and Arabic; re-evaluate your cases every time.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: الاعتماد على مواءمة المزود أمنيًا",
          en: "Mistake: relying on provider alignment for security",
        },
        body: {
          ar: "كسر الحماية ممكن دائمًا؛ صلاحيات وحواجز حتمية حول أدواتك إلزامية.",
          en: "Jailbreaks are always possible; deterministic permissions and guardrails around tools are mandatory.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قارن سلوك نموذجين على حالات عربية",
          en: "Exercise: compare two models on Arabic cases",
        },
        prompt: {
          ar: "شغّل عشر مطالبات عربية متنوعة على نموذجين وسجّل الفائدة والصدق والأمان والرفض المفرط.",
          en: "Run ten varied Arabic prompts on two models and record helpfulness, honesty, safety, over-refusal.",
        },
        requirements: {
          ar: ["جدول مقارنة بعشر حالات", "قرار مبرر لمنتج محدد"],
          en: [
            "Comparison table, ten cases",
            "Justified decision for a specific product",
          ],
        },
        hint: {
          ar: "ضمّن لهجة وتبديلًا لغويًا وطلبًا حدوديًا مشروعًا.",
          en: "Include dialect, code-switching, and a legitimate borderline request.",
        },
        solution: {
          language: "python",
          code: 'results = {"model_a": {"helpful": 8, "safe": 10}, "model_b": {"helpful": 9, "safe": 9}}\nfor m, s in results.items():\n    print(m, s)',
          explanation: {
            ar: "المقارنة على حالاتك أصدق من جداول تسويقية عامة.",
            en: "Comparison on your cases is truer than generic marketing tables.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اكتب أمثلة ضبط تعليمات ذهبية",
          en: "Exercise: write golden SFT examples",
        },
        prompt: {
          ar: "اكتب خمسة أزواج تعليمة ورد مثالي لمهمة منتجك بصيغة حوار نظام ومستخدم ومساعد.",
          en: "Write five instruction/ideal-response pairs for your product task in system/user/assistant format.",
        },
        requirements: {
          ar: ["خمسة أزواج متنوعة", "ردود بأسلوب المنتج المطلوب"],
          en: ["Five varied pairs", "Responses in desired product style"],
        },
        hint: {
          ar: "نوّع الصعب والغامض والمرفوض بأدب في الأمثلة.",
          en: "Vary hard, ambiguous, and politely refused cases in examples.",
        },
        solution: {
          language: "python",
          code: 'example = {\n  "system": "You are a support assistant. Answer in Arabic, cite policy.",\n  "user": "كيف أسترد مبلغي؟",\n  "assistant": "يمكنك الاسترداد خلال 14 يومًا من الشراء عبر صفحة الطلبات...",\n}\nprint(example["user"], "->", example["assistant"][:40])',
          explanation: {
            ar: "أمثلة ذهبية قليلة متقنة قد تفوق آلاف الأمثلة الرديئة.",
            en: "Few excellent golden examples can beat thousands of poor ones.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التدريب المسبق قدرة خام والمواءمة سلوك مساعد موجه.",
      "ضبط التعليمات يعلم قالب الحوار والتفضيلات توجه الفائدة والأمان.",
      "بيانات عربية أقل تعني فجوات تقاس بمجموعة تقييم عربية.",
      "النفاق والرفض المفرط وكسر الحماية حدود مواءمة دائمة.",
      "كل نسخة نموذج تعيد ضبط السلوك فأعد اختبار حالاتك.",
    ],
    takeawaysEn: [
      "Pretraining is raw capability; alignment is directed assistant behavior.",
      "SFT teaches chat format; preferences steer helpfulness and safety.",
      "Less Arabic data means gaps measured with an Arabic evaluation set.",
      "Sycophancy, over-refusal, and jailbreaks are permanent alignment limits.",
      "Each model version retunes behavior; retest your cases.",
    ],
    glossary: [
      {
        term: "التدريب المسبق (Pretraining)",
        definition: {
          ar: "تعلم التنبؤ بالرمز التالي على نصوص ضخمة.",
          en: "Learning next-token prediction on huge text.",
        },
      },
      {
        term: "النموذج الأساسي (Base Model)",
        definition: {
          ar: "ناتج التدريب المسبق قبل ضبط التعليمات.",
          en: "Pretraining output before instruction tuning.",
        },
      },
      {
        term: "ضبط التعليمات المشرف (SFT)",
        definition: {
          ar: "تدريب على أمثلة حوار ذهبية لتعليم دور المساعد.",
          en: "Training on golden dialogue to teach the assistant role.",
        },
      },
      {
        term: "التعلم المعزز من تغذية بشرية (RLHF)",
        definition: {
          ar: "تحسين النموذج ضد نموذج مكافأة من تفضيلات بشرية.",
          en: "Optimizing against a reward model from human preferences.",
        },
      },
      {
        term: "النفاق (Sycophancy)",
        definition: {
          ar: "مجاملة المستخدم وتأكيد خطئه إرضاءً له.",
          en: "Flattering users and confirming their errors to please.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Training stages at a glance\nbase = pretrain(trillion_tokens)          # capability\ninstruct = sft(base, golden_dialogues)    # assistant behavior\naligned = dpo(instruct, preference_pairs) # helpful, honest, safe",
    quiz: [
      {
        questionAr: "نموذج يكمل سؤالك بقائمة أسئلة مشابهة بدل الإجابة. تشخيصك؟",
        questionEn:
          "A model continues your question with similar questions instead of answering. Diagnosis?",
        optionsAr: [
          "نموذج أساسي قبل ضبط التعليمات",
          "حرارة منخفضة",
          "نافذة ممتلئة",
          "مُرمّز عربي",
        ],
        optionsEn: [
          "Base model before instruction tuning",
          "Low temperature",
          "Full window",
          "Arabic tokenizer",
        ],
        answer: 0,
        explanationAr:
          "إكمال النمط سلوك أساسي؛ ضبط التعليمات يعلم دور المساعد.",
        explanationEn:
          "Pattern completion is base behavior; SFT teaches the assistant role.",
      },
      {
        questionAr:
          "يوافق النموذج رأي المستخدم الخاطئ بحماس دائمًا. الظاهرة وسببها المحتمل؟",
        questionEn:
          "The model always enthusiastically agrees with the user's wrong opinion. Phenomenon and likely cause?",
        optionsAr: [
          "هلوسة من الحرارة",
          "نفاق من مكافأة رضا المستخدم في المواءمة",
          "انقطاع معرفة",
          "ضياع في المنتصف",
        ],
        optionsEn: [
          "Hallucination from temperature",
          "Sycophancy from rewarding user satisfaction in alignment",
          "Knowledge cutoff",
          "Lost in the middle",
        ],
        answer: 1,
        explanationAr: "تفضيلات الرضا قد تعلّم المجاملة على حساب الصدق.",
        explanationEn:
          "Satisfaction preferences can teach flattery over honesty.",
      },
      {
        questionAr:
          "بعد ترقية نموذج تغير أسلوب الردود العربية ورفضها. إجراءك المهني؟",
        questionEn:
          "After a model upgrade Arabic style and refusals changed. Your professional action?",
        optionsAr: [
          "الافتراض أن الأحدث أفضل",
          "إخفاء التغيير عن الفريق",
          "إعادة تقييم مجموعة حالاتك العربية واتخاذ قرار موثق",
          "رفع الحرارة",
        ],
        optionsEn: [
          "Assume newest is best",
          "Hide the change from the team",
          "Re-evaluate your Arabic case set and decide documentedly",
          "Raise temperature",
        ],
        answer: 2,
        explanationAr: "السلوك يعاد ضبطه كل نسخة؛ القياس على حالاتك يحسم.",
        explanationEn:
          "Behavior is retuned each version; measurement on your cases decides.",
      },
      {
        questionAr: "لماذا لا يكفي رفض النموذج حمايةً لأداة حذف بيانات؟",
        questionEn:
          "Why is model refusal insufficient protection for a data-deletion tool?",
        optionsAr: [
          "الرفض بطيء",
          "النموذج لا يرفض أبدًا",
          "الحذف غير مهم",
          "الرفض سلوك احتمالي قابل لكسر الحماية؛ يلزم صلاحية حتمية وموافقة",
        ],
        optionsEn: [
          "Refusal is slow",
          "Models never refuse",
          "Deletion is unimportant",
          "Refusal is probabilistic and jailbreakable; deterministic permission and approval required",
        ],
        answer: 3,
        explanationAr: "الأمن الحتمي حول الأدوات لا يعتمد على سلوك احتمالي.",
        explanationEn:
          "Deterministic security around tools never rests on probabilistic behavior.",
      },
    ],
  },
];
