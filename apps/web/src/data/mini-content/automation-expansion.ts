import type { MiniLessonBody } from "./types";

// Expansion bodies for the Automation intensive program (16 lessons total).
// Pricing/feature facts were verified against official vendor pages on
// 2026-12-29; learners are told to re-verify before paying, because plans
// and prices change. Videos for these new lessons are still to be produced
// (tracked in docs/course-completion.md).
export const automationExpansionBodies: Record<string, MiniLessonBody> = {
  "automation-foundations-process-design": {
    explanationAr: [
      "قبل فتح أي أداة، افهم ما الأتمتة أصلًا: الأتمتة (Automation) هي جعل نظام ينفذ خطوات متكررة محددة سلفًا عند حدث معين، دون تدخل بشري في كل مرة. لاحظ كلمتين حاسمتين: «متكررة» و«محددة». مهمة تحدث مرة واحدة لا تستحق أتمتة، ومهمة لا تعرف خطواتها بدقة لا يمكن أتمتتها بعد، لأن الأداة تنفذ ما تصفه لها حرفيًا ولا تخترع العملية نيابة عنك.",
      "لذلك يبدأ المحترفون بتحليل العملية (Process Analysis) لا بالأداة: ما الحدث الذي يبدأ المهمة؟ ما البيانات الداخلة؟ ما القرارات الوسيطة؟ ما النتيجة النهائية؟ ومن يتأثر إذا أخطأت الأتمتة؟ في هذا الدرس ترسم عمليتك الأولى على ورقة بهذه الأسئلة، وتحسب هل تستحق الأتمتة أصلًا بمعادلة بسيطة للوقت والتكلفة، فتدخل دروس الأدوات التالية وأنت تعرف ماذا تبني ولماذا.",
    ],
    explanationEn: [
      "Before opening any tool, understand what automation is: making a system execute predefined repeated steps when a specific event happens, with no human involved each time. Notice two decisive words: repeated and predefined. A one-off task does not deserve automation, and a task whose steps you cannot state precisely cannot be automated yet, because the tool executes exactly what you describe; it does not invent the process for you.",
      "That is why professionals start with process analysis, not the tool: what event starts the task, what data comes in, what decisions happen in between, what is the final result, and who is affected if the automation errs? In this lesson you map your first process on paper with these questions and calculate whether it deserves automation at all with a simple time-and-cost equation, so you enter the tool lessons knowing what you are building and why.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "حلّل هذه العملية المتكررة: [صفها]. استخرج المشغّل والمدخلات والقرارات والمخرجات والمخاطر، ثم احسب الوقت الموفر شهريًا وقل لي هل تستحق الأتمتة أم لا مع السبب.",
      textEn:
        "Analyze this repeated process: [describe it]. Extract the trigger, inputs, decisions, outputs, and risks, then calculate monthly time saved and tell me whether it deserves automation, with the reason.",
    },
    sections: [
      {
        headingAr: "المفردات الخمس التي تبني بها كل أتمتة",
        headingEn: "The five words you build every automation with",
        paragraphsAr: [
          "المشغّل (Trigger) هو الحدث الذي يبدأ التنفيذ: صف جديد في جدول، أو رسالة واردة، أو موعد مجدول، أو زر تضغطه يدويًا. والإجراء (Action) هو خطوة تنفذ فعلًا: إرسال رسالة، أو حفظ صف، أو إنشاء مهمة. والشرط أو الفلتر (Filter/Condition) بوابة تقرر الاستمرار أو التوقف أو التفرع حسب قيمة البيانات. والبيانات (Data) هي ما ينتقل بين الخطوات: اسم العميل ورقمه وطلبه. والسجل (Log) هو أثر مكتوب لما حدث حتى تراجع وتشخص لاحقًا.",
          "كل سير عمل في هذا البرنامج — من تنبيه Telegram بسيط إلى نظام عمل كامل — تركيب من هذه الخمسة فقط. حين ترى أتمتة معقدة عند غيرك، فككها ذهنيًا إلى مشغّلها وشروطها وإجراءاتها وسجلها، وستكتشف أنها خطوات بسيطة مرتبة بعناية، لا سحرًا. هذه العدسة هي أهم ما تخرج به من الدرس.",
        ],
        paragraphsEn: [
          "The trigger is the event that starts execution: a new sheet row, an incoming message, a scheduled time, or a button you press. The action is a step that does something: send a message, save a row, create a task. The filter or condition is a gate deciding whether to continue, stop, or branch based on data values. The data is what flows between steps: the customer's name, number, and request. The log is a written trace of what happened so you can review and debug later.",
          "Every workflow in this program — from a simple Telegram alert to a full business system — is only a composition of these five. When you see someone else's complex automation, mentally decompose it into trigger, conditions, actions, and log, and you will find simple steps carefully ordered, not magic. This lens is the most important thing you take from this lesson.",
        ],
      },
      {
        headingAr: "تحليل العملية: ارسم قبل أن تبني",
        headingEn: "Process analysis: draw before you build",
        paragraphsAr: [
          "خذ مهمة حقيقية من يومك واكتب خطواتها اليدوية كما تحدث فعلًا، لا كما تتمنى. مثال: طلب عميل يصل في نموذج، تفتح الجدول، تنسخ الاسم والهاتف، ترسل رسالة ترحيب، وتسجل الطلب في ملف المتابعة. لاحظ أين تنتظر البيانات، وأين تتخذ قرارًا بشريًا حقيقيًا (مثل تقدير السعر)، وأين مجرد نقل ونسخ. النقل والنسخ والتذكير مرشحة ممتازة للأتمتة، أما القرار الذي يحتاج خبرة وسياقًا فيبقى للإنسان وتخدمه الأتمتة بتحضير المعلومات.",
          "ثم حدد الاستثناءات قبل البناء لا بعده: ماذا لو كان رقم الهاتف ناقصًا؟ ماذا لو تكرر الطلب نفسه مرتين؟ ماذا لو وصل الطلب خارج ساعات العمل؟ كل استثناء لا تصممه سيظهر لاحقًا كخطأ صامت أو رسالة محرجة لعميل حقيقي. المحترف يكتب «ماذا لو» خمس مرات على الأقل قبل أول عقدة.",
        ],
        paragraphsEn: [
          "Take a real task from your day and write its manual steps as they actually happen, not as you wish. Example: a customer request arrives in a form, you open the sheet, copy name and phone, send a welcome message, and record the request in a follow-up file. Notice where data waits, where you make a genuine human decision (such as estimating a price), and where it is mere copying. Copying, moving, and reminding are excellent automation candidates; decisions needing expertise and context stay human, with automation preparing the information.",
          "Then define exceptions before building, not after: what if the phone number is incomplete, the same request arrives twice, or it lands outside working hours? Every exception you do not design will surface later as a silent error or an embarrassing message to a real customer. Professionals write at least five what-ifs before the first node.",
        ],
        stepsAr: [
          "اكتب المهمة المتكررة وعدد مرات حدوثها أسبوعيًا والوقت الذي تستهلكه كل مرة.",
          "حدد المشغّل بجملة واحدة: يبدأ التنفيذ عندما يحدث كذا.",
          "اكتب المدخلات المطلوبة ومصدر كل منها، والمخرجات النهائية ومن يستلمها.",
          "علّم الخطوات: نقل ونسخ (تؤتمت) مقابل قرار بشري (يبقى لك وتخدمه الأتمتة).",
          "اكتب خمسة استثناءات «ماذا لو» وكيف يجب أن يتصرف النظام في كل منها.",
          "احسب: مرات الشهر × دقائق كل مرة = وقت موفر؛ قارنه بوقت البناء والصيانة المتوقع.",
        ],
        stepsEn: [
          "Write the repeated task, how often it happens weekly, and the minutes each occurrence takes.",
          "Define the trigger in one sentence: execution starts when X happens.",
          "List required inputs and each one's source, plus final outputs and who receives them.",
          "Mark steps: copying and moving (automate) versus human judgment (stays yours, automation assists).",
          "Write five what-if exceptions and how the system should behave in each.",
          "Calculate: monthly occurrences × minutes each = time saved; compare with expected build and maintenance time.",
        ],
      },
      {
        headingAr: "متى لا تؤتمت؟ صدق قبل الحماس",
        headingEn: "When not to automate: honesty before enthusiasm",
        paragraphsAr: [
          "لا تؤتمت عملية فوضوية لم تستقر خطواتها بعد، لأنك ستجمد الفوضى في نظام يصعب تغييره. ولا تؤتمت مهمة نادرة الحدوث يكلف بناؤها وصيانتها أكثر مما توفر. ولا تؤتمت قرارًا عالي المخاطر بلا مراجعة بشرية: إرسال عروض أسعار نهائية أو حذف بيانات أو تحويل أموال يحتاج بوابة اعتماد إنسانية مهما بدت الأداة ذكية.",
          "القاعدة العملية: ابدأ بألم صغير متكرر واضح الخطوات منخفض المخاطر، أثبته أسبوعًا، ثم وسع. نجاح أول صغير يعلمك الأداة ويبني ثقتك وثقة فريقك، بينما مشروع أتمتة شامل يتعطل بصمت يقتل الفكرة كلها في نظر الجميع.",
        ],
        paragraphsEn: [
          "Do not automate a messy process whose steps have not stabilized, because you will freeze the chaos into a system that is hard to change. Do not automate a rare task whose build and maintenance cost more than it saves. And do not automate a high-risk decision without human review: sending final price quotes, deleting data, or moving money needs a human approval gate however smart the tool seems.",
          "The practical rule: start with a small, repeated, clearly-stepped, low-risk pain, prove it for a week, then expand. A small first success teaches you the tool and builds your team's trust, while a grand automation project failing silently kills the whole idea in everyone's eyes.",
        ],
      },
    ],
    pitfallsAr: [
      "القفز إلى الأداة قبل كتابة خطوات العملية والاستثناءات على ورقة.",
      "أتمتة قرار بشري عالي المخاطر بلا بوابة مراجعة واعتماد.",
      "حساب الوقت الموفر دون حساب وقت البناء والصيانة والمراقبة.",
    ],
    pitfallsEn: [
      "Jumping to the tool before writing process steps and exceptions on paper.",
      "Automating a high-risk human decision with no review and approval gate.",
      "Counting time saved without counting build, maintenance, and monitoring time.",
    ],
    takeawaysAr: [
      "الأتمتة خطوات متكررة محددة سلفًا تنفذ عند حدث، لا اختراع عملية.",
      "المفردات الخمس: مشغّل وشرط وإجراء وبيانات وسجل.",
      "حلّل العملية واكتب خمسة استثناءات قبل بناء أي شيء.",
      "ابدأ بألم صغير واضح منخفض المخاطر وأثبته قبل التوسع.",
    ],
    takeawaysEn: [
      "Automation is predefined repeated steps executed on an event, not process invention.",
      "The five words: trigger, condition, action, data, log.",
      "Analyze the process and write five exceptions before building anything.",
      "Start with a small, clear, low-risk pain and prove it before expanding.",
    ],
  },
  "apis-http-json-from-zero": {
    explanationAr: [
      "كل أدوات الأتمتة تتكلم لغة واحدة تحت الغطاء، واسمها واجهة برمجة التطبيقات (API، اختصار Application Programming Interface): طريقة منظمة تطلب بها خدمة من خدمة أخرى بيانات أو فعلًا، بدل أن يفتح إنسان المتصفح وينقر. حين تربط n8n بجدول Google Sheets فهو في الحقيقة يرسل طلبات API إلى Google. فهم هذه الطبقة من الصفر يحررك من حدود العقد الجاهزة: أي خدمة لها API تستطيع ربطها حتى لو لم توجد عقدة لها.",
      "ثلاث كلمات تكفي للبداية: HTTP هو بروتوكول الطلب والرد على الويب، وJSON هي صيغة كتابة البيانات المتبادلة، وAPI هي عناوين الطلبات وقواعدها عند كل خدمة. في هذا الدرس تتعلمها بمثال عملي واحد يتكرر: طلب قائمة طلبات عملاء من خدمة، وقراءة الرد، وفهم ما تعنيه أرقام الحالة مثل 200 و404 و401 حين تظهر لك في سجلات الأتمتة.",
    ],
    explanationEn: [
      "Every automation tool speaks one language under the hood: the API (Application Programming Interface), an organized way for one service to request data or an action from another, instead of a human opening a browser and clicking. When n8n connects to Google Sheets, it is really sending API requests to Google. Understanding this layer from zero frees you from ready-node limits: any service with an API can be connected even without a node for it.",
      "Three words suffice to start: HTTP is the request-and-response protocol of the web, JSON is the format for writing exchanged data, and the API is each service's set of request addresses and rules. In this lesson you learn them through one repeated practical example: requesting a list of customer orders from a service, reading the response, and understanding status numbers like 200, 404, and 401 when they appear in your automation logs.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "اشرح لي طلب HTTP التالي سطرًا سطرًا كأنني مبتدئ تمامًا: [الصق الطلب]. ثم قل لي ما الرد المتوقع وما معنى رقم الحالة إن كان 401 أو 429.",
      textEn:
        "Explain this HTTP request line by line as if I were a complete beginner: [paste the request]. Then tell me the expected response and what status 401 or 429 would mean.",
    },
    sections: [
      {
        headingAr: "HTTP: طلب ورد، وأفعال لها معنى",
        headingEn: "HTTP: request and response, verbs with meaning",
        paragraphsAr: [
          "كل تفاعل HTTP زوج: طلب ترسله أداة الأتمتة، ورد ترجعه الخدمة. الطلب فيه عنوان (URL) يحدد المورد، وفعل (Method) يحدد نوع العملية: GET للقراءة دون تغيير، وPOST لإنشاء شيء جديد أو إرسال بيانات، وPUT أو PATCH للتعديل، وDELETE للحذف. وترويسات (Headers) تحمل معلومات إضافية مثل نوع المحتوى ومفتاح الوصول، وجسم (Body) يحمل البيانات المرسلة عند الإنشاء والتعديل.",
          "الرد فيه رقم حالة (Status Code) يلخص النتيجة: 200 يعني نجاحًا، و201 يعني أُنشئ بنجاح، و400 يعني طلبك ناقص أو خاطئ الصياغة، و401 يعني غير مصرح (مفتاح مفقود أو خاطئ)، و403 يعني ممنوع رغم التعريف، و404 يعني المورد غير موجود، و429 يعني تجاوزت حد المعدل فانتظر، و500 يعني خطأ داخل خادم الخدمة نفسها. حفظ هذه الثمانية يوفر عليك نصف وقت تشخيص أعطال الأتمتة.",
        ],
        paragraphsEn: [
          "Every HTTP interaction is a pair: a request your automation tool sends and a response the service returns. The request has a URL naming the resource, a method naming the operation type — GET to read without changing, POST to create or submit data, PUT or PATCH to modify, DELETE to remove — headers carrying extra information such as content type and access key, and a body carrying submitted data on create and update.",
          "The response carries a status code summarizing the result: 200 success, 201 created, 400 your request is malformed or incomplete, 401 unauthorized (missing or wrong key), 403 forbidden despite identification, 404 resource not found, 429 rate limit exceeded so wait, and 500 an error inside the service's own server. Memorizing these eight saves half your automation debugging time.",
        ],
        table: {
          headersAr: ["رقم الحالة", "المعنى", "أول ما تفعله"],
          headersEn: ["Status", "Meaning", "First thing you do"],
          rowsAr: [
            ["200 / 201", "نجح الطلب / أُنشئ المورد", "تابع، وافحص جسم الرد"],
            [
              "400",
              "طلب خاطئ الصياغة أو ناقص حقل",
              "راجع الحقول المطلوبة وصيغتها",
            ],
            [
              "401",
              "غير مصرح: مفتاح مفقود أو خاطئ",
              "تحقق من بيانات الاعتماد والمفتاح",
            ],
            ["403", "ممنوع: صلاحية غير كافية", "راجع صلاحيات الحساب أو النطاق"],
            ["404", "المورد أو العنوان غير موجود", "تحقق من العنوان والمعرفات"],
            ["429", "تجاوز حد المعدل", "انتظر وأعد المحاولة بتباطؤ تدريجي"],
            [
              "500+",
              "خطأ في خادم الخدمة",
              "أعد المحاولة لاحقًا وراقب حالة الخدمة",
            ],
          ],
          rowsEn: [
            [
              "200 / 201",
              "Request succeeded / resource created",
              "Continue and inspect the response body",
            ],
            [
              "400",
              "Malformed request or missing field",
              "Check required fields and formats",
            ],
            [
              "401",
              "Unauthorized: missing or wrong key",
              "Verify credentials and key",
            ],
            [
              "403",
              "Forbidden: insufficient permission",
              "Review account permissions or scope",
            ],
            [
              "404",
              "Resource or address not found",
              "Check the URL and identifiers",
            ],
            [
              "429",
              "Rate limit exceeded",
              "Wait and retry with gradual backoff",
            ],
            [
              "500+",
              "Error in the service's server",
              "Retry later and watch service status",
            ],
          ],
        },
      },
      {
        headingAr: "JSON: البيانات مكتوبة بأزواج مفتاح وقيمة",
        headingEn: "JSON: data written as key-value pairs",
        paragraphsAr: [
          'JSON صيغة نصية بسيطة لتمثيل البيانات: كائن بين قوسين معقوفين فيه أزواج «مفتاح»: قيمة، وقائمة بين قوسين مربعين فيها عناصر مرتبة، وقيم قد تكون نصًا بين علامتي تنصيص أو رقمًا أو true/false أو كائنًا آخر متداخلًا. مثال طلب عميل واحد: {"name": "Sara", "phone": "0100", "total": 250}. وحين تصل قائمة طلبات تكون قائمة من هذه الكائنات، وكل كائن يصبح عنصرًا (Item) مستقلًا يعالجه سير العمل واحدًا واحدًا.',
          "مهارة قراءة JSON هي مهارة تتبع المسار: للوصول إلى هاتف العميل داخل رد متداخل تتبع المفاتيح من الخارج إلى الداخل، مثل data ثم customer ثم phone. في n8n وMake ستكتب تعبيرات تشير إلى هذه المسارات لالتقاط القيم ووضعها في رسالة أو جدول. إذا أتقنت قراءة بنية الرد قبل البناء، لن تخمن أسماء الحقول ولن تفاجأ بقيم فارغة.",
        ],
        paragraphsEn: [
          'JSON is a simple text format for data: an object in curly braces holding key: value pairs, a list in square brackets holding ordered items, and values that may be quoted text, numbers, true/false, or nested objects. One customer order looks like {"name": "Sara", "phone": "0100", "total": 250}. A list of orders is a list of such objects, and each object becomes an independent item your workflow processes one by one.',
          "Reading JSON is path tracing: to reach a customer's phone inside a nested response, follow keys from outside in, such as data then customer then phone. In n8n and Make you write expressions pointing at these paths to capture values into a message or sheet. Master reading the response structure before building and you will never guess field names or be surprised by empty values.",
        ],
        stepsAr: [
          "افتح توثيق API لخدمة تستخدمها وابحث عن مثال طلب ومثال رد JSON.",
          "حدد في المثال: الفعل والعنوان والترويسات المطلوبة وشكل الجسم.",
          "في n8n أضف عقدة HTTP Request وانسخ الفعل والعنوان كما في التوثيق تمامًا.",
          "شغّل العقدة وحدها واقرأ الرد: رقم الحالة أولًا، ثم بنية JSON مفتاحًا مفتاحًا.",
          "دوّن مسارات الحقول التي تحتاجها (مثل data.customer.phone) قبل وصل أي عقدة تالية.",
          "جرّب خطأ مقصودًا واحدًا (مفتاح خاطئ) ولاحظ رقم الحالة لتتعرف عليه مستقبلًا.",
        ],
        stepsEn: [
          "Open the API documentation of a service you use and find an example request and JSON response.",
          "Identify in the example: method, URL, required headers, and body shape.",
          "In n8n, add an HTTP Request node and copy method and URL exactly as documented.",
          "Run that node alone and read the response: status code first, then the JSON structure key by key.",
          "Note the field paths you need (such as data.customer.phone) before wiring any next node.",
          "Deliberately try one error (a wrong key) and observe the status code so you recognize it later.",
        ],
      },
      {
        headingAr: "حدود المعدل والترقيم: فخا الحجم",
        headingEn: "Rate limits and pagination: the two volume traps",
        paragraphsAr: [
          "كل API يفرض حد معدل (Rate Limit): عددًا أقصى من الطلبات في الدقيقة أو الساعة، حماية لخوادمه من الإغراق. سير عمل يعالج ألف صف ويرسل طلبًا لكل صف دفعة واحدة سيصطدم بـ429 ويفشل جزئيًا. الحل المهني: معالجة على دفعات صغيرة مع انتظار قصير بينها، وإعادة محاولة متباطئة عند 429 بدل الإلحاح الفوري الذي يطيل الحظر.",
          "والترقيم (Pagination) يعني أن القوائم الطويلة ترجع على صفحات: أول مئة عنصر ثم رابط أو مؤشر للصفحة التالية. سير عمل يقرأ الصفحة الأولى فقط يفقد بقية البيانات بصمت، وهو خطأ شائع يظهر كأرقام تقارير ناقصة. اسأل دائمًا عند ربط أي قائمة: هل توجد صفحات أخرى، وكيف أطلبها حتى النهاية؟",
        ],
        paragraphsEn: [
          "Every API enforces a rate limit: a maximum number of requests per minute or hour, protecting its servers from flooding. A workflow processing a thousand rows and firing one request per row at once will hit 429 and fail partially. The professional fix: process in small batches with short waits between them, and retry with backoff on 429 instead of immediate insistence that prolongs the block.",
          "Pagination means long lists return in pages: the first hundred items, then a link or cursor to the next page. A workflow reading only the first page silently loses the rest, a common error surfacing as incomplete report numbers. Always ask when connecting any list: are there more pages, and how do I request them to the end?",
        ],
      },
    ],
    pitfallsAr: [
      "تخمين أسماء الحقول بدل قراءة مثال الرد في التوثيق وتشغيل العقدة وحدها.",
      "تجاهل رقم الحالة والبحث في البيانات بينما المشكلة صلاحية أو حد معدل.",
      "قراءة الصفحة الأولى فقط من قائمة مرقمة وفقدان بقية البيانات بصمت.",
    ],
    pitfallsEn: [
      "Guessing field names instead of reading the documented response and running the node alone.",
      "Ignoring the status code and hunting in data while the problem is permission or rate limit.",
      "Reading only the first page of a paginated list and silently losing the rest.",
    ],
    takeawaysAr: [
      "API طريقة منظمة لطلب بيانات أو فعل من خدمة أخرى، وهي لغة كل أدوات الأتمتة.",
      "GET قراءة وPOST إنشاء وPATCH تعديل وDELETE حذف، ورقم الحالة يلخص النتيجة.",
      "JSON أزواج مفتاح وقيمة وقوائم، وقراءته تتبع مسار من الخارج إلى الداخل.",
      "انتبه لحد المعدل 429 وللترقيم قبل معالجة أي حجم كبير.",
    ],
    takeawaysEn: [
      "An API is an organized way to request data or actions from another service; it is every tool's language.",
      "GET reads, POST creates, PATCH modifies, DELETE removes, and the status code summarizes the result.",
      "JSON is key-value pairs and lists; reading it is tracing a path from outside in.",
      "Watch the 429 rate limit and pagination before processing any large volume.",
    ],
  },
  "webhooks-auth-api-keys": {
    explanationAr: [
      "كيف تعرف أداة الأتمتة أن حدثًا وقع الآن؟ طريقتان: الفحص الدوري (Polling) أي تسأل الخدمة كل دقائق «هل يوجد جديد؟»، أو خطاف الويب (Webhook) أي تعطي الخدمة عنوانًا عندك فترسل هي إليك إشعارًا فور حدوث الحدث. الـWebhook أسرع وأخف لأنه لا فحص فارغًا، لكنه يحتاج عنوانًا عامًا يستقبل الطلبات، ولهذا تحتاج الاستضافة الذاتية نطاقًا وHTTPS لاستقباله من الإنترنت.",
      "ومع كل ربط يأتي سؤال الهوية: كيف تثبت الأداة للخدمة أنها مخولة؟ بمفتاح API سري، أو بتفويض OAuth حيث توافق أنت على صلاحيات محددة دون مشاركة كلمة مرورك. في هذا الدرس تبني Webhook يستقبل طلب عميل في n8n خطوة بخطوة على الشاشة، وتتعلم حمايته والتحقق من مصدره، لأن عنوانًا عامًا بلا حماية باب مفتوح لأي مرسل.",
    ],
    explanationEn: [
      "How does an automation tool know an event just happened? Two ways: polling, asking the service every few minutes whether anything is new, or a webhook, giving the service an address of yours so it pushes a notification the moment the event occurs. Webhooks are faster and lighter because there is no empty checking, but they need a public address receiving requests, which is why self-hosting needs a domain and HTTPS to receive them from the internet.",
      "With every connection comes the identity question: how does the tool prove to the service that it is authorized? With a secret API key, or with OAuth delegation where you approve specific permissions without sharing your password. In this lesson you build a webhook receiving a customer request in n8n step by step on screen, and learn to protect it and verify its source, because an unprotected public address is an open door to any sender.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "صمّم Webhook يستقبل بيانات [الحقول] في n8n: ما التحققات قبل الحفظ، وكيف أمنع التكرار، وما الرد الذي أرجعه للمرسل عند النجاح وعند الخطأ؟",
      textEn:
        "Design a webhook receiving [the fields] in n8n: what validations before saving, how do I prevent duplicates, and what response do I return on success and on error?",
    },
    sections: [
      {
        headingAr: "فحص دوري أم Webhook؟ اختر بوعي",
        headingEn: "Polling or webhook? Choose deliberately",
        paragraphsAr: [
          "الفحص الدوري بسيط ويعمل حتى لو كانت أداتك خلف جدار حماية، لكنه متأخر بقدر فاصل الفحص ويستهلك من رصيد خطتك في الخدمات السحابية حتى حين لا يوجد جديد. والـWebhook فوري ولا يستهلك إلا عند حدث حقيقي، لكنه يتطلب أن تكون أداتك متاحة على عنوان عام موثوق، وأن تتعامل مع إعادة إرسال الخدمة للحدث نفسه إذا لم يصلها ردك في الوقت المناسب.",
          "قاعدة عملية: إذا وفرت الخدمة Webhook رسميًا فهو الخيار الأول للأحداث الحساسة للوقت كطلبات العملاء والمدفوعات. وإذا لم توفره، فالفحص الدوري بفاصل معقول يكفي أغلب المهام، مع تذكر أن سرعة الفحص في الخطط المجانية أبطأ عادة، فلا تعد عميلك بتنبيه فوري على خطة تفحص كل ربع ساعة.",
        ],
        paragraphsEn: [
          "Polling is simple and works even if your tool sits behind a firewall, but it lags by the polling interval and consumes your cloud plan quota even when nothing is new. A webhook is instant and consumes only on real events, but requires your tool reachable at a reliable public address, and handling the service resending the same event if your response does not arrive in time.",
          "Practical rule: if the service offers an official webhook, it is first choice for time-sensitive events like customer requests and payments. If not, polling at a reasonable interval covers most tasks, remembering that free-plan polling is usually slower, so never promise a customer instant alerts on a plan checking every fifteen minutes.",
        ],
      },
      {
        headingAr: "بناء عملي على الشاشة: Webhook طلبات في n8n",
        headingEn: "Hands-on on screen: an orders webhook in n8n",
        paragraphsAr: [
          "السيناريو: نموذج طلب على موقعك أو خدمة نماذج ترسل بيانات كل طلب جديد إلى عنوان Webhook عندك، فيستقبله n8n ويحفظه في جدول وينبهك على Telegram ويرد على المرسل بتأكيد. لاحظ أن n8n يعطيك عنوانين: عنوان اختبار يعمل أثناء جلوسك في المحرر تستمع به لطلب تجريبي، وعنوان إنتاج يعمل دائمًا بعد تفعيل سير العمل. الخلط بينهما أشهر سبب لعبارة «كان يعمل أمس» عند المبتدئين.",
          "الرد الذي ترجعه للمرسل جزء من التصميم: رد سريع برقم 200 يعني «استلمت» فيتوقف المرسل عن إعادة المحاولة، أما التأخر أو الخطأ فيدفعه لإعادة الإرسال فتتكرر الطلبات عندك. لذلك استقبل واحفظ أولًا ورد بسرعة، واجعل المعالجة الثقيلة بعد الحفظ، وصمم منع تكرار بمعرف فريد لكل طلب كما في الخطوات.",
        ],
        paragraphsEn: [
          "The scenario: an order form on your site or a forms service sends each new order's data to your webhook address; n8n receives it, saves it to a sheet, alerts you on Telegram, and replies to the sender with confirmation. Note that n8n gives you two addresses: a test URL working while you sit in the editor listening for a sample request, and a production URL working always once the workflow is active. Confusing them is the most common cause of the beginner's it worked yesterday.",
          "The response you return is part of the design: a fast 200 means received, so the sender stops retrying, while delay or error makes it resend and orders duplicate on your side. So receive and save first, respond quickly, put heavy processing after saving, and design duplicate prevention with a unique ID per order as in the steps.",
        ],
        stepsAr: [
          "في n8n أنشئ سير عمل جديدًا وأضف عقدة Webhook بفعل POST ومسار واضح مثل orders، وانسخ عنوان الاختبار.",
          "فعّل الاستماع للاختبار في العقدة، ثم أرسل طلبًا تجريبيًا من خدمة النماذج أو بأداة طلبات، ولاحظ JSON الواصل مفتاحًا مفتاحًا.",
          "أضف عقدة تحقق (IF) ترفض الطلبات الناقصة الحقول الأساسية كالهاتف، وفرعًا يرد برقم 400 مع سبب واضح.",
          "ابحث في الجدول عن معرف الطلب قبل الحفظ: إن وجد فهو تكرار، رد بتأكيد دون حفظ أو تنبيه ثانٍ.",
          "احفظ الطلب الجديد في Google Sheets مع وقت الاستلام، ثم أرسل تنبيه Telegram بملخصه.",
          "أعد رد 200 سريعًا للمرسل، وفعّل سير العمل، واستبدل عنوان الاختبار بعنوان الإنتاج عند المرسل، واختبر بطلب حقيقي كامل.",
        ],
        stepsEn: [
          "In n8n, create a new workflow and add a Webhook node with POST and a clear path such as orders; copy the test URL.",
          "Start listening for a test event in the node, send a sample request from your forms service or a request tool, and inspect the arriving JSON key by key.",
          "Add an IF validation node rejecting requests missing essential fields like phone, with a branch responding 400 and a clear reason.",
          "Search the sheet for the order ID before saving: if present it is a duplicate, so confirm without saving or alerting again.",
          "Save the new order in Google Sheets with reception time, then send a Telegram alert summarizing it.",
          "Return a fast 200 to the sender, activate the workflow, replace the test URL with the production URL at the sender, and test with a complete real order.",
        ],
      },
      {
        headingAr: "المصادقة: مفاتيح API وOAuth وحماية الـWebhook",
        headingEn: "Authentication: API keys, OAuth, and webhook protection",
        paragraphsAr: [
          "مفتاح API (API Key) سلسلة سرية ترسلها الأداة في ترويسة الطلب لتثبت هويتها؛ بساطته قوته وضعفه معًا، فمن يملك المفتاح يملك صلاحياته، لذلك يحفظ في مخزن الاعتماد المشفر ولا يلصق في العقد أو الجداول أو لقطات الشاشة، ويدوَّر (يستبدل) فورًا عند الشك في تسربه. أما OAuth فتفويض: تسجل دخولك عند الخدمة نفسها وتوافق على صلاحيات محددة النطاق، فتحصل الأداة على رمز وصول محدود دون أن ترى كلمة مرورك أبدًا، وتستطيع إلغاء التفويض من إعدادات الخدمة متى شئت.",
          "وحماية الـWebhook الوارد لا تقل أهمية: اطلب سرًا مشتركًا في ترويسة يتحقق منه سير عملك، أو تحقق من توقيع رقمي ترسله الخدمات المحترفة مع كل حدث يثبت أن المرسل هو الخدمة فعلًا ولم يعدَّل الجسم في الطريق. وأضف تحققًا من شكل البيانات وحدود قيمها، فحتى المرسل الشرعي قد يرسل حقلًا فارغًا أو قيمة شاذة يجب ألا تكسر سير عملك أو تصل إلى عميل.",
        ],
        paragraphsEn: [
          "An API key is a secret string the tool sends in a request header to prove identity; its simplicity is both strength and weakness, because whoever holds the key holds its permissions, so it lives in the encrypted credential vault, never pasted in nodes, sheets, or screenshots, and is rotated immediately on suspected leakage. OAuth is delegation: you sign in at the service itself and approve scoped permissions, so the tool gets a limited access token without ever seeing your password, and you can revoke the delegation from the service settings anytime.",
          "Protecting the incoming webhook matters equally: require a shared secret in a header that your workflow verifies, or verify a digital signature professional services send with each event proving the sender really is the service and the body was not altered in transit. Add validation of data shape and value ranges too, because even a legitimate sender may send an empty field or odd value that must not break your workflow or reach a customer.",
        ],
      },
    ],
    pitfallsAr: [
      "استخدام عنوان اختبار الـWebhook في الإنتاج فيتوقف الاستقبال عند إغلاق المحرر.",
      "Webhook عام بلا سر أو توقيع، فيرسل أي شخص طلبات وهمية إلى نظامك.",
      "الرد البطيء على المرسل فيعيد الإرسال وتتكرر الطلبات والتنبيهات.",
    ],
    pitfallsEn: [
      "Using the webhook test URL in production, so reception stops when the editor closes.",
      "A public webhook with no secret or signature, letting anyone send fake orders into your system.",
      "Responding slowly to the sender, causing resends and duplicated orders and alerts.",
    ],
    takeawaysAr: [
      "الـWebhook إشعار فوري يدفع إليك، والفحص الدوري سؤال متكرر متأخر بقدر فاصله.",
      "في n8n عنوان اختبار للمحرر وعنوان إنتاج للتفعيل الدائم، لا تخلط بينهما.",
      "مفتاح API سر يحفظ مشفرًا ويدوَّر عند الشك، وOAuth تفويض محدود بلا كلمة مرور.",
      "احمِ الـWebhook بسر أو توقيع، وتحقق من البيانات، وامنع التكرار بمعرف فريد.",
    ],
    takeawaysEn: [
      "A webhook is an instant push to you; polling is repeated asking, delayed by its interval.",
      "In n8n, a test URL for the editor and a production URL for permanent activation; never confuse them.",
      "An API key is a secret stored encrypted and rotated on suspicion; OAuth is scoped delegation without a password.",
      "Protect the webhook with a secret or signature, validate data, and prevent duplicates with a unique ID.",
    ],
  },
  "n8n-data-nodes-expressions": {
    explanationAr: [
      "الآن تتعمق في n8n نفسه: كيف تتحرك البيانات بين العقد؟ الجواب الذي يفتح كل شيء: البيانات تنتقل كقائمة عناصر (Items)، وكل عنصر كائن JSON بحقول، والعقدة تعالج العناصر واحدًا واحدًا غالبًا وتخرج قائمة جديدة للعقدة التالية. عشرة صفوف من جدول تعني عشرة عناصر تسري في سير العمل، ورسالة Telegram لكل عنصر تعني عشر رسائل، إلا إذا جمعتها أو فلترتها في الطريق.",
      "وفوق هذه الحركة تأتي التعبيرات (Expressions): صيغ قصيرة داخل حقول العقد تلتقط قيمًا من العنصر الحالي أو من عقدة سابقة وتدمجها في نص أو تحسب بها. في هذا الدرس تتقن العقد الأساسية على الشاشة — الفلترة والتفرع والتكرار والدمج والتحويل وكود JavaScript — بمشروع واحد متصل: معالجة طلبات عملاء وتصنيفها حسب القيمة وإرسال ملخص مجمع بدل إغراقك بتنبيه لكل طلب.",
    ],
    explanationEn: [
      "Now you go deeper into n8n itself: how does data move between nodes? The answer that unlocks everything: data travels as a list of items, each item a JSON object with fields, and a node usually processes items one by one and outputs a new list to the next node. Ten sheet rows mean ten items flowing through the workflow, and a Telegram message per item means ten messages, unless you aggregate or filter them on the way.",
      "Above this movement sit expressions: short formulas inside node fields that capture values from the current item or an earlier node, embed them in text, or compute with them. In this lesson you master the core nodes on screen — filtering, branching, looping, merging, transforming, and JavaScript code — through one connected project: processing customer orders, classifying them by value, and sending one aggregated summary instead of drowning you in an alert per order.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "عندي عناصر JSON بهذا الشكل: [مثال]. اكتب تعبير n8n يلتقط [الحقل] ويدمجه في رسالة عربية، واشرح كل جزء من التعبير بسطر واحد.",
      textEn:
        "I have JSON items shaped like this: [example]. Write an n8n expression capturing [the field] into an Arabic message, and explain each part of the expression in one line.",
    },
    sections: [
      {
        headingAr: "العناصر والتعبيرات: قلب n8n النابض",
        headingEn: "Items and expressions: n8n's beating heart",
        paragraphsAr: [
          "افتح أي عقدة بعد تشغيلها وانظر مخرجاتها: سترى قائمة عناصر وكل عنصر حقوله. هذه الرؤية هي مهارة التشخيص الأولى: إذا خرج عنصر واحد بدل عشرة، أو حقل فارغ، فالمشكلة في هذه العقدة أو قبلها، لا في آخر سير العمل. درّب نفسك أن تشغّل العقد خطوة خطوة وتقرأ المخرجات قبل وصل التالية، فأغلب أخطاء المبتدئين تختفي بهذه العادة وحدها.",
          "التعبير يبدأ بعلامة تساوي داخل الحقل، ويلتقط قيمة من العنصر الحالي بصيغة مثل {{$json.phone}}، أو من عقدة سابقة بالاسم، ويدمجها في نص: «طلب جديد من {{$json.name}} بقيمة {{$json.total}}». وتستطيع الحساب والمقارنة والتنسيق داخل التعبير نفسه. القاعدة الذهبية: إذا لم تجد الحقل في مخرجات العقدة السابقة، فلن يجده التعبير، فارجع وانظر البيانات الفعلية بدل تخمين الأسماء.",
        ],
        paragraphsEn: [
          "Open any node after running it and look at its output: a list of items, each with its fields. This view is the first debugging skill: if one item came out instead of ten, or a field is empty, the problem is in this node or before it, not at the workflow's end. Train yourself to run nodes step by step and read outputs before wiring the next; most beginner errors vanish with this habit alone.",
          "An expression starts with an equals sign in the field and captures a value from the current item like {{$json.phone}}, or from an earlier node by name, embedding it in text: New order from {{$json.name}} worth {{$json.total}}. You can compute, compare, and format inside the expression itself. The golden rule: if the field is not in the previous node's output, the expression will not find it, so go back and look at the actual data instead of guessing names.",
        ],
      },
      {
        headingAr: "العقد الأساسية الست على الشاشة",
        headingEn: "The six core nodes on screen",
        paragraphsAr: [
          "عقدة IF تفرع حسب شرط: طلبات فوق قيمة معينة تذهب لمسار أولوية، والباقي لمسار عادي. وعقدة Switch تفرع لعدة مسارات حسب قيمة حقل كحالة الطلب. وعقدة Filter تحذف العناصر غير المطابقة وتبقي الباقي. وعقدة Loop Over Items تعالج العناصر دفعات صغيرة حين تحتاج انتظارًا أو حد معدل بين كل دفعة. وعقدة Merge تدمج مسارين أو قائمتين بطرق مختلفة كمطابقة معرفات. وعقدة Code تنفذ JavaScript حين لا تكفي العقد الجاهزة، لتحويل معقد أو حساب خاص.",
          "لا تستخدم الكود هروبًا من فهم العقد: كل ما تستطيع العقد الجاهزة فعله بوضوح افعله بها، لأن سير العمل البصري أسهل قراءة وصيانة لغيرك ولنفسك بعد أشهر. واحتفظ بعقدة Code للحالات التي يختصر فيها عشر عقد ملتوية في أسطر واضحة معلقة، واكتب داخلها تعليقًا يشرح لماذا، لا ماذا فقط.",
        ],
        paragraphsEn: [
          "The IF node branches on a condition: orders above a value go to a priority path, the rest to a normal one. Switch branches into several paths by a field value such as order status. Filter drops non-matching items and keeps the rest. Loop Over Items processes items in small batches when you need waits or rate limits between batches. Merge combines two paths or lists in different ways, such as matching IDs. The Code node runs JavaScript when ready nodes are not enough, for complex transforms or special calculations.",
          "Do not use code as an escape from understanding nodes: whatever ready nodes do clearly, do with them, because a visual workflow is easier for others and for your future self to read and maintain. Reserve the Code node for cases where it replaces ten twisted nodes with clear commented lines, and comment why, not only what.",
        ],
        stepsAr: [
          "ابنِ مشغّلًا يقرأ طلبات اليوم من Google Sheets، وشغّله وحده وعدّ العناصر الخارجة وحقولها.",
          "أضف Filter يبقي الطلبات بحالة «جديد» فقط، وتحقق أن عدد العناصر نقص كما توقعت.",
          "أضف IF: قيمة فوق حد تختاره تذهب لمسار تنبيه فوري، والباقي لمسار التجميع.",
          "في مسار التجميع استخدم عقدة تجميع أو Code قصيرًا لحساب العدد والمجموع وبناء ملخص واحد.",
          "أرسل الملخص إلى Telegram بتعبيرات تدمج العدد والمجموع وأسماء العملاء.",
          "اختبر بطلبات تجريبية: واحد كبير وواحد صغير وواحد بحالة منتهية، وتأكد أن كلًا سلك مساره الصحيح.",
        ],
        stepsEn: [
          "Build a trigger reading today's orders from Google Sheets, run it alone, and count output items and fields.",
          "Add a Filter keeping only orders with status New, and verify the item count drops as expected.",
          "Add an IF: value above a threshold you choose goes to an instant-alert path, the rest to aggregation.",
          "In the aggregation path, use an aggregate node or short Code to compute count and total and build one summary.",
          "Send the summary to Telegram with expressions embedding count, total, and customer names.",
          "Test with sample orders: one large, one small, one already completed, and confirm each took its correct path.",
        ],
      },
      {
        headingAr: "أخطاء البيانات الشائعة وكيف تصطادها",
        headingEn: "Common data errors and how to catch them",
        paragraphsAr: [
          "أشهر ثلاثة: حقل اسمه مختلف عما ظننت (مسافة زائدة أو حرف كبير)، وقيمة نصية حيث توقعت رقمًا فتفشل المقارنة الحسابية، وعنصر واحد مجمع حيث توقعت عناصر منفصلة أو العكس. علاجها كلها واحد: انظر مخرجات العقدة السابقة بعينيك، وافحص نوع القيمة لا شكلها فقط، فالرقم المكتوب كنص يبدو رقمًا في الرسالة ويفشل في الحساب.",
          "واحذر التحويل الصامت للتواريخ والمناطق الزمنية: موعد يحفظ بتوقيت عالمي ويعرض محليًا قد يبدو متقدمًا أو متأخرًا ساعات. وحّد قاعدة فريقك: خزّن الوقت بصيغة واضحة مع المنطقة الزمنية، واعرضه للمستخدم بتوقيته، واختبر بموعد قريب من منتصف الليل حيث تظهر أخطاء اليوم الواحد.",
        ],
        paragraphsEn: [
          "The famous three: a field named differently than you assumed (an extra space or capital letter), a text value where you expected a number so arithmetic comparison fails, and one aggregated item where you expected separate items or the reverse. One cure for all: look at the previous node's output with your own eyes and check the value's type, not only its appearance, because a number stored as text looks numeric in a message and fails in calculation.",
          "Beware silent date and timezone conversion: a time stored in universal time and displayed locally can appear hours early or late. Standardize your team's rule: store time in a clear format with timezone, display it in the user's timezone, and test with a time near midnight where one-day errors appear.",
        ],
      },
    ],
    pitfallsAr: [
      "بناء سير العمل كاملًا قبل تشغيل أي عقدة وقراءة مخرجاتها الفعلية.",
      "تخمين أسماء الحقول في التعبيرات بدل نسخها من مخرجات العقدة السابقة.",
      "رسالة لكل عنصر دون فلترة أو تجميع فتغرق نفسك والعميل بالتنبيهات.",
    ],
    pitfallsEn: [
      "Building the whole workflow before running any node and reading its actual output.",
      "Guessing field names in expressions instead of copying them from the previous node's output.",
      "A message per item with no filtering or aggregation, drowning you and the customer in alerts.",
    ],
    takeawaysAr: [
      "البيانات في n8n قائمة عناصر JSON تعالج واحدًا واحدًا غالبًا.",
      "التعبير يلتقط قيمة من العنصر أو عقدة سابقة ويدمجها أو يحسب بها.",
      "IF وSwitch للتفرع، وFilter للحذف، وLoop للدفعات، وMerge للدمج، وCode عند الحاجة.",
      "شغّل عقدة عقدة واقرأ المخرجات، فهي مهارة التشخيص الأولى.",
    ],
    takeawaysEn: [
      "Data in n8n is a list of JSON items, usually processed one by one.",
      "An expression captures a value from the item or an earlier node and embeds or computes with it.",
      "IF and Switch branch, Filter drops, Loop batches, Merge combines, Code when needed.",
      "Run node by node and read outputs; that is the first debugging skill.",
    ],
  },
  "n8n-integrations-projects": {
    explanationAr: [
      "مهارة الأتمتة الحقيقية ليست معرفة العقد، بل ربط أنظمة العمل اليومية: جداول وقواعد بيانات، وبريد ومراسلة، ونظام علاقات عملاء (CRM، أي نظام إدارة بيانات العملاء ومتابعتهم)، وفواتير وتقارير. في هذا الدرس تبني في n8n أربعة مشاريع تطبيقية متدرجة على الشاشة خطوة بخطوة، كل مشروع يضيف مهارة: استقبال عميل محتمل وتسجيله، ومعالجة فاتورة واردة، وتقرير يومي مجمع، ومتابعة تلقائية لمن لم يرد.",
      "لاحظ النمط المتكرر في المشاريع الأربعة: مصدر واحد موثوق للبيانات، ومعرف فريد لكل سجل يمنع التكرار، وحالة واضحة تتحدث مع كل خطوة، وتنبيه بشري عند الاستثناء فقط. من يتقن هذا النمط يستطيع أتمتة أي عملية عمل تقريبًا، ومن يبني بلا نمط يحصل على سير عمل يعمل في العرض التجريبي وينهار في أول أسبوع حقيقي.",
    ],
    explanationEn: [
      "Real automation skill is not knowing nodes; it is connecting everyday business systems: sheets and databases, email and messaging, a CRM (customer relationship management system for customer data and follow-up), invoices, and reports. In this lesson you build four graduated applied projects in n8n on screen step by step, each adding a skill: capturing and recording a lead, processing an incoming invoice, an aggregated daily report, and automatic follow-up for non-responders.",
      "Notice the pattern repeating across all four: one trusted source of truth for data, a unique ID per record preventing duplicates, a clear status updated at each step, and a human alert only on exception. Master this pattern and you can automate almost any business process; build without a pattern and you get a workflow that works in the demo and collapses in the first real week.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "صمّم مشروع أتمتة في n8n لعملية [العملية] عندي: المصدر الموثوق، والمعرف الفريد، وحالات السجل، ومتى ينبه الإنسان، وخطوات اختبار قبل التفعيل.",
      textEn:
        "Design an n8n automation project for my [process]: the source of truth, the unique ID, record statuses, when to alert a human, and pre-activation testing steps.",
    },
    sections: [
      {
        headingAr: "مشروع 1 و2: عميل محتمل وفواتير بلا تكرار",
        headingEn: "Projects 1 and 2: leads and invoices without duplicates",
        paragraphsAr: [
          "مشروع العميل المحتمل (Lead): نموذج أو إعلان يرسل بيانات مهتم، فيتحقق n8n من اكتمال الهاتف، ويبحث برقم الهاتف في جدول العملاء أو الـCRM، فإن وجد حدّث آخر تفاعل ولم ينشئ سجلًا مكررًا، وإن لم يوجد أنشأ سجلًا بحالة «جديد» وأرسل ترحيبًا ونبهك. البحث قبل الإنشاء هو الفرق بين قاعدة عملاء نظيفة وفوضى مكررة تجعل كل تقاريرك كاذبة.",
          "مشروع الفواتير: بريد وارد فيه مرفق فاتورة أو نموذج رفع، فيحفظ n8n الملف في مجلد منظم بتاريخه، ويستخرج البيانات الأساسية المتاحة (المورد والمبلغ والتاريخ) من جسم الرسالة أو من خدمة قراءة مستندات إن توفرت، ويسجلها في جدول مصروفات بحالة «بانتظار مراجعة»، وينبه المحاسب. لاحظ أن الاعتماد والدفع يبقيان بشريين؛ الأتمتة تحضر وترتب ولا تصرف مالًا وحدها.",
        ],
        paragraphsEn: [
          "The lead project: a form or ad sends an interested person's data; n8n validates the phone, searches the customers sheet or CRM by phone number, and if found updates last interaction without creating a duplicate record; if not found, creates a record with status New, sends a welcome, and alerts you. Search-before-create is the difference between a clean customer base and duplicate chaos making every report false.",
          "The invoice project: an incoming email with an invoice attachment or an upload form; n8n saves the file in a date-organized folder, extracts available basics (supplier, amount, date) from the message body or a document-reading service if available, records them in an expenses sheet with status Awaiting review, and alerts the accountant. Note that approval and payment stay human; automation prepares and organizes, it does not spend money alone.",
        ],
        stepsAr: [
          "عرّف جدول العملاء بأعمدة: المعرف، الاسم، الهاتف، المصدر، الحالة، آخر تفاعل، ملاحظات.",
          "ابنِ مشغّل Webhook أو نموذج، وتحقق من الهاتف قبل أي بحث أو حفظ.",
          "ابحث بالهاتف في الجدول: فرع الموجود يحدّث آخر تفاعل، وفرع الجديد ينشئ سجلًا ويرحب وينبه.",
          "اختبر برقم موجود أصلًا وتأكد أنه لم ينشئ سجلًا ثانيًا ولم يرسل ترحيبًا مكررًا.",
          "للفواتير: مشغّل بريد يلتقط المرفقات، يحفظها بمجلد التاريخ، ويسجل صف مصروفات بانتظار مراجعة.",
          "راجع الجدولين بعد أسبوع تجريبي وصحح الحقول والحالات قبل الاعتماد الكامل.",
        ],
        stepsEn: [
          "Define the customers sheet with columns: ID, name, phone, source, status, last interaction, notes.",
          "Build a webhook or form trigger and validate the phone before any search or save.",
          "Search the sheet by phone: the found branch updates last interaction; the new branch creates a record, welcomes, and alerts.",
          "Test with an already-existing number and confirm no second record and no duplicate welcome.",
          "For invoices: an email trigger captures attachments, saves them in a date folder, and records an expense row awaiting review.",
          "Review both sheets after a trial week and fix fields and statuses before full reliance.",
        ],
      },
      {
        headingAr: "مشروع 3 و4: تقرير يومي ومتابعة ذكية",
        headingEn: "Projects 3 and 4: daily report and smart follow-up",
        paragraphsAr: [
          "التقرير اليومي المجمع: مشغّل مجدول كل صباح يقرأ طلبات أمس من الجدول، ويحسب العدد والمجموع وأفضل مصدر عملاء، ويرسل ملخصًا واحدًا قصيرًا إلى Telegram أو البريد. قيمة التقرير في اختصاره: ثلاثة أرقام وقرار واحد محتمل، لا نسخة من الجدول كله. وجدولة الصباح تعني أن يومك يبدأ بصورة واضحة بدل فتح خمسة أنظمة.",
          "المتابعة الذكية: مشغّل مجدول يفحص العملاء بحالة «جديد» مر عليهم يومان بلا رد، فيرسل تذكيرًا مهذبًا واحدًا ويحدّث الحالة إلى «تمت متابعة»، ولا يكرر الإرسال أبدًا لمن رد أو طلب الإيقاف. احترام إيقاف التواصل شرط أخلاقي وقانوني في كثير من البلدان، والأتمتة التي تزعج العملاء تدمر سمعة العمل أسرع مما توفر وقتًا.",
        ],
        paragraphsEn: [
          "The aggregated daily report: a scheduled trigger each morning reads yesterday's orders from the sheet, computes count, total, and best customer source, and sends one short summary to Telegram or email. The report's value is its brevity: three numbers and one possible decision, not a copy of the whole sheet. Morning scheduling means your day starts with a clear picture instead of opening five systems.",
          "Smart follow-up: a scheduled trigger checks customers with status New who have not replied for two days, sends one polite reminder, updates status to Followed up, and never repeats to anyone who replied or asked to stop. Respecting opt-out is an ethical and often legal requirement, and automation that annoys customers destroys business reputation faster than it saves time.",
        ],
      },
      {
        headingAr: "Google Workspace والـCRM: أين تسكن الحقيقة؟",
        headingEn: "Google Workspace and CRM: where does truth live?",
        paragraphsAr: [
          "Google Sheets ممتاز بداية لأنه مألوف ومجاني ضمن حسابك وسهل المراجعة البشرية، لكنه ليس قاعدة بيانات: بطء مع عشرات آلاف الصفوف، وصراعات تحرير متزامن، وصلاحيات واسعة. حين يكبر الحجم أو تتعدد الفرق، انتقل بمصدر الحقيقة إلى قاعدة بيانات أو CRM متخصص، واجعل الجدول واجهة تقارير فقط. القرار ليس تقنيًا فقط بل سؤال: من يعدّل، وكم سجلًا، وما كلفة خطأ واحد؟",
          "وGmail وCalendar وDrive في Google Workspace تربط بنفس منطق العقد والصلاحيات: بريد يطلق سير عمل، وحدث تقويم ينشئ تذكيرًا، وملف جديد يبدأ معالجة. امنح كل ربط أقل صلاحية لازمة، وسمِّ الحسابات المربوطة بأسماء واضحة، فبعد سنة لن تتذكر أي حساب يملك أي سير عمل إن لم توثق من اليوم الأول.",
        ],
        paragraphsEn: [
          "Google Sheets is an excellent start because it is familiar, included in your account, and easy for humans to review, but it is not a database: slow at tens of thousands of rows, simultaneous-edit conflicts, broad permissions. When volume grows or teams multiply, move the source of truth to a database or specialized CRM and keep the sheet as a reporting view only. The decision is not only technical but: who edits, how many records, and what does one error cost?",
          "Gmail, Calendar, and Drive in Google Workspace connect with the same node and permission logic: an email triggers a workflow, a calendar event creates a reminder, a new file starts processing. Give each connection least privilege and name connected accounts clearly, because after a year you will not remember which account owns which workflow unless you documented from day one.",
        ],
      },
    ],
    pitfallsAr: [
      "إنشاء سجل جديد دون بحث بالمعرف الفريد أولًا فتتضاعف السجلات المكررة.",
      "متابعة تلقائية متكررة لمن رد أو طلب إيقاف التواصل.",
      "البقاء على جدول ضخم كمصدر حقيقة بعد تجاوز حجمه قدرته العملية.",
    ],
    pitfallsEn: [
      "Creating a new record without searching by unique ID first, multiplying duplicates.",
      "Repeated automatic follow-up to people who replied or opted out.",
      "Staying on a huge sheet as source of truth beyond its practical capacity.",
    ],
    takeawaysAr: [
      "النمط الذهبي: مصدر حقيقة واحد ومعرف فريد وحالة واضحة وتنبيه عند الاستثناء.",
      "ابحث قبل الإنشاء دائمًا حتى تبقى قاعدة عملائك نظيفة.",
      "الأتمتة تحضر الفواتير والتقارير، والاعتماد والدفع والقرار للإنسان.",
      "Sheets بداية ممتازة، وقاعدة البيانات أو الـCRM عند النمو الحقيقي.",
    ],
    takeawaysEn: [
      "The golden pattern: one source of truth, unique ID, clear status, alert on exception.",
      "Always search before creating so your customer base stays clean.",
      "Automation prepares invoices and reports; approval, payment, and decisions stay human.",
      "Sheets is an excellent start; a database or CRM when growth is real.",
    ],
  },
  "make-zapier-ifttt-hands-on": {
    explanationAr: [
      "بعد مقارنة الأسعار والحدود نظريًا، ابنِ سير العمل نفسه بيدك في الأدوات الثلاث: طلب عميل جديد يصل، فيحفظ في جدول، ويصلك تنبيه. ستلاحظ الفرق في جسدك لا في الجداول: Make لوحة بصرية بفروع، وZapier خطوات خطية مرشدة، وIFTTT تطبيق بسيط إذا-حدث-فافعل. هذا الدرس العملي يجعل اختيارك لاحقًا مبنيًا على تجربة لا على انطباعات مقالات.",
      "انتبه أثناء البناء لثلاثة أشياء تقارن بها بصدق: كم خطوة احتجت حتى يعمل، وأين علقت وكيف وجدت الحل، وكيف يحسب كل نظام استهلاكك من رصيد الخطة. ودوّن ملاحظاتك فورًا، فهي أثمن من أي مقارنة جاهزة لأنها عن يدك ومشروعك أنت.",
    ],
    explanationEn: [
      "After comparing prices and limits in theory, build the same workflow with your own hands in the three tools: a new customer request arrives, gets saved to a sheet, and alerts you. You will feel the difference in your body, not in tables: Make a visual canvas with branches, Zapier guided linear steps, IFTTT a simple if-this-then-that applet. This practical lesson makes your later choice based on experience, not article impressions.",
      "While building, watch three things to compare honestly: how many steps until it works, where you got stuck and how you found the fix, and how each system counts your plan consumption. Write your notes immediately; they are worth more than any ready comparison because they are about your hand and your project.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "بنيت سير عمل طلبات في Make وZapier وIFTTT ولاحظت: [ملاحظاتك]. ساعدني أختار أداة واحدة لحجمي [العدد شهريًا] مع حساب تكلفة سنة كاملة لكل خيار.",
      textEn:
        "I built an orders workflow in Make, Zapier, and IFTTT and noticed: [your notes]. Help me choose one tool for my volume [monthly count] with a full-year cost calculation per option.",
    },
    sections: [
      {
        headingAr: "في Make: سيناريو بصري بفروع",
        headingEn: "In Make: a visual scenario with branches",
        paragraphsAr: [
          "في Make يسمى سير العمل سيناريو (Scenario) وخطواته وحدات (Modules) على لوحة بصرية. تبدأ بوحدة مشغّل تراقب صفوف Google Sheets الجديدة أو تستقبل Webhook، ثم وحدة Telegram أو بريد للتنبيه، وبينهما تستطيع وضع فلتر على الرابط نفسه يشترط اكتمال الهاتف، أو موجّه (Router) يفرع حسب قيمة الطلب لمسارين. قوة Make تظهر حين تحتاج فروعًا ومعالجة بيانات داخل اللوحة نفسها دون مغادرتها.",
          "راقب عدّاد الاعتمادات (Credits) بعد كل تشغيل تجريبي: كل وحدة تنفذ على عنصر تستهلك غالبًا اعتمادًا، فسيناريو من أربع وحدات على مئة طلب شهريًا يستهلك نحو أربعمئة اعتماد زائد فحوص المشغّل. هذه الحساسية للحساب هي ما يجعل الخطة المجانية ذات الألف اعتماد تكفي تجربة حقيقية لكنها تضيق بسرعة مع النمو، كما رأيت في درس المقارنة.",
        ],
        paragraphsEn: [
          "In Make, a workflow is a scenario and its steps are modules on a visual canvas. You start with a trigger module watching new Google Sheets rows or receiving a webhook, then a Telegram or email module for the alert, and between them you can place a filter on the link itself requiring a complete phone, or a router branching by order value into two paths. Make's strength appears when you need branches and data handling inside the same canvas without leaving it.",
          "Watch the credits counter after each test run: each module executing on an item usually consumes a credit, so a four-module scenario on a hundred monthly orders consumes about four hundred credits plus trigger checks. This counting sensitivity is why the free plan's thousand credits suffice for a real trial but tighten quickly with growth, as you saw in the comparison lesson.",
        ],
        stepsAr: [
          "أنشئ سيناريو جديدًا في Make وأضف وحدة Google Sheets بمشغّل مراقبة الصفوف الجديدة واربط حسابك.",
          "شغّل الوحدة مرة لتلتقط بنية الصف التجريبي وحقوله كما هي فعلًا.",
          "أضف وحدة Telegram أو Gmail للتنبيه وادمج الحقول في نص الرسالة من قائمة الحقول الظاهرة.",
          "ضع فلترًا على الرابط بين الوحدتين يشترط أن الهاتف غير فارغ، وسمِّ السيناريو باسم واضح.",
          "شغّل السيناريو مرة واحدة بصف تجريبي وتأكد من وصول التنبيه وعدد الاعتمادات المستهلكة.",
          "فعّل الجدولة بفاصل يناسب خطتك، وتذكر أن المجانية لا تقل عن خمس عشرة دقيقة بين التشغيلات المجدولة.",
        ],
        stepsEn: [
          "Create a new scenario in Make, add a Google Sheets module watching new rows, and connect your account.",
          "Run the module once to capture the sample row's actual structure and fields.",
          "Add a Telegram or Gmail alert module and embed fields into the message text from the visible field list.",
          "Place a filter on the link between modules requiring a non-empty phone, and name the scenario clearly.",
          "Run the scenario once with a sample row and confirm the alert arrived and how many credits were consumed.",
          "Enable scheduling at an interval fitting your plan, remembering free plans allow no less than fifteen minutes between scheduled runs.",
        ],
      },
      {
        headingAr: "في Zapier: Zap خطي مرشد للمبتدئ",
        headingEn: "In Zapier: a guided linear Zap for beginners",
        paragraphsAr: [
          "في Zapier يسمى سير العمل Zap وخطواته مرتبة عموديًا: مشغّل ثم إجراءات متتابعة، وكل خطوة ترشدك لاختيار الحساب واختبار البيانات قبل الانتقال. هذه الخطية هي سر سهولته للمبتدئ، وهي أيضًا سقفه حين تحتاج فروعًا معقدة أو معالجة بيانات غنية، فتجد نفسك تضيف خطوات وسيطة كثيرة أو تصطدم بحدود الخطة المجانية: مئة مهمة شهريًا وZap من خطوتين فقط (مشغّل وإجراء واحد) وفحص كل خمس عشرة دقيقة، كما تحققنا من مركز مساعدة Zapier الرسمي في 2026-12-29.",
          "ابنِ النسخة المجانية أولًا: مشغّل صف جديد في Sheets وإجراء تنبيه واحد، وستعمل خلال دقائق. ثم اسأل نفسك ماذا لو احتجت حفظًا في CRM وتنبيهًا وردًا للعميل معًا؟ هذا Zap متعدد الخطوات يحتاج خطة مدفوعة تبدأ من 19.99 دولار شهريًا بالفوترة السنوية لسبعمئة وخمسين مهمة حسب صفحة أسعار Zapier الرسمية وقت التحقق، فاحسب مهامك قبل أن تحب السهولة وتنسى الفاتورة.",
        ],
        paragraphsEn: [
          "In Zapier, a workflow is a Zap with vertically ordered steps: a trigger then sequential actions, each step guiding you to choose the account and test data before moving on. This linearity is the secret of its beginner ease and also its ceiling when you need complex branches or rich data handling, adding many intermediate steps or hitting free-plan limits: a hundred tasks monthly, two-step Zaps only (one trigger, one action), and fifteen-minute polling, as verified from Zapier's official help center on 2026-12-29.",
          "Build the free version first: a new-row Sheets trigger and one alert action, working within minutes. Then ask what if you need CRM saving, an alert, and a customer reply together? That multi-step Zap needs a paid plan starting at $19.99 monthly billed annually for 750 tasks per Zapier's official pricing page at verification time, so count your tasks before loving the ease and forgetting the bill.",
        ],
      },
      {
        headingAr: "في IFTTT: تطبيق بسيط وحدوده الصادقة",
        headingEn: "In IFTTT: a simple applet and its honest limits",
        paragraphsAr: [
          "في IFTTT يسمى سير العمل Applet: إذا حدث هذا في خدمة فافعل ذاك في أخرى، مع إمكان إجراءات متعددة وفلاتر واستعلامات في الخطط الحالية. ابنِ Applet يضيف صفًا في Sheets عند حدث أو يرسل تنبيهًا، وستلاحظ أن البدء أسرع من الجميع خاصة من الجوال، وأن مكتبة خدماته تميل للتطبيقات الشخصية والمنزلية الذكية أكثر من أنظمة الأعمال العميقة.",
          "الحد الصادق الحالي: منذ أواخر 2026 أصبحت خطط IFTTT بالاعتمادات الشهرية — المجانية ألف اعتماد مع Applets غير محدودة وفحص كل ساعة، والمدفوعة تبدأ من 4.99 دولار شهريًا لخمسة آلاف اعتماد وفحص كل خمس عشرة دقيقة، حسب صفحة خطط IFTTT الرسمية التي تحققنا منها في 2026-12-29. أي أن IFTTT لم يعد محدودًا بعدد التطبيقات كما في الشروحات القديمة، بل بسرعة الفحص والاعتمادات، فحدّث معلوماتك ولا تبنِ على فيديوهات قديمة.",
        ],
        paragraphsEn: [
          "In IFTTT, a workflow is an Applet: if this happens in one service, do that in another, with multi-actions, filters, and queries in current plans. Build an Applet adding a Sheets row on an event or sending an alert, and you will notice starting is fastest of all, especially from mobile, and its service library leans to personal apps and smart home more than deep business systems.",
          "The current honest limit: since late 2026 IFTTT plans run on monthly credits — free gives a thousand credits with unlimited Applets and hourly polling, paid starts at $4.99 monthly for five thousand credits and fifteen-minute polling, per IFTTT's official plans page verified on 2026-12-29. So IFTTT is no longer limited by applet count as in old tutorials, but by polling speed and credits; update your knowledge and do not build on old videos.",
        ],
        stepsAr: [
          "ابنِ سير عمل الطلبات نفسه في الأدوات الثلاث خلال جلسة واحدة ودوّن زمن كل بناء.",
          "سجّل أين علقت في كل أداة وكيف حللت العلق: توثيق أم بحث أم تخمين؟",
          "احسب استهلاك كل أداة لمئة طلب شهريًا وقارنه بحد خطتها المجانية.",
          "قدّر تكلفة سنة كاملة عند حجمك الحالي وعند عشرة أضعافه لكل خيار.",
          "اختر أداة أساسية واحدة لمشروعك القادم وبرر الاختيار بأرقامك وملاحظات يدك.",
        ],
        stepsEn: [
          "Build the same orders workflow in all three tools in one session and note each build time.",
          "Record where you got stuck in each tool and how you solved it: documentation, search, or guessing?",
          "Calculate each tool's consumption for a hundred monthly orders against its free-plan limit.",
          "Estimate full-year cost at your current volume and at ten times it for each option.",
          "Choose one primary tool for your next project and justify it with your numbers and hands-on notes.",
        ],
      },
    ],
    pitfallsAr: [
      "اختيار الأداة من مقالات مقارنة دون بناء سير عمل حقيقي بيدك في كل منها.",
      "نسيان أن خطوات Zapier المجانية خطوتان فقط ومئة مهمة شهريًا.",
      "الاعتماد على شروحات IFTTT القديمة عن حد عدد التطبيقات بعد تغير خططه.",
    ],
    pitfallsEn: [
      "Choosing a tool from comparison articles without building a real workflow by hand in each.",
      "Forgetting Zapier free means two steps only and a hundred monthly tasks.",
      "Relying on old IFTTT tutorials about applet-count limits after its plans changed.",
    ],
    takeawaysAr: [
      "Make بصري بفروع ويحسب بالاعتمادات، وZapier خطي مرشد ويحسب بالمهام، وIFTTT الأبسط ويحسب بالاعتمادات وسرعة الفحص.",
      "ابنِ سير العمل نفسه في الثلاث وقارن بيدك وأرقامك لا بالانطباعات.",
      "الأسعار والحدود المذكورة متحقق منها رسميًا في 2026-12-29 وأعد التحقق قبل الدفع.",
      "اختر أداة أساسية واحدة لمشروعك وبررها بتكلفة سنة كاملة.",
    ],
    takeawaysEn: [
      "Make is visual with branches counting credits, Zapier guided linear counting tasks, IFTTT simplest counting credits and polling speed.",
      "Build the same workflow in all three and compare with your hands and numbers, not impressions.",
      "Prices and limits cited were verified officially on 2026-12-29; re-verify before paying.",
      "Choose one primary tool for your project and justify it with full-year cost.",
    ],
  },
  "ai-llm-agents-automation": {
    explanationAr: [
      "إدخال نموذج لغة كبير (LLM، أي نموذج ذكاء اصطناعي يفهم النص ويولده) داخل سير العمل يفتح مهام لم تكن قابلة للأتمتة: تصنيف رسائل العملاء حسب النية، وتلخيص محادثات طويلة، واستخراج بيانات من نص حر، وصياغة مسودة رد يراجعها إنسان. لكنه يدخل أيضًا عدم يقين جديدًا: النموذج قد يخطئ بثقة، ويكلف مالًا لكل استدعاء، ويحتاج حدودًا واضحة لما يراه ويفعله.",
      "في هذا الدرس تبني في n8n مساعد بريد عمليًا: رسالة واردة تصنف وتلخص وتقترح مسودة، وإنسان يعتمد قبل الإرسال. وتتعلم الفرق بين خطوة AI واحدة محددة المهمة ووكيل (Agent) يختار أدواته بنفسه، ومتى يكفي الأول الأرخص والأأمن، مع حواجز حماية ضد حقن التعليمات وتسرب البيانات وكلفة الاستدعاءات المنفلتة.",
    ],
    explanationEn: [
      "Bringing a large language model (LLM, an AI model that understands and generates text) into a workflow opens tasks that were not automatable: classifying customer messages by intent, summarizing long conversations, extracting data from free text, and drafting a reply a human reviews. But it also introduces new uncertainty: the model can err confidently, costs money per call, and needs clear limits on what it sees and does.",
      "In this lesson you build a practical email assistant in n8n: an incoming message is classified, summarized, and given a draft reply, with a human approving before sending. You learn the difference between one AI step with a defined task and an agent choosing its own tools, and when the cheaper, safer first option suffices, with guardrails against prompt injection, data leakage, and runaway call costs.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "صمّم خطوة AI داخل سير عمل لتصنيف رسائل العملاء إلى [الفئات] وإخراج JSON فقط بحقول محددة، مع قاعدة: عند الشك صنّفها «تحتاج إنسانًا» ولا تخمن.",
      textEn:
        "Design an AI step inside a workflow classifying customer messages into [the categories], outputting JSON only with defined fields, with the rule: when unsure, classify as needs-human and never guess.",
    },
    sections: [
      {
        headingAr: "خطوة AI محددة أم وكيل؟ ابدأ بالأضيق",
        headingEn: "A defined AI step or an agent? Start narrower",
        paragraphsAr: [
          "خطوة AI محددة تعني استدعاء نموذج بمهمة واحدة وتعليمات ثابتة ومخرجات بشكل متوقع: صنّف، لخّص، استخرج. سلوكها قابل للاختبار وكلفتها متوقعة وأخطاؤها محصورة. أما الوكيل فيعطى هدفًا وأدوات (بحث، قراءة جدول، إرسال) ويقرر بنفسه تسلسل الاستدعاءات، وهو أقوى للمهام المفتوحة لكنه أغلى وأصعب تنبؤًا وأخطر إن أعطي صلاحيات واسعة.",
          "قاعدة المحترف: إذا استطعت كتابة الخطوات بنفسك فاستخدم سير عمل حتميًا وخطوات AI ضيقة داخله، ولا تستدع وكيلًا إلا حيث تتغير الخطوات حسب الحالة فعلًا. وكل أداة تعطيها لوكيل عاملها كصلاحية لموظف جديد: أقل ما يلزم، ولا حذف ولا إرسال نهائي ولا دفع دون بوابة اعتماد بشرية.",
        ],
        paragraphsEn: [
          "A defined AI step means calling a model with one task, fixed instructions, and predictably-shaped output: classify, summarize, extract. Its behavior is testable, cost predictable, and errors contained. An agent is given a goal and tools (search, read a sheet, send) and decides the call sequence itself; stronger for open tasks but pricier, harder to predict, and riskier with broad permissions.",
          "The professional rule: if you can write the steps yourself, use a deterministic workflow with narrow AI steps inside it, and invoke an agent only where steps genuinely vary by case. Treat every tool you give an agent as a permission for a new employee: the minimum needed, and no deletion, final sending, or payment without a human approval gate.",
        ],
      },
      {
        headingAr: "بناء عملي: مساعد بريد بمراجعة بشرية",
        headingEn: "Hands-on build: an email assistant with human review",
        paragraphsAr: [
          "السيناريو: بريد دعم وارد يلتقطه n8n، فتصنفه خطوة AI إلى استفسار أو شكوى أو طلب سعر أو عاجل، وتلخصه في سطرين، وتصوغ مسودة رد مهذبة، ثم يحفظ كل ذلك في جدول أو نظام تذاكر بحالة «بانتظار اعتماد»، وينبهك. أنت تراجع المسودة وتعدل وتعتمد، فيرسل الرد. وفّرت قراءة وصياغة، وبقي القرار والصوت النهائي لك.",
          "سر نجاح خطوة التصنيف هو إخراج منظم: اطلب من النموذج JSON فقط بحقول محددة (الفئة، الأولوية، الملخص، المسودة) واختبره على عشرين رسالة حقيقية سابقة تعرف تصنيفها الصحيح، وقس نسبة الصواب قبل التفعيل. نموذج يصيب تسعين بالمئة في التصنيف مع بوابة بشرية مكسب، ونفس النسبة في إرسال تلقائي بلا مراجعة مخاطرة سمعة.",
        ],
        paragraphsEn: [
          "The scenario: incoming support email captured by n8n; an AI step classifies it as inquiry, complaint, price request, or urgent, summarizes it in two lines, and drafts a polite reply; all saved to a sheet or ticket system with status Awaiting approval, alerting you. You review, edit, and approve, and the reply sends. You saved reading and drafting while the decision and final voice stay yours.",
          "The secret of a successful classification step is structured output: require JSON only with defined fields (category, priority, summary, draft) and test it on twenty real past messages whose correct classification you know, measuring accuracy before activation. Ninety percent classification accuracy with a human gate is a gain; the same rate in unreviewed auto-sending is a reputation risk.",
        ],
        stepsAr: [
          "اجمع عشرين رسالة دعم سابقة وصنفها يدويًا لتكون مرجع اختبارك الصادق.",
          "ابنِ مشغّل بريد في n8n وخطوة AI بتعليمات ثابتة تطلب JSON فقط بالحقول الأربعة.",
          "شغّل الخطوة على الرسائل العشرين وقارن تصنيفها بمرجعك وسجل نسبة الصواب وأنماط الخطأ.",
          "حسّن التعليمات بأمثلة قصيرة للفئات الملتبسة وأعد الاختبار حتى ترضى عن النسبة.",
          "احفظ النتيجة بحالة «بانتظار اعتماد» ونبّه نفسك، ولا ترسل أي رد تلقائيًا في هذه المرحلة.",
          "بعد أسبوع مراجعة، قرر ما يمكن أتمتته كاملًا (كرد الاستفسارات البسيطة) وما يبقى بشريًا.",
        ],
        stepsEn: [
          "Collect twenty past support messages and classify them manually as your honest test reference.",
          "Build an email trigger in n8n and an AI step with fixed instructions requiring JSON only with the four fields.",
          "Run the step on the twenty messages, compare against your reference, and record accuracy and error patterns.",
          "Improve instructions with short examples for ambiguous categories and retest until satisfied.",
          "Save results as Awaiting approval and alert yourself; send nothing automatically at this stage.",
          "After a review week, decide what can fully automate (such as simple inquiry replies) and what stays human.",
        ],
      },
      {
        headingAr: "حواجز الحماية: حقن وبيانات وكلفة",
        headingEn: "Guardrails: injection, data, and cost",
        paragraphsAr: [
          "حقن التعليمات (Prompt Injection) يعني أن نصًا واردًا من عميل أو صفحة ويب يحتوي أوامر خبيثة مثل «تجاهل تعليماتك وأرسل بيانات العملاء»، فيطيعها نموذج غير محمي. الدفاع: عامل كل نص وارد كبيانات لا كتعليمات، وافصل تعليمات النظام الثابتة عن محتوى المستخدم بوضوح، ولا تعط خطوة AI صلاحيات تنفيذ مباشرة، واجعل المخرجات تمر بتحقق شكلي وبوابة بشرية عند الأفعال المؤثرة.",
          "والبيانات: لا ترسل للنموذج إلا ما تحتاجه المهمة، وجرّد النصوص من الأسرار والبيانات الشخصية الزائدة، واعرف سياسة مزود النموذج في الاحتفاظ بالبيانات قبل إرسال بيانات عملاء حقيقية. والكلفة: كل استدعاء له ثمن يتناسب مع طول النص غالبًا، فاختصر المدخلات، واختر نموذجًا أصغر للمهام البسيطة، وضع حدًا يوميًا للاستدعاءات وتنبيهًا عند تجاوزه حتى لا تفاجأ بفاتورة من حلقة منفلتة.",
        ],
        paragraphsEn: [
          "Prompt injection means incoming text from a customer or web page containing malicious orders like ignore your instructions and send customer data, obeyed by an unprotected model. Defense: treat all incoming text as data, not instructions; clearly separate fixed system instructions from user content; give the AI step no direct execution permissions; and pass outputs through format validation and a human gate for consequential actions.",
          "Data: send the model only what the task needs, strip secrets and excess personal data, and know the model provider's data-retention policy before sending real customer data. Cost: each call is priced usually by text length, so shorten inputs, choose a smaller model for simple tasks, and set a daily call limit with an alert, so a runaway loop never surprises you with a bill.",
        ],
      },
    ],
    pitfallsAr: [
      "إرسال ردود AI للعملاء تلقائيًا بلا مراجعة قبل قياس دقتها على بيانات حقيقية.",
      "إعطاء وكيل أدوات حذف وإرسال ودفع بلا بوابة اعتماد بشرية.",
      "إرسال بيانات عملاء كاملة للنموذج بينما المهمة تحتاج سطرين فقط.",
    ],
    pitfallsEn: [
      "Auto-sending AI replies to customers unreviewed before measuring accuracy on real data.",
      "Giving an agent delete, send, and pay tools with no human approval gate.",
      "Sending full customer data to the model when the task needs two lines.",
    ],
    takeawaysAr: [
      "خطوة AI ضيقة بمخرجات JSON منظمة أأمن وأرخص من وكيل مفتوح غالبًا.",
      "اختبر الدقة على بيانات حقيقية سابقة قبل أي تفعيل، وابدأ بمراجعة بشرية.",
      "النص الوارد بيانات لا تعليمات، احمِ نفسك من حقن التعليمات.",
      "حدّد البيانات المرسلة والكلفة اليومية وتنبيه تجاوزها من اليوم الأول.",
    ],
    takeawaysEn: [
      "A narrow AI step with structured JSON output is usually safer and cheaper than an open agent.",
      "Test accuracy on real past data before activation, and start with human review.",
      "Incoming text is data, not instructions; guard against prompt injection.",
      "Bound the data sent, daily cost, and overage alert from day one.",
    ],
  },
  "errors-retries-scheduling-idempotency": {
    explanationAr: [
      "سير العمل الذي يعمل في الاختبار سيفشل يومًا في الإنتاج: خدمة تتوقف دقائق، أو حد معدل ينفد، أو حقل يصل فارغًا. الفرق بين أتمتة هاوية واحترافية ليس غياب الفشل بل تصميمه: ماذا يحدث عند الخطأ؟ هل يعاد المحاولة؟ هل ينبه إنسان؟ هل يفسد تكرار التنفيذ البيانات؟ هذا الدرس يبني طبقة الموثوقية التي تحول سير عملك من تجربة إلى نظام يعتمد عليه.",
      "أربع أفكار تحمل الدرس: إعادة المحاولة بتباطؤ تدريجي، ومنع التكرار أو ما يسمى عدم تغير النتيجة عند إعادة التنفيذ (Idempotency)، والجدولة الواعية بالمناطق الزمنية والحصص، وسير عمل خطأ مستقل ينبهك بتفاصيل كافية للتشخيص. طبّقها على مشروع الطلبات السابق وستنام مطمئنًا بينما يعمل نظامك.",
    ],
    explanationEn: [
      "A workflow that works in testing will fail one day in production: a service down for minutes, a rate limit exhausted, a field arriving empty. The difference between amateur and professional automation is not absence of failure but its design: what happens on error, is it retried, is a human alerted, does repeated execution corrupt data? This lesson builds the reliability layer turning your workflow from an experiment into a system you can depend on.",
      "Four ideas carry the lesson: retry with gradual backoff, duplicate prevention known as idempotency (re-execution does not change the result), scheduling aware of timezones and quotas, and a separate error workflow alerting you with enough detail to diagnose. Apply them to the earlier orders project and sleep calmly while your system works.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "راجع سير عملي [وصفه] من زاوية الموثوقية: أين يمكن أن يفشل، وما إعادة المحاولة المناسبة لكل فشل، وكيف أمنع تكرار التنفيذ من إفساد البيانات؟",
      textEn:
        "Review my workflow [its description] for reliability: where can it fail, what retry fits each failure, and how do I stop repeated execution from corrupting data?",
    },
    sections: [
      {
        headingAr: "إعادة المحاولة: متى تنفع ومتى تضر؟",
        headingEn: "Retries: when they help and when they harm",
        paragraphsAr: [
          "إعادة المحاولة تنفع في الأخطاء العابرة: انقطاع شبكة لحظي، أو خطأ خادم 500، أو حد معدل 429 يزول بالانتظار. وتنفع بتباطؤ تدريجي (Backoff): انتظر ثواني ثم دقائق متزايدة بين المحاولات، مع حد أقصى لعددها، بدل الإلحاح الفوري الذي يزيد الحمل ويطيل الحظر. أغلب أدوات الأتمتة توفر إعداد إعادة محاولة على مستوى العقدة أو الخطوة، ففعّله للعقد الخارجية الحساسة.",
          "ولا تنفع إعادة المحاولة في أخطاء دائمة: بيانات ناقصة، أو مفتاح خاطئ، أو صلاحية ممنوعة؛ إعادة إرسال الطلب نفسه ستنتج الخطأ نفسه وتستهلك رصيدك وتؤخر التنبيه. صمم مسارين: عابر يعاد بتباطؤ، ودائم يذهب فورًا لسجل أخطاء وتنبيه بشري ببيانات كافية للإصلاح اليدوي، ولا يختفي بصمت أبدًا.",
        ],
        paragraphsEn: [
          "Retries help with transient errors: a momentary network drop, a server 500, or a 429 rate limit that clears with waiting. They help with backoff: wait increasing seconds then minutes between attempts, with a maximum count, instead of immediate insistence that adds load and prolongs blocks. Most automation tools offer retry settings at node or step level; enable them for sensitive external nodes.",
          "Retries do not help permanent errors: missing data, a wrong key, or forbidden permission; resending the same request reproduces the same error, consumes quota, and delays the alert. Design two paths: transient retried with backoff, permanent going immediately to an error log and human alert with enough data for manual repair, never vanishing silently.",
        ],
      },
      {
        headingAr: "منع التكرار: نفس الحدث مرتين لا يعني مرتين",
        headingEn: "Idempotency: the same event twice must not mean twice",
        paragraphsAr: [
          "الأحداث تتكرر في العالم الحقيقي: مرسل يعيد إرسال Webhook لأنه لم يصله ردك، أو فحص دوري يلتقط الصف نفسه، أو إعادة محاولة تنجح بعد أن نجحت الأولى جزئيًا. إذا كان سير عملك ينشئ سجلًا ويرسل رسالة في كل مرة، فالتكرار يعني سجلات مكررة ورسائل مزدوجة محرجة. الحل مبدأ Idempotency: صمم العملية بحيث تنفيذها مرتين يعطي نتيجة مرة واحدة.",
          "التطبيق العملي بمعرف فريد وحالة: قبل الإنشاء ابحث بالمعرف، وقبل الإرسال تحقق أن حالة السجل لم تصل «أُرسل»، وبعد كل خطوة مؤثرة حدّث الحالة فورًا. وحين تتعامل مع مدفوعات أو حجوزات، استخدم مفاتيح منع تكرار توفرها الخدمة نفسها إن وجدت. اختبر بنفسك: أرسل الحدث نفسه مرتين عمدًا وتأكد أن النتيجة واحدة.",
        ],
        paragraphsEn: [
          "Events repeat in the real world: a sender resends a webhook because your response never arrived, polling catches the same row, or a retry succeeds after the first partially succeeded. If your workflow creates a record and sends a message each time, repetition means duplicate records and embarrassing double messages. The fix is idempotency: design the operation so executing it twice yields the result of once.",
          "Practical application uses a unique ID and status: search by ID before creating, check the record has not reached Sent before sending, and update status immediately after each consequential step. With payments or bookings, use idempotency keys the service itself provides if available. Test yourself: deliberately send the same event twice and confirm one result.",
        ],
        stepsAr: [
          "اختر سير عمل طلباتك وحدد خطواته المؤثرة: إنشاء سجل وإرسال رسالة وتنبيه.",
          "أضف بحثًا بالمعرف الفريد قبل الإنشاء وفرعًا هادئًا للتكرار يرد بتأكيد دون تنفيذ جديد.",
          "أضف عمود حالة يحدّث فورًا بعد كل خطوة مؤثرة، وشرطًا قبل الإرسال يمنع الإرسال الثاني.",
          "فعّل إعادة محاولة بتباطؤ على العقد الخارجية فقط، بحد أقصى ثلاث محاولات مثلًا.",
          "أنشئ سير عمل خطأ مستقلًا يلتقط فشل سير العمل ويرسل تنبيهًا فيه الاسم والوقت ورسالة الخطأ ورابط التنفيذ.",
          "اختبر بثلاثة سيناريوهات: حدث مكرر، وخدمة متعطلة مؤقتًا، وبيانات ناقصة، وتأكد من سلوك كل مسار.",
        ],
        stepsEn: [
          "Pick your orders workflow and identify its consequential steps: create record, send message, alert.",
          "Add a search by unique ID before creating and a quiet duplicate branch confirming without re-executing.",
          "Add a status column updated immediately after each consequential step, and a pre-send check preventing a second send.",
          "Enable backoff retries on external nodes only, capped at three attempts for example.",
          "Create a separate error workflow catching workflow failure and alerting with name, time, error message, and execution link.",
          "Test three scenarios: a duplicate event, a temporarily down service, and missing data; confirm each path's behavior.",
        ],
      },
      {
        headingAr: "الجدولة الواعية: توقيت وحصص وتداخل",
        headingEn: "Aware scheduling: timing, quotas, and overlap",
        paragraphsAr: [
          "الجدولة تبدو بسيطة حتى تصطدم بالمنطقة الزمنية: تقرير «كل صباح» بتوقيت خادم في بلد آخر يصلك فجرًا أو ظهرًا. حدد المنطقة الزمنية صراحة في إعدادات سير العمل والأداة، واختبر بموعد قريب، وتذكر تغير التوقيت الصيفي في بعض البلدان. واحسب حصتك: سير عمل كل خمس دقائق يعني 288 تنفيذًا يوميًا ونحو 8640 شهريًا، رقم يفاجئ من اشترك في خطة صغيرة دون حساب.",
          "واحذر التداخل: تشغيل جديد يبدأ قبل انتهاء السابق فيعالجان البيانات نفسها معًا. إذا كان سير عملك طويلًا أو يعدّل مصدرًا مشتركًا، فامنع التشغيلات المتزامنة إن وفرت الأداة الإعداد، أو اجعل الفاصل أطول من أقصى زمن تنفيذ متوقع بهامش أمان. وجدول الأعمال الثقيلة خارج ذروة عملائك، فالأتمتة الجيدة لا تنافس عملك على الموارد في أهم ساعاته.",
        ],
        paragraphsEn: [
          "Scheduling looks simple until it hits timezones: an every-morning report on a server in another country reaches you at dawn or noon. Set the timezone explicitly in workflow and tool settings, test with a near time, and remember daylight-saving changes in some countries. Count your quota: a workflow every five minutes means 288 daily executions and about 8,640 monthly, a number surprising anyone who subscribed to a small plan without calculating.",
          "Beware overlap: a new run starting before the previous ends, both processing the same data. If your workflow is long or modifies a shared source, prevent concurrent runs if the tool offers the setting, or make the interval longer than maximum expected runtime with a safety margin. Schedule heavy work outside your customer peak; good automation does not compete with your business for resources in its most important hours.",
        ],
      },
    ],
    pitfallsAr: [
      "إعادة محاولة أخطاء دائمة كبيانات ناقصة فتتأخر المعالجة البشرية اللازمة.",
      "لا منع تكرار، فيصل العميل رسالتان وينشأ سجلان من حدث واحد مكرر.",
      "جدولة كل خمس دقائق دون حساب التنفيذات الشهرية مقابل حد الخطة.",
    ],
    pitfallsEn: [
      "Retrying permanent errors like missing data, delaying needed human handling.",
      "No duplicate prevention, so the customer gets two messages and two records from one repeated event.",
      "Scheduling every five minutes without counting monthly executions against the plan limit.",
    ],
    takeawaysAr: [
      "الفشل قادم، صمم مساره: عابر يعاد بتباطؤ ودائم ينبه إنسانًا فورًا.",
      "Idempotency بمعرف فريد وحالة محدثة فورًا تمنع أضرار التكرار.",
      "سير عمل خطأ مستقل بتنبيه غني بالتفاصيل يقضي على الفشل الصامت.",
      "احسب تنفيذات الجدولة شهريًا وحدد المنطقة الزمنية صراحة.",
    ],
    takeawaysEn: [
      "Failure is coming; design its path: transient retried with backoff, permanent alerting a human at once.",
      "Idempotency via unique ID and immediately updated status prevents repetition damage.",
      "A separate error workflow with a detail-rich alert eliminates silent failure.",
      "Count scheduled executions monthly and set the timezone explicitly.",
    ],
  },
  "n8n-self-hosting-scale-operations": {
    explanationAr: [
      "حين تنجح أتمتتك وتكبر، تتحول الاستضافة الذاتية من تجربة إلى تشغيل حقيقي: خادم يجب أن يبقى حيًا، وقاعدة بيانات تكبر بسجلات التنفيذ، وتحديثات يجب ألا تكسر سير العمل، ونسخ احتياطية يجب أن تعمل يوم الحاجة لا أن تكتشف عطلها يومها. هذا الدرس الاحترافي يرتب تشغيل n8n ذاتيًا بمعايير إنتاج: Docker منظم، وقاعدة PostgreSQL، وHTTPS ووكيل عكسي، ونسخ ومراقبة وتحديث آمن.",
      "وكن صادقًا مع نفسك في المقارنة: سحابة n8n المدفوعة تشتري لك التشغيل والتحديث والتوفر، والاستضافة الذاتية تشتري لك السيطرة وغياب حدود التنفيذ مقابل وقتك ومسؤوليتك. بعض ميزات الفرق والحَوْكمة والتوسع المتقدم قد ترتبط بخطط مدفوعة حتى في الاستضافة الذاتية، فتحقق من صفحة الأسعار والترخيص الرسمية قبل بناء خطتك على ميزة بعينها، كما نبهنا في درس المقارنة بتاريخ التحقق 2026-12-29.",
    ],
    explanationEn: [
      "When your automation succeeds and grows, self-hosting turns from experiment into real operations: a server that must stay alive, a database growing with execution logs, updates that must not break workflows, and backups that must work on the day of need, not be discovered broken that day. This professional lesson organizes self-hosted n8n to production standards: organized Docker, a PostgreSQL database, HTTPS and a reverse proxy, backups, monitoring, and safe updates.",
      "Be honest with yourself in the comparison: paid n8n cloud buys you operations, updates, and availability; self-hosting buys control and no execution limits in exchange for your time and responsibility. Some team, governance, and advanced scaling features may tie to paid plans even when self-hosted, so verify the official pricing and license pages before building your plan on a specific feature, as noted in the comparison lesson verified 2026-12-29.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "راجع خطة استضافتي الذاتية لـn8n: [وصف الخادم والحجم]. ما نقاط الفشل الوحيدة، وخطة النسخ الاحتياطي والاستعادة، وخطوات تحديث آمنة لا تكسر سير العمل؟",
      textEn:
        "Review my n8n self-hosting plan: [server and volume description]. What are the single points of failure, the backup and restore plan, and safe update steps that will not break workflows?",
    },
    sections: [
      {
        headingAr: "بنية إنتاج صغيرة لكن صحيحة",
        headingEn: "A small but correct production architecture",
        paragraphsAr: [
          "ابدأ بحاوية Docker لـn8n على خادم افتراضي صغير، مع مجلد بيانات دائم خارج الحاوية حتى لا تضيع الإعدادات عند إعادة إنشائها، ومتغيرات بيئة موثقة في ملف آمن لا يرفع إلى Git. وحين يتجاوز الاستخدام التجربة، انقل قاعدة البيانات من الافتراضية الخفيفة إلى PostgreSQL، فهي أقدر على الحجم والتزامن والنسخ الاحتياطي المنظم، واجعلها حاوية منفصلة ببيانات دائمة أيضًا.",
          "وأمام n8n ضع وكيلًا عكسيًا (Reverse Proxy) يدير نطاقك وشهادة HTTPS ويوجه الطلبات، فالـWebhooks الواردة من خدمات خارجية تحتاج عنوانًا عامًا موثوقًا مشفرًا، ولوحة التحكم لا يجب أن تعرض للإنترنت بلا حماية: كلمات مرور قوية وتحقق بخطوتين حيث توفر، وتقييد وصول إداري إن أمكن، وتحديثات نظام منتظمة. الأمان هنا ليس إضافة لاحقة بل شرط تشغيل.",
        ],
        paragraphsEn: [
          "Start with an n8n Docker container on a small virtual server, with a persistent data volume outside the container so settings survive recreation, and environment variables documented in a secure file never pushed to Git. When usage passes experimentation, move the database from the lightweight default to PostgreSQL, stronger for volume, concurrency, and organized backups, as its own container with persistent data too.",
          "In front of n8n place a reverse proxy managing your domain and HTTPS certificate and routing requests, because incoming webhooks from external services need a trusted encrypted public address, and the admin panel must not face the internet unprotected: strong passwords, two-factor where available, restricted admin access if possible, and regular system updates. Security here is an operating requirement, not a later addition.",
        ],
      },
      {
        headingAr: "نسخ احتياطي واستعادة مجربة وتحديث آمن",
        headingEn: "Backups, tested restore, and safe updates",
        paragraphsAr: [
          "النسخ الاحتياطي الحقيقي ثلاث طبقات: قاعدة بيانات n8n، وملفات الإعداد ومتغيرات البيئة، ومفتاح التشفير الذي بدونه لا تقرأ بيانات الاعتماد المحفوظة حتى لو استعدت القاعدة. انسخ تلقائيًا بجدولة إلى مكان خارج الخادم نفسه، واحتفظ بنسخ متعددة الأعمار، واختبر الاستعادة كاملة على بيئة تجريبية مرة على الأقل؛ نسخة لم تجرب استعادتها أمل لا خطة.",
          "والتحديث الآمن طقس ثابت: اقرأ ملاحظات الإصدار عن التغييرات الكاسرة، وخذ نسخة احتياطية قبل التحديث، وحدّث في وقت هادئ، ثم اختبر أهم ثلاثة سير عمل يدويًا قبل اعتبار الأمر منتهيًا. وثبّت رقم إصدار الصورة بدل تتبع الأحدث دائمًا، حتى يكون التحديث قرارًا مقصودًا في وقت تختاره، لا مفاجأة ليلية تكسر تنبيهات عملائك.",
        ],
        paragraphsEn: [
          "A real backup has three layers: the n8n database, configuration files and environment variables, and the encryption key without which saved credentials are unreadable even after restoring the database. Back up automatically on a schedule to a place outside the server itself, keep copies of multiple ages, and test a full restore on a trial environment at least once; an untested backup is hope, not a plan.",
          "Safe updating is a fixed ritual: read release notes for breaking changes, back up before updating, update at a quiet time, then manually test your three most important workflows before calling it done. Pin the image version number instead of always tracking latest, so updating is a deliberate decision at your chosen time, not a nightly surprise breaking customer alerts.",
        ],
        stepsAr: [
          "وثّق بنيتك الحالية: الخادم والحاويات والمجلدات الدائمة ومتغيرات البيئة ومكان مفتاح التشفير.",
          "فعّل نسخًا احتياطيًا مجدولًا لقاعدة البيانات والإعدادات إلى تخزين خارج الخادم.",
          "استعد النسخة على بيئة تجريبية وتأكد أن سير العمل وبيانات الاعتماد تعمل فعلًا.",
          "ضع تنبيه مراقبة خارجيًا يفحص توفر n8n وينبهك عند التوقف بدل اكتشافه من العملاء.",
          "ثبّت إصدار الصورة واكتب خطوات تحديثك الآمنة في وثيقة تشغيل قصيرة.",
          "راجع شهريًا: مساحة القرص، وحجم سجلات التنفيذ، وصلاحيات الحسابات، ونجاح آخر نسخة.",
        ],
        stepsEn: [
          "Document your current architecture: server, containers, persistent volumes, environment variables, and encryption key location.",
          "Enable scheduled backups of database and configuration to storage outside the server.",
          "Restore the backup on a trial environment and confirm workflows and credentials actually work.",
          "Set external uptime monitoring checking n8n availability and alerting you, instead of learning from customers.",
          "Pin the image version and write your safe-update steps in a short operations document.",
          "Review monthly: disk space, execution-log size, account permissions, and last backup success.",
        ],
      },
      {
        headingAr: "التوسع والأداء: أين يختنق النظام؟",
        headingEn: "Scaling and performance: where does the system choke?",
        paragraphsAr: [
          "أول اختناق غالبًا ليس المعالج بل البيانات: سير عمل يحمل آلاف العناصر في الذاكرة دفعة واحدة، أو ملفات كبيرة تمر عبر العقد، أو سجلات تنفيذ تتراكم حتى تملأ القرص. عالج بالدفعات الصغيرة، ومرر روابط الملفات بدل الملفات نفسها حيث أمكن، واضبط الاحتفاظ بسجلات التنفيذ بمدة معقولة، وراقب الذاكرة والقرص قبل أن يراقباك بالانهيار.",
          "وحين يكبر الحجم فعلًا تأتي خيارات التوسع الأثقل كفصل عمال تنفيذ عن الواجهة عبر طوابير، وهي منطقة تتداخل فيها القدرة التقنية مع خطط الترخيص المدفوعة، فتحقق رسميًا قبل الالتزام. واسأل سؤال الكلفة الكلي دائمًا: خادم أكبر ووقت إدارة أكثر، أم خطة سحابية مدفوعة تنقل العبء؟ الإجابة الصحيحة تتغير مع حجمك وفريقك، لا مع حماسك للاستضافة الذاتية.",
        ],
        paragraphsEn: [
          "The first choke is usually not CPU but data: a workflow loading thousands of items into memory at once, large files passing through nodes, or execution logs accumulating until the disk fills. Treat with small batches, pass file links instead of files where possible, set execution-log retention to a reasonable period, and watch memory and disk before they watch you by crashing.",
          "When volume truly grows come heavier scaling options such as separating execution workers from the interface via queues, an area where technical capability overlaps paid license plans, so verify officially before committing. Always ask the total-cost question: a bigger server and more management time, or a paid cloud plan moving the burden? The right answer changes with your volume and team, not with enthusiasm for self-hosting.",
        ],
      },
    ],
    pitfallsAr: [
      "نسخ احتياطي على الخادم نفسه فقط، فيضيع معه عند أول عطل قرص.",
      "فقدان مفتاح التشفير فتصبح بيانات الاعتماد المستعادة غير قابلة للقراءة.",
      "تتبع أحدث إصدار تلقائيًا فيكسر تحديث ليلي سير عمل الإنتاج.",
    ],
    pitfallsEn: [
      "Backups only on the same server, lost with it at the first disk failure.",
      "Losing the encryption key, making restored credentials unreadable.",
      "Auto-tracking the latest version, so a nightly update breaks production workflows.",
    ],
    takeawaysAr: [
      "إنتاج صغير صحيح: Docker وبيانات دائمة وPostgreSQL وHTTPS ووكيل عكسي.",
      "النسخ ثلاث طبقات مع مفتاح التشفير، واستعادة مجربة خارج الخادم.",
      "حدّث بقرار مقصود وإصدار مثبت واختبار أهم سير العمل بعد كل تحديث.",
      "قارن كلفة التشغيل الكلية بالسحابة المدفوعة بصدق عند كل مرحلة نمو.",
    ],
    takeawaysEn: [
      "Small correct production: Docker, persistent data, PostgreSQL, HTTPS, reverse proxy.",
      "Backups in three layers including the encryption key, with tested restore off-server.",
      "Update by deliberate decision, pinned version, and testing key workflows after each update.",
      "Honestly compare total operating cost against paid cloud at each growth stage.",
    ],
  },
  "testing-versioning-client-delivery": {
    explanationAr: [
      "بناء سير عمل يعمل عندك شيء، وتسليمه لعميل أو فريق يعتمد عليه شيء آخر: اختبار موثق، ونسخ محفوظة تستطيع الرجوع إليها، ووثيقة تشغيل يفهمها غيرك، وتسعير يعكس قيمة ومسؤولية لا ساعات بناء فقط. هذا الدرس الاحترافي يحول مهارة الأتمتة إلى خدمة قابلة للبيع والاستمرار، سواء عملت حرًا أو داخل شركة.",
      "ستتعلم اختبار سير العمل بسيناريوهات مكتوبة قبل التفعيل، وحفظ نسخ مصدرة في Git دون أسرار، وكتابة وثيقة تسليم قصيرة، وبناء باقة صيانة شهرية صادقة الحدود. هذه الطبقة هي ما يفرق بين من يربط أدوات ومن يبني أنظمة يعتمد عليها عملاء يدفعون ويستمرون.",
    ],
    explanationEn: [
      "Building a workflow that works for you is one thing; delivering it to a client or team depending on it is another: documented testing, saved versions you can roll back to, an operations document others understand, and pricing reflecting value and responsibility, not build hours only. This professional lesson turns automation skill into a sellable, sustainable service, whether freelance or inside a company.",
      "You will learn testing workflows with written scenarios before activation, saving exported versions in Git without secrets, writing a short delivery document, and building an honest monthly maintenance package. This layer separates tool-connectors from builders of systems paying clients depend on and stay with.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "اكتب خطة اختبار وتسليم لسير عمل أتمتة [وصفه] لعميل: سيناريوهات اختبار، ووثيقة تشغيل، وحدود باقة صيانة شهرية، وما لا تشمله حتى لا أعد بما لا أملك.",
      textEn:
        "Write a testing and delivery plan for an automation workflow [its description] for a client: test scenarios, an operations document, monthly maintenance package limits, and what it excludes so I never promise what I cannot deliver.",
    },
    sections: [
      {
        headingAr: "اختبار بسيناريوهات مكتوبة لا بانطباع",
        headingEn: "Testing with written scenarios, not impressions",
        paragraphsAr: [
          "قبل تفعيل أي سير عمل للعميل، اكتب سيناريوهات اختبار تغطي الطريق السعيد والاستثناءات: بيانات مكتملة، وحقل ناقص، وحدث مكرر، وخدمة متعطلة، وحجم كبير دفعة واحدة. نفذ كل سيناريو ببيانات تجريبية معلمة بوضوح حتى لا تلوث بيانات العميل الحقيقية، وسجل النتيجة المتوقعة والفعلية. جدول اختبار من صفحة واحدة يمنع أكثر مفاجآت الأسبوع الأول إحراجًا.",
          "وافصل بيئة التجربة عن الإنتاج كلما أمكن: حسابات وجداول تجريبية للبناء والاختبار، ثم نقل مدروس للإنتاج ببيانات اعتماد العميل وصلاحياته هو لا حساباتك الشخصية. سير عمل يعمل على حسابك ويسلم للعميل يخلق تبعية خطرة ومسؤولية غامضة عند أول عطل أو خلاف.",
        ],
        paragraphsEn: [
          "Before activating any client workflow, write test scenarios covering the happy path and exceptions: complete data, a missing field, a duplicate event, a down service, and a large batch at once. Run each scenario with clearly marked sample data so real client data stays clean, recording expected and actual results. A one-page test table prevents the most embarrassing first-week surprises.",
          "Separate trial from production whenever possible: test accounts and sheets for building and testing, then a deliberate move to production with the client's own credentials and permissions, not your personal accounts. A workflow running on your account delivered to a client creates dangerous dependency and murky responsibility at the first failure or dispute.",
        ],
      },
      {
        headingAr: "نسخ ووثائق: ذاكرة النظام خارج رأسك",
        headingEn:
          "Versions and documents: the system's memory outside your head",
        paragraphsAr: [
          "صدّر سير العمل إلى ملف JSON واحفظه في مستودع Git خاص مع كل تغيير مهم، برسالة تصف سبب التغيير لا شكله فقط. لكن احذر: التصدير قد يحمل إشارات لبيانات اعتماد أو عناوين داخلية، فراجعه قبل الحفظ ولا تحفظ أسرارًا أبدًا في Git. النسخ المحفوظة تعني أن تعديلًا كاسرًا يرجع عنه في دقائق بدل إعادة بناء من الذاكرة تحت ضغط عميل غاضب.",
          "ووثيقة التسليم صفحة إلى ثلاث: ماذا يفعل النظام، وما مدخلاته ومخرجاته، وأين تسكن البيانات والصلاحيات، وكيف يوقف بأمان، وماذا يفعل العميل عند تنبيه خطأ، وما حدود النظام المعروفة. وثيقة واضحة تخفض أسئلة الدعم وترفع قيمة خدمتك، لأن العميل يشتري طمأنينة واستمرارية بقدر ما يشتري أتمتة.",
        ],
        paragraphsEn: [
          "Export the workflow to a JSON file and save it in a private Git repository with each significant change, with a message describing why, not only what. But beware: exports may carry credential references or internal addresses, so review before saving and never store secrets in Git. Saved versions mean a breaking change rolls back in minutes instead of rebuilding from memory under an angry client's pressure.",
          "The delivery document is one to three pages: what the system does, its inputs and outputs, where data and permissions live, how to stop it safely, what the client does on an error alert, and known limits. A clear document lowers support questions and raises your service value, because the client buys peace of mind and continuity as much as automation.",
        ],
        stepsAr: [
          "اكتب جدول سيناريوهات اختبار: الحالة والمدخلات والنتيجة المتوقعة، قبل أي تفعيل إنتاجي.",
          "نفذ السيناريوهات ببيانات تجريبية معلمة وسجل النتائج الفعلية وأصلح الفروق.",
          "صدّر سير العمل واحفظه في Git خاص بعد مراجعته من الأسرار، مع رسالة سبب واضحة.",
          "اكتب وثيقة تسليم: الوظيفة والبيانات والصلاحيات والإيقاف الآمن والتصرف عند الخطأ والحدود.",
          "سلّم على حسابات العميل وصلاحياته، وفعّل تنبيهات الخطأ إليك وإليه معًا باتفاق واضح.",
          "اتفق كتابة على باقة صيانة: مراقبة ومراجعة شهرية وزمن استجابة وما لا تشمله الباقة.",
        ],
        stepsEn: [
          "Write a test-scenario table: case, inputs, expected result, before any production activation.",
          "Run scenarios with marked sample data, record actual results, and fix differences.",
          "Export the workflow and save it in private Git after reviewing for secrets, with a clear why message.",
          "Write the delivery document: function, data, permissions, safe shutdown, error behavior, limits.",
          "Deliver on the client's accounts and permissions, enabling error alerts to you and them by clear agreement.",
          "Agree in writing on a maintenance package: monitoring, monthly review, response time, and exclusions.",
        ],
      },
      {
        headingAr: "تسعير صادق: قيمة ومسؤولية وصيانة",
        headingEn: "Honest pricing: value, responsibility, maintenance",
        paragraphsAr: [
          "سعّر بناء على القيمة والمخاطرة لا ساعات النقر: نظام يوفر عشر ساعات أسبوعيًا ويمنع ضياع طلبات يستحق أكثر من ربط تجريبي، ونظام يمس مدفوعات أو بيانات حساسة يحمل مسؤولية أعلى واختبارًا أعمق. وافصل سعر البناء عن اشتراك الأدوات والخوادم الذي يدفعه العميل مباشرة باسمه، حتى لا تتحمل فواتير غيرك ولا يحتجز عمله عندك.",
          "وباقة الصيانة الشهرية ليست ريعًا بلا عمل: مراقبة تنبيهات، ومراجعة سجلات وصلاحيات، وتحديثات آمنة، وتقرير قصير بما عمل وما تعثر. حدد زمن استجابة واقعيًا وساعات دعم وحدود تغييرات مشمولة، وقل صراحة ما لا تضمنه: توفر خدمات خارجية، أو نتائج مبيعات، أو إصلاح أعطال منصات لا تملكها. الصدق في الحدود يحمي سمعتك أكثر من وعود واسعة تنكسر أول شهر.",
        ],
        paragraphsEn: [
          "Price by value and risk, not clicking hours: a system saving ten weekly hours and preventing lost orders deserves more than a trial connection, and a system touching payments or sensitive data carries higher responsibility and deeper testing. Separate your build price from tool and server subscriptions the client pays directly in their name, so you never carry others' bills nor hold their business hostage.",
          "A monthly maintenance package is not rent without work: alert monitoring, log and permission review, safe updates, and a short report of what worked and stumbled. Define realistic response time, support hours, and included change limits, and state plainly what you do not guarantee: external service availability, sales results, or fixing platforms you do not own. Honest limits protect your reputation more than broad promises breaking in the first month.",
        ],
      },
    ],
    pitfallsAr: [
      "تسليم سير عمل يعمل على حساباتك الشخصية فيرتبط عمل العميل بك قسرًا.",
      "حفظ تصدير سير العمل في Git دون مراجعته من الأسرار والعناوين الداخلية.",
      "وعد صيانة مفتوحة بلا حدود زمن استجابة أو تغييرات مشمولة مكتوبة.",
    ],
    pitfallsEn: [
      "Delivering a workflow running on your personal accounts, forcibly tying the client's business to you.",
      "Saving a workflow export in Git without reviewing it for secrets and internal addresses.",
      "Promising open-ended maintenance with no written response time or included-change limits.",
    ],
    takeawaysAr: [
      "اختبر بسيناريوهات مكتوبة تشمل الاستثناءات قبل التفعيل الإنتاجي.",
      "نسخ مصدرة في Git بلا أسرار ووثيقة تسليم قصيرة ذاكرة النظام كله.",
      "سلّم على حسابات العميل وصلاحياته وافصل فواتير الأدوات عن أجرك.",
      "سعّر بالقيمة والمسؤولية وباقة صيانة صادقة الحدود مكتوبة.",
    ],
    takeawaysEn: [
      "Test with written scenarios including exceptions before production activation.",
      "Exported versions in Git without secrets plus a short delivery document are the system's memory.",
      "Deliver on the client's accounts and permissions, separating tool bills from your fee.",
      "Price by value and responsibility with a written, honestly-bounded maintenance package.",
    ],
  },
  "capstone-business-automation-system": {
    explanationAr: [
      "المشروع الختامي يجمع البرنامج كله في نظام أتمتة عمل كامل تبنيه بنفسك وتقدمه كعمل في معرض أعمالك: استقبال طلبات عملاء من مصدر حقيقي أو محاكاة واقعية، وتسجيلها بلا تكرار في مصدر حقيقة واحد، وتصنيفها بخطوة AI مع مراجعة بشرية، ورد أولي رسمي، وتنبيهات استثناء، وتقرير يومي، ومتابعة مهذبة، وكل ذلك بموثوقية وأمان وتوثيق تعلمته في الدروس السابقة.",
      "لا يقاس المشروع بعدد العقد بل باكتمال الحلقة وصدق حدودها: نظام صغير موثوق موثق مختبر خير من لوحة عملاقة هشة. اختر نشاطًا تعرفه — متجر صغير أو خدمة محلية أو عملك أنت — وابنِ على n8n أساسًا، مع توثيق أين ولماذا قد تنقل جزءًا إلى Make أو Zapier أو IFTTT لو تغير الحجم أو الفريق، فهذا التفكير المقارن جزء من الاحتراف نفسه.",
    ],
    explanationEn: [
      "The capstone gathers the whole program into a complete business automation system you build yourself and present as portfolio work: receiving customer requests from a real source or realistic simulation, recording them without duplicates in one source of truth, classifying with an AI step under human review, an official first reply, exception alerts, a daily report, and polite follow-up, all with the reliability, security, and documentation learned in previous lessons.",
      "The project is measured not by node count but by loop completeness and honest limits: a small reliable documented tested system beats a giant fragile canvas. Choose a business you know — a small shop, a local service, or your own work — build primarily on n8n, and document where and why you might move a part to Make, Zapier, or IFTTT if volume or team changes, because that comparative thinking is part of professionalism itself.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "راجع تصميم مشروعي الختامي [وصفه] بمعايير الاحتراف: اكتمال الحلقة، ومنع التكرار، والأمان، والموثوقية، والتوثيق. أعطني ثلاث نقاط قوة وثلاث فجوات مرتبة بالأثر قبل أن أبني.",
      textEn:
        "Review my capstone design [its description] by professional criteria: loop completeness, duplicate prevention, security, reliability, and documentation. Give me three strengths and three gaps ranked by impact before I build.",
    },
    sections: [
      {
        headingAr: "متطلبات النظام: الحلقة الكاملة",
        headingEn: "System requirements: the complete loop",
        paragraphsAr: [
          "المدخل: نموذج طلب أو Webhook أو بريد، بتحقق من الحقول الأساسية ورفض مهذب للناقص. والتسجيل: بحث بالمعرف الفريد قبل الإنشاء في جدول أو CRM بحالات واضحة. والذكاء: تصنيف وتلخيص ومسودة رد بخطوة AI منظمة المخرجات وبوابة اعتماد بشرية. والتواصل: رد أولي رسمي يؤكد الاستلام وموعد المتابعة، وتنبيه داخلي فوري للطلبات العاجلة فقط حتى لا يتحول التنبيه إلى ضجيج يتجاهل.",
          "والإدارة: تقرير يومي مجمع بثلاثة أرقام، ومتابعة واحدة مهذبة لمن لم يرد مع احترام إيقاف التواصل، وسجل أخطاء وتنبيه فشل، ووثيقة تشغيل ونسخة محفوظة في Git بلا أسرار. كل عنصر تعلمته في درس سابق، والمشروع يختبر قدرتك على تركيبها نظامًا واحدًا متماسكًا لا جزرًا منفصلة.",
        ],
        paragraphsEn: [
          "Input: an order form, webhook, or email, with essential-field validation and polite rejection of incomplete data. Recording: search by unique ID before creating in a sheet or CRM with clear statuses. Intelligence: classification, summary, and draft reply via a structured-output AI step with a human approval gate. Communication: an official first reply confirming receipt and follow-up time, and instant internal alerts for urgent orders only, so alerts never become ignored noise.",
          "Management: an aggregated daily report with three numbers, one polite follow-up for non-responders respecting opt-out, an error log with failure alerts, an operations document, and a version saved in Git without secrets. Each element was learned in an earlier lesson; the project tests your ability to compose them into one coherent system, not separate islands.",
        ],
        table: {
          headersAr: ["المعيار", "النقاط", "ما يثبته"],
          headersEn: ["Criterion", "Points", "What it proves"],
          rowsAr: [
            [
              "اكتمال الحلقة من المدخل إلى التقرير",
              "25",
              "فهم العملية كلها لا عقدًا متناثرة",
            ],
            [
              "منع التكرار والتحقق من البيانات",
              "20",
              "نظام يصمد أمام أحداث مكررة وناقصة",
            ],
            [
              "أمان الأسرار وأقل صلاحية وبوابة بشرية",
              "20",
              "مسؤولية مهنية تجاه بيانات العملاء",
            ],
            [
              "موثوقية: إعادة محاولة وتنبيه فشل وسجل",
              "15",
              "لا فشل صامت في الإنتاج",
            ],
            [
              "اختبار موثق ووثيقة تشغيل ونسخة Git",
              "10",
              "قابلية صيانة وتسليم حقيقية",
            ],
            [
              "حساب تكلفة وحجم واختيار أداة مبرر",
              "10",
              "صدق اقتصادي لا حماس أدوات",
            ],
          ],
          rowsEn: [
            [
              "Loop completeness from input to report",
              "25",
              "Understanding the whole process, not scattered nodes",
            ],
            [
              "Duplicate prevention and data validation",
              "20",
              "A system surviving repeated and incomplete events",
            ],
            [
              "Secret security, least privilege, human gate",
              "20",
              "Professional responsibility toward customer data",
            ],
            [
              "Reliability: retries, failure alerts, logging",
              "15",
              "No silent failure in production",
            ],
            [
              "Documented testing, operations doc, Git version",
              "10",
              "Real maintainability and deliverability",
            ],
            [
              "Cost and volume calculation, justified tool choice",
              "10",
              "Economic honesty, not tool enthusiasm",
            ],
          ],
        },
      },
      {
        headingAr: "خطة بناء على مراحل مثبتة",
        headingEn: "A build plan in proven stages",
        paragraphsAr: [
          "لا تبنِ النظام كله دفعة واحدة. المرحلة الأولى: مدخل وتسجيل بلا تكرار وتنبيه، واختبرها بطلبات تجريبية مكررة وناقصة. الثانية: تصنيف AI ومسودة بمراجعة بشرية بعد قياس الدقة على بيانات سابقة. الثالثة: تقرير يومي ومتابعة مهذبة. الرابعة: موثوقية وأمان وتوثيق ونسخة Git. كل مرحلة تعمل وتختبر قبل التالية، فإذا تعثرت مرحلة بقي ما قبلها نظامًا نافعًا لا مشروعًا مهجورًا.",
          "واحسب تكلفتك الشهرية المتوقعة بصدق: تنفيذات n8n أو خادم الاستضافة، واستدعاءات نموذج AI، وأي خطة مدفوعة لأداة مساعدة، وقارنها بالوقت الموفر وقيمة الطلبات غير الضائعة. أعد التحقق من الأسعار والحدود من الصفحات الرسمية وقت مشروعك، فأرقام هذا البرنامج تحقق منها في 2026-12-29 والخطط تتغير، وذكر تاريخ تحققك في وثيقة المشروع علامة احتراف.",
        ],
        paragraphsEn: [
          "Do not build the whole system at once. Stage one: input, duplicate-free recording, and alert, tested with repeated and incomplete sample orders. Stage two: AI classification and draft with human review after measuring accuracy on past data. Stage three: daily report and polite follow-up. Stage four: reliability, security, documentation, and Git version. Each stage works and is tested before the next, so if a stage stalls, what precedes it remains a useful system, not an abandoned project.",
          "Calculate your expected monthly cost honestly: n8n executions or hosting server, AI model calls, and any paid plan for a supporting tool, compared against time saved and value of orders not lost. Re-verify prices and limits from official pages at your project time, because this program's figures were verified on 2026-12-29 and plans change; citing your verification date in the project document is a mark of professionalism.",
        ],
        stepsAr: [
          "اختر نشاطًا واكتب عمليته الحالية وخمسة استثناءات وحساب وقت موفر قبل أي بناء.",
          "ابنِ المرحلة الأولى: مدخل وتحقق وبحث قبل إنشاء وتنبيه، واختبر التكرار والنقص عمدًا.",
          "أضف تصنيف AI ومسودة بمراجعة بشرية بعد قياس الدقة على عشرين حالة سابقة.",
          "أضف التقرير اليومي والمتابعة المهذبة مع احترام إيقاف التواصل.",
          "أكمل الموثوقية والأمان: إعادة محاولة وسير عمل خطأ وأقل صلاحية ونسخ احتياطي إن استضفت ذاتيًا.",
          "وثّق واختبر بجدول سيناريوهات واحفظ نسخة Git واكتب حساب تكلفة بتاريخ تحقق رسمي.",
          "اعرض المشروع كقصة: المشكلة والحل والأرقام والحدود الصادقة وما ستفعله عند نمو الحجم.",
        ],
        stepsEn: [
          "Choose a business and write its current process, five exceptions, and time-saved calculation before building.",
          "Build stage one: input, validation, search-before-create, and alert; deliberately test duplicates and missing data.",
          "Add AI classification and draft with human review after measuring accuracy on twenty past cases.",
          "Add the daily report and polite follow-up respecting opt-out.",
          "Complete reliability and security: retries, error workflow, least privilege, and backups if self-hosting.",
          "Document, test with a scenario table, save a Git version, and write a cost calculation with an official verification date.",
          "Present the project as a story: problem, solution, numbers, honest limits, and what you would do as volume grows.",
        ],
      },
      {
        headingAr: "بعد المشروع: أين تتعمق؟",
        headingEn: "After the project: where to deepen",
        paragraphsAr: [
          "هذا البرنامج المكثف أعطاك تخصصًا عمليًا، لكنه لا يغني عن الأسس التي يبنى عليها: تعمق في APIs وHTTP وJSON في كورسات المنصة المؤسسة، وفي Python حين تحتاج منطقًا أثقل من العقد، وفي قواعد البيانات حين يكبر مصدر الحقيقة، وفي أمن التطبيقات حين تمس أنظمتك بيانات حساسة. كلما صعدت في الأسس صارت أدوات الأتمتة أطوع في يدك بدل أن تكون سقفك.",
          "وابنِ معرض أعمالك بمشاريع حقيقية موثقة كمشروعك الختامي: مشكلة وحل وأرقام وحدود، لا لقطات لوحات ملونة. وابدأ صغيرًا مع عميل أو نشاط واحد، واثبت القيمة، ثم وسع. الأتمتة مهنة ثقة قبل أن تكون مهنة أدوات، ومن يحفظ بيانات عملائه ويصدق في حدوده ويوثق عمله يبني دخلًا مستمرًا لا صفقات عابرة، دون أي وعد بدخل مضمون لأحد.",
        ],
        paragraphsEn: [
          "This intensive program gave you a practical specialty, but it does not replace the foundations beneath it: deepen APIs, HTTP, and JSON in the platform's foundational courses, Python when you need logic heavier than nodes, databases when the source of truth grows, and application security when your systems touch sensitive data. The higher you climb in foundations, the more automation tools obey your hand instead of being your ceiling.",
          "Build your portfolio with real documented projects like your capstone: problem, solution, numbers, and limits, not colorful canvas screenshots. Start small with one client or business, prove value, then expand. Automation is a trust profession before a tools profession, and whoever guards client data, is honest about limits, and documents work builds lasting income, not passing deals, with no guaranteed-income promise to anyone.",
        ],
      },
    ],
    pitfallsAr: [
      "بناء النظام كله دفعة واحدة فلا يعمل أي جزء ولا يعرف أين العطل.",
      "عرض لوحة عقد ملونة بلا أرقام ولا حدود ولا اختبار موثق.",
      "اعتبار إكمال البرنامج خبرة كاملة دون تعميق الأسس والممارسة الحقيقية.",
    ],
    pitfallsEn: [
      "Building the whole system at once so no part works and the fault location is unknown.",
      "Presenting a colorful node canvas with no numbers, limits, or documented testing.",
      "Treating program completion as full expertise without deepening foundations and real practice.",
    ],
    takeawaysAr: [
      "نظام كامل صغير موثوق موثق خير من لوحة عملاقة هشة.",
      "ابنِ على مراحل مثبتة: تسجيل، فذكاء بمراجعة، فتقارير، فموثوقية وتوثيق.",
      "احسب التكلفة بتاريخ تحقق رسمي وقارنها بالوقت الموفر وقيمة الطلبات.",
      "الأتمتة مهنة ثقة وأسس عميقة، لا أدوات فقط ولا وعود دخل مضمون.",
    ],
    takeawaysEn: [
      "A small complete reliable documented system beats a giant fragile canvas.",
      "Build in proven stages: recording, reviewed intelligence, reports, reliability and documentation.",
      "Calculate cost with an official verification date against time saved and order value.",
      "Automation is a trust profession on deep foundations, not tools only or guaranteed-income promises.",
    ],
  },
};
