import type { LessonInteractive } from "@/data/lesson-interactives";

export const englishForAiLessonInteractives: Record<string, LessonInteractive> =
  {
    "english-for-ai/english-for-ai-roadmap-first-abstract": {
      title: {
        ar: "محاكاة: قراءة ملخص بحثي (Abstract Reading Flow)",
        en: "Simulation: reading a research abstract",
      },
      intro: {
        ar: "شغّل الرحلة وتابع ملخصًا بحثيًا عبر طبقاته الثلاث: مشكلة تعاني منها الطرق الحالية، طريقة مقترحة، نتيجة برقم ومقارنة، ثم أسئلة نقدية تحميك من الادعاءات.",
        en: "Play the journey and follow an abstract through its three layers: a problem current methods suffer, a proposed method, a numeric result with comparison, then critical questions protecting you from claims.",
      },
      layout: "flow",
      nodes: [
        {
          id: "node-1",
          label: {
            ar: "العنوان (Title)",
            en: "Title",
          },
          role: {
            ar: "هل الموضوع يهمك؟",
            en: "Does the topic matter to you?",
          },
          detail: {
            ar: "العنوان أول مرشح: كلماته المفتاحية تخبرك بالمهمة والطريقة قبل قراءة سطر واحد.",
            en: "The title is the first filter: its keywords tell you task and method before reading a line.",
          },
          examples: ["classification", "transformer"],
          hue: 265,
        },
        {
          id: "node-2",
          label: {
            ar: "المشكلة (Problem)",
            en: "Problem",
          },
          role: {
            ar: "Existing methods struggle...",
            en: "Existing methods struggle...",
          },
          detail: {
            ar: "جملة المشكلة غالبًا تبدأ بمعاناة الطرق الحالية: بطيئة أو غير دقيقة أو مكلفة.",
            en: "The problem sentence usually starts with current methods struggling: slow, inaccurate, or costly.",
          },
          examples: ["slow", "expensive"],
          hue: 215,
        },
        {
          id: "node-3",
          label: {
            ar: "الطريقة (Method)",
            en: "Method",
          },
          role: {
            ar: "We propose...",
            en: "We propose...",
          },
          detail: {
            ar: "جملة الطريقة تبدأ بـWe propose وتسمي الحل الجديد في كلمات قليلة.",
            en: "The method sentence starts with We propose and names the new solution briefly.",
          },
          examples: ["We propose", "lightweight"],
          hue: 190,
        },
        {
          id: "node-4",
          label: {
            ar: "النتيجة (Result)",
            en: "Result",
          },
          role: {
            ar: "رقم ومقارنة بخط أساس",
            en: "Number vs baseline",
          },
          detail: {
            ar: "النتيجة القوية رقم على بيانات محددة مقارنة بخط أساس، لا مدح عام.",
            en: "A strong result is a number on specific data versus a baseline, not general praise.",
          },
          examples: ["95%", "baseline 91%"],
          hue: 160,
        },
        {
          id: "node-5",
          label: {
            ar: "أسئلة نقدية (Critique)",
            en: "Critique",
          },
          role: {
            ar: "بيانات؟ خط أساس؟ حدود؟",
            en: "Data? Baseline? Limits?",
          },
          detail: {
            ar: "ثلاثة أسئلة تحميك: على أي بيانات؟ مقارنة بماذا؟ وما الحدود الصادقة؟",
            en: "Three protective questions: on which data? Compared to what? What honest limits?",
          },
          examples: ["dataset?", "limitations?"],
          hue: 130,
        },
      ],
      steps: [
        {
          title: {
            ar: "1 · العنوان (Title)",
            en: "1 · Title",
          },
          body: {
            ar: "العنوان أول مرشح: كلماته المفتاحية تخبرك بالمهمة والطريقة قبل قراءة سطر واحد.",
            en: "The title is the first filter: its keywords tell you task and method before reading a line.",
          },
          nodeIndex: 0,
          payload: "Title?",
        },
        {
          title: {
            ar: "2 · المشكلة (Problem)",
            en: "2 · Problem",
          },
          body: {
            ar: "جملة المشكلة غالبًا تبدأ بمعاناة الطرق الحالية: بطيئة أو غير دقيقة أو مكلفة.",
            en: "The problem sentence usually starts with current methods struggling: slow, inaccurate, or costly.",
          },
          nodeIndex: 1,
          payload: "Problem",
        },
        {
          title: {
            ar: "3 · الطريقة (Method)",
            en: "3 · Method",
          },
          body: {
            ar: "جملة الطريقة تبدأ بـWe propose وتسمي الحل الجديد في كلمات قليلة.",
            en: "The method sentence starts with We propose and names the new solution briefly.",
          },
          nodeIndex: 2,
          payload: "Method",
        },
        {
          title: {
            ar: "4 · النتيجة (Result)",
            en: "4 · Result",
          },
          body: {
            ar: "النتيجة القوية رقم على بيانات محددة مقارنة بخط أساس، لا مدح عام.",
            en: "A strong result is a number on specific data versus a baseline, not general praise.",
          },
          nodeIndex: 3,
          payload: "Result 95%",
        },
        {
          title: {
            ar: "5 · أسئلة نقدية (Critique)",
            en: "5 · Critique",
          },
          body: {
            ar: "ثلاثة أسئلة تحميك: على أي بيانات؟ مقارنة بماذا؟ وما الحدود الصادقة؟",
            en: "Three protective questions: on which data? Compared to what? What honest limits?",
          },
          nodeIndex: 4,
          payload: "Critique ✓",
        },
      ],
    },
    "english-for-ai/reading-documentation-without-translating-everything": {
      title: {
        ar: "محاكاة: التنقل في التوثيق (Docs Navigation)",
        en: "Simulation: navigating documentation",
      },
      intro: {
        ar: "تابع مهندسًا يفتح توثيق مكتبة جديدة: بداية سريعة تعمل، مرجع API لمعاملات دالة، تحذير مهجور، ومثال مطابق لحالته، دون ترجمة كل كلمة.",
        en: "Follow an engineer opening new library docs: a working quickstart, API reference for function parameters, a deprecated warning, and a matching example, without translating every word.",
      },
      layout: "flow",
      nodes: [
        {
          id: "node-1",
          label: {
            ar: "بداية سريعة (Quickstart)",
            en: "Quickstart",
          },
          role: {
            ar: "أول مثال يعمل",
            en: "First working example",
          },
          detail: {
            ar: "ابدأ بمثال يعمل في دقائق قبل أي نظرية؛ نجاح صغير مبكر يفتح الطريق.",
            en: "Start with an example working in minutes before theory; early small success opens the path.",
          },
          examples: ["pip install", "3 lines"],
          hue: 265,
        },
        {
          id: "node-2",
          label: {
            ar: "مرجع API (API Reference)",
            en: "API Reference",
          },
          role: {
            ar: "توقيع ومعاملات ومخرجات",
            en: "Signature, parameters, returns",
          },
          detail: {
            ar: "ابحث عن الدالة واقرأ توقيعها: مدخلات وقيم افتراضية ومخرجات في ثلاثة أسطر.",
            en: "Find the function and read its signature: inputs, defaults, and returns in three lines.",
          },
          examples: ["fit(X, y)", "epochs=10"],
          hue: 215,
        },
        {
          id: "node-3",
          label: {
            ar: "تحذير مهجور (Deprecated)",
            en: "Deprecated",
          },
          role: {
            ar: "لا تستخدم، سيُحذف",
            en: "Do not use, will be removed",
          },
          detail: {
            ar: "تحذير deprecated يعني الانتقال للبديل الجديد عبر دليل الهجرة قبل التحديث.",
            en: "A deprecated warning means migrating to the new alternative via the migration guide before updating.",
          },
          examples: ["deprecated", "v2.0"],
          hue: 190,
        },
        {
          id: "node-4",
          label: {
            ar: "مثال مطابق (Example)",
            en: "Example",
          },
          role: {
            ar: "حالة تشبه حالتك",
            en: "A case like yours",
          },
          detail: {
            ar: "مثال واحد مطابق لحالتك أفضل من قراءة عشرة أمثلة عامة.",
            en: "One example matching your case beats reading ten general examples.",
          },
          examples: ["text classification"],
          hue: 160,
        },
        {
          id: "node-5",
          label: {
            ar: "تطبيق (Apply)",
            en: "Apply",
          },
          role: {
            ar: "انسخ وعدّل واختبر",
            en: "Copy, adapt, test",
          },
          detail: {
            ar: "انسخ المثال وعدّل مدخلاتك واختبر النتيجة؛ التوثيق قاموس يُبحث فيه لا كتاب يُحفظ.",
            en: "Copy the example, adapt inputs, test the result; docs are a dictionary to search, not a book to memorize.",
          },
          examples: ["copy", "test"],
          hue: 130,
        },
      ],
      steps: [
        {
          title: {
            ar: "1 · بداية سريعة (Quickstart)",
            en: "1 · Quickstart",
          },
          body: {
            ar: "ابدأ بمثال يعمل في دقائق قبل أي نظرية؛ نجاح صغير مبكر يفتح الطريق.",
            en: "Start with an example working in minutes before theory; early small success opens the path.",
          },
          nodeIndex: 0,
          payload: "Quickstart ✓",
        },
        {
          title: {
            ar: "2 · مرجع API (API Reference)",
            en: "2 · API Reference",
          },
          body: {
            ar: "ابحث عن الدالة واقرأ توقيعها: مدخلات وقيم افتراضية ومخرجات في ثلاثة أسطر.",
            en: "Find the function and read its signature: inputs, defaults, and returns in three lines.",
          },
          nodeIndex: 1,
          payload: "Signature",
        },
        {
          title: {
            ar: "3 · تحذير مهجور (Deprecated)",
            en: "3 · Deprecated",
          },
          body: {
            ar: "تحذير deprecated يعني الانتقال للبديل الجديد عبر دليل الهجرة قبل التحديث.",
            en: "A deprecated warning means migrating to the new alternative via the migration guide before updating.",
          },
          nodeIndex: 2,
          payload: "Warning",
        },
        {
          title: {
            ar: "4 · مثال مطابق (Example)",
            en: "4 · Example",
          },
          body: {
            ar: "مثال واحد مطابق لحالتك أفضل من قراءة عشرة أمثلة عامة.",
            en: "One example matching your case beats reading ten general examples.",
          },
          nodeIndex: 3,
          payload: "Example",
        },
        {
          title: {
            ar: "5 · تطبيق (Apply)",
            en: "5 · Apply",
          },
          body: {
            ar: "انسخ المثال وعدّل مدخلاتك واختبر النتيجة؛ التوثيق قاموس يُبحث فيه لا كتاب يُحفظ.",
            en: "Copy the example, adapt inputs, test the result; docs are a dictionary to search, not a book to memorize.",
          },
          nodeIndex: 4,
          payload: "Working ✓",
        },
      ],
    },
    "english-for-ai/error-messages-and-github-issues": {
      title: {
        ar: "محاكاة: تشريح رسالة خطأ (Error Dissection)",
        en: "Simulation: dissecting an error message",
      },
      intro: {
        ar: "تابع عطلًا من جدار أحمر مخيف إلى حل واضح: آخر سطر أولًا، نوع الخطأ، سطرك في الكود، بحث ذكي، وقضية GitHub فيها الحل.",
        en: "Follow a crash from scary red wall to clear solution: last line first, error type, your code line, smart search, and a GitHub issue holding the fix.",
      },
      layout: "flow",
      nodes: [
        {
          id: "node-1",
          label: {
            ar: "آخر سطر (Last Line)",
            en: "Last line",
          },
          role: {
            ar: "النوع والسبب هنا",
            en: "Type and cause here",
          },
          detail: {
            ar: "آخر سطر في Traceback فيه نوع الخطأ ووصفه المباشر؛ ابدأ منه لا من الأعلى.",
            en: "The traceback's last line holds error type and direct description; start there, not the top.",
          },
          examples: ["ValueError"],
          hue: 265,
        },
        {
          id: "node-2",
          label: {
            ar: "نوع الخطأ (Error Type)",
            en: "Error type",
          },
          role: {
            ar: "ستة أنواع تغطي البداية",
            en: "Six types cover the start",
          },
          detail: {
            ar: "ValueError قيمة غير مقبولة، وModuleNotFoundError مكتبة غير مثبتة، وهكذا.",
            en: "ValueError is an unacceptable value; ModuleNotFoundError an uninstalled library, and so on.",
          },
          examples: ["TypeError", "KeyError"],
          hue: 215,
        },
        {
          id: "node-3",
          label: {
            ar: "سطرك (Your Line)",
            en: "Your line",
          },
          role: {
            ar: "أين حدث في كودك؟",
            en: "Where in your code?",
          },
          detail: {
            ar: "اصعد في التتبع حتى ملفك وسطرك؛ هناك يبدأ الإصلاح لا داخل المكتبة.",
            en: "Go up the traceback to your file and line; fixing starts there, not inside the library.",
          },
          examples: ["train.py:12"],
          hue: 190,
        },
        {
          id: "node-4",
          label: {
            ar: "بحث ذكي (Smart Search)",
            en: "Smart search",
          },
          role: {
            ar: "نوع ووصف ومكتبة",
            en: "Type, description, library",
          },
          detail: {
            ar: "ابحث بنوع الخطأ ووصفه واسم المكتبة دون مساراتك الخاصة.",
            en: "Search error type, description, and library name without your private paths.",
          },
          examples: ["ValueError lengths sklearn"],
          hue: 160,
        },
        {
          id: "node-5",
          label: {
            ar: "حل موثق (Documented Fix)",
            en: "Documented fix",
          },
          role: {
            ar: "قضية أو إصلاح بإصدار",
            en: "Issue or version fix",
          },
          detail: {
            ar: "قضية GitHub قد تحمل إصلاحًا في إصدار أحدث أو حلًا مؤقتًا بديلًا.",
            en: "A GitHub issue may hold a fix in a newer version or a workaround.",
          },
          examples: ["fixed in v1.3"],
          hue: 130,
        },
      ],
      steps: [
        {
          title: {
            ar: "1 · آخر سطر (Last Line)",
            en: "1 · Last line",
          },
          body: {
            ar: "آخر سطر في Traceback فيه نوع الخطأ ووصفه المباشر؛ ابدأ منه لا من الأعلى.",
            en: "The traceback's last line holds error type and direct description; start there, not the top.",
          },
          nodeIndex: 0,
          payload: "Last line",
        },
        {
          title: {
            ar: "2 · نوع الخطأ (Error Type)",
            en: "2 · Error type",
          },
          body: {
            ar: "ValueError قيمة غير مقبولة، وModuleNotFoundError مكتبة غير مثبتة، وهكذا.",
            en: "ValueError is an unacceptable value; ModuleNotFoundError an uninstalled library, and so on.",
          },
          nodeIndex: 1,
          payload: "Type",
        },
        {
          title: {
            ar: "3 · سطرك (Your Line)",
            en: "3 · Your line",
          },
          body: {
            ar: "اصعد في التتبع حتى ملفك وسطرك؛ هناك يبدأ الإصلاح لا داخل المكتبة.",
            en: "Go up the traceback to your file and line; fixing starts there, not inside the library.",
          },
          nodeIndex: 2,
          payload: "Line 12",
        },
        {
          title: {
            ar: "4 · بحث ذكي (Smart Search)",
            en: "4 · Smart search",
          },
          body: {
            ar: "ابحث بنوع الخطأ ووصفه واسم المكتبة دون مساراتك الخاصة.",
            en: "Search error type, description, and library name without your private paths.",
          },
          nodeIndex: 3,
          payload: "Search",
        },
        {
          title: {
            ar: "5 · حل موثق (Documented Fix)",
            en: "5 · Documented fix",
          },
          body: {
            ar: "قضية GitHub قد تحمل إصلاحًا في إصدار أحدث أو حلًا مؤقتًا بديلًا.",
            en: "A GitHub issue may hold a fix in a newer version or a workaround.",
          },
          nodeIndex: 4,
          payload: "Fixed ✓",
        },
      ],
    },
    "english-for-ai/writing-prompts-in-english": {
      title: {
        ar: "محاكاة: حلقة كتابة البرومبت (Prompt-Writing Loop)",
        en: "Simulation: the prompt-writing loop",
      },
      intro: {
        ar: "تابع برومبتًا من طلب غامض إلى نتيجة جاهزة: دور وسياق ومهمة وقيود ومثال وشكل مخرجات، ثم متابعات قصيرة تحسّن النتيجة دون البدء من الصفر.",
        en: "Follow a prompt from vague request to ready result: role, context, task, constraints, example, output format, then short follow-ups improving the result without restarting.",
      },
      layout: "flow",
      nodes: [
        {
          id: "node-1",
          label: {
            ar: "طلب غامض (Vague Ask)",
            en: "Vague ask",
          },
          role: {
            ar: "Tell me about...",
            en: "Tell me about...",
          },
          detail: {
            ar: "طلب غامض ينتج مقالًا عامًا لا يصلح لاستخدام محدد.",
            en: "A vague request yields a generic essay unfit for a specific use.",
          },
          examples: ["Tell me about X"],
          hue: 265,
        },
        {
          id: "node-2",
          label: {
            ar: "دور وسياق (Role + Context)",
            en: "Role + context",
          },
          role: {
            ar: "من النموذج ولمن يشرح؟",
            en: "Who is it, for whom?",
          },
          detail: {
            ar: "الدور والجمهور يحددان العمق والأسلوب من أول سطر.",
            en: "Role and audience set depth and style from the first line.",
          },
          examples: ["patient teacher", "beginner"],
          hue: 215,
        },
        {
          id: "node-3",
          label: {
            ar: "مهمة وقيود (Task + Constraints)",
            en: "Task + constraints",
          },
          role: {
            ar: "ماذا بالضبط وبأي حدود؟",
            en: "Exactly what, within what limits?",
          },
          detail: {
            ar: "فعل دقيق وطول وشكل وما يجب تجنبه؛ كل قيد قرار تصميمي.",
            en: "Precise verb, length, format, and exclusions; every constraint is a design decision.",
          },
          examples: ["5 sentences", "avoid math"],
          hue: 190,
        },
        {
          id: "node-4",
          label: {
            ar: "مثال وشكل (Example + Format)",
            en: "Example + format",
          },
          role: {
            ar: "أمثلة قليلة تثبّت الشكل",
            en: "Few-shot fixes format",
          },
          detail: {
            ar: "مثالان قبل الطلب يعلمان النموذج المهمة والشكل معًا.",
            en: "Two examples before the request teach task and format together.",
          },
          examples: ["few-shot", "table"],
          hue: 160,
        },
        {
          id: "node-5",
          label: {
            ar: "حلقة تحسين (Feedback Loop)",
            en: "Feedback loop",
          },
          role: {
            ar: "متابعات قصيرة لا إعادة بدء",
            en: "Short follow-ups, no restart",
          },
          detail: {
            ar: "Make it shorter وAdd a table يعدلان النتيجة القائمة حتى تصلح تمامًا.",
            en: "Make it shorter and Add a table adjust the existing result until it fits perfectly.",
          },
          examples: ["shorter", "simpler"],
          hue: 130,
        },
      ],
      steps: [
        {
          title: {
            ar: "1 · طلب غامض (Vague Ask)",
            en: "1 · Vague ask",
          },
          body: {
            ar: "طلب غامض ينتج مقالًا عامًا لا يصلح لاستخدام محدد.",
            en: "A vague request yields a generic essay unfit for a specific use.",
          },
          nodeIndex: 0,
          payload: "Vague",
        },
        {
          title: {
            ar: "2 · دور وسياق (Role + Context)",
            en: "2 · Role + context",
          },
          body: {
            ar: "الدور والجمهور يحددان العمق والأسلوب من أول سطر.",
            en: "Role and audience set depth and style from the first line.",
          },
          nodeIndex: 1,
          payload: "Role",
        },
        {
          title: {
            ar: "3 · مهمة وقيود (Task + Constraints)",
            en: "3 · Task + constraints",
          },
          body: {
            ar: "فعل دقيق وطول وشكل وما يجب تجنبه؛ كل قيد قرار تصميمي.",
            en: "Precise verb, length, format, and exclusions; every constraint is a design decision.",
          },
          nodeIndex: 2,
          payload: "Constraints",
        },
        {
          title: {
            ar: "4 · مثال وشكل (Example + Format)",
            en: "4 · Example + format",
          },
          body: {
            ar: "مثالان قبل الطلب يعلمان النموذج المهمة والشكل معًا.",
            en: "Two examples before the request teach task and format together.",
          },
          nodeIndex: 3,
          payload: "Format",
        },
        {
          title: {
            ar: "5 · حلقة تحسين (Feedback Loop)",
            en: "5 · Feedback loop",
          },
          body: {
            ar: "Make it shorter وAdd a table يعدلان النتيجة القائمة حتى تصلح تمامًا.",
            en: "Make it shorter and Add a table adjust the existing result until it fits perfectly.",
          },
          nodeIndex: 4,
          payload: "Ready ✓",
        },
      ],
    },
    "english-for-ai/writing-commit-messages-prs-issues": {
      title: {
        ar: "محاكاة: من تغيير إلى دمج (Commit to Merge)",
        en: "Simulation: from change to merge",
      },
      intro: {
        ar: "تابع تغييرًا برمجيًا عبر رسالة التزام متعارف عليها وطلب دمج موصوف جيدًا ومراجعة كود مهذبة حتى الدمج وإغلاق القضية.",
        en: "Follow a code change through a conventional commit message, a well-described pull request, and polite code review to merge and issue closure.",
      },
      layout: "flow",
      nodes: [
        {
          id: "node-1",
          label: {
            ar: "رسالة التزام (Commit)",
            en: "Commit",
          },
          role: {
            ar: "نوع وفعل أمر ووصف",
            en: "Type, imperative, description",
          },
          detail: {
            ar: "feat أو fix ثم فعل أمر ووصف محدد يفهمه قارئ بعد شهر.",
            en: "feat or fix, then imperative verb and specific description a reader understands after a month.",
          },
          examples: ["fix: handle empty input"],
          hue: 265,
        },
        {
          id: "node-2",
          label: {
            ar: "طلب دمج (Pull Request)",
            en: "Pull request",
          },
          role: {
            ar: "ماذا ولماذا وكيف اختُبر",
            en: "What, why, how tested",
          },
          detail: {
            ar: "وصف من أربعة أسطر يجيب كل أسئلة المراجع ويربط القضية.",
            en: "A four-line description answers every reviewer question and links the issue.",
          },
          examples: ["Closes #45"],
          hue: 215,
        },
        {
          id: "node-3",
          label: {
            ar: "مراجعة (Review)",
            en: "Review",
          },
          role: {
            ar: "اقتراحات تحسين لا هجوم",
            en: "Improvement suggestions, not attack",
          },
          detail: {
            ar: "تعليقات المراجعة على الكود لا عليك؛ اشكر وأصلح أو اشرح بهدوء.",
            en: "Review comments are on code, not you; thank and fix or calmly explain.",
          },
          examples: ["rename for clarity"],
          hue: 190,
        },
        {
          id: "node-4",
          label: {
            ar: "إصلاحات (Fixes)",
            en: "Fixes",
          },
          role: {
            ar: "Good point, fixed",
            en: "Good point, fixed",
          },
          detail: {
            ar: "رد مهذب والتزام جديد يعالج التعليقات ويبني سمعتك المهنية.",
            en: "A polite reply and new commit address comments and build professional reputation.",
          },
          examples: ["latest commit"],
          hue: 160,
        },
        {
          id: "node-5",
          label: {
            ar: "دمج (Merge)",
            en: "Merge",
          },
          role: {
            ar: "موافقة ودمج وإغلاق قضية",
            en: "Approval, merge, issue closed",
          },
          detail: {
            ar: "بعد الموافقة يُدمج التغيير وتُغلق القضية المرتبطة تلقائيًا.",
            en: "After approval the change merges and the linked issue closes automatically.",
          },
          examples: ["merged ✓"],
          hue: 130,
        },
      ],
      steps: [
        {
          title: {
            ar: "1 · رسالة التزام (Commit)",
            en: "1 · Commit",
          },
          body: {
            ar: "feat أو fix ثم فعل أمر ووصف محدد يفهمه قارئ بعد شهر.",
            en: "feat or fix, then imperative verb and specific description a reader understands after a month.",
          },
          nodeIndex: 0,
          payload: "Commit",
        },
        {
          title: {
            ar: "2 · طلب دمج (Pull Request)",
            en: "2 · Pull request",
          },
          body: {
            ar: "وصف من أربعة أسطر يجيب كل أسئلة المراجع ويربط القضية.",
            en: "A four-line description answers every reviewer question and links the issue.",
          },
          nodeIndex: 1,
          payload: "PR opened",
        },
        {
          title: {
            ar: "3 · مراجعة (Review)",
            en: "3 · Review",
          },
          body: {
            ar: "تعليقات المراجعة على الكود لا عليك؛ اشكر وأصلح أو اشرح بهدوء.",
            en: "Review comments are on code, not you; thank and fix or calmly explain.",
          },
          nodeIndex: 2,
          payload: "Review",
        },
        {
          title: {
            ar: "4 · إصلاحات (Fixes)",
            en: "4 · Fixes",
          },
          body: {
            ar: "رد مهذب والتزام جديد يعالج التعليقات ويبني سمعتك المهنية.",
            en: "A polite reply and new commit address comments and build professional reputation.",
          },
          nodeIndex: 3,
          payload: "Addressed",
        },
        {
          title: {
            ar: "5 · دمج (Merge)",
            en: "5 · Merge",
          },
          body: {
            ar: "بعد الموافقة يُدمج التغيير وتُغلق القضية المرتبطة تلقائيًا.",
            en: "After approval the change merges and the linked issue closes automatically.",
          },
          nodeIndex: 4,
          payload: "Merged ✓",
        },
      ],
    },
    "english-for-ai/interviews-for-ai-roles": {
      title: {
        ar: "محاكاة: مقابلة ذكاء اصطناعي (AI Interview Flow)",
        en: "Simulation: an AI interview flow",
      },
      intro: {
        ar: "تابع مقابلة كاملة: تعريف بنفسك في دقيقة، مشروع بطريقة STAR، سؤال تقني بتعريف ومثال وتطبيق، وأسئلة ذكية تطرحها أنت في النهاية.",
        en: "Follow a full interview: one-minute self-introduction, a STAR project, a technical question with definition, example, application, and smart questions you ask at the end.",
      },
      layout: "flow",
      nodes: [
        {
          id: "node-1",
          label: {
            ar: "عرّف بنفسك (Introduce)",
            en: "Introduce",
          },
          role: {
            ar: "حاضر وماضٍ ومستقبل",
            en: "Present, past, future",
          },
          detail: {
            ar: "ستون ثانية تقود المحاور لأسئلة تحبها عن مشروعك.",
            en: "Sixty seconds leading the interviewer to questions you welcome about your project.",
          },
          examples: ["94% accuracy"],
          hue: 265,
        },
        {
          id: "node-2",
          label: {
            ar: "مشروع STAR",
            en: "STAR project",
          },
          role: {
            ar: "موقف ومهمة وفعل ونتيجة",
            en: "Situation, task, action, result",
          },
          detail: {
            ar: "أثرك الشخصي برقم قابل للقياس لا وصف عام للفريق.",
            en: "Your personal impact with a measurable number, not general team description.",
          },
          examples: ["I built", "93%"],
          hue: 215,
        },
        {
          id: "node-3",
          label: {
            ar: "سؤال تقني (Technical)",
            en: "Technical question",
          },
          role: {
            ar: "تعريف ومثال وتطبيق",
            en: "Definition, example, application",
          },
          detail: {
            ar: "فرط التخصيص في ثلاث جمل هادئة منظمة تظهر فهمًا وتطبيقًا.",
            en: "Overfitting in three calm organized sentences showing understanding and application.",
          },
          examples: ["regularization"],
          hue: 190,
        },
        {
          id: "node-4",
          label: {
            ar: "سؤال صعب (Hard Question)",
            en: "Hard question",
          },
          role: {
            ar: "صدق وخطة لا اختراع",
            en: "Honesty and plan, not invention",
          },
          detail: {
            ar: "ما لا تعرفه تقوله بثقة مع خطة وصول ومتابعة.",
            en: "What you do not know, you say confidently with a path and follow-up.",
          },
          examples: ["I will check"],
          hue: 160,
        },
        {
          id: "node-5",
          label: {
            ar: "أسئلتك (Your Questions)",
            en: "Your questions",
          },
          role: {
            ar: "فريق وبيانات ومعايير نجاح",
            en: "Team, data, success criteria",
          },
          detail: {
            ar: "أسئلتك الذكية تكشف احترافيتك كما تكشفها إجاباتك.",
            en: "Your smart questions reveal professionalism as much as your answers.",
          },
          examples: ["measure success?"],
          hue: 130,
        },
      ],
      steps: [
        {
          title: {
            ar: "1 · عرّف بنفسك (Introduce)",
            en: "1 · Introduce",
          },
          body: {
            ar: "ستون ثانية تقود المحاور لأسئلة تحبها عن مشروعك.",
            en: "Sixty seconds leading the interviewer to questions you welcome about your project.",
          },
          nodeIndex: 0,
          payload: "Intro",
        },
        {
          title: {
            ar: "2 · مشروع STAR",
            en: "2 · STAR project",
          },
          body: {
            ar: "أثرك الشخصي برقم قابل للقياس لا وصف عام للفريق.",
            en: "Your personal impact with a measurable number, not general team description.",
          },
          nodeIndex: 1,
          payload: "STAR",
        },
        {
          title: {
            ar: "3 · سؤال تقني (Technical)",
            en: "3 · Technical question",
          },
          body: {
            ar: "فرط التخصيص في ثلاث جمل هادئة منظمة تظهر فهمًا وتطبيقًا.",
            en: "Overfitting in three calm organized sentences showing understanding and application.",
          },
          nodeIndex: 2,
          payload: "Answer",
        },
        {
          title: {
            ar: "4 · سؤال صعب (Hard Question)",
            en: "4 · Hard question",
          },
          body: {
            ar: "ما لا تعرفه تقوله بثقة مع خطة وصول ومتابعة.",
            en: "What you do not know, you say confidently with a path and follow-up.",
          },
          nodeIndex: 3,
          payload: "Honest",
        },
        {
          title: {
            ar: "5 · أسئلتك (Your Questions)",
            en: "5 · Your questions",
          },
          body: {
            ar: "أسئلتك الذكية تكشف احترافيتك كما تكشفها إجاباتك.",
            en: "Your smart questions reveal professionalism as much as your answers.",
          },
          nodeIndex: 4,
          payload: "Strong close ✓",
        },
      ],
    },
    "english-for-ai/capstone-read-abstract-readme-mock-interview": {
      title: {
        ar: "محاكاة: المشروع الختامي (Capstone Journey)",
        en: "Simulation: the capstone journey",
      },
      intro: {
        ar: "تابع مهام المشروع الختامي الثلاث ومعيار المئة نقطة: قراءة ملخص حقيقي، كتابة README يعمل، مقابلة تجريبية مسجلة، ثم خطوة تالية بنظام يومي.",
        en: "Follow the capstone's three tasks and 100-point rubric: reading a real abstract, writing a working README, a recorded mock interview, then a next step with a daily system.",
      },
      layout: "flow",
      nodes: [
        {
          id: "node-1",
          label: {
            ar: "قراءة 30 (Reading 30)",
            en: "Reading 30",
          },
          role: {
            ar: "طبقات وأسئلة نقدية",
            en: "Layers and critical questions",
          },
          detail: {
            ar: "ملخص حقيقي تفككه بأسلوبك وتنقده بثلاثة أسئلة عن البيانات وخط الأساس والحدود.",
            en: "A real abstract unpacked in your words and critiqued with three questions on data, baseline, limits.",
          },
          examples: ["problem", "method", "result"],
          hue: 265,
        },
        {
          id: "node-2",
          label: {
            ar: "كتابة 30 (Writing 30)",
            en: "Writing 30",
          },
          role: {
            ar: "README يعمل بالنسخ",
            en: "README working by copy-paste",
          },
          detail: {
            ar: "وصف فائدة وميزات وتثبيت واستخدام مختبران ونتائج بخط أساس وحدود وترخيص.",
            en: "Benefit description, features, tested installation and usage, baseline results, limits, license.",
          },
          examples: ["93% vs 81%"],
          hue: 215,
        },
        {
          id: "node-3",
          label: {
            ar: "تحدث 30 (Speaking 30)",
            en: "Speaking 30",
          },
          role: {
            ar: "مقابلة تجريبية مسجلة",
            en: "Recorded mock interview",
          },
          detail: {
            ar: "خمسة أسئلة ببنى البرنامج تسجلها وتستمع لها وتصلح تعثرك.",
            en: "Five questions with program structures, recorded, listened to, stumbles fixed.",
          },
          examples: ["STAR", "overfitting"],
          hue: 190,
        },
        {
          id: "node-4",
          label: {
            ar: "نظام 10 (System 10)",
            en: "System 10",
          },
          role: {
            ar: "ثلاثون دقيقة يوميًا",
            en: "Thirty minutes daily",
          },
          detail: {
            ar: "نظام استمرارية بجرعات صغيرة وقاعدة حد أدنى للأيام الصعبة.",
            en: "A continuity system in small doses with a minimum rule for hard days.",
          },
          examples: ["never miss twice"],
          hue: 160,
        },
        {
          id: "node-5",
          label: {
            ar: "خطوة تالية (Next Step)",
            en: "Next step",
          },
          role: {
            ar: "نتيجة خريطة لا حكم",
            en: "Score is a map, not judgment",
          },
          detail: {
            ar: "نتيجتك تحدد أضعف مهارة وخطوتك العملية التالية بلا جلد ذات.",
            en: "Your score identifies the weakest skill and practical next step without self-blame.",
          },
          examples: ["79/100", "polish speaking"],
          hue: 130,
        },
      ],
      steps: [
        {
          title: {
            ar: "1 · قراءة 30 (Reading 30)",
            en: "1 · Reading 30",
          },
          body: {
            ar: "ملخص حقيقي تفككه بأسلوبك وتنقده بثلاثة أسئلة عن البيانات وخط الأساس والحدود.",
            en: "A real abstract unpacked in your words and critiqued with three questions on data, baseline, limits.",
          },
          nodeIndex: 0,
          payload: "30 pts",
        },
        {
          title: {
            ar: "2 · كتابة 30 (Writing 30)",
            en: "2 · Writing 30",
          },
          body: {
            ar: "وصف فائدة وميزات وتثبيت واستخدام مختبران ونتائج بخط أساس وحدود وترخيص.",
            en: "Benefit description, features, tested installation and usage, baseline results, limits, license.",
          },
          nodeIndex: 1,
          payload: "30 pts",
        },
        {
          title: {
            ar: "3 · تحدث 30 (Speaking 30)",
            en: "3 · Speaking 30",
          },
          body: {
            ar: "خمسة أسئلة ببنى البرنامج تسجلها وتستمع لها وتصلح تعثرك.",
            en: "Five questions with program structures, recorded, listened to, stumbles fixed.",
          },
          nodeIndex: 2,
          payload: "30 pts",
        },
        {
          title: {
            ar: "4 · نظام 10 (System 10)",
            en: "4 · System 10",
          },
          body: {
            ar: "نظام استمرارية بجرعات صغيرة وقاعدة حد أدنى للأيام الصعبة.",
            en: "A continuity system in small doses with a minimum rule for hard days.",
          },
          nodeIndex: 3,
          payload: "10 pts",
        },
        {
          title: {
            ar: "5 · خطوة تالية (Next Step)",
            en: "5 · Next step",
          },
          body: {
            ar: "نتيجتك تحدد أضعف مهارة وخطوتك العملية التالية بلا جلد ذات.",
            en: "Your score identifies the weakest skill and practical next step without self-blame.",
          },
          nodeIndex: 4,
          payload: "Next ✓",
        },
      ],
    },
  };
