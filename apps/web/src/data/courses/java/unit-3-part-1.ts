import type { CourseLesson } from "@/data/course-types";

export const javaUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "java-concurrency-threads-locks",
    titleAr: "التزامن والخيوط والأقفال وCompletableFuture",
    titleEn: "Concurrency, Threads, Locks, and CompletableFuture",
    summaryAr:
      "فهم نموذج التزامن في Java 21 LTS: إنشاء الخيوط عبر Thread وRunnable، وإدارتها بكفاءة باستخدام ExecutorService، وضبط الرؤية والتزامن عبر volatile وsynchronized وReentrantLock، وتجنّب حالات السباق والجمود، واستخدام ConcurrentHashMap وبناء مسارات غير متزامنة باستخدام CompletableFuture.",
    summaryEn:
      "Master the Java 21 LTS concurrency model: creating threads with Thread and Runnable, pooling tasks with ExecutorService, guaranteeing visibility and mutual exclusion with volatile, synchronized, and ReentrantLock, preventing race conditions and deadlocks, using ConcurrentHashMap, and composing asynchronous pipelines with CompletableFuture.",
    duration: "75 دقيقة",
    source:
      "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/package-summary.html",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "إتقان أساسيات البرمجة كائنية التوجه والاستثناءات (try-finally وInterruptedException).",
      "معرفة تعبيرات Lambda والواجهات الوظيفية (Runnable وCallable وSupplier).",
      "فهم أساسيات مجموعات Java مثل HashMap وList.",
    ],
    prerequisitesEn: [
      "Strong command of object-oriented Java and exception handling (try-finally and InterruptedException).",
      "Familiarity with lambda expressions and functional interfaces (Runnable, Callable, Supplier).",
      "Understanding of core Java collections such as HashMap and List.",
    ],
    objectivesAr: [
      "التمييز بين التزامن (Concurrency) والتوازي (Parallelism) ودور نموذج ذاكرة Java (JMM).",
      "استخدام ExecutorService مع try-with-resources في Java 19+ لإدارة مجمعات الخيوط وإغلاقها بأمان.",
      "منع حالات السباق (Race Conditions) وضمان رؤية التغييرات عبر volatile وsynchronized وReentrantLock.",
      "تشخيص الجمود (Deadlock) ومنعه باستخدام ترتيب الأقفال الصارم ومهل الانتظار.",
      "استبدال الخرائط غير الآمنة بـ ConcurrentHashMap وتنسيق المهام غير المتزامنة عبر CompletableFuture.",
    ],
    objectivesEn: [
      "Distinguish concurrency from parallelism and explain the Java Memory Model (JMM) happens-before rules.",
      "Manage thread pools safely with ExecutorService and Java 19+ try-with-resources auto-closing.",
      "Prevent race conditions and guarantee memory visibility using volatile, synchronized, and ReentrantLock.",
      "Diagnose and prevent deadlocks through strict lock ordering and timed acquisition.",
      "Replace unsafe shared maps with ConcurrentHashMap and compose asynchronous workflows using CompletableFuture.",
    ],
    explanationAr: [
      "تحتاج تطبيقات الخادم الحديثة إلى معالجة آلاف الطلبات دون أن يؤدي انتظار عملية واحدة إلى إيقاف النظام كله. يتيح **التزامن (Concurrency)** تقسيم العمل إلى مهام منطقية تتقدم بتداخل زمني، بينما يعني **التوازي (Parallelism)** تنفيذ أكثر من تعليمة فعليًا في اللحظة نفسها على نوى معالج متعددة. تقدّم Java حزمة `java.util.concurrent` الغنية بالبُنى المجربة إنتاجيًا للتعامل مع كلا النمطين.",
      "تنشأ أصعب أخطاء البرمجة المتزامنة من **ذاكرة المعالج المخبئية** وإعادة ترتيب التعليمات. فقد يحدّث خيط متغيرًا مشتركًا دون أن يرى خيط آخر القيمة الجديدة، أو تتداخل عمليتا قراءة-تعديل-كتابة (مثل `count++`) فتضيع تحديثات دون أي استثناء. لذلك يعرّف **نموذج ذاكرة Java (JMM)** قواعد `happens-before` التي تحدد متى تصبح كتابات خيط مرئية لخيط آخر.",
      "في الشيفرة الإنتاجية، يُنصح بتجنّب إنشاء `new Thread(...)` لكل مهمة لأن كل خيط نظام تشغيل (Platform Thread) يستهلك ذاكرة مكدس مستقلة وتبديل سياق مكلفًا. البديل الصحيح هو تفويض المهام إلى `ExecutorService` الذي يدير مجمع خيوط ثابت أو ديناميكي، مع إغلاقه حتميًا باستخدام `try-with-resources` المتاح منذ Java 19.",
      "وعندما تتعلق المهام باستدعاء خدمات متتابعة أو تجميع نتائج متعددة، يوفّر `CompletableFuture` نموذجًا تركيبيًا غير حاجز (`thenApply` و`thenCombine` و`exceptionally`) يسمح ببناء خطوط أنابيب غير متزامنة واضحة وقابلة للاختبار، دون الوقوع في تعقيد سلاسل `wait/notify` اليدوية.",
    ],
    explanationEn: [
      "Modern server applications must serve thousands of concurrent operations without letting one slow request stall the entire system. **Concurrency** structures work so multiple logical tasks make interleaved progress, while **parallelism** executes multiple instructions simultaneously across physical CPU cores. Java's `java.util.concurrent` package provides battle-tested primitives for both.",
      "The hardest concurrency bugs come from **CPU caches** and compiler or hardware instruction reordering. One thread may update a shared field while another continues reading a stale cached value, or two threads may interleave a read-modify-write sequence (such as `count++`) and silently lose updates. The **Java Memory Model (JMM)** defines `happens-before` guarantees that specify exactly when writes become visible to other threads.",
      "In production systems, avoid spawning a raw `new Thread(...)` per request because each platform thread allocates a dedicated OS stack and incurs costly context-switching overhead. Instead, submit work to an `ExecutorService` thread pool and close it deterministically using `try-with-resources`, which Java 19+ supports via `ExecutorService extends AutoCloseable`.",
      "For orchestrating dependent or parallel asynchronous steps, `CompletableFuture` offers a composable, non-blocking pipeline API (`thenApply`, `thenCombine`, `exceptionally`) that expresses fan-out/fan-in workflows cleanly while avoiding fragile manual `wait/notify` coordination.",
    ],
    sections: [
      {
        title: {
          ar: "إنشاء الخيوط وإدارة المهام عبر ExecutorService",
          en: "Creating Threads and Managing Tasks with ExecutorService",
        },
        paragraphs: {
          ar: [
            "يمثّل `Runnable` وحدة عمل لا تُعيد نتيجة، بينما يمثّل `Callable<V>` مهمة تُعيد قيمة وقد ترمي استثناءً مُفحوصًا. يمكن تمريرهما مباشرة إلى `ExecutorService` للحصول على `Future<V>` أو `CompletableFuture`.",
            "منذ Java 19 (ومستقرًا في Java 21 LTS)، ينفّذ `ExecutorService` واجهة `AutoCloseable`، مما يعني أن كتلة `try-with-resources` تستدعي `close()` وتنتظر إنهاء المهام المُرسلة بأمان وتمنع تسرب الخيوط.",
          ],
          en: [
            "`Runnable` models a unit of work with no return value, whereas `Callable<V>` returns a result and may throw checked exceptions. Both can be submitted to an `ExecutorService`, yielding a `Future<V>` handle.",
            "Since Java 19 (and standard in Java 21 LTS), `ExecutorService` implements `AutoCloseable`. Wrapping it in `try-with-resources` automatically invokes `close()`, initiating an orderly shutdown and awaiting submitted tasks to prevent thread leaks.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.util.List;
import java.util.concurrent.Callable;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

public class ExecutorPoolDemo {
    public static void main(String[] args) throws Exception {
        Runnable banner = () ->
            System.out.println("Worker " + Thread.currentThread().getName() + " started");

        List<Callable<Integer>> jobs = List.of(
            () -> square(4),
            () -> square(7),
            () -> square(10)
        );

        try (ExecutorService pool = Executors.newFixedThreadPool(2)) {
            pool.execute(banner);
            List<Future<Integer>> futures = pool.invokeAll(jobs);
            int total = 0;
            for (Future<Integer> future : futures) {
                total += future.get();
            }
            System.out.println("Total sum of squares = " + total);
        }
    }

    private static int square(int n) {
        return n * n;
    }
}`,
          explanation: {
            ar: "تُنفَّذ ثلاث مهام حسابية على مجمع ثابت من خيطين فقط، ويجمع البرنامج النتائج بعد انتهاء كل مهمة ثم يغلق المجمع تلقائيًا عند الخروج من كتلة `try`.",
            en: "Three CPU tasks run on a bounded pool of two worker threads. Results are aggregated after completion, and `try-with-resources` closes the executor cleanly on exit.",
          },
          expectedOutput: `Worker pool-1-thread-1 started
Total sum of squares = 165`,
        },
        table: {
          title: {
            ar: "مقارنة آليات التزامن الأساسية في Java",
            en: "Comparison of Core Java Synchronization Mechanisms",
          },
          headers: {
            ar: ["الآلية", "ضمان الرؤية (Visibility)", "المنع المتبادل (Atomicity)", "حالة الاستخدام المثالية"],
            en: ["Mechanism", "Visibility Guarantee", "Mutual Exclusion", "Best Use Case"],
          },
          rows: [
            {
              cellsAr: ["volatile", "نعم", "لا (للقراءة/الكتابة المفردة فقط)", "أعلام الإيقاف (boolean flags) وحالة القراءة الغالبة"],
              cellsEn: ["volatile", "Yes", "No (single read/write only)", "Stop flags and single-writer status variables"],
            },
            {
              cellsAr: ["synchronized", "نعم", "نعم", "مقاطع حرجة قصيرة وحماية حالة داخلية بسيطة"],
              cellsEn: ["synchronized", "Yes", "Yes", "Short critical sections guarding simple internal state"],
            },
            {
              cellsAr: ["ReentrantLock", "نعم", "نعم (مع tryLock ومهل)", "عمليات تحتاج مهلة انتظار أو قابلية المقاطعة أو Fairness"],
              cellsEn: ["ReentrantLock", "Yes", "Yes (with tryLock/timeouts)", "Critical sections needing timeouts, interruptibility, or fairness"],
            },
            {
              cellsAr: ["AtomicInteger", "نعم", "نعم (خالي من الأقفال CAS)", "عدادات ومقاييس سريعة عالية التنافس"],
              cellsEn: ["AtomicInteger", "Yes", "Yes (lock-free CAS)", "High-throughput counters and numeric accumulators"],
            },
          ],
        },
      },
      {
        title: {
          ar: "حالات السباق والفرق بين volatile وsynchronized وReentrantLock",
          en: "Race Conditions: volatile vs synchronized vs ReentrantLock",
        },
        paragraphs: {
          ar: [
            "تحدث **حالة السباق (Race Condition)** عندما يعتمد سلوك البرنامج على الترتيب غير الحتمي لتنفيذ خيطين أو أكثر. الكلمة المفتاحية `volatile` تضمن رؤية آخر كتابة من الذاكرة الرئيسية لكنها لا تجعل العملية المركبة `balance += amount` ذرّية!",
            "لحماية عملية مركبة يجب استخدام قفل (`synchronized` أو `ReentrantLock`) أو نوع ذري (`AtomicInteger`). وعند استخدام `ReentrantLock`، يجب دائمًا استدعاء `unlock()` داخل كتلة `finally` حتى لا يبقى القفل محجوزًا إلى الأبد إذا رُمي استثناء.",
          ],
          en: [
            "A **race condition** occurs when program correctness depends on the unpredictable interleaving of multiple threads. Marking a field `volatile` guarantees memory visibility across threads, but it does **not** make compound read-modify-write operations such as `balance += amount` atomic.",
            "To protect compound invariants, use a monitor lock (`synchronized`), an explicit `ReentrantLock`, or a lock-free atomic class (`AtomicInteger`). With `ReentrantLock`, always release the lock inside a `finally` block so exceptions never leave the lock permanently held.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.locks.ReentrantLock;

public class BankLedgerDemo {
    static class LedgerAccount {
        private final ReentrantLock lock = new ReentrantLock();
        private volatile boolean active = true;
        private int balance;

        void deposit(int amount) {
            if (!active) {
                throw new IllegalStateException("Account closed");
            }
            lock.lock();
            try {
                balance += amount;
            } finally {
                lock.unlock();
            }
        }

        int getBalance() {
            lock.lock();
            try {
                return balance;
            } finally {
                lock.unlock();
            }
        }

        void close() {
            active = false;
        }
    }

    public static void main(String[] args) {
        LedgerAccount account = new LedgerAccount();
        try (ExecutorService pool = Executors.newFixedThreadPool(4)) {
            for (int i = 0; i < 4; i++) {
                pool.submit(() -> {
                    for (int j = 0; j < 250; j++) {
                        account.deposit(10);
                    }
                });
            }
        }
        account.close();
        System.out.println("Final balance = " + account.getBalance());
    }
}`,
          explanation: {
            ar: "تُنفّذ أربعة خيوط 250 عملية إيداع لكل منها بقيمة 10. يحمي `ReentrantLock` التعديل والقراءة للرصيد، بينما يكفي `volatile` للعلم المنطقي `active` لأنه يُكتب مباشرة دون اعتماد على قيمته السابقة.",
            en: "Four threads perform 250 deposits of 10 each. `ReentrantLock` serializes reads and updates to `balance`, while `volatile` suffices for the single-flag `active` state.",
          },
          expectedOutput: `Final balance = 10000`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "لا تعتمد على volatile لحماية العدادات",
            en: "Never Rely on volatile for Counters",
          },
          body: {
            ar: "العملية `counter++` هي ثلاث خطوات منفصلة: قراءة القيمة، زيادتها، ثم كتابتها. حتى لو كان `counter` معرّفًا بـ `volatile`، سيفقد البرنامج تحديثات تحت الضغط. استخدم `AtomicInteger.incrementAndGet()` أو قفلًا صريحًا.",
            en: "The expression `counter++` compiles into three steps: read, increment, and write. Even on a `volatile` field, concurrent threads overwrite each other's increments. Use `AtomicInteger.incrementAndGet()` or an explicit lock instead.",
          },
        },
      },
      {
        title: {
          ar: "منع الجمود (Deadlock) واستخدام ConcurrentHashMap",
          en: "Preventing Deadlocks and Using ConcurrentHashMap",
        },
        paragraphs: {
          ar: [
            "يحدث **الجمود (Deadlock)** عندما يمسك الخيط A بالقفل X وينتظر القفل Y، بينما يمسك الخيط B بالقفل Y وينتظر القفل X إلى الأبد. أبسط قاعدة هندسية لمنعه هي **ترتيب الأقفال العالمي (Lock Ordering)**: أي أن يحصل كل خيط على الأقفال بالترتيب نفسه دائمًا (مثلًا حسب مُعرّف الحساب الأصغر أولًا).",
            "بالنسبة للخرائط المشتركة، فإن `HashMap` غير آمن للتزامن وقد يسبب تلفًا للبيانات أو استثناءات تحت التعديل المتزامن. استخدم `ConcurrentHashMap` التي توفّر عمليات ذرّية جاهزة مثل `computeIfAbsent` و`merge` دون قفل الخريطة بأكملها.",
          ],
          en: [
            "A **deadlock** occurs when thread A holds lock X and waits for lock Y while thread B holds lock Y and waits for lock X indefinitely. The cleanest structural cure is **consistent lock ordering**: always acquire locks in a canonical global order (such as ascending account ID).",
            "For shared maps, `HashMap` is unsafe under concurrent mutation and can corrupt entries or lose updates. Prefer `ConcurrentHashMap`, which supports fine-grained concurrency and atomic helpers such as `computeIfAbsent` and `merge`.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.locks.ReentrantLock;

public class SafeTransferDemo {
    static final class Account {
        final int id;
        final ReentrantLock lock = new ReentrantLock();
        int balance;

        Account(int id, int balance) {
            this.id = id;
            this.balance = balance;
        }
    }

    static void transfer(Account from, Account to, int amount) {
        Account first = from.id < to.id ? from : to;
        Account second = from.id < to.id ? to : from;

        first.lock.lock();
        try {
            second.lock.lock();
            try {
                if (from.balance >= amount) {
                    from.balance -= amount;
                    to.balance += amount;
                }
            } finally {
                second.lock.unlock();
            }
        } finally {
            first.lock.unlock();
        }
    }

    public static void main(String[] args) {
        Account a = new Account(1, 1000);
        Account b = new Account(2, 1000);
        ConcurrentHashMap<String, Integer> stats = new ConcurrentHashMap<>();

        try (ExecutorService pool = Executors.newFixedThreadPool(2)) {
            pool.submit(() -> {
                for (int i = 0; i < 100; i++) {
                    transfer(a, b, 5);
                    stats.merge("transfers", 1, Integer::sum);
                }
            });
            pool.submit(() -> {
                for (int i = 0; i < 100; i++) {
                    transfer(b, a, 5);
                    stats.merge("transfers", 1, Integer::sum);
                }
            });
        }

        System.out.println("Total balance = " + (a.balance + b.balance));
        System.out.println("Completed transfers = " + stats.get("transfers"));
    }
}`,
          explanation: {
            ar: "بغض النظر عن اتجاه التحويل (`a -> b` أو `b -> a`)، يُقفل الحساب ذو `id` الأصغر أولًا ثم الأكبر، مما يلغي دورة الانتظار الدائري ويمنع الجمود تمامًا، بينما يحسب `stats.merge` العدد الكلي ذرّيًا.",
            en: "Regardless of transfer direction (`a -> b` or `b -> a`), both threads lock the lower `id` first, eliminating circular wait and preventing deadlocks. `stats.merge` counts transfers atomically.",
          },
          expectedOutput: `Total balance = 2000
Completed transfers = 200`,
        },
      },
      {
        title: {
          ar: "تركيب المهام غير المتزامنة عبر CompletableFuture",
          en: "Composing Asynchronous Pipelines with CompletableFuture",
        },
        paragraphs: {
          ar: [
            "يمكّنك `CompletableFuture` من إطلاق مهام متوازية (`supplyAsync`) ثم تحويل نتائجها (`thenApply`) أو دمج نتيجتين معًا (`thenCombine`) ومعالجة الفشل محليًا (`exceptionally`) دون حجب الخيط الرئيسي.",
            "احرص في بيئات الإنتاج على تمرير `Executor` مخصص إلى `supplyAsync` وفرض مهلة زمنية عبر `orTimeout` حتى لا تبقى المهام معلّقة للأبد وتستنزف موارد الخدمة (خطر حجب الخدمة DoS).",
          ],
          en: [
            "`CompletableFuture` lets you launch asynchronous work (`supplyAsync`), transform outputs (`thenApply`), combine independent results (`thenCombine`), and recover from failures (`exceptionally`) without blocking the calling thread prematurely.",
            "In production, always supply a dedicated `Executor` to `supplyAsync` and attach an explicit timeout with `orTimeout` so stalled downstream calls cannot hang indefinitely or exhaust server capacity.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;

public class AsyncPipelineDemo {
    public static void main(String[] args) {
        try (ExecutorService ioPool = Executors.newFixedThreadPool(2)) {
            CompletableFuture<String> profileFuture = CompletableFuture
                .supplyAsync(() -> "Student: Laila", ioPool)
                .orTimeout(2, TimeUnit.SECONDS);

            CompletableFuture<Integer> scoreFuture = CompletableFuture
                .supplyAsync(() -> 94, ioPool)
                .orTimeout(2, TimeUnit.SECONDS)
                .exceptionally(ex -> 0);

            String summary = profileFuture
                .thenCombine(scoreFuture, (profile, score) -> profile + " | Score: " + score)
                .join();

            System.out.println(summary);
        }
    }
}`,
          explanation: {
            ar: "تنطلق مهمتان مستقلتان على `ioPool` مع مهلة 2 ثانية لكل منهما، وتوفّر `exceptionally` قيمة احتياطية عند الخطأ، ثم يدمج `thenCombine` النتيجتين في رسالة واحدة.",
            en: "Two independent tasks execute on `ioPool` with explicit 2-second timeouts. `exceptionally` supplies a safe fallback score, and `thenCombine` merges both results into one summary string.",
          },
          expectedOutput: `Student: Laila | Score: 94`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "الأمن والتزامن: المهل الزمنية وحماية السجلات",
            en: "Security & Concurrency: Timeouts and Log Hygiene",
          },
          body: {
            ar: "عدم فرض مهلة على `Future.get(timeout, unit)` أو `CompletableFuture.orTimeout(...)` يعرّض التطبيق لاستنزاف الخيوط (Thread Exhaustion DoS) عند بطء خدمة خارجية. كما يجب عدم تسجيل بيانات حساسة أو رموز مصادقة عند طباعة استثناءات المهام غير المتزامنة.",
            en: "Omitting timeouts on `Future.get(timeout, unit)` or `CompletableFuture.orTimeout(...)` exposes services to thread-exhaustion DoS when a dependency stalls. Likewise, sanitize exceptions before logging asynchronous failures so tokens or credentials never leak into logs.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تجاهل InterruptedException دون إعادة ضبط العلم",
          en: "Swallowing InterruptedException Without Restoring Status",
        },
        body: {
          ar: "عند التقاط `InterruptedException` دون إيقاف المهمة، يجب استدعاء `Thread.currentThread().interrupt()` حتى تعلم الطبقات الأعلى أن الخيط قد طُلبت مقاطعته.",
          en: "Whenever you catch `InterruptedException` and do not rethrow it, call `Thread.currentThread().interrupt()` to preserve the cooperative cancellation signal for callers.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "حجز الأقفال حول استدعاءات الشبكة البطيئة",
          en: "Holding Locks Across Slow I/O Calls",
        },
        body: {
          ar: "الاحتفاظ بـ `synchronized` أو `ReentrantLock` أثناء انتظار قاعدة بيانات أو API خارجي يحوّل التطبيق المتزامن إلى عنق زجاجة أحادي الخيط.",
          en: "Holding a `synchronized` monitor or `ReentrantLock` while waiting on database or HTTP calls serializes concurrent traffic into a single-threaded bottleneck.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "عداد زيارات آمن متعدد الخيوط",
          en: "Thread-Safe Hit Counter",
        },
        prompt: {
          ar: "اكتب برنامجًا يحاكي 5 خيوط يضيف كل منها 200 زيارة إلى صفحتين مختلفتين داخل `ConcurrentHashMap<String, LongAdder>` ثم يطبع مجموع كل صفحة.",
          en: "Write a program where 5 threads each record 200 hits across two routes using `ConcurrentHashMap<String, LongAdder>` and print the final totals.",
        },
        requirements: {
          ar: [
            "استخدم `ExecutorService` داخل `try-with-resources`.",
            "استخدم `computeIfAbsent` مع `LongAdder` لتجنّب التنافس على القفل.",
            "تحقّق أن المجموع النهائي لكل صفحة يساوي 1000.",
          ],
          en: [
            "Use `ExecutorService` inside `try-with-resources`.",
            "Use `computeIfAbsent` with `LongAdder` to minimize contention.",
            "Verify that each route records exactly 1000 hits.",
          ],
        },
        hint: {
          ar: "يمكنك كتابة `hits.computeIfAbsent(route, k -> new LongAdder()).increment()` داخل حلقة كل خيط.",
          en: "Call `hits.computeIfAbsent(route, k -> new LongAdder()).increment()` inside each worker loop.",
        },
        solution: {
          language: "java",
          code: `import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.atomic.LongAdder;

public class HitCounterSolution {
    public static void main(String[] args) {
        ConcurrentHashMap<String, LongAdder> hits = new ConcurrentHashMap<>();
        try (ExecutorService pool = Executors.newFixedThreadPool(5)) {
            for (int i = 0; i < 5; i++) {
                pool.submit(() -> {
                    for (int j = 0; j < 200; j++) {
                        hits.computeIfAbsent("/home", k -> new LongAdder()).increment();
                        hits.computeIfAbsent("/courses", k -> new LongAdder()).increment();
                    }
                });
            }
        }
        hits.forEach((route, count) -> System.out.println(route + " -> " + count.sum()));
    }
}`,
          explanation: {
            ar: "`computeIfAbsent` ذرّية داخل `ConcurrentHashMap`، و`LongAdder` يوزّع التحديثات لتقليل التنافس بين الخيوط.",
            en: "`computeIfAbsent` initializes each `LongAdder` atomically, and `LongAdder` stripes increments internally to reduce contention.",
          },
        },
      },
      {
        title: {
          ar: "دمج ثلاث خدمات عبر CompletableFuture مع معالجة الأخطاء",
          en: "Fan-Out/Fan-In with CompletableFuture Error Handling",
        },
        prompt: {
          ar: "أنشئ ثلاث مهام غير متزامنة تحاكي جلب السعر والخصم والضريبة. إذا فشلت مهمة الخصم، أعد `0.0`، ثم احسب السعر النهائي.",
          en: "Create three async tasks returning base price (`200.0`), discount (simulate failure), and tax rate (`0.15`). Recover discount failure to `0.0` and print the final total.",
        },
        requirements: {
          ar: [
            "استخدم `ExecutorService` مخصصًا ومغلقًا بـ `try-with-resources`.",
            "أضف `orTimeout` لكل مهمة.",
            "استخدم `exceptionally` لاسترجاع قيمة افتراضية آمنة.",
          ],
          en: [
            "Use a dedicated `ExecutorService` closed with `try-with-resources`.",
            "Attach `orTimeout` to each task.",
            "Use `exceptionally` to supply a safe fallback.",
          ],
        },
        hint: {
          ar: "ادمج النتيجتين الأوليين عبر `thenCombine` ثم ادمج النتيجة الثالثة عبر `thenCombine` ثانية.",
          en: "Chain two `thenCombine` calls after attaching `exceptionally` to the failing future.",
        },
        solution: {
          language: "java",
          code: `import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;

public class PricingFanOutSolution {
    public static void main(String[] args) {
        try (ExecutorService pool = Executors.newFixedThreadPool(3)) {
            CompletableFuture<Double> base = CompletableFuture
                .supplyAsync(() -> 200.0, pool)
                .orTimeout(2, TimeUnit.SECONDS);

            CompletableFuture<Double> discount = CompletableFuture
                .<Double>supplyAsync(() -> {
                    throw new RuntimeException("Discount service unavailable");
                }, pool)
                .orTimeout(2, TimeUnit.SECONDS)
                .exceptionally(ex -> 0.0);

            CompletableFuture<Double> taxRate = CompletableFuture
                .supplyAsync(() -> 0.15, pool)
                .orTimeout(2, TimeUnit.SECONDS);

            double total = base
                .thenCombine(discount, (b, d) -> b - d)
                .thenCombine(taxRate, (subtotal, rate) -> subtotal * (1 + rate))
                .join();

            System.out.printf("Final price = %.2f%n", total);
        }
    }
}`,
          explanation: {
            ar: "رغم فشل مهمة الخصم، لا ينهار خط الأنابيب لأن `exceptionally` تستبدل الخطأ بقيمة `0.0` وتُكمل الحساب بدقة.",
            en: "Even though the discount task fails, `exceptionally` converts the failure into `0.0` so the pricing pipeline completes gracefully.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `ExecutorService` مع `try-with-resources` بدلًا من إنشاء خيوط خام لكل مهمة.",
      "`volatile` يضمن الرؤية فقط ولا يحمي العمليات المركبة مثل `count++`.",
      "احرص على تحرير `ReentrantLock` دائمًا داخل `finally`، وامنع الجمود بفرض ترتيب ثابت للأقفال.",
      "فضّل `ConcurrentHashMap` وعملياتها الذرّية (`computeIfAbsent`, `merge`) على `HashMap` في السياقات المتزامنة.",
      "استخدم `CompletableFuture` مع `Executor` مخصص و`orTimeout` ومعالجة أخطاء واضحة.",
    ],
    takeawaysEn: [
      "Always prefer `ExecutorService` with `try-with-resources` over spawning raw threads per task.",
      "`volatile` guarantees visibility only; it does not make compound operations like `count++` atomic.",
      "Release `ReentrantLock` in a `finally` block and prevent deadlocks with consistent lock ordering.",
      "Use `ConcurrentHashMap` atomic helpers (`computeIfAbsent`, `merge`) instead of unsynchronized `HashMap`.",
      "Compose async workflows with `CompletableFuture`, passing a custom executor and explicit `orTimeout` limits.",
    ],
    glossary: [
      {
        term: "Race Condition",
        definition: {
          ar: "خلل تزامني يحدث عندما تعتمد صحة النتيجة على ترتيب تنفيذ غير مضمون بين عدة خيوط تصل إلى حالة مشتركة.",
          en: "A concurrency bug where program correctness depends on the unpredictable interleaving of threads accessing shared mutable state.",
        },
      },
      {
        term: "Happens-Before",
        definition: {
          ar: "قاعدة في نموذج ذاكرة Java تضمن أن تعديلات خيط معيّن تصبح مرئية لخيط آخر بعد حاجز تزامني مثل القفل أو `volatile`.",
          en: "A Java Memory Model ordering rule guaranteeing that writes by one thread are visible to subsequent reads by another.",
        },
      },
      {
        term: "Deadlock",
        definition: {
          ar: "حالة توقف دائم تنتج عندما ينتظر كل خيط تحرير قفل يمسكه خيط آخر في دورة مغلقة.",
          en: "A permanent stall where two or more threads wait forever in a cycle for locks held by each other.",
        },
      },
      {
        term: "ExecutorService",
        definition: {
          ar: "واجهة قياسية تدير دورة حياة مجمعات الخيوط وتستقبل مهام `Runnable` و`Callable`، وتدعم `AutoCloseable` في Java 21.",
          en: "Standard Java interface that manages worker thread pools and executes submitted `Runnable` or `Callable` tasks, implementing `AutoCloseable` in Java 21.",
        },
      },
    ],
    code: `import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;

public class ConcurrencyOverview {
    public static void main(String[] args) {
        AtomicInteger counter = new AtomicInteger();
        ConcurrentHashMap<String, Integer> scores = new ConcurrentHashMap<>();

        try (ExecutorService pool = Executors.newFixedThreadPool(3)) {
            CompletableFuture<Integer> taskA = CompletableFuture.supplyAsync(() -> {
                counter.incrementAndGet();
                scores.merge("alice", 45, Integer::sum);
                return scores.get("alice");
            }, pool).orTimeout(2, TimeUnit.SECONDS);

            CompletableFuture<Integer> taskB = CompletableFuture.supplyAsync(() -> {
                counter.incrementAndGet();
                scores.merge("bob", 55, Integer::sum);
                return scores.get("bob");
            }, pool).orTimeout(2, TimeUnit.SECONDS);

            int total = taskA.thenCombine(taskB, Integer::sum).join();
            System.out.println("Tasks executed = " + counter.get());
            System.out.println("Combined score = " + total);
        }
    }
}`,
    quiz: [
      {
        questionAr: "أي العبارات التالية صحيحة بشأن الكلمة المفتاحية volatile في Java؟",
        questionEn: "Which statement is TRUE about the volatile keyword in Java?",
        optionsAr: [
          "تجعل العملية count++ ذرّية وآمنة تمامًا بين الخيوط.",
          "تضمن رؤية آخر كتابة بين الخيوط لكنها لا تجعل العمليات المركبة ذرّية.",
          "تحلّ محل synchronized في جميع الحالات دون استثناء.",
          "تمنع حدوث الجمود (Deadlock) تلقائيًا.",
        ],
        optionsEn: [
          "It makes compound operations like count++ completely atomic.",
          "It guarantees cross-thread visibility of reads/writes, but not atomicity for compound actions.",
          "It replaces synchronized in every concurrency scenario.",
          "It automatically prevents deadlocks.",
        ],
        answer: 1,
        explanationAr: "الكلمة `volatile` تضمن الرؤية (Visibility) وتمنع إعادة الترتيب حولها، لكنها لا توفر قفلًا للعمليات المركبة مثل قراءة-زيادة-كتابة.",
        explanationEn: "`volatile` provides memory visibility and ordering guarantees, not mutual exclusion for read-modify-write operations.",
      },
      {
        questionAr: "ما الفائدة الأساسية من وضع ExecutorService داخل كتلة try-with-resources في Java 21؟",
        questionEn: "What is the primary benefit of declaring an ExecutorService inside try-with-resources in Java 21?",
        optionsAr: [
          "مضاعفة عدد نوى المعالج المتاحة.",
          "تحويل جميع المهام إلى مهام متسلسلة على خيط واحد.",
          "إغلاق المجمع تلقائيًا وانتظار إنهاء المهام المُرسلة ومنع تسرب الخيوط.",
          "إزالة الحاجة لاستخدام أي أقفال داخل المهام.",
        ],
        optionsEn: [
          "It doubles the number of CPU cores available to the JVM.",
          "It forces all submitted tasks to run sequentially on one thread.",
          "It automatically shuts down the pool, awaits submitted tasks, and prevents thread leaks.",
          "It removes the need for synchronization inside tasks.",
        ],
        answer: 2,
        explanationAr: "منذ Java 19 ينفّذ `ExecutorService` واجهة `AutoCloseable`، فتُستدعى `close()` تلقائيًا عند الخروج من `try`.",
        explanationEn: "Because `ExecutorService` extends `AutoCloseable` in Java 19+, exiting the try block gracefully closes it and awaits task completion.",
      },
      {
        questionAr: "ما التقنية الأوضح والأبسط لمنع الجمود (Deadlock) عند قفل حسابين بنكيين أثناء التحويل؟",
        questionEn: "Which technique cleanly prevents deadlocks when locking two accounts during a money transfer?",
        optionsAr: [
          "زيادة عدد خيوط المجمع إلى 100 خيط.",
          "ترتيب الحصول على الأقفال عالميًا (مثلًا قفل الحساب ذي المعرّف الأصغر أولًا).",
          "استخدام HashMap بدلًا من ConcurrentHashMap.",
          "حذف كتل finally من استخدام ReentrantLock.",
        ],
        optionsEn: [
          "Increasing the thread pool size to 100 threads.",
          "Enforcing a consistent global lock order (e.g., always locking the lower account ID first).",
          "Switching from ConcurrentHashMap to HashMap.",
          "Removing finally blocks around ReentrantLock.unlock().",
        ],
        answer: 1,
        explanationAr: "ترتيب الأقفال الموحّد يكسر شرط الانتظار الدائري (Circular Wait) الضروري لحدوث الجمود.",
        explanationEn: "Canonical lock ordering breaks the circular-wait condition required for a deadlock to occur.",
      },
      {
        questionAr: "ما الغرض من استدعاء orTimeout() على CompletableFuture في تطبيقات الإنتاج؟",
        questionEn: "Why should production code attach orTimeout() to a CompletableFuture?",
        optionsAr: [
          "لتسريع عمليات المعالج الرياضية.",
          "لمنع تعليق المهمة إلى الأبد وحماية الموارد من الاستنزاف (DoS).",
          "لتشفير البيانات المرتجعة تلقائيًا.",
          "لإجبار المهمة على التنفيذ على الخيط الرئيسي.",
        ],
        optionsEn: [
          "To speed up pure CPU math calculations.",
          "To prevent stalled tasks from hanging forever and exhausting service resources.",
          "To automatically encrypt the returned payload.",
          "To force execution onto the main thread.",
        ],
        answer: 1,
        explanationAr: "المهل الصريحة تُنهي المهام المتعثرة بـ `TimeoutException` وتحمي المجمعات من الاستنزاف.",
        explanationEn: "Explicit timeouts fail hung futures with `TimeoutException`, preventing thread and memory exhaustion.",
      },
    ],
  },
  {
    slug: "java-virtual-threads-structured",
    titleAr: "الخيوط الافتراضية في Java 21",
    titleEn: "Virtual Threads in Java 21",
    summaryAr:
      "استيعاب القفزة المعمارية في Java 21 LTS عبر الخيوط الافتراضية (Virtual Threads): إنشاؤها بـ Thread.ofVirtual() وExecutors.newVirtualThreadPerTaskExecutor()، وفهم آلية عملها فوق خيوط الحامل (Carrier Threads)، واكتشاف فخاخ التثبيت (Pinning) عند استخدام synchronized حول I/O، واختيار النموذج الأمثل بين أعباء I/O وCPU.",
    summaryEn:
      "Explore Java 21 LTS virtual threads: creating them with Thread.ofVirtual() and Executors.newVirtualThreadPerTaskExecutor(), understanding mounting onto carrier threads, diagnosing carrier pinning with synchronized around blocking I/O, and deciding when virtual threads outperform fixed platform pools.",
    duration: "65 دقيقة",
    source:
      "https://docs.oracle.com/en/java/javase/21/core/virtual-threads.html",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "فهم أساسيات الخيوط التقليدية (Platform Threads) وExecutorService من الدرس السابق.",
      "معرفة الفرق بين المهام المقيدة بالإدخال/الإخراج (I/O-bound) والمهام المقيدة بالمعالج (CPU-bound).",
      "دراية أساسية بآلية synchronized وReentrantLock.",
    ],
    prerequisitesEn: [
      "Working knowledge of platform threads and ExecutorService from the previous lesson.",
      "Understanding of I/O-bound versus CPU-bound workloads.",
      "Basic familiarity with synchronized monitors and ReentrantLock.",
    ],
    objectivesAr: [
      "إنشاء خيوط افتراضية باستخدام `Thread.ofVirtual()` و`Executors.newVirtualThreadPerTaskExecutor()`.",
      "شرح العلاقة بين الخيوط الافتراضية وخيوط الحامل (Carrier Threads) داخل ForkJoinPool.",
      "تشخيص وتجنّب مشكلة التثبيت (Pinning) الناتجة عن استخدام `synchronized` حول عمليات I/O حاجزة.",
      "تطبيق قاعدة عدم تجميع الخيوط الافتراضية (Never Pool Virtual Threads) واستخدام Semaphore للتحكم في التزامن.",
      "التمييز الدقيق بين الحالات التي تتفوق فيها الخيوط الافتراضية وتلك التي تحتاج مجمع خيوط منصة ثابت.",
    ],
    objectivesEn: [
      "Spawn virtual threads using `Thread.ofVirtual()` and `Executors.newVirtualThreadPerTaskExecutor()`.",
      "Explain how JVM mounts and unmounts virtual threads on carrier threads managed by a FIFO ForkJoinPool.",
      "Detect and avoid carrier-thread pinning caused by `synchronized` blocks enclosing blocking I/O in Java 21.",
      "Apply the 'never pool virtual threads' rule and throttle downstream concurrency with `Semaphore`.",
      "Select appropriately between virtual-thread-per-task executors for I/O-bound work and bounded platform pools for CPU-bound work.",
    ],
    explanationAr: [
      "قدّمت Java 21 LTS ميزة **الخيوط الافتراضية (Virtual Threads)** بشكل نهائي ومستقر (JEP 444). وهي خيوط خفيفة جدًا تديرها آلة Java الافتراضية (JVM) بدلًا من نظام التشغيل، مما يسمح بإنشاء عشرات أو مئات الآلاف منها في الذاكرة نفسها دون استنزاف موارد النظام.",
      "على عكس خيوط المنصة التقليدية التي ترتبط بنسبة `1:1` مع خيوط نظام التشغيل، تُجدول الخيوط الافتراضية بنسبة `M:N` فوق مجموعة صغيرة من خيوط المنصة تُسمّى **خيوط الحامل (Carrier Threads)**. عندما ينفّذ خيط افتراضي عملية I/O حاجزة (مثل طلب HTTP أو `Thread.sleep`)، تفصل JVM إطاره وتُخزّنه في الـ Heap (تُسمّى العملية **unmount**)، ليصبح خيط الحامل حرًا لخدمة خيط افتراضي آخر فورًا.",
      "القيمة الأساسية للخيوط الافتراضية ليست جعل التعليمات الفردية أسرع على المعالج، بل **رفع الإنتاجية (Throughput)** في التطبيقات المقيدة بـ I/O مع الاحتفاظ بنمط كتابة شيفرة بسيط ومتسلسل (Thread-per-Request) سهل التصحيح والتتبع مقارنة بالبرمجة التفاعلية المعقدة.",
      "في Java 21 تحديدًا، توجد حالة دقيقة تُسمى **التثبيت (Pinning)**: إذا دخل خيط افتراضي داخل كتلة `synchronized` ثم نفّذ عملية I/O حاجزة أو استدعى شيفرة أصلية (native/JNI)، فلن تتمكن JVM من فصله عن خيط الحامل حتى ينتهي الانتظار. الحل القياسي هو استبدال `synchronized` بـ `ReentrantLock` حول العمليات الحاجزة، أو تقليل نطاق القفل إلى التعديلات السريعة في الذاكرة فقط.",
    ],
    explanationEn: [
      "Java 21 LTS finalized **virtual threads** (JEP 444): ultra-lightweight threads scheduled by the JVM rather than the operating system. Because they consume only a few kilobytes of heap memory when parked, a single JVM can comfortably host tens or hundreds of thousands of concurrent virtual threads.",
      "Unlike platform threads (mapped 1:1 to OS threads), virtual threads are multiplexed `M:N` onto a compact pool of OS worker threads called **carrier threads**. Whenever a virtual thread hits a blocking I/O operation or `Thread.sleep`, the JVM **unmounts** its stack chunk onto the heap, freeing the carrier thread immediately to execute another runnable virtual thread.",
      "Virtual threads do **not** make individual CPU computations faster; they dramatically boost **throughput** for I/O-bound services while letting developers write straightforward, debuggable thread-per-request code with meaningful stack traces.",
      "One critical Java 21 caveat is **pinning**: when a virtual thread blocks while inside a `synchronized` block/method or a native JNI frame, the JVM cannot unmount it from its carrier thread. In Java 21, replace `synchronized` with `ReentrantLock` whenever blocking I/O occurs inside a guarded section, and keep locks tightly scoped to fast in-memory state.",
    ],
    sections: [
      {
        title: {
          ar: "إنشاء الخيوط الافتراضية بـ Thread.ofVirtual() والـ Executor",
          en: "Creating Virtual Threads with Thread.ofVirtual() and Executors",
        },
        paragraphs: {
          ar: [
            "يمكن تشغيل خيط افتراضي مفرد باستخدام الباني `Thread.ofVirtual().name(...).start(runnable)`، وهو خيط Daemon تلقائيًا لا يمنع JVM من الإغلاق عند انتهاء `main` إلا إذا استدعيت `join()`.",
            "أما في الخوادم ومعالجة الدفعات، فالأسلوب الموصى به هو `Executors.newVirtualThreadPerTaskExecutor()`، الذي يُنشئ خيطًا افتراضيًا جديدًا لكل مهمة ولا يفرض تجميعًا (Pooling) للخيوط الافتراضية.",
          ],
          en: [
            "You can launch a single virtual thread via `Thread.ofVirtual().name(...).start(runnable)`. Virtual threads are always daemon threads, so call `join()` if `main` needs to wait for completion.",
            "For concurrent fan-out and request handling, prefer `Executors.newVirtualThreadPerTaskExecutor()`, which spawns a fresh virtual thread for every submitted task instead of pooling them.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.time.Duration;
import java.util.List;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

public class VirtualThreadBasics {
    public static void main(String[] args) throws Exception {
        Thread single = Thread.ofVirtual()
            .name("vt-greeting")
            .start(() -> System.out.println(
                Thread.currentThread() + " | isVirtual=" + Thread.currentThread().isVirtual()
            ));
        single.join();

        try (ExecutorService executor = Executors.newVirtualThreadPerTaskExecutor()) {
            List<Future<String>> results = executor.invokeAll(List.of(
                () -> fetchItem("course-java", 150),
                () -> fetchItem("course-sql", 120),
                () -> fetchItem("course-web", 100)
            ));
            for (Future<String> future : results) {
                System.out.println(future.get());
            }
        }
    }

    private static String fetchItem(String id, long millis) throws InterruptedException {
        Thread.sleep(Duration.ofMillis(millis));
        return "Loaded " + id + " in " + millis + "ms";
    }
}`,
          explanation: {
            ar: "يتحقق المثال من خاصية `isVirtual()` ثم ينفّذ ثلاث عمليات انتظار متزامنة باستخدام `newVirtualThreadPerTaskExecutor()`، فينتهي الكل بزمن المهمة الأطول تقريبًا (~150ms) بدلًا من مجموعها (~370ms).",
            en: "The snippet verifies `isVirtual()` and dispatches three simulated I/O waits concurrently. Total wall time tracks the slowest call (~150ms) rather than the sum (~370ms).",
          },
          expectedOutput: `VirtualThread[#21,vt-greeting]/runnable@ForkJoinPool-1-worker-1 | isVirtual=true
Loaded course-java in 150ms
Loaded course-sql in 120ms
Loaded course-web in 100ms`,
        },
        table: {
          title: {
            ar: "مقارنة خيوط المنصة (Platform) والخيوط الافتراضية (Virtual) في Java 21",
            en: "Platform Threads vs Virtual Threads in Java 21",
          },
          headers: {
            ar: ["المعيار", "خيوط المنصة (Platform Threads)", "الخيوط الافتراضية (Virtual Threads)"],
            en: ["Criterion", "Platform Threads", "Virtual Threads"],
          },
          rows: [
            {
              cellsAr: ["الجدولة", "نظام التشغيل (1:1)", "آلة Java الافتراضية JVM (M:N فوق Carriers)"],
              cellsEn: ["Scheduling", "Operating system (1:1)", "JVM scheduler (M:N over carrier threads)"],
            },
            {
              cellsAr: ["العدد العملي", "مئات إلى بضعة آلاف", "عشرات إلى مئات الآلاف"],
              cellsEn: ["Practical scale", "Hundreds to a few thousand", "Tens to hundreds of thousands"],
            },
            {
              cellsAr: ["التجميع (Pooling)", "ضروري لتجنّب الاستنزاف", "غير مرغوب؛ أنشئ خيطًا لكل مهمة"],
              cellsEn: ["Pooling", "Required to avoid exhaustion", "Anti-pattern; create one per task"],
            },
            {
              cellsAr: ["الاستخدام الأمثل", "مهام CPU الثقيلة والحسابات المكثفة", "مهام I/O الحاجزة (HTTP وDB والملفات)"],
              cellsEn: ["Best workload", "CPU-bound heavy computation", "I/O-bound waiting (HTTP, DB, sockets)"],
            },
          ],
        },
      },
      {
        title: {
          ar: "توسيع الإنتاجية: 10,000 مهمة I/O متزامنة",
          en: "High Throughput: 10,000 Concurrent I/O Tasks",
        },
        paragraphs: {
          ar: [
            "إذا أردت معالجة 10,000 طلب ينتظر كل منها 200ms، فإن مجمعًا من 200 خيط منصة سيحتاج نحو `50 × 200ms = 10s`. أما باستخدام `newVirtualThreadPerTaskExecutor()`، فتنطلق جميع المهام تقريبًا معًا وتنتهي خلال بضع مئات من المللي ثانية!",
            "تذكّر أن قاعدة البيانات أو الخدمة الخارجية قد لا تحتمل 10,000 اتصال متزامن، لذا يُقيَّد الوصول إلى الموارد المحدودة باستخدام `Semaphore` بدلًا من تجميع الخيوط الافتراضية نفسها.",
          ],
          en: [
            "Handling 10,000 requests that each block for 200ms on a 200-thread platform pool takes roughly `50 × 200ms = 10s`. With `newVirtualThreadPerTaskExecutor()`, all 10,000 virtual threads sleep concurrently and finish in a fraction of a second.",
            "However, downstream databases and APIs still have connection limits. Throttle access to scarce resources using a `Semaphore` instead of putting virtual threads into a fixed pool.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.time.Duration;
import java.time.Instant;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Semaphore;
import java.util.concurrent.atomic.AtomicInteger;

public class VirtualThreadThroughputDemo {
    public static void main(String[] args) {
        AtomicInteger completed = new AtomicInteger();
        Semaphore dbConnections = new Semaphore(500);
        Instant start = Instant.now();

        try (ExecutorService executor = Executors.newVirtualThreadPerTaskExecutor()) {
            for (int i = 0; i < 2000; i++) {
                executor.submit(() -> {
                    dbConnections.acquireUninterruptibly();
                    try {
                        Thread.sleep(Duration.ofMillis(100));
                        completed.incrementAndGet();
                    } catch (InterruptedException e) {
                        Thread.currentThread().interrupt();
                    } finally {
                        dbConnections.release();
                    }
                });
            }
        }

        long elapsedMs = Duration.between(start, Instant.now()).toMillis();
        System.out.println("Completed = " + completed.get() + " | elapsedMs ≈ " + elapsedMs);
    }
}`,
          explanation: {
            ar: "يُنشئ البرنامج 2,000 خيط افتراضي لكنه يقيّد الوصول المتزامن إلى المورد الوهمي بـ 500 تصريح عبر `Semaphore`، فلا يرهق قاعدة البيانات ولا يستهلك خيوط نظام تشغيل.",
            en: "The demo spawns 2,000 virtual threads while bounding concurrent access to the simulated database to 500 permits via `Semaphore`, protecting downstream capacity cleanly.",
          },
          expectedOutput: `Completed = 2000 | elapsedMs ≈ 420`,
        },
      },
      {
        title: {
          ar: "فخ التثبيت (Pinning) مع synchronized حول عمليات I/O",
          en: "Carrier-Thread Pinning with synchronized Around Blocking I/O",
        },
        paragraphs: {
          ar: [
            "في Java 21، عندما يحجب خيط افتراضي نفسه داخل كتلة `synchronized`، يظل مثبتًا (**Pinned**) على خيط الحامل ولا تستطيع JVM إزاحته لتشغيل خيوط افتراضية أخرى. إذا تكرر ذلك مع جميع خيوط الحامل، ينخفض الأداء بشدة!",
            "الحل العملي في Java 21 هو استبدال `synchronized` بـ `ReentrantLock` عندما تتضمن الكتلة الحرجة انتظارًا أو I/O، ويمكن اكتشاف التثبيت في وقت التشغيل عبر راية JVM التشخيصية: `-Djdk.tracePinnedThreads=full` أو أحداث JDK Flight Recorder (`jdk.VirtualThreadPinned`).",
          ],
          en: [
            "In Java 21, blocking inside a `synchronized` block or method **pins** the virtual thread to its carrier OS thread, preventing unmounting. If every carrier thread becomes pinned, the entire scheduler stalls and throughput collapses.",
            "Fix pinning in Java 21 by replacing `synchronized` with `ReentrantLock` around any blocking operation. Detect pinned stacks during testing with `-Djdk.tracePinnedThreads=short` or JDK Flight Recorder event `jdk.VirtualThreadPinned`.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.time.Duration;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.locks.ReentrantLock;

public class PinningAvoidanceDemo {
    static class SafeGateway {
        private final ReentrantLock lock = new ReentrantLock();

        String callWithLock() throws InterruptedException {
            lock.lock();
            try {
                // ReentrantLock allows JVM to unmount the virtual thread while sleeping
                Thread.sleep(Duration.ofMillis(50));
                return "ok";
            } finally {
                lock.unlock();
            }
        }
    }

    public static void main(String[] args) {
        SafeGateway gateway = new SafeGateway();
        try (ExecutorService executor = Executors.newVirtualThreadPerTaskExecutor()) {
            for (int i = 0; i < 20; i++) {
                executor.submit(() -> {
                    try {
                        gateway.callWithLock();
                    } catch (InterruptedException e) {
                        Thread.currentThread().interrupt();
                    }
                });
            }
        }
        System.out.println("Finished 20 virtual tasks without pinning carriers");
    }
}`,
          explanation: {
            ar: "باستخدام `ReentrantLock` بدلًا من `synchronized`، تستطيع JVM فصل الخيط الافتراضي أثناء `Thread.sleep` (أو I/O الشبكي) وإعادة استخدام خيط الحامل بحرية.",
            en: "Using `ReentrantLock` instead of `synchronized` lets the JVM unmount the virtual thread while blocked, keeping carrier threads responsive.",
          },
          expectedOutput: `Finished 20 virtual tasks without pinning carriers`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "متى تستخدم ReentrantLock ومتى تبقي synchronized؟",
            en: "When to Switch to ReentrantLock",
          },
          body: {
            ar: "لا داعي لتغيير كل `synchronized` قصير يحمي متغيرًا داخل الذاكرة فقط (لأنه يستغرق نانوثوانٍ). بدّل إلى `ReentrantLock` فقط عندما يحتوي المقطع المحمي على انتظار شبكة أو قاعدة بيانات أو قراءة ملف.",
            en: "You do not need to replace every tiny `synchronized` block that guards fast in-memory state. Switch to `ReentrantLock` specifically when the guarded block performs blocking I/O or waits on external resources.",
          },
        },
      },
      {
        title: {
          ar: "متى تفشل الخيوط الافتراضية؟ (CPU-bound وThreadLocal)",
          en: "When Virtual Threads Are NOT the Right Tool",
        },
        paragraphs: {
          ar: [
            "إذا كانت المهام تستهلك المعالج باستمرار (مثل ضغط الصور أو التشفير الثقيل)، فلن تساعد الخيوط الافتراضية لأن عدد العمليات الحسابية المتوازية محدود بعدد نوى المعالج الفيزيائية. في هذه الحالة استخدم مجمع خيوط منصة محدود (`newFixedThreadPool(Runtime.getRuntime().availableProcessors())`).",
            "كذلك تجنّب تخزين كائنات ثقيلة داخل `ThreadLocal` عند تشغيل آلاف الخيوط الافتراضية، لأن كل خيط سيحصل على نسخته المستقلة مما يرفع استهلاك الذاكرة سريعًا.",
          ],
          en: [
            "For CPU-bound work (video transcoding, heavy cryptography, sorting huge arrays), virtual threads add no speedup because throughput is capped by physical CPU cores. Stick with a bounded platform pool sized to `Runtime.getRuntime().availableProcessors()`.",
            "Also avoid caching heavy mutable buffers in `ThreadLocal` across virtual threads: because virtual threads are never pooled, tens of thousands of copies would blow up heap usage.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

public class CpuVsIoSelectionDemo {
    public static void main(String[] args) throws Exception {
        int cores = Runtime.getRuntime().availableProcessors();
        try (ExecutorService cpuPool = Executors.newFixedThreadPool(cores);
             ExecutorService ioPool = Executors.newVirtualThreadPerTaskExecutor()) {

            Future<Long> hashWork = cpuPool.submit(() -> sumRange(1, 1_000_000L));
            Future<String> ioWork = ioPool.submit(() -> {
                Thread.sleep(50);
                return "API response ready";
            });

            System.out.println("CPU sum = " + hashWork.get());
            System.out.println("I/O msg = " + ioWork.get());
        }
    }

    private static long sumRange(long start, long end) {
        long sum = 0;
        for (long i = start; i <= end; i++) {
            sum += i;
        }
        return sum;
    }
}`,
          explanation: {
            ar: "توجيه المهام الحسابية إلى مجمع منصة محدود بعدد النوى ومهام I/O إلى الخيوط الافتراضية يضمن أقصى استفادة من العتاد دون تنافس غير ضروري.",
            en: "Routing CPU-bound tasks to a core-sized platform pool and I/O-bound tasks to virtual threads maximizes hardware utilization with zero unnecessary context switching.",
          },
          expectedOutput: `CPU sum = 500000500000
I/O msg = API response ready`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "حماية الخدمة من التضخم غير المحدود للمهام",
            en: "Protect Services from Unbounded Virtual Thread Fan-Out",
          },
          body: {
            ar: "رغم خفّة الخيوط الافتراضية، إلا أن قبول طلبات بلا حد دون `Semaphore` أو مهلة زمنية يسمح لهجمات DoS باستنزاف اتصالات قاعدة البيانات أو ذاكرة الـ Heap. طبّق دائمًا تحديد المعدل (Rate Limiting) والمهل الصريحة.",
            en: "Even though virtual threads are cheap, accepting unbounded concurrent tasks without a `Semaphore` or timeout still lets DoS traffic exhaust database pools, file descriptors, or heap memory. Always enforce concurrency limits and timeouts.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تجميع الخيوط الافتراضية (Pooling Virtual Threads)",
          en: "Pooling Virtual Threads",
        },
        body: {
          ar: "لا تضع الخيوط الافتراضية داخل `FixedThreadPool`. صُممت لتكون رخيصة وتُنشأ لكل مهمة وتُهمل فور انتهائها.",
          en: "Never reuse virtual threads in a fixed pool. Create one virtual thread per task, and use `Semaphore` if you need to throttle concurrent access to a scarce resource.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخدام ThreadLocal لتخزين كائنات كبيرة",
          en: "Caching Heavy Objects in ThreadLocal",
        },
        body: {
          ar: "لأن كل خيط افتراضي يحتفظ بنسخته الخاصة من `ThreadLocal` ولا يُعاد تدويره، قد يؤدي ذلك إلى استهلاك مفرط للذاكرة (Memory Bloat).",
          en: "Because virtual threads are short-lived and plentiful, storing expensive buffers or connections in `ThreadLocal` multiplies memory usage and can trigger OutOfMemoryError.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تشغيل 100 مهمة محاكاة I/O باستخدام الخيوط الافتراضية",
          en: "Run 100 Simulated I/O Calls on Virtual Threads",
        },
        prompt: {
          ar: "اكتب برنامجًا يُنشئ 100 مهمة باستخدام `Executors.newVirtualThreadPerTaskExecutor()`، تنتظر كل مهمة 80ms وتُعيد رقمها، ثم اطبع العدد الإجمالي والزمن الكلي.",
          en: "Submit 100 tasks to `Executors.newVirtualThreadPerTaskExecutor()`, each sleeping 80ms and returning its index. Print the count of completed tasks and total elapsed milliseconds.",
        },
        requirements: {
          ar: [
            "استخدم `try-with-resources` لإغلاق الـ Executor.",
            "تحقّق أن كل المهام تُنفّذ على خيوط افتراضية.",
            "تحقّق أن الزمن الكلي أقل بكثير من `100 * 80ms`.",
          ],
          en: [
            "Close the executor with `try-with-resources`.",
            "Verify tasks execute on virtual threads.",
            "Observe that elapsed time is far below `100 * 80ms`.",
          ],
        },
        hint: {
          ar: "خزّن كائنات `Future<Integer>` في قائمة ثم اجمع نتائجها بعد `submit`.",
          en: "Collect `Future<Integer>` objects in a list and read them with `get()` after submitting all 100 tasks.",
        },
        solution: {
          language: "java",
          code: `import java.time.Duration;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

public class HundredVirtualTasks {
    public static void main(String[] args) throws Exception {
        Instant start = Instant.now();
        List<Future<Integer>> futures = new ArrayList<>();

        try (ExecutorService executor = Executors.newVirtualThreadPerTaskExecutor()) {
            for (int i = 1; i <= 100; i++) {
                final int id = i;
                futures.add(executor.submit(() -> {
                    Thread.sleep(Duration.ofMillis(80));
                    return id;
                }));
            }
        }

        int count = 0;
        for (Future<Integer> future : futures) {
            if (future.get() > 0) count++;
        }
        long elapsed = Duration.between(start, Instant.now()).toMillis();
        System.out.println("Completed=" + count + " elapsedMs=" + elapsed);
    }
}`,
          explanation: {
            ar: "تنفّذ الخيوط الافتراضية المهام الـ 100 بالتزامن فتنتهي في زمن قريب من 80ms بدلًا من 8 ثوانٍ.",
            en: "All 100 virtual threads sleep concurrently, completing in roughly 80ms instead of 8 seconds.",
          },
        },
      },
      {
        title: {
          ar: "استبدال synchronized بـ ReentrantLock لتفادي التثبيت",
          en: "Refactor Pinned synchronized Method to ReentrantLock",
        },
        prompt: {
          ar: "لديك صنف `ReportFetcher` يستخدم `synchronized` حول عملية انتظار 50ms. أعد كتابته بـ `ReentrantLock` وأضف `Semaphore` يحدّ التزامن إلى 5 طلبات متزامنة.",
          en: "Refactor a `ReportFetcher` that blocks for 50ms inside `synchronized` to use `ReentrantLock` for mutual exclusion where needed and a `Semaphore(5)` to throttle concurrent calls.",
        },
        requirements: {
          ar: [
            "أزل `synchronized` من حول عملية الانتظار.",
            "احرص على تحرير كل من `Semaphore` و`ReentrantLock` داخل `finally`.",
            "استخدم `Executors.newVirtualThreadPerTaskExecutor()`.",
          ],
          en: [
            "Remove `synchronized` around the blocking sleep.",
            "Always release both `Semaphore` and `ReentrantLock` inside `finally`.",
            "Run 15 tasks using `Executors.newVirtualThreadPerTaskExecutor()`.",
          ],
        },
        hint: {
          ar: "استعمل `semaphore.acquire()` قبل استدعاء `Thread.sleep` ثم `semaphore.release()` في `finally`.",
          en: "Acquire the semaphore before sleeping, update the counter safely with `ReentrantLock`, and release both in `finally`.",
        },
        solution: {
          language: "java",
          code: `import java.time.Duration;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Semaphore;
import java.util.concurrent.locks.ReentrantLock;

public class ReportFetcherRefactored {
    private final Semaphore limit = new Semaphore(5);
    private final ReentrantLock statsLock = new ReentrantLock();
    private int fetchedCount = 0;

    public void fetchReport(int id) throws InterruptedException {
        limit.acquire();
        try {
            Thread.sleep(Duration.ofMillis(50));
            statsLock.lock();
            try {
                fetchedCount++;
            } finally {
                statsLock.unlock();
            }
        } finally {
            limit.release();
        }
    }

    public int getFetchedCount() {
        statsLock.lock();
        try {
            return fetchedCount;
        } finally {
            statsLock.unlock();
        }
    }

    public static void main(String[] args) {
        ReportFetcherRefactored fetcher = new ReportFetcherRefactored();
        try (ExecutorService executor = Executors.newVirtualThreadPerTaskExecutor()) {
            for (int i = 0; i < 15; i++) {
                final int id = i;
                executor.submit(() -> {
                    try {
                        fetcher.fetchReport(id);
                    } catch (InterruptedException e) {
                        Thread.currentThread().interrupt();
                    }
                });
            }
        }
        System.out.println("Reports fetched = " + fetcher.getFetchedCount());
    }
}`,
          explanation: {
            ar: "يتحكم `Semaphore` في عدد العمليات المتزامنة دون تثبيت خيوط الحامل، ويقتصر دور `ReentrantLock` على تحديث العداد في الذاكرة فقط.",
            en: "`Semaphore` throttles concurrent I/O without pinning carriers, while `ReentrantLock` guards only the brief in-memory counter increment.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الخيوط الافتراضية في Java 21 (JEP 444) خفيفة وتديرها JVM فوق خيوط الحامل (Carrier Threads).",
      "استخدم `Executors.newVirtualThreadPerTaskExecutor()` لمهام I/O الحاجزة، ولا تقم بتجميعها.",
      "لتحديد الوصول إلى قاعدة بيانات أو API خارجي استخدم `Semaphore`.",
      "في Java 21، تجنّب `synchronized` حول عمليات I/O لمنع التثبيت (Pinning) واستخدم `ReentrantLock`.",
      "المهام المقيدة بالمعالج (CPU-bound) تبقى أنسب لمجمع خيوط منصة محدود بعدد النوى.",
    ],
    takeawaysEn: [
      "Virtual threads (JEP 444 in Java 21) are lightweight JVM-scheduled threads multiplexed onto carrier OS threads.",
      "Use `Executors.newVirtualThreadPerTaskExecutor()` for I/O-bound work; never pool virtual threads.",
      "Throttle scarce downstream resources such as database pools with a `Semaphore`.",
      "Avoid `synchronized` around blocking I/O in Java 21 to prevent carrier pinning; use `ReentrantLock` instead.",
      "Keep CPU-bound work on a bounded platform thread pool sized to available processor cores.",
    ],
    glossary: [
      {
        term: "Virtual Thread",
        definition: {
          ar: "خيط خفيف تديره آلة Java الافتراضية (JVM) ولا يرتبط بشكل دائم بخيط نظام تشغيل.",
          en: "A lightweight thread managed by the JVM that is not permanently bound to a dedicated operating-system thread.",
        },
      },
      {
        term: "Carrier Thread",
        definition: {
          ar: "خيط منصة (OS thread) يُنفّذ عليه الخيط الافتراضي تعليماته مؤقتًا قبل فصله عند الانتظار.",
          en: "The underlying platform OS thread onto which the JVM mounts a virtual thread while it executes.",
        },
      },
      {
        term: "Pinning",
        definition: {
          ar: "حالة تمنع JVM من فصل الخيط الافتراضي عن خيط الحامل عند حصول انتظار داخل `synchronized` أو شيفرة native.",
          en: "A condition where a virtual thread cannot unmount from its carrier thread while blocked inside `synchronized` or native code.",
        },
      },
      {
        term: "Semaphore",
        definition: {
          ar: "أداة تزامن تحدّ عدد الخيوط المسموح لها بالوصول المتزامن إلى مورد محدود مثل اتصالات قاعدة البيانات.",
          en: "A concurrency synchronizer that bounds the number of threads permitted to access a scarce resource simultaneously.",
        },
      },
    ],
    code: `import java.time.Duration;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Semaphore;
import java.util.concurrent.atomic.AtomicInteger;

public class VirtualThreadsSummary {
    public static void main(String[] args) {
        Semaphore apiLimit = new Semaphore(10);
        AtomicInteger done = new AtomicInteger();

        try (ExecutorService executor = Executors.newVirtualThreadPerTaskExecutor()) {
            for (int i = 1; i <= 50; i++) {
                executor.submit(() -> {
                    apiLimit.acquireUninterruptibly();
                    try {
                        Thread.sleep(Duration.ofMillis(40));
                        done.incrementAndGet();
                    } catch (InterruptedException e) {
                        Thread.currentThread().interrupt();
                    } finally {
                        apiLimit.release();
                    }
                });
            }
        }

        System.out.println("Finished virtual tasks = " + done.get());
    }
}`,
    quiz: [
      {
        questionAr: "ما الفرق المعماري الأساسي بين الخيوط الافتراضية وخيوط المنصة في Java 21؟",
        questionEn: "What is the key architectural difference between virtual threads and platform threads in Java 21?",
        optionsAr: [
          "الخيوط الافتراضية تُجدول بواسطة JVM بنسبة M:N فوق خيوط الحامل.",
          "الخيوط الافتراضية أسرع حسابيًا على المعالج بعشرة أضعاف.",
          "الخيوط الافتراضية لا يمكن أن تتسبب في أي نوع من حالات السباق.",
          "الخيوط الافتراضية مخصصة فقط لبرامج سطح المكتب.",
        ],
        optionsEn: [
          "Virtual threads are JVM-scheduled M:N over a small pool of carrier OS threads.",
          "Virtual threads execute CPU loops 10x faster per core.",
          "Virtual threads make race conditions impossible.",
          "Virtual threads only work in desktop GUI apps.",
        ],
        answer: 0,
        explanationAr: "يتم تعدد إرسال الخيوط الافتراضية فوق خيوط الحامل مما يخفض تكلفة الانتظار في مهام I/O بشكل هائل.",
        explanationEn: "Virtual threads are multiplexed onto carrier OS threads, making blocking I/O cheap and scalable.",
      },
      {
        questionAr: "ما الذي يسبب مشكلة التثبيت (Pinning) في Java 21؟",
        questionEn: "What causes carrier-thread pinning in Java 21?",
        optionsAr: [
          "استخدام Thread.ofVirtual().name().",
          "تنفيذ عملية I/O حاجزة أو sleep داخل كتلة synchronized أو دالة native.",
          "استخدام ConcurrentHashMap مع عدة خيوط.",
          "إغلاق ExecutorService باستخدام try-with-resources.",
        ],
        optionsEn: [
          "Calling Thread.ofVirtual().name().",
          "Blocking on I/O or sleep while inside a synchronized block or native JNI frame.",
          "Sharing a ConcurrentHashMap across threads.",
          "Closing an ExecutorService with try-with-resources.",
        ],
        answer: 1,
        explanationAr: "في Java 21، يتعذر فصل الخيط الافتراضي عن خيط الحامل عند حجزه داخل `synchronized`؛ استخدم `ReentrantLock` بدلًا منه.",
        explanationEn: "In Java 21, blocking inside `synchronized` pins the virtual thread to its carrier; prefer `ReentrantLock` around blocking I/O.",
      },
      {
        questionAr: "ما الأداة الموصى بها لتقييد عدد الطلبات المتزامنة لقاعدة البيانات عند استخدام الخيوط الافتراضية؟",
        questionEn: "What is the recommended way to throttle concurrent database access when using virtual threads?",
        optionsAr: [
          "تجميع الخيوط الافتراضية في FixedThreadPool.",
          "استخدام Semaphore بعدد تصاريح يناسب سعة قاعدة البيانات.",
          "استخدام Thread.sleep عشوائي في بداية كل طلب.",
          "تعطيل جمع القمامة (GC).",
        ],
        optionsEn: [
          "Pooling virtual threads inside a FixedThreadPool.",
          "Using a Semaphore with permits matching the database capacity.",
          "Adding a random Thread.sleep at the start of every request.",
          "Disabling garbage collection.",
        ],
        answer: 1,
        explanationAr: "لا تُجمَّع الخيوط الافتراضية؛ بل يُستخدم `Semaphore` للتحكم الصريح في عدد الوصولات المتزامنة للمورد المحدود.",
        explanationEn: "Never pool virtual threads; bound concurrent access to scarce resources explicitly with a `Semaphore`.",
      },
      {
        questionAr: "أي نوع من الأحمال يستفيد أكثر من الخيوط الافتراضية؟",
        questionEn: "Which workload benefits most from virtual threads?",
        optionsAr: [
          "مهام الضغط والتشفير الكثيف (CPU-bound).",
          "الخوادم عالية التزامن ذات عمليات I/O حاجزة مثل HTTP وقاعدة البيانات.",
          "تطبيقات سطر الأوامر أحادية الخيط.",
          "حساب مصفوفات رياضية متواصلة دون أي انتظار.",
        ],
        optionsEn: [
          "Heavy encryption and video compression (CPU-bound).",
          "High-concurrency servers dominated by blocking I/O (HTTP, DB calls).",
          "Single-threaded CLI utilities.",
          "Tight matrix-multiplication loops with no I/O.",
        ],
        answer: 1,
        explanationAr: "تتألق الخيوط الافتراضية في مهام I/O حيث يقضي الخيط معظم وقته منتظرًا استجابة خارجية.",
        explanationEn: "Virtual threads shine on I/O-bound workloads where tasks spend most of their lifetime waiting on network or disk responses.",
      },
    ],
  },
  {
    slug: "java-jvm-memory-gc-profiling",
    titleAr: "ذاكرة JVM وجمع القمامة والأداء",
    titleEn: "JVM Memory, Garbage Collection, and Profiling",
    summaryAr:
      "فهم بنية ذاكرة آلة Java الافتراضية (JVM) في Java 21 LTS: أجيال الـ Heap وإطارات المكدس (Stack Frames) ومنطقة Metaspace، والمقارنة العملية بين G1 GC وZGC، واكتشاف أنماط تسرب الذاكرة الشائعة في المخبأ الساكن والمستمعين، وضبط رايات الحجم الآمنة واتباع سير عمل احترافي للتشخيص والقياس (Profiling).",
    summaryEn:
      "Understand Java 21 LTS JVM memory layout: Heap generations, Stack frames, and Metaspace; compare G1 GC with Generational ZGC; identify memory leak patterns involving static caches and unremoved listeners; configure safe sizing flags; and apply a disciplined profiling workflow.",
    duration: "70 دقيقة",
    source:
      "https://docs.oracle.com/en/java/javase/21/gctuning/introduction-garbage-collection-tuning.html",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "فهم الكائنات والمراجع وعمر المتغيرات المحلية مقابل حقول الكائنات.",
      "معرفة أساسية بتشغيل تطبيقات Java عبر سطر الأوامر (`java -cp ...`).",
      "دراية بمفهوم الاستثناءات مثل `OutOfMemoryError` و`StackOverflowError`.",
    ],
    prerequisitesEn: [
      "Understanding of objects, references, and variable lifetimes (local vs instance vs static).",
      "Basic familiarity with launching Java applications from the command line (`java`).",
      "Awareness of JVM memory errors such as `OutOfMemoryError` and `StackOverflowError`.",
    ],
    objectivesAr: [
      "رسم خريطة مناطق ذاكرة JVM: Heap (Young/Old) وStack Frames وMetaspace.",
      "التمييز بين جامع القمامة G1 GC وZGC (بما فيه Generational ZGC في Java 21) واختيار الأنسب لمستوى SLA.",
      "رصد أسباب تسرب الذاكرة في Java مثل المجموعات الساكنة غير المحدودة والمستمعين غير المحررين.",
      "استخدام رايات JVM الآمنة للحاويات (`-XX:MaxRAMPercentage`, `-XX:+HeapDumpOnOutOfMemoryError`).",
      "تطبيق منهجية القياس والتشخيص (`jcmd`, `jfr`, JMC) قبل تعديل أي إعدادات أداء.",
    ],
    objectivesEn: [
      "Map core JVM memory regions: Heap generations (Young/Old), thread Stack frames, and Metaspace.",
      "Compare G1 GC with ZGC (including Generational ZGC in Java 21) to match latency and throughput targets.",
      "Identify Java memory leaks caused by unbounded static caches, unclosed resources, and lingering listeners.",
      "Apply container-safe sizing and diagnostic flags (`-XX:MaxRAMPercentage`, `-XX:+HeapDumpOnOutOfMemoryError`).",
      "Follow an evidence-driven profiling workflow using `jcmd`, JDK Flight Recorder (JFR), and heap dumps.",
    ],
    explanationAr: [
      "تدير آلة Java الافتراضية (JVM) الذاكرة تلقائيًا نيابةً عن المبرمج، لكن الأداء العالي والاعتمادية في الإنتاج يتطلبان فهم أين تعيش البيانات. تُخزَّن **إطارات المكدس (Stack Frames)** لكل خيط على حدة وتحتوي على المتغيرات المحلية ومراجع الكائنات، بينما يُعد **الـ Heap** المساحة المشتركة التي تُخصَّص فيها جميع الكائنات وتُدار بواسطة جامع القمامة (Garbage Collector).",
      "تعتمد معظم التطبيقات على **فرضية الأجيال الضعيفة (Weak Generational Hypothesis)**، أي أن أغلب الكائنات تموت بسرعة. لذلك يُقسَّم الـ Heap منطقيًا إلى **الجيل الشاب (Young Generation: Eden + Survivor)** الذي يُجمع بتكرار وسرعة فائقة، و**الجيل القديم (Old/Tenured Generation)** الذي يستقر فيه ما يعيش طويلًا. أما البيانات الوصفية للأصناف (Class Metadata) فتُخزَّن خارج الـ Heap داخل **Metaspace** في الذاكرة الأصلية.",
      "في Java 21 LTS يُعد **G1 GC** الجامع الافتراضي المتوازن بين الإنتاجية وزمن التوقف، بينما يقدّم **ZGC** (ومعه **Generational ZGC** الجديد في Java 21 عبر `-XX:+UseZGC -XX:+ZGenerational`) أزمنة توقف منخفضة جدًا تقارب المللي ثانية أو أقل حتى مع heaps ضخمة بحجم عشرات أو مئات الغيغابايت.",
      "رغم وجود GC، يمكن حدوث **تسرب ذاكرة (Memory Leak)** في Java عندما تظل مراجع لكائنات غير مستخدمة محفوظة في جذر حي (GC Root) مثل خريطة `static` غير محدودة أو مستمع أحداث لم يُلغَ تسجيله. القاعدة الذهبية هي: **قِس أولًا** باستخدام JFR و`jcmd` قبل تغيير أي رايات GC.",
    ],
    explanationEn: [
      "Although the JVM automates memory management, reliable production engineering requires knowing where data lives. Each thread owns a **Stack** of method frames holding local primitives and object references, whereas the **Heap** is the shared region where object instances reside and are reclaimed by the Garbage Collector (GC).",
      "Because most objects die young (the **weak generational hypothesis**), collectors partition the heap logically into a **Young Generation** (Eden and Survivor spaces) collected cheaply and frequently, and an **Old (Tenured) Generation** for long-lived objects. Loaded class metadata lives outside the heap in native memory inside **Metaspace**.",
      "In Java 21 LTS, **G1 GC** is the default balanced collector, offering predictable pauses and strong throughput. **ZGC**—enhanced with **Generational ZGC** in Java 21 (`-XX:+UseZGC -XX:+ZGenerational`)—achieves sub-millisecond pause times even on multi-gigabyte heaps for latency-sensitive services.",
      "Automatic GC does **not** eliminate **memory leaks**. Leaks occur whenever obsolete objects stay reachable from GC roots—for instance, inside unbounded `static` caches, `ThreadLocal` variables, or unremoved event listeners. Always follow one rule: **profile with evidence** (`jcmd`, JFR, heap dumps) before tuning GC flags.",
    ],
    sections: [
      {
        title: {
          ar: "مناطق ذاكرة JVM: Heap وStack وMetaspace",
          en: "JVM Memory Regions: Heap, Stack, and Metaspace",
        },
        paragraphs: {
          ar: [
            "يمكنك استعراض استخدام ذاكرة الـ Heap برمجيًا عبر `Runtime.getRuntime()` أو `ManagementFactory.getMemoryMXBean()` لمراقبة التخصيص الفوري.",
            "انتبه أن نفاد Stack يُطلق `StackOverflowError` (غالبًا بسبب استدعاء ذاتي لا نهائي)، بينما نفاد Heap يُطلق `java.lang.OutOfMemoryError: Java heap space`، ونفاد Metaspace يُطلق `OutOfMemoryError: Metaspace`.",
          ],
          en: [
            "You can inspect live JVM memory statistics programmatically via `Runtime.getRuntime()` or `ManagementFactory.getMemoryMXBean()`.",
            "Remember the distinct failure signals: exhausting a thread's stack triggers `StackOverflowError` (usually runaway recursion), exhausting the heap raises `OutOfMemoryError: Java heap space`, and exhausting class metadata triggers `OutOfMemoryError: Metaspace`.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.lang.management.ManagementFactory;
import java.lang.management.MemoryMXBean;
import java.lang.management.MemoryUsage;

public class JvmMemorySnapshot {
    public static void main(String[] args) {
        MemoryMXBean memoryBean = ManagementFactory.getMemoryMXBean();
        MemoryUsage heap = memoryBean.getHeapMemoryUsage();
        MemoryUsage nonHeap = memoryBean.getNonHeapMemoryUsage();

        System.out.printf("Heap used: %.2f MB / max: %.2f MB%n",
            heap.getUsed() / (1024.0 * 1024.0),
            heap.getMax() / (1024.0 * 1024.0));

        System.out.printf("Non-Heap (incl. Metaspace) used: %.2f MB%n",
            nonHeap.getUsed() / (1024.0 * 1024.0));
    }
}`,
          explanation: {
            ar: "يقرأ البرنامج إحصائيات الـ Heap والمنطقة خارج الـ Heap (التي تشمل Metaspace وشيفرة JIT) مباشرة من `MemoryMXBean`.",
            en: "The snippet queries live Heap and Non-Heap (Metaspace and code cache) metrics directly through JMX `MemoryMXBean`.",
          },
          expectedOutput: `Heap used: 4.12 MB / max: 2048.00 MB
Non-Heap (incl. Metaspace) used: 11.45 MB`,
        },
        table: {
          title: {
            ar: "مقارنة G1 GC وZGC (Generational) في Java 21 LTS",
            en: "G1 GC vs Generational ZGC in Java 21 LTS",
          },
          headers: {
            ar: ["الخاصية", "G1 GC (الافتراضي)", "Generational ZGC"],
            en: ["Attribute", "G1 GC (Default)", "Generational ZGC"],
          },
          rows: [
            {
              cellsAr: ["راية التفعيل", "مفعّل تلقائيًا (`-XX:+UseG1GC`)", "`-XX:+UseZGC -XX:+ZGenerational`"],
              cellsEn: ["JVM flag", "Enabled by default (`-XX:+UseG1GC`)", "`-XX:+UseZGC -XX:+ZGenerational`"],
            },
            {
              cellsAr: ["أزمنة التوقف (Pauses)", "عادةً 10–200ms حسب الهدف", "أقل من 1ms غالبًا حتى مع heaps ضخمة"],
              cellsEn: ["Pause times", "Typically 10–200ms target", "Sub-millisecond even on huge heaps"],
            },
            {
              cellsAr: ["الإنتاجية (Throughput)", "ممتازة ومتوازنة لمعظم الخدمات", "مرتفعة جدًا مع استهلاك CPU/ذاكرة أعلى قليلًا"],
              cellsEn: ["Throughput", "Excellent balance for most apps", "Very high, with slightly higher CPU/headroom cost"],
            },
            {
              cellsAr: ["حالة الاستخدام المثالية", "تطبيقات ويب عامة وخدمات مصغرة قياسية", "أنظمة بزمن استجابة صارم (P99 منخفض جدًا)"],
              cellsEn: ["Ideal workload", "General web apps and microservices", "Strict low-latency APIs (tight P99 SLAs)"],
            },
          ],
        },
      },
      {
        title: {
          ar: "أنماط تسرب الذاكرة: المخبأ الساكن غير المحدود",
          en: "Memory Leak Patterns: Unbounded Static Caches",
        },
        paragraphs: {
          ar: [
            "السبب الأول لتسرب الذاكرة في خدمات Java هو تخزين البيانات داخل `static Map` ينمو بلا سقف ولا يحذف العناصر القديمة أبدًا. وبما أن الحقل الساكن يُعد GC Root حيًا طوال عمر التطبيق، لا يمكن لجامع القمامة تحرير تلك الكائنات.",
            "الحل العملي لمخبأ خفيف داخل الذاكرة هو تحديد سعة قصوى بسياسة إخلاء (LRU) مثل `LinkedHashMap` مع تجاوز `removeEldestEntry`، أو استخدام مكتبة cache متخصصة ذات سياسات TTL وحجم محدود.",
          ],
          en: [
            "The single most common Java memory leak is an unbounded `static Map` cache that inserts entries forever without eviction. Because static fields remain reachable from GC roots for the lifetime of the JVM, GC can never reclaim them.",
            "Always bound in-memory caches with a maximum capacity and eviction policy—for example, a `LinkedHashMap` overriding `removeEldestEntry` for simple LRU behavior, or a production cache library with size and TTL limits.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.Map;

public class BoundedCacheDemo {
    private static final int MAX_ENTRIES = 3;

    // Thread-safe LRU cache capped at MAX_ENTRIES to prevent unbounded heap growth
    private static final Map<String, String> SAFE_CACHE = Collections.synchronizedMap(
        new LinkedHashMap<>(16, 0.75f, true) {
            @Override
            protected boolean removeEldestEntry(Map.Entry<String, String> eldest) {
                return size() > MAX_ENTRIES;
            }
        }
    );

    public static void main(String[] args) {
        SAFE_CACHE.put("u1", "Sara");
        SAFE_CACHE.put("u2", "Omar");
        SAFE_CACHE.put("u3", "Noor");
        SAFE_CACHE.get("u1"); // refresh recency
        SAFE_CACHE.put("u4", "Zaid"); // evicts u2

        System.out.println("Cache keys = " + SAFE_CACHE.keySet());
    }
}`,
          explanation: {
            ar: "عند إضافة العنصر الرابع `u4`، يُحذف الأقدم استخدامًا (`u2`) تلقائيًا لأن `u1` قُرئ مؤخرًا. هكذا يبقى حجم الذاكرة ثابتًا مهما طال تشغيل الخدمة.",
            en: "Inserting `u4` automatically evicts the least-recently-used entry (`u2`) because `u1` was accessed recently, guaranteeing bounded heap memory.",
          },
          expectedOutput: `Cache keys = [u3, u1, u4]`,
        },
      },
      {
        title: {
          ar: "تسرب المستمعين (Listeners) وإدارة الموارد",
          en: "Listener Leaks and Explicit Unregistration",
        },
        paragraphs: {
          ar: [
            "يحدث تسرب خفي آخر عندما يسجّل كائن قصير العمر نفسه داخل ناشر أحداث طويل العمر (Event Bus / Subject) ثم يُنسى إلغاء تسجيله. يظل الناشر ممسكًا بمرجع قوي إلى المستمع فيمنع جمعه.",
            "الحل هو توفير دالة `unregister()` أو إرجاع كائن `AutoCloseable` يُلغى التسجيل عند خروجه من `try-with-resources`، أو استخدام `WeakReference` في الحالات المناسبة.",
          ],
          en: [
            "Another subtle leak arises when short-lived components register listeners on a long-lived event bus and never unsubscribe. Strong references retained by the publisher keep every dead listener pinned in the heap.",
            "Always provide explicit `unregister()` methods—or return an `AutoCloseable` subscription handle used with `try-with-resources`—to guarantee deterministic cleanup.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.function.Consumer;

public class EventBusCleanupDemo {
    static class EventBus {
        private final List<Consumer<String>> listeners = new CopyOnWriteArrayList<>();

        AutoCloseable subscribe(Consumer<String> listener) {
            listeners.add(listener);
            return () -> listeners.remove(listener);
        }

        void publish(String event) {
            for (Consumer<String> listener : listeners) {
                listener.accept(event);
            }
        }

        int listenerCount() {
            return listeners.size();
        }
    }

    public static void main(String[] args) throws Exception {
        EventBus bus = new EventBus();
        try (AutoCloseable sub = bus.subscribe(msg -> System.out.println("Got: " + msg))) {
            bus.publish("order.created");
            System.out.println("Active listeners inside block: " + bus.listenerCount());
        }
        System.out.println("Active listeners after exit: " + bus.listenerCount());
    }
}`,
          explanation: {
            ar: "إرجاع `AutoCloseable` من `subscribe` يضمن حذف المستمع فور الخروج من كتلة `try`، ما يمنع تراكم المراجع الميتة.",
            en: "Returning an `AutoCloseable` handle guarantees listener removal on exit from `try-with-resources`, preventing lingering strong references.",
          },
          expectedOutput: `Got: order.created
Active listeners inside block: 1
Active listeners after exit: 0`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "ملاحظة أمنية حول Heap Dumps",
            en: "Security Caution: Heap Dumps Contain Secrets",
          },
          body: {
            ar: "عند تفعيل `-XX:+HeapDumpOnOutOfMemoryError`، يحتوي ملف `.hprof` الناتج على كامل محتوى الـ Heap بما قد يشمل كلمات المرور، رموز JWT، ومفاتيح API. خزّنه في مسار مقيّد الصلاحيات وحذفه بعد التحليل، ولا ترفعه أبدًا إلى Git أو أنظمة عامة.",
            en: "Heap dumps produced by `-XX:+HeapDumpOnOutOfMemoryError` contain raw in-memory data—including passwords, JWTs, API keys, and PII. Restrict file permissions, keep dumps out of version control, and delete them securely after diagnosis.",
          },
        },
      },
      {
        title: {
          ar: "رايات الحجم الآمنة وسير عمل القياس (Profiling Workflow)",
          en: "Safe Sizing Flags and Profiling Workflow",
        },
        paragraphs: {
          ar: [
            "في الحاويات (Docker/Kubernetes)، استخدم `-XX:MaxRAMPercentage=75.0` بدلًا من `-Xmx` الثابت عند تغيير حدود الذاكرة ديناميكيًا، واترك مساحة كافية لـ Metaspace ومكدسات الخيوط والذاكرة الأصلية.",
            "يتبع مهندس الأداء أربع خطوات متسلسلة: (1) جمع مقاييس خط الأساس (CPU وRSS وزمن توقف GC)، (2) تسجيل ملف JFR خفيف (`jcmd <pid> JFR.start duration=60s filename=app.jfr`)، (3) تحليل مواقع التخصيص (Allocation Hotspots) والجمود، (4) التحقق من أثر التغيير بقياس جديد.",
          ],
          en: [
            "Inside containers (Docker/Kubernetes), prefer `-XX:MaxRAMPercentage=75.0` over hard-coded `-Xmx` values so the JVM adapts automatically to container limits while reserving headroom for Metaspace, thread stacks, and native buffers.",
            "Follow a four-step profiling loop: (1) capture baseline latency, RSS, and GC pause metrics; (2) record a low-overhead JFR profile via `jcmd <pid> JFR.start duration=60s filename=app.jfr`; (3) inspect allocation hotspots and lock contention; (4) re-measure after each single change.",
          ],
        },
        code: {
          language: "java",
          snippet: `public class SafeJvmFlagsReference {
    public static void main(String[] args) {
        String command = """
            java \\
              -XX:MaxRAMPercentage=75.0 \\
              -XX:+UseG1GC \\
              -XX:+ExitOnOutOfMemoryError \\
              -XX:+HeapDumpOnOutOfMemoryError \\
              -XX:HeapDumpPath=/var/dumps/app.hprof \\
              -Xlog:gc*:file=/var/log/gc.log:time,level,tags:filecount=5,filesize=10m \\
              -jar app.jar
            """;
        System.out.println(command);
    }
}`,
          explanation: {
            ar: "راية `-XX:+ExitOnOutOfMemoryError` تُعيد تشغيل الحاوية فورًا بدل بقائها في حالة تالفة، بينما ينظّم `-Xlog:gc*` تدوير سجلات GC حتى لا تمتلئ مساحة القرص.",
            en: "`-XX:+ExitOnOutOfMemoryError` lets orchestrators restart a broken container cleanly, while rotating `-Xlog:gc*` files prevent GC logs from filling disk space.",
          },
          expectedOutput: `java \\
  -XX:MaxRAMPercentage=75.0 \\
  -XX:+UseG1GC \\
  -XX:+ExitOnOutOfMemoryError \\
  -XX:+HeapDumpOnOutOfMemoryError \\
  -XX:HeapDumpPath=/var/dumps/app.hprof \\
  -Xlog:gc*:file=/var/log/gc.log:time,level,tags:filecount=5,filesize=10m \\
  -jar app.jar`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "لا تستدعِ System.gc() في الشيفرة الإنتاجية",
            en: "Do Not Call System.gc() in Production Code",
          },
          body: {
            ar: "استدعاء `System.gc()` مجرد تلميح غير مضمون وقد يسبب توقف Full GC مكلفًا يضرب زمن الاستجابة. اترك جدولة جمع القمامة لخوارزميات JVM.",
            en: "Calling `System.gc()` is only a hint and can trigger expensive stop-the-world Full GC pauses. Let the JVM schedule collections autonomously.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "ضبط MaxRAMPercentage إلى 100% داخل الحاوية",
          en: "Setting MaxRAMPercentage Near 100% in Containers",
        },
        body: {
          ar: "تستهلك JVM ذاكرة إضافية خارج الـ Heap (Metaspace وJIT وStacks وDirect Buffers). إعطاء الـ Heap كامل ذاكرة الحاوية يجعل نظام التشغيل يقتل العملية بـ OOMKilled.",
          en: "The JVM requires non-heap memory for Metaspace, JIT code cache, thread stacks, and direct buffers. Allocating near 100% to the heap causes the Linux OOM killer to terminate the container.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الضبط الأعمى لرايات GC دون قياس",
          en: "Cargo-Cult GC Flag Tuning Without Profiling",
        },
        body: {
          ar: "نسخ عشرات رايات GC من الإنترنت دون تسجيل JFR أو سجلات GC يؤدي غالبًا إلى أداء أسوأ ومشاكل صعبة التتبع.",
          en: "Copying legacy GC flags from blog posts without JFR data or GC logs frequently degrades throughput and hides the real allocation bottleneck.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "بناء مخبأ LRU محدود السعة",
          en: "Build a Bounded LRU Cache",
        },
        prompt: {
          ar: "اكتب صنفًا باسم `BoundedStringCache` يغلّف `LinkedHashMap` بسعة قصوى يحددها المستخدم، واطبع العناصر المتبقية بعد إدخال 5 عناصر في مخبأ سعته 3.",
          en: "Create a `BoundedStringCache` backed by a `LinkedHashMap` with a configurable maximum size. Insert 5 entries into a cache of size 3 and print the surviving keys.",
        },
        requirements: {
          ar: [
            "فعّل `accessOrder = true` في مُنشئ `LinkedHashMap`.",
            "اجعل الوصول متزامنًا باستخدام `Collections.synchronizedMap`.",
            "تأكد أن حجم المخبأ لا يتجاوز 3 أبدًا.",
          ],
          en: [
            "Enable `accessOrder = true` in the `LinkedHashMap` constructor.",
            "Wrap it with `Collections.synchronizedMap` for thread safety.",
            "Verify the cache size never exceeds 3.",
          ],
        },
        hint: {
          ar: "تجاوز الدالة `removeEldestEntry` لإعادة `size() > maxSize`.",
          en: "Override `removeEldestEntry` to return `size() > maxSize`.",
        },
        solution: {
          language: "java",
          code: `import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.Map;

public class BoundedStringCache {
    private final Map<String, String> store;

    public BoundedStringCache(int maxSize) {
        this.store = Collections.synchronizedMap(new LinkedHashMap<>(16, 0.75f, true) {
            @Override
            protected boolean removeEldestEntry(Map.Entry<String, String> eldest) {
                return size() > maxSize;
            }
        });
    }

    public void put(String key, String value) {
        store.put(key, value);
    }

    public int size() {
        return store.size();
    }

    public String keys() {
        synchronized (store) {
            return store.keySet().toString();
        }
    }

    public static void main(String[] args) {
        BoundedStringCache cache = new BoundedStringCache(3);
        cache.put("k1", "v1");
        cache.put("k2", "v2");
        cache.put("k3", "v3");
        cache.put("k4", "v4");
        cache.put("k5", "v5");
        System.out.println("Size=" + cache.size() + " keys=" + cache.keys());
    }
}`,
          explanation: {
            ar: "يحافظ المخبأ على أحدث 3 مفاتيح فقط (`k3, k4, k5`) ويُخلي المفاتيح الأقدم تلقائيًا.",
            en: "The cache retains only the three most recent keys (`k3, k4, k5`) and evicts older entries automatically.",
          },
        },
      },
      {
        title: {
          ar: "رصد أثر التخصيص داخل حلقة عبر MemoryMXBean",
          en: "Observe Allocation Delta via MemoryMXBean",
        },
        prompt: {
          ar: "اكتب برنامجًا يقيس الذاكرة المستخدمة في Heap قبل وبعد إنشاء قائمة تحتوي على 50,000 سلسلة نصية قصيرة، ويطبع الفرق بالميغابايت.",
          en: "Measure Heap usage via `MemoryMXBean` before and after allocating 50,000 short strings in an `ArrayList`, and print the delta in megabytes.",
        },
        requirements: {
          ar: [
            "استخدم `ManagementFactory.getMemoryMXBean().getHeapMemoryUsage().getUsed()`.",
            "احتفظ بالقائمة في متغير حي أثناء القياس الثاني.",
            "اطبع النتيجة بصيغة عشرية مقروءة (`%.2f MB`).",
          ],
          en: [
            "Use `ManagementFactory.getMemoryMXBean().getHeapMemoryUsage().getUsed()`.",
            "Keep the list reachable during the second measurement.",
            "Format output cleanly in MB (`%.2f MB`).",
          ],
        },
        hint: {
          ar: "اقسم الفرق بالبايت على `1024.0 * 1024.0` للحصول على الميغابايت.",
          en: "Divide the byte difference by `1024.0 * 1024.0` to convert to MiB.",
        },
        solution: {
          language: "java",
          code: `import java.lang.management.ManagementFactory;
import java.lang.management.MemoryMXBean;
import java.util.ArrayList;
import java.util.List;

public class AllocationDeltaDemo {
    public static void main(String[] args) {
        MemoryMXBean mx = ManagementFactory.getMemoryMXBean();
        long before = mx.getHeapMemoryUsage().getUsed();

        List<String> items = new ArrayList<>(50_000);
        for (int i = 0; i < 50_000; i++) {
            items.add("student-record-" + i);
        }

        long after = mx.getHeapMemoryUsage().getUsed();
        double deltaMb = (after - before) / (1024.0 * 1024.0);
        System.out.printf("Items=%d | Heap delta=%.2f MB%n", items.size(), deltaMb);
    }
}`,
          explanation: {
            ar: "يوفر `MemoryMXBean` قراءة سريعة للتغيّر في استهلاك Heap دون التأثير الكبير على الأداء.",
            en: "`MemoryMXBean` gives immediate visibility into heap allocation growth with negligible runtime overhead.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تُخزَّن المتغيرات المحلية في Stack Frames، والكائنات في Heap (Young/Old)، والبيانات الوصفية للأصناف في Metaspace.",
      "يوازن G1 GC بين الإنتاجية والتوقف، بينما يقدّم Generational ZGC في Java 21 توقفات دون المللي ثانية.",
      "تنتج تسربات الذاكرة في Java غالبًا عن المخابئ الساكنة غير المحدودة والمستمعين غير الملغاة تسجيلاتهم.",
      "داخل الحاويات استخدم `-XX:MaxRAMPercentage=75.0` مع تدوير سجلات GC ورايات تشخيص آمنة.",
      "اعتمد دائمًا على القياس (`jcmd`, JFR, JMC) قبل تعديل إعدادات جامع القمامة.",
    ],
    takeawaysEn: [
      "Local variables live in per-thread Stack frames, objects in the Heap (Young/Old), and class metadata in Metaspace.",
      "G1 GC balances throughput and pauses; Generational ZGC in Java 21 delivers sub-millisecond pauses for strict SLAs.",
      "Java memory leaks typically stem from unbounded static caches and forgotten event listeners.",
      "In containers, use `-XX:MaxRAMPercentage=75.0`, rotating GC logs, and `-XX:+ExitOnOutOfMemoryError`.",
      "Always profile with `jcmd`, JFR, and heap dumps before tuning GC flags.",
    ],
    glossary: [
      {
        term: "Heap",
        definition: {
          ar: "منطقة الذاكرة المشتركة بين جميع الخيوط التي تُخزّن فيها كائنات Java ويديرها جامع القمامة.",
          en: "The shared JVM memory area where object instances are allocated and reclaimed by the garbage collector.",
        },
      },
      {
        term: "Metaspace",
        definition: {
          ar: "منطقة في الذاكرة الأصلية (خارج Heap) لتخزين البيانات الوصفية للأصناف المحمّلة.",
          en: "Native memory region outside the Java heap used to store loaded class metadata.",
        },
      },
      {
        term: "GC Root",
        definition: {
          ar: "مرجع حي (مثل الحقول الساكنة أو المتغيرات على المكدس) يُعد نقطة بداية لتتبع الكائنات الحية.",
          en: "A live root reference (static field, active stack local, JNI handle) from which GC traces reachable objects.",
        },
      },
      {
        term: "JFR (JDK Flight Recorder)",
        definition: {
          ar: "أداة تشخيص مدمجة منخفضة الكلفة في JVM لتسجيل أحداث الـ Heap والخيوط وGC في الإنتاج.",
          en: "A low-overhead profiling engine built into the JVM for capturing GC, thread, and allocation events in production.",
        },
      },
    ],
    code: `import java.lang.management.ManagementFactory;
import java.lang.management.MemoryMXBean;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.Map;

public class JvmMemoryOverview {
    private static final Map<Integer, String> CACHE = Collections.synchronizedMap(
        new LinkedHashMap<>(16, 0.75f, true) {
            @Override
            protected boolean removeEldestEntry(Map.Entry<Integer, String> eldest) {
                return size() > 5;
            }
        }
    );

    public static void main(String[] args) {
        for (int i = 1; i <= 8; i++) {
            CACHE.put(i, "item-" + i);
        }
        MemoryMXBean mx = ManagementFactory.getMemoryMXBean();
        double heapMb = mx.getHeapMemoryUsage().getUsed() / (1024.0 * 1024.0);
        System.out.println("Bounded cache keys = " + CACHE.keySet());
        System.out.printf("Heap used = %.2f MB%n", heapMb);
    }
}`,
    quiz: [
      {
        questionAr: "أين تُخزَّن البيانات الوصفية للأصناف (Class Metadata) في Java 21؟",
        questionEn: "Where is loaded class metadata stored in Java 21?",
        optionsAr: [
          "في Metaspace داخل الذاكرة الأصلية خارج Heap.",
          "في Young Generation داخل Eden.",
          "داخل Stack Frame للخيط الرئيسي.",
          "داخل قرص التخزين المؤقت فقط.",
        ],
        optionsEn: [
          "In Metaspace in native memory outside the heap.",
          "In the Young Generation Eden space.",
          "Inside the main thread's stack frame.",
          "Exclusively on disk swap space.",
        ],
        answer: 0,
        explanationAr: "منذ Java 8 وحتى Java 21، تُحفظ البيانات الوصفية للأصناف داخل Metaspace في الذاكرة الأصلية.",
        explanationEn: "Since Java 8, JVM stores class metadata in native memory inside Metaspace.",
      },
      {
        questionAr: "ما الجامع الموصى بتجربته في Java 21 عندما يتطلب النظام توقفات GC أقل من المللي ثانية؟",
        questionEn: "Which collector in Java 21 is designed for sub-millisecond pause times?",
        optionsAr: [
          "Serial GC",
          "Parallel GC",
          "Generational ZGC (-XX:+UseZGC -XX:+ZGenerational)",
          "إيقاف GC تمامًا عبر الكود.",
        ],
        optionsEn: [
          "Serial GC",
          "Parallel GC",
          "Generational ZGC (-XX:+UseZGC -XX:+ZGenerational)",
          "Disabling GC entirely in application code.",
        ],
        answer: 2,
        explanationAr: "يقدّم ZGC (ومعه Generational ZGC في Java 21) توقفات منخفضة للغاية حتى مع heaps كبيرة.",
        explanationEn: "Generational ZGC targets sub-millisecond pause times regardless of heap size.",
      },
      {
        questionAr: "ما الخطر الأمني الرئيسي المرتبط بملفات Heap Dump (.hprof)؟",
        questionEn: "What is the primary security risk of JVM heap dump (.hprof) files?",
        optionsAr: [
          "تُبطئ شبكة الإنترنت الخارجية.",
          "قد تحتوي على كلمات مرور ورموز JWT ومفاتيح API نصيًا داخل الذاكرة.",
          "تحذف قاعدة البيانات عند إنشائها.",
          "لا يمكن حذفها من القرص.",
        ],
        optionsEn: [
          "They slow down external internet routing.",
          "They can contain plaintext passwords, JWTs, API keys, and PII from live memory.",
          "They wipe the connected database automatically.",
          "They cannot be removed from disk.",
        ],
        answer: 1,
        explanationAr: "ملف Heap Dump هو نسخة خام من الذاكرة وقد يحتوي على أي سر كان موجودًا أثناء العطل.",
        explanationEn: "A heap dump mirrors live object memory and frequently holds sensitive tokens and credentials.",
      },
      {
        questionAr: "لماذا يُفضَّل `-XX:MaxRAMPercentage=75.0` داخل الحاويات بدلًا من 100%؟",
        questionEn: "Why is `-XX:MaxRAMPercentage=75.0` preferred over 100% inside containers?",
        optionsAr: [
          "لترك مساحة كافية لـ Metaspace ومكدسات الخيوط والذاكرة الأصلية وتفادي OOMKilled.",
          "لأن Java ترفض العمل إذا زادت النسبة عن 75%.",
          "لزيادة سرعة القرص الصلب.",
          "لإلغاء الحاجة إلى G1 GC.",
        ],
        optionsEn: [
          "To leave headroom for Metaspace, thread stacks, and native buffers so the OS doesn't OOMKill the container.",
          "Because Java refuses to start above 75%.",
          "To double disk I/O bandwidth.",
          "To disable G1 GC automatically.",
        ],
        answer: 0,
        explanationAr: "ذاكرة الحاوية تشمل Heap والذاكرة غير الكومية معًا، لذا فإن ترك هامش يمنع إنهاء الحاوية المفاجئ.",
        explanationEn: "Reserving ~25% for non-heap JVM memory avoids hitting the container cgroup limit and being killed.",
      },
    ],
  },
  {
    slug: "java-http-client-json-apis",
    titleAr: "عميل HTTP الحديث والتعامل مع APIs",
    titleEn: "Modern HttpClient and API Integration",
    summaryAr:
      "إتقان `java.net.http.HttpClient` في Java 21 LTS: إرسال طلبات متزامنة وغير متزامنة، وضبط مهل الاتصال والطلب صراحةً، والتعامل مع رموز الحالة والرؤوس، والتحقق الصارم من شهادات TLS، وحماية الخدمات من ثغرات SSRF والحمولات غير الموثوقة (Untrusted Payloads).",
    summaryEn:
      "Master Java 21's standard `java.net.http.HttpClient`: building synchronous and asynchronous requests, setting explicit connect and request timeouts, inspecting HTTP status codes and headers, preserving strict TLS verification, and defending against SSRF and untrusted payload attacks.",
    duration: "60 دقيقة",
    source:
      "https://docs.oracle.com/en/java/javase/21/docs/api/java.net.http/java/net/http/HttpClient.html",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "فهم أساسيات بروتوكول HTTP (الطرق GET/POST، الرؤوس، رموز الحالة 2xx/4xx/5xx).",
      "معرفة `CompletableFuture` من الدرس الأول في هذه الوحدة.",
      "دراية بمبادئ معالجة الاستثناءات و`try-with-resources`.",
    ],
    prerequisitesEn: [
      "Basic understanding of HTTP (methods, headers, and status code families 2xx/4xx/5xx).",
      "Familiarity with `CompletableFuture` from earlier in this unit.",
      "Comfort with Java exception handling and `URI`/`Duration` APIs.",
    ],
    objectivesAr: [
      "بناء كائن `HttpClient` قابل لإعادة الاستخدام مع `connectTimeout` صريح وسياسة إعادة توجيه آمنة.",
      "تنفيذ طلبات متزامنة عبر `send()` وغير متزامنة عبر `sendAsync()` مع معالجة `timeout`.",
      "التعامل الدقيق مع رموز حالة HTTP (2xx مقابل 4xx/5xx) والتحقق من `Content-Type` وحجم الحمولة.",
      "تطبيق ضوابط الأمن الأساسية: إبقاء التحقق من TLS مفعّلًا، منع SSRF، وحجب الرموز السرية من السجلات.",
      "دمج استجابة JSON بأمان مع التحقق من المدخلات قبل تمريرها لمنطق الأعمال.",
    ],
    objectivesEn: [
      "Build a reusable `HttpClient` with explicit `connectTimeout` and conservative redirect policies.",
      "Issue synchronous requests via `send()` and non-blocking requests via `sendAsync()` with request timeouts.",
      "Handle HTTP status codes (2xx vs 4xx/5xx), validate `Content-Type`, and cap untrusted response sizes.",
      "Enforce essential security controls: strict TLS verification, SSRF allow-listing, and redacted logging.",
      "Validate untrusted JSON payloads defensively before passing parsed values to business logic.",
    ],
    explanationAr: [
      "وفّرت Java منذ الإصدار 11 عميل HTTP قياسيًا وحديثًا ضمن الوحدة `java.net.http`، وهو مستقر وناضج في Java 21 LTS. يدعم `HttpClient` بروتوكولي HTTP/1.1 وHTTP/2، وتعدد الإرسال (Multiplexing)، والاتصال الآمن TLS، ونموذجين للتنفيذ: متزامن (`send`) وغير متزامن (`sendAsync`) يعيد `CompletableFuture`.",
      "الممارسة الصحيحة هي **إنشاء `HttpClient` واحد ومشاركته** عبر التطبيق لأنه آمن للاستخدام المتزامن (Thread-safe) ويعيد استخدام اتصالات TCP/TLS تلقائيًا، مما يقلل زمن الاستجابة ويخفض استهلاك الموارد. في المقابل، فإن `HttpRequest` كائن غير قابل للتعديل (Immutable) يُبنى لكل طلب.",
      "في الأنظمة الإنتاجية، **لا تترك أي طلب HTTP دون مهلة زمنية صريحة**: اضبط `connectTimeout` على مستوى العميل و`timeout` على مستوى كل `HttpRequest`. فغياب المهل يجعل خيوط الخدمة عالقة إذا تعطلت الخدمة البعيدة.",
      "أخيرًا، تُعد كل استجابة API خارجية أو رابط يُمرره المستخدم **مدخلًا غير موثوق**. يجب الحفاظ على التحقق الافتراضي من شهادات TLS، والتحقق من أن الروابط الديناميكية تقع ضمن قائمة بيضاء (Allow-list) لمنع هجمات **تزوير الطلبات من جانب الخادم (SSRF)**، ورفض الحمولات الضخمة قبل تحليلها.",
    ],
    explanationEn: [
      "Standardized in `java.net.http` and mature in Java 21 LTS, `HttpClient` replaces the legacy `HttpURLConnection` API. It natively supports HTTP/1.1 and HTTP/2, connection pooling, strict TLS, synchronous `send()`, and non-blocking `sendAsync()` returning a `CompletableFuture`.",
      "Best practice is to **instantiate and reuse a single `HttpClient`** across your service because it is thread-safe and pools persistent TCP/TLS connections. Individual `HttpRequest` objects are immutable value builders created per call.",
      "In production, **never issue an HTTP call without explicit timeouts**: set `connectTimeout` on `HttpClient.Builder` and `timeout` on every `HttpRequest.Builder`. Missing timeouts turn slow upstream dependencies into cascading outages.",
      "Treat every remote URL and response body as **untrusted input**. Keep default TLS certificate verification enabled, validate user-influenced hosts against a strict allow-list to block **Server-Side Request Forgery (SSRF)**, verify `Content-Type`, and enforce size bounds before parsing JSON payloads.",
    ],
    sections: [
      {
        title: {
          ar: "بناء HttpClient وإرسال طلب GET متزامن بأمان",
          en: "Configuring HttpClient and Sending a Synchronous GET",
        },
        paragraphs: {
          ar: [
            "يضبط المثال التالي عميل HTTP باستخدام HTTP/2 ومهلة اتصال 5 ثوانٍ وسياسة `Redirect.NEVER` حتى لا يتبع العميل إعادة توجيه غير متوقعة نحو عناوين داخلية.",
            "لاحظ أن `HttpClient` يرمي `IOException` عند أخطاء الشبكة لكنه **لا يرمي استثناءً** لرموز 404 أو 500، لذا يجب فحص `response.statusCode()` دائمًا.",
          ],
          en: [
            "The builder below configures HTTP/2, a 5-second connect timeout, and `Redirect.NEVER` so the client cannot silently follow attacker-controlled redirects into internal networks.",
            "Remember that `HttpClient` throws `IOException` for transport errors, **not** for HTTP 404 or 500 responses. Always inspect `response.statusCode()` explicitly.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;

public class HttpClientSyncDemo {
    private static final HttpClient CLIENT = HttpClient.newBuilder()
        .version(HttpClient.Version.HTTP_2)
        .connectTimeout(Duration.ofSeconds(5))
        .followRedirects(HttpClient.Redirect.NEVER)
        .build();

    public static HttpRequest buildGetRequest(URI target) {
        return HttpRequest.newBuilder(target)
            .timeout(Duration.ofSeconds(10))
            .header("Accept", "application/json")
            .GET()
            .build();
    }

    public static void main(String[] args) {
        HttpRequest req = buildGetRequest(URI.create("https://api.example.org/v1/courses"));
        System.out.println("Prepared " + req.method() + " " + req.uri());
        System.out.println("Timeout = " + req.timeout().orElseThrow());
        System.out.println("Redirects = " + CLIENT.followRedirects());
        // Live call: HttpResponse<String> res = CLIENT.send(req, HttpResponse.BodyHandlers.ofString());
    }
}`,
          explanation: {
            ar: "يبني البرنامج `HttpClient` مشتركًا مع مهل صريحة وسياسة إعادة توجيه مغلقة، ثم يجهز طلب `HttpRequest` غير قابل للتعديل مع رأس `Accept: application/json`.",
            en: "The example configures a shared `HttpClient` with explicit timeouts and `Redirect.NEVER`, and builds an immutable JSON `GET` request ready for `CLIENT.send(...)`.",
          },
          expectedOutput: `Prepared GET https://api.example.org/v1/courses
Timeout = PT10S
Redirects = NEVER`,
        },
        table: {
          title: {
            ar: "مقارنة send() المتزامن وsendAsync() غير المتزامن",
            en: "Synchronous send() vs Asynchronous sendAsync()",
          },
          headers: {
            ar: ["المعيار", "`send()`", "`sendAsync()`"],
            en: ["Criterion", "`send()`", "`sendAsync()`"],
          },
          rows: [
            {
              cellsAr: ["قيمة الإرجاع", "`HttpResponse<T>`", "`CompletableFuture<HttpResponse<T>>`"],
              cellsEn: ["Return type", "`HttpResponse<T>`", "`CompletableFuture<HttpResponse<T>>`"],
            },
            {
              cellsAr: ["سلوك الخيط", "يحجب الخيط حتى تصل الاستجابة", "غير حاجز؛ يقبل تركيب `thenApply` و`thenCombine`"],
              cellsEn: ["Thread behavior", "Blocks calling thread until response", "Non-blocking; composable with `thenApply`/`thenCombine`"],
            },
            {
              cellsAr: ["الأنسب مع", "الخيوط الافتراضية في Java 21 وبرامج CLI", "مسارات Fan-Out/Fan-In أو تطبيقات Reactive"],
              cellsEn: ["Best paired with", "Java 21 virtual threads & CLI tools", "Async fan-out pipelines & non-blocking gateways"],
            },
          ],
        },
      },
      {
        title: {
          ar: "الطلبات غير المتزامنة بـ sendAsync() وإرسال POST JSON",
          en: "Asynchronous sendAsync() and JSON POST Requests",
        },
        paragraphs: {
          ar: [
            "عند إرسال بيانات JSON عبر `POST`، حدد `Content-Type: application/json` صراحةً واستخدم `HttpRequest.BodyPublishers.ofString(json)` مع ترميز UTF-8.",
            "يتكامل `sendAsync()` بسلاسة مع `CompletableFuture` لتحويل الاستجابة وفحص رمز الحالة دون حجب الخيط المستدعي.",
          ],
          en: [
            "When sending JSON via `POST`, explicitly set `Content-Type: application/json` and serialize the body with `HttpRequest.BodyPublishers.ofString(json)` (UTF-8 by default).",
            "`sendAsync()` integrates cleanly with `CompletableFuture`, letting you check status codes and transform bodies asynchronously.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.net.URI;
import java.net.http.HttpRequest;
import java.nio.charset.StandardCharsets;
import java.time.Duration;

public class HttpPostBuilderDemo {
    public static void main(String[] args) {
        String payload = """
            {"course":"java-21","level":"intermediate"}
            """.strip();

        HttpRequest post = HttpRequest.newBuilder(URI.create("https://api.example.org/v1/enroll"))
            .timeout(Duration.ofSeconds(10))
            .header("Content-Type", "application/json")
            .header("Accept", "application/json")
            .POST(HttpRequest.BodyPublishers.ofString(payload, StandardCharsets.UTF_8))
            .build();

        System.out.println("Method = " + post.method());
        System.out.println("Content-Type = " + post.headers().firstValue("Content-Type").orElse("none"));
        System.out.println("Payload bytes = " + payload.getBytes(StandardCharsets.UTF_8).length);
    }
}`,
          explanation: {
            ar: "تُبنى حمولة JSON باستخدام Text Block وتُرسل عبر `BodyPublishers.ofString` بترميز UTF-8 صريح مع مهلة 10 ثوانٍ.",
            en: "A Text Block formats the JSON payload, which is attached via `BodyPublishers.ofString` in explicit UTF-8 with a 10-second timeout.",
          },
          expectedOutput: `Method = POST
Content-Type = application/json
Payload bytes = 43`,
        },
      },
      {
        title: {
          ar: "حماية TLS ومنع هجمات SSRF",
          en: "Strict TLS Verification and SSRF Prevention",
        },
        paragraphs: {
          ar: [
            "يتحقق `HttpClient` افتراضيًا من سلسلة شهادات TLS ومطابقة اسم المضيف (Hostname Verification). **لا تقم أبدًا بتعطيل هذا التحقق** باستخدام `TrustManager` يقبل كل الشهادات، حتى في بيئات الاختبار المشتركة.",
            "لمنع **SSRF (Server-Side Request Forgery)**، تحقّق من أي رابط قبل إرساله: يجب أن يكون المخطط `https` فقط، واسم المضيف ضمن قائمة بيضاء صريحة (`ALLOWED_HOSTS`)، مع حظر عناوين loopback وlink-local والملفات المحلية.",
          ],
          en: [
            "`HttpClient` enforces strict TLS certificate chain and hostname verification by default. **Never bypass TLS validation** with a trust-all `TrustManager`, as doing so enables trivial man-in-the-middle interception.",
            "To prevent **Server-Side Request Forgery (SSRF)**, validate dynamic URIs before calling `send()`: require `https`, match the normalized host against an explicit allow-list (`ALLOWED_HOSTS`), and reject loopback/private/link-local addresses.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.net.URI;
import java.util.Locale;
import java.util.Set;

public class SsrfGuardDemo {
    private static final Set<String> ALLOWED_HOSTS = Set.of(
        "api.sanad-academy.example",
        "catalog.sanad-academy.example"
    );

    public static URI validateTargetUrl(String rawUrl) {
        URI uri = URI.create(rawUrl);
        String scheme = uri.getScheme();
        String host = uri.getHost();

        if (scheme == null || !"https".equalsIgnoreCase(scheme)) {
            throw new SecurityException("Only HTTPS URLs are allowed");
        }
        if (host == null || !ALLOWED_HOSTS.contains(host.toLowerCase(Locale.ROOT))) {
            throw new SecurityException("Host not in allow-list: " + host);
        }
        if (uri.getUserInfo() != null) {
            throw new SecurityException("Userinfo in URI is rejected");
        }
        return uri;
    }

    public static void main(String[] args) {
        System.out.println("Allowed: " + validateTargetUrl("https://api.sanad-academy.example/v1/health"));
        for (String bad : new String[]{"http://api.sanad-academy.example/v1", "https://127.0.0.1:8080/admin"}) {
            try {
                validateTargetUrl(bad);
            } catch (SecurityException ex) {
                System.out.println("Blocked: " + ex.getMessage());
            }
        }
    }
}`,
          explanation: {
            ar: "تفرض الدالة `validateTargetUrl` مخطط `https` فقط، وتتحقق من وجود المضيف في قائمة بيضاء، وترفض وجود بيانات اعتماد `user:pass@host` داخل الرابط.",
            en: "`validateTargetUrl` enforces `https`, checks a normalized host allow-list, and rejects embedded URI userinfo—blocking classic SSRF bypasses.",
          },
          expectedOutput: `Allowed: https://api.sanad-academy.example/v1/health
Blocked: Only HTTPS URLs are allowed
Blocked: Host not in allow-list: 127.0.0.1`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحقّق من كل حمولة API ومنع تسريب الرموز في السجلات",
            en: "Validate Untrusted Payloads and Redact Auth Headers",
          },
          body: {
            ar: "عند استقبال استجابة خارجية: افحص `statusCode()` و`Content-Type`، وحدّ أقصى حجم للحمولة لمنع هجمات استنزاف الذاكرة. ولا تطبع أبدًا رأس `Authorization` أو رموز `Bearer` في سجلات الأخطاء.",
            en: "Always verify `statusCode()`, confirm `Content-Type` is `application/json`, and enforce a maximum response byte size before parsing. Never log `Authorization` headers, API keys, or bearer tokens.",
          },
        },
      },
      {
        title: {
          ar: "فحص رمز الحالة وتحديد حجم الاستجابة قبل التحليل",
          en: "Status Handling and Bounded Response Validation",
        },
        paragraphs: {
          ar: [
            "تعامل مع كل فئة من رموز الحالة بوضوح: `2xx` للنجاح، `4xx` لخطأ في الطلب أو الصلاحية (لا يُعاد تلقائيًا)، و`5xx` لفشل خادم مؤقت قد يُعاد بتأخير تصاعدي محدود (Bounded Exponential Backoff).",
            "قبل تمرير نص الاستجابة إلى محلل JSON (مثل Jackson)، تحقق من أن `Content-Type` يبدأ بـ `application/json` وأن حجم الجسم لا يتجاوز الحد المسموح لتجنّب `OutOfMemoryError`.",
          ],
          en: [
            "Handle HTTP status classes intentionally: accept `2xx`, treat `4xx` as client/auth failures (do not blindly retry), and consider bounded exponential backoff with jitter only for idempotent `5xx` or network glitches.",
            "Before passing bodies to a JSON parser (such as Jackson), verify that `Content-Type` is `application/json` and that byte length stays under a safe maximum.",
          ],
        },
        code: {
          language: "java",
          snippet: `public class ResponseValidationDemo {
    private static final int MAX_BODY_BYTES = 1024; // 1 KB demo cap

    public static String validateResponse(int statusCode, String contentType, String body) {
        if (statusCode < 200 || statusCode >= 300) {
            throw new IllegalStateException("Unexpected HTTP status: " + statusCode);
        }
        if (contentType == null || !contentType.toLowerCase().startsWith("application/json")) {
            throw new IllegalArgumentException("Unexpected Content-Type: " + contentType);
        }
        if (body == null || body.length() > MAX_BODY_BYTES) {
            throw new IllegalArgumentException("Response body missing or exceeds size limit");
        }
        return body;
    }

    public static void main(String[] args) {
        String valid = validateResponse(200, "application/json; charset=utf-8", "{\"ok\":true}");
        System.out.println("Accepted JSON = " + valid);
        try {
            validateResponse(503, "text/html", "<html>Service Unavailable</html>");
        } catch (RuntimeException ex) {
            System.out.println("Rejected = " + ex.getMessage());
        }
    }
}`,
          explanation: {
            ar: "تضمن هذه الطبقة الدفاعية عدم تمرير صفحات خطأ HTML أو استجابات ضخمة إلى محلل JSON في التطبيق.",
            en: "This defensive gate prevents HTML error pages or oversized payloads from ever reaching the JSON parser.",
          },
          expectedOutput: `Accepted JSON = {"ok":true}
Rejected = Unexpected HTTP status: 503`,
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إنشاء HttpClient جديد مع كل طلب",
          en: "Creating a New HttpClient Per Request",
        },
        body: {
          ar: "إنشاء `HttpClient.newHttpClient()` داخل حلقة يمنع إعادة استخدام اتصالات TCP/TLS ويهدر الذاكرة ومقابس النظام. شارك نسخة واحدة على مستوى الخدمة.",
          en: "Calling `HttpClient.newHttpClient()` inside request loops disables connection pooling and leaks sockets/threads under load. Reuse one shared client instance.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تعطيل التحقق من TLS لتجاوز أخطاء الشهادة",
          en: "Disabling TLS Verification to Silence Certificate Errors",
        },
        body: {
          ar: "تركيب `TrustManager` فارغ يعرّض الاتصال بالكامل لهجمات التنصت والتلاعب (MITM). أضف شهادة CA الصحيحة إلى TrustStore بدلًا من تعطيل الفحص.",
          en: "Installing a no-op `TrustManager` exposes all traffic to man-in-the-middle attacks. Always trust the proper CA certificate in a TrustStore instead.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "مدقق روابط آمن ضد SSRF",
          en: "Implement an SSRF-Safe URI Validator",
        },
        prompt: {
          ar: "اكتب دالة `isSafeApiUri(String url, Set<String> allowList)` تتحقق أن الرابط يستخدم `https`، ويقع مضيفه في القائمة البيضاء، ولا يحتوي على `userInfo` أو منفذ غير 443.",
          en: "Write `isSafeApiUri(String url, Set<String> allowList)` that returns `true` only if the scheme is `https`, the host is allow-listed, `userInfo` is absent, and port is default (`-1`) or `443`.",
        },
        requirements: {
          ar: [
            "تعامل مع `IllegalArgumentException` إذا كان النص ليس URI صالحًا.",
            "قارن اسم المضيف بعد تحويله إلى أحرف صغيرة.",
            "اختبر رابطًا سليمًا ورابطًا بمنفذ 8080 ورابط `http`.",
          ],
          en: [
            "Catch `IllegalArgumentException` for malformed URI strings.",
            "Compare hostnames case-insensitively.",
            "Test a valid URL, a port-8080 URL, and an `http` URL.",
          ],
        },
        hint: {
          ar: "تحقق من `uri.getPort() == -1 || uri.getPort() == 443` بعد فحص المخطط والمضيف.",
          en: "Check `uri.getPort() == -1 || uri.getPort() == 443` alongside scheme and allow-list checks.",
        },
        solution: {
          language: "java",
          code: `import java.net.URI;
import java.util.Locale;
import java.util.Set;

public class SafeUriValidator {
    public static boolean isSafeApiUri(String url, Set<String> allowList) {
        try {
            URI uri = URI.create(url);
            if (!"https".equalsIgnoreCase(uri.getScheme())) return false;
            if (uri.getUserInfo() != null) return false;
            if (uri.getPort() != -1 && uri.getPort() != 443) return false;
            String host = uri.getHost();
            return host != null && allowList.contains(host.toLowerCase(Locale.ROOT));
        } catch (IllegalArgumentException e) {
            return false;
        }
    }

    public static void main(String[] args) {
        Set<String> allowed = Set.of("api.sanad.example");
        System.out.println(isSafeApiUri("https://api.sanad.example/v1/users", allowed));
        System.out.println(isSafeApiUri("https://api.sanad.example:8080/v1/users", allowed));
        System.out.println(isSafeApiUri("http://api.sanad.example/v1/users", allowed));
    }
}`,
          explanation: {
            ar: "تفحص الدالة كل مسارات التجاوز الشائعة في SSRF قبل السماح ببناء الطلب.",
            en: "The validator blocks downgraded schemes, non-standard ports, malformed URIs, and embedded userinfo before a request is ever built.",
          },
        },
      },
      {
        title: {
          ar: "حجب الرأس السري قبل تسجيل تفاصيل الطلب",
          en: "Redact Sensitive Headers Before Logging",
        },
        prompt: {
          ar: "اكتب دالة `formatHeadersForLog(Map<String, String> headers)` تستبدل قيمة الرؤوس الحساسة (`Authorization`, `Cookie`, `X-Api-Key`) بالنص `[REDACTED]` دون تعديل الخريطة الأصلية.",
          en: "Write `formatHeadersForLog(Map<String, String> headers)` returning a sanitized log string where `Authorization`, `Cookie`, and `X-Api-Key` (case-insensitive) are replaced with `[REDACTED]`.",
        },
        requirements: {
          ar: [
            "اجعل مطابقة أسماء الرؤوس غير حساسة لحالة الأحرف.",
            "لا تعدّل الخريطة المُمرَّرة.",
            "أظهر الرؤوس غير الحساسة مثل `Accept` كما هي.",
          ],
          en: [
            "Match header names case-insensitively.",
            "Do not mutate the input map.",
            "Preserve non-sensitive headers such as `Accept`.",
          ],
        },
        hint: {
          ar: "استخدم `Set<String>` بأحرف صغيرة مع `key.toLowerCase(Locale.ROOT)`.",
          en: "Store lowercase sensitive header names in a `Set` and check `key.toLowerCase(Locale.ROOT)`.",
        },
        solution: {
          language: "java",
          code: `import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

public class HeaderRedactor {
    private static final Set<String> SENSITIVE = Set.of("authorization", "cookie", "x-api-key");

    public static String formatHeadersForLog(Map<String, String> headers) {
        return headers.entrySet().stream()
            .map(entry -> {
                String key = entry.getKey();
                String val = SENSITIVE.contains(key.toLowerCase(Locale.ROOT))
                    ? "[REDACTED]"
                    : entry.getValue();
                return key + "=" + val;
            })
            .collect(Collectors.joining(", "));
    }

    public static void main(String[] args) {
        Map<String, String> headers = Map.of(
            "Accept", "application/json",
            "Authorization", "Bearer secret-token-value",
            "X-Api-Key", "demo-key"
        );
        System.out.println(formatHeadersForLog(headers));
    }
}`,
          explanation: {
            ar: "تحمي هذه الدالة السجلات من تسريب بيانات المصادقة حتى عند تفعيل مستوى تسجيل `DEBUG`.",
            en: "Redacting sensitive headers keeps diagnostic logs useful without exposing bearer tokens or API keys.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أنشئ `HttpClient` واحدًا وأعد استخدامه مع `connectTimeout` صريح وسياسة `Redirect.NEVER` عند التعامل مع روابط خارجية.",
      "اضبط `timeout` على كل `HttpRequest` وتحقّق دائمًا من `statusCode()` يدويًا.",
      "حافظ على التحقق الافتراضي من TLS، ولا تعطّله أبدًا في الإنتاج أو بيئات الاختبار المشتركة.",
      "امنع SSRF عبر فرض `https` وقائمة بيضاء للمضيفين ورفض `userInfo`.",
      "تحقق من `Content-Type` وحجم الحمولة قبل تحليل JSON، واحجب الرؤوس السرية من السجلات.",
    ],
    takeawaysEn: [
      "Reuse a single `HttpClient` configured with explicit `connectTimeout` and conservative redirect handling.",
      "Set a `timeout` on every `HttpRequest` and check `response.statusCode()` explicitly.",
      "Preserve default TLS certificate and hostname verification at all times.",
      "Mitigate SSRF by requiring `https`, checking a strict host allow-list, and rejecting embedded URI userinfo.",
      "Verify `Content-Type` and payload size bounds before parsing JSON, and redact auth headers in logs.",
    ],
    glossary: [
      {
        term: "HttpClient",
        definition: {
          ar: "عميل HTTP القياسي في `java.net.http` الذي يدعم HTTP/2 والطلبات المتزامنة وغير المتزامنة وإعادة استخدام الاتصالات.",
          en: "Java's standard HTTP client in `java.net.http` supporting HTTP/2, sync/async calls, and connection pooling.",
        },
      },
      {
        term: "SSRF",
        definition: {
          ar: "ثغرة تزوير الطلبات من جانب الخادم تسمح للمهاجم بإجبار التطبيق على إرسال طلبات إلى شبكات أو خدمات داخلية.",
          en: "Server-Side Request Forgery: a vulnerability allowing attackers to induce the server to issue requests to unintended internal targets.",
        },
      },
      {
        term: "TLS Verification",
        definition: {
          ar: "التحقق من صحة شهادة الخادم ومطابقة اسم المضيف لضمان سرية الاتصال وسلامته ومنع هجمات التنصت.",
          en: "Validating the server's certificate chain and hostname during the TLS handshake to prevent MITM attacks.",
        },
      },
      {
        term: "Idempotency",
        definition: {
          ar: "خاصية تعني أن تكرار العملية نفسها (مثل GET أو PUT) يعطي الأثر نفسه دون آثار جانبية مكررة.",
          en: "The property that executing the same request multiple times (e.g., GET or PUT) produces the same state as executing it once.",
        },
      },
    ],
    code: `import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.time.Duration;
import java.util.Locale;
import java.util.Set;

public class SafeHttpClientOverview {
    private static final Set<String> ALLOW_LIST = Set.of("api.sanad.example");
    private static final HttpClient CLIENT = HttpClient.newBuilder()
        .version(HttpClient.Version.HTTP_2)
        .connectTimeout(Duration.ofSeconds(5))
        .followRedirects(HttpClient.Redirect.NEVER)
        .build();

    private static URI validate(String raw) {
        URI uri = URI.create(raw);
        if (!"https".equalsIgnoreCase(uri.getScheme())) {
            throw new SecurityException("HTTPS required");
        }
        String host = uri.getHost();
        if (host == null || !ALLOW_LIST.contains(host.toLowerCase(Locale.ROOT))) {
            throw new SecurityException("Disallowed host");
        }
        return uri;
    }

    public static void main(String[] args) {
        URI target = validate("https://api.sanad.example/v1/status");
        HttpRequest request = HttpRequest.newBuilder(target)
            .timeout(Duration.ofSeconds(10))
            .header("Accept", "application/json")
            .GET()
            .build();
        System.out.println("Ready: " + request.method() + " " + request.uri());
        System.out.println("Client redirects: " + CLIENT.followRedirects());
    }
}`,
    quiz: [
      {
        questionAr: "ما أفضل ممارسة لإنشاء كائن HttpClient في تطبيق خادم Java؟",
        questionEn: "What is the recommended lifecycle for HttpClient in a Java server application?",
        optionsAr: [
          "إنشاء نسخة جديدة مع كل طلب HTTP.",
          "إنشاء نسخة واحدة ومشاركتها لأنها Thread-safe وتعيد استخدام الاتصالات.",
          "إنشاء نسخة لكل حقل في كل كائن.",
          "عدم استخدام HttpClient إطلاقًا مع الخيوط الافتراضية.",
        ],
        optionsEn: [
          "Create a fresh HttpClient for every single HTTP request.",
          "Create and reuse a shared HttpClient instance because it is thread-safe and pools connections.",
          "Store a new HttpClient in every entity object.",
          "Never use HttpClient with virtual threads.",
        ],
        answer: 1,
        explanationAr: "`HttpClient` آمن للتزامن ويدير مجمع اتصالات داخليًا، لذا فإن إعادة استخدامه تحسّن الأداء وتمنع استنزاف المقابس.",
        explanationEn: "`HttpClient` is thread-safe and pools TCP/TLS connections, so sharing one instance minimizes latency and socket usage.",
      },
      {
        questionAr: "ماذا يفعل HttpClient افتراضيًا إذا أعاد الخادم البعيد رمز الحالة 404؟",
        questionEn: "How does HttpClient behave by default when the remote server responds with HTTP 404?",
        optionsAr: [
          "يرمي استثناء IOException تلقائيًا.",
          "يعيد كائن HttpResponse ويترك لك فحص statusCode() == 404.",
          "يعيد محاولة الطلب 10 مرات تلقائيًا.",
          "يغلق JVM.",
        ],
        optionsEn: [
          "It throws IOException automatically.",
          "It returns an HttpResponse normally; your code must check statusCode().",
          "It retries the request 10 times automatically.",
          "It terminates the JVM.",
        ],
        answer: 1,
        explanationAr: "رموز الخطأ HTTP (مثل 404 و500) تُعد استجابات HTTP صالحة؛ لا يرمي `HttpClient` استثناءً إلا عند فشل الشبكة أو المهلة.",
        explanationEn: "HTTP 4xx/5xx responses are valid HTTP replies, so `HttpClient` returns them normally without throwing.",
      },
      {
        questionAr: "أي إجراء يحدّ مباشرةً من ثغرة SSRF عند جلب روابط ديناميكية؟",
        questionEn: "Which control directly mitigates SSRF when fetching dynamic URLs?",
        optionsAr: [
          "تعطيل التحقق من شهادات TLS.",
          "فرض https فقط والتحقق من وجود المضيف في قائمة بيضاء صريحة ورفض Redirect العشوائي.",
          "زيادة مهلة الطلب إلى ساعة كاملة.",
          "استخدام FollowRedirects.ALWAYS دائمًا.",
        ],
        optionsEn: [
          "Disabling TLS certificate validation.",
          "Enforcing HTTPS, allow-listing target hostnames, and disabling blind redirects.",
          "Raising request timeouts to one hour.",
          "Always configuring Redirect.ALWAYS.",
        ],
        answer: 1,
        explanationAr: "القائمة البيضاء للمضيفين ومنع إعادة التوجيه المفتوحة تمنع إجبار الخادم على مخاطبة خدمات داخلية.",
        explanationEn: "Strict host allow-listing, HTTPS enforcement, and conservative redirects block requests to internal services.",
      },
      {
        questionAr: "لماذا يجب عدم تسجيل رأس Authorization في سجلات الأخطاء عند فشل طلب API؟",
        questionEn: "Why must Authorization headers never be logged on failed API calls?",
        optionsAr: [
          "لأنه يكسر تنسيق UTF-8.",
          "لأنه يسرّب رموز الوصول أو مفاتيح API إلى السجلات مما يعرّض الحسابات للاختراق.",
          "لأن HttpClient يمنع قراءة اسم الرأس.",
          "لأنه يرفع استهلاك الـ CPU.",
        ],
        optionsEn: [
          "It breaks UTF-8 formatting in log files.",
          "It leaks bearer tokens or API keys into logs, enabling credential theft.",
          "HttpClient forbids reading header names.",
          "It causes excessive CPU consumption.",
        ],
        answer: 1,
        explanationAr: "رؤوس المصادقة أسرار حساسة يجب حجبها (`[REDACTED]`) قبل كتابتها في أي سجل.",
        explanationEn: "Auth headers contain sensitive secrets and should always be redacted before logging.",
      },
    ],
  },
];
