import type { CourseLesson } from "@/data/course-types";

export const tauriUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "tauri-commands-invoke",
    titleAr:
      "الأوامر و`invoke`: عقد مكتوب الأنواع بين الواجهة والنواة، وأخطاء تعبر الجسر بسلام",
    titleEn:
      "Commands and invoke: a typed contract between UI and core, with errors crossing the bridge safely",
    summaryAr:
      "الأوامر (`Commands`) هي قلب `Tauri`: دوال `Rust` موسومة بـ`#[tauri::command]` ومسجّلة صراحة، تستدعيها الواجهة بـ`invoke` من `@tauri-apps/api/core` مع وسائط `JSON` وردود مكتوبة الأنواع. نتقن هنا التوقيع الكامل: وسائط بأسماء `camelCase` في الواجهة و`snake_case` في `Rust`، قيم اختيارية، بنى قابلة للتسلسل بـ`serde`، أوامر غير متزامنة (`async`) لا تجمّد الواجهة، وأخطاء `Result` تصل الواجهة رسائل مفهومة لا انهيارات. هذا العقد إن صُمم جيدًا صار أمانًا وتوثيقًا واختبارًا في آن واحد.",
    summaryEn:
      "Commands are Tauri's heart: Rust functions marked #[tauri::command] and explicitly registered, called from the UI with invoke from @tauri-apps/api/core, with JSON arguments and typed replies. We master the full signature here: camelCase argument names in the UI and snake_case in Rust, optional values, serde-serializable structs, async commands that never freeze the UI, and Result errors reaching the UI as understandable messages, not crashes. Designed well, this contract becomes security, documentation, and testability at once.",
    duration: "100 دقيقة",
    source: "https://v2.tauri.app/develop/calling-rust/",
    prerequisitesAr: [
      "مشروع يعمل وواجهة مضبوطة من الدرسين السابقين؛ و`Result` والبنى والتعدادات من كورس `Rust`.",
      "`TypeScript` أساسية: أنواع و`Promise` و`async/await` من كورس `TypeScript`.",
      "فهم أن الوسائط والردود تعبر الجسر تسلسلًا (`JSON`)؛ ما لا يُسلسَل لا يعبر.",
    ],
    prerequisitesEn: [
      "A working project and tuned UI from the previous two lessons; Result, structs, and enums from the Rust course.",
      "Basic TypeScript: types, Promise, and async/await from the TypeScript course.",
      "Understanding that arguments and replies cross the bridge serialized (JSON); what cannot serialize cannot cross.",
    ],
    objectivesAr: [
      "كتابة أمر `Rust` وتسجيله واستدعاؤه من الواجهة بـ`invoke` مكتوب النوع.",
      "تمرير وسائط متعددة واختيارية وبنى `serde` في الاتجاهين بلا أخطاء تسمية.",
      "جعل الأوامر البطيئة `async` وفهم متى تُنفَّذ على خيط الواجهة ومتى لا.",
      "إرجاع أخطاء مكتوبة تصل الواجهة رسائل قابلة للعرض والتمييز برمجيًا.",
      "تصميم أوامر ضيقة آمنة: تحقق في النواة، ولا أمر عام ينفّذ ما يُطلب.",
    ],
    objectivesEn: [
      "Write a Rust command, register it, and call it from the UI with typed invoke.",
      "Pass multiple, optional, and serde-struct arguments in both directions without naming errors.",
      "Make slow commands async and understand when they run on the UI thread and when not.",
      "Return typed errors reaching the UI as displayable, programmatically distinguishable messages.",
      "Design narrow, safe commands: validation in the core, and no general command executing whatever is asked.",
    ],
    explanationAr: [
      "الأمر دالة `Rust` عادية تحمل وسم `#[tauri::command]` وتُسجَّل في `generate_handler!`؛ من الواجهة تستدعيها بالاسم مع كائن وسائط، فيُسلسَل إلى `JSON`، يعبر الجسر، يُفكّ إلى أنواع `Rust` المعلنة، ويعود الرد بالطريق نفسه. التسمية اتفاقية صارمة: وسائط `snake_case` في `Rust` تُستدعى بـ`camelCase` في `JavaScript` تلقائيًا، ونسيان ذلك أشهر سبب لخطأ «وسيط مفقود». والأنواع المعلنة في التوقيع هي العقد: ما لا يطابقها يُرفض قبل أن يصل منطقك أصلًا.",
      "البنى المعقدة تعبر بـ`serde`: اشتق `Serialize` لما ترجعه و`Deserialize` لما تستقبله، وعرّف أنواع `TypeScript` مقابلة في الواجهة — يدويًا بحذر أو مولّدة بأدوات مثل `tauri-specta` في المشاريع الكبيرة. القيم الاختيارية بـ`Option<T>` في `Rust` تقابل غياب الحقل أو `null` في الواجهة. وتذكّر كلفة العبور: كل استدعاء تسلسل ونسخ، فلا تعبر ببيانات ضخمة ذهابًا وإيابًا بلا حاجة؛ صمّم أوامر تجلب الخلاصة لا القرص كله.",
      "الأمر المتزامن العادي يُنفَّذ على الخيط الرئيسي؛ عمل بطيء فيه (قراءة ملف كبير، حساب ثقيل، شبكة) يجمّد النافذة ويُظهر عجلة الانتظار. الحل أمر `async` يُنفَّذ على مجمّع خيوط `Tokio` في النواة، أو تفويض العمل الثقيل لخيط عبر `tauri::async_runtime::spawn_blocking`. القاعدة العملية: أي أمر قد يتجاوز بضعة أجزاء من الثانية اجعله `async` من البداية، وأي عمل `CPU` ثقيل داخل `async` ادفعه إلى `spawn_blocking` حتى لا يخنق مجمّع المهام.",
      "الأخطاء تعبر بـ`Result<T, E>` حيث `E` قابل للتسلسل: أبسطها `String`، وأفضلها تعداد خطأ مكتوب يميّز الواجهة بين «غير موجود» و«ممنوع» و«مدخل غير صالح» فتعرض رسالة مناسبة لكل. في الواجهة يصل الخطأ رفضًا (`rejection`) للـ`Promise`، فالتقطه بـ`try/catch` دائمًا ولا تترك استدعاء بلا معالجة. ولا تستخدم `panic!` أو `unwrap` على مدخلات الواجهة أبدًا: انهيار النواة انهيار التطبيق كله، بينما الخطأ المكتوب تجربة مستخدم محترمة.",
    ],
    explanationEn: [
      "A command is an ordinary Rust function carrying #[tauri::command] and registered in generate_handler!; from the UI you call it by name with an arguments object, serialized to JSON, crossing the bridge, deserialized into the declared Rust types, with the reply returning the same way. Naming is a strict convention: snake_case arguments in Rust are called in camelCase from JavaScript automatically, and forgetting that is the most common cause of 'missing argument' errors. The declared signature types are the contract: whatever mismatches them is rejected before reaching your logic at all.",
      "Complex structs cross via serde: derive Serialize for what you return and Deserialize for what you accept, and define matching TypeScript types in the UI—manually with care, or generated with tools like tauri-specta in large projects. Optional values are Option<T> in Rust, matching an absent field or null in the UI. And remember crossing cost: every call serializes and copies, so do not shuttle huge data back and forth needlessly; design commands that fetch the summary, not the whole disk.",
      "An ordinary synchronous command runs on the main thread; slow work in it (reading a big file, heavy computation, network) freezes the window and shows the spinner. The fix is an async command running on the core's Tokio thread pool, or delegating heavy work to a thread via tauri::async_runtime::spawn_blocking. Practical rule: any command that might exceed a few hundredths of a second is async from the start, and any heavy CPU work inside async goes to spawn_blocking so it does not choke the task pool.",
      "Errors cross via Result<T, E> where E is serializable: simplest is String, best is a typed error enum letting the UI distinguish 'not found', 'forbidden', and 'invalid input' and show a fitting message for each. In the UI the error arrives as a Promise rejection, so always catch it with try/catch and never leave a call unhandled. And never panic! or unwrap on UI inputs: a core crash is a whole-app crash, while a typed error is a respectful user experience.",
    ],
    sections: [
      {
        title: {
          ar: "أمرك الأول كاملًا بجانبيه",
          en: "Your first command, both sides complete",
        },
        paragraphs: {
          ar: [
            "لاحظ ثلاثة أشياء في المثال: الوسم والتسجيل في النواة، وتحويل الاسم `user_name` إلى `userName` في الاستدعاء، ونوع الرد المعلن في `invoke<string>` في الواجهة. هذه الثلاثة هي العقد كله في أصغر صوره؛ كل ما يأتي توسيع لها لا استبدال.",
            "جرّب كسر العقد عمدًا مرة: استدعِ بوسيط مفقود أو نوع خاطئ واقرأ رسالة الخطأ؛ معرفة شكل أخطاء الجسر توفّر عليك تخمينًا كثيرًا لاحقًا حين تكبر الأوامر.",
          ],
          en: [
            "Notice three things in the example: the attribute and registration in the core, the name conversion user_name to userName in the call, and the declared reply type in invoke<string> in the UI. These three are the whole contract in its smallest form; everything ahead widens it, never replaces it.",
            "Deliberately break the contract once: call with a missing argument or wrong type and read the error message; knowing bridge error shapes saves much guessing later when commands grow.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            '// src-tauri/src/lib.rs\n#[tauri::command]\nfn greet(user_name: &str) -> String {\n    format!("Hello, {user_name}! Welcome to Sanad Notes.")\n}\n\npub fn run() {\n    tauri::Builder::default()\n        .invoke_handler(tauri::generate_handler![greet])\n        .run(tauri::generate_context!())\n        .expect("error while running tauri application");\n}',
          explanation: {
            ar: "وسم وتسجيل صريحان: ما لم يُسجَّل في `generate_handler!` لا تستطيع الواجهة استدعاءه مهما كُتب.",
            en: "Explicit attribute and registration: what is not in generate_handler! cannot be called by the UI however well written.",
          },
          expectedOutput: "Hello, Sara! Welcome to Sanad Notes.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أسماء الوسائط تتحول تلقائيًا",
            en: "Note: argument names convert automatically",
          },
          body: {
            ar: "`user_name` في `Rust` تُستدعى `userName` في الواجهة. من يستدعي بالاسم الثعباني يتلقى خطأ وسيط مفقود ويظن الجسر مكسورًا؛ الجسر سليم والاتفاقية هي السبب.",
            en: "user_name in Rust is called userName in the UI. Calling with the snake name yields a missing-argument error and the bridge looks broken; the bridge is fine, the convention is the cause.",
          },
        },
      },
      {
        title: {
          ar: "بنى وأخطاء مكتوبة تعبر الجسر",
          en: "Typed structs and errors crossing the bridge",
        },
        paragraphs: {
          ar: [
            "حين يكبر الأمر من تحية إلى منطق حقيقي، تحتاج بنى في الاتجاهين وأخطاء مميزة. اشتقاقا `serde` يجعلان البنية تعبر، وتعداد خطأ موسوم يجعل الواجهة تفرّق بين الحالات برمجيًا لا بمطابقة نصوص هشة. صمّم أنواع العقد كما تصمم أنواع قاعدة بيانات: أسماء واضحة، وحقول اختيارية مقصودة، ولا حقول زائدة «احتياطًا» تتسرب بها بيانات لا تحتاجها الواجهة.",
            "في الواجهة عرّف أنواعًا مقابلة وغلّف الاستدعاءات في وحدة `api.ts` واحدة؛ حين يتغير العقد يتغير مكان واحد، وبقية الواجهة تتعامل مع دوال مكتوبة لا أسماء نصية متناثرة.",
          ],
          en: [
            "When a command grows from a greeting to real logic, you need structs both ways and distinguished errors. The serde derives make the struct cross, and a tagged error enum lets the UI distinguish cases programmatically, not by fragile text matching. Design contract types like database types: clear names, deliberate optional fields, and no extra 'just in case' fields leaking data the UI does not need.",
            "In the UI define matching types and wrap calls in one api.ts module; when the contract changes, one place changes, and the rest of the UI deals with typed functions, not scattered string names.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'use serde::{Deserialize, Serialize};\n\n#[derive(Serialize)]\nstruct NoteSummary { id: u64, title: String, words: usize }\n\n#[derive(Serialize)]\n#[serde(tag = "kind", content = "message")]\nenum NoteError {\n    NotFound(String),\n    InvalidInput(String),\n}\n\n#[tauri::command]\nasync fn get_note(id: u64) -> Result<NoteSummary, NoteError> {\n    if id == 0 {\n        return Err(NoteError::InvalidInput("id must be positive".into()));\n    }\n    // ... load from storage (next lessons) ...\n    Ok(NoteSummary { id, title: "Ideas".into(), words: 128 })\n}',
          explanation: {
            ar: "بنية رد مشتقة التسلسل وتعداد خطأ موسوم: الواجهة تميّز الحالات بنوع لا بنص.",
            en: "A serializable reply struct and a tagged error enum: the UI distinguishes cases by type, not text.",
          },
          expectedOutput: "{ id: 1, title: 'Ideas', words: 128 }",
        },
        table: {
          title: {
            ar: "أنواع العبور: ما يعبر وكيف",
            en: "Crossing types: what crosses and how",
          },
          headers: {
            ar: ["في `Rust`", "في الواجهة", "ملاحظة", "فخ"],
            en: ["In Rust", "In the UI", "Note", "Trap"],
          },
          rows: [
            {
              cellsAr: [
                "`String` و`&str`",
                "`string`",
                "نسخ عند كل عبور",
                "نصوص ضخمة ذهابًا وإيابًا",
              ],
              cellsEn: [
                "String and &str",
                "string",
                "Copied on every crossing",
                "Huge texts back and forth",
              ],
            },
            {
              cellsAr: [
                "`Option<T>`",
                "حقل غائب أو `null`",
                "اختيارية مقصودة",
                "الخلط بين الغائب والصفر",
              ],
              cellsEn: [
                "Option<T>",
                "Absent field or null",
                "Deliberate optionality",
                "Confusing absent with zero",
              ],
            },
            {
              cellsAr: [
                "بنية `serde`",
                "كائن `TypeScript` مقابل",
                "أسماء حقول `camelCase` بـ`rename_all`",
                "انحراف النوعين بصمت",
              ],
              cellsEn: [
                "serde struct",
                "Matching TypeScript object",
                "camelCase fields via rename_all",
                "The two types drifting silently",
              ],
            },
            {
              cellsAr: [
                "`Result<T, E>`",
                "`Promise<T>` أو رفض",
                "الخطأ يجب أن يُسلسَل",
                "`unwrap` على مدخل واجهة",
              ],
              cellsEn: [
                "Result<T, E>",
                "Promise<T> or rejection",
                "The error must serialize",
                "unwrap on UI input",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غلّف `invoke` في وحدة واجهة واحدة",
            en: "Tip: wrap invoke in one UI module",
          },
          body: {
            ar: "ملف `api.ts` واحد يعرّف أنواع العقد ودوال الاستدعاء؛ إعادة تسمية أمر أو تغيير وسيط تصبح تعديلًا واحدًا يفحصه المترجم في كل المستدعين.",
            en: "One api.ts file defines contract types and call functions; renaming a command or changing an argument becomes one edit the compiler checks across all callers.",
          },
        },
      },
      {
        title: {
          ar: "`async` والأداء: لا تجمّد النافذة",
          en: "Async and performance: never freeze the window",
        },
        paragraphs: {
          ar: [
            "النافذة المجمّدة أثناء قراءة ملف أو طلب شبكة تجربة تفضح الهواة فورًا. الأمر `async` يحرر الخيط الرئيسي، لكن عمل `CPU` ثقيلًا داخله يخنق مجمّع `Tokio` ويؤخر كل الأوامر الأخرى؛ مكانه `spawn_blocking`. وإن طال العمل ثواني، فالرد الواحد المتأخر تجربة سيئة أيضًا: أبلغ عن التقدم بأحداث أو قنوات كما في درس الأحداث، واجعل الواجهة تعرض حالة انتظار صادقة.",
            "قِس قبل أن تحسّن: زمن الاستدعاء نفسه ضئيل عادة، والكلفة في التسلسل وحجم البيانات والعمل ذاته. أوامر كثيرة صغيرة متتابعة من الواجهة قد تُدمج في أمر واحد يجلب كل ما تحتاجه الشاشة دفعة واحدة.",
          ],
          en: [
            "A window frozen during a file read or network request instantly exposes amateurs. An async command frees the main thread, but heavy CPU work inside it chokes the Tokio pool and delays every other command; its place is spawn_blocking. And if work takes seconds, one late reply is also a poor experience: report progress with events or channels as in the events lesson, and let the UI show an honest waiting state.",
            "Measure before optimizing: call overhead itself is usually tiny; cost lives in serialization, data size, and the work itself. Many small sequential UI calls may merge into one command fetching everything the screen needs at once.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            '// src/api.ts — وحدة غلاف مكتوبة النوع واحدة لعقد كامل\nimport { invoke } from "@tauri-apps/api/core";\n\nexport interface NoteSummary { id: number; title: string; words: number }\n\nexport async function getNote(id: number): Promise<NoteSummary> {\n  try {\n    return await invoke<NoteSummary>("get_note", { id });\n  } catch (error) {\n    // خطأ مكتوب النوع من Rust: { kind: "NotFound" | "InvalidInput", message }\n    throw new Error(`Could not load note ${id}`);\n  }\n}',
          explanation: {
            ar: "غلاف مكتوب واحد يخفي اسم الأمر النصي ومعالجة الخطأ عن بقية الواجهة.",
            en: "One typed wrapper hides the string command name and error handling from the rest of the UI.",
          },
          expectedOutput: "{ id: 1, title: 'Ideas', words: 128 }",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا `unwrap` على مدخلات الواجهة",
            en: "Warning: no unwrap on UI inputs",
          },
          body: {
            ar: "مدخل الواجهة غير موثوق بتعريف حدّ الثقة؛ `unwrap` عليه يحوّل خطأ مستخدم إلى انهيار تطبيق. كل مدخل يُتحقق منه ويُردّ بخطأ مكتوب.",
            en: "UI input is untrusted by definition of the trust boundary; unwrap on it turns a user error into an app crash. Every input is validated and answered with a typed error.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: نسيان التسجيل في `generate_handler!`",
          en: "Trap: forgetting registration in generate_handler!",
        },
        body: {
          ar: "الأمر مكتوب وموسوم لكن غير مسجّل يعني «غير موجود» للواجهة. كل أمر جديد خطوتان: كتابة وتسجيل، وراجع القائمة عند كل خطأ «أمر غير معروف».",
          en: "A written, attributed but unregistered command means 'does not exist' to the UI. Every new command is two steps: write and register; check the list at every 'unknown command' error.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: أمر متزامن بطيء يجمّد النافذة",
          en: "Trap: a slow synchronous command freezing the window",
        },
        body: {
          ar: "قراءة أو حساب داخل أمر عادي يعمل على الخيط الرئيسي. اجعل البطيء `async`، والثقيل حسابيًا في `spawn_blocking`.",
          en: "Reading or computing inside an ordinary command runs on the main thread. Make the slow async, and the CPU-heavy spawn_blocking.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: أمر عام ينفّذ ما يُطلب",
          en: "Security trap: a general command executing whatever is asked",
        },
        body: {
          ar: "أمر مثل `run(cmd)` أو `read_file(path)` الحر يلغي حدّ الثقة كله. أوامر ضيقة بأفعال محددة ومدخلات مُتحقق منها في النواة فقط.",
          en: "A command like run(cmd) or free read_file(path) cancels the whole trust boundary. Narrow commands with specific actions and core-validated inputs only.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: أمر إحصاء كلمات كامل بجانبيه",
          en: "Exercise 1: a complete word-count command, both sides",
        },
        prompt: {
          ar: "اكتب أمرًا `count_words` يستقبل نصًا ويرجع بنية فيها عدد الكلمات والأحرف والأسطر، واستدعِه من الواجهة عبر غلاف مكتوب في `api.ts` مع معالجة خطأ.",
          en: "Write a count_words command receiving text and returning a struct with word, character, and line counts, and call it from the UI through a typed wrapper in api.ts with error handling.",
        },
        requirements: {
          ar: [
            "بنية رد `serde` ونوع `TypeScript` مقابل بأسماء متطابقة.",
            "رفض نص فارغ بخطأ مكتوب تعرضه الواجهة رسالة مفهومة.",
            "تسجيل الأمر والتحقق من الاستدعاء فعليًا في النافذة.",
          ],
          en: [
            "A serde reply struct and matching TypeScript type with identical names.",
            "Reject empty text with a typed error the UI shows as an understandable message.",
            "Register the command and verify the call actually works in the window.",
          ],
        },
        hint: {
          ar: "عدّ الكلمات بـ`split_whitespace` والأسطر بـ`lines` في `Rust`؛ الواجهة تعرض فقط.",
          en: "Count words with split_whitespace and lines with lines in Rust; the UI only displays.",
        },
        solution: {
          language: "rust",
          code: 'use serde::Serialize;\n\n#[derive(Serialize)]\nstruct TextStats { words: usize, chars: usize, lines: usize }\n\n#[tauri::command]\nfn count_words(text: &str) -> Result<TextStats, String> {\n    if text.trim().is_empty() {\n        return Err("text is empty".into());\n    }\n    Ok(TextStats {\n        words: text.split_whitespace().count(),\n        chars: text.chars().count(),\n        lines: text.lines().count(),\n    })\n}',
          explanation: {
            ar: "منطق نقي في النواة وعقد مكتوب يعبر الجسر؛ الواجهة تستدعي وتعرض.",
            en: "Pure logic in the core and a typed contract crossing the bridge; the UI calls and displays.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: حوّل أمرًا مجمِّدًا إلى `async` سليم",
          en: "Exercise 2: turn a freezing command into a sound async one",
        },
        prompt: {
          ar: "أمر متزامن يقرأ ملفًا كبيرًا ويحسب بصمته فيجمّد النافذة. أعد كتابته `async` مع `spawn_blocking` للحساب الثقيل، واشرح أين يعمل كل جزء الآن.",
          en: "A synchronous command reads a large file and hashes it, freezing the window. Rewrite it async with spawn_blocking for the heavy computation, and explain where each part runs now.",
        },
        requirements: {
          ar: [
            "أمر `async` لا يحجز الخيط الرئيسي أثناء القراءة والحساب.",
            "الحساب الثقيل داخل `spawn_blocking` لا داخل مهمة `async` مباشرة.",
            "خطأ قراءة يصل الواجهة رسالة مكتوبة لا انهيارًا.",
          ],
          en: [
            "An async command that does not hold the main thread during reading and hashing.",
            "Heavy computation inside spawn_blocking, not directly in the async task.",
            "A read error reaching the UI as a typed message, not a crash.",
          ],
        },
        hint: {
          ar: "فكّر بثلاثة أماكن تنفيذ: خيط رئيسي، مجمّع `Tokio`، خيط حاجب مخصص.",
          en: "Think in three execution places: main thread, Tokio pool, dedicated blocking thread.",
        },
        solution: {
          language: "rust",
          code: "#[tauri::command]\nasync fn file_fingerprint(path: String) -> Result<u64, String> {\n    // CPU ثقيل + إدخال/إخراج حاظر ينتميان لخيط حاظر.\n    tauri::async_runtime::spawn_blocking(move || {\n        let bytes = std::fs::read(&path).map_err(|e| e.to_string())?;\n        Ok(bytes.iter().fold(0u64, |acc, b| acc.wrapping_add(*b as u64)))\n    })\n    .await\n    .map_err(|e| e.to_string())?\n}",
          explanation: {
            ar: "الخيط الرئيسي حر، ومجمّع المهام حر، والعمل الثقيل على خيطه المخصص.",
            en: "The main thread is free, the task pool is free, and heavy work sits on its dedicated thread.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الأمر دالة موسومة ومسجّلة صراحة؛ ما لم يُسجَّل لا يوجد للواجهة.",
      "الوسائط والردود `JSON` مكتوب الأنواع بـ`serde`، وأسماء `snake_case` تصبح `camelCase` في الاستدعاء.",
      "البطيء `async` والثقيل حسابيًا في `spawn_blocking`؛ النافذة لا تتجمد أبدًا بعمل النواة.",
      "الأخطاء `Result` مكتوبة تصل رفضًا للـ`Promise`؛ لا `panic` ولا `unwrap` على مدخل واجهة.",
      "أوامر ضيقة مُتحقق منها في النواة، وغلاف `api.ts` واحد في الواجهة: عقد أمان وصيانة معًا.",
    ],
    takeawaysEn: [
      "A command is an attributed, explicitly registered function; unregistered means nonexistent to the UI.",
      "Arguments and replies are typed JSON via serde, and snake_case names become camelCase in calls.",
      "Slow work is async and CPU-heavy work goes to spawn_blocking; the window never freezes from core work.",
      "Errors are typed Results arriving as Promise rejections; no panic or unwrap on UI input.",
      "Narrow core-validated commands and one api.ts wrapper in the UI: a security and maintenance contract together.",
    ],
    glossary: [
      {
        term: "Command",
        definition: {
          ar: "دالة `Rust` موسومة ومسجّلة تستطيع الواجهة استدعاءها عبر الجسر؛ وحدة قدرة النظام الأساسية.",
          en: "An attributed, registered Rust function the UI can call over the bridge; the basic unit of system capability.",
        },
      },
      {
        term: "invoke",
        definition: {
          ar: "دالة الواجهة من `@tauri-apps/api/core` لاستدعاء أمر بالاسم والوسائط وانتظار رده أو خطئه.",
          en: "The UI function from @tauri-apps/api/core calling a command by name and arguments, awaiting its reply or error.",
        },
      },
      {
        term: "serde",
        definition: {
          ar: "مكتبة التسلسل في `Rust` التي تحوّل البنى من وإلى `JSON` العابر للجسر.",
          en: "Rust's serialization library converting structs to and from the JSON crossing the bridge.",
        },
      },
      {
        term: "spawn_blocking",
        definition: {
          ar: "تشغيل عمل حاجب أو ثقيل حسابيًا على خيط مخصص حتى لا يخنق مجمّع مهام `async`.",
          en: "Running blocking or CPU-heavy work on a dedicated thread so it does not choke the async task pool.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// tauri-commands-invoke-demo.rs — أوامر مكتوبة الأنواع كما تُسجَّل في Tauri
// في المشروع: #[tauri::command] فوق كل دالة، والواجهة تستدعي invoke("greet", ...)
// التشغيل وحده: rustc demo.rs -o demo && ./demo
fn greet(user_name: &str) -> String {
    format!("Hello, {user_name}!")
}

fn count_words(text: &str) -> Result<(usize, usize), String> {
    if text.trim().is_empty() {
        return Err("text is empty".to_string());  // خطأ مكتوب النوع يعبر الجسر
    }
    Ok((text.split_whitespace().count(), text.chars().count()))
}

fn main() {
    println!("{}", greet("Sara"));
    println!("{:?}", count_words("small core, typed contract"));
    println!("{:?}", count_words("   "));
}
// المخرج المتوقع:
// Hello, Sara!
// Ok((4, 26))
// Err("text is empty")`,
    quiz: [
      {
        questionAr:
          "كتبت أمرًا ووسمته لكن الواجهة ترد «أمر غير معروف». ما السبب الأرجح؟",
        questionEn:
          "You wrote and attributed a command but the UI replies 'unknown command'. What is the likeliest cause?",
        optionsAr: [
          "اسم الأمر طويل أكثر من اللازم",
          "الواجهة تحتاج إعادة بناء `CSS`",
          "`CSP` يمنع الأوامر الجديدة",
          "نسيان تسجيله في `generate_handler!` في `lib.rs`",
        ],
        optionsEn: [
          "The command name is too long",
          "The UI needs a CSS rebuild",
          "CSP blocks new commands",
          "Forgetting to register it in generate_handler! in lib.rs",
        ],
        answer: 3,
        explanationAr:
          "الكتابة والوسم لا يكفيان؛ التسجيل الصريح هو ما يجعل الأمر موجودًا للواجهة.",
        explanationEn:
          "Writing and attributing are not enough; explicit registration is what makes the command exist for the UI.",
      },
      {
        questionAr:
          "استدعاء بوسيط `user_name` من الواجهة يفشل «وسيط مفقود» رغم صحة الاسم في `Rust`. لماذا؟",
        questionEn:
          "A call with argument user_name from the UI fails 'missing argument' despite the correct Rust name. Why?",
        optionsAr: [
          "الاتفاقية تحوّل الأسماء إلى `camelCase` في الواجهة: `userName`",
          "`Rust` يرفض الشرطة السفلية في الأسماء",
          "الجسر لا يدعم وسائط نصية",
          "يجب تسجيل كل وسيط على حدة",
        ],
        optionsEn: [
          "The convention converts names to camelCase in the UI: userName",
          "Rust rejects underscores in names",
          "The bridge does not support text arguments",
          "Each argument must be registered separately",
        ],
        answer: 0,
        explanationAr:
          "تحويل التسمية تلقائي ومعروف؛ الاستدعاء بالصيغة الثعبانية خطأ المبتدئ الأشهر.",
        explanationEn:
          "Name conversion is automatic and known; calling in snake form is the most common beginner error.",
      },
      {
        questionAr:
          "أمر يقرأ ملفًا كبيرًا ويجمّد النافذة ثواني. ما الإصلاح الصحيح؟",
        questionEn:
          "A command reads a large file and freezes the window for seconds. What is the correct fix?",
        optionsAr: [
          "إضافة مؤشر تحميل في الواجهة فقط",
          "جعله `async` ودفع القراءة والحساب الثقيل إلى `spawn_blocking`",
          "نقل القراءة إلى الواجهة بـ`fetch`",
          "تقسيم الملف يدويًا قبل كل قراءة",
        ],
        optionsEn: [
          "Only add a loading spinner in the UI",
          "Make it async and push reading and heavy computation to spawn_blocking",
          "Move reading to the UI with fetch",
          "Manually split the file before every read",
        ],
        answer: 1,
        explanationAr:
          "التجميد سببه حجز الخيط الرئيسي؛ الحل مكان تنفيذ صحيح لا تجميل واجهة.",
        explanationEn:
          "Freezing is caused by holding the main thread; the fix is correct execution placement, not UI cosmetics.",
      },
      {
        questionAr: "مدخل واجهة غير صالح داخل أمر. ما التصرف المهني؟",
        questionEn:
          "Invalid UI input inside a command. What is the professional behavior?",
        optionsAr: [
          "`unwrap` وترك التطبيق ينهار ليتعلم المستخدم",
          "تجاهل المدخل وإرجاع نجاح وهمي",
          "التحقق في النواة وإرجاع خطأ مكتوب بـ`Result` تعرضه الواجهة رسالة مفهومة",
          "إغلاق النافذة فورًا",
        ],
        optionsEn: [
          "unwrap and let the app crash so the user learns",
          "Ignore the input and return fake success",
          "Validate in the core and return a typed Result error the UI shows as an understandable message",
          "Close the window immediately",
        ],
        answer: 2,
        explanationAr:
          "مدخل الواجهة غير موثوق؛ الخطأ المكتوب تجربة محترمة والانهيار فشل مهني.",
        explanationEn:
          "UI input is untrusted; a typed error is a respectful experience and a crash is a professional failure.",
      },
    ],
  },
  {
    slug: "tauri-state-management",
    titleAr:
      "حالة النواة (`State`): بيانات مشتركة آمنة بين الأوامر والنوافذ دون فوضى عالمية",
    titleEn:
      "Core state: shared data safe across commands and windows without global chaos",
    summaryAr:
      "الأوامر بلا ذاكرة لا تبني تطبيقًا: تحتاج حالة مشتركة — جلسة مستخدم، ذاكرة مؤقتة، اتصال قاعدة بيانات، إعدادات محمّلة. `Tauri` يدير الحالة عبر `.manage()` وحقن `State<'_, T>` في الأوامر، ومهمتك جعلها آمنة خيوطيًا بـ`Mutex` أو `RwLock` أو قنوات، بلا متغيرات عالمية سائبة. نتعلم دورة حياة الحالة، وقفلًا قصيرًا لا يُحتجز عبر `await`، والفرق بين حالة النواة وحالة الواجهة، ومتى تكون الحالة في النواة أصلًا ومتى تبقى في الواجهة.",
    summaryEn:
      "Stateless commands do not build an app: you need shared state—a user session, a cache, a database connection, loaded settings. Tauri manages state via .manage() and injecting State<'_, T> into commands, and your job is making it thread-safe with Mutex, RwLock, or channels, without loose globals. We learn the state lifecycle, short locking never held across await, the difference between core state and UI state, and when state belongs in the core at all versus staying in the UI.",
    duration: "100 دقيقة",
    source: "https://v2.tauri.app/develop/state-management/",
    prerequisitesAr: [
      "الأوامر و`invoke` من الدرس السابق؛ و`Mutex` والملكية المشتركة من كورس `Rust`.",
      "فهم أن الأوامر قد تعمل على خيوط مختلفة في الوقت نفسه، خاصة `async` منها.",
      "تمييز حالة العرض في الواجهة عن حالة النظام والبيانات في النواة.",
    ],
    prerequisitesEn: [
      "Commands and invoke from the previous lesson; Mutex and shared ownership from the Rust course.",
      "Understanding that commands may run on different threads simultaneously, especially async ones.",
      "Distinguishing display state in the UI from system and data state in the core.",
    ],
    objectivesAr: [
      "تسجيل حالة بـ`.manage()` وحقنها في الأوامر بـ`State<'_, T>`.",
      "جعل الحالة آمنة خيوطيًا بـ`Mutex`/`RwLock` وقفل قصير لا يعبر `await`.",
      "الوصول للحالة من خارج الأوامر عبر `AppHandle` وإدارة دورة حياتها.",
      "تقرير ما يعيش في النواة وما يعيش في الواجهة بمعايير واضحة.",
      "تجنب الجمود (`Deadlock`) وتسمّم القفل (`Poisoning`) والتعامل معهما بوعي.",
    ],
    objectivesEn: [
      "Register state with .manage() and inject it into commands with State<'_, T>.",
      "Make state thread-safe with Mutex/RwLock and short locking that never crosses await.",
      "Access state outside commands via AppHandle and manage its lifecycle.",
      "Decide what lives in the core versus the UI with clear criteria.",
      "Avoid deadlock and lock poisoning, and handle them consciously.",
    ],
    explanationAr: [
      "آلية الحالة بسيطة الشكل عميقة الأثر: تسجّل قيمة بـ`.manage(state)` عند بناء التطبيق، فيحتفظ بها `Tauri` طوال عمره، ويحقنها في أي أمر يطلب `State<'_, T>` وسيطًا — وسيط خاص لا يأتي من الواجهة بل من الإطار. بهذا تتشارك الأوامر والنوافذ ذاكرة واحدة مضبوطة بدل متغيرات عالمية (`static mut`) غير آمنة أو تمرير يدوي مستحيل عبر الجسر. كل نوع حالة يُسجَّل مرة واحدة؛ طلب نوع غير مسجّل خطأ يظهر عند الاستدعاء، فاجعل التسجيل جزءًا من قائمة فحص كل ميزة.",
      "لأن الأوامر قد تتزامن، الحالة الداخلية تحتاج تزامنًا: `Mutex<T>` للوصول الحصري، و`RwLock<T>` حين تكثر القراءات وتقل الكتابات، وذريات (`AtomicU64` مثلًا) للعدادات البسيطة. النمط الصحي قفل قصير: اقفل، انسخ أو عدّل بسرعة، وحرّر قبل أي عمل بطيء أو `await` — احتجاز قفل قياسي عبر `await` قد يجمّد خيوطًا أخرى تنتظره ويصنع جمودًا يصعب تتبعه. إن احتجت احتجازًا عبر `await` فعلًا فاستخدم `Mutex` غير المتزامن من `Tokio` بوعي كامل بكلفته.",
      "ما الذي يعيش أين؟ حالة النظام والبيانات والأسرار في النواة: جلسة مصادقة، اتصال قاعدة بيانات، ذاكرة ملفات مؤقتة، إعدادات محمّلة من القرص. حالة العرض والتفاعل في الواجهة: تبويب مفتوح، نص يُحرَّر، تمرير قائمة. الخلط بينهما يكلّف: حالة عرض في النواة تعني عبور جسر لكل نقرة، وسرّ في الواجهة يعني تسربه لأي كود يعمل فيها. اسأل عن كل قطعة حالة: من يملكها؟ ومن يثق بها؟ وكم تعيش؟",
      "الحالة ليست دائمة بذاتها: تموت بموت العملية، فما يجب أن يبقى بين التشغيلات يُحفظ على القرص (درس التخزين) ويُحمَّل عند البدء إلى الحالة. وتهيئة الحالة قد تفشل (ملف إعدادات تالف، قاعدة مقفلة)؛ عالجها عند الإقلاع برسالة واضحة أو قيم افتراضية آمنة، لا بانهيار صامت. وأخيرًا تسمّم القفل: إن انهار خيط وهو ممسك بـ`Mutex` صار القفل مسمومًا؛ التعامل المهني إما استرداد واعٍ للبيانات أو خطأ مكتوب، لا `unwrap` أعمى يحوّل عطلًا واحدًا إلى انهيار دائم.",
    ],
    explanationEn: [
      "The state mechanism is simple in shape, deep in effect: register a value with .manage(state) when building the app, Tauri keeps it for the app's lifetime, and injects it into any command requesting State<'_, T>—a special argument coming from the framework, not the UI. Commands and windows thus share one governed memory instead of unsafe globals (static mut) or impossible manual passing across the bridge. Each state type registers once; requesting an unregistered type errors at call time, so make registration part of every feature's checklist.",
      "Because commands may run concurrently, interior state needs synchronization: Mutex<T> for exclusive access, RwLock<T> when reads are many and writes few, and atomics (AtomicU64, say) for simple counters. The healthy pattern is short locking: lock, copy or mutate quickly, release before any slow work or await—holding a standard lock across await can freeze other threads waiting on it and create hard-to-trace deadlock. If you truly must hold across await, use Tokio's async Mutex with full awareness of its cost.",
      "What lives where? System, data, and secret state in the core: an auth session, a database connection, a file cache, settings loaded from disk. Display and interaction state in the UI: an open tab, text being edited, list scroll. Mixing them costs: display state in the core means crossing the bridge per click, and a secret in the UI means leaking it to any code running there. Ask of every piece of state: who owns it, who trusts it, and how long does it live?",
      "State is not durable by itself: it dies with the process, so what must survive restarts is saved to disk (the storage lesson) and loaded at startup into state. State initialization can fail (corrupt settings file, locked database); handle it at boot with a clear message or safe defaults, not a silent crash. Finally, lock poisoning: if a thread panics holding a Mutex, the lock is poisoned; professional handling is conscious data recovery or a typed error, not blind unwrap turning one fault into permanent crashing.",
    ],
    sections: [
      {
        title: {
          ar: "حالة عدّاد وجلسة بجانبيهما",
          en: "Counter and session state, both sides",
        },
        paragraphs: {
          ar: [
            "مثال صغير يكشف النمط كله: بنية حالة فيها `Mutex`، تسجيل بـ`manage`، وحقن في أمرين يقرأ أحدهما ويعدّل الآخر. لاحظ أن الواجهة لا ترى الحالة أبدًا؛ ترى فقط نتائج أوامر ضيقة عليها. هذا هو الفرق بين حالة نواة مضبوطة ومتغير عالمي مكشوف.",
            "القفل هنا قصير بلا عمل بطيء داخله؛ اجعل هذا شكلك الافتراضي، وكل خروج عنه يحتاج تبريرًا مكتوبًا في مراجعة الكود.",
          ],
          en: [
            "A small example reveals the whole pattern: a state struct with a Mutex, registration with manage, and injection into two commands, one reading and one mutating. Notice the UI never sees the state; it only sees results of narrow commands on it. That is the difference between governed core state and an exposed global.",
            "The lock here is short with no slow work inside; make this your default shape, and every departure needs written justification in code review.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            "use std::sync::Mutex;\nuse tauri::State;\n\nstruct AppState {\n    counter: Mutex<u64>,\n    user: Mutex<Option<String>>,\n}\n\n#[tauri::command]\nfn increment(state: State<'_, AppState>) -> u64 {\n    let mut counter = state.counter.lock().unwrap();\n    *counter += 1;\n    *counter\n}\n\n#[tauri::command]\nfn current_user(state: State<'_, AppState>) -> Option<String> {\n    state.user.lock().unwrap().clone()\n}\n\n// In run(): .manage(AppState { counter: Mutex::new(0), user: Mutex::new(None) })",
          explanation: {
            ar: "تسجيل مرة وحقن في كل أمر يحتاج؛ الحالة ملك النواة والواجهة ترى النتائج فقط.",
            en: "Register once, inject into every command that needs it; state belongs to the core and the UI sees only results.",
          },
          expectedOutput: "1, 2, 3 …",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: `State` وسيط إطار لا وسيط واجهة",
            en: "Note: State is a framework argument, not a UI argument",
          },
          body: {
            ar: "الواجهة لا ترسل `State` ولا تعرف بوجوده؛ الإطار يحقنه. ترتيبه بين الوسائط حر، لكن نوعه يجب أن يطابق المسجَّل تمامًا.",
            en: "The UI neither sends State nor knows it exists; the framework injects it. Its position among arguments is free, but its type must match the registered one exactly.",
          },
        },
      },
      {
        title: {
          ar: "القفل القصير ولا احتجاز عبر `await`",
          en: "Short locking, never held across await",
        },
        paragraphs: {
          ar: [
            "أخطر خطأ حالة في `Tauri` احتجاز `Mutex` قياسي عبر `await`: مهمة تنتظر شبكة وهي ممسكة بالقفل، وأوامر أخرى تنتظر القفل، والواجهة تتجمد بلا رسالة. النمط السليم: اقفل وانسخ ما تحتاج وحرّر، ثم اعمل بطيئًا بلا قفل، ثم اقفل مجددًا لحفظ النتيجة. ثلاث مراحل قصيرة الأقفال بدل قفل واحد طويل.",
            "إن كانت بياناتك تُقرأ كثيرًا وتُكتب نادرًا (إعدادات مثلًا) فـ`RwLock` يسمح بقرّاء متوازين؛ وإن كانت عدّادًا بسيطًا فذريّ بلا قفل أصلًا. اختر أداة التزامن بحجم المشكلة لا بالعادة.",
          ],
          en: [
            "The most dangerous state mistake in Tauri is holding a standard Mutex across await: a task waits on the network holding the lock, other commands wait on the lock, and the UI freezes without a message. The sound pattern: lock, copy what you need, release, then work slowly unlocked, then lock again to store the result. Three short-lock phases instead of one long lock.",
            "If your data is read often and written rarely (settings, say), RwLock allows parallel readers; if it is a simple counter, an atomic needs no lock at all. Choose the synchronization tool by problem size, not habit.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            '#[tauri::command]\nasync fn refresh_profile(state: State<\'_, AppState>) -> Result<String, String> {\n    // مرحلة 1: قفل قصير، انسخ ما نحتاج، حرر.\n    let user = state.user.lock().unwrap().clone()\n        .ok_or("not signed in")?;\n    // مرحلة 2: عمل بطيء بلا قفل محتجز.\n    let profile = fetch_profile(&user).await?;\n    // مرحلة 3: قفل قصير لتخزين نتيجة.\n    *state.user.lock().unwrap() = Some(profile.clone());\n    Ok(profile)\n}',
          explanation: {
            ar: "ثلاث مراحل: نسخ بقفل قصير، عمل بطيء بلا قفل، حفظ بقفل قصير؛ لا جمود ولا تجميد.",
            en: "Three phases: copy under a short lock, slow work unlocked, store under a short lock; no deadlock, no freeze.",
          },
          expectedOutput: "profile refreshed",
        },
        table: {
          title: {
            ar: "أين تعيش الحالة؟ معايير القرار",
            en: "Where does state live? Decision criteria",
          },
          headers: {
            ar: ["قطعة الحالة", "المكان", "لماذا", "مثال"],
            en: ["State piece", "Place", "Why", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "سر أو رمز جلسة",
                "النواة",
                "الواجهة غير موثوقة بالأسرار",
                "رمز تحديث المصادقة",
              ],
              cellsEn: [
                "Secret or session token",
                "Core",
                "UI is not trusted with secrets",
                "Auth refresh token",
              ],
            },
            {
              cellsAr: [
                "اتصال قاعدة بيانات",
                "النواة",
                "مورد نظام مشترك",
                "مجمّع اتصالات `SQLite`",
              ],
              cellsEn: [
                "Database connection",
                "Core",
                "Shared system resource",
                "SQLite connection pool",
              ],
            },
            {
              cellsAr: [
                "تبويب مفتوح ونص يُحرَّر",
                "الواجهة",
                "عرض وتفاعل لحظي",
                "مسودة ملاحظة",
              ],
              cellsEn: [
                "Open tab and edited text",
                "UI",
                "Momentary display and interaction",
                "Note draft",
              ],
            },
            {
              cellsAr: [
                "إعدادات محمّلة من القرص",
                "النواة مع نسخة عرض",
                "النواة تملك الحقيقة",
                "سمة ولغة التطبيق",
              ],
              cellsEn: [
                "Settings loaded from disk",
                "Core with a display copy",
                "Core owns the truth",
                "App theme and language",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قفل عبر `await` جمود صامت",
            en: "Warning: a lock across await is silent deadlock",
          },
          body: {
            ar: "لن يصرخ المترجم دائمًا، وستظهر المشكلة تجميدًا متقطعًا تحت الحمل فقط. راجع كل `lock()` في أمر `async` واسأل: هل يعبر `await`؟",
            en: "The compiler will not always shout, and the problem appears as intermittent freezing only under load. Review every lock() in an async command and ask: does it cross an await?",
          },
        },
      },
      {
        title: {
          ar: "الحالة من خارج الأوامر ودورة الحياة",
          en: "State outside commands and the lifecycle",
        },
        paragraphs: {
          ar: [
            "أحيانًا تحتاج الحالة في معالج حدث أو مهمة خلفية لا أمر: `AppHandle` يصلك بها عبر `app.state::<T>()` أينما كنت في النواة. وبهذا تبني مهام دورية (مزامنة، حفظ تلقائي) تقرأ الحالة وتحدّثها ثم تُعلم الواجهة بحدث. تذكّر أن الحالة تُبنى مرة عند الإقلاع؛ تهيئة ثقيلة (فتح قاعدة، قراءة ملفات كبيرة) اجعلها كسولة أو خلفية حتى لا يتأخر ظهور النافذة الأولى.",
            "عند إغلاق التطبيق، احفظ ما يجب حفظه في معالج خروج صريح بدل افتراض أن العملية ستموت بلطف؛ أنظمة التشغيل تقتل العمليات أحيانًا بلا وداع. الحفظ الدوري أثناء العمل أأمن من حفظ أخير عند الإغلاق.",
          ],
          en: [
            "Sometimes you need state in an event handler or background task, not a command: AppHandle reaches it via app.state::<T>() anywhere in the core. With that you build periodic tasks (sync, autosave) that read and update state, then notify the UI with an event. Remember state is built once at boot; heavy initialization (opening a database, reading large files) should be lazy or background so the first window is not delayed.",
            "On app close, save what must be saved in an explicit exit handler instead of assuming the process dies gracefully; operating systems sometimes kill processes without goodbye. Periodic saving during work is safer than one final save at close.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'use tauri::Manager;\n\npub fn run() {\n    tauri::Builder::default()\n        .manage(AppState {\n            counter: Mutex::new(0),\n            user: Mutex::new(None),\n        })\n        .setup(|app| {\n            // صل حالة خارج أوامر عبر AppHandle.\n            let state = app.state::<AppState>();\n            println!("boot counter: {}", state.counter.lock().unwrap());\n            Ok(())\n        })\n        .invoke_handler(tauri::generate_handler![increment, current_user])\n        .run(tauri::generate_context!())\n        .expect("error while running tauri application");\n}',
          explanation: {
            ar: "`manage` عند البناء و`app.state` عند الحاجة خارج الأوامر؛ دورة حياة واحدة واضحة.",
            en: "manage at build time and app.state when needed outside commands; one clear lifecycle.",
          },
          expectedOutput: "boot counter: 0",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تهيئة كسولة للثقيل",
            en: "Tip: lazy initialization for the heavy",
          },
          body: {
            ar: "افتح قاعدة البيانات أو حمّل الذاكرة الكبيرة عند أول استخدام أو في مهمة خلفية مع حالة «جارٍ التحميل» في الواجهة؛ نافذة سريعة الظهور انطباع احترافي أول.",
            en: "Open the database or load the big cache on first use or in a background task with a loading state in the UI; a fast-appearing window is a professional first impression.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: متغيرات عالمية بدل حالة مدارة",
          en: "Trap: globals instead of managed state",
        },
        body: {
          ar: "`static mut` ورفاقها غير آمنة خيوطيًا وتخفي الملكية ودورة الحياة. الحالة المدارة بـ`manage` مضبوطة ومحقونة وقابلة للاختبار.",
          en: "static mut and friends are thread-unsafe and hide ownership and lifecycle. Managed state via manage is governed, injected, and testable.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: قفل طويل يحتجز العمل البطيء",
          en: "Trap: a long lock holding slow work",
        },
        body: {
          ar: "قراءة ملف أو شبكة داخل القفل تجمّد كل أمر آخر ينتظر. انسخ وحرّر واعمل ثم احفظ، بثلاث مراحل قصيرة.",
          en: "File or network work inside the lock freezes every other waiting command. Copy, release, work, then store, in three short phases.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: سرّ يعيش في حالة الواجهة",
          en: "Security trap: a secret living in UI state",
        },
        body: {
          ar: "رمز جلسة في متغير واجهة يصل إليه أي كود يعمل فيها، بما فيه حقن ناجح. الأسرار في النواة، والواجهة ترى «مسجّل دخول» فقط.",
          en: "A session token in a UI variable is reachable by any code running there, including successful injection. Secrets live in the core; the UI sees only 'signed in'.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: حالة إعدادات مشتركة بين أمرين",
          en: "Exercise 1: settings state shared between two commands",
        },
        prompt: {
          ar: "ابنِ حالة إعدادات (سمة ولغة) بـ`RwLock`، وأمر قراءة وأمر تحديث يتحقق من القيم، واعرض النتيجة في الواجهة.",
          en: "Build settings state (theme and language) with RwLock, a read command and a validating update command, and display the result in the UI.",
        },
        requirements: {
          ar: [
            "تسجيل بـ`manage` وحقن `State` في الأمرين.",
            "رفض قيم غير صالحة بخطأ مكتوب لا حفظ أعمى.",
            "أقفال قصيرة بلا عمل بطيء داخلها.",
          ],
          en: [
            "Registration with manage and State injection in both commands.",
            "Reject invalid values with a typed error, not blind saving.",
            "Short locks with no slow work inside them.",
          ],
        },
        hint: {
          ar: "الإعدادات قراءات كثيرة وكتابات نادرة: حالة `RwLock` النموذجية.",
          en: "Settings are many reads, rare writes: the textbook RwLock case.",
        },
        solution: {
          language: "rust",
          code: 'use std::sync::RwLock;\nuse tauri::State;\n\n#[derive(Clone, serde::Serialize)]\nstruct Settings { theme: String, language: String }\nstruct SettingsState(RwLock<Settings>);\n\n#[tauri::command]\nfn get_settings(state: State<\'_, SettingsState>) -> Settings {\n    state.0.read().unwrap().clone()\n}\n\n#[tauri::command]\nfn set_theme(state: State<\'_, SettingsState>, theme: String)\n    -> Result<(), String> {\n    if theme != "light" && theme != "dark" {\n        return Err("theme must be light or dark".into());\n    }\n    state.0.write().unwrap().theme = theme;\n    Ok(())\n}',
          explanation: {
            ar: "قراءة متوازية وكتابة حصرية وتحقق في النواة؛ نمط إعدادات سليم كامل.",
            en: "Parallel reads, exclusive writes, core validation; a complete sound settings pattern.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: أصلح جمود قفل عبر `await`",
          en: "Exercise 2: fix a lock-across-await deadlock",
        },
        prompt: {
          ar: "أمر `async` يحتجز `Mutex` أثناء طلب شبكة فيجمّد أوامر أخرى. أعد كتابته بثلاث مراحل قصيرة الأقفال واشرح لماذا اختفى الجمود.",
          en: "An async command holds a Mutex during a network request, freezing other commands. Rewrite it in three short-lock phases and explain why the deadlock disappeared.",
        },
        requirements: {
          ar: [
            "لا قفل يعبر أي `await` في النسخة الجديدة.",
            "النتيجة النهائية محفوظة في الحالة كما قبل الإصلاح.",
            "شرح بجملتين لآلية الجمود الأصلية.",
          ],
          en: [
            "No lock crosses any await in the new version.",
            "The final result is stored in state as before the fix.",
            "A two-sentence explanation of the original deadlock mechanism.",
          ],
        },
        hint: {
          ar: "انسخ المدخل، حرّر، اطلب الشبكة، اقفل واحفظ.",
          en: "Copy the input, release, call the network, lock and store.",
        },
        solution: {
          language: "rust",
          code: '#[tauri::command]\nasync fn sync_now(state: State<\'_, AppState>) -> Result<(), String> {\n    let user = state.user.lock().unwrap().clone()\n        .ok_or("not signed in")?;          // قفل محرر هنا\n    let fresh = fetch_profile(&user).await?; // لا قفل محتجز\n    *state.user.lock().unwrap() = Some(fresh);\n    Ok(())\n}',
          explanation: {
            ar: "القفل لا يعبر الانتظار أبدًا؛ الأوامر الأخرى تعمل أثناء طلب الشبكة.",
            en: "The lock never crosses the wait; other commands work during the network request.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الحالة تُسجَّل بـ`manage` وتُحقن بـ`State`؛ لا متغيرات عالمية سائبة في نواة محترفة.",
      "التزامن بـ`Mutex`/`RwLock`/ذريات حسب نمط الوصول، وأقفال قصيرة لا تعبر `await` أبدًا.",
      "أسرار وبيانات ونظام في النواة؛ عرض وتفاعل في الواجهة؛ والخلط مكلف أمنيًا وأدائيًا.",
      "الحالة تموت مع العملية؛ الدائم يُحفظ على القرص ويُحمَّل عند الإقلاع بمعالجة فشل واضحة.",
      "`AppHandle` يصل بالحالة خارج الأوامر للمهام الخلفية ومعالجات الأحداث والإغلاق.",
    ],
    takeawaysEn: [
      "State registers with manage and injects with State; no loose globals in a professional core.",
      "Synchronize with Mutex/RwLock/atomics by access pattern, with short locks never crossing await.",
      "Secrets, data, and system in the core; display and interaction in the UI; mixing them costs security and performance.",
      "State dies with the process; the durable is saved to disk and loaded at boot with clear failure handling.",
      "AppHandle reaches state outside commands for background tasks, event handlers, and shutdown.",
    ],
    glossary: [
      {
        term: "State",
        definition: {
          ar: "آلية `Tauri` لحقن بيانات مشتركة مدارة في الأوامر؛ تُسجَّل بـ`manage` وتعيش عمر التطبيق.",
          en: "Tauri's mechanism injecting managed shared data into commands; registered with manage, living the app's lifetime.",
        },
      },
      {
        term: "Mutex",
        definition: {
          ar: "قفل وصول حصري: خيط واحد داخل البيانات في كل لحظة، أساس أمان الحالة المشتركة.",
          en: "An exclusive-access lock: one thread inside the data at a time, the basis of shared-state safety.",
        },
      },
      {
        term: "Deadlock",
        definition: {
          ar: "جمود: خيوط تنتظر بعضها دائريًا فلا يتقدم شيء؛ أشهر أسبابه احتجاز قفل عبر انتظار.",
          en: "Threads waiting on each other circularly so nothing progresses; most commonly from holding a lock across a wait.",
        },
      },
      {
        term: "Lock poisoning",
        definition: {
          ar: "تسمّم القفل: انهيار خيط وهو ممسك بـ`Mutex` فيُعلَّم القفل وتحتاج البيانات استردادًا واعيًا.",
          en: "A thread panicking while holding a Mutex marks the lock; the data needs conscious recovery.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// tauri-state-management-demo.rs — حالة مدارة مشتركة بين الأوامر
// في Tauri: app.manage(AppState) والأوامر تستقبل State<AppState>
// التشغيل وحده: rustc demo.rs -o demo && ./demo
use std::sync::Mutex;

struct AppState {
    counter: Mutex<i32>,
    user: Mutex<Option<String>>,
}

fn main() {
    let state = AppState { counter: Mutex::new(0), user: Mutex::new(None) };
    *state.counter.lock().unwrap() += 1;
    *state.counter.lock().unwrap() += 1;
    *state.user.lock().unwrap() = Some("Sara".to_string());
    println!("counter: {}", state.counter.lock().unwrap());
    println!("user: {:?}", state.user.lock().unwrap());
}
// المخرج المتوقع:
// counter: 2
// user: Some("Sara")`,
    quiz: [
      {
        questionAr:
          "أمران `async` يعدّلان عدادًا مشتركًا في الحالة بلا قفل. ما الخطر؟",
        questionEn:
          "Two async commands mutate a shared counter in state with no lock. What is the danger?",
        optionsAr: [
          "سباق بيانات: قراءات وكتابات متداخلة تنتج قيمة خاطئة بصمت",
          "لا خطر؛ الأوامر تعمل بالتسلسل دائمًا",
          "الواجهة سترى العداد مباشرة",
          "سيكبر حجم المثبّت",
        ],
        optionsEn: [
          "A data race: interleaved reads and writes silently produce a wrong value",
          "No danger; commands always run sequentially",
          "The UI will see the counter directly",
          "The installer will grow",
        ],
        answer: 0,
        explanationAr:
          "التزامن حقيقي في الأوامر؛ الحالة المشتركة تحتاج تزامنًا صريحًا دائمًا.",
        explanationEn:
          "Concurrency in commands is real; shared state always needs explicit synchronization.",
      },
      {
        questionAr:
          "أمر يحتجز `Mutex` أثناء طلب شبكة بطيء، وبقية الأوامر تتجمد. ما الإصلاح؟",
        questionEn:
          "A command holds a Mutex during a slow network request and other commands freeze. What is the fix?",
        optionsAr: [
          "زيادة عدد الخيوط في المجمّع",
          "نسخ المدخل وتحرير القفل قبل الطلب، ثم قفل قصير لحفظ النتيجة",
          "نقل الحالة إلى الواجهة",
          "استخدام قفل أطول زمنيًا",
        ],
        optionsEn: [
          "Increase the pool thread count",
          "Copy the input and release the lock before the request, then a short lock to store the result",
          "Move the state to the UI",
          "Use a longer-held lock",
        ],
        answer: 1,
        explanationAr:
          "القفل عبر الانتظار هو الجمود؛ ثلاث مراحل قصيرة تحلّه جذريًا.",
        explanationEn:
          "A lock across a wait is the deadlock; three short phases solve it at the root.",
      },
      {
        questionAr: "أين يعيش رمز جلسة المصادقة في تطبيق `Tauri` سليم؟",
        questionEn:
          "Where does the auth session token live in a sound Tauri app?",
        optionsAr: [
          "في متغير واجهة عام لسهولة الوصول",
          "في عنوان النافذة",
          "في حالة النواة؛ الواجهة تعرف فقط أن المستخدم مسجّل دخوله",
          "في ملف `tauri.conf.json`",
        ],
        optionsEn: [
          "In a global UI variable for easy access",
          "In the window title",
          "In core state; the UI only knows the user is signed in",
          "In tauri.conf.json",
        ],
        answer: 2,
        explanationAr:
          "الأسرار خلف حدّ الثقة؛ أي كود واجهة مخترق لا يجب أن يصلها.",
        explanationEn:
          "Secrets stay behind the trust boundary; no compromised UI code should reach them.",
      },
      {
        questionAr: "طلبت أمرًا بحالة نوع لم تسجّله بـ`manage`. ماذا يحدث؟",
        questionEn:
          "A command requests a state type you never registered with manage. What happens?",
        optionsAr: [
          "ينشئ الإطار قيمة افتراضية صامتة",
          "تُقرأ الحالة من الواجهة بدلًا من ذلك",
          "يعمل الأمر بلا حالة دون إشعار",
          "يفشل الاستدعاء بخطأ لأن الإطار لا يجد حالة مسجلة بهذا النوع",
        ],
        optionsEn: [
          "The framework silently creates a default value",
          "State is read from the UI instead",
          "The command runs stateless without notice",
          "The call fails with an error because the framework finds no registered state of that type",
        ],
        answer: 3,
        explanationAr:
          "التسجيل الصريح جزء من العقد؛ نسيانه خطأ استدعاء واضح لا سلوك صامت.",
        explanationEn:
          "Explicit registration is part of the contract; forgetting it is a clear call error, not silent behavior.",
      },
    ],
  },
  {
    slug: "tauri-windows-menus-tray",
    titleAr:
      "النوافذ والقوائم والصينية: تجربة سطح مكتب أصيلة متعددة النوافذ بلا فوضى صلاحيات",
    titleEn:
      "Windows, menus, and tray: a native multi-window desktop experience without permission chaos",
    summaryAr:
      "تطبيق سطح مكتب حقيقي أكثر من نافذة واحدة: نوافذ متعددة بأدوار مختلفة، قوائم أصلية، أيقونة صينية (`Tray`)، اختصارات لوحة مفاتيح، وإغلاق يخفي بدل أن ينهي أحيانًا. نبني هنا إدارة نوافذ برمجية بـ`WebviewWindowBuilder`، وقوائم وأحداثها، وصينية بلا إزعاج، مع قاعدة أمنية صارمة: كل نافذة بصلاحياتها الخاصة في `capabilities`، ونافذة المحتوى الأقل ثقة تأخذ الأقل صلاحية دائمًا.",
    summaryEn:
      "A real desktop app is more than one window: multiple windows with different roles, native menus, a tray icon, keyboard shortcuts, and closing that sometimes hides instead of quitting. We build programmatic window management with WebviewWindowBuilder, menus and their events, and an unobtrusive tray, with a strict security rule: every window has its own permissions in capabilities, and the least-trusted content window always gets the least privilege.",
    duration: "95 دقيقة",
    source: "https://v2.tauri.app/learn/window-customization/",
    prerequisitesAr: [
      "الأوامر والحالة من الدرسين السابقين؛ ونافذة رئيسية واحدة تعمل من مشروعك.",
      "فهم أولي لملفات `capabilities` من النموذج الذهني؛ التعمق في وحدة الصلاحيات.",
      "توقعات تجربة سطح مكتب: قوائم واختصارات وإغلاق ونوافذ، تختلف قليلًا بين المنصات.",
    ],
    prerequisitesEn: [
      "Commands and state from the previous two lessons; one working main window from your project.",
      "A first understanding of capability files from the mental model; depth comes in the permissions unit.",
      "Desktop UX expectations: menus, shortcuts, closing, and windows, differing slightly across platforms.",
    ],
    objectivesAr: [
      "إنشاء نوافذ برمجيًا وضبطها: عنوان وحجم وموضع وتركيز وإخفاء.",
      "بناء قوائم أصلية ومعالجة أحداثها في النواة وإعلام الواجهة.",
      "إضافة أيقونة صينية بقائمة وإظهار/إخفاء محترم لا يحبس المستخدم.",
      "منع إغلاق النافذة عند الحاجة (حفظ مسودة) بمعالجة حدث الإغلاق بوعي.",
      "ربط كل نافذة بصلاحياتها الخاصة، والأقل ثقة بالأقل امتيازًا.",
    ],
    objectivesEn: [
      "Create windows programmatically and control title, size, position, focus, and visibility.",
      "Build native menus, handle their events in the core, and notify the UI.",
      "Add a tray icon with a menu and respectful show/hide that never traps the user.",
      "Prevent window closing when needed (saving a draft) by consciously handling the close event.",
      "Bind each window to its own permissions, least trusted with least privilege.",
    ],
    explanationAr: [
      "النافذة في `Tauri` كائن نواة له معرّف (`label`) فريد: `main` افتراضيًا، وكل نافذة إضافية بمعرّفها ودورها — إعدادات، معاينة، مساعدة. تُعرَّف النوافذ الثابتة في `tauri.conf.json` وتُنشأ الديناميكية بـ`WebviewWindowBuilder` من النواة أو من الواجهة عبر `@tauri-apps/api/webviewWindow` بصلاحية مناسبة. المعرّف ليس تجميليًا: به تستهدف الأحداث والصلاحيات والنوافذ نفسها، فسمِّ النوافذ بأدوارها لا بأرقامها.",
      "القوائم الأصلية (`Menu`) تُبنى في النواة وتُركَّب على التطبيق أو النافذة، وأحداثها تصل النواة بمعرّفات عناصر تترجمها إلى أفعال أو أحداث للواجهة. على `macOS` قائمة التطبيق في شريط النظام عرف لا يُكسر، وعلى `Windows/Linux` داخل النافذة غالبًا. الاختصارات المرافقة (`accelerators`) يجب أن تحترم أعراف المنصة (`Cmd` مقابل `Ctrl`) ولا تصطدم باختصارات النظام؛ اختبرها على كل منصة لا على منصتك فقط.",
      "أيقونة الصينية (`Tray`) تتطلب ميزة `tray-icon` في اعتماد `tauri`، وتُبنى بقائمة وأحداث نقر. النمط المحترم: نقرة تظهر النافذة أو تخفيها، وقائمة فيها إظهار وإنهاء صريحان، وإغلاق النافذة يخفيها فقط إن كان ذلك سلوكًا معلنًا يعرفه المستخدم ويستطيع تغييره من الإعدادات. تطبيق يختفي بلا أثر ولا طريقة إنهاء واضحة تجربة عدائية مهما حسنت النية؛ الإنهاء الصريح يجب أن يبقى دائمًا في متناول اليد.",
      "حدث طلب الإغلاق (`CloseRequested`) فرصتك الأخيرة لحفظ مسودة أو تأكيد خروج: اعترضه، احفظ أو اسأل، ثم أغلق أو امنع. لكن الاعتراض الدائم الذي يمنع الإغلاق أبدًا سجن للمستخدم؛ امنع مرة لغرض واضح ثم اسمح. وبالمثل تذكّر حجم النافذة وموضعها بين التشغيلات (إضافة `window-state` الرسمية) لمسة احترافية يتوقعها مستخدمو سطح المكتب، مع احترام الشاشات المتعددة وتغيّرها.",
    ],
    explanationEn: [
      "A window in Tauri is a core object with a unique label: main by default, and each additional window with its label and role—settings, preview, help. Static windows are declared in tauri.conf.json and dynamic ones created with WebviewWindowBuilder from the core or from the UI via @tauri-apps/api/webviewWindow with a suitable permission. The label is not cosmetic: events, permissions, and the windows themselves are targeted by it, so name windows by role, not number.",
      "Native menus are built in the core and attached to the app or window, their events reaching the core with item IDs you translate into actions or UI events. On macOS the app menu in the system bar is a convention not to break; on Windows/Linux it usually sits inside the window. Accompanying accelerators must respect platform conventions (Cmd versus Ctrl) and not collide with system shortcuts; test them on every platform, not only yours.",
      "The tray icon requires the tray-icon feature on the tauri dependency, built with a menu and click events. The respectful pattern: a click shows or hides the window, a menu with explicit Show and Quit, and closing the window hides it only if that is declared behavior the user knows and can change in settings. An app vanishing without trace or clear way to quit is a hostile experience however good the intention; explicit quit must always stay within reach.",
      "The CloseRequested event is your last chance to save a draft or confirm exit: intercept it, save or ask, then close or prevent. But permanent interception that never allows closing is a user prison; prevent once for a clear purpose, then allow. Likewise remembering window size and position across runs (the official window-state plugin) is a professional touch desktop users expect, respecting multiple and changing displays.",
    ],
    sections: [
      {
        title: {
          ar: "نافذة إعدادات برمجية بمعرّف ودور",
          en: "A programmatic settings window with label and role",
        },
        paragraphs: {
          ar: [
            "إنشاء النافذة من النواة يبقي قرار النوافذ بيد الحارس، وفحص وجودها قبل الإنشاء يمنع نوافذ مكررة عند كل نقرة. النمط: إن وُجدت ركّزها، وإن لم توجد أنشئها. طبّقه على كل نافذة ذات دور واحد في تطبيقك.",
            "حجم وموضع وعنوان معلنة صراحة، ومسار واجهة محدد (`/settings`) يفتح على الشاشة المقصودة لا على الرئيسية ثم يتنقل.",
          ],
          en: [
            "Creating the window from the core keeps window decisions with the guard, and checking existence before creation prevents duplicate windows per click. The pattern: if it exists focus it, if not create it. Apply it to every single-role window in your app.",
            "Size, position, and title declared explicitly, and a specific UI route (/settings) opening on the intended screen, not home then navigating.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'use tauri::{AppHandle, Manager, WebviewUrl, WebviewWindowBuilder};\n\n#[tauri::command]\nasync fn open_settings(app: AppHandle) -> Result<(), String> {\n    if let Some(window) = app.get_webview_window("settings") {\n        window.set_focus().map_err(|e| e.to_string())?;\n        return Ok(());\n    }\n    WebviewWindowBuilder::new(&app, "settings", WebviewUrl::App("/settings".into()))\n        .title("Settings")\n        .inner_size(640.0, 520.0)\n        .build()\n        .map_err(|e| e.to_string())?;\n    Ok(())\n}',
          explanation: {
            ar: "معرّف دوري وفحص وجود وتركيز بدل تكرار؛ نمط النافذة الواحدة لكل دور.",
            en: "A role label, existence check, and focus instead of duplication; the one-window-per-role pattern.",
          },
          expectedOutput: "settings window focused",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: معرّفات النوافذ عقد صلاحيات",
            en: "Note: window labels are a permission contract",
          },
          body: {
            ar: "ملفات `capabilities` تستهدف النوافذ بمعرّفاتها؛ إعادة تسمية نافذة دون تحديث صلاحياتها قد تمنحها صلاحيات غيرها أو تحرمها صلاحياتها. عامل المعرّف كاسم `API` عام.",
            en: "Capability files target windows by label; renaming a window without updating its permissions may grant it another's or strip its own. Treat the label like a public API name.",
          },
        },
      },
      {
        title: {
          ar: "قوائم أصلية وأحداثها",
          en: "Native menus and their events",
        },
        paragraphs: {
          ar: [
            "القائمة تُبنى بعناصر ذات معرّفات، وحدثها يصل النواة فتترجمه فعلًا أو حدثًا للواجهة. ابقِ منطق الفعل في مكان واحد: عنصر قائمة وزر واجهة واختصار لوحة مفاتيح يجب أن يستدعوا الدالة نفسها لا ثلاث نسخ تتباعد مع الزمن.",
            "عناصر قياسية جاهزة (`PredefinedMenuItem`) للإنهاء والنسخ واللصق والإخفاء تمنح سلوكًا أصليًا صحيحًا بلا جهد؛ لا تعيد اختراع ما يوفره النظام.",
          ],
          en: [
            "The menu is built with ID'd items, its event reaching the core to translate into an action or UI event. Keep action logic in one place: a menu item, a UI button, and a keyboard shortcut must call the same function, not three copies drifting over time.",
            "Ready predefined items (PredefinedMenuItem) for quit, copy, paste, and hide give correct native behavior for free; do not reinvent what the system provides.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'use tauri::menu::{Menu, MenuItem, PredefinedMenuItem};\n\nfn build_menu(app: &tauri::AppHandle) -> tauri::Result<Menu<tauri::Wry>> {\n    let new_note = MenuItem::with_id(app, "new-note", "New Note", true, Some("CmdOrCtrl+N"))?;\n    let quit = PredefinedMenuItem::quit(app, None)?;\n    Menu::with_items(app, &[&new_note, &quit])\n}\n\n// عالج أحداث مركزيًا:\n// app.on_menu_event(|app, event| match event.id().as_ref() {\n//     "new-note" => { /* same function the UI button calls */ }\n//     _ => {}\n// });',
          expectedOutput: "[تظهر] قائمة أصلية فيها New Note (CmdOrCtrl+N) وQuit\nاختيار New Note ← حدث قائمة بمعرّف new-note",
          explanation: {
            ar: "عناصر بمعرّفات واختصار يحترم المنصة (`CmdOrCtrl`) وعنصر إنهاء قياسي؛ حدث واحد مركزي.",
            en: "ID'd items, a platform-respecting accelerator (CmdOrCtrl), and a predefined quit; one central event handler.",
          },
        },
        table: {
          title: {
            ar: "أدوار النوافذ وصلاحياتها",
            en: "Window roles and their permissions",
          },
          headers: {
            ar: ["النافذة", "المحتوى", "الصلاحيات", "المبرر"],
            en: ["Window", "Content", "Permissions", "Justification"],
          },
          rows: [
            {
              cellsAr: [
                "`main`",
                "واجهة تطبيقك الكاملة",
                "الأوامر والإضافات المعلنة",
                "محتوى موثوق من حزمتك",
              ],
              cellsEn: [
                "main",
                "Your full app UI",
                "Declared commands and plugins",
                "Trusted content from your bundle",
              ],
            },
            {
              cellsAr: [
                "`settings`",
                "إعدادات فقط",
                "أوامر إعدادات ضيقة",
                "لا حاجة لملفات أو شبكة واسعة",
              ],
              cellsEn: [
                "settings",
                "Settings only",
                "Narrow settings commands",
                "No need for broad files or network",
              ],
            },
            {
              cellsAr: [
                "`preview`",
                "محتوى مستخدم أو بعيد",
                "الأقل: عرض فقط",
                "أقل محتوى ثقة يأخذ أقل امتياز",
              ],
              cellsEn: [
                "preview",
                "User or remote content",
                "Least: display only",
                "Least-trusted content gets least privilege",
              ],
            },
            {
              cellsAr: [
                "`about`",
                "معلومات ثابتة",
                "لا صلاحيات نظام",
                "صفحة عرض خالصة",
              ],
              cellsEn: [
                "about",
                "Static information",
                "No system permissions",
                "A pure display page",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: `CmdOrCtrl` بدل تخمين المنصة",
            en: "Tip: CmdOrCtrl instead of guessing the platform",
          },
          body: {
            ar: "صيغة الاختصار `CmdOrCtrl+N` تترجم نفسها لكل منصة؛ لا تبنِ اختصارات بشرط منصات يدوي يتقادم وينكسر.",
            en: "The CmdOrCtrl+N accelerator form translates itself per platform; do not build shortcuts with manual platform conditionals that age and break.",
          },
        },
      },
      {
        title: {
          ar: "الصينية والإغلاق المحترم",
          en: "Tray and respectful closing",
        },
        paragraphs: {
          ar: [
            "تفعيل ميزة `tray-icon` ثم بناء الأيقونة بقائمة إظهار/إنهاء وحدث نقر يبدّل الظهور. واعتراض الإغلاق ليخفي بدل الإنهاء قرار منتج يُعلن للمستخدم ويُضبط من الإعدادات، لا مفاجأة. تذكّر فروق المنصات: صينية `Linux` تختلف باختلاف بيئة سطح المكتب، فلا تجعل ميزة حرجة تعتمد عليها وحدها.",
            "حفظ المسودة عند طلب الإغلاق نمط ذهبي: اعترض مرة، احفظ، ثم أغلق فعلًا. المستخدم الذي يفقد عمله عند إغلاق نافذة لن يثق بتطبيقك ثانية، والمستخدم المحبوس في تطبيق لا يُغلق لن يحبه أبدًا؛ التوازن هو الحرفة.",
          ],
          en: [
            "Enable the tray-icon feature, then build the icon with a Show/Quit menu and a click event toggling visibility. Intercepting close to hide instead of quit is a product decision declared to the user and configurable in settings, not a surprise. Remember platform differences: the Linux tray varies by desktop environment, so never make a critical feature depend on it alone.",
            "Saving a draft on close request is a golden pattern: intercept once, save, then truly close. A user losing work on window close will not trust your app again, and a user trapped in an app that will not close will never love it; balance is the craft.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'use tauri::tray::TrayIconBuilder;\nuse tauri::menu::{Menu, MenuItem};\n\n// Cargo.toml: tauri = { version = "2", features = ["tray-icon"] }\nfn build_tray(app: &tauri::AppHandle) -> tauri::Result<()> {\n    let show = MenuItem::with_id(app, "show", "Show", true, None::<&str>)?;\n    let quit = MenuItem::with_id(app, "quit", "Quit", true, None::<&str>)?;\n    let menu = Menu::with_items(app, &[&show, &quit])?;\n    TrayIconBuilder::new()\n        .menu(&menu)\n        .on_menu_event(|app, event| match event.id().as_ref() {\n            "show" => { /* show + focus main window */ }\n            "quit" => app.exit(0),\n            _ => {}\n        })\n        .build(app)?;\n    Ok(())\n}',
          expectedOutput: "[تظهر] أيقونة في صينية النظام بقائمة Show / Quit\nShow ← إظهار النافذة وتركيزها | Quit ← إنهاء التطبيق (exit 0)",
          explanation: {
            ar: "صينية بقائمة إظهار وإنهاء صريحين؛ لا اختفاء بلا مخرج أبدًا.",
            en: "A tray with explicit Show and Quit; never a disappearance without an exit.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إخفاء عند الإغلاق بلا إعلان عدائية",
            en: "Warning: hide-on-close without declaration is hostile",
          },
          body: {
            ar: "إن أخفيت بدل الإنهاء فأعلن ذلك أول مرة ووفّر إعدادًا لإيقافه وإنهاءً صريحًا في الصينية والقائمة. ثقة المستخدم أغلى من بقاء عمليتك حية.",
            en: "If you hide instead of quit, declare it the first time, provide a setting to disable it, and explicit quit in tray and menu. User trust is worth more than your process staying alive.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: نوافذ مكررة عند كل نقرة",
          en: "Trap: duplicate windows on every click",
        },
        body: {
          ar: "إنشاء بلا فحص وجود يكدّس نوافذ إعدادات متطابقة. افحص بالمعرّف وركّز الموجود قبل إنشاء جديد.",
          en: "Creating without an existence check stacks identical settings windows. Check by label and focus the existing before creating anew.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: كل النوافذ بصلاحيات النافذة الرئيسية",
          en: "Security trap: every window with main-window permissions",
        },
        body: {
          ar: "نافذة معاينة محتوى مستخدم بصلاحيات كاملة باب اختراق. صلاحيات لكل نافذة بدورها، والأقل ثقة بالأقل امتيازًا دائمًا.",
          en: "A user-content preview window with full permissions is a compromise door. Per-window permissions by role, least trusted with least privilege always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: اختصارات تصطدم بالنظام أو المنصة الأخرى",
          en: "Trap: shortcuts colliding with the system or other platform",
        },
        body: {
          ar: "اختصار يعمل على `Windows` قد يكون محجوزًا على `macOS`. استخدم `CmdOrCtrl` واختبر على المنصات كلها.",
          en: "A shortcut working on Windows may be reserved on macOS. Use CmdOrCtrl and test on all platforms.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: نافذة «حول» بلا صلاحيات نظام",
          en: "Exercise 1: an About window with no system permissions",
        },
        prompt: {
          ar: "أنشئ نافذة `about` برمجيًا تعرض اسم التطبيق وإصداره، بفحص وجود وتركيز، وملف صلاحيات لا يمنحها أي قدرة نظام.",
          en: "Create an about window programmatically showing app name and version, with existence check and focus, and a capability file granting it no system capability.",
        },
        requirements: {
          ar: [
            "معرّف دوري وفحص وجود قبل الإنشاء.",
            "صلاحيات النافذة صفرية النظام موثقة في ملفها.",
            "إغلاقها لا يؤثر في النافذة الرئيسية أو حالة التطبيق.",
          ],
          en: [
            "A role label and existence check before creation.",
            "The window's zero system permissions documented in its file.",
            "Closing it does not affect the main window or app state.",
          ],
        },
        hint: {
          ar: "انسخ نمط نافذة الإعدادات من الدرس وغيّر الدور والمسار والصلاحيات.",
          en: "Copy the settings-window pattern from the lesson and change role, route, and permissions.",
        },
        solution: {
          language: "rust",
          code: '#[tauri::command]\nasync fn open_about(app: AppHandle) -> Result<(), String> {\n    if let Some(w) = app.get_webview_window("about") {\n        return w.set_focus().map_err(|e| e.to_string());\n    }\n    WebviewWindowBuilder::new(&app, "about", WebviewUrl::App("/about".into()))\n        .title("About Sanad Notes")\n        .inner_size(420.0, 320.0)\n        .resizable(false)\n        .build()\n        .map_err(|e| e.to_string())?;\n    Ok(())\n}',
          explanation: {
            ar: "نافذة عرض خالصة بلا صلاحيات: أقل امتياز لأقل حاجة، كما يجب.",
            en: "A pure display window with no permissions: least privilege for least need, as it should be.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: إغلاق يحفظ المسودة ثم يغلق فعلًا",
          en: "Exercise 2: close that saves the draft, then truly closes",
        },
        prompt: {
          ar: "اعترض طلب إغلاق النافذة الرئيسية، احفظ مسودة في الحالة/القرص، ثم أغلق. واشرح كيف تمنع الاعتراض من حبس المستخدم إن فشل الحفظ.",
          en: "Intercept the main window's close request, save a draft to state/disk, then close. Explain how you prevent the interception trapping the user if saving fails.",
        },
        requirements: {
          ar: [
            "اعتراض مرة واحدة لغرض الحفظ لا منع دائم.",
            "فشل الحفظ يعرض خيارًا للمستخدم لا حبسًا صامتًا.",
            "إنهاء صريح متاح دائمًا من القائمة أو الصينية.",
          ],
          en: [
            "Intercept once for saving, not permanent prevention.",
            "Save failure offers the user a choice, not silent trapping.",
            "Explicit quit always available from menu or tray.",
          ],
        },
        hint: {
          ar: "حدث `CloseRequested` مع `api.prevent_close()` ثم إغلاق برمجي بعد الحفظ.",
          en: "The CloseRequested event with api.prevent_close(), then programmatic close after saving.",
        },
        solution: {
          language: "rust",
          code: "// في setup(): اعترض إغلاق مرة لحفظ، ثم أغلق حقًا.\nfn guard_close(window: &tauri::WebviewWindow) {\n    let win = window.clone();\n    window.on_window_event(move |event| {\n        if let tauri::WindowEvent::CloseRequested { api, .. } = event {\n            api.prevent_close();\n            // احفظ مسودة تزامنيًا (صغيرة) أو ولّد + ثم أغلق؛\n            // عند فشل، اسأل مستخدمًا بدل حبسه.\n            let _ = win.close(); // بعد حفظ ناجح\n        }\n    });\n}",
          explanation: {
            ar: "اعتراض لغرض واضح ومرة واحدة؛ الحفظ يخدم المستخدم لا يحبسه.",
            en: "Interception for a clear purpose, once; saving serves the user, never traps them.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النافذة كائن نواة بمعرّف دوري؛ الثابتة في الإعداد والديناميكية بـ`WebviewWindowBuilder` مع فحص وجود وتركيز.",
      "القوائم الأصلية بعناصر معرّفة واختصارات `CmdOrCtrl`، ومنطق فعل واحد لكل طرق الاستدعاء.",
      "الصينية بميزة `tray-icon` وقائمة إظهار/إنهاء صريحين؛ لا اختفاء بلا مخرج.",
      "اعتراض الإغلاق لحفظ أو تأكيد مرة واحدة، لا حبس دائم للمستخدم.",
      "صلاحيات لكل نافذة بدورها؛ أقل محتوى ثقة يأخذ أقل امتياز دائمًا.",
    ],
    takeawaysEn: [
      "A window is a core object with a role label; static ones in config, dynamic via WebviewWindowBuilder with existence check and focus.",
      "Native menus with ID'd items and CmdOrCtrl accelerators, one action logic for every invocation path.",
      "Tray via the tray-icon feature with explicit Show/Quit; never disappearance without an exit.",
      "Close interception to save or confirm once, never permanent user trapping.",
      "Per-window permissions by role; least-trusted content always gets least privilege.",
    ],
    glossary: [
      {
        term: "Window label",
        definition: {
          ar: "معرّف النافذة الفريد الذي تستهدفه الأحداث والصلاحيات؛ يُسمى بالدور لا بالرقم.",
          en: "The window's unique identifier targeted by events and permissions; named by role, not number.",
        },
      },
      {
        term: "Tray icon",
        definition: {
          ar: "أيقونة منطقة إشعارات النظام بقائمة أفعال؛ تتطلب ميزة `tray-icon` في `Tauri`.",
          en: "The system notification-area icon with an action menu; requires Tauri's tray-icon feature.",
        },
      },
      {
        term: "Accelerator",
        definition: {
          ar: "اختصار لوحة مفاتيح لعنصر قائمة، بصيغة تحترم المنصة مثل `CmdOrCtrl+N`.",
          en: "A keyboard shortcut for a menu item, in platform-respecting form like CmdOrCtrl+N.",
        },
      },
      {
        term: "CloseRequested",
        definition: {
          ar: "حدث طلب إغلاق النافذة الذي يمكن اعتراضه لحفظ أو تأكيد قبل الإغلاق الفعلي.",
          en: "The window close-request event that can be intercepted to save or confirm before actual closing.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// tauri-windows-menus-tray-demo.rs — منطق إدارة النوافذ بالتسميات
// التشغيل: rustc demo.rs -o demo && ./demo
use std::collections::HashMap;

fn open_window(windows: &mut HashMap<String, String>, label: &str, route: &str) {
    if windows.contains_key(label) {
        println!("focus existing '{label}'");  // لا نافذة مكررة للدور نفسه
        return;
    }
    windows.insert(label.to_string(), route.to_string());
    println!("created '{label}' -> {route}");
}

fn main() {
    let mut windows = HashMap::new();
    open_window(&mut windows, "main", "/");
    open_window(&mut windows, "settings", "/settings");
    open_window(&mut windows, "settings", "/settings");
    println!("tray menu: [Show] [Quit] — quit always reachable");
}
// المخرج المتوقع:
// created 'main' -> /
// created 'settings' -> /settings
// focus existing 'settings'
// tray menu: [Show] [Quit] — quit always reachable`,
    quiz: [
      {
        questionAr:
          "نقرة «الإعدادات» تنشئ نافذة جديدة كل مرة حتى امتلأت الشاشة. ما الإصلاح؟",
        questionEn:
          "Clicking Settings creates a new window every time until the screen fills. What is the fix?",
        optionsAr: [
          "تعطيل زر الإعدادات بعد أول نقرة",
          "فحص وجود نافذة بمعرّف `settings` وتركيزها إن وُجدت قبل إنشاء جديد",
          "إغلاق كل النوافذ عند فتح الإعدادات",
          "تسمية كل نافذة برقم متزايد",
        ],
        optionsEn: [
          "Disable the Settings button after the first click",
          "Check for a window labeled settings and focus it if it exists before creating anew",
          "Close all windows when opening Settings",
          "Name each window with an increasing number",
        ],
        answer: 1,
        explanationAr:
          "نمط النافذة الواحدة لكل دور: فحص بالمعرّف ثم تركيز أو إنشاء.",
        explanationEn:
          "The one-window-per-role pattern: check by label, then focus or create.",
      },
      {
        questionAr:
          "نافذة معاينة تعرض محتوى رفعه المستخدمون. ما صلاحياتها الصحيحة؟",
        questionEn:
          "A preview window displays user-uploaded content. What are its correct permissions?",
        optionsAr: [
          "نفس صلاحيات النافذة الرئيسية للاتساق",
          "صلاحيات ملفات كاملة لعرض المرفقات",
          "الأقل ممكنًا: عرض فقط بلا أوامر نظام ولا ملفات، لأنها أقل محتوى ثقة",
          "لا تحتاج ملف صلاحيات أصلًا",
        ],
        optionsEn: [
          "The same as the main window, for consistency",
          "Full file permissions to display attachments",
          "The least possible: display only, no system commands or files, because it is the least-trusted content",
          "It needs no capability file at all",
        ],
        answer: 2,
        explanationAr:
          "الامتياز يتبع الثقة؛ محتوى المستخدم في نافذة معزولة بأقل صلاحية.",
        explanationEn:
          "Privilege follows trust; user content sits in an isolated window with least permission.",
      },
      {
        questionAr:
          "تطبيق يختفي عند إغلاق نافذته ولا يعرف المستخدم كيف ينهيه. ما الحكم المهني؟",
        questionEn:
          "An app vanishes when its window closes and the user cannot tell how to quit it. What is the professional verdict?",
        optionsAr: [
          "سلوك ذكي يوفر الذاكرة",
          "مطلوب في كل تطبيقات الصينية",
          "مشكلة نظام تشغيل لا التطبيق",
          "سلوك عدائي: الإخفاء يجب أن يُعلن ويُضبط، والإنهاء الصريح متاح دائمًا",
        ],
        optionsEn: [
          "Clever behavior saving memory",
          "Required in all tray apps",
          "An OS problem, not the app's",
          "Hostile behavior: hiding must be declared and configurable, with explicit quit always available",
        ],
        answer: 3,
        explanationAr:
          "بقاء العملية حية لا يبرر حبس المستخدم؛ الإعلان والضبط والإنهاء الصريح شروط.",
        explanationEn:
          "Keeping the process alive never justifies trapping the user; declaration, configurability, and explicit quit are conditions.",
      },
      {
        questionAr:
          "اختصار قائمة يعمل على `Windows` ويصطدم بمحجوز على `macOS`. ما الحل الأصيل؟",
        questionEn:
          "A menu shortcut works on Windows and collides with a reserved one on macOS. What is the native solution?",
        optionsAr: [
          "صيغة `CmdOrCtrl` مع اختبار الاختصارات على كل منصة مستهدفة",
          "إلغاء الاختصارات نهائيًا",
          "شرط منصة يدوي في كل عنصر قائمة",
          "تجاهل `macOS` لأنه أقلية",
        ],
        optionsEn: [
          "The CmdOrCtrl form, with shortcuts tested on every target platform",
          "Cancel shortcuts entirely",
          "A manual platform conditional in every menu item",
          "Ignore macOS as a minority",
        ],
        answer: 0,
        explanationAr:
          "أعراف المنصات جزء من التجربة الأصيلة؛ الصيغة الجاهزة والاختبار يحلانها.",
        explanationEn:
          "Platform conventions are part of the native experience; the ready form plus testing solves it.",
      },
    ],
  },
  {
    slug: "tauri-unit-1-project",
    titleAr:
      "مشروع الوحدة الأولى: تطبيق ملاحظات محلي كامل بأوامر وحالة ونوافذ وصلاحيات ضيقة",
    titleEn:
      "Unit 1 project: a complete local notes app with commands, state, windows, and narrow permissions",
    summaryAr:
      "نجمع الوحدة في منتج واحد: تطبيق ملاحظات سطح مكتب بواجهة `React` ونواة `Rust`، أوامر إنشاء وقراءة وحذف مكتوبة الأنواع، حالة مدارة تحفظ الملاحظات في الذاكرة (القرص في الوحدة الثانية)، نافذة إعدادات منفصلة بصلاحيات ضيقة، وقائمة أصلية. المشروع بوابة الوحدة: اجتياز اختباراته بنسبة 60% على الأقل يفتح الوحدة الثانية، ومعايير القبول هنا هي ما ستراجَع به ذاتيًا بصدق قبل الانتقال.",
    summaryEn:
      "We assemble the unit into one product: a desktop notes app with a React UI and Rust core, typed create/read/delete commands, managed state holding notes in memory (disk comes in unit 2), a separate settings window with narrow permissions, and a native menu. The project is the unit gate: passing its quizzes at 60% or more opens unit 2, and the acceptance criteria here are what you honestly self-review against before moving on.",
    duration: "120 دقيقة",
    source: "https://v2.tauri.app/start/",
    prerequisitesAr: [
      "دروس الوحدة كلها: نموذج ذهني وإعداد وواجهة وأوامر وحالة ونوافذ؛ مشروع يعمل من تمريناتك.",
      "استعداد لمراجعة ذاتية صادقة بمعايير قبول مكتوبة لا بانطباع «يعمل عندي».",
      "فهم أن الحفظ على القرص والإضافات والصلاحيات العميقة في الوحدة الثانية؛ هنا الذاكرة مقصودة.",
    ],
    prerequisitesEn: [
      "All unit lessons: mental model, setup, UI, commands, state, and windows; a working project from your exercises.",
      "Readiness for honest self-review against written acceptance criteria, not a 'works for me' impression.",
      "Understanding that disk persistence, plugins, and deep permissions are unit 2; memory-only here is deliberate.",
    ],
    objectivesAr: [
      "بناء تطبيق ملاحظات كامل: إنشاء وقائمة وقراءة وحذف عبر أوامر مكتوبة.",
      "إدارة الملاحظات في حالة نواة آمنة خيوطيًا بأقفال قصيرة.",
      "نافذة إعدادات منفصلة بصلاحيات ضيقة وقائمة أصلية باختصار.",
      "معالجة أخطاء مكتوبة في الواجهة لكل عملية فاشلة.",
      "مراجعة المشروع بمعايير قبول مكتوبة وتوثيق حدوده بصدق.",
    ],
    objectivesEn: [
      "Build a complete notes app: create, list, read, and delete via typed commands.",
      "Manage notes in thread-safe core state with short locks.",
      "A separate settings window with narrow permissions and a native menu with a shortcut.",
      "Typed error handling in the UI for every failing operation.",
      "Review the project against written acceptance criteria and honestly document its limits.",
    ],
    explanationAr: [
      "التصميم قبل الكود: ثلاث أوامر ضيقة (`create_note` و`list_notes` و`delete_note`) وبنية `Note` واحدة تعبر الجسر، وحالة `NotesState` فيها `Mutex<Vec<Note>>` وعداد معرّفات ذري. الواجهة تعرض وتطلب، والنواة تملك البيانات والتحقق: عنوان غير فارغ، حد أقصى لطول النص، وحذف معرّف غير موجود خطأ مكتوب لا صمت. هذا التصميم الصغير يحمل كل دروس الوحدة في هيكل واحد قابل للمراجعة.",
      "الواجهة ثلاث شاشات بسيطة: قائمة ملاحظات، محرّر إنشاء، وعرض ملاحظة، كلها عبر غلاف `api.ts` مكتوب واحد. حالات الواجهة الصادقة إلزامية: تحميل، فارغ، خطأ برسالة من النواة. نافذة الإعدادات منفصلة بمعرّفها وصلاحياتها الضيقة، والقائمة الأصلية فيها «ملاحظة جديدة» باختصار `CmdOrCtrl+N` يستدعي منطق الإنشاء نفسه الذي يستدعيه زر الواجهة.",
      "معايير القبول مكتوبة قبل البناء وتُراجَع بعده: إنشاء ملاحظة تظهر فورًا، حذف يؤكد ويختفي، عنوان فارغ يُرفض برسالة، نافذة إعدادات لا تتكرر، اختصار القائمة يعمل، وإعادة تشغيل التطبيق تفقد الملاحظات (حدّ موثّق مقصود حتى درس التخزين). من يراجع بمعايير مكتوبة يكتشف الفجوات؛ من يراجع بانطباع يمرّرها إلى الإنتاج.",
      "هذا المشروع بوابة وحدة بمعنى حقيقي: مهاراته — أوامر ضيقة وحالة آمنة ونوافذ بصلاحيات — هي أساس كل ما في الوحدة الثانية من أحداث وإضافات وصلاحيات عميقة وتخزين. إن تعثرت في معيار قبول، عُد إلى درسه وأصلح قبل التقدم؛ البناء على أساس مهتز في تطبيقات سطح المكتب يظهر لاحقًا أعطالًا متقطعة يصعب تتبعها.",
    ],
    explanationEn: [
      "Design before code: three narrow commands (create_note, list_notes, delete_note), one Note struct crossing the bridge, and NotesState holding Mutex<Vec<Note>> plus an atomic ID counter. The UI displays and requests; the core owns data and validation: non-empty title, a maximum text length, and deleting a missing ID is a typed error, not silence. This small design carries every unit lesson in one reviewable structure.",
      "The UI is three simple screens: notes list, creation editor, and note view, all through one typed api.ts wrapper. Honest UI states are mandatory: loading, empty, and error with the core's message. The settings window is separate with its label and narrow permissions, and the native menu has New Note with CmdOrCtrl+N calling the same creation logic as the UI button.",
      "Acceptance criteria are written before building and reviewed after: a created note appears immediately, delete confirms and disappears, an empty title is rejected with a message, the settings window does not duplicate, the menu shortcut works, and restarting the app loses notes (a documented deliberate limit until the storage lesson). Reviewing against written criteria discovers gaps; reviewing by impression passes them to production.",
      "This project is a unit gate in a real sense: its skills—narrow commands, safe state, permissioned windows—are the foundation for everything in unit 2: events, plugins, deep permissions, and storage. If an acceptance criterion stumbles, return to its lesson and fix before advancing; building on a shaky foundation in desktop apps surfaces later as intermittent, hard-to-trace faults.",
    ],
    sections: [
      {
        title: {
          ar: "نواة الملاحظات: حالة وأوامر ضيقة",
          en: "The notes core: state and narrow commands",
        },
        paragraphs: {
          ar: [
            "لاحظ اكتمال النمط في مثال واحد: حالة مسجلة، أوامر محقونة بالحالة، تحقق في النواة، أخطاء مكتوبة، ومعرّفات من عداد ذري لا من الواجهة. كل سطر هنا درس سابق يعمل؛ إن فهمت هذا الملف فهمت الوحدة.",
            "حدّ طول النص والعنوان الفارغ تحقق نواة لا واجهة؛ واجهة مخترقة أو معطوبة لا تستطيع إغراق الحالة ببيانات عملاقة.",
          ],
          en: [
            "Notice the pattern complete in one example: registered state, state-injected commands, core validation, typed errors, and IDs from an atomic counter, not the UI. Every line here is a previous lesson at work; understand this file and you understand the unit.",
            "Text-length limits and empty-title checks are core validation, not UI; a compromised or buggy UI cannot flood state with giant data.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'use std::sync::{atomic::{AtomicU64, Ordering}, Mutex};\nuse tauri::State;\n\n#[derive(Clone, serde::Serialize)]\nstruct Note { id: u64, title: String, body: String }\n\nstruct NotesState {\n    notes: Mutex<Vec<Note>>,\n    next_id: AtomicU64,\n}\n\n#[tauri::command]\nfn create_note(state: State<\'_, NotesState>, title: String, body: String)\n    -> Result<Note, String> {\n    if title.trim().is_empty() { return Err("title is required".into()); }\n    if body.len() > 100_000 { return Err("note is too large".into()); }\n    let note = Note {\n        id: state.next_id.fetch_add(1, Ordering::SeqCst),\n        title, body,\n    };\n    state.notes.lock().unwrap().push(note.clone());\n    Ok(note)\n}\n\n#[tauri::command]\nfn list_notes(state: State<\'_, NotesState>) -> Vec<Note> {\n    state.notes.lock().unwrap().clone()\n}\n\n#[tauri::command]\nfn delete_note(state: State<\'_, NotesState>, id: u64) -> Result<(), String> {\n    let mut notes = state.notes.lock().unwrap();\n    let before = notes.len();\n    notes.retain(|n| n.id != id);\n    if notes.len() == before { return Err("note not found".into()); }\n    Ok(())\n}',
          explanation: {
            ar: "حالة وأوامر وتحقق وأخطاء في هيكل واحد؛ قلب مشروع الوحدة كاملًا.",
            en: "State, commands, validation, and errors in one structure; the unit project's whole heart.",
          },
          expectedOutput: "{ id: 1, title: 'Ideas', body: '...' }",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الذاكرة حدّ مقصود موثّق",
            en: "Note: memory-only is a deliberate documented limit",
          },
          body: {
            ar: "فقدان الملاحظات عند الإغلاق هنا قرار مرحلي معلن حتى درس التخزين في الوحدة الثانية، لا عطل خفي. وثّق حدود مشروعك دائمًا بهذا الوضوح.",
            en: "Losing notes on close here is a declared staged decision until the storage lesson in unit 2, not a hidden bug. Always document your project's limits this clearly.",
          },
        },
      },
      {
        title: {
          ar: "واجهة صادقة الحالات عبر غلاف واحد",
          en: "An honest-state UI through one wrapper",
        },
        paragraphs: {
          ar: [
            "الواجهة لا تعرف أسماء أوامر نصية إلا في `api.ts`، وتعرض ثلاث حالات بصدق: تحميل أثناء الطلب، فارغ عند غياب ملاحظات، وخطأ برسالة النواة عند الفشل. واجهة تخفي الأخطاء أو تعرض قائمة فارغة عند فشل الجلب تكذب على المستخدم وتخفي أعطالًا حقيقية.",
            "بعد كل عملية ناجحة حدّث القائمة من رد النواة أو أعد جلبها؛ لا تخمّن حالة النواة في الواجهة فتتباعد الحقيقتان بصمت.",
          ],
          en: [
            "The UI knows string command names only in api.ts, and shows three states honestly: loading during requests, empty when no notes exist, and error with the core's message on failure. A UI hiding errors or showing an empty list on fetch failure lies to the user and conceals real faults.",
            "After each successful operation update the list from the core's reply or refetch it; never guess core state in the UI or the two truths silently diverge.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            '// src/api.ts\nimport { invoke } from "@tauri-apps/api/core";\n\nexport interface Note { id: number; title: string; body: string }\n\nexport const api = {\n  listNotes: () => invoke<Note[]>("list_notes"),\n  createNote: (title: string, body: string) =>\n    invoke<Note>("create_note", { title, body }),\n  deleteNote: (id: number) => invoke<void>("delete_note", { id }),\n};\n\n// في مكوّن: حالات تحميل / فارغ / خطأ صريحة,\n// and every failure shows the core\'s typed message to the user.',
          explanation: {
            ar: "غلاف واحد مكتوب يخفي الجسر، وحالات واجهة صادقة تعرض الحقيقة دائمًا.",
            en: "One typed wrapper hides the bridge, and honest UI states always show the truth.",
          },
          expectedOutput: "[{ id: 1, title: 'Ideas', body: '...' }]",
        },
        table: {
          title: {
            ar: "معايير قبول المشروع وبوابة الوحدة",
            en: "Project acceptance criteria and the unit gate",
          },
          headers: {
            ar: ["المعيار", "كيف تتحقق", "الدرس المرجعي", "إن فشل"],
            en: [
              "Criterion",
              "How to verify",
              "Reference lesson",
              "If it fails",
            ],
          },
          rows: [
            {
              cellsAr: [
                "إنشاء وحذف وقائمة تعمل",
                "تجربة يدوية كاملة في النافذة",
                "الأوامر والحالة",
                "راجع التسجيل والحقن",
              ],
              cellsEn: [
                "Create, delete, list work",
                "Full manual run in the window",
                "Commands and state",
                "Check registration and injection",
              ],
            },
            {
              cellsAr: [
                "عنوان فارغ يُرفض برسالة",
                "محاولة إنشاء فارغ",
                "الأوامر: أخطاء مكتوبة",
                "تحقق النواة غائب أو صامت",
              ],
              cellsEn: [
                "Empty title rejected with a message",
                "Attempt an empty create",
                "Commands: typed errors",
                "Core validation missing or silent",
              ],
            },
            {
              cellsAr: [
                "نافذة إعدادات لا تتكرر",
                "نقرتان متتاليتان",
                "النوافذ والقوائم",
                "فحص الوجود بالمعرّف غائب",
              ],
              cellsEn: [
                "Settings window does not duplicate",
                "Two consecutive clicks",
                "Windows and menus",
                "Existence check by label missing",
              ],
            },
            {
              cellsAr: [
                "اختصار القائمة يعمل",
                "`CmdOrCtrl+N` من لوحة المفاتيح",
                "القوائم والأحداث",
                "معرّف عنصر أو حدث غير مربوط",
              ],
              cellsEn: [
                "Menu shortcut works",
                "CmdOrCtrl+N from the keyboard",
                "Menus and events",
                "Item ID or event unwired",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: حدّث من رد النواة لا من التخمين",
            en: "Tip: update from the core's reply, not from guessing",
          },
          body: {
            ar: "رد `create_note` هو الملاحظة كما حفظتها النواة بمعرّفها؛ اعرضه كما هو بدل بناء نسخة واجهة قد تختلف عن الحقيقة.",
            en: "The create_note reply is the note as the core stored it with its ID; display it as-is instead of building a UI copy that may differ from truth.",
          },
        },
      },
      {
        title: {
          ar: "مراجعة ذاتية وتوثيق الحدود",
          en: "Self-review and documenting limits",
        },
        paragraphs: {
          ar: [
            "راجع مشروعك كما يراجع غريب كودك: اقرأ قائمة الأوامر المسجلة واسأل عن كل أمر هل هو ضيّق ومُتحقق منه؟ اقرأ ملفات الصلاحيات واسأل هل كل نافذة بأقل امتياز؟ جرّب المدخلات العدائية: عنوان فارغ، نص عملاق، حذف معرّف وهمي. ثم وثّق في `README` المشروع ما يعمل وما لا يعمل بعد ولماذا؛ هذه الوثيقة هي ما ستبني عليه الوحدة الثانية.",
            "اجتياز بوابة الوحدة يعني اختبارات دروسها بنسبة 60% فأكثر ومعايير قبول المشروع محققة فعلًا؛ إن نقص أحدهما فالعودة لدرس محدد أرخص من التقدم المهتز.",
          ],
          en: [
            "Review your project as a stranger would: read the registered command list and ask of each—is it narrow and validated? Read capability files and ask—is every window least-privilege? Try adversarial inputs: empty title, giant text, deleting a fake ID. Then document in the project README what works, what does not yet, and why; that document is what unit 2 builds on.",
            "Passing the unit gate means its lesson quizzes at 60% or more and the project acceptance criteria actually met; if either is short, returning to a specific lesson is cheaper than shaky progress.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# قائمة مراجعة ذاتية قبل وحدة 2\npnpm tauri dev        # تشغيل يدوي كامل: إنشاء/قائمة/حذف/إعدادات/قائمة\n# مداخل عدائية: عنوان فارغ، جسم 200KB، حذف معرّف 9999\n# اقرأ: قائمة generate_handler! + capabilities/*.json (أقل امتياز؟)\n# Document in README: works / not yet (disk persistence) / why",
          expectedOutput: "$ pnpm tauri dev\nالتطبيق يعمل: إنشاء/قائمة/حذف/إعدادات/قائمة\nعنوان فارغ أو جسم 200KB أو حذف id=9999 ← رفض آمن بلا انهيار",
          explanation: {
            ar: "مراجعة بمدخلات عدائية وقراءة عقد الأوامر والصلاحيات وتوثيق حدود؛ بوابة حقيقية لا شكلية.",
            en: "Review with adversarial inputs, read the command and permission contract, document limits; a real gate, not a formality.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: «يعمل عندي» ليست مراجعة",
            en: "Warning: 'works on my machine' is not a review",
          },
          body: {
            ar: "المعايير المكتوبة والمدخلات العدائية وقراءة الصلاحيات هي المراجعة؛ الانطباع يمرّر الفجوات إلى مستخدمين حقيقيين.",
            en: "Written criteria, adversarial inputs, and reading permissions are the review; impression passes gaps to real users.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: بناء واجهة جميلة فوق أوامر واسعة",
          en: "Trap: a beautiful UI over broad commands",
        },
        body: {
          ar: "مشروع وحدة ناجح شكليًا بأمر `save_anything` فاشل معماريًا. ضيق الأوامر والتحقق جزء من معايير القبول لا تحسين لاحق.",
          en: "A unit project succeeding visually with a save_anything command fails architecturally. Narrow commands and validation are acceptance criteria, not later polish.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: حالة واجهة تخمّن حقيقة النواة",
          en: "Trap: UI state guessing core truth",
        },
        body: {
          ar: "قائمة واجهة تُحدَّث بالتخمين تتباعد عن النواة عند أول فشل. حدّث من الردود أو أعد الجلب دائمًا.",
          en: "A UI list updated by guessing diverges from the core at the first failure. Update from replies or refetch, always.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: نافذة إعدادات بصلاحيات رئيسية",
          en: "Security trap: settings window with main permissions",
        },
        body: {
          ar: "نسخ ملف صلاحيات النافذة الرئيسية للإعدادات كسلًا يمنحها ما لا تحتاج. كل نافذة بملفها الضيّق من أول مشروع.",
          en: "Lazily copying the main window's capability file to settings grants what it does not need. Every window gets its narrow file from the first project.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: أكمل المشروع بمعايير القبول الأربعة",
          en: "Exercise 1: complete the project to the four acceptance criteria",
        },
        prompt: {
          ar: "ابنِ تطبيق الملاحظات كاملًا كما في الدرس وحقّق معايير القبول الأربعة في الجدول، موثّقًا نتيجة كل معيار في `README` المشروع.",
          en: "Build the complete notes app as in the lesson and meet the four acceptance criteria in the table, documenting each criterion's result in the project README.",
        },
        requirements: {
          ar: [
            "أوامر ثلاثة ضيقة مسجلة وحالة مدارة آمنة.",
            "حالات واجهة صادقة: تحميل وفارغ وخطأ برسالة نواة.",
            "نافذة إعدادات وقائمة باختصار يعملان فعليًا.",
          ],
          en: [
            "Three narrow registered commands and safe managed state.",
            "Honest UI states: loading, empty, and error with the core's message.",
            "Settings window and menu shortcut actually working.",
          ],
        },
        hint: {
          ar: "ابدأ بنواة الدرس كما هي ثم أضف الواجهة؛ لا توسّع النطاق قبل اكتمال المعايير.",
          en: "Start with the lesson's core as-is, then add the UI; do not widen scope before criteria complete.",
        },
        solution: {
          language: "bash",
          code: "pnpm tauri dev\n# تحقق: إنشاء يظهر / حذف يؤكد / عنوان فارغ مرفوض\n#         نافذة إعدادات وحيدة / CmdOrCtrl+N ينشئ\n# Document each result + known limit (memory-only) in README",
          explanation: {
            ar: "معايير محققة وموثقة وحدّ معلن؛ مشروع وحدة يصلح أساسًا للوحدة الثانية.",
            en: "Criteria met and documented with a declared limit; a unit project fit as unit 2's foundation.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: راجع مشروعك كمهاجم وكمستخدم",
          en: "Exercise 2: review your project as attacker and as user",
        },
        prompt: {
          ar: "بقائمة مراجعة مكتوبة: جرّب مدخلات عدائية، اقرأ عقد الأوامر والصلاحيات، واختبر تجربة مستخدم جديد من أول تشغيل. وثّق ثلاث ملاحظات وإصلاحاتها.",
          en: "With a written checklist: try adversarial inputs, read the command and permission contract, and test a new user's experience from first run. Document three findings and their fixes.",
        },
        requirements: {
          ar: [
            "ثلاث مدخلات عدائية على الأقل بنتائج موثقة.",
            "قراءة فعلية لقائمة الأوامر وملفات الصلاحيات مع حكم مكتوب.",
            "ثلاث ملاحظات مُصلحة أو مجدولة بسبب واضح.",
          ],
          en: [
            "At least three adversarial inputs with documented results.",
            "An actual reading of the command list and capability files with a written verdict.",
            "Three findings fixed or scheduled with a clear reason.",
          ],
        },
        hint: {
          ar: "فكّر بأسئلة المهاجم: ماذا لو أرسلت نصًا عملاقًا أو معرّفًا وهميًا أو فتحت نافذة إعدادات مئة مرة؟",
          en: "Think in attacker questions: what if I send giant text, a fake ID, or open settings a hundred times?",
        },
        solution: {
          language: "text",
          code: "Attacker: empty title -> typed error OK; 200KB body -> rejected OK;\n          delete 9999 -> 'not found' OK; settings x100 -> one window OK.\nContract: 3 narrow commands; settings capability least-privilege OK.\nUser: first run empty state clear; error messages understandable.\nFixes: add delete confirmation; show note count; document memory limit.",
          explanation: {
            ar: "مراجعة مزدوجة العينين تكشف ما لا يكشفه التشغيل السعيد وحده.",
            en: "A two-eyed review reveals what happy-path running alone never does.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع الوحدة يجمع الأوامر الضيقة والحالة الآمنة والنوافذ بصلاحيات في منتج واحد قابل للمراجعة.",
      "معايير قبول مكتوبة قبل البناء وتُراجَع بعده بمدخلات عدائية لا بانطباع.",
      "حدّ الذاكرة مقصود وموثّق حتى درس التخزين في الوحدة الثانية.",
      "بوابة الوحدة: اختبارات 60% فأكثر ومعايير مشروع محققة قبل التقدم.",
      "أساس الوحدة الأولى هو ما تبني عليه أحداث الوحدة الثانية وإضافاتها وصلاحياتها وتخزينها.",
    ],
    takeawaysEn: [
      "The unit project assembles narrow commands, safe state, and permissioned windows into one reviewable product.",
      "Acceptance criteria written before building and reviewed after with adversarial inputs, not impression.",
      "The memory-only limit is deliberate and documented until unit 2's storage lesson.",
      "Unit gate: quizzes at 60% or more and project criteria met before advancing.",
      "Unit 1's foundation is what unit 2's events, plugins, permissions, and storage build on.",
    ],
    glossary: [
      {
        term: "Acceptance criteria",
        definition: {
          ar: "معايير قبول مكتوبة قابلة للتحقق تحدد اكتمال العمل قبل بنائه وتراجعه بعده.",
          en: "Written verifiable criteria defining completion before building and reviewing it after.",
        },
      },
      {
        term: "Unit gate",
        definition: {
          ar: "بوابة وحدة: حد اجتياز 60% في اختبارات الوحدة يفتح الوحدة التالية في المنصة.",
          en: "A unit gate: a 60% pass threshold in unit quizzes opening the next unit on the platform.",
        },
      },
      {
        term: "Adversarial input",
        definition: {
          ar: "مدخل عدائي مصمم لكسر افتراضاتك: فارغ أو عملاق أو وهمي، لاختبار التحقق والحدود.",
          en: "Input designed to break your assumptions—empty, giant, or fake—to test validation and limits.",
        },
      },
      {
        term: "Least privilege",
        definition: {
          ar: "أقل امتياز: منح كل نافذة وأمر الحد الأدنى من الصلاحية اللازمة لعمله فقط.",
          en: "Granting every window and command only the minimum permission its work requires.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// tauri-unit-1-project-demo.rs — نواة تطبيق الملاحظات
// التشغيل: rustc demo.rs -o demo && ./demo
struct Note { id: u32, title: String }

struct Notes {
    items: Vec<Note>,
    next_id: u32,
}
impl Notes {
    fn create(&mut self, title: &str) -> Result<u32, String> {
        if title.trim().is_empty() {
            return Err("title is required".to_string());
        }
        let id = self.next_id;
        self.next_id += 1;
        self.items.push(Note { id, title: title.to_string() });
        Ok(id)
    }
    fn delete(&mut self, id: u32) -> Result<(), String> {
        let before = self.items.len();
        self.items.retain(|note| note.id != id);
        if self.items.len() == before { Err("note not found".into()) } else { Ok(()) }
    }
}

fn main() {
    let mut notes = Notes { items: vec![], next_id: 1 };
    println!("created id: {:?}", notes.create("Ideas"));
    for note in &notes.items {
        println!("note {}: {}", note.id, note.title);
    }
    println!("delete 1: {:?}", notes.delete(1));
    println!("delete 9999: {:?}", notes.delete(9999));
}
// المخرج المتوقع:
// created id: Ok(1)
// note 1: Ideas
// delete 1: Ok(())
// delete 9999: Err("note not found")`,
    quiz: [
      {
        questionAr:
          "إعادة تشغيل تطبيق مشروع الوحدة تفقد الملاحظات. ما الحكم الصحيح؟",
        questionEn:
          "Restarting the unit project app loses the notes. What is the correct verdict?",
        optionsAr: [
          "عطل يجب إخفاؤه عن المراجع",
          "دليل أن الحالة المدارة لا تعمل",
          "حدّ مرحلي مقصود وموثّق حتى درس التخزين، لا عطل مخفي",
          "سبب لنقل البيانات إلى الواجهة",
        ],
        optionsEn: [
          "A bug to hide from the reviewer",
          "Proof managed state does not work",
          "A deliberate documented staged limit until the storage lesson, not a hidden bug",
          "A reason to move data into the UI",
        ],
        answer: 2,
        explanationAr:
          "الحدود المعلنة الموثقة جزء من الاحتراف؛ الإخفاء هو العطل الحقيقي.",
        explanationEn:
          "Declared documented limits are part of professionalism; hiding them is the real bug.",
      },
      {
        questionAr: "حذف ملاحظة بمعرّف غير موجود في مشروعك. ما السلوك المهني؟",
        questionEn:
          "Deleting a note with a nonexistent ID in your project. What is the professional behavior?",
        optionsAr: [
          "نجاح صامت كأن الحذف تم",
          "انهيار النواة تنبيهًا للمطور",
          "حذف آخر ملاحظة بدلًا منها",
          "خطأ مكتوب «غير موجود» تعرضه الواجهة، لا صمت ولا انهيار",
        ],
        optionsEn: [
          "Silent success as if deletion happened",
          "Core crash to alert the developer",
          "Delete the last note instead",
          "A typed 'not found' error the UI displays, neither silence nor crash",
        ],
        answer: 3,
        explanationAr:
          "الأخطاء المكتوبة الصادقة أساس عقد الأوامر في كل دروس الوحدة.",
        explanationEn:
          "Honest typed errors are the command contract's basis across the unit.",
      },
      {
        questionAr:
          "معيار قبول فشل في مشروعك قبل الوحدة الثانية. ما القرار الصحيح؟",
        questionEn:
          "An acceptance criterion failed in your project before unit 2. What is the correct decision?",
        optionsAr: [
          "العودة إلى درس المعيار وإصلاحه؛ البوابة حقيقية لا شكلية",
          "التقدم وتأجيل الإصلاح لنهاية الكورس",
          "حذف المعيار من القائمة",
          "إعادة بناء المشروع بلغة أخرى",
        ],
        optionsEn: [
          "Return to that criterion's lesson and fix it; the gate is real, not a formality",
          "Advance and postpone the fix to the course end",
          "Delete the criterion from the list",
          "Rebuild the project in another language",
        ],
        answer: 0,
        explanationAr:
          "أساس مهتز يظهر لاحقًا أعطالًا متقطعة؛ الإصلاح عند البوابة أرخص دائمًا.",
        explanationEn:
          "A shaky foundation surfaces later as intermittent faults; fixing at the gate is always cheaper.",
      },
      {
        questionAr: "لماذا معرّفات الملاحظات من عداد نواة لا من الواجهة؟",
        questionEn: "Why do note IDs come from a core counter, not the UI?",
        optionsAr: [
          "لأن الواجهة لا تستطيع توليد أرقام",
          "النواة تملك البيانات والحقيقة؛ معرّف الواجهة قد يتكرر أو يُزوَّر أو يتصادم",
          "لتصغير حجم المثبّت",
          "لأن `JSON` لا يحمل معرّفات واجهة",
        ],
        optionsEn: [
          "Because the UI cannot generate numbers",
          "The core owns data and truth; a UI-made ID can duplicate, be forged, or collide",
          "To shrink the installer",
          "Because JSON cannot carry UI IDs",
        ],
        answer: 1,
        explanationAr:
          "ملكية الحقيقة في النواة مبدأ يتكرر في الحالة والأوامر والتخزين لاحقًا.",
        explanationEn:
          "Core ownership of truth is a principle repeating in state, commands, and later storage.",
      },
    ],
  },
];
