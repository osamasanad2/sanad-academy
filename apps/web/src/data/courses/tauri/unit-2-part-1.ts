import type { CourseLesson } from "@/data/course-types";

export const tauriUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "tauri-events-channels",
    titleAr:
      "الأحداث والقنوات: إعلام الواجهة بما يحدث في النواة دون استطلاع أعمى",
    titleEn:
      "Events and channels: telling the UI what happens in the core without blind polling",
    summaryAr:
      "الأوامر طلب ورد، لكن التطبيقات الحية تحتاج دفعًا من النواة: تقدم تنزيل، تغيّر ملف، اكتمال مهمة خلفية. `Tauri` يوفر آليتين مختلفتين جوهريًا: أحداث (`Events`) عامة بأسماء وحمولات `JSON` تصل النوافذ المستمعة، وقنوات (`Channels`) مكتوبة الأنواع مرتبطة باستدعاء أمر واحد لتدفق تقدمه. الخلط بينهما يصنع تسريبات مستمعين وفوضى أسماء؛ التمييز الصحيح يجعل واجهتك حية بلا استطلاع (`Polling`) مهدر ولا تحديثات ضائعة.",
    summaryEn:
      "Commands are request and reply, but live apps need pushing from the core: download progress, a file change, a background task completing. Tauri provides two fundamentally different mechanisms: events, general named JSON payloads reaching listening windows, and channels, typed streams tied to one command call for its progress. Confusing them creates listener leaks and name chaos; distinguishing correctly makes your UI live with no wasteful polling and no lost updates.",
    duration: "95 دقيقة",
    source: "https://v2.tauri.app/develop/calling-frontend/",
    prerequisitesAr: [
      "أوامر وحالة ومشروع وحدة أولى يعمل؛ وفهم `Promise` والأحداث في الواجهة.",
      "حاجة حقيقية للدفع: مهمة خلفية أو تقدم طويل لا يكفيه رد أمر واحد.",
      "انضباط تنظيف: كل مستمع يُسجَّل يجب أن يُلغى عند زوال مكوّنه.",
    ],
    prerequisitesEn: [
      "Commands, state, and a working unit 1 project; Promise and UI events understood.",
      "A real need for pushing: a background task or long progress one command reply cannot serve.",
      "Cleanup discipline: every registered listener must be removed when its component goes away.",
    ],
    objectivesAr: [
      "التمييز بين الأحداث العامة والقنوات المرتبطة بأمر واختيار الصحيحة لكل حالة.",
      "إرسال أحداث من النواة والاستماع لها في الواجهة مع تنظيف المستمعين.",
      "استخدام قناة مكتوبة لتدفق تقدم أمر طويل بلا أحداث عامة ملوثة.",
      "استهداف نافذة بعينها بحدث بدل بثه لكل النوافذ بلا حاجة.",
      "تسمية الأحداث وحمولاتها بعقد واضح يمنع الفوضى والتسريبات.",
    ],
    objectivesEn: [
      "Distinguish general events from command-bound channels and choose correctly per case.",
      "Emit events from the core and listen in the UI with listener cleanup.",
      "Use a typed channel for a long command's progress stream without polluting global events.",
      "Target a specific window with an event instead of broadcasting to all needlessly.",
      "Name events and payloads with a clear contract preventing chaos and leaks.",
    ],
    explanationAr: [
      "الأحداث نظام نشر واشتراك: النواة أو أي نافذة ترسل حدثًا باسم وحمولة `JSON`، ومن يستمع لذلك الاسم يصله. قوتها العمومية وخطرها العمومية نفسها: أسماء نصية حرة قد تتصادم، وحمولات غير مكتوبة قد تنحرف، ومستمعون منسيون يتراكمون مع كل تركيب مكوّن. تناسب الأحداث إشعارات التطبيق العامة: تغيّرت الإعدادات، اكتملت مزامنة خلفية، طلبت الصينية إظهار النافذة. عقد تسمية صارم (`notes:changed` مثلًا) ووحدة واجهة واحدة تعرّف الأسماء والحمولات يحوّلانها من فوضى إلى نظام.",
      "القنوات آلية مختلفة: تنشئها الواجهة وتمررها وسيطًا لأمر واحد، فيرسل الأمر عبرها تدفق رسائل مكتوبة الأنواع أثناء عمله ثم ينتهي بردّه العادي. لا أسماء عالمية، لا مستمعون غرباء، ولا تسريب بعد انتهاء الاستدعاء. تناسب القنوات تقدم عملية بعينها: تنزيل ملف، معالجة دفعة، بث نتائج بحث تدريجيًا. القاعدة العملية: تقدم أمر واحد قناة، وإشعار تطبيق عام حدث؛ من يعكسها يلوث فضاء الأحداث بتقدم عابر أو يفقد إشعارات عامة في قنوات ميتة.",
      "الاستهداف مهم أمنيًا وأدائيًا: حدث يخص نافذة الإعدادات لا يُبث لنافذة المعاينة الأقل ثقة، وحمولة فيها بيانات حساسة لا تصل نوافذ لا تحتاجها. `emit_to` بمعرّف النافذة يجعل التوصيل مقصودًا. وبالمثل أحداث الواجهة إلى النواة ممكنة لكنها أضعف عقدًا من الأوامر؛ اجعل طلبات الواجهة أوامر مكتوبة دائمًا، والأحداث دفعًا من النواة غالبًا، حتى يبقى اتجاه كل آلية واضحًا في ذهن الفريق.",
      "تنظيف المستمعين حرفة لا تفصيل: `listen` يرجع دالة إلغاء يجب استدعاؤها عند تفكيك المكوّن، وإلا تراكمت نسخ معالج واحد فتتكرر الآثار الجانبية بغرابة يصعب تتبعها. في `React` مكانها تنظيف `useEffect`، مع حذر من تسجيل مزدوج في وضع التطوير الصارم. واختبر التسريب بفتح الشاشة وإغلاقها مرارًا ومراقبة تكرار المعالجة؛ عطل صامت اليوم يصبح بطئًا وذاكرة غدًا.",
    ],
    explanationEn: [
      "Events are publish/subscribe: the core or any window emits a named event with a JSON payload, and whoever listens to that name receives it. Their strength is generality and so is their danger: free string names can collide, untyped payloads can drift, and forgotten listeners accumulate with every component mount. Events suit general app notifications: settings changed, background sync completed, tray requested showing the window. A strict naming contract (notes:changed, say) and one UI module defining names and payloads turn them from chaos into a system.",
      "Channels are a different mechanism: the UI creates one and passes it as an argument to a single command, which streams typed messages over it while working, then finishes with its ordinary reply. No global names, no foreign listeners, no leak after the call ends. Channels suit one operation's progress: downloading a file, processing a batch, streaming search results gradually. Practical rule: one command's progress is a channel, a general app notification is an event; reversing them pollutes the event space with transient progress or loses general notifications in dead channels.",
      "Targeting matters for security and performance: an event concerning the settings window is not broadcast to the least-trusted preview window, and a payload with sensitive data does not reach windows that do not need it. emit_to with the window label makes delivery deliberate. Likewise UI-to-core events are possible but a weaker contract than commands; keep UI requests as typed commands always, and events mostly as core pushing, so each mechanism's direction stays clear in the team's mind.",
      "Listener cleanup is craft, not detail: listen returns an unlisten function that must be called when the component unmounts, or copies of one handler accumulate and side effects repeat strangely and untraceably. In React its place is useEffect cleanup, with care for double registration in strict dev mode. Test leakage by opening and closing the screen repeatedly and watching handler repetition; a silent fault today becomes slowness and memory tomorrow.",
    ],
    sections: [
      {
        title: {
          ar: "حدث عام: إعدادات تغيّرت فتحدّثت النوافذ",
          en: "A general event: settings changed, windows updated",
        },
        paragraphs: {
          ar: [
            "نافذة الإعدادات تغيّر السمة عبر أمر، والنواة تبث حدثًا فتحدّث النافذة الرئيسية مظهرها فورًا بلا إعادة تشغيل ولا استطلاع. هذا موطن الأحداث الصحيح: إشعار تطبيق عام يهم نوافذ متعددة ولا يرتبط باستدعاء واحد.",
            "الحمولة صغيرة ومحددة (السمة الجديدة فقط)؛ لا تبث كائن إعدادات كاملًا فيه ما لا تحتاجه كل نافذة.",
          ],
          en: [
            "The settings window changes the theme via a command, and the core broadcasts an event so the main window updates its appearance instantly, no restart or polling. This is events' right home: a general app notification concerning multiple windows, unbound to one call.",
            "The payload is small and specific (only the new theme); do not broadcast a whole settings object containing what not every window needs.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'use tauri::{AppHandle, Emitter};\n\n#[derive(Clone, serde::Serialize)]\nstruct ThemeChanged { theme: String }\n\n#[tauri::command]\nfn set_theme(app: AppHandle, theme: String) -> Result<(), String> {\n    if theme != "light" && theme != "dark" {\n        return Err("theme must be light or dark".into());\n    }\n    // ... persist in state ...\n    app.emit("settings:theme-changed", ThemeChanged { theme })\n        .map_err(|e| e.to_string())?;\n    Ok(())\n}',
          explanation: {
            ar: "اسم حدث بعقد واضح وحمولة صغيرة مكتوبة؛ بث مقصود بعد نجاح التغيير لا قبله.",
            en: "A clearly contracted event name and small typed payload; deliberate broadcast after the change succeeds, not before.",
          },
          expectedOutput: "settings:theme-changed { theme: 'dark' }",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ابث بعد نجاح الفعل لا قبله",
            en: "Note: emit after the action succeeds, not before",
          },
          body: {
            ar: "حدث يعلن تغييرًا لم يثبت بعد يكذب على النوافذ المستمعة. نفّذ واحفظ ثم ابث؛ الترتيب جزء من صدق النظام.",
            en: "An event announcing a change not yet persisted lies to listening windows. Execute and save, then emit; ordering is part of system honesty.",
          },
        },
      },
      {
        title: {
          ar: "قناة تقدم: تنزيل بلا تلوث أحداث",
          en: "Progress channel: a download without event pollution",
        },
        paragraphs: {
          ar: [
            "أمر تنزيل طويل يرسل تقدمه عبر قناة أنشأتها الواجهة لهذا الاستدعاء وحده؛ شريط التقدم يتحدث، وبانتهاء الأمر تموت القناة بلا أثر. لا اسم حدث عالمي، ولا نافذة أخرى تسمع تقدمًا لا يخصها، ولا مستمع منسي.",
            "رسائل القناة مكتوبة الأنواع في `Rust` ويقابلها نوع في الواجهة؛ انحراف الشكل خطأ ترجمة لا مفاجأة تشغيل.",
          ],
          en: [
            "A long download command sends its progress over a channel the UI created for this call alone; the progress bar updates, and when the command ends the channel dies without trace. No global event name, no other window hearing progress that is not theirs, no forgotten listener.",
            "Channel messages are typed in Rust with a matching UI type; shape drift is a compile error, not a runtime surprise.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'import { Channel, invoke } from "@tauri-apps/api/core";\n\ninterface DownloadProgress { downloaded: number; total: number }\n\nconst onProgress = new Channel<DownloadProgress>();\nonProgress.onmessage = ({ downloaded, total }) => {\n  progressBar.value = total ? (downloaded / total) * 100 : 0;\n};\n\nawait invoke("download_file", { url, onProgress });\n// Channel dies with the call: nothing to clean up globally.',
          explanation: {
            ar: "قناة لكل استدعاء تقدم؛ تنتهي بانتهائه فلا تسريب ولا تلوث فضاء أحداث.",
            en: "A channel per progress call; it ends with the call, so no leak and no event-space pollution.",
          },
          expectedOutput: "progress 0% -> 45% -> 100%",
        },
        table: {
          title: {
            ar: "حدث أم قناة أم أمر؟ جدول القرار",
            en: "Event, channel, or command? The decision table",
          },
          headers: {
            ar: ["الحاجة", "الآلية", "لماذا", "مثال"],
            en: ["Need", "Mechanism", "Why", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "طلب ورد فوري",
                "أمر `invoke`",
                "عقد مكتوب مباشر",
                "جلب قائمة ملاحظات",
              ],
              cellsEn: [
                "Immediate request/reply",
                "invoke command",
                "Direct typed contract",
                "Fetch notes list",
              ],
            },
            {
              cellsAr: [
                "تقدم عملية واحدة طويلة",
                "قناة",
                "تدفق مرتبط بالاستدعاء يموت معه",
                "تقدم تنزيل ملف",
              ],
              cellsEn: [
                "One long operation's progress",
                "Channel",
                "Call-bound stream dying with it",
                "File download progress",
              ],
            },
            {
              cellsAr: [
                "إشعار يهم نوافذ متعددة",
                "حدث",
                "نشر واشتراك عام",
                "تغيّرت السمة",
              ],
              cellsEn: [
                "Notification concerning multiple windows",
                "Event",
                "General publish/subscribe",
                "Theme changed",
              ],
            },
            {
              cellsAr: [
                "إشعار لنافذة بعينها",
                "حدث مستهدف `emit_to`",
                "توصيل مقصود بلا بث",
                "ركّز محرّرًا محددًا",
              ],
              cellsEn: [
                "Notification for one window",
                "Targeted event emit_to",
                "Deliberate delivery, no broadcast",
                "Focus a specific editor",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: خنّق رسائل التقدم المتقاربة",
            en: "Tip: throttle overly frequent progress messages",
          },
          body: {
            ar: "تقدم كل بايت يغرق الجسر والواجهة؛ أرسل عند تغيّر نسبة مئوية أو كل فترة قصيرة. الحيوية لا تعني الإغراق.",
            en: "Progress per byte floods the bridge and UI; send on percentage change or every short interval. Liveness does not mean flooding.",
          },
        },
      },
      {
        title: {
          ar: "الاستماع النظيف في الواجهة",
          en: "Clean listening in the UI",
        },
        paragraphs: {
          ar: [
            "كل `listen` له إلغاء مقابل في تنظيف المكوّن؛ بلا استثناء. واجمع تعريفات الأحداث في وحدة واحدة بأسماء ثابتة وأنواع حمولات، فإعادة تسمية حدث تصبح بحثًا واحدًا لا مطاردة نصوص في المشروع كله.",
            "حذر التطوير: تركيب مزدوج في الوضع الصارم قد يسجّل مستمعين مؤقتًا؛ تنظيف صحيح يجعله غير مؤذٍ، وغياب التنظيف يجعله عطلًا يظهر في الإنتاج بشكل آخر.",
          ],
          en: [
            "Every listen has a matching unlisten in component cleanup; no exceptions. Gather event definitions in one module with constant names and payload types, so renaming an event is one search, not a text hunt across the project.",
            "Dev caution: double mounting in strict mode may temporarily register two listeners; correct cleanup makes it harmless, missing cleanup makes it a fault appearing differently in production.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'import { listen } from "@tauri-apps/api/event";\nimport { useEffect } from "react";\n\nexport function useThemeEvents(onTheme: (theme: string) => void) {\n  useEffect(() => {\n    let unlisten: (() => void) | undefined;\n    listen<{ theme: string }>("settings:theme-changed", (event) => {\n      onTheme(event.payload.theme);\n    }).then((fn) => { unlisten = fn; });\n    return () => { unlisten?.(); }; // تنظيف: بلا مستمع مسرب\n  }, [onTheme]);\n}',
          expectedOutput: "عند بث settings:theme-changed ← onTheme(قيمة السمة الجديدة)\nإزالة المكوّن ← يُلغى الاستماع فلا يتكرر المعالج",
          explanation: {
            ar: "تسجيل وإلغاء مقترنان في دورة حياة المكوّن؛ لا مستمع يعيش بعد شاشته.",
            en: "Registration and removal paired in the component lifecycle; no listener outlives its screen.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مستمع منسي عطل متكرر الأثر",
            en: "Warning: a forgotten listener is a repeating-effect fault",
          },
          body: {
            ar: "معالج يتراكم مع كل فتح شاشة فينفّذ أثره مرات متزايدة: إشعارات مكررة وحفظ متعدد وبطء. التنظيف جزء من كتابة المستمع لا تحسين لاحق.",
            en: "A handler accumulating with every screen open executes its effect ever more times: duplicate notifications, repeated saves, slowness. Cleanup is part of writing the listener, not later polish.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: استطلاع دوري بدل دفع الأحداث",
          en: "Trap: periodic polling instead of event pushing",
        },
        body: {
          ar: "استدعاء أمر كل ثانية لسؤال «تغيّر شيء؟» يهدر ويتأخر. النواة تعرف لحظة التغيّر؛ دعها تبث حدثًا عندها.",
          en: "Calling a command every second to ask 'changed yet?' wastes and lags. The core knows the change moment; let it emit then.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: تقدم عملية عبر أحداث عامة",
          en: "Trap: operation progress over general events",
        },
        body: {
          ar: "أسماء تقدم عالمية تتصادم بين عمليات متوازية وتلوث كل النوافذ. تقدم الاستدعاء الواحد قناة مكتوبة تموت معه.",
          en: "Global progress names collide between parallel operations and pollute all windows. One call's progress is a typed channel dying with it.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: بث حمولة حساسة لكل النوافذ",
          en: "Security trap: broadcasting a sensitive payload to all windows",
        },
        body: {
          ar: "حدث فيه بيانات جلسة يصل نافذة معاينة أقل ثقة تسريب صريح. استهدف بـ`emit_to` وصغّر الحمولة لما يحتاجه المستلم فقط.",
          en: "An event carrying session data reaching a least-trusted preview window is explicit leakage. Target with emit_to and shrink the payload to what the receiver needs.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: حدث تغيّر ملاحظات يحدّث القائمة",
          en: "Exercise 1: a notes-changed event refreshing the list",
        },
        prompt: {
          ar: "بعد إنشاء أو حذف ملاحظة، ابث حدثًا من النواة فتحدّث الواجهة قائمتها تلقائيًا، مع تنظيف مستمع صحيح عند تفكيك الشاشة.",
          en: "After creating or deleting a note, emit an event from the core so the UI refreshes its list automatically, with correct listener cleanup on screen unmount.",
        },
        requirements: {
          ar: [
            "بث بعد نجاح العملية لا قبلها، بحمولة صغيرة.",
            "مستمع يُلغى في تنظيف المكوّن بلا تسريب عند إعادة الفتح.",
            "اسم حدث بعقد واضح معرّف في وحدة واحدة.",
          ],
          en: [
            "Emit after operation success, not before, with a small payload.",
            "Listener removed in component cleanup with no leak on reopening.",
            "A clearly contracted event name defined in one module.",
          ],
        },
        hint: {
          ar: "الحدث يعلن «تغيّر شيء» والقائمة تعيد الجلب بأمر؛ لا تبث القائمة كلها في الحمولة.",
          en: "The event announces 'something changed' and the list refetches by command; do not broadcast the whole list in the payload.",
        },
        solution: {
          language: "rust",
          code: "#[tauri::command]\nfn create_note(app: AppHandle, state: State<'_, NotesState>,\n               title: String, body: String) -> Result<Note, String> {\n    let note = insert_note(&state, title, body)?;\n    let _ = app.emit(\"notes:changed\", note.id);\n    Ok(note)\n}\n// UI: listen('notes:changed', refetch) + unlisten on unmount.",
          explanation: {
            ar: "إعلان صغير بعد نجاح، وإعادة جلب مكتوبة؛ صدق وحيوية بلا حمولات ضخمة.",
            en: "A small announcement after success, and a typed refetch; honesty and liveness without huge payloads.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: قناة تقدم لمعالجة دفعة ملاحظات",
          en: "Exercise 2: a progress channel for batch note processing",
        },
        prompt: {
          ar: "أمر يعالج مئة ملاحظة (عدّ كلمات مثلًا) ويرسل تقدمه عبر قناة مكتوبة، وشريط تقدم في الواجهة يتحدث وينتهي بنهاية الأمر.",
          en: "A command processes a hundred notes (word counting, say) sending progress over a typed channel, with a UI progress bar updating and ending with the command.",
        },
        requirements: {
          ar: [
            "قناة مرتبطة بالاستدعاء لا حدث عام.",
            "رسائل مخنوقة التكرار (نسبة مئوية متغيرة فقط).",
            "رد نهائي ملخص بعد اكتمال التدفق.",
          ],
          en: [
            "A call-bound channel, not a general event.",
            "Throttled messages (only on percentage change).",
            "A final summary reply after the stream completes.",
          ],
        },
        hint: {
          ar: "مرّر `Channel` وسيطًا للأمر في `Rust` من نوع `tauri::ipc::Channel`.",
          en: "Pass a Channel as a command argument in Rust, of type tauri::ipc::Channel.",
        },
        solution: {
          language: "rust",
          code: "use tauri::ipc::Channel;\n\n#[derive(Clone, serde::Serialize)]\nstruct Progress { done: usize, total: usize }\n\n#[tauri::command]\nasync fn count_all_words(state: State<'_, NotesState>,\n                         on_progress: Channel<Progress>)\n    -> Result<usize, String> {\n    let notes = state.notes.lock().unwrap().clone();\n    let total = notes.len();\n    let mut words = 0;\n    for (i, note) in notes.iter().enumerate() {\n        words += note.body.split_whitespace().count();\n        if i % 10 == 0 {\n            let _ = on_progress.send(Progress { done: i, total });\n        }\n    }\n    Ok(words)\n}",
          explanation: {
            ar: "تدفق تقدم مكتوب مخنوق ورد ملخص أخير؛ قناة تموت مع استدعائها.",
            en: "A typed throttled progress stream and a final summary reply; a channel dying with its call.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الأوامر طلب ورد، والأحداث إشعار عام، والقنوات تدفق تقدم استدعاء واحد؛ لكل آلية موطنها.",
      "ابث بعد نجاح الفعل، بحمولة صغيرة، وباسم بعقد واضح معرّف في مكان واحد.",
      "استهدف النافذة المقصودة بـ`emit_to`؛ لا بث حساس لكل النوافذ.",
      "كل مستمع له إلغاء في تنظيف مكوّنه؛ التسريب عطل متكرر الأثر.",
      "لا استطلاع أعمى: النواة تعرف لحظة التغيّر فتبث عندها.",
    ],
    takeawaysEn: [
      "Commands are request/reply, events general notification, channels one call's progress stream; each mechanism has its home.",
      "Emit after the action succeeds, with a small payload and a clearly contracted name defined in one place.",
      "Target the intended window with emit_to; no sensitive broadcast to all windows.",
      "Every listener has removal in its component cleanup; leakage is a repeating-effect fault.",
      "No blind polling: the core knows the change moment and emits then.",
    ],
    glossary: [
      {
        term: "Event",
        definition: {
          ar: "رسالة باسم وحمولة تُبث للمستمعين المسجلين؛ إشعار تطبيق عام بنظام نشر واشتراك.",
          en: "A named message with payload broadcast to registered listeners; a general app notification via publish/subscribe.",
        },
      },
      {
        term: "Channel",
        definition: {
          ar: "تدفق رسائل مكتوب مرتبط باستدعاء أمر واحد، يموت بانتهائه؛ لتقدم العمليات الطويلة.",
          en: "A typed message stream bound to one command call, dying with it; for long-operation progress.",
        },
      },
      {
        term: "emit_to",
        definition: {
          ar: "إرسال حدث لنافذة محددة بمعرّفها بدل بثه لكل النوافذ.",
          en: "Sending an event to a specific window by label instead of broadcasting to all.",
        },
      },
      {
        term: "Polling",
        definition: {
          ar: "استطلاع دوري بسؤال متكرر عن التغيّر؛ مهدر ومتأخر مقارنة بدفع الأحداث.",
          en: "Periodic asking about change; wasteful and laggy compared with event pushing.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// tauri-events-channels-demo.rs — منطق الأحداث والقنوات
// في Tauri: app.emit للحدث العام، وChannel لتقدم استدعاء واحد
// التشغيل وحده: rustc demo.rs -o demo && ./demo
fn main() {
    let mut listeners: Vec<Box<dyn Fn(&str)>> = vec![];
    listeners.push(Box::new(|theme| println!("theme -> {theme}")));
    for listener in &listeners {
        listener("dark");  // حدث عام يصل كل المستمعين
    }
    listeners.clear();     // إلغاء الاشتراك: لا أحد يسمع بعدها
    for listener in &listeners {
        listener("light");
    }
    for pct in [0, 45, 100] {
        println!("download {pct}%");  // قناة تقدم مربوطة باستدعاء واحد
    }
}
// المخرج المتوقع:
// theme -> dark
// download 0%
// download 45%
// download 100%`,
    quiz: [
      {
        questionAr:
          "تقدم تنزيل ملف واحد طويل يحتاج شريط تقدم. ما الآلية الصحيحة؟",
        questionEn:
          "One long file download needs a progress bar. What is the correct mechanism?",
        optionsAr: [
          "حدث عام باسم `progress` تسمعه كل النوافذ",
          "استطلاع أمر كل 100 مللي ثانية",
          "رد أمر واحد بعد انتهاء التنزيل فقط",
          "قناة مكتوبة مرتبطة باستدعاء أمر التنزيل تموت بانتهائه",
        ],
        optionsEn: [
          "A general event named progress heard by all windows",
          "Polling a command every 100 milliseconds",
          "One command reply only after the download ends",
          "A typed channel bound to the download command call, dying with it",
        ],
        answer: 3,
        explanationAr:
          "تقدم الاستدعاء الواحد موطن القنوات؛ الأحداث العامة تتصادم وتلوث.",
        explanationEn:
          "One call's progress is channels' home; general events collide and pollute.",
      },
      {
        questionAr: "إشعار اكتمال مزامنة خلفية يهم ثلاث نوافذ. ما الآلية؟",
        questionEn:
          "A background-sync-complete notification concerns three windows. What mechanism?",
        optionsAr: [
          "حدث عام باسم بعقد واضح وحمولة صغيرة بعد نجاح المزامنة",
          "قناة من استدعاء منتهٍ منذ زمن",
          "تحديث عنوان النافذة فقط",
          "إعادة تشغيل التطبيق",
        ],
        optionsEn: [
          "A general event with a clearly contracted name and small payload after sync succeeds",
          "A channel from a long-finished call",
          "Updating the window title only",
          "Restarting the app",
        ],
        answer: 0,
        explanationAr:
          "إشعار التطبيق العام موطن الأحداث؛ القناة ماتت مع استدعائها.",
        explanationEn:
          "General app notification is events' home; the channel died with its call.",
      },
      {
        questionAr:
          "شاشة تفتح وتغلق فيتراكم معالج حدثها وينفّذ أثره مرات متزايدة. ما السبب والإصلاح؟",
        questionEn:
          "A screen opens and closes and its event handler accumulates, executing its effect ever more times. Cause and fix?",
        optionsAr: [
          "اسم الحدث طويل؛ قصّره",
          "مستمع بلا إلغاء عند التفكيك؛ استدعِ دالة الإلغاء في تنظيف المكوّن",
          "الحمولة كبيرة؛ صغّرها فقط",
          "النافذة تحتاج صلاحيات أكثر",
        ],
        optionsEn: [
          "The event name is long; shorten it",
          "A listener without removal on unmount; call the unlisten function in component cleanup",
          "The payload is large; only shrink it",
          "The window needs more permissions",
        ],
        answer: 1,
        explanationAr:
          "التسريب سببه غياب التنظيف؛ الاقتران بين التسجيل والإلغاء هو الحل.",
        explanationEn:
          "Leakage is caused by missing cleanup; pairing registration with removal is the fix.",
      },
      {
        questionAr:
          "حدث فيه بيانات جلسة يُبث لكل النوافذ ومنها معاينة محتوى مستخدم. ما الحكم؟",
        questionEn:
          "An event carrying session data is broadcast to all windows including a user-content preview. What is the verdict?",
        optionsAr: [
          "مقبول لأن الأحداث داخلية دائمًا",
          "مقبول إن كان اسم الحدث غامضًا",
          "تسريب صريح: استهدف النافذة المقصودة بـ`emit_to` وصغّر الحمولة",
          "يُحل بزيادة صلاحيات المعاينة",
        ],
        optionsEn: [
          "Acceptable because events are always internal",
          "Acceptable if the event name is obscure",
          "Explicit leakage: target the intended window with emit_to and shrink the payload",
          "Solved by increasing preview permissions",
        ],
        answer: 2,
        explanationAr:
          "الامتياز يتبع الثقة في الأحداث كما في الصلاحيات؛ البث الحساس خطأ تصميم.",
        explanationEn:
          "Privilege follows trust in events as in permissions; sensitive broadcast is a design error.",
      },
    ],
  },
  {
    slug: "tauri-official-plugins",
    titleAr:
      "الإضافات الرسمية: ملفات وحوارات وإشعارات بقدرات جاهزة محكومة بصلاحيات",
    titleEn:
      "Official plugins: files, dialogs, and notifications as ready capabilities governed by permissions",
    summaryAr:
      "لا تعيد اختراع قدرات النظام: إضافات `Tauri` الرسمية (`Plugins`) تمنح ملفات وحوارات وإشعارات وحافظة واختصارات عامة وغيرها، كل إضافة بجانب `Rust` وجانب `JavaScript` وصلاحيات معلنة. نثبّت ونستخدم `fs` و`dialog` و`notification` بعمق، ونتعلم نمط الإضافة العام الذي يتكرر في كل إضافة رسمية أو مجتمعية: تثبيت بـ`tauri add`، تسجيل في `Builder`، صلاحية في `capabilities`، ثم استدعاء مكتوب من الواجهة.",
    summaryEn:
      "Do not reinvent system capabilities: Tauri's official plugins grant files, dialogs, notifications, clipboard, global shortcuts, and more, each with a Rust side, a JavaScript side, and declared permissions. We install and use fs, dialog, and notification deeply, and learn the general plugin pattern repeating in every official or community plugin: install with tauri add, register in the Builder, permission in capabilities, then typed calls from the UI.",
    duration: "95 دقيقة",
    source: "https://v2.tauri.app/plugin/",
    prerequisitesAr: [
      "أوامر وصلاحيات أولية من الوحدة الأولى؛ ومشروع ملاحظات يعمل سنضيف إليه.",
      "فهم أن كل قدرة نظام إضافية سطح هجوم إضافي يجب تبريره وتصغيره.",
      "استعداد لقراءة وثائق كل إضافة: صلاحياتها ونطاقاتها تختلف باختلافها.",
    ],
    prerequisitesEn: [
      "Commands and initial permissions from unit 1; a working notes project we will extend.",
      "Understanding that every added system capability is added attack surface to justify and minimize.",
      "Readiness to read each plugin's docs: its permissions and scopes differ per plugin.",
    ],
    objectivesAr: [
      "تثبيت إضافة رسمية كاملة الجانبين بـ`tauri add` وتسجيلها ومنح صلاحيتها.",
      "استخدام `dialog` لاختيار ملفات وحفظها وتأكيدات أصلية.",
      "استخدام `fs` بقراءة وكتابة ضمن نطاق مسارات معلن ضيّق.",
      "إرسال إشعارات نظام بـ`notification` مع طلب إذن المستخدم باحترام.",
      "تقييم إضافة قبل اعتمادها: صيانة وصلاحيات وسطح هجوم وبدائل.",
    ],
    objectivesEn: [
      "Install an official plugin on both sides with tauri add, register it, and grant its permission.",
      "Use dialog for native file picking, saving, and confirmations.",
      "Use fs for reading and writing within a declared narrow path scope.",
      "Send system notifications with notification, requesting user permission respectfully.",
      "Evaluate a plugin before adopting it: maintenance, permissions, attack surface, and alternatives.",
    ],
    explanationAr: [
      "نمط الإضافة العام أربع خطوات لا تتغير: `tauri add <name>` يثبّت حزمة `Rust` وحزمة `JavaScript` ويهيئ الأساس، ثم تسجّل الإضافة في `Builder` بـ`.plugin(...)`، ثم تمنح صلاحياتها في ملف `capabilities` للنافذة المقصودة، ثم تستدعي من الواجهة دوال مكتوبة. نسيان أي خطوة يظهر خطأ واضحًا: أمر غير موجود، أو صلاحية مرفوضة، أو حزمة غائبة. تعلّم النمط مرة وستقرأ أي إضافة رسمية أو مجتمعية بثقة، مع قراءة وثائق صلاحياتها تحديدًا لأنها تختلف.",
      "إضافة `dialog` هي باب الملفات المحترم: حوار فتح أصلي يختار فيه المستخدم ملفًا بنفسه، وحوار حفظ يختار وجهته، ورسائل تأكيد وتنبيه أصلية. قيمة الحوار أمنية قبل أن تكون تجميلية: اختيار المستخدم الصريح إذن ضمني لمسار بعينه، بدل منح الواجهة وصول قرص واسعًا تبحث فيه بنفسها. صمّم تدفقات ملفاتك حول اختيار المستخدم أولًا، ولا تلجأ لنطاقات واسعة إلا لحاجة مثبتة كالمزامنة التلقائية لمجلد محدد.",
      "إضافة `fs` تمنح قراءة وكتابة ملفات من الواجهة، محكومة بصلاحيات دقيقة (`fs:allow-read-text-file` مثلًا) ونطاق مسارات (`fs:scope`) بمتغيرات مثل `$APPDATA` و`$DOCUMENT`. النطاق هو القرار الأمني الحقيقي: `$APPDATA/**` لمجلد تطبيقك معقول، و`/**` للقرص كله كارثة معلنة. وازن دائمًا بين راحة `fs` من الواجهة وأوامر نواة ضيقة لمنطق ملفاتك الخاص؛ كثير من التطبيقات الناضجة تستخدم `fs` للبسيط وأوامرها للحساس.",
      "إضافة `notification` ترسل إشعارات نظام أصلية، لكنها تحتاج إذن مستخدم يُطلب في لحظة مفهومة لا عند أول تشغيل بلا سياق. إشعار بلا قيمة عاجلة إزعاج يعلّم المستخدم رفض إذنك نهائيًا؛ اشرح الفائدة، واطلب عند أول حاجة حقيقية، واحترم الرفض بلا إلحاح متكرر. وتذكّر فروق المنصات: شكل الإشعار وحدوده يختلفان، والجوال أشد قيودًا، فاختبر على المنصات المستهدفة.",
    ],
    explanationEn: [
      "The general plugin pattern is four unchanging steps: tauri add <name> installs the Rust crate and JavaScript package and wires the basics, then you register the plugin in the Builder with .plugin(...), then grant its permissions in the target window's capability file, then call typed functions from the UI. Forgetting any step shows a clear error: unknown command, denied permission, or missing package. Learn the pattern once and you will read any official or community plugin confidently—while reading its permission docs specifically, because they differ.",
      "The dialog plugin is the respectful file door: a native open dialog where the user picks a file themselves, a save dialog choosing its destination, and native confirmation and alert messages. The dialog's value is security before cosmetics: the user's explicit choice is implicit permission for one specific path, instead of granting the UI broad disk access to browse itself. Design file flows around user choice first, and resort to broad scopes only for proven need like automatic sync of a specific folder.",
      "The fs plugin grants file reading and writing from the UI, governed by fine permissions (fs:allow-read-text-file, say) and a path scope (fs:scope) with variables like $APPDATA and $DOCUMENT. The scope is the real security decision: $APPDATA/** for your app folder is reasonable, /** for the whole disk is a declared disaster. Always weigh fs-from-UI convenience against narrow core commands for your own file logic; many mature apps use fs for the simple and their commands for the sensitive.",
      "The notification plugin sends native system notifications, but needs user permission requested at an understandable moment, not at first launch without context. A notification without urgent value is annoyance teaching the user to deny you permanently; explain the benefit, ask at the first real need, and respect refusal without repeated nagging. Remember platform differences: notification form and limits differ, mobile is stricter, so test on target platforms.",
    ],
    sections: [
      {
        title: {
          ar: "تثبيت إضافة بالنمط الرباعي الكامل",
          en: "Installing a plugin with the full four-step pattern",
        },
        paragraphs: {
          ar: [
            "أمر واحد يثبّت الجانبين، لكن التسجيل والصلاحية قراران صريحان بيدك لا يخفيهما الأمر. هذا مقصود: قدرة نظام جديدة يجب أن تمر بمراجعة واعية، لا أن تتسلل مع تثبيت حزمة.",
            "بعد التثبيت اقرأ ما تغيّر في `Cargo.toml` و`package.json` وملفات الصلاحيات؛ فهم التغيير جزء من اعتماد الإضافة.",
          ],
          en: [
            "One command installs both sides, but registration and permission are explicit decisions in your hands the command does not hide. This is deliberate: a new system capability must pass conscious review, not sneak in with a package install.",
            "After installing, read what changed in Cargo.toml, package.json, and capability files; understanding the change is part of adopting the plugin.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# 1) Install both sides (Rust crate + JS package)\npnpm tauri add dialog\npnpm tauri add fs\npnpm tauri add notification\n# 2) Register in lib.rs Builder: .plugin(tauri_plugin_dialog::init()) etc.\n# 3) Grant permissions in src-tauri/capabilities/default.json\n# 4) Call typed functions from the UI",
          expectedOutput: "$ pnpm tauri add dialog\n(وكذلك fs وnotification: تُضاف حزمة Rust وحزمة JS معًا)\nبعد التسجيل والصلاحية تصبح دوالها قابلة للاستدعاء من الواجهة",
          explanation: {
            ar: "تثبيت وتسجيل وصلاحية واستدعاء: أربع خطوات صريحة لكل قدرة نظام جديدة.",
            en: "Install, register, permission, call: four explicit steps for every new system capability.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: كل إضافة سطح هجوم جديد",
            en: "Note: every plugin is new attack surface",
          },
          body: {
            ar: "إضافة لا تحتاجها لا تثبّتها، وصلاحية لا تستخدمها لا تمنحها. قائمة إضافاتك وصلاحياتك وثيقة أمنية تُراجَع كالكود.",
            en: "A plugin you do not need, do not install; a permission you do not use, do not grant. Your plugin and permission list is a security document reviewed like code.",
          },
        },
      },
      {
        title: {
          ar: "حوار اختيار ملف ثم قراءته بنطاق ضيّق",
          en: "Picking a file by dialog, then reading it narrowly",
        },
        paragraphs: {
          ar: [
            "التدفق المحترم: المستخدم يختار ملفًا بحوار أصلي، فتقرأ الواجهة ذلك المسار بعينه. اختيار المستخدم إذن لمسار واحد، لا تفويض قرص. وإن احتجت قراءة متكررة لمجلد، اطلب اختيار المجلد مرة واحفظه نطاقًا معلنًا في إعداداتك.",
            "مرشحات امتدادات في الحوار تمنع اختيار أنواع خاطئة من المنبع، ورسالة خطأ واضحة عند إلغاء المستخدم بدل انهيار أو صمت.",
          ],
          en: [
            "The respectful flow: the user picks a file in a native dialog, and the UI reads that specific path. User choice is permission for one path, not disk delegation. If you need repeated folder reading, ask to pick the folder once and store it as a declared scope in your settings.",
            "Extension filters in the dialog prevent wrong types at the source, and a clear message on user cancellation instead of crash or silence.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'import { open } from "@tauri-apps/plugin-dialog";\nimport { readTextFile } from "@tauri-apps/plugin-fs";\n\nconst selected = await open({\n  multiple: false,\n  filters: [{ name: "Notes", extensions: ["md", "txt"] }],\n});\nif (selected) {\n  const content = await readTextFile(selected);\n  console.log(`imported ${content.length} chars from user-chosen file`);\n} else {\n  console.log("user cancelled — no file, no error, no drama");\n}',
          explanation: {
            ar: "اختيار مستخدم صريح ثم قراءة مسار بعينه؛ إذن ضمني ضيّق بدل وصول واسع.",
            en: "Explicit user choice then reading one specific path; narrow implicit permission instead of broad access.",
          },
          expectedOutput: "imported 1280 chars from user-chosen file",
        },
        table: {
          title: {
            ar: "إضافات رسمية شائعة ومواطنها",
            en: "Common official plugins and their homes",
          },
          headers: {
            ar: ["الإضافة", "القدرة", "صلاحية نموذجية", "حذر"],
            en: ["Plugin", "Capability", "Typical permission", "Caution"],
          },
          rows: [
            {
              cellsAr: [
                "`dialog`",
                "حوارات فتح وحفظ ورسائل",
                "`dialog:allow-open`",
                "اختيار المستخدم إذن ضيّق",
              ],
              cellsEn: [
                "dialog",
                "Open/save/message dialogs",
                "dialog:allow-open",
                "User choice is narrow permission",
              ],
            },
            {
              cellsAr: [
                "`fs`",
                "قراءة وكتابة ملفات",
                "`fs:allow-read-text-file` + نطاق",
                "النطاق هو القرار الأمني",
              ],
              cellsEn: [
                "fs",
                "File read/write",
                "fs:allow-read-text-file + scope",
                "Scope is the security decision",
              ],
            },
            {
              cellsAr: [
                "`notification`",
                "إشعارات نظام",
                "`notification:allow-notify`",
                "إذن مستخدم بتوقيت محترم",
              ],
              cellsEn: [
                "notification",
                "System notifications",
                "notification:allow-notify",
                "User permission at a respectful time",
              ],
            },
            {
              cellsAr: [
                "`updater`",
                "تحديثات موقعة",
                "`updater:default`",
                "مفاتيح توقيع وخوادم موثوقة",
              ],
              cellsEn: [
                "updater",
                "Signed updates",
                "updater:default",
                "Signing keys and trusted servers",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: إلغاء المستخدم نتيجة طبيعية",
            en: "Tip: user cancellation is a normal outcome",
          },
          body: {
            ar: "حوار يُلغى ليس خطأً؛ عالجه حالة هادئة بلا رسائل مزعجة ولا حالة واجهة مكسورة. احترام الإلغاء جزء من تجربة سطح المكتب الأصيلة.",
            en: "A cancelled dialog is not an error; handle it as a calm state with no annoying messages or broken UI. Respecting cancellation is part of native desktop experience.",
          },
        },
      },
      {
        title: {
          ar: "إشعار محترم التوقيت والإذن",
          en: "A notification respectful in timing and permission",
        },
        paragraphs: {
          ar: [
            "اطلب إذن الإشعارات عند أول حدث يستحق إشعارًا فعلًا، مع شرح بجملة واحدة لماذا. إن رُفض، تابع بلا إشعارات وبلا إلحاح؛ وإن قُبل، أرسل القليل المهم فقط. سمعة تطبيقك عند نظام الإشعارات رأس مال لا يُسترد بسهولة.",
            "على الجوال قيود الإشعارات أشد ومراجعة المتاجر تدقق مبرراتها؛ صمّم قيمة الإشعار قبل طلب إذنه في كل منصة.",
          ],
          en: [
            "Request notification permission at the first event truly deserving a notification, with a one-sentence why. If refused, continue without notifications and without nagging; if granted, send only the little that matters. Your app's reputation with the notification system is capital not easily recovered.",
            "On mobile notification constraints are stricter and store review scrutinizes justifications; design the notification's value before requesting its permission on every platform.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'import {\n  isPermissionGranted, requestPermission, sendNotification,\n} from "@tauri-apps/plugin-notification";\n\nlet granted = await isPermissionGranted();\nif (!granted) {\n  // اسأل عند لحظة ذات معنى، بسياق معروض في واجهة أولًا.\n  granted = (await requestPermission()) === "granted";\n}\nif (granted) {\n  sendNotification({ title: "Sync complete", body: "12 notes backed up." });\n}',
          explanation: {
            ar: "فحص إذن ثم طلب بتوقيت مفهوم ثم إرسال مهم فقط؛ احترام كامل لرفض المستخدم.",
            en: "Check permission, request at an understandable moment, then send only the important; full respect for refusal.",
          },
          expectedOutput: "notification: Sync complete",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إشعارات تسويقية تقتل الإذن",
            en: "Warning: marketing notifications kill the permission",
          },
          body: {
            ar: "أول إشعار تافه يعلّم المستخدم إيقاف إشعاراتك نهائيًا من إعدادات النظام. الإشعار قناة ثقة لا قناة إعلان.",
            en: "The first trivial notification teaches the user to disable yours permanently in system settings. Notifications are a trust channel, not an advertising channel.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: تثبيت إضافة ونسيان تسجيلها أو صلاحيتها",
          en: "Trap: installing a plugin and forgetting registration or permission",
        },
        body: {
          ar: "النمط رباعي: تثبيت وتسجيل وصلاحية واستدعاء. خطأ «أمر غير موجود» أو «صلاحية مرفوضة» يشير لخطوة منسية بعينها؛ راجع الأربع بالترتيب.",
          en: "The pattern is fourfold: install, register, permission, call. 'Unknown command' or 'permission denied' points to a specific forgotten step; check the four in order.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: نطاق `fs` يشمل القرص كله",
          en: "Security trap: an fs scope covering the whole disk",
        },
        body: {
          ar: "نطاق `/**` يحوّل أي حقن واجهة إلى قراءة قرص كاملة. النطاق بأضيق مجلد تحتاجه فعلًا، واختيار المستخدم بالحوار قبل النطاقات الواسعة.",
          en: "A /** scope turns any UI injection into full disk reading. Scope to the narrowest folder truly needed, and user choice via dialog before broad scopes.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: طلب إذن إشعارات عند أول تشغيل",
          en: "Trap: requesting notification permission at first launch",
        },
        body: {
          ar: "طلب بلا سياق يُرفض غالبًا ويصعب استرداده. اشرح واطلب عند أول قيمة حقيقية، واحترم الرفض.",
          en: "A context-free request is usually refused and hard to recover. Explain and ask at the first real value, and respect refusal.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: استيراد ملاحظة من ملف بحوار وقراءة",
          en: "Exercise 1: import a note from a file via dialog and read",
        },
        prompt: {
          ar: "أضف لتطبيق الملاحظات زر استيراد يفتح حوار اختيار `md/txt`، يقرأ الملف، وينشئ ملاحظة بعنوان اسم الملف ومحتواه، مع معالجة إلغاء هادئة.",
          en: "Add an import button to the notes app opening an md/txt picker dialog, reading the file, and creating a note titled by filename with its content, with quiet cancellation handling.",
        },
        requirements: {
          ar: [
            "إضافتا `dialog` و`fs` مثبّتتان ومسجلتان وممنوحتا صلاحية ضيقة.",
            "إلغاء الحوار حالة هادئة بلا خطأ ولا ملاحظة فارغة.",
            "ملف ضخم أو نوع خاطئ يُرفض برسالة مفهومة.",
          ],
          en: [
            "dialog and fs plugins installed, registered, and narrowly permissioned.",
            "Dialog cancellation is a calm state with no error and no empty note.",
            "A huge file or wrong type is rejected with an understandable message.",
          ],
        },
        hint: {
          ar: "العنوان من اسم الملف، والمحتوى يمر بتحقق أمر الإنشاء نفسه في النواة.",
          en: "Title from the filename, and content passes through the same core create-command validation.",
        },
        solution: {
          language: "typescript",
          code: 'const selected = await open({\n  filters: [{ name: "Notes", extensions: ["md", "txt"] }],\n});\nif (!selected) return; // إلغاء هادئ\nconst body = await readTextFile(selected);\nconst title = selected.split(/[\\\\/]/).pop() ?? "Imported note";\nawait api.createNote(title, body); // core validation still applies',
          explanation: {
            ar: "حوار وقراءة ثم أمر نواة مُتحقق منه؛ الإضافة تخدم العقد لا تتجاوزه.",
            en: "Dialog and read, then a validated core command; the plugin serves the contract, never bypasses it.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تصدير ملاحظة بحوار حفظ وإشعار اكتمال",
          en: "Exercise 2: export a note via save dialog with a completion notification",
        },
        prompt: {
          ar: "زر تصدير يفتح حوار حفظ، يكتب الملاحظة ملفًا نصيًا، ويرسل إشعار نظام عند الاكتمال إن كان الإذن ممنوحًا، بلا إلحاح إن رُفض.",
          en: "An export button opens a save dialog, writes the note as a text file, and sends a system notification on completion if permission is granted, without nagging if refused.",
        },
        requirements: {
          ar: [
            "حوار حفظ باسم مقترح من عنوان الملاحظة.",
            "كتابة ضمن مسار اختاره المستخدم فقط.",
            "إشعار واحد مهم أو صمت محترم عند رفض الإذن.",
          ],
          en: [
            "A save dialog with a suggested name from the note title.",
            "Writing only within the user-chosen path.",
            "One meaningful notification or respectful silence on refused permission.",
          ],
        },
        hint: {
          ar: "حوار `save` من إضافة `dialog` و`writeTextFile` من `fs` بنطاق المسار المختار.",
          en: "The save dialog from the dialog plugin and writeTextFile from fs scoped to the chosen path.",
        },
        solution: {
          language: "typescript",
          code: 'import { save } from "@tauri-apps/plugin-dialog";\nimport { writeTextFile } from "@tauri-apps/plugin-fs";\n\nconst path = await save({\n  defaultPath: `${note.title}.md`,\n  filters: [{ name: "Markdown", extensions: ["md"] }],\n});\nif (!path) return;\nawait writeTextFile(path, `# ${note.title}\\n\\n${note.body}`);\nif (await isPermissionGranted()) {\n  sendNotification({ title: "Export complete", body: path });\n}',
          explanation: {
            ar: "اختيار مستخدم وكتابة ضيقة وإشعار محترم؛ تدفق سطح مكتب أصيل كامل.",
            en: "User choice, narrow writing, respectful notification; a complete native desktop flow.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نمط الإضافة رباعي دائمًا: تثبيت جانبيها، تسجيل، صلاحية، استدعاء مكتوب.",
      "الحوار اختيار مستخدم صريح إذنًا ضيّقًا لمسار بعينه، يسبق أي نطاق واسع.",
      "نطاق `fs` هو القرار الأمني الحقيقي؛ أضيق مجلد ممكن دائمًا.",
      "الإشعارات قناة ثقة: إذن بتوقيت مفهوم وقليل مهم واحترام رفض.",
      "كل إضافة سطح هجوم يُبرَّر ويُراجَع؛ ما لا تحتاجه لا تثبّته.",
    ],
    takeawaysEn: [
      "The plugin pattern is always fourfold: install both sides, register, permission, typed call.",
      "Dialog user choice is narrow permission for one path, preceding any broad scope.",
      "The fs scope is the real security decision; the narrowest possible folder always.",
      "Notifications are a trust channel: permission at an understandable time, little and important, respecting refusal.",
      "Every plugin is attack surface to justify and review; what you do not need, do not install.",
    ],
    glossary: [
      {
        term: "Plugin",
        definition: {
          ar: "حزمة قدرة نظام بجانب `Rust` وجانب `JavaScript` وصلاحيات معلنة، تُسجَّل في `Builder`.",
          en: "A system-capability package with Rust and JavaScript sides and declared permissions, registered in the Builder.",
        },
      },
      {
        term: "Scope",
        definition: {
          ar: "نطاق مسارات أو موارد مسموحة لصلاحية ما؛ حدودها الفعلية داخل نظام الملفات.",
          en: "The range of paths or resources a permission allows; its actual boundary inside the filesystem.",
        },
      },
      {
        term: "Dialog",
        definition: {
          ar: "حوار نظام أصلي لاختيار ملف أو وجهة حفظ أو تأكيد؛ اختيار المستخدم إذن ضمني ضيّق.",
          en: "A native system dialog for picking a file, save destination, or confirmation; user choice as narrow implicit permission.",
        },
      },
      {
        term: "tauri add",
        definition: {
          ar: "أمر `CLI` يثبّت إضافة بجانبيها ويهيئ أساسها، تاركًا التسجيل والصلاحية قرارين صريحين.",
          en: "The CLI command installing a plugin's both sides and wiring basics, leaving registration and permission as explicit decisions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// tauri-official-plugins-demo.rs — منطق صلاحيات الإضافات
// التشغيل: rustc demo.rs -o demo && ./demo
fn plugin_allowed(capabilities: &[&str], action: &str) -> bool {
    capabilities.contains(&action)  // لا قدرة إلا ما أُعلن صراحة
}

fn main() {
    let granted = ["dialog:open", "notification:send"];
    println!("open dialog: {}", plugin_allowed(&granted, "dialog:open"));
    println!("read any file: {}", plugin_allowed(&granted, "fs:read-all"));
    println!("send notification: {}", plugin_allowed(&granted, "notification:send"));
}
// المخرج المتوقع:
// open dialog: true
// read any file: false
// send notification: true`,
    quiz: [
      {
        questionAr:
          "ثبّتّ إضافة `fs` واستدعيتها فجاء خطأ صلاحية مرفوضة. ما الخطوة المنسية الأرجح؟",
        questionEn:
          "You installed the fs plugin and called it, getting permission denied. What is the likeliest forgotten step?",
        optionsAr: [
          "منح صلاحيتها ونطاقها في ملف `capabilities` للنافذة المقصودة",
          "إعادة تثبيت نظام التشغيل",
          "تغيير إطار الواجهة",
          "زيادة حجم النافذة",
        ],
        optionsEn: [
          "Granting its permission and scope in the target window's capability file",
          "Reinstalling the operating system",
          "Changing the UI framework",
          "Increasing the window size",
        ],
        answer: 0,
        explanationAr:
          "النمط الرباعي: التثبيت وحده لا يمنح قدرة؛ الصلاحية قرار صريح منفصل.",
        explanationEn:
          "The fourfold pattern: installation alone grants no capability; permission is a separate explicit decision.",
      },
      {
        questionAr:
          "تحتاج قراءة ملف يختاره المستخدم مرة واحدة. ما التصميم الأأمن؟",
        questionEn:
          "You need to read a file the user picks once. What is the safest design?",
        optionsAr: [
          "نطاق `fs` يشمل القرص كله لراحة مستقبلية",
          "حوار اختيار أصلي ثم قراءة المسار المختار بعينه، بلا نطاق قرص واسع",
          "أمر نواة يقرأ أي مسار ترسله الواجهة",
          "نسخ الملف يدويًا إلى مجلد التطبيق",
        ],
        optionsEn: [
          "An fs scope covering the whole disk for future convenience",
          "A native picker dialog then reading the chosen path itself, with no broad disk scope",
          "A core command reading any path the UI sends",
          "Manually copying the file into the app folder",
        ],
        answer: 1,
        explanationAr:
          "اختيار المستخدم إذن ضيّق لمسار واحد؛ النطاقات الواسعة لحاجة مثبتة فقط.",
        explanationEn:
          "User choice is narrow permission for one path; broad scopes only for proven need.",
      },
      {
        questionAr:
          "طلب إذن الإشعارات عند أول تشغيل بلا شرح رُفض نهائيًا من أغلب المستخدمين. ما الدرس؟",
        questionEn:
          "Requesting notification permission at first launch without explanation was permanently refused by most users. What is the lesson?",
        optionsAr: [
          "اطلب الإذن كل تشغيل حتى يقبلوا",
          "أرسل إشعارات تسويقية لتعويض الرفض",
          "اطلب عند أول قيمة حقيقية مع شرح، واحترم الرفض بلا إلحاح",
          "الإشعارات لا تحتاج إذنًا في سطح المكتب",
        ],
        optionsEn: [
          "Ask every launch until they accept",
          "Send marketing notifications to compensate",
          "Ask at the first real value with explanation, and respect refusal without nagging",
          "Notifications need no permission on desktop",
        ],
        answer: 2,
        explanationAr:
          "توقيت الطلب وسياقه يحددان قبوله؛ الثقة تُبنى بقيمة واضحة.",
        explanationEn:
          "Request timing and context determine acceptance; trust is built with clear value.",
      },
      {
        questionAr:
          "إضافة مجتمعية مغرية بلا صيانة منذ سنتين وصلاحيات واسعة. ما القرار المهني؟",
        questionEn:
          "A tempting community plugin unmaintained for two years with broad permissions. What is the professional decision?",
        optionsAr: [
          "اعتمادها لأنها توفر وقتًا اليوم",
          "اعتمادها بصلاحياتها الواسعة كما هي",
          "نسخ كودها دون فهمه",
          "رفضها أو عزلها خلف أمر نواة ضيّق بعد مراجعة كودها؛ الصيانة والصلاحيات معيارا اعتماد",
        ],
        optionsEn: [
          "Adopt it because it saves time today",
          "Adopt it with its broad permissions as-is",
          "Copy its code without understanding it",
          "Reject it or isolate it behind a narrow core command after code review; maintenance and permissions are adoption criteria",
        ],
        answer: 3,
        explanationAr:
          "كل إضافة سطح هجوم ومسؤولية صيانة؛ التوفير اليوم قد يكلّف اختراقًا غدًا.",
        explanationEn:
          "Every plugin is attack surface and maintenance responsibility; saving today may cost a breach tomorrow.",
      },
    ],
  },
  {
    slug: "tauri-permissions-capabilities-security",
    titleAr:
      "الصلاحيات و`Capabilities` والأمان: نموذج أقل امتياز يحمي النظام من الواجهة",
    titleEn:
      "Permissions, capabilities, and security: a least-privilege model protecting the system from the UI",
    summaryAr:
      "هذا درس الأمان المركزي في الكورس: نظام `Capabilities` في `Tauri 2` يعلن لكل نافذة صلاحياتها ونطاقاتها، و`ACL` يفرضها عند كل استدعاء، و`CSP` يحمي الواجهة من الحقن، وأوامرك الضيقة تحمي النظام من واجهة مخترقة. نكتب ملفات صلاحيات حقيقية، ونقرأ أخطاء الرفض، وندقق تطبيقًا كاملًا بعيون مهاجم: ما أسوأ ما يستطيع كود واجهة مخترق فعله بهذه الصلاحيات؟ إن كان الجواب مقبولًا فتصميمك سليم.",
    summaryEn:
      "This is the course's central security lesson: Tauri 2's capabilities system declares each window's permissions and scopes, the ACL enforces them at every call, CSP protects the UI from injection, and your narrow commands protect the system from a compromised UI. We write real capability files, read denial errors, and audit a whole app through an attacker's eyes: what is the worst compromised UI code could do with these permissions? If the answer is acceptable, your design is sound.",
    duration: "100 دقيقة",
    source: "https://v2.tauri.app/security/capabilities/",
    prerequisitesAr: [
      "إضافات وأوامر ونوافذ من الدروس السابقة؛ و`CSP` من درس الواجهة.",
      "عقلية مهاجم: افترض الواجهة مخترقة واسأل عن أسوأ أثر ممكن.",
      "استعداد لقراءة وثائق صلاحيات كل إضافة تستخدمها؛ الأسماء دقيقة وتختلف.",
    ],
    prerequisitesEn: [
      "Plugins, commands, and windows from previous lessons; CSP from the frontend lesson.",
      "An attacker mindset: assume the UI is compromised and ask about the worst possible impact.",
      "Readiness to read permission docs for every plugin you use; names are precise and differ.",
    ],
    objectivesAr: [
      "كتابة ملف `capabilities` لنافذة بصلاحيات دقيقة ونطاقات ضيقة ورفض صريح عند الحاجة.",
      "شرح فرض `ACL` عند الاستدعاء وقراءة أخطاء الرفض وتشخيصها.",
      "تدقيق تطبيق بعيون مهاجم وتقليص سطح الهجوم إلى أقل امتياز مقبول.",
      "الجمع بين طبقات الحماية: `CSP` وأوامر ضيقة وصلاحيات ونطاقات وتحقق نواة.",
      "معالجة محتوى بعيد ونوافذ أقل ثقة بعزل كامل عن صلاحيات النظام.",
    ],
    objectivesEn: [
      "Write a capability file for a window with fine permissions, narrow scopes, and explicit denial when needed.",
      "Explain ACL enforcement at call time and read and diagnose denial errors.",
      "Audit an app through an attacker's eyes and shrink attack surface to acceptable least privilege.",
      "Combine protection layers: CSP, narrow commands, permissions, scopes, and core validation.",
      "Handle remote content and least-trusted windows with complete isolation from system permissions.",
    ],
    explanationAr: [
      "ملف `capabilities` إعلان صريح: معرّف للملف، وقائمة نوافذ بمعرّفاتها يطبق عليها، وقائمة صلاحيات بأسماء دقيقة من الإضافات والنواة (`core:default` و`fs:allow-read-text-file` و`dialog:allow-open`…)، وبعضها بكائن يضيف نطاقًا مسموحًا أو مرفوضًا. لا صلاحية ضمنية ولا افتراض ثقة: ما لم يُعلن مرفوض عند الاستدعاء بخطأ واضح. هذا الإعلان قابل للمراجعة في طلب دمج كأي كود أمني، وهو وثيقة سطح هجوم تطبيقك الرسمية.",
      "النطاقات (`Scopes`) تحدد أين تعمل الصلاحية: متغيرات مجلدات معروفة (`$APPDATA` و`$APPCONFIG` و`$DOCUMENT` و`$DOWNLOAD` و`$HOME`) وأنماط مسارات (`**` لما تحت مجلد). صلاحية قراءة بنطاق مجلد تطبيقك قدرة محدودة؛ الصلاحية نفسها بنطاق القرص كله قدرة مختلفة أمنيًا تمامًا رغم تشابه الاسم. راجع النطاق قبل اسم الصلاحية؛ فهو الحد الفعلي بين تطبيق مفيد وباب مفتوح. والرفض الصريح (`deny`) يتغلب على السماح لحماية مسارات حساسة داخل نطاق أوسع عند الضرورة.",
      "الطبقات تتكامل ولا تتعوض: `CSP` يصعّب حقن كود في الواجهة، والصلاحيات تحصر ما يستطيع أي كود واجهة فعله إن حُقن، والأوامر الضيقة المُتحقق منها تحصر منطقك الخاص، والنطاقات تحصر الملفات. إهمال طبقة بحجة أخرى خطأ كلاسيكي: `CSP` قوي مع نطاق قرص كامل يعني حقنًا واحدًا ناجحًا يقرأ كل شيء، وصلاحيات ضيقة مع أمر تنفيذ عام تعني بابًا خلفيًا يلغيها. راجع الطبقات الأربع معًا في كل إصدار.",
      "المحتوى البعيد أخطر ضيف: صفحة ويب بعيدة في نافذة بصلاحيات نظام تعني أن اختراق تلك الصفحة اختراق لجهاز مستخدمك بصلاحياتك. القاعدة لا تتغير: بعيد في متصفح النظام أو نافذة معزولة صفرية الصلاحيات، وروابط خارجية عبر `opener`، وتحديثات واجهة بعيدة محمّلة وقت التشغيل ممنوعة تصميمًا لأنها كود غير مراجع بصلاحيات تطبيقك. وإن احتجت تضمين محتوى خارجي فعلًا فاعزله ووثّق مبرره وراجعه كقرار أمني استثنائي.",
    ],
    explanationEn: [
      "A capability file is an explicit declaration: a file identifier, a list of window labels it applies to, and a list of precisely named permissions from plugins and core (core:default, fs:allow-read-text-file, dialog:allow-open…), some as objects adding an allowed or denied scope. No implicit permission and no assumed trust: what is not declared is denied at call time with a clear error. This declaration is reviewable in a pull request like any security code, and it is your app's official attack-surface document.",
      "Scopes define where a permission operates: known folder variables ($APPDATA, $APPCONFIG, $DOCUMENT, $DOWNLOAD, $HOME) and path patterns (** for under a folder). A read permission scoped to your app folder is a limited capability; the same permission scoped to the whole disk is a completely different security capability despite the similar name. Review the scope before the permission name; it is the actual boundary between a useful app and an open door. Explicit deny overrides allow, protecting sensitive paths inside a broader scope when necessary.",
      "Layers complement, never substitute: CSP makes injecting code into the UI harder, permissions confine what any UI code can do if injected, narrow validated commands confine your own logic, and scopes confine files. Neglecting one layer citing another is a classic error: strong CSP with a whole-disk scope means one successful injection reads everything, and narrow permissions with a general execute command mean a back door cancelling them. Review all four layers together every release.",
      "Remote content is the most dangerous guest: a remote web page in a window with system permissions means compromising that page compromises your user's device with your permissions. The rule never changes: remote in the system browser or a zero-permission isolated window, external links via opener, and remote UI updates loaded at runtime are design-banned because they are unreviewed code with your app's permissions. If you truly must embed external content, isolate it, document its justification, and review it as an exceptional security decision.",
    ],
    sections: [
      {
        title: {
          ar: "ملف صلاحيات نافذة رئيسية ضيّق",
          en: "A narrow main-window capability file",
        },
        paragraphs: {
          ar: [
            "اقرأ الملف كوثيقة أمنية: نافذة واحدة مستهدفة، صلاحيات مسماة بدقة، ونطاق ملفات محصور بمجلد التطبيق. كل سطر قدرة ممنوحة بوعي؛ غياب سطر رفض افتراضي. هكذا تُراجَع ملفات الصلاحيات في طلبات الدمج: سطرًا سطرًا بسؤال «لماذا يحتاج هذا؟».",
            "`core:default` حزمة صلاحيات نواة أساسية معقولة؛ ما فوقها يُضاف باسم دقيق عند حاجة مثبتة لا احتياطًا.",
          ],
          en: [
            "Read the file as a security document: one targeted window, precisely named permissions, and a file scope confined to the app folder. Every line is a consciously granted capability; a missing line is default denial. This is how capability files are reviewed in pull requests: line by line asking 'why is this needed?'.",
            "core:default is a reasonable bundle of basic core permissions; beyond it, add precisely named permissions on proven need, not just in case.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "$schema": "../gen/schemas/desktop-schema.json",\n  "identifier": "main-capability",\n  "description": "Main window: notes UI with narrow file access",\n  "windows": ["main"],\n  "permissions": [\n    "core:default",\n    "dialog:allow-open",\n    "dialog:allow-save",\n    "notification:allow-notify",\n    {\n      "identifier": "fs:allow-read-text-file",\n      "allow": [{ "path": "$APPDATA/notes/**" }]\n    },\n    {\n      "identifier": "fs:allow-write-text-file",\n      "allow": [{ "path": "$APPDATA/notes/**" }]\n    }\n  ]\n}',
          expectedOutput: "النافذة main تستطيع: فتح/حفظ حوار، إشعار،\nوقراءة/كتابة نصوص داخل $APPDATA/notes/** فقط\nأي مسار خارجها ← مرفوض",
          explanation: {
            ar: "نافذة واحدة وصلاحيات مسماة ونطاق مجلد تطبيق فقط؛ وثيقة سطح هجوم قابلة للمراجعة سطرًا سطرًا.",
            en: "One window, named permissions, app-folder scope only; an attack-surface document reviewable line by line.",
          },
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: راجع النطاق قبل اسم الصلاحية",
            en: "Security: review the scope before the permission name",
          },
          body: {
            ar: "صلاحية قراءة بنطاق مجلد تطبيق وصلاحية قراءة بنطاق قرص كامل اسمهما واحد وخطراهما عالمان مختلفان. النطاق هو الحد الفعلي.",
            en: "A read permission scoped to an app folder and one scoped to the whole disk share a name and live in different danger worlds. The scope is the actual boundary.",
          },
        },
      },
      {
        title: {
          ar: "تدقيق بعيون مهاجم: أسوأ أثر ممكن",
          en: "Auditing through an attacker's eyes: worst possible impact",
        },
        paragraphs: {
          ar: [
            "تمرين التدقيق سؤال واحد متكرر: لو اختُرقت الواجهة الآن، ما أسوأ ما يستطيع المهاجم فعله بصلاحياتها وأوامرها ونطاقاتها؟ إن كان الجواب «يقرأ ملاحظات التطبيق ويعرض إشعارًا» فأثر محصور مقبول؛ وإن كان «يقرأ مستندات المستخدم وينفّذ أوامر» فالتصميم فاشل مهما عملت الميزات. أعد السؤال عند كل صلاحية أو أمر أو إضافة جديدة.",
            "وثّق نتيجة التدقيق في مستودعك: سطح الهجوم المعلن ومبرر كل قدرة. مراجع أمني أو متجر أو عميل مؤسسي سيطلبها يومًا، ووجودها علامة نضج.",
          ],
          en: [
            "The audit exercise is one repeated question: if the UI were compromised now, what is the worst the attacker could do with its permissions, commands, and scopes? If the answer is 'read the app's notes and show a notification', impact is acceptably confined; if 'read the user's documents and execute commands', the design fails however well features work. Repeat the question at every new permission, command, or plugin.",
            "Document the audit result in your repo: declared attack surface and justification per capability. A security reviewer, store, or enterprise client will ask one day, and having it signals maturity.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# قائمة تدقيق بعين مهاجم\n# 1. List every command in generate_handler! — narrow? validated?\n# 2. Read capabilities/*.json — each permission justified? scopes narrow?\n# 3. Read CSP — any * or blanket unsafe-inline for scripts?\n# 4. Remote content in privileged windows? External links via opener?\n# 5. Worst case if UI compromised = ? Acceptable? Document it.",
          expectedOutput: "نتيجة التدقيق وثيقة تجيب: كل أمر مبرر ومحقّق؟ كل صلاحية ضيقة؟\nCSP بلا *؟ لا محتوى بعيد في نافذة مميزة؟\nأسوأ أثر عند اختراق الواجهة مكتوب ومقبول صراحة",
          explanation: {
            ar: "خمسة أسئلة تدقيق تحوّل الأمان من شعور إلى وثيقة قابلة للمراجعة والإثبات.",
            en: "Five audit questions turning security from a feeling into a reviewable, provable document.",
          },
        },
        table: {
          title: {
            ar: "طبقات الحماية الأربع وأدوارها",
            en: "The four protection layers and their roles",
          },
          headers: {
            ar: ["الطبقة", "تحمي من", "مثال ضبط", "إهمالها يعني"],
            en: [
              "Layer",
              "Protects against",
              "Example tuning",
              "Neglecting it means",
            ],
          },
          rows: [
            {
              cellsAr: [
                "`CSP`",
                "حقن كود في الواجهة",
                "مصادر مسماة بلا `*`",
                "حقن أسهل لبدء الهجوم",
              ],
              cellsEn: [
                "CSP",
                "Code injection into the UI",
                "Named sources, no *",
                "Easier injection to start an attack",
              ],
            },
            {
              cellsAr: [
                "`Capabilities`",
                "تجاوز الواجهة لصلاحياتها",
                "صلاحيات دقيقة لكل نافذة",
                "قدرات نظام بلا حد معلن",
              ],
              cellsEn: [
                "Capabilities",
                "UI exceeding its permissions",
                "Fine permissions per window",
                "System capabilities with no declared limit",
              ],
            },
            {
              cellsAr: [
                "النطاقات",
                "وصول ملفات واسع",
                "`$APPDATA/notes/**` فقط",
                "قراءة قرص من حقن واحد",
              ],
              cellsEn: [
                "Scopes",
                "Broad file access",
                "$APPDATA/notes/** only",
                "Disk reading from one injection",
              ],
            },
            {
              cellsAr: [
                "أوامر ضيقة مُتحقق منها",
                "إساءة منطقك الخاص",
                "أفعال محددة ومدخلات مفحوصة",
                "باب خلفي يلغي بقية الطبقات",
              ],
              cellsEn: [
                "Narrow validated commands",
                "Abusing your own logic",
                "Specific actions, checked inputs",
                "A back door cancelling other layers",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: صلاحيات احتياطية دين أمني",
            en: "Warning: just-in-case permissions are security debt",
          },
          body: {
            ar: "صلاحية تُمنح «ربما نحتاجها» تبقى سطح هجوم بلا فائدة حتى تُستغل. امنح عند الحاجة المثبتة فقط، واحذف ما توقف استخدامه في كل إصدار.",
            en: "A permission granted 'maybe we need it' remains attack surface without benefit until exploited. Grant only on proven need, and remove what fell out of use every release.",
          },
        },
      },
      {
        title: {
          ar: "أخطاء الرفض: قراءتها وتشخيصها",
          en: "Denial errors: reading and diagnosing them",
        },
        paragraphs: {
          ar: [
            "خطأ رفض صلاحية ليس عطلًا غامضًا بل النظام يعمل: يخبرك أن نافذة ما طلبت قدرة غير معلنة لها. التشخيص ثلاث خطوات: أي نافذة طلبت؟ أي صلاحية باسمها الدقيق؟ هل ملف قدرات تلك النافذة يمنحها بنطاق يشمل المسار المطلوب؟ أصلح بالإعلان الضيّق الصحيح، لا بمنح حزمة واسعة لإسكات الخطأ؛ إسكات أخطاء الصلاحيات بتوسيعها عادة تصنع اختراقات.",
            "في التطوير جرّب الرفض عمدًا: اطلب قدرة غير معلنة وتأكد أن الرفض يحدث وأن واجهتك تعرضه بلطف. نظام حماية لم تختبر رفضه لا تعرف أنه يعمل.",
          ],
          en: [
            "A permission denial error is not a mysterious fault but the system working: it tells you a window requested a capability not declared for it. Diagnosis is three steps: which window requested? Which precisely named permission? Does that window's capability file grant it with a scope covering the requested path? Fix with the correct narrow declaration, not by granting a broad bundle to silence the error; silencing permission errors by widening them is a habit that manufactures breaches.",
            "In development, deliberately trigger denial: request an undeclared capability and confirm denial happens and your UI shows it gracefully. A protection system whose denial you never tested is one you do not know works.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'import { readTextFile } from "@tauri-apps/plugin-fs";\n\ntry {\n  // خارج نطاق معلن -> رفض ACL، بتصميم.\n  await readTextFile("/home/sara/Documents/secret.txt");\n} catch (error) {\n  // اعرض رسالة هادئة؛ سجّل رفضًا لمسار تدقيقك.\n  console.warn("permission denied (expected outside scope):", error);\n}',
          explanation: {
            ar: "رفض خارج النطاق سلوك صحيح يُعرض بلطف ويُسجَّل للتدقيق، لا يُسكَت بتوسيع الصلاحية.",
            en: "Denial outside scope is correct behavior, shown gracefully and logged for audit, never silenced by widening permission.",
          },
          expectedOutput: "permission denied (expected outside scope)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر الرفض كما تختبر النجاح",
            en: "Tip: test denial as you test success",
          },
          body: {
            ar: "لكل صلاحية تمنحها اختبار رفض خارج نطاقها؛ حماية غير مختبرة الرفض افتراض لا ضمان.",
            en: "For every permission you grant, a denial test outside its scope; untested-denial protection is an assumption, not a guarantee.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "فخ أمني: منح `fs:default` الواسع لإسكات خطأ",
          en: "Security trap: granting broad fs:default to silence an error",
        },
        body: {
          ar: "الحزم الواسعة تمنح أكثر مما تحتاج بكثير. شخّص الرفض وامنح الصلاحية الدقيقة بنطاقها الضيّق فقط.",
          en: "Broad bundles grant far more than you need. Diagnose the denial and grant only the precise permission with its narrow scope.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: محتوى بعيد في نافذة مميزة",
          en: "Security trap: remote content in a privileged window",
        },
        body: {
          ar: "صفحة بعيدة مخترقة ترث صلاحيات نافذتك كلها. بعيد في متصفح نظام أو نافذة صفرية الصلاحيات دائمًا.",
          en: "A compromised remote page inherits all your window's permissions. Remote always in the system browser or a zero-permission window.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: صلاحيات كل النوافذ في ملف واحد واسع",
          en: "Trap: all windows' permissions in one broad file",
        },
        body: {
          ar: "ملف واحد يستهدف كل النوافذ يلغي عزل الأدوار. ملف لكل دور نافذة بأقل امتياز يحتاجه.",
          en: "One file targeting all windows cancels role isolation. A file per window role with its least needed privilege.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: اكتب قدرات نافذة معاينة صفرية النظام",
          en: "Exercise 1: write zero-system capabilities for a preview window",
        },
        prompt: {
          ar: "نافذة معاينة تعرض محتوى مستخدم: اكتب ملف قدراتها بأقل ما يمكن، وبرّر كل سطر، واختبر رفض طلب ملف منها.",
          en: "A preview window displaying user content: write its capability file with the least possible, justify every line, and test denial of a file request from it.",
        },
        requirements: {
          ar: [
            "لا صلاحيات ملفات أو حوار أو إشعار في الملف.",
            "تبرير مكتوب لكل صلاحية متبقية مهما صغُرت.",
            "اختبار رفض فعلي موثق النتيجة.",
          ],
          en: [
            "No file, dialog, or notification permissions in the file.",
            "Written justification for every remaining permission however small.",
            "An actual denial test with documented result.",
          ],
        },
        hint: {
          ar: "ابدأ من ملف فارغ الصلاحيات تقريبًا وأضف فقط ما ينكسر بدونه فعلًا.",
          en: "Start from a nearly empty-permission file and add only what actually breaks without it.",
        },
        solution: {
          language: "json",
          code: '{\n  "identifier": "preview-capability",\n  "description": "Preview: untrusted user content, display only",\n  "windows": ["preview"],\n  "permissions": ["core:default"]\n}',
          explanation: {
            ar: "أقل امتياز لأقل ثقة، ورفض مختبر يثبت العزل لا يفترضه.",
            en: "Least privilege for least trust, with tested denial proving isolation rather than assuming it.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: دقق تطبيق ملاحظاتك بعيون مهاجم",
          en: "Exercise 2: audit your notes app through an attacker's eyes",
        },
        prompt: {
          ar: "طبّق قائمة التدقيق الخماسية على مشروعك، وثّق أسوأ أثر لو اختُرقت الواجهة، وقلّص قدرة واحدة على الأقل بناء على النتيجة.",
          en: "Apply the five-question audit checklist to your project, document the worst impact if the UI were compromised, and shrink at least one capability based on the result.",
        },
        requirements: {
          ar: [
            "قائمة أوامر وصلاحيات ونطاقات مقروءة ومحكوم عليها كتابة.",
            "أسوأ أثر مصاغ بجملة صريحة مقبولة أو مرفوضة.",
            "تقليص فعلي واحد على الأقل مع إعادة اختبار ميزاته.",
          ],
          en: [
            "Command, permission, and scope lists read and judged in writing.",
            "Worst impact stated in one explicit acceptable-or-not sentence.",
            "At least one actual shrink with its features retested.",
          ],
        },
        hint: {
          ar: "اسأل عن كل قدرة: ماذا يكسب المهاجم منها؟ إن لم تبررها ميزة حقيقية فاحذفها.",
          en: "Ask of every capability: what does the attacker gain from it? If no real feature justifies it, remove it.",
        },
        solution: {
          language: "text",
          code: "Audit: 3 narrow commands (validated); dialog open/save;\nfs read/write scoped to $APPDATA/notes/** only; CSP named sources.\nWorst case if UI compromised: read/write app notes + notifications.\nVerdict: acceptable. Shrunk: removed unused clipboard permission.",
          explanation: {
            ar: "تدقيق موثق وأثر محصور وتقليص فعلي؛ أمان يُثبت لا يُدّعى.",
            en: "A documented audit, confined impact, and an actual shrink; security proven, not claimed.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`Capabilities` إعلان صريح لكل نافذة: ما لم يُعلن مرفوض عند الاستدعاء بفرض `ACL`.",
      "النطاق هو الحد الأمني الفعلي؛ صلاحية واحدة بنطاقين مختلفين خطران مختلفان.",
      "الطبقات الأربع — `CSP` وصلاحيات ونطاقات وأوامر ضيقة — تتكامل ولا تتعوض.",
      "المحتوى البعيد لا يدخل نافذة مميزة أبدًا؛ عزل صفرِي الصلاحيات أو متصفح نظام.",
      "تدقيق المهاجم سؤال متكرر عند كل قدرة جديدة، ونتيجته وثيقة في مستودعك.",
    ],
    takeawaysEn: [
      "Capabilities are an explicit per-window declaration: undeclared means denied at call time by ACL enforcement.",
      "Scope is the actual security boundary; one permission with two scopes is two different dangers.",
      "The four layers—CSP, permissions, scopes, narrow commands—complement and never substitute.",
      "Remote content never enters a privileged window; zero-permission isolation or the system browser.",
      "The attacker audit is a repeated question at every new capability, its result a document in your repo.",
    ],
    glossary: [
      {
        term: "Capability",
        definition: {
          ar: "ملف إعلان صلاحيات نافذة أو نوافذ بأسماء دقيقة ونطاقات؛ وثيقة سطح الهجوم الرسمية.",
          en: "A declaration file of a window's precisely named permissions and scopes; the official attack-surface document.",
        },
      },
      {
        term: "ACL",
        definition: {
          ar: "قائمة تحكم بالوصول تفرض الصلاحيات المعلنة عند كل استدعاء من الواجهة إلى النواة.",
          en: "Access control list enforcing declared permissions at every UI-to-core call.",
        },
      },
      {
        term: "Least privilege",
        definition: {
          ar: "أقل امتياز: منح الحد الأدنى اللازم فقط لكل نافذة وأمر وإضافة.",
          en: "Granting only the minimum necessary to every window, command, and plugin.",
        },
      },
      {
        term: "Attack surface",
        definition: {
          ar: "سطح الهجوم: مجموع القدرات والمداخل التي يستطيع مهاجم الوصول إليها وإساءتها.",
          en: "The sum of capabilities and entry points an attacker can reach and abuse.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// tauri-permissions-capabilities-security-demo.rs — أقل امتياز
// التشغيل: rustc demo.rs -o demo && ./demo
fn normalize(path: &str) -> String {
    // طبّع المسار أولًا حتى لا يخدعك ../ : أزل المقاطع الراجعة
    let mut parts: Vec<&str> = vec![];
    for part in path.split('/') {
        match part {
            "" | "." => {}
            ".." => { parts.pop(); }
            other => parts.push(other),
        }
    }
    format!("/{}", parts.join("/"))
}

fn scope_allows(scope: &[&str], path: &str) -> bool {
    // النطاق قائمة مسارات مسموحة صراحة؛ ما عداها مرفوض افتراضيًا
    let normalized = normalize(path);
    scope.iter().any(|allowed| normalized.starts_with(&normalize(allowed)))
}

fn main() {
    let scope = ["/home/user/Documents/notes/"];
    println!("inside scope: {}", scope_allows(&scope, "/home/user/Documents/notes/a.txt"));
    println!("outside scope: {}", scope_allows(&scope, "/etc/passwd"));
    println!("traversal attempt: {}", scope_allows(&scope, "/home/user/Documents/notes/../../secret"));
}
// المخرج المتوقع:
// inside scope: true
// outside scope: false
// traversal attempt: false`,
    quiz: [
      {
        questionAr:
          "واجهة مخترقة في تطبيق بنطاق ملفات `$APPDATA/notes/**` فقط. ما أسوأ أثر ملفات متوقع؟",
        questionEn:
          "A compromised UI in an app scoped to $APPDATA/notes/** only. What is the worst expected file impact?",
        optionsAr: [
          "قراءة القرص كاملًا فورًا",
          "قراءة وكتابة ملاحظات التطبيق داخل مجلدها، لا مستندات المستخدم كلها",
          "تنفيذ أوامر نظام بصلاحيات مدير",
          "حذف نظام التشغيل",
        ],
        optionsEn: [
          "Reading the whole disk immediately",
          "Reading and writing the app's notes inside their folder, not all the user's documents",
          "Executing system commands as admin",
          "Deleting the operating system",
        ],
        answer: 1,
        explanationAr: "النطاق الضيّق يحصر الأثر؛ هذا هو معنى أقل امتياز عمليًا.",
        explanationEn:
          "The narrow scope confines impact; that is least privilege in practice.",
      },
      {
        questionAr:
          "خطأ رفض صلاحية عند قراءة ملف خارج النطاق المعلن. ما التصرف الصحيح؟",
        questionEn:
          "A permission denial reading a file outside the declared scope. What is the correct behavior?",
        optionsAr: [
          "منح حزمة صلاحيات واسعة لإسكات الخطأ",
          "تعطيل نظام الصلاحيات في التطوير نهائيًا",
          "اعتباره النظام يعمل؛ شخّص النافذة والصلاحية والنطاق وامنح الضيّق الصحيح إن لزم",
          "نقل القراءة إلى الواجهة مباشرة",
        ],
        optionsEn: [
          "Grant a broad permission bundle to silence the error",
          "Disable the permission system in development permanently",
          "Treat it as the system working; diagnose window, permission, and scope, granting the correct narrow one if needed",
          "Move reading directly into the UI",
        ],
        answer: 2,
        explanationAr: "الرفض حماية تعمل؛ إسكاته بالتوسيع عادة تصنع اختراقات.",
        explanationEn:
          "Denial is protection working; silencing it by widening manufactures breaches.",
      },
      {
        questionAr:
          "صفحة مساعدة بعيدة تريد تضمينها داخل نافذة رئيسية بصلاحيات كاملة. ما الحكم؟",
        questionEn:
          "You want to embed a remote help page inside the main window with full permissions. What is the verdict?",
        optionsAr: [
          "مقبول إن كانت الصفحة من نطاقك اليوم",
          "مقبول مع `CSP` قوي وحده",
          "مقبول إن أخفيت شريط العنوان",
          "مرفوض تصميمًا: متصفح نظام أو نافذة معزولة صفرية الصلاحيات",
        ],
        optionsEn: [
          "Acceptable if the page is from your domain today",
          "Acceptable with strong CSP alone",
          "Acceptable if you hide the address bar",
          "Design-rejected: system browser or a zero-permission isolated window",
        ],
        answer: 3,
        explanationAr:
          "اختراق الصفحة البعيدة يرث صلاحيات النافذة؛ العزل الكامل هو الحل.",
        explanationEn:
          "Compromising the remote page inherits the window's permissions; complete isolation is the solution.",
      },
      {
        questionAr:
          "صلاحية ممنوحة احتياطًا منذ الإصدار الأول ولا تستخدمها أي ميزة. ما القرار في الإصدار التالي؟",
        questionEn:
          "A permission granted just-in-case since version one, used by no feature. What is the decision next release?",
        optionsAr: [
          "حذفها؛ سطح هجوم بلا فائدة دين أمني يُسدد بالحذف",
          "إبقاؤها فقد تحتاجها يومًا",
          "توسيع نطاقها احتياطًا أكبر",
          "نقلها لنافذة أخرى",
        ],
        optionsEn: [
          "Remove it; attack surface without benefit is security debt repaid by removal",
          "Keep it, you might need it someday",
          "Widen its scope as bigger insurance",
          "Move it to another window",
        ],
        answer: 0,
        explanationAr:
          "أقل امتياز عملية مستمرة: منح عند الحاجة وحذف عند زوالها.",
        explanationEn:
          "Least privilege is continuous: grant on need, remove when need ends.",
      },
    ],
  },
];
