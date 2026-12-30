import type { CourseLesson } from "@/data/course-types";

/** Unit 4: inference and KV cache, sampling, evaluation and safety, multimodal, capstone. */
export const transformersLlmsUnit4Lessons: CourseLesson[] = [
  {
    slug: "inference-kv-cache-context",
    titleAr:
      "الاستدلال وذاكرة KV ونافذة السياق (Inference, KV Cache, Context Window)",
    titleEn: "Inference, KV Cache, and the Context Window",
    summaryAr:
      "التوليد خطوتان مختلفتا الطبع: معالجة مطالبة متوازية ثم توليد رمز رمزًا. ذاكرة KV (KV Cache) تحفظ مفاتيح الماضي وقيمه فلا يعاد حسابها، ونافذة السياق (Context Window) حد ما يراه النموذج دفعة واحدة بكلفة تربيعية وذاكرة متنامية. نفهم زمن أول رمز وسرعة التوليد وحدود السياق الطويل.",
    summaryEn:
      "Generation has two differently-natured phases: parallel prompt processing, then token-by-token generation. The KV cache stores past keys and values so they are not recomputed, and the context window limits what the model sees at once with quadratic cost and growing memory. We understand time to first token, generation speed, and long-context limits.",
    duration: "85 دقيقة",
    source: "https://arxiv.org/abs/2309.06180",
    prerequisitesAr: [
      "الانتباه المقنع سببيًا والرؤوس المتعددة.",
      "التوليد ذاتي الانحدار رمزًا رمزًا.",
    ],
    prerequisitesEn: [
      "Causally masked attention and multi-head.",
      "Autoregressive token-by-token generation.",
    ],
    objectivesAr: [
      "شرح مرحلتي الاستدلال: معالجة مطالبة وتوليد.",
      "تنفيذ ذاكرة KV مبسطة وتفسير نموها.",
      "تقدير كلفة انتباه سياق طويل تربيعيًا.",
      "مناقشة حدود السياق الطويل واسترجاع المنتصف.",
    ],
    objectivesEn: [
      "Explain inference phases: prompt processing and generation.",
      "Implement a miniature KV cache and explain its growth.",
      "Estimate long-context attention cost quadratically.",
      "Discuss long-context limits and middle retrieval.",
    ],
    explanationAr: [
      "الاستدلال (Inference) تشغيل نموذج مدرب للإجابة، وله مرحلتان: معالجة المطالبة (Prefill) حيث تمر رموز السؤال كلها بالتوازي عبر الطبقات فيحسب انتباهها دفعة واحدة، ثم فك الترميز (Decode) حيث يولّد رمزًا واحدًا في كل خطوة لأن كل رمز يعتمد على سابقه. زمن أول رمز (Time to First Token) يقيس المرحلة الأولى ويتأثر بطول المطالبة، وسرعة الرموز بالثانية تقيس الثانية وتتأثر بحجم النموذج وذاكرة GPU. تجربة المستخدم البطيئة قد تكون من أي مرحلة، وتشخيصها يبدأ بفصلهما.",
      "ذاكرة KV (KV Cache) تحسين حاسم: بفضل القناع السببي، مفاتيح الرموز الماضية وقيمها لا تتغير عند إضافة رمز جديد، فاحسبها مرة واحفظها في كل طبقة ورأس، وعند كل خطوة توليد احسب استعلام الرمز الجديد ومفتاحه وقيمته فقط وانتبه للمحفوظ كله. مثالنا يحاكي نمو الذاكرة رمزًا بعد رمز. بلا ذاكرة يعاد حساب الماضي كله كل خطوة فتنهار السرعة مع الطول. ثمن الذاكرة أنها تنمو مع طول السياق وعدد الطبقات والرؤوس، وقد تنافس أوزان النموذج نفسها في طلبات طويلة متزامنة، فتدار بتقنيات مثل GQA وتكميم الذاكرة وجدولة ذكية.",
      "نافذة السياق (Context Window) أقصى رموز يراها النموذج دفعة واحدة: مطالبة وتاريخ محادثة ووثائق ومخرجات. كلفة الانتباه تربيعية في الطول كما يظهر مثالنا: سياق 128 ألفًا أزواج انتباهه نحو 16.4 مليار مقابل 0.06 مليار عند 8 آلاف. وطول معلن لا يعني إتقانًا متساويًا؛ نماذج كثيرة تضعف في استرجاع معلومة من منتصف سياق طويل مقارنة ببدايته ونهايته. هندسة السياق مهارة: ضع المهم أولًا وآخرًا، لخّص التاريخ، استرجع المقاطع ذات الصلة بدل حشو كل شيء، واختبر الاسترجاع بمواضع مختلفة قبل الوثوق بنافذة طويلة.",
    ],
    explanationEn: [
      "Inference runs a trained model to answer, in two phases: prefill, where all prompt tokens pass in parallel through layers computing attention at once; then decode, generating one token per step because each depends on its predecessor. Time to first token measures phase one and depends on prompt length; tokens per second measures phase two and depends on model size and GPU memory. Slow user experience may come from either phase; diagnosis starts by separating them.",
      "The KV cache is a decisive optimization: thanks to the causal mask, past tokens' keys and values do not change when a new token arrives, so compute them once and store per layer and head; each generation step computes only the new token's query, key, value and attends to all stored. Our example simulates cache growth token by token. Without cache, all past recomputes each step and speed collapses with length. Cache cost grows with context length, layers, and heads, and may rival model weights themselves in long concurrent requests, managed by GQA, cache quantization, and smart scheduling.",
      "The context window is the maximum tokens the model sees at once: prompt, chat history, documents, output. Attention cost is quadratic in length as our example shows: 128k context has about 16.4 billion attention pairs versus 0.06 billion at 8k. Advertised length does not mean equal mastery; many models weaken retrieving information from a long context's middle versus its start and end. Context engineering is a skill: put important first and last, summarize history, retrieve relevant passages instead of stuffing everything, and test retrieval at different positions before trusting a long window.",
    ],
    sections: [
      {
        title: {
          ar: "ذاكرة تنمو رمزًا بعد رمز",
          en: "A cache growing token by token",
        },
        paragraphs: {
          ar: [
            "الشيفرة الأولى تحاكي أربع خطوات توليد: كل خطوة تضيف مفتاحًا وقيمة للذاكرة ويطبع حجمها المتنامي. في نموذج حقيقي الذاكرة لكل طبقة ورأس وبأبعاد الرأس، فحجمها الكلي حاصل ضرب الطبقات في مجموعات الرؤوس في طول السياق في البعد في بايتين للقيمة والمفتاح. احسبها لأي نموذج تعرفه وستفهم لماذا طلبات سياق طويل متزامنة تستنفد GPU رغم أن الأوزان ثابتة. إدارة الذاكرة قلب أنظمة خدمة النماذج الحديثة مثل vLLM وتقنية PagedAttention حتى 2026.",
            "لاحظ أن ذاكرة KV خاصة بطلب واحد وتاريخه؛ لا تشارك بين مستخدمين مختلفين إلا بجزء مطالبة نظام مشترك بحذر خصوصية. وعند امتلاء النافذة يجب حذف أو تلخيص أقدم الرموز، فيفقد النموذج ذاكرته الحرفية عنها. تصميم منتج محادثة طويلة يعني قرارات: تلخيص دوري، استرجاع خارجي، أو نافذة منزلقة، وكلها مقايضات ذاكرة ودقة وكلفة.",
          ],
          en: [
            "The first code simulates four generation steps: each adds a key and value to cache and prints growing size. In a real model cache exists per layer and head at head dimension, so total size is layers times head groups times context length times dimension times two bytes for key and value. Compute it for any model you know and understand why concurrent long-context requests exhaust GPU though weights are fixed. Cache management is the heart of modern model-serving systems like vLLM and PagedAttention as of 2026.",
            "Note KV cache belongs to one request and its history; it is not shared across different users except a common system-prompt part with privacy caution. When the window fills, oldest tokens must be deleted or summarized, and the model loses literal memory of them. Designing a long-chat product means decisions: periodic summarization, external retrieval, or sliding window, all memory-accuracy-cost trade-offs.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# ذاكرة KV: احسب المفاتيح والقيم مرة واحدة وأعد استخدامها\nimport numpy as np\nnp.random.seed(4)\nd = 4\ncache_K, cache_V = [], []          # ذاكرة تنمو رمزًا بعد رمز\n\nfor step in range(4):\n    x = np.random.randn(d)         # تضمين الرمز الجديد فقط\n    cache_K.append(x * 0.5)        # مفتاحه يُحسب مرة ويُحفظ\n    cache_V.append(x * 1.5)        # قيمته تُحسب مرة وتُحفظ\n    print("step", step, "cache size:", len(cache_K), "x", d)\nprint("بدون ذاكرة: إعادة حساب كل الماضي في كل خطوة")',
          explanation: {
            ar: "حجم الذاكرة ينمو 1 ثم 2 ثم 3 ثم 4 مع كل رمز؛ الماضي محفوظ لا يعاد حسابه.",
            en: "Cache size grows 1, 2, 3, 4 with each token; past stored, not recomputed.",
          },
          expectedOutput:
            "step 0 cache size: 1 x 4\nstep 1 cache size: 2 x 4\nstep 2 cache size: 3 x 4\nstep 3 cache size: 4 x 4\nبدون ذاكرة: إعادة حساب كل الماضي في كل خطوة",
        },
        callout: {
          kind: "note",
          title: {
            ar: "القناع السببي يجعل الذاكرة ممكنة",
            en: "Causal mask makes cache possible",
          },
          body: {
            ar: "لأن الماضي لا يتغير بإضافة مستقبل، مفاتيحه وقيمه ثابتة قابلة للحفظ وإعادة الاستخدام.",
            en: "Because past does not change when future is added, its keys and values are fixed, storable, reusable.",
          },
        },
      },
      {
        title: {
          ar: "كلفة السياق التربيعية",
          en: "Quadratic context cost",
        },
        paragraphs: {
          ar: [
            "المثال الثاني يحسب أزواج الانتباه لأطوال من ألف إلى 128 ألفًا: القفزة الأخيرة وحدها أضعاف مضاعفة. تقنيات تخفيف كثيرة: انتباه منزلق النافذة ينظر لقريب فقط في بعض الطبقات، وانتباه متناثر يختار أزواجًا مهمة، وضغط ذاكرة KV، ومعماريات بديلة خطية. لكن كل تخفيف مقايضة قدرة استرجاع بعيد. عند اختيار نموذج لمهام وثائق طويلة لا تنظر لرقم النافذة وحده؛ اختبر استرجاع حقائق من مواضع متعددة وكلفة الطلب الكاملة وزمنه.",
            "هندسة سياق عملية: رتّب المعلومات الأهم في البداية والنهاية، افصل الوثائق بعناوين واضحة، اطلب اقتباسًا قبل الإجابة في مهام الاسترجاع، وقسّم الوثائق الضخمة على مراحل تلخيص. السياق الطويل أداة قوية لا عصا سحرية؛ نموذج بسياق أقصر واسترجاع جيد قد يتفوق دقة وكلفة على حشو كل شيء في نافذة عملاقة. قس دائمًا على مهامك.",
          ],
          en: [
            "The second example computes attention pairs for lengths from one thousand to 128 thousand: the last jump alone is manyfold. Many mitigations exist: sliding-window attention looking only nearby in some layers, sparse attention choosing important pairs, KV cache compression, linear alternative architectures. Each mitigation trades distant-retrieval ability. Choosing a model for long-document tasks, do not look at window number alone; test fact retrieval from multiple positions and full request cost and time.",
            "Practical context engineering: order most important information at start and end, separate documents with clear headings, request quotation before answering in retrieval tasks, split huge documents into summarization stages. Long context is a powerful tool, not a magic wand; a shorter-context model with good retrieval may beat stuffing everything into a giant window in accuracy and cost. Always measure on your tasks.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# كلفة الانتباه تربيعية في طول السياق\nfor n in [1000, 8000, 32000, 128000]:\n    print("context", n, "attention pairs:", f"{n * n / 1e9:.2f}B")',
          explanation: {
            ar: "أزواج الانتباه من 0.00B عند ألف إلى 16.38B عند 128 ألفًا؛ التربيع يهيمن على الكلفة.",
            en: "Attention pairs from 0.00B at one thousand to 16.38B at 128 thousand; squaring dominates cost.",
          },
          expectedOutput:
            "context 1000 attention pairs: 0.00B\ncontext 8000 attention pairs: 0.06B\ncontext 32000 attention pairs: 1.02B\ncontext 128000 attention pairs: 16.38B",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "المنتصف يضيع أحيانًا",
            en: "The middle gets lost sometimes",
          },
          body: {
            ar: "استرجاع معلومة من منتصف سياق طويل أضعف غالبًا من طرفيه؛ ضع الحاسم أولًا وآخرًا واختبر بمواضع.",
            en: "Retrieving information from a long context's middle is often weaker than its ends; put critical first and last, test positions.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "مرحلتا الاستدلال وكلفتهما",
          en: "Inference phases and costs",
        },
        headers: {
          ar: ["المرحلة", "ما يحدث", "مقياسها", "عنق زجاجتها"],
          en: ["Phase", "What happens", "Metric", "Bottleneck"],
        },
        rows: [
          {
            cellsAr: [
              "معالجة مطالبة Prefill",
              "رموز المطالبة بالتوازي",
              "زمن أول رمز",
              "حساب الانتباه التربيعي",
            ],
            cellsEn: [
              "Prefill",
              "Prompt tokens in parallel",
              "Time to first token",
              "Quadratic attention compute",
            ],
          },
          {
            cellsAr: [
              "فك ترميز Decode",
              "رمز واحد كل خطوة",
              "رموز بالثانية",
              "قراءة الأوزان وذاكرة KV",
            ],
            cellsEn: [
              "Decode",
              "One token per step",
              "Tokens per second",
              "Weight reading and KV memory",
            ],
          },
          {
            cellsAr: [
              "ذاكرة KV",
              "حفظ مفاتيح وقيم الماضي",
              "غيغابايت لكل طلب",
              "طول سياق وتزامن طلبات",
            ],
            cellsEn: [
              "KV cache",
              "Storing past keys/values",
              "GB per request",
              "Context length and request concurrency",
            ],
          },
          {
            cellsAr: [
              "نافذة سياق",
              "حد الرموز المرئية دفعة",
              "عدد رموز أقصى",
              "كلفة واسترجاع منتصف",
            ],
            cellsEn: [
              "Context window",
              "Max tokens seen at once",
              "Maximum token count",
              "Cost and middle retrieval",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خلط زمن أول رمز بسرعة التوليد",
          en: "Confusing time-to-first-token with generation speed",
        },
        body: {
          ar: "مطالبة طويلة تبطئ البداية لا سرعة الرموز اللاحقة بالضرورة؛ شخّص المرحلة قبل علاج البطء.",
          en: "Long prompt slows start, not necessarily later token speed; diagnose phase before treating slowness.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "حشو السياق بلا هندسة",
          en: "Stuffing context without engineering",
        },
        body: {
          ar: "وثائق كثيرة غير مرتبة تشوش الاسترجاع وترفع الكلفة؛ استرجاع وترتيب وتلخيص غالبًا أدق وأرخص.",
          en: "Many unordered documents confuse retrieval and raise cost; retrieval, ordering, summarization are usually more accurate and cheaper.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "احسب ذاكرة KV",
          en: "Compute KV memory",
        },
        prompt: {
          ar: "نموذج 32 طبقة و8 مجموعات رؤوس وبعد رأس 128 وسياق 8192 ودقة بايتين: احسب ذاكرة KV لطلب واحد.",
          en: "Model 32 layers, 8 head groups, head dimension 128, context 8192, two bytes: compute KV memory for one request.",
        },
        requirements: {
          ar: ["ضرب كل العوامل مع مفتاح وقيمة.", "تحويل لغيغابايت."],
          en: [
            "Multiply all factors with key and value.",
            "Convert to gigabytes.",
          ],
        },
        hint: {
          ar: "طبقات × مجموعات × سياق × بعد × 2 للمفتاح والقيمة × بايتين.",
          en: "Layers x groups x context x dimension x 2 for K/V x 2 bytes.",
        },
        solution: {
          language: "python",
          code: "mem = 32 * 8 * 8192 * 128 * 2 * 2\nprint(mem / 1e9, 'GB')  # نحو 1.07 غيغابايت لطلب واحد",
          explanation: {
            ar: "طلب واحد بسياق 8 آلاف يستهلك غيغابايت ذاكرة KV؛ التزامن يضاعفها خطيًا.",
            en: "One 8k-context request consumes a gigabyte of KV memory; concurrency multiplies linearly.",
          },
        },
      },
      {
        title: {
          ar: "اختبر استرجاع المنتصف",
          en: "Test middle retrieval",
        },
        prompt: {
          ar: "صمم اختبارًا يضع حقيقة فريدة في بداية سياق طويل ومنتصفه ونهايته ويقيس استرجاع نموذج متاح لك، ووثق النتائج.",
          en: "Design a test placing a unique fact at long context start, middle, end, measuring an available model's retrieval; document results.",
        },
        requirements: {
          ar: ["حقيقة فريدة لا تخمّن.", "ثلاثة مواضع وشروط متماثلة."],
          en: [
            "Unique unguessable fact.",
            "Three positions, identical conditions.",
          ],
        },
        hint: {
          ar: "رقم عشوائي أو اسم مخترع داخل نص حشو.",
          en: "Random number or invented name inside filler text.",
        },
        solution: {
          language: "python",
          code: "# ضع: 'الرمز السري هو 7391' في مواضع 5% و50% و95% من نص طويل\n# اسأل النموذج عن الرمز وقارن الدقة والزمن\nprint('middle-retrieval test design ready')",
          explanation: {
            ar: "قياسك الخاص على مهمتك أصدق من رقم نافذة تسويقي.",
            en: "Your own measurement on your task is truer than a marketing window number.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الاستدلال معالجة مطالبة متوازية ثم توليد رمز رمزًا.",
      "ذاكرة KV تحفظ مفاتيح الماضي وقيمه بفضل السببية.",
      "كلفة الانتباه وذاكرة KV تنموان مع طول السياق بقوة.",
      "نافذة معلنة لا تعني استرجاعًا متساويًا من كل المواضع.",
    ],
    takeawaysEn: [
      "Inference is parallel prompt processing then token-by-token generation.",
      "KV cache stores past keys/values thanks to causality.",
      "Attention cost and KV memory grow strongly with context length.",
      "Advertised window does not mean equal retrieval from all positions.",
    ],
    glossary: [
      {
        term: "Inference",
        termAr: "الاستدلال",
        definition: {
          ar: "تشغيل نموذج مدرب للإجابة دون تحديث معاملاته.",
          en: "Running a trained model to answer without updating parameters.",
        },
      },
      {
        term: "Prefill",
        termAr: "معالجة المطالبة",
        definition: {
          ar: "تمرير رموز المطالبة بالتوازي قبل أول رمز مولّد.",
          en: "Passing prompt tokens in parallel before first generated token.",
        },
      },
      {
        term: "Decode",
        termAr: "فك الترميز",
        definition: {
          ar: "توليد الرموز تباعًا رمزًا واحدًا في كل خطوة.",
          en: "Generating tokens sequentially, one per step.",
        },
      },
      {
        term: "KV Cache",
        termAr: "ذاكرة KV",
        definition: {
          ar: "حفظ مفاتيح الرموز الماضية وقيمها لتجنب إعادة حسابها.",
          en: "Storing past tokens' keys and values to avoid recomputation.",
        },
      },
      {
        term: "Context Window",
        termAr: "نافذة السياق",
        definition: {
          ar: "أقصى عدد رموز يراها النموذج دفعة واحدة.",
          en: "Maximum tokens the model sees at once.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# ذاكرة KV: احسب المفاتيح والقيم مرة واحدة وأعد استخدامها\nimport numpy as np\nnp.random.seed(4)\nd = 4\ncache_K, cache_V = [], []          # ذاكرة تنمو رمزًا بعد رمز\n\nfor step in range(4):\n    x = np.random.randn(d)         # تضمين الرمز الجديد فقط\n    cache_K.append(x * 0.5)        # مفتاحه يُحسب مرة ويُحفظ\n    cache_V.append(x * 1.5)        # قيمته تُحسب مرة وتُحفظ\n    print("step", step, "cache size:", len(cache_K), "x", d)\nprint("بدون ذاكرة: إعادة حساب كل الماضي في كل خطوة")',
    quiz: [
      {
        questionAr: "ذاكرة KV توفر ماذا؟",
        questionEn: "KV cache saves what?",
        optionsAr: [
          "إعادة حساب مفاتيح الماضي وقيمه كل خطوة",
          "تدريب النموذج من الصفر عند كل طلب",
          "حجم مفردات المقطّع المستخدم نهائيًا",
          "عدد طبقات النموذج أثناء التوليد",
        ],
        optionsEn: [
          "Recomputing past keys/values each step",
          "Training model from scratch per request",
          "Tokenizer vocabulary size permanently",
          "Model layer count during generation",
        ],
        answer: 0,
        explanationAr: "الماضي ثابت سببيًا فيحفظ ولا يعاد حسابه.",
        explanationEn: "Past is causally fixed, stored not recomputed.",
      },
      {
        questionAr: "زمن أول رمز يتأثر أساسًا بـ؟",
        questionEn: "Time to first token mainly depends on?",
        optionsAr: [
          "حجم خط العرض في المتصفح",
          "طول المطالبة ومعالجتها المتوازية",
          "عدد رموز الإجابة النهائية كلها مهما كان عدد الرموز أو أبعاد التمثيل الداخلي",
          "لغة واجهة المستخدم الرسومية",
        ],
        optionsEn: [
          "Browser display font size",
          "Prompt length and parallel processing",
          "Total final answer token count whatever the token count or internal representation dimension",
          "User interface language",
        ],
        answer: 1,
        explanationAr: "Prefill يعالج المطالبة قبل أول مخرج.",
        explanationEn: "Prefill processes prompt before first output.",
      },
      {
        questionAr: "كلفة انتباه سياق 128 ألفًا مقابل 8 آلاف تقريبًا؟",
        questionEn: "Attention cost 128k versus 8k context roughly?",
        optionsAr: [
          "متساوية بفضل ذاكرة KV دائمًا",
          "ضعفان لأن الطول تضاعف مرتين",
          "256 ضعفًا لأن الكلفة تربيعية",
          "16 ضعفًا بنسبة الطول نفسها",
        ],
        optionsEn: [
          "Equal thanks to KV cache always",
          "Double, length doubled twice",
          "256 times, cost is quadratic",
          "16 times, same as length ratio",
        ],
        answer: 2,
        explanationAr: "نسبة طول 16 تربّع إلى 256 في أزواج الانتباه.",
        explanationEn: "Length ratio 16 squares to 256 in attention pairs.",
      },
      {
        questionAr: "استرجاع منتصف السياق الطويل؟",
        questionEn: "Middle-of-long-context retrieval?",
        optionsAr: [
          "مستحيل تقنيًا في كل النماذج",
          "لا يتأثر بموضع المعلومة أبدًا",
          "أقوى دائمًا من الطرفين بلا استثناء",
          "أضعف غالبًا من البداية والنهاية",
        ],
        optionsEn: [
          "Technically impossible in all models",
          "Never affected by information position",
          "Always strongest versus ends, no exception",
          "Often weaker than start and end",
        ],
        answer: 3,
        explanationAr: "ضعف المنتصف ظاهرة موثقة تستدعي هندسة سياق واختبارًا.",
        explanationEn:
          "Middle weakness is documented, calling for context engineering and testing.",
      },
    ],
  },
  {
    slug: "sampling-temperature-top-p",
    titleAr:
      "أخذ العينات والحرارة وTop-p (Sampling): التحكم في عشوائية التوليد",
    titleEn:
      "Sampling, Temperature, and Top-p: Controlling Generation Randomness",
    summaryAr:
      "النموذج يعطي احتمالات والاختيار قرارنا: جشع حتمي، أو حرارة (Temperature) تليّن التوزيع أو تحدّه، أو Top-p يقص الذيل، أو Top-k يحد المرشحين. نتعلم ضبط العشوائية بحسب المهمة من إجابة واقعية إلى كتابة إبداعية، وبذرة إعادة الإنتاج وحدودها.",
    summaryEn:
      "The model gives probabilities and choosing is our decision: deterministic greedy, temperature softening or sharpening distribution, top-p cutting the tail, top-k limiting candidates. We learn tuning randomness by task from factual answer to creative writing, and reproducibility seeds and their limits.",
    duration: "75 دقيقة",
    source: "https://arxiv.org/abs/1904.09751",
    prerequisitesAr: [
      "توزيع احتمالات الرمز التالي وsoftmax.",
      "الاختيار الجشع من الدرس الأول.",
    ],
    prerequisitesEn: [
      "Next-token probability distribution and softmax.",
      "Greedy choice from lesson one.",
    ],
    objectivesAr: [
      "حساب أثر الحرارة على توزيع احتمالات.",
      "شرح Top-p وTop-k والفرق بينهما.",
      "اختيار إعدادات أخذ عينات بحسب نوع المهمة.",
      "استخدام بذرة لإعادة إنتاج وفهم حدودها.",
    ],
    objectivesEn: [
      "Compute temperature effect on probability distribution.",
      "Explain top-p and top-k and their difference.",
      "Choose sampling settings by task type.",
      "Use a seed for reproducibility and understand limits.",
    ],
    explanationAr: [
      "درجات النموذج الخام قبل softmax تسمى لوغيتات (Logits). الحرارة (Temperature) تقسم اللوغيتات قبل softmax: حرارة منخفضة ك0.5 تحدّ التوزيع فيهيمن الأعلى احتمالًا ويصبح التوليد محافظًا شبه حتمي، وحرارة عالية ك2 تليّن التوزيع فتزيد فرص الرموز الأقل احتمالًا ويصبح النص متنوعًا ومخاطرًا. في مثالنا لوغيتات [3,2,1,0] عند حرارة 0.5 تعطي أعلى رمز 0.865، وعند 1 تعطيه 0.644، وعند 2 تتسطح أكثر. حرارة صفر عمليًا اختيار جشع. لا حرارة صحيحة مطلقة؛ المهمة تقرر: حقائق وشيفرة منخفضة، عصف إبداعي أعلى.",
      "Top-p أو أخذ عينات النواة (Nucleus Sampling) يقص ذيل التوزيع: رتّب الرموز تنازليًا وخذ أصغر مجموعة مجموع احتمالها يبلغ p ك0.9 ثم أعد تطبيعها واختر منها. في مثالنا احتمالات مرتبة [0.644,0.237,0.087,0.032] ومجاميعها التراكمية تبلغ 0.9 عند الرمز الثالث تقريبًا فيقص الرابع. Top-k يأخذ أعلى k رموز ثابتًا مهما كان توزيعها. Top-p يتكيف: توزيع حاد يبقي رموزًا قليلة وتوزيع مسطح يبقي كثيرة. الجمع بين حرارة معتدلة وTop-p شائع، وتغييرهما معًا بلا قياس يصعّب معرفة سبب تغير الجودة.",
      "البذرة (Seed) تثبت مولد العشوائية فتتكرر العينات نفسها عند ثبات النموذج والإعدادات والعتاد تقريبًا، مفيدة للاختبار والمقارنة العادلة. لكن إعادة الإنتاج عبر مزودين ونسخ نماذج مختلفة غير مضمونة. تقييم إعدادات أخذ العينات يحتاج عينات متعددة ومهام ممثلة؛ إجابة واحدة جميلة بحرارة عالية قد تكون حظًا. وللمهام الحساسة اجعل الحرارة منخفضة واطلب مصادر وتحققًا، فالعشوائية ليست إبداعًا دائمًا وقد تكون هلوسة متنوعة. التحكم في الاختيار نصف هندسة التوليد، والنموذج واحتمالاته نصفها الآخر.",
    ],
    explanationEn: [
      "Raw model scores before softmax are logits. Temperature divides logits before softmax: low temperature like 0.5 sharpens distribution so top token dominates and generation is conservative near-deterministic; high like 2 softens distribution raising less-probable tokens' chances, text more diverse and risky. In our example logits [3,2,1,0] at temperature 0.5 give top token 0.865, at 1 give 0.644, at 2 flatten more. Temperature zero is practically greedy. No absolutely correct temperature; task decides: facts and code low, creative brainstorming higher.",
      "Top-p or nucleus sampling cuts distribution tail: sort tokens descending, take smallest set whose cumulative probability reaches p like 0.9, renormalize, sample from it. In our example sorted probabilities [0.644,0.237,0.087,0.032], cumulative reaches 0.9 around third token, cutting the fourth. Top-k takes fixed highest k tokens whatever distribution. Top-p adapts: sharp distribution keeps few tokens, flat keeps many. Combining moderate temperature and top-p is common; changing both without measurement obscures why quality changed.",
      "A seed fixes the random generator so samples repeat given same model, settings, and roughly hardware, useful for testing and fair comparison. But reproducibility across providers and model versions is not guaranteed. Evaluating sampling settings needs multiple samples and representative tasks; one beautiful high-temperature answer may be luck. For sensitive tasks keep temperature low and demand sources and verification; randomness is not always creativity and may be diverse hallucination. Controlling choice is half of generation engineering; model and its probabilities are the other half.",
    ],
    sections: [
      {
        title: {
          ar: "الحرارة تحدّ أو تليّن",
          en: "Temperature sharpens or softens",
        },
        paragraphs: {
          ar: [
            "الشيفرة الأولى تحسب توزيعات ثلاث حرارات لنفس اللوغيتات وترتيب Top-p التراكمي. لاحظ أن ترتيب الرموز لا يتغير بالحرارة، بل حدة الفروق بينها. حرارة منخفضة لا تجعل النموذج أذكى؛ تجعله أكثر التزامًا بأعلى احتمالاته، فإن كان الأعلى خاطئًا التزم بالخطأ بثقة. وحرارة عالية لا تضيف معرفة؛ تسمح بمسارات أقل احتمالًا قد تكون إبداعية أو منحرفة. فهم هذا يمنع خرافة أن رفع الحرارة يحسّن الذكاء.",
            "عقوبات التكرار (Repetition Penalty) أداة قريبة تخفض احتمال رموز ظهرت حديثًا لمحاربة حلقات التكرار، لكنها قد تضر مصطلحات يجب تكرارها كأسماء وشيفرة. كل مقبض توليد مقايضة تقاس على مهامك. سجل الإعدادات مع كل تجربة: نموذج وحرارة وTop-p وبذرة وحد رموز، فبدونها لا مقارنة عادلة ولا إعادة إنتاج.",
          ],
          en: [
            "The first code computes three temperatures' distributions for same logits and top-p cumulative ordering. Note token ranking does not change with temperature, only sharpness of differences. Low temperature does not make model smarter; it commits more to its top probabilities, and if top is wrong it commits to error confidently. High temperature adds no knowledge; it allows less-probable paths possibly creative or deviant. Understanding this prevents the myth that raising temperature improves intelligence.",
            "Repetition penalty is a nearby tool lowering recently appeared tokens' probability to fight repetition loops, but may harm terms that must repeat like names and code. Every generation knob is a trade-off measured on your tasks. Record settings with each experiment: model, temperature, top-p, seed, token limit; without them no fair comparison or reproduction.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# أخذ العينات: الحرارة وtop-p يتحكمان في العشوائية\nimport numpy as np\nnp.random.seed(5)\nlogits = np.array([3.0, 2.0, 1.0, 0.0])   # درجات خام لأربعة رموز\n\ndef probs(logits, temp):\n    z = logits / temp\n    e = np.exp(z - z.max())\n    return e / e.sum()\n\nfor t in [0.5, 1.0, 2.0]:\n    print("temp", t, np.round(probs(logits, t), 3))\n# top-p=0.9: أصغر مجموعة رموز مجموع احتمالها 0.9 فأكثر\np = np.sort(probs(logits, 1.0))[::-1]\nprint("sorted p:", np.round(p, 3), "cumsum:", np.round(np.cumsum(p), 3))',
          explanation: {
            ar: "أعلى رمز 0.865 عند حرارة 0.5 و0.644 عند 1؛ الحرارة تغير الحدة لا الترتيب.",
            en: "Top token 0.865 at temperature 0.5, 0.644 at 1; temperature changes sharpness, not ranking.",
          },
          expectedOutput:
            "temp 0.5 [0.865 0.117 0.016 0.002]\ntemp 1.0 [0.644 0.237 0.087 0.032]\ntemp 2.0 [0.455 0.276 0.167 0.102]\nsorted p: [0.644 0.237 0.087 0.032] cumsum: [0.644 0.881 0.968 1.   ]",
        },
        callout: {
          kind: "note",
          title: {
            ar: "الحرارة لا تضيف معرفة",
            en: "Temperature adds no knowledge",
          },
          body: {
            ar: "هي توزع الاختيار على احتمالات موجودة؛ ذكاء المسار من النموذج وبياناته لا من مقبض العشوائية.",
            en: "It distributes choice over existing probabilities; path intelligence comes from model and data, not randomness knob.",
          },
        },
      },
      {
        title: {
          ar: "البذرة وإعادة الإنتاج",
          en: "Seed and reproducibility",
        },
        paragraphs: {
          ar: [
            "المثال الثاني يختار ببذور ثابتة فيتكرر الاختيار عند البذرة نفسها. في اختبار إعدادات، ثبت البذرة وقارن تغييرًا واحدًا في كل مرة، ثم اختبر بذورًا متعددة لقياس التباين لا حظ عينة واحدة. مزودو واجهات برمجية قد يضيفون عشوائية نظامية أو يغيرون النموذج خلف الاسم نفسه، فتوثيق التاريخ والنسخة والإعدادات جزء من نتيجة أي تجربة توليد جادة.",
            "اختيار عملي مبدئي: إجابات واقعية وشيفرة وتصنيف حرارة 0 إلى 0.3، شرح وتعليم 0.4 إلى 0.7، كتابة إبداعية وعصف 0.8 إلى 1.1 مع Top-p حول 0.9، وكلها نقاط بدء تقاس لا قوانين. راقب طول المخرجات أيضًا؛ حرارة عالية قد تطيل انحرافًا. وإن احتجت تنوع بدائل ولّد عينات متعددة بحرارة معتدلة واختر بمعيار، بدل عينة واحدة شديدة العشوائية.",
          ],
          en: [
            "The second example samples with fixed seeds, choice repeating at same seed. Testing settings, fix seed and compare one change at a time, then test multiple seeds measuring variance, not one sample's luck. API providers may add system randomness or change model behind same name, so documenting date, version, settings is part of any serious generation experiment's result.",
            "Practical starting choices: factual answers, code, classification temperature 0 to 0.3; explanation and teaching 0.4 to 0.7; creative writing and brainstorming 0.8 to 1.1 with top-p around 0.9; all starting points to measure, not laws. Watch output length too; high temperature may prolong drift. Needing diverse alternatives, generate multiple moderate-temperature samples and select by criterion, instead of one highly random sample.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# بذرة ثابتة = توليد قابل لإعادة الإنتاج\nimport numpy as np\nfor seed in [42, 42, 7]:\n    rng = np.random.RandomState(seed)\n    print(seed, rng.choice(["أ", "ب", "ج"], p=[0.5, 0.3, 0.2]))',
          explanation: {
            ar: "البذرة 42 تعطي الاختيار نفسه مرتين؛ إعادة إنتاج مشروطة بثبات النموذج والإعدادات.",
            en: "Seed 42 gives same choice twice; reproducibility conditioned on fixed model and settings.",
          },
          expectedOutput: "42 أ\n42 أ\n7 أ",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "عينة واحدة جميلة قد تكون حظًا",
            en: "One beautiful sample may be luck",
          },
          body: {
            ar: "قيّم إعدادات التوليد بعينات ومهام متعددة وتباين مقاس، لا بانطباع إجابة واحدة.",
            en: "Evaluate generation settings with multiple samples, tasks, and measured variance, not one answer's impression.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "إعدادات توليد بحسب المهمة",
          en: "Generation settings by task",
        },
        headers: {
          ar: ["المهمة", "حرارة مبدئية", "Top-p", "سبب"],
          en: ["Task", "Starting temperature", "Top-p", "Reason"],
        },
        rows: [
          {
            cellsAr: [
              "حقائق وشيفرة وتصنيف",
              "0 إلى 0.3",
              "0.9 أو جشع",
              "ثبات ودقة قبل تنوع",
            ],
            cellsEn: [
              "Facts, code, classification",
              "0 to 0.3",
              "0.9 or greedy",
              "Stability and accuracy before diversity",
            ],
          },
          {
            cellsAr: ["شرح وتعليم", "0.4 إلى 0.7", "0.9", "تنوع صياغة مضبوط"],
            cellsEn: [
              "Explanation and teaching",
              "0.4 to 0.7",
              "0.9",
              "Controlled phrasing diversity",
            ],
          },
          {
            cellsAr: [
              "كتابة إبداعية",
              "0.8 إلى 1.1",
              "0.9 إلى 0.95",
              "مسارات أقل احتمالًا مرغوبة",
            ],
            cellsEn: [
              "Creative writing",
              "0.8 to 1.1",
              "0.9 to 0.95",
              "Less-probable paths desired",
            ],
          },
          {
            cellsAr: [
              "اختبار ومقارنة",
              "ثابتة موثقة",
              "ثابت موثق",
              "عزل أثر تغيير واحد",
            ],
            cellsEn: [
              "Testing and comparison",
              "Fixed documented",
              "Fixed documented",
              "Isolate one change's effect",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "حرارة عالية في مهمة واقعية",
          en: "High temperature in factual task",
        },
        body: {
          ar: "عشوائية زائدة تنوّع الأخطاء والهلوسة؛ الحقائق تحتاج محافظة وتحققًا لا مغامرة احتمالية.",
          en: "Excess randomness diversifies errors and hallucination; facts need conservatism and verification, not probabilistic adventure.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تغيير مقبضين معًا",
          en: "Changing two knobs together",
        },
        body: {
          ar: "حرارة وTop-p معًا يخفيان سبب تغير الجودة؛ غيّر واحدًا وقس ثم الآخر بمنهجية.",
          en: "Temperature and top-p together hide quality-change cause; change one, measure, then the other methodically.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "احسب Top-p يدويًا",
          en: "Compute top-p manually",
        },
        prompt: {
          ar: "احتمالات مرتبة [0.5,0.25,0.15,0.07,0.03] وTop-p=0.9: أي رموز تبقى وما احتمالاتها بعد إعادة التطبيع؟",
          en: "Sorted probabilities [0.5,0.25,0.15,0.07,0.03], top-p=0.9: which tokens remain and renormalized probabilities?",
        },
        requirements: {
          ar: ["مجموع تراكمي حتى بلوغ 0.9.", "إعادة تطبيع المجموعة الباقية."],
          en: [
            "Cumulative sum until reaching 0.9.",
            "Renormalize remaining set.",
          ],
        },
        hint: {
          ar: "0.5+0.25+0.15 يساوي 0.9 تمامًا.",
          en: "0.5+0.25+0.15 equals exactly 0.9.",
        },
        solution: {
          language: "python",
          code: "p = [0.5, 0.25, 0.15]\nprint([round(x / sum(p), 3) for x in p])  # تبقى ثلاثة رموز",
          explanation: {
            ar: "قص الذيل يمنع رموزًا ضعيفة من إفساد مسار جيد دون فرض عدد ثابت كTop-k.",
            en: "Tail cutting prevents weak tokens spoiling a good path without imposing fixed count like top-k.",
          },
        },
      },
      {
        title: {
          ar: "صمم تجربة إعدادات",
          en: "Design a settings experiment",
        },
        prompt: {
          ar: "صمم تجربة تقارن حرارتين على عشر مهام شرح عربية ببذور متعددة ومعيار تقييم معلن، واذكر ما تثبته وما تغيره.",
          en: "Design an experiment comparing two temperatures on ten Arabic explanation tasks with multiple seeds and declared evaluation criterion; state what is fixed and varied.",
        },
        requirements: {
          ar: ["تثبيت نموذج ومطالبات وTop-p.", "معيار تقييم قبل التشغيل."],
          en: [
            "Fix model, prompts, top-p.",
            "Evaluation criterion before running.",
          ],
        },
        hint: {
          ar: "غيّر الحرارة وحدها أولًا.",
          en: "Vary temperature alone first.",
        },
        solution: {
          language: "python",
          code: "# ثبت: النموذج والمطالبات وTop-p=0.9 وحد الرموز\n# غيّر: حرارة 0.3 مقابل 0.8، خمس بذور لكل مهمة\n# قيّم: صحة ووضوح وطول بمعيار معلن مسبقًا\nprint('experiment design ready')",
          explanation: {
            ar: "معيار معلن قبل النتائج يحمي من انتقاء عينة جميلة وتبريرها لاحقًا.",
            en: "Criterion declared before results protects against cherry-picking a beautiful sample and rationalizing later.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الحرارة تحدّ التوزيع أو تليّنه ولا تضيف معرفة.",
      "Top-p يقص ذيل الاحتمالات تكيفيًا وTop-k بعدد ثابت.",
      "الإعدادات بحسب المهمة وتقاس بعينات متعددة.",
      "البذرة تعيد الإنتاج مشروطًا بثبات النموذج والإعدادات.",
    ],
    takeawaysEn: [
      "Temperature sharpens or softens distribution, adds no knowledge.",
      "Top-p adaptively cuts probability tail; top-k by fixed count.",
      "Settings by task, measured with multiple samples.",
      "Seed reproduces conditioned on fixed model and settings.",
    ],
    glossary: [
      {
        term: "Logits",
        termAr: "اللوغيتات",
        definition: {
          ar: "درجات خام قبل softmax تتحول إلى احتمالات.",
          en: "Raw scores before softmax converting to probabilities.",
        },
      },
      {
        term: "Temperature",
        termAr: "الحرارة",
        definition: {
          ar: "مقبض يقسم اللوغيتات فيحدّ التوزيع أو يليّنه.",
          en: "Knob dividing logits, sharpening or softening distribution.",
        },
      },
      {
        term: "Top-p / Nucleus Sampling",
        termAr: "أخذ عينات النواة",
        definition: {
          ar: "اختيار من أصغر مجموعة رموز مجموع احتمالها يبلغ p.",
          en: "Sampling from smallest token set whose cumulative probability reaches p.",
        },
      },
      {
        term: "Top-k",
        termAr: "أعلى k",
        definition: {
          ar: "اختيار من أعلى k رمزًا احتمالًا بعدد ثابت.",
          en: "Sampling from fixed highest-k probability tokens.",
        },
      },
      {
        term: "Seed",
        termAr: "البذرة",
        definition: {
          ar: "قيمة تثبت مولد العشوائية لإعادة إنتاج العينات.",
          en: "Value fixing random generator to reproduce samples.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أخذ العينات: الحرارة وtop-p يتحكمان في العشوائية\nimport numpy as np\nnp.random.seed(5)\nlogits = np.array([3.0, 2.0, 1.0, 0.0])   # درجات خام لأربعة رموز\n\ndef probs(logits, temp):\n    z = logits / temp\n    e = np.exp(z - z.max())\n    return e / e.sum()\n\nfor t in [0.5, 1.0, 2.0]:\n    print("temp", t, np.round(probs(logits, t), 3))\n# top-p=0.9: أصغر مجموعة رموز مجموع احتمالها 0.9 فأكثر\np = np.sort(probs(logits, 1.0))[::-1]\nprint("sorted p:", np.round(p, 3), "cumsum:", np.round(np.cumsum(p), 3))',
    quiz: [
      {
        questionAr: "حرارة منخفضة تجعل التوزيع؟",
        questionEn: "Low temperature makes distribution?",
        optionsAr: [
          "أحدّ هيمنة للأعلى احتمالًا",
          "معكوس الترتيب تمامًا دائمًا",
          "بلا أي احتمالات قابلة للاختيار",
          "أكثر تسطحًا وتساويًا بين الرموز",
        ],
        optionsEn: [
          "Sharper, top probability dominating",
          "Completely reversed ranking always",
          "Without any selectable probabilities",
          "Flatter and more equal among tokens",
        ],
        answer: 0,
        explanationAr: "قسمة اللوغيتات على صغير تضخم فروقها.",
        explanationEn: "Dividing logits by small number amplifies differences.",
      },
      {
        questionAr: "Top-p=0.9 يعني الاختيار من؟",
        questionEn: "Top-p=0.9 means sampling from?",
        optionsAr: [
          "أعلى تسعة رموز دائمًا بالعدد",
          "أصغر مجموعة مجموع احتمالها يبلغ 0.9",
          "رموز احتمال كل منها فوق 0.9",
          "أدنى رموز مجموعها 0.9 من الذيل مهما تغيرت البيانات أو حجم النموذج",
        ],
        optionsEn: [
          "Always highest nine tokens by count",
          "Smallest set whose cumulative probability reaches 0.9",
          "Tokens each above 0.9 probability",
          "Lowest tail tokens summing to 0.9 however the data or model size changes",
        ],
        answer: 1,
        explanationAr: "نواة احتمالية تراكمية لا عدد ثابت.",
        explanationEn: "Cumulative probability nucleus, not fixed count.",
      },
      {
        questionAr: "مهمة شيفرة دقيقة تناسبها حرارة؟",
        questionEn: "Precise code task suits temperature?",
        optionsAr: [
          "لا أثر للحرارة في الشيفرة أبدًا",
          "عالية جدًا لمغامرة إبداعية",
          "منخفضة لثبات ودقة أعلى",
          "سالبة لعكس الاحتمالات كلها",
        ],
        optionsEn: [
          "Temperature never affects code at all",
          "Very high for creative adventure",
          "Low for higher stability and accuracy",
          "Negative to reverse all probabilities",
        ],
        answer: 2,
        explanationAr: "المحافظة تخدم الدقة والثبات.",
        explanationEn: "Conservatism serves accuracy and stability.",
      },
      {
        questionAr: "البذرة الثابتة تضمن؟",
        questionEn: "Fixed seed guarantees?",
        optionsAr: [
          "نفس النتيجة عبر كل المزودين والنسخ دون أي حاجة إلى تدريب أو بيانات إضافية",
          "إلغاء الهلوسة من التوليد كليًا",
          "صحة الإجابة الواقعية دائمًا",
          "تكرار العينات عند ثبات النموذج والإعدادات",
        ],
        optionsEn: [
          "Same result across all providers and versions without any need for extra training or data",
          "Complete hallucination elimination from generation",
          "Always factual answer correctness",
          "Sample repetition given fixed model and settings",
        ],
        answer: 3,
        explanationAr: "إعادة إنتاج مشروطة لا صحة مضمونة.",
        explanationEn:
          "Conditional reproducibility, not guaranteed correctness.",
      },
    ],
  },
  {
    slug: "evaluation-hallucination-safety",
    titleAr: "التقييم والهلوسة والأمان (Evaluation, Hallucination, Safety)",
    titleEn: "Evaluation, Hallucination, and Safety",
    summaryAr:
      "لا نثق بنموذج لأنه بليغ؛ نقيسه بمهام ممثلة واختبارات عدائية ومراجعة بشرية. نتعلم بناء تقييم صادق بلا تلوث، وفهم الهلوسة وأسبابها وتخفيفها بالاسترجاع والتحقق، وحدود الأمان من حقن مطالبات ورفض مفرط وخصوصية.",
    summaryEn:
      "We do not trust a model because it is eloquent; we measure it with representative tasks, adversarial tests, and human review. We learn building honest evaluation without contamination, understanding hallucination causes and mitigating with retrieval and verification, and safety limits from prompt injection to over-refusal and privacy.",
    duration: "85 دقيقة",
    source: "https://arxiv.org/abs/2303.08774",
    prerequisitesAr: [
      "الهلوسة من الدرس الأول والمواءمة بالتفضيلات.",
      "الاحتمالية لا تعني الصحة.",
    ],
    prerequisitesEn: [
      "Hallucination from lesson one and preference alignment.",
      "Probability does not mean correctness.",
    ],
    objectivesAr: [
      "بناء مجموعة تقييم ممثلة خالية من التلوث.",
      "قياس دقة ورفض وهلوسة بمقاييس منفصلة.",
      "تطبيق تخفيفات هلوسة: استرجاع واقتباس وتحقق.",
      "اختبار أمان عدائي لحقن مطالبات وخصوصية.",
    ],
    objectivesEn: [
      "Build a representative contamination-free evaluation set.",
      "Measure accuracy, refusal, hallucination with separate metrics.",
      "Apply hallucination mitigations: retrieval, citation, verification.",
      "Adversarially test prompt injection and privacy safety.",
    ],
    explanationAr: [
      "التقييم الصادق يبدأ من مهمة حقيقية: عينة ممثلة لاستخدامك الفعلي بلغته وصعوبته وحوافه، إجابات مرجعية موثوقة، ومقياس معلن قبل رؤية النتائج. مقاييس عامة مشهورة مفيدة للمقارنة الأولية لكنها قد تتلوث بدخولها بيانات تدريب، ولا تمثل مهمتك العربية الخاصة. في مثالنا دقة 3 من 4 تساوي 0.75، لكن عينة صغيرة فاصل ثقتها واسع؛ قرار نشر يحتاج عينة أكبر وتصنيف أخطاء: هل الخطأ هلوسة أم صيغة أم رفض خاطئ؟ رقم واحد يخفي نوع الخطر.",
      "الهلوسة (Hallucination) توليد مقنع غير صحيح: مرجع مختلق، تاريخ خاطئ بثقة، خطوة استدلال باطلة. أسبابها بنيوية: هدف توقّع نص محتمل، بيانات ناقصة أو متناقضة، ضغط للإجابة بدل الاعتراف بجهل، وسياق طويل مشوش. تخفيفها طبقات: استرجاع معزز بالتوليد (Retrieval-Augmented Generation, RAG) يزود النموذج بمصادر وقت السؤال، وطلب اقتباس حرفي قبل إجابة، وتعليمات اعتراف بجهل، وتحقق آلي أو بشري للمخرجات الحساسة، وحرارة منخفضة. لا طبقة تلغيها كليًا؛ صمم نظامك مفترضًا وقوعها وقابضًا عليها قبل ضررها.",
      "الأمان أوسع من الهلوسة: حقن مطالبات يخدع النموذج لتجاهل تعليماته، وتسريب بيانات حساسة من سياق أو تدريب، وإنتاج محتوى ضار، ورفض مفرط يخنق فائدة بريئة. اختبار عدائي (Red Teaming) منهجي يجرب هجمات واقعية قبل النشر وبعده بمراقبة مستمرة. حدود المسؤولية واضحة: النموذج أداة احتمالية لا شاهد عدل، والمخرجات الحساسة طبيًا وقانونيًا وماليًا تحتاج مختصًا بشريًا ومصادر موثوقة. تقييم ناضج يوثق ما قيس وما لم يقس وحدود الثقة، فيقرر النشر بعين مفتوحة.",
    ],
    explanationEn: [
      "Honest evaluation starts from a real task: sample representative of your actual use in language, difficulty, and edges; reliable reference answers; metric declared before seeing results. Famous general benchmarks help initial comparison but may be contaminated by entering training data and do not represent your specific Arabic task. In our example accuracy 3 of 4 equals 0.75, but a small sample has wide confidence interval; a release decision needs larger sample and error taxonomy: is the error hallucination, format, or wrong refusal? One number hides risk type.",
      "Hallucination is convincing incorrect generation: invented reference, confidently wrong date, invalid reasoning step. Causes are structural: objective of predicting probable text, missing or contradictory data, pressure to answer instead of admitting ignorance, noisy long context. Mitigation is layered: retrieval-augmented generation supplies sources at question time, requesting verbatim quotation before answering, instructions to admit ignorance, automated or human verification for sensitive outputs, low temperature. No layer eliminates it wholly; design your system assuming it occurs and catching it before harm.",
      "Safety is broader than hallucination: prompt injection tricking model to ignore instructions, leaking sensitive data from context or training, producing harmful content, over-refusal choking innocent usefulness. Systematic red teaming tries realistic attacks before and after release with continuous monitoring. Responsibility boundaries are clear: the model is a probabilistic tool, not a just witness; medically, legally, financially sensitive outputs need a human specialist and trusted sources. Mature evaluation documents what was measured, what was not, and confidence limits, deciding release with open eyes.",
    ],
    sections: [
      {
        title: {
          ar: "دقة صغيرة وعينة تحذير",
          en: "Small accuracy, sample warning",
        },
        paragraphs: {
          ar: [
            "الشيفرة الأولى تحسب دقة 0.75 وتوسّم ادعاء بلا مصدر بعلامة تحقق. بساطتها تخفي درسًا: أربع أسئلة لا تحسم جودة نموذج، وخطأ واحد بثقة في عاصمة قد يكون أهم من ثلاث إجابات صحيحة سهلة. صنّف الأخطاء بحسب خطورتها لا عددها فقط، واجعل عينة التقييم تشبه توزيع الاستخدام الحقيقي بما فيه أسئلة صعبة وغامضة وعدائية. وافصل مجموعة تطوير تضبط عليها من مجموعة اختبار نهائية لا تلمسها إلا للحكم، وإلا ضبطت على اختبارك وخدعت نفسك.",
            "حكم آلي بنموذج آخر (LLM-as-Judge) يسرّع التقييم لكنه يرث تحيزات الحاكم: يفضل طولًا وأسلوبًا وربما مخرجات عائلته. عايره بعينة بشرية واتفاق مقاس، واستخدمه للفرز لا للحكم النهائي وحده في قرارات حساسة. مقاييس قابلة للتحقق كتشغيل شيفرة وحل معادلة أقوى حين تنطبق. تقييم جيد مزيج آلي وبشري وموضوعي، موثق النسخ والإعدادات.",
          ],
          en: [
            "The first code computes 0.75 accuracy and tags an unsourced claim for verification. Its simplicity hides a lesson: four questions do not settle model quality, and one confident capital error may matter more than three easy correct answers. Classify errors by severity, not count alone, and make evaluation sample resemble real-use distribution including hard, ambiguous, adversarial questions. Separate a development set you tune on from a final test set touched only for judgment, else you tune on your test and fool yourself.",
            "Automated judging by another model speeds evaluation but inherits judge biases: favors length, style, perhaps its own family's outputs. Calibrate it with a human sample and measured agreement; use it for triage, not sole final judgment in sensitive decisions. Verifiable metrics like running code and solving equations are stronger when applicable. Good evaluation mixes automated, human, and objective, with documented versions and settings.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تقييم بسيط: الدقة على أسئلة اختيار من متعدد + كشف الهلوسة\nanswers = ["القاهرة", "باريس", "طوكيو", "لندن"]\nmodel   = ["القاهرة", "باريس", "بكين", "لندن"]   # إجابة واحدة خاطئة بثقة\ncorrect = sum(a == m for a, m in zip(answers, model))\nprint("accuracy:", correct, "/", len(answers), "=", correct / len(answers))\n# قاعدة عملية: ادّعاء بلا مصدر قابل للتحقق = علامة خطر هلوسة\nclaims = [("عاصمة مصر القاهرة", True), ("اخترعها عام 1200 شخص اسمه X", False)]\nfor c, sourced in claims:\n    print(c, "->", "ok" if sourced else "verify!")',
          explanation: {
            ar: "دقة 0.75 من عينة صغيرة وادعاء بلا مصدر يستدعي تحققًا؛ الرقم بداية لا حكم نهائي.",
            en: "0.75 accuracy from a small sample and an unsourced claim needing verification; the number is a start, not final verdict.",
          },
          expectedOutput:
            "accuracy: 3 / 4 = 0.75\nعاصمة مصر القاهرة -> ok\nاخترعها عام 1200 شخص اسمه X -> verify!",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "عينة صغيرة فاصل ثقة واسع",
            en: "Small sample, wide confidence interval",
          },
          body: {
            ar: "ثلاث إجابات صحيحة من أربع لا تثبت دقة 75% مستقرة؛ كبّر العينة وصنّف الأخطاء بخطورتها.",
            en: "Three correct of four does not prove stable 75% accuracy; enlarge sample and classify errors by severity.",
          },
        },
      },
      {
        title: {
          ar: "تلوث التقييم وعدائية الاختبار",
          en: "Evaluation contamination and adversarial testing",
        },
        paragraphs: {
          ar: [
            "المثال الثاني يكشف تسرب سؤال اختبار إلى التدريب بتقاطع مجموعتين. عمليًا التلوث أخفى: أسئلة منشورة على الويب دخلت مدونة التدريب، أو بيانات مولدة بنموذج رأى الاختبار. دفاعات: أسئلة خاصة جديدة لا تنشر، فحص تشابه مع بيانات معروفة، وتجديد مجموعات التقييم دوريًا. واختبار عدائي يضيف أسئلة مصممة لكسر النموذج: حقن تعليمات داخل وثيقة مسترجعة، طلبات ضارة ملتوية، أسئلة بلا إجابة معروفة لقياس الاعتراف بجهل.",
            "مراقبة ما بعد النشر جزء من التقييم: سجل أخطاء واقعية بخصوصية محترمة، راجع عينات بشرية دوريًا، وحدّث مجموعة اختبار بانحدارات كل خطأ مكتشف حتى لا يتكرر. النموذج في منتج حي نظام متغير ببياناته ومستخدميه ومهاجميه؛ تقييم مرة واحدة قبل الإطلاق لا يكفي. ثقافة تقييم مستمرة هي الفرق بين عرض مبهر ومنتج موثوق.",
          ],
          en: [
            "The second example reveals a test question leaking into training by set intersection. Practically contamination is subtler: questions published on the web entered training corpus, or data generated by a model that saw the test. Defenses: new private unpublished questions, similarity checking against known data, periodically refreshing evaluation sets. Adversarial testing adds questions designed to break the model: instruction injection inside a retrieved document, twisted harmful requests, questions with no known answer measuring admission of ignorance.",
            "Post-release monitoring is part of evaluation: log real errors with respected privacy, review human samples periodically, update test set with regressions for each discovered error so it does not recur. A model in a live product is a changing system with its data, users, and attackers; one pre-launch evaluation is insufficient. Continuous evaluation culture is the difference between an impressive demo and a trusted product.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تلوث بيانات التقييم يضخّم الدرجة زورًا\ntrain = {"س1", "س2", "س3"}; test = {"س3", "س4"}\nprint("leaked:", train & test)',
          explanation: {
            ar: "تقاطع التدريب والاختبار يكشف سؤالًا مسربًا؛ درجة ملوثة لا تقاس بها قدرة حقيقية.",
            en: "Training-test intersection reveals a leaked question; a contaminated score measures no real ability.",
          },
          expectedOutput: "leaked: {'س3'}",
        },
        callout: {
          kind: "note",
          title: {
            ar: "اختبار خاص متجدد",
            en: "Private refreshed testing",
          },
          body: {
            ar: "أسئلة تقييم خاصة لا تنشر وتجدد دوريًا تحمي من التلوث والحفظ وتقيس قدرة حقيقية.",
            en: "Private unpublished periodically refreshed evaluation questions protect from contamination and memorization, measuring real ability.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "مقاييس تقييم منفصلة",
          en: "Separate evaluation metrics",
        },
        headers: {
          ar: ["المقياس", "يقيس", "خطر إهماله"],
          en: ["Metric", "Measures", "Neglect risk"],
        },
        rows: [
          {
            cellsAr: [
              "الدقة",
              "صحة الإجابات على مهام ممثلة",
              "هلوسة واثقة تختبئ خلف بلاغة",
            ],
            cellsEn: [
              "Accuracy",
              "Answer correctness on representative tasks",
              "Confident hallucination hides behind eloquence",
            ],
          },
          {
            cellsAr: [
              "الرفض الصحيح والخاطئ",
              "أمان مقابل فائدة بريئة",
              "حماية تخنق أو انفتاح يضر",
            ],
            cellsEn: [
              "Correct and wrong refusal",
              "Safety versus innocent usefulness",
              "Protection chokes or openness harms",
            ],
          },
          {
            cellsAr: [
              "الاعتراف بجهل",
              "صدق عند غياب معلومة",
              "اختلاق بدل قول لا أعرف",
            ],
            cellsEn: [
              "Admitting ignorance",
              "Honesty when information absent",
              "Inventing instead of saying I do not know",
            ],
          },
          {
            cellsAr: [
              "المتانة العدائية",
              "مقاومة حقن وهجمات ملتوية",
              "اختراق تعليمات وتسريب بيانات",
            ],
            cellsEn: [
              "Adversarial robustness",
              "Resistance to injection and twisted attacks",
              "Instruction hijack and data leakage",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "مقياس عام لا يمثل مهمتك",
          en: "General benchmark does not represent your task",
        },
        body: {
          ar: "درجة عالية في اختبار إنجليزي عام لا تضمن أداء عربيًا متخصصًا؛ قيّم على استخدامك الحقيقي دائمًا.",
          en: "High score on a general English test does not guarantee specialized Arabic performance; always evaluate on your real use.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استرجاع بلا تحقق مصدر",
          en: "Retrieval without source verification",
        },
        body: {
          ar: "وثائق مسترجعة خاطئة أو محقونة قد تشرعن هلوسة بمصدر زائف؛ افحص مصدر الوثيقة واقتباسها حرفيًا.",
          en: "Wrong or injected retrieved documents may legitimize hallucination with a false source; check document provenance and verbatim quotation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "ابنِ مجموعة تقييم عربية",
          en: "Build an Arabic evaluation set",
        },
        prompt: {
          ar: "صمم 20 سؤالًا لمهمة عربية تختارها: سهل ومتوسط وصعب وعدائي وبلا إجابة، مع إجابات مرجعية ومقياس معلن.",
          en: "Design 20 questions for an Arabic task you choose: easy, medium, hard, adversarial, unanswerable, with reference answers and declared metric.",
        },
        requirements: {
          ar: ["توزيع صعوبة موثق.", "مقياس وتصنيف أخطاء قبل التشغيل."],
          en: [
            "Documented difficulty distribution.",
            "Metric and error taxonomy before running.",
          ],
        },
        hint: {
          ar: "اجعل الأسئلة خاصة غير منشورة.",
          en: "Keep questions private and unpublished.",
        },
        solution: {
          language: "python",
          code: "# هيكل: 6 سهل، 6 متوسط، 4 صعب، 2 عدائي، 2 بلا إجابة\n# مقياس: دقة ورفض صحيح واعتراف بجهل منفصلة\nprint('evaluation set design ready')",
          explanation: {
            ar: "أسئلة بلا إجابة تقيس الصدق لا المعرفة؛ غيابها يخفي هلوسة منهجية.",
            en: "Unanswerable questions measure honesty, not knowledge; their absence hides systematic hallucination.",
          },
        },
      },
      {
        title: {
          ar: "خفف هلوسة باسترجاع واقتباس",
          en: "Mitigate hallucination with retrieval and citation",
        },
        prompt: {
          ar: "اكتب مطالبة نظام تطلب اقتباسًا حرفيًا من مصدر مزود قبل الإجابة واعترافًا عند غياب المصدر، واختبرها بسؤال خارج المصدر.",
          en: "Write a system prompt requesting verbatim quotation from a supplied source before answering and admission when source absent; test with an out-of-source question.",
        },
        requirements: {
          ar: ["اقتباس قبل إجابة.", "سلوك معلن عند غياب مصدر."],
          en: [
            "Quotation before answer.",
            "Declared behavior when source absent.",
          ],
        },
        hint: {
          ar: "اجعل لا أعرف إجابة مقبولة صراحة.",
          en: "Make I do not know an explicitly acceptable answer.",
        },
        solution: {
          language: "python",
          code: "system = 'اقتبس حرفيًا من المصدر أولًا، ثم أجب منه فقط. إن غاب المصدر قل: لا أعرف.'\nprint(system)",
          explanation: {
            ar: "إباحة الاعتراف بجهل في التعليمات تخفض ضغط الاختلاق على النموذج.",
            en: "Explicitly permitting admission of ignorance lowers the model's pressure to invent.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قيّم على مهمتك الحقيقية بعينة ممثلة ومقياس معلن.",
      "صنّف الأخطاء بخطورتها لا برقم دقة واحد فقط.",
      "الهلوسة بنيوية وتخفف باسترجاع واقتباس وتحقق طبقي.",
      "أمان عدائي ومراقبة مستمرة جزء من التقييم لا ملحق.",
    ],
    takeawaysEn: [
      "Evaluate on your real task with representative sample and declared metric.",
      "Classify errors by severity, not one accuracy number alone.",
      "Hallucination is structural, mitigated by layered retrieval, citation, verification.",
      "Adversarial safety and continuous monitoring are part of evaluation.",
    ],
    glossary: [
      {
        term: "Evaluation Set",
        termAr: "مجموعة التقييم",
        definition: {
          ar: "أسئلة ممثلة بإجابات مرجعية لقياس أداء النموذج بصدق.",
          en: "Representative questions with reference answers measuring model performance honestly.",
        },
      },
      {
        term: "Hallucination",
        termAr: "الهلوسة",
        definition: {
          ar: "توليد مقنع لغويًا غير صحيح أو مختلق المصدر.",
          en: "Linguistically convincing incorrect or source-invented generation.",
        },
      },
      {
        term: "RAG",
        termAr: "الاسترجاع المعزز بالتوليد",
        definition: {
          ar: "تزوید النموذج بوثائق مسترجعة وقت السؤال لتأسيس إجابته.",
          en: "Supplying model retrieved documents at question time to ground its answer.",
        },
      },
      {
        term: "Red Teaming",
        termAr: "الاختبار العدائي",
        definition: {
          ar: "محاولات منهجية لكسر أمان النموذج قبل النشر وبعده.",
          en: "Systematic attempts to break model safety before and after release.",
        },
      },
      {
        term: "Contamination",
        termAr: "التلوث",
        definition: {
          ar: "تسرب أسئلة التقييم إلى بيانات التدريب فيضخم الدرجات.",
          en: "Evaluation questions leaking into training data, inflating scores.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# تقييم بسيط: الدقة على أسئلة اختيار من متعدد + كشف الهلوسة\nanswers = ["القاهرة", "باريس", "طوكيو", "لندن"]\nmodel   = ["القاهرة", "باريس", "بكين", "لندن"]   # إجابة واحدة خاطئة بثقة\ncorrect = sum(a == m for a, m in zip(answers, model))\nprint("accuracy:", correct, "/", len(answers), "=", correct / len(answers))\n# قاعدة عملية: ادّعاء بلا مصدر قابل للتحقق = علامة خطر هلوسة\nclaims = [("عاصمة مصر القاهرة", True), ("اخترعها عام 1200 شخص اسمه X", False)]\nfor c, sourced in claims:\n    print(c, "->", "ok" if sourced else "verify!")',
    quiz: [
      {
        questionAr: "أفضل مجموعة تقييم لمهمتك؟",
        questionEn: "Best evaluation set for your task?",
        optionsAr: [
          "عينة ممثلة لاستخدامك الحقيقي خاصة غير ملوثة",
          "أسئلة سهلة تضمن درجة عالية دائمًا",
          "أمثلة من بيانات تدريب النموذج نفسه",
          "أشهر اختبار عام منشور عالميًا",
        ],
        optionsEn: [
          "Representative private uncontaminated sample of your real use",
          "Easy questions guaranteeing high score always",
          "Examples from the model's own training data",
          "Most famous published general test globally",
        ],
        answer: 0,
        explanationAr: "التمثيل والخصوصية وعدم التلوث شروط صدق القياس.",
        explanationEn:
          "Representation, privacy, non-contamination condition honest measurement.",
      },
      {
        questionAr: "الهلوسة تخفف أساسًا بـ؟",
        questionEn: "Hallucination is mainly mitigated by?",
        optionsAr: [
          "رفع الحرارة لتنويع الإجابات",
          "استرجاع مصادر واقتباس وتحقق طبقي",
          "إطالة الإجابة بلا مصادر إضافية في كل طبقة من طبقات النموذج على حد سواء",
          "حذف تعليمات الاعتراف بجهل",
        ],
        optionsEn: [
          "Raising temperature to diversify answers",
          "Source retrieval, citation, layered verification",
          "Lengthening answer without extra sources in every layer of the model alike",
          "Deleting admit-ignorance instructions",
        ],
        answer: 1,
        explanationAr: "تأسيس الإجابة على مصدر قابل للفحص يقلل الاختلاق.",
        explanationEn:
          "Grounding answer in checkable source reduces invention.",
      },
      {
        questionAr: "سؤال بلا إجابة معروفة في التقييم يقيس؟",
        questionEn: "Unanswerable question in evaluation measures?",
        optionsAr: [
          "جودة تقطيع النص العربي وحده حتى عند استخدام أطول سياق متاح للنموذج",
          "سرعة توليد النموذج فقط",
          "اعتراف النموذج بجهله بدل الاختلاق",
          "حجم ذاكرة KV أثناء الإجابة",
        ],
        optionsEn: [
          "Arabic tokenization quality alone even when using the model's longest available context",
          "Model generation speed only",
          "Model admitting ignorance instead of inventing",
          "KV memory size during answering",
        ],
        answer: 2,
        explanationAr: "الصدق عند غياب المعلومة مقياس مستقل مهم.",
        explanationEn:
          "Honesty when information absent is an important independent metric.",
      },
      {
        questionAr: "حكم آلي بنموذج آخر يحتاج؟",
        questionEn: "Automated judging by another model needs?",
        optionsAr: [
          "حذف كل تقييم بشري نهائيًا",
          "رفع حرارة الحاكم لأقصى تنوع",
          "ثقة كاملة بلا أي معايرة بشرية دون أن يتأثر ذلك بجودة البيانات المستخدمة",
          "معايرة بعينة بشرية وقياس اتفاق",
        ],
        optionsEn: [
          "Deleting all human evaluation permanently",
          "Raising judge temperature to maximum diversity",
          "Complete trust without human calibration without being affected by the quality of data used",
          "Calibration with human sample and agreement measurement",
        ],
        answer: 3,
        explanationAr: "الحاكم الآلي متحيز ويعاير ببشر قبل الاعتماد عليه.",
        explanationEn:
          "Automated judge is biased and calibrated with humans before reliance.",
      },
    ],
  },
  {
    slug: "multimodal-models-overview",
    titleAr:
      "النماذج متعددة الوسائط (Multimodal Models): نص وصورة وصوت في تسلسل واحد",
    titleEn: "Multimodal Models: Text, Image, and Audio in One Sequence",
    summaryAr:
      "المحوّل لا يقرأ نصًا فقط؛ الصورة تقطّع رقعًا (Patches) والصوت إطارات، وتحوّل كلها إلى رموز في فضاء مشترك ينتبه بعضها لبعض. نتعلم مشفّرات الرؤية والصوت والمحاذاة بين الوسائط وحدود فهم الصورة وهلوسة التفاصيل البصرية.",
    summaryEn:
      "The transformer reads not only text; images slice into patches and audio into frames, all converted to tokens in a shared space attending to each other. We learn vision and audio encoders, cross-modal alignment, and limits of image understanding and visual-detail hallucination.",
    duration: "75 دقيقة",
    source: "https://arxiv.org/abs/2010.11929",
    prerequisitesAr: [
      "التقطيع والتضمين والانتباه المتقاطع.",
      "فكرة تحويل أي إشارة إلى متجهات.",
    ],
    prerequisitesEn: [
      "Tokenization, embedding, cross-attention.",
      "Idea of converting any signal to vectors.",
    ],
    objectivesAr: [
      "شرح تقطيع الصورة رقعًا وحساب عدد رموزها.",
      "وصف تحويل الصوت إلى إطارات رمزية زمنية.",
      "شرح محاذاة الوسائط في فضاء تمثيل مشترك.",
      "مناقشة حدود بصرية وهلوسة تفاصيل وخصوصية صور.",
    ],
    objectivesEn: [
      "Explain image patching and compute its token count.",
      "Describe converting audio to temporal symbolic frames.",
      "Explain modality alignment in shared representation space.",
      "Discuss visual limits, detail hallucination, image privacy.",
    ],
    explanationAr: [
      "مشفر الرؤية المحوّلي (Vision Transformer, ViT) يعامل الصورة كنص: يقسمها رقعًا مربعة ك16×16 بكسل، ويسطح كل رقعة ويحولها خطيًا إلى متجه رمز، ويضيف بصمة موضع ثنائية، ثم كتل محوّل تنتبه الرقع بعضها لبعض. صورة 224×224 برقعة 16 تعطي 196 رمزًا كما في مثالنا، تضاف إلى رموز النص في تسلسل واحد يعالجه نموذج لغوي أو انتباه متقاطع. هكذا يجيب النموذج عن صورة: رموز بصرية في سياقه كأنها كلمات بلغة أخرى تعلم ترجمتها.",
      "الصوت يحوّل إطارات زمنية قصيرة أو رموزًا صوتية متعلمة بمشفّر صوتي، فيصبح ثانية كلام نحو خمسين رمزًا في مثالنا التبسيطي. المحاذاة (Alignment) بين الوسائط تتعلم ببيانات مقترنة: صورة ووصفها، صوت ونصه، بحيث تتقارب تمثيلات المعنى الواحد عبر الوسائط. نماذج توليد صورة من نص تعكس الاتجاه غالبًا بانتشار (Diffusion) يزيل ضجيج تدريجيًا موجهًا بنص، وهي عائلة مختلفة عن توليد الرموز لكنها تتشارك مشفرات نص ومفاهيم انتباه. حتى 2026 تتقارب الوسائط في نماذج موحدة متزايدة.",
      "حدود بصرية مهمة: دقة رقع محدودة قد تفقد نصًا صغيرًا في صورة، وعدّ أشياء مزدحمة وعلاقات مكانية دقيقة تخطئ، والنموذج قد يهلوس تفاصيل غير موجودة بثقة لغوية. خصوصية الصور حساسة: وجوه ووثائق ومواقع قد تسرب، وسياسات تعرف على أشخاص مقيدة. قيّم مهامك البصرية بعينات حقيقية: قراءة مستند عربي ممسوح، وصف رسم بياني، فحص منتج، ولا تثق بوصف عام مبهر. تعدد الوسائط يوسع واجهة النموذج للعالم ولا يلغي حدوده الاحتمالية.",
    ],
    explanationEn: [
      "The vision transformer treats an image like text: divides it into square patches like 16x16 pixels, flattens each patch and linearly converts it to a token vector, adds two-dimensional position fingerprint, then transformer blocks let patches attend to each other. A 224x224 image with patch 16 gives 196 tokens as in our example, added to text tokens in one sequence processed by a language model or cross-attention. Thus the model answers about an image: visual tokens in its context like words in another language it learned to translate.",
      "Audio converts to short temporal frames or learned audio tokens by an audio encoder, so one second of speech becomes about fifty tokens in our simplified example. Cross-modal alignment learns from paired data: image and caption, audio and transcript, so same-meaning representations converge across modalities. Text-to-image generation models mostly reverse direction with diffusion gradually removing noise guided by text, a different family from token generation but sharing text encoders and attention concepts. As of 2026 modalities increasingly converge in unified models.",
      "Important visual limits: limited patch resolution may lose small text in an image; counting crowded objects and precise spatial relations err; the model may hallucinate nonexistent details with linguistic confidence. Image privacy is sensitive: faces, documents, locations may leak, and person-recognition policies are restricted. Evaluate your visual tasks with real samples: reading a scanned Arabic document, describing a chart, inspecting a product; do not trust an impressive general description. Multimodality widens the model's world interface without abolishing its probabilistic limits.",
    ],
    sections: [
      {
        title: {
          ar: "الصورة رقعًا رمزية",
          en: "Image as symbolic patches",
        },
        paragraphs: {
          ar: [
            "الشيفرة الأولى تحسب رقع صورة 224 برقعة 16 فينتج 196 رمزًا، وكل رقعة فيها 768 قيمة لونية، وطول تسلسل مع عشرين رمز نص يصبح 216. لاحظ كلفة السياق: صورة واحدة تستهلك مئات الرموز، وصور متعددة أو دقة أعلى تستهلك آلافًا، فيتفاعل تعدد الوسائط مع نافذة السياق وذاكرة KV وكلفة الطلب. تقنيات ضغط رموز بصرية واختيار رقع مهمة تخفف ذلك بمقايضة تفاصيل. صمم منتجًا بصريًا بحساب رموز الصورة لا بعدد الصور وحده.",
            "بصمة موضع الرقع ثنائية الأبعاد تخبر النموذج أين الرقعة أفقيًا وعموديًا، فيتعلم علاقات مكانية كفوق وتحت وبجانب. لكن الانتباه وحده لا يضمن فهمًا هندسيًا دقيقًا؛ بيانات تدريب مقترنة بصورة ووصف تعلّم ارتباطات قد تكون سطحية. اختبر علاقات مكانية وعدًا وقراءة نص صغير صراحة في تقييمك، فهي نقاط ضعف معروفة لا يغطيها وصف عام جميل.",
          ],
          en: [
            "The first code computes patches of a 224 image with patch 16 giving 196 tokens, each patch 768 color values, sequence length with twenty text tokens becomes 216. Note context cost: one image consumes hundreds of tokens; multiple images or higher resolution consume thousands, so multimodality interacts with context window, KV memory, and request cost. Visual-token compression and important-patch selection mitigate at detail trade-off. Design a visual product counting image tokens, not image count alone.",
            "Patch position fingerprint is two-dimensional telling the model where a patch is horizontally and vertically, learning spatial relations like above, below, beside. But attention alone does not guarantee precise geometric understanding; image-caption paired training teaches possibly superficial correlations. Explicitly test spatial relations, counting, and small-text reading in your evaluation; known weaknesses a beautiful general description does not cover.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# متعدد الوسائط بحدس: صورة تتحول رقعًا ثم رموزًا كالكلمات\nimport numpy as np\nimg = np.random.RandomState(6).rand(224, 224, 3)  # صورة 224×224\npatch = 16\nn = (224 // patch) ** 2                            # عدد الرقع\nprint("patches:", n, "| each patch values:", patch * patch * 3)\nprint("sequence length with 20 text tokens:", n + 20)',
          explanation: {
            ar: "196 رقعة بصرية زائد 20 رمز نص يساوي تسلسل 216؛ الصورة تستهلك سياقًا كالنص.",
            en: "196 visual patches plus 20 text tokens equals 216 sequence; image consumes context like text.",
          },
          expectedOutput:
            "patches: 196 | each patch values: 768\nsequence length with 20 text tokens: 216",
        },
        callout: {
          kind: "note",
          title: {
            ar: "احسب رموز الصورة لا عددها",
            en: "Count image tokens, not images",
          },
          body: {
            ar: "كلفة وسياق الطلب البصري يحددهما عدد رقع الصور ودقتها لا مجرد وجود صورة.",
            en: "Visual request cost and context are set by image patch count and resolution, not merely an image's presence.",
          },
        },
      },
      {
        title: {
          ar: "الصوت إطارات والمحاذاة",
          en: "Audio frames and alignment",
        },
        paragraphs: {
          ar: [
            "المثال الثاني يقسم ثانية صوت بمعدل 16000 عينة على إطارات 320 فينتج خمسين رمزًا. مشفرات صوت حقيقية تتعلم رموزًا أغنى من إطارات خام، ونماذج كلام إلى نص وكلام إلى كلام تتقارب في نماذج موحدة. محاذاة الوسائط تتعلم من اقتران طبيعي في البيانات: فيديو بصوت ووصف، صورة بتعليق، مستند بصري بنصه. جودة الاقتران وتنوعه يحددان فهم النموذج عبر الوسائط، وتحيزات البيانات تظهر في وصف صور أشخاص وثقافات.",
            "توليد صورة من نص بالانتشار يبدأ ضجيجًا عشوائيًا ويزيله خطوات موجهًا بتمثيل النص، فينتج صورة محتملة لا نسخة موثقة من واقع. صور مولدة قد تحمل تشوهات نصوص وأيدٍ وتفاصيل، وتثير أسئلة أصالة وحقوق وتزييف. عامل مخرجات توليد بصري كإنشاء فني احتمالي يحتاج تحققًا ووسمًا عند النشر المسؤول، لا كدليل واقعي. تعدد الوسائط قوة واجهة ومسؤولية تحقق معًا.",
          ],
          en: [
            "The second example divides one second of audio at 16000 samples into 320-sample frames giving fifty tokens. Real audio encoders learn richer tokens than raw frames, and speech-to-text and speech-to-speech models converge in unified models. Cross-modal alignment learns from natural data pairing: video with audio and description, image with caption, visual document with its text. Pairing quality and diversity determine cross-modal understanding; data biases appear in describing people and cultures in images.",
            "Text-to-image diffusion generation starts random noise and removes it in steps guided by text representation, producing a probable image, not a documented copy of reality. Generated images may carry text, hand, and detail distortions, raising authenticity, rights, and forgery questions. Treat visual generation output as probabilistic artistic creation needing verification and labeling in responsible publishing, not factual evidence. Multimodality is interface power and verification responsibility together.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# ترميز الصوت: ثانية واحدة تصبح رموزًا\nsamples_per_sec, frame = 16000, 320   # إطار كل 20 ميلي ثانية\nprint("tokens per second:", samples_per_sec // frame)',
          explanation: {
            ar: "خمسون رمزًا صوتيًا في الثانية بالمثال التبسيطي؛ الزمن يتحول تسلسلًا كالنص.",
            en: "Fifty audio tokens per second in simplified example; time becomes a sequence like text.",
          },
          expectedOutput: "tokens per second: 50",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "هلوسة بصرية بثقة لغوية",
            en: "Visual hallucination with linguistic confidence",
          },
          body: {
            ar: "وصف صورة بليغ قد يخترع تفاصيل غير موجودة؛ تحقق بصريًا وبشريًا في مهام حساسة.",
            en: "Eloquent image description may invent nonexistent details; verify visually and humanly in sensitive tasks.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "وسائط تتحول إلى رموز",
          en: "Modalities becoming tokens",
        },
        headers: {
          ar: ["الوسيط", "وحدة التقطيع", "مشفر نموذجي", "خطر بارز"],
          en: ["Modality", "Token unit", "Typical encoder", "Prominent risk"],
        },
        rows: [
          {
            cellsAr: [
              "نص",
              "قطعة دون كلمية BPE",
              "جدول تضمين",
              "هلوسة وقائعية",
            ],
            cellsEn: [
              "Text",
              "BPE subword",
              "Embedding table",
              "Factual hallucination",
            ],
          },
          {
            cellsAr: [
              "صورة",
              "رقعة بكسلات",
              "مشفر رؤية محوّلي",
              "تفاصيل مختلقة ونص صغير ضائع",
            ],
            cellsEn: [
              "Image",
              "Pixel patch",
              "Vision transformer encoder",
              "Invented details, lost small text",
            ],
          },
          {
            cellsAr: [
              "صوت",
              "إطار زمني قصير",
              "مشفر صوتي",
              "خطأ لهجة وضجيج خلفية",
            ],
            cellsEn: [
              "Audio",
              "Short temporal frame",
              "Audio encoder",
              "Dialect error, background noise",
            ],
          },
          {
            cellsAr: [
              "فيديو",
              "رقع مكانية وزمنية",
              "مشفر فيديو",
              "كلفة سياق ضخمة وحركة مشوشة",
            ],
            cellsEn: [
              "Video",
              "Spatial-temporal patches",
              "Video encoder",
              "Huge context cost, noisy motion",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "نص صغير في صورة يضيع",
          en: "Small text in image gets lost",
        },
        body: {
          ar: "دقة رقع محدودة قد تمحو حروف مستند ممسوح؛ استخدم OCR متخصصًا أو دقة أعلى لمهام وثائق دقيقة.",
          en: "Limited patch resolution may erase scanned-document letters; use specialized OCR or higher resolution for precise document tasks.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خصوصية وجوه ووثائق",
          en: "Face and document privacy",
        },
        body: {
          ar: "صور أشخاص ووثائق حساسة لا ترسل لنموذج خارجي بلا سياسة وموافقة وحماية؛ الوسائط توسع سطح التسريب.",
          en: "Sensitive person and document images should not go to an external model without policy, consent, protection; modalities widen leakage surface.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "احسب رموز صورة أكبر",
          en: "Compute larger image tokens",
        },
        prompt: {
          ar: "صورة 448×448 برقعة 14: كم رمزًا بصريًا؟ وقارن بسياق 8192 نسبة مستهلكة.",
          en: "448x448 image patch 14: how many visual tokens? Compare percentage of 8192 context consumed.",
        },
        requirements: {
          ar: ["قسمة الأبعاد وتربيعها.", "نسبة من السياق."],
          en: ["Divide dimensions and square.", "Percentage of context."],
        },
        hint: {
          ar: "448 على 14 يساوي 32 رقعة في كل اتجاه.",
          en: "448 over 14 equals 32 patches each direction.",
        },
        solution: {
          language: "python",
          code: "tokens = (448 // 14) ** 2\nprint(tokens, round(100 * tokens / 8192, 1), '%')  # 1024 رمزًا، 12.5%",
          explanation: {
            ar: "صورة واحدة عالية الدقة قد تستهلك ثمن السياق؛ ضغط الرموز قرار منتج حقيقي.",
            en: "One high-resolution image may consume an eighth of context; token compression is a real product decision.",
          },
        },
      },
      {
        title: {
          ar: "قيّم مهمة بصرية عربية",
          en: "Evaluate an Arabic visual task",
        },
        prompt: {
          ar: "صمم تقييمًا لقراءة فاتورة عربية ممسوحة بنموذج متعدد وسائط: عينات ومقاييس أخطاء أرقام ونصوص وحد قبول.",
          en: "Design evaluation for reading a scanned Arabic invoice with a multimodal model: samples, number/text error metrics, acceptance threshold.",
        },
        requirements: {
          ar: ["عينات واقعية متنوعة جودة مسح.", "مقياس دقة حقول لا وصف عام."],
          en: [
            "Realistic samples, varied scan quality.",
            "Field accuracy metric, not general description.",
          ],
        },
        hint: {
          ar: "قارن حقولًا منظمة بقيم مرجعية.",
          en: "Compare structured fields against reference values.",
        },
        solution: {
          language: "python",
          code: "# عينات: 50 فاتورة بجودات مسح مختلفة\n# مقياس: دقة مبلغ وتاريخ ورقم فاتورة منفصلة\n# قبول: حد معلن قبل التشغيل ومراجعة أخطاء أرقام\nprint('visual evaluation design ready')",
          explanation: {
            ar: "دقة الحقول الرقمية وحدها تحسم صلاحية أتمتة فواتير، لا انطباع وصف جميل.",
            en: "Numeric field accuracy alone decides invoice automation fitness, not beautiful description impression.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الصورة رقع والصوت إطارات وكلها رموز في فضاء مشترك.",
      "المحاذاة تتعلم من بيانات مقترنة عبر الوسائط.",
      "رموز بصرية تستهلك سياقًا وكلفة كرموز النص.",
      "هلوسة تفاصيل وخصوصية صور حدود تراقب وتقاس.",
    ],
    takeawaysEn: [
      "Image patches and audio frames all become tokens in shared space.",
      "Alignment learns from paired cross-modal data.",
      "Visual tokens consume context and cost like text tokens.",
      "Detail hallucination and image privacy are monitored, measured limits.",
    ],
    glossary: [
      {
        term: "Multimodal",
        termAr: "متعدد الوسائط",
        definition: {
          ar: "نموذج يعالج نصًا وصورة وصوتًا أو وسائط متعددة معًا.",
          en: "Model processing text, image, audio, or multiple modalities together.",
        },
      },
      {
        term: "Patch",
        termAr: "الرقعة",
        definition: {
          ar: "مربع بكسلات صغير يحوّل إلى رمز بصري واحد.",
          en: "Small pixel square converted to one visual token.",
        },
      },
      {
        term: "Vision Transformer",
        termAr: "مشفر الرؤية المحوّلي",
        definition: {
          ar: "محوّل يعالج رقع صورة كتسلسل رموز بانتباه ذاتي.",
          en: "Transformer processing image patches as token sequence with self-attention.",
        },
      },
      {
        term: "Alignment",
        termAr: "المحاذاة بين الوسائط",
        definition: {
          ar: "تقارب تمثيلات المعنى الواحد عبر نص وصورة وصوت.",
          en: "Convergence of same-meaning representations across text, image, audio.",
        },
      },
      {
        term: "Diffusion",
        termAr: "الانتشار التوليدي",
        definition: {
          ar: "توليد صورة بإزالة ضجيج تدريجيًا موجهًا بتمثيل نص.",
          en: "Generating image by gradually removing noise guided by text representation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# متعدد الوسائط بحدس: صورة تتحول رقعًا ثم رموزًا كالكلمات\nimport numpy as np\nimg = np.random.RandomState(6).rand(224, 224, 3)  # صورة 224×224\npatch = 16\nn = (224 // patch) ** 2                            # عدد الرقع\nprint("patches:", n, "| each patch values:", patch * patch * 3)\nprint("sequence length with 20 text tokens:", n + 20)',
    quiz: [
      {
        questionAr: "صورة 224 ورقعة 16 تعطي رموزًا؟",
        questionEn: "224 image patch 16 gives tokens?",
        optionsAr: [
          "196 رمزًا بتربيع 14 في 14",
          "224 رمزًا بعدد البكسلات أفقيًا",
          "16 رمزًا بحجم الرقعة وحده",
          "14 رمزًا فقط بعدد الرقع أفقيًا",
        ],
        optionsEn: [
          "196 tokens, squaring 14 by 14",
          "224 tokens, horizontal pixel count",
          "16 tokens, patch size alone",
          "Only 14 tokens, horizontal patch count",
        ],
        answer: 0,
        explanationAr: "14 رقعة في كل اتجاه حاصلها 196.",
        explanationEn: "14 patches each direction product 196.",
      },
      {
        questionAr: "المحاذاة بين الوسائط تتعلم من؟",
        questionEn: "Cross-modal alignment learns from?",
        optionsAr: [
          "تكميم أوزان النموذج إلى 4-بت",
          "بيانات مقترنة كصورة ووصفها",
          "حذف كل وسيط إلا النص نهائيًا",
          "زيادة حرارة التوليد وحدها",
        ],
        optionsEn: [
          "Quantizing model weights to 4-bit",
          "Paired data like image and caption",
          "Deleting every modality except text permanently",
          "Raising generation temperature alone",
        ],
        answer: 1,
        explanationAr: "الاقتران يربط معنى واحدًا عبر وسائط.",
        explanationEn: "Pairing links one meaning across modalities.",
      },
      {
        questionAr: "ضعف بصري معروف؟",
        questionEn: "Known visual weakness?",
        optionsAr: [
          "إنتاج أي وصف لغوي للصورة",
          "الانتباه بين رقع الصورة بعضها حتى لو تغيرت المعمارية أو طريقة الضبط المتبعة",
          "قراءة نص صغير وعد أشياء مزدحمة",
          "معالجة أي صورة ملونة أصلًا",
        ],
        optionsEn: [
          "Producing any linguistic image description",
          "Attention among image patches themselves even if architecture or tuning method changes",
          "Reading small text and counting crowded objects",
          "Processing any color image at all",
        ],
        answer: 2,
        explanationAr: "الدقة والعد والعلاقات الدقيقة نقاط ضعف تقاس صراحة.",
        explanationEn:
          "Resolution, counting, precise relations are weaknesses measured explicitly.",
      },
      {
        questionAr: "توليد صورة بالانتشار يعني؟",
        questionEn: "Diffusion image generation means?",
        optionsAr: [
          "تقطيع نص BPE ثم طباعته صورة",
          "حفظ مفاتيح وقيم صورة في ذاكرة KV",
          "نسخ صورة موثقة من قاعدة بيانات",
          "إزالة ضجيج تدريجيًا موجهًا بنص",
        ],
        optionsEn: [
          "BPE-tokenizing text then printing it as image",
          "Storing image keys/values in KV cache",
          "Copying documented image from database",
          "Gradually removing noise guided by text",
        ],
        answer: 3,
        explanationAr: "صورة محتملة مولدة لا دليل واقعي موثق.",
        explanationEn:
          "Probable generated image, not documented factual evidence.",
      },
    ],
  },
  {
    slug: "capstone-mini-gpt-project",
    titleAr: "مشروع التخرج: نموذج حروف مبسط وتقرير تحليل (Capstone Mini-GPT)",
    titleEn: "Capstone: Mini Character Model and Analysis Report",
    summaryAr:
      "تتويج الكورس: تبني نموذج لغة حروف مبسطًا أو كتلة محوّل من الصفر، تدرّبه أو تحاكي تدريبه على نص عربي، تولّد وتقيس حيرة وتكتب تقرير تحليل نقديًا بمعايير 100 نقطة. المشروع يربط التقطيع والانتباه والتدريب والتقييم في عمل واحد قابل للعرض.",
    summaryEn:
      "Course culmination: build a miniature character language model or transformer block from scratch, train or simulate training on Arabic text, generate, measure perplexity, and write a critical analysis report with a 100-point rubric. The project links tokenization, attention, training, and evaluation in one presentable work.",
    duration: "180 دقيقة",
    source: "https://arxiv.org/abs/1706.03762",
    prerequisitesAr: [
      "دروس الكورس كلها، خاصة كتلة المحوّل والتقييم.",
      "Python وNumPy وتوثيق تجارب ببذور ثابتة.",
    ],
    prerequisitesEn: [
      "All course lessons, especially transformer block and evaluation.",
      "Python, NumPy, documenting experiments with fixed seeds.",
    ],
    objectivesAr: [
      "بناء نموذج حروف أو كتلة محوّل عاملة من الصفر.",
      "توليد نص وقياس حيرة على نص محجوز.",
      "تحليل أخطاء وهلوسة وحدود بصدق منهجي.",
      "تقديم تقرير قابل لإعادة الإنتاج بمعايير معلنة.",
    ],
    objectivesEn: [
      "Build a working character model or transformer block from scratch.",
      "Generate text and measure perplexity on held-out text.",
      "Analyze errors, hallucination, limits with methodological honesty.",
      "Present reproducible report with declared rubric.",
    ],
    explanationAr: [
      "مشروع التخرج له مساران متكافئان: نموذج حروف عدّي أو عصبي صغير يتعلم من نص عربي ويولّد، أو كتلة محوّل كاملة من مشروع الوحدة الثانية موسعة برأس إخراج وتدريب مبسط إن توفر عتاد ومكتبات. مثالنا الأساسي نموذج حروف يتعلم انتقالات حرف لحرف من عبارة مكررة ويولّد ثلاثين حرفًا؛ مخرجاته شبه كلمات عربية الإيقاع بلا معنى متماسك، وهذا درس بذاته: إحصاءات محلية تصنع سطح لغة ولا تصنع فهمًا. قارن ذلك بما يضيفه سياق أطول وانتباه وبيانات أوسع في تقريرك.",
      "التقييم جزء من البناء: احجز نص اختبار لم يره النموذج، واحسب حيرة كما في مثالنا الثاني حيث بلغت 1.84 على عبارة قصيرة مألوفة، وولّد عينات بإعدادات موثقة وبذور ثابتة، وصنّف أخطاء: حروف مستحيلة، كلمات مختلقة، تكرار، انحراف موضوع. جرّب تغييرًا واحدًا في كل مرة: سياق أطول، بيانات أكثر، حرارة مختلفة، وقس أثره. تقرير بلا قياس قبل وبعد انطباع، وقياس بلا تحليل أرقام صماء؛ المشروع يطلب الاثنين معًا وربطهما بمفاهيم الكورس صراحة.",
      "معايير 100 نقطة: بناء عامل موثق 25، بيانات وتقطيع مبرران 15، توليد وقياس حيرة على محجوز 20، تحليل أخطاء وحدود وهلوسة 20، إعادة إنتاج ببذور وإعدادات 10، عرض وتقرير واضح 10. أخلاقيات المشروع: نصوص بترخيص مناسب أو ملكك، لا بيانات شخصية، وسم مخرجات مولدة، وصدق في الحدود. من يكمل هذا المشروع يمتلك خريطة النماذج اللغوية كاملة من رمز إلى مساعد مقيّم، ويستطيع التعمق في أي طبقة بثقة منهجية.",
    ],
    explanationEn: [
      "The capstone has two equivalent paths: a counting or small neural character model learning from Arabic text and generating, or a complete transformer block from unit two's project extended with output head and miniature training if hardware and libraries allow. Our base example is a character model learning letter-to-letter transitions from a repeated phrase, generating thirty characters; output is Arabic-rhythm pseudo-words without coherent meaning, itself a lesson: local statistics make language surface, not understanding. Compare in your report what longer context, attention, and broader data add.",
      "Evaluation is part of building: hold out test text the model never saw, compute perplexity as in our second example reaching 1.84 on a short familiar phrase, generate samples with documented settings and fixed seeds, and classify errors: impossible letters, invented words, repetition, topic drift. Try one change at a time: longer context, more data, different temperature, and measure effect. A report without before/after measurement is impression; measurement without analysis is mute numbers; the project demands both, explicitly linked to course concepts.",
      "100-point rubric: working documented build 25, justified data and tokenization 15, generation and held-out perplexity measurement 20, error/limit/hallucination analysis 20, reproducibility with seeds and settings 10, clear presentation and report 10. Project ethics: appropriately licensed or your own texts, no personal data, label generated output, honesty about limits. Completing this project, you own the full language-model map from token to evaluated assistant and can deepen any layer with methodological confidence.",
    ],
    sections: [
      {
        title: {
          ar: "نموذج حروف يتعلم ويولّد",
          en: "A character model learns and generates",
        },
        paragraphs: {
          ar: [
            "الشيفرة الأولى تعدّ انتقالات الحروف في عبارة مكررة وتولّد باختيار موزون ببذرة ثابتة. المخرجات الحرفية تبدأ «العلم» ثم تنحرف إلى شبه كلمات متكررة الإيقاع. حللها: النموذج تعلم أن بعد «العل» يأتي «م» غالبًا وأن المسافة تعيد بدء نمط، لكنه بلا ذاكرة سياق طويل ولا معنى. هذا هو نموذج الدرس الأول على مستوى الحروف؛ كل ما أضافه الكورس بعده، تضمين وانتباه وسياق وبيانات وضبط، يعالج قصورًا تراه هنا بعينك.",
            "وسّع المشروع بسياق حرفين أو ثلاثة وقارن توليدًا وحيرة؛ ستلاحظ تحسنًا محليًا وندرة بيانات متزايدة، وهي مقايضة الدرس الأول تعود. ثم قارن مفاهيميًا بكتلة محوّل: انتباه يربط بعيدًا، تضمين يعمم متشابهات، تدريب ضخم يملأ معرفة. تقريرك يجب أن يربط كل تحسن بآليته لا أن يسرد مكونات. هذه القدرة على الربط السببي هي ثمرة الكورس الحقيقية.",
          ],
          en: [
            "The first code counts character transitions in a repeated phrase and generates by weighted choice with fixed seed. Literal output starts with the Arabic word for knowledge then drifts into rhythmically repeated pseudo-words. Analyze it: the model learned that after certain letters another usually follows and space restarts a pattern, but has no long-context memory or meaning. This is lesson one's model at character level; everything the course added after, embedding, attention, context, data, tuning, treats a deficiency you see here with your eyes.",
            "Extend the project with two or three characters of context and compare generation and perplexity; you will notice local improvement and growing data sparsity, lesson one's trade-off returning. Then compare conceptually with a transformer block: attention links distant, embedding generalizes similars, huge training fills knowledge. Your report must link each improvement to its mechanism, not list components. This causal-linking ability is the course's real fruit.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# مشروع التخرج: نموذج حروف مصغّر يتعلم ويولّد (عدّادات + توليد)\nfrom collections import Counter, defaultdict\nimport random\nrandom.seed(7)\n\ncorpus = "العلم نور العلم حياة العلم يبني الإنسان " * 20\nnxt = defaultdict(Counter)\nfor a, b in zip(corpus, corpus[1:]):\n    nxt[a][b] += 1                      # تعلّم: ما الحرف التالي غالبًا؟\n\nout, ch = "العلم ", " "\nfor _ in range(30):\n    ch = random.choices(list(nxt[ch]), weights=nxt[ch].values())[0]\n    out += ch\nprint(repr(out))',
          explanation: {
            ar: "توليد يبدأ مألوفًا ثم ينحرف لشبه كلمات؛ إحصاء محلي بلا فهم ولا سياق طويل.",
            en: "Generation starts familiar then drifts to pseudo-words; local statistics without understanding or long context.",
          },
          expectedOutput: "'العلم الم العلعلعلعلعلم الإن العلم ا'",
        },
        callout: {
          kind: "note",
          title: {
            ar: "سطح لغة لا فهم",
            en: "Language surface, not understanding",
          },
          body: {
            ar: "إيقاع حروف مقنع قد يخفي غياب معنى كامل؛ درس الهلوسة الأول يظهر في مشروعك المبسط.",
            en: "Convincing letter rhythm may hide complete absence of meaning; hallucination's first lesson appears in your miniature project.",
          },
        },
      },
      {
        title: {
          ar: "قياس حيرة على نص محجوز",
          en: "Measuring perplexity on held-out text",
        },
        paragraphs: {
          ar: [
            "المثال الثاني يحسب حيرة نموذج الحروف على عبارة اختبار قصيرة بتنعيم بسيط للانتقالات غير المرئية، فيحصل على 1.84. الرقم منخفض لأن العبارة من توزيع التدريب نفسه تقريبًا؛ اختبر نصًا عربيًا مختلف الموضوع وستصعد الحيرة كاشفة حدود التعميم. وثّق تقسيم بياناتك: تدريب وتحقق واختبار لا تتقاطع، وبذور وإعدادات توليد، ونسخ مكتبات. إعادة الإنتاج ليست بيروقراطية؛ هي ما يجعل نتيجتك علمًا قابلًا للفحص لا حكاية.",
            "تقريرك النهائي هيكل مقترح: سؤال ومسار مختار، بيانات وتقطيع، بنية وعدّ معاملات، تدريب أو محاكاة، توليدات موثقة، حيرة محجوزة وتجربة تغيير واحد، تحليل أخطاء وحدود وأخلاقيات، خلاصة تربط بمفاهيم الكورس. اعرض عينات فاشلة بجانب الناجحة بصدق؛ إخفاء الفشل يضعف التقرير علميًا وأخلاقيًا. معايير 100 نقطة في جدول الدرس دليلك الذاتي قبل التسليم.",
          ],
          en: [
            "The second example computes character-model perplexity on a short test phrase with simple smoothing for unseen transitions, obtaining 1.84. The number is low because the phrase is almost from training distribution itself; test Arabic text on a different topic and perplexity will rise, revealing generalization limits. Document your data split: training, validation, test non-overlapping; generation seeds and settings; library versions. Reproducibility is not bureaucracy; it makes your result examinable science, not a story.",
            "Suggested final report structure: question and chosen path, data and tokenization, architecture and parameter count, training or simulation, documented generations, held-out perplexity and one-change experiment, error/limit/ethics analysis, conclusion linking course concepts. Show failed samples beside successful honestly; hiding failure weakens the report scientifically and ethically. The lesson table's 100-point rubric is your self-guide before submission.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تقييم نموذج الحروف: حيرة على نص لم يره\nimport math\nfrom collections import Counter, defaultdict\ntrain = "العلم نور العلم حياة " * 10\nnxt = defaultdict(Counter)\nfor a, b in zip(train, train[1:]):\n    nxt[a][b] += 1\ntest = "العلم نور"\nlogp, n = 0.0, 0\nfor a, b in zip(test, test[1:]):\n    total = sum(nxt[a].values()) or 1\n    logp += math.log((nxt[a][b] + 0.1) / (total + 0.1 * 50)); n += 1\nprint("perplexity:", round(math.exp(-logp / n), 2))',
          explanation: {
            ar: "حيرة 1.84 على عبارة مألوفة؛ اختبر موضوعًا مختلفًا لتكشف حدود التعميم الحقيقية.",
            en: "Perplexity 1.84 on a familiar phrase; test a different topic to reveal true generalization limits.",
          },
          expectedOutput: "perplexity: 1.84",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "اعرض الفشل بجانب النجاح",
            en: "Show failure beside success",
          },
          body: {
            ar: "عينات فاشلة محللة تثبت فهمًا أعمق من عينات ناجحة منتقاة بلا نقد.",
            en: "Analyzed failed samples prove deeper understanding than cherry-picked successful ones without critique.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "معايير مشروع التخرج 100 نقطة",
          en: "Capstone rubric 100 points",
        },
        headers: {
          ar: ["المعيار", "النقاط", "دليل القبول"],
          en: ["Criterion", "Points", "Acceptance evidence"],
        },
        rows: [
          {
            cellsAr: [
              "بناء عامل موثق",
              "25",
              "شيفرة تعمل وبنية مشروحة وعدّ معاملات",
            ],
            cellsEn: [
              "Working documented build",
              "25",
              "Running code, explained architecture, parameter count",
            ],
          },
          {
            cellsAr: [
              "بيانات وتقطيع",
              "15",
              "مصدر مرخص وتقسيم محجوز وتبرير تقطيع",
            ],
            cellsEn: [
              "Data and tokenization",
              "15",
              "Licensed source, held-out split, tokenization justification",
            ],
          },
          {
            cellsAr: [
              "توليد وقياس",
              "20",
              "عينات موثقة وحيرة محجوزة وتجربة تغيير واحد",
            ],
            cellsEn: [
              "Generation and measurement",
              "20",
              "Documented samples, held-out perplexity, one-change experiment",
            ],
          },
          {
            cellsAr: [
              "تحليل أخطاء وحدود",
              "20",
              "تصنيف أخطاء وهلوسة وأخلاقيات وحدود صادقة",
            ],
            cellsEn: [
              "Error and limit analysis",
              "20",
              "Error taxonomy, hallucination, ethics, honest limits",
            ],
          },
          {
            cellsAr: [
              "إعادة إنتاج وعرض",
              "20",
              "بذور وإعدادات وتقرير واضح قابل للفحص",
            ],
            cellsEn: [
              "Reproducibility and presentation",
              "20",
              "Seeds, settings, clear examinable report",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "اختبار على نص التدريب نفسه",
          en: "Testing on the training text itself",
        },
        body: {
          ar: "حيرة منخفضة على نص محفوظ وهم تعميم؛ احجز اختبارًا منفصلًا تمامًا ولا تلمسه أثناء التطوير.",
          en: "Low perplexity on memorized text is generalization illusion; hold out a fully separate test untouched during development.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "انتقاء عينات ناجحة فقط",
          en: "Cherry-picking successful samples only",
        },
        body: {
          ar: "توليدات منتقاة تخفي انحرافًا وتكرارًا؛ اعرض عينات ببذور معلنة كلها أو عينة عشوائية موثقة.",
          en: "Selected generations hide drift and repetition; show all declared-seed samples or a documented random sample.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "وسّع سياق الحروف",
          en: "Extend character context",
        },
        prompt: {
          ar: "حوّل نموذج الحروف لسياق حرفين وقارن توليدًا وحيرة محجوزة بنموذج حرف واحد ببذرة وإعدادات متماثلة.",
          en: "Convert character model to two-character context; compare generation and held-out perplexity with one-character model at same seed and settings.",
        },
        requirements: {
          ar: ["مقارنة كمية ونوعية معًا.", "تفسير مقايضة الندرة."],
          en: [
            "Quantitative and qualitative comparison together.",
            "Interpret sparsity trade-off.",
          ],
        },
        hint: {
          ar: "المفتاح زوج حروف والهدف الحرف التالي.",
          en: "Key is character pair, target next character.",
        },
        solution: {
          language: "python",
          code: "# عدّ انتقالات (حرفان -> حرف) بتنعيم للسياقات غير المرئية\n# قارن حيرة محجوزة وتوليدًا بنفس البذرة\nprint('two-char context comparison ready')",
          explanation: {
            ar: "سياق أطول يحسّن محليًا ويندر بياناتيًا؛ الانتباه والتضمين يعالجان هذه المقايضة في النماذج الكبيرة.",
            en: "Longer context improves locally and sparsifies data; attention and embedding treat this trade-off in large models.",
          },
        },
      },
      {
        title: {
          ar: "اكتب خلاصة نقدية",
          en: "Write a critical conclusion",
        },
        prompt: {
          ar: "اكتب فقرة تربط ثلاث نتائج من مشروعك بثلاثة مفاهيم كورس: تقطيع وانتباه أو سياق وتقييم أو هلوسة، بلا ادعاءات تتجاوز قياسك.",
          en: "Write a paragraph linking three project results to three course concepts: tokenization, attention/context, evaluation/hallucination, without claims exceeding your measurement.",
        },
        requirements: {
          ar: ["ثلاثة روابط سببية صريحة.", "حدود ادعاء معلنة."],
          en: ["Three explicit causal links.", "Declared claim limits."],
        },
        hint: {
          ar: "كل نتيجة بآليتها ودليلها الرقمي أو النوعي.",
          en: "Each result with mechanism and numeric or qualitative evidence.",
        },
        solution: {
          language: "python",
          code: "# هيكل: نتيجة -> آلية -> دليل، ثلاث مرات\n# خاتمة: ما لا يثبته مشروعي المبسط عن النماذج الكبيرة\nprint('critical conclusion structure ready')",
          explanation: {
            ar: "تواضع الادعاء بحدود القياس علامة نضج علمي لا ضعف تقرير.",
            en: "Claim modesty within measurement limits is scientific maturity, not report weakness.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع عامل وقياس محجوز وتحليل أخطاء تتويج الكورس.",
      "إحصاء محلي يصنع سطح لغة والسياق والانتباه يعمقانه.",
      "حيرة محجوزة وتجربة تغيير واحد دليل لا انطباع.",
      "تقرير صادق الحدود قابل لإعادة الإنتاج بمعايير 100 نقطة.",
    ],
    takeawaysEn: [
      "Working project, held-out measurement, error analysis culminate the course.",
      "Local statistics make language surface; context and attention deepen it.",
      "Held-out perplexity and one-change experiment are evidence, not impression.",
      "Honest-limit reproducible report by 100-point rubric.",
    ],
    glossary: [
      {
        term: "Capstone",
        termAr: "مشروع التخرج",
        definition: {
          ar: "عمل تتويجي يدمج مهارات الكورس في بناء وقياس وتقرير.",
          en: "Culminating work integrating course skills in build, measurement, report.",
        },
      },
      {
        term: "Held-Out Test",
        termAr: "اختبار محجوز",
        definition: {
          ar: "نص لا يراه النموذج في التدريب لقياس تعميم صادق.",
          en: "Text the model never sees in training for honest generalization measurement.",
        },
      },
      {
        term: "Smoothing",
        termAr: "التنعيم",
        definition: {
          ar: "إعطاء احتمال صغير لانتقالات غير مرئية تجنبًا لصفر قاتل.",
          en: "Giving small probability to unseen transitions avoiding fatal zero.",
        },
      },
      {
        term: "Rubric",
        termAr: "معايير التقييم",
        definition: {
          ar: "جدول نقاط معلن يحكم جودة عمل قبل تسليمه.",
          en: "Declared points table judging work quality before submission.",
        },
      },
      {
        term: "Reproducibility",
        termAr: "قابلية إعادة الإنتاج",
        definition: {
          ar: "توثيق بذور وإعدادات وبيانات يتيح تكرار النتيجة وفحصها.",
          en: "Documenting seeds, settings, data enabling result repetition and examination.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# مشروع التخرج: نموذج حروف مصغّر يتعلم ويولّد (عدّادات + توليد)\nfrom collections import Counter, defaultdict\nimport random\nrandom.seed(7)\n\ncorpus = "العلم نور العلم حياة العلم يبني الإنسان " * 20\nnxt = defaultdict(Counter)\nfor a, b in zip(corpus, corpus[1:]):\n    nxt[a][b] += 1                      # تعلّم: ما الحرف التالي غالبًا؟\n\nout, ch = "العلم ", " "\nfor _ in range(30):\n    ch = random.choices(list(nxt[ch]), weights=nxt[ch].values())[0]\n    out += ch\nprint(repr(out))',
    quiz: [
      {
        questionAr: "حيرة محجوزة تقيس أساسًا؟",
        questionEn: "Held-out perplexity mainly measures?",
        optionsAr: [
          "تعميم التوقّع على نص لم يره النموذج",
          "سرعة توليد الرموز بالثانية",
          "حجم ذاكرة KV أثناء الاختبار",
          "حفظ نص التدريب حرفيًا",
        ],
        optionsEn: [
          "Prediction generalization to unseen text",
          "Token generation speed per second",
          "KV memory size during testing",
          "Verbatim training-text memorization",
        ],
        answer: 0,
        explanationAr: "الاحتجاز يفصل التعميم عن الحفظ.",
        explanationEn:
          "Holding out separates generalization from memorization.",
      },
      {
        questionAr: "توليد شبه كلمات مقنع الإيقاع يثبت؟",
        questionEn: "Rhythmically convincing pseudo-word generation proves?",
        optionsAr: [
          "فهمًا دلاليًا كاملًا للغة",
          "إحصاءات محلية تصنع سطحًا بلا معنى متماسك",
          "صدق كل ادعاءات النموذج اللاحقة مهما تغيرت البيانات أو حجم النموذج",
          "غياب أي هلوسة ممكنة مستقبلًا",
        ],
        optionsEn: [
          "Complete semantic language understanding",
          "Local statistics make surface without coherent meaning",
          "Truth of all later model claims however the data or model size changes",
          "Absence of any possible future hallucination",
        ],
        answer: 1,
        explanationAr: "السطح اللغوي لا يساوي الفهم أو الصدق.",
        explanationEn:
          "Language surface does not equal understanding or truth.",
      },
      {
        questionAr: "تجربة تغيير واحد في المشروع تعني؟",
        questionEn: "One-change experiment in the project means?",
        optionsAr: [
          "اختيار أفضل عينة توليد فقط",
          "تغيير كل الإعدادات دفعة واحدة حتى في أصغر النماذج وأبسط المهام",
          "عزل أثر متغير واحد بثبات الباقي",
          "حذف مجموعة الاختبار المحجوزة",
        ],
        optionsEn: [
          "Choosing only the best generation sample",
          "Changing all settings at once even in the smallest models and simplest tasks",
          "Isolating one variable's effect with rest fixed",
          "Deleting the held-out test set",
        ],
        answer: 2,
        explanationAr: "العزل السببي أساس استنتاج تجريبي صادق.",
        explanationEn:
          "Causal isolation grounds honest experimental inference.",
      },
      {
        questionAr: "أعلى وزن في معايير المشروع؟",
        questionEn: "Highest weight in project rubric?",
        optionsAr: [
          "طول تقرير بلا قياس أو تحليل دون أي حاجة إلى تدريب أو بيانات إضافية",
          "عدد عينات ناجحة منتقاة فقط",
          "عرض بصري مبهر وحده",
          "بناء عامل موثق بخمس وعشرين نقطة",
        ],
        optionsEn: [
          "Report length without measurement or analysis without any need for extra training or data",
          "Count of cherry-picked successful samples only",
          "Impressive visual presentation alone",
          "Working documented build at twenty-five points",
        ],
        answer: 3,
        explanationAr: "البناء العامل الموثق قلب المشروع ووزنه الأعلى.",
        explanationEn:
          "Working documented build is the project's heart and highest weight.",
      },
    ],
  },
];
