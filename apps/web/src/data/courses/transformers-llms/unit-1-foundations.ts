import type { CourseLesson } from "@/data/course-types";

/** Unit 1: language modeling, neural networks, tokenization, embeddings, position, loss. */
export const transformersLlmsUnit1Lessons: CourseLesson[] = [
  {
    slug: "what-is-a-language-model-next-token",
    titleAr: "ما النموذج اللغوي؟ (Language Model): توقّع الرمز التالي من الصفر",
    titleEn: "What Is a Language Model? Predicting the Next Token from Zero",
    summaryAr:
      "النموذج اللغوي الكبير (Large Language Model, LLM) في جوهره آلة واحدة بسيطة الفكرة: given نص سابق، احسب احتمال كل رمز تالٍ ممكن، ثم اختر واحدًا وكرر. في هذا الدرس من الصفر المطلق تبني نموذج عدّ صغيرًا بيدك، وتفهم لماذا تولّد هذه اللعبة البسيطة نصوصًا مدهشة حين تكبر البيانات والمعاملات، وأين حدودها الصادقة.",
    summaryEn:
      "A large language model (LLM) is at its core one simple idea: given previous text, compute a probability for every possible next token, pick one, and repeat. From absolute zero you build a tiny counting model by hand and see why this simple game produces astonishing text when data and parameters grow, and where its honest limits lie.",
    duration: "70 دقيقة",
    source: "https://arxiv.org/abs/1706.03762",
    prerequisitesAr: [
      "لا خلفية سابقة: كل مصطلح يُشرح عند أول ظهوره عربيًا وإنجليزيًا.",
      "Python أساسي: قوائم وقواميس وحلقات، أو الاستعداد لقراءتها سطرًا سطرًا معنا.",
    ],
    prerequisitesEn: [
      "No prior background: every term is explained in Arabic and English at first use.",
      "Basic Python: lists, dictionaries, loops, or willingness to read them line by line with us.",
    ],
    objectivesAr: [
      "تعريف النموذج اللغوي (Language Model) بوصفه توزيعًا احتماليًا على الرمز التالي.",
      "بناء نموذج عدّ (Counting Model) صغير وتفسير احتمالاته حرفيًا.",
      "شرح التوليد الذاتي الانحدار (Autoregressive Generation) خطوة خطوة.",
      "التمييز بين ما يفعله النموذج فعلًا وما يظنه الناس عنه من فهم وقصد.",
    ],
    objectivesEn: [
      "Define a language model as a probability distribution over the next token.",
      "Build a small counting model and interpret its probabilities literally.",
      "Explain autoregressive generation step by step.",
      "Distinguish what the model actually does from assumed understanding or intent.",
    ],
    explanationAr: [
      "تخيّل أنك تقرأ جملة ناقصة: «شربتُ في الصباح كوبًا من...» عقلك يقترح فورًا مرشحين: قهوة، شاي، ماء، ويرجّح بعضها على بعض بحسب السياق والعادات. النموذج اللغوي (Language Model) يفعل شيئًا مشابهًا حسابيًا: يأخذ الرموز السابقة (Tokens)، وهي قطع النص التي يتعامل معها، ويُخرج احتمالًا لكل رمز ممكن أن يأتي بعدها، بحيث مجموع الاحتمالات يساوي واحدًا. هذا التوزيع الاحتمالي (Probability Distribution) هو قلب كل شيء في هذا الكورس: التدريب يجعله أدق، والتوليد يختار منه، والتقييم يقيس جودته.",
      "حين يختار النموذج رمزًا واحدًا ويضيفه إلى النص ثم يعيد الحساب من جديد للرمز الذي بعده، نسمي ذلك التوليد الذاتي الانحدار (Autoregressive Generation). كلمة «ذاتي» تعني أن مخرجات النموذج تصبح مدخلاته التالية، فتتولد فقرة كاملة من تكرار خطوة واحدة صغيرة مئات المرات. لاحظ أن النموذج لا يخطط للفقرة كلها مسبقًا ولا يراجع ما كتبه؛ كل خطوة قرار محلي بناءً على ما سبق فقط. هذا يفسر سلاسة النص ويفسر أيضًا انحرافه أحيانًا: خطأ مبكر يصبح جزءًا من السياق الذي تُبنى عليه الخطوات التالية.",
      "من أين تأتي الاحتمالات الجيدة؟ من التدريب على نصوص هائلة: يُعرض على النموذج نص حقيقي، ويُطلب منه توقّع كل رمز تالٍ، ثم تُعدَّل معاملاته (Parameters)، وهي أرقام داخلية قابلة للتعلم، لتقليل خطئه. مع مليارات المعاملات وتريليونات الرموز، يضطر النموذج لالتقاط النحو والحقائق وأنماط الاستدلال ضمنيًا لأنه لا سبيل لتوقّع النص جيدًا دونها. لكن تذكّر الحد الصادق: النموذج يقدّر ما يبدو محتملًا لغويًا، لا ما هو صحيح بالضرورة، وهذا أصل ظاهرة الهلوسة (Hallucination) التي ندرسها لاحقًا في الكورس. أمثلة النماذج المذكورة في هذا الكورس مؤرخة بسنة 2026 وقد تتغير بسرعة؛ المبادئ أبقى من الأسماء.",
    ],
    explanationEn: [
      "Imagine reading an unfinished sentence: 'In the morning I drank a cup of...' Your mind instantly proposes candidates: coffee, tea, water, and ranks them by context and habit. A language model does something similar computationally: it takes the previous tokens, the pieces of text it works with, and outputs a probability for every token that could come next, summing to one. This probability distribution is the heart of everything in this course: training makes it sharper, generation samples from it, and evaluation measures its quality.",
      "When the model picks one token, appends it to the text, and recomputes for the following token, that is autoregressive generation. 'Auto' means the model's own output becomes its next input, so a whole paragraph emerges from repeating one small step hundreds of times. Notice the model does not plan the paragraph in advance or revise what it wrote; each step is a local decision based only on what came before. This explains both fluent text and occasional drift: an early mistake becomes part of the context later steps build on.",
      "Where do good probabilities come from? Training on enormous text: the model is shown real text, asked to predict each next token, and its parameters, learnable internal numbers, are adjusted to reduce its error. With billions of parameters and trillions of tokens, the model is forced to absorb grammar, facts, and reasoning patterns implicitly, because there is no way to predict text well without them. But remember the honest limit: the model estimates what is linguistically probable, not necessarily what is true, which is the root of hallucination, studied later in this course. Model examples in this course are dated 2026 and may change quickly; principles outlast names.",
    ],
    sections: [
      {
        title: {
          ar: "نموذج عدّ تبنيه بيدك",
          en: "A counting model you build by hand",
        },
        paragraphs: {
          ar: [
            "أبسط نموذج لغوي لا يحتاج شبكة عصبية أصلًا: عدّ في نص صغير ما الكلمات التي تلت كل كلمة، وحوّل العدّ إلى احتمالات. في المثال التالي النص تسع كلمات فقط، ومع ذلك يتعلم النموذج أن بعد «القط» تأتي «يجلس» باحتمال 0.67 و«ينام» باحتمال 0.33، لأن «يجلس» ظهرت مرتين من ثلاث مرات. اقرأ الشيفرة سطرًا سطرًا: القاموس nxt يجمع لكل كلمة عدّادًا، والحلقة تمر على الأزواج المتجاورة، والقسمة على المجموع تحوّل العدّ إلى احتمال. هذا هو جوهر الفكرة قبل أي رياضيات ثقيلة.",
            "لاحظ حدود هذا النموذج الصغير فورًا: إنه ينظر إلى كلمة واحدة سابقة فقط، فلا يفرّق بين سياقين مختلفين ينتهيان بالكلمة نفسها، ولا يعرف كلمة لم يرها قط. النماذج الحقيقية تعالج هاتين المشكلتين بالشبكات العصبية التي تعمّم من أمثلة مشابهة وبسياق يمتد آلاف الرموز. لكن آلية التوقّع والاختيار والتكرار لا تتغير؛ ما يتغير هو جودة الاحتمالات وحجم ما يتذكره النموذج من السياق. احتفظ بهذا المثال في ذهنك مرجعًا كلما تعقدت الدروس اللاحقة.",
          ],
          en: [
            "The simplest language model needs no neural network at all: count in a small text which words followed each word, and turn counts into probabilities. In the example below the text is only nine words, yet the model learns that after 'the cat' (in Arabic) comes 'sits' with probability 0.67 and 'sleeps' with 0.33, because 'sits' appeared twice out of three times. Read the code line by line: the dictionary nxt holds a counter per word, the loop walks adjacent pairs, and dividing by the total converts counts to probabilities. This is the core idea before any heavy mathematics.",
            "Notice this tiny model's limits immediately: it looks at only one previous word, so it cannot distinguish two contexts ending in the same word, and it knows nothing about a word it never saw. Real models fix both problems with neural networks that generalize from similar examples and with context spanning thousands of tokens. But the predict-choose-repeat mechanism does not change; what changes is probability quality and how much context the model remembers. Keep this example in mind as a reference whenever later lessons get complex.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# نموذج لغة مصغّر: ما الكلمة التالية بعد «القط»؟\nfrom collections import Counter, defaultdict\n\ntext = "القط يجلس على السجادة القط ينام على السرير القط يجلس على الكرسي"\nwords = text.split()\nnxt = defaultdict(Counter)          # لكل كلمة: عدّاد للكلمات التي تلتها\nfor a, b in zip(words, words[1:]):  # أزواج متجاورة (الحالية، التالية)\n    nxt[a][b] += 1\n\nfor w in ["القط", "على"]:\n    total = sum(nxt[w].values())\n    print(w, "->", {k: round(v / total, 2) for k, v in nxt[w].items()})',
          explanation: {
            ar: "المخرجات حرفية من التشغيل: بعد «القط» احتمال «يجلس» 0.67، وبعد «على» ثلاث كلمات متساوية الاحتمال 0.33 لكل منها لأن كلًا ظهرت مرة واحدة.",
            en: "Literal output: after 'the cat', 'sits' has probability 0.67; after 'on', three words share 0.33 each because each appeared once.",
          },
          expectedOutput:
            "القط -> {'يجلس': 0.67, 'ينام': 0.33}\nعلى -> {'السجادة': 0.33, 'السرير': 0.33, 'الكرسي': 0.33}",
        },
        callout: {
          kind: "note",
          title: {
            ar: "الاحتمال ليس يقينًا",
            en: "Probability is not certainty",
          },
          body: {
            ar: "حتى لو أعطى النموذج كلمة احتمال 0.99 فهذا تقدير إحصائي من بيانات التدريب، لا معرفة مؤكدة بالحقيقة. الفرق بين الاحتمالية العالية والصحة هو أهم حدس تحمله طوال الكورس.",
            en: "Even if the model gives a word 0.99 probability, that is a statistical estimate from training data, not certain knowledge of truth. The gap between high probability and correctness is the most important intuition to carry through this course.",
          },
        },
      },
      {
        title: {
          ar: "التوليد: اختر ثم أعد الإدخال",
          en: "Generation: pick, then feed back",
        },
        paragraphs: {
          ar: [
            "بعد أن نحصل على الاحتمالات نحتاج قاعدة اختيار. أبسطها الاختيار الجشع (Greedy Decoding): خذ الرمز الأعلى احتمالًا دائمًا. في المثال الثاني يختار النموذج «يجلس» لأن احتمالها 0.67 أكبر من 0.33، فتصبح الجملة «القط يجلس»، ثم لو تابعنا لحسبنا احتمالات الكلمة التالية بناءً على الجملة الجديدة كاملة. الجشع حتمي وقابل لإعادة الإنتاج، لكنه قد يقع في تكرار ممل لأن الأعلى احتمالًا محليًا ليس دائمًا الأفضل للجملة كلها، ولهذا ندرس أخذ العينات (Sampling) بدرجة الحرارة في وحدة الاستدلال.",
            "الصورة الكاملة إذن ثلاث حلقات متداخلة: التدريب يضبط المعاملات لتقليل خطأ التوقّع على نصوص حقيقية، والاستدلال (Inference) يشغّل النموذج المدرب ليحسب الاحتمالات لسياق جديد، والتوليد يكرر الاختيار وإعادة الإدخال حتى رمز التوقف أو حد الطول. كل دروس الكورس تفصيل لواحدة من هذه الحلقات: التقطيع والتضمين والانتباه يبنون حساب الاحتمالات، والتدريب المسبق والضبط يبنون المعاملات، وذاكرة KV وأخذ العينات يجعلان التوليد سريعًا ومتحكمًا فيه.",
          ],
          en: [
            "Once we have probabilities we need a selection rule. The simplest is greedy decoding: always take the highest-probability token. In the second example the model picks 'sits' because 0.67 beats 0.33, making 'the cat sits', and continuing would recompute next-word probabilities from the whole new sentence. Greedy is deterministic and reproducible, but it can fall into dull repetition because the locally most probable token is not always best for the whole sentence, which is why we study sampling with temperature in the inference unit.",
            "The full picture is three nested loops: training adjusts parameters to reduce prediction error on real text, inference runs the trained model to compute probabilities for a new context, and generation repeats pick-and-feed-back until a stop token or length limit. Every lesson in this course details one of these loops: tokenization, embeddings, and attention build the probability computation; pretraining and fine-tuning build the parameters; KV cache and sampling make generation fast and controllable.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# التوليد خطوة خطوة: اختر الأعلى احتمالًا ثم أعد الإدخال\nprobs = {"يجلس": 0.67, "ينام": 0.33}\nsentence = ["القط"]\nfor _ in range(1):\n    sentence.append(max(probs, key=probs.get))  # اختيار جشع Greedy\nprint(" ".join(sentence))',
          explanation: {
            ar: "المخرجات: «القط يجلس» لأن الاختيار الجشع يأخذ الأعلى احتمالًا دائمًا.",
            en: "Output: 'the cat sits' because greedy choice always takes the highest probability.",
          },
          expectedOutput: "القط يجلس",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "جرّب بنفسك",
            en: "Try it yourself",
          },
          body: {
            ar: "غيّر النص في المثال الأول بإضافة «القط ينام» مرتين وشغّل من جديد: سينقلب الاحتمال لصالح «ينام». هذه الحساسية للبيانات هي بالضبط ما يجعل جودة بيانات التدريب قرارًا مصيريًا في النماذج الكبيرة.",
            en: "Change the text in the first example by adding 'the cat sleeps' twice and rerun: the probability flips toward 'sleeps'. This sensitivity to data is exactly why training-data quality is a fateful decision in large models.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "أنواع النماذج اللغوية عبر الزمن",
          en: "Language model families over time",
        },
        headers: {
          ar: ["النوع", "كيف يتوقّع؟", "حدّه الرئيسي"],
          en: ["Family", "How it predicts", "Main limit"],
        },
        rows: [
          {
            cellsAr: [
              "عدّي (N-gram)",
              "عدّ تتابعات قصيرة في نص",
              "لا يعمّم ولا يتذكر بعيدًا",
            ],
            cellsEn: [
              "Counting (N-gram)",
              "Counts short sequences in text",
              "No generalization, short memory",
            ],
          },
          {
            cellsAr: [
              "شبكي مبكر (RNN)",
              "حالة مخفية تتحدث كل خطوة",
              "ينسى السياق الطويل ويبطأ تسلسليًا",
            ],
            cellsEn: [
              "Early neural (RNN)",
              "Hidden state updated each step",
              "Forgets long context, slow sequentially",
            ],
          },
          {
            cellsAr: [
              "محوّل (Transformer)",
              "انتباه مباشر لكل الرموز السابقة",
              "كلفة تربيعية مع طول السياق",
            ],
            cellsEn: [
              "Transformer",
              "Direct attention to all previous tokens",
              "Quadratic cost in context length",
            ],
          },
          {
            cellsAr: [
              "لغوي كبير (LLM)",
              "محوّل ضخم مدرب على تريليونات الرموز",
              "يهلوس ويحتاج ضبطًا وتقييمًا",
            ],
            cellsEn: [
              "Large language model",
              "Huge transformer on trillions of tokens",
              "Hallucinates, needs tuning and evaluation",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "النموذج لا يبحث في قاعدة بيانات",
          en: "The model is not searching a database",
        },
        body: {
          ar: "النموذج لا يسترجع إجابات جاهزة من مخزن؛ يولّد رمزًا رمزًا من احتمالات تعلمها. لذلك قد يخترع مرجعًا يبدو مقنعًا تمامًا وغير موجود.",
          en: "The model does not retrieve ready answers from a store; it generates token by token from learned probabilities. That is why it can invent a perfectly convincing, nonexistent reference.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الأعلى احتمالًا ليس الأصح دائمًا",
          en: "Most probable is not always most correct",
        },
        body: {
          ar: "الطلاقة اللغوية تخفي الأخطاء: جملة سلسة قد تكون خاطئة الوقائع. عامل كل مخرجات النموذج كمسودة تحتاج تحققًا في المهام الحساسة.",
          en: "Fluency hides errors: a smooth sentence can be factually wrong. Treat all model output as a draft needing verification in sensitive tasks.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "وسّع نموذج العدّ",
          en: "Extend the counting model",
        },
        prompt: {
          ar: "عدّل مثال الدرس ليحسب احتمالات الكلمة التالية بعد كلمتين معًا (Bigram context) بدل كلمة واحدة، واطبع توزيع «القط يجلس».",
          en: "Modify the lesson example to compute next-word probabilities after two words together instead of one, and print the distribution for 'the cat sits'.",
        },
        requirements: {
          ar: [
            "استخدم مفتاحًا زوجيًا (tuple) في القاموس.",
            "اطبع الاحتمالات مقربة لخانتين.",
          ],
          en: [
            "Use a tuple key in the dictionary.",
            "Print probabilities rounded to two decimals.",
          ],
        },
        hint: {
          ar: "غيّر zip(words, words[1:]) إلى ثلاثيات متجاورة.",
          en: "Change zip(words, words[1:]) to adjacent triples.",
        },
        solution: {
          language: "python",
          code: "# سياق من كلمتين: المفتاح زوج والهدف الكلمة الثالثة\nfrom collections import Counter, defaultdict\ntext = 'القط يجلس على السجادة القط يجلس على الكرسي'\nwords = text.split()\nnxt = defaultdict(Counter)\nfor a, b, c in zip(words, words[1:], words[2:]):\n    nxt[(a, b)][c] += 1\nprint(dict(nxt[('القط', 'يجلس')]))  # {'على': 2}",
          explanation: {
            ar: "الآن السياق أغنى لكن البيانات المطلوبة لكل سياق أكبر؛ هذه مقايضة الندرة التي حلتها الشبكات العصبية بالتعميم.",
            en: "Context is richer now but each context needs more data; this sparsity trade-off is what neural networks solved by generalization.",
          },
        },
      },
      {
        title: {
          ar: "ولّد جملة كاملة",
          en: "Generate a full sentence",
        },
        prompt: {
          ar: "باستخدام نموذج العدّ في الدرس، ولّد خمس كلمات بدءًا من «القط» بالاختيار الجشع، وتوقف بأمان عند كلمة بلا تالٍ معروف.",
          en: "Using the lesson counting model, generate five words starting from 'the cat' with greedy choice, stopping safely at a word with no known successor.",
        },
        requirements: {
          ar: [
            "حلقة توليد تعيد إدخال الكلمة المختارة.",
            "معالجة حالة غياب التالي دون انهيار.",
          ],
          en: [
            "A generation loop feeding back the chosen word.",
            "Handle the missing-successor case without crashing.",
          ],
        },
        hint: {
          ar: "في كل خطوة انظر إلى آخر كلمة في الجملة.",
          en: "Each step, look at the last word of the sentence.",
        },
        solution: {
          language: "python",
          code: "# توليد جشع خمس خطوات مع توقف آمن\nsentence = ['القط']\nfor _ in range(5):\n    options = nxt.get(sentence[-1])\n    if not options:\n        break\n    sentence.append(max(options, key=options.get))\nprint(' '.join(sentence))",
          explanation: {
            ar: "التوليد حلقة بسيطة؛ ذكاء النموذج كله في جودة الاحتمالات لا في حلقة الاختيار.",
            en: "Generation is a simple loop; all the model's intelligence lives in probability quality, not the selection loop.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النموذج اللغوي توزيع احتمالي على الرمز التالي، لا قاعدة بيانات إجابات.",
      "التوليد ذاتي الانحدار: اختر رمزًا، أضفه، أعد الحساب.",
      "التدريب يقلل خطأ التوقّع على نص حقيقي فيضبط المعاملات.",
      "الاحتمالية العالية لا تعني الصحة؛ الهلوسة نتيجة طبيعية للآلية.",
    ],
    takeawaysEn: [
      "A language model is a probability distribution over the next token, not an answer database.",
      "Generation is autoregressive: pick a token, append it, recompute.",
      "Training reduces prediction error on real text, adjusting parameters.",
      "High probability does not mean correctness; hallucination follows naturally from the mechanism.",
    ],
    glossary: [
      {
        term: "Language Model",
        termAr: "النموذج اللغوي",
        definition: {
          ar: "نظام يحسب احتمال كل رمز تالٍ بناءً على الرموز السابقة.",
          en: "A system computing the probability of each next token given previous tokens.",
        },
      },
      {
        term: "Token",
        termAr: "الرمز",
        definition: {
          ar: "قطعة النص التي يتعامل معها النموذج: حرف أو جزء كلمة أو كلمة.",
          en: "The text piece the model works with: a character, word part, or word.",
        },
      },
      {
        term: "Autoregressive",
        termAr: "ذاتي الانحدار",
        definition: {
          ar: "توليد يجعل مخرجات النموذج مدخلاته التالية خطوة خطوة.",
          en: "Generation where the model's outputs become its next inputs step by step.",
        },
      },
      {
        term: "Parameter",
        termAr: "المعامل",
        definition: {
          ar: "رقم داخلي قابل للتعلم يُضبط أثناء التدريب لتقليل الخطأ.",
          en: "A learnable internal number adjusted during training to reduce error.",
        },
      },
      {
        term: "Hallucination",
        termAr: "الهلوسة",
        definition: {
          ar: "توليد محتوى مقنع لغويًا لكنه غير صحيح أو مختلق.",
          en: "Generating linguistically convincing but incorrect or invented content.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# نموذج لغة مصغّر: ما الكلمة التالية بعد «القط»؟\nfrom collections import Counter, defaultdict\n\ntext = "القط يجلس على السجادة القط ينام على السرير القط يجلس على الكرسي"\nwords = text.split()\nnxt = defaultdict(Counter)          # لكل كلمة: عدّاد للكلمات التي تلتها\nfor a, b in zip(words, words[1:]):  # أزواج متجاورة (الحالية، التالية)\n    nxt[a][b] += 1\n\nfor w in ["القط", "على"]:\n    total = sum(nxt[w].values())\n    print(w, "->", {k: round(v / total, 2) for k, v in nxt[w].items()})',
    quiz: [
      {
        questionAr: "ما الذي يُخرجه النموذج اللغوي في كل خطوة؟",
        questionEn: "What does a language model output at each step?",
        optionsAr: [
          "احتمالًا لكل رمز تالٍ ممكن",
          "إجابة نهائية كاملة دفعة واحدة",
          "رابطًا لصفحة ويب موثوقة",
          "قاعدة نحوية مكتوبة صراحة",
        ],
        optionsEn: [
          "A probability for every possible next token",
          "A complete final answer all at once",
          "A link to a trusted web page",
          "An explicitly written grammar rule",
        ],
        answer: 0,
        explanationAr:
          "المخرج توزيع احتمالي على الرموز التالية، والاختيار خطوة منفصلة.",
        explanationEn:
          "The output is a probability distribution over next tokens; choosing is a separate step.",
      },
      {
        questionAr:
          "في نموذج العدّ بالدرس، لماذا احتمال «يجلس» بعد «القط» هو 0.67؟",
        questionEn:
          "In the lesson counting model, why is 'sits' after 'the cat' 0.67?",
        optionsAr: [
          "لأن الاختيار الجشع يضيف مكافأة للكلمة الأولى أبجديًا",
          "لأنها ظهرت مرتين من ثلاث مرات تلت فيها كلمةٌ «القط»",
          "لأن النموذج فهم معنى الجلوس والنوم فهمًا دلاليًا عميقًا",
          "لأن «يجلس» أقصر حروفًا من «ينام» في اللغة العربية",
        ],
        optionsEn: [
          "Greedy choice adds a bonus to the alphabetically first word",
          "It appeared twice of the three times a word followed 'the cat'",
          "The model deeply understood the semantics of sitting and sleeping",
          "'Sits' has fewer letters than 'sleeps' in Arabic",
        ],
        answer: 1,
        explanationAr: "الاحتمال عدّ نسبي: مرتان من ثلاث.",
        explanationEn: "The probability is a relative count: two out of three.",
      },
      {
        questionAr: "ما معنى أن التوليد ذاتي الانحدار؟",
        questionEn: "What does autoregressive generation mean?",
        optionsAr: [
          "كل رمز يُولَّد مستقلًا تمامًا عن الرموز السابقة له",
          "النموذج يراجع النص كاملًا ويعيد كتابته قبل الإخراج",
          "مخرجات النموذج تصبح مدخلاته للخطوة التالية تباعًا",
          "النموذج يتدرب على مخرجاته أثناء الاستدلال مباشرة",
        ],
        optionsEn: [
          "Each token is generated fully independently of previous tokens",
          "The model revises the whole text and rewrites it before output",
          "The model's outputs become its inputs for the next step in sequence",
          "The model trains on its own outputs live during inference",
        ],
        answer: 2,
        explanationAr: "كل رمز مختار يُضاف للسياق الذي يُحسب منه الرمز التالي.",
        explanationEn:
          "Each chosen token joins the context from which the next is computed.",
      },
      {
        questionAr: "لماذا قد يهلوس النموذج رغم طلاقته؟",
        questionEn: "Why can the model hallucinate despite fluency?",
        optionsAr: [
          "لأن ذاكرة الحاسوب تنفد في منتصف الجملة عادة",
          "لأن الاختيار الجشع ممنوع في النماذج الحديثة كلها دون أي حاجة إلى تدريب أو بيانات إضافية",
          "لأنه ينسخ من الإنترنت مباشرة وقت الإجابة",
          "لأنه يقدّر الاحتمالية اللغوية لا الصحة الواقعية بالضرورة",
        ],
        optionsEn: [
          "Computer memory usually runs out mid-sentence",
          "Greedy choice is banned in all modern models without any need for extra training or data",
          "It copies directly from the internet while answering",
          "It estimates linguistic probability, not necessarily factual correctness",
        ],
        answer: 3,
        explanationAr: "الهدف التدريبي توقّع نص محتمل، لا التحقق من الحقيقة.",
        explanationEn:
          "The training objective is predicting probable text, not verifying truth.",
      },
    ],
  },
  {
    slug: "neural-networks-gentle-math",
    titleAr:
      "الشبكات العصبية برياضيات لطيفة (Neural Networks): الخلية والطبقة والتعلم",
    titleEn: "Neural Networks with Gentle Math: Neuron, Layer, and Learning",
    summaryAr:
      "قبل المحوّلات نحتاج لبنة البناء: الخلية العصبية الاصطناعية (Neuron) التي تضرب المدخلات في أوزان وتجمعها وتمررها في دالة تنشيط. نبني خلية وطبقة بأيدينا، ونفهم التدرج (Gradient) والانتشار الخلفي (Backpropagation) حدسيًا دون إثباتات، لأن كل ما في النماذج الكبيرة تكرار لهذه اللبنة مليارات المرات.",
    summaryEn:
      "Before transformers we need the building block: the artificial neuron, which multiplies inputs by weights, sums them, and passes the result through an activation function. We build a neuron and a layer by hand and grasp gradients and backpropagation intuitively, because everything in large models is this block repeated billions of times.",
    duration: "75 دقيقة",
    source: "https://www.deeplearningbook.org/",
    prerequisitesAr: [
      "الدرس السابق: النموذج اللغوي توزيع احتمالي على الرمز التالي.",
      "جمع وضرب أعداد عشرية؛ لا حاجة لحساب تفاضل رسمي.",
    ],
    prerequisitesEn: [
      "Previous lesson: a language model is a distribution over the next token.",
      "Adding and multiplying decimals; no formal calculus needed.",
    ],
    objectivesAr: [
      "حساب مخرج خلية عصبية يدويًا وبرمجيًا.",
      "شرح دور الأوزان (Weights) والانحياز (Bias) ودالة التنشيط (Activation).",
      "وصف التعلم بوصفه تعديل أوزان باتجاه تقليل الخطأ عبر التدرج.",
      "التمييز بين الطبقة الخطية واللاخطية ولماذا الثانية ضرورية.",
    ],
    objectivesEn: [
      "Compute a neuron's output by hand and in code.",
      "Explain weights, bias, and activation functions.",
      "Describe learning as adjusting weights to reduce error via gradients.",
      "Distinguish linear from nonlinear layers and why the latter is essential.",
    ],
    explanationAr: [
      "الخلية العصبية الاصطناعية (Neuron) آلة حساب صغيرة: تأخذ أرقامًا مدخلة، تضرب كلًا منها في وزن (Weight) يعبّر عن أهميته وإشارته، تجمع النواتج، تضيف انحيازًا (Bias) يزيح العتبة، ثم تمرر المجموع في دالة تنشيط (Activation Function) مثل السيجمويد (Sigmoid) الذي يضغط أي رقم بين صفر وواحد، أو ReLU الذي يبقي الموجب كما هو ويصفّر السالب. مثالنا الأول: مدخلان يصفان كلمة، ووزنان 2.0 و-1.0، فإذا حضر المدخل الأول وحده خرج 0.8176، وإذا حضر الثاني وحده خرج 0.1824. الأوزان هي «رأي» الخلية المتعلم في أهمية كل إشارة.",
      "حين نصفّ خلايا كثيرة جنبًا لجنب نحصل على طبقة (Layer)، وحين نكدّس طبقات بحيث مخرجات واحدة مدخلات التالية نحصل على شبكة عميقة (Deep Network). رياضيًا الطبقة ضرب مصفوفة أوزان في متجه مدخلات ثم تنشيط، وهذا بالضبط ما تفعله مكتبات مثل NumPy وPyTorch بسرعة على وحدات GPU. اللاخطية من دالة التنشيط ليست زينة: بدونها تنهار طبقات كثيرة رياضيًا إلى طبقة خطية واحدة مهما كثرت، فلا تستطيع الشبكة تمثيل علاقات معقدة كالنفي والاستثناء والسياق. بـReLU وحدها تستطيع شبكة واسعة بما يكفي تقريب دوال معقدة جدًا، وهذه روح نظرية التقريب الشامل (Universal Approximation).",
      "كيف تتعلم الأوزان؟ نقيس الخطأ بدالة خسارة (Loss Function) تقارن توقّع النموذج بالصواب، ثم نحسب لكل وزن تدرجًا (Gradient) يخبرنا: لو زدنا هذا الوزن قليلًا، هل تزيد الخسارة أم تنقص وبأي قدر؟ خوارزمية الانتشار الخلفي (Backpropagation) تحسب هذه التدرجات كلها بكفاءة بتطبيق قاعدة السلسلة من المخرج رجوعًا إلى المدخل، ثم يخطو المحسّن (Optimizer) بالأوزان عكس اتجاه التدرج خطوة صغيرة يحددها معدل التعلم (Learning Rate). كرر ذلك على مليارات الأمثلة فتتشكل المعرفة داخل الأرقام. لا تحفظ صيغًا الآن؛ احفظ الصورة: توقّع، قارن، انسب الخطأ، عدّل قليلًا، كرر.",
    ],
    explanationEn: [
      "An artificial neuron is a small calculator: it takes input numbers, multiplies each by a weight expressing its importance and sign, sums the products, adds a bias shifting the threshold, then passes the sum through an activation function such as sigmoid, which squeezes any number between zero and one, or ReLU, which keeps positives and zeros negatives. Our first example: two inputs describing a word, weights 2.0 and -1.0; with only the first input present the output is 0.8176, with only the second 0.1824. Weights are the neuron's learned opinion about each signal's importance.",
      "Lining up many neurons gives a layer; stacking layers so one's outputs feed the next gives a deep network. Mathematically a layer is a weight-matrix times input-vector, then activation, exactly what libraries like NumPy and PyTorch do fast on GPUs. Activation nonlinearity is not decoration: without it many layers collapse mathematically into one linear layer however many there are, so the network cannot represent complex relations like negation, exception, and context. With ReLU alone, a wide enough network can approximate very complex functions; that is the spirit of universal approximation.",
      "How do weights learn? We measure error with a loss function comparing prediction to truth, then compute for each weight a gradient saying: if this weight increased slightly, would loss rise or fall, and by how much? Backpropagation computes all these gradients efficiently by applying the chain rule from output back to input, then the optimizer steps weights against the gradient by a small amount set by the learning rate. Repeat over billions of examples and knowledge forms inside the numbers. Memorize no formulas now; keep the picture: predict, compare, attribute error, adjust slightly, repeat.",
    ],
    sections: [
      {
        title: {
          ar: "خلية واحدة سطرًا سطرًا",
          en: "One neuron line by line",
        },
        paragraphs: {
          ar: [
            "في الشيفرة الأولى الدالة neuron تجمع حاصل ضرب كل مدخل في وزنه باستخدام zip التي تقرن القائمتين عنصرًا بعنصر، ثم تضيف الانحياز -0.5، ثم تطبق السيجمويد. جرّب ذهنيًا: مدخلان [1,0] يعطيان مجموعًا 2.0-0.5=1.5، والسيجمويد عند 1.5 يساوي 0.8176 كما في المخرجات الحرفية. ومدخلان [0,1] يعطيان -1.0-0.5=-1.5 فتخرج 0.1824، وهي بالضبط واحد ناقص الأولى لتماثل السيجمويد حول الصفر. هكذا تقرأ أي شيفرة شبكات: أين الضرب في الأوزان؟ أين الجمع؟ أين اللاخطية؟",
            "انتبه أن الأوزان هنا اخترناها يدويًا للتوضيح، أما في التدريب الحقيقي فتبدأ أرقامًا عشوائية صغيرة ثم يشكلها التدرج. العشوائية الابتدائية مهمة: لو بدأت كل الخلايا متماثلة تمامًا لتعلمت الشيء نفسه وبقيت نسخًا مكررة. ولاحظ أيضًا أن مخرج الخلية رقم واحد يلخص المدخلات كلها؛ الطبقة التالية لا ترى المدخلات الأصلية بل هذا الملخص، فتتعلم الشبكة ضغط المعلومات المفيدة والتخلص من الضجيج تدريجيًا عبر الطبقات.",
          ],
          en: [
            "In the first code, neuron sums each input times its weight using zip to pair the lists element by element, adds bias -0.5, then applies sigmoid. Try mentally: inputs [1,0] give sum 2.0-0.5=1.5, and sigmoid at 1.5 is 0.8176 as in the literal output. Inputs [0,1] give -1.0-0.5=-1.5 producing 0.1824, exactly one minus the first by sigmoid symmetry around zero. This is how to read any network code: where is weight multiplication? where is summation? where is nonlinearity?",
            "Note the weights here were chosen by hand for illustration; in real training they start as small random numbers shaped by gradients. Random initialization matters: if all neurons started identical they would learn the same thing and remain duplicates. Also note one neuron's output summarizes all inputs; the next layer sees this summary, not the originals, so the network learns to compress useful information and discard noise gradually across layers.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# خلية عصبية واحدة: مجموع موزون ثم دالة تنشيط\nimport math\n\ndef neuron(x, w, b):\n    z = sum(xi * wi for xi, wi in zip(x, w)) + b   # المجموع الموزون + الانحياز\n    return 1 / (1 + math.exp(-z))                  # السيجمويد: يضغط الناتج بين 0 و1\n\n# مدخلان: هل الكلمة فعل؟ هل الجملة سؤال؟ والأوزان تقول أهمية كل مدخل\nprint(round(neuron([1, 0], [2.0, -1.0], -0.5), 4))\nprint(round(neuron([0, 1], [2.0, -1.0], -0.5), 4))\nprint(round(neuron([1, 1], [2.0, -1.0], -0.5), 4))",
          explanation: {
            ar: "المخرجات 0.8176 ثم 0.1824 ثم 0.6225 عند حضور المدخلين معًا؛ لاحظ أن حضور الإشارة السالبة خفض الثقة دون إلغائها.",
            en: "Outputs 0.8176, then 0.1824, then 0.6225 with both inputs; the negative signal lowered confidence without cancelling it.",
          },
          expectedOutput: "0.8176\n0.1824\n0.6225",
        },
        callout: {
          kind: "note",
          title: {
            ar: "الوزن السالب معلومة",
            en: "A negative weight is information",
          },
          body: {
            ar: "الوزن السالب لا يعني خطأ؛ يعني أن حضور هذه الإشارة دليل ضد المخرج. الشبكة تتعلم أدلة مع وضد في آن واحد.",
            en: "A negative weight is not an error; it means this signal's presence is evidence against the output. The network learns evidence for and against simultaneously.",
          },
        },
      },
      {
        title: {
          ar: "من خلية إلى طبقة بالمصفوفات",
          en: "From neuron to layer with matrices",
        },
        paragraphs: {
          ar: [
            "المثال الثاني يحوّل الفكرة إلى مصفوفات: متجه مدخلات من ثلاثة أعداد يضرب مصفوفة أوزان 3×2 فينتج عددين قبل التنشيط، هما مخرجا خليتين متوازيتين، ثم يصفّر ReLU السالب منهما. هذا الضرب المصفوفي (Matrix Multiplication) هو العملية التي تهيمن على كلفة تدريب النماذج الكبيرة واستدلالها، ولذلك صُممت وحدات GPU لتسريعه بآلاف الأنوية المتوازية. حين تسمع «نموذج من 7 مليارات معامل» فالمقصود غالبًا أوزان مصفوفات كهذه في طبقات كثيرة مكدسة.",
            "تمرين ذهني يثبّت الفهم: لو حذفنا ReLU وكدّسنا مئة طبقة خطية، فالناتج الكلي ضرب مصفوفات متتالية، وضرب المصفوفات الخطية يعادل مصفوفة واحدة، فلا مكسب من العمق. اللاخطية تكسر هذا الانهيار وتسمح لكل طبقة بإعادة تشكيل الفضاء: طبقة تكتشف حروفًا، وأخرى كلمات، وأخرى علاقات نحوية، وهكذا تتدرج التجريدات. المحوّل الذي نبنيه في الوحدة التالية ليس إلا ترتيبًا ذكيًا لطبقات خطية ولاخطية مع آلية انتباه تخلط معلومات الرموز ببعضها.",
          ],
          en: [
            "The second example turns the idea into matrices: a three-number input vector times a 3x2 weight matrix yields two pre-activation numbers, outputs of two parallel neurons, then ReLU zeros the negative one. This matrix multiplication dominates the cost of training and running large models, which is why GPUs were designed to accelerate it with thousands of parallel cores. When you hear 'a 7-billion-parameter model', it mostly means weights of such matrices in many stacked layers.",
            "A mental exercise fixes understanding: remove ReLU and stack a hundred linear layers, and the total is successive matrix products, which equal a single matrix, so depth gains nothing. Nonlinearity breaks this collapse and lets each layer reshape the space: one layer detects letters, another words, another grammatical relations, and abstractions climb. The transformer we build next unit is just a clever arrangement of linear and nonlinear layers with an attention mechanism mixing token information.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# من خلية إلى طبقة: مصفوفة أوزان تضرب متجه المدخلات\nimport numpy as np\nx = np.array([1.0, 0.0, 1.0])\nW = np.array([[0.5, -0.5], [1.0, 0.0], [-1.0, 2.0]])\nprint("pre-activation:", x @ W)\nprint("relu:", np.maximum(0, x @ W))',
          explanation: {
            ar: "قبل التنشيط [-0.5, 1.5] وبعد ReLU يصبح [0, 1.5]؛ الخلية الأولى صامتة لهذا المدخل والثانية نشطة.",
            en: "Pre-activation [-0.5, 1.5]; after ReLU [0, 1.5]; the first neuron is silent for this input, the second active.",
          },
          expectedOutput: "pre-activation: [-0.5  1.5]\nrelu: [0.  1.5]",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "اقرأ الأشكال أولًا",
            en: "Read shapes first",
          },
          body: {
            ar: "قبل تتبع الأرقام تتبع أشكال المصفوفات: مدخل 3 ومصفوفة 3×2 يعطيان مخرج 2. نصف أخطاء بناء الشبكات أخطاء أشكال لا أخطاء أفكار.",
            en: "Before tracing numbers trace matrix shapes: input 3 and matrix 3x2 give output 2. Half of network-building bugs are shape bugs, not idea bugs.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "مكونات الخلية والطبقة",
          en: "Neuron and layer components",
        },
        headers: {
          ar: ["المكون", "وظيفته", "ماذا لو غاب؟"],
          en: ["Component", "Role", "If missing?"],
        },
        rows: [
          {
            cellsAr: [
              "الأوزان (Weights)",
              "أهمية وإشارة كل مدخل",
              "لا تمييز بين الإشارات",
            ],
            cellsEn: [
              "Weights",
              "Importance and sign of each input",
              "No distinction between signals",
            ],
          },
          {
            cellsAr: [
              "الانحياز (Bias)",
              "إزاحة عتبة التفعيل",
              "عتبة ثابتة عند الصفر",
            ],
            cellsEn: [
              "Bias",
              "Shifts activation threshold",
              "Threshold fixed at zero",
            ],
          },
          {
            cellsAr: [
              "التنشيط (Activation)",
              "لاخطية تسمح بالتعقيد",
              "انهيار الطبقات لطبقة واحدة",
            ],
            cellsEn: [
              "Activation",
              "Nonlinearity enabling complexity",
              "Layers collapse to one",
            ],
          },
          {
            cellsAr: [
              "التدرج (Gradient)",
              "اتجاه تعديل كل وزن",
              "لا تعلم من الخطأ",
            ],
            cellsEn: [
              "Gradient",
              "Direction to adjust each weight",
              "No learning from error",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "معدل تعلم كبير يدمّر",
          en: "A large learning rate destroys",
        },
        body: {
          ar: "خطوات تعديل ضخمة تقفز فوق الحل الجيد وتزيد الخسارة بدل خفضها؛ وخطوات متناهية الصغر تجعل التدريب أبطأ من أن ينفع. ضبط معدل التعلم حرفة مركزية.",
          en: "Huge adjustment steps jump over good solutions and raise loss instead of lowering it; tiny steps make training too slow to help. Tuning the learning rate is a central craft.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الشبكة لا تفهم كالبشر بالضرورة",
          en: "The network does not necessarily understand like humans",
        },
        body: {
          ar: "أوزان مضبوطة لتقليل خطأ التوقّع قد تلتقط اختصارات إحصائية هشة تنكسر خارج توزيع التدريب؛ الأداء الجيد داخل الاختبار لا يضمن متانة خارجه.",
          en: "Weights tuned to reduce prediction error may capture fragile statistical shortcuts that break outside the training distribution; good test performance does not guarantee robustness outside it.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "احسب خلية يدويًا ثم برمجيًا",
          en: "Compute a neuron by hand then code",
        },
        prompt: {
          ar: "لخلية مدخلاتها [2,1] وأوزانها [0.5,-1.5] وانحيازها 0.25 وتنشيطها ReLU: احسب يدويًا ثم تحقق بشيفرة.",
          en: "For a neuron with inputs [2,1], weights [0.5,-1.5], bias 0.25, ReLU activation: compute by hand then verify in code.",
        },
        requirements: {
          ar: ["أظهر خطوات الجمع قبل التنشيط.", "قارن نتيجتك بمخرج الشيفرة."],
          en: [
            "Show summation steps before activation.",
            "Compare your result with code output.",
          ],
        },
        hint: {
          ar: "المجموع = 2×0.5 + 1×(-1.5) + 0.25.",
          en: "Sum = 2x0.5 + 1x(-1.5) + 0.25.",
        },
        solution: {
          language: "python",
          code: "# حساب الخلية والتحقق\nx, w, b = [2, 1], [0.5, -1.5], 0.25\nz = sum(a * c for a, c in zip(x, w)) + b\nprint(z, max(0, z))  # -0.25 ثم 0 بعد ReLU",
          explanation: {
            ar: "المجموع -0.25 فيصفّره ReLU؛ الخلية صامتة رغم مدخلات موجبة لأن الوزن السالب غلب.",
            en: "Sum is -0.25 so ReLU zeros it; the neuron is silent despite positive inputs because the negative weight dominated.",
          },
        },
      },
      {
        title: {
          ar: "طبقة صغيرة بـNumPy",
          en: "A small layer with NumPy",
        },
        prompt: {
          ar: "ابنِ طبقة مدخلها 4 ومخرجها 3 بأوزان عشوائية ببذرة ثابتة، واطبع شكل المخرج وقيمه بعد ReLU.",
          en: "Build a layer with input 4 and output 3, random weights with fixed seed, print output shape and values after ReLU.",
        },
        requirements: {
          ar: ["بذرة ثابتة لقابلية إعادة الإنتاج.", "طباعة الشكل والقيم."],
          en: ["Fixed seed for reproducibility.", "Print shape and values."],
        },
        hint: {
          ar: "المصفوفة شكلها (4,3) والمدخل (4,).",
          en: "Matrix shape (4,3), input (4,).",
        },
        solution: {
          language: "python",
          code: "import numpy as np\nnp.random.seed(0)\nx = np.array([1.0, 0.0, 1.0, 0.5])\nW = np.random.randn(4, 3) * 0.5\ny = np.maximum(0, x @ W)\nprint(y.shape, np.round(y, 3))",
          explanation: {
            ar: "ثلاث خلايا متوازية في عملية مصفوفية واحدة؛ هكذا تتوسع الشبكات دون حلقات بطيئة.",
            en: "Three parallel neurons in one matrix operation; this is how networks scale without slow loops.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الخلية: ضرب في أوزان، جمع، انحياز، تنشيط.",
      "اللاخطية شرط لاستفادة الشبكة من العمق.",
      "التعلم: خسارة ثم تدرج ثم خطوة صغيرة عكس التدرج، مكررًا.",
      "ضرب المصفوفات هو قلب الكلفة الحسابية في النماذج الكبيرة.",
    ],
    takeawaysEn: [
      "Neuron: weight, sum, bias, activation.",
      "Nonlinearity is required for depth to help.",
      "Learning: loss, gradient, small step against gradient, repeated.",
      "Matrix multiplication is the computational core of large models.",
    ],
    glossary: [
      {
        term: "Neuron",
        termAr: "الخلية العصبية",
        definition: {
          ar: "وحدة حساب تضرب المدخلات في أوزان وتجمعها وتمررها في تنشيط.",
          en: "A computing unit weighting, summing, and activating inputs.",
        },
      },
      {
        term: "Weight",
        termAr: "الوزن",
        definition: {
          ar: "معامل يحدد أهمية مدخل وإشارته في حساب الخلية.",
          en: "A parameter setting an input's importance and sign.",
        },
      },
      {
        term: "Activation Function",
        termAr: "دالة التنشيط",
        definition: {
          ar: "دالة لاخطية مثل ReLU أو السيجمويد تطبق بعد الجمع.",
          en: "A nonlinear function like ReLU or sigmoid applied after summation.",
        },
      },
      {
        term: "Gradient",
        termAr: "التدرج",
        definition: {
          ar: "معدل تغير الخسارة مع تغير معامل؛ يدل على اتجاه التعديل.",
          en: "Rate of loss change per parameter change; indicates adjustment direction.",
        },
      },
      {
        term: "Backpropagation",
        termAr: "الانتشار الخلفي",
        definition: {
          ar: "حساب تدرجات كل المعاملات بكفاءة من المخرج إلى المدخل.",
          en: "Efficiently computing all parameter gradients from output to input.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# خلية عصبية واحدة: مجموع موزون ثم دالة تنشيط\nimport math\n\ndef neuron(x, w, b):\n    z = sum(xi * wi for xi, wi in zip(x, w)) + b   # المجموع الموزون + الانحياز\n    return 1 / (1 + math.exp(-z))                  # السيجمويد: يضغط الناتج بين 0 و1\n\n# مدخلان: هل الكلمة فعل؟ هل الجملة سؤال؟ والأوزان تقول أهمية كل مدخل\nprint(round(neuron([1, 0], [2.0, -1.0], -0.5), 4))\nprint(round(neuron([0, 1], [2.0, -1.0], -0.5), 4))\nprint(round(neuron([1, 1], [2.0, -1.0], -0.5), 4))",
    quiz: [
      {
        questionAr: "ما ترتيب عمليات الخلية الصحيح؟",
        questionEn: "What is the correct order of neuron operations?",
        optionsAr: [
          "ضرب في الأوزان ثم جمع وانحياز ثم تنشيط",
          "جمع المدخلات الخام ثم قسمة على عددها فقط",
          "اختيار أكبر مدخل وتجاهل بقية المدخلات كلها",
          "تنشيط ثم ضرب في الأوزان ثم جمع",
        ],
        optionsEn: [
          "Weighting, then summation and bias, then activation",
          "Summing raw inputs then dividing by their count only",
          "Picking the largest input and ignoring all the rest",
          "Activation, then weighting, then summation",
        ],
        answer: 0,
        explanationAr: "الوزن أولًا ثم الجمع والانحياز ثم اللاخطية.",
        explanationEn: "Weight first, then sum and bias, then nonlinearity.",
      },
      {
        questionAr: "لماذا تنهار الطبقات الخطية دون تنشيط؟",
        questionEn: "Why do linear layers collapse without activation?",
        optionsAr: [
          "لأن الانحياز يلغي أثر الأوزان في كل طبقة لاحقة",
          "لأن ضرب مصفوفات خطية متتالية يعادل مصفوفة خطية واحدة",
          "لأن الأوزان تصبح صفرًا تلقائيًا بعد أول طبقة دائمًا في كل طبقة من طبقات النموذج على حد سواء",
          "لأن وحدات GPU ترفض تنفيذ طبقات خطية متتالية",
        ],
        optionsEn: [
          "Bias cancels the weights' effect in every later layer",
          "Successive linear matrix products equal one linear matrix",
          "Weights automatically become zero after the first layer always in every layer of the model alike",
          "GPUs refuse to execute successive linear layers",
        ],
        answer: 1,
        explanationAr: "تركيب دوال خطية دالة خطية؛ اللاخطية تكسر الانهيار.",
        explanationEn:
          "Composition of linear functions is linear; nonlinearity breaks the collapse.",
      },
      {
        questionAr: "ماذا يخبرنا التدرج عن وزن ما؟",
        questionEn: "What does the gradient tell us about a weight?",
        optionsAr: [
          "سرعة وحدة GPU في تنفيذ عملية الضرب المصفوفي",
          "قيمة الوزن المثالية النهائية مباشرة دون تجريب",
          "كيف تتغير الخسارة لو تغير الوزن قليلًا وباتجاه أي",
          "عدد الأمثلة التي رآها النموذج أثناء التدريب كله حتى عند استخدام أطول سياق متاح للنموذج",
        ],
        optionsEn: [
          "GPU speed at executing the matrix multiplication",
          "The final ideal weight value directly without trial",
          "How loss changes if the weight changes slightly, and which way",
          "How many examples the model saw during all training even when using the model's longest available context",
        ],
        answer: 2,
        explanationAr: "التدرج مشتقة الخسارة بالنسبة للوزن؛ نتحرك عكسه لخفضها.",
        explanationEn:
          "The gradient is loss derivative w.r.t. the weight; we move against it.",
      },
      {
        questionAr:
          "في مثال الطبقة، مخرج ما قبل التنشيط [-0.5, 1.5] بعد ReLU يصبح؟",
        questionEn:
          "In the layer example, pre-activation [-0.5, 1.5] after ReLU becomes?",
        optionsAr: [
          "[0, 0] لأن ReLU يصفّر كل القيم دون استثناء",
          "[0.5, 1.5] لأن ReLU يأخذ القيمة المطلقة",
          "[-0.5, 0] لأن ReLU يبقي السالب ويصفّر الموجب",
          "[0, 1.5] لأن ReLU يصفّر السالب ويبقي الموجب",
        ],
        optionsEn: [
          "[0, 0] because ReLU zeros every value without exception",
          "[0.5, 1.5] because ReLU takes absolute value",
          "[-0.5, 0] because ReLU keeps negatives and zeros positives",
          "[0, 1.5] because ReLU zeros negatives and keeps positives",
        ],
        answer: 3,
        explanationAr: "ReLU(x)=max(0,x).",
        explanationEn: "ReLU(x)=max(0,x).",
      },
    ],
  },
  {
    slug: "tokenization-bpe",
    titleAr:
      "التقطيع وترميز أزواج البايتات (Tokenization & BPE): كيف يقرأ النموذج النص؟",
    titleEn: "Tokenization and Byte-Pair Encoding: How the Model Reads Text",
    summaryAr:
      "النموذج لا يرى حروفًا ولا كلمات بل رموزًا (Tokens) من مفردات ثابتة. نتعلم لماذا فشلت الكلمات الكاملة والحروف المفردة، ونبني خوارزمية BPE من الصفر بدمج الزوج الأكثر تكرارًا، ونناقش خصوصية العربية: صرف غني واتجاه كتابة يجعلان عدد الرموز لكل كلمة أعلى غالبًا.",
    summaryEn:
      "The model sees neither letters nor words but tokens from a fixed vocabulary. We learn why whole words and single characters fail, build the BPE algorithm from scratch by merging the most frequent pair, and discuss Arabic specifics: rich morphology and script direction often mean more tokens per word.",
    duration: "80 دقيقة",
    source: "https://arxiv.org/abs/1508.07909",
    prerequisitesAr: [
      "فكرة الرمز من الدرس الأول.",
      "قواميس وعدّادات في Python.",
    ],
    prerequisitesEn: [
      "The token idea from lesson one.",
      "Dictionaries and counters in Python.",
    ],
    objectivesAr: [
      "شرح مقايضة حجم المفردات مقابل طول التسلسل.",
      "تنفيذ تدريب BPE مبسط وتتبع عمليات الدمج.",
      "تفسير لماذا تُقطّع الكلمات النادرة إلى أجزاء أصغر.",
      "تقدير أثر التقطيع على كلفة العربية وسياقها.",
    ],
    objectivesEn: [
      "Explain the vocabulary-size versus sequence-length trade-off.",
      "Implement miniature BPE training and trace merges.",
      "Explain why rare words split into smaller pieces.",
      "Estimate tokenization's effect on Arabic cost and context.",
    ],
    explanationAr: [
      "أول مشكلة عملية: الشبكة العصبية تتعامل مع أرقام، فكيف نحوّل النص إلى أرقام؟ الحل الساذج الأول كلمة كاملة لكل رقم ينهار أمام ملايين الصيغ والكلمات النادرة والأخطاء الإملائية، وكل كلمة جديدة تصبح «مجهولة». والحل المعاكس حرف لكل رقم يجعل التسلسلات طويلة جدًا ويجبر النموذج على تعلم تجميع الحروف كلماتٍ من الصفر. الحل الوسط الذي انتصر هو القطع دون الكلمية (Subword Units): كلمات شائعة تبقى قطعة واحدة، ونادرة تتفكك إلى أجزاء مألوفة مثل «المدرسة» إلى «ال» و«مدرس» و«ة» تقريبًا بحسب المفردات المتعلمة.",
      "خوارزمية ترميز أزواج البايتات (Byte-Pair Encoding, BPE) تبني هذه المفردات من البيانات نفسها: ابدأ بالحروف، عدّ الأزواج المتجاورة الأكثر تكرارًا في مدونة التدريب، ادمج الزوج الفائز في رمز جديد، وكرر آلاف المرات حتى تبلغ حجم المفردات المطلوب مثل 32 ألفًا أو 128 ألف رمز. في مثالنا المبسط تندمج es ثم est ثم est مع علامة نهاية الكلمة لأنها الأكثر تكرارًا في كلمات مثل newest وwidest. النتيجة مفردات تعكس إحصاءات اللغة: القطع المتكررة قصيرة التمثيل، والنادرة تتجزأ ولا تختفي أبدًا ما دامت الحروف أو البايتات في المفردات.",
      "للعربية خصوصية مهمة: الصرف الاشتقاقي الغني يولّد صيغًا كثيرة من جذر واحد، واللواصق مثل واو العطف وضمائر الملكية تلتصق بالكلمة، فإذا دُرّب المقطّع على مدونة إنجليزية الغلبة صارت الكلمة العربية الواحدة رموزًا أكثر من نظيرتها الإنجليزية، فيمتلئ السياق أسرع وترتفع الكلفة لكل معنى. لهذا تتحسن النماذج العربية حين تُبنى مفرداتها ببيانات عربية كافية أو مفردات أكبر. تذكّر أيضًا أن الرمز ليس وحدة معنى مضمونة؛ قد يقطع المقطّع كلمة في موضع لا دلالة له، والنموذج يتعلم التعامل مع ذلك إحصائيًا لا لغويًا بالضرورة.",
    ],
    explanationEn: [
      "First practical problem: neural networks handle numbers, so how does text become numbers? The naive whole-word-per-number collapses before millions of forms, rare words, and typos; every new word becomes 'unknown'. The opposite, one character per number, makes sequences very long and forces the model to learn assembling letters into words from scratch. The winning middle ground is subword units: frequent words stay one piece, rare ones decompose into familiar parts, roughly 'the-school' into 'the', 'school', and a suffix, depending on learned vocabulary.",
      "Byte-pair encoding (BPE) builds this vocabulary from the data itself: start with characters, count the most frequent adjacent pairs in the training corpus, merge the winning pair into a new token, and repeat thousands of times until reaching the target vocabulary size such as 32k or 128k tokens. In our miniature example, es merges, then est, then est with the end-of-word marker, because they recur most in words like newest and widest. The result is a vocabulary reflecting language statistics: frequent pieces get short representations, rare ones decompose and never vanish as long as characters or bytes are in vocabulary.",
      "Arabic has an important specificity: rich derivational morphology generates many forms from one root, and clitics like the conjunction waw and possessive pronouns attach to words, so if the tokenizer was trained on English-dominated corpora, one Arabic word becomes more tokens than its English counterpart, filling context faster and raising cost per meaning. Arabic models improve when vocabularies are built with enough Arabic data or larger vocabularies. Also remember a token is not a guaranteed meaning unit; the tokenizer may cut a word at a meaningless place, and the model learns to handle that statistically, not necessarily linguistically.",
    ],
    sections: [
      {
        title: {
          ar: "BPE من الصفر: ادمج الأكثر تكرارًا",
          en: "BPE from scratch: merge the most frequent",
        },
        paragraphs: {
          ar: [
            "اقرأ الشيفرة الأولى ببطء: نمثل كل كلمة قائمة حروف تنتهي بعلامة نهاية كلمة، ونكرر أربع مرات: عدّ كل زوج متجاور عبر المدونة كلها مرجحًا بتكرار الكلمات، اختر الأعلى، اطبعه، ثم أعد كتابة الكلمات مدمجًا فيها الزوج. المخرجات الحرفية تظهر الدمجات es تسع مرات ثم est ثم est مع نهاية الكلمة ثم lo سبع مرات. لاحظ أن الخوارزمية لا تعرف إنجليزية ولا معاني؛ التكرار وحده يقودها، ومع ذلك تكتشف لاحقة est لأنها تتكرر في كلمات المقارنة.",
            "عند الاستخدام لاحقًا يطبق المقطّع الدمجات المتعلمة بنفس ترتيبها على أي نص جديد، فيحصل على تقطيع حتمي. ترتيب الدمج مهم: دمج مبكر يغير ما يمكن دمجه لاحقًا. وحجم المفردات قرار هندسي: مفردات أكبر تعني تسلسلات أقصر لكن جدول تضمينات أضخم وبيانات أكثر لكل رمز نادر؛ مفردات أصغر تعني تسلسلات أطول وكلفة انتباه أعلى. النماذج الحديثة متعددة اللغات تميل لمفردات كبيرة لتقليل ظلم اللغات الأقل تمثيلًا في البيانات.",
          ],
          en: [
            "Read the first code slowly: each word is a list of characters ending with an end-of-word marker, and we repeat four times: count every adjacent pair across the corpus weighted by word frequency, pick the highest, print it, then rewrite words merging that pair. Literal output shows merges es nine times, then est, then est with end-of-word, then lo seven times. Notice the algorithm knows no English or meanings; frequency alone drives it, yet it discovers the est suffix because it recurs in comparative words.",
            "At use time the tokenizer applies learned merges in the same order to any new text, yielding deterministic segmentation. Merge order matters: an early merge changes what can merge later. Vocabulary size is an engineering decision: larger vocabulary means shorter sequences but a bigger embedding table and more data needed per rare token; smaller vocabulary means longer sequences and higher attention cost. Modern multilingual models lean to large vocabularies to reduce unfairness to less-represented languages.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تدريب BPE مصغّر: ادمج الزوج الأكثر تكرارًا خطوة بخطوة\nfrom collections import Counter\n\ncorpus = ["low"] * 5 + ["lower"] * 2 + ["newest"] * 6 + ["widest"] * 3\nwords = [list(w) + ["</w>"] for w in corpus]   # </w> علامة نهاية الكلمة\n\nfor step in range(4):\n    pairs = Counter()\n    for w in words:\n        for a, b in zip(w, w[1:]):\n            pairs[(a, b)] += 1\n    best, count = pairs.most_common(1)[0]\n    print("merge", "".join(best), "x", count)\n    new_words = []\n    for w in words:\n        out, i = [], 0\n        while i < len(w):\n            if i < len(w) - 1 and (w[i], w[i + 1]) == best:\n                out.append(w[i] + w[i + 1]); i += 2\n            else:\n                out.append(w[i]); i += 1\n        new_words.append(out)\n    words = new_words\nprint(sorted(set(tuple(w) for w in words)))',
          explanation: {
            ar: "الدمجات بالترتيب: es ثم est ثم est</w> ثم lo، وكلها مدفوعة بالتكرار وحده دون أي معرفة لغوية مسبقة.",
            en: "Merges in order: es, est, est</w>, lo, all driven by frequency alone with no prior linguistic knowledge.",
          },
          expectedOutput:
            "merge es x 9\nmerge est x 9\nmerge est</w> x 9\nmerge lo x 7\n[('lo', 'w', '</w>'), ('lo', 'w', 'e', 'r', '</w>'), ('n', 'e', 'w', 'est</w>'), ('w', 'i', 'd', 'est</w>')]",
        },
        callout: {
          kind: "note",
          title: {
            ar: "علامة نهاية الكلمة",
            en: "The end-of-word marker",
          },
          body: {
            ar: "علامة </w> تفرّق بين est في آخر الكلمة وest في وسطها، فلا تختلط اللاحقة بجزء من جذر.",
            en: "The </w> marker distinguishes est at word end from est mid-word, so a suffix is not confused with part of a root.",
          },
        },
      },
      {
        title: {
          ar: "لماذا لا حروف ولا كلمات كاملة؟",
          en: "Why not characters or whole words?",
        },
        paragraphs: {
          ar: [
            "المثال الثاني يعدّ في نص عربي قصير: ثلاث كلمات متميزة لكن تسعة حروف متميزة فقط. الحروف مفرداتها صغيرة جدًا لكن كل كلمة تصبح تسلسلًا طويلًا، والانتباه الذي ندرسه لاحقًا كلفته تربيعية في طول التسلسل، فتتضخم الكلفة. الكلمات الكاملة تسلسلها قصير لكن مفرداتها تنفجر مع الصرف العربي: مدرسة ومدارس ومدرستي ومدارسنا صيغ كثيرة تحتاج أرقامًا مستقلة وبيانات لكل صيغة. القطع دون الكلمية توازن الطرفين: تشارك الجذور واللواحق بين الصيغ فتتعلم من أمثلة أقل.",
            "أثر عملي يلمسه المستخدم: حدود السياق والأسعار تُحسب بالرموز لا بالكلمات، فالنص العربي قد يستهلك رموزًا أكثر من ترجمته الإنجليزية في مقطّعات لم تُبنَ للعربية. وعندما يخطئ النموذج في عدّ حروف كلمة أو تهجئتها فغالبًا لأن الرمز يخفي الحروف داخله؛ النموذج يرى قطعًا لا حروفًا مفردة إلا إذا فككتها له في المطالبة. فهم التقطيع يفسر كثيرًا من سلوكيات النماذج الغريبة في الحساب والتهجئة واللغات.",
          ],
          en: [
            "The second example counts in a short Arabic text: three distinct words but only nine distinct characters. Characters have tiny vocabulary but each word becomes a long sequence, and attention, studied later, costs quadratically in sequence length, so cost balloons. Whole words give short sequences but vocabulary explodes with Arabic morphology: school, schools, my-school, our-schools are many forms needing separate ids and data each. Subwords balance both: roots and suffixes are shared across forms, learning from fewer examples.",
            "A practical effect users feel: context limits and pricing count tokens, not words, so Arabic text may consume more tokens than its English translation in tokenizers not built for Arabic. When the model miscounts letters in a word or misspells, often because the token hides letters inside; the model sees pieces, not individual letters, unless you spell them out in the prompt. Understanding tokenization explains many strange model behaviors in arithmetic, spelling, and languages.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# لماذا لا حروف ولا كلمات كاملة؟ عدّ المفردات\ntext = "المدرسة المدارس مدرستي المدرسة"\nprint("words:", len(set(text.split())), "| chars:", len(set(text.replace(" ", ""))))',
          explanation: {
            ar: "ثلاث كلمات متميزة مقابل تسعة حروف متميزة في العينة؛ المفردات الصغيرة تقابلها تسلسلات أطول.",
            en: "Three distinct words versus nine distinct characters in the sample; small vocabulary trades against longer sequences.",
          },
          expectedOutput: "words: 3 | chars: 9",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "اختبر مقطّعًا حقيقيًا",
            en: "Test a real tokenizer",
          },
          body: {
            ar: "الصق جملة عربية وإنجليزية بنفس المعنى في أداة تقطيع لأي نموذج وقارن عدد الرموز؛ الفرق يشرح الكلفة والسياق عمليًا.",
            en: "Paste Arabic and English sentences of the same meaning into any model's tokenizer tool and compare token counts; the difference explains cost and context practically.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "مقارنة وحدات التقطيع",
          en: "Comparing tokenization units",
        },
        headers: {
          ar: ["الوحدة", "المفردات", "طول التسلسل", "المشكلة"],
          en: ["Unit", "Vocabulary", "Sequence length", "Problem"],
        },
        rows: [
          {
            cellsAr: ["حرف", "صغيرة جدًا", "طويل جدًا", "كلفة انتباه عالية"],
            cellsEn: ["Character", "Tiny", "Very long", "High attention cost"],
          },
          {
            cellsAr: ["كلمة كاملة", "ضخمة", "قصير", "كلمات مجهولة وصرف منفجر"],
            cellsEn: [
              "Whole word",
              "Huge",
              "Short",
              "Unknown words, morphology explosion",
            ],
          },
          {
            cellsAr: [
              "قطعة دون كلمية BPE",
              "متوسطة قابلة للضبط",
              "متوسط",
              "قطع قد لا يوافق المعنى",
            ],
            cellsEn: [
              "BPE subword",
              "Medium, tunable",
              "Medium",
              "Cuts may not match meaning",
            ],
          },
          {
            cellsAr: ["بايت", "256 فقط", "الأطول", "تسلسلات مرهقة حسابيًا"],
            cellsEn: [
              "Byte",
              "Only 256",
              "Longest",
              "Computationally heavy sequences",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الرمز ليس كلمة",
          en: "A token is not a word",
        },
        body: {
          ar: "افتراض أن كل رمز كلمة يفسد تقدير السياق والكلفة ويفسر خطأً أخطاء التهجئة والحساب. فكّر دائمًا بالرموز عند حدود النموذج.",
          en: "Assuming every token is a word corrupts context and cost estimates and misexplains spelling and arithmetic errors. Always think in tokens at model boundaries.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تقطيع مختلف يعني نموذجًا مختلفًا",
          en: "Different tokenization means a different model",
        },
        body: {
          ar: "لا يمكن تبديل مقطّع نموذج مدرب بآخر دون إعادة تدريب التضمينات؛ أرقام الرموز معانٍ متعلمة مرتبطة بمفردات بعينها.",
          en: "You cannot swap a trained model's tokenizer for another without retraining embeddings; token ids are learned meanings tied to a specific vocabulary.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تتبع دمجًا إضافيًا",
          en: "Trace one more merge",
        },
        prompt: {
          ar: "شغّل مثال BPE بخمس خطوات بدل أربع وفسّر لماذا اختير الزوج الخامس بناءً على التكرارات بعد الدمجات السابقة.",
          en: "Run the BPE example with five steps instead of four and explain why the fifth pair was chosen based on frequencies after earlier merges.",
        },
        requirements: {
          ar: ["طباعة الزوج وعدده في كل خطوة.", "تفسير مكتوب بجملتين."],
          en: [
            "Print pair and count each step.",
            "Two-sentence written explanation.",
          ],
        },
        hint: {
          ar: "غيّر range(4) إلى range(5) وراقب العدّادات.",
          en: "Change range(4) to range(5) and watch counts.",
        },
        solution: {
          language: "python",
          code: "# تعديل بسيط: خمس خطوات دمج بدل أربع\nfor step in range(5):\n    pass  # أبقِ جسم الحلقة كما في الدرس\nprint('راقب الزوج الخامس وعدده في المخرجات')",
          explanation: {
            ar: "كل دمج يغير توزيع الأزواج التالية؛ BPE عملية متسلسلة لا اختيارات مستقلة.",
            en: "Each merge changes later pair distribution; BPE is sequential, not independent choices.",
          },
        },
      },
      {
        title: {
          ar: "قدّر رموز العربية",
          en: "Estimate Arabic tokens",
        },
        prompt: {
          ar: "اكتب دالة تقريبية تقسم النص العربي على المسافات وتفترض 1.8 رمز لكل كلمة، وقارن بجملة إنجليزية بافتراض 1.3 رمز لكل كلمة، وناقش حدود التقدير.",
          en: "Write an approximate function splitting Arabic text on spaces assuming 1.8 tokens per word, compare with English at 1.3, and discuss estimate limits.",
        },
        requirements: {
          ar: [
            "دالة تأخذ نصًا ومعاملًا.",
            "تنبيه أن التقدير لا يغني عن مقطّع حقيقي.",
          ],
          en: [
            "Function taking text and factor.",
            "Note the estimate does not replace a real tokenizer.",
          ],
        },
        hint: {
          ar: "عدد الكلمات × المعامل ثم تقريب.",
          en: "Word count times factor, then round.",
        },
        solution: {
          language: "python",
          code: "def estimate(text, factor):\n    return round(len(text.split()) * factor)\nprint(estimate('العلم نور يهدي الإنسان إلى الحق', 1.8))\nprint(estimate('knowledge is light guiding humans to truth', 1.3))",
          explanation: {
            ar: "تقدير تخطيطي فقط؛ المقطّع الحقيقي وحده يعطي العدد الذي تُحسب به الكلفة.",
            en: "A planning estimate only; the real tokenizer alone gives the count billing uses.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النموذج يقرأ رموزًا دون كلمية من مفردات ثابتة.",
      "BPE يدمج الزوج الأكثر تكرارًا تكرارًا حتى حجم المفردات.",
      "النادرة تتجزأ ولا تختفي ما دامت الحروف أو البايتات موجودة.",
      "العربية قد تستهلك رموزًا أكثر في مقطّعات غير مبنية لها.",
    ],
    takeawaysEn: [
      "The model reads subword tokens from a fixed vocabulary.",
      "BPE repeatedly merges the most frequent pair up to vocabulary size.",
      "Rare words decompose, never vanish, if characters or bytes exist.",
      "Arabic may consume more tokens in tokenizers not built for it.",
    ],
    glossary: [
      {
        term: "Tokenization",
        termAr: "التقطيع",
        definition: {
          ar: "تحويل النص إلى رموز مرقمة من مفردات ثابتة يفهمها النموذج.",
          en: "Converting text into numbered tokens from a fixed vocabulary.",
        },
      },
      {
        term: "BPE",
        termAr: "ترميز أزواج البايتات",
        definition: {
          ar: "خوارزمية تبني مفردات دون كلمية بدمج الأزواج الأكثر تكرارًا.",
          en: "An algorithm building subword vocabulary by merging most frequent pairs.",
        },
      },
      {
        term: "Vocabulary",
        termAr: "المفردات",
        definition: {
          ar: "مجموعة الرموز المسموحة وأرقامها في نموذج ما.",
          en: "The set of allowed tokens and their ids in a model.",
        },
      },
      {
        term: "Subword",
        termAr: "القطعة دون الكلمية",
        definition: {
          ar: "جزء كلمة متكرر يمثل رمزًا واحدًا في المفردات.",
          en: "A recurring word part represented as one vocabulary token.",
        },
      },
      {
        term: "Corpus",
        termAr: "المدونة",
        definition: {
          ar: "مجموعة النصوص التي تُبنى منها المفردات أو يُدرَّب عليها النموذج.",
          en: "The text collection from which vocabulary is built or model trained.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# تدريب BPE مصغّر: ادمج الزوج الأكثر تكرارًا خطوة بخطوة\nfrom collections import Counter\n\ncorpus = ["low"] * 5 + ["lower"] * 2 + ["newest"] * 6 + ["widest"] * 3\nwords = [list(w) + ["</w>"] for w in corpus]   # </w> علامة نهاية الكلمة\n\nfor step in range(4):\n    pairs = Counter()\n    for w in words:\n        for a, b in zip(w, w[1:]):\n            pairs[(a, b)] += 1\n    best, count = pairs.most_common(1)[0]\n    print("merge", "".join(best), "x", count)\n    new_words = []\n    for w in words:\n        out, i = [], 0\n        while i < len(w):\n            if i < len(w) - 1 and (w[i], w[i + 1]) == best:\n                out.append(w[i] + w[i + 1]); i += 2\n            else:\n                out.append(w[i]); i += 1\n        new_words.append(out)\n    words = new_words\nprint(sorted(set(tuple(w) for w in words)))',
    quiz: [
      {
        questionAr: "ما خطوة BPE الأساسية المتكررة؟",
        questionEn: "What is BPE's core repeated step?",
        optionsAr: [
          "دمج الزوج المتجاور الأكثر تكرارًا في رمز جديد",
          "ترجمة النص إلى الإنجليزية قبل التقطيع",
          "ترتيب الكلمات أبجديًا ثم ترقيمها تباعًا",
          "حذف الكلمات النادرة من المدونة نهائيًا",
        ],
        optionsEn: [
          "Merging the most frequent adjacent pair into a new token",
          "Translating text to English before tokenizing",
          "Sorting words alphabetically then numbering them",
          "Deleting rare words from the corpus permanently",
        ],
        answer: 0,
        explanationAr: "الدمج المتكرر للأكثر تكرارًا هو قلب BPE.",
        explanationEn:
          "Repeatedly merging the most frequent pair is BPE's heart.",
      },
      {
        questionAr: "لماذا تتجزأ الكلمة النادرة بدل أن تصبح مجهولة؟",
        questionEn:
          "Why does a rare word decompose instead of becoming unknown?",
        optionsAr: [
          "لأن المقطّع يترجمها إلى كلمة شائعة قريبة المعنى",
          "لأن مفردات BPE تحتوي قطعًا أصغر وحروفًا أو بايتات تكفي لتركيبها",
          "لأن النموذج يخترع رقمًا جديدًا لها وقت الاستدلال مباشرة مهما كان عدد الرموز أو أبعاد التمثيل الداخلي",
          "لأن الكلمات النادرة تُحذف من النص قبل إدخاله للنموذج",
        ],
        optionsEn: [
          "The tokenizer translates it to a frequent near-synonym",
          "BPE vocabulary contains smaller pieces and characters or bytes to compose it",
          "The model invents a new id for it live at inference whatever the token count or internal representation dimension",
          "Rare words are deleted from text before model input",
        ],
        answer: 1,
        explanationAr: "القطع الصغيرة تضمن تمثيل أي نص مهما ندر.",
        explanationEn:
          "Small pieces guarantee representing any text however rare.",
      },
      {
        questionAr: "مفردات أكبر تعني غالبًا؟",
        questionEn: "A larger vocabulary usually means?",
        optionsAr: [
          "انتباهًا بلا كلفة حسابية مهما طال السياق",
          "تسلسلات أطول وجدول تضمينات أصغر",
          "تسلسلات أقصر وجدول تضمينات أضخم",
          "اختفاء الحاجة إلى بيانات تدريب أصلًا",
        ],
        optionsEn: [
          "Attention with no compute cost however long the context",
          "Longer sequences and a smaller embedding table",
          "Shorter sequences and a larger embedding table",
          "No need for training data at all",
        ],
        answer: 2,
        explanationAr: "مقايضة: قصر التسلسل مقابل ضخامة الجدول وندرة كل رمز.",
        explanationEn:
          "Trade-off: shorter sequences versus bigger table and rarer tokens.",
      },
      {
        questionAr: "لماذا قد تكلف العربية رموزًا أكثر؟",
        questionEn: "Why might Arabic cost more tokens?",
        optionsAr: [
          "لأن اتجاه الكتابة يضاعف عدد الرموز تلقائيًا دائمًا",
          "لأن النماذج تمنع الرموز العربية الطويلة بقاعدة ثابتة دون قيد على حجم المفردات أو طول التسلسل المدخل",
          "لأن حروفها لا يمكن تمثيلها بالبايتات أصلًا",
          "لأن صرفها غني والمقطّع قد دُرّب على بيانات غير عربية غالبًا",
        ],
        optionsEn: [
          "Writing direction automatically doubles token count always",
          "Models ban long Arabic tokens by a fixed rule with no constraint on vocabulary size or input sequence length",
          "Its letters cannot be represented in bytes at all",
          "Rich morphology and a tokenizer trained mostly on non-Arabic data",
        ],
        answer: 3,
        explanationAr:
          "الصرف واللواصق مع مفردات غير مهيأة للعربية يرفعان عدد الرموز.",
        explanationEn:
          "Morphology and clitics with non-Arabic-tuned vocabulary raise token count.",
      },
    ],
  },
  {
    slug: "embeddings-meaning-as-vectors",
    titleAr: "التضمينات (Embeddings): المعنى بوصفه متجهًا من الأرقام",
    titleEn: "Embeddings: Meaning as a Vector of Numbers",
    summaryAr:
      "رقم الرمز وحده لا يحمل معنى؛ التضمين (Embedding) يحوّله إلى متجه (Vector) من مئات أو آلاف الأرقام تتعلم الشبكة وضعه بحيث تتقارب الرموز المتشابهة الاستعمال. نبني حدس التشابه بجيب التمام (Cosine Similarity) ونرى جدول التضمين الذي يبدأ به كل محوّل.",
    summaryEn:
      "A token id alone carries no meaning; an embedding converts it into a vector of hundreds or thousands of numbers the network learns to position so similarly-used tokens lie close. We build cosine-similarity intuition and see the embedding table every transformer starts with.",
    duration: "70 دقيقة",
    source: "https://arxiv.org/abs/1301.3781",
    prerequisitesAr: [
      "التقطيع: النص يصبح أرقام رموز.",
      "فكرة المتجه: قائمة أرقام تصف نقطة في فضاء.",
    ],
    prerequisitesEn: [
      "Tokenization: text becomes token ids.",
      "Vector idea: a list of numbers describing a point in space.",
    ],
    objectivesAr: [
      "شرح لماذا لا يكفي رقم الرمز وحده مدخلًا للشبكة.",
      "حساب تشابه جيب التمام بين متجهين وتفسيره.",
      "وصف جدول التضمين وأبعاده وكلفة معاملاته.",
      "التمييز بين تضمين ثابت السياق وتمثيل سياقي ينتجه المحوّل.",
    ],
    objectivesEn: [
      "Explain why a token id alone is insufficient network input.",
      "Compute and interpret cosine similarity between vectors.",
      "Describe the embedding table, its dimensions, and parameter cost.",
      "Distinguish static embeddings from contextual representations.",
    ],
    explanationAr: [
      "لو أدخلنا رقم الرمز كما هو لظنت الشبكة أن الرمز 42 أقرب إلى 43 منه إلى 1000 لمجرد قرب الأرقام، وهذا وهم لا علاقة له بالمعنى. الحل أن يختار الرقم صفًا من جدول تضمين (Embedding Table): مصفوفة فيها لكل رمز في المفردات متجه (Vector) من أبعاد كثيرة، مثل 768 أو 4096 بعدًا في النماذج الحديثة. هذه الأرقام معاملات تتعلم أثناء التدريب؛ في البداية عشوائية، ثم تدفعها مهمة توقّع الرمز التالي إلى ترتيب يعكس الاستعمال: رموز تظهر في سياقات متشابهة تتقارب متجهاتها لأن ذلك يساعد التوقّع.",
      "كيف نقيس قرب متجهين؟ تشابه جيب التمام (Cosine Similarity) يقيس زاوية الاتجاه بينهما متجاهلًا الطول: واحد يعني نفس الاتجاه، وصفر يعني تعامدًا لا علاقة، وسالب واحد يعني اتجاهين متعاكسين. في مثالنا متجها «ملك» و«ملكة» المصنوعان يدويًا تشابههما 0.996 لقربهما الشديد، بينما «ملك» و«سيارة» 0.293 فقط. في التضمينات الحقيقية المتعلمة تظهر علاقات أدهش: اتجاهات في الفضاء قد تقابل الجنس أو الزمن أو العاصمة وبلدها تقريبًا، دون أن يبرمج أحد هذه المفاهيم صراحة؛ إنها بنية ناشئة من إحصاءات الاستعمال.",
      "انتبه لفرق جوهري يبني عليه الكورس كله: تضمين الرمز عند المدخل ثابت لا يتغير بتغير الجملة، فكلمة «عين» لها المتجه نفسه سواء كانت عين ماء أو عين إنسان. الذي يفرّق المعاني هو طبقات المحوّل اللاحقة التي تخلط متجه كل رمز بمتجهات جيرانه عبر الانتباه، فتنتج تمثيلات سياقية (Contextual Representations) مختلفة للرمز نفسه في سياقات مختلفة. التضمين إذن نقطة انطلاق ذكية، لا المعنى النهائي. وكلفته ليست هينة: مفردات 128 ألف رمز في 4096 بعدًا تعني أكثر من نصف مليار معامل في الجدول وحده.",
    ],
    explanationEn: [
      "If we fed the token id as-is, the network would think token 42 is closer to 43 than to 1000 merely by numeric proximity, an illusion unrelated to meaning. Instead the id selects a row from an embedding table: a matrix holding, for every vocabulary token, a vector of many dimensions, such as 768 or 4096 in modern models. These numbers are parameters learned in training; initially random, the next-token task pushes them into an arrangement reflecting usage: tokens appearing in similar contexts move closer because that helps prediction.",
      "How do we measure vector closeness? Cosine similarity measures the angle between directions ignoring length: one means same direction, zero means orthogonal unrelatedness, minus one means opposite directions. In our example, hand-made vectors for 'king' and 'queen' in Arabic score 0.996 for near identity, while 'king' and 'car' score only 0.293. In real learned embeddings, more surprising relations appear: directions in space may roughly correspond to gender, tense, or capital-and-country, without anyone programming these concepts explicitly; they are structure emerging from usage statistics.",
      "Note a crucial distinction the whole course builds on: a token's input embedding is fixed regardless of sentence, so the Arabic word for 'eye/spring' has the same vector whether water spring or human eye. What disambiguates is later transformer layers mixing each token's vector with neighbors via attention, producing contextual representations that differ for the same token in different contexts. The embedding is a smart starting point, not final meaning. Its cost is nontrivial: 128k vocabulary at 4096 dimensions is over half a billion parameters in the table alone.",
    ],
    sections: [
      {
        title: {
          ar: "القرب في الفضاء يعني تشابه الاستعمال",
          en: "Closeness in space means similar usage",
        },
        paragraphs: {
          ar: [
            "الشيفرة الأولى تعرّف ثلاثة متجهات ثلاثية الأبعاد مصنوعة يدويًا للتوضيح، ودالة تشابه تقسم الضرب النقطي على حاصل ضرب الطولين. النتيجتان الحرفيتان 0.996 و0.293 تلخصان الفكرة: الاتجاه المتقارب تشابه عالٍ. في النماذج الحقيقية الأبعاد آلاف ولا يستطيع إنسان تسمية كل بعد؛ المعنى موزع على المتجه كله لا مخزن في خانة واحدة، وهذا ما يسمى التمثيل الموزع (Distributed Representation). محاولة تفسير بعد مفرد غالبًا مضللة؛ العلاقات بين المتجهات هي القابلة للتفسير.",
            "لماذا يتعلم التدريب هذا الترتيب؟ لأن الرموز القابلة للتبادل في سياقات كثيرة، مثل «ملك» و«ملكة» بعد أفعال الحكم، تستفيد من تمثيل متقارب يجعل ما تعلمته الشبكة عن أحدهما ينفع الآخر. هذا التعميم هو ما يميز الشبكات عن نموذج العدّ في الدرس الأول الذي عامل كل كلمة جزيرة منفصلة. كلما زادت البيانات والأبعاد صار الفضاء أغنى، لكنه يظل انعكاسًا لبيانات التدريب بتحيزاتها أيضًا، فالقرب الإحصائي قد يرث صورًا نمطية من النصوص.",
          ],
          en: [
            "The first code defines three hand-made 3D vectors for illustration and a similarity function dividing dot product by the product of lengths. Literal results 0.996 and 0.293 summarize the idea: similar direction, high similarity. In real models dimensions are thousands and no human can name each one; meaning is distributed across the whole vector, not stored in one slot, called distributed representation. Interpreting a single dimension is usually misleading; relations between vectors are what interpret.",
            "Why does training learn this arrangement? Because tokens interchangeable in many contexts, like 'king' and 'queen' after ruling verbs, benefit from close representations so what the network learns about one helps the other. This generalization distinguishes networks from lesson one's counting model, which treated each word as an isolated island. More data and dimensions enrich the space, but it also reflects training-data biases; statistical closeness can inherit stereotypes from texts.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# التضمينات: كلمات متقاربة المعنى = متجهات متقاربة الاتجاه\nimport numpy as np\n\nemb = {\n    "ملك":  np.array([0.9, 0.8, 0.1]),\n    "ملكة": np.array([0.85, 0.75, 0.2]),\n    "سيارة": np.array([0.1, 0.2, 0.95]),\n}\ndef cosine(a, b):  # تشابه جيب التمام: 1 يعني نفس الاتجاه تمامًا\n    return float(a @ b / (np.linalg.norm(a) * np.linalg.norm(b)))\n\nprint("ملك~ملكة", round(cosine(emb["ملك"], emb["ملكة"]), 3))\nprint("ملك~سيارة", round(cosine(emb["ملك"], emb["سيارة"]), 3))',
          explanation: {
            ar: "تشابه ملك وملكة 0.996 مقابل ملك وسيارة 0.293؛ الأرقام توضيحية مصنوعة يدويًا لا من نموذج مدرب.",
            en: "King-queen similarity 0.996 versus king-car 0.293; numbers are hand-made illustration, not from a trained model.",
          },
          expectedOutput: "ملك~ملكة 0.996\nملك~سيارة 0.293",
        },
        callout: {
          kind: "note",
          title: {
            ar: "التشابه استعمالي لا تعريفي",
            en: "Similarity is usage, not definition",
          },
          body: {
            ar: "قرب متجهين يعني تشابه سياقات ظهورهما، لا تطابق معناهما في المعجم؛ المتضادات قد تتقارب لأنها تظهر في السياقات نفسها.",
            en: "Close vectors mean similar appearance contexts, not identical dictionary meaning; antonyms may be close because they appear in the same contexts.",
          },
        },
      },
      {
        title: {
          ar: "جدول التضمين: بحث بسيط مكلف المعاملات",
          en: "The embedding table: simple lookup, costly parameters",
        },
        paragraphs: {
          ar: [
            "المثال الثاني يبني جدولًا من ألف رمز في ثمانية أبعاد ويسترجع صف الرمز 42. العملية بحث (Lookup) لا حساب معقد: الرقم يختار الصف. بساطتها تخفي كلفتها؛ في نموذج كبير الجدول وحده قد يكون أكبر مكون منفرد، ولذلك تربط بعض النماذج جدول المدخل بمصفوفة الإخراج التي تحسب احتمالات الرمز التالي، وهو ربط الأوزان (Weight Tying) الذي يوفر معاملات ويحسن أحيانًا الأداء. وحين تسمع حجم نموذج بعدد معاملاته فاسأل دائمًا: هل يشمل جدول التضمين؟",
            "بعد استرجاع متجهات الرموز يضيف المحوّل معلومات الموضع ثم يمرر التسلسل في طبقات الانتباه. إذن مدخل الطبقة الأولى لكل رمز هو تضمينه زائد بصمة موضعه، ومن هناك تبدأ رحلة التمثيل السياقي. احتفظ بالصورة: أرقام رموز، ثم متجهات ثابتة من جدول، ثم خلط سياقي متكرر، ثم احتمالات رمز تالٍ من المتجه الأخير. كل دروس الوحدة التالية تفصيل لخطوة الخلط هذه.",
          ],
          en: [
            "The second example builds a table of a thousand tokens by eight dimensions and retrieves token 42's row. The operation is a lookup, not complex computation: the id selects the row. Its simplicity hides cost; in a large model the table alone may be the biggest single component, so some models tie the input table to the output matrix computing next-token probabilities, weight tying, saving parameters and sometimes improving performance. When you hear a model's parameter count, always ask: does it include the embedding table?",
            "After retrieving token vectors, the transformer adds position information then passes the sequence through attention layers. So each token's first-layer input is its embedding plus a position fingerprint, and from there the contextual representation journey begins. Keep the picture: token ids, fixed vectors from a table, repeated contextual mixing, then next-token probabilities from the final vector. Every next-unit lesson details that mixing step.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# جدول التضمين: رقم الرمز يختار صفًا من المصفوفة\nimport numpy as np\nnp.random.seed(0)\ntable = np.random.randn(1000, 8)   # ألف رمز × ثمانية أبعاد\nprint("token 42 embedding:", np.round(table[42][:4], 3), "...")',
          explanation: {
            ar: "صف الرمز 42 يبدأ بالأرقام [-1.756, 0.451, -0.684, 1.66] عشوائيًا قبل أي تدريب؛ التدريب هو ما يجعلها ذات معنى.",
            en: "Token 42's row starts [-1.756, 0.451, -0.684, 1.66] randomly before training; training is what makes them meaningful.",
          },
          expectedOutput:
            "token 42 embedding: [-1.756  0.451 -0.684  1.66 ] ...",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "احسب كلفة الجدول",
            en: "Compute table cost",
          },
          body: {
            ar: "اضرب حجم المفردات في البعد لأي نموذج تعرفه؛ ستفاجأ بحصة التضمين من المعاملات خاصة في النماذج الصغيرة.",
            en: "Multiply vocabulary size by dimension for any model you know; you will be surprised by embedding share, especially in small models.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "من الرقم إلى المعنى السياقي",
          en: "From id to contextual meaning",
        },
        headers: {
          ar: ["المرحلة", "ما يحدث", "ثابت أم سياقي؟"],
          en: ["Stage", "What happens", "Fixed or contextual?"],
        },
        rows: [
          {
            cellsAr: ["رقم الرمز", "معرّف في المفردات", "لا معنى وحده"],
            cellsEn: ["Token id", "Vocabulary identifier", "No meaning alone"],
          },
          {
            cellsAr: ["التضمين", "صف من جدول متعلم", "ثابت لكل رمز"],
            cellsEn: ["Embedding", "Row of a learned table", "Fixed per token"],
          },
          {
            cellsAr: [
              "بعد الانتباه",
              "خلط بمتجهات الجيران",
              "سياقي يتغير بالجملة",
            ],
            cellsEn: [
              "After attention",
              "Mixed with neighbor vectors",
              "Contextual, varies by sentence",
            ],
          },
          {
            cellsAr: ["الإخراج", "احتمالات الرمز التالي", "توزيع على المفردات"],
            cellsEn: [
              "Output",
              "Next-token probabilities",
              "Distribution over vocabulary",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "أقرب جار ليس مرادفًا مضمونًا",
          en: "Nearest neighbor is not a guaranteed synonym",
        },
        body: {
          ar: "أقرب المتجهات قد تكون متضادًا أو كلمة من الحقل نفسه بمعنى مختلف؛ افحص الجيران ولا تثق بالرقم وحده.",
          en: "The closest vector may be an antonym or same-field word with different meaning; inspect neighbors, do not trust the number alone.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تضمين المدخل لا يفك الاشتراك اللفظي",
          en: "Input embedding does not disambiguate",
        },
        body: {
          ar: "«عين» واحدة عند المدخل مهما تعددت معانيها؛ فك الاشتراك مهمة الطبقات السياقية، فلا تحكم على النموذج من جدول التضمين وحده.",
          en: "'Eye/spring' is one vector at input however many meanings; disambiguation is the contextual layers' job, so do not judge the model by the embedding table alone.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "أقرب جار يدويًا",
          en: "Nearest neighbor by hand",
        },
        prompt: {
          ar: "عرّف أربعة متجهات ثنائية لكلمات عربية من اختيارك واحسب تشابه كل زوج وحدد الأقرب لكل كلمة.",
          en: "Define four 2D vectors for Arabic words of your choice, compute every pair's similarity, and find each word's nearest neighbor.",
        },
        requirements: {
          ar: ["استخدام دالة تشابه جيب التمام.", "طباعة الأقرب لكل كلمة."],
          en: [
            "Use cosine similarity function.",
            "Print nearest neighbor per word.",
          ],
        },
        hint: {
          ar: "حلقتان متداخلتان على القاموس مع تجاهل النفس.",
          en: "Nested loops over the dictionary, skipping self.",
        },
        solution: {
          language: "python",
          code: "import numpy as np\nemb = {'قط': np.array([1., .2]), 'كلب': np.array([.9, .3]), 'سيارة': np.array([.1, 1.])}\ndef cos(a, b): return float(a @ b / (np.linalg.norm(a) * np.linalg.norm(b)))\nfor w in emb:\n    near = max((x for x in emb if x != w), key=lambda x: cos(emb[w], emb[x]))\n    print(w, '->', near)",
          explanation: {
            ar: "الأقرب هنا من صنع يدك؛ في النموذج الحقيقي القرب ناتج تدريب لا تصميم بشري.",
            en: "Nearest here is hand-made; in a real model closeness results from training, not human design.",
          },
        },
      },
      {
        title: {
          ar: "كلفة جدول حقيقي",
          en: "Real table cost",
        },
        prompt: {
          ar: "احسب معاملات جدول تضمين مفرداته 128000 وبعده 4096، وقارنه بنموذج كلي من 8 مليارات معامل نسبة مئوية.",
          en: "Compute parameters of an embedding table with vocabulary 128000 and dimension 4096, and its percentage of an 8-billion-parameter model.",
        },
        requirements: {
          ar: ["الضرب المباشر ثم النسبة.", "تعليق على الحصة."],
          en: [
            "Direct multiplication then percentage.",
            "Comment on the share.",
          ],
        },
        hint: {
          ar: "128000 × 4096.",
          en: "128000 x 4096.",
        },
        solution: {
          language: "python",
          code: "params = 128000 * 4096\nprint(params, round(100 * params / 8e9, 1), '%')  # نحو نصف مليار، 6.6%",
          explanation: {
            ar: "أكثر من نصف مليار معامل قبل أي طبقة انتباه؛ المفردات الكبيرة ليست مجانية.",
            en: "Over half a billion parameters before any attention layer; large vocabularies are not free.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التضمين متجه متعلم يختاره رقم الرمز من جدول.",
      "القرب الاتجاهي يعني تشابه سياقات الاستعمال.",
      "المعنى موزع على المتجه كله لا في بعد واحد.",
      "التضمين ثابت، والسياقية تصنعها طبقات الانتباه.",
    ],
    takeawaysEn: [
      "An embedding is a learned vector selected by token id from a table.",
      "Directional closeness means similar usage contexts.",
      "Meaning is distributed across the whole vector, not one dimension.",
      "Embeddings are fixed; contextuality is made by attention layers.",
    ],
    glossary: [
      {
        term: "Embedding",
        termAr: "التضمين",
        definition: {
          ar: "متجه أرقام متعلم يمثل رمزًا في فضاء عالي الأبعاد.",
          en: "A learned number vector representing a token in high-dimensional space.",
        },
      },
      {
        term: "Vector",
        termAr: "المتجه",
        definition: {
          ar: "قائمة أرقام مرتبة تصف نقطة أو اتجاهًا في فضاء.",
          en: "An ordered list of numbers describing a point or direction in space.",
        },
      },
      {
        term: "Cosine Similarity",
        termAr: "تشابه جيب التمام",
        definition: {
          ar: "قياس قرب اتجاه متجهين بين -1 و1 متجاهلًا الطول.",
          en: "Measuring two vectors' directional closeness between -1 and 1, ignoring length.",
        },
      },
      {
        term: "Distributed Representation",
        termAr: "التمثيل الموزع",
        definition: {
          ar: "معنى منتشر على أبعاد كثيرة لا مخزن في خانة واحدة.",
          en: "Meaning spread across many dimensions, not stored in one slot.",
        },
      },
      {
        term: "Contextual Representation",
        termAr: "التمثيل السياقي",
        definition: {
          ar: "متجه رمز بعد خلطه بجيرانه فيتغير بتغير الجملة.",
          en: "A token vector after mixing with neighbors, varying by sentence.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# التضمينات: كلمات متقاربة المعنى = متجهات متقاربة الاتجاه\nimport numpy as np\n\nemb = {\n    "ملك":  np.array([0.9, 0.8, 0.1]),\n    "ملكة": np.array([0.85, 0.75, 0.2]),\n    "سيارة": np.array([0.1, 0.2, 0.95]),\n}\ndef cosine(a, b):  # تشابه جيب التمام: 1 يعني نفس الاتجاه تمامًا\n    return float(a @ b / (np.linalg.norm(a) * np.linalg.norm(b)))\n\nprint("ملك~ملكة", round(cosine(emb["ملك"], emb["ملكة"]), 3))\nprint("ملك~سيارة", round(cosine(emb["ملك"], emb["سيارة"]), 3))',
    quiz: [
      {
        questionAr: "لماذا لا يدخل رقم الرمز مباشرة إلى الشبكة؟",
        questionEn: "Why is the token id not fed directly to the network?",
        optionsAr: [
          "لأن قرب الأرقام وهم لا علاقة له بتشابه المعنى",
          "لأن الشبكات لا تقبل أعدادًا صحيحة بأي شكل",
          "لأن الرقم يتغير كل مرة يُقرأ فيها النص نفسه",
          "لأن الأرقام الكبيرة تبطئ وحدة GPU دائمًا",
        ],
        optionsEn: [
          "Numeric proximity is an illusion unrelated to meaning similarity",
          "Networks accept no integers in any form",
          "The id changes every time the same text is read",
          "Large numbers always slow the GPU",
        ],
        answer: 0,
        explanationAr: "الرقم معرّف اعتباطي؛ التضمين يمنح تمثيلًا قابلًا للتعلم.",
        explanationEn:
          "The id is an arbitrary identifier; embedding gives a learnable representation.",
      },
      {
        questionAr: "تشابه جيب تمام قيمته صفر يعني؟",
        questionEn: "Cosine similarity of zero means?",
        optionsAr: [
          "المتجهان متطابقان تمامًا في الاتجاه",
          "المتجهان متعامدان بلا علاقة اتجاهية",
          "أحد المتجهين طوله صفر حتمًا دائمًا",
          "الكلمتان متضادتان في المعنى المعجمي",
        ],
        optionsEn: [
          "Vectors identical in direction",
          "Vectors orthogonal with no directional relation",
          "One vector necessarily has zero length always",
          "The words are dictionary antonyms",
        ],
        answer: 1,
        explanationAr: "الصفر تعامد؛ الواحد نفس الاتجاه والسالب عكسه.",
        explanationEn:
          "Zero is orthogonal; one same direction, negative opposite.",
      },
      {
        questionAr: "تضمين كلمة «عين» عند المدخل؟",
        questionEn: "The input embedding of a polysemous word?",
        optionsAr: [
          "يتحول إلى صفر حتى يقرر الانتباه معناها",
          "يختلف تلقائيًا بحسب معنى الجملة المحيطة حتى في أصغر النماذج وأبسط المهام",
          "ثابت واحد، والطبقات السياقية تفرّق المعاني لاحقًا",
          "يُحذف من الجدول لأن معناها غير مؤكد",
        ],
        optionsEn: [
          "Becomes zero until attention decides its meaning",
          "Differs automatically by surrounding sentence meaning even in the smallest models and simplest tasks",
          "One fixed vector; contextual layers disambiguate later",
          "Deleted from the table because meaning is uncertain",
        ],
        answer: 2,
        explanationAr: "الثبات عند المدخل والسياقية بعد الخلط بالجيران.",
        explanationEn:
          "Fixed at input, contextual after mixing with neighbors.",
      },
      {
        questionAr: "جدول مفرداته 1000 وبعده 8 فيه كم معامل؟",
        questionEn:
          "A table with vocabulary 1000 and dimension 8 has how many parameters?",
        optionsAr: [
          "125 معاملًا بقسمة العددين",
          "8 معاملات فقط بعدد الأبعاد",
          "1008 معاملات بجمع العددين",
          "8000 معامل بضرب العددين",
        ],
        optionsEn: [
          "125 by dividing the numbers",
          "Only 8, the dimension count",
          "1008 by adding the numbers",
          "8000 by multiplying the numbers",
        ],
        answer: 3,
        explanationAr: "كل رمز متجه من 8 أرقام: 1000×8.",
        explanationEn: "Each token is an 8-number vector: 1000x8.",
      },
    ],
  },
  {
    slug: "positional-encoding-order-matters",
    titleAr: "الترميز الموضعي (Positional Encoding): لماذا يهم ترتيب الكلمات؟",
    titleEn: "Positional Encoding: Why Word Order Matters",
    summaryAr:
      "الانتباه وحده لا يعرف الترتيب؛ «عضّ الكلبُ الرجلَ» و«عضّ الرجلُ الكلبَ» عنده حقيبة رموز واحدة. نتعلم بصمات الموضع الجيبية (Sinusoidal) من ورقة المحوّل الأصلية، والبدائل المتعلمة، وفكرة RoPE الحديثة التي تدير المتجهات بزاوية تتناسب مع الموضع.",
    summaryEn:
      "Attention alone does not know order; 'the dog bit the man' and 'the man bit the dog' are one bag of tokens to it. We learn sinusoidal position fingerprints from the original transformer paper, learned alternatives, and modern RoPE, which rotates vectors by an angle proportional to position.",
    duration: "70 دقيقة",
    source: "https://arxiv.org/abs/1706.03762",
    prerequisitesAr: [
      "التضمينات: كل رمز متجه ثابت.",
      "دالتا الجيب وجيب التمام بحدس بسيط.",
    ],
    prerequisitesEn: [
      "Embeddings: each token is a fixed vector.",
      "Sine and cosine with simple intuition.",
    ],
    objectivesAr: [
      "إثبات أن جمع المتجهات يفقد الترتيب بمثال عددي.",
      "حساب بصمة موضع جيبية وتفسير تردداتها.",
      "مقارنة الترميز الجيبي والمتعلم وRoPE.",
      "شرح أثر الموضع على تعميم طول السياق.",
    ],
    objectivesEn: [
      "Prove vector summation loses order with a numeric example.",
      "Compute a sinusoidal position fingerprint and explain frequencies.",
      "Compare sinusoidal, learned, and RoPE encodings.",
      "Explain position's effect on context-length generalization.",
    ],
    explanationAr: [
      "مشكلة خفية: آلية الانتباه التي نبنيها في الوحدة التالية تعالج الرموز كمجموعة، فلو بدّلنا ترتيب الرموز دون أي إشارة موضع لخرجت التمثيلات نفسها مبدلة الترتيب فقط، أي النموذج أعمى عن الترتيب. لكن اللغة ترتيبها معنى: «عضّ الكلبُ الرجلَ» غير «عضّ الرجلُ الكلبَ». الحل أن نضيف إلى تضمين كل رمز بصمة موضع (Positional Encoding): متجه بنفس الأبعاد يصف أين يقع الرمز في التسلسل، فيصبح مدخل الطبقة الأولى مجموع متجه المعنى ومتجه الموضع، وتستطيع الطبقات فكّهما تعلميًا.",
      "ورقة «الانتباه هو كل ما تحتاج» عام 2017 اقترحت بصمات جيبية (Sinusoidal) لا تُتعلم بل تُحسب: كل بعد زوجي جيب زاوية تتناسب مع الموضع، وكل بعد فردي جيب تمامها، والتردد يقل كلما زاد رقم البعد، فالأبعاد الأولى تتذبذب بسرعة وتميز المواضع المتجاورة، والأخيرة ببطء وتميز المناطق البعيدة. في مثالنا بصمة الموضع صفر هي [0,1,0,1] وبصمة الموضع واحد تبدأ 0.841 و0.540. ميزة الصيغة أنها معرفة لأي موضع مهما طال التسلسل، وأن الفرق بين موضعين يمكن تمثيله خطيًا، ما يساعد الانتباه على تعلم المسافات النسبية.",
      "البدائل الحديثة مهمة: ترميز متعلم (Learned Positional Embedding) جدول آخر يتعلم بصمة لكل موضع حتى حد أقصى، بسيط وفعال داخل الحد لكنه لا يعرف مواضع أطول مما رأى. والأشهر اليوم في النماذج المفتوحة RoPE أي التضمين الموضعي الدوراني (Rotary Positional Embedding) الذي لا يضيف متجهًا بل يدير أزواج أبعاد الاستعلام والمفتاح بزاوية تتناسب مع الموضع، فيصبح ضرب الانتباه حساسًا للمسافة النسبية بين الرمزين بطبيعته. فهم الموضع يفسر حدود السياق: نموذج لم يتدرب على مواضع بعيدة قد يتصرف بغرابة بعدها ولو سمحت الذاكرة.",
    ],
    explanationEn: [
      "A hidden problem: the attention mechanism we build next unit treats tokens as a set, so permuting token order with no position signal yields the same representations permuted; the model is order-blind. But language order is meaning: 'the dog bit the man' differs from 'the man bit the dog'. The fix adds to each token embedding a positional encoding: a same-dimension vector describing where the token sits in the sequence, so first-layer input is meaning vector plus position vector, and layers can learn to disentangle them.",
      "The 2017 'Attention Is All You Need' paper proposed sinusoidal fingerprints computed, not learned: even dimensions are sine of an angle proportional to position, odd dimensions its cosine, frequency decreasing with dimension index, so early dimensions oscillate fast distinguishing adjacent positions, late ones slowly distinguishing distant regions. In our example position zero's fingerprint is [0,1,0,1] and position one starts 0.841, 0.540. The formula is defined for any position however long the sequence, and position differences are linearly representable, helping attention learn relative distances.",
      "Modern alternatives matter: learned positional embeddings are another table learning a fingerprint per position up to a maximum, simple and effective within the limit but ignorant of longer positions than seen. Most common today in open models is RoPE, rotary positional embedding, which adds no vector but rotates query and key dimension pairs by an angle proportional to position, making attention scores naturally sensitive to relative distance between tokens. Understanding position explains context limits: a model untrained on far positions may behave strangely beyond them even if memory allows.",
    ],
    sections: [
      {
        title: {
          ar: "بصمة جيبية لكل موضع",
          en: "A sinusoidal fingerprint per position",
        },
        paragraphs: {
          ar: [
            "الشيفرة الأولى تحسب بصمات المواضع صفر وواحد واثنين في أربعة أبعاد. لاحظ أن البعد الأخير ثابت تقريبًا عند واحد لأن تردده شديد البطء في هذا المثال الصغير، بينما البعد الأول يقفز من صفر إلى 0.841 إلى 0.909. في نموذج حقيقي بأبعاد آلاف تتدرج الترددات من سريع جدًا إلى بطيء جدًا، فيحصل كل موضع على نمط فريد يشبه تمثيل العدد في نظام عدّ متعدد الترددات، مثل عقارب ساعة بثوانٍ ودقائق وساعات تصف الوقت معًا.",
            "لماذا الجمع لا الإلحاق؟ إلحاق بصمة الموضع بجانب التضمين يضاعف الأبعاد وكلفة كل طبقة، بينما الجمع يبقي الأبعاد ثابتة ويثبت عمليًا أن الشبكة تستطيع فصل الإشارتين لأن التضمينات والبصمات تعيش في أنماط مختلفة. هذه مقايضة هندسية متكررة في المحوّلات: حلول بسيطة رخيصة تتعلم الشبكة التعامل معها أفضل من حلول معقدة صريحة. لكن الجمع يعني أن بصمة موضع قوية قد تشوش معنى رمز نادر، وهو ما دفع لاحقًا نحو RoPE الذي يفصل الموضع عن محتوى القيم.",
          ],
          en: [
            "The first code computes fingerprints for positions zero, one, two in four dimensions. Note the last dimension stays near one because its frequency is extremely slow in this small example, while the first jumps from zero to 0.841 to 0.909. In a real model with thousands of dimensions frequencies grade from very fast to very slow, giving each position a unique pattern like representing a number in a multi-frequency counting system, like clock hands for seconds, minutes, and hours describing time together.",
            "Why addition not concatenation? Concatenating position beside embedding doubles dimensions and every layer's cost, while addition keeps dimensions fixed and practice shows the network can separate the signals because embeddings and fingerprints live in different patterns. This is a recurring transformer engineering trade-off: simple cheap solutions the network learns to handle beat complex explicit ones. But addition means a strong position fingerprint may disturb a rare token's meaning, later motivating RoPE, which separates position from value content.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# الترميز الموضعي الجيبي: بصمة فريدة لكل موضع\nimport numpy as np\n\ndef positional(pos, d):\n    pe = np.zeros(d)\n    for i in range(0, d, 2):\n        angle = pos / (10000 ** (i / d))   # تردد يقل كلما زاد البعد\n        pe[i] = np.sin(angle)\n        if i + 1 < d:\n            pe[i + 1] = np.cos(angle)\n    return pe\n\nfor p in range(3):\n    print(p, np.round(positional(p, 4), 3))",
          explanation: {
            ar: "بصمات المواضع الثلاثة مختلفة رغم بساطتها؛ الموضع صفر [0,1,0,1] والواحد يبدأ 0.841 و0.540.",
            en: "The three position fingerprints differ despite simplicity; position zero [0,1,0,1], one starts 0.841 and 0.540.",
          },
          expectedOutput:
            "0 [0. 1. 0. 1.]\n1 [0.841 0.54  0.01  1.   ]\n2 [ 0.909 -0.416  0.02   1.   ]",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ترددات متدرجة كعقارب الساعة",
            en: "Graded frequencies like clock hands",
          },
          body: {
            ar: "أبعاد سريعة تميز الجيران وأبعاد بطيئة تميز المناطق؛ معًا يصفان الموضع بدقة ومدى واسع.",
            en: "Fast dimensions distinguish neighbors, slow ones regions; together they describe position precisely over wide range.",
          },
        },
      },
      {
        title: {
          ar: "بدون موضع تنهار الجملتان إلى واحدة",
          en: "Without position two sentences collapse into one",
        },
        paragraphs: {
          ar: [
            "المثال الثاني يجمع متجهات «الكلب عض الرجل» و«الرجل عض الكلب» فيحصل على المجموع نفسه تمامًا، لأن الجمع تبديلي لا يهتم بالترتيب. أي آلية تعالج الرموز كمجموعة دون موضع تعاني العمى نفسه. لهذا ليست بصمة الموضع تحسينًا اختياريًا بل شرطًا ليعرف النموذج من الفاعل ومن المفعول، ومتى جاء النفي قبل الفعل أو بعده، وأين بدأ السؤال وانتهى. كل معلومة ترتيبية في اللغة يجب أن تدخل من هذا الباب أو من قناع سببي يفرض اتجاه الزمن كما سنرى.",
            "قارن البدائل بجدول الدرس: الجيبي مجاني المعاملات ويتعمم نظريًا لأطوال أطول، والمتعلم مرن لكنه أسير حد التدريب، وRoPE يدمج الموضع في حساب الانتباه نفسه فيحسّن التعميم النسبي وهو خيار كثير من النماذج المفتوحة حتى 2026. لا يوجد فائز مطلق؛ الاختيار يتفاعل مع طول السياق المستهدف وبيانات التدريب. المهم أن تسأل عن أي نموذج: كيف يعرف الترتيب؟ وما أطول موضع تدرب عليه فعلًا لا ما تسمح به واجهته؟",
          ],
          en: [
            "The second example sums vectors of 'dog bit man' and 'man bit dog' obtaining exactly the same total, because addition is commutative and order-insensitive. Any mechanism treating tokens as a set without position suffers the same blindness. Position fingerprints are therefore not an optional improvement but a condition for knowing subject from object, whether negation came before or after the verb, and where a question began and ended. All ordering information in language must enter through this door or a causal mask imposing time direction, as we will see.",
            "Compare alternatives in the lesson table: sinusoidal is parameter-free and theoretically generalizes to longer lengths, learned is flexible but captive to the training limit, and RoPE embeds position inside attention computation improving relative generalization, the choice of many open models as of 2026. No absolute winner; choice interacts with target context length and training data. What matters is asking of any model: how does it know order, and what is the longest position it actually trained on, not what its interface allows?",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# بدون مواضع لا فرق بين الجملتين عند جمع المتجهات\nimport numpy as np\nemb = {"عض": np.array([1., 0.]), "الكلب": np.array([0., 1.]), "الرجل": np.array([1., 1.])}\na = emb["الكلب"] + emb["عض"] + emb["الرجل"]\nb = emb["الرجل"] + emb["عض"] + emb["الكلب"]\nprint("same sum?", np.allclose(a, b))',
          explanation: {
            ar: "المجموعان متساويان تمامًا True؛ الترتيب ضاع كليًا دون بصمات موضع.",
            en: "The two sums are exactly equal, True; order is wholly lost without position fingerprints.",
          },
          expectedOutput: "same sum? True",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "سياق معلن لا يعني سياقًا متقنًا",
            en: "Advertised context is not mastered context",
          },
          body: {
            ar: "نموذج يقبل 128 ألف رمز قد يضعف انتباهه للمنتصف أو لما بعد طول تدريبه الفعلي؛ اختبر الاسترجاع من مواضع مختلفة قبل الوثوق.",
            en: "A model accepting 128k tokens may weaken attention to the middle or beyond its actual training length; test retrieval from different positions before trusting.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "طرق الترميز الموضعي",
          en: "Positional encoding methods",
        },
        headers: {
          ar: ["الطريقة", "الآلية", "نقطة القوة", "نقطة الضعف"],
          en: ["Method", "Mechanism", "Strength", "Weakness"],
        },
        rows: [
          {
            cellsAr: [
              "جيبي",
              "صيغة ثابتة تضاف للتضمين",
              "بلا معاملات ويتعمم نظريًا",
              "قد لا يناسب كل البيانات",
            ],
            cellsEn: [
              "Sinusoidal",
              "Fixed formula added to embedding",
              "Parameter-free, theoretical generalization",
              "May not fit all data",
            ],
          },
          {
            cellsAr: [
              "متعلم",
              "جدول بصمات يتعلم بالتدريب",
              "مرونة كاملة داخل الحد",
              "لا يعرف مواضع أطول من التدريب",
            ],
            cellsEn: [
              "Learned",
              "Fingerprint table learned in training",
              "Full flexibility within limit",
              "Ignorant of positions beyond training",
            ],
          },
          {
            cellsAr: [
              "RoPE دوراني",
              "تدوير الاستعلام والمفتاح بزاوية الموضع",
              "حساسية طبيعية للمسافة النسبية",
              "أعقد تنفيذًا وفهمًا",
            ],
            cellsEn: [
              "RoPE rotary",
              "Rotating query/key by position angle",
              "Natural relative-distance sensitivity",
              "More complex to implement and grasp",
            ],
          },
          {
            cellsAr: [
              "انحياز نسبي",
              "إضافة حد بحسب المسافة للانتباه",
              "تركيز على القرب والبعد",
              "جداول مسافات تحتاج ضبطًا",
            ],
            cellsEn: [
              "Relative bias",
              "Distance-based term added to attention",
              "Focus on near/far",
              "Distance tables need tuning",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الموضع يبدأ من أين؟",
          en: "Where does position start?",
        },
        body: {
          ar: "اختلاف بدء العدّ أو معاملة رموز خاصة كبداية النص يغير البصمات كلها؛ عند إعادة تنفيذ نموذج طابق اتفاقه الأصلي حرفيًا.",
          en: "Different counting start or special-token handling changes all fingerprints; when reimplementing a model match its original convention literally.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "طول أطول من التدريب مغامرة",
          en: "Longer than training is a gamble",
        },
        body: {
          ar: "تمديد السياق تقنيًا لا يضمن جودة؛ المواضع غير المرئية في التدريب قد تنتج انتباهًا مشوشًا حتى مع RoPE دون ضبط إضافي.",
          en: "Technically extending context does not guarantee quality; positions unseen in training may produce noisy attention even with RoPE without extra tuning.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "بصمة موضع بعيد",
          en: "A far position fingerprint",
        },
        prompt: {
          ar: "احسب بصمة الموضع 100 في 8 أبعاد وقارنها ببصمة الموضع 101 وبصمة الموضع 0 بتشابه جيب التمام، وفسّر النتيجة.",
          en: "Compute position 100's fingerprint in 8 dimensions, compare with positions 101 and 0 by cosine similarity, and interpret.",
        },
        requirements: {
          ar: ["استخدام دالة الدرس.", "تفسير أيهما أقرب ولماذا."],
          en: [
            "Use the lesson function.",
            "Interpret which is closer and why.",
          ],
        },
        hint: {
          ar: "الجيران المتقاربون بصماتهم أقرب عادة.",
          en: "Close neighbors usually have closer fingerprints.",
        },
        solution: {
          language: "python",
          code: "import numpy as np\ndef pos(p, d=8):\n    pe = np.zeros(d)\n    for i in range(0, d, 2):\n        a = p / (10000 ** (i / d)); pe[i] = np.sin(a)\n        if i + 1 < d: pe[i + 1] = np.cos(a)\n    return pe\ndef cos(a, b): return float(a @ b / (np.linalg.norm(a) * np.linalg.norm(b)))\nprint(round(cos(pos(100), pos(101)), 3), round(cos(pos(100), pos(0)), 3))",
          explanation: {
            ar: "قرب البصمات للجيران يساعد الانتباه على تعلم أنماط محلية كالتراكيب النحوية القصيرة.",
            en: "Neighbor fingerprint closeness helps attention learn local patterns like short grammatical constructions.",
          },
        },
      },
      {
        title: {
          ar: "أثبت عمى الترتيب",
          en: "Prove order blindness",
        },
        prompt: {
          ar: "بمتجهات من اختيارك أظهر أن متوسط متجهات جملتين مختلفتي الترتيب متساوٍ، ثم أضف بصمات موضع بسيطة [0,0] و[1,0] وأظهر اختلاف الناتج.",
          en: "With vectors of your choice show two differently-ordered sentences have equal mean vectors, then add simple position fingerprints [0,0] and [1,0] and show difference.",
        },
        requirements: {
          ar: ["مقارنة قبل الموضع وبعده.", "استنتاج بجملة واحدة."],
          en: [
            "Comparison before and after position.",
            "One-sentence conclusion.",
          ],
        },
        hint: {
          ar: "المتوسط تبديلي؛ بصمة الموضع تكسر التماثل.",
          en: "Mean is commutative; position fingerprint breaks symmetry.",
        },
        solution: {
          language: "python",
          code: "import numpy as np\na, b = np.array([1., 0.]), np.array([0., 1.])\nprint(np.allclose((a + b) / 2, (b + a) / 2))  # True بلا موضع\np0, p1 = np.array([0., 0.]), np.array([1., 0.])\nprint(np.allclose((a + p0 + b + p1) / 2, (b + p0 + a + p1) / 2))  # False مع الموضع",
          explanation: {
            ar: "بصمة صغيرة واحدة تكفي لكسر تماثل الترتيب؛ الباقي تتعلمه الطبقات.",
            en: "One small fingerprint suffices to break order symmetry; layers learn the rest.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الانتباه بلا موضع أعمى عن الترتيب تمامًا.",
      "البصمة الجيبية ترددات متدرجة تصف كل موضع.",
      "المتعلم مرن داخل حد التدريب وRoPE نسبي المسافة.",
      "السياق المعلن أطول من المتقن غالبًا؛ اختبر قبل الوثوق.",
    ],
    takeawaysEn: [
      "Attention without position is wholly order-blind.",
      "Sinusoidal fingerprints use graded frequencies per position.",
      "Learned is flexible within training limit; RoPE is relative-distance aware.",
      "Advertised context often exceeds mastered context; test before trusting.",
    ],
    glossary: [
      {
        term: "Positional Encoding",
        termAr: "الترميز الموضعي",
        definition: {
          ar: "متجه يضاف للتضمين ليخبر النموذج بموضع الرمز في التسلسل.",
          en: "A vector added to embedding telling the model a token's sequence position.",
        },
      },
      {
        term: "Sinusoidal",
        termAr: "جيبي",
        definition: {
          ar: "بصمات محسوبة بدالتي الجيب وجيب التمام بترددات متدرجة.",
          en: "Fingerprints computed with sine/cosine at graded frequencies.",
        },
      },
      {
        term: "RoPE",
        termAr: "التضمين الدوراني",
        definition: {
          ar: "تدوير متجهات الاستعلام والمفتاح بزاوية تتناسب مع الموضع.",
          en: "Rotating query/key vectors by a position-proportional angle.",
        },
      },
      {
        term: "Context Length",
        termAr: "طول السياق",
        definition: {
          ar: "أقصى عدد رموز يعالجها النموذج دفعة واحدة.",
          en: "Maximum tokens the model processes at once.",
        },
      },
      {
        term: "Relative Position",
        termAr: "الموضع النسبي",
        definition: {
          ar: "مسافة رمز عن آخر لا موضعه المطلق في التسلسل.",
          en: "A token's distance from another, not its absolute place.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# الترميز الموضعي الجيبي: بصمة فريدة لكل موضع\nimport numpy as np\n\ndef positional(pos, d):\n    pe = np.zeros(d)\n    for i in range(0, d, 2):\n        angle = pos / (10000 ** (i / d))   # تردد يقل كلما زاد البعد\n        pe[i] = np.sin(angle)\n        if i + 1 < d:\n            pe[i + 1] = np.cos(angle)\n    return pe\n\nfor p in range(3):\n    print(p, np.round(positional(p, 4), 3))",
    quiz: [
      {
        questionAr: "لماذا يحتاج المحوّل ترميزًا موضعيًا؟",
        questionEn: "Why does the transformer need positional encoding?",
        optionsAr: [
          "لأن الانتباه وحده يعامل الرموز كمجموعة بلا ترتيب",
          "لأن التضمينات لا تعمل إلا مع أرقام مواضع صريحة",
          "لأن وحدات GPU تتطلب ترتيبًا عدديًا للذاكرة",
          "لأن المفردات مرتبة أبجديًا وتحتاج فهرسًا إضافيًا",
        ],
        optionsEn: [
          "Attention alone treats tokens as an unordered set",
          "Embeddings only work with explicit position numbers",
          "GPUs require numeric ordering of memory",
          "Vocabulary is alphabetical and needs an extra index",
        ],
        answer: 0,
        explanationAr: "بلا موضع تنهار الجمل مختلفة الترتيب إلى تمثيل واحد.",
        explanationEn:
          "Without position, differently ordered sentences collapse to one representation.",
      },
      {
        questionAr: "في البصمة الجيبية، الأبعاد الأولى؟",
        questionEn: "In sinusoidal fingerprints, early dimensions?",
        optionsAr: [
          "تتذبذب ببطء شديد لتمييز المناطق البعيدة",
          "تتذبذب بسرعة لتمييز المواضع المتجاورة",
          "ثابتة عند الصفر لكل المواضع دون استثناء",
          "تتعلم من البيانات كجدول التضمين تمامًا",
        ],
        optionsEn: [
          "Oscillate very slowly to distinguish distant regions",
          "Oscillate fast to distinguish adjacent positions",
          "Constant zero for all positions without exception",
          "Learned from data exactly like the embedding table",
        ],
        answer: 1,
        explanationAr: "التردد العالي للجيران والمنخفض للمناطق البعيدة.",
        explanationEn: "High frequency for neighbors, low for distant regions.",
      },
      {
        questionAr: "عيب الترميز الموضعي المتعلم الرئيسي؟",
        questionEn: "Main drawback of learned positional encoding?",
        optionsAr: [
          "يمنع النموذج من معالجة العربية تحديدًا",
          "يستهلك ذاكرة GPU أكبر من النموذج كله دائمًا",
          "لا يعرف مواضع أطول من حد التدريب الذي رآه",
          "يجعل الانتباه مستحيل الحساب رياضيًا تمامًا",
        ],
        optionsEn: [
          "Prevents the model from processing Arabic specifically",
          "Always consumes more GPU memory than the whole model",
          "Ignorant of positions longer than its training limit",
          "Makes attention mathematically impossible to compute",
        ],
        answer: 2,
        explanationAr: "جدول متعلم حتى حد أقصى؛ ما بعده غير معرف.",
        explanationEn: "A learned table up to a maximum; beyond is undefined.",
      },
      {
        questionAr: "RoPE يدمج الموضع كيف؟",
        questionEn: "How does RoPE inject position?",
        optionsAr: [
          "يحذف الرموز البعيدة من السياق تلقائيًا دون أن يتأثر ذلك بجودة البيانات المستخدمة",
          "يرتب الرموز بحسب أهميتها قبل الانتباه",
          "يضيف جدول بصمات متعلمًا إلى التضمينات",
          "يدير أزواج أبعاد الاستعلام والمفتاح بزاوية الموضع",
        ],
        optionsEn: [
          "Deletes distant tokens from context automatically without being affected by the quality of data used",
          "Sorts tokens by importance before attention",
          "Adds a learned fingerprint table to embeddings",
          "Rotates query/key dimension pairs by position angle",
        ],
        answer: 3,
        explanationAr: "التدوير يجعل ضرب الانتباه حساسًا للمسافة النسبية.",
        explanationEn:
          "Rotation makes attention scores sensitive to relative distance.",
      },
    ],
  },
  {
    slug: "language-modeling-loss-perplexity",
    titleAr:
      "هدف التدريب والخسارة والحيرة (Loss & Perplexity): كيف نعرف أن النموذج يتحسن؟",
    titleEn:
      "Training Objective, Loss, and Perplexity: How Do We Know It Improves?",
    summaryAr:
      "التدريب المسبق لعبة واحدة: توقّع الرمز التالي في كل موضع. نقيس الخطأ بخسارة الانتروبيا المتقاطعة (Cross-Entropy Loss) ونترجمها إلى حيرة (Perplexity) يفهمها الإنسان، ونرى لماذا الهدف مزاح بمقدار رمز واحد، وكيف تقرأ منحنى خسارة دون أن تخدعك الأرقام.",
    summaryEn:
      "Pretraining is one game: predict the next token at every position. We measure error with cross-entropy loss, translate it into human-readable perplexity, see why the target is shifted by one token, and learn to read a loss curve without being fooled by numbers.",
    duration: "75 دقيقة",
    source: "https://arxiv.org/abs/2005.14165",
    prerequisitesAr: [
      "الاحتمالات والتوزيع على الرمز التالي.",
      "اللوغاريتم بحدس: لوغاريتم الاحتمال الصغير سالب كبير.",
    ],
    prerequisitesEn: [
      "Probabilities and next-token distribution.",
      "Logarithm intuition: log of small probability is large negative.",
    ],
    objectivesAr: [
      "حساب خسارة الانتروبيا المتقاطعة من احتمالات الصواب.",
      "تحويل الخسارة إلى حيرة وتفسير معناها العملي.",
      "شرح إزاحة الهدف بمقدار رمز في بيانات التدريب.",
      "قراءة منحنى خسارة وتمييز فرط التخصيص (Overfitting).",
    ],
    objectivesEn: [
      "Compute cross-entropy loss from correct-token probabilities.",
      "Convert loss to perplexity and interpret it practically.",
      "Explain the one-token target shift in training data.",
      "Read a loss curve and recognize overfitting.",
    ],
    explanationAr: [
      "كيف نحوّل توقّعًا احتماليًا إلى رقم خطأ واحد يتعلم منه النموذج؟ خسارة الانتروبيا المتقاطعة (Cross-Entropy Loss) تأخذ احتمال النموذج للرمز الصحيح فعلًا، وتأخذ سالب لوغاريتمه: إن أعطى الصواب احتمالًا قريبًا من واحد كانت الخسارة قريبة من صفر، وإن أعطاه احتمالًا ضئيلًا انفجرت الخسارة كبيرة. هذا الشكل يعاقب الثقة الخاطئة بشدة، وهو مرغوب: نموذج واثق مخطئ أسوأ من متردد. متوسط الخسارة على مواضع كثيرة هو الرقم الذي يقلله التدريب بالتدرج، وكل تحسن فيه يعني احتمالات أدق للرموز الحقيقية التالية.",
      "الخسارة وحدها رقم مجرد، فتترجم إلى حيرة (Perplexity) بأخذ أسّها: حيرة 2 تعني أن النموذج متردد كأنه يختار بالتساوي بين خيارين في كل خطوة، وحيرة 10 تعني ترددًا بين عشرة، وحيرة 1 تعني يقينًا كاملًا لا يحدث عمليًا في لغة طبيعية. في مثالنا احتمالات صواب [0.5, 0.25, 0.8] تعطي خسارة 0.7675 وحيرة 2.154، بينما نموذج أفضل باحتمالات [0.9, 0.85, 0.95] خسارته 0.1064 وحيرته 1.112. قارن الحيرة دائمًا على البيانات نفسها والمقطّع نفسه؛ اختلاف التقطيع يجعل المقارنة بلا معنى لأن وحدة التوقّع تغيرت.",
      "بيانات التدريب تجهز بإزاحة بسيطة عبقرية: المدخل رموز النص والهدف الرموز نفسها مزاحة واحدًا، فيتعلم النموذج في كل موضع توقّع التالي دفعة واحدة متوازية، لا موضعًا واحدًا في كل مثال. هكذا يعطي نص من ألف رمز نحو ألف إشارة تعليم. أثناء التدريب نراقب خسارة التدريب وخسارة التحقق (Validation Loss) على نص لم يتدرب عليه: إن هبطتا معًا فالتعلم حقيقي، وإن هبطت الأولى وصعدت الثانية فقد بدأ فرط التخصيص (Overfitting) أي حفظ بيانات التدريب بدل تعلم اللغة، وحينها نوقف أو نضيف بيانات أو تنظيمًا.",
    ],
    explanationEn: [
      "How do we turn a probabilistic prediction into one error number the model learns from? Cross-entropy loss takes the model's probability for the actually correct token and negates its logarithm: near-one probability for truth gives near-zero loss, tiny probability explodes loss large. This shape punishes confident wrongness severely, as desired: a confident wrong model is worse than a hesitant one. Average loss over many positions is the number training reduces by gradient, and every improvement means sharper probabilities for true next tokens.",
      "Loss alone is abstract, so it converts to perplexity by exponentiation: perplexity 2 means the model hesitates as if choosing uniformly between two options each step, 10 means hesitation among ten, and 1 means complete certainty, practically impossible in natural language. In our example correct probabilities [0.5, 0.25, 0.8] give loss 0.7675 and perplexity 2.154, while a better model at [0.9, 0.85, 0.95] has loss 0.1064 and perplexity 1.112. Always compare perplexity on the same data and same tokenizer; different tokenization makes comparison meaningless because the prediction unit changed.",
      "Training data is prepared by a simple brilliant shift: input is the text tokens, target is the same tokens shifted by one, so the model learns predicting next at every position in parallel, not one position per example. A thousand-token text thus gives about a thousand teaching signals. During training we watch training loss and validation loss on untrained text: both falling means real learning; first falling while second rises means overfitting, memorizing training data instead of learning language, and then we stop, add data, or regularize.",
    ],
    sections: [
      {
        title: {
          ar: "من الاحتمال إلى الخسارة إلى الحيرة",
          en: "From probability to loss to perplexity",
        },
        paragraphs: {
          ar: [
            "الشيفرة الأولى تحسب الخسارة والحيرة لنموذجين على ثلاث خطوات. تأمل حساسية اللوغاريتم: احتمال صواب 0.25 وحده يسهم بخسارة 1.386 في المتوسط، أكثر من ضعف إسهام 0.5 البالغ 0.693. لهذا يدفع التدريب النموذج أولًا لرفع الاحتمالات المنخفضة جدًا للصواب، أي إصلاح أسوأ أخطائه قبل تحسين الجيدة. هذه خاصية مرغوبة لكنها تعني أيضًا أن أمثلة شاذة أو خاطئة التسمية في البيانات قد تهيمن على التدرج، فتنقية البيانات التي ندرسها في وحدة التدريب ليست ترفًا.",
            "الحيرة مقياس داخلي لجودة النمذجة اللغوية لا مقياس ذكاء شامل: نموذج حيرته أقل على نصوص ويكيبيديا قد يكون أسوأ في اتباع التعليمات أو الصدق. لهذا لا يكفي رقم واحد للحكم؛ نحتاج تقييمات مهام وسلوك كما في درس التقييم لاحقًا. لكن الحيرة ممتازة لمراقبة التدريب نفسه وللمقارنات العادلة بين معماريات على البيانات نفسها، وهي اللغة المشتركة التي تتحدث بها قوانين القياس في درس لاحق.",
          ],
          en: [
            "The first code computes loss and perplexity for two models over three steps. Consider logarithm sensitivity: correct probability 0.25 alone contributes loss 1.386 to the average, over double 0.5's 0.693 contribution. Training therefore pushes the model first to raise very low correct probabilities, fixing its worst errors before improving good ones. This is desirable but also means outlier or mislabeled data examples can dominate gradients, so data cleaning studied in the training unit is no luxury.",
            "Perplexity is an internal language-modeling quality measure, not overall intelligence: a model with lower perplexity on Wikipedia text may be worse at instruction following or honesty. One number never suffices for judgment; we need task and behavior evaluations as in the later evaluation lesson. But perplexity excels for monitoring training itself and fair architecture comparisons on identical data, and is the common language scaling laws speak in a later lesson.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# خسارة الانتروبيا المتقاطعة والحيرة (Perplexity)\nimport math\n\n# النموذج أعطى الكلمة الصحيحة احتمالًا في ثلاث خطوات\nprobs_correct = [0.5, 0.25, 0.8]\nloss = -sum(math.log(p) for p in probs_correct) / len(probs_correct)\nprint("loss =", round(loss, 4))\nprint("perplexity =", round(math.exp(loss), 3))\n# نموذج أفضل يعطي احتمالات أعلى للصواب\nprobs2 = [0.9, 0.85, 0.95]\nloss2 = -sum(math.log(p) for p in probs2) / len(probs2)\nprint("loss2 =", round(loss2, 4), "perplexity2 =", round(math.exp(loss2), 3))',
          explanation: {
            ar: "خسارة 0.7675 وحيرة 2.154 للنموذج الأول، مقابل 0.1064 و1.112 للأفضل؛ الأرقام حرفية من التشغيل.",
            en: "Loss 0.7675 and perplexity 2.154 for the first model versus 0.1064 and 1.112 for the better; literal run numbers.",
          },
          expectedOutput:
            "loss = 0.7675\nperplexity = 2.154\nloss2 = 0.1064 perplexity2 = 1.112",
        },
        callout: {
          kind: "note",
          title: {
            ar: "الحيرة عدد خيارات مكافئ",
            en: "Perplexity as equivalent choices",
          },
          body: {
            ar: "فسّر الحيرة دائمًا بوصفها ترددًا بين عدد من الخيارات المتساوية؛ يصبح الرقم المجرد حدسًا فوريًا.",
            en: "Always interpret perplexity as hesitation among a number of equal choices; the abstract number becomes instant intuition.",
          },
        },
      },
      {
        title: {
          ar: "الهدف المزاح: ألف إشارة من نص واحد",
          en: "Shifted target: a thousand signals from one text",
        },
        paragraphs: {
          ar: [
            "المثال الثاني صغير لكنه مفتاح كفاءة التدريب: مدخل [10,25,7,42] وهدف [25,7,42,9]، فكل موضع مهمة توقّع مستقلة تتعلم بالتوازي في تمريرة واحدة. لولا الإزاحة لاحتاج كل موضع مثالًا منفصلًا وتباطأ التدريب أضعافًا. لكن التوازي يفرض شرطًا: يجب ألا يرى النموذج عند موضع ما الرمز الذي يتنبأ به أو ما بعده، وإلا غشّ بنسخ الإجابة. هذا هو دور القناع السببي (Causal Mask) الذي نبنيه في درس الانتباه المقنع؛ الإزاحة والقناع وجهان لعملة واحدة.",
            "اقرأ منحنى الخسارة كطبيب: هبوط سريع أولًا ثم تباطؤ تدريجي طبيعي، وقفزات مفاجئة قد تعني معدل تعلم كبيرًا أو دفعة بيانات فاسدة، وثبات طويل يعني سقف سعة النموذج أو البيانات. وفجوة متسعة بين خسارة التدريب والتحقق إنذار فرط تخصيص. هذه القراءة مهارة يومية لمن يدرب النماذج، وأهم من حفظ أي صيغة؛ الأرقام تحكي قصة التدريب لمن يعرف لغتها.",
          ],
          en: [
            "The second example is small but key to training efficiency: input [10,25,7,42], target [25,7,42,9], so every position is an independent prediction task learned in parallel in one pass. Without shifting, each position would need a separate example and training would slow manyfold. But parallelism imposes a condition: at any position the model must not see the token it predicts or beyond, else it cheats by copying the answer. That is the causal mask's role, built in the masked-attention lesson; shift and mask are two faces of one coin.",
            "Read a loss curve like a physician: fast early fall then gradual slowing is natural, sudden spikes may mean large learning rate or a corrupted data batch, long plateau means model or data capacity ceiling. A widening gap between training and validation loss warns of overfitting. This reading is a daily skill for model trainers, more important than memorizing formulas; numbers tell the training story to whoever knows their language.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# الهدف مزاح: النموذج يتنبأ بالرمز التالي في كل موضع\ntokens = [10, 25, 7, 42, 9]\nprint("input :", tokens[:-1])\nprint("target:", tokens[1:])',
          explanation: {
            ar: "المدخل والهدف متطابقان مزاحين واحدًا؛ كل موضع يتنبأ بالتالي دون رؤيته بفضل القناع لاحقًا.",
            en: "Input and target identical shifted by one; each position predicts next without seeing it, thanks to the mask later.",
          },
          expectedOutput: "input : [10, 25, 7, 42]\ntarget: [25, 7, 42, 9]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تسرب الهدف يفسد التدريب",
            en: "Target leakage ruins training",
          },
          body: {
            ar: "أي خطأ يسمح للنموذج برؤية الرمز المستهدف يجعل الخسارة تنهار وهميًا والنموذج عاجزًا عند التوليد الحقيقي.",
            en: "Any bug letting the model see the target token collapses loss illusorily and leaves the model helpless at real generation.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قراءة أرقام التدريب",
          en: "Reading training numbers",
        },
        headers: {
          ar: ["المؤشر", "معناه", "إنذار"],
          en: ["Indicator", "Meaning", "Warning sign"],
        },
        rows: [
          {
            cellsAr: [
              "خسارة التدريب",
              "خطأ التوقّع على بيانات التدريب",
              "هبوطها وحدها لا يكفي",
            ],
            cellsEn: [
              "Training loss",
              "Prediction error on training data",
              "Its fall alone is insufficient",
            ],
          },
          {
            cellsAr: [
              "خسارة التحقق",
              "خطأ على نص لم يتدرب عليه",
              "صعودها يعني فرط تخصيص",
            ],
            cellsEn: [
              "Validation loss",
              "Error on untrained text",
              "Rising means overfitting",
            ],
          },
          {
            cellsAr: [
              "الحيرة",
              "تردد مكافئ بعدد خيارات",
              "مقارنتها عبر مقطّعات مختلفة باطلة",
            ],
            cellsEn: [
              "Perplexity",
              "Hesitation as equivalent choices",
              "Comparing across tokenizers is invalid",
            ],
          },
          {
            cellsAr: [
              "فجوة التدريب والتحقق",
              "حفظ مقابل تعميم",
              "اتساعها المستمر يستدعي تدخلًا",
            ],
            cellsEn: [
              "Train-validation gap",
              "Memorization versus generalization",
              "Steady widening calls for intervention",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خسارة أقل لا تعني مساعدًا أفضل دائمًا",
          en: "Lower loss does not always mean a better assistant",
        },
        body: {
          ar: "نموذج أساسي منخفض الحيرة قد لا يتبع التعليمات ولا يعرف حدوده؛ الضبط والتقييم السلوكي مرحلتان لا يغني عنهما التدريب المسبق.",
          en: "A low-perplexity base model may not follow instructions or know its limits; tuning and behavioral evaluation are stages pretraining cannot replace.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "قارن على مقطّع واحد",
          en: "Compare on one tokenizer",
        },
        body: {
          ar: "حيرة نموذجين بمفردات مختلفة غير قابلة للمقارنة المباشرة لأن وحدة التوقّع وحجمها اختلفا؛ وحّد البيانات والمقطّع أو قارن بمهام نهائية.",
          en: "Two models' perplexity with different vocabularies is not directly comparable because prediction unit and size differ; unify data and tokenizer or compare on end tasks.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "احسب حيرة نموذجك",
          en: "Compute your model's perplexity",
        },
        prompt: {
          ar: "احسب خسارة وحيرة احتمالات صواب [0.7, 0.6, 0.9, 0.4] وفسّر الحيرة بجملة واحدة بلغة الخيارات المكافئة.",
          en: "Compute loss and perplexity for correct probabilities [0.7, 0.6, 0.9, 0.4] and interpret perplexity in one sentence as equivalent choices.",
        },
        requirements: {
          ar: ["شيفرة تحسب الرقمين.", "تفسير مكتوب."],
          en: ["Code computing both numbers.", "Written interpretation."],
        },
        hint: {
          ar: "متوسط سالب اللوغاريتم ثم الأس.",
          en: "Mean negative log then exponentiate.",
        },
        solution: {
          language: "python",
          code: "import math\nprobs = [0.7, 0.6, 0.9, 0.4]\nloss = -sum(math.log(p) for p in probs) / len(probs)\nprint(round(loss, 4), round(math.exp(loss), 3))",
          explanation: {
            ar: "حيرة قرب 1.7 تعني ترددًا أقل من خيارين متساويين في المتوسط؛ أداء لغوي قوي على هذه العينة الصغيرة.",
            en: "Perplexity near 1.7 means hesitation below two equal choices on average; strong language performance on this small sample.",
          },
        },
      },
      {
        title: {
          ar: "شخّص منحنى خسارة",
          en: "Diagnose a loss curve",
        },
        prompt: {
          ar: "خسارة تدريب تهبط من 3 إلى 0.5 وخسارة تحقق تهبط إلى 1.8 ثم تصعد إلى 2.3: شخّص الحالة واقترح إجراءين.",
          en: "Training loss falls 3 to 0.5, validation falls to 1.8 then rises to 2.3: diagnose and propose two actions.",
        },
        requirements: {
          ar: ["تسمية الظاهرة.", "إجراءان عمليان مبرران."],
          en: ["Name the phenomenon.", "Two justified practical actions."],
        },
        hint: {
          ar: "فجوة متسعة بعد نقطة معينة.",
          en: "A widening gap after a point.",
        },
        solution: {
          language: "python",
          code: "# التشخيص: فرط تخصيص بعد نقطة التحقق الدنيا\n# الإجراء: إيقاف مبكر عند أفضل تحقق، وبيانات أكثر أو تنظيم أقوى\nprint('overfitting: stop at best validation')",
          explanation: {
            ar: "الإيقاف المبكر يحفظ أفضل نقطة تعميم لا آخر نقطة تدريب.",
            en: "Early stopping keeps the best generalization point, not the last training point.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الخسارة سالب لوغاريتم احتمال الصواب متوسطًا على المواضع.",
      "الحيرة أسّ الخسارة وتفسر بعدد خيارات مكافئ.",
      "الهدف المزاح يعطي إشارة تعليم في كل موضع بالتوازي.",
      "فجوة التدريب والتحقق تكشف فرط التخصيص مبكرًا.",
    ],
    takeawaysEn: [
      "Loss is mean negative log of correct-token probability.",
      "Perplexity exponentiates loss, read as equivalent choices.",
      "Shifted targets give a teaching signal at every position in parallel.",
      "Train-validation gap reveals overfitting early.",
    ],
    glossary: [
      {
        term: "Cross-Entropy Loss",
        termAr: "خسارة الانتروبيا المتقاطعة",
        definition: {
          ar: "متوسط سالب لوغاريتم احتمال الرمز الصحيح؛ مقياس خطأ التوقّع.",
          en: "Mean negative log of correct-token probability; prediction error measure.",
        },
      },
      {
        term: "Perplexity",
        termAr: "الحيرة",
        definition: {
          ar: "أسّ الخسارة؛ تردد النموذج معبرًا عنه بعدد خيارات مكافئ.",
          en: "Exponentiated loss; model hesitation as equivalent choice count.",
        },
      },
      {
        term: "Overfitting",
        termAr: "فرط التخصيص",
        definition: {
          ar: "حفظ بيانات التدريب بدل تعلم نمط يعمم لنص جديد.",
          en: "Memorizing training data instead of learning patterns generalizing to new text.",
        },
      },
      {
        term: "Validation Loss",
        termAr: "خسارة التحقق",
        definition: {
          ar: "خطأ النموذج على نص محجوز لم يتدرب عليه.",
          en: "Model error on held-out text it never trained on.",
        },
      },
      {
        term: "Causal Mask",
        termAr: "القناع السببي",
        definition: {
          ar: "منع كل موضع من رؤية الرموز المستقبلية أثناء التدريب والتوليد.",
          en: "Preventing each position from seeing future tokens in training and generation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# خسارة الانتروبيا المتقاطعة والحيرة (Perplexity)\nimport math\n\n# النموذج أعطى الكلمة الصحيحة احتمالًا في ثلاث خطوات\nprobs_correct = [0.5, 0.25, 0.8]\nloss = -sum(math.log(p) for p in probs_correct) / len(probs_correct)\nprint("loss =", round(loss, 4))\nprint("perplexity =", round(math.exp(loss), 3))\n# نموذج أفضل يعطي احتمالات أعلى للصواب\nprobs2 = [0.9, 0.85, 0.95]\nloss2 = -sum(math.log(p) for p in probs2) / len(probs2)\nprint("loss2 =", round(loss2, 4), "perplexity2 =", round(math.exp(loss2), 3))',
    quiz: [
      {
        questionAr: "احتمال صواب 0.25 يسهم في الخسارة بنحو؟",
        questionEn: "Correct probability 0.25 contributes loss about?",
        optionsAr: [
          "1.386 لأن الخسارة سالب لوغاريتم الاحتمال",
          "4 لأن الخسارة مقلوب الاحتمال مباشرة",
          "صفر لأن الاحتمال فوق عتبة القبول الدنيا",
          "0.25 لأن الخسارة تساوي الاحتمال نفسه",
        ],
        optionsEn: [
          "1.386 because loss is negative log of probability",
          "4 because loss is the probability's direct reciprocal",
          "Zero because probability exceeds minimum acceptance threshold",
          "0.25 because loss equals the probability itself",
        ],
        answer: 0,
        explanationAr: "-ln(0.25)=1.386.",
        explanationEn: "-ln(0.25)=1.386.",
      },
      {
        questionAr: "حيرة قيمتها 2 تعني؟",
        questionEn: "Perplexity 2 means?",
        optionsAr: [
          "النموذج يخطئ في نصف الرموز حتمًا",
          "تردد مكافئ للاختيار المتساوي بين خيارين",
          "النموذج يحتاج ضعف البيانات الحالية",
          "خسارة التدريب تساوي ضعف خسارة التحقق مهما كان عدد الرموز أو أبعاد التمثيل الداخلي",
        ],
        optionsEn: [
          "The model necessarily errs on half the tokens",
          "Hesitation equivalent to uniform choice between two options",
          "The model needs double current data",
          "Training loss equals double validation loss whatever the token count or internal representation dimension",
        ],
        answer: 1,
        explanationAr: "الحيرة عدد خيارات مكافئ للتردد.",
        explanationEn: "Perplexity is equivalent-choice hesitation.",
      },
      {
        questionAr: "لماذا يُزاح الهدف رمزًا واحدًا؟",
        questionEn: "Why is the target shifted one token?",
        optionsAr: [
          "لجعل طول المدخل مساويًا لحجم المفردات",
          "لتوفير ذاكرة التخزين في ملفات البيانات حتى لو تغيرت المعمارية أو طريقة الضبط المتبعة",
          "ليتعلم كل موضع توقّع الرمز التالي بالتوازي",
          "لإخفاء بداية النص عن النموذج دائمًا",
        ],
        optionsEn: [
          "To make input length equal vocabulary size",
          "To save storage memory in data files even if architecture or tuning method changes",
          "So each position learns predicting next token in parallel",
          "To always hide text beginning from the model",
        ],
        answer: 2,
        explanationAr: "الإزاحة تحول نصًا واحدًا إلى مهام توقّع متوازية.",
        explanationEn:
          "Shifting turns one text into parallel prediction tasks.",
      },
      {
        questionAr: "صعود خسارة التحقق مع هبوط خسارة التدريب يعني؟",
        questionEn: "Validation loss rising while training loss falls means?",
        optionsAr: [
          "عطلًا مؤكدًا في وحدة GPU المستخدمة",
          "أن المقطّع تغير أثناء التدريب تلقائيًا",
          "تعلمًا مثاليًا يجب الاستمرار فيه طويلًا",
          "فرط تخصيص: حفظ التدريب بدل التعميم",
        ],
        optionsEn: [
          "Certain GPU hardware failure",
          "Tokenizer changed automatically during training",
          "Ideal learning to continue long",
          "Overfitting: memorizing training instead of generalizing",
        ],
        answer: 3,
        explanationAr: "الفجوة المتسعة علامة فرط التخصيص الكلاسيكية.",
        explanationEn: "The widening gap is the classic overfitting sign.",
      },
    ],
  },
];
