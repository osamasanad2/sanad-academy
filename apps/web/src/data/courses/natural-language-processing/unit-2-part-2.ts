import type { CourseLesson } from "@/data/course-types";

export const nlpUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "nlp-neural-networks-rnn-text",
    titleAr:
      "الشبكات العصبية للنص: خلية وذاكرة وتسلسل (Neural Networks and RNNs for Text)",
    titleEn: "Neural networks for text: a neuron, memory, and sequence",
    summaryAr:
      "جسر بلطف إلى النماذج الحديثة: ما الخلية العصبية الاصطناعية والوزن والتدريب؟ وكيف تقرأ الشبكة المتكررة الجملة كلمة كلمة بذاكرة تحمل ما قبلها، ولماذا تنسى البدايات الطويلة؟ تحسب خلية وذاكرة متكررة بيدك بأرقام صغيرة.",
    summaryEn:
      "A gentle bridge to modern models: what are an artificial neuron, a weight, and training? How does a recurrent network read a sentence word by word with memory carrying what came before, and why does it forget long beginnings? You compute a neuron and recurrent memory by hand with small numbers.",
    duration: "65 دقيقة",
    source: "https://colah.github.io/posts/2015-08-Understanding-LSTMs/",
    prerequisitesAr: [
      "الدرس السابق: تضمينات كلمات ومتجهات معنى.",
      "تعرف المتجهات والضرب والجمع والدوال.",
    ],
    prerequisitesEn: [
      "Previous lesson: word embeddings and meaning vectors.",
      "You know vectors, multiplication, addition, and functions.",
    ],
    objectivesAr: [
      "شرح الخلية العصبية: مداخل وأوزان ومجموع وتفعيل.",
      "شرح التدريب: خطأ وتعديل أوزان وتكرار.",
      "شرح الشبكة المتكررة وذاكرتها عبر كلمات الجملة.",
      "محاكاة ذاكرة متكررة صغيرة بيدك خطوة خطوة.",
      "معرفة قصور النسيان ولماذا جاء الانتباه بعده.",
    ],
    objectivesEn: [
      "Explain a neuron: inputs, weights, sum, and activation.",
      "Explain training: error, weight adjustment, and repetition.",
      "Explain a recurrent network and its memory across sentence words.",
      "Simulate a small recurrent memory by hand step by step.",
      "Know the forgetting limitation and why attention came after.",
    ],
    explanationAr: [
      "الخلية العصبية الاصطناعية (Neuron) وحدة حساب بسيطة: تستقبل أرقامًا، تضرب كلًا في وزن (Weight) يعبّر عن أهميته، تجمع النواتج مع انحياز، وتمررها بدالة تفعيل (Activation) تقرر قوة الإشارة الخارجة. شبكة عصبية (Neural Network) طبقات من هذه الخلايا تتعلم أنماطًا لا يستطيع عدّ الكلمات رؤيتها.",
      "التدريب (Training) تجربة وتصحيح متكرر: النموذج يتنبأ، نقيس خطأه عن الصواب، ونعدّل الأوزان قليلًا باتجاه يقلل الخطأ، ونكرر على أمثلة كثيرة. لا أحد يكتب الأوزان يدويًا؛ البيانات تشكلها. مكتبات مثل PyTorch تنفذ هذا الحساب على معالجات رسومية بسرعة هائلة.",
      "النص تسلسل (Sequence) ترتيبه مهم، والشبكة المتكررة (Recurrent Neural Network) وتختصر RNN تقرأه كلمة كلمة: كل خطوة تستقبل تضمين الكلمة وذاكرة الخطوة السابقة، وتنتج ذاكرة جديدة تحمل ملخص ما قرأته حتى الآن. هكذا يؤثر أول الجملة في فهم آخرها نظريًا.",
      "عمليًا الذاكرة تتسرب: بعد كلمات كثيرة يضعف أثر البداية، وتدريب التسلسلات الطويلة صعب. شبكات LSTM وGRU أضافت بوابات تتحكم بما يُحفظ ويُنسى فخففت المشكلة ولم تحلها. الحل الجذري جاء بالانتباه: بدل ذاكرة واحدة مضغوطة، انظر مباشرة لكل كلمات الجملة عند الحاجة، وهو درسنا التالي.",
    ],
    explanationEn: [
      "An artificial neuron is a simple computation unit: it receives numbers, multiplies each by a weight expressing its importance, sums results with a bias, and passes them through an activation function deciding the output signal's strength. A neural network is layers of these neurons learning patterns word counting cannot see.",
      "Training is repeated trial and correction: the model predicts, we measure its error from truth, adjust weights slightly in a direction reducing error, and repeat over many examples. Nobody writes weights manually; data shapes them. Libraries like PyTorch run this computation on graphics processors at huge speed.",
      "Text is a sequence whose order matters, and a recurrent neural network (RNN) reads it word by word: each step receives the word's embedding and previous step's memory, producing new memory carrying a summary of what it read so far. Thus a sentence's start theoretically affects understanding its end.",
      "Practically memory leaks: after many words the beginning's effect weakens, and training long sequences is hard. LSTM and GRU networks added gates controlling what is kept and forgotten, easing but not solving the problem. The radical solution came with attention: instead of one compressed memory, look directly at all sentence words when needed—our next lesson.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: خلية واحدة تحسب",
          en: "Start here: one neuron computes",
        },
        paragraphs: {
          ar: [
            "خلية تستقبل درجتي كلمتين إيجابيتين ووزنين، تحسب مجموعهما الموزون وتمرره بتفعيل بسيط يبقي الموجب كما هو ويصفر السالب. هذا الحساب الصغير يتكرر مليارات المرات داخل النماذج الحديثة.",
            "الوزن الكبير يعني مدخلًا مؤثرًا، والصغير يعني تأثيرًا ضعيفًا، والسالب يعني تأثيرًا معاكسًا؛ التدريب هو ضبط هذه الأوزان بالبيانات.",
          ],
          en: [
            "A neuron receives two positive word scores and two weights, computes their weighted sum, and passes it through simple activation keeping positive as is and zeroing negative. This small computation repeats billions of times inside modern models.",
            "A large weight means influential input, small means weak influence, negative means opposite influence; training is adjusting these weights by data.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'inputs = [0.8, 0.6]\nweights = [1.5, -0.5]\nbias = 0.1\ntotal = inputs[0] * weights[0] + inputs[1] * weights[1] + bias\noutput = total if total > 0 else 0\nprint("المجموع الموزون:", round(total, 2))\nprint("بعد التفعيل:", round(output, 2))',
          explanation: {
            ar: "(1) مدخلان رقميان. (2) وزنا أهميتهما، الثاني سالب. (3) انحياز صغير يضاف دائمًا. (4) المجموع: كل مدخل في وزنه ثم الجمع والانحياز. (5) التفعيل: إن كان المجموع موجبًا أبقه وإلا صفر. (6) طباعة المجموع. (7) طباعة الخرج. جرّب جعل الوزن الأول سالبًا ولاحظ انطفاء الخلية.",
            en: "(1) Two numeric inputs. (2) Their importance weights, second negative. (3) Small bias always added. (4) Sum: each input times its weight, then add and bias. (5) Activation: if sum positive keep it, else zero. (6) Print sum. (7) Print output. Try making the first weight negative and watch the neuron switch off.",
          },
          expectedOutput: "المجموع الموزون: 1.0\nبعد التفعيل: 1.0",
        },
        table: {
          title: {
            ar: "مفردات الشبكة العصبية ببساطة",
            en: "Neural network vocabulary simply",
          },
          headers: {
            ar: ["المصطلح", "معناه البسيط", "تشبيه"],
            en: ["Term", "Its simple meaning", "Analogy"],
          },
          rows: [
            {
              cellsAr: [
                "الوزن Weight",
                "أهمية مدخل في القرار",
                "مقبض صوت لكل مصدر",
              ],
              cellsEn: [
                "Weight",
                "An input's importance in the decision",
                "A volume knob per source",
              ],
            },
            {
              cellsAr: [
                "التفعيل Activation",
                "قرار قوة الإشارة الخارجة",
                "بوابة تفتح بقدر الدفع",
              ],
              cellsEn: [
                "Activation",
                "Deciding output signal strength",
                "A gate opening by push strength",
              ],
            },
            {
              cellsAr: [
                "التدريب Training",
                "تعديل الأوزان لتقليل الخطأ",
                "ضبط المقابض بالتجربة",
              ],
              cellsEn: [
                "Training",
                "Adjusting weights to reduce error",
                "Tuning knobs by trial",
              ],
            },
            {
              cellsAr: [
                "الذاكرة Memory",
                "ملخص ما قرئ حتى الآن",
                "ملاحظات تحملها أثناء القراءة",
              ],
              cellsEn: [
                "Memory",
                "Summary of what was read so far",
                "Notes you carry while reading",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "ذاكرة متكررة تقرأ جملة",
          en: "Recurrent memory reading a sentence",
        },
        paragraphs: {
          ar: [
            "نحاكي RNN برقم ذاكرة واحد: كل كلمة لها قيمة شعور، والذاكرة الجديدة مزيج من القديمة وقيمة الكلمة. لاحظ كيف يتراكم أثر الكلمات الإيجابية ثم يضعف مع كلمة سلبية.",
            "الشبكة الحقيقية ذاكرتها متجه مئات الأرقام وأوزانها متعلمة، لكن إيقاع خطوة بعد خطوة الذي تراه هنا هو نفسه.",
          ],
          en: [
            "We simulate an RNN with one memory number: each word has a sentiment value, and new memory is a mix of old and the word's value. Notice how positive words' effect accumulates then weakens with a negative word.",
            "A real network's memory is a vector of hundreds of numbers with learned weights, but the step-by-step rhythm you see here is the same.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'values = {"رائع": 1.0, "وسريع": 0.8, "لكن": 0.0, "بطيء": -1.0}\nmemory = 0.0\nfor word in ["رائع", "وسريع", "لكن", "بطيء"]:\n    memory = 0.6 * memory + 0.4 * values[word]\n    print(word, "الذاكرة:", round(memory, 3))',
          explanation: {
            ar: "(1) قيم شعور تعليمية للكلمات. (2) ذاكرة تبدأ صفرًا. (3) حلقة على كلمات الجملة بالترتيب. (4) ذاكرة جديدة: ستون بالمئة من القديمة وأربعون من الكلمة الحالية. (5) طباعة الكلمة والذاكرة بعدها. لاحظ بقاء أثر البداية متناقصًا، وجرّب عكس ترتيب الكلمات.",
            en: "(1) Teaching sentiment values for words. (2) Memory starts at zero. (3) Loop over sentence words in order. (4) New memory: sixty percent of old and forty of current word. (5) Print word and memory after it. Notice the beginning's fading effect; try reversing word order.",
          },
          expectedOutput:
            "رائع الذاكرة: 0.4\nوسريع الذاكرة: 0.56\nلكن الذاكرة: 0.336\nبطيء الذاكرة: -0.198",
        },
      },
      {
        title: {
          ar: "النسيان عبر جملة طويلة",
          en: "Forgetting across a long sentence",
        },
        paragraphs: {
          ar: [
            "نضع كلمة مهمة في البداية ثم كلمات محايدة كثيرة، ونراقب تقلص أثرها في الذاكرة كل خطوة. هذا هو نسيان RNN عمليًا: البداية البعيدة تذوب.",
            "بوابات LSTM تتعلم متى تحفظ ومتى تنسى فتطيل الذاكرة، لكن الانتباه في الدرس التالي يلغي الحاجة لضغط كل شيء في ذاكرة واحدة.",
          ],
          en: [
            "We put an important word at the start then many neutral words, watching its memory effect shrink each step. This is RNN forgetting practically: the distant beginning melts.",
            "LSTM gates learn when to keep and when to forget, lengthening memory, but attention next lesson removes the need to compress everything into one memory.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'memory = 1.0\nprint("البداية:", memory)\nfor step in range(1, 9):\n    memory = 0.7 * memory\n    print("بعد كلمة محايدة", step, ":", round(memory, 3))',
          explanation: {
            ar: "(1) ذاكرة ممتلئة بأثر كلمة مهمة. (2) طباعة البداية. (3) حلقة ثماني خطوات محايدة. (4) كل خطوة تبقي سبعين بالمئة فقط من الأثر. (5) طباعة الأثر المتناقص. بعد ثماني كلمات بقي أقل من ستة بالمئة؛ تخيل جملة من مئة كلمة.",
            en: "(1) Memory full of an important word's effect. (2) Print the start. (3) Loop of eight neutral steps. (4) Each step keeps only seventy percent of the effect. (5) Print the shrinking effect. After eight words under six percent remains; imagine a hundred-word sentence.",
          },
          expectedOutput:
            "البداية: 1.0\nبعد كلمة محايدة 1 : 0.7\nبعد كلمة محايدة 2 : 0.49\nبعد كلمة محايدة 3 : 0.343\nبعد كلمة محايدة 4 : 0.24\nبعد كلمة محايدة 5 : 0.168\nبعد كلمة محايدة 6 : 0.118\nبعد كلمة محايدة 7 : 0.082\nبعد كلمة محايدة 8 : 0.058",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: لماذا لا نكبر الذاكرة فقط؟",
            en: "Note: why not just enlarge memory?",
          },
          body: {
            ar: "ذاكرة أكبر تؤجل النسيان ولا تلغيه، وتدريبها أصعب. الانتباه غيّر السؤال: لماذا نضغط أصلًا إن استطعنا النظر لكل الكلمات مباشرة؟",
            en: "Bigger memory postpones forgetting, not eliminates it, and trains harder. Attention changed the question: why compress at all if we can look at all words directly?",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: شبكة عصبية لكل مشكلة صغيرة",
          en: "Mistake: a neural network for every small problem",
        },
        body: {
          ar: "بيانات قليلة ومهمة بسيطة يكفيها بايز أو TF-IDF أسرع وأوضح. العصبي يحتاج بيانات وحسابًا وتبريرًا.",
          en: "Little data and a simple task suffice with Bayes or TF-IDF, faster and clearer. Neural needs data, compute, and justification.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تدريب طويل بلا قياس اختبار",
          en: "Mistake: long training without test measurement",
        },
        body: {
          ar: "الأوزان تحفظ التدريب مع الوقت. راقب أداء الاختبار المحجوب وأوقف عند بدء تدهوره.",
          en: "Weights memorize training over time. Watch held-out test performance and stop when it starts worsening.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تسلسل طويل بـRNN بسيطة",
          en: "Mistake: long sequence with a simple RNN",
        },
        body: {
          ar: "البدايات تذوب والتدريب يصعب. للسياق الطويل فكر في LSTM أو الانتباه والمحولات.",
          en: "Beginnings melt and training hardens. For long context think LSTM or attention and transformers.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: خلية مشاعر", en: "Exercise: sentiment neuron" },
        prompt: {
          ar: "اكتب خلية بثلاثة مداخل وأوزان وانحياز وتفعيل، واطبع المجموع والخرج، ثم غيّر وزنًا ولاحظ الفرق.",
          en: "Write a neuron with three inputs, weights, bias, and activation; print sum and output, then change a weight and notice the difference.",
        },
        requirements: {
          ar: ["حلقة لجمع المداخل الموزونة.", "تفعيل يصفر السالب."],
          en: [
            "A loop summing weighted inputs.",
            "Activation zeroing negatives.",
          ],
        },
        hint: {
          ar: "zip يجمع كل مدخل بوزنه.",
          en: "zip pairs each input with its weight.",
        },
        solution: {
          language: "python",
          code: "inputs = [0.9, 0.4, 0.7]\nweights = [1.2, -0.8, 0.5]\ntotal = 0.1\nfor value, weight in zip(inputs, weights):\n    total = total + value * weight\noutput = total if total > 0 else 0\nprint(round(total, 2), round(output, 2))",
          explanation: {
            ar: "الحلقة تجمع كل مدخل مضروبًا في وزنه مع الانحياز، والتفعيل يقرر الخرج.",
            en: "The loop sums each input times its weight with bias, and activation decides output.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ذاكرة شعور جملة",
          en: "Exercise: sentence sentiment memory",
        },
        prompt: {
          ar: "حاكِ ذاكرة متكررة على جملة من خمس كلمات بقيم شعور تختارها، واطبع الذاكرة بعد كل كلمة.",
          en: "Simulate recurrent memory over a five-word sentence with sentiment values you choose, printing memory after each word.",
        },
        requirements: {
          ar: ["مزيج ذاكرة قديمة وكلمة حالية.", "كلمة سلبية واحدة على الأقل."],
          en: [
            "Mix of old memory and current word.",
            "At least one negative word.",
          ],
        },
        hint: {
          ar: "عدّل مثال ذاكرة الدرس بكلماتك وقيمك.",
          en: "Modify the lesson's memory example with your words and values.",
        },
        solution: {
          language: "python",
          code: 'values = {"ممتاز": 1.0, "وسريع": 0.7, "لكن": 0.0, "السعر": 0.1, "غالٍ": -0.9}\nmemory = 0.0\nfor word, value in values.items():\n    memory = 0.5 * memory + 0.5 * value\n    print(word, round(memory, 3))',
          explanation: {
            ar: "الذاكرة تتراكم إيجابيًا ثم تهبط عند الكلمة السلبية الأخيرة دون أن تنسى البداية كليًا.",
            en: "Memory accumulates positively then drops at the final negative word without fully forgetting the start.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الخلية أوزان ومجموع وتفعيل، والشبكة طبقات منها.",
      "التدريب تعديل أوزان متكرر لتقليل الخطأ بالبيانات.",
      "RNN تقرأ كلمة كلمة بذاكرة ملخصة لما قبلها.",
      "الذاكرة تذوب عبر التسلسل الطويل رغم بوابات LSTM.",
      "الانتباه جاء لينظر لكل الكلمات بدل ضغطها في ذاكرة.",
    ],
    takeawaysEn: [
      "A neuron is weights, sum, and activation; a network is layers of them.",
      "Training is repeated weight adjustment reducing error by data.",
      "An RNN reads word by word with summarizing memory of what came before.",
      "Memory melts across long sequences despite LSTM gates.",
      "Attention came to look at all words instead of compressing them in memory.",
    ],
    glossary: [
      {
        term: "Neuron",
        definition: {
          ar: "الخلية العصبية الاصطناعية: مداخل موزونة ومجموع وتفعيل.",
          en: "Weighted inputs, sum, and activation.",
        },
      },
      {
        term: "Weight",
        definition: {
          ar: "الوزن: أهمية مدخل في قرار الخلية.",
          en: "An input's importance in the neuron's decision.",
        },
      },
      {
        term: "Activation",
        definition: {
          ar: "التفعيل: دالة تقرر قوة إشارة الخرج.",
          en: "A function deciding output signal strength.",
        },
      },
      {
        term: "RNN",
        definition: {
          ar: "الشبكة المتكررة: تقرأ التسلسل خطوة خطوة بذاكرة.",
          en: "A network reading sequence step by step with memory.",
        },
      },
      {
        term: "LSTM",
        definition: {
          ar: "شبكة متكررة ببوابات تحكم بالحفظ والنسيان.",
          en: "A recurrent network with gates controlling keeping and forgetting.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — NLP demo: recurrent memory\nmemory = 0.0\nfor value in [1.0, 0.8, -1.0]:\n    memory = 0.6 * memory + 0.4 * value\n    print(round(memory, 3))",
    quiz: [
      {
        questionAr: "وزن مدخل في خلية صار سالبًا كبيرًا بعد التدريب. معناه؟",
        questionEn:
          "An input's weight in a neuron became large negative after training. Meaning?",
        optionsAr: [
          "هذا المدخل يدفع القرار عكسيًا بقوة",
          "المدخل معطل",
          "الخلية لا تتعلم",
          "البيانات فارغة",
        ],
        optionsEn: [
          "This input pushes the decision oppositely, strongly",
          "The input is broken",
          "The neuron is not learning",
          "Data is empty",
        ],
        answer: 0,
        explanationAr: "إشارة الوزن اتجاه التأثير وحجمه قوته.",
        explanationEn:
          "Weight sign is influence direction and size is its strength.",
      },
      {
        questionAr:
          "جملة طويلة أولها «لا» وآخرها مدح، وRNN صنفها إيجابية. تفسير محتمل؟",
        questionEn:
          "A long sentence starts with 'not' and ends with praise; an RNN classified it positive. Likely explanation?",
        optionsAr: [
          "النفي لا معنى له",
          "أثر النفي المبكر ذاب في الذاكرة عبر الكلمات الكثيرة",
          "المدح الأخير يلغي كل شيء دائمًا",
          "التصنيف عشوائي",
        ],
        optionsEn: [
          "Negation is meaningless",
          "Early negation's effect melted in memory across many words",
          "Final praise always cancels everything",
          "Classification is random",
        ],
        answer: 1,
        explanationAr: "نسيان البدايات قصور RNN المعروف مع التسلسلات الطويلة.",
        explanationEn:
          "Forgetting beginnings is RNN's known limitation with long sequences.",
      },
      {
        questionAr: "ماذا يفعل التدريب بالأوزان بالضبط؟",
        questionEn: "What exactly does training do to weights?",
        optionsAr: [
          "يكتبها يدويًا من قاموس",
          "يحذفها كلها",
          "يعدلها قليلًا مرارًا باتجاه يقلل خطأ التنبؤ على الأمثلة",
          "يجعلها متساوية دائمًا",
        ],
        optionsEn: [
          "Writes them manually from a dictionary",
          "Deletes them all",
          "Adjusts them slightly, repeatedly, in a direction reducing prediction error on examples",
          "Always makes them equal",
        ],
        answer: 2,
        explanationAr: "البيانات تشكل الأوزان بتجربة وتصحيح متكررين.",
        explanationEn: "Data shapes weights by repeated trial and correction.",
      },
      {
        questionAr: "متى تفضل بايز الساذج على شبكة عصبية؟",
        questionEn: "When do you prefer Naive Bayes over a neural network?",
        optionsAr: [
          "دائمًا بلا استثناء",
          "عند توفر ملايين الأمثلة فقط",
          "عند الحاجة لسياق طويل",
          "بيانات قليلة ومهمة بسيطة تحتاج سرعة وتفسيرًا واضحًا",
        ],
        optionsEn: [
          "Always without exception",
          "Only with millions of examples",
          "When long context is needed",
          "Little data and a simple task needing speed and clear interpretation",
        ],
        answer: 3,
        explanationAr: "الأبسط الكافي أفضل من الأعقد بلا تبرير.",
        explanationEn:
          "The simplest sufficient beats the more complex without justification.",
      },
    ],
  },
  {
    slug: "nlp-attention-mechanism",
    titleAr: "آلية الانتباه: كل كلمة تنظر إلى أخواتها (Attention Mechanism)",
    titleEn: "The attention mechanism: every word looks at its sisters",
    summaryAr:
      "الانتباه قلب النماذج الحديثة: بدل ذاكرة واحدة مضغوطة، كل كلمة تسأل بقية الكلمات كم تهمها وتأخذ مزيجًا موزونًا منها. تتعلم الاستعلام والمفتاح والقيمة بكلمات بسيطة، وتحسب انتباهًا صغيرًا بيدك وترى كيف يرتبط الضمير بمرجعه.",
    summaryEn:
      "Attention is the heart of modern models: instead of one compressed memory, each word asks other words how much they matter to it and takes a weighted mix of them. You learn query, key, and value in simple words, compute small attention by hand, and see how a pronoun links to its referent.",
    duration: "65 دقيقة",
    source: "https://jalammar.github.io/illustrated-transformer/",
    prerequisitesAr: [
      "الدرس السابق: شبكات عصبية وذاكرة RNN ونسيانها.",
      "تعرف التضمينات والمتجهات والضرب النقطي.",
    ],
    prerequisitesEn: [
      "Previous lesson: neural networks, RNN memory, and its forgetting.",
      "You know embeddings, vectors, and dot product.",
    ],
    objectivesAr: [
      "شرح الانتباه كمزيج موزون من كلمات الجملة.",
      "التمييز بين الاستعلام والمفتاح والقيمة بأدوارها.",
      "حساب درجات انتباه وأوزان تطبيعية بيدك.",
      "تفسير ارتباط ضمير بمرجعه عبر أوزان الانتباه.",
      "شرح الانتباه الذاتي ومتعدد الرؤوس ببساطة.",
    ],
    objectivesEn: [
      "Explain attention as a weighted mix of sentence words.",
      "Distinguish query, key, and value by their roles.",
      "Compute attention scores and normalized weights by hand.",
      "Interpret a pronoun linking to its referent via attention weights.",
      "Explain self-attention and multi-head simply.",
    ],
    explanationAr: [
      "الانتباه (Attention) أن تنظر كل كلمة إلى بقية كلمات جملتها وتقرر كم يهمها كل منها، ثم تأخذ مزيجًا موزونًا من معلوماتها. كلمة «هو» في «وصل المدير وهو متعب» تنتبه بقوة إلى «المدير» فتفهم مرجعها، بينما كلمات بعيدة الصلة تأخذ وزنًا ضئيلًا. لا ضغط في ذاكرة واحدة ولا نسيان للبدايات.",
      "لكل كلمة ثلاثة أدوار متعلمة: الاستعلام (Query) سؤالها «ما الذي أبحث عنه؟»، والمفتاح (Key) إعلانها «هذا ما أمثله»، والقيمة (Value) معلومتها الفعلية التي تُسلَّم. درجة انتباه كلمة لأخرى من توافق استعلام الأولى مع مفتاح الثانية، ثم تُطبَّع الدرجات أوزانًا مجموعها واحد، ويُجمع المزيج من القيم.",
      "الانتباه الذاتي (Self-Attention) هو انتباه كلمات الجملة لبعضها داخل نفس الجملة، ومتعدد الرؤوس (Multi-Head) تشغيل انتباهات متوازية بزوايا مختلفة: رأس يرتبط بالفاعل، وآخر بالمكان، وآخر بالزمن. كل الرؤوس تعمل معًا بالتوازي، وهو سر سرعة المحولات على العتاد الحديث مقارنة بتسلسل RNN خطوة خطوة.",
      "أوزان الانتباه قابلة للرسم والتفسير جزئيًا: ترى أي كلمات نظرت إليها كلمة ما. لكنها ليست شرحًا كاملًا لقرار النموذج، فلا تبالغ في تأويلها. والانتباه وحده لا يعرف ترتيب الكلمات، لذا تضاف معلومات موضعية سنراها في درس المحولات التالي.",
    ],
    explanationEn: [
      "Attention is each word looking at its sentence's other words, deciding how much each matters, then taking a weighted mix of their information. The word 'he' in 'the manager arrived and he is tired' attends strongly to 'manager', understanding its referent, while unrelated words get tiny weight. No compression into one memory and no forgetting beginnings.",
      "Each word has three learned roles: the query is its question 'what am I looking for?', the key is its announcement 'this is what I represent', and the value is its actual information delivered. A word's attention score to another comes from its query matching the other's key, then scores normalize to weights summing to one, and the mix is gathered from values.",
      "Self-attention is sentence words attending to each other within the same sentence, and multi-head is running parallel attentions from different angles: one head links to the subject, another to place, another to time. All heads work in parallel, the secret of transformers' speed on modern hardware versus RNN step-by-step sequence.",
      "Attention weights can be drawn and partially interpreted: you see which words a word looked at. But they are not a complete explanation of the model's decision, so do not over-interpret them. Attention alone does not know word order, so positional information is added, seen in the next transformers lesson.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مزيج موزون بسيط",
          en: "Start here: a simple weighted mix",
        },
        paragraphs: {
          ar: [
            "كلمة «هو» توزع اهتمامها على كلمات الجملة بأوزان مجموعها واحد، وتمثيلها الجديد مزيج موزون من قيم الكلمات. الأوزان هنا تعليمية جاهزة لترى الفكرة قبل حسابها من الاستعلام والمفاتيح.",
            "لاحظ أن الوزن الأعلى للمدير يجعل تمثيل «هو» قريبًا من معناه، وهذا حل ارتباط الضمير بمرجعه حسابيًا.",
          ],
          en: [
            "The word 'هو' (he) distributes its interest over sentence words with weights summing to one, and its new representation is a weighted mix of words' values. Weights here are ready-made for teaching so you see the idea before computing them from query and keys.",
            "Notice the highest weight for 'manager' makes 'he' representation close to its meaning—solving pronoun reference computationally.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'words = ["المدير", "وصل", "وهو", "متعب"]\nweights = [0.7, 0.1, 0.1, 0.1]\nvalues = [1.0, 0.2, 0.0, -0.6]\nmix = sum(w * v for w, v in zip(weights, values))\nfor word, weight in zip(words, weights):\n    print(word, weight)\nprint("مجموع الأوزان:", sum(weights))\nprint("المزيج:", round(mix, 2))',
          explanation: {
            ar: "(1) كلمات الجملة. (2) أوزان انتباه «هو» لها ومجموعها واحد. (3) قيم تعليمية لكل كلمة. (4) المزيج: ضرب كل وزن في قيمته والجمع. (5) حلقة على الكلمات وأوزانها. (6) طباعة كل وزن. (7) التحقق من مجموع الأوزان. (8) طباعة المزيج. جرّب رفع وزن «متعب» ولاحظ تغير المزيج.",
            en: "(1) Sentence words. (2) Attention weights of 'he' to them, summing to one. (3) Teaching values per word. (4) Mix: multiply each weight by its value and sum. (5) Loop over words and weights. (6) Print each weight. (7) Verify weights sum. (8) Print mix. Try raising 'tired' weight and watch the mix change.",
          },
          expectedOutput:
            "المدير 0.7\nوصل 0.1\nوهو 0.1\nمتعب 0.1\nمجموع الأوزان: 1.0\nالمزيج: 0.66",
        },
        table: {
          title: {
            ar: "أدوار الانتباه الثلاثة",
            en: "Attention's three roles",
          },
          headers: {
            ar: ["الدور", "سؤاله", "تشبيه مكتبة"],
            en: ["Role", "Its question", "Library analogy"],
          },
          rows: [
            {
              cellsAr: ["الاستعلام Query", "ما الذي أبحث عنه؟", "سؤالك للموظف"],
              cellsEn: [
                "Query",
                "What am I looking for?",
                "Your question to the clerk",
              ],
            },
            {
              cellsAr: [
                "المفتاح Key",
                "ما الذي أمثله؟",
                "عنوان الكتاب على الرف",
              ],
              cellsEn: [
                "Key",
                "What do I represent?",
                "Book title on the shelf",
              ],
            },
            {
              cellsAr: [
                "القيمة Value",
                "ما معلومتي الفعلية؟",
                "محتوى الكتاب نفسه",
              ],
              cellsEn: [
                "Value",
                "What is my actual information?",
                "The book's content itself",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "من الدرجات إلى أوزان مطبعة",
          en: "From scores to normalized weights",
        },
        paragraphs: {
          ar: [
            "درجات توافق الاستعلام مع المفاتيح أرقام خام قد تكون سالبة أو كبيرة؛ نحوّلها أوزانًا موجبة مجموعها واحد بدالة softmax: نرفع كل درجة أسًا طبيعيًا ونقسم على المجموع، فتكبر حصة الأعلى توافقًا.",
            "هذا التطبيع يجعل الانتباه توزيع اهتمام عادلًا قابلًا للمقارنة، وهو نفس softmax الذي يحول درجات التصنيف احتمالات.",
          ],
          en: [
            "Query-key matching scores are raw numbers, possibly negative or large; we convert them to positive weights summing to one with softmax: exponentiate each score and divide by the total, so the highest match's share grows.",
            "This normalization makes attention a fair interest distribution, the same softmax turning classification scores into probabilities.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import math\nscores = {"المدير": 2.0, "وصل": 0.5, "متعب": 0.0}\nexps = {word: math.exp(score) for word, score in scores.items()}\ntotal = sum(exps.values())\nfor word, value in exps.items():\n    print(word, round(value / total, 3))',
          explanation: {
            ar: "(1) استيراد math للدالة الأسية. (2) درجات توافق خام. (3) رفع كل درجة أسًا طبيعيًا بقاموس مختصر. (4) مجموع الأسس. (5) حلقة على الكلمات. (6) طباعة وزن كل كلمة: أسها على المجموع. لاحظ أن درجة المدير الأعلى أخذت الحصة الكبرى وأن المجموع واحد.",
            en: "(1) Import math for the exponential. (2) Raw matching scores. (3) Exponentiate each score with a dictionary comprehension. (4) Sum of exponentials. (5) Loop over words. (6) Print each word's weight: its exponential over total. Notice the manager's highest score took the largest share and the sum is one.",
          },
          expectedOutput: "المدير 0.736\nوصل 0.164\nمتعب 0.1",
        },
      },
      {
        title: {
          ar: "انتباه ذاتي: كل كلمة تنظر للجميع",
          en: "Self-attention: every word looks at everyone",
        },
        paragraphs: {
          ar: [
            "في الانتباه الذاتي كل كلمة تستعلم عن كل كلمة بما فيها نفسها، فنحصل على مصفوفة أوزان: صف لكل كلمة ناظرة وعمود لكل كلمة منظورة. نمثلها هنا بأوزان تعليمية جاهزة ونطبعها صفوفًا.",
            "رسم هذه المصفوفة خريطة حرارية يكشف روابط لغوية: ضمير بمرجعه، وفعل بفاعله، وصفة بموصوفها، وإن بقي التفسير جزئيًا.",
          ],
          en: [
            "In self-attention each word queries every word including itself, giving a weight matrix: a row per looking word and column per looked-at word. We represent it here with ready teaching weights and print rows.",
            "Drawing this matrix as a heatmap reveals linguistic links: pronoun to referent, verb to subject, adjective to noun—though interpretation remains partial.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'words = ["المدير", "وصل", "وهو", "متعب"]\nattention = [\n    [0.6, 0.3, 0.05, 0.05],\n    [0.5, 0.4, 0.05, 0.05],\n    [0.7, 0.1, 0.1, 0.1],\n    [0.4, 0.1, 0.3, 0.2],\n]\nfor word, row in zip(words, attention):\n    print(word, "ينتبه إلى:", row, "المجموع:", round(sum(row), 2))',
          explanation: {
            ar: "(1) كلمات الجملة. (2) مصفوفة أوزان تعليمية: كل صف توزيع انتباه كلمة. (6) حلقة تربط كل كلمة بصفها. (7) طباعة الصف ومجموعه المتحقق واحدًا. اقرأ صف «وهو» ولاحظ أعلى وزن عند «المدير».",
            en: "(1) Sentence words. (2) Teaching weight matrix: each row is a word's attention distribution. (6) Loop pairing each word with its row. (7) Print row and its verified sum of one. Read the 'he' row and notice the highest weight at 'manager'.",
          },
          expectedOutput:
            "المدير ينتبه إلى: [0.6, 0.3, 0.05, 0.05] المجموع: 1.0\nوصل ينتبه إلى: [0.5, 0.4, 0.05, 0.05] المجموع: 1.0\nوهو ينتبه إلى: [0.7, 0.1, 0.1, 0.1] المجموع: 1.0\nمتعب ينتبه إلى: [0.4, 0.1, 0.3, 0.2] المجموع: 1.0",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: التوازي سر السرعة",
            en: "Tip: parallelism is the speed secret",
          },
          body: {
            ar: "RNN تنتظر كل كلمة ما قبلها، والانتباه يحسب كل الكلمات معًا على معالج رسومي. هذا التوازي مكّن تدريب نماذج ضخمة على نصوص هائلة.",
            en: "An RNN waits each word for its predecessor; attention computes all words together on a graphics processor. This parallelism enabled training huge models on enormous texts.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار أوزان الانتباه شرحًا كاملًا",
          en: "Mistake: treating attention weights as full explanation",
        },
        body: {
          ar: "الأوزان تلميح لما نظر إليه النموذج لا برهان سبب قراره. استخدمها للاستكشاف لا للجزم.",
          en: "Weights hint at what the model looked at, not proof of its decision reason. Use them for exploration, not certainty.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان أن الانتباه لا يعرف الترتيب",
          en: "Mistake: forgetting attention does not know order",
        },
        body: {
          ar: "بلا معلومات موضعية «الكلب عض الرجل» كعكسها عند الانتباه. المحولات تضيف ترميز الموضع حلًا.",
          en: "Without positional information, 'dog bit man' equals its reverse to attention. Transformers add position encoding as the solution.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: انتباه لكل شيء في نص هائل بلا حساب كلفة",
          en: "Mistake: attending to everything in huge text without cost accounting",
        },
        body: {
          ar: "كلفة الانتباه تنمو تربيعيًا مع طول النص؛ نصوص طويلة جدًا تحتاج حلولًا خاصة وميزانية حساب.",
          en: "Attention cost grows quadratically with text length; very long texts need special solutions and compute budget.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أوزان من درجات",
          en: "Exercise: weights from scores",
        },
        prompt: {
          ar: "بدرجات توافق من عندك لأربع كلمات، احسب أوزان softmax واطبعها وتحقق أن مجموعها واحد.",
          en: "With your own matching scores for four words, compute softmax weights, print them, and verify they sum to one.",
        },
        requirements: {
          ar: ["استخدم math.exp.", "اطبع المجموع في النهاية."],
          en: ["Use math.exp.", "Print the sum at the end."],
        },
        hint: {
          ar: "عدّل مثال الدرس بدرجاتك وكلماتك.",
          en: "Modify the lesson example with your scores and words.",
        },
        solution: {
          language: "python",
          code: 'import math\nscores = {"الكتاب": 1.5, "على": -0.5, "الطاولة": 1.0, "أمس": 0.0}\nexps = {w: math.exp(s) for w, s in scores.items()}\ntotal = sum(exps.values())\nweights = {w: round(v / total, 3) for w, v in exps.items()}\nprint(weights)\nprint("المجموع:", round(sum(weights.values()), 3))',
          explanation: {
            ar: "الأسس تحول الدرجات موجبة، والقسمة على المجموع توزع الاهتمام حصصًا مجموعها واحد.",
            en: "Exponentials make scores positive, and dividing by total distributes interest into shares summing to one.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مزيج قيم موزون",
          en: "Exercise: weighted value mix",
        },
        prompt: {
          ar: "بأوزان انتباه وقيم تعليمية لثلاث كلمات، احسب المزيج واشرح أي كلمة أثرت أكثر ولماذا.",
          en: "With attention weights and teaching values for three words, compute the mix and explain which word influenced most and why.",
        },
        requirements: {
          ar: ["أوزان مجموعها واحد.", "تعليق في الشيفرة يشرح الأثر الأكبر."],
          en: [
            "Weights summing to one.",
            "A code comment explaining the biggest influence.",
          ],
        },
        hint: {
          ar: "الأثر الأكبر لصاحب الوزن الأعلى غالبًا.",
          en: "Biggest influence usually belongs to the highest weight.",
        },
        solution: {
          language: "python",
          code: 'words = ["الطالب", "كتب", "الدرس"]\nweights = [0.2, 0.3, 0.5]\nvalues = [0.5, 0.8, 1.0]\n# الدرس أثره أكبر لأن وزنه الأعلى وقيمته الأعلى\nmix = sum(w * v for w, v in zip(weights, values))\nfor word, weight in zip(words, weights):\n    print(word, weight)\nprint("المزيج:", round(mix, 2))',
          explanation: {
            ar: "المزيج مجموع الوزن في القيمة، وكلمة الدرس تهيمن بوزنها وقيمتها الأعليين.",
            en: "The mix sums weight times value, and 'الدرس' dominates with highest weight and value.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الانتباه مزيج موزون من كلمات الجملة لكل كلمة.",
      "استعلام يبحث ومفتاح يعلن وقيمة تسلم المعلومة.",
      "softmax يحول الدرجات أوزانًا مجموعها واحد.",
      "متعدد الرؤوس انتباهات متوازية بزوايا مختلفة.",
      "لا ذاكرة مضغوطة ولا نسيان بدايات، والتوازي سرعة.",
    ],
    takeawaysEn: [
      "Attention is a weighted mix of sentence words for each word.",
      "Query searches, key announces, value delivers information.",
      "Softmax turns scores into weights summing to one.",
      "Multi-head is parallel attentions from different angles.",
      "No compressed memory, no forgetting beginnings, and parallelism is speed.",
    ],
    glossary: [
      {
        term: "Attention",
        definition: {
          ar: "الانتباه: توزيع اهتمام كلمة على بقية الكلمات وأخذ مزيج موزون.",
          en: "Distributing a word's interest over other words and taking a weighted mix.",
        },
      },
      {
        term: "Query / Key / Value",
        definition: {
          ar: "الاستعلام والمفتاح والقيمة: أدوار البحث والإعلان والتسليم في الانتباه.",
          en: "Search, announcement, and delivery roles in attention.",
        },
      },
      {
        term: "Self-attention",
        definition: {
          ar: "الانتباه الذاتي: انتباه كلمات الجملة لبعضها داخلها.",
          en: "Sentence words attending to each other within it.",
        },
      },
      {
        term: "Multi-head attention",
        definition: {
          ar: "الانتباه متعدد الرؤوس: انتباهات متوازية بزوايا مختلفة.",
          en: "Parallel attentions from different angles.",
        },
      },
      {
        term: "Softmax",
        definition: {
          ar: "دالة تحول الدرجات الخام أوزانًا موجبة مجموعها واحد.",
          en: "A function turning raw scores into positive weights summing to one.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — NLP demo: attention weights\nimport math\nscores = [2.0, 0.5, 0.0]\nexps = [math.exp(s) for s in scores]\nprint([round(e / sum(exps), 3) for e in exps])",
    quiz: [
      {
        questionAr: "كلمة «هو» أخذت وزن انتباه عاليًا عند «المدير». ماذا يعني؟",
        questionEn:
          "The word 'he' got high attention weight at 'manager'. What does it mean?",
        optionsAr: [
          "تمثيلها الجديد يأخذ معظم معلومته من المدير فيرتبط بمرجعه",
          "حذفت كلمة المدير",
          "الجملة انتهت",
          "الوزن خطأ حسابي",
        ],
        optionsEn: [
          "Its new representation takes most information from manager, linking to its referent",
          "Manager word was deleted",
          "Sentence ended",
          "Weight is a calculation error",
        ],
        answer: 0,
        explanationAr: "المزيج الموزون يجعل الضمير يحمل معنى مرجعه.",
        explanationEn:
          "The weighted mix makes the pronoun carry its referent's meaning.",
      },
      {
        questionAr: "ما الفرق بين المفتاح والقيمة؟",
        questionEn: "What is the difference between key and value?",
        optionsAr: [
          "لا فرق إطلاقًا",
          "المفتاح يعلن ما تمثله الكلمة للمطابقة، والقيمة معلومتها المسلمة في المزيج",
          "المفتاح رقم والقيمة حرف",
          "القيمة للبحث والمفتاح للتسليم",
        ],
        optionsEn: [
          "No difference at all",
          "Key announces what the word represents for matching; value is its information delivered in the mix",
          "Key is a number, value a letter",
          "Value searches, key delivers",
        ],
        answer: 1,
        explanationAr: "المطابقة بالمفاتيح والتجميع من القيم.",
        explanationEn: "Matching uses keys; gathering uses values.",
      },
      {
        questionAr: "لماذا تتفوق المحولات سرعة تدريب على RNN؟",
        questionEn: "Why do transformers outpace RNNs in training speed?",
        optionsAr: [
          "لأنها أصغر دائمًا",
          "لأنها لا تستخدم بيانات",
          "الانتباه يحسب كل الكلمات بالتوازي بدل انتظار كل كلمة ما قبلها",
          "لأنها بلا أوزان",
        ],
        optionsEn: [
          "Because they are always smaller",
          "Because they use no data",
          "Attention computes all words in parallel instead of each waiting for its predecessor",
          "Because they have no weights",
        ],
        answer: 2,
        explanationAr: "التوازي يستغل المعالجات الرسومية بكفاءة عالية.",
        explanationEn:
          "Parallelism exploits graphics processors highly efficiently.",
      },
      {
        questionAr:
          "انتباه بلا معلومات موضعية يعامل «الكلب عض الرجل» وعكسها كيف؟",
        questionEn:
          "Attention without positional information treats 'dog bit man' and its reverse how?",
        optionsAr: [
          "يميز الفاعل تلقائيًا",
          "يرفض الجملتين",
          "يترجم إحداهما",
          "متشابهتين لأنه لا يعرف ترتيب الكلمات أصلًا",
        ],
        optionsEn: [
          "It distinguishes subject automatically",
          "It rejects both sentences",
          "It translates one of them",
          "Similarly, because it does not know word order at all",
        ],
        answer: 3,
        explanationAr: "الترتيب يجب أن يُضاف صراحة بترميز موضعي.",
        explanationEn:
          "Order must be added explicitly with positional encoding.",
      },
    ],
  },
  {
    slug: "nlp-transformers-bert-gpt",
    titleAr:
      "المحولات: BERT وGPT والتدريب المسبق والضبط (Transformers, BERT, and GPT)",
    titleEn: "Transformers: BERT, GPT, pretraining, and fine-tuning",
    summaryAr:
      "تجميع كل ما سبق في معمارية المحولات التي غيّرت المجال: تضمينات ومواضع وانتباه متعدد الرؤوس وطبقات مكدسة. تفرق بين مشفر BERT القارئ ومفكك GPT المولد، وبين التدريب المسبق على نصوص هائلة والضبط على مهمتك الصغيرة، وتبني محاكاة توليد كلمة كلمة.",
    summaryEn:
      "Assembling everything before into the transformer architecture that changed the field: embeddings, positions, multi-head attention, and stacked layers. You distinguish BERT's reading encoder from GPT's generating decoder, and pretraining on huge texts from fine-tuning on your small task, building a word-by-word generation simulation.",
    duration: "70 دقيقة",
    source: "https://arxiv.org/abs/1706.03762",
    prerequisitesAr: [
      "الدروس السابقة: تضمينات وشبكات عصبية وآلية انتباه.",
      "تعرف التقطيع بأجزاء الكلمات والتنبؤ بالكلمة التالية.",
    ],
    prerequisitesEn: [
      "Previous lessons: embeddings, neural networks, and attention.",
      "You know subword tokenization and next-word prediction.",
    ],
    objectivesAr: [
      "رسم مكونات المحول: تضمين وموضع وانتباه وطبقات.",
      "التمييز بين المشفر والمفكك ومهام كل منهما.",
      "شرح التدريب المسبق والضبط الدقيق والفرق بينهما.",
      "محاكاة توليد نص كلمة كلمة باحتمالات.",
      "اختيار عائلة نموذج تناسب مهمتك: فهم أم توليد.",
    ],
    objectivesEn: [
      "Sketch transformer components: embedding, position, attention, layers.",
      "Distinguish encoder and decoder and each one's tasks.",
      "Explain pretraining and fine-tuning and their difference.",
      "Simulate text generation word by word with probabilities.",
      "Choose a model family fitting your task: understanding or generation.",
    ],
    explanationAr: [
      "المحول (Transformer) معمارية قدمتها ورقة «الانتباه هو كل ما تحتاجه» عام 2017: رموز أجزاء كلمات تتحول تضمينات، تضاف معلومات موضع (Positional Encoding) تعلم النموذج ترتيب كل رمز، ثم طبقات مكدسة من انتباه متعدد الرؤوس وشبكات صغيرة، كل طبقة تنقح تمثيل كل كلمة بسياقها الكامل. لا تكرار تسلسلي ولا ذاكرة مضغوطة.",
      "المشفر (Encoder) يقرأ النص كله دفعة واحدة ويفهمه: كل كلمة تنظر يمينًا ويسارًا. BERT نموذج مشفر تدرب بإخفاء كلمات وتخمينها من سياقها الثنائي، فيبرع في التصنيف واستخراج الكيانات والإجابة الاستخراجية. المفكك (Decoder) يولد رمزًا بعد رمز ناظرًا لما سبقه فقط، وGPT نموذج مفكك تدرب على التنبؤ بالرمز التالي فيبرع في المحادثة والكتابة والبرمجة.",
      "التدريب المسبق (Pretraining) تعليم النموذج اللغة عمومًا من نصوص هائلة بمهمة ذاتية كالتنبؤ بالتالي أو تخمين المخفي، بلا وسوم بشرية. الضبط الدقيق (Fine-tuning) تدريب إضافي صغير على بيانات مهمتك الموسومة ليخصص النموذج العام لمهمتك. بهذا لا تبدأ من الصفر: تستعير فهم لغة جاهزًا وتضيف تخصصك القليل.",
      "حجم النموذج يقاس بمعاملاته (Parameters) وهي أوزانه المتعلمة، من ملايين إلى مئات المليارات. الأكبر أقدر غالبًا وأغلى حسابًا وذاكرة وزمنًا. اختيارك العملي: مهمة فهم وتصنيف بنموذج مشفر مضبوط، ومهمة توليد ومحادثة بنموذج مفكك، مع مراعاة العربية في بيانات تدريب النموذج ودعمه رموزها بكفاءة.",
    ],
    explanationEn: [
      "The transformer is an architecture introduced by the 2017 paper 'Attention Is All You Need': subword tokens become embeddings, positional encoding is added teaching the model each token's order, then stacked layers of multi-head attention and small networks, each layer refining every word's representation with its full context. No sequential recurrence and no compressed memory.",
      "The encoder reads the whole text at once and understands it: each word looks right and left. BERT is an encoder model trained by masking words and guessing them from bidirectional context, excelling at classification, entity extraction, and extractive answering. The decoder generates token after token looking only at what preceded; GPT is a decoder model trained on next-token prediction, excelling at conversation, writing, and programming.",
      "Pretraining teaches the model language generally from huge texts with a self-task like next prediction or masked guessing, without human labels. Fine-tuning is small additional training on your task's labeled data, specializing the general model for your task. Thus you do not start from zero: you borrow ready language understanding and add your small specialization.",
      "Model size is measured by parameters—its learned weights—from millions to hundreds of billions. Bigger is usually more capable and costlier in compute, memory, and time. Your practical choice: understanding and classification tasks with a fine-tuned encoder model, generation and conversation with a decoder model, considering Arabic in the model's training data and efficient support of its tokens.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: توليد كلمة كلمة",
          en: "Start here: generating word by word",
        },
        paragraphs: {
          ar: [
            "نحاكي مفككًا صغيرًا: عند كل خطوة احتمالات للكلمة التالية، نختار الأعلى ونضيفها ونكرر. النماذج الحقيقية احتمالاتها من محول ضخم واختيارها أذكى من الأعلى دائمًا، لكن إيقاع رمز بعد رمز هو نفسه.",
            "لاحظ أن كل كلمة مولدة تصبح جزءًا من السياق للخطوة التالية، فخطأ مبكر قد يجر أخطاء لاحقة، وهو أصل هلوسة النماذج التوليدية أحيانًا.",
          ],
          en: [
            "We simulate a small decoder: at each step probabilities for the next word, choose the highest, append it, repeat. Real models' probabilities come from a huge transformer and their choice is smarter than always highest, but the token-after-token rhythm is the same.",
            "Notice each generated word becomes part of context for the next step, so an early error may drag later errors—the origin of generative models' occasional hallucination.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'options = {\n    "الذكاء": [("الاصطناعي", 0.8), ("البشري", 0.2)],\n    "الاصطناعي": [("يغير", 0.7), ("يتطور", 0.3)],\n    "يغير": [("العالم", 0.9), ("التعليم", 0.1)],\n}\ntext = ["الذكاء"]\nfor step in range(3):\n    candidates = options[text[-1]]\n    best = max(candidates, key=lambda item: item[1])\n    text.append(best[0])\n    print(" ".join(text))',
          explanation: {
            ar: "(1) قاموس خيارات: كل كلمة ومرشحات تاليتها باحتمالاتها. (5) نبدأ بكلمة بذرة في قائمة. (6) ثلاث خطوات توليد. (7) مرشحات آخر كلمة مولدة. (8) اختيار الأعلى احتمالًا؛ lambda دالة صغيرة مؤقتة تخبر max أن يقارن بالاحتمال. (9) إضافة الكلمة المختارة للنص. (10) طباعة النص النامي. جرّب تغيير الاحتمالات ولاحظ مسارًا آخر.",
            en: "(1) Options dictionary: each word and its next candidates with probabilities. (5) Start with a seed word in a list. (6) Three generation steps. (7) Candidates of the last generated word. (8) Choose highest probability; lambda is a small temporary function telling max to compare by probability. (9) Append chosen word to text. (10) Print growing text. Try changing probabilities and watch another path.",
          },
          expectedOutput:
            "الذكاء الاصطناعي\nالذكاء الاصطناعي يغير\nالذكاء الاصطناعي يغير العالم",
        },
        table: {
          title: {
            ar: "مشفر أم مفكك لمهمتك؟",
            en: "Encoder or decoder for your task?",
          },
          headers: {
            ar: ["المهمة", "العائلة الأنسب", "مثال نموذج"],
            en: ["Task", "Fitting family", "Model example"],
          },
          rows: [
            {
              cellsAr: [
                "تصنيف مشاعر وموضوعات",
                "مشفر مضبوط",
                "BERT وأشباهه العربية",
              ],
              cellsEn: [
                "Sentiment and topic classification",
                "Fine-tuned encoder",
                "BERT and Arabic variants",
              ],
            },
            {
              cellsAr: [
                "استخراج أسماء وتواريخ",
                "مشفر مضبوط",
                "BERT للوسم التسلسلي",
              ],
              cellsEn: [
                "Extracting names and dates",
                "Fine-tuned encoder",
                "BERT for sequence labeling",
              ],
            },
            {
              cellsAr: ["محادثة وكتابة وتلخيص توليدي", "مفكك", "GPT وأشباهه"],
              cellsEn: [
                "Conversation, writing, generative summary",
                "Decoder",
                "GPT and variants",
              ],
            },
            {
              cellsAr: [
                "ترجمة",
                "مشفر ومفكك معًا أو مفكك حديث",
                "نماذج ترجمة ومحولات كاملة",
              ],
              cellsEn: [
                "Translation",
                "Encoder-decoder together or modern decoder",
                "Translation models and full transformers",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "إخفاء وتخمين: تدريب المشفر",
          en: "Mask and guess: encoder training",
        },
        paragraphs: {
          ar: [
            "نحاكي تدريب BERT: نخفي كلمة من جملة ونخمنها من سياقها يمينًا ويسارًا بمرشحات واحتمالات. النموذج يتعلم اللغة من ملايين الجمل بهذه اللعبة دون وسوم بشرية.",
            "السياق الثنائي قوة المشفر في الفهم: كلمة مخفية تحسمها كلمات قبلها وبعدها معًا، عكس المفكك الذي يرى السابق فقط.",
          ],
          en: [
            "We simulate BERT training: mask a word from a sentence and guess it from right and left context with candidates and probabilities. The model learns language from millions of sentences by this game without human labels.",
            "Bidirectional context is the encoder's understanding strength: a masked word is decided by words before and after together, unlike the decoder seeing only the past.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'sentence = ["الطالب", "[مخفي]", "الدرس", "بجد"]\ncandidates = [("كتب", 0.75), ("شرب", 0.15), ("نام", 0.10)]\nbest = max(candidates, key=lambda item: item[1])\nsentence[1] = best[0]\nprint(" ".join(sentence))\nprint("التخمين:", best[0], "باحتمال", best[1])',
          explanation: {
            ar: "(1) جملة فيها كلمة مخفية. (2) مرشحات التخمين باحتمالات تعليمية. (3) اختيار الأعلى احتمالًا. (4) وضع التخمين مكان المخفي. (5) طباعة الجملة المكتملة. (6) طباعة التخمين واحتماله. فكّر: أي كلمات السياق رجحت «كتب» على «شرب»؟",
            en: "(1) A sentence with a masked word. (2) Guess candidates with teaching probabilities. (3) Choose highest probability. (4) Put guess in masked place. (5) Print completed sentence. (6) Print guess and probability. Think: which context words favored 'wrote' over 'drank'?",
          },
          expectedOutput: "الطالب كتب الدرس بجد\nالتخمين: كتب باحتمال 0.75",
        },
      },
      {
        title: {
          ar: "من عام إلى متخصص: الضبط الدقيق",
          en: "From general to specialist: fine-tuning",
        },
        paragraphs: {
          ar: [
            "نموذج مدرب مسبقًا يعرف اللغة عمومًا، ونضبطه بأمثلة مهمتك القليلة فيتعلم فئاتك. نمثلها بدرجات عامة تتحرك نحو مهمة مشاعر بعد أمثلة موسومة، لترى فكرة التخصص لا تفاصيل التدريب.",
            "الضبط الجيد يحتاج أمثلة موسومة نظيفة وتقييمًا محجوبًا، ويراقب ألا ينسى النموذج لغته العامة أو يحفظ أمثلتك القليلة.",
          ],
          en: [
            "A pretrained model knows language generally, and we fine-tune it with your task's few examples so it learns your classes. We represent it with general scores moving toward a sentiment task after labeled examples, to see the specialization idea, not training details.",
            "Good fine-tuning needs clean labeled examples and held-out evaluation, watching the model neither forgets its general language nor memorizes your few examples.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'scores = {"إيجابي": 0.5, "سلبي": 0.5}\nexamples = [("رائع", "إيجابي"), ("ممتاز", "إيجابي"), ("سيئ", "سلبي")]\nfor word, label in examples:\n    scores[label] = scores[label] + 0.1\n    print(word, label, scores)\nprint("بعد الضبط يميل النموذج لفئات مهمتك")',
          explanation: {
            ar: "(1) درجات بداية متعادلة قبل التخصص. (2) أمثلة موسومة من مهمتك. (3) حلقة على الأمثلة. (4) رفع درجة فئة المثال قليلًا محاكاة للتعلم. (5) طباعة التحرك بعد كل مثال. (6) ملاحظة التخصص. التدريب الحقيقي يعدل ملايين الأوزان لا درجتين، والاتجاه نفسه.",
            en: "(1) Equal starting scores before specialization. (2) Labeled examples from your task. (3) Loop over examples. (4) Raise the example's class score slightly, simulating learning. (5) Print movement after each example. (6) Note specialization. Real training adjusts millions of weights, not two scores; direction is the same.",
          },
          expectedOutput:
            "رائع إيجابي {'إيجابي': 0.6, 'سلبي': 0.5}\nممتاز إيجابي {'إيجابي': 0.7, 'سلبي': 0.5}\nسيئ سلبي {'إيجابي': 0.7, 'سلبي': 0.6}\nبعد الضبط يميل النموذج لفئات مهمتك",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: العربية في النموذج الجاهز",
            en: "Note: Arabic in the ready model",
          },
          body: {
            ar: "قبل اختيار نموذج جاهز اسأل: هل تدرب على عربية كافية؟ وهل مقطّعه يجزئ العربية بكفاءة أم يفتتها رموزًا كثيرة مكلفة؟ نماذج عربية متخصصة قد تتفوق على عالمية أكبر.",
            en: "Before choosing a ready model ask: was it trained on enough Arabic? Does its tokenizer split Arabic efficiently or shatter it into many costly tokens? Specialized Arabic models may beat larger global ones.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أكبر نموذج لكل مهمة",
          en: "Mistake: biggest model for every task",
        },
        body: {
          ar: "تصنيف بسيط قد يحله مشفر صغير مضبوط أرخص وأسرع وأدق من عملاق توليدي. ابدأ بالأصغر الكافي وقس.",
          en: "Simple classification may be solved by a small fine-tuned encoder cheaper, faster, and more accurate than a generative giant. Start smallest sufficient and measure.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ضبط بلا تقييم محجوب",
          en: "Mistake: fine-tuning without held-out evaluation",
        },
        body: {
          ar: "النموذج قد يحفظ أمثلتك القليلة. احجب اختبارًا وقارن قبل الضبط وبعده بصدق.",
          en: "The model may memorize your few examples. Hold out a test and honestly compare before and after fine-tuning.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تصديق التوليد كحقيقة",
          en: "Mistake: believing generation as truth",
        },
        body: {
          ar: "المفكك يولد الأرجح لغويًا لا الأصدق واقعيًا، وقد يهلوس بثقة. تحقق من الحقائق بمصادر خارجية.",
          en: "The decoder generates the linguistically likeliest, not the factually truest, and may hallucinate confidently. Verify facts with external sources.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مولد بذرة مختلفة",
          en: "Exercise: generator with different seed",
        },
        prompt: {
          ar: "عدّل محاكاة التوليد لتبدأ بكلمة مختلفة وخيارات من عندك، وولّد أربع كلمات واطبع النمو تدريجيًا.",
          en: "Modify the generation simulation to start with a different word and your own options, generate four words, and print growth gradually.",
        },
        requirements: {
          ar: ["قاموس خيارات باحتمالات.", "اختيار الأعلى كل خطوة."],
          en: [
            "Options dictionary with probabilities.",
            "Choose highest each step.",
          ],
        },
        hint: {
          ar: "انسخ مثال الدرس وبدّل البذرة والخيارات.",
          en: "Copy the lesson example and swap seed and options.",
        },
        solution: {
          language: "python",
          code: 'options = {\n    "أحب": [("البرمجة", 0.6), ("القهوة", 0.4)],\n    "البرمجة": [("والتعلم", 0.7), ("والعمل", 0.3)],\n    "والتعلم": [("المستمر", 0.8), ("السريع", 0.2)],\n    "المستمر": [("ينجح", 0.9), ("يتعب", 0.1)],\n}\ntext = ["أحب"]\nfor step in range(4):\n    best = max(options[text[-1]], key=lambda item: item[1])\n    text.append(best[0])\n    print(" ".join(text))',
          explanation: {
            ar: "كل خطوة تختار الأعلى احتمالًا بعد آخر كلمة، فينمو النص رمزًا رمزًا كالمفكك.",
            en: "Each step chooses the highest probability after the last word, so text grows token by token like a decoder.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختيار عائلة نموذج",
          en: "Exercise: choosing a model family",
        },
        prompt: {
          ar: "اكتب قاموسًا يربط أربع مهام بعائلة النموذج الأنسب وسببًا قصيرًا، واطبعه سطرًا سطرًا.",
          en: "Write a dictionary mapping four tasks to the fitting model family with a short reason, and print it line by line.",
        },
        requirements: {
          ar: ["مهمتا فهم ومهمتا توليد.", "سبب واحد لكل اختيار."],
          en: [
            "Two understanding and two generation tasks.",
            "One reason per choice.",
          ],
        },
        hint: {
          ar: "ارجع لجدول قرار الدرس.",
          en: "Refer to the lesson's decision table.",
        },
        solution: {
          language: "python",
          code: 'choices = {\n    "تصنيف شكاوى": "مشفر مضبوط: يقرأ النص كله ويصنف",\n    "استخراج أرقام طلبات": "مشفر مضبوط: يوسم كل رمز",\n    "روبوت محادثة": "مفكك: يولد الرد رمزًا رمزًا",\n    "كتابة وصف منتج": "مفكك: يولد نصًا جديدًا",\n}\nfor task, choice in choices.items():\n    print(task, "=>", choice)',
          explanation: {
            ar: "كل مهمة فهم ذهبت لمشفر وكل توليد لمفكك، مع سبب القرار ظاهرًا.",
            en: "Each understanding task went to an encoder and each generation to a decoder, with decision reason visible.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المحول تضمينات ومواضع وانتباه متعدد الرؤوس وطبقات.",
      "المشفر يفهم بسياق ثنائي، والمفكك يولد رمزًا رمزًا.",
      "BERT مشفر إخفاء وتخمين، وGPT مفكك تنبؤ بالتالي.",
      "التدريب المسبق لغة عامة والضبط تخصص بمهمتك.",
      "الأكبر أقدر وأغلى؛ اختر الأصغر الكافي وقس.",
    ],
    takeawaysEn: [
      "The transformer is embeddings, positions, multi-head attention, and layers.",
      "Encoder understands with bidirectional context; decoder generates token by token.",
      "BERT is a mask-and-guess encoder; GPT is a next-prediction decoder.",
      "Pretraining is general language; fine-tuning is your task specialization.",
      "Bigger is more capable and costlier; choose smallest sufficient and measure.",
    ],
    glossary: [
      {
        term: "Transformer",
        definition: {
          ar: "المحول: معمارية انتباه متعدد الرؤوس وطبقات مكدسة.",
          en: "An architecture of multi-head attention and stacked layers.",
        },
      },
      {
        term: "Encoder / Decoder",
        definition: {
          ar: "المشفر يفهم النص كله، والمفكك يولد رمزًا بعد رمز.",
          en: "Encoder understands whole text; decoder generates token after token.",
        },
      },
      {
        term: "Pretraining",
        definition: {
          ar: "التدريب المسبق: تعليم اللغة عمومًا من نصوص هائلة بلا وسوم.",
          en: "Teaching general language from huge texts without labels.",
        },
      },
      {
        term: "Fine-tuning",
        definition: {
          ar: "الضبط الدقيق: تدريب إضافي صغير على بيانات مهمتك الموسومة.",
          en: "Small additional training on your task's labeled data.",
        },
      },
      {
        term: "Parameters",
        definition: {
          ar: "المعاملات: أوزان النموذج المتعلمة وقياس حجمه.",
          en: "The model's learned weights and size measure.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — NLP demo: masked word guess\ncandidates = [("كتب", 0.75), ("شرب", 0.15), ("نام", 0.10)]\nbest = max(candidates, key=lambda item: item[1])\nprint("الطالب", best[0], "الدرس")',
    quiz: [
      {
        questionAr:
          "مهمتك تصنيف شكاوى عربية ببيانات موسومة قليلة. البداية الأنسب؟",
        questionEn:
          "Your task is classifying Arabic complaints with little labeled data. Best start?",
        optionsAr: [
          "مشفر عربي مدرب مسبقًا تضبطه على بياناتك وتقيمه محجوبًا",
          "تدريب محول ضخم من الصفر",
          "حذف البيانات الموسومة",
          "مفكك توليدي بلا تقييم",
        ],
        optionsEn: [
          "A pretrained Arabic encoder fine-tuned on your data and evaluated held-out",
          "Train a huge transformer from zero",
          "Delete labeled data",
          "Generative decoder without evaluation",
        ],
        answer: 0,
        explanationAr:
          "التدريب المسبق يستعير فهم اللغة والضبط يخصصه لقليل بياناتك.",
        explanationEn:
          "Pretraining borrows language understanding and fine-tuning specializes it to your little data.",
      },
      {
        questionAr: "لماذا يحتاج المحول ترميز موضع؟",
        questionEn: "Why does the transformer need positional encoding?",
        optionsAr: [
          "لزيادة عدد المعاملات فقط",
          "لأن الانتباه وحده لا يعرف ترتيب الرموز في الجملة",
          "لترجمة الرموز",
          "لحذف كلمات الوقف",
        ],
        optionsEn: [
          "Only to increase parameter count",
          "Because attention alone does not know token order in the sentence",
          "To translate tokens",
          "To delete stopwords",
        ],
        answer: 1,
        explanationAr: "الترتيب معلومة يجب حقنها صراحة في التمثيلات.",
        explanationEn:
          "Order is information that must be explicitly injected into representations.",
      },
      {
        questionAr: "مفكك ولّد معلومة خاطئة بصياغة واثقة. التفسير الأقرب؟",
        questionEn:
          "A decoder generated wrong information in confident wording. Closest explanation?",
        optionsAr: [
          "يعرف الحقيقة ويكذب عمدًا",
          "خطأ في التقطيع حتمًا",
          "يولد الأرجح لغويًا لا الأصدق واقعيًا، وقد يهلوس",
          "المعلومة صحيحة لأن الصياغة جميلة",
        ],
        optionsEn: [
          "It knows truth and lies deliberately",
          "Certainly a tokenization error",
          "It generates the linguistically likeliest, not factually truest, and may hallucinate",
          "Information is correct because wording is beautiful",
        ],
        answer: 2,
        explanationAr: "التنبؤ بالرمز التالي لا يضمن صدق المحتوى.",
        explanationEn:
          "Next-token prediction does not guarantee content truth.",
      },
      {
        questionAr: "الفرق الجوهري بين BERT وGPT؟",
        questionEn: "The essential difference between BERT and GPT?",
        optionsAr: [
          "BERT عربي وGPT إنجليزي فقط",
          "لا فرق سوى الاسم",
          "GPT أصغر دائمًا",
          "BERT مشفر يفهم بسياق ثنائي، وGPT مفكك يولد بتنبؤ التالي",
        ],
        optionsEn: [
          "BERT is Arabic and GPT English only",
          "No difference but name",
          "GPT is always smaller",
          "BERT is an encoder understanding bidirectionally; GPT is a decoder generating by next prediction",
        ],
        answer: 3,
        explanationAr: "اتجاه النظر وهدف التدريب يحددان قوة كل عائلة.",
        explanationEn:
          "Looking direction and training objective define each family's strength.",
      },
    ],
  },
];
