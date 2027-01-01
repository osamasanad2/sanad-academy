import type { CourseLesson } from "@/data/course-types";

export const nestjsUnit2Lessons: CourseLesson[] = [
  {
    slug: "dtos-validation-pipes",
    titleAr:
      "كائنات نقل البيانات والتحقق (DTOs & Validation): ValidationPipe وclass-validator وwhitelist",
    titleEn:
      "DTOs and validation: ValidationPipe, class-validator, and whitelist",
    summaryAr:
      "لا تثق بأي قادم من العميل: DTO يعلن شكل المدخل، ومزخرفات تحقق تفرضه، وValidationPipe يرفض الفاسد بـ400 واضح قبل منطقك.",
    summaryEn:
      "Trust nothing from the client: a DTO declares input shape, validation decorators enforce it, and ValidationPipe rejects bad input with a clear 400 before your logic.",
    duration: "75 دقيقة",
    source: "https://docs.nestjs.com/techniques/validation",
    prerequisitesAr: ["الوحدة السابقة: متحكمات وخدمات وحقن."],
    prerequisitesEn: ["Previous unit: controllers, services, injection."],
    objectivesAr: [
      "تعريف DTO بمزخرفات class-validator لكل حقل.",
      "تفعيل ValidationPipe عالميًا بـwhitelist وtransform.",
      "تمييز DTO إنشاء عن تحديث جزئي PartialType.",
      "كتابة رسائل خطأ تحقق واضحة للعميل.",
      "منع حقن حقول حساسة مثل role عبر whitelist.",
    ],
    objectivesEn: [
      "Define a DTO with class-validator decorators per field.",
      "Enable ValidationPipe globally with whitelist and transform.",
      "Distinguish create DTO from partial update via PartialType.",
      "Write clear validation error messages for clients.",
      "Prevent injecting sensitive fields like role via whitelist.",
    ],
    explanationAr: [
      "كائن نقل البيانات (DTO) صنف يعلن شكل مدخل واحد: حقوله وأنواعه وقواعده. هو عقد حدود لا نموذج قاعدة بيانات؛ فصل الاثنين يحميك حين يتغير التخزين أو يختلف المدخل عن المخزن.",
      "ValidationPipe العالمي يحوّل JSON القادم لنسخة DTO ويفحص مزخرفاته: ‎@IsString‎ و‎@IsEmail‎ و‎@MinLength‎ و‎@IsOptional‎. خيار whitelist يحذف أي حقل غير معلن، وforbidNonWhitelisted يرفضه خطأ، وtransform يحوّل الأنواع البدائية المعلنة.",
      'التحقق عند الحدود أمن قبل راحة: عميل يرسل ‎{"role":"admin"}‎ في تسجيل عادي يجب أن يُحذف الحقل أو يُرفض الطلب، لا أن يُحفظ. وكل قاعدة عمل أعمق من الشكل (بريد مستخدم أصلًا) مكانها الخدمة لا DTO.',
    ],
    explanationEn: [
      "A DTO is a class declaring one input's shape: fields, types, rules. It is a boundary contract, not a database model; separating them protects you when storage changes or input differs from stored form.",
      "The global ValidationPipe transforms incoming JSON into a DTO instance and checks its decorators: @IsString, @IsEmail, @MinLength, @IsOptional. whitelist strips undeclared fields, forbidNonWhitelisted rejects them as errors, and transform converts declared primitive types.",
      'Boundary validation is security before convenience: a client sending {"role":"admin"} in normal signup must have the field stripped or request rejected, never saved. Deeper business rules (email already taken) belong in the service, not the DTO.',
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "DTO إنشاء مهمة بحقلين وقواعد واضحة.",
            "شرح سطرًا سطرًا: (1) نستورد مزخرفات تحقق لكل قاعدة. (2) title نص إجباري بطول بين 3 و120. (3) done اختياري لكن إن حضر فمنطقي. (4) المخالفة ترد 400 قبل وصول الخدمة.",
            "غيّر قيمة واحدة بنفسك وأعد التشغيل ولاحظ الفرق؛ هذا التحقق بيدك جزء من الدرس لا زينة.",
          ],
          en: [
            "A create-task DTO with two fields and clear rules.",
            "Line by line: (1) Import validation decorators per rule. (2) title is a required string, length 3 to 120. (3) done is optional but boolean if present. (4) Violation returns 400 before reaching the service.",
            "Change one value yourself, rerun, and watch the difference; verifying by hand is part of the lesson, not decoration.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "import { IsBoolean, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';\n\nexport class CreateTaskDto {\n  @IsString()\n  @MinLength(3)\n  @MaxLength(120)\n  title: string;\n\n  @IsOptional()\n  @IsBoolean()\n  done?: boolean;\n}",
          explanation: {
            ar: "المثال السهل كامل وقابل للنسخ؛ النتيجة الحرفية أسفله هي ما يجب أن تراه.",
            en: "The easy example is complete and copyable; the literal result below is what you should see.",
          },
          expectedOutput:
            'POST /tasks {"title":"ab"} -> 400 ["title must be longer than or equal to 3 characters"]',
        },
      },
      {
        title: {
          ar: "تفعيل الأنبوب عالميًا (Global ValidationPipe)",
          en: "Enabling the pipe globally",
        },
        paragraphs: {
          ar: [
            "فعّله مرة في الإقلاع بخيارات صارمة: whitelist وforbidNonWhitelisted وtransform. من تلك اللحظة كل ‎@Body() dto: CreateTaskDto‎ محمي بلا تكرار في المتحكمات.",
          ],
          en: [
            "Enable it once at bootstrap with strict options: whitelist, forbidNonWhitelisted, transform. From then every @Body() dto: CreateTaskDto is protected without repetition in controllers.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "app.useGlobalPipes(new ValidationPipe({\n  whitelist: true,\n  forbidNonWhitelisted: true,\n  transform: true,\n}));",
          explanation: {
            ar: "حقل role غير المعلن يرفض الطلب كله.",
            en: "Undeclared role field rejects the whole request.",
          },
          expectedOutput:
            'POST /tasks {"title":"Valid title","role":"admin"} -> 400 ["property role should not exist"]',
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: تعيين جماعي (Mass Assignment)",
            en: "Security: mass assignment",
          },
          body: {
            ar: "بلا whitelist قد يمرر العميل isAdmin أو balance فيُحفظ؛ القائمة البيضاء تحذف أو ترفض كل غير معلن.",
            en: "Without whitelist a client may pass isAdmin or balance and get it saved; the whitelist strips or rejects everything undeclared.",
          },
        },
      },
      {
        title: {
          ar: "DTO تحديث جزئي (Partial Update DTO)",
          en: "Partial update DTO",
        },
        paragraphs: {
          ar: [
            "التحديث PATCH يقبل بعض الحقول؛ PartialType من ‎@nestjs/mapped-types‎ يشتق نسخة كل حقولها اختيارية من DTO الإنشاء، فلا تكرار قواعد ولا انحراف بين النسختين.",
          ],
          en: [
            "PATCH accepts some fields; PartialType from @nestjs/mapped-types derives an all-optional version from the create DTO, so no duplicated rules or drift between versions.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "import { PartialType } from '@nestjs/mapped-types';\n\nexport class UpdateTaskDto extends PartialType(CreateTaskDto) {}",
          explanation: {
            ar: "كل الحقول اختيارية والقواعد نفسها عند الحضور.",
            en: "All fields optional, same rules when present.",
          },
          expectedOutput:
            'PATCH /tasks/1 {"done":true} -> 200 {"id":1,"done":true}',
        },
        table: {
          title: {
            ar: "جدول قرار: أين تعيش القاعدة؟",
            en: "Decision table: where does the rule live?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "شكل ونوع وطول",
                "DTO بمزخرفات",
                "حدود سريعة قبل المنطق",
              ],
              cellsEn: [
                "Shape, type, length",
                "DTO decorators",
                "Fast boundary before logic",
              ],
            },
            {
              cellsAr: [
                "بريد مستخدم أصلًا",
                "الخدمة وقاعدة البيانات",
                "يحتاج حالة مخزنة",
              ],
              cellsEn: [
                "Email already taken",
                "Service and database",
                "Needs stored state",
              ],
            },
            {
              cellsAr: [
                "صلاحية فعل على مورد",
                "Guard وسياسة ملكية",
                "قرار هوية لا شكل",
              ],
              cellsEn: [
                "Permission on a resource",
                "Guard and ownership policy",
                "Identity decision, not shape",
              ],
            },
            {
              cellsAr: [
                "قيد سلامة أخير",
                "قيد قاعدة بيانات",
                "خط دفاع لا يُتجاوز",
              ],
              cellsEn: [
                "Last-resort integrity",
                "Database constraint",
                "Unbypassable defense line",
              ],
            },
          ],
        },
      },
      {
        "title": {
          "ar": "تطبيق عملي: رفض طلب تسجيل ناقص قبل أن يلمس قاعدة البيانات",
          "en": "Hands-on: rejecting an incomplete signup before it touches the database"
        },
        "paragraphs": {
          "ar": [
            "كائن نقل البيانات (DTO) شكل معلن لما يقبله مدخل الواجهة بالضبط، وأنبوب التحقق (Validation Pipe) حارس يفحص كل طلب وارد ضد هذا الشكل ويرفض المخالف برسالة واضحة. تخيّل نموذج تسجيل في منصة تعليمية يصل بلا بريد إلكتروني أو بعمر نصي بدل رقم؛ بلا حارس يصل الخلل إلى قاعدة البيانات وينفجر هناك برسالة غامضة.",
            "سطرًا سطرًا: @IsEmail() يفرض أن الحقل بريد إلكتروني صحيح الشكل. @IsInt() و@Min(5) يفرضان عمرًا صحيحًا لا يقل عن خمس سنوات. علامة التعجب بعد اسم الحقل تعني للمترجم: هذا الحقل سيُملأ حتمًا وقت التشغيل. حين يصل طلب مخالف يردّ NestJS برمز 400 وقائمة بالأخطاء حقلًا حقلًا، قبل أن تعمل أي شيفرة من منطقك. القاعدة: تحقق عند الباب، واجعل الداخل يفترض بيانات سليمة."
          ],
          "en": [
            "A data transfer object (DTO) is a declared shape for exactly what an API input accepts, and a validation pipe is a guard checking every incoming request against that shape, rejecting violations with a clear message. Imagine a signup form on a learning platform arriving with no email or a text age instead of a number; without a guard the defect reaches the database and explodes there with a cryptic message.",
            "Line by line: @IsEmail() requires the field to be a well-formed email. @IsInt() and @Min(5) require an integer age of at least five. The exclamation mark after the field name tells the compiler: this field will definitely be filled at runtime. When a violating request arrives, NestJS answers 400 with a field-by-field error list, before any of your logic runs. The rule: validate at the door, and let the inside assume sound data."
          ]
        },
        "code": {
          "language": "typescript",
          "snippet": "import { IsEmail, IsInt, Min } from 'class-validator';\n\n// شكل طلب التسجيل المقبول بالضبط\nexport class CreateStudentDto {\n  @IsEmail()          // يجب أن يكون بريدًا صحيح الشكل\n  email!: string;\n\n  @IsInt()            // يجب أن يكون عددًا صحيحًا\n  @Min(5)             // ولا يقل عن خمس سنوات\n  age!: number;\n}",
          "explanation": {
            "ar": "زخارف التحقق تعلن قواعد كل حقل، وأنبوب التحقق يرفض المخالف برمز 400 قبل منطقك.",
            "en": "Validation decorators declare each field's rules, and the validation pipe rejects violations with 400 before your logic."
          },
          "expectedOutput": "POST /students  {\"email\": \"not-an-email\", \"age\": 3}\n-> 400 Bad Request\n   email must be an email; age must not be less than 5"
        }
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "DTO هو نموذج القاعدة نفسه",
          en: "DTO is the database model itself",
        },
        body: {
          ar: "تكشف حقولًا داخلية وتقيد العقد بالتخزين؛ افصلهما دائمًا.",
          en: "Exposes internal fields and ties contract to storage; always separate them.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "ValidationPipe بلا whitelist",
          en: "ValidationPipe without whitelist",
        },
        body: {
          ar: "حقول زائدة تمر للخدمة وقد تُحفظ؛ فعّل القائمة البيضاء والرفض.",
          en: "Extra fields pass to the service and may persist; enable whitelist and forbidding.",
        },
      },
      {
        kind: "warning",
        title: { ar: "تحقق في العميل فقط", en: "Client-only validation" },
        body: {
          ar: "العميل يُتجاوز بـcurl؛ الخادم هو الحكم الوحيد الموثوق.",
          en: "The client is bypassed with curl; the server is the only trusted judge.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: DTO تسجيل", en: "Exercise: signup DTO" },
        prompt: {
          ar: "اكتب RegisterDto: بريد صحيح وكلمة مرور 10+ واسم 2-60، واختبر ثلاث مخالفات.",
          en: "Write RegisterDto: valid email, password 10+, name 2-60; test three violations.",
        },
        requirements: {
          ar: ["IsEmail وMinLength", "ردود 400 موثقة"],
          en: ["IsEmail and MinLength", "Documented 400 responses"],
        },
        hint: {
          ar: "رسائل مخصصة بـmessage في المزخرف.",
          en: "Custom messages via decorator message.",
        },
        solution: {
          language: "typescript",
          code: "export class RegisterDto {\n  @IsEmail() email: string;\n  @IsString() @MinLength(10) password: string;\n  @IsString() @MinLength(2) @MaxLength(60) name: string;\n}",
          explanation: {
            ar: "عقد تسجيل صارم عند الحدود.",
            en: "Strict signup contract at the boundary.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: هجوم تعيين جماعي",
          en: "Exercise: mass-assignment attack",
        },
        prompt: {
          ar: "أرسل role=admin مع تسجيل صحيح قبل whitelist وبعدها ووثق الفرق.",
          en: "Send role=admin with valid signup before and after whitelist; document the difference.",
        },
        requirements: {
          ar: ["قبل: يمر الحقل", "بعد: رفض 400"],
          en: ["Before: field passes", "After: 400 rejection"],
        },
        hint: {
          ar: "forbidNonWhitelisted يجعل الرفض صريحًا.",
          en: "forbidNonWhitelisted makes rejection explicit.",
        },
        solution: {
          language: "typescript",
          code: '// curl -X POST /auth/register -d \'{"email":"a@b.co","password":"long-enough","name":"Sara","role":"admin"}\'\n// -> 400 ["property role should not exist"]',
          explanation: {
            ar: "هجوم حقيقي يُصد عند الحدود.",
            en: "A real attack stopped at the boundary.",
          },
        },
      },
    ],
    takeawaysAr: [
      "DTO عقد حدود لا نموذج تخزين.",
      "ValidationPipe عالمي صارم مرة واحدة.",
      "whitelist ضد التعيين الجماعي.",
      "PartialType للتحديث بلا تكرار.",
      "قواعد الحالة في الخدمة لا DTO.",
    ],
    takeawaysEn: [
      "DTO is a boundary contract, not storage model.",
      "Strict global ValidationPipe once.",
      "Whitelist against mass assignment.",
      "PartialType for updates without duplication.",
      "State rules in the service, not DTO.",
    ],
    glossary: [
      {
        term: "DTO",
        definition: {
          ar: "كائن نقل بيانات يعلن شكل مدخل.",
          en: "Data transfer object declaring input shape.",
        },
      },
      {
        term: "ValidationPipe",
        definition: {
          ar: "أنبوب يفحص المدخل قبل المنطق.",
          en: "Pipe validating input before logic.",
        },
      },
      {
        term: "Whitelist",
        definition: {
          ar: "قائمة بيضاء تحذف غير المعلن.",
          en: "Allowlist stripping undeclared fields.",
        },
      },
      {
        term: "Mass assignment",
        definition: {
          ar: "تعيين جماعي: حقن حقول حساسة.",
          en: "Injecting sensitive fields en masse.",
        },
      },
      {
        term: "PartialType",
        definition: {
          ar: "اشتقاق DTO كل حقوله اختيارية.",
          en: "Deriving an all-optional DTO.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import { IsBoolean, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';\n\nexport class CreateTaskDto {\n  @IsString()\n  @MinLength(3)\n  @MaxLength(120)\n  title: string;\n\n  @IsOptional()\n  @IsBoolean()\n  done?: boolean;\n}",
    quiz: [
      {
        questionAr: "عميل أرسل isAdmin=true في تسجيل. دفاعك الأول؟",
        questionEn: "Client sent isAdmin=true at signup. First defense?",
        optionsAr: [
          "إخفاء الحقل في الواجهة",
          "ثقة بالعميل",
          "whitelist مع forbidNonWhitelisted",
          "حذف يدوي لاحقًا",
        ],
        optionsEn: [
          "Hide field in UI",
          "Trust the client",
          "whitelist with forbidNonWhitelisted",
          "Manual delete later",
        ],
        answer: 2,
        explanationAr: "غير المعلن يُرفض عند الحدود.",
        explanationEn: "Undeclared fields rejected at the boundary.",
      },
      {
        questionAr: "قاعدة «البريد مستخدم أصلًا» مكانها؟",
        questionEn: "Where does 'email already taken' belong?",
        optionsAr: [
          "مزخرف DTO فقط",
          "المتحكم وحده",
          "العميل",
          "الخدمة وقيد قاعدة البيانات",
        ],
        optionsEn: [
          "DTO decorator only",
          "Controller alone",
          "The client",
          "Service and database constraint",
        ],
        answer: 3,
        explanationAr: "تحتاج حالة مخزنة لا شكلًا.",
        explanationEn: "It needs stored state, not shape.",
      },
      {
        questionAr: "PATCH يقبل حقلًا واحدًا من خمسة. الأداة؟",
        questionEn: "PATCH accepts one of five fields. Tool?",
        optionsAr: [
          "PartialType من DTO الإنشاء",
          "نسخ DTO وتعديله يدويًا",
          "بلا DTO أصلًا",
          "DTO الإنشاء كما هو",
        ],
        optionsEn: [
          "PartialType from create DTO",
          "Copy and hand-edit DTO",
          "No DTO at all",
          "Create DTO as-is",
        ],
        answer: 0,
        explanationAr: "اشتقاق بلا انحراف قواعد.",
        explanationEn: "Derivation without rule drift.",
      },
      {
        questionAr: "تحقق العميل كافٍ لأن الواجهة تمنع الخطأ؟",
        questionEn: "Is client validation enough since UI prevents errors?",
        optionsAr: [
          "نعم دائمًا",
          "لا، curl يتجاوز الواجهة والخادم الحكم",
          "نعم للإنتاج فقط",
          "نعم مع HTTPS",
        ],
        optionsEn: [
          "Yes always",
          "No, curl bypasses UI; server is judge",
          "Yes in production only",
          "Yes with HTTPS",
        ],
        answer: 1,
        explanationAr: "كل مدخل غير موثوق حتى يفحصه الخادم.",
        explanationEn: "All input untrusted until server checks it.",
      },
    ],
  },
  {
    slug: "pipes-transform-serialization",
    titleAr:
      "الأنابيب والتحويل والتسلسل (Pipes, Transformation & Serialization): مدخل نظيف ومخرج آمن",
    titleEn:
      "Pipes, transformation, and serialization: clean input, safe output",
    summaryAr:
      "أنابيب مدمجة ومخصصة تحوّل وتتحقق، وتسلسل المخرج يخفي كلمات المرور والحقول الداخلية قبل مغادرة الخادم.",
    summaryEn:
      "Built-in and custom pipes transform and validate; output serialization hides passwords and internal fields before leaving the server.",
    duration: "75 دقيقة",
    source: "https://docs.nestjs.com/pipes",
    prerequisitesAr: ["الدرس السابق: DTOs والتحقق."],
    prerequisitesEn: ["Previous lesson: DTOs and validation."],
    objectivesAr: [
      "استخدام ParseIntPipe وParseUUIDPipe وDefaultValuePipe.",
      "كتابة أنبوب مخصص بواجهة PipeTransform.",
      "تحويل أنواع Query بأمان مع حدود قصوى.",
      "تسلسل المخرج بـClassSerializerInterceptor و@Exclude.",
      "فصل كيان التخزين عن شكل الرد العام.",
    ],
    objectivesEn: [
      "Use ParseIntPipe, ParseUUIDPipe, and DefaultValuePipe.",
      "Write a custom pipe with the PipeTransform interface.",
      "Safely transform query types with caps.",
      "Serialize output with ClassSerializerInterceptor and @Exclude.",
      "Separate storage entity from public response shape.",
    ],
    explanationAr: [
      "الأنبوب (Pipe) يعمل قبل دالة المتحكم على قيمة واحدة: يحوّلها أو يتحقق منها أو يرفضها. ParseIntPipe يجعل ‎:id‎ رقمًا أو 400، وParseUUIDPipe يفرض UUID، وDefaultValuePipe يعطي افتراضيًا لغائب. أنبوب مخصص ينفذ PipeTransform بدالة transform.",
      "التسلسل (Serialization) وجه العملة الآخر: ما يخرج. ClassSerializerInterceptor مع ‎@Exclude‎ على كلمة المرور و‎@Expose‎ المحسوب يمنع تسرب حقول داخلية. لكن الأقوى: DTO رد صريح يبنيه المتحكم أو الخدمة، فلا يخرج إلا ما أعلنته.",
      "القاعدة الذهبية حدود مزدوجة: مدخل بقائمة بيضاء ومخرج بقائمة بيضاء. أكثر تسربات API ليست اختراقًا عبقريًا بل كيان قاعدة أُرجع كما هو فخرجت تجزئة كلمة المرور معه.",
    ],
    explanationEn: [
      "A pipe runs before the controller method on one value: transform, validate, or reject. ParseIntPipe makes :id a number or 400, ParseUUIDPipe enforces UUID, DefaultValuePipe supplies a default for missing. A custom pipe implements PipeTransform with a transform method.",
      "Serialization is the other side: what goes out. ClassSerializerInterceptor with @Exclude on password and computed @Expose prevents internal-field leaks. Stronger still: an explicit response DTO built by controller or service, so only declared fields leave.",
      "The golden rule is double boundaries: allowlisted input and allowlisted output. Most API leaks are not genius hacks but a database entity returned as-is, password hash included.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "أنبوب مدمج يحوّل معرفًا نصيًا لرقم أو يرفض.",
            "شرح سطرًا سطرًا: (1) ‎:id‎ يصل نصًا من العنوان دائمًا. (2) ParseIntPipe يحوّله رقمًا صحيحًا. (3) غير الرقمي يُرفض 400 قبل الخدمة. (4) الخدمة تستلم number مضمونًا.",
            "غيّر قيمة واحدة بنفسك وأعد التشغيل ولاحظ الفرق؛ هذا التحقق بيدك جزء من الدرس لا زينة.",
          ],
          en: [
            "A built-in pipe converting a text id to number or rejecting.",
            "Line by line: (1) :id arrives as text from the URL always. (2) ParseIntPipe converts it to an integer. (3) Non-numeric is rejected 400 before the service. (4) The service receives a guaranteed number.",
            "Change one value yourself, rerun, and watch the difference; verifying by hand is part of the lesson, not decoration.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "@Get(':id')\nfindOne(@Param('id', ParseIntPipe) id: number) {\n  return this.tasksService.findOne(id);\n}",
          explanation: {
            ar: "المثال السهل كامل وقابل للنسخ؛ النتيجة الحرفية أسفله هي ما يجب أن تراه.",
            en: "The easy example is complete and copyable; the literal result below is what you should see.",
          },
          expectedOutput:
            'GET /tasks/abc -> 400 "Validation failed (numeric string is expected)"',
        },
      },
      {
        title: {
          ar: "أنبوب مخصص: ترقيم آمن (Custom Pipe: Safe Pagination)",
          en: "Custom pipe: safe pagination",
        },
        paragraphs: {
          ar: [
            "أنبوب ترقيم يحوّل page وlimit لرقمين بحدود: صفحة من 1 وحد أقصى 100. يمنع طلب مليون صف وقيما سالبة، ويُعاد استخدامه في كل قائمة.",
          ],
          en: [
            "A pagination pipe converts page and limit to bounded numbers: page from 1, limit capped at 100. It prevents million-row requests and negatives, reused on every list.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "@Injectable()\nexport class PaginationPipe implements PipeTransform {\n  transform(value: { page?: string; limit?: string }) {\n    const page = Math.max(1, Number(value.page) || 1);\n    const limit = Math.min(100, Math.max(1, Number(value.limit) || 20));\n    return { page, limit, skip: (page - 1) * limit };\n  }\n}",
          explanation: {
            ar: "حدود قصوى ودنيا مهما أرسل العميل.",
            en: "Caps and floors whatever the client sends.",
          },
          expectedOutput:
            "?page=-3&limit=100000 -> { page: 1, limit: 100, skip: 0 }",
        },
      },
      {
        title: {
          ar: "تسلسل مخرج آمن (Safe Output Serialization)",
          en: "Safe output serialization",
        },
        paragraphs: {
          ar: [
            "كيان مستخدم فيه passwordHash لا يخرج أبدًا. ‎@Exclude‎ مع معترض التسلسل يخفيه، وDTO رد صريح أوضح عقدًا. اختر واحدًا وطبّقه بلا استثناء، واختبر أن الرد لا يحوي الحقل.",
          ],
          en: [
            "A user entity's passwordHash must never leave. @Exclude with the serializer interceptor hides it; an explicit response DTO is a clearer contract. Pick one, apply without exception, and test the response lacks the field.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "export class UserResponseDto {\n  id: number;\n  email: string;\n  name: string;\n\n  static from(user: User): UserResponseDto {\n    return { id: user.id, email: user.email, name: user.name };\n  }\n}",
          explanation: {
            ar: "قائمة بيضاء للمخرج: المعلن فقط يخرج.",
            en: "Output allowlist: only declared fields leave.",
          },
          expectedOutput:
            '{"id":1,"email":"sara@example.com","name":"Sara"}  // no passwordHash',
        },
        table: {
          title: {
            ar: "جدول قرار: تحويل أم تحقق أم تسلسل؟",
            en: "Decision table: transform, validate, or serialize?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["معرف نصي لرقم", "ParseIntPipe", "تحويل ورفض مبكر"],
              cellsEn: [
                "Text id to number",
                "ParseIntPipe",
                "Transform and early reject",
              ],
            },
            {
              cellsAr: [
                "شكل جسم كامل",
                "ValidationPipe وDTO",
                "قواعد حقول متعددة",
              ],
              cellsEn: [
                "Whole body shape",
                "ValidationPipe and DTO",
                "Multi-field rules",
              ],
            },
            {
              cellsAr: [
                "حدود ترقيم خاصة",
                "أنبوب مخصص",
                "منطق قابل لإعادة الاستخدام",
              ],
              cellsEn: [
                "Custom pagination bounds",
                "Custom pipe",
                "Reusable logic",
              ],
            },
            {
              cellsAr: [
                "إخفاء حقول رد",
                "DTO رد أو @Exclude",
                "قائمة بيضاء للمخرج",
              ],
              cellsEn: [
                "Hiding response fields",
                "Response DTO or @Exclude",
                "Output allowlist",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إرجاع كيان القاعدة كما هو",
          en: "Returning the database entity as-is",
        },
        body: {
          ar: "تجزئة كلمة مرور وحقول داخلية تتسرب؛ DTO رد دائمًا.",
          en: "Password hash and internal fields leak; always a response DTO.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "Number(id) يدوي بلا فحص",
          en: "Manual Number(id) without check",
        },
        body: {
          ar: "NaN يصل الخدمة فيصير خطأ 500 غامضًا بدل 400 واضح.",
          en: "NaN reaches the service becoming a vague 500 instead of clear 400.",
        },
      },
      {
        kind: "warning",
        title: { ar: "حد ترقيم بلا سقف", en: "Pagination limit without cap" },
        body: {
          ar: "طلب واحد بمليون صف يخنق القاعدة والذاكرة.",
          en: "One million-row request chokes database and memory.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: أنبوب قصّ نص", en: "Exercise: trim pipe" },
        prompt: {
          ar: "اكتب أنبوبًا يقصّ مسافات عنوان ويحوّله لحالة عنوان بسيطة، واستخدمه على Query بحث.",
          en: "Write a pipe trimming a title and simple-title-casing it; use on a search query.",
        },
        requirements: {
          ar: ["PipeTransform", "اختبار قيم حدية"],
          en: ["PipeTransform", "Edge-value tests"],
        },
        hint: {
          ar: "transform يستلم القيمة ويرجع المحوّلة.",
          en: "transform receives value, returns converted.",
        },
        solution: {
          language: "typescript",
          code: "@Injectable()\nexport class TrimPipe implements PipeTransform<string, string> {\n  transform(value: string) { return value?.trim() ?? ''; }\n}",
          explanation: {
            ar: "تحويل صغير قابل لإعادة الاستخدام.",
            en: "Small reusable transformation.",
          },
        },
      },
      {
        title: { ar: "تمرين: اختبار تسرب", en: "Exercise: leak test" },
        prompt: {
          ar: "اطلب مستخدمًا وتأكد آليًا أن الرد بلا passwordHash وبلا role داخلي.",
          en: "Fetch a user and assert automatically the response has no passwordHash or internal role.",
        },
        requirements: {
          ar: ["فحص مفاتيح الرد", "فشل عند التسرب"],
          en: ["Check response keys", "Fail on leak"],
        },
        hint: {
          ar: "Object.keys والتحقق من الغياب.",
          en: "Object.keys and absence assertion.",
        },
        solution: {
          language: "typescript",
          code: "const body = await request(app).get('/users/1').expect(200);\nexpect(body.body).not.toHaveProperty('passwordHash');",
          explanation: {
            ar: "التسرب يُكشف باختبار لا بأمل.",
            en: "Leaks are caught by tests, not hope.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الأنبوب يحوّل ويرفض قبل المنطق.",
      "المدمج أولًا والمخصص لحاجة خاصة.",
      "المخرج قائمة بيضاء كالمدخل.",
      "كيان القاعدة لا يخرج كما هو أبدًا.",
      "سقف ترقيم يحمي القاعدة.",
    ],
    takeawaysEn: [
      "Pipes transform and reject before logic.",
      "Built-in first, custom for special needs.",
      "Output allowlist like input.",
      "Database entity never leaves as-is.",
      "Pagination cap protects the database.",
    ],
    glossary: [
      {
        term: "Pipe",
        definition: {
          ar: "أنبوب يحوّل قيمة أو يتحقق منها.",
          en: "Transforms or validates a value.",
        },
      },
      {
        term: "Serialization",
        definition: {
          ar: "تسلسل: تشكيل ما يخرج للعميل.",
          en: "Shaping what leaves to the client.",
        },
      },
      {
        term: "Exclude",
        definition: {
          ar: "استبعاد حقل من المخرج.",
          en: "Excluding a field from output.",
        },
      },
      {
        term: "Response DTO",
        definition: {
          ar: "DTO رد يعلن الحقول الخارجة فقط.",
          en: "Response DTO declaring outgoing fields only.",
        },
      },
      {
        term: "Transform",
        definition: {
          ar: "تحويل نوع أو قيمة لصورة أخرى.",
          en: "Converting a type or value.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "@Get(':id')\nfindOne(@Param('id', ParseIntPipe) id: number) {\n  return this.tasksService.findOne(id);\n}",
    quiz: [
      {
        questionAr: "GET /tasks/abc رد 500. الإصلاح الأنظف؟",
        questionEn: "GET /tasks/abc returns 500. Cleanest fix?",
        optionsAr: [
          "try/catch في كل مكان",
          "تجاهل الخطأ",
          "تحويل id لنص دائمًا",
          "ParseIntPipe يرفض 400 قبل الخدمة",
        ],
        optionsEn: [
          "try/catch everywhere",
          "Ignore the error",
          "Always make id text",
          "ParseIntPipe rejects 400 before service",
        ],
        answer: 3,
        explanationAr: "رفض مبكر واضح عند الحدود.",
        explanationEn: "Early clear rejection at boundary.",
      },
      {
        questionAr: "رد مستخدم يحوي passwordHash. السبب؟",
        questionEn: "User response contains passwordHash. Cause?",
        optionsAr: [
          "كيان قاعدة أُرجع كما هو بلا DTO رد",
          "HTTPS ناقص",
          "المنفذ خطأ",
          "CORS مفتوح",
        ],
        optionsEn: [
          "Entity returned as-is without response DTO",
          "Missing HTTPS",
          "Wrong port",
          "Open CORS",
        ],
        answer: 0,
        explanationAr: "المخرج يحتاج قائمة بيضاء.",
        explanationEn: "Output needs an allowlist.",
      },
      {
        questionAr: "limit=1000000 في قائمة. دفاعك؟",
        questionEn: "limit=1000000 on a list. Defense?",
        optionsAr: [
          "ثقة بالعميل",
          "سقف ترقيم في أنبوب أو DTO",
          "ذاكرة أكبر فقط",
          "حذف الترقيم",
        ],
        optionsEn: [
          "Trust client",
          "Pagination cap in pipe or DTO",
          "Just more memory",
          "Remove pagination",
        ],
        answer: 1,
        explanationAr: "حد أقصى مهما طلب العميل.",
        explanationEn: "A maximum whatever the client asks.",
      },
      {
        questionAr: "أنبوب مخصص يبرر متى؟",
        questionEn: "When is a custom pipe justified?",
        optionsAr: [
          "لكل حقل بلا استثناء",
          "بدل DTO الجسم",
          "تحويل متكرر بقواعد خاصة كترقيم آمن",
          "لإخفاء منطق عمل",
        ],
        optionsEn: [
          "For every field without exception",
          "Instead of body DTO",
          "Repeated transform with special rules like safe pagination",
          "To hide business logic",
        ],
        answer: 2,
        explanationAr: "إعادة استخدام بقواعد واضحة.",
        explanationEn: "Reuse with clear rules.",
      },
    ],
  },
  {
    slug: "guards-jwt-authentication",
    titleAr:
      "الحراس ومصادقة JWT (Guards & JWT Authentication): هوية موقعة وكلمات مرور مجزأة بأمان",
    titleEn:
      "Guards and JWT authentication: signed identity and safely hashed passwords",
    summaryAr:
      "تسجيل ودخول بكلمة مرور مجزأة بـbcrypt أو argon2، ورمز JWT موقع قصير العمر، وحارس يرفض المجهول بـ401 قبل المتحكم.",
    summaryEn:
      "Signup and login with bcrypt/argon2-hashed passwords, a short-lived signed JWT, and a guard rejecting anonymous requests with 401 before the controller.",
    duration: "75 دقيقة",
    source: "https://docs.nestjs.com/security/authentication",
    prerequisitesAr: ["الدرس السابق: أنابيب وتسلسل آمن."],
    prerequisitesEn: ["Previous lesson: pipes and safe serialization."],
    objectivesAr: [
      "تجزئة كلمة مرور ومقارنتها دون تخزينها صريحة أبدًا.",
      "إصدار JWT موقع بحمولة صغيرة وعمر قصير.",
      "كتابة حارس مصادقة يتحقق من الرمز ويرفض 401.",
      "جعل الحارس عالميًا مع استثناء @Public للمسارات العامة.",
      "تمييز 401 مصادقة عن 403 تفويض.",
    ],
    objectivesEn: [
      "Hash and compare passwords without ever storing them plain.",
      "Issue a signed JWT with small payload and short lifetime.",
      "Write an auth guard verifying the token and rejecting 401.",
      "Make the guard global with @Public exceptions for open routes.",
      "Distinguish 401 authentication from 403 authorization.",
    ],
    explanationAr: [
      "المصادقة (Authentication) سؤال من أنت؟ كلمة المرور تُجزأ (Hash) بخوارزمية بطيئة مملحة مثل argon2 أو bcrypt وتُخزن التجزئة فقط؛ عند الدخول تقارن التجزئة لا فكها. لا تشفير قابل للعكس ولا MD5 سريع أبدًا لكلمات المرور.",
      "بعد دخول ناجح يصدر الخادم JWT: ترويسة وحمولة (sub وemail وأدوار) وتوقيع بسر الخادم. العميل يرسله Bearer في ترويسة Authorization. التوقيع يمنع التلاعب لا الإخفاء؛ الحمولة مقروءة لأي حامل، فلا أسرار فيها، وعمرها قصير كربع ساعة مع رمز تحديث عند الحاجة.",
      "الحارس (Guard) يعمل قبل المتحكم ويقرر السماح أو الرفض. حارس عالمي يحمي كل شيء افتراضيًا، ومزخرف ‎@Public‎ يستثني الدخول والتسجيل والصحة. الافتراضي المغلق أأمن من فتح كل مسار يدويًا ونسيان واحد.",
    ],
    explanationEn: [
      "Authentication asks who are you? Passwords are hashed with a slow salted algorithm like argon2 or bcrypt, storing only the hash; login compares hashes, never decrypts. No reversible encryption and never fast MD5 for passwords.",
      "After successful login the server issues a JWT: header, payload (sub, email, roles), and signature with the server secret. The client sends it as Bearer in Authorization. Signing prevents tampering, not reading; payload is readable by any holder, so no secrets in it, and lifetime is short like fifteen minutes with a refresh token if needed.",
      "A guard runs before the controller deciding allow or deny. A global guard protects everything by default, and @Public exempts login, signup, and health. Default-closed is safer than opening each route manually and forgetting one.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "حارس يتحقق من رمز Bearer ويرفض الغائب.",
            "شرح سطرًا سطرًا: (1) CanActivate واجهة الحارس: سماح أو رفض. (2) نقرأ ترويسة Authorization من الطلب. (3) غياب الرمز رفض 401 فوري. (4) التحقق من التوقيع والعمر ثم إرفاق المستخدم.",
            "غيّر قيمة واحدة بنفسك وأعد التشغيل ولاحظ الفرق؛ هذا التحقق بيدك جزء من الدرس لا زينة.",
          ],
          en: [
            "A guard verifying a Bearer token and rejecting missing ones.",
            "Line by line: (1) CanActivate is the guard interface: allow or deny. (2) Read the Authorization header from the request. (3) Missing token is an immediate 401. (4) Verify signature and expiry, then attach the user.",
            "Change one value yourself, rerun, and watch the difference; verifying by hand is part of the lesson, not decoration.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "@Injectable()\nexport class JwtAuthGuard implements CanActivate {\n  constructor(private readonly jwt: JwtService) {}\n\n  async canActivate(context: ExecutionContext): Promise<boolean> {\n    const request = context.switchToHttp().getRequest();\n    const token = request.headers.authorization?.replace('Bearer ', '');\n    if (!token) throw new UnauthorizedException('Missing token');\n    request.user = await this.jwt.verifyAsync(token);\n    return true;\n  }\n}",
          explanation: {
            ar: "المثال السهل كامل وقابل للنسخ؛ النتيجة الحرفية أسفله هي ما يجب أن تراه.",
            en: "The easy example is complete and copyable; the literal result below is what you should see.",
          },
          expectedOutput:
            'GET /tasks (no token) -> 401 {"message":"Missing token"}',
        },
      },
      {
        title: {
          ar: "تسجيل ودخول آمنان (Secure Signup & Login)",
          en: "Secure signup and login",
        },
        paragraphs: {
          ar: [
            "التسجيل يجزئ ثم يحفظ، والدخول يبحث بالبريد ويقارن التجزئة ويصدر رمزًا. رسالة خطأ الدخول عامة واحدة «بيانات غير صحيحة» حتى لا تكشف وجود البريد من عدمه.",
          ],
          en: [
            "Signup hashes then stores; login finds by email, compares hash, issues token. Login error is one generic 'invalid credentials' so as not to reveal whether the email exists.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "async login(email: string, password: string) {\n  const user = await this.users.findByEmail(email);\n  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {\n    throw new UnauthorizedException('Invalid credentials');\n  }\n  const payload = { sub: user.id, email: user.email, roles: user.roles };\n  return { accessToken: await this.jwt.signAsync(payload) };\n}",
          explanation: {
            ar: "حمولة صغيرة بلا أسرار وتوقيع بسر بيئة.",
            en: "Small payload, no secrets, signed with env secret.",
          },
          expectedOutput:
            'POST /auth/login -> 200 {"accessToken":"eyJhbGciOi..."}',
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: سر JWT في البيئة",
            en: "Security: JWT secret in environment",
          },
          body: {
            ar: "سر ضعيف أو في Git يعني تزوير رموز لأي مستخدم؛ سر طويل عشوائي في البيئة وتدوير عند التسرب.",
            en: "A weak or committed secret means forging tokens for any user; long random env secret, rotate on leak.",
          },
        },
      },
      {
        title: {
          ar: "حارس عالمي ومسارات عامة (Global Guard & @Public)",
          en: "Global guard and @Public routes",
        },
        paragraphs: {
          ar: [
            "سجّل الحارس APP_GUARD فيحمي كل مسار، وعلّم العامة بـ‎@Public‎ يقرؤها الحارس عبر Reflector. مسار جديد محمي تلقائيًا حتى تقرر فتحه، عكس الافتراضي الخطر.",
          ],
          en: [
            "Register the guard as APP_GUARD protecting every route; mark public ones with @Public read via Reflector. A new route is protected automatically until you decide to open it, the opposite of the dangerous default.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "export const Public = () => SetMetadata('isPublic', true);\n\n// in guard:\nconst isPublic = this.reflector.getAllAndOverride<boolean>('isPublic', [\n  context.getHandler(), context.getClass(),\n]);\nif (isPublic) return true;",
          explanation: {
            ar: "استثناء صريح مرئي في الشيفرة عند المراجعة.",
            en: "Explicit exception visible in code review.",
          },
          expectedOutput:
            "@Public() POST /auth/login -> 200 ; GET /tasks -> 401 without token",
        },
        table: {
          title: {
            ar: "جدول قرار: آلية هوية؟",
            en: "Decision table: identity mechanism?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "API لعملاء ويب وجوال",
                "JWT Bearer قصير العمر",
                "بلا حالة خادم وسهل التوسع",
              ],
              cellsEn: [
                "API for web and mobile clients",
                "Short-lived JWT Bearer",
                "Stateless and scales easily",
              ],
            },
            {
              cellsAr: [
                "موقع تقليدي بجلسات",
                "جلسة وكعكة HttpOnly",
                "إلغاء فوري وتحكم خادم",
              ],
              cellsEn: [
                "Traditional site with sessions",
                "Session with HttpOnly cookie",
                "Instant revocation, server control",
              ],
            },
            {
              cellsAr: [
                "دخول عبر Google وغيره",
                "OAuth2/OIDC",
                "لا كلمات مرور عندك أصلًا",
              ],
              cellsEn: [
                "Login via Google etc.",
                "OAuth2/OIDC",
                "No passwords stored by you",
              ],
            },
            {
              cellsAr: [
                "خدمة لخدمة داخلية",
                "mTLS أو رمز خدمة",
                "هوية آلة لا إنسان",
              ],
              cellsEn: [
                "Internal service-to-service",
                "mTLS or service token",
                "Machine identity, not human",
              ],
            },
          ],
        },
      },
      {
        "title": {
          "ar": "تطبيق عملي: حارس يمنع الزائر من صفحة حسابه",
          "en": "Hands-on: a guard keeping visitors out of the account page"
        },
        "paragraphs": {
          "ar": [
            "الحارس (Guard) مكوّن يقرر قبل تنفيذ المعالج: هل يُسمح لهذا الطلب بالمرور؟ رمز JWT بطاقة موقّعة يحملها العميل بعد تسجيل الدخول تثبت هويته دون جلسة محفوظة في الخادم. تخيّل صفحة «كورساتي» في منصة تعليمية: زائر بلا بطاقة يجب أن يتلقى 401 لا قائمة فارغة مربكة.",
            "سطرًا سطرًا: @UseGuards(AuthGuard('jwt')) يضع الحارس على هذا المسار وحده. حين يصل طلب، يقرأ الحارس ترويسة Authorization ويتحقق من توقيع البطاقة وصلاحيتها؛ إن نجح مرّر الطلب وأرفق بيانات المستخدم، وإن فشل أوقف كل شيء برمز 401. لاحظ أن المعالج نفسه لا يعرف شيئًا عن البطاقات؛ فصلٌ نظيف يجعل كل مسار محمي بسطر واحد قابل للمراجعة. وتذكّر أن الحارس يثبت الهوية، أما صلاحية الوصول لبيانات غيرك فسؤال آخر تجيب عنه طبقة التخويل."
          ],
          "en": [
            "A guard is a component deciding before the handler runs: may this request pass? A JWT is a signed token the client carries after login, proving identity without a server-side session. Imagine a 'my courses' page on a learning platform: a visitor without a token must receive 401, not a confusing empty list.",
            "Line by line: @UseGuards(AuthGuard('jwt')) places the guard on this route alone. When a request arrives, the guard reads the Authorization header and verifies the token's signature and expiry; on success it passes the request with user data attached, on failure it stops everything with 401. Notice the handler itself knows nothing about tokens; clean separation making every protected route one reviewable line. Remember the guard proves identity, while permission to reach someone else's data is another question answered by the authorization layer."
          ]
        },
        "code": {
          "language": "typescript",
          "snippet": "@Controller('my-courses')\nexport class MyCoursesController {\n  // الحارس يفحص بطاقة JWT قبل تنفيذ المعالج\n  @UseGuards(AuthGuard('jwt'))\n  @Get()\n  list(@Request() req) {\n    // هنا المستخدم موثّق حتمًا، وبطاقته في req.user\n    return this.courses.findByStudent(req.user.id);\n  }\n}",
          "explanation": {
            "ar": "سطر واحد يحمي المسار: بلا بطاقة صالحة يردّ الحارس 401 ولا يعمل المعالج أصلًا.",
            "en": "One line protects the route: without a valid token the guard answers 401 and the handler never runs."
          },
          "expectedOutput": "GET /my-courses            (بلا بطاقة)  -> 401 Unauthorized\nGET /my-courses  Authorization: Bearer <jwt>  -> 200 [ ... ]"
        }
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تخزين كلمة مرور صريحة أو MD5",
          en: "Storing plain or MD5 passwords",
        },
        body: {
          ar: "تسرب واحد يكشف كل الحسابات؛ argon2 أو bcrypt بملح وكلفة.",
          en: "One leak exposes every account; argon2 or bcrypt with salt and cost.",
        },
      },
      {
        kind: "warning",
        title: { ar: "أسرار في حمولة JWT", en: "Secrets in JWT payload" },
        body: {
          ar: "الحمولة مقروءة لأي حامل؛ التوقيع سلامة لا سرية.",
          en: "Payload is readable by any holder; signing is integrity, not secrecy.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "حماية مسارات يدويًا واحدًا واحدًا",
          en: "Protecting routes one by one manually",
        },
        body: {
          ar: "مسار منسي مفتوح؛ عالمي مغلق واستثناء @Public صريح.",
          en: "A forgotten route is open; global closed with explicit @Public.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: تسجيل مجزأ", en: "Exercise: hashed signup" },
        prompt: {
          ar: "نفّذ تسجيلًا يجزئ بـbcrypt بكلفة 12 وتأكد أن القاعدة بلا كلمة صريحة.",
          en: "Implement signup hashing with bcrypt cost 12; verify the database holds no plain password.",
        },
        requirements: {
          ar: ["تجزئة قبل الحفظ", "فحص صف القاعدة"],
          en: ["Hash before storing", "Inspect the database row"],
        },
        hint: {
          ar: "bcrypt.hash(password, 12)",
          en: "bcrypt.hash(password, 12)",
        },
        solution: {
          language: "typescript",
          code: "const passwordHash = await bcrypt.hash(dto.password, 12);\nawait this.users.create({ email: dto.email, passwordHash });",
          explanation: {
            ar: "تجزئة مملحة بطيئة فقط تُخزن.",
            en: "Only a slow salted hash is stored.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مسار عام وخاص",
          en: "Exercise: public and private routes",
        },
        prompt: {
          ar: "اجعل /health عامًا و/tasks خاصًا واختبر الحالات الثلاث: بلا رمز وبرمز فاسد وبرمز صحيح.",
          en: "Make /health public and /tasks private; test three cases: no token, bad token, good token.",
        },
        requirements: {
          ar: ["401 بلا رمز", "200 برمز صحيح"],
          en: ["401 without token", "200 with good token"],
        },
        hint: { ar: "@Public على الصحة فقط.", en: "@Public on health only." },
        solution: {
          language: "typescript",
          code: "@Public()\n@Get('health')\nhealth() { return { status: 'ok' }; }",
          explanation: {
            ar: "افتراضي مغلق واستثناء مرئي.",
            en: "Default closed, visible exception.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كلمات المرور تجزئة بطيئة مملحة فقط.",
      "JWT موقع قصير العمر بلا أسرار.",
      "حارس عالمي مغلق و@Public استثناء.",
      "401 هوية و403 صلاحية.",
      "رسالة دخول عامة لا تكشف وجود حساب.",
    ],
    takeawaysEn: [
      "Passwords: slow salted hash only.",
      "Signed short-lived JWT, no secrets.",
      "Global closed guard, @Public exception.",
      "401 identity, 403 permission.",
      "Generic login error reveals no account existence.",
    ],
    glossary: [
      {
        term: "Authentication",
        definition: {
          ar: "مصادقة: التحقق من الهوية.",
          en: "Verifying identity.",
        },
      },
      {
        term: "Guard",
        definition: {
          ar: "حارس يقرر السماح قبل المتحكم.",
          en: "Decides allow/deny before controller.",
        },
      },
      {
        term: "JWT",
        definition: {
          ar: "رمز موقع يحمل حمولة هوية.",
          en: "Signed token carrying identity payload.",
        },
      },
      {
        term: "Hash",
        definition: {
          ar: "تجزئة أحادية الاتجاه لكلمة المرور.",
          en: "One-way password hashing.",
        },
      },
      {
        term: "Bearer token",
        definition: {
          ar: "رمز يُرسل في ترويسة Authorization.",
          en: "Token sent in Authorization header.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "@Injectable()\nexport class JwtAuthGuard implements CanActivate {\n  constructor(private readonly jwt: JwtService) {}\n\n  async canActivate(context: ExecutionContext): Promise<boolean> {\n    const request = context.switchToHttp().getRequest();\n    const token = request.headers.authorization?.replace('Bearer ', '');\n    if (!token) throw new UnauthorizedException('Missing token');\n    request.user = await this.jwt.verifyAsync(token);\n    return true;\n  }\n}",
    quiz: [
      {
        questionAr: "قاعدة تسربت وفيها تجزئات bcrypt. وضع كلمات المرور؟",
        questionEn: "Database leaked with bcrypt hashes. Password situation?",
        optionsAr: [
          "محمية بكلفة كسر عالية لكل كلمة، مع إلزام تغيير احتياطًا",
          "مكشوفة فورًا كنص",
          "آمنة تمامًا بلا إجراء",
          "قابلة للفك بمفتاح",
        ],
        optionsEn: [
          "Protected by high per-password cracking cost; still force reset as precaution",
          "Instantly exposed as text",
          "Perfectly safe, no action",
          "Decryptable with a key",
        ],
        answer: 0,
        explanationAr: "التجزئة البطيئة تشتري وقتًا لا حصانة مطلقة.",
        explanationEn: "Slow hashing buys time, not absolute immunity.",
      },
      {
        questionAr: "حمولة JWT فيها رقم بطاقة. الخطر؟",
        questionEn: "JWT payload contains a card number. Danger?",
        optionsAr: [
          "لا خطر مع HTTPS",
          "أي حامل يقرؤها؛ التوقيع لا يخفي",
          "الخطر بطء فقط",
          "تُشفّر تلقائيًا",
        ],
        optionsEn: [
          "No danger with HTTPS",
          "Any holder reads it; signing does not hide",
          "Only slowness",
          "Auto-encrypted",
        ],
        answer: 1,
        explanationAr: "سلامة لا سرية.",
        explanationEn: "Integrity, not secrecy.",
      },
      {
        questionAr: "مسار جديد نسيت حمايته يدويًا. التصميم الأأمن؟",
        questionEn: "New route forgotten in manual protection. Safer design?",
        optionsAr: [
          "قائمة مسارات محمية في وثيقة",
          "تذكير في مراجعة",
          "حارس عالمي مغلق و@Public للعام",
          "حماية العميل",
        ],
        optionsEn: [
          "Protected-routes list in a doc",
          "Review reminder",
          "Global closed guard, @Public for open",
          "Client protection",
        ],
        answer: 2,
        explanationAr: "الافتراضي الآمن يحمي المنسي.",
        explanationEn: "Safe default protects the forgotten.",
      },
      {
        questionAr: "رمز صحيح لكن المستخدم ممنوع من الفعل. الحالة؟",
        questionEn: "Valid token but user forbidden from action. Status?",
        optionsAr: ["401", "404 دائمًا", "200 فارغ", "403"],
        optionsEn: ["401", "Always 404", "Empty 200", "403"],
        answer: 3,
        explanationAr: "هوية معروفة وصلاحية مرفوضة.",
        explanationEn: "Known identity, denied permission.",
      },
    ],
  },
  {
    slug: "authorization-rbac-ownership",
    titleAr:
      "التفويض والأدوار والملكية (Authorization, RBAC & Ownership): من يستطيع ماذا على أي مورد",
    titleEn:
      "Authorization, RBAC, and ownership: who may do what on which resource",
    summaryAr:
      "بعد الهوية يأتي الإذن: أدوار وصلاحيات بحارس ومزخرف، وفحص ملكية يمنع مستخدمًا من تعديل مورد غيره ولو عرف معرفه.",
    summaryEn:
      "After identity comes permission: roles and permissions via guard and decorator, plus ownership checks stopping users editing others' resources even knowing the id.",
    duration: "75 دقيقة",
    source: "https://docs.nestjs.com/security/authorization",
    prerequisitesAr: ["الدرس السابق: حراس ومصادقة JWT."],
    prerequisitesEn: ["Previous lesson: guards and JWT auth."],
    objectivesAr: [
      "تعريف أدوار وصلاحيات وتمييزها عن الهوية.",
      "كتابة RolesGuard يقرأ @Roles من بيانات وصفية.",
      "فحص ملكية مورد قبل تعديله أو حذفه.",
      "اختيار 403 أو 404 لإخفاء وجود مورد الغير.",
      "تصميم صلاحيات دقيقة بدل أدوار متضخمة.",
    ],
    objectivesEn: [
      "Define roles and permissions, distinct from identity.",
      "Write a RolesGuard reading @Roles metadata.",
      "Check resource ownership before update or delete.",
      "Choose 403 or 404 to hide others' resource existence.",
      "Design fine-grained permissions instead of bloated roles.",
    ],
    explanationAr: [
      "التفويض (Authorization) سؤال ماذا يُسمح لك؟ نموذج الأدوار RBAC يجمع صلاحيات في أدوار (admin وeditor وviewer) تُسند للمستخدمين. مزخرف ‎@Roles('admin')‎ يعلن المطلوب وحارس أدوار يقارن بأدوار الرمز أو القاعدة.",
      "الأدوار لا تكفي: مستخدم عادي يعدّل مهمته لا مهمة غيره، وهذا فحص ملكية (Ownership) في الخدمة: اجلب المورد وقارن ownerId بالمستخدم الحالي. معرفة المعرف ليست إذنًا؛ ثغرة IDOR الشهيرة هي غياب هذا الفحص.",
      "عند مورد غيرك: 403 تعلن وجوده ورفضك، و404 تخفي وجوده أصلًا. للبيانات الحساسة 404 أأمن، ولتجربة واضحة داخل فريق 403 أوضح. وثّق اختيارك وطبّقه باتساق.",
    ],
    explanationEn: [
      "Authorization asks what are you allowed? RBAC groups permissions into roles (admin, editor, viewer) assigned to users. @Roles('admin') declares the requirement and a roles guard compares with token or database roles.",
      "Roles are not enough: a normal user edits their own task, not another's; that is an ownership check in the service: fetch the resource and compare ownerId with current user. Knowing the id is not permission; the famous IDOR flaw is this missing check.",
      "For another's resource: 403 announces existence and refusal, 404 hides existence entirely. For sensitive data 404 is safer; for clear team UX 403 is clearer. Document your choice and apply consistently.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "مزخرف أدوار وحارس يقارن دور المستخدم.",
            "شرح سطرًا سطرًا: (1) Roles مزخرف بيانات وصفية يحمل الأدوار المطلوبة. (2) المسار حذف مستخدم: فعل إداري حساس. (3) الحارس يقرأ المطلوب ويقارن بأدوار الرمز. (4) غير المطابق يُرفض 403 قبل المتحكم.",
            "غيّر قيمة واحدة بنفسك وأعد التشغيل ولاحظ الفرق؛ هذا التحقق بيدك جزء من الدرس لا زينة.",
          ],
          en: [
            "A roles decorator and guard comparing the user's role.",
            "Line by line: (1) Roles is a metadata decorator carrying required roles. (2) The route deletes a user: a sensitive admin action. (3) Guard reads requirement and compares token roles. (4) Non-matching is rejected 403 before the controller.",
            "Change one value yourself, rerun, and watch the difference; verifying by hand is part of the lesson, not decoration.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "export const Roles = (...roles: string[]) => SetMetadata('roles', roles);\n\n@Roles('admin')\n@Delete(':id')\nremove(@Param('id', ParseIntPipe) id: number) {\n  return this.usersService.remove(id);\n}",
          explanation: {
            ar: "المثال السهل كامل وقابل للنسخ؛ النتيجة الحرفية أسفله هي ما يجب أن تراه.",
            en: "The easy example is complete and copyable; the literal result below is what you should see.",
          },
          expectedOutput: "DELETE /users/5 as viewer -> 403 Forbidden",
        },
      },
      {
        title: {
          ar: "حارس أدوار كامل (Complete Roles Guard)",
          en: "Complete roles guard",
        },
        paragraphs: {
          ar: [
            "الحارس يقرأ الأدوار المطلوبة بـReflector؛ إن لم تُعلن أدوار سمح، وإن أُعلنت اشترط تقاطعًا مع أدوار المستخدم. ترتيبه بعد حارس المصادقة حتى يوجد مستخدم أصلًا.",
          ],
          en: [
            "The guard reads required roles via Reflector; none declared means allow, declared means require intersection with user roles. It runs after the auth guard so a user exists at all.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "@Injectable()\nexport class RolesGuard implements CanActivate {\n  constructor(private reflector: Reflector) {}\n\n  canActivate(context: ExecutionContext): boolean {\n    const required = this.reflector.getAllAndOverride<string[]>('roles', [\n      context.getHandler(), context.getClass(),\n    ]);\n    if (!required?.length) return true;\n    const { user } = context.switchToHttp().getRequest();\n    return required.some((role) => user.roles?.includes(role));\n  }\n}",
          explanation: {
            ar: "تقاطع واحد يكفي للسماح.",
            en: "One intersection suffices to allow.",
          },
          expectedOutput: "admin token -> allow ; viewer token -> 403",
        },
      },
      {
        title: {
          ar: "فحص ملكية ضد IDOR (Ownership Check vs IDOR)",
          en: "Ownership check against IDOR",
        },
        paragraphs: {
          ar: [
            "في الخدمة: اجلب المهمة، فإن غابت أو ليست للمستخدم الحالي ارمِ NotFound لإخفاء الوجود. المشرف استثناء صريح بقاعدة مكتوبة لا بثغرة.",
          ],
          en: [
            "In the service: fetch the task; if missing or not the current user's, throw NotFound hiding existence. Admin is an explicit written exception, not a hole.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "async update(id: number, user: AuthUser, dto: UpdateTaskDto) {\n  const task = await this.tasks.findById(id);\n  if (!task || (task.ownerId !== user.id && !user.roles.includes('admin'))) {\n    throw new NotFoundException('Task not found');\n  }\n  return this.tasks.update(id, dto);\n}",
          explanation: {
            ar: "الملكية تُفحص عند كل تعديل وحذف وقراءة حساسة.",
            en: "Ownership checked on every update, delete, sensitive read.",
          },
          expectedOutput: "PATCH /tasks/7 (other user's) -> 404 Task not found",
        },
        table: {
          title: {
            ar: "جدول قرار: دور أم صلاحية أم ملكية؟",
            en: "Decision table: role, permission, or ownership?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "حذف مستخدمين للإدارة فقط",
                "دور admin",
                "فئة مستخدمين واضحة",
              ],
              cellsEn: [
                "Delete users, admins only",
                "admin role",
                "Clear user category",
              ],
            },
            {
              cellsAr: [
                "نشر مقال دون تحريره",
                "صلاحية articles:publish",
                "فعل دقيق لا دور كامل",
              ],
              cellsEn: [
                "Publish article without editing",
                "articles:publish permission",
                "Precise action, not whole role",
              ],
            },
            {
              cellsAr: ["تعديل مهمتي أنا", "فحص ملكية", "علاقة بالمورد لا فئة"],
              cellsEn: [
                "Edit my own task",
                "Ownership check",
                "Relation to resource, not category",
              ],
            },
            {
              cellsAr: [
                "مستأجر شركة كاملة",
                "عزل مستأجر Tenant",
                "حدود بيانات مؤسسة",
              ],
              cellsEn: [
                "Whole company tenant",
                "Tenant isolation",
                "Organization data boundary",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الاكتفاء بالمصادقة دون تفويض",
          en: "Authentication without authorization",
        },
        body: {
          ar: "كل داخل يفعل كل شيء؛ الهوية لا تعني الإذن.",
          en: "Every logged-in user does everything; identity is not permission.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فحص ملكية في العميل فقط",
          en: "Ownership check only in client",
        },
        body: {
          ar: "إخفاء زر لا يمنع curl؛ الفحص في الخدمة دائمًا.",
          en: "Hiding a button does not stop curl; check in the service always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "أدوار متضخمة لكل حالة",
          en: "Bloated roles for every case",
        },
        body: {
          ar: "admin وsuper-admin وmini-admin فوضى؛ صلاحيات دقيقة تجمع في أدوار قليلة.",
          en: "admin, super-admin, mini-admin chaos; fine permissions composed into few roles.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: صلاحية نشر", en: "Exercise: publish permission" },
        prompt: {
          ar: "نفّذ @Permissions('articles:publish') وحارسًا يقارن صلاحيات المستخدم.",
          en: "Implement @Permissions('articles:publish') and a guard comparing user permissions.",
        },
        requirements: {
          ar: ["بيانات وصفية وحارس", "403 عند الغياب"],
          en: ["Metadata and guard", "403 when absent"],
        },
        hint: {
          ar: "نفس نمط RolesGuard بصلاحيات.",
          en: "Same RolesGuard pattern with permissions.",
        },
        solution: {
          language: "typescript",
          code: "export const Permissions = (...p: string[]) => SetMetadata('permissions', p);\n// guard: required.every(p => user.permissions.includes(p))",
          explanation: {
            ar: "فعل دقيق بدل دور متضخم.",
            en: "Precise action instead of bloated role.",
          },
        },
      },
      {
        title: { ar: "تمرين: اختبار IDOR", en: "Exercise: IDOR test" },
        prompt: {
          ar: "أنشئ مستخدمين ومهمة للأول وحاول تعديلها برمز الثاني وتأكد 404.",
          en: "Create two users and a task for the first; try editing with the second's token; assert 404.",
        },
        requirements: {
          ar: ["رمزان حقيقيان", "404 لا 200"],
          en: ["Two real tokens", "404 not 200"],
        },
        hint: {
          ar: "المعرف معروف والملكية مرفوضة.",
          en: "Id known, ownership denied.",
        },
        solution: {
          language: "typescript",
          code: "await request(app).patch(`/tasks/${taskId}`)\n  .set('Authorization', `Bearer ${otherToken}`)\n  .send({ title: 'Hacked' }).expect(404);",
          explanation: {
            ar: "ثغرة IDOR مغلقة باختبار.",
            en: "IDOR hole closed by a test.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الهوية من أنت والتفويض ماذا يُسمح.",
      "أدوار للفئات وصلاحيات للأفعال الدقيقة.",
      "الملكية فحص خدمة ضد IDOR.",
      "404 يخفي وجود مورد الغير الحساس.",
      "إخفاء زر ليس أمانًا.",
    ],
    takeawaysEn: [
      "Identity is who; authorization is what allowed.",
      "Roles for categories, permissions for precise actions.",
      "Ownership is a service check against IDOR.",
      "404 hides sensitive others' resources.",
      "Hiding a button is not security.",
    ],
    glossary: [
      {
        term: "Authorization",
        definition: {
          ar: "تفويض: ما يُسمح للمستخدم بفعله.",
          en: "What the user is allowed to do.",
        },
      },
      {
        term: "RBAC",
        definition: {
          ar: "تحكم وصول مبني على الأدوار.",
          en: "Role-based access control.",
        },
      },
      {
        term: "Ownership",
        definition: {
          ar: "ملكية المورد لمستخدم محدد.",
          en: "Resource belonging to a specific user.",
        },
      },
      {
        term: "IDOR",
        definition: {
          ar: "الوصول لمورد الغير بتخمين معرفه.",
          en: "Accessing others' resource by guessing id.",
        },
      },
      {
        term: "Permission",
        definition: {
          ar: "صلاحية فعل دقيق واحد.",
          en: "Single precise action permission.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "export const Roles = (...roles: string[]) => SetMetadata('roles', roles);\n\n@Roles('admin')\n@Delete(':id')\nremove(@Param('id', ParseIntPipe) id: number) {\n  return this.usersService.remove(id);\n}",
    quiz: [
      {
        questionAr: "مستخدم عدّل مهمة غيره بتغيير المعرف في العنوان. الثغرة؟",
        questionEn: "User edited another's task by changing id in URL. Flaw?",
        optionsAr: [
          "JWT قصير",
          "IDOR: غياب فحص ملكية في الخدمة",
          "CORS",
          "ترقيم صفحات",
        ],
        optionsEn: [
          "Short JWT",
          "IDOR: missing ownership check in service",
          "CORS",
          "Pagination",
        ],
        answer: 1,
        explanationAr: "معرفة المعرف ليست إذنًا.",
        explanationEn: "Knowing the id is not permission.",
      },
      {
        questionAr: "زر حذف مخفي عن غير المشرف لكن المسار مفتوح. الحكم؟",
        questionEn:
          "Delete button hidden from non-admins but route open. Verdict?",
        optionsAr: [
          "آمن لأن الزر مخفي",
          "آمن مع HTTPS",
          "غير آمن؛ الحارس في الخادم هو الحكم",
          "آمن إن كان المعرف طويلًا",
        ],
        optionsEn: [
          "Safe since button hidden",
          "Safe with HTTPS",
          "Insecure; server guard is the judge",
          "Safe if id is long",
        ],
        answer: 2,
        explanationAr: "العميل لا يفرض أمانًا.",
        explanationEn: "Client enforces no security.",
      },
      {
        questionAr: "مورد حساس لغيرك تطلب إخفاء وجوده. الحالة؟",
        questionEn:
          "Sensitive resource of another, hide its existence. Status?",
        optionsAr: ["403", "401", "200 فارغ", "404"],
        optionsEn: ["403", "401", "Empty 200", "404"],
        answer: 3,
        explanationAr: "404 لا يؤكد الوجود.",
        explanationEn: "404 does not confirm existence.",
      },
      {
        questionAr: "صلاحيات دقيقة تجمع في أدوار قليلة أفضل من؟",
        questionEn: "Fine permissions composed into few roles beat?",
        optionsAr: [
          "دور جديد لكل حالة استثنائية",
          "لا أدوار أصلًا",
          "مشرف للجميع",
          "فحص عميل",
        ],
        optionsEn: [
          "A new role per exception case",
          "No roles at all",
          "Admin for everyone",
          "Client check",
        ],
        answer: 0,
        explanationAr: "تركيب صلاحيات يمنع تضخم الأدوار.",
        explanationEn: "Composing permissions prevents role bloat.",
      },
    ],
  },
  {
    slug: "interceptors-logging-transform",
    titleAr:
      "المعترضات (Interceptors): تسجيل وتوقيت وتحويل رد ومهلة زمنية حول كل طلب",
    titleEn:
      "Interceptors: logging, timing, response transformation, and timeouts around every request",
    summaryAr:
      "المعترض يلف تنفيذ المتحكم قبلًا وبعدًا بتدفق RxJS: قياس زمن، تغليف رد موحد، مهلة، وتخزين مؤقت انتقائي.",
    summaryEn:
      "An interceptor wraps controller execution before and after via RxJS streams: timing, uniform response envelope, timeout, and selective caching.",
    duration: "75 دقيقة",
    source: "https://docs.nestjs.com/interceptors",
    prerequisitesAr: ["الدرس السابق: تفويض وأدوار وملكية."],
    prerequisitesEn: ["Previous lesson: authorization, roles, ownership."],
    objectivesAr: [
      "شرح موضع المعترض في دورة الطلب قبل المتحكم وبعده.",
      "كتابة معترض تسجيل وتوقيت لكل طلب.",
      "تغليف الردود بشكل موحد دون كسر الأخطاء.",
      "فرض مهلة زمنية على معالجات بطيئة.",
      "تمييز المعترض عن الحارس والأنبوب والوسيط.",
    ],
    objectivesEn: [
      "Explain interceptor position before and after the controller.",
      "Write a logging and timing interceptor for every request.",
      "Wrap responses uniformly without breaking errors.",
      "Enforce a timeout on slow handlers.",
      "Distinguish interceptor from guard, pipe, and middleware.",
    ],
    explanationAr: [
      "المعترض (Interceptor) يلف دالة المتحكم: كود قبل next.handle() يعمل قبلها، وتدفق RxJS بعدها يعالج الرد أو الخطأ. بهذا يقيس الزمن ويسجل ويحوّل شكل الرد ويفرض مهلة، دون لمس كل متحكم.",
      "تغليف الرد { data, meta } عقد موحد يريح العملاء، لكن طبّقه على النجاح فقط ودع مرشح الاستثناءات يشكل الخطأ؛ خلط الشكلين يربك العميل. وانتبه: تغليف ملفات أو تدفقات ثنائية يفسدها، استثنها.",
      "المهلة (Timeout) بمعترض يقطع معالجًا علق في قاعدة أو خدمة خارجية فيرد خطأ واضحًا بدل طلب معلق يستهلك اتصالًا. اختر مهلة بحسب المسار: تقارير أطول من قراءة بسيطة.",
    ],
    explanationEn: [
      "An interceptor wraps the controller method: code before next.handle() runs before it, and the RxJS stream after processes response or error. Thus it times, logs, transforms response shape, and enforces timeouts without touching every controller.",
      "A { data, meta } envelope is a uniform contract easing clients, but apply to success only and let the exception filter shape errors; mixing shapes confuses clients. Beware wrapping files or binary streams corrupts them; exempt those.",
      "A timeout interceptor cuts a handler stuck in database or external service, returning a clear error instead of a hanging request eating a connection. Choose timeout per route: reports longer than simple reads.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "معترض توقيت يقيس كل طلب ويطبع زمنه.",
            "شرح سطرًا سطرًا: (1) NestInterceptor واجهة المعترض. (2) نحفظ زمن البدء قبل المتحكم. (3) next.handle() يشغّل المتحكم ويرجع تدفق الرد. (4) tap يسجل بعد الرد دون تغييره.",
            "غيّر قيمة واحدة بنفسك وأعد التشغيل ولاحظ الفرق؛ هذا التحقق بيدك جزء من الدرس لا زينة.",
          ],
          en: [
            "A timing interceptor measuring every request and printing its duration.",
            "Line by line: (1) NestInterceptor is the interceptor interface. (2) Save start time before the controller. (3) next.handle() runs the controller, returns response stream. (4) tap logs after response without changing it.",
            "Change one value yourself, rerun, and watch the difference; verifying by hand is part of the lesson, not decoration.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "@Injectable()\nexport class TimingInterceptor implements NestInterceptor {\n  intercept(context: ExecutionContext, next: CallHandler) {\n    const start = Date.now();\n    const req = context.switchToHttp().getRequest();\n    return next.handle().pipe(\n      tap(() => console.log(`${req.method} ${req.url} ${Date.now() - start}ms`)),\n    );\n  }\n}",
          explanation: {
            ar: "المثال السهل كامل وقابل للنسخ؛ النتيجة الحرفية أسفله هي ما يجب أن تراه.",
            en: "The easy example is complete and copyable; the literal result below is what you should see.",
          },
          expectedOutput: "GET /tasks 12ms",
        },
      },
      {
        title: {
          ar: "تغليف رد موحد (Uniform Response Envelope)",
          en: "Uniform response envelope",
        },
        paragraphs: {
          ar: [
            "map على التدفق يحوّل كل نجاح إلى { data }. أضف requestId ووقتًا في meta لتتبع الحوادث، واترك الأخطاء لمرشح الاستثناءات بشكلها الموحد المقابل.",
          ],
          en: [
            "map on the stream turns every success into { data }. Add requestId and timestamp in meta for incident tracing, leaving errors to the exception filter's matching uniform shape.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "@Injectable()\nexport class EnvelopeInterceptor implements NestInterceptor {\n  intercept(_ctx: ExecutionContext, next: CallHandler) {\n    return next.handle().pipe(\n      map((data) => ({ data, meta: { at: new Date().toISOString() } })),\n    );\n  }\n}",
          explanation: {
            ar: "عقد نجاح موحد لكل المسارات.",
            en: "Uniform success contract for all routes.",
          },
          expectedOutput:
            'GET /tasks -> {"data":[...],"meta":{"at":"2026-12-28T20:00:00.000Z"}}',
        },
      },
      {
        title: {
          ar: "مهلة زمنية (Timeout Interceptor)",
          en: "Timeout interceptor",
        },
        paragraphs: {
          ar: [
            "timeout من RxJS مع catchError يحوّل التعليق لخطأ 408 أو 504 واضح. سجّل المسار البطيء؛ المهلة إنذار أداء لا حل له.",
          ],
          en: [
            "RxJS timeout with catchError turns hanging into a clear 408/504 error. Log the slow route; timeout is a performance alarm, not its cure.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "return next.handle().pipe(\n  timeout(5000),\n  catchError((err) => {\n    if (err instanceof TimeoutError) {\n      throw new RequestTimeoutException('Handler timed out');\n    }\n    throw err;\n  }),\n);",
          explanation: {
            ar: "قطع بعد خمس ثوانٍ بدل تعليق مفتوح.",
            en: "Cut after five seconds instead of open hanging.",
          },
          expectedOutput: "GET /reports/slow (6s) -> 408 Handler timed out",
        },
        table: {
          title: {
            ar: "جدول قرار: أي آلية لدورة الطلب؟",
            en: "Decision table: which request-lifecycle mechanism?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "سماح أو رفض هوية",
                "Guard حارس",
                "قبل المتحكم قرار ثنائي",
              ],
              cellsEn: [
                "Allow or deny identity",
                "Guard",
                "Binary decision before controller",
              ],
            },
            {
              cellsAr: [
                "تحويل قيمة مدخلة",
                "Pipe أنبوب",
                "على قيمة واحدة قبل الدالة",
              ],
              cellsEn: [
                "Transform an input value",
                "Pipe",
                "On one value before method",
              ],
            },
            {
              cellsAr: [
                "توقيت وتغليف رد",
                "Interceptor معترض",
                "يلف قبلًا وبعدًا",
              ],
              cellsEn: [
                "Timing and response envelope",
                "Interceptor",
                "Wraps before and after",
              ],
            },
            {
              cellsAr: [
                "تشكيل خطأ موحد",
                "Exception filter مرشح",
                "يلتقط الاستثناءات",
              ],
              cellsEn: [
                "Uniform error shaping",
                "Exception filter",
                "Catches exceptions",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تغليف أخطاء ونجاح بشكلين مختلطين",
          en: "Mixing error and success envelopes",
        },
        body: {
          ar: "العميل يحتاج عقدين واضحين: نجاح مغلف وخطأ مرشح، لا خليط.",
          en: "Client needs two clear contracts: enveloped success, filtered error, no mixture.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تسجيل أجسام حساسة في المعترض",
          en: "Logging sensitive bodies in interceptor",
        },
        body: {
          ar: "كلمات مرور ورموز في السجلات تسرب؛ سجّل بيانات وصفية فقط ونقّح.",
          en: "Passwords and tokens in logs are a leak; log metadata only and redact.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "مهلة واحدة قصيرة لكل شيء",
          en: "One short timeout for everything",
        },
        body: {
          ar: "تقارير ورفع ملفات تحتاج أطول؛ مهلة بحسب المسار.",
          en: "Reports and uploads need longer; timeout per route.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: معترض معرف طلب",
          en: "Exercise: request-id interceptor",
        },
        prompt: {
          ar: "أضف requestId عشوائيًا لترويسة الرد وسجل الطلب واربطهما.",
          en: "Add a random requestId to response header and request log, linked.",
        },
        requirements: {
          ar: ["ترويسة X-Request-Id", "نفس المعرف في السجل"],
          en: ["X-Request-Id header", "Same id in log"],
        },
        hint: {
          ar: "randomUUID من node:crypto.",
          en: "randomUUID from node:crypto.",
        },
        solution: {
          language: "typescript",
          code: "const id = randomUUID();\nres.setHeader('X-Request-Id', id);\n// log with same id in tap()",
          explanation: {
            ar: "تتبع حادث واحد من أول سطر لآخره.",
            en: "Trace one incident end to end.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مهلة مسار تقارير",
          en: "Exercise: report-route timeout",
        },
        prompt: {
          ar: "طبّق مهلة 30 ثانية على تقارير و5 على قراءة بسيطة بمزخرف إعداد.",
          en: "Apply 30s timeout to reports and 5s to simple reads via a config decorator.",
        },
        requirements: {
          ar: ["إعداد لكل مسار", "اختبار تعليق مصطنع"],
          en: ["Per-route config", "Artificial hang test"],
        },
        hint: {
          ar: "Reflector يقرأ مهلة المزخرف.",
          en: "Reflector reads decorator timeout.",
        },
        solution: {
          language: "typescript",
          code: "export const Timeout = (ms: number) => SetMetadata('timeout', ms);\n// interceptor: const ms = reflector.get('timeout', handler) ?? 5000;",
          explanation: {
            ar: "مهلة بحسب طبيعة المسار.",
            en: "Timeout by route nature.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المعترض يلف قبلًا وبعدًا بتدفق RxJS.",
      "توقيت وتسجيل وتغليف ومهلة مكانه.",
      "النجاح مغلف والخطأ مرشح بعقدين واضحين.",
      "لا أسرار في سجلات المعترض.",
      "مهلة بحسب المسار لا واحدة للجميع.",
    ],
    takeawaysEn: [
      "Interceptor wraps before/after via RxJS.",
      "Timing, logging, envelope, timeout live here.",
      "Enveloped success, filtered error: two clear contracts.",
      "No secrets in interceptor logs.",
      "Timeout per route, not one for all.",
    ],
    glossary: [
      {
        term: "Interceptor",
        definition: {
          ar: "معترض يلف تنفيذ المتحكم.",
          en: "Wraps controller execution.",
        },
      },
      {
        term: "RxJS stream",
        definition: {
          ar: "تدفق قيم غير متزامن يعالج بمشغلات.",
          en: "Async value stream processed by operators.",
        },
      },
      {
        term: "Envelope",
        definition: {
          ar: "تغليف رد بشكل موحد.",
          en: "Uniform response wrapping.",
        },
      },
      {
        term: "Timeout",
        definition: {
          ar: "مهلة تقطع معالجًا معلقًا.",
          en: "Deadline cutting a hung handler.",
        },
      },
      {
        term: "Tap",
        definition: {
          ar: "مشغل آثار جانبية دون تغيير التدفق.",
          en: "Side-effect operator not changing stream.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "@Injectable()\nexport class TimingInterceptor implements NestInterceptor {\n  intercept(context: ExecutionContext, next: CallHandler) {\n    const start = Date.now();\n    const req = context.switchToHttp().getRequest();\n    return next.handle().pipe(\n      tap(() => console.log(`${req.method} ${req.url} ${Date.now() - start}ms`)),\n    );\n  }\n}",
    quiz: [
      {
        questionAr: "قياس زمن كل طلب وتسجيله مكانه الأنظف؟",
        questionEn: "Cleanest place to time and log every request?",
        optionsAr: [
          "كل متحكم يدويًا",
          "قاعدة البيانات",
          "معترض عالمي",
          "العميل",
        ],
        optionsEn: [
          "Every controller manually",
          "Database",
          "Global interceptor",
          "Client",
        ],
        answer: 2,
        explanationAr: "يلف كل تنفيذ قبلًا وبعدًا.",
        explanationEn: "Wraps every execution before and after.",
      },
      {
        questionAr: "معالج علق 60 ثانية في خدمة خارجية. دفاع؟",
        questionEn: "Handler hung 60s in external service. Defense?",
        optionsAr: [
          "انتظار أطول",
          "إعادة تشغيل الخادم",
          "تجاهل",
          "مهلة معترض ترد خطأ واضحًا وتسجل",
        ],
        optionsEn: [
          "Wait longer",
          "Restart server",
          "Ignore",
          "Timeout interceptor returning clear error and logging",
        ],
        answer: 3,
        explanationAr: "قطع وإنذار بدل تعليق مفتوح.",
        explanationEn: "Cut and alarm instead of open hang.",
      },
      {
        questionAr: "تسجيل جسم طلب تسجيل دخول كاملًا في المعترض؟",
        questionEn: "Logging full login request body in interceptor?",
        optionsAr: [
          "تسرب كلمة مرور للسجلات؛ بيانات وصفية فقط",
          "مفيد دائمًا",
          "آمن داخليًا",
          "مطلوب للتدقيق",
        ],
        optionsEn: [
          "Password leak to logs; metadata only",
          "Always useful",
          "Safe internally",
          "Required for audit",
        ],
        answer: 0,
        explanationAr: "السجلات تُقرأ وتُنسخ وتتسرب.",
        explanationEn: "Logs get read, copied, leaked.",
      },
      {
        questionAr: "فرق الحارس عن المعترض؟",
        questionEn: "Guard vs interceptor difference?",
        optionsAr: [
          "لا فرق",
          "الحارس قرار سماح قبل، والمعترض يلف قبلًا وبعدًا",
          "الحارس بعد الرد",
          "المعترض للهوية فقط",
        ],
        optionsEn: [
          "No difference",
          "Guard is allow decision before; interceptor wraps before and after",
          "Guard after response",
          "Interceptor only for identity",
        ],
        answer: 1,
        explanationAr: "موضع ودور مختلفان في الدورة.",
        explanationEn: "Different position and role in lifecycle.",
      },
    ],
  },
  {
    slug: "exception-filters-middleware-lifecycle",
    titleAr:
      "مرشحات الاستثناءات والوسائط ودورة الطلب (Exception Filters, Middleware & Lifecycle)",
    titleEn: "Exception filters, middleware, and the request lifecycle",
    summaryAr:
      "خطأ موحد آمن بلا تسرب داخلي، ووسيط قبل التوجيه، وخريطة دورة الطلب كاملة من الوسيط إلى المرشح لتشخيص أي سلوك.",
    summaryEn:
      "Uniform safe errors without internal leaks, middleware before routing, and the full request lifecycle map from middleware to filter for diagnosing any behavior.",
    duration: "75 دقيقة",
    source: "https://docs.nestjs.com/exception-filters",
    prerequisitesAr: ["الدرس السابق: المعترضات."],
    prerequisitesEn: ["Previous lesson: interceptors."],
    objectivesAr: [
      "كتابة مرشح استثناءات عالمي بشكل خطأ موحد.",
      "تمييز خطأ عميل متوقع عن عطل خادم داخلي.",
      "استخدام وسيط لتسجيل أو ترويسات قبل التوجيه.",
      "رسم ترتيب دورة الطلب: وسيط وحارس وأنبوب ومعترض ومرشح.",
      "إخفاء تفاصيل داخلية عن العميل مع تسجيلها للفريق.",
    ],
    objectivesEn: [
      "Write a global exception filter with uniform error shape.",
      "Distinguish expected client error from internal server fault.",
      "Use middleware for logging or headers before routing.",
      "Draw lifecycle order: middleware, guard, pipe, interceptor, filter.",
      "Hide internal details from client while logging for the team.",
    ],
    explanationAr: [
      "مرشح الاستثناءات (Exception Filter) يلتقط ما يُرمى في المعالج ويشكل رد الخطأ. استثناءات HTTP المعروفة (404 و400 و403) تمر بشكلها، أما غير المتوقع فيصير 500 عامًا للعميل وتفاصيله الكاملة في سجل الفريق بمعرف طلب يربطهما.",
      "الوسيط (Middleware) يعمل قبل التوجيه على طلب Express الخام: ترويسات أمان، تسجيل مبكر، حد جسم. لا يعرف المتحكم ولا المزخرفات؛ ما يحتاج سياق NestJS مكانه حارس أو معترض لا وسيط.",
      "ترتيب الدورة: وسيط، ثم حراس، ثم معترضات قبل، ثم أنابيب، ثم المتحكم والخدمة، ثم معترضات بعد، ومرشح الاستثناءات يلتقط من أي مرحلة. حفظ الخريطة يجعل تشخيص «لماذا لم يعمل حارسي» سؤال موضع لا تخمين.",
    ],
    explanationEn: [
      "An exception filter catches what handlers throw and shapes the error response. Known HTTP exceptions (404, 400, 403) pass with their shape; unexpected becomes generic 500 to the client with full details in team logs linked by request id.",
      "Middleware runs before routing on the raw Express request: security headers, early logging, body limits. It knows no controller or decorators; anything needing NestJS context belongs in guard or interceptor, not middleware.",
      "Lifecycle order: middleware, guards, interceptors-before, pipes, controller and service, interceptors-after, and exception filter catching from any stage. Knowing the map turns 'why didn't my guard run' into a position question, not guessing.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "مرشح عالمي يرد خطأ موحدًا آمنًا.",
            "شرح سطرًا سطرًا: (1) ‎@Catch()‎ بلا نوع يلتقط كل الاستثناءات. (2) استثناء HTTP معروف يحتفظ بحالته ورسالته. (3) غير المتوقع يصير 500 عامًا آمنًا. (4) لا تتبع مكدس ولا SQL يصل العميل.",
            "غيّر قيمة واحدة بنفسك وأعد التشغيل ولاحظ الفرق؛ هذا التحقق بيدك جزء من الدرس لا زينة.",
          ],
          en: [
            "A global filter returning a uniform safe error.",
            "Line by line: (1) @Catch() with no type catches all exceptions. (2) Known HTTP exception keeps its status and message. (3) Unexpected becomes a safe generic 500. (4) No stack trace or SQL reaches the client.",
            "Change one value yourself, rerun, and watch the difference; verifying by hand is part of the lesson, not decoration.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "@Catch()\nexport class AllExceptionsFilter implements ExceptionFilter {\n  catch(exception: unknown, host: ArgumentsHost) {\n    const res = host.switchToHttp().getResponse();\n    const status = exception instanceof HttpException\n      ? exception.getStatus() : 500;\n    const message = exception instanceof HttpException\n      ? exception.message : 'Internal server error';\n    res.status(status).json({ statusCode: status, message });\n  }\n}",
          explanation: {
            ar: "المثال السهل كامل وقابل للنسخ؛ النتيجة الحرفية أسفله هي ما يجب أن تراه.",
            en: "The easy example is complete and copyable; the literal result below is what you should see.",
          },
          expectedOutput:
            'GET /boom -> 500 {"statusCode":500,"message":"Internal server error"}',
        },
      },
      {
        title: {
          ar: "تسجيل داخلي ورد آمن (Internal Logging, Safe Response)",
          en: "Internal logging, safe response",
        },
        paragraphs: {
          ar: [
            "سجّل الاستثناء كاملًا بمعرف الطلب والمسار والمستخدم، وأعد للعميل معرف الطلب فقط ليذكره في بلاغه. هكذا تربط بلاغًا غامضًا بسطر سجل دقيق دون كشف داخلي.",
          ],
          en: [
            "Log the full exception with request id, path, and user; return only the request id to the client to quote in their report. Thus a vague report links to an exact log line without internal exposure.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "this.logger.error(\n  `${req.method} ${req.url} failed [${requestId}]`,\n  exception instanceof Error ? exception.stack : String(exception),\n);\nres.status(status).json({ statusCode: status, message, requestId });",
          explanation: {
            ar: "معرف واحد يربط بلاغ العميل بسجل الفريق.",
            en: "One id links client report to team log.",
          },
          expectedOutput:
            '500 {"statusCode":500,"message":"Internal server error","requestId":"9f2c..."}',
        },
      },
      {
        title: {
          ar: "وسيط ترويسات وتسجيل مبكر (Middleware Headers & Early Logging)",
          en: "Middleware headers and early logging",
        },
        paragraphs: {
          ar: [
            "وسيط يضيف ترويسة أمان ويسجل بداية الطلب قبل أي توجيه، ويُربط بمسارات في configure. حد جسم الطلب هنا أيضًا يمنع إغراق الذاكرة بحمولة عملاقة.",
          ],
          en: [
            "Middleware adds a security header and logs request start before routing, bound to paths in configure. Request body limit here also prevents memory flooding with giant payloads.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "export class RequestLoggerMiddleware implements NestMiddleware {\n  use(req: Request, res: Response, next: NextFunction) {\n    res.setHeader('X-Content-Type-Options', 'nosniff');\n    console.log(`${req.method} ${req.originalUrl}`);\n    next();\n  }\n}",
          explanation: {
            ar: "قبل التوجيه وعلى الطلب الخام.",
            en: "Before routing, on the raw request.",
          },
          expectedOutput:
            "GET /tasks  (header X-Content-Type-Options: nosniff)",
        },
        table: {
          title: {
            ar: "جدول قرار: مرحلة الدورة المناسبة؟",
            en: "Decision table: right lifecycle stage?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "ترويسة أمان لكل رد",
                "وسيط Middleware",
                "قبل التوجيه على الخام",
              ],
              cellsEn: [
                "Security header on every response",
                "Middleware",
                "Before routing on raw",
              ],
            },
            {
              cellsAr: [
                "رفض مجهول الهوية",
                "حارس Guard",
                "قرار سماح بسياق NestJS",
              ],
              cellsEn: [
                "Reject anonymous",
                "Guard",
                "Allow decision with NestJS context",
              ],
            },
            {
              cellsAr: [
                "تحويل معرف لرقم",
                "أنبوب Pipe",
                "قيمة واحدة قبل الدالة",
              ],
              cellsEn: [
                "Convert id to number",
                "Pipe",
                "One value before method",
              ],
            },
            {
              cellsAr: [
                "تشكيل خطأ 500 آمن",
                "مرشح Filter",
                "يلتقط من أي مرحلة",
              ],
              cellsEn: [
                "Shape safe 500 error",
                "Filter",
                "Catches from any stage",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تتبع مكدس يصل العميل",
          en: "Stack trace reaching the client",
        },
        body: {
          ar: "يكشف بنية وملفات وإصدارات؛ عام للعميل وكامل في السجل.",
          en: "Reveals structure, files, versions; generic to client, full in log.",
        },
      },
      {
        kind: "warning",
        title: { ar: "منطق هوية في وسيط", en: "Identity logic in middleware" },
        body: {
          ar: "لا سياق مزخرفات هناك؛ الحراس مكان الهوية والإذن.",
          en: "No decorator context there; guards own identity and permission.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "ابتلاع خطأ وإرجاع 200 فارغ",
          en: "Swallowing error, returning empty 200",
        },
        body: {
          ar: "يخفي عطلًا عن المراقبة والعميل معًا؛ ارمِ أو سجّل ورد بحالة.",
          en: "Hides failure from monitoring and client; throw, or log and respond with status.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: شكل خطأ موحد",
          en: "Exercise: uniform error shape",
        },
        prompt: {
          ar: "وحّد أخطاء 400 و404 و500 بشكل فيه statusCode وmessage وrequestId واختبر الثلاثة.",
          en: "Unify 400, 404, 500 errors into statusCode, message, requestId shape; test all three.",
        },
        requirements: {
          ar: ["مرشح عالمي واحد", "ثلاث حالات مختبرة"],
          en: ["One global filter", "Three tested cases"],
        },
        hint: {
          ar: "HttpException يحتفظ بحالته.",
          en: "HttpException keeps its status.",
        },
        solution: {
          language: "typescript",
          code: "app.useGlobalFilters(new AllExceptionsFilter());",
          explanation: {
            ar: "عقد خطأ واحد لكل العميل.",
            en: "One error contract for all clients.",
          },
        },
      },
      {
        title: { ar: "تمرين: خريطة دورة", en: "Exercise: lifecycle map" },
        prompt: {
          ar: "ارسم ترتيب وسيط وحارس وأنبوب ومعترض ومتحكم ومرشح لطلب فاشل تحقق، وحدد أين توقف.",
          en: "Draw order of middleware, guard, pipe, interceptor, controller, filter for a validation-failing request; mark where it stopped.",
        },
        requirements: {
          ar: ["ترتيب صحيح", "نقطة توقف محددة"],
          en: ["Correct order", "Stop point identified"],
        },
        hint: {
          ar: "الأنبوب قبل المتحكم والمرشح يلتقط.",
          en: "Pipe before controller, filter catches.",
        },
        solution: {
          language: "typescript",
          code: "// middleware -> guard -> interceptor(before) -> pipe [400 thrown]\n// -> filter shapes response; controller never runs",
          explanation: {
            ar: "تشخيص بالموضع لا بالتخمين.",
            en: "Diagnosis by position, not guessing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مرشح عالمي: خطأ موحد آمن.",
      "الداخلي في السجل والعام للعميل بمعرف ربط.",
      "الوسيط قبل التوجيه بلا سياق مزخرفات.",
      "خريطة الدورة أداة تشخيص أولى.",
      "لا ابتلاع خطأ بصمت أبدًا.",
    ],
    takeawaysEn: [
      "Global filter: uniform safe error.",
      "Internal in log, generic to client, linked by id.",
      "Middleware before routing, no decorator context.",
      "Lifecycle map is first diagnostic tool.",
      "Never swallow errors silently.",
    ],
    glossary: [
      {
        term: "Exception filter",
        definition: {
          ar: "مرشح يشكل رد الاستثناءات.",
          en: "Shapes exception responses.",
        },
      },
      {
        term: "Middleware",
        definition: {
          ar: "وسيط قبل التوجيه على الطلب الخام.",
          en: "Before routing on raw request.",
        },
      },
      {
        term: "Lifecycle",
        definition: {
          ar: "دورة طلب بمراحل مرتبة.",
          en: "Ordered request stages.",
        },
      },
      {
        term: "Stack trace",
        definition: {
          ar: "تتبع مكدس يكشف مواضع الشيفرة.",
          en: "Trace revealing code locations.",
        },
      },
      {
        term: "Request id",
        definition: {
          ar: "معرف يربط بلاغًا بسجل.",
          en: "Id linking report to log.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "@Catch()\nexport class AllExceptionsFilter implements ExceptionFilter {\n  catch(exception: unknown, host: ArgumentsHost) {\n    const res = host.switchToHttp().getResponse();\n    const status = exception instanceof HttpException\n      ? exception.getStatus() : 500;\n    const message = exception instanceof HttpException\n      ? exception.message : 'Internal server error';\n    res.status(status).json({ statusCode: status, message });\n  }\n}",
    quiz: [
      {
        questionAr: "رد 500 يحوي استعلام SQL وتتبع مكدس. الحكم؟",
        questionEn: "500 response contains SQL query and stack trace. Verdict?",
        optionsAr: [
          "مفيد للمطورين الخارجيين",
          "آمن داخليًا",
          "مطلوب REST",
          "تسرب داخلي؛ عام للعميل وكامل في السجل",
        ],
        optionsEn: [
          "Useful for external devs",
          "Safe internally",
          "REST requires it",
          "Internal leak; generic to client, full in log",
        ],
        answer: 3,
        explanationAr: "التفاصيل خريطة للمهاجم.",
        explanationEn: "Details are a map for attackers.",
      },
      {
        questionAr: "فحص أدوار يحتاج مزخرف @Roles. مكانه؟",
        questionEn: "Role check needs @Roles decorator. Its place?",
        optionsAr: [
          "حارس بسياق NestJS لا وسيط",
          "وسيط قبل التوجيه",
          "أنبوب قيمة",
          "مرشح خطأ",
        ],
        optionsEn: [
          "Guard with NestJS context, not middleware",
          "Middleware before routing",
          "Value pipe",
          "Error filter",
        ],
        answer: 0,
        explanationAr: "الوسيط لا يرى المزخرفات.",
        explanationEn: "Middleware cannot see decorators.",
      },
      {
        questionAr: "طلب فشل تحقق DTO. هل عمل المتحكم؟",
        questionEn: "Request failed DTO validation. Did controller run?",
        optionsAr: [
          "نعم ثم تراجع",
          "لا، الأنبوب قبل المتحكم والمرشح شكّل الرد",
          "نعم جزئيًا",
          "حسب المنفذ",
        ],
        optionsEn: [
          "Yes then rolled back",
          "No, pipe before controller, filter shaped response",
          "Partially",
          "Depends on port",
        ],
        answer: 1,
        explanationAr: "ترتيب الدورة يحدد نقطة التوقف.",
        explanationEn: "Lifecycle order determines stop point.",
      },
      {
        questionAr: "بلاغ عميل غامض عن خطأ. ما يربطه بسجلك؟",
        questionEn: "Vague client error report. What links it to your log?",
        optionsAr: [
          "وقت البلاغ تقريبًا",
          "اسم العميل",
          "requestId في الرد والسجل معًا",
          "لقطة شاشة",
        ],
        optionsEn: [
          "Approximate report time",
          "Client name",
          "requestId in both response and log",
          "Screenshot",
        ],
        answer: 2,
        explanationAr: "معرف واحد دقيق بلا كشف داخلي.",
        explanationEn: "One precise id without internal exposure.",
      },
    ],
  },
];
