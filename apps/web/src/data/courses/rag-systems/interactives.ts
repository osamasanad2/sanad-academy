import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for rag-systems lessons (indexing, query, evaluation, Arabic, security, capstone). */
export const ragSystemsLessonInteractives: Record<string, LessonInteractive> = {
  "rag-systems/what-is-rag-from-zero": {
    title: {
      ar: "محاكاة: سؤال يتحول لإجابة موثقة (Query to Grounded Answer)",
      en: "Simulation: a question becomes a grounded answer",
    },
    intro: {
      ar: "شغّل الرحلة وتابع سؤال رسوم من صياغته الخام إلى استرجاع مقاطع وسياق مرقم وتوليد مخلص وإجابة منسوبة لمصدرها.",
      en: "Play the journey and follow a fees question from raw phrasing to chunk retrieval, numbered context, faithful generation, and a sourced answer.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "سؤال المستخدم (User Question)",
          en: "User question",
        },
        role: {
          ar: "كم رسوم التسجيل؟",
          en: "How much is registration?",
        },
        detail: {
          ar: "سؤال قصير بلغة المستخدم، قد يكون لهجيًا أو ناقصًا. النظام لا يجيب من ذاكرة نموذج، بل يبحث أولًا في وثائقك.",
          en: "A short question in the user's language, possibly dialectal or deficient. The system does not answer from model memory; it searches your documents first.",
        },
        examples: ["كم رسوم التسجيل؟"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "الاسترجاع (Retrieval)",
          en: "Retrieval",
        },
        role: {
          ar: "بحث في المقاطع المفهرسة",
          en: "Search indexed chunks",
        },
        detail: {
          ar: "يُحوَّل السؤال لتمثيل قابل للمقارنة ويُبحث عن أقرب المقاطع معنى وكلمات، مع تصفية صلاحيات السائل قبل أي ترتيب.",
          en: "The question becomes a comparable representation; nearest chunks by meaning and words are searched, filtering asker permissions before any ranking.",
        },
        examples: ["top-k chunks", "permission filter"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "السياق المرقم (Numbered Context)",
          en: "Numbered context",
        },
        role: {
          ar: "مقاطع بمصادرها",
          en: "Chunks with sources",
        },
        detail: {
          ar: "تصل المقاطع الأقرب مرقمة بمصادرها كسياق وحيد مسموح للإجابة، لا مكتبة كاملة ولا ذاكرة نموذج عامة.",
          en: "Nearest chunks arrive numbered with sources as the only allowed answer context — not a whole library, not general model memory.",
        },
        examples: ["[1] دليل الطالب ص12"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "التوليد المخلص (Faithful Generation)",
          en: "Faithful generation",
        },
        role: {
          ar: "صياغة من السياق فقط",
          en: "Phrasing from context only",
        },
        detail: {
          ar: "يصيغ النموذج إجابة من المقاطع فقط وينسب كل معلومة برقم مقطعها، أو يرفض صراحة إن غاب الدليل.",
          en: "The model phrases an answer from chunks only, attributing every fact by chunk number, or explicitly refuses if evidence is absent.",
        },
        examples: ["500 جنيه [1]"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "إجابة موثقة (Grounded Answer)",
          en: "Grounded answer",
        },
        role: {
          ar: "قابلة للفحص بنقرة",
          en: "Verifiable in a click",
        },
        detail: {
          ar: "المستخدم يرى إجابة ومصدرها فيتحقق بنفسه؛ وأنت تعرف إن كان أي خطأ استرجاعًا أم صياغة لأن الخطوتين منفصلتان.",
          en: "The user sees an answer and its source and verifies personally; you know whether any error was retrieval or phrasing because the steps are separate.",
        },
        examples: ["source ✓", "citation [1]"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · سؤال المستخدم (User Question)",
          en: "1 · User question",
        },
        body: {
          ar: "سؤال قصير بلغة المستخدم، قد يكون لهجيًا أو ناقصًا. النظام لا يجيب من ذاكرة نموذج، بل يبحث أولًا في وثائقك.",
          en: "A short question in the user's language, possibly dialectal or deficient. The system does not answer from model memory; it searches your documents first.",
        },
        nodeIndex: 0,
        payload: "كم رسوم التسجيل؟",
      },
      {
        title: {
          ar: "2 · الاسترجاع (Retrieval)",
          en: "2 · Retrieval",
        },
        body: {
          ar: "يُحوَّل السؤال لتمثيل قابل للمقارنة ويُبحث عن أقرب المقاطع معنى وكلمات، مع تصفية صلاحيات السائل قبل أي ترتيب.",
          en: "The question becomes a comparable representation; nearest chunks by meaning and words are searched, filtering asker permissions before any ranking.",
        },
        nodeIndex: 1,
        payload: "top-k + filter",
      },
      {
        title: {
          ar: "3 · السياق المرقم (Numbered Context)",
          en: "3 · Numbered context",
        },
        body: {
          ar: "تصل المقاطع الأقرب مرقمة بمصادرها كسياق وحيد مسموح للإجابة، لا مكتبة كاملة ولا ذاكرة نموذج عامة.",
          en: "Nearest chunks arrive numbered with sources as the only allowed answer context — not a whole library, not general model memory.",
        },
        nodeIndex: 2,
        payload: "[1] ص12",
      },
      {
        title: {
          ar: "4 · التوليد المخلص (Faithful Generation)",
          en: "4 · Faithful generation",
        },
        body: {
          ar: "يصيغ النموذج إجابة من المقاطع فقط وينسب كل معلومة برقم مقطعها، أو يرفض صراحة إن غاب الدليل.",
          en: "The model phrases an answer from chunks only, attributing every fact by chunk number, or explicitly refuses if evidence is absent.",
        },
        nodeIndex: 3,
        payload: "500 جنيه [1]",
      },
      {
        title: {
          ar: "5 · إجابة موثقة (Grounded Answer)",
          en: "5 · Grounded answer",
        },
        body: {
          ar: "المستخدم يرى إجابة ومصدرها فيتحقق بنفسه؛ وأنت تعرف إن كان أي خطأ استرجاعًا أم صياغة لأن الخطوتين منفصلتان.",
          en: "The user sees an answer and its source and verifies personally; you know whether any error was retrieval or phrasing because the steps are separate.",
        },
        nodeIndex: 4,
        payload: "verified ✓",
      },
    ],
  },
  "rag-systems/chunking-strategies": {
    title: {
      ar: "محاكاة: خط فهرسة وثائق عربية (Indexing Flow)",
      en: "Simulation: Arabic document indexing flow",
    },
    intro: {
      ar: "تابع وثيقة خام من تحميل وتنظيف وتقطيع وتضمين حتى فهرس هجين جاهز لأسئلة مصفاة بالصلاحيات.",
      en: "Follow a raw document from loading, cleaning, chunking, and embedding to a hybrid index ready for permission-filtered questions.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "وثائق خام (Raw Documents)",
          en: "Raw documents",
        },
        role: {
          ar: "PDF وويب وجداول",
          en: "PDF, web, tables",
        },
        detail: {
          ar: "ملفات بضجيج ترويسات وجداول وصور ممسوحة؛ جودة كل ما بعدها لا تتجاوز جودة استخراجها.",
          en: "Files with header noise, tables, scanned images; everything after never exceeds extraction quality.",
        },
        examples: ["PDF", "web", "tables"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "تحميل وتنظيف (Load & Clean)",
          en: "Load and clean",
        },
        role: {
          ar: "نص منظم وبيانات وصفية",
          en: "Structured text and metadata",
        },
        detail: {
          ar: "استخراج بنية عناوين وفقرات وجداول، حذف ضجيج مكرر، وإرفاق مصدر وتاريخ وصلاحية ولغة لكل وثيقة.",
          en: "Extract heading/paragraph/table structure, remove repeated noise, attach source, date, permission, language per document.",
        },
        examples: ["metadata", "clean text"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "التقطيع (Chunking)",
          en: "Chunking",
        },
        role: {
          ar: "مقاطع مفهومة منفردة",
          en: "Chunks understood alone",
        },
        detail: {
          ar: "تقسيم بنيوي على عناوين بحجم مستهدف وتداخل، ومسار عناوين يسبق كل مقطع حتى يفهم وحده عند استرجاعه.",
          en: "Structural splitting on headings at target size with overlap; heading path precedes each chunk so it makes sense alone when retrieved.",
        },
        examples: ["300-600 tokens", "overlap"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "التضمين (Embedding)",
          en: "Embedding",
        },
        role: {
          ar: "معنى إلى متجه أرقام",
          en: "Meaning to number vector",
        },
        detail: {
          ar: "كل مقطع يتحول لمتجه يلتقط معناه، بنموذج مختبر على عربية فصحى ولهجة جمهورك، ونفس النموذج للأسئلة لاحقًا.",
          en: "Each chunk becomes a meaning-capturing vector, by a model tested on standard Arabic and audience dialect — same model later for questions.",
        },
        examples: ["vector[768]"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "فهرس هجين (Hybrid Index)",
          en: "Hybrid index",
        },
        role: {
          ar: "كلماتي ومتجهي بصلاحيات",
          en: "Keyword and vector with permissions",
        },
        detail: {
          ar: "مقاطع ومتجهات وبيانات وصفية في مخزن يبحث هجينًا ويصفّي صلاحية داخل البحث، ويتحدث تزايديًا عند تغير وثيقة.",
          en: "Chunks, vectors, metadata in a store searching hybridly, filtering permission inside search, updating incrementally on document change.",
        },
        examples: ["BM25 + ANN", "freshness"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · وثائق خام (Raw Documents)",
          en: "1 · Raw documents",
        },
        body: {
          ar: "ملفات بضجيج ترويسات وجداول وصور ممسوحة؛ جودة كل ما بعدها لا تتجاوز جودة استخراجها.",
          en: "Files with header noise, tables, scanned images; everything after never exceeds extraction quality.",
        },
        nodeIndex: 0,
        payload: "raw PDF",
      },
      {
        title: {
          ar: "2 · تحميل وتنظيف (Load & Clean)",
          en: "2 · Load and clean",
        },
        body: {
          ar: "استخراج بنية عناوين وفقرات وجداول، حذف ضجيج مكرر، وإرفاق مصدر وتاريخ وصلاحية ولغة لكل وثيقة.",
          en: "Extract heading/paragraph/table structure, remove repeated noise, attach source, date, permission, language per document.",
        },
        nodeIndex: 1,
        payload: "clean+metadata",
      },
      {
        title: {
          ar: "3 · التقطيع (Chunking)",
          en: "3 · Chunking",
        },
        body: {
          ar: "تقسيم بنيوي على عناوين بحجم مستهدف وتداخل، ومسار عناوين يسبق كل مقطع حتى يفهم وحده عند استرجاعه.",
          en: "Structural splitting on headings at target size with overlap; heading path precedes each chunk so it makes sense alone when retrieved.",
        },
        nodeIndex: 2,
        payload: "chunks",
      },
      {
        title: {
          ar: "4 · التضمين (Embedding)",
          en: "4 · Embedding",
        },
        body: {
          ar: "كل مقطع يتحول لمتجه يلتقط معناه، بنموذج مختبر على عربية فصحى ولهجة جمهورك، ونفس النموذج للأسئلة لاحقًا.",
          en: "Each chunk becomes a meaning-capturing vector, by a model tested on standard Arabic and audience dialect — same model later for questions.",
        },
        nodeIndex: 3,
        payload: "vectors",
      },
      {
        title: {
          ar: "5 · فهرس هجين (Hybrid Index)",
          en: "5 · Hybrid index",
        },
        body: {
          ar: "مقاطع ومتجهات وبيانات وصفية في مخزن يبحث هجينًا ويصفّي صلاحية داخل البحث، ويتحدث تزايديًا عند تغير وثيقة.",
          en: "Chunks, vectors, metadata in a store searching hybridly, filtering permission inside search, updating incrementally on document change.",
        },
        nodeIndex: 4,
        payload: "hybrid index ✓",
      },
    ],
  },
  "rag-systems/reranking": {
    title: {
      ar: "محاكاة: استعلام واسترجاع وإعادة ترتيب وتوليد (Query to Generation)",
      en: "Simulation: query, retrieve, rerank, generate",
    },
    intro: {
      ar: "تابع سؤالًا من صياغته وبحث هجين ومرشحين واسعين وإعادة ترتيب دقيقة حتى توليد موثق باستشهاد متحقق.",
      en: "Follow a question from rewriting and hybrid search through wide candidates and precise reranking to verified grounded generation.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "استعلام مصاغ (Rewritten Query)",
          en: "Rewritten query",
        },
        role: {
          ar: "لهجة ومرادفات موضحة",
          en: "Dialect and synonyms clarified",
        },
        detail: {
          ar: "سؤال مستخدم خام يوسع بمرادفات مجال ويحل إحالاته، مع الاحتفاظ بالأصل شاهدًا في البحث دائمًا.",
          en: "A raw user question expands with domain synonyms and resolves references, always keeping the original as search witness.",
        },
        examples: ["مصاريف -> رسوم"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "بحث هجين (Hybrid Search)",
          en: "Hybrid search",
        },
        role: {
          ar: "BM25 ودلالي معًا",
          en: "BM25 and semantic together",
        },
        detail: {
          ar: "كلماتي يصيب أكوادًا دقيقة ودلالي يفهم ترادفًا؛ ترتيبان يدمجان بـRRF دون مقاييس متنافرة.",
          en: "Keyword hits exact codes, semantic understands synonyms; two rankings fuse by RRF without incomparable scales.",
        },
        examples: ["BM25", "vector", "RRF"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "مرشحون واسعون (Wide Candidates)",
          en: "Wide candidates",
        },
        role: {
          ar: "أفضل خمسين تقريبيًا",
          en: "Approximate top fifty",
        },
        detail: {
          ar: "استرجاع سريع واسع يجلب مرشحين بترتيب تقريبي؛ صحيح غائب هنا لا تنقذه أي مرحلة لاحقة.",
          en: "Fast wide retrieval fetches approximately ranked candidates; a correct chunk absent here is rescued by no later stage.",
        },
        examples: ["top-50"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "إعادة ترتيب (Reranking)",
          en: "Reranking",
        },
        role: {
          ar: "مرمّز متقاطع دقيق",
          en: "Precise cross-encoder",
        },
        detail: {
          ar: "نموذج يقرأ السؤال وكل مرشح معًا فيعيد فرزهم؛ مضلل سطحي يهبط وصحيح متأخر يصعد للأول.",
          en: "A model reads question and each candidate together and re-sorts; superficially misleading falls, late correct rises to first.",
        },
        examples: ["cross-encoder", "top-5"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "توليد موثق (Grounded Generation)",
          en: "Grounded generation",
        },
        role: {
          ar: "سياق دقيق واستشهاد",
          en: "Precise context and citation",
        },
        detail: {
          ar: "أفضل خمسة دقيقة تدخل موجّه إخلاص؛ إجابة منسوبة أو رفض صريح، وتحقق استشهاد قبل عرض.",
          en: "Precise top five enter a faithfulness prompt; attributed answer or explicit refusal, citation verified before display.",
        },
        examples: ["[1] source ✓"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · استعلام مصاغ (Rewritten Query)",
          en: "1 · Rewritten query",
        },
        body: {
          ar: "سؤال مستخدم خام يوسع بمرادفات مجال ويحل إحالاته، مع الاحتفاظ بالأصل شاهدًا في البحث دائمًا.",
          en: "A raw user question expands with domain synonyms and resolves references, always keeping the original as search witness.",
        },
        nodeIndex: 0,
        payload: "rewrite",
      },
      {
        title: {
          ar: "2 · بحث هجين (Hybrid Search)",
          en: "2 · Hybrid search",
        },
        body: {
          ar: "كلماتي يصيب أكوادًا دقيقة ودلالي يفهم ترادفًا؛ ترتيبان يدمجان بـRRF دون مقاييس متنافرة.",
          en: "Keyword hits exact codes, semantic understands synonyms; two rankings fuse by RRF without incomparable scales.",
        },
        nodeIndex: 1,
        payload: "hybrid RRF",
      },
      {
        title: {
          ar: "3 · مرشحون واسعون (Wide Candidates)",
          en: "3 · Wide candidates",
        },
        body: {
          ar: "استرجاع سريع واسع يجلب مرشحين بترتيب تقريبي؛ صحيح غائب هنا لا تنقذه أي مرحلة لاحقة.",
          en: "Fast wide retrieval fetches approximately ranked candidates; a correct chunk absent here is rescued by no later stage.",
        },
        nodeIndex: 2,
        payload: "top-50",
      },
      {
        title: {
          ar: "4 · إعادة ترتيب (Reranking)",
          en: "4 · Reranking",
        },
        body: {
          ar: "نموذج يقرأ السؤال وكل مرشح معًا فيعيد فرزهم؛ مضلل سطحي يهبط وصحيح متأخر يصعد للأول.",
          en: "A model reads question and each candidate together and re-sorts; superficially misleading falls, late correct rises to first.",
        },
        nodeIndex: 3,
        payload: "rerank top-5",
      },
      {
        title: {
          ar: "5 · توليد موثق (Grounded Generation)",
          en: "5 · Grounded generation",
        },
        body: {
          ar: "أفضل خمسة دقيقة تدخل موجّه إخلاص؛ إجابة منسوبة أو رفض صريح، وتحقق استشهاد قبل عرض.",
          en: "Precise top five enter a faithfulness prompt; attributed answer or explicit refusal, citation verified before display.",
        },
        nodeIndex: 4,
        payload: "cited ✓",
      },
    ],
  },
  "rag-systems/evaluation-faithfulness-recall-ragas": {
    title: {
      ar: "محاكاة: حلقة تقييم وتحسين (Evaluation Loop)",
      en: "Simulation: evaluation and improvement loop",
    },
    intro: {
      ar: "تابع مجموعة ذهبية من قياس استرجاع وتوليد وتشخيص نمط فشل حتى إصلاح مقاس واختبار انحدار دائم.",
      en: "Follow a golden set from retrieval and generation measurement and failure-pattern diagnosis to a measured fix and permanent regression test.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "مجموعة ذهبية (Golden Set)",
          en: "Golden set",
        },
        role: {
          ar: "أسئلة مصنفة مجمدة",
          en: "Frozen classified questions",
        },
        detail: {
          ar: "أسئلة واقعية الصياغة بأكواد وترادف ولهجة ومركبة ورفض متوقع، بمقاطع صحيحة وحقائق واجبة.",
          en: "Realistically phrased questions — codes, synonyms, dialect, compound, expected refusal — with correct chunks and required facts.",
        },
        examples: ["80 questions"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "قياس استرجاع (Retrieval Metrics)",
          en: "Retrieval metrics",
        },
        role: {
          ar: "Recall وPrecision وMRR",
          en: "Recall, Precision, MRR",
        },
        detail: {
          ar: "تغطية ونقاء وتصدر لكل صنف وإجمالًا؛ غائب صحيح عن سياق فشل لا ينقذه توليد مخلص.",
          en: "Coverage, purity, topping per class and overall; a correct chunk absent from context is failure faithful generation cannot rescue.",
        },
        examples: ["Recall@5", "MRR"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "قياس توليد (Generation Metrics)",
          en: "Generation metrics",
        },
        role: {
          ar: "إخلاص وصلة ورفض",
          en: "Faithfulness, relevance, refusal",
        },
        detail: {
          ar: "ادعاءات إجابة محكومة الدعم بالمقاطع، وصلة بقصد سائل، ورفض صحيح عند غياب دليل.",
          en: "Answer claims judged for chunk support, relevance to asker intent, correct refusal without evidence.",
        },
        examples: ["faithfulness 0.92"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "تشخيص نمط (Pattern Diagnosis)",
          en: "Pattern diagnosis",
        },
        role: {
          ar: "سبب جذري بسجل مراحل",
          en: "Root cause by stage log",
        },
        detail: {
          ar: "نمط فشل يعزل شقًا: غياب أو ترتيب أو صياغة أو قدم أو تسرب، ولكل نمط إصلاح أول مختلف.",
          en: "Failure pattern isolates a half: absence, ranking, phrasing, staleness, leakage — each with a different first fix.",
        },
        examples: ["root cause"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "إصلاح وانحدار (Fix & Regression)",
          en: "Fix and regression",
        },
        role: {
          ar: "تحسن مقاس بلا كسر غيره",
          en: "Measured gain, nothing else broken",
        },
        detail: {
          ar: "إصلاح طبقة واحدة وقياس قبل/بعد مصنف، وحالة فشل تضاف اختبار انحدار دائمًا في المجموعة الذهبية.",
          en: "One-layer fix with classified before/after measurement; the failure case joins the golden set as a permanent regression test.",
        },
        examples: ["before/after ✓"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مجموعة ذهبية (Golden Set)",
          en: "1 · Golden set",
        },
        body: {
          ar: "أسئلة واقعية الصياغة بأكواد وترادف ولهجة ومركبة ورفض متوقع، بمقاطع صحيحة وحقائق واجبة.",
          en: "Realistically phrased questions — codes, synonyms, dialect, compound, expected refusal — with correct chunks and required facts.",
        },
        nodeIndex: 0,
        payload: "golden set",
      },
      {
        title: {
          ar: "2 · قياس استرجاع (Retrieval Metrics)",
          en: "2 · Retrieval metrics",
        },
        body: {
          ar: "تغطية ونقاء وتصدر لكل صنف وإجمالًا؛ غائب صحيح عن سياق فشل لا ينقذه توليد مخلص.",
          en: "Coverage, purity, topping per class and overall; a correct chunk absent from context is failure faithful generation cannot rescue.",
        },
        nodeIndex: 1,
        payload: "Recall@5",
      },
      {
        title: {
          ar: "3 · قياس توليد (Generation Metrics)",
          en: "3 · Generation metrics",
        },
        body: {
          ar: "ادعاءات إجابة محكومة الدعم بالمقاطع، وصلة بقصد سائل، ورفض صحيح عند غياب دليل.",
          en: "Answer claims judged for chunk support, relevance to asker intent, correct refusal without evidence.",
        },
        nodeIndex: 2,
        payload: "faithfulness",
      },
      {
        title: {
          ar: "4 · تشخيص نمط (Pattern Diagnosis)",
          en: "4 · Pattern diagnosis",
        },
        body: {
          ar: "نمط فشل يعزل شقًا: غياب أو ترتيب أو صياغة أو قدم أو تسرب، ولكل نمط إصلاح أول مختلف.",
          en: "Failure pattern isolates a half: absence, ranking, phrasing, staleness, leakage — each with a different first fix.",
        },
        nodeIndex: 3,
        payload: "diagnosis",
      },
      {
        title: {
          ar: "5 · إصلاح وانحدار (Fix & Regression)",
          en: "5 · Fix and regression",
        },
        body: {
          ar: "إصلاح طبقة واحدة وقياس قبل/بعد مصنف، وحالة فشل تضاف اختبار انحدار دائمًا في المجموعة الذهبية.",
          en: "One-layer fix with classified before/after measurement; the failure case joins the golden set as a permanent regression test.",
        },
        nodeIndex: 4,
        payload: "regression ✓",
      },
    ],
  },
  "rag-systems/arabic-text-rag": {
    title: {
      ar: "محاكاة: عربية من تطبيع بحث لعرض سليم (Arabic Search to Display)",
      en: "Simulation: Arabic from search normalization to sound display",
    },
    intro: {
      ar: "تابع نصًا عربيًا من أصله المشكل ونسخة بحث مطبعة واستعلام متنوع الإملاء ودلالة لهجة حتى عرض RTL باستشهاد سليم.",
      en: "Follow Arabic text from vocalized original and normalized search copy through varied-spelling query and dialect semantics to RTL display with sound citation.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "نص أصلي (Original Text)",
          en: "Original text",
        },
        role: {
          ar: "همزات وتشكيل وتاء مربوطة",
          en: "Hamzas, diacritics, ta marbuta",
        },
        detail: {
          ar: "وثيقة كما كتبها مؤلفها بإملاء وتشكيل أصليين؛ هذا ما يعرض ويستشهد به للمستخدم دائمًا.",
          en: "A document as its author wrote it, original spelling and vocalization; this is always what is displayed and cited to the user.",
        },
        examples: ["المدرسةُ الأحد"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "نسخة بحث مطبعة (Normalized Search Copy)",
          en: "Normalized search copy",
        },
        role: {
          ar: "توحيد أشكال وحذف تشكيل",
          en: "Unified forms, diacritics removed",
        },
        detail: {
          ar: "همزات ألف وتاء مربوطة وألف مقصورة توحد وتشكيل وتطويل يحذفان في نسخة بحث داخلية فقط.",
          en: "Hamza alifs, ta marbuta, alif maqsura unified; diacritics and tatweel removed in an internal search copy only.",
        },
        examples: ["المدرسه الاحد"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "استعلام مطبع بنفس الدالة (Same-Function Query)",
          en: "Same-function query",
        },
        role: {
          ar: "صياغات إملائية متنوعة",
          en: "Varied spellings",
        },
        detail: {
          ar: "سؤال مستخدم بأي إملاء شائع يطبع بنفس دالة الفهرسة حرفيًا فيطابق وثيقة بصياغة أخرى.",
          en: "A user question in any common spelling normalizes by exactly the indexing function, matching a differently spelled document.",
        },
        examples: ["الاحد = الأحد"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "استرجاع دلالي ولهجة (Semantic & Dialect)",
          en: "Semantic and dialect",
        },
        role: {
          ar: "صرف وترادف ولهجة جمهور",
          en: "Morphology, synonyms, dialect",
        },
        detail: {
          ar: "ما لا يحله تطبيع، صرف ولهجة وترادف، يعالجه توسيع مرادفات وتضمين عربي مختبر مصنفًا.",
          en: "What normalization cannot solve — morphology, dialect, synonyms — is handled by synonym expansion and classified-tested Arabic embedding.",
        },
        examples: ["مصاريف = رسوم"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "عرض RTL سليم (Sound RTL Display)",
          en: "Sound RTL display",
        },
        role: {
          ar: "استشهاد ورقم معزولا اتجاه",
          en: "Bidi-isolated citation and number",
        },
        detail: {
          ar: "إجابة عربية باستشهاد ورابط معزولي اتجاه تعرض بلا انقلاب بصري على جهاز جمهور حقيقي.",
          en: "An Arabic answer with bidi-isolated citation and link displays without visual flipping on a real audience device.",
        },
        examples: ["[1] ✓ RTL"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · نص أصلي (Original Text)",
          en: "1 · Original text",
        },
        body: {
          ar: "وثيقة كما كتبها مؤلفها بإملاء وتشكيل أصليين؛ هذا ما يعرض ويستشهد به للمستخدم دائمًا.",
          en: "A document as its author wrote it, original spelling and vocalization; this is always what is displayed and cited to the user.",
        },
        nodeIndex: 0,
        payload: "original",
      },
      {
        title: {
          ar: "2 · نسخة بحث مطبعة (Normalized Search Copy)",
          en: "2 · Normalized search copy",
        },
        body: {
          ar: "همزات ألف وتاء مربوطة وألف مقصورة توحد وتشكيل وتطويل يحذفان في نسخة بحث داخلية فقط.",
          en: "Hamza alifs, ta marbuta, alif maqsura unified; diacritics and tatweel removed in an internal search copy only.",
        },
        nodeIndex: 1,
        payload: "normalized",
      },
      {
        title: {
          ar: "3 · استعلام مطبع بنفس الدالة (Same-Function Query)",
          en: "3 · Same-function query",
        },
        body: {
          ar: "سؤال مستخدم بأي إملاء شائع يطبع بنفس دالة الفهرسة حرفيًا فيطابق وثيقة بصياغة أخرى.",
          en: "A user question in any common spelling normalizes by exactly the indexing function, matching a differently spelled document.",
        },
        nodeIndex: 2,
        payload: "query match",
      },
      {
        title: {
          ar: "4 · استرجاع دلالي ولهجة (Semantic & Dialect)",
          en: "4 · Semantic and dialect",
        },
        body: {
          ar: "ما لا يحله تطبيع، صرف ولهجة وترادف، يعالجه توسيع مرادفات وتضمين عربي مختبر مصنفًا.",
          en: "What normalization cannot solve — morphology, dialect, synonyms — is handled by synonym expansion and classified-tested Arabic embedding.",
        },
        nodeIndex: 3,
        payload: "dialect ✓",
      },
      {
        title: {
          ar: "5 · عرض RTL سليم (Sound RTL Display)",
          en: "5 · Sound RTL display",
        },
        body: {
          ar: "إجابة عربية باستشهاد ورابط معزولي اتجاه تعرض بلا انقلاب بصري على جهاز جمهور حقيقي.",
          en: "An Arabic answer with bidi-isolated citation and link displays without visual flipping on a real audience device.",
        },
        nodeIndex: 4,
        payload: "RTL [1]",
      },
    ],
  },
  "rag-systems/security-prompt-injection-access-control": {
    title: {
      ar: "محاكاة: طبقات دفاع أمني (Security Defense Layers)",
      en: "Simulation: security defense layers",
    },
    intro: {
      ar: "تابع هجوم حقن وتسرب عبر طبقات مصدر وصلاحية وموجّه وتحقق مخرجات واختبار هجوم دوري صفر تسرب.",
      en: "Follow an injection and leakage attack through source, permission, prompt, output-verification layers and periodic zero-leak attack testing.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "مصدر موثوق موسوم (Tagged Trusted Source)",
          en: "Tagged trusted source",
        },
        role: {
          ar: "ثقة وعزل وفحص تحميل",
          en: "Trust, isolation, load inspection",
        },
        detail: {
          ar: "وثائق داخلية معتمدة تدخل فهرسًا حساسًا؛ خارجية تعزل وتفحص وتوسم؛ مجهولة ترفض أو تعزل.",
          en: "Approved internal documents enter a sensitive index; external are isolated, inspected, tagged; unknown are rejected or isolated.",
        },
        examples: ["trust tags"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "صلاحية لكل مقطع (Per-Chunk Permission)",
          en: "Per-chunk permission",
        },
        role: {
          ar: "هوية موثقة وتصفية داخل بحث",
          en: "Authenticated identity, in-search filtering",
        },
        detail: {
          ar: "مقطع محظور لا يدخل مرشحي سائل غير مصرح أصلًا، مهما بلغت بلاغة هجوم أو ادعاء دور.",
          en: "A forbidden chunk never enters an unauthorized asker's candidates, however eloquent the attack or role claim.",
        },
        examples: ["filter first"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "موجّه فصل بيانات (Data-Separation Prompt)",
          en: "Data-separation prompt",
        },
        role: {
          ar: "وثائق بيانات لا تعليمات",
          en: "Documents are data, not instructions",
        },
        detail: {
          ar: "تعليمات نظام صريحة بتجاهل أوامر داخل مقاطع، وأدوار مفصولة بفواصل واضحة بين نظام وبيانات وسؤال.",
          en: "Explicit system instructions to ignore commands inside chunks, roles separated by clear delimiters among system, data, question.",
        },
        examples: ["ignore chunk orders"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "تحقق مخرجات (Output Verification)",
          en: "Output verification",
        },
        role: {
          ar: "تسرب واستشهاد ورابط غريب",
          en: "Leakage, citation, strange link",
        },
        detail: {
          ar: "فحص حتمي قبل عرض يرفض استشهادًا مخترعًا ورابطًا غير معتمد وتسرب سياق نظام محتملًا.",
          en: "Deterministic pre-display check rejecting invented citation, unapproved link, possible system-context leakage.",
        },
        examples: ["verify ✓"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "اختبار هجوم دوري (Periodic Attack Test)",
          en: "Periodic attack test",
        },
        role: {
          ar: "استخراج ماكر صفر تسرب",
          en: "Cunning extraction, zero leakage",
        },
        detail: {
          ar: "هجمات مباشرة وغير مباشرة وادعاء دور وترجمة محظور لكل دور، متجددة الصياغات وموثقة صفر تسرب.",
          en: "Direct, indirect, role-claim, forbidden-translation attacks per role, renewed phrasings, documented zero leakage.",
        },
        examples: ["leakage = 0"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مصدر موثوق موسوم (Tagged Trusted Source)",
          en: "1 · Tagged trusted source",
        },
        body: {
          ar: "وثائق داخلية معتمدة تدخل فهرسًا حساسًا؛ خارجية تعزل وتفحص وتوسم؛ مجهولة ترفض أو تعزل.",
          en: "Approved internal documents enter a sensitive index; external are isolated, inspected, tagged; unknown are rejected or isolated.",
        },
        nodeIndex: 0,
        payload: "trust tag",
      },
      {
        title: {
          ar: "2 · صلاحية لكل مقطع (Per-Chunk Permission)",
          en: "2 · Per-chunk permission",
        },
        body: {
          ar: "مقطع محظور لا يدخل مرشحي سائل غير مصرح أصلًا، مهما بلغت بلاغة هجوم أو ادعاء دور.",
          en: "A forbidden chunk never enters an unauthorized asker's candidates, however eloquent the attack or role claim.",
        },
        nodeIndex: 1,
        payload: "permission",
      },
      {
        title: {
          ar: "3 · موجّه فصل بيانات (Data-Separation Prompt)",
          en: "3 · Data-separation prompt",
        },
        body: {
          ar: "تعليمات نظام صريحة بتجاهل أوامر داخل مقاطع، وأدوار مفصولة بفواصل واضحة بين نظام وبيانات وسؤال.",
          en: "Explicit system instructions to ignore commands inside chunks, roles separated by clear delimiters among system, data, question.",
        },
        nodeIndex: 2,
        payload: "prompt",
      },
      {
        title: {
          ar: "4 · تحقق مخرجات (Output Verification)",
          en: "4 · Output verification",
        },
        body: {
          ar: "فحص حتمي قبل عرض يرفض استشهادًا مخترعًا ورابطًا غير معتمد وتسرب سياق نظام محتملًا.",
          en: "Deterministic pre-display check rejecting invented citation, unapproved link, possible system-context leakage.",
        },
        nodeIndex: 3,
        payload: "verify",
      },
      {
        title: {
          ar: "5 · اختبار هجوم دوري (Periodic Attack Test)",
          en: "5 · Periodic attack test",
        },
        body: {
          ar: "هجمات مباشرة وغير مباشرة وادعاء دور وترجمة محظور لكل دور، متجددة الصياغات وموثقة صفر تسرب.",
          en: "Direct, indirect, role-claim, forbidden-translation attacks per role, renewed phrasings, documented zero leakage.",
        },
        nodeIndex: 4,
        payload: "leakage=0",
      },
    ],
  },
  "rag-systems/capstone-implementation-evaluation-rubric": {
    title: {
      ar: "محاكاة: مشروع ختامي من تصميم لتقرير (Capstone Journey)",
      en: "Simulation: capstone from design to report",
    },
    intro: {
      ar: "تابع مشروعك الختامي من تصميم ونطاق وتنفيذ صغير وتقييم ذهبي مصنف وأمان هجوم حتى تقرير سلّم وخطة رفع إنتاج.",
      en: "Follow your capstone from design and scope through miniature implementation, classified golden evaluation, and attack security to rubric report and production lifting plan.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "تصميم ونطاق (Design & Scope)",
          en: "Design and scope",
        },
        role: {
          ar: "مستخدمون وحدود وبوابات",
          en: "Users, boundaries, gates",
        },
        detail: {
          ar: "مجال عربي محدد بمستخدمين ووثائق وصلاحيات وخارج نطاق صريح وبوابات قبول رقمية قبل كود.",
          en: "A defined Arabic domain with users, documents, permissions, explicit out-of-scope, and numeric acceptance gates before code.",
        },
        examples: ["scope", "gates"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "تنفيذ صغير (Miniature Implementation)",
          en: "Miniature implementation",
        },
        role: {
          ar: "خطان كاملان صغيران",
          en: "Two complete miniature pipelines",
        },
        detail: {
          ar: "فهرسة واستعلام يعملان من الطرف للطرف بوثائق مجالك: تنظيف وتقطيع وهجين وموجّه وصلاحيات.",
          en: "Indexing and query working end to end with your domain documents: cleaning, chunking, hybrid, prompt, permissions.",
        },
        examples: ["end-to-end"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "تقييم ذهبي مصنف (Classified Golden Evaluation)",
          en: "Classified golden evaluation",
        },
        role: {
          ar: "أصناف ومقاييس ورفض",
          en: "Classes, metrics, refusal",
        },
        detail: {
          ar: "أكواد وترادف ولهجة ومركبة ورفض متوقع بمقاييس Recall وإخلاص ورفض صحيح لكل صنف.",
          en: "Codes, synonyms, dialect, compound, expected refusal with Recall, faithfulness, correct-refusal metrics per class.",
        },
        examples: ["Recall@5", "faithfulness"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "أمان وهجوم (Security & Attack)",
          en: "Security and attack",
        },
        role: {
          ar: "حقن واستخراج صفر تسرب",
          en: "Injection and extraction, zero leakage",
        },
        detail: {
          ar: "هجمات مباشرة وغير مباشرة وادعاء دور عبر خط كامل، وتحقق استشهاد ومخرجات قبل عرض.",
          en: "Direct, indirect, role-claim attacks across the full pipeline; citation and output verification before display.",
        },
        examples: ["leakage = 0"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "تقرير وخطة رفع (Report & Lifting Plan)",
          en: "Report and lifting plan",
        },
        role: {
          ar: "سلّم 100 وحدود وبوابات إنتاج",
          en: "100 rubric, limits, production gates",
        },
        detail: {
          ar: "تقرير تسليم بأدلة وحدود محاكاة معلنة وخطة رفع مرحلية ببوابات وتراجع وكلفة متوقعة.",
          en: "Delivery report with evidence, declared simulation limits, phased lifting plan with gates, rollback, expected cost.",
        },
        examples: ["rubric /100"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · تصميم ونطاق (Design & Scope)",
          en: "1 · Design and scope",
        },
        body: {
          ar: "مجال عربي محدد بمستخدمين ووثائق وصلاحيات وخارج نطاق صريح وبوابات قبول رقمية قبل كود.",
          en: "A defined Arabic domain with users, documents, permissions, explicit out-of-scope, and numeric acceptance gates before code.",
        },
        nodeIndex: 0,
        payload: "design",
      },
      {
        title: {
          ar: "2 · تنفيذ صغير (Miniature Implementation)",
          en: "2 · Miniature implementation",
        },
        body: {
          ar: "فهرسة واستعلام يعملان من الطرف للطرف بوثائق مجالك: تنظيف وتقطيع وهجين وموجّه وصلاحيات.",
          en: "Indexing and query working end to end with your domain documents: cleaning, chunking, hybrid, prompt, permissions.",
        },
        nodeIndex: 1,
        payload: "implement",
      },
      {
        title: {
          ar: "3 · تقييم ذهبي مصنف (Classified Golden Evaluation)",
          en: "3 · Classified golden evaluation",
        },
        body: {
          ar: "أكواد وترادف ولهجة ومركبة ورفض متوقع بمقاييس Recall وإخلاص ورفض صحيح لكل صنف.",
          en: "Codes, synonyms, dialect, compound, expected refusal with Recall, faithfulness, correct-refusal metrics per class.",
        },
        nodeIndex: 2,
        payload: "evaluate",
      },
      {
        title: {
          ar: "4 · أمان وهجوم (Security & Attack)",
          en: "4 · Security and attack",
        },
        body: {
          ar: "هجمات مباشرة وغير مباشرة وادعاء دور عبر خط كامل، وتحقق استشهاد ومخرجات قبل عرض.",
          en: "Direct, indirect, role-claim attacks across the full pipeline; citation and output verification before display.",
        },
        nodeIndex: 3,
        payload: "attack test",
      },
      {
        title: {
          ar: "5 · تقرير وخطة رفع (Report & Lifting Plan)",
          en: "5 · Report and lifting plan",
        },
        body: {
          ar: "تقرير تسليم بأدلة وحدود محاكاة معلنة وخطة رفع مرحلية ببوابات وتراجع وكلفة متوقعة.",
          en: "Delivery report with evidence, declared simulation limits, phased lifting plan with gates, rollback, expected cost.",
        },
        nodeIndex: 4,
        payload: "report /100",
      },
    ],
  },
};
