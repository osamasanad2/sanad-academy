import type { CourseLesson } from "@/data/course-types";

/** Unit 1: RAG foundations and the indexing pipeline, from absolute zero to a measured miniature index. */
export const ragSystemsUnit1Lessons: CourseLesson[] = [
  {
    slug: "what-is-rag-from-zero",
    titleAr:
      "ما الاسترجاع المعزز بالتوليد (RAG)؟ من الصفر المطلق إلى أول إجابة موثقة",
    titleEn:
      "What Is Retrieval-Augmented Generation (RAG)? From Absolute Zero to a Grounded Answer",
    summaryAr:
      "من الصفر: ما النموذج اللغوي الكبير (LLM) وما البحث (Search)؟ ثم كيف يجمعهما الاسترجاع المعزز بالتوليد (Retrieval-Augmented Generation, RAG) في خطوتين: استرجاع مقاطع من وثائقك ثم توليد إجابة تستند إليها، وتبني بيدك أصغر نظام RAG بلغة Python دون أي مكتبة خارجية.",
    summaryEn:
      "From zero: what is a large language model (LLM) and what is search? Then how retrieval-augmented generation (RAG) combines them in two steps — retrieve passages from your documents, then generate an answer grounded in them — and you build the smallest RAG system by hand in Python with no external library.",
    duration: "75 دقيقة",
    source: "https://arxiv.org/abs/2005.11401",
    prerequisitesAr: [
      "لا خلفية سابقة في الذكاء الاصطناعي: كل مصطلح يُشرح عربيًا وإنجليزيًا عند أول ظهوره.",
      "أساسيات Python بسيطة: قوائم وقواميس ودوال، أو الاستعداد لقراءتها سطرًا سطرًا مع الشرح.",
    ],
    prerequisitesEn: [
      "No AI background: every term is explained in Arabic and English at first use.",
      "Basic Python: lists, dictionaries, functions — or readiness to read them line by line with the explanation.",
    ],
    objectivesAr: [
      "تعريف النموذج اللغوي الكبير (LLM) والبحث (Search) بلغة بسيطة ودقيقة.",
      "شرح خطوتي RAG: الاسترجاع (Retrieval) ثم التوليد (Generation) ومكان كل خطوة في النظام.",
      "التمييز بين معرفة النموذج الداخلية ومعرفة وثائقك الخارجية ولماذا تحتاج الثانية.",
      "بناء نظام RAG صغير يسترجع مقطعًا من وثائق عربية ويصيغ إجابة منسوبة لمصدرها.",
      "تسمية أجزاء النظام التي ستدرسها في بقية الكورس: التقطيع والتضمين والفهرسة والتقييم.",
    ],
    objectivesEn: [
      "Define a large language model (LLM) and search in simple, precise language.",
      "Explain RAG's two steps — retrieval then generation — and where each sits in the system.",
      "Distinguish the model's internal knowledge from your documents' external knowledge and why you need the latter.",
      "Build a miniature RAG system that retrieves a passage from Arabic documents and phrases a sourced answer.",
      "Name the system parts studied later: chunking, embeddings, indexing, and evaluation.",
    ],
    explanationAr: [
      "تخيل موظف استقبال ذكيًا قرأ ملايين الكتب أثناء تدريبه، فيجيب بطلاقة عن أسئلة عامة، لكنه لم يرَ يومًا دليل سياسات شركتك الداخلية، ولا يعرف أن رسوم التسجيل تغيرت الأسبوع الماضي. هذا الموظف هو النموذج اللغوي الكبير (Large Language Model, LLM): برنامج تدرب على كميات ضخمة من النصوص ليتعلم توقع الكلمة التالية، فصار قادرًا على الكتابة والتلخيص والترجمة والإجابة. قوته في اللغة والاستدلال العام، وضعفه أن معرفته مجمدة عند تاريخ انتهاء تدريبه، وأنه قد يخترع إجابة واثقة عن شيء لا يعرفه، وهذا ما نسميه الهلوسة (Hallucination).",
      "أما البحث (Search) فهو العكس تقريبًا: محرك بحث لا «يفهم» ولا يكتب مقالات، لكنه يجيد العثور بسرعة على الصفحات أو المقاطع التي تحتوي كلمات سؤالك أو معناه داخل مجموعة وثائق محددة تملكها أنت. البحث يعطيك المصادر الحقيقية الحالية، لكنه يتركك تقرأ عشرة روابط وتستخلص الجواب بنفسك. فلو جمعنا الاثنين: بحث يجلب المقاطع الصحيحة من وثائقك الآن، ونموذج لغوي يقرأ تلك المقاطع ويصيغ إجابة واضحة تستند إليها فقط، حصلنا على الاسترجاع المعزز بالتوليد (Retrieval-Augmented Generation, RAG). الاسم نفسه يشرح الوصفة: توليد (Generation) معزز (Augmented) بالاسترجاع (Retrieval).",
      "لماذا لا نكتفي بالنموذج وحده؟ لثلاثة أسباب عملية. أولًا الحداثة: وثائقك تتغير كل يوم، وإعادة تدريب النموذج مع كل تعديل مستحيلة عمليًا. ثانيًا الخصوصية: سياسات شركتك وملفات عملائك ليست في بيانات تدريب أي نموذج عام، ولا تريد إرسالها للتدريب أصلًا. ثالثًا التحقق: عندما تأتي الإجابة من مقطع محدد تستطيع أن تعرض المصدر للمستخدم وتقول «هذا ما ورد في الدليل، صفحة كذا»، بينما إجابة النموذج من ذاكرته لا مصدر لها يمكن فحصه. لهذا صار RAG الطريقة الأكثر شيوعًا لبناء مساعدين يجيبون عن أسئلة حول وثائق مؤسسة أو منتج أو منهج.",
      "في هذا الدرس نبني أصغر نسخة ممكنة بيدنا: ثلاث وثائق عربية قصيرة عن أكاديمية، ودالة استرجاع بسيطة تحسب تداخل كلمات السؤال مع كل وثيقة، ثم «توليد» مبسط يصيغ الإجابة من المقطع المسترجع مع ذكر مصدره. هذه النسخة بدائية عمدًا: الاسترجاع فيها بمطابقة الكلمات فقط، والتوليد قالب نصي لا نموذج لغوي. لكن هيكلها هو هيكل كل نظام RAG إنتاجي ستقابله: وثائق، فهرس، استرجاع، سياق، إجابة منسوبة. بقية الكورس يستبدل كل جزء بدائي بجزء احترافي: تقطيع مدروس، تضمينات دلالية، بحث هجين، إعادة ترتيب، وتقييم صارم، دون أن يتغير الهيكل العام.",
    ],
    explanationEn: [
      "Imagine a smart receptionist who read millions of books during training and answers general questions fluently, but has never seen your company's internal policy manual and does not know registration fees changed last week. That receptionist is a large language model (LLM): software trained on huge amounts of text to predict the next word, which made it able to write, summarize, translate, and answer. Its strength is language and general reasoning; its weakness is that its knowledge is frozen at its training cutoff, and it may invent a confident answer about something it does not know — what we call hallucination.",
      "Search is almost the opposite: a search engine does not 'understand' or write essays, but it excels at quickly finding the pages or passages containing your question's words or meaning inside a specific document collection you own. Search gives you real, current sources, but leaves you reading ten links and extracting the answer yourself. Combine the two — search fetches the right passages from your documents now, and a language model reads those passages and phrases a clear answer grounded only in them — and you get retrieval-augmented generation (RAG). The name is the recipe: generation augmented by retrieval.",
      "Why not rely on the model alone? Three practical reasons. First, freshness: your documents change daily, and retraining the model on every edit is impractical. Second, privacy: your company policies and customer files are not in any public model's training data, and you would not want them sent for training anyway. Third, verifiability: when an answer comes from a specific passage you can show the user the source — 'this is what the manual says, page so-and-so' — while an answer from the model's memory has no checkable source. That is why RAG became the most common way to build assistants that answer questions about an organization's, product's, or curriculum's documents.",
      "In this lesson we build the smallest possible version by hand: three short Arabic documents about an academy, a simple retrieval function scoring word overlap between the question and each document, then simplified 'generation' that phrases the answer from the retrieved passage with its source cited. This version is deliberately primitive: retrieval is keyword matching only, generation is a text template, not a language model. But its skeleton is the skeleton of every production RAG system you will meet: documents, index, retrieval, context, cited answer. The rest of the course replaces each primitive part with a professional one — careful chunking, semantic embeddings, hybrid search, reranking, strict evaluation — without changing the overall skeleton.",
    ],
    sections: [
      {
        title: {
          ar: "الخطوتان على مثال واحد صغير",
          en: "The two steps on one small example",
        },
        paragraphs: {
          ar: [
            "سؤال المستخدم: «كم رسوم التسجيل في الأكاديمية؟». خطوة الاسترجاع (Retrieval) تبحث في وثائقنا الثلاث وتجد أن وثيقة الرسوم تحتوي كلمات «رسوم» و«التسجيل» فتختارها. خطوة التوليد (Generation) تأخذ نص تلك الوثيقة كسياق (Context) وتصيغ: «رسوم التسجيل 500 جنيه [المصدر: دليل الرسوم]». لاحظ أن الرقم لم يأتِ من ذاكرة أي نموذج، بل من وثيقة تملكها وتستطيع تحديثها متى تغيرت الرسوم، فتتغير الإجابة فورًا دون لمس النموذج.",
            "هذا الفصل بين «أين توجد المعلومة» و«كيف تُصاغ الإجابة» هو قلب التصميم. إذا كانت الإجابة خاطئة تستطيع أن تسأل سؤالين منفصلين: هل استرجعنا المقطع الصحيح؟ وهل صاغ النموذج إجابته بأمانة من المقطع؟ كل خطوة لها أدوات قياس وإصلاح مختلفة، وسندرس تشخيص الأعطال بهذا الفصل في وحدة الإنتاج. أما النظام الذي يخلط كل شيء في صندوق أسود واحد فلا تعرف أين أخطأ ولا كيف تصلحه.",
          ],
          en: [
            "User question: 'How much is academy registration?' The retrieval step searches our three documents and finds the fees document contains the words 'fees' and 'registration', so it picks it. The generation step takes that document's text as context and phrases: 'Registration is 500 pounds [source: fees guide]'. Note the number did not come from any model's memory but from a document you own and can update when fees change — the answer changes immediately without touching the model.",
            "This separation between 'where the information lives' and 'how the answer is phrased' is the heart of the design. If an answer is wrong you can ask two separate questions: did we retrieve the right passage? Did the model phrase its answer faithfully from the passage? Each step has different measurement and repair tools, and we study failure diagnosis with this split in the production unit. A system mixing everything into one black box leaves you unable to tell where it failed or how to fix it.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# أصغر نظام RAG: استرجاع بمطابقة الكلمات ثم صياغة إجابة منسوبة\n# الوثائق: قائمة قواميس، لكل وثيقة عنوان ونص\nDOCS = [\n    {"title": "دليل الرسوم", "text": "رسوم التسجيل في الأكاديمية 500 جنيه وتشمل الكتب"},\n    {"title": "مواعيد العمل", "text": "تعمل الأكاديمية من الأحد إلى الخميس من 9 صباحا"},\n    {"title": "سياسة الاسترداد", "text": "يمكن استرداد الرسوم خلال أسبوعين من التسجيل"},\n]\n\ndef retrieve(question):\n    # نحسب لكل وثيقة عدد كلمات السؤال الموجودة في نصها\n    words = set(question.split())\n    scored = [(len(words & set(d["text"].split())), d) for d in DOCS]\n    scored.sort(key=lambda x: x[0], reverse=True)\n    return scored[0]  # الأعلى تداخلا\n\nscore, doc = retrieve("كم رسوم التسجيل في الأكاديمية")\nprint("المصدر:", doc["title"], "| درجة التداخل:", score)\nprint("الإجابة:", doc["text"], f"[المصدر: {doc[\'title\']}]")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) ثلاث وثائق عربية قصيرة. (2) دالة الاسترجاع تحوّل السؤال إلى مجموعة كلمات، وتحسب لكل وثيقة حجم تقاطع كلماتها مع كلمات السؤال. (3) نرتب تنازليًا ونأخذ الأعلى: وثيقة الرسوم تتقاطع في «رسوم، التسجيل، في، الأكاديمية» أي 4 كلمات. (4) نصيغ الإجابة من نص الوثيقة نفسها مع نسبة المصدر. جرّب تغيير السؤال إلى «متى تعمل الأكاديمية» ولاحظ تبدّل المصدر.",
            en: "Line by line: (1) three short Arabic documents. (2) retrieval turns the question into a word set and scores each document by overlap size. (3) sort descending and take the top: the fees document overlaps on four words. (4) phrase the answer from the document text itself with the source cited. Try changing the question to 'when does the academy open' and watch the source switch.",
          },
          expectedOutput:
            "المصدر: دليل الرسوم | درجة التداخل: 4\nالإجابة: رسوم التسجيل في الأكاديمية 500 جنيه وتشمل الكتب [المصدر: دليل الرسوم]",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: التوليد هنا قالب لا نموذج",
            en: "Note: generation here is a template, not a model",
          },
          body: {
            ar: "في النظام الحقيقي يستلم النموذج اللغوي المقطع المسترجع داخل موجّه (Prompt) ويصيغ إجابة طبيعية. استخدمنا قالبًا نصيًا لترى الهيكل دون مفاتيح واجهات برمجية أو كلفة، وسنبني الموجّه الاحترافي في درس تجميع الموجّه والاستشهادات.",
            en: "In a real system the LLM receives the retrieved passage inside a prompt and phrases a natural answer. We used a text template so you see the skeleton without API keys or cost; we build the professional prompt in the prompt-assembly and citations lesson.",
          },
        },
      },
      {
        title: {
          ar: "أين يفشل الاسترجاع بالكلمات؟ بذرة الحاجة للتضمينات",
          en: "Where keyword retrieval fails: the seed of embeddings",
        },
        paragraphs: {
          ar: [
            "اسأل نظامنا الصغير: «ما تكلفة الالتحاق؟». المعلومة موجودة في وثيقة الرسوم، لكن كلمات السؤال «تكلفة» و«الالتحاق» لا تظهر حرفيًا في أي وثيقة، فينهار التداخل إلى صفر أو كلمة عابرة، ويسترجع النظام وثيقة خاطئة بثقة. البشر يفهمون أن «تكلفة الالتحاق» تعني «رسوم التسجيل»، أما مطابقة الحروف فلا تفهم الترادف ولا الصيغ الصرفية العربية مثل «سجّل، تسجيل، مسجل».",
            "حل هذه المشكلة هو التضمينات (Embeddings): تمثيل كل مقطع وسؤال كمتجه أرقام يلتقط المعنى، فيقترب «تكلفة الالتحاق» من «رسوم التسجيل» في فضاء المعنى رغم اختلاف الحروف. لكن لا تتسرع: مطابقة الكلمات ليست عديمة القيمة؛ فهي ممتازة مع الأسماء والأكواد والأرقام الدقيقة مثل «المادة 42» أو اسم منتج. لذلك تجمع الأنظمة الاحترافية الطريقتين في بحث هجين (Hybrid Search) سندرسه في الوحدة الثانية. الدرس الآن: كل طريقة استرجاع لها نقطة عمى، وتصميم النظام هو إدارة نقاط العمى لا إنكارها.",
          ],
          en: [
            "Ask our miniature system: 'What is the cost of joining?' The information is in the fees document, but the words 'cost' and 'joining' appear literally in no document, so overlap collapses to zero or a stray word, and the system confidently retrieves the wrong document. Humans understand 'cost of joining' means 'registration fees'; letter matching understands neither synonyms nor Arabic morphological forms like 'registered, registration, registrar'.",
            "The fix is embeddings: represent each passage and question as a vector of numbers capturing meaning, so 'cost of joining' lands near 'registration fees' in meaning-space despite different letters. But do not rush: keyword matching is not worthless; it excels with exact names, codes, and numbers like 'Article 42' or a product name. Professional systems therefore combine both in hybrid search, studied in unit two. The lesson now: every retrieval method has a blind spot, and system design is managing blind spots, not denying them.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# فشل مطابقة الكلمات مع الترادف: سؤال صحيح ومعلومة موجودة ونتيجة خاطئة\nDOCS = [\n    {"title": "دليل الرسوم", "text": "رسوم التسجيل في الأكاديمية 500 جنيه"},\n    {"title": "مواعيد العمل", "text": "تعمل الأكاديمية من الأحد إلى الخميس"},\n]\nquestion = "ما تكلفة الالتحاق بالأكاديمية"\nwords = set(question.split())\nfor d in DOCS:\n    overlap = words & set(d["text"].split())\n    print(d["title"], "-> تداخل:", len(overlap), sorted(overlap))\nprint("المعنى واحد لكن الحروف مختلفة: نحتاج بحثا بالمعنى لا بالحروف")',
          explanation: {
            ar: "السؤال يستخدم «تكلفة الالتحاق» والوثيقة تقول «رسوم التسجيل»، فلا يتقاطعان إلا في كلمة «الأكاديمية» بصيغة مختلفة أصلًا («بالأكاديمية») فيكون التداخل صفرًا للوثيقتين. هذا الفشل الصامت — إجابة من وثيقة خاطئة دون أي إنذار — هو أخطر أعطال RAG، ولهذا نقيس جودة الاسترجاع بأرقام لا بانطباعات.",
            en: "The question says 'cost of joining', the document says 'registration fees', and they overlap on nothing — even 'academy' differs in form. This silent failure — an answer from the wrong document with no alarm — is RAG's most dangerous fault, which is why we measure retrieval quality with numbers, not impressions.",
          },
          expectedOutput:
            "دليل الرسوم -> تداخل: 0 []\nمواعيد العمل -> تداخل: 0 []\nالمعنى واحد لكن الحروف مختلفة: نحتاج بحثا بالمعنى لا بالحروف",
        },
      },
      {
        title: {
          ar: "خريطة الكورس: من الهيكل الصغير إلى نظام إنتاجي",
          en: "Course map: from miniature skeleton to production system",
        },
        paragraphs: {
          ar: [
            "الوحدة الأولى تبني جانب الوثائق: متى تختار RAG أصلًا مقابل الضبط الدقيق والسياق الطويل، ثم تحميل الوثائق وتحليلها، وتقطيعها إلى مقاطع، وتحويلها إلى تضمينات، وتخزينها في مخازن متجهات بفهارس بحث تقريبي سريع، وتنتهي بمشروع فهرس صغير تبنيه من الصفر. الوحدة الثانية تبني جانب السؤال: البحث الهجين، إعادة الترتيب، إعادة صياغة الاستعلام، تجميع الموجّه والاستشهادات، خصوصيات النص العربي، وأطر العمل الجاهزة مثل LangChain وLlamaIndex، وتنتهي بمشروع مسترجع هجين.",
            "الوحدة الثالثة تنقل النظام إلى الإنتاج: تقييم الإخلاص للمصدر واسترجاع المقاطع الصحيحة بمقاييس مثل Recall@k وأفكار RAGAS، ثم الحداثة والصلاحيات والتخزين المؤقت والكلفة وزمن الاستجابة، وأمان حقن الموجّه عبر الوثائق، وتشخيص أنماط الفشل، ومشروع ختامي: نظام أسئلة وأجوبة عن وثائق عربية تصممه وتنفذ نسخته الصغيرة وتبني مجموعة تقييمه بسلّم تقييم من 100 نقطة. القاعدة طوال الطريق: مثال سهل أولًا، ثم تعميق، وكل مصطلح عربي وإنجليزي عند أول ظهوره.",
          ],
          en: [
            "Unit one builds the document side: when to choose RAG at all versus fine-tuning and long context, then loading and parsing documents, chunking them, turning them into embeddings, storing them in vector stores with fast approximate indexes, ending with a miniature index project built from scratch. Unit two builds the question side: hybrid search, reranking, query rewriting, prompt assembly and citations, Arabic-text specifics, and ready frameworks such as LangChain and LlamaIndex, ending with a hybrid retriever project.",
            "Unit three takes the system to production: evaluating faithfulness and correct-passage retrieval with metrics like Recall@k and RAGAS concepts, then freshness, permissions, caching, cost and latency, security against prompt injection through documents, failure-mode diagnosis, and a capstone: an Arabic document QA system you design, implement in miniature, and evaluate with a 100-point rubric. The rule throughout: easy example first, then depth, every term in Arabic and English at first use.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# خريطة النظام كاملة في ست خطوات: احفظها، سنفصّل كل خطوة في درس\nsteps = [\n    "1 تحميل الوثائق وتحليلها (Loading & Parsing)",\n    "2 التقطيع إلى مقاطع (Chunking)",\n    "3 التضمين والفهرسة (Embedding & Indexing)",\n    "4 الاسترجاع وإعادة الترتيب (Retrieval & Reranking)",\n    "5 تجميع الموجّه والتوليد (Prompt & Generation)",\n    "6 التقييم والمراقبة (Evaluation & Monitoring)",\n]\nfor s in steps:\n    print(s)',
          explanation: {
            ar: "الخطوات 1–3 تحدث مرة عند إدخال الوثائق وتسمى خط الفهرسة (Indexing Pipeline)، والخطوتان 4–5 تحدثان مع كل سؤال وتسميان خط الاستعلام (Query Pipeline)، والخطوة 6 تراقب الاثنين. معظم أعطال الإنتاج تأتي من خلط الخطين أو نسيان أن تحديث وثيقة يعني إعادة فهرستها.",
            en: "Steps 1–3 happen once when documents enter (the indexing pipeline); steps 4–5 happen per question (the query pipeline); step 6 watches both. Most production faults come from confusing the two pipelines or forgetting that updating a document means re-indexing it.",
          },
          expectedOutput:
            "1 تحميل الوثائق وتحليلها (Loading & Parsing)\n2 التقطيع إلى مقاطع (Chunking)\n3 التضمين والفهرسة (Embedding & Indexing)\n4 الاسترجاع وإعادة الترتيب (Retrieval & Reranking)\n5 تجميع الموجّه والتوليد (Prompt & Generation)\n6 التقييم والمراقبة (Evaluation & Monitoring)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ارسم النظام قبل بنائه",
            en: "Tip: draw the system before building it",
          },
          body: {
            ar: "قبل أي كود، ارسم على ورقة: من أين تأتي الوثائق؟ أين تُخزن المقاطع؟ من يسأل؟ ما الصلاحيات؟ هذا الرسم البسيط يكشف قرارات مكلفة مبكرًا وهي رخيصة.",
            en: "Before any code, sketch on paper: where do documents come from? Where are passages stored? Who asks? What permissions apply? This simple sketch surfaces expensive decisions early, while they are cheap.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: من يجيب عن سؤالك؟ نموذج وحده أم بحث وحده أم RAG؟",
          en: "Decision: who answers your question — model alone, search alone, or RAG?",
        },
        headers: {
          ar: ["الخيار", "يصلح عندما", "يضعف عندما"],
          en: ["Option", "Fits when", "Weak when"],
        },
        rows: [
          {
            cellsAr: [
              "نموذج لغوي وحده (LLM only)",
              "أسئلة عامة وكتابة وتلخيص نص تعطيه أنت",
              "معلومات خاصة أو حديثة أو تحتاج مصدرًا قابلًا للفحص",
            ],
            cellsEn: [
              "LLM only",
              "General questions, writing, summarizing text you provide",
              "Private or fresh facts, or answers needing a checkable source",
            ],
          },
          {
            cellsAr: [
              "بحث وحده (Search only)",
              "المستخدم يريد المصادر نفسها ويقرأها بنفسه",
              "يريد إجابة مباشرة مركبة من عدة مقاطع",
            ],
            cellsEn: [
              "Search only",
              "The user wants the sources themselves to read",
              "They want a direct answer composed from several passages",
            ],
          },
          {
            cellsAr: [
              "استرجاع معزز بالتوليد (RAG)",
              "أسئلة عن وثائقك مع إجابة منسوبة لمصدر",
              "لا وثائق أصلًا، أو سؤال إبداعي بلا مرجع",
            ],
            cellsEn: [
              "RAG",
              "Questions about your documents with a cited answer",
              "No documents exist, or a creative question with no reference",
            ],
          },
          {
            cellsAr: [
              "بحث + نموذج مع رفض عند غياب الدليل",
              "مجالات حساسة: قانون وطب وسياسات رسمية",
              "تفضيل إجابة تقريبية على قول «لا أعلم»",
            ],
            cellsEn: [
              "Search + model that refuses without evidence",
              "Sensitive domains: law, medicine, official policy",
              "Preferring an approximate answer over 'I don't know'",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار RAG علاجًا للهلوسة نهائيًا",
          en: "Mistake: treating RAG as a total hallucination cure",
        },
        body: {
          ar: "RAG يقلل الهلوسة ولا يلغيها: قد يسترجع مقطعًا خاطئًا أو يصيغ النموذج فوق المقطع ما ليس فيه. لهذا توجد دروس التقييم والاستشهادات والرفض عند غياب الدليل.",
          en: "RAG reduces hallucination, not eliminates it: it may retrieve the wrong passage, or the model may phrase beyond it. That is why evaluation, citations, and refusing without evidence get their own lessons.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: البدء بالأدوات قبل فهم الهيكل",
          en: "Mistake: starting with tools before the skeleton",
        },
        body: {
          ar: "من يبدأ بـLangChain قبل فهم الاسترجاع والتقطيع لا يستطيع تشخيص أول إجابة خاطئة. ابنِ الصغير بيدك أولًا ثم استخدم الإطار وأنت تعرف ما يفعله داخليًا.",
          en: "Starting with LangChain before understanding retrieval and chunking leaves you unable to diagnose the first wrong answer. Build the miniature by hand first, then use the framework knowing what it does inside.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "تنبيه أمني: الوثائق ليست موثوقة تلقائيًا",
          en: "Security: documents are not automatically trusted",
        },
        body: {
          ar: "وثيقة خبيثة قد تحتوي تعليمات مخفية تأمر النموذج بتسريب بيانات. عامل نص الوثائق كبيانات لا كأوامر، وسنفصّل دفاعات حقن الموجّه في وحدة الإنتاج.",
          en: "A malicious document may hide instructions ordering the model to leak data. Treat document text as data, not commands; we detail prompt-injection defenses in the production unit.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أضف وثيقة وسؤالًا",
          en: "Exercise: add a document and a question",
        },
        prompt: {
          ar: "أضف وثيقة رابعة عن «المكتبة» إلى نظام الدرس الصغير، واسأل سؤالًا يسترجعها، وسؤالًا آخر لا تجيب عنه أي وثيقة ولاحظ ماذا يحدث.",
          en: "Add a fourth document about 'the library' to the lesson's miniature system, ask a question that retrieves it, and another question no document answers, and observe what happens.",
        },
        requirements: {
          ar: [
            "وثيقة جديدة بعنوان ونص عربي واضح.",
            "سؤالان ومخرجاتهما الحرفية مع تفسير أيهما فشل ولماذا.",
          ],
          en: [
            "A new document with a clear Arabic title and text.",
            "Two questions with their literal outputs and an explanation of which failed and why.",
          ],
        },
        hint: {
          ar: "السؤال بلا إجابة سيسترجع أعلى تداخل مهما كان ضعيفًا؛ فكر: ما العتبة التي عندها نقول «لا أعلم»؟",
          en: "The unanswerable question still retrieves the highest overlap however weak; think: at what threshold should we say 'I don't know'?",
        },
        solution: {
          language: "python",
          code: '# حل: وثيقة مكتبة وسؤالان أحدهما بلا إجابة في الوثائق\nDOCS = [\n    {"title": "دليل الرسوم", "text": "رسوم التسجيل في الأكاديمية 500 جنيه"},\n    {"title": "المكتبة", "text": "تفتح المكتبة أبوابها حتى العاشرة مساء وتضم كتب البرمجة"},\n]\ndef retrieve(question):\n    words = set(question.split())\n    scored = sorted(((len(words & set(d[\'text\'].split())), d[\'title\']) for d in DOCS), reverse=True)\n    return scored[0]\nprint(retrieve("متى تفتح المكتبة أبوابها"))\nprint(retrieve("ما سعر تذكرة الطيران إلى باريس"))',
          explanation: {
            ar: "السؤال الأول يسترجع المكتبة بتداخل قوي، والثاني يسترجع شيئًا بتداخل صفر أو واحد رغم غياب الإجابة: النظام لا يعرف أنه لا يعرف، وهذه بذرة درس الرفض عند غياب الدليل.",
            en: "The first question retrieves the library with strong overlap; the second retrieves something with zero or one overlap despite no answer existing: the system does not know that it does not know — the seed of the refuse-without-evidence lesson.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم على الورق نظام RAG لمجال تعرفه",
          en: "Exercise: design a RAG system on paper for a domain you know",
        },
        prompt: {
          ar: "اختر مجالًا تعرفه (عيادة، متجر، مدرسة، شركة) واكتب: مصادر الوثائق، ثلاثة أسئلة نموذجية، من يحق له السؤال، وماذا يحدث عند غياب الإجابة.",
          en: "Pick a domain you know (clinic, shop, school, company) and write: document sources, three sample questions, who may ask, and what happens when no answer exists.",
        },
        requirements: {
          ar: [
            "مصادر وثائق حقيقية بأسمائها لا «بيانات» عامة.",
            "أسئلة نموذجية بإجابات متوقعة ومصدر كل إجابة.",
          ],
          en: [
            "Real document sources by name, not generic 'data'.",
            "Sample questions with expected answers and each answer's source.",
          ],
        },
        hint: {
          ar: "ابدأ من الأسئلة لا من التقنية: الأسئلة تحدد الوثائق والتقطيع والتقييم.",
          en: "Start from questions, not technology: questions determine documents, chunking, and evaluation.",
        },
        solution: {
          language: "python",
          code: '# حل نموذجي: تصميم ورقي لنظام أسئلة عن دليل موظفين\nDESIGN = {\n    "sources": ["دليل الموظفين PDF", "سياسة الإجازات", "الأسئلة الشائعة الداخلية"],\n    "questions": ["كم يوم إجازة سنوية؟", "كيف أطلب إجازة مرضية؟", "ما بدل النقل؟"],\n    "who": "الموظفون فقط بعد تسجيل الدخول",\n    "no_answer": "يقول: لا توجد معلومة موثقة، تواصل مع الموارد البشرية",\n}\nfor k, v in DESIGN.items():\n    print(k, "=", v)',
          explanation: {
            ar: "تصميم مكتوب بهذا الوضوح قبل الكود يمنع أشهر فشل: بناء نظام يجيب عن أسئلة لم يطرحها أحد من وثائق لا يملكها أحد.",
            en: "A design written this clearly before code prevents the commonest failure: building a system answering questions nobody asked from documents nobody owns.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النموذج اللغوي يجيد الصياغة والاستدلال العام، والبحث يجيد العثور على مصادرك الحالية.",
      "RAG = استرجاع مقاطع من وثائقك ثم توليد إجابة تستند إليها وتنسبها لمصدرها.",
      "فصل الاسترجاع عن التوليد يجعل كل خطأ قابلًا للتشخيص والإصلاح على حدة.",
      "مطابقة الكلمات تنهار أمام الترادف؛ البحث بالمعنى (التضمينات) هو الخطوة التالية.",
      "خط الفهرسة عند إدخال الوثائق، وخط الاستعلام مع كل سؤال، والتقييم يراقب الاثنين.",
    ],
    takeawaysEn: [
      "The LLM excels at phrasing and general reasoning; search excels at finding your current sources.",
      "RAG = retrieve passages from your documents, then generate an answer grounded in and citing them.",
      "Separating retrieval from generation makes each error diagnosable and fixable on its own.",
      "Keyword matching collapses before synonyms; meaning search (embeddings) is the next step.",
      "Indexing pipeline on document entry, query pipeline per question, evaluation watching both.",
    ],
    glossary: [
      {
        term: "الاسترجاع المعزز بالتوليد (RAG)",
        definition: {
          ar: "استرجاع مقاطع من وثائق ثم توليد إجابة تستند إليها.",
          en: "Retrieving passages from documents, then generating an answer grounded in them.",
        },
      },
      {
        term: "النموذج اللغوي الكبير (LLM)",
        definition: {
          ar: "نموذج تدرب على نصوص ضخمة لتوقع الكلمات وصياغة اللغة.",
          en: "A model trained on huge text to predict words and produce language.",
        },
      },
      {
        term: "الاسترجاع (Retrieval)",
        definition: {
          ar: "العثور على المقاطع الأكثر صلة بالسؤال داخل مجموعة وثائق.",
          en: "Finding the passages most relevant to a question in a document collection.",
        },
      },
      {
        term: "السياق (Context)",
        definition: {
          ar: "المقاطع المسترجعة التي تُعطى للنموذج ليبني إجابته عليها.",
          en: "The retrieved passages given to the model to build its answer on.",
        },
      },
      {
        term: "الهلوسة (Hallucination)",
        definition: {
          ar: "إجابة واثقة مخترعة لا تستند إلى مصدر حقيقي.",
          en: "A confident invented answer with no real source behind it.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# عرض الدرس: أصغر RAG كامل في أسطر قليلة\nDOCS = [("دليل الرسوم", "رسوم التسجيل 500 جنيه"),\n        ("مواعيد العمل", "من الأحد إلى الخميس")]\nquestion = "كم رسوم التسجيل"\nwords = set(question.split())\nbest = max(DOCS, key=lambda d: len(words & set(d[1].split())))\nprint("السؤال:", question)\nprint("الإجابة:", best[1], "[المصدر:", best[0], "]")',
    quiz: [
      {
        questionAr: "ما الخطوتان الأساسيتان في نظام RAG؟",
        questionEn: "What are RAG's two core steps?",
        optionsAr: [
          "التدريب ثم النشر",
          "الترجمة ثم التلخيص، تلقائيًا دون حاجة لقياس أو مراجعة أو متابعة",
          "الاسترجاع ثم التوليد",
          "الحفظ ثم الحذف",
        ],
        optionsEn: [
          "Training then deployment",
          "Translation then summarization, automatically with no need for measurement or review",
          "Retrieval then generation",
          "Storing then deleting",
        ],
        answer: 2,
        explanationAr:
          "يسترجع النظام مقاطع ذات صلة من الوثائق أولًا، ثم يولّد النموذج إجابة تستند إليها.",
        explanationEn:
          "The system first retrieves relevant passages from documents, then the model generates an answer grounded in them.",
      },
      {
        questionAr:
          "لماذا لا يكفي النموذج اللغوي وحده للإجابة عن سياسات شركتك؟",
        questionEn:
          "Why is an LLM alone insufficient for your company policies?",
        optionsAr: [
          "لأنه بطيء دائمًا",
          "لأنه لا يكتب العربية، في كل مرة وبغض النظر عن نوع السؤال والوثيقة",
          "لأنه يحتاج إنترنت",
          "لأن معرفته مجمدة ولا تشمل وثائقك الخاصة",
        ],
        optionsEn: [
          "Because it is always slow",
          "Because it cannot write Arabic, every time regardless of question or document type",
          "Because it needs internet",
          "Because its knowledge is frozen and excludes your private documents",
        ],
        answer: 3,
        explanationAr:
          "وثائقك الخاصة ليست في بيانات تدريبه، ومعرفته لا تتحدث مع تعديلاتك.",
        explanationEn:
          "Your private documents are not in its training data, and its knowledge does not update with your edits.",
      },
      {
        questionAr: "سؤال «ما تكلفة الالتحاق؟» فشل في نظام مطابقة الكلمات لأن:",
        questionEn:
          "'What is the cost of joining?' failed under keyword matching because:",
        optionsAr: [
          "الكلمات مختلفة عن كلمات الوثيقة رغم وحدة المعنى",
          "الوثيقة غير موجودة",
          "السؤال طويل جدًا",
          "النظام يحتاج إعادة تشغيل",
        ],
        optionsEn: [
          "Its words differ from the document's despite identical meaning",
          "The document does not exist",
          "The question is too long",
          "The system needs a restart",
        ],
        answer: 0,
        explanationAr:
          "مطابقة الحروف لا تفهم الترادف؛ البحث بالمعنى عبر التضمينات يعالج ذلك.",
        explanationEn:
          "Letter matching does not understand synonyms; meaning search via embeddings addresses that.",
      },
      {
        questionAr: "إجابة خاطئة في نظام RAG: أول سؤال تشخيصي صحيح هو:",
        questionEn:
          "A wrong RAG answer: the first correct diagnostic question is:",
        optionsAr: [
          "هل النموذج أحدث إصدار؟، نهائيًا بحيث لا يحتاج تحديثًا أو ضبطًا لاحقًا أبدًا",
          "هل استرجعنا المقطع الصحيح أصلًا؟",
          "هل الواجهة جميلة؟",
          "هل الخادم سريع؟",
        ],
        optionsEn: [
          "Is the model the latest version?, permanently, never needing later update or tuning",
          "Did we even retrieve the right passage?",
          "Is the interface pretty?",
          "Is the server fast?",
        ],
        answer: 1,
        explanationAr:
          "فصل الاسترجاع عن التوليد يعني فحص الاسترجاع أولًا: لا صياغة تنقذ مقطعًا خاطئًا.",
        explanationEn:
          "Separating retrieval from generation means checking retrieval first: no phrasing rescues a wrong passage.",
      },
    ],
  },
  {
    slug: "rag-vs-finetuning-vs-long-context",
    titleAr:
      "الاختيار الصحيح: RAG أم الضبط الدقيق (Fine-tuning) أم السياق الطويل (Long Context)؟",
    titleEn: "Choosing Right: RAG vs Fine-tuning vs Long Context",
    summaryAr:
      "ثلاث طرق لإعطاء النموذج ما يحتاجه: استرجاع من وثائق (RAG)، أو إعادة تدريب جزئية على أمثلة (Fine-tuning)، أو حشو كل شيء في موجّه طويل (Long Context). تتعلم متى تصلح كل طريقة بمعايير: حداثة المعلومة، وحجمها، ونوع التغيير المطلوب، والكلفة، وقابلية التحقق.",
    summaryEn:
      "Three ways to give a model what it needs: retrieval from documents (RAG), partial retraining on examples (fine-tuning), or stuffing everything into a long prompt (long context). Learn when each fits by criteria: information freshness, size, type of change needed, cost, and verifiability.",
    duration: "70 دقيقة",
    source: "https://platform.openai.com/docs/guides/fine-tuning",
    prerequisitesAr: [
      "الدرس السابق: هيكل RAG بخطوتي الاسترجاع والتوليد.",
      "فكرة عامة أن النماذج تُدرّب على نصوص ثم تُستخدم للإجابة.",
    ],
    prerequisitesEn: [
      "Previous lesson: RAG's retrieval-then-generation skeleton.",
      "A general idea that models are trained on text, then used to answer.",
    ],
    objectivesAr: [
      "تعريف الضبط الدقيق (Fine-tuning) والسياق الطويل (Long Context) بدقة عملية.",
      "التمييز بين تعليم النموذج «معرفة جديدة» وتعليمه «سلوكًا أو أسلوبًا جديدًا».",
      "تطبيق معايير اختيار: الحداثة والحجم والكلفة والتحقق والصلاحيات.",
      "تقدير كلفة السياق الطويل حسابيًا ومقارنتها بكلفة الاسترجاع.",
      "تصميم حل هجين يجمع الطرق عند الحاجة دون إفراط.",
    ],
    objectivesEn: [
      "Define fine-tuning and long context with practical precision.",
      "Distinguish teaching a model 'new knowledge' from teaching it 'new behavior or style'.",
      "Apply selection criteria: freshness, size, cost, verifiability, permissions.",
      "Estimate long-context cost arithmetically and compare it with retrieval cost.",
      "Design a hybrid solution combining methods when needed, without excess.",
    ],
    explanationAr: [
      "عندما يقول فريق «نريد نموذجًا يعرف منتجنا» فهو يخلط غالبًا بين ثلاثة احتياجات مختلفة. الاحتياج الأول معرفة حقائق تتغير: أسعار وسياسات ومواصفات تُحدّث أسبوعيًا. الاحتياج الثاني سلوك ثابت: أن يرد دائمًا بصيغة معينة، أو يصنف الرسائل إلى فئات شركتك، أو يكتب بأسلوب علامتك. الاحتياج الثالث قراءة مستند واحد طويل الآن: عقد من 80 صفحة تريد تلخيصه في هذه الجلسة فقط. لكل احتياج أداة طبيعية: الحقائق المتغيرة للاسترجاع (RAG)، والسلوك الثابت للضبط الدقيق (Fine-tuning)، والمستند الواحد المؤقت للسياق الطويل (Long Context). الخلط بينها هو أغلى أخطاء مشاريع الذكاء الاصطناعي التطبيقية.",
      "الضبط الدقيق (Fine-tuning) يعني أخذ نموذج مدرب أصلًا وتدريبه إضافيًا على أمثلة من عندك: مئات أو آلاف الأزواج من مدخل ومخرج مرغوب، فيتعدل سلوكه الداخلي. هو ممتاز لتعليم الصيغة والأسلوب والتصنيف، وضعيف ومكلف كطريقة لحفظ حقائق متغيرة: كل تعديل سعر يتطلب إعادة تدريب، ولا تستطيع أن تشير إلى مصدر الإجابة، وقد «ينسى» النموذج بعض قدراته العامة. قاعدة عملية مشهورة: الضبط الدقيق يعلّم «كيف يتصرف»، والاسترجاع يعلّم «ماذا يعرف الآن».",
      "السياق الطويل (Long Context) يعني وضع النص كاملًا داخل الموجّه: نماذج حديثة تقبل مئات آلاف الرموز (Tokens، وحدات النص التي يعالجها النموذج) في طلب واحد. لعقد واحد أو تقرير واحد هذا بسيط ورائع ولا يحتاج بنية استرجاع. لكن مع مكتبة من عشرة آلاف وثيقة ينهار الحل: لا يتسع السياق، وكلفة كل سؤال تصبح كلفة قراءة المكتبة كلها، وزمن الاستجابة يتضخم، ودقة النموذج في العثور على معلومة مدفونة وسط نص هائل تتراجع، وصلاحيات الوثائق تختلط لأن كل شيء دخل موجّهًا واحدًا.",
      "الاختيار إذن ليس دينيًا بل حسابي: كم حجم المعرفة؟ كم تتغير؟ هل تحتاج مصدرًا قابلًا للعرض؟ هل توجد صلاحيات مختلفة لكل وثيقة؟ ما كلفة السؤال الواحد؟ وسنحسب في هذا الدرس كلفة تقريبية بالأرقام لترى أن الاسترجاع ليس «أذكى» فقط بل أرخص بمراحل عندما تكبر الوثائق. وكثير من الأنظمة الناضجة هجينة: ضبط دقيق خفيف للأسلوب والصيغة، واسترجاع للحقائق، وسياق طويل لقراءة مستند جلسة واحدة، كل أداة في مكانها.",
    ],
    explanationEn: [
      "When a team says 'we want a model that knows our product' it usually mixes three different needs. First, facts that change: prices, policies, specs updated weekly. Second, fixed behavior: always reply in a certain format, classify messages into your company's categories, or write in your brand voice. Third, reading one long document now: an 80-page contract to summarize in this session only. Each need has a natural tool: changing facts for retrieval (RAG), fixed behavior for fine-tuning, the one temporary document for long context. Confusing them is among the most expensive mistakes in applied AI projects.",
      "Fine-tuning means taking an already-trained model and training it further on your examples: hundreds or thousands of input/desired-output pairs, adjusting its internal behavior. It excels at teaching format, style, and classification, and is weak and costly as a way to store changing facts: every price edit needs retraining, you cannot point to the answer's source, and the model may 'forget' some general abilities. A famous practical rule: fine-tuning teaches 'how to behave', retrieval teaches 'what it knows now'.",
      "Long context means putting the full text inside the prompt: modern models accept hundreds of thousands of tokens (the text units a model processes) in one request. For one contract or report this is simple and wonderful, needing no retrieval infrastructure. But with a library of ten thousand documents it collapses: the context cannot fit, each question costs reading the whole library, latency balloons, accuracy at finding a fact buried in a huge text degrades, and document permissions blur because everything entered one prompt.",
      "The choice is therefore not religious but arithmetic: how large is the knowledge? How often does it change? Must you show a source? Do documents carry different permissions? What does one question cost? In this lesson we compute approximate costs in numbers to see retrieval is not only 'smarter' but far cheaper as documents grow. Many mature systems are hybrid: light fine-tuning for style and format, retrieval for facts, long context for one session's document — each tool in its place.",
    ],
    sections: [
      {
        title: {
          ar: "حساب الكلفة: لماذا ينهار السياق الطويل مع المكتبات",
          en: "Cost arithmetic: why long context collapses with libraries",
        },
        paragraphs: {
          ar: [
            "افترض مكتبة وثائق حجمها 2 مليون رمز، وسعر إدخال افتراضي 3 دولارات لكل مليون رمز. حشو المكتبة كلها في كل سؤال يكلف 6 دولارات للسؤال الواحد قبل الإجابة، فألف سؤال يوميًا تعني 6000 دولار يوميًا. أما الاسترجاع فيرسل 5 مقاطع فقط، نحو 2000 رمز، أي 0.006 دولار للسؤال: فرق ألف مرة. الأرقام افتراضية للتوضيح لكن النسبة حقيقية الاتجاه دائمًا: كلفة السياق الطويل تتناسب مع حجم المكتبة، وكلفة الاسترجاع تتناسب مع حجم الإجابة.",
            "أضف زمن الاستجابة: معالجة مليوني رمز قبل أول كلمة إجابة تعني انتظارًا طويلًا، بينما مقاطع قليلة تعني بدء الإجابة سريعًا. وأضف الدقة: النماذج تجيد الانتباه لبداية السياق ونهايته أكثر من وسطه المدفون، فمعلومة في منتصف مكتبة محشوة قد تُفوَّت، بينما الاسترجاع الجيد يضعها في المقدمة. السياق الطويل أداة ممتازة لمستند واحد، وأداة كارثية كمكتبة.",
          ],
          en: [
            "Suppose a document library of 2 million tokens and a hypothetical input price of $3 per million tokens. Stuffing the whole library into every question costs $6 per question before the answer; a thousand questions a day means $6,000 daily. Retrieval sends only 5 passages, about 2,000 tokens, i.e. $0.006 per question: a thousand-fold difference. Numbers are illustrative but the ratio's direction is always real: long-context cost scales with library size, retrieval cost scales with answer size.",
            "Add latency: processing two million tokens before the first answer word means a long wait, while a few passages start answering fast. Add accuracy: models attend better to a context's start and end than its buried middle, so a fact mid-library may be missed, while good retrieval puts it up front. Long context is an excellent tool for one document and a disastrous one as a library.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# مقارنة كلفة: حشو مكتبة كاملة مقابل استرجاع مقاطع قليلة\nlibrary_tokens = 2_000_000      # حجم المكتبة بالرموز\nretrieved_tokens = 2_000        # خمسة مقاطع مسترجعة تقريبا\nprice_per_million = 3.0         # دولار لكل مليون رمز إدخال (افتراضي)\nquestions_per_day = 1_000\n\ncost_long = library_tokens / 1e6 * price_per_million\ncost_rag = retrieved_tokens / 1e6 * price_per_million\nprint(f"كلفة السؤال بالسياق الطويل: ${cost_long:.2f}")\nprint(f"كلفة السؤال بالاسترجاع: ${cost_rag:.3f}")\nprint(f"يوميا: سياق طويل ${cost_long*questions_per_day:,.0f} مقابل استرجاع ${cost_rag*questions_per_day:.2f}")\nprint(f"النسبة: {cost_long/cost_rag:.0f} مرة")',
          explanation: {
            ar: "الحساب بسيط عمدًا: الكلفة = الرموز مقسومة على مليون مضروبة في السعر. النتيجة: 6 دولارات مقابل 0.006 دولار للسؤال، أي ألف مرة. غيّر حجم المكتبة أو السعر وستتغير الأرقام لا الخلاصة: الاسترجاع يدفع ثمن ما يحتاجه السؤال فقط.",
            en: "The arithmetic is deliberately simple: cost = tokens / million × price. Result: $6 versus $0.006 per question, a thousand-fold. Change library size or price and numbers change, not the conclusion: retrieval pays only for what the question needs.",
          },
          expectedOutput:
            "كلفة السؤال بالسياق الطويل: $6.00\nكلفة السؤال بالاسترجاع: $0.006\nيوميا: سياق طويل $6,000 مقابل استرجاع $6.00\nالنسبة: 1000 مرة",
        },
      },
      {
        title: {
          ar: "الضبط الدقيق في مكانه الصحيح: السلوك لا الحقائق",
          en: "Fine-tuning in its right place: behavior, not facts",
        },
        paragraphs: {
          ar: [
            "مثال يصلح فيه الضبط الدقيق: مركز دعم يريد أن يصنف كل رسالة واردة إلى واحدة من 12 فئة داخلية، وأن يرد دائمًا بثلاثة أقسام ثابتة: ملخص، إجراء، رقم متابعة. أمثلة مصنفة من تاريخ المركز تعلّم النموذج هذا السلوك بثبات لا يضمنه الموجّه وحده. مثال يفشل فيه: «احفظ أسعارنا»؛ فبعد أسبوع تتغير الأسعار ويجيب النموذج المضبوط بالسعر القديم بثقة، ولا مصدر تعرضه للعميل، وإصلاحه إعادة تدريب كاملة.",
            "لاحظ أن المثالين قد يجتمعان في نظام واحد: نموذج مضبوط على أسلوب الرد وصيغته، يستلم حقائق اليوم من الاسترجاع. هذا هو الهجين الناضج. ولاحظ أيضًا كلفة خفية للضبط الدقيق: تحتاج بيانات أمثلة نظيفة ومصنفة، وتقييمًا بعد كل تدريب، وإدارة إصدارات نموذج؛ فلا تلجأ إليه قبل أن تثبت أن الموجّه الجيد والاسترجاع الجيد لا يكفيان. الترتيب الاقتصادي: موجّه، ثم استرجاع، ثم ضبط دقيق عند ثبوت الحاجة.",
          ],
          en: [
            "A case where fine-tuning fits: a support center wants every incoming message classified into one of 12 internal categories and always answered in three fixed sections: summary, action, tracking number. Classified examples from the center's history teach this behavior with a consistency prompting alone may not guarantee. A case where it fails: 'memorize our prices'; a week later prices change and the tuned model confidently answers the old price, with no source to show the customer, and fixing it means full retraining.",
            "Note both examples can coexist in one system: a model tuned for reply style and format, receiving today's facts from retrieval. That is the mature hybrid. Note also fine-tuning's hidden cost: you need clean labeled example data, evaluation after each training, and model version management; do not reach for it before proving good prompting and good retrieval insufficient. The economical order: prompt, then retrieval, then fine-tuning when need is proven.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# مصنّف قرار بسيط: أي أداة تناسب الاحتياج؟\ndef choose(need):\n    rules = {\n        "حقائق تتغير": "RAG: استرجاع من وثائق محدثة",\n        "أسلوب وصيغة ثابتة": "Fine-tuning: ضبط دقيق على أمثلة",\n        "مستند واحد الآن": "Long Context: ضعه كاملا في الموجّه",\n        "أسلوب ثابت وحقائق متغيرة": "هجين: ضبط للأسلوب واسترجاع للحقائق",\n    }\n    return rules.get(need, "صف الاحتياج بدقة أولا")\n\nfor need in ["حقائق تتغير", "أسلوب وصيغة ثابتة", "مستند واحد الآن", "أسلوب ثابت وحقائق متغيرة"]:\n    print(need, "->", choose(need))',
          explanation: {
            ar: "المصنف قاعدة قرار صغيرة تلخص الدرس: نوع الاحتياج يحدد الأداة. في المشاريع الحقيقية الاحتياج مركب، ففككه إلى أجزائه ووزع كل جزء على أداته بدل إجبار أداة واحدة على كل شيء.",
            en: "The classifier is a miniature decision rule summarizing the lesson: need type determines tool. In real projects needs are composite; decompose them and assign each part its tool instead of forcing one tool to do everything.",
          },
          expectedOutput:
            "حقائق تتغير -> RAG: استرجاع من وثائق محدثة\nأسلوب وصيغة ثابتة -> Fine-tuning: ضبط دقيق على أمثلة\nمستند واحد الآن -> Long Context: ضعه كاملا في الموجّه\nأسلوب ثابت وحقائق متغيرة -> هجين: ضبط للأسلوب واسترجاع للحقائق",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابدأ بالأرخص القابل للقياس",
            en: "Tip: start with the cheapest measurable option",
          },
          body: {
            ar: "ابنِ خط أساس (Baseline) بموجّه جيد واسترجاع بسيط وقِس جودته بمجموعة أسئلة حقيقية؛ لا تنفق على ضبط دقيق قبل أن تعرف أين يقف خط الأساس وأين يفشل بالضبط.",
            en: "Build a baseline with a good prompt and simple retrieval and measure it on real questions; do not spend on fine-tuning before knowing where the baseline stands and exactly where it fails.",
          },
        },
      },
      {
        title: {
          ar: "معايير الاختيار الخمسة على سيناريوهات واقعية",
          en: "The five selection criteria on realistic scenarios",
        },
        paragraphs: {
          ar: [
            "طبّق المعايير: مكتبة قانونية من 50 ألف وثيقة بصلاحيات مختلفة لكل عميل وتحديث يومي وضرورة عرض المصدر: استرجاع بلا منازع، لأن الصلاحيات تُفرض عند الاسترجاع قبل وصول أي نص للنموذج. عقد واحد تريد استخراج بنوده الآن: سياق طويل. رد بصوت علامة تجارية ثابت عبر آلاف الرسائل: ضبط دقيق أو موجّه صارم مع أمثلة. منهج دراسي ثابت نسبيًا بحجم متوسط وأسئلة طلاب: استرجاع غالبًا، لأن عرض مصدر الدرس قيمة تعليمية بحد ذاته.",
            "انتبه لمعيار الصلاحيات تحديدًا لأنه يُنسى: في السياق الطويل والضبط الدقيق تختلط الوثائق داخل النموذج أو الموجّه ويصعب ضمان أن مستخدمًا لا يرى معلومة غيره، بينما الاسترجاع يستطيع تصفية المقاطع بصلاحيات السائل قبل أي توليد. لهذا أنظمة المؤسسات متعددة العملاء تبنى على الاسترجاع أولًا، وسنفصّل فرض الصلاحيات لكل وثيقة في درس الإنتاج والأمان.",
          ],
          en: [
            "Apply the criteria: a legal library of 50,000 documents with per-client permissions, daily updates, and a duty to show sources: retrieval uncontested, because permissions are enforced at retrieval before any text reaches the model. One contract whose clauses you need now: long context. Replies in a fixed brand voice across thousands of messages: fine-tuning or a strict prompt with examples. A relatively stable medium-size curriculum with student questions: usually retrieval, because showing the lesson source is itself educational value.",
            "Watch the permissions criterion especially because it gets forgotten: in long context and fine-tuning, documents blend inside the model or prompt and guaranteeing one user never sees another's information is hard, while retrieval can filter passages by the asker's permissions before any generation. That is why multi-client enterprise systems are built on retrieval first; we detail per-document permission enforcement in the production and security lessons.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تقييم سيناريوهات بدرجات: كلما زادت درجة RAG كان الاسترجاع أنسب\nscenarios = [\n    # الاسم، الحجم كبير؟، يتغير؟، مصدر مطلوب؟، صلاحيات؟\n    ("مكتبة قانونية", True, True, True, True),\n    ("عقد واحد للتلخيص", False, False, False, False),\n    ("منهج دراسي", True, False, True, False),\n    ("أسعار متجر", False, True, True, False),\n]\nfor name, big, changes, source, perms in scenarios:\n    score = sum([big, changes, source, perms])\n    verdict = "RAG" if score >= 2 else "سياق طويل أو موجّه"\n    print(f"{name}: درجة RAG={score}/4 -> {verdict}")',
          explanation: {
            ar: "نحوّل المعايير النوعية إلى درجات بسيطة: حجم كبير، تغير متكرر، حاجة لمصدر، صلاحيات متعددة. درجتان فأكثر تعني أن الاسترجاع هو الأساس. هذه أداة تفكير لا قانون فيزيائي؛ قيمتها أنها تجبرك على تسمية المعايير قبل اختيار الأداة.",
            en: "We turn qualitative criteria into simple scores: large size, frequent change, source needed, multiple permissions. Two or more means retrieval is the foundation. A thinking tool, not a physical law; its value is forcing you to name criteria before choosing tools.",
          },
          expectedOutput:
            "مكتبة قانونية: درجة RAG=4/4 -> RAG\nعقد واحد للتلخيص: درجة RAG=0/4 -> سياق طويل أو موجّه\nمنهج دراسي: درجة RAG=2/4 -> RAG\nأسعار متجر: درجة RAG=2/4 -> RAG",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: مقارنة الطرق الثلاث على المعايير الحاسمة",
          en: "Decision: comparing the three approaches on decisive criteria",
        },
        headers: {
          ar: ["المعيار", "RAG", "الضبط الدقيق", "السياق الطويل"],
          en: ["Criterion", "RAG", "Fine-tuning", "Long context"],
        },
        rows: [
          {
            cellsAr: [
              "حداثة المعلومة",
              "فورية بتحديث الوثيقة",
              "تحتاج إعادة تدريب",
              "فورية لكن لمستند الجلسة",
            ],
            cellsEn: [
              "Information freshness",
              "Instant by updating the document",
              "Needs retraining",
              "Instant but for the session document",
            ],
          },
          {
            cellsAr: [
              "عرض المصدر",
              "نعم: مقطع محدد",
              "لا مصدر قابل للعرض",
              "النص موجود لكن بلا إشارة دقيقة",
            ],
            cellsEn: [
              "Showing the source",
              "Yes: a specific passage",
              "No showable source",
              "Text present but no precise pointer",
            ],
          },
          {
            cellsAr: [
              "صلاحيات لكل وثيقة",
              "تُفرض عند الاسترجاع",
              "تختلط داخل النموذج",
              "تختلط داخل الموجّه",
            ],
            cellsEn: [
              "Per-document permissions",
              "Enforced at retrieval",
              "Blended inside the model",
              "Blended inside the prompt",
            ],
          },
          {
            cellsAr: [
              "يعلّم أسلوبًا وصيغة",
              "جزئيًا بالموجّه",
              "بقوة وثبات",
              "جزئيًا بالموجّه",
            ],
            cellsEn: [
              "Teaches style and format",
              "Partially via prompt",
              "Strongly and consistently",
              "Partially via prompt",
            ],
          },
          {
            cellsAr: [
              "كلفة مكتبة كبيرة",
              "منخفضة: مقاطع قليلة",
              "تدريب وإعادة تدريب",
              "عالية جدًا لكل سؤال",
            ],
            cellsEn: [
              "Large-library cost",
              "Low: few passages",
              "Training and retraining",
              "Very high per question",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ضبط دقيق لحفظ حقائق متغيرة",
          en: "Mistake: fine-tuning to memorize changing facts",
        },
        body: {
          ar: "ستدفع تدريبًا متكررًا وتحصل على إجابات قديمة واثقة بلا مصدر. الحقائق مكانها الوثائق والاسترجاع.",
          en: "You will pay for repeated training and get confident outdated answers with no source. Facts belong in documents and retrieval.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سياق طويل بدل مكتبة",
          en: "Mistake: long context instead of a library",
        },
        body: {
          ar: "حشو كل الوثائق في كل سؤال مكلف وبطيء ويضعف الدقة ويخلط الصلاحيات. السياق الطويل لمستند جلسة، لا لمستودع معرفة.",
          en: "Stuffing all documents into every question is costly, slow, accuracy-weakening, and permission-blurring. Long context is for a session document, not a knowledge repository.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختيار الأداة قبل تسمية الاحتياج",
          en: "Mistake: choosing the tool before naming the need",
        },
        body: {
          ar: "«نريد ذكاء اصطناعيًا» ليس احتياجًا. فكك الاحتياج: حقائق؟ سلوك؟ مستند واحد؟ ثم اختر.",
          en: "'We want AI' is not a need. Decompose it: facts? behavior? one document? Then choose.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صنّف خمسة احتياجات",
          en: "Exercise: classify five needs",
        },
        prompt: {
          ar: "صنّف كل احتياج إلى RAG أو ضبط دقيق أو سياق طويل أو هجين مع تعليل بسطر: (1) أسعار تتغير يوميًا، (2) ردود بصيغة ثابتة، (3) تلخيص تقرير واحد، (4) دليل موظفين بصلاحيات أقسام، (5) تصنيف تذاكر دعم مع حقائق منتج حديثة.",
          en: "Classify each need as RAG, fine-tuning, long context, or hybrid with one-line reasoning: (1) daily-changing prices, (2) fixed-format replies, (3) summarizing one report, (4) employee handbook with department permissions, (5) support-ticket classification with fresh product facts.",
        },
        requirements: {
          ar: [
            "تصنيف وتعليل لكل احتياج من الخمسة.",
            "ذكر المعيار الحاسم في كل حالة.",
          ],
          en: [
            "A classification and reasoning for each of the five.",
            "Name the decisive criterion in each case.",
          ],
        },
        hint: {
          ar: "اسأل عن كل احتياج: هل يتغير؟ هل يحتاج مصدرًا؟ هل هو سلوك أم حقيقة؟",
          en: "Ask of each need: does it change? Need a source? Behavior or fact?",
        },
        solution: {
          language: "python",
          code: '# حل: تصنيف الاحتياجات الخمسة\nanswers = [\n    ("أسعار يومية", "RAG", "حقيقة متغيرة تحتاج مصدرا"),\n    ("صيغة ثابتة", "Fine-tuning", "سلوك ثابت لا حقيقة"),\n    ("تقرير واحد", "Long Context", "مستند جلسة واحد"),\n    ("دليل بصلاحيات", "RAG", "تصفية بالصلاحية قبل التوليد"),\n    ("تصنيف وحقائق", "هجين", "ضبط للتصنيف واسترجاع للحقائق"),\n]\nfor need, tool, why in answers:\n    print(f"{need}: {tool} ({why})")',
          explanation: {
            ar: "التصنيف الصحيح يوفر ميزانية المشروع: كل احتياج في أداته الطبيعية، والهجين عند اجتماع سلوك وحقائق.",
            en: "Correct classification saves the project budget: each need in its natural tool, hybrid when behavior and facts meet.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: احسب كلفة مشروعك",
          en: "Exercise: compute your project's cost",
        },
        prompt: {
          ar: "قدّر حجم وثائق مشروع تعرفه بالرموز تقريبًا (الصفحة العربية نحو 400 رمز) وعدد الأسئلة اليومية، واحسب كلفة السياق الطويل مقابل الاسترجاع بسعر افتراضي تختاره وتذكره.",
          en: "Estimate a known project's document size in tokens (an Arabic page is roughly 400 tokens) and daily questions, and compute long-context versus retrieval cost at a hypothetical price you state.",
        },
        requirements: {
          ar: [
            "افتراضات مكتوبة: صفحات، أسئلة، سعر.",
            "حساب للطريقتين وخلاصة قرار.",
          ],
          en: [
            "Written assumptions: pages, questions, price.",
            "Computation for both approaches and a decision conclusion.",
          ],
        },
        hint: {
          ar: "ابدأ من عدد الصفحات الحقيقي لا من تخمين الحجم الكلي.",
          en: "Start from the real page count, not a guessed total size.",
        },
        solution: {
          language: "python",
          code: '# حل نموذجي: 5000 صفحة، 300 سؤال يوميا، 3 دولارات للمليون\npages, tokens_per_page = 5_000, 400\nlibrary = pages * tokens_per_page\nprice, questions = 3.0, 300\nlong_cost = library / 1e6 * price * questions\nrag_cost = 2_000 / 1e6 * price * questions\nprint(f"المكتبة: {library:,} رمز")\nprint(f"سياق طويل يوميا: ${long_cost:,.2f}")\nprint(f"استرجاع يوميا: ${rag_cost:.2f}")',
          explanation: {
            ar: "حتى مكتبة متوسطة (مليونا رمز) تجعل السياق الطويل أغلى بألف مرة يوميًا؛ الحساب قبل البناء يوفر إعادة بناء لاحقة.",
            en: "Even a medium library (two million tokens) makes long context a thousand times pricier daily; computing before building saves rebuilding later.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الضبط الدقيق يعلّم السلوك والأسلوب، والاسترجاع يزوّد الحقائق الحديثة القابلة للعرض.",
      "السياق الطويل ممتاز لمستند جلسة واحد وكارثي كمكتبة كاملة في كل سؤال.",
      "معايير الاختيار: الحجم والحداثة والمصدر والصلاحيات وكلفة السؤال.",
      "كلفة الاسترجاع تتناسب مع الإجابة، وكلفة الحشو تتناسب مع المكتبة كلها.",
      "الأنظمة الناضجة هجينة غالبًا، والترتيب الاقتصادي: موجّه ثم استرجاع ثم ضبط.",
    ],
    takeawaysEn: [
      "Fine-tuning teaches behavior and style; retrieval supplies fresh, showable facts.",
      "Long context is excellent for one session document, disastrous as a whole library per question.",
      "Selection criteria: size, freshness, source, permissions, per-question cost.",
      "Retrieval cost scales with the answer; stuffing cost scales with the whole library.",
      "Mature systems are often hybrid; economical order: prompt, then retrieval, then tuning.",
    ],
    glossary: [
      {
        term: "الضبط الدقيق (Fine-tuning)",
        definition: {
          ar: "تدريب إضافي لنموذج على أمثلة لتعديل سلوكه وأسلوبه.",
          en: "Further training a model on examples to adjust its behavior and style.",
        },
      },
      {
        term: "السياق الطويل (Long Context)",
        definition: {
          ar: "وضع نص ضخم كامل داخل موجّه واحد ليقرأه النموذج.",
          en: "Placing a huge full text inside one prompt for the model to read.",
        },
      },
      {
        term: "الرمز (Token)",
        definition: {
          ar: "وحدة النص التي يعالجها النموذج، جزء كلمة غالبًا.",
          en: "The text unit a model processes, usually a word piece.",
        },
      },
      {
        term: "خط الأساس (Baseline)",
        definition: {
          ar: "نسخة بسيطة مقاسة تقارن بها كل تحسين لاحق.",
          en: "A simple measured version against which later improvements compare.",
        },
      },
      {
        term: "الحل الهجين (Hybrid)",
        definition: {
          ar: "جمع أدوات متعددة كل في موضع قوتها.",
          en: "Combining several tools, each where it is strongest.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# عرض الدرس: قرار الأداة في سطر واحد لكل احتياج\nneeds = {"حقائق متغيرة": "RAG", "سلوك ثابت": "Fine-tuning",\n         "مستند واحد": "Long Context"}\nfor need, tool in needs.items():\n    print(need, "->", tool)',
    quiz: [
      {
        questionAr:
          "أسعار منتج تتغير أسبوعيًا ويجب عرض مصدرها للعميل. الأداة الأنسب؟",
        questionEn:
          "Product prices change weekly and their source must be shown. Best tool?",
        optionsAr: [
          "الضبط الدقيق",
          "الاسترجاع RAG",
          "حشو كل شيء سياقًا طويلًا",
          "نموذج أكبر",
        ],
        optionsEn: [
          "Fine-tuning",
          "Retrieval (RAG)",
          "Stuffing everything as long context",
          "A bigger model",
        ],
        answer: 1,
        explanationAr:
          "حقيقة متغيرة تحتاج مصدرًا: وثيقة محدثة واسترجاع وإجابة منسوبة.",
        explanationEn:
          "A changing fact needing a source: updated document, retrieval, cited answer.",
      },
      {
        questionAr: "الضبط الدقيق أقوى ما يكون في تعليم النموذج:",
        questionEn: "Fine-tuning is strongest at teaching the model:",
        optionsAr: [
          "أسعار اليوم",
          "صلاحيات الوثائق، تلقائيًا دون حاجة لقياس أو مراجعة أو متابعة",
          "أسلوبًا وصيغة وتصنيفًا ثابتًا",
          "قراءة عقد واحد",
        ],
        optionsEn: [
          "Today's prices",
          "Document permissions, automatically with no need for measurement or review",
          "Fixed style, format, and classification",
          "Reading one contract",
        ],
        answer: 2,
        explanationAr:
          "السلوك الثابت هو مجال الضبط الدقيق؛ الحقائق المتغيرة مجال الاسترجاع.",
        explanationEn:
          "Fixed behavior is fine-tuning's domain; changing facts are retrieval's.",
      },
      {
        questionAr: "كلفة السياق الطويل لكل سؤال تتناسب أساسًا مع:",
        questionEn: "Long-context cost per question scales mainly with:",
        optionsAr: [
          "طول الإجابة",
          "عدد المستخدمين",
          "لغة السؤال",
          "حجم النص المحشو كله",
        ],
        optionsEn: [
          "Answer length",
          "Number of users",
          "Question language",
          "The whole stuffed text size",
        ],
        answer: 3,
        explanationAr:
          "تدفع ثمن قراءة المكتبة كلها في كل سؤال، لا ثمن المقطع اللازم فقط.",
        explanationEn:
          "You pay for reading the whole library each question, not just the needed passage.",
      },
      {
        questionAr: "صلاحيات مختلفة لكل وثيقة تُفرض بأمان أكبر عندما:",
        questionEn: "Per-document permissions are enforced most safely when:",
        optionsAr: [
          "يُصفّى الاسترجاع بصلاحيات السائل قبل التوليد",
          "تُحشى الوثائق في موجّه واحد، وحده دون أي عامل آخر مؤثر في النتيجة إطلاقًا",
          "يُدرّب النموذج عليها كلها",
          "تُخفى الوثائق عن الجميع",
        ],
        optionsEn: [
          "Retrieval is filtered by the asker's permissions before generation",
          "Documents are stuffed in one prompt, alone with no other factor affecting the outcome at all",
          "The model is trained on all of them",
          "Documents are hidden from everyone",
        ],
        answer: 0,
        explanationAr:
          "التصفية عند الاسترجاع تمنع وصول نص غير مصرح به إلى النموذج أصلًا.",
        explanationEn:
          "Filtering at retrieval prevents unauthorized text from reaching the model at all.",
      },
    ],
  },
  {
    slug: "document-loading-parsing",
    titleAr:
      "تحميل الوثائق وتحليلها (Document Loading & Parsing): من ملفات فوضوية إلى نص نظيف ببيانات وصفية",
    titleEn:
      "Document Loading and Parsing: From Messy Files to Clean Text with Metadata",
    summaryAr:
      "وثائقك الحقيقية ملفات PDF وصفحات ويب وجداول وعروض تقديمية، لا نصًا نظيفًا جاهزًا. تتعلم خط التحميل والتحليل (Loading & Parsing): استخراج النص مع الحفاظ على العناوين والجداول، والبيانات الوصفية (Metadata) التي تحمل المصدر والصلاحية والتاريخ، وتنظيف الضجيج دون حذف المعنى.",
    summaryEn:
      "Your real documents are PDFs, web pages, spreadsheets, and slide decks, not ready clean text. Learn the loading and parsing pipeline: extracting text while preserving headings and tables, metadata carrying source, permission, and date, and cleaning noise without deleting meaning.",
    duration: "75 دقيقة",
    source: "https://docs.llamaindex.ai/en/stable/module_guides/loading/",
    prerequisitesAr: [
      "الدرسان السابقان: هيكل RAG واختيار الأداة.",
      "قراءة ملفات نصية في Python ومعالجة سلاسل نصية أساسية.",
    ],
    prerequisitesEn: [
      "Previous two lessons: RAG skeleton and tool choice.",
      "Reading text files and basic string handling in Python.",
    ],
    objectivesAr: [
      "وصف خط التحميل والتحليل ومراحله: اكتشاف، استخراج، تنظيف، بيانات وصفية.",
      "التعامل مع صعوبات PDF: أعمدة متعددة وجداول وصور ممسوحة تحتاج OCR.",
      "تصميم بيانات وصفية (Metadata) لكل وثيقة: مصدر وتاريخ وصلاحية ولغة وإصدار.",
      "تنظيف النص العربي من ضجيج الترويسات وأرقام الصفحات دون كسر المعنى.",
      "بناء محمّل صغير يحول نصًا خامًا فوضويًا إلى وثيقة منظمة قابلة للفهرسة.",
    ],
    objectivesEn: [
      "Describe the loading/parsing pipeline: discover, extract, clean, metadata.",
      "Handle PDF difficulties: multi-column layouts, tables, scanned images needing OCR.",
      "Design per-document metadata: source, date, permission, language, version.",
      "Clean Arabic text of header/footer and page-number noise without breaking meaning.",
      "Build a miniature loader turning messy raw text into a structured indexable document.",
    ],
    explanationAr: [
      "قاعدة قاسية في أنظمة RAG: جودة الإجابة لا تتجاوز جودة النص المستخرج. إذا خلط محلل PDF عمودين في سطر واحد، أو أسقط جدول الأسعار، أو قرأ الترويسة المكررة في كل صفحة كأنها محتوى، فسيسترجع النظام هذا التشويش بثقة ويولّد إجابات مشوشة، وستظن أن المشكلة في النموذج بينما هي في أول خطوة. التحميل (Loading) هو جلب الملفات من مصادرها: مجلدات، مواقع، قواعد بيانات، أنظمة إدارة محتوى. والتحليل (Parsing) هو تحويل كل ملف إلى نص منظم مع بنيته: عناوين وفقرات وجداول وقوائم، لأن البنية نفسها معلومة سنحتاجها عند التقطيع والاستشهاد.",
      "لكل صيغة ملف فخاخها. PDF صُمم للعرض لا لاستخراج النص: قد يخزن الحروف بترتيب رسمها لا ترتيب قراءتها، والعربية فيه خصوصًا قد تخرج حروفها معكوسة أو مفككة الأشكال إذا كان الملف مولدًا بأدوات قديمة. الجداول في PDF مجرد خطوط ونصوص متقاربة، واستخراجها كجدول يحتاج أدوات متخصصة. الصور الممسوحة ضوئيًا لا نص فيها أصلًا وتحتاج تعرفًا ضوئيًا على الحروف (Optical Character Recognition, OCR) بجودة عربية متفاوتة. صفحات الويب تحمل قوائم تنقل وإعلانات وتذييلات يجب نزعها والإبقاء على جسم المقال. ملفات Word وPowerPoint أسهل لأن بنيتها معلنة، لكن التعليقات والملاحظات المخفية قد تتسرب إن لم تنتبه.",
      "البيانات الوصفية (Metadata) هي بطاقة هوية كل وثيقة ومقطع: المصدر والرابط، العنوان، تاريخ التحديث، الإصدار، اللغة، القسم المالك، ومستوى الصلاحية. بدونها لا تستطيع الاستشهاد بالمصدر، ولا تصفية الصلاحيات، ولا معرفة أن مقطعًا قديم يجب حذفه عند تحديث وثيقته، ولا تشخيص إجابة خاطئة. قاعدة عملية: كل مقطع يدخل الفهرس يجب أن يجيب وحده عن: من أين جئت؟ متى حُدّثت؟ من يحق له رؤيتي؟ إذا عجز مقطع عن الإجابة فهو غير جاهز للفهرسة مهما كان نصه جميلًا.",
      "التنظيف (Cleaning) موازنة دقيقة: احذف الترويسات والتذييلات المكررة وأرقام الصفحات والمسافات الزائدة وعلامات الترميز المكسورة، لكن لا تحذف أرقام المواد القانونية ولا وحدات القياس ولا نفيًا يقلب المعنى مثل «لا يجوز». وفي العربية انتبه لتوحيد أشكال الحروف والهمزات عند الفهرسة مع الاحتفاظ بالنص الأصلي للعرض، وهو موضوع درس النص العربي لاحقًا. في هذا الدرس نبني محمّلًا صغيرًا بمكتبة Python القياسية يحاكي المراحل: نص خام فوضوي يدخل، ووثيقة منظمة ببيانات وصفية تخرج، ثم نرى أدوات حقيقية مثل محملات LangChain وLlamaIndex كأمثلة موثقة.",
    ],
    explanationEn: [
      "A harsh RAG rule: answer quality never exceeds extracted-text quality. If a PDF parser mixes two columns into one line, drops the price table, or reads the repeated header on every page as content, the system will retrieve that noise confidently and generate noisy answers — and you will blame the model while the fault sits in step one. Loading fetches files from their sources: folders, websites, databases, content systems. Parsing converts each file into structured text with its structure: headings, paragraphs, tables, lists — because structure itself is information we need for chunking and citation.",
      "Every file format has traps. PDF was designed for display, not text extraction: it may store letters in drawing order, not reading order, and Arabic in it especially may come out reversed or with broken letter forms if generated by old tools. Tables in PDF are just lines and nearby text; extracting them as tables needs specialized tools. Scanned images contain no text at all and need optical character recognition (OCR) of varying Arabic quality. Web pages carry navigation menus, ads, and footers to strip, keeping the article body. Word and PowerPoint files are easier because their structure is declared, but comments and hidden notes can leak if you are careless.",
      "Metadata is the identity card of every document and passage: source and link, title, update date, version, language, owning department, permission level. Without it you cannot cite sources, filter permissions, know an old passage must be deleted when its document updates, or diagnose a wrong answer. Practical rule: every passage entering the index must alone answer: where did I come from? When was I updated? Who may see me? A passage unable to answer is not ready to index, however beautiful its text.",
      "Cleaning is a delicate balance: remove repeated headers/footers, page numbers, excess whitespace, broken encoding marks — but never delete legal article numbers, measurement units, or a negation flipping meaning like 'not permitted'. In Arabic, mind unifying letter and hamza forms for indexing while keeping the original text for display, a topic of the later Arabic-text lesson. In this lesson we build a miniature loader with Python's standard library simulating the stages: messy raw text in, structured document with metadata out, then see real tools like LangChain and LlamaIndex loaders as documented examples.",
    ],
    sections: [
      {
        title: {
          ar: "محمّل صغير: من نص فوضوي إلى وثيقة منظمة",
          en: "Miniature loader: messy text to structured document",
        },
        paragraphs: {
          ar: [
            "النص الخام القادم من استخراج PDF غالبًا يشبه: ترويسة مكررة «أكاديمية سند — دليل الطالب»، رقم صفحة وحيد في سطر، مسافات مضاعفة، وأسطر فارغة كثيرة، ثم المحتوى الحقيقي. محمّلنا الصغير يطبق قواعد تنظيف صريحة: حذف سطر الترويسة المعروف، حذف سطر رقم الصفحة، ضغط المسافات، وضم الأسطر، ثم يرفق بيانات وصفية كاملة. كل قاعدة مكتوبة ومختبرة، لا سحر أسود؛ فعندما يختفي سطر مهم يومًا تعرف أي قاعدة حذفته.",
            "لاحظ فصل النص الأصلي عن النص المنظف: نحتفظ بالأصلي للمراجعة والاستشهاد، ونفهرس المنظف. ولاحظ أن البيانات الوصفية تُبنى عند التحميل لا تُستنتج لاحقًا من النص؛ فتاريخ التحديث والصلاحية معلومة مصدر لا معلومة محتوى. هذا الانضباط المبكر هو ما يجعل تحديث الوثائق وحذفها وتصفية صلاحياتها ممكنًا في الإنتاج.",
          ],
          en: [
            "Raw text from PDF extraction often looks like: a repeated header 'Sanad Academy — Student Guide', a lone page number on a line, doubled spaces, many blank lines, then the real content. Our miniature loader applies explicit cleaning rules: drop the known header line, drop the page-number line, compress whitespace, join lines, then attach full metadata. Every rule is written and testable, no black magic; when an important line disappears one day you know which rule removed it.",
            "Note separating original from cleaned text: keep the original for review and citation, index the cleaned. Note metadata is built at loading, not inferred later from text; update date and permission are source facts, not content facts. This early discipline is what makes updating, deleting, and permission-filtering documents possible in production.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# محمّل صغير: تنظيف نص خام وإرفاق بيانات وصفية\nimport re\n\nRAW = """أكاديمية سند — دليل الطالب\n12\nرسوم   التسجيل  500 جنيه\n\nتشمل الرسوم الكتب والشهادة.\nأكاديمية سند — دليل الطالب"""\n\ndef clean(raw):\n    lines = []\n    for line in raw.splitlines():\n        line = re.sub(r"\\s+", " ", line).strip()  # ضغط المسافات\n        if not line: continue                      # سطر فارغ\n        if line == "أكاديمية سند — دليل الطالب": continue  # ترويسة مكررة\n        if line.isdigit(): continue                # رقم صفحة\n        lines.append(line)\n    return " ".join(lines)\n\ndoc = {\n    "text": clean(RAW),\n    "metadata": {"source": "دليل الطالب.pdf", "page": 12,\n                 "updated": "2026-12-01", "permission": "students",\n                 "language": "ar"},\n}\nprint(doc["text"])\nprint(doc["metadata"])',
          explanation: {
            ar: "القواعد بالترتيب: ضغط المسافات المتكررة، تخطي الفارغ، تخطي الترويسة المعروفة حرفيًا، تخطي سطر الرقم الوحيد، ثم ضم الباقي. المخرجات نص نظيف من جملتين مع بطاقة بيانات كاملة. في الإنتاج تُكتشف الترويسات تلقائيًا بتكرارها عبر الصفحات، لكن المبدأ واحد: قواعد صريحة قابلة للفحص.",
            en: "Rules in order: compress repeated whitespace, skip blanks, skip the known header literally, skip the lone-number line, join the rest. Output is clean two-sentence text with a full metadata card. In production headers are detected automatically by repetition across pages, but the principle is one: explicit, inspectable rules.",
          },
          expectedOutput:
            "رسوم التسجيل 500 جنيه تشمل الرسوم الكتب والشهادة.\n{'source': 'دليل الطالب.pdf', 'page': 12, 'updated': '2026-12-01', 'permission': 'students', 'language': 'ar'}",
        },
      },
      {
        title: {
          ar: "الجداول والعناوين: البنية معلومة لا زخرفة",
          en: "Tables and headings: structure is information, not decoration",
        },
        paragraphs: {
          ar: [
            "جدول أسعار مستخرج كنص مسطح يتحول إلى سلسلة أرقام يتيمة: «الأساسي 500 المتقدم 900 الاحترافي 1500» دون معرفة أي رقم لأي باقة إذا اختل الترتيب. الحفاظ على الجدول كبنية صفوف وأعمدة، أو تحويل كل صف إلى جملة صريحة «باقة المتقدم: 900 جنيه»، يجعل الاسترجاع والتوليد دقيقين. كذلك العناوين: مقطع تحت عنوان «سياسة الاسترداد» يفهم معناه من عنوانه، فإرفاق مسار العناوين بكل مقطع (دليل الطالب > الرسوم > الاسترداد) يحسن الاسترجاع والاستشهاد معًا.",
            "أدوات التحليل الحديثة تستخرج بنية المستند: عناوين بمستوياتها وجداول وقوائم وصورًا بعناوينها، وبعضها يستخدم نماذج رؤية لفهم التخطيط. لكن لا تعتمد عليها عمياء: عيّنة فحص يدوية من كل نوع وثيقة قبل الفهرسة الجماعية تكشف كوارث صامتة مثل جدول مقلوب الأعمدة في العربية من اليمين لليسار. افحص عشر صفحات بعينك قبل أن تفهرس عشرة آلاف.",
          ],
          en: [
            "A price table extracted as flat text becomes orphan numbers: 'basic 500 advanced 900 professional 1500' with no certainty which number belongs to which plan if order shifts. Keeping the table as row/column structure, or turning each row into an explicit sentence 'Advanced plan: 900 pounds', makes retrieval and generation precise. Headings likewise: a passage under 'Refund policy' gets meaning from its heading, so attaching the heading path to each passage (Student Guide > Fees > Refunds) improves retrieval and citation together.",
            "Modern parsing tools extract document structure: leveled headings, tables, lists, captioned images, some using vision models to understand layout. But do not trust them blindly: a manual sample check of each document type before bulk indexing reveals silent disasters like a table with reversed columns in right-to-left Arabic. Inspect ten pages with your eyes before indexing ten thousand.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تحويل صفوف جدول إلى جمل صريحة قابلة للاسترجاع الدقيق\nrows = [\n    ("الأساسي", 500, "شهر واحد"),\n    ("المتقدم", 900, "ثلاثة أشهر"),\n    ("الاحترافي", 1500, "ستة أشهر"),\n]\nfor name, price, duration in rows:\n    sentence = f"باقة {name}: السعر {price} جنيه، المدة {duration}."\n    print(sentence)\nprint("كل جملة تحمل سياقها كاملا: لا أرقام يتيمة")',
          explanation: {
            ar: "كل صف صار جملة مكتملة السياق: اسم الباقة وسعرها ومدتها في سطر واحد، فإذا استُرجعت الجملة وحدها فهمها النموذج والمستخدم دون الجدول كله. هذا التحويل البسيط من أكثر تحسينات جودة RAG أثرًا وأقلها كلفة.",
            en: "Each row became a self-contained sentence: plan name, price, duration in one line, so if retrieved alone the model and user understand it without the whole table. This simple transform is among the highest-impact, lowest-cost RAG quality improvements.",
          },
          expectedOutput:
            "باقة الأساسي: السعر 500 جنيه، المدة شهر واحد.\nباقة المتقدم: السعر 900 جنيه، المدة ثلاثة أشهر.\nباقة الاحترافي: السعر 1500 جنيه، المدة ستة أشهر.\nكل جملة تحمل سياقها كاملا: لا أرقام يتيمة",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: عربية PDF قد تخرج معكوسة",
            en: "Warning: PDF Arabic may come out reversed",
          },
          body: {
            ar: "بعض ملفات PDF العربية القديمة تخزن الحروف بأشكال عرضها وترتيب رسمها، فيخرج النص معكوسًا أو مفككًا. اختبر الاستخراج على عينة قبل بناء أي شيء، وإن فسد النص فالحل إعادة توليد الملف من مصدره أو OCR عربي جيد، لا معالجات لاحقة يائسة.",
            en: "Some old Arabic PDFs store letters in presentation forms and drawing order, so extracted text comes out reversed or broken. Test extraction on a sample before building anything; if text is corrupt, regenerate the file from source or use good Arabic OCR, not desperate post-fixes.",
          },
        },
      },
      {
        title: {
          ar: "أدوات حقيقية: محملات LangChain وLlamaIndex",
          en: "Real tools: LangChain and LlamaIndex loaders",
        },
        paragraphs: {
          ar: [
            "في المشاريع الحقيقية لا تكتب محلل PDF بنفسك؛ تستخدم محملات (Loaders) جاهزة: LangChain يوفر محملات لمئات الصيغ والمصادر، وLlamaIndex يوفر قارئات (Readers) مشابهة، وكلاهما يعيد وثائق بنص وبيانات وصفية بالشكل الذي بنيناه صغيرًا. المثال الموثق التالي يوضح الشكل العام؛ لا يعمل دون تثبيت الحزم وملف حقيقي، ولهذا نسميه مثالًا موثقًا لا مخرجات منفذة هنا. المهم أن ترى أن واجهة الأدوات تطابق هيكلنا اليدوي: نص + بيانات وصفية.",
            "اختيار الأداة قرار صيانة لا موضة: تحقق من دعم العربية في المحلل، ومن نشاط المشروع، ومن قدرتك على فحص مخرجاته وتعديل قواعده. وأيًا كانت الأداة، أبقِ خطوة فحص عينة بشرية وقياس جودة استخراج: نسبة الصفحات الفارغة، ومتوسط طول النص، ووجود جداول مكسورة. التحميل الصامت بلا مقاييس هو كيف تدخل آلاف الصفحات الفاسدة إلى فهرس يبدو سليمًا.",
          ],
          en: [
            "In real projects you do not write a PDF parser yourself; you use ready loaders: LangChain provides loaders for hundreds of formats and sources, LlamaIndex similar readers, both returning documents with text and metadata in the shape we built in miniature. The documented example below shows the general form; it does not run without installing packages and a real file, hence 'documented example', not executed output here. What matters: tool interfaces match our hand-built skeleton — text plus metadata.",
            "Tool choice is a maintenance decision, not fashion: check Arabic support in the parser, project activity, and your ability to inspect and adjust its rules. Whatever the tool, keep a human sample check and extraction-quality metrics: empty-page ratio, average text length, broken tables. Silent loading without metrics is how thousands of corrupt pages enter an index that looks healthy.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# مثال موثق (يحتاج تثبيت langchain-community وملف PDF حقيقي)\n# from langchain_community.document_loaders import PyPDFLoader\n#\n# loader = PyPDFLoader("دليل-الطالب.pdf")\n# pages = loader.load()          # قائمة وثائق، واحدة لكل صفحة\n# for page in pages:\n#     print(page.metadata)       # المصدر ورقم الصفحة تلقائيا\n#     print(page.page_content[:200])  # أول 200 حرف للفحص البصري\n#\n# القاعدة: افحص عينة من المخرجات بعينك قبل الفهرسة الجماعية\nprint("مثال موثق: الشكل العام نص + بيانات وصفية لكل صفحة")',
          explanation: {
            ar: "المثال معلّق كتعليقات لأنه يحتاج حزمًا وملفًا غير موجودين هنا، وسطر الطباعة الأخير وحده منفذ. لاحظ أن كل صفحة وثيقة مستقلة ببياناتها، ما يسهل الاستشهاد برقم الصفحة وحذف صفحة محدثة دون لمس الباقي.",
            en: "The example is commented because it needs packages and a file not present here; only the final print runs. Note each page is its own document with metadata, easing page-number citation and deleting an updated page without touching the rest.",
          },
          expectedOutput: "مثال موثق: الشكل العام نص + بيانات وصفية لكل صفحة",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: كيف تتعامل مع كل نوع مصدر؟",
          en: "Decision: how to handle each source type?",
        },
        headers: {
          ar: ["المصدر", "الخطر الأكبر", "المعالجة الصحيحة"],
          en: ["Source", "Biggest risk", "Correct handling"],
        },
        rows: [
          {
            cellsAr: [
              "PDF نصي",
              "أعمدة مختلطة وترويسات مكررة وعربية معكوسة",
              "محلل بنية + فحص عينة + حذف الترويسات بالتكرار",
            ],
            cellsEn: [
              "Text PDF",
              "Mixed columns, repeated headers, reversed Arabic",
              "Structure parser + sample check + repetition-based header removal",
            ],
          },
          {
            cellsAr: [
              "PDF ممسوح ضوئيًا",
              "لا نص أصلًا",
              "OCR عربي ثم فحص جودة التعرف على عينة",
            ],
            cellsEn: [
              "Scanned PDF",
              "No text at all",
              "Arabic OCR, then sample-check recognition quality",
            ],
          },
          {
            cellsAr: [
              "صفحات ويب",
              "قوائم وإعلانات وتذييلات",
              "استخراج جسم المقال فقط مع الرابط وتاريخ الجلب",
            ],
            cellsEn: [
              "Web pages",
              "Menus, ads, footers",
              "Extract article body only, with URL and fetch date",
            ],
          },
          {
            cellsAr: [
              "جداول وأسعار",
              "أرقام يتيمة بلا سياق",
              "حفظ البنية أو تحويل كل صف إلى جملة صريحة",
            ],
            cellsEn: [
              "Tables and prices",
              "Orphan numbers without context",
              "Keep structure or turn each row into an explicit sentence",
            ],
          },
          {
            cellsAr: [
              "Word وPowerPoint",
              "تعليقات وملاحظات مخفية تتسرب",
              "استخراج المحتوى المعلن فقط ومراجعة البيانات الوصفية",
            ],
            cellsEn: [
              "Word and PowerPoint",
              "Hidden comments and notes leaking",
              "Extract declared content only; review metadata",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: فهرسة كل ما في المجلد دون فحص",
          en: "Mistake: indexing everything in the folder unchecked",
        },
        body: {
          ar: "مسودات قديمة وملفات مكررة ووثائق ملغاة ستنافس النسخ الصحيحة في الاسترجاع. جرد المصادر واعتماد النسخة الرسمية قبل التحميل.",
          en: "Old drafts, duplicates, and cancelled documents will compete with correct versions in retrieval. Inventory sources and approve the official version before loading.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: رمي البيانات الوصفية",
          en: "Mistake: discarding metadata",
        },
        body: {
          ar: "نص بلا مصدر وتاريخ وصلاحية لا يمكن الاستشهاد به ولا تحديثه ولا تصفيته. البيانات الوصفية نصف قيمة الوثيقة.",
          en: "Text without source, date, and permission cannot be cited, updated, or filtered. Metadata is half a document's value.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "تنبيه أمني: ملفات محملة قد تحمل تعليمات خبيثة",
          en: "Security: loaded files may carry malicious instructions",
        },
        body: {
          ar: "وثيقة من مصدر غير موثوق قد تحتوي نصًا يأمر النموذج بتجاهل تعليماته. صنّف مصادر التحميل بمستوى ثقة، وعامل نص الوثائق كبيانات لا أوامر دائمًا.",
          en: "A document from an untrusted source may contain text ordering the model to ignore its instructions. Classify loading sources by trust level, and always treat document text as data, not commands.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نظّف نصًا فوضويًا جديدًا",
          en: "Exercise: clean new messy text",
        },
        prompt: {
          ar: "اكتب نصًا خامًا يحاكي استخراج صفحة ويب: قائمة تنقل، عنوان، فقرتان، تذييل حقوق، ثم نظّفه بقواعد صريحة وأرفق بيانات وصفية.",
          en: "Write raw text simulating a web-page extraction: navigation menu, heading, two paragraphs, copyright footer, then clean it with explicit rules and attach metadata.",
        },
        requirements: {
          ar: [
            "قواعد حذف مكتوبة لكل ضجيج لا حذف يدوي صامت.",
            "بيانات وصفية: رابط وتاريخ ولغة وصلاحية.",
          ],
          en: [
            "Written removal rules for each noise type, no silent manual deletion.",
            "Metadata: URL, date, language, permission.",
          ],
        },
        hint: {
          ar: "القوائم والتذييلات تتكرر حرفيًا عبر الصفحات؛ التكرار هو إشارة الحذف.",
          en: "Menus and footers repeat literally across pages; repetition is the removal signal.",
        },
        solution: {
          language: "python",
          code: '# حل: تنظيف استخراج صفحة ويب بقواعد صريحة\nRAW = ["الرئيسية | الكورسات | تواصل", "سياسة الاسترداد",\n       "يمكن استرداد الرسوم خلال أسبوعين من التسجيل.",\n       "يُخصم رسم إداري قدره 50 جنيها.", "© 2026 أكاديمية سند"]\nNOISE = {"الرئيسية | الكورسات | تواصل", "© 2026 أكاديمية سند"}\nkept = [l for l in RAW if l not in NOISE]\ndoc = {"title": kept[0], "text": " ".join(kept[1:]),\n       "metadata": {"url": "https://example.edu/refund", "language": "ar",\n                    "permission": "public"}}\nprint(doc["title"])\nprint(doc["text"])\nprint(doc["metadata"])',
          explanation: {
            ar: "فصلنا العنوان عن الجسم وحذفنا الضجيج المعروف بقائمة صريحة، فصار النص جاهزًا للتقطيع والفهرسة مع هويته الكاملة.",
            en: "We separated heading from body and removed known noise by explicit list, making the text ready for chunking and indexing with full identity.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم بطاقة بيانات وصفية لمجالك",
          en: "Exercise: design a metadata card for your domain",
        },
        prompt: {
          ar: "اختر مجالًا (مستشفى، جامعة، متجر) وصمم حقول البيانات الوصفية لكل وثيقة مع سبب كل حقل: ماذا يكسر غيابه؟",
          en: "Pick a domain (hospital, university, shop) and design metadata fields per document with each field's reason: what breaks without it?",
        },
        requirements: {
          ar: [
            "ستة حقول على الأقل مع سبب عملي لكل حقل.",
            "حقل صلاحية وحقل تاريخ تحديث إلزاميان في التصميم.",
          ],
          en: [
            "At least six fields with a practical reason each.",
            "Permission and update-date fields mandatory in the design.",
          ],
        },
        hint: {
          ar: "تخيل يوم التحديث ويوم تسريب الصلاحية ويوم الاستشهاد؛ الحقول تولد من هذه الأيام.",
          en: "Imagine update day, permission-leak day, and citation day; fields are born from those days.",
        },
        solution: {
          language: "python",
          code: '# حل نموذجي: بطاقة بيانات وثيقة جامعية\nCARD = {\n    "source": "دليل القبول 2026.pdf — للاستشهاد والحذف عند التحديث",\n    "updated": "2026-11-15 — لاكتشاف النسخ القديمة",\n    "permission": "students — لمنع وصول غير الطلاب",\n    "language": "ar — لتوجيه المعالجة العربية",\n    "owner": "شؤون الطلاب — لمن نسأل عند التعارض",\n    "version": "3 — لتمييز النسخ المتزامنة",\n}\nfor field, reason in CARD.items():\n    print(field, "->", reason)',
          explanation: {
            ar: "كل حقل مربوط بيوم أزمة حقيقي؛ هذا هو اختبار أي حقل بيانات وصفية: ما اليوم الذي ينقذك فيه؟",
            en: "Each field is tied to a real crisis day; that is the test for any metadata field: which day does it save you?",
          },
        },
      },
    ],
    takeawaysAr: [
      "جودة الإجابة لا تتجاوز جودة النص المستخرج؛ التحليل أول خطوة وأخطرها صمتًا.",
      "لكل صيغة فخاخها: PDF والعربية والجداول والصور الممسوحة وصفحات الويب.",
      "البيانات الوصفية بطاقة هوية كل مقطع: مصدر وتاريخ وصلاحية ولغة وإصدار.",
      "التنظيف قواعد صريحة قابلة للفحص، تحذف الضجيج وتحفظ النفي والأرقام والوحدات.",
      "افحص عينة بعينك وقِس جودة الاستخراج قبل الفهرسة الجماعية.",
    ],
    takeawaysEn: [
      "Answer quality never exceeds extracted-text quality; parsing is step one and the silently riskiest.",
      "Every format has traps: PDF, Arabic, tables, scans, web pages.",
      "Metadata is each passage's identity card: source, date, permission, language, version.",
      "Cleaning is explicit inspectable rules removing noise while preserving negation, numbers, units.",
      "Eye-check a sample and measure extraction quality before bulk indexing.",
    ],
    glossary: [
      {
        term: "التحميل (Loading)",
        definition: {
          ar: "جلب الملفات من مصادرها إلى خط المعالجة.",
          en: "Fetching files from their sources into the pipeline.",
        },
      },
      {
        term: "التحليل (Parsing)",
        definition: {
          ar: "تحويل ملف إلى نص منظم بعناوينه وجداوله وفقراته.",
          en: "Converting a file into structured text with headings, tables, paragraphs.",
        },
      },
      {
        term: "البيانات الوصفية (Metadata)",
        definition: {
          ar: "معلومات عن الوثيقة: مصدر وتاريخ وصلاحية ولغة.",
          en: "Information about the document: source, date, permission, language.",
        },
      },
      {
        term: "التعرف الضوئي (OCR)",
        definition: {
          ar: "استخراج نص من صورة ممسوحة ضوئيًا.",
          en: "Extracting text from a scanned image.",
        },
      },
      {
        term: "التنظيف (Cleaning)",
        definition: {
          ar: "حذف ضجيج الاستخراج مع الحفاظ على المعنى كاملًا.",
          en: "Removing extraction noise while preserving full meaning.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# عرض الدرس: وثيقة منظمة = نص نظيف + بطاقة هوية\ndoc = {"text": "رسوم التسجيل 500 جنيه تشمل الكتب",\n       "metadata": {"source": "دليل الطالب.pdf", "page": 12,\n                    "permission": "students"}}\nprint(doc["text"])\nprint("المصدر:", doc["metadata"]["source"], "صفحة", doc["metadata"]["page"])',
    quiz: [
      {
        questionAr: "لماذا يُعد تحليل الوثائق أخطر خطوة صامتة؟",
        questionEn: "Why is document parsing the silently riskiest step?",
        optionsAr: [
          "لأنه الأبطأ دائمًا، في كل مرة وبغض النظر عن نوع السؤال والوثيقة",
          "لأنه يحتاج إنترنت",
          "لأنه يستهلك ذاكرة",
          "لأن تشويش الاستخراج يُسترجع بثقة ويُلام النموذج",
        ],
        optionsEn: [
          "Because it is always slowest, every time regardless of question or document type",
          "Because it needs internet",
          "Because it uses memory",
          "Because extraction noise gets retrieved confidently and the model is blamed",
        ],
        answer: 3,
        explanationAr:
          "نص مشوش في الفهرس ينتج إجابات مشوشة تبدو كفشل نموذج وهي فشل استخراج.",
        explanationEn:
          "Noisy text in the index produces noisy answers that look like model failure but are extraction failure.",
      },
      {
        questionAr: "مقطع بلا بيانات وصفية يعجز أساسًا عن:",
        questionEn: "A passage without metadata fundamentally cannot:",
        optionsAr: [
          "الاستشهاد بمصدره وتصفية صلاحيته وتحديثه",
          "الظهور في البحث، وحده دون أي عامل آخر مؤثر في النتيجة إطلاقًا",
          "أن يكون عربيًا",
          "أن يكون قصيرًا",
        ],
        optionsEn: [
          "Be cited, permission-filtered, and updated",
          "Appear in search, alone with no other factor affecting the outcome at all",
          "Be Arabic",
          "Be short",
        ],
        answer: 0,
        explanationAr:
          "المصدر والتاريخ والصلاحية هي ما يجعل المقطع قابلًا للإدارة في الإنتاج.",
        explanationEn:
          "Source, date, and permission make a passage manageable in production.",
      },
      {
        questionAr: "جدول أسعار مستخرج كأرقام متتالية خطره:",
        questionEn: "A price table extracted as consecutive numbers risks:",
        optionsAr: [
          "بطء الاسترجاع",
          "أرقام يتيمة لا يُعرف صاحبها عند اختلال الترتيب",
          "كبر حجم الملف",
          "تغير اللغة",
        ],
        optionsEn: [
          "Slow retrieval",
          "Orphan numbers whose owner is unknown if order shifts",
          "Large file size",
          "Language change",
        ],
        answer: 1,
        explanationAr: "تحويل كل صف إلى جملة صريحة يحفظ ربط الرقم بصاحبه.",
        explanationEn:
          "Turning each row into an explicit sentence preserves each number's owner.",
      },
      {
        questionAr: "قبل فهرسة عشرة آلاف صفحة، الخطوة الأهم:",
        questionEn: "Before indexing ten thousand pages, the key step is:",
        optionsAr: [
          "شراء خادم أكبر",
          "تغيير النموذج",
          "فحص عينة بعينك وقياس جودة الاستخراج",
          "حذف البيانات الوصفية، دائمًا حتى في الحالات الحدية والاستثنائية كلها",
        ],
        optionsEn: [
          "Buying a bigger server",
          "Changing the model",
          "Eye-checking a sample and measuring extraction quality",
          "Deleting metadata, always, even in every edge and exceptional case",
        ],
        answer: 2,
        explanationAr:
          "العينة تكشف كوارث صامتة كالعربية المعكوسة والجداول المكسورة قبل تضخيمها.",
        explanationEn:
          "A sample reveals silent disasters like reversed Arabic and broken tables before amplifying them.",
      },
    ],
  },
  {
    slug: "chunking-strategies",
    titleAr:
      "استراتيجيات التقطيع (Chunking): كيف تقسم الوثائق إلى مقاطع يسترجعها النظام بدقة؟",
    titleEn:
      "Chunking Strategies: How to Split Documents into Passages the System Retrieves Precisely",
    summaryAr:
      "النموذج لا يقرأ مكتبتك كلها؛ يقرأ مقاطع مسترجعة. التقطيع (Chunking) يقرر حجم كل مقطع وحدوده وتداخله، وهو قرار يحدد دقة الاسترجاع وجودة الإجابة معًا. تتعلم التقطيع الثابت والبنيوي والدلالي، والتداخل (Overlap)، ولماذا المقطع الصغير جدًا والكبير جدًا كلاهما فاشل.",
    summaryEn:
      "The model does not read your whole library; it reads retrieved passages. Chunking decides each passage's size, boundaries, and overlap — a decision shaping retrieval precision and answer quality together. Learn fixed, structural, and semantic chunking, overlap, and why too-small and too-large passages both fail.",
    duration: "80 دقيقة",
    source:
      "https://docs.llamaindex.ai/en/stable/optimizing/basic_strategies/basic_strategies/",
    prerequisitesAr: [
      "الدرس السابق: وثائق نظيفة ببيانات وصفية جاهزة للتقسيم.",
      "فكرة أن الاسترجاع يختار مقاطع لا وثائق كاملة.",
    ],
    prerequisitesEn: [
      "Previous lesson: clean documents with metadata ready to split.",
      "The idea that retrieval selects passages, not whole documents.",
    ],
    objectivesAr: [
      "شرح لماذا نقطّع أصلًا وعلاقة حجم المقطع بدقة الاسترجاع واكتمال السياق.",
      "تنفيذ تقطيع ثابت الحجم مع تداخل (Overlap) بمكتبة Python القياسية.",
      "التقطيع البنيوي على العناوين والفقرات وحفظ مسار العناوين مع كل مقطع.",
      "تقدير حجم المقطع المناسب بالرموز وتجربته على نص عربي حقيقي.",
      "تشخيص فشلين متقابلين: مقطع يفتت المعنى ومقطع يغرق الإجابة في الضجيج.",
    ],
    objectivesEn: [
      "Explain why we chunk and how passage size relates to retrieval precision and context completeness.",
      "Implement fixed-size chunking with overlap in Python's standard library.",
      "Structural chunking on headings and paragraphs, keeping heading path per passage.",
      "Estimate suitable passage size in tokens and test it on real Arabic text.",
      "Diagnose two opposite failures: a passage fragmenting meaning, one drowning the answer in noise.",
    ],
    explanationAr: [
      "تخيل أنك تسأل أمين مكتبة عن رسوم التسجيل، فيحضر لك الدليل كاملًا من 300 صفحة ويقول «الإجابة في الداخل». هذا ما يحدث إن فهرست وثائق كاملة كمقاطع: الاسترجاع يعيد وثيقة ضخمة، والنموذج يغرق في نص لا علاقة لمعظمه بالسؤال، والكلفة ترتفع، والدقة تنخفض. والعكس: إن قطعت الدليل إلى جمل منفردة، قد تسترجع جملة «وتشمل الكتب والشهادة» دون أن تعرف ما الذي يشملها، لأن جملة الرسوم في مقطع آخر. التقطيع (Chunking) هو فن تقسيم الوثيقة إلى مقاطع (Chunks) كل منها مكتمل المعنى قدر الإمكان، صغير بما يكفي للدقة، كبير بما يكفي للسياق.",
      "أبسط استراتيجية: حجم ثابت (Fixed-size) بعدد حروف أو رموز، مثل 500 رمز لكل مقطع، مع تداخل (Overlap) مثل 50 رمزًا مكررًا بين مقطعين متتاليين حتى لا تنقطع جملة مهمة على الحد الفاصل فتضيع من الطرفين. هذه الطريقة سريعة ومتوقعة وتنجح كنقطة بداية، لكنها عمياء عن المعنى: قد تقطع جدولًا في منتصفه أو تفصل شرطًا عن حكمه مثل «يُستثنى من ذلك...» في مقطع و«الطلاب المتفوقون» في التالي. لذلك تُفضّل غالبًا حدود طبيعية: فقرات وعناوين وأقسام.",
      "التقطيع البنيوي (Structural Chunking) يتبع بنية المستند التي حافظنا عليها في درس التحليل: كل قسم تحت عنوان مقطع أو مجموعة مقاطع، مع إرفاق مسار العناوين بكل مقطع. والتقطيع الدلالي (Semantic Chunking) يذهب أبعد: يقيس تشابه معنى الجمل المتتالية ويقطع حيث يتغير الموضوع فعلًا. وهناك تقنيات متقدمة مثل مقاطع صغيرة للاسترجاع مع سياق أب أكبر للتوليد (Parent-child)، وملخصات أو أسئلة مولدة لكل مقطع. لكن ابدأ بالبنيوي مع حجم مستهدف وتداخل، وقِس، ثم رقِّ عند الحاجة؛ فالتعقيد بلا قياس زخرفة مكلفة.",
      "كم حجم المقطع؟ لا رقم سحريًا واحدًا، لكن نطاقًا عمليًا شائعًا بين 200 و800 رمز للمقاطع النصية العامة، أصغر للأسئلة الدقيقة والحقائق المفردة، وأكبر للشرح والاستدلال المتصل. العربية تضيف اعتبارًا: الرمز الواحد في كثير من النماذج يغطي جزءًا أصغر من الكلمة العربية مقارنة بالإنجليزية، فعدد الرموز لنفس المعنى أعلى؛ اختبر على نصك الحقيقي لا على أمثلة إنجليزية. والقاعدة الذهبية: كل مقطع يجب أن يُفهم وحده إذا قُرئ منفردًا، لأن هذا بالضبط ما سيحدث عند استرجاعه.",
    ],
    explanationEn: [
      "Imagine asking a librarian about registration fees and being handed the whole 300-page guide with 'the answer is inside'. That is indexing whole documents as passages: retrieval returns a huge document, the model drowns in mostly irrelevant text, cost rises, accuracy falls. Conversely, cut the guide into single sentences and you may retrieve 'and it includes books and the certificate' without knowing what 'it' is, because the fees sentence sits in another passage. Chunking is the art of splitting a document into chunks each as meaning-complete as possible: small enough for precision, large enough for context.",
      "The simplest strategy: fixed size in characters or tokens, e.g. 500 tokens per chunk, with overlap like 50 tokens repeated between consecutive chunks so an important sentence is not cut at the boundary and lost from both sides. Fast and predictable, a good starting point, but blind to meaning: it may cut a table mid-way or separate a condition from its ruling, like 'excepted from this...' in one chunk and 'outstanding students' in the next. Natural boundaries are therefore usually preferred: paragraphs, headings, sections.",
      "Structural chunking follows the document structure we preserved in the parsing lesson: each section under a heading is a chunk or chunk group, with the heading path attached to each chunk. Semantic chunking goes further: measuring meaning similarity of consecutive sentences and cutting where the topic truly changes. Advanced techniques exist — small chunks for retrieval with a larger parent context for generation (parent-child), summaries or generated questions per chunk. But start structural with a target size and overlap, measure, then upgrade as needed; complexity without measurement is expensive decoration.",
      "How large a chunk? No single magic number, but a common practical range is 200–800 tokens for general text passages: smaller for precise questions and single facts, larger for connected explanation and reasoning. Arabic adds a consideration: one token in many models covers a smaller piece of an Arabic word than of an English one, so token counts for the same meaning run higher; test on your real text, not English examples. Golden rule: every chunk must make sense read alone, because that is exactly what happens when it is retrieved.",
    ],
    sections: [
      {
        title: {
          ar: "تقطيع ثابت مع تداخل بيدك",
          en: "Fixed-size chunking with overlap by hand",
        },
        paragraphs: {
          ar: [
            "ننفذ أبسط مقطّع: نوافذ حروف بحجم ثابت وخطوة أصغر من الحجم بمقدار التداخل. إذا كان الحجم 120 حرفًا والتداخل 30، تبدأ النوافذ عند 0 ثم 90 ثم 180، فيتكرر آخر 30 حرفًا من كل مقطع في بداية التالي. هذا التكرار مقصود ومدفوع الثمن تخزينًا، لكنه ينقذ المعنى الواقع على الحدود. لاحظ في المخرجات كيف تظهر عبارة حدودية في مقطعين متتاليين.",
            "جرّب بنفسك تغيير الحجم والتداخل واقرأ المقاطع بعينك كأنك النموذج: هل يُفهم كل مقطع وحده؟ هذا الفحص البصري البسيط، على عينة من وثائقك الحقيقية، يكشف معظم مشكلات التقطيع قبل أي قياس آلي. المقطّعات الاحترافية في LangChain وLlamaIndex تفعل هذا مع احترام حدود الجمل والفقرات أولًا، لكن المبدأ الذي بنيته بيدك هو قلبها.",
          ],
          en: [
            "We implement the simplest chunker: character windows of fixed size with a step smaller than size by the overlap amount. Size 120 characters, overlap 30: windows start at 0, 90, 180, repeating each chunk's last 30 characters at the next chunk's start. This repetition is deliberate, paid for in storage, but rescues meaning sitting on boundaries. Notice in the output how a boundary phrase appears in two consecutive chunks.",
            "Try changing size and overlap yourself and read chunks as if you were the model: does each make sense alone? This simple visual check, on a sample of your real documents, reveals most chunking problems before any automated measurement. Professional chunkers in LangChain and LlamaIndex do this while respecting sentence and paragraph boundaries first, but the principle you built by hand is their core.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تقطيع ثابت الحجم مع تداخل بين المقاطع المتتالية\nTEXT = ("رسوم التسجيل في الأكاديمية 500 جنيه وتشمل الكتب والشهادة. "\n        "يمكن دفع الرسوم على قسطين متساويين خلال الفصل الدراسي. "\n        "يُستثنى الطلاب المتفوقون من رسم التسجيل كاملا تقديرا لتفوقهم. "\n        "تبدأ الدراسة في أول أكتوبر وتنتهي في منتصف يونيو من كل عام.")\n\ndef chunk_fixed(text, size=120, overlap=30):\n    step = size - overlap          # مقدار التقدم بين نافذتين\n    return [text[i:i+size] for i in range(0, len(text), step)]\n\nchunks = chunk_fixed(TEXT)\nprint("عدد المقاطع:", len(chunks))\nfor i, c in enumerate(chunks, 1):\n    print(f"--- مقطع {i} ({len(c)} حرفا) ---")\n    print(c)',
          explanation: {
            ar: "النوافذ تتقدم 90 حرفًا كل مرة مع حجم 120، فيتكرر 30 حرفًا حدوديًا. اقرأ المقاطع: قد ينقطع بعضها وسط كلمة أو جملة، وهذا عيب الحجم الثابت الأعمى الذي تعالجه الحدود الطبيعية في القسم التالي. لكن لاحظ أن لا معلومة ضاعت كليًا بفضل التداخل.",
            en: "Windows advance 90 characters with size 120, repeating 30 boundary characters. Read the chunks: some cut mid-word or mid-sentence — the blind fixed-size flaw natural boundaries fix next section. But note no information is wholly lost, thanks to overlap.",
          },
          expectedOutput:
            "عدد المقاطع: 3\n--- مقطع 1 (120 حرفا) ---\nرسوم التسجيل في الأكاديمية 500 جنيه وتشمل الكتب والشهادة. يمكن دفع الرسوم على قسطين متساويين خلال الفصل الدراسي. يُستثنى\n--- مقطع 2 (120 حرفا) ---\nين خلال الفصل الدراسي. يُستثنى الطلاب المتفوقون من رسم التسجيل كاملا تقديرا لتفوقهم. تبدأ الدراسة في أول أكتوبر وتنتهي ف\n--- مقطع 3 (54 حرفا) ---\nالدراسة في أول أكتوبر وتنتهي في منتصف يونيو من كل عام.",
        },
      },
      {
        title: {
          ar: "تقطيع بنيوي على العناوين والفقرات",
          en: "Structural chunking on headings and paragraphs",
        },
        paragraphs: {
          ar: [
            "النص المنظم بعناوين يقطع نفسه تقريبًا: كل قسم تحت عنوان وحدة معنى طبيعية. مقطّعنا البنيوي يجمع فقرات القسم الواحد حتى حجم مستهدف، ويرفق مسار العنوان بكل مقطع، فإذا استُرجع مقطع الاسترداد عرف النموذج أنه من «دليل الطالب > الرسوم > الاسترداد» لا من فراغ. الأقسام الطويلة جدًا تُقسم داخليًا على حدود الفقرات مع تداخل فقرة واحدة.",
            "هذا الأسلوب يحترم قصد المؤلف: العناوين وُضعت لتفصل الموضوعات، والفقرات لتفصل الأفكار. لذلك يتفوق البنيوي على الثابت في معظم الوثائق المنظمة كالأدلة والمناهج والسياسات. أما النصوص غير المنظمة كمحاضر اجتماعات خام أو محادثات، فتحتاج تقطيعًا دلاليًا أو ثابتًا مع تداخل أكبر. اختر الاستراتيجية حسب بنية مصدرك لا حسب عادة الفريق.",
          ],
          en: [
            "Heading-structured text almost chunks itself: each section under a heading is a natural meaning unit. Our structural chunker gathers a section's paragraphs up to a target size and attaches the heading path to each chunk, so a retrieved refund chunk tells the model it came from 'Student Guide > Fees > Refunds', not from a void. Very long sections split internally on paragraph boundaries with one-paragraph overlap.",
            "This respects author intent: headings were placed to separate topics, paragraphs to separate ideas. Structural therefore beats fixed on most organized documents like guides, curricula, policies. Unstructured text like raw meeting minutes or chats needs semantic chunking or fixed with larger overlap. Choose strategy by your source's structure, not team habit.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تقطيع بنيوي: قسم لكل عنوان مع مسار عناوين مرفق\nSECTIONS = [\n    ("دليل الطالب > الرسوم", "رسوم التسجيل 500 جنيه تشمل الكتب والشهادة. يمكن الدفع على قسطين."),\n    ("دليل الطالب > الرسوم > الاسترداد", "يُسترد المبلغ كاملا خلال أسبوعين. بعد ذلك يُخصم رسم إداري 50 جنيها."),\n    ("دليل الطالب > المواعيد", "تبدأ الدراسة أول أكتوبر وتنتهي منتصف يونيو. الإجازة أسبوعان في يناير."),\n]\nchunks = []\nfor path, body in SECTIONS:\n    chunks.append({"path": path, "text": body,\n                   "metadata": {"source": "دليل الطالب.pdf"}})\nfor c in chunks:\n    print(f"[{c[\'path\']}] {c[\'text\']}")\nprint("كل مقطع مفهوم وحده ومصدره وسياقه معه")',
          explanation: {
            ar: "كل قسم صار مقطعًا بمسار عنوانه وبياناته الوصفية. عند الاسترجاع يصل النموذجَ النصُ وسياقه البنيوي معًا، وعند الاستشهاد يصل المستخدمَ عنوان القسم الدقيق. البنية التي حافظنا عليها عند التحليل تدفع ثمنها هنا.",
            en: "Each section became a chunk with heading path and metadata. At retrieval the model receives text with structural context; at citation the user receives the exact section title. Structure preserved during parsing pays off here.",
          },
          expectedOutput:
            "[دليل الطالب > الرسوم] رسوم التسجيل 500 جنيه تشمل الكتب والشهادة. يمكن الدفع على قسطين.\n[دليل الطالب > الرسوم > الاسترداد] يُسترد المبلغ كاملا خلال أسبوعين. بعد ذلك يُخصم رسم إداري 50 جنيها.\n[دليل الطالب > المواعيد] تبدأ الدراسة أول أكتوبر وتنتهي منتصف يونيو. الإجازة أسبوعان في يناير.\nكل مقطع مفهوم وحده ومصدره وسياقه معه",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أضف العنوان إلى نص المقطع نفسه",
            en: "Tip: add the heading into the chunk text itself",
          },
          body: {
            ar: "إرفاق مسار العناوين في بداية نص المقطع، لا في البيانات الوصفية فقط، يجعل التضمين والبحث يلتقطان موضوع المقطع حتى لو لم يذكر جسمه كلمات العنوان.",
            en: "Prepending the heading path to the chunk text itself, not only metadata, lets embeddings and search capture the chunk's topic even if its body never mentions the heading's words.",
          },
        },
      },
      {
        title: {
          ar: "حجم المقطع: تجربة على نص عربي وقياس الرموز",
          en: "Chunk size: experimenting on Arabic text and counting tokens",
        },
        paragraphs: {
          ar: [
            "تقدير الرموز دون مكتبة نموذج تقريبي: في العربية كثيرًا ما يقابل الرمز جزءًا من كلمة، فتقدير متحفظ هو نحو رمز لكل 2–3 حروف عربية مقابل نحو 4 حروف إنجليزية، ويختلف بشدة بين النماذج. الأهم من التقدير الدقيق أن تقارن أحجامًا على أسئلتك الحقيقية: قطّع بنفس الوثائق بثلاثة أحجام، واسترجع لعشرة أسئلة معروفة الإجابة، وعدّ كم مرة ظهر المقطع الصحيح في النتائج الأولى. هذا القياس الصغير، الذي سنبنيه رسميًا في درس التقييم، يحسم جدل الحجم بالأدلة.",
            "انتبه لتفاعل الحجم مع عدد المقاطع المسترجعة: مقاطع صغيرة كثيرة قد تجمع سياقًا غنيًا لكنها ترفع كلفة الموجّه وتشتت النموذج، ومقطع واحد كبير قد يحمل الإجابة مدفونة في ضجيج. المعادلة العملية: حجم مقطع × عدد مسترجع = ميزانية سياق، وزّعها بقياس لا بذوق. ووثّق قرار التقطيع في مشروعك؛ تغييره لاحقًا يعني إعادة فهرسة كاملة، فهو قرار معماري لا إعداد عابر.",
          ],
          en: [
            "Estimating tokens without a model library is approximate: in Arabic a token often covers part of a word, a conservative estimate being roughly one token per 2–3 Arabic characters versus about 4 English characters, varying strongly by model. More important than exact estimation is comparing sizes on your real questions: chunk the same documents at three sizes, retrieve for ten known-answer questions, count how often the correct chunk appears in top results. This small measurement, built formally in the evaluation lesson, settles size debates with evidence.",
            "Mind size interacting with number retrieved: many small chunks may gather rich context but raise prompt cost and distract the model; one large chunk may bury the answer in noise. Practical equation: chunk size × count retrieved = context budget; allocate it by measurement, not taste. Document your chunking decision; changing it later means full re-indexing, so it is an architectural decision, not a passing setting.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# مقارنة أحجام تقطيع على نص واحد: عدد المقاطع وتقدير الرموز\nTEXT = " ".join(["تشرح هذه الفقرة سياسة القبول وشروطه بالتفصيل الكافي للطالب الجديد."] * 20)\nprint("طول النص بالحروف:", len(TEXT))\nfor size in (200, 400, 800):\n    n = (len(TEXT) + size - 1) // size\n    est_tokens = size // 2  # تقدير متحفظ للعربية: رمز لكل حرفين تقريبا\n    print(f"حجم {size} حرفا -> {n} مقطعا، نحو {est_tokens} رمز للمقطع")\nprint("الحجم الأصغر: مقاطع أكثر ودقة أعلى وسياق أفقر لكل مقطع")',
          explanation: {
            ar: "نفس النص بثلاثة أحجام: المقاطع تتضاعف كلما صغّرنا الحجم، وسياق كل مقطع يفقر. لا يوجد حجم «صحيح» مطلقًا؛ يوجد حجم أنسب لأسئلتك ووثائقك يثبته قياس استرجاع صغير قبل الالتزام بإعادة فهرسة مكلفة.",
            en: "Same text at three sizes: chunks multiply as size shrinks, each chunk's context poorer. No absolutely 'correct' size exists; there is a size best for your questions and documents, proven by a small retrieval measurement before committing to costly re-indexing.",
          },
          expectedOutput:
            "طول النص بالحروف: 1339\nحجم 200 حرفا -> 7 مقطعا، نحو 100 رمز للمقطع\nحجم 400 حرفا -> 4 مقطعا، نحو 200 رمز للمقطع\nحجم 800 حرفا -> 2 مقطعا، نحو 400 رمز للمقطع\nالحجم الأصغر: مقاطع أكثر ودقة أعلى وسياق أفقر لكل مقطع",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: أي استراتيجية تقطيع لمصدرك؟",
          en: "Decision: which chunking strategy for your source?",
        },
        headers: {
          ar: ["الاستراتيجية", "تصلح عندما", "خطرها"],
          en: ["Strategy", "Fits when", "Its risk"],
        },
        rows: [
          {
            cellsAr: [
              "ثابت الحجم مع تداخل",
              "بداية سريعة ونصوص غير منظمة",
              "يقطع المعنى على حدود عمياء",
            ],
            cellsEn: [
              "Fixed size with overlap",
              "Quick start, unstructured text",
              "Cuts meaning at blind boundaries",
            ],
          },
          {
            cellsAr: [
              "بنيوي على العناوين",
              "أدلة ومناهج وسياسات منظمة",
              "أقسام متفاوتة الطول جدًا",
            ],
            cellsEn: [
              "Structural on headings",
              "Organized guides, curricula, policies",
              "Sections of wildly varying length",
            ],
          },
          {
            cellsAr: [
              "دلالي بتغير الموضوع",
              "نصوص طويلة متدفقة بلا عناوين",
              "كلفة حساب وتعقيد ضبط",
            ],
            cellsEn: [
              "Semantic by topic shift",
              "Long flowing text without headings",
              "Compute cost and tuning complexity",
            ],
          },
          {
            cellsAr: [
              "صغير للاسترجاع وأب للتوليد",
              "دقة استرجاع مع سياق غني",
              "بنية فهرس أعقد وإدارة روابط",
            ],
            cellsEn: [
              "Small for retrieval, parent for generation",
              "Retrieval precision with rich context",
              "More complex index and link management",
            ],
          },
          {
            cellsAr: [
              "صف جدول كجملة",
              "جداول أسعار ومواصفات",
              "فقدان مقارنات عبر الصفوف",
            ],
            cellsEn: [
              "Table row as sentence",
              "Price and specification tables",
              "Losing cross-row comparisons",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقاطع صغيرة تفتت الشرط عن حكمه",
          en: "Mistake: tiny chunks separating condition from ruling",
        },
        body: {
          ar: "جملة «يُستثنى من ذلك» في مقطع و«المتفوقون» في آخر تعني استرجاع نصف قاعدة. اختبر قراءة كل مقطع منفردًا قبل الفهرسة.",
          en: "'Excepted from this' in one chunk and 'outstanding students' in another means retrieving half a rule. Test reading each chunk alone before indexing.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ حجم مقطع من مثال إنجليزي",
          en: "Mistake: copying chunk size from an English example",
        },
        body: {
          ar: "رموز العربية أجزاء كلمات أصغر غالبًا، فنفس الرقم يعني معنى أقل. قِس على نصك العربي الحقيقي.",
          en: "Arabic tokens are often smaller word pieces, so the same number means less content. Measure on your real Arabic text.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تغيير التقطيع دون إعادة فهرسة وقياس",
          en: "Mistake: changing chunking without re-indexing and measuring",
        },
        body: {
          ar: "تغيير الحجم أو التداخل يغير الفهرس كله؛ قارن قبل/بعد على مجموعة أسئلة ثابتة وإلا فأنت تخمن.",
          en: "Changing size or overlap changes the whole index; compare before/after on a fixed question set or you are guessing.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قطّع وثيقة من عندك وافحصها بعينك",
          en: "Exercise: chunk your own document and eye-check it",
        },
        prompt: {
          ar: "خذ نصًا عربيًا من صفحتين تعرفه، قطّعه ثابتًا بحجمين مختلفين مع تداخل، واقرأ خمسة مقاطع من كل حجم وحكم: أيها يُفهم منفردًا أكثر؟",
          en: "Take a two-page Arabic text you know, chunk it fixed-size at two sizes with overlap, read five chunks from each, and judge: which are understood alone better?",
        },
        requirements: {
          ar: [
            "حجمان مختلفان ومخرجات مقاطع حرفية.",
            "حكم مبرر بملاحظات على مقاطع محددة لا انطباع عام.",
          ],
          en: [
            "Two different sizes with literal chunk outputs.",
            "A justified judgment citing specific chunks, not a general impression.",
          ],
        },
        hint: {
          ar: "ابحث عن مقطع يبدأ بضمير أو «ذلك» أو رقم بلا صاحب؛ هذه علامات التفتيت.",
          en: "Look for chunks starting with a pronoun, 'that', or an ownerless number; signs of fragmentation.",
        },
        solution: {
          language: "python",
          code: '# حل نموذجي: مقارنة حجمين على نص قصير\nTEXT = ("يُقبل الطالب إذا حصل على 70 بالمئة على الأقل في الثانوية. "\n        "يُستثنى من هذا الشرط أبناء الشهداء بتقديم ما يثبت ذلك رسميا. "\n        "تُعلن النتائج خلال أسبوعين من إغلاق باب التقديم الإلكتروني.")\ndef chunks(text, size, overlap):\n    step = size - overlap\n    return [text[i:i+size] for i in range(0, len(text), step)]\nfor size in (80, 160):\n    print(f"=== حجم {size} ===")\n    for c in chunks(TEXT, size, 20):\n        print("|", c)\nprint("الحجم الأكبر يحفظ الشرط واستثناءه معا غالبا")',
          explanation: {
            ar: "الحجم الصغير يفصل شرط القبول عن استثنائه في مقطعين، والأكبر يجمعهما؛ لكن الأكبر على وثيقة ضخمة يغرق الدقة. الحكم دائمًا نسبي لأسئلتك.",
            en: "Small size separates the admission condition from its exception; larger keeps them together — but larger on a huge document drowns precision. Judgment is always relative to your questions.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم تقطيعًا بنيويًا لدليل حقيقي",
          en: "Exercise: design structural chunking for a real guide",
        },
        prompt: {
          ar: "اختر دليلًا أو منهجًا تعرفه واكتب خطة تقطيعه: وحدة التقطيع، الحجم المستهدف، التداخل، مسار العناوين، ومعالجة الجداول والأقسام الطويلة.",
          en: "Pick a guide or curriculum you know and write its chunking plan: chunk unit, target size, overlap, heading path, handling tables and long sections.",
        },
        requirements: {
          ar: [
            "خطة مكتوبة بكل العناصر الخمسة.",
            "مثال مقطع واحد كامل كما سيظهر في الفهرس.",
          ],
          en: [
            "A written plan with all five elements.",
            "One complete example chunk as it will appear in the index.",
          ],
        },
        hint: {
          ar: "ابدأ من بنية الدليل الفعلية: عناوينه هي خطة التقطيع الأولى.",
          en: "Start from the guide's actual structure: its headings are the first chunking plan.",
        },
        solution: {
          language: "python",
          code: '# حل نموذجي: خطة تقطيع دليل طالب\nPLAN = {\n    "unit": "قسم تحت عنوان، يُقسم على الفقرات إن تجاوز 600 رمز",\n    "target_tokens": "300-600",\n    "overlap": "فقرة واحدة بين مقاطع القسم الطويل",\n    "heading_path": "يُسبق نص المقطع بمسار عناوينه",\n    "tables": "كل صف جملة صريحة باسم صاحب الرقم",\n}\nfor k, v in PLAN.items():\n    print(k, "=", v)\nprint("[دليل الطالب > الرسوم] رسوم التسجيل 500 جنيه تشمل الكتب.")',
          explanation: {
            ar: "خطة بهذا الوضوح قابلة للتنفيذ والقياس والتعديل؛ وغياب أي عنصر منها سيظهر كعطل استرجاع لاحقًا.",
            en: "A plan this clear is implementable, measurable, adjustable; missing any element surfaces later as a retrieval fault.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التقطيع يوازن دقة الاسترجاع واكتمال السياق؛ الصغير يفتت والكبير يغرق.",
      "التداخل ينقذ المعنى الواقع على حدود المقاطع بثمن تخزين مقصود.",
      "البنيوي على العناوين يحترم قصد المؤلف ويتفوق في الوثائق المنظمة.",
      "كل مقطع يجب أن يُفهم وحده، ومسار عناوينه جزء من معناه.",
      "حجم المقطع قرار معماري يُقاس على أسئلتك العربية الحقيقية لا يُنسخ.",
    ],
    takeawaysEn: [
      "Chunking balances retrieval precision and context completeness; small fragments, large drowns.",
      "Overlap rescues boundary meaning at a deliberate storage cost.",
      "Structural heading-based chunking respects author intent and wins on organized documents.",
      "Every chunk must make sense alone; its heading path is part of its meaning.",
      "Chunk size is an architectural decision measured on your real Arabic questions, not copied.",
    ],
    glossary: [
      {
        term: "التقطيع (Chunking)",
        definition: {
          ar: "تقسيم وثيقة إلى مقاطع قابلة للاسترجاع والتوليد.",
          en: "Splitting a document into passages for retrieval and generation.",
        },
      },
      {
        term: "المقطع (Chunk)",
        definition: {
          ar: "وحدة نص واحدة تُفهرس وتُسترجع وتُعطى للنموذج.",
          en: "One text unit indexed, retrieved, and given to the model.",
        },
      },
      {
        term: "التداخل (Overlap)",
        definition: {
          ar: "تكرار جزء حدودي بين مقطعين متتاليين حفظًا للمعنى.",
          en: "Repeating a boundary part between consecutive chunks to preserve meaning.",
        },
      },
      {
        term: "التقطيع البنيوي (Structural Chunking)",
        definition: {
          ar: "تقسيم يتبع عناوين المستند وفقراته الطبيعية.",
          en: "Splitting following the document's natural headings and paragraphs.",
        },
      },
      {
        term: "التقطيع الدلالي (Semantic Chunking)",
        definition: {
          ar: "تقسيم عند تغير موضوع الجمل المتتالية فعلًا.",
          en: "Splitting where consecutive sentences' topic truly changes.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# عرض الدرس: مقطعان متداخلان يحفظان جملة حدودية\nTEXT = "رسوم التسجيل 500 جنيه. يمكن الدفع على قسطين متساويين."\nsize, overlap = 30, 10\nstep = size - overlap\nfor i in range(0, len(TEXT), step):\n    print("|", TEXT[i:i+size])',
    quiz: [
      {
        questionAr: "مقطع صغير جدًا خطره الأساسي:",
        questionEn: "A too-small chunk's main risk:",
        optionsAr: [
          "كلفة التخزين، بصورة مطلقة لا تقبل أي تقييد أو شرط إضافي",
          "بطء الشبكة",
          "تغير اللغة",
          "تفتيت المعنى وفصل الشرط عن حكمه",
        ],
        optionsEn: [
          "Storage cost, absolutely, accepting no qualification or extra condition",
          "Network slowness",
          "Language change",
          "Fragmenting meaning, separating condition from ruling",
        ],
        answer: 3,
        explanationAr:
          "المقطع المنفرد يجب أن يُفهم وحده؛ التفتيت يجعل الاسترجاع نصف قاعدة.",
        explanationEn:
          "A lone chunk must make sense alone; fragmentation makes retrieval half a rule.",
      },
      {
        questionAr: "وظيفة التداخل بين المقاطع:",
        questionEn: "Overlap between chunks serves to:",
        optionsAr: [
          "حفظ المعنى الواقع على الحدود من الضياع",
          "تصغير الفهرس",
          "تسريع النموذج، وذلك في جميع الحالات دون أي استثناء يذكر",
          "حذف التكرار",
        ],
        optionsEn: [
          "Keep boundary meaning from being lost",
          "Shrink the index",
          "Speed up the model, in all cases without any exception whatsoever",
          "Remove duplication",
        ],
        answer: 0,
        explanationAr:
          "تكرار الجزء الحدودي مقصود حتى لا تنقطع جملة مهمة بين مقطعين.",
        explanationEn:
          "Repeating the boundary part is deliberate so an important sentence is not cut between chunks.",
      },
      {
        questionAr: "وثائق منظمة بعناوين واضحة: الاستراتيجية الأولى المرشحة:",
        questionEn:
          "Clearly heading-structured documents: first candidate strategy:",
        optionsAr: [
          "حجم ثابت أعمى",
          "تقطيع بنيوي على العناوين والفقرات",
          "حذف العناوين",
          "مقطع واحد لكل وثيقة",
        ],
        optionsEn: [
          "Blind fixed size",
          "Structural chunking on headings and paragraphs",
          "Deleting headings",
          "One chunk per document",
        ],
        answer: 1,
        explanationAr:
          "العناوين فصلت الموضوعات بقصد المؤلف؛ اتبعها وأرفق مسارها بكل مقطع.",
        explanationEn:
          "Headings separated topics by author intent; follow them and attach their path per chunk.",
      },
      {
        questionAr: "لماذا لا يُنسخ حجم مقطع من مثال إنجليزي إلى مشروع عربي؟",
        questionEn:
          "Why not copy chunk size from an English example to an Arabic project?",
        optionsAr: [
          "العربية أطول دائمًا",
          "الأمثلة الإنجليزية خاطئة، تلقائيًا دون حاجة لقياس أو مراجعة أو متابعة",
          "رموز العربية أجزاء كلمات أصغر فالرقم نفسه معنى أقل",
          "الحجم لا يهم",
        ],
        optionsEn: [
          "Arabic is always longer",
          "English examples are wrong, automatically with no need for measurement or review",
          "Arabic tokens are smaller word pieces, so the same number means less content",
          "Size does not matter",
        ],
        answer: 2,
        explanationAr:
          "قِس الحجم على نصك وأسئلتك الحقيقية لا على أمثلة لغة أخرى.",
        explanationEn:
          "Measure size on your text and real questions, not another language's examples.",
      },
    ],
  },
  {
    slug: "embeddings-from-zero",
    titleAr:
      "التضمينات (Embeddings) من الصفر: تحويل المعنى إلى أرقام تبحث بالتشابه لا بالحروف",
    titleEn:
      "Embeddings from Zero: Turning Meaning into Numbers That Search by Similarity, Not Letters",
    summaryAr:
      "التضمين (Embedding) متجه أرقام يمثل معنى نص، بحيث تتقارب النصوص المتشابهة معنى ولو اختلفت حروفها. تبني تضمينًا صغيرًا من الصفر بفكرة TF-IDF وتشابه جيب التمام (Cosine Similarity)، ثم تفهم تضمينات النماذج العصبية الحديثة وأبعادها واختيار نموذج يدعم العربية.",
    summaryEn:
      "An embedding is a vector of numbers representing a text's meaning, so meaning-similar texts land close even with different letters. Build a miniature embedding from scratch with TF-IDF and cosine similarity, then understand modern neural embeddings, their dimensions, and choosing a model supporting Arabic.",
    duration: "85 دقيقة",
    source: "https://platform.openai.com/docs/guides/embeddings",
    prerequisitesAr: [
      "الدروس السابقة: مقاطع نظيفة جاهزة للفهرسة والاسترجاع.",
      "متجهات بسيطة: قائمة أرقام واتجاهها، سنشرحها من الصفر هنا.",
    ],
    prerequisitesEn: [
      "Previous lessons: clean chunks ready for indexing and retrieval.",
      "Simple vectors: a list of numbers and its direction, explained from zero here.",
    ],
    objectivesAr: [
      "تعريف التضمين والمتجه وفضاء المعنى بلغة بسيطة ودقيقة.",
      "حساب تشابه جيب التمام (Cosine Similarity) بين متجهين بيدك وفي الكود.",
      "بناء تمثيل TF-IDF من الصفر واسترجاع مقاطع عربية به.",
      "الفرق بين تمثيل الكلمات الإحصائي وتضمين النماذج العصبية الدلالي.",
      "معايير اختيار نموذج تضمين: دعم العربية والأبعاد والكلفة والخصوصية.",
    ],
    objectivesEn: [
      "Define embedding, vector, and meaning-space simply and precisely.",
      "Compute cosine similarity between two vectors by hand and in code.",
      "Build a TF-IDF representation from scratch and retrieve Arabic chunks with it.",
      "Difference between statistical word representation and neural semantic embeddings.",
      "Criteria for choosing an embedding model: Arabic support, dimensions, cost, privacy.",
    ],
    explanationAr: [
      "كيف يقارن الحاسوب معنيين؟ الحروف وحدها لا تكفي كما رأينا: «تكلفة الالتحاق» و«رسوم التسجيل» معنى واحد وحروف مختلفة. الحل أن نمثل كل نص بقائمة أرقام تسمى متجهًا (Vector)، بحيث تصبح النصوص المتشابهة معنى متقاربة في أرقامها. هذا التمثيل هو التضمين (Embedding). تخيل خريطة: كل مدينة نقطة بإحداثيين، والقريبة على الخريطة قريبة في الواقع. التضمين خريطة معنى بأبعاد كثيرة، مئات أو آلاف الأرقام لكل نص، تتعلمها نماذج عصبية من قراءة مليارات النصوص حتى تستقر الكلمات والجمل المتقاربة المعنى في أحياء متقاربة من الفضاء.",
      "كيف نقيس قرب متجهين؟ أشهر مقياس تشابه جيب التمام (Cosine Similarity): ينظر إلى اتجاه المتجهين لا طولهما، فيعطي 1 لاتجاه واحد تمامًا، و0 لاتجاهين متعامدين لا علاقة بينهما، وقيمًا بينهما للتشابه الجزئي. اتجاه النص يمثل «موضوعه»، وطوله يمثل غالبًا حجم النص، ونحن نهتم بالموضوع. لهذا يصلح جيب التمام لمقارنة سؤال قصير بمقطع طويل: الاتجاه واحد رغم اختلاف الطول. سنحسبه بيدنا على متجهات صغيرة ثم في الكود.",
      "قبل النماذج العصبية، بنى الباحثون تمثيلات إحصائية ذكية أبسطها TF-IDF: كل كلمة في القاموس بُعد، وقيمة النص في بُعد كلمة هي تكرارها فيه مضروبًا في ندرتها عبر الوثائق، فالكلمات النادرة المميزة مثل «استرداد» تزن أكثر من كلمات شائعة مثل «في» و«من». TF-IDF لا يفهم الترادف، لكنه شفاف وسريع ويصلح أساسًا تعليميًا ممتازًا وخط أساس قياس. نبنيه هنا من الصفر بمكتبة Python القياسية ونسترجع به مقاطع عربية، فترى أن «التضمين» فكرة عامة: نص إلى أرقام، ثم قرب بالأرقام.",
      "تضمينات النماذج العصبية الحديثة تتجاوز الكلمات إلى المعنى: نموذج مدرب على أزواج نصوص متقاربة المعنى يضع «تكلفة الالتحاق» قرب «رسوم التسجيل» فعلًا. اختيار النموذج قرار حاسم لمشروع عربي: هل تدرب على عربية كافية؟ هل يفهم اللهجات أم الفصحى فقط؟ كم بُعدًا ينتج، فالأبعاد الأكبر تخزين وحساب أثقل؟ هل يعمل عبر واجهة برمجية بكلفة لكل نص وبيانات تخرج من مؤسستك، أم نموذج مفتوح تشغله محليًا بخصوصية كاملة وكلفة تشغيل؟ وقاعدة لا تُكسر: السؤال والمقاطع يجب أن يضمّنهما النموذج نفسه، وتغيير النموذج يعني إعادة تضمين الفهرس كله.",
    ],
    explanationEn: [
      "How does a computer compare two meanings? Letters alone fail, as we saw: 'cost of joining' and 'registration fees' share meaning, not letters. The fix is representing each text as a list of numbers called a vector, so meaning-similar texts get similar numbers. That representation is an embedding. Imagine a map: each city a point with two coordinates, close on the map meaning close in reality. An embedding is a meaning-map with many dimensions, hundreds or thousands of numbers per text, learned by neural models from billions of texts until meaning-close words and sentences settle in nearby neighborhoods of the space.",
      "How do we measure two vectors' closeness? The famous metric is cosine similarity: it looks at the vectors' direction, not length, giving 1 for identical direction, 0 for perpendicular unrelated directions, values between for partial similarity. A text's direction represents its 'topic', its length mostly its size, and we care about topic. Hence cosine suits comparing a short question with a long passage: same direction despite different length. We compute it by hand on small vectors, then in code.",
      "Before neural models, researchers built smart statistical representations, simplest being TF-IDF: each vocabulary word a dimension, a text's value on a word's dimension being its frequency in the text times its rarity across documents, so distinctive rare words like 'refund' outweigh common ones like 'in' and 'from'. TF-IDF does not understand synonyms, but it is transparent, fast, an excellent teaching foundation and measurement baseline. We build it here from scratch with Python's standard library and retrieve Arabic chunks with it, seeing 'embedding' as a general idea: text to numbers, then closeness by numbers.",
      "Modern neural embeddings go beyond words to meaning: a model trained on meaning-close text pairs truly places 'cost of joining' near 'registration fees'. Model choice is decisive for an Arabic project: trained on enough Arabic? Dialects or only Modern Standard? How many dimensions, larger meaning heavier storage and compute? API-based with per-text cost and data leaving your organization, or an open model run locally with full privacy and operating cost? One unbreakable rule: question and chunks must be embedded by the same model, and changing the model means re-embedding the whole index.",
    ],
    sections: [
      {
        title: {
          ar: "تشابه جيب التمام بيدك أولًا",
          en: "Cosine similarity by hand first",
        },
        paragraphs: {
          ar: [
            "متجهان صغيران: أ = [3، 0] يشير شرقًا تمامًا، ب = [3، 4] يشير شمالًا شرقيًا مائلًا. جيب تمام الزاوية بينهما = حاصل الضرب النقطي مقسومًا على حاصل ضرب الطولين: الضرب النقطي 3×3 + 0×4 = 9، طول أ = 3، طول ب = 5، فالتشابه = 9 ÷ 15 = 0.6. معنى الرقم: اتجاهان متقاربان جزئيًا. لو كان ب = [6، 0] لكان التشابه 1 رغم مضاعفة الطول؛ الاتجاه وحده ما يهم.",
            "في فضاء المعنى الأبعاد مئات، لكن الحساب نفسه: ضرب نقطي وأطوال وقسمة. الكود التالي ينفذه على متجهات نصوص صغيرة بأبعاد كلمات مفتاحية، فترى سؤالًا عن الرسوم أقرب لمقطع الرسوم منه لمقطع المواعيد، برقم قابل للمقارنة والترتيب. هذا الرقم هو ما ترتب به أنظمة الاسترجاع نتائجها، وكل ما بعده تفاصيل هندسة وسرعة.",
          ],
          en: [
            "Two small vectors: A = [3, 0] points due east, B = [3, 4] points tilted northeast. Cosine of the angle between them = dot product over product of lengths: dot = 3×3 + 0×4 = 9, |A| = 3, |B| = 5, similarity = 9 / 15 = 0.6. Meaning: partially close directions. If B = [6, 0], similarity would be 1 despite doubled length; direction alone matters.",
            "In meaning-space dimensions number in hundreds, but the arithmetic is identical: dot product, lengths, division. The code below runs it on miniature keyword-dimension text vectors, showing a fees question closer to the fees chunk than the schedule chunk, by a comparable, rankable number. That number is what retrieval systems rank by; everything after is engineering and speed.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تشابه جيب التمام بين سؤال ومقطعين بمتجهات كلمات مفتاحية\nimport math\n\ndef cosine(a, b):\n    dot = sum(x * y for x, y in zip(a, b))       # الضرب النقطي\n    len_a = math.sqrt(sum(x * x for x in a))     # طول الأول\n    len_b = math.sqrt(sum(y * y for y in b))     # طول الثاني\n    return dot / (len_a * len_b) if len_a and len_b else 0.0\n\n# الأبعاد: [رسوم، تسجيل، مواعيد، دراسة]\nquestion = [1, 1, 0, 0]        # كم رسوم التسجيل؟\nfees_chunk = [2, 1, 0, 1]      # مقطع الرسوم\nschedule_chunk = [0, 0, 2, 1]  # مقطع المواعيد\nprint("تشابه مقطع الرسوم:", round(cosine(question, fees_chunk), 3))\nprint("تشابه مقطع المواعيد:", round(cosine(question, schedule_chunk), 3))',
          explanation: {
            ar: "سؤال الرسوم اتجاهه [1،1،0،0] قريب من مقطع الرسوم وبعيد تمامًا عن مقطع المواعيد (تشابه صفر لتعامد الاتجاهين). الرقم الأعلى يفوز في الترتيب. غيّر أرقام المتجهات ولاحظ كيف يتحرك التشابه؛ هذه اللعبة الصغيرة هي قلب كل بحث دلالي.",
            en: "The fees question direction [1,1,0,0] is close to the fees chunk and fully distant from the schedule chunk (zero similarity, perpendicular). Higher number wins ranking. Change vector numbers and watch similarity move; this small game is the heart of all semantic search.",
          },
          expectedOutput: "تشابه مقطع الرسوم: 0.866\nتشابه مقطع المواعيد: 0.0",
        },
      },
      {
        title: {
          ar: "TF-IDF من الصفر: تضمين إحصائي شفاف",
          en: "TF-IDF from scratch: a transparent statistical embedding",
        },
        paragraphs: {
          ar: [
            "نبني الآن تمثيلًا كاملًا: قاموس كلمات كل المقاطع، ولكل كلمة وزن ندرة IDF = لوغاريتم (عدد الوثائق ÷ عدد الوثائق المحتوية عليها)، فالكلمة في كل الوثائق وزنها صفر تقريبًا، والنادرة وزنها عالٍ. متجه المقطع: تكرار كل كلمة فيه مضروبًا في وزن ندرتها. ثم سؤال المستخدم يتحول لمتجه بنفس القاموس والأوزان، ونرتب المقاطع بجيب التمام. كل خطوة مرئية وقابلة للفحص، بعكس صندوق النموذج العصبي الأسود نسبيًا.",
            "لاحظ حدوده بصدق: سؤال «تكلفة الالتحاق» لن يجد «رسوم التسجيل» لأن الكلمات مختلفة والقاموس لا يعرف الترادف. TF-IDF يفهم التميز لا المعنى. لكنه خط أساس قياس ممتاز: أي نموذج تضمين عصبي تدفع ثمنه يجب أن يهزم هذا الأساس المجاني على أسئلتك الحقيقية، وإلا فأنت تشتري تعقيدًا بلا عائد. وسنعود إليه في البحث الهجين حيث تكمل الكلمات الدقيقة ما يفوته المعنى.",
          ],
          en: [
            "Now a full representation: vocabulary of all chunk words; each word gets rarity weight IDF = log(documents / documents containing it), so a word in every document weighs near zero, a rare one weighs high. A chunk's vector: each word's frequency in it times rarity weight. The user question becomes a vector with the same vocabulary and weights; rank chunks by cosine. Every step visible and inspectable, unlike the neural model's relative black box.",
            "Note its limits honestly: 'cost of joining' will not find 'registration fees' because words differ and the vocabulary knows no synonyms. TF-IDF understands distinctiveness, not meaning. But it is an excellent measurement baseline: any neural embedding model you pay for must beat this free baseline on your real questions, or you are buying complexity without return. We return to it in hybrid search, where exact words complete what meaning misses.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# TF-IDF من الصفر واسترجاع مقاطع عربية بتشابه جيب التمام\nimport math\nfrom collections import Counter\n\nCHUNKS = [\n    "رسوم التسجيل في الأكاديمية 500 جنيه تشمل الكتب",\n    "تعمل الأكاديمية من الأحد إلى الخميس من التاسعة صباحا",\n    "يمكن استرداد رسوم التسجيل خلال أسبوعين من الدفع",\n]\ndocs = [c.split() for c in CHUNKS]\nvocab = sorted({w for d in docs for w in d})\nidf = {w: math.log(len(docs) / sum(w in d for d in docs)) for w in vocab}\n\ndef vectorize(text):\n    counts = Counter(text.split())\n    return [counts.get(w, 0) * idf[w] for w in vocab]\n\ndef cosine(a, b):\n    dot = sum(x * y for x, y in zip(a, b))\n    la = math.sqrt(sum(x*x for x in a)); lb = math.sqrt(sum(y*y for y in b))\n    return dot / (la * lb) if la and lb else 0.0\n\nq = vectorize("كم رسوم التسجيل")\nfor i, c in enumerate(CHUNKS):\n    print(i, round(cosine(q, vectorize(c)), 3), "|", c[:40])',
          explanation: {
            ar: "القاموس من كل كلمات المقاطع، ووزن الندرة يخفض كلمات مثل «الأكاديمية» المتكررة ويرفع «استرداد» النادرة. سؤال الرسوم يتصدره مقطع الرسوم ثم مقطع الاسترداد لاشتراكهما في «رسوم التسجيل»، ومقطع المواعيد أخيرًا. هذا استرجاع حقيقي يعمل، بنيته بيدك في أسطر.",
            en: "Vocabulary from all chunk words; rarity weight lowers repeated words like 'academy' and raises rare 'refund'. The fees question is topped by the fees chunk, then the refund chunk sharing 'registration fees', schedule last. Real working retrieval, built by hand in a few lines.",
          },
          expectedOutput:
            "0 0.224 | رسوم التسجيل في الأكاديمية 500 جنيه تشمل\n1 0.0 | تعمل الأكاديمية من الأحد إلى الخميس من ا\n2 0.224 | يمكن استرداد رسوم التسجيل خلال أسبوعين م",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: كلمات الوقف العربية",
            en: "Note: Arabic stopwords",
          },
          body: {
            ar: "كلمات مثل «في، من، إلى، ما، كم» تظهر في كل نص فتخفضها ندرة IDF تلقائيًا، لكن حذفها صراحة بقائمة كلمات وقف عربية يصغر القاموس ويسرّع الحساب. انتبه: «لا» ليست كلمة وقف آمنة؛ حذفها يقلب المعنى القانوني.",
            en: "Words like 'in, from, to, what, how much' appear everywhere so IDF rarity already downweights them, but explicit Arabic stopword removal shrinks vocabulary and speeds computation. Careful: 'not' is no safe stopword; deleting it flips legal meaning.",
          },
        },
      },
      {
        title: {
          ar: "تضمينات عصبية واختيار نموذج للعربية",
          en: "Neural embeddings and choosing a model for Arabic",
        },
        paragraphs: {
          ar: [
            "النموذج العصبي يقرأ النص كاملًا وينتج متجهًا ثابت الأبعاد، 384 أو 768 أو 1536 بُعدًا مثلًا، يلتقط المعنى والسياق والترادف. تدريبه على أزواج متقاربة المعنى يجعل «تكلفة الالتحاق» جارة «رسوم التسجيل» فعلًا. أمثلة موثقة الشكل: واجهات تضمين سحابية ترسل النص وتستلم متجهًا، ونماذج مفتوحة متعددة اللغات تشغلها محليًا. الكود التالي يحاكي الشكل بمتجهات صغيرة مكتوبة يدويًا لترى أن الاسترجاع بعد التضمين لا يتغير: جيب تمام وترتيب.",
            "اختيار النموذج للعربية يختبر لا يفترض: ابنِ 30 سؤالًا عربيًا حقيقيًا بمقاطعها الصحيحة، وجرّب نموذجين أو ثلاثة، وقارن كم مرة ظهر المقطع الصحيح أولًا. انتبه للهجة جمهورك، ولطول النص الأقصى للنموذج حتى لا يقتطع مقاطعك صامتًا، وللكلفة عند حجم فهرستك، وللخصوصية إن كانت وثائقك حساسة. وتذكر القاعدة الحديدية: نموذج واحد للفهرس والأسئلة، وتغييره إعادة فهرسة كاملة مخططة لا مفاجأة إنتاجية.",
          ],
          en: [
            "A neural model reads the whole text and outputs a fixed-dimension vector — 384, 768, or 1536 dimensions, say — capturing meaning, context, synonyms. Training on meaning-close pairs makes 'cost of joining' truly neighbor 'registration fees'. Documented-form examples: cloud embedding APIs where you send text and receive a vector, and open multilingual models you run locally. The code below simulates the shape with hand-written miniature vectors to show retrieval after embedding is unchanged: cosine and ranking.",
            "Choosing a model for Arabic is tested, not assumed: build 30 real Arabic questions with their correct chunks, try two or three models, compare how often the correct chunk ranks first. Mind your audience's dialect, the model's maximum text length so chunks are not silently truncated, cost at your indexing volume, and privacy if documents are sensitive. Remember the iron rule: one model for index and questions; changing it is a planned full re-index, not a production surprise.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# محاكاة تضمين عصبي: متجهات معنى مكتوبة يدويا لتوضيح الفكرة\n# الأبعاد هنا مفاهيم: [مال، التحاق، وقت، مكان]\nimport math\nVECTORS = {\n    "رسوم التسجيل 500 جنيه": [0.9, 0.8, 0.1, 0.2],\n    "مواعيد العمل من الأحد": [0.1, 0.2, 0.9, 0.3],\n}\nquestion_vec = [0.85, 0.75, 0.05, 0.1]  # «ما تكلفة الالتحاق؟» بلا كلمات مشتركة\ndef cosine(a, b):\n    dot = sum(x*y for x, y in zip(a, b))\n    return dot / (math.sqrt(sum(x*x for x in a)) * math.sqrt(sum(y*y for y in b)))\nfor text, vec in VECTORS.items():\n    print(round(cosine(question_vec, vec), 3), "|", text)\nprint("الترادف نجح: المعنى تقارب رغم اختلاف الحروف")',
          explanation: {
            ar: "سؤال «تكلفة الالتحاق» بلا أي كلمة مشتركة مع «رسوم التسجيل» حصل على تشابه عالٍ لأن متجهي المعنى متقاربا الاتجاه في بُعدي المال والالتحاق. هذا ما تفعله النماذج العصبية الحقيقية بأبعاد مئات ونصوص مليارات؛ المحاكاة تصغر الصورة دون تشويهها.",
            en: "'Cost of joining' with zero shared words with 'registration fees' scored high similarity because meaning vectors align on money and joining dimensions. That is what real neural models do with hundreds of dimensions and billions of texts; the simulation shrinks the picture without distorting it.",
          },
          expectedOutput:
            "0.996 | رسوم التسجيل 500 جنيه\n0.279 | مواعيد العمل من الأحد\nالترادف نجح: المعنى تقارب رغم اختلاف الحروف",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: أي تمثيل نصي لمشروعك؟",
          en: "Decision: which text representation for your project?",
        },
        headers: {
          ar: ["التمثيل", "يفهم الترادف؟", "الكلفة والشفافية", "يصلح عندما"],
          en: [
            "Representation",
            "Understands synonyms?",
            "Cost and transparency",
            "Fits when",
          ],
        },
        rows: [
          {
            cellsAr: [
              "مطابقة كلمات",
              "لا",
              "مجاني وشفاف تمامًا",
              "أكواد وأسماء وأرقام دقيقة",
            ],
            cellsEn: [
              "Keyword matching",
              "No",
              "Free, fully transparent",
              "Exact codes, names, numbers",
            ],
          },
          {
            cellsAr: [
              "TF-IDF",
              "لا، يفهم التميز",
              "مجاني وشفاف",
              "خط أساس قياس وبداية سريعة",
            ],
            cellsEn: [
              "TF-IDF",
              "No, understands distinctiveness",
              "Free and transparent",
              "Measurement baseline, quick start",
            ],
          },
          {
            cellsAr: [
              "تضمين عصبي سحابي",
              "نعم",
              "كلفة لكل نص وبيانات خارجية",
              "جودة عالية بلا تشغيل نماذج",
            ],
            cellsEn: [
              "Cloud neural embedding",
              "Yes",
              "Per-text cost, external data",
              "High quality without running models",
            ],
          },
          {
            cellsAr: [
              "تضمين عصبي محلي مفتوح",
              "نعم حسب النموذج",
              "كلفة تشغيل وخصوصية كاملة",
              "وثائق حساسة أو حجم ضخم",
            ],
            cellsEn: [
              "Local open neural embedding",
              "Yes, per model",
              "Operating cost, full privacy",
              "Sensitive documents or huge volume",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تضمين الأسئلة بنموذج والمقاطع بآخر",
          en: "Mistake: embedding questions and chunks with different models",
        },
        body: {
          ar: "متجهات نموذجين تعيش في فضاءين مختلفين؛ مقارنتها كقياس حرارة بمسطرة. نموذج واحد للطرفين دائمًا.",
          en: "Two models' vectors live in different spaces; comparing them is measuring temperature with a ruler. One model for both sides, always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: افتراض دعم العربية من صفحة تسويق",
          en: "Mistake: assuming Arabic support from a marketing page",
        },
        body: {
          ar: "«متعدد اللغات» قد يعني عربية ضعيفة التدريب. اختبر بأسئلة جمهورك الحقيقية ولهجته قبل الالتزام.",
          en: "'Multilingual' may mean weakly trained Arabic. Test with your audience's real questions and dialect before committing.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل حد طول إدخال النموذج",
          en: "Mistake: ignoring the model's input length limit",
        },
        body: {
          ar: "مقطع أطول من حد النموذج يُقتطع صامتًا فيضيع آخره من التمثيل. وائم حجم مقاطعك مع حد النموذج.",
          en: "A chunk longer than the model's limit is silently truncated, losing its tail from representation. Match chunk size to model limit.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احسب جيب تمام بيدك ثم تحقق بالكود",
          en: "Exercise: compute cosine by hand, then verify in code",
        },
        prompt: {
          ar: "احسب يدويًا تشابه [2،1] و[1،2] ثم [2،1] و[4،2]، وتوقع أيهما أعلى قبل التشغيل، ثم تحقق بكودك.",
          en: "Hand-compute similarity of [2,1] with [1,2], then [2,1] with [4,2]; predict which is higher before running, then verify in code.",
        },
        requirements: {
          ar: [
            "حساب يدوي ظاهر: ضرب نقطي وأطوال وقسمة.",
            "توقع مكتوب قبل التشغيل ومقارنة بالنتيجة.",
          ],
          en: [
            "Visible hand arithmetic: dot product, lengths, division.",
            "A written prediction before running, compared with the result.",
          ],
        },
        hint: {
          ar: "المتجه الثاني في الزوج الثاني مضاعفة للأول؛ ماذا يعني ذلك للاتجاه؟",
          en: "The second pair's second vector doubles the first; what does that mean for direction?",
        },
        solution: {
          language: "python",
          code: "# حل: تشابهان أحدهما اتجاه واحد مضاعف\nimport math\ndef cosine(a, b):\n    dot = sum(x*y for x, y in zip(a, b))\n    return dot / (math.sqrt(sum(x*x for x in a)) * math.sqrt(sum(y*y for y in b)))\nprint(round(cosine([2,1],[1,2]), 3))  # اتجاهان متقاربان جزئيا\nprint(round(cosine([2,1],[4,2]), 3))  # نفس الاتجاه تماما رغم الطول",
          explanation: {
            ar: "الأول 0.8 تقارب جزئي، والثاني 1.0 لأن المضاعفة لا تغير الاتجاه. لهذا يقارن جيب التمام موضوع سؤال قصير بمقطع طويل بعدل.",
            en: "First is 0.8 partial closeness; second is 1.0 because doubling does not change direction. Hence cosine fairly compares a short question's topic with a long chunk.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: وسّع TF-IDF بمقطع رابع وسؤال مترادف",
          en: "Exercise: extend TF-IDF with a fourth chunk and a synonym question",
        },
        prompt: {
          ar: "أضف مقطعًا عن «المنح الدراسية» إلى مثال الدرس، واسأل سؤالًا بكلماته ثم سؤالًا مترادفًا بلا كلمات مشتركة، ووثق الفرق وسببه.",
          en: "Add a chunk about 'scholarships' to the lesson example, ask a question in its words then a synonym question with no shared words, and document the difference and its cause.",
        },
        requirements: {
          ar: [
            "سؤالان ومخرجات ترتيب حرفية لكل منهما.",
            "تفسير الفرق بحدود TF-IDF لا بخطأ كود.",
          ],
          en: [
            "Two questions with literal ranking outputs each.",
            "Explaining the difference by TF-IDF's limits, not a code bug.",
          ],
        },
        hint: {
          ar: "المترادف يحتاج معنى لا حروفًا؛ لاحظ أي مقطع يتصدر صدفة.",
          en: "Synonyms need meaning, not letters; notice which chunk tops by accident.",
        },
        solution: {
          language: "python",
          code: '# حل نموذجي: سؤال بكلمات المقطع وسؤال مترادف\nCHUNKS = ["رسوم التسجيل 500 جنيه", "منح دراسية للمتفوقين تغطي الرسوم كاملة",\n          "مواعيد العمل من الأحد إلى الخميس"]\ndef overlap_rank(question):\n    words = set(question.split())\n    return sorted(((len(words & set(c.split())), c) for c in CHUNKS), reverse=True)\nprint(overlap_rank("هل توجد منح دراسية للمتفوقين"))\nprint(overlap_rank("هل يوجد دعم مالي للطلاب المتميزين"))\nprint("الثاني مترادف المعنى غريب الحروف: يفشل إحصائيا وينجح دلاليا")',
          explanation: {
            ar: "السؤال الأول يجد مقطع المنح بتداخل قوي، والثاني بمعنى نفسه وحروف مختلفة ينهار تداخله. هذا الفرق الموثق هو مبرر التضمين العصبي أو البحث الهجين.",
            en: "The first question finds the scholarships chunk with strong overlap; the second, same meaning different letters, collapses. This documented gap justifies neural embeddings or hybrid search.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التضمين متجه أرقام يجعل المتشابه معنى متقاربًا في فضاء المعنى.",
      "تشابه جيب التمام يقارن الاتجاه لا الطول، فيصلح لسؤال قصير ومقطع طويل.",
      "TF-IDF تضمين إحصائي شفاف يفهم التميز لا الترادف، وخط أساس قياس ممتاز.",
      "التضمين العصبي يفهم الترادف والسياق، واختياره للعربية يُختبر لا يُفترض.",
      "نموذج واحد للأسئلة والمقاطع، وتغييره إعادة فهرسة كاملة.",
    ],
    takeawaysEn: [
      "An embedding is a number vector making meaning-similar texts close in meaning-space.",
      "Cosine similarity compares direction, not length, suiting short questions and long chunks.",
      "TF-IDF is a transparent statistical embedding understanding distinctiveness, not synonyms — a great baseline.",
      "Neural embeddings understand synonyms and context; choosing one for Arabic is tested, not assumed.",
      "One model for questions and chunks; changing it means full re-indexing.",
    ],
    glossary: [
      {
        term: "التضمين (Embedding)",
        definition: {
          ar: "متجه أرقام يمثل معنى نص في فضاء دلالي.",
          en: "A number vector representing a text's meaning in a semantic space.",
        },
      },
      {
        term: "المتجه (Vector)",
        definition: {
          ar: "قائمة أرقام لها اتجاه وطول تمثل نقطة في فضاء.",
          en: "A list of numbers with direction and length, a point in space.",
        },
      },
      {
        term: "تشابه جيب التمام (Cosine Similarity)",
        definition: {
          ar: "مقياس قرب اتجاهي متجهين بين صفر وواحد غالبًا.",
          en: "A measure of two vectors' directional closeness, usually zero to one.",
        },
      },
      {
        term: "TF-IDF",
        definition: {
          ar: "وزن كلمة بتكرارها في النص وندرتها عبر الوثائق.",
          en: "Weighting a word by its frequency in text and rarity across documents.",
        },
      },
      {
        term: "البُعد (Dimension)",
        definition: {
          ar: "أحد أرقام المتجه، محور واحد في فضاء المعنى.",
          en: "One number of the vector, one axis in meaning-space.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# عرض الدرس: قرب المعنى برقم واحد قابل للترتيب\nimport math\ndef cosine(a, b):\n    dot = sum(x*y for x, y in zip(a, b))\n    return dot / (math.sqrt(sum(x*x for x in a)) * math.sqrt(sum(y*y for y in b)))\nprint("سؤال رسوم مع مقطع رسوم:", round(cosine([1,1,0],[2,1,0]), 3))\nprint("سؤال رسوم مع مقطع مواعيد:", round(cosine([1,1,0],[0,0,2]), 3))',
    quiz: [
      {
        questionAr: "التضمين الجيد يجعل النصوص المتقاربة معنى:",
        questionEn: "A good embedding makes meaning-close texts:",
        optionsAr: [
          "متقاربة المتجهات في فضاء المعنى",
          "متطابقة الحروف",
          "متساوية الطول",
          "مترجمة تلقائيًا، وذلك في جميع الحالات دون أي استثناء يذكر",
        ],
        optionsEn: [
          "Close in vectors within meaning-space",
          "Identical in letters",
          "Equal in length",
          "Automatically translated, in all cases without any exception whatsoever",
        ],
        answer: 0,
        explanationAr:
          "القرب الرقمي بين المتجهات هو ما يبحث به النظام عن المعنى.",
        explanationEn:
          "Numeric closeness between vectors is how the system searches by meaning.",
      },
      {
        questionAr: "تشابه جيب التمام بين متجه ومضاعفته يساوي:",
        questionEn: "Cosine similarity between a vector and its double equals:",
        optionsAr: ["0.5", "1", "2", "0"],
        optionsEn: ["0.5", "1", "2", "0"],
        answer: 1,
        explanationAr:
          "المضاعفة تغير الطول لا الاتجاه، وجيب التمام يقارن الاتجاه.",
        explanationEn:
          "Doubling changes length, not direction, and cosine compares direction.",
      },
      {
        questionAr: "TF-IDF يرفع وزن كلمة لأنها:",
        questionEn: "TF-IDF raises a word's weight because it is:",
        optionsAr: [
          "طويلة الحروف",
          "عربية",
          "نادرة عبر الوثائق ومميزة لموضوعها",
          "في أول الجملة",
        ],
        optionsEn: [
          "Long in letters",
          "Arabic",
          "Rare across documents and distinctive of its topic",
          "Sentence-initial",
        ],
        answer: 2,
        explanationAr:
          "الندرة عبر الوثائق تعني قدرة تمييزية عالية على تحديد الموضوع.",
        explanationEn:
          "Rarity across documents means high power to identify the topic.",
      },
      {
        questionAr: "تغيير نموذج التضمين في نظام عامل يتطلب:",
        questionEn:
          "Changing the embedding model in a running system requires:",
        optionsAr: [
          "لا شيء",
          "تغيير الواجهة، في كل مرة وبغض النظر عن نوع السؤال والوثيقة",
          "حذف الأسئلة",
          "إعادة تضمين الفهرس كله بالنموذج الجديد",
        ],
        optionsEn: [
          "Nothing",
          "Changing the interface, every time regardless of question or document type",
          "Deleting questions",
          "Re-embedding the whole index with the new model",
        ],
        answer: 3,
        explanationAr:
          "متجهات النموذج الجديد في فضاء مختلف؛ الفهرس القديم لا يقارن بها.",
        explanationEn:
          "New-model vectors live in a different space; the old index cannot compare with them.",
      },
    ],
  },
  {
    slug: "vector-stores-ann-indexes",
    titleAr:
      "مخازن المتجهات وفهارس البحث التقريبي (Vector Stores & ANN): HNSW وIVF بحدس واضح",
    titleEn:
      "Vector Stores and Approximate Nearest-Neighbor Indexes: HNSW and IVF with Clear Intuition",
    summaryAr:
      "ملايين المقاطع المضّمنة تحتاج مخزنًا يبحث عن أقرب المتجهات بسرعة دون مقارنة كل متجه بكل سؤال. تتعلم البحث الدقيق مقابل التقريبي (ANN)، وحدس فهرسي HNSW وIVF، واختيار مخزن متجهات مثل pgvector وQdrant وFAISS حسب حجمك وبنيتك، وتصفية البيانات الوصفية مع البحث.",
    summaryEn:
      "Millions of embedded chunks need a store finding nearest vectors fast without comparing every vector to every question. Learn exact versus approximate search (ANN), the intuition of HNSW and IVF indexes, choosing a vector store like pgvector, Qdrant, or FAISS by your size and stack, and metadata filtering with search.",
    duration: "80 دقيقة",
    source: "https://github.com/pgvector/pgvector",
    prerequisitesAr: [
      "الدرس السابق: تضمينات ومتجهات وتشابه جيب التمام.",
      "فكرة قاعدة بيانات وفهرس بحث أساسية.",
    ],
    prerequisitesEn: [
      "Previous lesson: embeddings, vectors, cosine similarity.",
      "A basic idea of databases and search indexes.",
    ],
    objectivesAr: [
      "شرح مشكلة أقرب الجيران (Nearest Neighbors) ولماذا ينهار البحث الدقيق مع الحجم.",
      "حدس فهرس HNSW كشبكة طرق سريعة متعددة الطبقات بين المتجهات.",
      "حدس فهرس IVF كتقسيم المدينة إلى أحياء والبحث في أقربها فقط.",
      "المفاضلة بين pgvector وQdrant وFAISS ومخازن سحابية حسب السياق.",
      "تصفية البحث بالبيانات الوصفية والصلاحيات داخل المخزن لا بعده.",
    ],
    objectivesEn: [
      "Explain the nearest-neighbors problem and why exact search collapses at scale.",
      "HNSW intuition as a multi-layer highway network between vectors.",
      "IVF intuition as dividing a city into districts and searching only the nearest.",
      "Trade-offs among pgvector, Qdrant, FAISS, and cloud stores by context.",
      "Filtering search by metadata and permissions inside the store, not after it.",
    ],
    explanationAr: [
      "عندك مليون مقطع مضّمن، وسؤال مضّمن، وتريد أقرب خمسة مقاطع معنى. الطريقة المباشرة: احسب تشابه السؤال مع كل مقطع من المليون ثم رتب. هذا البحث الدقيق (Exact Search) بسيط وصحيح تمامًا، ويعمل رائعًا حتى عشرات الآلاف. لكن مع ملايين المقاطع وأسئلة كثيرة في الثانية يصبح الحساب الكامل بطيئًا ومكلفًا: كل سؤال يلمس الفهرس كله. هنا يدخل البحث التقريبي عن أقرب الجيران (Approximate Nearest Neighbors, ANN): تضحية صغيرة محسوبة بالدقة مقابل سرعة هائلة، بأن نبحث في جزء ذكي مختار من الفهرس لا كله.",
      "فهرس HNSW، واسمه الكامل Hierarchical Navigable Small World، حدسه شبكة طرق: طبقة عليا طرق سريعة تربط مدنًا بعيدة بقفزات كبيرة، وطبقات دنيا شوارع محلية دقيقة. البحث يبدأ من الأعلى قافزًا نحو منطقة السؤال عمومًا، ثم ينزل طبقة طبقة مقتربًا بدقة حتى الجيران الأقرب. النتيجة سرعة ممتازة ودقة تقريبية عالية جدًا، بثمن ذاكرة أكبر لبناء الشبكة وزمن فهرسة أطول. هو الخيار الافتراضي الشائع في مخازن المتجهات الحديثة لأحجام متوسطة وكبيرة تريد زمن استجابة منخفضًا.",
      "فهرس IVF، واسمه Inverted File، حدسه تقسيم المدينة إلى أحياء: نجمّع المتجهات في عناقيد (Clusters) حول مراكز، وعند السؤال نحدد أقرب أحياء لمركزها ثم نبحث داخلها فقط متجاهلين بقية المدينة. كلما بحثت في أحياء أكثر ارتفعت الدقة وبطؤ البحث، وهي مقبض ضبط صريح بين السرعة والدقة. IVF أخف ذاكرة من HNSW غالبًا ويصلح للأحجام الضخمة جدًا، لكنه يحتاج تدريب عناقيد على عينة ممثلة، وبيانات تنحرف موضوعاتها مع الزمن قد تحتاج إعادة تدريب.",
      "أين يعيش الفهرس؟ مخزن المتجهات (Vector Store) قاعدة بيانات متخصصة أو إضافة لقاعدة موجودة. pgvector إضافة PostgreSQL تتيح المتجهات داخل قاعدتك العلائقية نفسها مع بياناتك وصلاحياتك ونسخك الاحتياطي، خيار رائع إن كنت عليها أصلًا وحجمك متوسطًا. Qdrant مخزن متخصص مفتوح المصدر قوي في التصفية بالبيانات الوصفية. FAISS مكتبة بحث من Meta تبني بها فهرسك داخل تطبيقك دون خادم، ممتازة للتجربة والأحجام المتحكم بها لكن إدارة الحفظ والتحديث عليك. والمخازن السحابية المدارة تبيع راحة التشغيل بكلفة واعتماد على مزود. لا يوجد فائز مطلق؛ يوجد أنسب لبنيتك وحجمك وفريقك.",
    ],
    explanationEn: [
      "You have a million embedded chunks and an embedded question, and want the five meaning-closest chunks. Direct method: compute the question's similarity with every one of the million, then rank. This exact search is simple and fully correct, working beautifully up to tens of thousands. But with millions of chunks and many questions per second, full computation becomes slow and costly: every question touches the whole index. Enter approximate nearest neighbors (ANN): a small calculated accuracy sacrifice for huge speed, searching a smartly chosen part of the index, not all of it.",
      "HNSW — Hierarchical Navigable Small World — intuition is a road network: a top layer of highways linking distant cities in big jumps, lower layers of fine local streets. Search starts at the top jumping toward the question's general region, then descends layer by layer approaching precisely to the nearest neighbors. Result: excellent speed and very high approximate accuracy, at the price of more memory for the network and longer indexing time. It is the common default in modern vector stores for medium and large sizes wanting low latency.",
      "IVF — Inverted File — intuition is dividing a city into districts: cluster vectors around centers; at question time find the nearest districts by center, then search inside them only, ignoring the rest of the city. Searching more districts raises accuracy and slows search — an explicit speed/accuracy knob. IVF is usually lighter on memory than HNSW and suits very large sizes, but needs cluster training on a representative sample, and topic-drifting data may need retraining.",
      "Where does the index live? A vector store is a specialized database or an extension to an existing one. pgvector is a PostgreSQL extension putting vectors inside your relational database itself with your data, permissions, and backups — a great choice if you are already there at medium size. Qdrant is a specialized open-source store strong at metadata filtering. FAISS is Meta's search library for building your index inside your application without a server — excellent for experimentation and controlled sizes, but persistence and updates are on you. Managed cloud stores sell operational comfort at cost and vendor dependence. No absolute winner; only best fit for your stack, size, and team.",
    ],
    sections: [
      {
        title: {
          ar: "البحث الدقيق بيدك وقياس كلفته",
          en: "Exact search by hand and measuring its cost",
        },
        paragraphs: {
          ar: [
            "ننفذ بحثًا دقيقًا على متجهات صغيرة: تشابه جيب التمام مع كل مقطع ثم ترتيب وأخذ الأقرب. هذا هو المرجع الصحيح الذي تقارن به أي فهرس تقريبي: إن أعاد HNSW نفس الخمسة الأوائل غالبًا فدقته التقريبية ممتازة. ولاحظ أن الكود يلمس كل متجه؛ مع مليون متجه بأبعاد 768 تصبح كل عملية سؤال مئات ملايين العمليات الحسابية، وهو ما يجعل التقريب ضرورة هندسية لا ترفًا.",
            "قاعدة بداية عملية: حتى عشرات آلاف المقاطع قد يكفيك بحث دقيق داخل قاعدتك أو ذاكرة تطبيقك ببساطة مريحة. لا تستدعِ بنية تقريبية معقدة قبل أن يفرضها الحجم أو زمن الاستجابة المقاس. كثير من مشاريع RAG الناجحة تعيش سعيدة على pgvector بفهرس HNSW داخل PostgreSQL الموجودة أصلًا، دون أي نظام إضافي يديره الفريق.",
          ],
          en: [
            "We implement exact search on miniature vectors: cosine similarity with every chunk, rank, take nearest. This is the correct reference against which any approximate index compares: if HNSW usually returns the same top five, its approximate accuracy is excellent. Note the code touches every vector; with a million 768-dimension vectors each question becomes hundreds of millions of arithmetic operations, making approximation an engineering necessity, not a luxury.",
            "Practical starting rule: up to tens of thousands of chunks, exact search inside your database or application memory may serve with comfortable simplicity. Do not summon complex approximate infrastructure before size or measured latency forces it. Many successful RAG projects live happily on pgvector with an HNSW index inside existing PostgreSQL, with no extra system for the team to operate.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# بحث دقيق: تشابه مع كل متجه ثم ترتيب الأقرب\nimport math\nVECTORS = {\n    "رسوم التسجيل": [0.9, 0.8, 0.1],\n    "استرداد الرسوم": [0.8, 0.6, 0.2],\n    "مواعيد العمل": [0.1, 0.2, 0.9],\n    "المكتبة والكتب": [0.2, 0.1, 0.4],\n}\nquestion = [0.85, 0.75, 0.1]  # سؤال عن تكلفة الالتحاق\ndef cosine(a, b):\n    dot = sum(x*y for x, y in zip(a, b))\n    return dot / (math.sqrt(sum(x*x for x in a)) * math.sqrt(sum(y*y for y in b)))\nranked = sorted(VECTORS.items(), key=lambda kv: cosine(question, kv[1]), reverse=True)\nfor name, vec in ranked:\n    print(round(cosine(question, vec), 3), "|", name)\nprint("لمسنا كل متجه: دقيق تماما، ومكلف عند الملايين")',
          explanation: {
            ar: "الترتيب يضع مقطعي الرسوم والاسترداد أولًا كما يجب دلاليًا. الكود بسيط لأنه دقيق؛ تعقيد ANN كله لتجنب لمس كل متجه عند الحجم الكبير مع الحفاظ على ترتيب شبه مطابق.",
            en: "Ranking puts fees and refund chunks first, as semantically right. The code is simple because it is exact; all ANN complexity exists to avoid touching every vector at large scale while keeping a near-identical ranking.",
          },
          expectedOutput:
            "1.0 | رسوم التسجيل\n0.991 | استرداد الرسوم\n0.547 | المكتبة والكتب\n0.308 | مواعيد العمل\nلمسنا كل متجه: دقيق تماما، ومكلف عند الملايين",
        },
      },
      {
        title: {
          ar: "محاكاة IVF: ابحث في أقرب حي فقط",
          en: "Simulating IVF: search only the nearest district",
        },
        paragraphs: {
          ar: [
            "نحاكي IVF بعناقيد موضوعية: مقاطع مال ومقاطع وقت ومقاطع مكان، لكل عنقود مركز متجه. سؤال المال يقارن أولًا بمراكز العناقيد فيختار عنقود المال، ثم يبحث داخل مقاطعه فقط متجاهلًا الباقي. لاحظ التوفير: لم نلمس مقاطع الوقت والمكان أصلًا. ولاحظ الخطر: مقطع حدودي موضوعه مال ووقت معًا قد يسكن عنقود الوقت فيفوته بحثنا إن زرنا حيًا واحدًا؛ زيارة حيّين أو ثلاثة مقبض الدقة.",
            "في الأنظمة الحقيقية تُبنى العناقيد بخوارزمية تجميع مثل k-means على عينة من متجهاتك، وعدد العناقيد والأحياء المزارة إعدادات تضبط بالقياس على أسئلة معروفة. المحاكاة اليدوية هنا تثبت الحدس: تقسيم الفضاء والبحث الجزئي الذكي. HNSW يحقق الهدف نفسه بشبكة قفزات بدل الأحياء، وغالبًا بدقة أعلى وذاكرة أثقل.",
          ],
          en: [
            "We simulate IVF with topic clusters: money chunks, time chunks, place chunks, each cluster with a center vector. A money question first compares against cluster centers, picks the money cluster, then searches only its chunks ignoring the rest. Note the saving: time and place chunks untouched. Note the risk: a boundary chunk about money and time together may live in the time cluster and be missed if we visit one district; visiting two or three districts is the accuracy knob.",
            "In real systems clusters are built by a clustering algorithm like k-means on a sample of your vectors; cluster count and districts visited are settings tuned by measurement on known questions. The hand simulation fixes the intuition: partition space, search partially and smartly. HNSW achieves the same goal with a jump network instead of districts, usually with higher accuracy and heavier memory.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# محاكاة IVF: عناقيد موضوعية وبحث داخل أقرب عنقود فقط\nimport math\nCLUSTERS = {\n    "مال": {"center": [0.9, 0.1, 0.1], "chunks": {"رسوم التسجيل": [0.9, 0.2, 0.1], "استرداد الرسوم": [0.8, 0.1, 0.2]}},\n    "وقت": {"center": [0.1, 0.9, 0.1], "chunks": {"مواعيد العمل": [0.1, 0.9, 0.2], "مواعيد الامتحانات": [0.2, 0.8, 0.1]}},\n    "مكان": {"center": [0.1, 0.1, 0.9], "chunks": {"موقع المكتبة": [0.1, 0.2, 0.9]}},\n}\ndef cosine(a, b):\n    dot = sum(x*y for x, y in zip(a, b))\n    return dot / (math.sqrt(sum(x*x for x in a)) * math.sqrt(sum(y*y for y in b)))\nquestion = [0.85, 0.15, 0.1]\nbest_cluster = max(CLUSTERS, key=lambda name: cosine(question, CLUSTERS[name]["center"]))\nprint("العنقود المختار:", best_cluster)\nfor name, vec in CLUSTERS[best_cluster]["chunks"].items():\n    print(round(cosine(question, vec), 3), "|", name)\nprint("بحثنا داخل حي واحد وتجاهلنا بقية المدينة")',
          explanation: {
            ar: "مقارنة السؤال بثلاثة مراكز فقط اختارت عنقود المال، ثم بحثنا مقطعين بدل خمسة. عند ملايين المقاطع هذا هو الفرق بين لمس الفهرس كله ولمس جزء صغير منه. مقبض nprobe في الأنظمة الحقيقية يحدد كم حيًا نزور.",
            en: "Comparing the question to just three centers chose the money cluster; then we searched two chunks instead of five. At millions of chunks this is touching a small part versus the whole index. The nprobe knob in real systems sets how many districts to visit.",
          },
          expectedOutput:
            "العنقود المختار: مال\n0.999 | رسوم التسجيل\n0.991 | استرداد الرسوم\nبحثنا داخل حي واحد وتجاهلنا بقية المدينة",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الدقة التقريبية تُقاس لا تُخاف",
            en: "Note: approximate accuracy is measured, not feared",
          },
          body: {
            ar: "قارن نتائج الفهرس التقريبي بالبحث الدقيق على عينة أسئلة: نسبة تطابق الأوائل هي دقة الاسترجاع التقريبية (Recall). إن كانت 98% بسرعة عشرين ضعفًا فهي صفقة رابحة غالبًا.",
            en: "Compare approximate-index results with exact search on a question sample: top-result overlap ratio is approximate recall. At 98% with twenty-fold speed it is usually a winning trade.",
          },
        },
      },
      {
        title: {
          ar: "أمثلة موثقة: pgvector وQdrant وFAISS",
          en: "Documented examples: pgvector, Qdrant, FAISS",
        },
        paragraphs: {
          ar: [
            "الأمثلة التالية موثقة الشكل لا منفذة هنا لأنها تحتاج قواعد ومكتبات غير مثبتة في بيئة الدرس. pgvector بلغة SQL: جدول بمقاطع ومتجهات وبيانات وصفية، وفهرس HNSW، واستعلام أقرب جيران مع تصفية صلاحية في نفس الجملة. Qdrant بواجهة Python: مجموعة نقاط بمتجهات وحمولة بيانات وصفية وبحث مصفى. FAISS بمكتبة داخل التطبيق: فهرس ذاكرة وبحث فوري. لاحظ القاسم المشترك: متجه + بيانات وصفية + تصفية + أقرب ك.",
            "التصفية بالبيانات الوصفية نقطة حاسمة: «أقرب خمسة مقاطع بشرط صلاحية الطلاب وقسم الرسوم» يجب أن تُحسب داخل البحث، لا أن نسترجع خمسة ثم نحذف غير المصرح فيبقى واحد. المخازن الجيدة تدفع التصفية إلى الفهرس أو تجمعها بكفاءة. واسأل دائمًا عن تحديث وحذف مقطع واحد: وثيقة تغيرت تعني حذف مقاطعها القديمة وإدخال جديدة دون إعادة بناء الفهرس كله، وهي عملية يومية في الإنتاج لا حالة نادرة.",
          ],
          en: [
            "The following are documented-form examples, not executed here, needing databases and libraries not installed in the lesson environment. pgvector in SQL: a table of chunks, vectors, metadata, an HNSW index, and a nearest-neighbor query with permission filtering in one statement. Qdrant via Python API: a collection of points with vectors and metadata payload, filtered search. FAISS as in-application library: a memory index and instant search. Note the common denominator: vector + metadata + filter + nearest k.",
            "Metadata filtering is decisive: 'nearest five chunks with student permission and fees department' must compute inside search, not retrieve five then delete unauthorized leaving one. Good stores push filtering into the index or combine it efficiently. Always ask about updating and deleting a single chunk: a changed document means deleting its old chunks and inserting new ones without rebuilding the whole index — a daily production operation, not a rare case.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# أمثلة موثقة الشكل (تحتاج قواعد ومكتبات غير مثبتة هنا)\n# pgvector داخل PostgreSQL:\n#   CREATE INDEX ON chunks USING hnsw (embedding vector_cosine_ops);\n#   SELECT text FROM chunks WHERE permission = 'students'\n#   ORDER BY embedding <=> $question_vector LIMIT 5;\n#\n# Qdrant بواجهة Python:\n#   client.search(collection_name='chunks', query_vector=q,\n#                 query_filter=Filter(must=[FieldCondition(\n#                     key='permission', match=MatchValue(value='students'))]),\n#                 limit=5)\n#\n# FAISS داخل التطبيق:\n#   index = faiss.IndexHNSWFlat(dim, 32)\n#   index.add(vectors); distances, ids = index.search(q, 5)\nprint(\"القاسم المشترك: متجه + بيانات وصفية + تصفية صلاحية + أقرب خمسة\")",
          explanation: {
            ar: "ثلاثة أشكال لأدوات مختلفة وقلب واحد: بحث أقرب جيران مصفى بالصلاحية. اختيارك بينها قرار بنية وحجم وفريق، لا قرار جودة بحث مجردة؛ كلها تنفذ HNSW أو شبيهه بكفاءة.",
            en: "Three shapes of different tools, one heart: permission-filtered nearest-neighbor search. Choosing among them is a stack, size, and team decision, not abstract search quality; all implement HNSW or similar efficiently.",
          },
          expectedOutput:
            "القاسم المشترك: متجه + بيانات وصفية + تصفية صلاحية + أقرب خمسة",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: أي مخزن متجهات يناسب سياقك؟",
          en: "Decision: which vector store fits your context?",
        },
        headers: {
          ar: ["الخيار", "يناسب عندما", "الثمن"],
          en: ["Option", "Fits when", "The price"],
        },
        rows: [
          {
            cellsAr: [
              "pgvector داخل PostgreSQL",
              "عليها أصلًا وحجم متوسط وصلاحيات علائقية",
              "حدود حجم وأداء عند ملايين ضخمة",
            ],
            cellsEn: [
              "pgvector in PostgreSQL",
              "Already on it, medium size, relational permissions",
              "Size/performance limits at huge millions",
            ],
          },
          {
            cellsAr: [
              "Qdrant متخصص",
              "تصفية بيانات وصفية غنية وحجم كبير",
              "نظام إضافي تشغله وتراقبه",
            ],
            cellsEn: [
              "Specialized Qdrant",
              "Rich metadata filtering, large size",
              "An extra system to operate and monitor",
            ],
          },
          {
            cellsAr: [
              "FAISS مكتبة داخلية",
              "تجربة أو تطبيق واحد متحكم بالحجم",
              "الحفظ والتحديث والحذف مسؤوليتك",
            ],
            cellsEn: [
              "FAISS in-app library",
              "Experimentation or one size-controlled app",
              "Persistence, updates, deletion are yours",
            ],
          },
          {
            cellsAr: [
              "مخزن سحابي مدار",
              "فريق صغير يريد راحة تشغيل",
              "كلفة واعتماد مزود وبيانات خارجية",
            ],
            cellsEn: [
              "Managed cloud store",
              "Small team wanting operational comfort",
              "Cost, vendor dependence, external data",
            ],
          },
          {
            cellsAr: [
              "بحث دقيق بلا فهرس",
              "عشرات آلاف المقاطع فقط",
              "ينهار زمنيًا مع النمو",
            ],
            cellsEn: [
              "Exact search, no index",
              "Only tens of thousands of chunks",
              "Collapses in latency as you grow",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: بنية متجهات ضخمة لمشروع صغير",
          en: "Mistake: huge vector infrastructure for a small project",
        },
        body: {
          ar: "عشرة آلاف مقطع لا تحتاج عنقود مخازن متخصص؛ بحث دقيق أو pgvector يكفي. التعقيد المبكر دين تشغيل.",
          en: "Ten thousand chunks need no specialized store cluster; exact search or pgvector suffices. Early complexity is operating debt.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تصفية الصلاحيات بعد الاسترجاع",
          en: "Mistake: filtering permissions after retrieval",
        },
        body: {
          ar: "استرجاع خمسة ثم حذف غير المصرح يترك نتائج ناقصة وقد يسرب ترتيبًا. صفِّ داخل البحث نفسه.",
          en: "Retrieving five then deleting unauthorized leaves depleted results and may leak ranking. Filter inside the search itself.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان حذف المقاطع القديمة عند التحديث",
          en: "Mistake: forgetting to delete old chunks on update",
        },
        body: {
          ar: "وثيقة محدثة بمقاطع قديمة باقية تعني إجابات متناقضة من نفس المصدر. الحذف والإدخال عملية واحدة مصممة.",
          en: "An updated document with old chunks remaining means contradictory answers from one source. Delete-and-insert is one designed operation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قارن بحثًا دقيقًا ببحث عنقودي",
          en: "Exercise: compare exact search with cluster search",
        },
        prompt: {
          ar: "وسّع محاكاة IVF بعنقود رابع ومقطع حدودي بين موضوعين، واسأل سؤالًا حدوديًا ولاحظ متى يفوته بحث الحي الواحد وكيف ينقذه حيّان.",
          en: "Extend the IVF simulation with a fourth cluster and a boundary chunk between two topics; ask a boundary question and observe when one-district search misses it and how two districts rescue it.",
        },
        requirements: {
          ar: [
            "مقطع حدودي موثق الموضوعين.",
            "مقارنة مخرجات حي واحد مقابل حيّين.",
          ],
          en: [
            "A boundary chunk with documented two topics.",
            "Output comparison of one district versus two.",
          ],
        },
        hint: {
          ar: "المقطع الحدودي يسكن عنقودًا واحدًا فيزيائيًا رغم انتمائه المعنوي لاثنين.",
          en: "The boundary chunk physically lives in one cluster despite meaningfully belonging to two.",
        },
        solution: {
          language: "python",
          code: '# حل نموذجي: مقطع حدودي بين المال والوقت\nimport math\nCLUSTERS = {\n    "مال": {"center": [0.9,0.1], "chunks": {"رسوم التسجيل": [0.9,0.2]}},\n    "وقت": {"center": [0.1,0.9], "chunks": {"موعد دفع القسط الثاني": [0.6,0.7],\n                                            "مواعيد العمل": [0.1,0.9]}},\n}\ndef cosine(a,b):\n    d=sum(x*y for x,y in zip(a,b))\n    return d/(math.sqrt(sum(x*x for x in a))*math.sqrt(sum(y*y for y in b)))\nq=[0.8,0.4]  # سؤال عن دفع القسط: مال ووقت معا\norder=sorted(CLUSTERS, key=lambda n: cosine(q,CLUSTERS[n]["center"]), reverse=True)\nprint("ترتيب العناقيد:", order)\nfor n in order[:1]:\n    print("حي واحد:", list(CLUSTERS[n]["chunks"]))\nfor n in order[:2]:\n    print("حيان:", n, list(CLUSTERS[n]["chunks"]))',
          explanation: {
            ar: "بحث الحي الواحد فاته مقطع موعد القسط الساكن عنقود الوقت، وزيارة حيّين أنقذته. هذا هو مقبض الدقة مقابل السرعة بعينه.",
            en: "One-district search missed the installment-date chunk living in the time cluster; visiting two districts rescued it. That is the accuracy-versus-speed knob itself.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختر مخزنًا لثلاثة سياقات",
          en: "Exercise: choose a store for three contexts",
        },
        prompt: {
          ar: "اختر مخزنًا مع تعليل: (1) تطبيق على PostgreSQL بمئة ألف مقطع، (2) منصة بملايين المقاطع وتصفية صلاحيات معقدة، (3) نموذج أولي تجريبي على حاسوبك.",
          en: "Choose a store with reasoning: (1) app on PostgreSQL with 100k chunks, (2) platform with millions of chunks and complex permission filtering, (3) experimental prototype on your machine.",
        },
        requirements: {
          ar: [
            "اختيار وتعليل لكل سياق من الثلاثة.",
            "ذكر ما سيتغير قرارك عنده عند نمو الحجم.",
          ],
          en: [
            "A choice and reasoning for each of the three contexts.",
            "State what would change your decision as size grows.",
          ],
        },
        hint: {
          ar: "ابدأ من بنيتك الحالية وحجمك الحقيقي لا من شهرة الأداة.",
          en: "Start from your current stack and real size, not tool fame.",
        },
        solution: {
          language: "python",
          code: '# حل: اختيارات السياقات الثلاثة\nchoices = [\n    ("PostgreSQL ومئة ألف مقطع", "pgvector", "نفس القاعدة والصلاحيات والنسخ الاحتياطي"),\n    ("ملايين وتصفية معقدة", "Qdrant أو مدار", "تصفية غنية وحجم كبير يبرران نظاما متخصصا"),\n    ("نموذج أولي محلي", "FAISS أو بحث دقيق", "سرعة تجربة بلا تشغيل خوادم"),\n]\nfor ctx, store, why in choices:\n    print(f"{ctx}: {store} ({why})")',
          explanation: {
            ar: "لا فائز مطلقًا؛ السياق يختار. وكل اختيار يجب أن يذكر عتبة إعادة النظر عند النمو.",
            en: "No absolute winner; context chooses. Every choice should state its revisit threshold upon growth.",
          },
        },
      },
    ],
    takeawaysAr: [
      "البحث الدقيق مرجع صحيح ينهار زمنيًا عند الملايين؛ ANN صفقة سرعة بدقة مقاسة.",
      "HNSW شبكة قفزات متعددة الطبقات: سرعة ودقة عاليتان بذاكرة أثقل.",
      "IVF أحياء عنقودية: ابحث في الأقرب فقط، وعدد الأحياء مقبض الدقة.",
      "pgvector وQdrant وFAISS والمدار خيارات سياق لا مراتب شرف.",
      "التصفية بالصلاحية والبيانات الوصفية داخل البحث، والحذف عند التحديث مصمم.",
    ],
    takeawaysEn: [
      "Exact search is the correct reference collapsing at millions; ANN trades speed for measured accuracy.",
      "HNSW is a multi-layer jump network: high speed and accuracy, heavier memory.",
      "IVF is cluster districts: search only the nearest; district count is the accuracy knob.",
      "pgvector, Qdrant, FAISS, and managed are context choices, not honor ranks.",
      "Permission/metadata filtering inside search; deletion on update by design.",
    ],
    glossary: [
      {
        term: "مخزن المتجهات (Vector Store)",
        definition: {
          ar: "قاعدة أو إضافة تخزن المتجهات وتبحث عن أقربها.",
          en: "A database or extension storing vectors and searching nearest ones.",
        },
      },
      {
        term: "البحث التقريبي (ANN)",
        definition: {
          ar: "بحث أقرب جيران تقريبي سريع بتضحية دقة صغيرة مقاسة.",
          en: "Fast approximate nearest-neighbor search with small measured accuracy trade.",
        },
      },
      {
        term: "HNSW",
        definition: {
          ar: "فهرس شبكة قفزات متعددة الطبقات بين المتجهات.",
          en: "A multi-layer jump-network index between vectors.",
        },
      },
      {
        term: "IVF",
        definition: {
          ar: "فهرس عناقيد يبحث في أقرب الأحياء فقط.",
          en: "A cluster index searching only the nearest districts.",
        },
      },
      {
        term: "أقرب الجيران (Nearest Neighbors)",
        definition: {
          ar: "المتجهات الأعلى تشابهًا لمتجه السؤال.",
          en: "The vectors most similar to the question vector.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# عرض الدرس: أقرب جار واحد من ثلاثة مرشحين\nimport math\ndef cosine(a,b):\n    d=sum(x*y for x,y in zip(a,b))\n    return d/(math.sqrt(sum(x*x for x in a))*math.sqrt(sum(y*y for y in b)))\nq=[0.9,0.8]\ncands={"رسوم":[0.9,0.7],"مواعيد":[0.1,0.9],"مكتبة":[0.3,0.2]}\nbest=max(cands, key=lambda n: cosine(q,cands[n]))\nprint("الأقرب:", best, round(cosine(q,cands[best]),3))',
    quiz: [
      {
        questionAr: "البحث التقريبي ANN يضحي أساسًا بـ:",
        questionEn: "Approximate ANN search mainly sacrifices:",
        optionsAr: [
          "السرعة",
          "البيانات الوصفية، بصورة مطلقة لا تقبل أي تقييد أو شرط إضافي",
          "اللغة العربية",
          "قليل من الدقة مقابل سرعة هائلة",
        ],
        optionsEn: [
          "Speed",
          "Metadata, absolutely, accepting no qualification or extra condition",
          "Arabic language",
          "A little accuracy for huge speed",
        ],
        answer: 3,
        explanationAr:
          "صفقة محسوبة: دقة تقريبية عالية جدًا مقابل عدم لمس الفهرس كله.",
        explanationEn:
          "A calculated trade: very high approximate accuracy versus not touching the whole index.",
      },
      {
        questionAr: "حدس HNSW الأقرب:",
        questionEn: "HNSW's closest intuition:",
        optionsAr: [
          "شبكة طرق سريعة متعددة الطبقات تقفز ثم تدقق",
          "أحياء مدينة",
          "جدول مرتب أبجديًا، وذلك في جميع الحالات دون أي استثناء يذكر",
          "نسخ احتياطية",
        ],
        optionsEn: [
          "Multi-layer highway network jumping then refining",
          "City districts",
          "Alphabetically sorted table, in all cases without any exception whatsoever",
          "Backups",
        ],
        answer: 0,
        explanationAr:
          "قفزات كبيرة من الطبقة العليا ثم اقتراب دقيق في الطبقات الدنيا.",
        explanationEn:
          "Big jumps from the top layer, then precise approach in lower layers.",
      },
      {
        questionAr: "في IVF، زيادة الأحياء المزارة تعني غالبًا:",
        questionEn: "In IVF, visiting more districts usually means:",
        optionsAr: [
          "دقة أقل وبحث أسرع",
          "دقة أعلى وبحث أبطأ",
          "حذف مقاطع",
          "تغيير التضمين",
        ],
        optionsEn: [
          "Lower accuracy, faster search",
          "Higher accuracy, slower search",
          "Deleting chunks",
          "Changing embeddings",
        ],
        answer: 1,
        explanationAr:
          "مقبض صريح بين الدقة والسرعة يضبط بالقياس على أسئلة معروفة.",
        explanationEn:
          "An explicit accuracy/speed knob tuned by measurement on known questions.",
      },
      {
        questionAr: "تصفية الصلاحيات الصحيحة تتم:",
        questionEn: "Correct permission filtering happens:",
        optionsAr: [
          "بعد عرض الإجابة",
          "في واجهة المستخدم فقط، تلقائيًا دون حاجة لقياس أو مراجعة أو متابعة",
          "داخل بحث المخزن قبل اختيار الأقرب",
          "عند التدريب",
        ],
        optionsEn: [
          "After showing the answer",
          "Only in the user interface, automatically with no need for measurement or review",
          "Inside store search before choosing nearest",
          "At training time",
        ],
        answer: 2,
        explanationAr:
          "التصفية داخل البحث تمنع تسرب النص ونتائج ناقصة بعد الحذف.",
        explanationEn:
          "Filtering inside search prevents text leakage and depleted post-deletion results.",
      },
    ],
  },
  {
    slug: "unit-1-project-mini-index",
    titleAr:
      "مشروع الوحدة الأولى: فهرس RAG صغير كامل من وثائق عربية إلى استرجاع مقاس",
    titleEn:
      "Unit 1 Project: A Complete Miniature RAG Index from Arabic Documents to Measured Retrieval",
    summaryAr:
      "مشروع تطبيقي يجمع الوحدة الأولى: تحميل وتنظيف وثائق عربية، تقطيع بنيوي، تضمين TF-IDF من الصفر، فهرس بحث بتصفية صلاحيات، واسترجاع مقاس بأسئلة معروفة الإجابة. منتجك كود يعمل وتقرير قياس صغير يثبت أن جانب الوثائق سليم قبل الانتقال لجودة الاستعلام.",
    summaryEn:
      "A hands-on project assembling unit one: loading and cleaning Arabic documents, structural chunking, TF-IDF embedding from scratch, a search index with permission filtering, and retrieval measured on known-answer questions. Your product is working code and a small measurement report proving the document side is sound before moving to query quality.",
    duration: "120 دقيقة",
    source: "https://arxiv.org/abs/2005.11401",
    prerequisitesAr: [
      "دروس الوحدة الأولى الستة: من هيكل RAG إلى مخازن المتجهات.",
      "تشغيل كود Python متعدد الدوال وقراءة مخرجاته.",
    ],
    prerequisitesEn: [
      "Unit one's six lessons: from RAG skeleton to vector stores.",
      "Running multi-function Python code and reading its output.",
    ],
    objectivesAr: [
      "تجميع خط فهرسة كامل: تحميل وتنظيف وتقطيع وتضمين وفهرسة وبحث.",
      "فرض تصفية صلاحيات داخل البحث وإثبات عدم تسرب مقطع محظور.",
      "قياس الاسترجاع بأسئلة معروفة: كم مرة ظهر المقطع الصحيح أولًا؟",
      "توثيق قرارات المشروع وحدوده بصدق: ما يعمل وما لا يعمل بعد.",
      "تسليم منتج قابل للتشغيل والتوسيع في الوحدة الثانية.",
    ],
    objectivesEn: [
      "Assemble a full indexing pipeline: load, clean, chunk, embed, index, search.",
      "Enforce permission filtering inside search and prove no forbidden chunk leaks.",
      "Measure retrieval on known questions: how often did the correct chunk rank first?",
      "Document project decisions and limits honestly: what works and what does not yet.",
      "Deliver a runnable product extensible in unit two.",
    ],
    explanationAr: [
      "هذا المشروع بوابة الوحدة الأولى: لا تنتقل لجودة الاستعلام في الوحدة الثانية قبل إثبات أن جانب الوثائق عندك يعمل من الطرف إلى الطرف. ستبني فهرسًا صغيرًا كاملًا بمكتبة Python القياسية فقط: وثائق عربية خام فيها ضجيج ترويسات، تنظيف بقواعد صريحة، تقطيع بنيوي على الأقسام مع مسار عناوين وبيانات وصفية وصلاحيات، تضمين TF-IDF من الصفر، بحث جيب تمام مصفى بالصلاحية، ثم قياس بأسئلة معروفة الإجابة. كل جزء بنيته في درس سابق؛ المشروع يجمعها في نظام واحد متماسك.",
      "القياس هنا ليس زخرفة أكاديمية بل عادة هندسية تولد الآن: خمسة أسئلة تعرف مقطعها الصحيح سلفًا، تشغل الاسترجاع، وتعد كم مرة جاء الصحيح أولًا. إن جاءت النتيجة 4 من 5 فأنت تعرف أن سؤالًا واحدًا يفشل وتستطيع مطاردة سببه: تقطيع؟ كلمات؟ ترادف؟ هذا الرقم الصغير هو بذرة Recall@k الذي سنبنيه رسميًا في وحدة التقييم، وهو الفرق بين «يبدو يعمل» و«يعمل بنسبة مقاسة».",
      "الصلاحيات جزء من المشروع لا إضافة لاحقة: مقطع داخلي للموظفين فقط يجب ألا يظهر في نتائج سؤال طالب حتى لو كان الأقرب دلاليًا. ستثبت ذلك باختبار صريح: سؤال يستهدف المقطع المحظور، وبحث بصلاحية طالب، ومخرجات لا تحتويه. هذه العادة المبكرة، اختبار التسرب قبل الإطلاق، هي ما يفرق نظامًا تجريبيًا عن نظام يصلح لمؤسسة حقيقية.",
      "حدود المشروع معلنة بصدق: TF-IDF لا يفهم الترادف، والفهرس في الذاكرة لا يحفظ، ولا توليد بنموذج لغوي بعد بل عرض المقطع المسترجع ومصدره. هذه الحدود مقصودة تعليميًا: كل حد سيُرفع في درس لاحق، التضمين العصبي والبحث الهجين في الوحدة الثانية، والتوليد الموثق بالاستشهادات، والإنتاج والحفظ في الوحدة الثالثة. وثّق الحدود في تقريرك؛ المهندس الذي يعرف حدود نظامه يثق به فريقه.",
    ],
    explanationEn: [
      "This project is unit one's gate: do not move to query quality in unit two before proving your document side works end to end. You will build a complete miniature index with Python's standard library only: raw Arabic documents with header noise, explicit-rule cleaning, structural chunking on sections with heading paths, metadata and permissions, TF-IDF embedding from scratch, permission-filtered cosine search, then measurement on known-answer questions. Every part was built in a previous lesson; the project assembles them into one coherent system.",
      "Measurement here is not academic decoration but an engineering habit born now: five questions whose correct chunk you know in advance; run retrieval; count how often the correct one ranked first. If the result is 4 of 5, you know one question fails and can hunt its cause: chunking? words? synonyms? This small number is the seed of Recall@k built formally in the evaluation unit, and the difference between 'seems to work' and 'works at a measured rate'.",
      "Permissions are part of the project, not a later add-on: a staff-only internal chunk must not appear in a student's results even if semantically nearest. You will prove it with an explicit test: a question targeting the forbidden chunk, a student-permission search, output not containing it. This early habit — leak-testing before launch — separates a demo system from one fit for a real organization.",
      "Project limits are declared honestly: TF-IDF does not understand synonyms, the in-memory index does not persist, and there is no LLM generation yet, only showing the retrieved chunk and its source. These limits are pedagogically deliberate: each will be lifted later — neural embeddings and hybrid search in unit two, cited generation, production persistence in unit three. Document limits in your report; an engineer who knows their system's limits earns team trust.",
    ],
    sections: [
      {
        title: {
          ar: "بناء خط الفهرسة كاملًا في كود واحد",
          en: "Building the full indexing pipeline in one codebase",
        },
        paragraphs: {
          ar: [
            "الكود التالي هو قلب المشروع: وثائق خام بأقسام وصلاحيات، تنظيف ترويسة، تقطيع بنيوي لكل قسم، قاموس TF-IDF وأوزان ندرة، دالة بحث مصفاة بالصلاحية ترتب بجيب التمام. اقرأه كخريطة وحدة كاملة: كل دالة درس سابق. شغّله كما هو أولًا وافهم مخرجاته، ثم استبدل الوثائق بوثائق مجالك مع الحفاظ على الهيكل والاختبارات.",
            "لاحظ أن البيانات الوصفية تسافر مع المقطع من التحميل إلى نتيجة البحث: المصدر والقسم والصلاحية حاضرة عند الاستشهاد والتصفية. ولاحظ أن التصفية تحدث قبل الترتيب لا بعده: المرشحون المصرح بهم فقط يدخلون المنافسة، فلا تسرب ولا نتائج ناقصة. هذان القراران الصغيران في كود تعليمي هما نفس قراري الإنتاج الكبيرين.",
          ],
          en: [
            "The code below is the project core: raw documents with sections and permissions, header cleaning, structural chunking per section, TF-IDF vocabulary and rarity weights, and a permission-filtered search function ranking by cosine. Read it as a whole-unit map: each function is a previous lesson. Run it as-is first and understand its output, then replace documents with your domain's while keeping structure and tests.",
            "Note metadata travels with the chunk from loading to search result: source, section, permission present at citation and filtering. Note filtering happens before ranking, not after: only authorized candidates enter the competition, so no leakage and no depleted results. These two small decisions in teaching code are the same two big production decisions.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# مشروع الوحدة: فهرس صغير كامل بتصفية صلاحيات\nimport math\nfrom collections import Counter\n\nRAW_DOCS = [\n    {"source": "دليل الطالب.pdf", "permission": "students", "sections": [\n        ("الرسوم", "رسوم التسجيل 500 جنيه تشمل الكتب والشهادة"),\n        ("الاسترداد", "يمكن استرداد الرسوم خلال أسبوعين من التسجيل"),\n        ("المواعيد", "تبدأ الدراسة أول أكتوبر وتنتهي منتصف يونيو"),\n    ]},\n    {"source": "دليل داخلي.pdf", "permission": "staff", "sections": [\n        ("خصومات الموظفين", "خصم الموظفين على رسوم التسجيل 50 بالمئة"),\n    ]},\n]\n\n# التقطيع البنيوي مع بيانات وصفية لكل مقطع\nchunks = []\nfor doc in RAW_DOCS:\n    for title, body in doc["sections"]:\n        chunks.append({"text": body, "path": title,\n                       "source": doc["source"], "permission": doc["permission"]})\n\n# تضمين TF-IDF من الصفر\ndocs_words = [c["text"].split() for c in chunks]\nvocab = sorted({w for d in docs_words for w in d})\nidf = {w: math.log(len(docs_words) / sum(w in d for d in docs_words)) for w in vocab}\ndef vectorize(text):\n    counts = Counter(text.split())\n    return [counts.get(w, 0) * idf[w] for w in vocab]\ndef cosine(a, b):\n    dot = sum(x*y for x, y in zip(a, b))\n    la = math.sqrt(sum(x*x for x in a)); lb = math.sqrt(sum(y*y for y in b))\n    return dot / (la * lb) if la and lb else 0.0\nfor c in chunks:\n    c["vector"] = vectorize(c["text"])\n\ndef search(question, permission, k=2):\n    q = vectorize(question)\n    allowed = [c for c in chunks if c["permission"] == permission]\n    ranked = sorted(allowed, key=lambda c: cosine(q, c["vector"]), reverse=True)\n    return [(round(cosine(q, c["vector"]), 3), c) for c in ranked[:k]]\n\nfor score, c in search("كم رسوم التسجيل", "students"):\n    print(score, "|", c["path"], "|", c["text"], "|", c["source"])',
          explanation: {
            ar: "سؤال الرسوم بصلاحية طالب أعاد مقطع الرسوم أولًا ثم الاسترداد، ولم يظهر مقطع خصومات الموظفين رغم قربه الدلالي لأنه صُفّي قبل الترتيب. هذا هو النظام الصغير كاملًا: وثائق وتقطيع وتضمين وبحث مصفى ومصدر معروض.",
            en: "The fees question with student permission returned the fees chunk first, then refunds, and the staff-discount chunk never appeared despite semantic closeness because it was filtered before ranking. That is the complete miniature system: documents, chunking, embedding, filtered search, shown source.",
          },
          expectedOutput:
            "0.235 | الرسوم | رسوم التسجيل 500 جنيه تشمل الكتب والشهادة | دليل الطالب.pdf\n0.032 | الاسترداد | يمكن استرداد الرسوم خلال أسبوعين من التسجيل | دليل الطالب.pdf",
        },
      },
      {
        title: {
          ar: "قياس الاسترجاع واختبار التسرب",
          en: "Measuring retrieval and leak-testing",
        },
        paragraphs: {
          ar: [
            "الآن نقيس: أسئلة معروفة المقطع الصحيح، وعدّ مرات تصدره. ونختبر التسرب: سؤال عن خصم الموظفين بصلاحية طالب يجب ألا يعيد المقطع الداخلي أبدًا. هذان الاختباران، دقة وتسرب، هما الحد الأدنى لأي تسليم جاد. وثّق النتيجتين برقميهما في تقرير المشروع، وإن فشل سؤال فحلل سببه بصدق: غالبًا ترادف لا يفهمه TF-IDF أو تقطيع فصل معلومة.",
            "توسيع طبيعي قبل الوحدة الثانية: أضف وثائق مجالك الحقيقية، وعشرة أسئلة من مستخدمين فعليين أو متوقعين، وجدول قياس قبل أي تحسين. هذا الجدول هو خط الأساس الذي ستقارن به البحث الهجين وإعادة الترتيب لاحقًا؛ دون خط أساس كل «تحسين» ادعاء. المشروع الناجح ليس الأذكى كودًا بل الأوضح قياسًا وحدودًا.",
          ],
          en: [
            "Now measure: questions with known correct chunks, count top-rank hits. And leak-test: a staff-discount question with student permission must never return the internal chunk. These two tests — accuracy and leakage — are the minimum for any serious delivery. Document both results with numbers in the project report; if a question fails, analyze honestly: usually a synonym TF-IDF cannot grasp or chunking that split information.",
            "A natural extension before unit two: add your real domain documents, ten questions from actual or expected users, and a measurement table before any improvement. That table is the baseline against which hybrid search and reranking will later compare; without a baseline every 'improvement' is a claim. A successful project is not the cleverest code but the clearest measurement and limits.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# قياس الاسترجاع بأسئلة معروفة واختبار تسرب صلاحيات\n# يعتمد على chunks وsearch من القسم السابق في مشروعك الكامل؛\n# هنا نسخة مكتفية ذاتيا للقياس والاختبار\nimport math\nfrom collections import Counter\nCHUNKS = [\n    {"path": "الرسوم", "text": "رسوم التسجيل 500 جنيه تشمل الكتب", "permission": "students"},\n    {"path": "الاسترداد", "text": "استرداد الرسوم خلال أسبوعين من التسجيل", "permission": "students"},\n    {"path": "المواعيد", "text": "تبدأ الدراسة أول أكتوبر وتنتهي يونيو", "permission": "students"},\n    {"path": "خصومات الموظفين", "text": "خصم الموظفين على الرسوم 50 بالمئة", "permission": "staff"},\n]\nwords = [c["text"].split() for c in CHUNKS]\nvocab = sorted({w for d in words for w in d})\nidf = {w: math.log(len(words) / sum(w in d for d in words)) for w in vocab}\ndef vec(t):\n    c = Counter(t.split())\n    return [c.get(w, 0) * idf[w] for w in vocab]\ndef cos(a, b):\n    d = sum(x*y for x, y in zip(a, b))\n    la = math.sqrt(sum(x*x for x in a)); lb = math.sqrt(sum(y*y for y in b))\n    return d / (la * lb) if la and lb else 0.0\ndef top(question, permission):\n    q = vec(question)\n    allowed = [c for c in CHUNKS if c["permission"] == permission]\n    return max(allowed, key=lambda c: cos(q, vec(c["text"]))) ["path"]\n\nTESTS = [("كم رسوم التسجيل", "الرسوم"),\n         ("متى يمكن استرداد الرسوم", "الاسترداد"),\n         ("متى تبدأ الدراسة", "المواعيد")]\nhits = sum(top(q, "students") == expected for q, expected in TESTS)\nprint(f"دقة التصدر: {hits}/{len(TESTS)}")\nleak = top("ما خصم الموظفين على الرسوم", "students")\nprint("نتيجة سؤال الخصم بصلاحية طالب:", leak)\nprint("تسرب؟", leak == "خصومات الموظفين")',
          explanation: {
            ar: "ثلاثة أسئلة معروفة تصدر مقطعها الصحيح كلها، وسؤال الخصم بصلاحية طالب أعاد مقطعًا طلابيًا لا الداخلي: لا تسرب. رقم دقة واختبار تسرب ناجح هما شهادة ميلاد نظامك الصغير.",
            en: "Three known questions all topped by their correct chunk, and the discount question with student permission returned a student chunk, not the internal one: no leak. An accuracy number and a passed leak test are your miniature system's birth certificate.",
          },
          expectedOutput:
            "دقة التصدر: 3/3\nنتيجة سؤال الخصم بصلاحية طالب: الاسترداد\nتسرب؟ False",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سلّم تقريرًا لا كودًا فقط",
            en: "Tip: deliver a report, not only code",
          },
          body: {
            ar: "تقرير من صفحة: الوثائق، قرارات التقطيع والتضمين، رقم القياس، اختبار التسرب، الحدود المعلنة، والخطوة التالية. هذا ما يقرأه مدير أو عميل ليقرر الثقة بالمشروع.",
            en: "A one-page report: documents, chunking and embedding decisions, measurement number, leak test, declared limits, next step. That is what a manager or client reads to decide trusting the project.",
          },
        },
      },
      {
        title: {
          ar: "سلّم تقييم مشروع الوحدة ومعايير القبول",
          en: "Unit project rubric and acceptance criteria",
        },
        paragraphs: {
          ar: [
            "قيّم مشروعك بصدق على مئة نقطة صغيرة: خط فهرسة يعمل من الطرف للطرف 30، بيانات وصفية وصلاحيات مصفاة ومختبرة التسرب 25، قياس استرجاع بأسئلة معروفة موثق الرقم 25، توثيق قرارات وحدود 20. أقل من 70 يعني راجع دروس الوحدة قبل التقدم؛ بين 70 و89 نظام سليم يحتاج توسع وثائق وأسئلة؛ 90 فأكثر جاهز للوحدة الثانية بثقة.",
            "أخطاء شائعة في تسليمات هذا المشروع: وثائق لعبة من سطرين لا تشبه الواقع، قياس بأسئلة كتبها صاحب الكود من كلمات المقاطع نفسها فتضخم الدقة، صلاحيات معلنة بلا اختبار تسرب، وحدود مخفية خوفًا من الظهور بمظهر الضعف. عالجها كلها بصدق منهجي: وثائق حقيقية، أسئلة بصياغة مستخدم، اختبار تسرب صريح، وحدود مكتوبة.",
          ],
          en: [
            "Score your project honestly on a miniature hundred points: end-to-end indexing pipeline working 30, metadata and permissions filtered and leak-tested 25, retrieval measurement on known questions with documented number 25, decisions and limits documented 20. Below 70 means revisit unit lessons before advancing; 70–89 a sound system needing more documents and questions; 90+ ready for unit two with confidence.",
            "Common delivery faults in this project: toy two-line documents unlike reality, measurement questions written by the coder from chunk words themselves inflating accuracy, declared permissions with no leak test, and hidden limits fearing appearance of weakness. Treat all with methodological honesty: real documents, user-phrased questions, explicit leak test, written limits.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# سلّم تقييم مشروع الوحدة الأولى من 100 نقطة\nRUBRIC = {\n    "خط فهرسة يعمل من الطرف للطرف": 30,\n    "بيانات وصفية وصلاحيات مختبرة التسرب": 25,\n    "قياس استرجاع موثق الرقم": 25,\n    "توثيق قرارات وحدود": 20,\n}\nfor item, points in RUBRIC.items():\n    print(f"{points:3d}  {item}")\nprint("المجموع:", sum(RUBRIC.values()))',
          explanation: {
            ar: "السلّم يوزع الوزن على العمل والقياس والأمان والتوثيق معًا؛ كود يعمل بلا قياس ولا اختبار تسرب يحصل على ثلث الدرجة فقط، وهذا مقصود تمامًا.",
            en: "The rubric weights working code, measurement, security, and documentation together; code that runs without measurement or leak test earns only a third — entirely deliberate.",
          },
          expectedOutput:
            " 30  خط فهرسة يعمل من الطرف للطرف\n 25  بيانات وصفية وصلاحيات مختبرة التسرب\n 25  قياس استرجاع موثق الرقم\n 20  توثيق قرارات وحدود\nالمجموع: 100",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: هل مشروعك جاهز للوحدة الثانية؟",
          en: "Decision: is your project ready for unit two?",
        },
        headers: {
          ar: ["العلامة", "جاهز", "يحتاج مراجعة"],
          en: ["Signal", "Ready", "Needs review"],
        },
        rows: [
          {
            cellsAr: [
              "القياس",
              "رقم دقة موثق بأسئلة مستخدم الصياغة",
              "انطباع «يبدو يعمل» بلا أرقام",
            ],
            cellsEn: [
              "Measurement",
              "Documented accuracy on user-phrased questions",
              "'Seems to work' impression without numbers",
            ],
          },
          {
            cellsAr: [
              "الصلاحيات",
              "اختبار تسرب صريح ناجح",
              "صلاحيات معلنة غير مختبرة",
            ],
            cellsEn: [
              "Permissions",
              "Explicit passed leak test",
              "Declared untested permissions",
            ],
          },
          {
            cellsAr: [
              "الوثائق",
              "حقيقية بضجيجها وبنيتها",
              "أمثلة لعبة نظيفة من سطرين",
            ],
            cellsEn: [
              "Documents",
              "Real with their noise and structure",
              "Clean two-line toy examples",
            ],
          },
          {
            cellsAr: ["الحدود", "مكتوبة بصدق مع خطوة تالية", "مخفية أو منكرة"],
            cellsEn: [
              "Limits",
              "Written honestly with next step",
              "Hidden or denied",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قياس بأسئلة من كلمات المقاطع نفسها",
          en: "Mistake: measuring with questions copied from chunk words",
        },
        body: {
          ar: "دقة مضخمة لا تشبه أسئلة المستخدمين المترادفة والمختصرة. اكتب الأسئلة بصياغة بشرية قبل النظر للمقاطع.",
          en: "Inflated accuracy unlike users' synonymous, terse questions. Write questions in human phrasing before looking at chunks.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعلان صلاحيات دون اختبار تسرب",
          en: "Mistake: declaring permissions without a leak test",
        },
        body: {
          ar: "الصلاحية غير المختبرة افتراض. سؤال مستهدف للمحظور بصلاحية أدنى هو الاختبار الوحيد المقنع.",
          en: "Untested permission is an assumption. A targeted question at the forbidden chunk with lower permission is the only convincing test.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إخفاء حدود TF-IDF",
          en: "Mistake: hiding TF-IDF's limits",
        },
        body: {
          ar: "الترادف سيفشل في العرض الحي إن لم تعلنه وتخطط لرفعه بالبحث الهجين. الصدق المنهجي قوة لا ضعف.",
          en: "Synonyms will fail in live demo if undeclared with no plan to lift via hybrid search. Methodological honesty is strength, not weakness.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين المشروع: نفّذ بوثائق مجالك",
          en: "Project exercise: implement with your domain's documents",
        },
        prompt: {
          ar: "نفّذ خط الفهرسة الكامل على وثائق حقيقية من مجالك (10 مقاطع على الأقل) مع صلاحيتين مختلفتين، وسلّم كودًا يعمل وتقرير صفحة واحدة.",
          en: "Implement the full indexing pipeline on real documents from your domain (at least 10 chunks) with two different permissions, delivering working code and a one-page report.",
        },
        requirements: {
          ar: [
            "10 مقاطع حقيقية على الأقل ببيانات وصفية كاملة.",
            "قياس 5 أسئلة واختبار تسرب موثقان بالأرقام.",
          ],
          en: [
            "At least 10 real chunks with full metadata.",
            "Five-question measurement and leak test documented with numbers.",
          ],
        },
        hint: {
          ar: "ابدأ بنسخ هيكل الدرس ثم استبدل البيانات؛ لا تعيد اختراع الهيكل.",
          en: "Start by copying the lesson structure, then replace data; do not reinvent the structure.",
        },
        solution: {
          language: "python",
          code: '# حل هيكلي: قالب مشروع جاهز لاستبدال البيانات\nPROJECT = {\n    "documents": "وثائق مجالك الحقيقية بأقسامها وصلاحياتها",\n    "pipeline": ["تنظيف", "تقطيع بنيوي", "TF-IDF", "بحث مصفى بالصلاحية"],\n    "measurement": "5 أسئلة معروفة: دقة تصدر موثقة",\n    "leak_test": "سؤال محظور بصلاحية أدنى: لا ظهور للمقطع الداخلي",\n    "limits": "ترادف TF-IDF، ذاكرة بلا حفظ، لا توليد بعد",\n}\nfor k, v in PROJECT.items():\n    print(k, "=", v)',
          explanation: {
            ar: "القالب يضمن عدم نسيان أي عنصر تسليم؛ املأه ببياناتك وأرقامك الحقيقية لا بأمثلة الدرس.",
            en: "The template ensures no delivery element is forgotten; fill it with your real data and numbers, not lesson examples.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حلل فشل سؤال واحد بعمق",
          en: "Exercise: deeply analyze one question failure",
        },
        prompt: {
          ar: "اختر سؤالًا فشل استرجاعه في مشروعك وحلل سببه الجذري: تقطيع أم كلمات أم ترادف أم صلاحية؟ واقترح إصلاحًا واحدًا وقِس أثره.",
          en: "Pick a question whose retrieval failed in your project and analyze its root cause: chunking, words, synonyms, or permission? Propose one fix and measure its effect.",
        },
        requirements: {
          ar: [
            "تحليل سبب جذري بدليل من المخرجات.",
            "إصلاح واحد وقياس قبل/بعد برقمين.",
          ],
          en: [
            "Root-cause analysis evidenced from outputs.",
            "One fix with before/after measurement in two numbers.",
          ],
        },
        hint: {
          ar: "اطبع درجات كل المقاطع للسؤال الفاشل؛ الترتيب يكشف السبب غالبًا.",
          en: "Print all chunks' scores for the failed question; ranking usually reveals the cause.",
        },
        solution: {
          language: "python",
          code: '# حل نموذجي: تحليل فشل ترادف وإصلاحه بقاموس مرادفات صغير\nSYNONYMS = {"تكلفة": "رسوم", "الالتحاق": "التسجيل"}\ndef normalize_question(q):\n    return " ".join(SYNONYMS.get(w, w) for w in q.split())\nprint(normalize_question("ما تكلفة الالتحاق"))\nprint("إصلاح مؤقت: قاموس مرادفات؛ الإصلاح الجذري بحث دلالي وهجين")',
          explanation: {
            ar: "قاموس المرادفات يصلح حالة ويكشف حدوده مع كل صياغة جديدة؛ لهذا الوحدة الثانية بحث هجين ودلالي لا قواميس لا نهائية.",
            en: "A synonym dictionary fixes one case and reveals its limits with each new phrasing; hence unit two's hybrid and semantic search, not endless dictionaries.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع الوحدة بوابة: جانب وثائق يعمل من الطرف للطرف قبل جودة الاستعلام.",
      "القياس بأسئلة معروفة واختبار التسرب عادتان تولدان الآن ولا تنتظران الإنتاج.",
      "التصفية بالصلاحية قبل الترتيب، والبيانات الوصفية تسافر مع المقطع دائمًا.",
      "حدود معلنة بصدق: ترادف TF-IDF وذاكرة بلا حفظ ولا توليد بعد.",
      "خط أساسك المقاس هو مرجع كل تحسين في الوحدة الثانية.",
    ],
    takeawaysEn: [
      "The unit project is a gate: document side working end to end before query quality.",
      "Known-question measurement and leak-testing are habits born now, not awaiting production.",
      "Permission filtering before ranking; metadata always travels with the chunk.",
      "Honestly declared limits: TF-IDF synonyms, memory without persistence, no generation yet.",
      "Your measured baseline is the reference for every unit-two improvement.",
    ],
    glossary: [
      {
        term: "خط الفهرسة (Indexing Pipeline)",
        definition: {
          ar: "مراحل تحويل الوثائق إلى مقاطع مفهرسة قابلة للبحث.",
          en: "Stages turning documents into indexed searchable chunks.",
        },
      },
      {
        term: "خط الأساس (Baseline)",
        definition: {
          ar: "قياس أولي تقارن به كل تحسين لاحق بعدل.",
          en: "Initial measurement against which later improvements fairly compare.",
        },
      },
      {
        term: "اختبار التسرب (Leak Test)",
        definition: {
          ar: "سؤال مستهدف يثبت عدم ظهور مقطع محظور لغير المصرح.",
          en: "Targeted question proving a forbidden chunk never appears to the unauthorized.",
        },
      },
      {
        term: "دقة التصدر (Top-1 Accuracy)",
        definition: {
          ar: "نسبة الأسئلة التي جاء مقطعها الصحيح أولًا.",
          en: "Share of questions whose correct chunk ranked first.",
        },
      },
      {
        term: "سلّم التقييم (Rubric)",
        definition: {
          ar: "معايير درجات معلنة لتقييم مشروع بموضوعية.",
          en: "Declared scoring criteria for objectively evaluating a project.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# عرض المشروع: فهرس صغير يجيب بمصدره\nCHUNKS = [("الرسوم", "رسوم التسجيل 500 جنيه"),\n          ("المواعيد", "تبدأ الدراسة أول أكتوبر")]\nquestion = "كم رسوم التسجيل"\nwords = set(question.split())\nbest = max(CHUNKS, key=lambda c: len(words & set(c[1].split())))\nprint(best[1], "[القسم:", best[0], "]")',
    quiz: [
      {
        questionAr: "بوابة الانتقال للوحدة الثانية في هذا المشروع:",
        questionEn: "This project's gate to unit two:",
        optionsAr: [
          "كود طويل",
          "جانب وثائق يعمل مقاسًا ومختبر التسرب",
          "واجهة جميلة، بشكل كامل ونهائي مهما كان حجم المشروع أو نوعه",
          "نموذج أكبر",
        ],
        optionsEn: [
          "Long code",
          "Document side working, measured, leak-tested",
          "Pretty interface, completely and finally whatever the project size or type",
          "Bigger model",
        ],
        answer: 1,
        explanationAr:
          "قياس واختبار تسرب وحدود معلنة هي شهادة جاهزية جانب الوثائق.",
        explanationEn:
          "Measurement, leak test, and declared limits certify document-side readiness.",
      },
      {
        questionAr: "قياس بأسئلة منسوخة من كلمات المقاطع يعطي:",
        questionEn: "Measuring with questions copied from chunk words gives:",
        optionsAr: [
          "دقة واقعية",
          "تسرب صلاحيات، تلقائيًا دون حاجة لقياس أو مراجعة أو متابعة",
          "دقة مضخمة لا تشبه أسئلة المستخدمين",
          "تقطيعًا أفضل",
        ],
        optionsEn: [
          "Realistic accuracy",
          "Permission leakage, automatically with no need for measurement or review",
          "Inflated accuracy unlike user questions",
          "Better chunking",
        ],
        answer: 2,
        explanationAr:
          "أسئلة المستخدم مترادفة ومختصرة؛ صياغتها البشرية هي اختبار عادل.",
        explanationEn:
          "User questions are synonymous and terse; human phrasing is the fair test.",
      },
      {
        questionAr: "اختبار التسرب الصحيح:",
        questionEn: "The correct leak test:",
        optionsAr: [
          "سؤال عام بصلاحية مدير",
          "حذف المقطع الداخلي",
          "تغيير كلمة المرور",
          "سؤال يستهدف المحظور بصلاحية أدنى والتأكد من غيابه",
        ],
        optionsEn: [
          "General question with admin permission",
          "Deleting the internal chunk",
          "Changing the password",
          "Question targeting the forbidden chunk with lower permission, confirming absence",
        ],
        answer: 3,
        explanationAr:
          "إثبات الغياب تحت استهداف مباشر هو الدليل الوحيد المقنع.",
        explanationEn:
          "Proving absence under direct targeting is the only convincing evidence.",
      },
      {
        questionAr: "حد TF-IDF المعلن في المشروع يعالج لاحقًا بـ:",
        questionEn:
          "The project's declared TF-IDF limit is later addressed by:",
        optionsAr: [
          "بحث دلالي وهجين في الوحدة الثانية",
          "حذف الوثائق",
          "مقاطع أطول فقط، وحده دون أي عامل آخر مؤثر في النتيجة إطلاقًا",
          "إخفاء الفشل",
        ],
        optionsEn: [
          "Semantic and hybrid search in unit two",
          "Deleting documents",
          "Only longer chunks, alone with no other factor affecting the outcome at all",
          "Hiding failure",
        ],
        answer: 0,
        explanationAr:
          "الترادف يحتاج معنى؛ الوحدة الثانية تبنيه فوق خط الأساس المقاس.",
        explanationEn:
          "Synonyms need meaning; unit two builds it atop the measured baseline.",
      },
    ],
  },
];
