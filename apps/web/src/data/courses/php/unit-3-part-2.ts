import type { CourseLesson } from "@/data/course-types";

export const phpUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "php-queues-workers-async",
    titleAr: "طوابير وعمال و`Async`: عمل خلفي ومهام مجدولة وألياف بلا حجب طلب",
    titleEn:
      "Queues, workers, and async: background work, scheduled tasks, and fibers without blocking requests",
    summaryAr:
      "تجاوز حدود طلب قصير بوعي: طوابير مهام (`Queues`) تنقل بريدًا ومعالجة ملفات لعمال `CLI` طويلين، وإعادة محاولة بتراجع ومهام ميتة، وجدولة (`Cron`) دورية، وألياف (`Fibers`) وتزامن تعاوني داخل عملية، وخوادم طويلة (`Swoole`/`RoadRunner`) متى تغير نموذج فعلًا. طلب سريع يستجيب وعمل بطيء يكمل خلفيًا بموثوقية قابلة مراقبة.",
    summaryEn:
      "Consciously exceeding short-request limits: job queues moving mail and file processing to long-running CLI workers, retry with backoff and dead-letter handling, periodic cron scheduling, fibers and cooperative concurrency inside a process, and long-running servers (Swoole/RoadRunner) when the model truly changes. A fast request responds while slow work completes in the background with monitorable reliability.",
    duration: "85 دقيقة",
    source: "https://www.php.net/manual/en/book.pcntl.php",
    prerequisitesAr: [
      "أداء وكاش ونموذج طلب قصير.",
      "استثناءات ومعاملات و`PDO` وحقن حدود.",
      "طرفية وعمليات `CLI` طويلة.",
    ],
    prerequisitesEn: [
      "Performance, cache, and the short-request model.",
      "Exceptions, transactions, PDO, and boundary injection.",
      "Terminal and long-running CLI processes.",
    ],
    objectivesAr: [
      "دفع عمل بطيء لطابور مهام بدل حجب طلب مستخدم.",
      "بناء عامل `CLI` يستهلك مهام بموثوقية وإقرار إتمام.",
      "إعادة محاولة بتراجع أسي ومهام ميتة وتنبيه فشل.",
      "جدولة دورية `Cron` بقفل منع تداخل ومهام ذرية.",
      "فهم ألياف وخوادم طويلة ومتى تغير نموذج تنفيذ.",
    ],
    objectivesEn: [
      "Push slow work to a job queue instead of blocking a user request.",
      "Build a CLI worker consuming jobs reliably with completion acknowledgement.",
      "Retry with exponential backoff, dead-letter handling, and failure alerts.",
      "Periodic cron scheduling with overlap locks and atomic tasks.",
      "Understand fibers and long-running servers and when they change the execution model.",
    ],
    explanationAr: [
      "عمل بطيء داخل طلب — بريد وصور وتقارير ونداءات خارجية — يجعل مستخدمًا ينتظر وعامل `FPM` محجوزًا. طابور مهام يفصل: طلب يحفظ مهمة صغيرة موصوفة (`SendWelcomeEmail` بمعرّف مستخدم) ويستجيب فورًا، وعامل `CLI` طويل يستهلك وينفذ ويسجل. مخزن طابور قاعدة بيانات بداية بسيطة أو `Redis` إنتاجيًا، ومهمة قابلة تسلسل ببيانات لا إغلاقات حية.",
      "موثوقية عامل تصميم: إقرار إتمام بعد نجاح فقط، فانهيار منتصف مهمة يعيدها لاستهلاك آخر؛ ومن هنا مهام ذرية التكرار (`Idempotent`) تنفذ مرتين بأثر مرة — مفتاح فريد أو فحص حالة قبل إرسال. إعادة محاولة بتراجع أسي (`Backoff`) لفشل عابر، وحد محاولات ينقل لمهام ميتة (`Dead Letter`) بتنبيه وفحص يدوي، لا حلقة فشل لا نهائية تخنق طابورًا.",
      "جدولة دورية (`Cron`) تشغل مهام زمنية: تقارير ليلية وتنظيف جلسات وتذكيرات. قفل منع تداخل يمنع نسختين متزامنتين عند بطء تشغيل، ومهام ذرية تكرار تحمي إعادة تشغيل، وسجلات بداية ونهاية وفشل تنبه غياب تشغيل متوقع. مجدول إطار يوحد تعريفًا في كود، ونظام تشغيل يشغل نابضًا دقيقًا واحدًا.",
      "ألياف (`Fibers`) في `PHP 8.1+` تزامن تعاوني: وحدات تنفيذ تتوقف وتستأنف عند انتظار إدخال وإخراج داخل عملية واحدة، أساس مكتبات `async` حديثة. خوادم طويلة (`Swoole` و`RoadRunner` و`FrankenPHP`) تبقي تطبيقًا محملًا بين طلبات فتلغي تهيئة متكررة وتدعم زمنًا حقيقيًا، مقابل حالة مشتركة يجب حذرها وتسرب ذاكرة يراقب. تغيير نموذج قرار قياس وحاجة، لا موضة.",
    ],
    explanationEn: [
      "Slow work inside a request—mail, images, reports, external calls—makes the user wait and blocks an FPM worker. A job queue separates: the request stores a small described job (SendWelcomeEmail with a user id) and responds immediately; a long-running CLI worker consumes, executes, and logs. Queue storage is a database for a simple start or Redis in production, and a job is serializable data, not live closures.",
      "Worker reliability is design: acknowledgement only after success, so a mid-job crash returns it for another consumption; hence idempotent jobs executing twice with once effect—a unique key or state check before sending. Retry with exponential backoff for transient failure, and an attempt limit moving to dead-letter with alert and manual inspection, not an infinite failure loop choking the queue.",
      "Periodic cron scheduling runs time-based tasks: nightly reports, session cleanup, reminders. An overlap lock prevents two concurrent instances when a run is slow, idempotent tasks protect reruns, and start/end/failure logs alert on missing expected runs. A framework scheduler unifies definition in code; the operating system runs one minute heartbeat.",
      "Fibers in PHP 8.1+ are cooperative concurrency: execution units suspending and resuming at I/O waits inside one process, the basis of modern async libraries. Long-running servers (Swoole, RoadRunner, FrankenPHP) keep the app loaded between requests, eliminating repeated bootstrap and supporting real-time, in exchange for shared state to guard and memory leaks to monitor. Changing the model is a measurement and need decision, not fashion.",
    ],
    sections: [
      {
        title: {
          ar: "طابور مهام وعامل موثوق",
          en: "A job queue and a reliable worker",
        },
        paragraphs: {
          ar: [
            "طابور مصغر بمهام موصوفة وعامل يستهلك ويقر بعد نجاح؛ فشل يعيد محاولة بحد ثم مهام ميتة. إنتاجيًا مخزن `Redis` أو قاعدة وعامل مشرف يعيد تشغيل عند انهيار.",
            "مهمة بيانات صغيرة بمعرفات، لا كائنات حية أو أسرار زائدة تنتظر في طابور.",
          ],
          en: [
            "A miniature queue with described jobs and a worker consuming and acknowledging after success; failure retries to a limit then dead-letters. In production, Redis or database storage and a supervisor restarting on crash.",
            "A job is small data with ids, not live objects or excess secrets waiting in a queue.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\nfinal class JobQueue\n{\n    /** @var array<array{type: string, payload: array, attempts: int}> */\n    private array $jobs = [];\n    /** @var array<array{type: string, payload: array, attempts: int}> */\n    public array $deadLetter = [];\n\n    public function push(string $type, array $payload): void\n    {\n        $this->jobs[] = ['type' => $type, 'payload' => $payload, 'attempts' => 0];\n    }\n\n    public function work(callable $handler, int $maxAttempts = 3): void\n    {\n        while ($this->jobs !== []) {\n            $job = array_shift($this->jobs);\n            try {\n                $handler($job['type'], $job['payload']);\n                echo \"Done: {$job['type']}\", PHP_EOL;\n            } catch (Throwable) {\n                $job['attempts']++;\n                if ($job['attempts'] >= $maxAttempts) {\n                    $this->deadLetter[] = $job;\n                    echo \"Dead-lettered: {$job['type']} after {$job['attempts']} attempts\", PHP_EOL;\n                } else {\n                    echo \"Retry {$job['attempts']}: {$job['type']}\", PHP_EOL;\n                    $this->jobs[] = $job;\n                }\n            }\n        }\n    }\n}\n\n$queue = new JobQueue();\n$queue->push('send_welcome_email', ['user_id' => 42]);\n$queue->push('resize_image', ['image_id' => 7]);\n\n$queue->work(function (string $type, array $payload): void {\n    if ($type === 'resize_image') {\n        throw new RuntimeException('Simulated transient failure.');\n    }\n});\n\necho 'Dead letter count: ', count($queue->deadLetter), PHP_EOL;",
          explanation: {
            ar: "إقرار بعد نجاح وإعادة محدودة ومهام ميتة منبهة.",
            en: "Acknowledgement after success, bounded retry, alerted dead letters.",
          },
          expectedOutput:
            "Done: send_welcome_email\nRetry 1: resize_image\nRetry 2: resize_image\nDead-lettered: resize_image after 3 attempts\nDead letter count: 1",
        },
        table: {
          title: {
            ar: "قرار: عمل داخل طلب أم طابور؟",
            en: "Decision: work in request or queue?",
          },
          headers: {
            ar: ["العمل", "المكان", "السبب"],
            en: ["Work", "Place", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "حفظ أساسي وتأكيد فوري",
                "داخل طلب بمعاملة",
                "مستخدم يحتاج نتيجة حاسمة",
              ],
              cellsEn: [
                "Essential save and immediate confirmation",
                "In request with transaction",
                "User needs a decisive result",
              ],
            },
            {
              cellsAr: [
                "بريد وإشعارات وصور وتقارير",
                "طابور خلفي",
                "بطيء ولا يحتاج انتظارًا",
              ],
              cellsEn: [
                "Mail, notifications, images, reports",
                "Background queue",
                "Slow and needs no waiting",
              ],
            },
            {
              cellsAr: [
                "تنظيف وتذكير دوري",
                "جدولة `Cron`",
                "زمني لا مرتبط طلبًا",
              ],
              cellsEn: [
                "Periodic cleanup and reminders",
                "Cron scheduling",
                "Time-based, not request-bound",
              ],
            },
            {
              cellsAr: [
                "زمن حقيقي واتصالات مستمرة",
                "خادم طويل أو خدمة منفصلة",
                "نموذج طلب قصير لا يحمله",
              ],
              cellsEn: [
                "Real-time and persistent connections",
                "Long server or separate service",
                "Short-request model cannot carry it",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مهمة غير ذرية تكرار ترسل مرتين",
            en: "Warning: a non-idempotent job sends twice",
          },
          body: {
            ar: "انهيار بعد إرسال قبل إقرار يعيد مهمة؛ مفتاح فريد أو فحص حالة يجعل تكرارًا بلا أثر مضاعف.",
            en: "A crash after sending before acknowledgement repeats the job; a unique key or state check makes repetition without double effect.",
          },
        },
      },
      {
        title: {
          ar: "جدولة بقفل منع تداخل",
          en: "Scheduling with an overlap lock",
        },
        paragraphs: {
          ar: [
            "مهمة دورية تقتني قفلًا قبل عمل وتحرره بعده؛ تشغيل متداخل ينسحب بهدوء بدل إفساد بيانات بعمل مزدوج. إنتاجيًا قفل ملف أو `Redis` موزع بحسب عدد خوادم.",
            "سجل بداية ونهاية وفشل وغياب تشغيل متوقع تنبيهات تشغيل أساسية.",
          ],
          en: [
            "A periodic task acquiring a lock before work and releasing after; an overlapping run withdraws quietly instead of corrupting data with double work. In production, a file lock or distributed Redis lock by server count.",
            "Start, end, failure, and missing-expected-run logs are essential operational alerts.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\nfunction runScheduled(string $name, callable $task, array &$locks): string\n{\n    if (isset($locks[$name])) {\n        return \"{$name}: skipped (already running)\";\n    }\n    $locks[$name] = true;\n    try {\n        $task();\n        return \"{$name}: completed\";\n    } finally {\n        unset($locks[$name]);\n    }\n}\n\n$locks = [];\necho runScheduled('nightly-report', fn() => null, $locks), PHP_EOL;\n\n$locks['cleanup'] = true; // حاكِ تشغيلًا سابقًا بطيئًا ما زال يحتجز قفلًا\necho runScheduled('cleanup', fn() => null, $locks), PHP_EOL;\n\necho 'Backoff seconds for attempts 1..4: ';\nforeach ([1, 2, 3, 4] as $attempt) {\n    echo (2 ** $attempt), $attempt < 4 ? ', ' : PHP_EOL;\n}",
          explanation: {
            ar: "قفل تداخل وتراجع أسي: جدولة وإعادة بلا فوضى.",
            en: "Overlap lock and exponential backoff: scheduling and retry without chaos.",
          },
          expectedOutput:
            "nightly-report: completed\ncleanup: skipped (already running)\nBackoff seconds for attempts 1..4: 2, 4, 8, 16",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مهمة مجدولة ذرية تكرار دائمًا",
            en: "Tip: scheduled tasks are always idempotent",
          },
          body: {
            ar: "إعادة تشغيل يدوية بعد فشل يجب ألا تضاعف أثرًا؛ فحص حالة ومفاتيح فريدة تصميم أساسي.",
            en: "Manual rerun after failure must not double effect; state checks and unique keys are basic design.",
          },
        },
      },
      {
        title: {
          ar: "ألياف تزامن تعاوني",
          en: "Fibers: cooperative concurrency",
        },
        paragraphs: {
          ar: [
            "ليف يتوقف عند انتظار ويستأنف بقيمة، فيتداخل عملان في عملية واحدة دون خيوط. مكتبات `async` تبني حلقات أحداث فوق ألياف لطلبات شبكة متزامنة.",
            "تزامن تعاوني لا توازي معالجات؛ حساب مكثف يحجب حلقة ويحتاج عملية أو عاملًا منفصلًا.",
          ],
          en: [
            "A fiber suspends at a wait and resumes with a value, interleaving two works in one process without threads. Async libraries build event loops over fibers for concurrent network requests.",
            "Cooperative concurrency is not CPU parallelism; intensive computation blocks the loop and needs a separate process or worker.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\n$fiber = new Fiber(function (): void {\n    $received = Fiber::suspend('waiting for data');\n    echo \"Fiber resumed with: {$received}\", PHP_EOL;\n    Fiber::suspend('waiting again');\n    echo 'Fiber finished.', PHP_EOL;\n});\n\necho 'Main: ', $fiber->start(), PHP_EOL;\necho 'Main doing other work...', PHP_EOL;\necho 'Main: ', $fiber->resume('payload-1'), PHP_EOL;\n$fiber->resume();\necho 'Fiber terminated: ', $fiber->isTerminated() ? 'yes' : 'no', PHP_EOL;",
          explanation: {
            ar: "توقف واستئناف تعاوني داخل عملية واحدة بلا خيوط.",
            en: "Cooperative suspend and resume inside one process without threads.",
          },
          expectedOutput:
            "Main: waiting for data\nMain doing other work...\nMain: Fiber resumed with: payload-1\nwaiting again\nFiber finished.\nFiber terminated: yes",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: خادم طويل قرار قياس",
            en: "Note: a long-running server is a measurement decision",
          },
          body: {
            ar: "`Swoole` و`RoadRunner` يلغيان تهيئة متكررة ويدعمان زمنًا حقيقيًا مقابل حالة مشتركة وتسرب يراقب؛ حاجة مقاسة تبرر تغيير نموذج.",
            en: "Swoole and RoadRunner eliminate repeated bootstrap and support real-time in exchange for shared state and monitored leaks; measured need justifies changing the model.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: عمل بطيء داخل طلب",
          en: "Mistake: slow work inside a request",
        },
        body: {
          ar: "مستخدم ينتظر وعامل محجوز؛ طابور خلفي لبريد وصور وتقارير.",
          en: "User waits and a worker blocks; background queue for mail, images, reports.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة محاولة لا نهائية",
          en: "Mistake: infinite retry",
        },
        body: {
          ar: "مهمة فاسدة تخنق طابورًا؛ تراجع أسي وحد ومهام ميتة منبهة.",
          en: "A corrupt job chokes the queue; exponential backoff, limit, alerted dead letters.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مهمة غير ذرية تكرار",
          en: "Mistake: a non-idempotent job",
        },
        body: {
          ar: "تكرار بعد انهيار يضاعف أثرًا؛ مفاتيح فريدة وفحص حالة.",
          en: "Repetition after a crash doubles effect; unique keys and state checks.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مهمة بريد ذرية تكرار",
          en: "Exercise: an idempotent mail job",
        },
        prompt: {
          ar: "حاكِ مهمة بريد بمفتاح فريد في مجموعة مرسلة: تنفيذان بالمفتاح نفسه يرسلان مرة واحدة فقط.",
          en: "Simulate a mail job with a unique key in a sent set: two executions with the same key send only once.",
        },
        requirements: {
          ar: ["فحص مفتاح قبل إرسال وتسجيل بعده."],
          en: ["Key check before sending and recording after."],
        },
        hint: {
          ar: "مجموعة مفاتيح مرسلة تحاكي قيدًا فريدًا في قاعدة.",
          en: "A sent-keys set simulates a unique database constraint.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\n$sentKeys = [];\n\nfunction sendWelcomeOnce(array &$sentKeys, string $key, string $email): string\n{\n    if (isset($sentKeys[$key])) {\n        return \"Skipped duplicate for {$email}\";\n    }\n    $sentKeys[$key] = true;\n    return \"Welcome sent to {$email}\";\n}\n\necho sendWelcomeOnce($sentKeys, 'welcome-user-42', 'sara@example.com'), PHP_EOL;\necho sendWelcomeOnce($sentKeys, 'welcome-user-42', 'sara@example.com'), PHP_EOL;",
          explanation: {
            ar: "مفتاح فريد يجعل تكرار مهمة بلا أثر مضاعف.",
            en: "A unique key makes job repetition without double effect.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تراجع أسي مع سقف",
          en: "Exercise: exponential backoff with a cap",
        },
        prompt: {
          ar: "اكتب دالة تأخير إعادة محاولة أسي بسقف أقصى واطبع محاولات 1 إلى 6.",
          en: "Write an exponential retry-delay function with a maximum cap and print attempts 1 to 6.",
        },
        requirements: {
          ar: ["سقف يمنع تأخيرًا عبثيًا طويلًا."],
          en: ["A cap preventing absurdly long delay."],
        },
        hint: {
          ar: "`min(cap, base * 2^attempt)` صيغة مباشرة.",
          en: "min(cap, base * 2^attempt) is the direct formula.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\nfunction backoffSeconds(int $attempt, int $base = 2, int $cap = 60): int\n{\n    return min($cap, $base * (2 ** $attempt));\n}\n\nforeach (range(1, 6) as $attempt) {\n    echo \"Attempt {$attempt}: wait \", backoffSeconds($attempt), 's', PHP_EOL;\n}",
          explanation: {
            ar: "تراجع متصاعد بسقف يوازن تعافي خدمة وسرعة إنجاز.",
            en: "Rising backoff with a cap balancing service recovery and completion speed.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عمل بطيء لطابور وعامل `CLI` لا حجب طلب.",
      "إقرار بعد نجاح ومهام ذرية تكرار بمفاتيح فريدة.",
      "تراجع أسي وحد محاولات ومهام ميتة منبهة.",
      "جدولة بقفل تداخل وذرية وسجلات غياب.",
      "ألياف تعاون وخادم طويل قرار حاجة مقاسة.",
    ],
    takeawaysEn: [
      "Slow work to a queue and CLI worker, not request blocking.",
      "Acknowledgement after success and idempotent jobs with unique keys.",
      "Exponential backoff, attempt limits, alerted dead letters.",
      "Scheduling with overlap locks, idempotence, absence logs.",
      "Fibers are cooperation; a long server is a measured-need decision.",
    ],
    glossary: [
      {
        term: "Job Queue",
        definition: {
          ar: "طابور مهام موصوفة يستهلكها عمال خلفيون بموثوقية.",
          en: "A queue of described jobs consumed reliably by background workers.",
        },
      },
      {
        term: "Idempotent",
        definition: {
          ar: "عملية تكرارها بأثر مرة واحدة بفضل مفتاح أو فحص حالة.",
          en: "An operation whose repetition has once effect via key or state check.",
        },
      },
      {
        term: "Dead Letter",
        definition: {
          ar: "مهام استنفدت محاولات تنتظر فحصًا وتنبيهًا يدويًا.",
          en: "Jobs exhausting attempts awaiting manual inspection and alert.",
        },
      },
      {
        term: "Backoff",
        definition: {
          ar: "تأخير إعادة محاولة متصاعد يمنح خدمة فاشلة تعافيًا.",
          en: "Rising retry delay granting a failing service recovery.",
        },
      },
      {
        term: "Fiber",
        definition: {
          ar: "وحدة تنفيذ تعاونية تتوقف وتستأنف داخل عملية.",
          en: "A cooperative execution unit suspending and resuming inside a process.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// أكاديمية سند — عرض كورس PHP: طلب سريع، عمل خلفية.\n$jobs = ['send_welcome_email', 'resize_avatar', 'generate_report'];\n\necho 'Request responded in 40 ms; queued jobs:', PHP_EOL;\nforeach ($jobs as $job) {\n    echo \" - {$job}\", PHP_EOL;\n}\necho 'Worker processes them reliably in the background.', PHP_EOL;",
    quiz: [
      {
        questionAr:
          "تسجيل مستخدم ينتظر إرسال بريد ومعالجة صورة داخل طلب فيتأخر ثواني. إعادة تصميم؟",
        questionEn:
          "User registration waits for mail sending and image processing inside the request, delaying seconds. The redesign?",
        optionsAr: [
          "خادم أضخم فقط",
          "حذف بريد ترحيب",
          "حفظ أساسي واستجابة فورية ودفع بريد وصورة لطابور خلفي",
          "تنفيذ متوازٍ داخل طلب بلا طابور",
        ],
        optionsEn: [
          "Only a bigger server",
          "Deleting the welcome mail",
          "Essential save and immediate response, pushing mail and image to a background queue",
          "Parallel execution inside the request without a queue",
        ],
        answer: 2,
        explanationAr: "طلب يحسم أساسيًا وعمل بطيء يكمل خلفيًا بموثوقية.",
        explanationEn:
          "The request settles essentials; slow work completes reliably in background.",
      },
      {
        questionAr:
          "عامل انهار بعد إرسال بريد قبل إقرار فأعيدت مهمة وأرسل ثانية. الوقاية؟",
        questionEn:
          "A worker crashed after sending mail before acknowledgement, the job repeated and sent again. The prevention?",
        optionsAr: [
          "إقرار قبل تنفيذ دائمًا",
          "حذف إعادة محاولة نهائيًا",
          "بريد بلا محتوى",
          "مهمة ذرية تكرار بمفتاح فريد أو فحص حالة قبل إرسال",
        ],
        optionsEn: [
          "Always acknowledge before executing",
          "Deleting retry entirely",
          "Mail with no content",
          "Idempotent job with a unique key or state check before sending",
        ],
        answer: 3,
        explanationAr: "تكرار حتمي في أنظمة موثوقة؛ أثر مرة واحدة تصميم مهمة.",
        explanationEn:
          "Repetition is inevitable in reliable systems; once-effect is job design.",
      },
      {
        questionAr:
          "مهمة فاسدة تعاد فورًا بلا حد فتخنق طابورًا وتمنع مهام سليمة. الضبط؟",
        questionEn:
          "A corrupt job retries immediately without limit, choking the queue and blocking healthy jobs. The control?",
        optionsAr: [
          "تراجع أسي وحد محاولات ومهام ميتة بتنبيه وفحص",
          "إعادة أسرع لتجاوزها",
          "حذف طابور كامل",
          "عامل واحد فقط دائمًا",
        ],
        optionsEn: [
          "Exponential backoff, attempt limit, dead-letter with alert and inspection",
          "Faster retry to pass it",
          "Deleting the whole queue",
          "Always only one worker",
        ],
        answer: 0,
        explanationAr: "فشل دائم يعزل منبهًا لا يدور لا نهائيًا.",
        explanationEn:
          "Permanent failure is isolated with alert, not looping infinitely.",
      },
      {
        questionAr:
          "مهمة ليلية بطيئة تداخلت نسختان فحسبتا تقريرًا مزدوجًا. الحماية؟",
        questionEn:
          "A slow nightly task overlapped two instances computing a double report. The protection?",
        optionsAr: [
          "جدولة أبكر ساعة",
          "قفل منع تداخل وذرية تكرار وسجل تشغيل منبه غياب",
          "تشغيل يدوي فقط",
          "حذف تقرير ليلي",
        ],
        optionsEn: [
          "Scheduling an hour earlier",
          "Overlap lock, idempotence, and run logs alerting absence",
          "Manual running only",
          "Deleting the nightly report",
        ],
        answer: 1,
        explanationAr: "جدولة موثوقة تمنع تداخلًا وتكرار أثر وغيابًا صامتًا.",
        explanationEn:
          "Reliable scheduling prevents overlap, double effect, and silent absence.",
      },
    ],
  },
  {
    slug: "php-deployment-fpm-docker-ci",
    titleAr:
      "النشر الإنتاجي: `Nginx` و`PHP-FPM` و`Docker` وبيئات و`CI/CD` ومراقبة",
    titleEn:
      "Production deployment: Nginx, PHP-FPM, Docker, environments, CI/CD, and monitoring",
    summaryAr:
      "من جهازك لعالم حقيقي بأمان: `Nginx` أمام `PHP-FPM` بجذر `public/`، وحاويات `Docker` قابلة تكرار، وبيئات منفصلة وأسرار خارج كود، ونشر ذري بلا توقف وتراجع سريع، و`CI/CD` بوابات جودة قبل إنتاج، ومراقبة سجلات وأخطاء وصحة وتنبيهات. نشر يدوي متوتر يتحول عملية آلية مملة موثوقة.",
    summaryEn:
      "From your machine to the real world safely: Nginx in front of PHP-FPM with a public/ root, reproducible Docker containers, separate environments with secrets outside code, atomic zero-downtime deployment with fast rollback, CI/CD quality gates before production, and monitoring of logs, errors, health, and alerts. Tense manual deployment becomes a boring, reliable automated process.",
    duration: "85 دقيقة",
    source: "https://www.php.net/manual/en/install.fpm.php",
    prerequisitesAr: [
      "تطبيق مدونة وطوابير وكاش وأداء.",
      "`Composer` قفل وحزم إنتاج بلا تطوير.",
      "أسرار بيئة وترويسات أمان و`HTTPS`.",
    ],
    prerequisitesEn: [
      "Blog app, queues, cache, and performance.",
      "Composer lock and production packages without dev.",
      "Environment secrets, security headers, and HTTPS.",
    ],
    objectivesAr: [
      "تهيئة `Nginx` و`FPM` بجذر `public/` وحدود موارد آمنة.",
      "بناء صورة `Docker` قابلة تكرار بمراحل وبلا أسرار.",
      "فصل بيئات وأسرار وإعدادات عن كود منشور.",
      "نشر ذري بلا توقف وتراجع سريع ومهاجرات آمنة.",
      "`CI/CD` بوابات ومراقبة صحة وأخطاء وتنبيهات.",
    ],
    objectivesEn: [
      "Configure Nginx and FPM with a public/ root and safe resource limits.",
      "Build a reproducible staged Docker image without secrets.",
      "Separate environments, secrets, and configuration from deployed code.",
      "Atomic zero-downtime deployment, fast rollback, and safe migrations.",
      "CI/CD gates and health, error, and alert monitoring.",
    ],
    explanationAr: [
      "معمارية إنتاج كلاسيكية: `Nginx` يستقبل `HTTPS` ويقدم أصولًا ثابتة ويمرر `PHP` إلى `PHP-FPM` مقبسًا، وجذر ويب `public/` وحده، وحدود حجم رفع وزمن تنفيذ وذاكرة واعية، وعمال `FPM` بعدد يناسب معالج وذاكرة وقياس حمل. شهادة `TLS` تلقائية التجديد وترويسات أمان من طبقة مناسبة. خادم تطوير مدمج لا يلمس إنتاجًا أبدًا.",
      "`Docker` يجعل بيئة قابلة تكرار: صورة بمراحل تبني اعتماديات `Composer` إنتاجية فقط، ونسخ كود، ومستخدم غير جذر، وبلا أسرار في طبقات صورة — أسرار بيئة وقت تشغيل — وفحص صحة. صورة واحدة مختبرة تروج بيئات بدل بناء مختلف كل خادم. حاويات عامل طابور ومجدول من صورة نفسها بأمر مختلف، واتساق يقلل مفاجآت «يعمل عندي».",
      "بيئات منفصلة تطوير واختبار وإنتاج ببيانات وأسرار مستقلة؛ إعداد من متغيرات بيئة يتحقق عند بدء ويرفض غيابًا. نشر ذري: إصدار جديد مجلد أو صورة كاملة ثم تبديل رابط أو حركة، وتراجع إعادة تبديل فوري عند فشل صحة. مهاجرات قاعدة متوافقة رجعيًا خطوات توسع ثم تقليص حتى لا يكسر تراجع كود مخططًا جديدًا.",
      "`CI` عند كل دفع: تنسيق وتحليل واختبار وتدقيق وبناء صورة، و`CD` نشر اختبار ثم إنتاج بموافقة أو آليًا عند خضراء كاملة. مراقبة: سجلات منظمة بلا أسرار، وتتبع أخطاء بتنبيه، وفحص صحة نقطة نهاية، ومقاييس زمن وأخطاء وطابور، ونسخ احتياطي مختبر استعادة — نسخة لم تختبر استعادتها أمل لا خطة. نشر ممل متكرر علامة نضج.",
    ],
    explanationEn: [
      "Classic production architecture: Nginx receives HTTPS, serves static assets, and passes PHP to PHP-FPM over a socket; web root is public/ alone; conscious upload-size, execution-time, and memory limits; FPM workers sized to CPU, memory, and load measurement. Automatically renewed TLS certificates and security headers from the appropriate layer. The built-in dev server never touches production.",
      "Docker makes the environment reproducible: a staged image building production-only Composer dependencies, copying code, a non-root user, no secrets in image layers—runtime environment secrets—and a health check. One tested image promoted across environments instead of different builds per server. Queue-worker and scheduler containers from the same image with different commands, consistency reducing 'works on my machine' surprises.",
      "Separate development, staging, and production environments with independent data and secrets; configuration from environment variables validated at startup, refusing absence. Atomic deployment: a new release as a complete folder or image, then switching a link or traffic, rollback an instant switch back on health failure. Backward-compatible database migrations in expand-then-contract steps so code rollback does not break on a new schema.",
      "CI on every push: formatting, analysis, tests, audit, image build; CD deploying to staging then production with approval or automatically on full green. Monitoring: structured logs without secrets, error tracking with alerts, a health endpoint check, latency, error, and queue metrics, and backups with tested restore—an untested backup is hope, not a plan. Boring repeated deployment is a maturity sign.",
    ],
    sections: [
      {
        title: {
          ar: "`Nginx` و`FPM` بجذر آمن",
          en: "Nginx and FPM with a safe root",
        },
        paragraphs: {
          ar: [
            "تهيئة خادم مصغرة: جذر `public/` وتحويل غير ثابت لنقطة دخول وتمرير `PHP` لـ`FPM` وحدود رفع. إنتاجيًا `TLS` وترويسات أمان وسجلات وحدود معدل عند طبقات مناسبة.",
            "ملفات حساسة خارج جذر لا تصلها طلبات أصلًا، أقوى من قواعد حجب.",
          ],
          en: [
            "A miniature server configuration: public/ root, non-static rewrite to the entry point, PHP passed to FPM, upload limits. In production, TLS, security headers, logs, and rate limits at appropriate layers.",
            "Sensitive files outside the root are unreachable by requests at all, stronger than deny rules.",
          ],
        },
        code: {
          language: "nginx",
          snippet:
            "server {\n    listen 443 ssl;\n    server_name academy.example;\n    root /var/www/sanad/public;\n\n    index index.php;\n    client_max_body_size 10m;\n\n    location / {\n        try_files $uri $uri/ /index.php?$query_string;\n    }\n\n    location ~ \\.php$ {\n        include fastcgi_params;\n        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;\n        fastcgi_pass unix:/run/php/php8.3-fpm.sock;\n    }\n\n    location ~ /\\.(?!well-known).* {\n        deny all;\n    }\n}",
          explanation: {
            ar: "جذر عام فقط ونقطة دخول وحيدة وتمرير `FPM` وحدود واعية.",
            en: "Public root only, single entry point, FPM passing, conscious limits.",
          },
          expectedOutput:
            "Nginx serves static files; PHP requests go to PHP-FPM workers.",
        },
        table: {
          title: {
            ar: "قرار: طبقة نشر ومسؤوليتها",
            en: "Decision: deployment layer and its responsibility",
          },
          headers: {
            ar: ["الطبقة", "المسؤولية", "فحص"],
            en: ["Layer", "Responsibility", "Check"],
          },
          rows: [
            {
              cellsAr: [
                "`Nginx`",
                "`TLS` وأصول ثابتة وحدود وتمرير",
                "جذر `public/` فقط",
              ],
              cellsEn: [
                "Nginx",
                "TLS, static assets, limits, passing",
                "public/ root only",
              ],
            },
            {
              cellsAr: [
                "`PHP-FPM`",
                "عمال تنفيذ وذاكرة وزمن",
                "عدد عمال بقياس حمل",
              ],
              cellsEn: [
                "PHP-FPM",
                "Execution workers, memory, time",
                "Worker count by load measurement",
              ],
            },
            {
              cellsAr: [
                "حاوية `Docker`",
                "بيئة قابلة تكرار بلا أسرار",
                "مستخدم غير جذر وصحة",
              ],
              cellsEn: [
                "Docker container",
                "Reproducible environment without secrets",
                "Non-root user and health",
              ],
            },
            {
              cellsAr: [
                "`CI/CD`",
                "بوابات جودة ونشر وتراجع",
                "خضراء كاملة قبل إنتاج",
              ],
              cellsEn: [
                "CI/CD",
                "Quality gates, deploy, rollback",
                "Full green before production",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: جذر ويب خطأ يكشف كل شيء",
            en: "Security: a wrong web root exposes everything",
          },
          body: {
            ar: "جذر مشروع كامل يعرض أسرارًا وكودًا ونسخًا؛ `public/` وحده قاعدة نشر لا تُكسر بلا استثناء.",
            en: "A whole-project root exposes secrets, code, and backups; public/ alone is a deployment rule broken by no exception.",
          },
        },
      },
      {
        title: {
          ar: "صورة `Docker` بمراحل وبلا أسرار",
          en: "A staged Docker image without secrets",
        },
        paragraphs: {
          ar: [
            "بناء مرحلتين: اعتماديات `Composer` إنتاجية ثم صورة تشغيل نحيفة بمستخدم غير جذر وفحص صحة. أسرار وقت تشغيل بيئة لا طبقات صورة تنشر وتسرب.",
            "صورة واحدة مختبرة تروج اختبارًا وإنتاجًا، وعامل طابور من صورة نفسها بأمر مختلف.",
          ],
          en: [
            "Two-stage build: production Composer dependencies, then a slim runtime image with non-root user and health check. Runtime environment secrets, not image layers that publish and leak.",
            "One tested image promoted to staging and production; a queue worker from the same image with a different command.",
          ],
        },
        code: {
          language: "dockerfile",
          snippet:
            'FROM php:8.3-fpm AS vendor\nWORKDIR /app\nCOPY composer.json composer.lock ./\nRUN composer install --no-dev --no-interaction --prefer-dist\n\nFROM php:8.3-fpm\nWORKDIR /var/www/sanad\nRUN docker-php-ext-install pdo_mysql opcache\nCOPY --from=vendor /app/vendor ./vendor\nCOPY . .\nRUN chown -R www-data:www-data /var/www/sanad\nUSER www-data\nHEALTHCHECK --interval=30s --timeout=3s CMD php -r "exit(0);"\nCMD ["php-fpm"]',
          explanation: {
            ar: "اعتماديات إنتاجية ومستخدم غير جذر وبلا أسرار في صورة.",
            en: "Production dependencies, non-root user, no secrets in the image.",
          },
          expectedOutput:
            "One tested image promoted across environments; secrets injected at runtime.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: سر في صورة سر منشور",
            en: "Warning: a secret in an image is a published secret",
          },
          body: {
            ar: "طبقات صورة تستخرج وتشارك؛ أسرار بيئة وقت تشغيل فقط وتدوير عند أي اشتباه.",
            en: "Image layers are extracted and shared; runtime environment secrets only, rotation on any suspicion.",
          },
        },
      },
      {
        title: {
          ar: "نشر ذري وتراجع ومراقبة صحة",
          en: "Atomic deployment, rollback, and health monitoring",
        },
        paragraphs: {
          ar: [
            "إصدار جديد كامل يفحص صحة ثم تبدل حركة إليه؛ فشل يعيد تراجعًا فوريًا لإصدار سابق سليم. مهاجرات متوافقة رجعيًا تحمي تراجع كود من مخطط جديد.",
            "مراقبة أخطاء وزمن وطابور وصحة بتنبيهات قبل شكاوى مستخدمين، ونسخ احتياطي مختبر استعادة دوريًا.",
          ],
          en: [
            "A complete new release health-checked, then traffic switched to it; failure instantly rolls back to the previous healthy release. Backward-compatible migrations protect code rollback from a new schema.",
            "Error, latency, queue, and health monitoring with alerts before user complaints, and backups with periodically tested restore.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\n// منطق نقطة صحة (إنتاج: موجه عند /health، بلا أسرار مكشوفة).\nfunction healthStatus(bool $databaseOk, bool $queueOk): array\n{\n    $ok = $databaseOk && $queueOk;\n    return [\n        'status' => $ok ? 200 : 503,\n        'body' => json_encode([\n            'status' => $ok ? 'ok' : 'degraded',\n            'database' => $databaseOk ? 'ok' : 'down',\n            'queue' => $queueOk ? 'ok' : 'down',\n        ], JSON_THROW_ON_ERROR),\n    ];\n}\n\nforeach ([[true, true], [true, false]] as [$db, $queue]) {\n    $health = healthStatus($db, $queue);\n    echo \"{$health['status']} {$health['body']}\", PHP_EOL;\n}\n\necho 'Deploy: new release -> health check -> switch traffic -> rollback on failure.', PHP_EOL;",
          explanation: {
            ar: "صحة صادقة بحالة `503` عند تدهور وتراجع آلي عند فشل نشر.",
            en: "Honest health with 503 on degradation and automatic rollback on deploy failure.",
          },
          expectedOutput:
            '200 {"status":"ok","database":"ok","queue":"ok"}\n503 {"status":"degraded","database":"ok","queue":"down"}\nDeploy: new release -> health check -> switch traffic -> rollback on failure.',
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: نشر ممل علامة نضج",
            en: "Tip: boring deployment is a maturity sign",
          },
          body: {
            ar: "عملية آلية متكررة ببوابات وتراجع تلغي بطولة يدوية متوترة عند كل إصدار.",
            en: "A repeated automated process with gates and rollback eliminates tense manual heroics at every release.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: جذر ويب مشروع كامل",
          en: "Mistake: whole-project web root",
        },
        body: {
          ar: "أسرار وكود مكشوفان؛ `public/` وحده جذرًا دائمًا.",
          en: "Secrets and code exposed; public/ alone as root always.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: أسرار في صورة أو كود",
          en: "Mistake: secrets in image or code",
        },
        body: {
          ar: "طبقات وسجل ينشرهما؛ بيئة وقت تشغيل وتدوير عند اشتباه.",
          en: "Layers and history publish them; runtime environment and rotation on suspicion.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ احتياطي غير مختبر استعادة",
          en: "Mistake: a backup with untested restore",
        },
        body: {
          ar: "أمل لا خطة عند كارثة؛ استعادة دورية مجربة وموثقة زمنًا.",
          en: "Hope, not a plan, at disaster; periodic tested restore with documented time.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فحص إعداد بيئة إنتاج",
          en: "Exercise: a production environment check",
        },
        prompt: {
          ar: "اكتب فاحصًا يتحقق متغيرات بيئة مطلوبة و`OPcache` ووضع أخطاء إنتاجي، ويطبع تقريرًا بلا كشف قيم سرية.",
          en: "Write a checker verifying required environment variables, OPcache, and production error mode, printing a report without exposing secret values.",
        },
        requirements: {
          ar: ["وجود فقط لا قيم في تقرير."],
          en: ["Presence only, no values in the report."],
        },
        hint: {
          ar: "طول قيمة أو وجودها يكفي تشخيصًا آمنًا.",
          en: "Value length or presence suffices for safe diagnosis.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\nputenv('APP_ENV=production');\nputenv('DB_PASSWORD=demo-secret-value');\n\n$checks = [\n    'APP_ENV present' => getenv('APP_ENV') !== false,\n    'DB_PASSWORD present' => getenv('DB_PASSWORD') !== false && getenv('DB_PASSWORD') !== '',\n    'display_errors off in production' => ini_get('display_errors') !== '1' || getenv('APP_ENV') !== 'production',\n];\n\nforeach ($checks as $label => $ok) {\n    printf(\"[%s] %s%s\", $ok ? 'OK' : 'CHECK', $label, PHP_EOL);\n}\necho 'No secret values printed.', PHP_EOL;",
          explanation: {
            ar: "تشخيص بيئة آمن بلا تسريب قيم حساسة.",
            en: "Safe environment diagnosis without leaking sensitive values.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة تراجع نشر",
          en: "Exercise: a deployment rollback plan",
        },
        prompt: {
          ar: "اكتب منطق قرار نشر: صحة إصدار جديد تنجح تبدل حركة، وتفشل تراجع فوري وتنبيه، واطبع سيناريوهين.",
          en: "Write deployment decision logic: new-release health success switches traffic; failure rolls back instantly with alert; print both scenarios.",
        },
        requirements: {
          ar: ["قرار آلي بحالة صحة لا حدس يدوي."],
          en: ["An automated decision by health status, not manual intuition."],
        },
        hint: {
          ar: "دالة نقية بحالة صحة تعيد إجراءً واضحًا.",
          en: "A pure function of health status returning a clear action.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\nfunction deployDecision(bool $healthOk): string\n{\n    return $healthOk\n        ? 'Switch traffic to new release'\n        : 'Rollback to previous release and alert on-call';\n}\n\necho 'Healthy: ', deployDecision(true), PHP_EOL;\necho 'Unhealthy: ', deployDecision(false), PHP_EOL;",
          explanation: {
            ar: "تراجع قرار آلي بصحة مقاسة لا بطولة متوترة.",
            en: "Rollback as an automated measured-health decision, not tense heroics.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`Nginx` و`FPM` بجذر `public/` وحدود و`TLS` آمن.",
      "صورة قابلة تكرار بلا أسرار ومستخدم غير جذر.",
      "بيئات وأسرار منفصلة ونشر ذري وتراجع فوري.",
      "مهاجرات متوافقة رجعيًا تحمي تراجعًا.",
      "`CI/CD` بوابات ومراقبة ونسخ مختبر استعادة.",
    ],
    takeawaysEn: [
      "Nginx and FPM with public/ root, limits, and safe TLS.",
      "Reproducible image without secrets, non-root user.",
      "Separate environments and secrets, atomic deploy, instant rollback.",
      "Backward-compatible migrations protecting rollback.",
      "CI/CD gates, monitoring, and restore-tested backups.",
    ],
    glossary: [
      {
        term: "PHP-FPM",
        definition: {
          ar: "مدير عمال `PHP` خلف خادم ويب في إنتاج.",
          en: "PHP worker manager behind a web server in production.",
        },
      },
      {
        term: "Atomic Deployment",
        definition: {
          ar: "تبديل إصدار كامل دفعة واحدة بلا حالة نصف منشورة.",
          en: "Switching a complete release at once with no half-deployed state.",
        },
      },
      {
        term: "Rollback",
        definition: {
          ar: "عودة فورية لإصدار سابق سليم عند فشل نشر.",
          en: "Instant return to a previous healthy release on deploy failure.",
        },
      },
      {
        term: "CI/CD",
        definition: {
          ar: "تكامل ونشر مستمران ببوابات جودة آلية قبل إنتاج.",
          en: "Continuous integration and delivery with automated quality gates before production.",
        },
      },
      {
        term: "Health Check",
        definition: {
          ar: "فحص صحة نقطة نهاية بحالة صادقة لمراقبة وتراجع.",
          en: "Endpoint health check with honest status for monitoring and rollback.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// أكاديمية سند — عرض كورس PHP: طبقات مكدس إنتاج.\n$stack = [\n    'Nginx (TLS, static, public/ root)',\n    'PHP-FPM workers (OPcache on)',\n    'Docker image (no secrets, non-root)',\n    'CI gates -> staging -> production',\n    'Monitoring, alerts, tested backups',\n];\n\nforeach ($stack as $i => $layer) {\n    printf(\"%d. %s%s\", $i + 1, $layer, PHP_EOL);\n}",
    quiz: [
      {
        questionAr:
          "نشر جعل جذر ويب مجلد مشروع فصار `.env` قابل تنزيل. الإصلاح الجذري؟",
        questionEn:
          "A deploy made the project folder the web root, making .env downloadable. The root fix?",
        optionsAr: [
          "تسمية `.env` باسم غامض",
          "قاعدة حجب واحدة ونسيانها",
          "نقل أسرار لكود",
          "جذر `public/` وحده وبقاء أسرار وكود خارجه وتدوير أسرار مكشوفة",
        ],
        optionsEn: [
          "Renaming .env obscurely",
          "One deny rule and forgetting it",
          "Moving secrets into code",
          "public/ root alone with secrets and code outside it, rotating exposed secrets",
        ],
        answer: 3,
        explanationAr: "ما خارج جذر لا يطلب أصلًا، ومكشوف يدور فورًا.",
        explanationEn:
          "What is outside the root cannot be requested; exposed secrets rotate immediately.",
      },
      {
        questionAr:
          "صورة `Docker` فيها كلمة مرور قاعدة بطبقة بناء وشاركت مستودعًا. الحكم؟",
        questionEn:
          "A Docker image contains a database password in a build layer and was shared to a registry. The verdict?",
        optionsAr: [
          "سر منشور؛ تدوير فوري وأسرار بيئة وقت تشغيل فقط",
          "آمنة إن مستودع خاص اليوم",
          "حذف طبقة أخيرة يكفي",
          "تشفير صورة بكلمة مرورها نفسها",
        ],
        optionsEn: [
          "Published secret; immediate rotation and runtime environment secrets only",
          "Safe if the registry is private today",
          "Deleting the last layer suffices",
          "Encrypting the image with its own password",
        ],
        answer: 0,
        explanationAr: "طبقات تستخرج وتشارك؛ سر وقت تشغيل وحده آمن نسبيًا.",
        explanationEn:
          "Layers are extracted and shared; runtime-only secrets are relatively safe.",
      },
      {
        questionAr:
          "نشر جديد كسر صحة ومهاجرة حذفت عمودًا يحتاجه كود سابق فتعذر تراجع. درسان؟",
        questionEn:
          "A new deploy broke health and a migration deleted a column the previous code needs, blocking rollback. Two lessons?",
        optionsAr: [
          "نشر يدوي أبطأ فقط",
          "نشر ذري بفحص صحة وتراجع فوري ومهاجرات متوافقة رجعيًا توسع ثم تقليص",
          "حذف مهاجرات نهائيًا",
          "نسخة احتياطية بلا استعادة مختبرة",
        ],
        optionsEn: [
          "Only slower manual deployment",
          "Atomic deploy with health check and instant rollback; backward-compatible expand-then-contract migrations",
          "Deleting migrations permanently",
          "Backup without tested restore",
        ],
        answer: 1,
        explanationAr: "تراجع ممكن تصميم نشر ومخطط معًا قبل حادث.",
        explanationEn:
          "Possible rollback is deploy and schema design together before an incident.",
      },
      {
        questionAr:
          "نسخ احتياطي يومي لم تختبر استعادته قط وفسدت قاعدة فاكتشف نسخ ناقصة. القاعدة؟",
        questionEn:
          "Daily backups never restore-tested; the database corrupted and backups proved incomplete. The rule?",
        optionsAr: [
          "نسخ أكثر تكرارًا فقط",
          "حفظ نسخ على خادم نفسه",
          "استعادة دورية مجربة موثقة زمنًا؛ غير مختبر أمل لا خطة",
          "تشفير نسخ فقط",
        ],
        optionsEn: [
          "Only more frequent backups",
          "Storing backups on the same server",
          "Periodic tested restore with documented time; untested is hope, not a plan",
          "Only encrypting backups",
        ],
        answer: 2,
        explanationAr: "قيمة نسخ في استعادة مثبتة عند كارثة لا في جدول إنشاء.",
        explanationEn:
          "Backup value is proven restore at disaster, not a creation schedule.",
      },
    ],
  },
  {
    slug: "php-ecosystem-why-when-modern-features",
    titleAr:
      "لماذا PHP ومتى تُستخدم؟ النظام البيئي، PSR-12 والسمات، وحدودها أمام Laravel وSymfony وWordPress",
    titleEn:
      "Why PHP and when to use it: the ecosystem, PSR-12 and attributes, and its limits versus Laravel, Symfony, and WordPress",
    summaryAr:
      "درس مراجعة ختامي قبل المشروع الختامي يجمع خريطة القرار المهني: لماذا تختار `PHP` ومتى تتجنبها، وكيف يتصل نظامها البيئي (`Composer` ومعايير `PSR` ومنها `PSR-12` لأسلوب الشيفرة) ببعضه، ومتى تبني بـ`PHP` صِرفة ومتى تنتقل إلى `Laravel` أو `Symfony` أو تعمل داخل `WordPress`. يسدّ فجوات دقيقة لم تُغطَّ بعمق: السمات (`Attributes`) بصيغة `#[...]` وقراءتها بالانعكاس، والكلاسات للقراءة فقط (`readonly class`)، والاستدعاء من الدرجة الأولى (`First-Class Callable`)، وخطافات الخصائص والرؤية غير المتناظرة في `PHP 8.4`، وخصوصيات `PDO` مع `MySQL` (مجموعة الأحرف `utf8mb4` وتعطيل محاكاة العبارات المهيأة).",
    summaryEn:
      "A closing review lesson before the capstone that assembles the professional decision map: why choose PHP and when to avoid it, how its ecosystem (Composer and the PSR standards, including PSR-12 for code style) fits together, and when to build in plain PHP versus moving to Laravel or Symfony or working inside WordPress. It fills precise gaps not covered in depth: attributes with #[...] syntax read via reflection, readonly classes, first-class callables, PHP 8.4 property hooks and asymmetric visibility, and PDO-with-MySQL specifics (utf8mb4 charset and disabling prepared-statement emulation).",
    duration: "75 دقيقة",
    source: "https://www.php.net/manual/en/language.attributes.php",
    prerequisitesAr: [
      "إتمام وحدات الكورس الثلاث حتى درس النشر؛ هذا درس تجميع وقرار لا درس أساسيات.",
      "معرفة عملية بـ`Composer` و`PDO` والجلسات من الدروس السابقة.",
    ],
    prerequisitesEn: [
      "Completing the course units through the deployment lesson; this is a synthesis and decision lesson, not basics.",
      "Working knowledge of Composer, PDO, and sessions from earlier lessons.",
    ],
    objectivesAr: [
      "اتخاذ قرار موثق: `PHP` صِرفة أم `Laravel` أم `Symfony` أم `WordPress` أم لغة أخرى، بمعايير معلنة.",
      "قراءة خريطة معايير `PSR` الأساسية وموضع `PSR-12` و`PSR-4` و`PSR-7/15` و`PSR-11` و`PSR-3` فيها.",
      "كتابة سمة `#[...]` وقراءتها بالانعكاس (`Reflection`) لبناء توجيه أو تحقق تصريحي.",
      "استخدام `readonly class` والاستدعاء من الدرجة الأولى وخطافات خصائص `PHP 8.4` بوعي بحدود الإصدار.",
      "ضبط `PDO` مع `MySQL` ضبطًا آمنًا: `utf8mb4` وعبارات مهيأة حقيقية وأخطاء استثنائية.",
    ],
    objectivesEn: [
      "Make a documented decision: plain PHP, Laravel, Symfony, WordPress, or another language, with stated criteria.",
      "Read the core PSR standards map and where PSR-12, PSR-4, PSR-7/15, PSR-11, and PSR-3 sit in it.",
      "Write a #[...] attribute and read it via reflection to build declarative routing or validation.",
      "Use readonly classes, first-class callables, and PHP 8.4 property hooks with version awareness.",
      "Configure PDO with MySQL safely: utf8mb4, real prepared statements, and exception errors.",
    ],
    explanationAr: [
      "سؤال «لماذا `PHP`؟» يُجاب بمعايير لا بانطباعات: سرعة تسليم ويب خلفي تقليدي (نماذج وقواعد وجلسات وبريد ومدفوعات)، واستضافة رخيصة في كل مكان، وسوق عمل واسع في التجارة الإلكترونية وأنظمة المحتوى، ونموذج «لا شيء مشترك» الذي يجعل التوسع الأفقي بسيطًا وآمنًا. وسؤال «متى لا؟» لا يقل أهمية: اتصالات مستمرة بآلاف المقابس، وحوسبة علمية أو ذكاء اصطناعي، وتطبيقات سطح مكتب أو جوال أصلية — ليست أرضها الطبيعية، وحلول مثل `Swoole` و`RoadRunner` و`FrankenPHP` تغيّر النموذج وتتطلب وعيًا بمخاطر الحالة المشتركة التي صُممت `PHP` أصلًا لتجنبها.",
      "النظام البيئي ليس مكتبات متناثرة بل عقدًا: `Composer` يدير الحزم والتحميل التلقائي، ومعايير `PSR` تجعل المكونات قابلة للتبادل بين الأطر — `PSR-4` للتحميل التلقائي بفضاءات الأسماء، و`PSR-12` لأسلوب الشيفرة الموسّع (الذي يفرضه `PHP-CS-Fixer` أو `Pint` آليًا فلا يتحول الأسلوب إلى جدل فريق)، و`PSR-7` لرسائل `HTTP` و`PSR-15` للوسطاء ومعالجات الطلب، و`PSR-11` لحاويات الحقن، و`PSR-3` للسجلات. من يفهم هذه الخريطة يستطيع تركيب مكونات `Symfony` داخل `Laravel` أو العكس، وقراءة أي مكتبة حديثة دون أن تبدو سحرًا.",
      "قرار الإطار قرار حجم وعمر: `PHP` صِرفة ممتازة للتعلم والأدوات الصغيرة وواجهات ضيقة تريد فهم كل سطر فيها، لكن كل ما تبنيه بنفسك (توجيه وتحقق وجلسات وهجرات) هو دين صيانة. `Laravel` هو الخيار الافتراضي لمنتج ويب كامل بسرعة تطوير عالية ونظام بيئي غني، و`Symfony` يلمع في الأنظمة المؤسسية طويلة العمر والمكونات القابلة لإعادة الاستخدام، و`WordPress` منصة محتوى قائمة: تعمل داخل قواعدها وإضافاتها لا تبني من الصفر. القاعدة المهنية: ابدأ بأصغر أداة تفي بالمنتج، وانتقل حين يصبح ما تبنيه بنفسك أغلى من تعلّم الإطار.",
      "أخيرًا فجوات دقيقة تفرّق `PHP` حديثة عن قديمة: السمات `#[Route('/posts')]` بيانات وصفية تصريحية يقرأها الانعكاس وقت التشغيل، وهي أساس التوجيه والتحقق في الأطر الحديثة بدل تعليقات `DocBlock` الهشة. و`readonly class` يجعل كل الخصائص للقراءة فقط دفعة واحدة لكائنات القيم، والاستدعاء من الدرجة الأولى `$fn = strlen(...);` يحوّل أي دالة إلى إغلاق بأمان نوعي، وخطافات الخصائص في `PHP 8.4` (`get`/`set`) والرؤية غير المتناظرة (`public private(set)`) تلغي دوال الوصول النمطية — لكنها تتطلب إصدارًا حديثًا على الخادم، فاعرف إصدار بيئة النشر قبل اعتمادها.",
    ],
    explanationEn: [
      "Why PHP is answered with criteria, not impressions: fast delivery of a traditional web backend (forms, databases, sessions, mail, payments), cheap hosting everywhere, a wide job market in e-commerce and content systems, and the shared-nothing model that makes horizontal scaling simple and safe. When not matters as much: persistent connections with thousands of sockets, scientific computing or AI, and native desktop or mobile apps are not its natural land, and solutions like Swoole, RoadRunner, and FrankenPHP change the model and demand awareness of the shared-state risks PHP was designed to avoid.",
      "The ecosystem is a contract, not scattered libraries: Composer manages packages and autoloading, and the PSR standards make components interchangeable across frameworks—PSR-4 for namespace autoloading, PSR-12 for extended code style (enforced automatically by PHP-CS-Fixer or Pint so style never becomes a team argument), PSR-7 for HTTP messages and PSR-15 for middleware and request handlers, PSR-11 for DI containers, and PSR-3 for logging. Whoever understands this map can compose Symfony components inside Laravel or the reverse, and read any modern library without it looking like magic.",
      "The framework decision is a size-and-lifetime decision: plain PHP is excellent for learning, small tools, and narrow APIs where you want to understand every line, but everything you build yourself (routing, validation, sessions, migrations) is maintenance debt. Laravel is the default for a full web product with high development speed and a rich ecosystem, Symfony shines in long-lived enterprise systems and reusable components, and WordPress is an existing content platform: you work inside its rules and plugins rather than building from zero. The professional rule: start with the smallest tool that fits the product, and move when what you build yourself costs more than learning the framework.",
      "Finally, precise gaps that separate modern from old PHP: attributes like #[Route('/posts')] are declarative metadata read by reflection at runtime, the basis of routing and validation in modern frameworks instead of fragile DocBlock annotations. A readonly class makes every property read-only at once for value objects, first-class callables ($fn = strlen(...);) turn any function into a closure with type safety, and PHP 8.4 property hooks (get/set) plus asymmetric visibility (public private(set)) remove boilerplate accessors—but they require a modern server version, so know your deployment version before adopting them.",
    ],
    sections: [
      {
        title: {
          ar: "خريطة القرار: PHP صِرفة أم Laravel أم Symfony أم WordPress أم غيرها",
          en: "The decision map: plain PHP, Laravel, Symfony, WordPress, or something else",
        },
        paragraphs: {
          ar: [
            "لا يوجد خيار «أفضل» مطلقًا؛ يوجد خيار أنسب لمنتج وفريق وعمر تشغيل. الجدول التالي يلخّص الحكم المهني الذي ستدافع عنه في مشروعك الختامي وفي مقابلات العمل: اذكر المعيار قبل النتيجة دائمًا.",
          ],
          en: [
            "There is no absolutely best choice; there is the fittest choice for a product, a team, and a running lifetime. The table summarizes the professional judgement you will defend in your capstone and in job interviews: always state the criterion before the conclusion.",
          ],
        },
        table: {
          title: {
            ar: "متى تختار ماذا في نظام PHP البيئي",
            en: "When to choose what in the PHP ecosystem",
          },
          headers: {
            ar: ["الخيار", "يُختار حين", "الثمن أو الحد"],
            en: ["Option", "Choose it when", "The price or limit"],
          },
          rows: [
            {
              cellsAr: [
                "PHP صِرفة",
                "تعلم، أداة صغيرة، واجهة ضيقة، فهم كامل لكل سطر",
                "تبني التوجيه والتحقق والجلسات بنفسك: دين صيانة",
              ],
              cellsEn: [
                "Plain PHP",
                "Learning, a small tool, a narrow API, understanding every line",
                "You build routing, validation, sessions yourself: maintenance debt",
              ],
            },
            {
              cellsAr: [
                "Laravel",
                "منتج ويب كامل بسرعة: مصادقة وطوابير ومدفوعات ونظام غني",
                "اتفاقيات كثيرة يجب تعلمها؛ سحر الإطار يحتاج فهمًا تحته",
              ],
              cellsEn: [
                "Laravel",
                "A full web product fast: auth, queues, payments, rich ecosystem",
                "Many conventions to learn; framework magic needs understanding beneath",
              ],
            },
            {
              cellsAr: [
                "Symfony",
                "نظام مؤسسي طويل العمر ومكونات قابلة لإعادة الاستخدام",
                "منحنى تعلم أعمق وإعداد أكثر صراحة",
              ],
              cellsEn: [
                "Symfony",
                "A long-lived enterprise system and reusable components",
                "Deeper learning curve and more explicit configuration",
              ],
            },
            {
              cellsAr: [
                "WordPress",
                "محتوى وتجارة بإضافات جاهزة وفريق تحرير غير تقني",
                "تعمل داخل قواعده؛ كود إضافات قديم متفاوت الجودة",
              ],
              cellsEn: [
                "WordPress",
                "Content and commerce with ready plugins and a non-technical editorial team",
                "You work inside its rules; plugin code quality varies",
              ],
            },
            {
              cellsAr: [
                "لغة أخرى",
                "زمن حقيقي كثيف، ذكاء اصطناعي، جوال أو سطح مكتب أصلي",
                "تخسر بساطة نشر PHP وسوقها في الويب التقليدي",
              ],
              cellsEn: [
                "Another language",
                "Dense real-time, AI, native mobile or desktop",
                "You lose PHP deployment simplicity and its traditional-web market",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "PSR-12 وأسلوب الشيفرة الآلي: لا جدل فريق بعد اليوم",
          en: "PSR-12 and automated code style: no more team arguments",
        },
        paragraphs: {
          ar: [
            "`PSR-12` يوسّع `PSR-1` و`PSR-2`: مسافة بادئة أربع مسافات، أقواس الكلاسات والدوال على سطر مستقل، رؤية معلنة لكل خاصية ودالة، و`declare(strict_types=1)` بعد وسم الفتح مباشرة. القيمة ليست في القواعد ذاتها بل في أتمتتها: `PHP-CS-Fixer` أو `Laravel Pint` يصلح الأسلوب في `CI`، فيراجع الفريق المنطق لا المسافات. أضف `PHPStan` أو `Psalm` للتحليل الثابت، وتصبح جودة الشيفرة بوابة آلية لا ذوقًا شخصيًا.",
          ],
          en: [
            "PSR-12 extends PSR-1 and PSR-2: four-space indentation, class and function braces on their own line, declared visibility for every property and method, and declare(strict_types=1) right after the opening tag. The value is not the rules themselves but automating them: PHP-CS-Fixer or Laravel Pint fixes style in CI, so the team reviews logic, not spaces. Add PHPStan or Psalm for static analysis and code quality becomes an automated gate, not personal taste.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "composer require --dev friendsofphp/php-cs-fixer phpstan/phpstan\nvendor/bin/php-cs-fixer fix --rules=@PSR12 src/\nvendor/bin/phpstan analyse src/ --level=8",
          explanation: {
            ar: "ثلاثة أوامر تجعل الأسلوب والتحليل الثابت جزءًا من خط الإنتاج: تثبيت أدوات التطوير، إصلاح الأسلوب وفق PSR-12، وتحليل ثابت بمستوى صارم يكشف أخطاء الأنواع قبل التشغيل.",
            en: "Three commands make style and static analysis part of the pipeline: install dev tools, fix style to PSR-12, and run strict static analysis that catches type errors before runtime.",
          },
          expectedOutput: "Fixed files / [OK] No errors",
        },
      },
      {
        title: {
          ar: "السمات Attributes: بيانات وصفية تصريحية يقرأها الانعكاس",
          en: "Attributes: declarative metadata read by reflection",
        },
        paragraphs: {
          ar: [
            "السمة كلاس عادي موسوم بـ`#[Attribute]`، وتُرفق بكلاس أو دالة أو خاصية بصيغة `#[Route('/posts', methods: ['GET'])]`. لا تنفّذ شيئًا بنفسها؛ إطار أو موجّه يقرأها بالانعكاس (`ReflectionMethod::getAttributes`) ويبني سلوكًا. هكذا يعمل التوجيه والتحقق وحقن التبعيات في `Laravel` و`Symfony` الحديثين، وبهذا تستبدل تعليقات `DocBlock` التي كانت تُحلَّل كنص هش.",
          ],
          en: [
            "An attribute is an ordinary class marked #[Attribute], attached to a class, method, or property as #[Route('/posts', methods: ['GET'])]. It executes nothing itself; a framework or router reads it via reflection (ReflectionMethod::getAttributes) and builds behavior. This is how routing, validation, and dependency injection work in modern Laravel and Symfony, replacing DocBlock annotations that were parsed as fragile text.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\n#[Attribute(Attribute::TARGET_METHOD)]\nfinal class Route\n{\n    public function __construct(public string $path) {}\n}\n\nfinal class PostController\n{\n    #[Route('/posts')]\n    public function index(): string { return 'قائمة المقالات'; }\n}\n\n$method = new ReflectionMethod(PostController::class, 'index');\nforeach ($method->getAttributes(Route::class) as $attr) {\n    echo $attr->newInstance()->path, PHP_EOL;\n}",
          explanation: {
            ar: "سطرًا سطرًا: نعرّف سمة Route تستهدف الدوال، نرفقها بدالة index، ثم يقرأها الانعكاس وينشئ نسختها ليستخرج المسار. الموجّه الحقيقي يبني جدول مسارات من كل المتحكمات بهذه الآلية ذاتها.",
            en: "Line by line: define a Route attribute targeting methods, attach it to index, then reflection reads it and instantiates it to extract the path. A real router builds its route table from all controllers with exactly this mechanism.",
          },
          expectedOutput: "/posts",
        },
      },
      {
        title: {
          ar: "PHP 8.2–8.4: readonly class واستدعاء درجة أولى وخطافات خصائص",
          en: "PHP 8.2–8.4: readonly classes, first-class callables, property hooks",
        },
        paragraphs: {
          ar: [
            "`readonly class` (من `8.2`) يجعل كل الخصائص للقراءة فقط ويفرض أنواعها، وهو الشكل الطبيعي لكائنات القيم مثل `Money` أو `Email`. الاستدعاء من الدرجة الأولى (من `8.1`) `$len = strlen(...);` يحوّل الدالة إلى إغلاق يُمرَّر بأمان بدل اسم نصي هش. وخطافات الخصائص والرؤية غير المتناظرة (من `8.4`) تسمح بـ`public private(set) string $name` وخاصية محسوبة بـ`get` دون دوال وصول نمطية. التحذير المهني: تحقق من إصدار خادم النشر أولًا؛ استضافة مشتركة قديمة قد تقف عند `8.1`.",
          ],
          en: [
            "A readonly class (8.2+) makes every property read-only and typed, the natural shape for value objects like Money or Email. First-class callables (8.1+) such as $len = strlen(...); turn a function into a closure passed safely instead of a fragile string name. Property hooks and asymmetric visibility (8.4+) allow public private(set) string $name and computed properties with get, without boilerplate accessors. The professional warning: check the deployment server version first; old shared hosting may stop at 8.1.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\nreadonly class Money\n{\n    public function __construct(\n        public int $amount,\n        public string $currency,\n    ) {}\n}\n\n$price = new Money(1500, 'EGP');\n$format = fn (Money $m): string => \"{$m->amount} {$m->currency}\";\n$length = strlen(...);\necho $format($price), ' | ', $length('Sanad'), PHP_EOL;",
          explanation: {
            ar: "كائن قيمة للقراءة فقط لا يتغير بعد إنشائه، وإغلاق تنسيق مكتوب الأنواع، ودالة strlen محوّلة إلى إغلاق بالاستدعاء من الدرجة الأولى. ثلاث بصمات PHP حديثة في مثال واحد.",
            en: "A read-only value object that cannot change after creation, a typed formatting closure, and strlen turned into a closure via first-class callable syntax. Three modern PHP fingerprints in one example.",
          },
          expectedOutput: "1500 EGP | 5",
        },
      },
      {
        title: {
          ar: "PDO مع MySQL بضبط آمن: utf8mb4 وعبارات حقيقية لا محاكاة",
          en: "PDO with MySQL configured safely: utf8mb4 and real, not emulated, prepares",
        },
        paragraphs: {
          ar: [
            "ثلاثة إعدادات تصنع الفرق بين اتصال آمن واتصال يبدو آمنًا: `charset=utf8mb4` في سلسلة الاتصال حتى تُحفظ العربية والإيموجي كاملة (لا `utf8` القديمة ثلاثية البايت)، و`PDO::ATTR_EMULATE_PREPARES => false` حتى تُرسل العبارات المهيأة حقيقية إلى `MySQL` لا محاكاة نصية في العميل، و`PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION` حتى لا يمر خطأ صامتًا. أضف `PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC` لنتائج نظيفة، وتذكّر أن أسماء الجداول والأعمدة لا تُمرَّر كمعلمات أبدًا بل تُختار من قائمة بيضاء.",
          ],
          en: [
            "Three settings separate a safe connection from one that merely looks safe: charset=utf8mb4 in the DSN so Arabic and emoji are stored fully (not the old three-byte utf8), PDO::ATTR_EMULATE_PREPARES => false so prepared statements are real on the MySQL server rather than client-side text emulation, and PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION so no error passes silently. Add PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC for clean results, and remember table and column names are never bound as parameters; they are chosen from an allow-list.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\n$pdo = new PDO(\n    'mysql:host=localhost;dbname=sanad;charset=utf8mb4',\n    getenv('DB_USER'),\n    getenv('DB_PASS'),\n    [\n        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,\n        PDO::ATTR_EMULATE_PREPARES => false,\n        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,\n    ],\n);\n\n$stmt = $pdo->prepare('SELECT id, title FROM posts WHERE author_id = :id');\n$stmt->execute(['id' => 7]);\n$posts = $stmt->fetchAll();",
          explanation: {
            ar: "بيانات الاعتماد من متغيرات البيئة لا من الشيفرة، ومجموعة أحرف كاملة، وعبارات مهيأة حقيقية، وأخطاء استثنائية. هذا هو قالب الاتصال الذي تنسخه في كل مشروع PHP مع MySQL.",
            en: "Credentials from environment variables, not code; a full charset; real prepared statements; exception errors. This is the connection template you copy into every PHP-with-MySQL project.",
          },
          expectedOutput: "اتصال آمن جاهز لاستعلامات مهيأة",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان لا يُلصق",
            en: "Security is never glued together",
          },
          body: {
            ar: "حتى مع العبارات المهيأة، لا تلصق مدخل مستخدم في نص الاستعلام أبدًا، ولا تمرّر أسماء جداول أو أعمدة أو اتجاه ترتيب كمعلمات؛ اخترها من قائمة بيضاء ثابتة في الشيفرة.",
            en: "Even with prepared statements, never glue user input into query text, and never bind table names, column names, or sort direction as parameters; choose them from a fixed allow-list in code.",
          },
        },
      },
      {
        title: {
          ar: "علاقة PHP بـLaravel: ماذا يضيف الإطار فوق ما تعلمته؟",
          en: "PHP's relationship to Laravel: what does the framework add over what you learned?",
        },
        paragraphs: {
          ar: [
            "كل ما في `Laravel` مبني على ما درسته هنا: `Composer` والتحميل التلقائي `PSR-4`، والسمات والانعكاس في التوجيه والحقن، وحاوية حقن `PSR-11` الروح، و`PDO` تحت `Eloquent`، والجلسات ورموز `CSRF` في الوسطاء، و`password_hash` في المصادقة، و`PHPUnit`/`Pest` في الاختبار، و`OPcache` وطوابير العمال في الأداء. لذلك كورس `Laravel` التالي ليس لغة جديدة بل تجميع احترافي لأدوات تفهمها: من درس `PHP` بعمق يقرأ الإطار ولا يحفظه، ويعرف متى يخرج عن اتفاقياته بوعي.",
          ],
          en: [
            "Everything in Laravel is built on what you studied here: Composer and PSR-4 autoloading, attributes and reflection in routing and injection, a PSR-11-spirited DI container, PDO beneath Eloquent, sessions and CSRF tokens in middleware, password_hash in authentication, PHPUnit/Pest in testing, and OPcache plus job queues in performance. So the next Laravel course is not a new language but a professional assembly of tools you understand: whoever studied PHP deeply reads the framework instead of memorizing it, and knows when to step outside its conventions consciously.",
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "ميزة إصدار لا يدعمها الخادم",
          en: "A version feature the server does not support",
        },
        body: {
          ar: "خطافات خصائص 8.4 على استضافة 8.1 تعني خطأ تحليل فوريًا في الإنتاج. تحقق بـphp -v على بيئة النشر، وصرّح بحد الإصدار الأدنى في composer.json.",
          en: "PHP 8.4 property hooks on 8.1 hosting mean an immediate parse error in production. Check php -v on the deployment environment and declare the minimum version in composer.json.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "محاكاة العبارات المهيأة",
          en: "Emulated prepared statements",
        },
        body: {
          ar: "ترك ATTR_EMULATE_PREPARES مفعّلًا مع مجموعة أحرف خاطئة قد يفتح باب حقن رغم استخدام prepare. عطّل المحاكاة واضبط utf8mb4 دائمًا مع MySQL.",
          en: "Leaving ATTR_EMULATE_PREPARES on with a wrong charset can open an injection door despite using prepare. Disable emulation and always set utf8mb4 with MySQL.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "إطار قبل فهم الأساس",
          en: "A framework before understanding the base",
        },
        body: {
          ar: "من يقفز إلى Laravel دون PHP صِرفة يظن السحر قواعد. أنت الآن تملك الأساس؛ ادخل الإطار قارئًا لا حافظًا.",
          en: "Whoever jumps to Laravel without plain PHP mistakes magic for rules. You now own the base; enter the framework as a reader, not a memorizer.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "موجّه سمات مصغر",
          en: "A miniature attribute router",
        },
        prompt: {
          ar: "ابنِ موجّهًا يقرأ سمات #[Route] من كلاس متحكم بالانعكاس ويطبع جدول المسارات، ثم يطابق مسارًا واردًا وينفّذ الدالة المناسبة أو يطبع 404.",
          en: "Build a router that reads #[Route] attributes from a controller class via reflection, prints the route table, then matches an incoming path and runs the right method or prints 404.",
        },
        requirements: {
          ar: [
            "سمة Route بمسار وطريقة HTTP",
            "اكتشاف تلقائي بالانعكاس دون تسجيل يدوي",
            "مطابقة و404 موثقة باختبار أو تشغيل",
          ],
          en: [
            "A Route attribute with path and HTTP method",
            "Automatic discovery via reflection, no manual registration",
            "Matching and 404 documented by a test or run",
          ],
        },
        hint: {
          ar: "ابدأ من مثال الدرس ووسّعه بحلقة على ReflectionClass::getMethods.",
          en: "Start from the lesson example and extend it with a loop over ReflectionClass::getMethods.",
        },
      },
      {
        title: {
          ar: "وثيقة قرار تقني",
          en: "A technical decision document",
        },
        prompt: {
          ar: "اختر منتجًا واقعيًا (متجر، منصة محتوى، واجهة داخلية) واكتب وثيقة قرار من صفحة: الخيارات الأربعة، المعايير، الحكم، والمخاطر. دافع عنها كما في مقابلة عمل.",
          en: "Pick a realistic product (a store, a content platform, an internal API) and write a one-page decision document: the four options, the criteria, the verdict, and the risks. Defend it as in a job interview.",
        },
        requirements: {
          ar: [
            "معايير معلنة قبل النتيجة",
            "ذكر حدّ واحد على الأقل للخيار الفائز",
            "خطة خروج إن تغيرت الشروط",
          ],
          en: [
            "Criteria stated before the conclusion",
            "At least one limit of the winning option named",
            "An exit plan if conditions change",
          ],
        },
      },
    ],
    takeawaysAr: [
      "اختر PHP لويب خلفي تقليدي سريع التسليم رخيص التشغيل واسع السوق، وتجنبها للزمن الحقيقي الكثيف والذكاء الاصطناعي والأصلي.",
      "Composer وPSR عقد النظام البيئي: PSR-4 تحميل، PSR-12 أسلوب آلي، PSR-7/15 HTTP، PSR-11 حقن، PSR-3 سجلات.",
      "السمات #[...] مع الانعكاس أساس التوجيه والتحقق الحديثين بدل تعليقات DocBlock.",
      "readonly class واستدعاء الدرجة الأولى وخطافات 8.4 بصمات حديثة مشروطة بإصدار الخادم.",
      "PDO مع MySQL آمن فقط بـutf8mb4 وعبارات حقيقية وأخطاء استثنائية وبيانات اعتماد من البيئة.",
      "Laravel تجميع احترافي لأدوات PHP التي تفهمها؛ ادخله قارئًا لا حافظًا.",
    ],
    takeawaysEn: [
      "Choose PHP for a traditional web backend that is fast to deliver, cheap to run, and wide in market; avoid it for dense real-time, AI, and native apps.",
      "Composer and PSR are the ecosystem contract: PSR-4 autoloading, PSR-12 automated style, PSR-7/15 HTTP, PSR-11 DI, PSR-3 logging.",
      "Attributes #[...] with reflection are the basis of modern routing and validation instead of DocBlock annotations.",
      "Readonly classes, first-class callables, and 8.4 hooks are modern fingerprints conditioned on server version.",
      "PDO with MySQL is safe only with utf8mb4, real prepares, exception errors, and credentials from the environment.",
      "Laravel is a professional assembly of PHP tools you understand; enter it as a reader, not a memorizer.",
    ],
    glossary: [
      {
        term: "Attribute",
        definition: {
          ar: "بيانات وصفية تصريحية بصيغة #[...] يقرأها الانعكاس وقت التشغيل.",
          en: "Declarative metadata in #[...] syntax read by reflection at runtime.",
        },
      },
      {
        term: "PSR-12",
        definition: {
          ar: "معيار أسلوب شيفرة PHP الموسّع الذي تفرضه أدوات مثل PHP-CS-Fixer وPint آليًا.",
          en: "The extended PHP code-style standard enforced automatically by tools like PHP-CS-Fixer and Pint.",
        },
      },
      {
        term: "First-Class Callable",
        definition: {
          ar: "تحويل دالة إلى إغلاق بصيغة strlen(...) بأمان نوعي بدل اسم نصي.",
          en: "Turning a function into a closure with strlen(...) syntax, type-safely instead of a string name.",
        },
      },
      {
        term: "Property Hooks",
        definition: {
          ar: "منطق get/set داخل تعريف الخاصية في PHP 8.4 بدل دوال وصول نمطية.",
          en: "get/set logic inside the property definition in PHP 8.4 instead of boilerplate accessors.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// أكاديمية سند — خريطة قرار PHP قبل المشروع الختامي.\n$decision = [\n    'plain PHP' => 'small tool, narrow API, full understanding',\n    'Laravel' => 'full web product, fast delivery, rich ecosystem',\n    'Symfony' => 'long-lived enterprise system, reusable components',\n    'WordPress' => 'content and commerce on an existing platform',\n    'another language' => 'dense real-time, AI, native apps',\n];\n\nforeach ($decision as $option => $when) {\n    echo \"{$option}: {$when}\", PHP_EOL;\n}",
    quiz: [
      {
        questionAr:
          "منتج ويب كامل بمصادقة وطوابير ومدفوعات وفريق صغير وموعد قريب. القرار الأقرب مهنيًا؟",
        questionEn:
          "A full web product with authentication, queues, and payments, a small team, and a near deadline. The closest professional decision?",
        optionsAr: [
          "PHP صِرفة لبناء كل شيء من الصفر",
          "Laravel: تجميع جاهز لأدوات تفهمها وسرعة تسليم",
          "WordPress مهما كان المنتج",
          "لغة جديدة لم يتعلمها الفريق",
        ],
        optionsEn: [
          "Plain PHP to build everything from zero",
          "Laravel: a ready assembly of tools you understand and fast delivery",
          "WordPress whatever the product",
          "A new language the team has not learned",
        ],
        answer: 1,
        explanationAr:
          "حجم المنتج والموعد يجعلان بناء البنية يدويًا دينًا؛ الإطار يجمع ما تعلمته جاهزًا.",
        explanationEn:
          "Product size and deadline make hand-building infrastructure a debt; the framework assembles what you learned, ready-made.",
      },
      {
        questionAr: "ماذا تفعل سمة #[Route('/posts')] بنفسها وقت التشغيل؟",
        questionEn:
          "What does a #[Route('/posts')] attribute itself do at runtime?",
        optionsAr: [
          "لا شيء؛ بيانات وصفية يقرأها الانعكاس ليبني الموجّه سلوكه",
          "تسجّل المسار تلقائيًا في الخادم",
          "تطبع المسار عند تحميل الملف",
          "تستبدل دالة المتحكم",
        ],
        optionsEn: [
          "Nothing; it is metadata reflection reads so the router builds its behavior",
          "It registers the route automatically in the server",
          "It prints the path when the file loads",
          "It replaces the controller method",
        ],
        answer: 0,
        explanationAr:
          "السمات تصريحية صامتة؛ القارئ بالانعكاس هو من يحوّلها إلى سلوك.",
        explanationEn:
          "Attributes are silent declarations; the reflection reader turns them into behavior.",
      },
      {
        questionAr:
          "اتصال PDO بـMySQL يستخدم prepare لكن بمحاكاة مفعّلة ومجموعة أحرف utf8 القديمة. الحكم؟",
        questionEn:
          "A PDO-to-MySQL connection uses prepare but with emulation on and the old utf8 charset. The verdict?",
        optionsAr: [
          "آمن تمامًا لأن prepare موجودة",
          "المشكلة في اسم قاعدة البيانات فقط",
          "ناقص: عطّل المحاكاة واضبط utf8mb4 وأخطاء استثنائية",
          "يُصلح بإضافة htmlspecialchars للاستعلام",
        ],
        optionsEn: [
          "Fully safe because prepare exists",
          "The problem is only the database name",
          "Incomplete: disable emulation, set utf8mb4 and exception errors",
          "Fixed by adding htmlspecialchars to the query",
        ],
        answer: 2,
        explanationAr:
          "الأمان ضبط كامل لا كلمة واحدة؛ المحاكاة ومجموعة الأحرف جزء من العقد.",
        explanationEn:
          "Safety is a full configuration, not one keyword; emulation and charset are part of the contract.",
      },
      {
        questionAr:
          "فريق يتجادل أسبوعيًا على مواضع الأقواس والمسافات. الحل المهني؟",
        questionEn:
          "A team argues weekly over brace placement and spacing. The professional solution?",
        optionsAr: [
          "تصويت شهري على الأسلوب",
          "منع مراجعة الشيفرة",
          "ترك كل ملف بأسلوب كاتبه",
          "اعتماد PSR-12 وفرضه آليًا بـPHP-CS-Fixer أو Pint في CI",
        ],
        optionsEn: [
          "A monthly vote on style",
          "Ban code review",
          "Leave each file in its author's style",
          "Adopt PSR-12 and enforce it automatically with PHP-CS-Fixer or Pint in CI",
        ],
        answer: 3,
        explanationAr:
          "الأسلوب بوابة آلية؛ وقت المراجعة للمنطق والأمان لا للمسافات.",
        explanationEn:
          "Style is an automated gate; review time is for logic and security, not spaces.",
      },
    ],
  },
  {
    slug: "php-capstone-project",
    titleAr:
      "المشروع الختامي: تطبيق `PHP` إنتاجي بمعايير قبول وسلّم التقييم 100 وشهادة",
    titleEn:
      "Capstone project: a production PHP application with acceptance criteria, a 100-point rubric, and certificate",
    summaryAr:
      "مشروع ختامي يجمع كورس `PHP` كاملًا في منتج إنتاجي قابل عرض ونشر: تطبيق ويب أو `API` بمجال حقيقي، وأنواع صارمة و`OOP` وحقن، و`Composer` ومعايير، وبيانات `PDO` آمنة، ومصادقة وأمان شامل، واختبارات وتحليل ثابت، وأداء مقاس وطوابير، ونشر `FPM`/`Docker` ومراقبة. سلّم التقييم 100 نقطة ومعايير قبول وبوابات وحدات 60% طريق شهادة ومعرض أعمال مهني.",
    summaryEn:
      "A capstone gathering the whole PHP course into a presentable, deployable production product: a web app or API in a real domain, strict types, OOP and injection, Composer and standards, safe PDO data, authentication and comprehensive security, tests and static analysis, measured performance and queues, and FPM/Docker deployment with monitoring. A 100-point rubric, acceptance criteria, and 60% unit gates are the path to the certificate and a professional portfolio.",
    duration: "120 دقيقة",
    source: "https://www.php.net/manual/en/",
    prerequisitesAr: [
      "إتمام وحدات ثلاث وبواباتها ومشروعي وحدتين.",
      "قدرة بناء ونشر تطبيق بلا إرشاد خطوة خطوة.",
      "اختيار منتج واقعي نطاق قابل إكمال وعرض.",
    ],
    prerequisitesEn: [
      "Completing three units, their gates, and two unit projects.",
      "Ability to build and deploy an app without step-by-step guidance.",
      "Choosing a realistic product scope completable and presentable.",
    ],
    objectivesAr: [
      "اختيار منتج ونطاق ومعايير قبول قابلة قياس قبل كود.",
      "بناء تطبيق إنتاجي بطبقات وأمان واختبارات وتحليل كاملة.",
      "قياس أداء وطوابير ونشر ومراقبة ببيئة حقيقية أو محاكاة صادقة.",
      "توثيق معمارية وقرارات وتشغيل لمراجع مهني.",
      "تقييم ذاتي بسلّم التقييم 100 وبوابات وشهادة ومعرض أعمال.",
    ],
    objectivesEn: [
      "Choose a product, scope, and measurable acceptance criteria before code.",
      "Build a production app with complete layers, security, tests, and analysis.",
      "Measured performance, queues, deployment, and monitoring in a real or honestly simulated environment.",
      "Document architecture, decisions, and operations for a professional reviewer.",
      "Self-assess with the 100-point rubric, gates, certificate, and portfolio.",
    ],
    explanationAr: [
      "اختر منتجًا يثبت كفاءة لا قائمة مزايا: حجز مواعيد أو متجر صغير أو إدارة مهام فرق أو منصة محتوى متخصصة، بنطاق يكمل بجودة في أسابيع. معايير قبول قبل كود: مستخدمون وأدوار وعمليات أساسية وأمان وأداء ونشر، كلها قابلة قياس وفحص. نطاق ضيق مكتمل إنتاجيًا يتفوق واسعًا نصف مكسور في مراجعة مهنية وتوظيف.",
      "بنية تجمع الكورس: أنواع صارمة وكائنات قيمة وتعدادات، و`Composer` ومعايير `PSR` وإطار مبرر اختيار أو بلا إطار واعٍ، وتوجيه ووسطاء ومتحكمات رفيعة وخدمات مجال ومستودعات `PDO` مهيأة ومعاملات، ومصادقة جلسات أو رموز وملكية و`CSRF` و`XSS` وحقن دفاع بعمق. كل قرار موثق بسبب وبديل مرفوض، لا تجميع تقنيات استعراضية.",
      "جودة وإنتاج: اختبارات وحدة وتكامل حدود وأمان، وتحليل ثابت مستوى معلن، وأداء مقاس `OPcache` وكاش وبلا `N+1`، وطابور عمل بطيء وجدولة، ونشر `Nginx`/`FPM` أو `Docker` ببيئات وأسرار وتراجع ومراقبة ونسخ مختبر. `CI` بوابات خضراء قبل دمج ونشر، وتوثيق تشغيل يمكّن غيرك من بناء ونشر واستعادة.",
      "سلّم التقييم 100: صحة ووظائف 25، وأمان 20، وتصميم وطبقات 15، واختبار وتحليل 15، وأداء وطوابير 10، ونشر ومراقبة 10، وتوثيق وعرض 5. بوابات وحدات 60% ومشروع بمستوى سلّم التقييم معلن طريق شهادة. عرض معرض أعمال: مشكلة ومنتج حي أو فيديو ومعمارية وقرارات أمان وأداء مقاس ودروس مستفادة، بصدق حدود وما تالي.",
    ],
    explanationEn: [
      "Choose a product proving competence, not a feature list: appointment booking, a small store, team task management, or a specialized content platform, scoped to complete with quality in weeks. Acceptance criteria before code: users, roles, core operations, security, performance, and deployment, all measurable and checkable. A narrow scope completed production-grade beats a broad half-broken one in professional and hiring review.",
      "Architecture gathering the course: strict types, value objects, and enums; Composer, PSR standards, and a justified framework choice or conscious no-framework; routing, middleware, thin controllers, domain services, prepared PDO repositories and transactions; session or token authentication, ownership, CSRF, XSS, and injection defense in depth. Every decision documented with a reason and rejected alternative, not a showcase technology pile.",
      "Quality and production: unit and integration tests for boundaries and security, static analysis at a declared level, measured performance with OPcache, cache, and no N+1, a slow-work queue and scheduling, Nginx/FPM or Docker deployment with environments, secrets, rollback, monitoring, and tested backups. CI green gates before merge and deploy, and operations documentation enabling someone else to build, deploy, and restore.",
      "A 100-point rubric: correctness and function 25, security 20, design and layers 15, testing and analysis 15, performance and queues 10, deployment and monitoring 10, documentation and presentation 5. Unit gates at 60% and a capstone at a declared rubric level are the certificate path. Portfolio presentation: problem, live product or video, architecture, security decisions, measured performance, and lessons learned, with honest limits and next steps.",
    ],
    sections: [
      {
        title: {
          ar: "نطاق ومعايير قبول قبل كود",
          en: "Scope and acceptance criteria before code",
        },
        paragraphs: {
          ar: [
            "وثيقة نطاق صفحة: منتج ومستخدمون وعمليات وأمان وأداء ونشر بمعايير قياس. ما خارج نطاق يعلن صراحة حتى لا يزحف مشروع بلا نهاية.",
            "معيار قبول يفحص بسيناريو واضح: مالك فقط يعدل، وطلب بلا رمز يرفض، وصفحة تحت زمن هدف عند حمل معلن.",
          ],
          en: [
            "A one-page scope document: product, users, operations, security, performance, and deployment with measurement criteria. Out-of-scope is declared explicitly so the project does not creep endlessly.",
            "An acceptance criterion is checked by a clear scenario: only the owner edits, a tokenless request is rejected, a page under a target time at declared load.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\n$acceptance = [\n    ['area' => 'Function', 'criterion' => 'Owner CRUD complete; guest read-only', 'check' => 'scenario tests pass'],\n    ['area' => 'Security', 'criterion' => 'IDOR, CSRF, XSS, injection rejected', 'check' => 'threat checklist verified'],\n    ['area' => 'Quality', 'criterion' => 'Tests and static analysis green in CI', 'check' => 'pipeline badge green'],\n    ['area' => 'Performance', 'criterion' => 'p95 page under 300 ms at declared load', 'check' => 'measured report'],\n    ['area' => 'Deployment', 'criterion' => 'Atomic deploy, rollback, tested backup', 'check' => 'restore drill timed'],\n];\n\nforeach ($acceptance as $item) {\n    echo \"{$item['area']}: {$item['criterion']} [{$item['check']}]\", PHP_EOL;\n}",
          explanation: {
            ar: "معايير قابلة فحص تحكم نطاقًا وقبولًا قبل حماس مزايا.",
            en: "Checkable criteria governing scope and acceptance before feature enthusiasm.",
          },
          expectedOutput:
            "Function: Owner CRUD complete; guest read-only [scenario tests pass]\nSecurity: IDOR, CSRF, XSS, injection rejected [threat checklist verified]\nQuality: Tests and static analysis green in CI [pipeline badge green]\nPerformance: p95 page under 300 ms at declared load [measured report]\nDeployment: Atomic deploy, rollback, tested backup [restore drill timed]",
        },
        table: {
          title: {
            ar: "سلّم التقييم المشروع الختامي 100 نقطة",
            en: "Capstone rubric: 100 points",
          },
          headers: {
            ar: ["البند", "النقاط", "دليل قبول"],
            en: ["Item", "Points", "Acceptance evidence"],
          },
          rows: [
            {
              cellsAr: ["صحة ووظائف", "25", "سيناريوهات قبول ناجحة"],
              cellsEn: [
                "Correctness and function",
                "25",
                "Passing acceptance scenarios",
              ],
            },
            {
              cellsAr: ["أمان", "20", "قائمة تهديد مفحوصة وملكية و`CSRF`"],
              cellsEn: [
                "Security",
                "20",
                "Checked threat list, ownership, CSRF",
              ],
            },
            {
              cellsAr: ["تصميم وطبقات", "15", "مجال ومتحكمات رفيعة وحقن"],
              cellsEn: [
                "Design and layers",
                "15",
                "Domain, thin controllers, injection",
              ],
            },
            {
              cellsAr: [
                "اختبار وتحليل",
                "15",
                "مجموعة خضراء ومستوى تحليل معلن",
              ],
              cellsEn: [
                "Testing and analysis",
                "15",
                "Green suite, declared analysis level",
              ],
            },
            {
              cellsAr: ["أداء وطوابير", "10", "قياس قبل وبعد وبلا `N+1`"],
              cellsEn: [
                "Performance and queues",
                "10",
                "Before/after measurement, no N+1",
              ],
            },
            {
              cellsAr: [
                "نشر ومراقبة وتوثيق",
                "15",
                "نشر وتراجع ونسخ وعرض مهني",
              ],
              cellsEn: [
                "Deployment, monitoring, docs",
                "15",
                "Deploy, rollback, backup, professional presentation",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ضيق مكتمل يتفوق واسعًا مكسورًا",
            en: "Tip: narrow and complete beats broad and broken",
          },
          body: {
            ar: "نطاق يكمل بأمان واختبار ونشر يثبت كفاءة مهنية أكثر من مزايا كثيرة نصف عاملة.",
            en: "A scope completing with security, tests, and deployment proves professional competence more than many half-working features.",
          },
        },
      },
      {
        title: {
          ar: "معمارية تجمع الكورس كله",
          en: "Architecture gathering the whole course",
        },
        paragraphs: {
          ar: [
            "خريطة طبقات من طلب لنشر: كل درس كورس في موضعه، وقرارات موثقة بأسباب وبدائل. مراجع يرى منظومة لا ملفات متناثرة.",
            "إطار مختار بمعايير أو بلا إطار واعٍ، ومعايير `PSR` تحفظ حرية تبديل مكتبات.",
          ],
          en: [
            "A layer map from request to deployment: every course lesson in its place, decisions documented with reasons and alternatives. A reviewer sees a system, not scattered files.",
            "A framework chosen by criteria or conscious no-framework, PSR standards preserving library-swap freedom.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\n$architecture = [\n    'HTTP' => 'Nginx + PHP-FPM, public/ root, security headers',\n    'Routing' => 'Router + middleware (auth, CSRF, rate limit)',\n    'Application' => 'Thin controllers + domain services + value objects',\n    'Data' => 'PDO repositories, prepared statements, transactions',\n    'Async' => 'Job queue workers + cron scheduler',\n    'Quality' => 'PHPUnit + PHPStan + composer audit in CI',\n    'Operations' => 'Docker/FPM deploy, rollback, monitoring, tested backups',\n];\n\nforeach ($architecture as $layer => $choice) {\n    printf(\"%-12s %s%s\", $layer, $choice, PHP_EOL);\n}",
          explanation: {
            ar: "طبقات إنتاجية كاملة بقرارات قابلة مراجعة وتبرير.",
            en: "Complete production layers with reviewable, justifiable decisions.",
          },
          expectedOutput:
            "HTTP         Nginx + PHP-FPM, public/ root, security headers\nRouting      Router + middleware (auth, CSRF, rate limit)\nApplication  Thin controllers + domain services + value objects\nData         PDO repositories, prepared statements, transactions\nAsync        Job queue workers + cron scheduler\nQuality      PHPUnit + PHPStan + composer audit in CI\nOperations   Docker/FPM deploy, rollback, monitoring, tested backups",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: وثّق قرارًا وبديلًا مرفوضًا",
            en: "Note: document a decision and a rejected alternative",
          },
          body: {
            ar: "سجل قرارات معمارية قصير يثبت تفكيرًا مهنيًا ويسهل مراجعة مستقبلية عند تغير قيود.",
            en: "A short architecture-decision record proves professional thinking and eases future review when constraints change.",
          },
        },
      },
      {
        title: {
          ar: "عرض وشهادة ومعرض أعمال",
          en: "Presentation, certificate, and portfolio",
        },
        paragraphs: {
          ar: [
            "عرض نهائي: مشكلة ومنتج ومعمارية وأمان وأداء مقاس ونشر ودروس وحدود وتالٍ. صدق حدود يبني ثقة أكثر من ادعاء كمال.",
            "بوابات وحدات وسلّم التقييم مشروع طريق شهادة؛ معرض أعمال يربط كودًا ومنتجًا وتوثيقًا قابل فحص مراجع.",
          ],
          en: [
            "Final presentation: problem, product, architecture, security, measured performance, deployment, lessons, limits, and next steps. Honest limits build more trust than claimed perfection.",
            "Unit gates and project rubric are the certificate path; a portfolio links code, product, and documentation a reviewer can inspect.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\n$rubric = [\n    'Correctness and function' => 25,\n    'Security' => 20,\n    'Design and layers' => 15,\n    'Testing and analysis' => 15,\n    'Performance and queues' => 10,\n    'Deployment, monitoring, docs' => 15,\n];\n\n$total = array_sum($rubric);\nforeach ($rubric as $item => $points) {\n    printf(\"%-34s %d%s\", $item, $points, PHP_EOL);\n}\necho \"Rubric total: {$total} points\", PHP_EOL;\necho 'Certificate path: unit gates >= 60% + capstone at declared rubric level.', PHP_EOL;",
          explanation: {
            ar: "سلّم التقييم متوازن يجعل قبولًا شفافًا وقابل قياس.",
            en: "A balanced rubric making acceptance transparent and measurable.",
          },
          expectedOutput:
            "Correctness and function           25\nSecurity                           20\nDesign and layers                  15\nTesting and analysis               15\nPerformance and queues             10\nDeployment, monitoring, docs       15\nRubric total: 100 points\nCertificate path: unit gates >= 60% + capstone at declared rubric level.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اعرض دليلًا لا ادعاء",
            en: "Tip: present evidence, not claims",
          },
          body: {
            ar: "منتج حي واختبارات خضراء وقياس أداء وقائمة تهديد مفحوصة أقنع من وصف حماسي.",
            en: "A live product, green tests, performance measurement, and a checked threat list convince more than enthusiastic description.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نطاق واسع نصف مكسور",
          en: "Mistake: a broad half-broken scope",
        },
        body: {
          ar: "مزايا بلا أمان واختبار ونشر لا تثبت كفاءة؛ ضيق مكتمل إنتاجيًا.",
          en: "Features without security, tests, and deployment prove no competence; narrow and production-complete.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: أمان مؤجل لنهاية مشروع",
          en: "Mistake: security deferred to project end",
        },
        body: {
          ar: "ملكية و`CSRF` وحقن بنية من بداية لا طلاء أخير.",
          en: "Ownership, CSRF, and injection are structure from the start, not final paint.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عرض بلا دليل قياس",
          en: "Mistake: presentation without measurement evidence",
        },
        body: {
          ar: "ادعاء سرعة وجودة بلا أرقام واختبارات لا يقنع مراجعًا مهنيًا.",
          en: "Speed and quality claims without numbers and tests convince no professional reviewer.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: وثيقة نطاق صفحة",
          en: "Exercise: a one-page scope document",
        },
        prompt: {
          ar: "اكتب بنية بيانات نطاق مشروعك: منتج ومستخدمون وعمليات وخارج نطاق ومعايير قبول، واطبعها منظمة.",
          en: "Write your project scope as a data structure: product, users, operations, out-of-scope, and acceptance criteria; print it organized.",
        },
        requirements: {
          ar: ["خارج نطاق صريح ومعايير قابلة فحص."],
          en: ["Explicit out-of-scope and checkable criteria."],
        },
        hint: {
          ar: "نطاق ضيق يكمل بجودة في أسابيع معلنة.",
          en: "A narrow scope completing with quality in declared weeks.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\n$scope = [\n    'product' => 'Clinic appointment booking',\n    'users' => ['patient', 'doctor', 'admin'],\n    'operations' => ['book', 'cancel own booking', 'doctor schedule'],\n    'outOfScope' => ['payments', 'video calls', 'insurance'],\n    'acceptance' => ['ownership enforced', 'CSRF on POST', 'p95 under 300 ms', 'atomic deploy'],\n];\n\necho 'Product: ', $scope['product'], PHP_EOL;\necho 'Users: ', implode(', ', $scope['users']), PHP_EOL;\necho 'Out of scope: ', implode(', ', $scope['outOfScope']), PHP_EOL;\necho 'Acceptance: ', implode('; ', $scope['acceptance']), PHP_EOL;",
          explanation: {
            ar: "نطاق معلن يحمي إكمالًا وجودة من زحف مزايا.",
            en: "Declared scope protecting completion and quality from feature creep.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقييم ذاتي بسلّم التقييم",
          en: "Exercise: rubric self-assessment",
        },
        prompt: {
          ar: "قيّم مشروعًا افتراضيًا ببنود سلّم التقييم ودرجات مبررة بدليل، واحسب مجموعًا وحكم قبول.",
          en: "Assess a hypothetical project by rubric items with evidence-justified scores; compute total and acceptance verdict.",
        },
        requirements: {
          ar: ["درجة بلا دليل لا تقبل في تقييم."],
          en: ["No score without evidence in the assessment."],
        },
        hint: {
          ar: "دليل لكل بند: اختبار أو قياس أو قائمة مفحوصة.",
          en: "Evidence per item: a test, measurement, or checked list.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\n$assessment = [\n    ['Correctness', 22, 25, 'acceptance scenarios pass'],\n    ['Security', 18, 20, 'threat checklist verified'],\n    ['Design', 13, 15, 'layered architecture documented'],\n    ['Testing', 12, 15, 'green suite, analysis level declared'],\n    ['Performance', 8, 10, 'p95 measured, no N+1'],\n    ['Deployment/docs', 12, 15, 'rollback and restore drilled'],\n];\n\n$total = 0;\nforeach ($assessment as [$item, $score, $max, $evidence]) {\n    $total += $score;\n    echo \"{$item}: {$score}/{$max} ({$evidence})\", PHP_EOL;\n}\necho \"Total: {$total}/100 — \", $total >= 70 ? 'accepted' : 'revise and resubmit', PHP_EOL;",
          explanation: {
            ar: "تقييم بدليل يجعل قبولًا شفافًا قابل مراجعة.",
            en: "Evidence-based assessment making acceptance transparent and reviewable.",
          },
        },
      },
    ],
    takeawaysAr: [
      "منتج ضيق مكتمل إنتاجيًا بمعايير قبول قبل كود.",
      "معمارية تجمع أنواعًا وأمانًا وبيانات وطوابير ونشرًا.",
      "اختبار وتحليل وأداء مقاس أدلة لا ادعاءات.",
      "سلّم التقييم 100 وبوابات 60% طريق شهادة ومعرض.",
      "عرض صادق حدود ودروس وتالٍ يبني ثقة مهنية.",
    ],
    takeawaysEn: [
      "A narrow production-complete product with acceptance criteria before code.",
      "Architecture gathering types, security, data, queues, and deployment.",
      "Tests, analysis, and measured performance as evidence, not claims.",
      "100-point rubric and 60% gates as certificate and portfolio path.",
      "Honest presentation of limits, lessons, and next steps builds professional trust.",
    ],
    glossary: [
      {
        term: "Capstone",
        definition: {
          ar: "مشروع ختامي يجمع كورسًا كاملًا في منتج قابل عرض ونشر.",
          en: "A final project gathering a whole course into a presentable, deployable product.",
        },
      },
      {
        term: "Rubric",
        definition: {
          ar: "سلّم تقييم بنقاط موزعة على بنود ودليل قبول.",
          en: "An assessment scale distributing points across items with acceptance evidence.",
        },
      },
      {
        term: "Acceptance Criteria",
        definition: {
          ar: "شروط قابلة قياس تحدد قبول منتج أو رفضه.",
          en: "Measurable conditions defining product acceptance or rejection.",
        },
      },
      {
        term: "Portfolio",
        definition: {
          ar: "معرض أعمال يربط منتجًا وكودًا وتوثيقًا قابل فحص.",
          en: "A work showcase linking product, code, and inspectable documentation.",
        },
      },
      {
        term: "Certificate",
        definition: {
          ar: "شهادة إتمام ببوابات وحدات ومشروع بمستوى سلّم التقييم معلن.",
          en: "Completion certificate via unit gates and a capstone at a declared rubric level.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// أكاديمية سند — عرض كورس PHP: قائمة إكمال مشروع ختامي.\n$checklist = [\n    'Scope and acceptance criteria documented',\n    'Security threat checklist verified',\n    'Tests and static analysis green in CI',\n    'Performance measured, queues reliable',\n    'Deployed with rollback, monitoring, tested backup',\n    'Portfolio presentation with honest limits',\n];\n\nforeach ($checklist as $item) {\n    echo \"[ ] {$item}\", PHP_EOL;\n}\necho 'Complete all items for the PHP certificate.', PHP_EOL;",
    quiz: [
      {
        questionAr:
          "مشروع ختامي بمزايا كثيرة نصف عاملة بلا اختبار أو نشر يقارن نطاقًا ضيقًا مكتملًا آمنًا منشورًا. حكم مهني؟",
        questionEn:
          "A capstone with many half-working features, no tests or deployment, versus a narrow complete secure deployed scope. The professional verdict?",
        optionsAr: [
          "ضيق مكتمل إنتاجيًا يثبت كفاءة أكثر بكثير",
          "مزايا أكثر تفوز دائمًا",
          "نشر واختبار تجميل لاحق",
          "أمان يضاف بعد قبول",
        ],
        optionsEn: [
          "Narrow production-complete proves far more competence",
          "More features always win",
          "Deployment and tests are later polish",
          "Security added after acceptance",
        ],
        answer: 0,
        explanationAr: "اكتمال آمن مختبر منشور دليل كفاءة؛ اتساع مكسور ادعاء.",
        explanationEn:
          "Secure, tested, deployed completeness is competence evidence; broken breadth is a claim.",
      },
      {
        questionAr:
          "أمان مشروع ختامي أجل لنهاية فاكتشفت ملكية و`CSRF` غائبين بنيويًا. درس تصميم؟",
        questionEn:
          "Capstone security deferred to the end discovered ownership and CSRF structurally absent. The design lesson?",
        optionsAr: [
          "طلاء أمان أخير يكفي عادة",
          "أمان بنية من بداية: ملكية ورموز ومعلمات وهروب في كل طبقة",
          "اختبار وحده يصلح بنية",
          "إطار يضمن أمانًا تلقائيًا كاملًا",
        ],
        optionsEn: [
          "Final security paint usually suffices",
          "Security is structure from the start: ownership, tokens, parameters, escaping in every layer",
          "Tests alone fix structure",
          "A framework guarantees complete automatic security",
        ],
        answer: 1,
        explanationAr: "حماية معمارية لا تضاف سطحيًا لمنتج مكتمل.",
        explanationEn:
          "Architectural protection is not added superficially to a finished product.",
      },
      {
        questionAr:
          "عرض مشروع يدعي سرعة وأمانًا بلا أرقام أو اختبارات أو قائمة تهديد. ما ينقص إقناعًا؟",
        questionEn:
          "A project presentation claims speed and security with no numbers, tests, or threat list. What is missing for conviction?",
        optionsAr: [
          "شرائح أكثر حماسًا",
          "شعار أكبر",
          "دليل: قياس أداء ومجموعة خضراء وقائمة تهديد مفحوصة ومنتج قابل فحص",
          "مزايا مستقبلية أطول",
        ],
        optionsEn: [
          "More enthusiastic slides",
          "A bigger logo",
          "Evidence: performance measurement, green suite, checked threat list, inspectable product",
          "Longer future features",
        ],
        answer: 2,
        explanationAr: "مراجع مهني يصدق دليلًا قابل فحص لا ادعاء.",
        explanationEn:
          "A professional reviewer believes inspectable evidence, not claims.",
      },
      {
        questionAr:
          "طالب بوابات وحداته فوق 60% ومشروعه بسلّم التقييم مقبول موثق. النتيجة؟",
        questionEn:
          "A student's unit gates exceed 60% and capstone meets the documented rubric. The outcome?",
        optionsAr: [
          "إعادة كورس كاملًا",
          "مشروع ثانٍ إلزامي قبل شهادة",
          "شهادة بلا عرض أو توثيق",
          "شهادة إتمام ومعرض أعمال جاهز عرض مهني بحدود صادقة وتالٍ واضح",
        ],
        optionsEn: [
          "Repeating the whole course",
          "A mandatory second project before the certificate",
          "Certificate with no presentation or documentation",
          "Completion certificate and a portfolio ready for professional presentation with honest limits and clear next steps",
        ],
        answer: 3,
        explanationAr: "إتقان مقاس ومنتج موثق ختام مسار وبداية ممارسة مهنية.",
        explanationEn:
          "Measured mastery and a documented product conclude the path and begin professional practice.",
      },
    ],
  },
];
