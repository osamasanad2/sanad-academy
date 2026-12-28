import type { CourseLesson } from "@/data/course-types";

export const linuxUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "bash-scripting-basics",
    titleAr: "أساسيات Bash Scripting: متغيرات وشروط وحلقات ووسائط",
    titleEn:
      "Bash scripting basics: variables, conditions, loops, and arguments",
    summaryAr:
      "السكربت قائمة أوامر محفوظة تعمل بلا حضورك: متغيرات تحمل قيمًا، وشروط تتفرع، وحلقات تكرر، ووسائط $1 و$@ تجعله أداة عامة، ورموز خروج تعلن النجاح أو الفشل. Bash لغة غريبة الأطوار — مسافات حول = تكسر الإسناد، واقتباس المتغيرات ينقذ من المسافات في الأسماء — لكن إتقان أساسياتها بأمان يحول عملًا يدويًا متكررًا إلى أتمتة موثوقة.",
    summaryEn:
      "A script is a saved command list working without your presence: variables hold values, conditions branch, loops repeat, arguments $1 and $@ make it a general tool, exit codes announce success or failure. Bash is quirky—spaces around = break assignment, quoting variables saves you from spaces in names—but mastering its basics safely turns repeated manual work into reliable automation.",
    duration: "80 دقيقة",
    source: "https://www.gnu.org/software/bash/manual/bash.html",
    prerequisitesAr: [
      "الوحدة الأولى: أوامر وأنابيب وصلاحيات وسكربت صحة أول.",
      "مجلد ~/bin في PATH وصلاحية تنفيذ مفهومة.",
      "سنكتب سكربتات تجريبية آمنة فقط.",
    ],
    prerequisitesEn: [
      "Unit one: commands, pipes, permissions, first health script.",
      "~/bin in PATH and execute permission understood.",
      "We write safe practice scripts only.",
    ],
    objectivesAr: [
      "كتابة سكربت بهيكل مهني: shebang وset ومتغيرات ورسائل.",
      "استخدام متغيرات واقتباس صحيح واستبدال أوامر $(...).",
      "شروط if واختبارات ملفات وأعداد ونصوص بـ[[ ]].",
      "حلقات for وwhile ومعالجة وسائط $1 و$@ و$#.",
      "رموز خروج مقصودة ورسائل خطأ على stderr.",
    ],
    objectivesEn: [
      "Write a script with professional structure: shebang, set, variables, messages.",
      "Use variables, correct quoting, and command substitution $(...).",
      "Conditions with if and file/number/string tests via [[ ]].",
      "for and while loops; handle arguments $1, $@, $#.",
      "Deliberate exit codes and error messages on stderr.",
    ],
    explanationAr: [
      'المتغير إسناد بلا مسافات: name=Sanad ثم $name أو ${name} للاستخدام، واقتباس مزدوج حوله دائمًا "$name" حتى لا تنقسم قيمة فيها مسافات لوسائط عدة. استبدال الأمر $(date +%F) يلتقط مخرج أمر في متغير. متغيرات خاصة: $1 أول وسيط، $@ كل الوسائط، $# عددها، $? رمز خروج آخر أمر، $$ رقم عملية السكربت.',
      'الشروط: if [[ -f "$file" ]]; then ... elif ... else ... fi. اختبارات ملفات: -f ملف عادي، -d مجلد، -r مقروء، -s غير فارغ. أعداد: -eq و-gt و-lt داخل [[ ]] أو (( )) حسابيًا. نصوص: = و!= و-z فارغ و-n غير فارغ. [[ ]] الحديثة أأمن من [ ] القديمة في الاقتباس والأنماط.',
      "الحلقات: for f in *.log; do ... done تعالج كل مطابقة، وfor i in {1..5} عدّاد، وwhile read -r line تقرأ ملفًا سطرًا سطرًا بأمان. كسر الحلقة break ومتابعتها continue. حلقة على مخرجات ls خطأ شائع ينكسر مع المسافات؛ النجوم أو find -print0 أصح.",
      "هيكل مهني: shebang، set -euo pipefail لإيقاف مبكر عند خطأ ومتغير غير معرف وفشل أنبوب، دوال صغيرة، فحص وسائط ورسالة استخدام Usage على stderr ورمز خروج غير صفر عند خطأ استخدام. سكربت يصمت عند الفشل أخطر من سكربت يصرخ؛ الأتمتة الموثوقة تفشل بصوت عالٍ ومبكرًا.",
    ],
    explanationEn: [
      "Variable assignment has no spaces: name=Sanad, then $name or ${name} to use, always double-quoted \"$name\" so a value with spaces does not split into several arguments. Command substitution $(date +%F) captures a command's output into a variable. Special variables: $1 first argument, $@ all arguments, $# their count, $? last exit code, $$ script's process number.",
      'Conditions: if [[ -f "$file" ]]; then ... elif ... else ... fi. File tests: -f regular file, -d directory, -r readable, -s non-empty. Numbers: -eq, -gt, -lt inside [[ ]] or (( )) arithmetically. Strings: =, !=, -z empty, -n non-empty. Modern [[ ]] is safer than old [ ] for quoting and patterns.',
      "Loops: for f in *.log; do ... done processes each match; for i in {1..5} counter; while read -r line reads a file line by line safely. break exits, continue skips. Looping over ls output is a common error breaking on spaces; globs or find -print0 are correct.",
      "Professional structure: shebang, set -euo pipefail for early stop on error, undefined variable, pipe failure; small functions; argument check with Usage message on stderr and non-zero exit on misuse. A script silent on failure is more dangerous than one that screams; reliable automation fails loud and early.",
    ],
    sections: [
      {
        title: {
          ar: "متغيرات واقتباس واستبدال أوامر",
          en: "Variables, quoting, command substitution",
        },
        paragraphs: {
          ar: [
            "جرّب كسر الإسناد بمسافات لترى الخطأ، ثم الصواب. قيمة فيها مسافات بلا اقتباس تنقسم وسيطين فيفشل أمر أو يعمل على ملفين خطأ. القاعدة: اقتبس كل توسع متغير ما لم تقصد الانقسام واعيًا.",
            "$(...) يلتقط مخرجًا: today=$(date +%F) وfiles=$(find . -type f | wc -l). احذر التقاط مخرجات ضخمة في متغير؛ ملفات وأنابيب أرحم بالذاكرة.",
          ],
          en: [
            "Try breaking assignment with spaces to see the error, then the correct form. A value with spaces unquoted splits into two arguments, failing a command or acting on two wrong files. Rule: quote every variable expansion unless you consciously intend splitting.",
            "$(...) captures output: today=$(date +%F), files=$(find . -type f | wc -l). Beware capturing huge output into a variable; files and pipes are kinder to memory.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# متغيرات بصحيح\nname=Sanad\necho "Hello, ${name}"\ntoday=$(date +%F)\necho "Today: $today"\nfile="my report.txt"\ntouch "$file" && ls -l "$file" && rm "$file"',
          explanation: {
            ar: "اقتباس يحمي اسمًا فيه مسافة من الانقسام.",
            en: "Quoting protects a spaced name from splitting.",
          },
          expectedOutput: "Hello, Sanad\nToday: 2026-12-28",
        },
        table: {
          title: {
            ar: "قرار: أي بنية تحكم؟",
            en: "Decision: which control structure?",
          },
          headers: {
            ar: ["الحاجة", "البنية", "مثال"],
            en: ["Need", "Structure", "Example"],
          },
          rows: [
            {
              cellsAr: ["فرع حسب شرط", "if [[ ]]", "if [[ -f $f ]]; then"],
              cellsEn: [
                "Branch on condition",
                "if [[ ]]",
                "if [[ -f $f ]]; then",
              ],
            },
            {
              cellsAr: ["خيارات نصية متعددة", "case", "case $1 in start)"],
              cellsEn: ["Multiple text options", "case", "case $1 in start)"],
            },
            {
              cellsAr: ["معالجة كل ملف مطابق", "for + glob", "for f in *.log"],
              cellsEn: [
                "Process each matching file",
                "for + glob",
                "for f in *.log",
              ],
            },
            {
              cellsAr: ["قراءة أسطر ملف", "while read", "while read -r line"],
              cellsEn: ["Read file lines", "while read", "while read -r line"],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مسافات حول = ليست إسنادًا",
            en: "Warning: spaces around = are not assignment",
          },
          body: {
            ar: "name = Sanad يشغّل أمرًا اسمه name؛ الإسناد name=Sanad ملتصق دائمًا.",
            en: "name = Sanad runs a command named name; assignment name=Sanad is always glued.",
          },
        },
      },
      {
        title: {
          ar: "شروط واختبارات عملية",
          en: "Conditions and practical tests",
        },
        paragraphs: {
          ar: [
            "افحص قبل الفعل: هل الملف موجود؟ هل المجلد قابل للكتابة؟ هل الوسيط معطى؟ سكربت يفحص مدخلاته يفشل برسالة واضحة بدل نصف عمل مكسور. رسائل الخطأ على stderr بـ>&2 ورمز خروج 1 أو 2 لخطأ استخدام.",
            'case أجمل من سلاسل elif الطويلة لخيارات نصية: case "$1" in start) ...;; stop) ...;; *) usage;; esac — نمط سكربتات خدمات كلاسيكي.',
          ],
          en: [
            "Check before acting: does the file exist? Is the directory writable? Was the argument given? A script checking inputs fails with a clear message instead of half-broken work. Error messages on stderr via >&2, exit code 1 or 2 for misuse.",
            'case is prettier than long elif chains for text options: case "$1" in start) ...;; stop) ...;; *) usage;; esac—the classic service-script pattern.',
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# شرطيات باختبارات ملف\ntarget="$HOME/linux-lab"\nif [[ -d "$target" ]]; then\n  echo "dir-ok: $target"\nelse\n  echo "missing: $target" >&2; exit 1\nfi\ncount=$(find "$target" -type f | wc -l)\nif (( count > 0 )); then echo "files: $count"; fi',
          explanation: {
            ar: "فحص مجلد وعدّ ملفات وشرط عددي.",
            en: "Directory check, file count, numeric condition.",
          },
          expectedOutput: "dir-ok: /home/you/linux-lab\nfiles: 12",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: [[ ]] بدل [ ] في Bash",
            en: "Tip: [[ ]] instead of [ ] in Bash",
          },
          body: {
            ar: "أأمن مع المتغيرات الفارغة والمسافات والأنماط؛ [ ] للتوافق مع sh فقط.",
            en: "Safer with empty variables, spaces, patterns; [ ] only for sh compatibility.",
          },
        },
      },
      {
        title: {
          ar: "حلقات ووسائط تجعل أداة عامة",
          en: "Loops and arguments make a general tool",
        },
        paragraphs: {
          ar: [
            "سكربت يأخذ مجلدًا وسيطًا ويعالج ملفاته: فحص $#، حلقة for على النجمة، عدّاد ومجموع. هكذا تولد أدواتك الشخصية في ~/bin: مهمة متكررة موثقة بوسائط ورسالة استخدام.",
            "while read -r line مع إعادة توجيه من ملف تقرأ أسطرًا بمسافات بأمان؛ IFS= يحفظ مسافات البداية. قراءة CSV معقدة بفواصل مقتبسة تتجاوز Bash إلى Python أو awk.",
          ],
          en: [
            "A script taking a directory argument and processing its files: check $#, for loop over glob, counter and sum. Thus your personal ~/bin tools are born: a repeated task documented with arguments and usage message.",
            "while read -r line redirected from a file reads spaced lines safely; IFS= preserves leading spaces. Complex quoted CSV exceeds Bash into Python or awk.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# أداة عامة: عدّ أسطر في سجلات مجلد\ncat > ~/bin/logcount.sh <<\'EOF\'\n#!/usr/bin/env bash\nset -euo pipefail\nif [[ $# -ne 1 ]]; then echo "Usage: $0 <dir>" >&2; exit 2; fi\ntotal=0\nfor f in "$1"/*.log; do\n  [[ -f "$f" ]] || continue\n  lines=$(wc -l < "$f")\n  echo "$lines $f"\n  total=$((total + lines))\ndone\necho "total $total"\nEOF\nchmod 700 ~/bin/logcount.sh\n~/bin/logcount.sh ~/linux-lab/logs',
          explanation: {
            ar: "أداة عامة بوسيط وفحص وحلقة ومجموع.",
            en: "A general tool with argument, check, loop, total.",
          },
          expectedOutput: "6 /home/you/linux-lab/logs/access.log\ntotal 10",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: set -euo pipefail شبكة أمان",
            en: "Note: set -euo pipefail is a safety net",
          },
          body: {
            ar: "يوقف عند خطأ ومتغير فارغ وفشل مرحلة أنبوب؛ افهمه قبل نسخه أعمى في كل سكربت.",
            en: "Stops on error, empty variable, pipe stage failure; understand it before blindly copying everywhere.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: متغيرات بلا اقتباس",
          en: "Mistake: unquoted variables",
        },
        body: {
          ar: "مسافة واحدة في اسم ملف تقسم الوسائط وتكسر أو تحذف خطأ؛ اقتبس دائمًا.",
          en: "One space in a filename splits arguments and breaks or wrongly deletes; always quote.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حلقة على مخرجات ls",
          en: "Mistake: looping over ls output",
        },
        body: {
          ar: "تنكسر مع المسافات والأسماء الغريبة؛ نجمة أو find -print0 أصح.",
          en: "Breaks on spaces and odd names; glob or find -print0 is correct.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: سكربت يحذف بمتغير قد يفرغ",
          en: "Mistake: script deleting with a possibly empty variable",
        },
        body: {
          ar: 'rm -rf "$dir"/ مع dir فارغ كارثة؛ set -u وفحص -n ومسار مطلق متوقع.',
          en: 'rm -rf "$dir"/ with empty dir is disaster; set -u, -n check, expected absolute path.',
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أداة نسخ احتياطي صغيرة",
          en: "Exercise: small backup tool",
        },
        prompt: {
          ar: "سكربت يأخذ مجلدًا وينسخه إلى ~/linux-lab/backups بتاريخ اليوم في الاسم، مع فحص وسائط ورسالة نجاح ورمز خروج.",
          en: "A script taking a directory and copying it to ~/linux-lab/backups with today's date in the name, argument check, success message, exit code.",
        },
        requirements: {
          ar: ["set -euo pipefail واقتباس كامل.", "فحص وجود المجلد قبل النسخ."],
          en: [
            "set -euo pipefail and full quoting.",
            "Check directory exists before copying.",
          ],
        },
        hint: {
          ar: "cp -a وdate +%F وmkdir -p.",
          en: "cp -a, date +%F, mkdir -p.",
        },
        solution: {
          language: "bash",
          code: 'cat > ~/bin/backup-dir.sh <<\'EOF\'\n#!/usr/bin/env bash\nset -euo pipefail\n[[ $# -eq 1 && -d "$1" ]] || { echo "Usage: $0 <dir>" >&2; exit 2; }\ndest="$HOME/linux-lab/backups/$(basename "$1")-$(date +%F)"\nmkdir -p "$(dirname "$dest")"\ncp -a "$1" "$dest"\necho "backed up to $dest"\nEOF\nchmod 700 ~/bin/backup-dir.sh\n~/bin/backup-dir.sh ~/linux-lab/docs',
          explanation: {
            ar: "أداة نسخ مؤرخة بفحوص؛ بذرة درس النسخ الاحتياطي الكامل.",
            en: "Dated backup tool with checks; seed of the full backup lesson.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقرير ملفات بحلقة وشروط",
          en: "Exercise: file report with loop and conditions",
        },
        prompt: {
          ar: "سكربت يمر على ملفات مجلد وسيط ويطبع الكبير منها فوق 1KB فقط مع عدّاد، أو رسالة لا شيء.",
          en: "A script iterating a directory argument's files, printing only those over 1KB with a counter, or a nothing message.",
        },
        requirements: {
          ar: ["اختبار حجم بـstat أو find -size.", "عدّاد ورسالة حالة فارغة."],
          en: [
            "Size test via stat or find -size.",
            "Counter and empty-state message.",
          ],
        },
        hint: {
          ar: "stat -c%s للحجم بايتات و(( )).",
          en: "stat -c%s for size in bytes and (( )).",
        },
        solution: {
          language: "bash",
          code: 'cat > ~/bin/bigfiles.sh <<\'EOF\'\n#!/usr/bin/env bash\nset -euo pipefail\n[[ $# -eq 1 && -d "$1" ]] || { echo "Usage: $0 <dir>" >&2; exit 2; }\nfound=0\nfor f in "$1"/*; do\n  [[ -f "$f" ]] || continue\n  size=$(stat -c%s "$f")\n  if (( size > 1024 )); then echo "$size $f"; found=$((found+1)); fi\ndone\n(( found > 0 )) || echo "no files over 1KB"\nEOF\nchmod 700 ~/bin/bigfiles.sh\n~/bin/bigfiles.sh ~/linux-lab/logs',
          explanation: {
            ar: "حلقة وشرط وعدّاد وحالة فارغة معالجة.",
            en: "Loop, condition, counter, handled empty state.",
          },
        },
      },
    ],
    takeawaysAr: [
      "إسناد بلا مسافات واقتباس كل توسع متغير.",
      "$(...) يلتقط مخرج أمر، و$1 و$@ و$# و$? وسائط وحالة.",
      "[[ ]] للشروط وcase للخيارات وfor للملفات وwhile read للأسطر.",
      "set -euo pipefail فشل مبكر صاخب بدل نصف عمل صامت.",
      "فحص وسائط ورسالة Usage على stderr ورمز خروج مقصود.",
    ],
    takeawaysEn: [
      "Assignment without spaces; quote every variable expansion.",
      "$(...) captures command output; $1, $@, $#, $? arguments and status.",
      "[[ ]] conditions, case options, for files, while read lines.",
      "set -euo pipefail: loud early failure instead of silent half-work.",
      "Argument checks, Usage on stderr, deliberate exit codes.",
    ],
    glossary: [
      {
        term: "Variable",
        definition: {
          ar: "اسم يحمل قيمة: name=Sanad و$name للاستخدام.",
          en: "Name holding a value: name=Sanad, $name to use.",
        },
      },
      {
        term: "Quoting",
        definition: {
          ar: "اقتباس يمنع انقسام القيم ذات المسافات لوسائط.",
          en: "Prevents spaced values splitting into arguments.",
        },
      },
      {
        term: "Command substitution",
        definition: {
          ar: "$(...) التقاط مخرج أمر في قيمة.",
          en: "$(...) capturing a command's output as a value.",
        },
      },
      {
        term: "Exit code",
        definition: {
          ar: "رمز نجاح أو فشل السكربت لمن شغّله.",
          en: "Script success/failure code for its caller.",
        },
      },
      {
        term: "set -euo pipefail",
        definition: {
          ar: "إيقاف مبكر عند خطأ ومتغير فارغ وفشل أنبوب.",
          en: "Early stop on error, empty variable, pipe failure.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — عرض Linux: أساسيات bash\nname=Sanad; echo "Hello, ${name}"\nfor i in 1 2 3; do echo "run $i"; done\n[[ -d ~/linux-lab ]] && echo dir-ok',
    quiz: [
      {
        questionAr: "سكربت يفشل فقط حين اسم ملف فيه مسافة. السبب الأرجح؟",
        questionEn:
          "A script fails only when a filename contains a space. Likeliest cause?",
        optionsAr: [
          "القرص بطيء",
          "shebang خاطئ دائمًا",
          "الملف كبير",
          "متغير بلا اقتباس ينقسم وسيطين",
        ],
        optionsEn: [
          "Disk is slow",
          "Shebang always wrong",
          "File is large",
          "Unquoted variable splits into two arguments",
        ],
        answer: 3,
        explanationAr: "الاقتباس المزدوج حول التوسع يمنع الانقسام.",
        explanationEn: "Double-quoting the expansion prevents splitting.",
      },
      {
        questionAr: "name = Sanad في سكربت أعطى خطأ أمر غير موجود. لماذا؟",
        questionEn: "name = Sanad in a script gave command-not-found. Why?",
        optionsAr: [
          "المسافات جعلتها تشغيل أمر name لا إسنادًا",
          "Sanad اسم محجوز",
          "bash لا يدعم متغيرات",
          "يحتاج sudo",
        ],
        optionsEn: [
          "Spaces made it running command name, not assignment",
          "Sanad is reserved",
          "bash has no variables",
          "Needs sudo",
        ],
        answer: 0,
        explanationAr: "الإسناد ملتصق: name=Sanad.",
        explanationEn: "Assignment is glued: name=Sanad.",
      },
      {
        questionAr:
          "سكربت أتمتة فشل في منتصفه لكنه أكمل وخرج بنجاح ظاهري. الحماية؟",
        questionEn:
          "An automation script failed midway but continued and exited apparent success. Protection?",
        optionsAr: [
          "إخفاء كل المخرجات",
          "set -euo pipefail مع رموز خروج مقصودة",
          "تشغيله مرتين",
          "chmod 777",
        ],
        optionsEn: [
          "Hide all output",
          "set -euo pipefail with deliberate exit codes",
          "Run it twice",
          "chmod 777",
        ],
        answer: 1,
        explanationAr: "فشل مبكر صاخب يمنع نصف عمل مكسور صامت.",
        explanationEn: "Loud early failure prevents silent half-broken work.",
      },
      {
        questionAr:
          "معالجة كل .log في مجلد بأسماء قد تحوي مسافات. الطريقة الصحيحة؟",
        questionEn:
          "Process every .log in a directory with possibly spaced names. Correct way?",
        optionsAr: [
          "for f in $(ls *.log)",
          "cat *.log وحذف الكل",
          'for f in "$dir"/*.log مع اقتباس "$f"',
          "eval على الأسماء",
        ],
        optionsEn: [
          "for f in $(ls *.log)",
          "cat *.log and delete all",
          'for f in "$dir"/*.log with quoted "$f"',
          "eval on names",
        ],
        answer: 2,
        explanationAr: "النجمة توسع بأمان والاقتباس يحفظ كل اسم وحدة.",
        explanationEn: "Glob expands safely; quoting keeps each name one unit.",
      },
    ],
  },
  {
    slug: "bash-functions-errors-cron",
    titleAr: "دوال Bash ومعالجة الأخطاء وcron: أتمتة تعمل وأنت نائم",
    titleEn:
      "Bash functions, error handling, and cron: automation working while you sleep",
    summaryAr:
      "سكربت ناضج له دوال صغيرة قابلة للاختبار، ومعالجة أخطاء بـtrap للتنظيف، وسجلات مؤرخة، وجدولة cron تعمل وأنت نائم — مع وعي أن cron بيئة فقيرة: PATH قصير ولا aliases ولا طرفية. نبني هنا مهمة مجدولة حقيقية: فحص صحة ليلي بسجل وتدوير، ونحصّنها ضد التشغيل المتزامن والفشل الصامت.",
    summaryEn:
      "A mature script has small testable functions, trap-based error cleanup, dated logs, and cron scheduling working while you sleep—aware cron is a poor environment: short PATH, no aliases, no terminal. We build a real scheduled job: nightly health check with log and rotation, hardened against concurrent runs and silent failure.",
    duration: "80 دقيقة",
    source: "https://man7.org/linux/man-pages/man5/crontab.5.html",
    prerequisitesAr: [
      "الدرس السابق: متغيرات وشروط وحلقات ووسائط.",
      "سكربت health.sh من مشروع المحطة.",
      "مفهوم رموز الخروج وقنوات stderr.",
    ],
    prerequisitesEn: [
      "Previous lesson: variables, conditions, loops, arguments.",
      "health.sh script from the workstation project.",
      "Exit codes and stderr channels understood.",
    ],
    objectivesAr: [
      "كتابة دوال بوسائط محلية local وقيم إرجاع ورسائل.",
      "معالجة أخطاء بـtrap وملفات مؤقتة آمنة mktemp وتنظيف.",
      "تسجيل مؤرخ بمستويات ورسائل على stdout وstderr بوعي.",
      "جدولة cron بصيغتها الخماسية وبيئتها الفقيرة وPATH المطلق.",
      "منع تشغيل متزامن بقفل flock وفشل صامت بتنبيه واضح.",
    ],
    objectivesEn: [
      "Write functions with local arguments, return values, messages.",
      "Handle errors with trap, safe mktemp temporaries, cleanup.",
      "Dated logging with levels; stdout/stderr messages deliberately.",
      "Schedule cron with five-field syntax, poor environment, absolute PATH.",
      "Prevent concurrent runs with flock lock and silent failure with clear alerting.",
    ],
    explanationAr: [
      "الدالة اسم لمجموعة أوامر بوسائطها الخاصة $1 داخلها، وlocal يجعل متغيراتها محلية لا تلوث العام، وreturn رمز خروج لا قيمة — القيم تعود عبر echo والتقاط $(...). دوال صغيرة بأسماء أفعال: log_info وcheck_disk وmain تجمع. سكربت بدوال يُقرأ كقصة ويُختبر جزءًا جزءًا.",
      "trap يلتقط إشارات وخروجًا لينظف: trap cleanup EXIT يحذف ملفًا مؤقتًا أنشئ بـmktemp بأمان بدل اسم متوقع في /tmp يستغله مهاجم برابط رمزي. مع set -e قد يخرج السكربت من أي سطر؛ trap يضمن التنظيف في كل الطرق. سجل مؤرخ: دالة log تطبع تاريخًا ومستوى ورسالة، والأخطاء على stderr.",
      "cron جدول زمني خماسي: دقيقة ساعة يوم-شهر شهر يوم-أسبوع ثم أمر. 30 2 * * * يعني 02:30 يوميًا. بيئته فقيرة: PATH قصير، لا .bashrc، مجلد بداية البيت، لا طرفية — لذا مسارات مطلقة في السكربت وأمر cron، وتوجيه مخرجات لسجل وإلا ضاعت أو أُرسلت بريدًا محليًا لا يقرأه أحد.",
      "مهمة مجدولة ناضجة تسأل: ماذا لو طال التشغيل وتداخل مع التالي؟ flock قفل يمنع نسختين. ماذا لو فشل؟ رمز خروج وسجل وتنبيه لا صمت. ماذا لو امتلأ السجل؟ تدوير logrotate أو حذف مؤرخ. systemd timers بديل حديث بسجلات journal واعتماديات؛ cron أبسط وموجود في كل مكان، وافهم الاثنين.",
    ],
    explanationEn: [
      "A function names a command group with its own $1 inside; local keeps variables local, not polluting globals; return is an exit code, not a value—values return via echo captured by $(...). Small verb-named functions: log_info, check_disk, main assembling. A functioned script reads like a story and tests part by part.",
      "trap catches signals and exit to clean up: trap cleanup EXIT deletes a temporary created safely by mktemp instead of a predictable /tmp name an attacker exploits with a symlink. With set -e the script may exit from any line; trap guarantees cleanup on every path. Dated logging: a log function prints date, level, message; errors on stderr.",
      "Cron is a five-field schedule: minute hour day-of-month month day-of-week then command. 30 2 * * * means 02:30 daily. Its environment is poor: short PATH, no .bashrc, home starting directory, no terminal—hence absolute paths in script and cron command, output redirected to a log or it vanishes or mails locally unread.",
      "A mature scheduled job asks: what if a run overruns into the next? flock lock prevents two copies. What if it fails? Exit code, log, alert—not silence. What if the log fills? logrotate or dated deletion. systemd timers are the modern alternative with journal logs and dependencies; cron is simpler and everywhere—understand both.",
    ],
    sections: [
      {
        title: {
          ar: "دوال وسجل مؤرخ وتنظيف بـtrap",
          en: "Functions, dated log, trap cleanup",
        },
        paragraphs: {
          ar: [
            "ابنِ قالب سكربت ناضج مرة واستعمله دائمًا: set، دوال log، trap تنظيف، main. كل سكربت جديد يبدأ من قالب موثوق بدل صفحة بيضاء تنسى الحمايات.",
            "mktemp ينشئ ملفًا مؤقتًا باسم عشوائي آمن وصلاحية 600؛ اسم متوقع مثل /tmp/myapp.tmp دعوة لهجوم رابط رمزي على خوادم مشتركة.",
          ],
          en: [
            "Build a mature script template once, reuse always: set, log functions, trap cleanup, main. Every new script starts from a trusted template instead of a blank page forgetting protections.",
            "mktemp creates a temporary with random safe name and 600 permission; a predictable name like /tmp/myapp.tmp invites symlink attack on shared servers.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# قالب سكربت ناضج\ncat > ~/bin/template.sh <<\'EOF\'\n#!/usr/bin/env bash\nset -euo pipefail\nlog() { echo "$(date \'+%F %T\') [$1] $2"; }\ntmp=$(mktemp)\ncleanup() { rm -f "$tmp"; }\ntrap cleanup EXIT\nmain() {\n  log INFO "starting"\n  echo work > "$tmp"\n  log INFO "done: $(cat "$tmp")"\n}\nmain "$@"\nEOF\nchmod 700 ~/bin/template.sh && ~/bin/template.sh',
          explanation: {
            ar: "قالب بدوال وسجل وتنظيف مضمون.",
            en: "Template with functions, log, guaranteed cleanup.",
          },
          expectedOutput:
            "2026-12-28 01:00:00 [INFO] starting\n2026-12-28 01:00:00 [INFO] done: work",
        },
        table: {
          title: {
            ar: "قرار: جدولة بأي أداة؟",
            en: "Decision: schedule with which tool?",
          },
          headers: {
            ar: ["الحاجة", "الأداة", "ملاحظة"],
            en: ["Need", "Tool", "Note"],
          },
          rows: [
            {
              cellsAr: ["مهمة بسيطة دورية", "cron", "موجود في كل مكان"],
              cellsEn: ["Simple periodic job", "cron", "Everywhere"],
            },
            {
              cellsAr: [
                "خدمة بتبعيات وسجلات",
                "systemd timer",
                "journal ومراقبة",
              ],
              cellsEn: [
                "Service with dependencies/logs",
                "systemd timer",
                "Journal and supervision",
              ],
            },
            {
              cellsAr: ["مرة واحدة لاحقًا", "at", "تنفيذ مفرد مجدول"],
              cellsEn: ["Once later", "at", "Single scheduled run"],
            },
            {
              cellsAr: ["منع تداخل تشغيل", "flock", "قفل داخل السكربت"],
              cellsEn: ["Prevent run overlap", "flock", "Lock inside script"],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: ملفات مؤقتة بأسماء متوقعة خطر",
            en: "Security: predictable temporary names are danger",
          },
          body: {
            ar: "mktemp فقط؛ اسم تخمنه أنت يخمنه مهاجم ويزرع رابطًا رمزيًا مكان عملك.",
            en: "mktemp only; a name you guess, an attacker guesses and plants a symlink in your path.",
          },
        },
      },
      {
        title: {
          ar: "cron ببيئته الفقيرة",
          en: "Cron and its poor environment",
        },
        paragraphs: {
          ar: [
            "crontab -e يحرر جدولك وcrontab -l يعرضه. صيغة خماسية ثم أمر مطلق وتوجيه سجل. اختبر سكربتك ببيئة نظيفة env -i قبل جدولة ليلية تكتشف فشلها صباحًا.",
            "أخطاء cron الشهيرة: مسار نسبي، PATH ناقص، علامة % في أمر تحتاج هروبًا \\%، وتوقيت خادم بمنطقة زمنية غير متوقعة. وثّق التوقيت بمنطقته في تعليق.",
          ],
          en: [
            "crontab -e edits your schedule, crontab -l lists it. Five fields, absolute command, log redirection. Test your script in a clean environment env -i before a nightly schedule whose failure you discover in the morning.",
            "Famous cron errors: relative path, missing PATH, % in command needing \\% escape, server timezone unexpected. Document the schedule with its timezone in a comment.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# تدريب صيغة Cron (عرض فقط، بلا تثبيت بعد)\ncat <<'EOF'\n# m h dom mon dow أمر\n30 2 * * * /home/you/bin/health.sh >> /home/you/linux-lab/logs/health.log 2>&1\n0 3 * * 0 /home/you/bin/backup-dir.sh /home/you/linux-lab/docs >> /home/you/linux-lab/logs/backup.log 2>&1\nEOF\n# اختبر في بيئة فارغة شبيهة cron:\nenv -i /bin/bash -c '~/bin/health.sh | head -3' || ~/bin/health.sh | head -3",
          explanation: {
            ar: "جدول ليلي وأسبوعي بمسارات مطلقة وسجلات.",
            en: "Nightly and weekly schedules with absolute paths and logs.",
          },
          expectedOutput:
            "30 2 * * * /home/you/bin/health.sh >> .../health.log 2>&1",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: cron لا يقرأ .bashrc ولا aliases",
            en: "Warning: cron reads no .bashrc or aliases",
          },
          body: {
            ar: "ما يعمل في طرفيتك قد يفشل ليلًا؛ مسارات مطلقة واختبار env -i قبل الجدولة.",
            en: "What works in your terminal may fail at night; absolute paths and env -i test before scheduling.",
          },
        },
      },
      {
        title: {
          ar: "قفل وتدوير وتنبيه فشل",
          en: "Lock, rotation, failure alerting",
        },
        paragraphs: {
          ar: [
            "flock -n على ملف قفل يجعل نسخة ثانية تخرج فورًا بدل تداخل يفسد نسخًا احتياطيًا. سجل ينمو بلا حد يملأ قرصًا؛ logrotate يدور ويضغط ويحذف قديمًا بإعداد في /etc/logrotate.d.",
            "فشل صامت أسوأ من فشل صاخب: مهمة ليلية تفشل شهرًا بلا تنبيه تعني نسخًا احتياطيًا وهميًا. حد أدنى: سجل مؤرخ ورمز خروج وفحص دوري، وأفضل: تنبيه بريد أو رسالة عند فشل.",
          ],
          en: [
            "flock -n on a lock file makes a second copy exit immediately instead of overlapping and corrupting a backup. A log growing unbounded fills a disk; logrotate rotates, compresses, deletes old via /etc/logrotate.d config.",
            "Silent failure is worse than loud: a nightly job failing a month without alert means imaginary backups. Minimum: dated log, exit code, periodic check; better: mail or message alert on failure.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# قفل ضد تشغيلات متزامنة\ncat > ~/bin/nightly.sh <<\'EOF\'\n#!/usr/bin/env bash\nset -euo pipefail\nexec 9>"$HOME/linux-lab/nightly.lock"\nflock -n 9 || { echo "already running" >&2; exit 0; }\necho "$(date \'+%F %T\') nightly start"\n"$HOME/bin/health.sh" | head -5\necho "$(date \'+%F %T\') nightly done"\nEOF\nchmod 700 ~/bin/nightly.sh && ~/bin/nightly.sh',
          explanation: {
            ar: "قفل flock وسجل مؤرخ لمهمة ليلية آمنة.",
            en: "flock lock and dated log for a safe nightly job.",
          },
          expectedOutput: "nightly start\nnightly done",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: systemd timer بديل حديث يستحق التعلم",
            en: "Tip: systemd timer is a modern alternative worth learning",
          },
          body: {
            ar: "سجلات journal واعتماديات وتشغيل فائت بعد إيقاف؛ cron للبساطة والانتشار.",
            en: "Journal logs, dependencies, missed-run catch-up; cron for simplicity and ubiquity.",
          },
        },
      },
      {
        "title": {
          "ar": "سيناريو سهل أولًا: Bash وPowerShell بمدخل أمني — سكربت يُراجع ويُسجَّل (Bash & PowerShell, Security-First)",
          "en": "Easy scenario first: Bash and PowerShell with a security entry — scripts reviewed and logged"
        },
        "paragraphs": {
          "ar": [
            "سكربت صغير في مختبرك يعدّ محاولات دخول فاشلة. في Bash: grep وawk. وفي PowerShell (يعمل على Linux باسم pwsh وتديره فرق Windows يوميًا): Get-Content وWhere-Object بأسلوب كائنات لا نصوص. الفكرة الأمنية واحدة في الاثنين: سكربت الإدارة قوة تنفيذ، فيُعامل ككود إنتاج — مراجعة، أقل امتياز، تسجيل تنفيذ، ولا أسرار مكتوبة داخله.",
            "شرح سطرًا سطرًا: (1) set -euo pipefail يجعل سكربت Bash يفشل بصوت عند أول خطأ أو متغير غير معرف. (2) grep -c يعدّ أسطر الفشل. (3) في pwsh: Get-Content يقرأ السجل وSelect-String يرشّح وMeasure-Object يعدّ. (4) $ErrorActionPreference='Stop' هو مقابل set -e في PowerShell. شغّل الاثنين على سجل مختبرك وقارن النتيجة نفسها بأسلوبين.",
            "ثم توسّع: وقّع سكربتات PowerShell وفعّل تسجيل ScriptBlock في بيئات Windows، واجعل سكربتات Bash في Git بمراجعة قبل cron بامتياز root. أخطر سطر في أي مؤسسة سكربت قديم يعمل كـroot ولا يعرف أحد محتواه."
          ],
          "en": [
            "A small script in your lab counts failed logins. In Bash: grep and awk. In PowerShell (runs on Linux as pwsh and Windows teams live in it): Get-Content and Where-Object in object style, not text. The security idea is one in both: an admin script is execution power, treated as production code — reviewed, least privilege, execution logged, no secrets written inside.",
            "Line by line: (1) set -euo pipefail makes a Bash script fail loudly at the first error or unset variable. (2) grep -c counts failure lines. (3) In pwsh: Get-Content reads the log, Select-String filters, Measure-Object counts. (4) $ErrorActionPreference='Stop' is PowerShell's set -e counterpart. Run both on your lab log and compare the same result in two styles.",
            "Then expand: sign PowerShell scripts and enable ScriptBlock logging in Windows environments, and keep Bash scripts in Git with review before root cron runs them. The most dangerous line in any organization is an old root script nobody has read."
          ]
        },
        "code": {
          "language": "bash",
          "snippet": "# Bash: فشل بصوت عند أول خطأ\nset -euo pipefail\ngrep -c 'Failed password' /var/log/auth.log\n# PowerShell (pwsh) على Linux: النتيجة نفسها بأسلوب كائنات\npwsh -NoProfile -Command \"$ErrorActionPreference='Stop'; (Select-String -Path /var/log/auth.log -Pattern 'Failed password').Count\"",
          "explanation": {
            "ar": "الرقم نفسه من أداتين؛ اختر لغة بيئتك وطبّق عليها انضباط الأمن نفسه.",
            "en": "The same number from two tools; pick your environment's language and apply the same security discipline."
          },
          "expectedOutput": "17\n17"
        },
        "callout": {
          "kind": "security",
          "title": {
            "ar": "زاوية الأمن — مختبرك أو خادمك المصرح فقط (Security Angle — Your Lab or Authorized Server Only)",
            "en": "Security angle — your lab or authorized server only"
          },
          "body": {
            "ar": "سطح الهجوم: سكربتات إدارية بلا مراجعة أو أسرار مضمّنة أو تنفيذ عن بُعد أعمى. الدفاع: مراجعة وتوقيع وتسجيل وأقل امتياز وأسرار من مخزن أسرار. جرّب على سجلاتك المصرحة فقط.",
            "en": "Attack surface: unreviewed admin scripts, embedded secrets, blind remote execution. Defense: review, signing, logging, least privilege, secrets from a vault. Practice on your authorized logs only."
          }
        }
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: جدولة سكربت لم يُختبر ببيئة نظيفة",
          en: "Mistake: scheduling a script untested in clean environment",
        },
        body: {
          ar: "PATH وaliases طرفيتك تخفي نواقص؛ env -i يكشفها قبل الليل.",
          en: "Your terminal's PATH and aliases hide gaps; env -i exposes them before night.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سجل مهمة ينمو بلا تدوير",
          en: "Mistake: job log growing without rotation",
        },
        body: {
          ar: "يملأ القرص فيسقط خدمات أخرى؛ logrotate أو حذف مؤرخ من اليوم الأول.",
          en: "Fills the disk, dropping other services; logrotate or dated deletion from day one.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: مهمة cron بصلاحية root بلا حاجة",
          en: "Mistake: cron job as root without need",
        },
        body: {
          ar: "اختراق سكربتها سيطرة كاملة؛ أقل امتياز حتى في الجدولة.",
          en: "Compromising its script is total control; least privilege in scheduling too.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مهمة ليلية كاملة",
          en: "Exercise: complete nightly job",
        },
        prompt: {
          ar: "ابنِ nightly.sh بقفل وسجل مؤرخ وتشغيل health.sh، واعرض سطر cron المناسب واختبر ببيئة نظيفة.",
          en: "Build nightly.sh with lock, dated log, health.sh run; show its cron line and test in clean environment.",
        },
        requirements: {
          ar: ["flock وسجل ومسارات مطلقة.", "اختبار env -i موثق."],
          en: ["flock, log, absolute paths.", "Documented env -i test."],
        },
        hint: {
          ar: "القالب في الدرس أساسك؛ أضف توجيه سجل.",
          en: "Lesson template is your base; add log redirection.",
        },
        solution: {
          language: "bash",
          code: '~/bin/nightly.sh >> ~/linux-lab/logs/nightly.log 2>&1\ntail -3 ~/linux-lab/logs/nightly.log\necho "30 2 * * * $HOME/bin/nightly.sh >> $HOME/linux-lab/logs/nightly.log 2>&1"',
          explanation: {
            ar: "مهمة ليلية مقفلة مسجلة مختبرة ببيئة فقيرة.",
            en: "Locked, logged nightly job tested in poor environment.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: دالة فحص قرص بتنبيه",
          en: "Exercise: disk-check function with alert",
        },
        prompt: {
          ar: "دالة تفحص نسبة استخدام / وتطبع تحذيرًا على stderr ورمز خروج 1 إن تجاوزت 85%، وOK غير ذلك.",
          en: "A function checking / usage percentage, printing warning on stderr and exit 1 if over 85%, OK otherwise.",
        },
        requirements: {
          ar: ["استخراج النسبة بـdf وawk.", "رمز خروج يعكس الحالة فعلًا."],
          en: [
            "Extract percentage with df and awk.",
            "Exit code truly reflects state.",
          ],
        },
        hint: {
          ar: "df --output=pcent / يعطي النسبة مباشرة.",
          en: "df --output=pcent / gives percentage directly.",
        },
        solution: {
          language: "bash",
          code: 'cat > ~/bin/diskcheck.sh <<\'EOF\'\n#!/usr/bin/env bash\nset -euo pipefail\nusage=$(df --output=pcent / | tail -1 | tr -dc \'0-9\')\nif (( usage > 85 )); then echo "WARN disk ${usage}%" >&2; exit 1; fi\necho "OK disk ${usage}%"\nEOF\nchmod 700 ~/bin/diskcheck.sh; ~/bin/diskcheck.sh; echo "exit=$?"',
          explanation: {
            ar: "فحص برمز خروج صادق يصلح للجدولة والتنبيه.",
            en: "Check with honest exit code fit for scheduling and alerting.",
          },
        },
      },
    ],
    takeawaysAr: [
      "دوال صغيرة بـlocal وreturn رمز خروج وقيم عبر echo.",
      "trap تنظيف مضمون وmktemp ملفات مؤقتة آمنة.",
      "cron خماسي ببيئة فقيرة: مسارات مطلقة وسجل واختبار env -i.",
      "flock يمنع تداخلًا وlogrotate يمنع امتلاء سجل.",
      "فشل صامت كارثة مؤجلة؛ سجل وتنبيه ورمز خروج صادق.",
    ],
    takeawaysEn: [
      "Small functions with local; return is exit code, values via echo.",
      "trap guaranteed cleanup; mktemp safe temporaries.",
      "Five-field cron in poor environment: absolute paths, log, env -i test.",
      "flock prevents overlap; logrotate prevents log filling disk.",
      "Silent failure is delayed disaster; log, alert, honest exit code.",
    ],
    glossary: [
      {
        term: "Function",
        definition: {
          ar: "مجموعة أوامر مسماة بوسائط محلية قابلة لإعادة الاستخدام.",
          en: "Named reusable command group with local arguments.",
        },
      },
      {
        term: "trap",
        definition: {
          ar: "التقاط إشارة أو خروج لتنظيف مضمون.",
          en: "Catch signal or exit for guaranteed cleanup.",
        },
      },
      {
        term: "cron",
        definition: {
          ar: "مجدول مهام دورية بصيغة زمنية خماسية.",
          en: "Periodic job scheduler with five-field time syntax.",
        },
      },
      {
        term: "flock",
        definition: {
          ar: "قفل ملف يمنع تشغيل نسختين متزامنتين.",
          en: "File lock preventing two concurrent runs.",
        },
      },
      {
        term: "logrotate",
        definition: {
          ar: "تدوير سجلات: ضغط وحذف قديم دوريًا.",
          en: "Log rotation: periodic compress and delete old.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أكاديمية سند — عرض Linux: دوال وجاهزية cron\nlog() { echo \"$(date '+%F %T') $*\"; }\nlog INFO starting; log INFO done\necho '30 2 * * * /home/you/bin/nightly.sh >> nightly.log 2>&1'",
    quiz: [
      {
        questionAr: "مهمة cron تعمل يدويًا وتفشل ليلًا بصمت. أول فحوصك؟",
        questionEn:
          "A cron job works manually, fails silently at night. First checks?",
        optionsAr: [
          "مسارات مطلقة وPATH وتوجيه سجل واختبار env -i",
          "زيادة RAM",
          "حذف crontab",
          "تشغيلها كـroot فورًا",
        ],
        optionsEn: [
          "Absolute paths, PATH, log redirection, env -i test",
          "Add RAM",
          "Delete crontab",
          "Run as root immediately",
        ],
        answer: 0,
        explanationAr: "بيئة cron فقيرة؛ ما تخفيه طرفيتك ينكشف ليلًا.",
        explanationEn:
          "Cron environment is poor; what your terminal hides is exposed at night.",
      },
      {
        questionAr:
          "مهمة نسخ ليلي قد تتداخل مع تشغيلها التالي إن طالت. الحماية؟",
        questionEn:
          "A nightly backup may overlap its next run if long. Protection?",
        optionsAr: [
          "chmod 777",
          "قفل flock يمنع نسخة ثانية متزامنة",
          "حذف السجل",
          "alias أسرع",
        ],
        optionsEn: [
          "chmod 777",
          "flock lock preventing a second concurrent copy",
          "Delete the log",
          "Faster alias",
        ],
        answer: 1,
        explanationAr: "التداخل يفسد نسخًا؛ القفل يجعل الثانية تخرج.",
        explanationEn: "Overlap corrupts backups; lock makes the second exit.",
      },
      {
        questionAr:
          "سكربت ينشئ /tmp/myapp.tmp باسم ثابت على خادم مشترك. الخطر والإصلاح؟",
        questionEn:
          "A script creates fixed-name /tmp/myapp.tmp on a shared server. Danger and fix?",
        optionsAr: [
          "لا خطر",
          "الملف كبير",
          "هجوم رابط رمزي متوقع؛ استخدم mktemp",
          "cron يرفضه",
        ],
        optionsEn: [
          "No danger",
          "File is large",
          "Predictable symlink attack; use mktemp",
          "Cron refuses it",
        ],
        answer: 2,
        explanationAr: "اسم متوقع يزرع مهاجم مكانه رابطًا لملف حساس.",
        explanationEn:
          "Predictable name lets an attacker plant a link to a sensitive file.",
      },
      {
        questionAr: "دالة Bash تحتاج إعادة قيمة نصية لمناديها. الآلية الصحيحة؟",
        questionEn:
          "A Bash function must return a text value to its caller. Correct mechanism?",
        optionsAr: [
          'return "text"',
          "متغير عام دائمًا",
          "exit بالقيمة",
          "echo القيمة والتقاطها بـ$(...)؛ return رمز خروج فقط",
        ],
        optionsEn: [
          'return "text"',
          "Always a global variable",
          "exit with the value",
          "echo the value, capture with $(...); return is exit code only",
        ],
        answer: 3,
        explanationAr: "return عدد 0-255 لحالة نجاح لا نص.",
        explanationEn: "return is a 0-255 status number, not text.",
      },
    ],
  },
  {
    slug: "package-management",
    titleAr: "إدارة الحزم apt وdnf: مستودعات وتوقيعات وتحديثات آمنة",
    titleEn:
      "Package management with apt and dnf: repositories, signatures, safe updates",
    summaryAr:
      "مدير الحزم أمين مكتبة نظامك: مستودعات موقعة تجلب برامج وتبعياتها، وتحديثات أمنية تصل بانتظام، وإزالة نظيفة بلا بقايا. apt في Debian/Ubuntu وdnf في RHEL/Fedora وجهان لنموذج واحد. نفهم الفرق بين update وupgrade، ولماذا تثبيت .deb عشوائي من الإنترنت دين أمني، وكيف تحدّث خادم إنتاج بأمان وخطة رجوع.",
    summaryEn:
      "The package manager is your system's librarian: signed repositories fetch software and dependencies, security updates arrive regularly, removal is clean without leftovers. apt on Debian/Ubuntu and dnf on RHEL/Fedora are two faces of one model. We understand update vs upgrade, why installing a random .deb from the internet is security debt, and how to update a production server safely with a rollback plan.",
    duration: "80 دقيقة",
    source: "https://manpages.debian.org/apt/apt.8.en.html",
    prerequisitesAr: [
      "الدروس السابقة: صلاحيات وsudo وسكربتات.",
      "معرفة عائلة توزيعتك ومدير حزمها من الدرس الأول.",
      "لن نثبت برامج عشوائية؛ فحص وقراءة أولًا.",
    ],
    prerequisitesEn: [
      "Previous lessons: permissions, sudo, scripts.",
      "Your distribution family and package manager from lesson one.",
      "We install nothing random; inspect and read first.",
    ],
    objectivesAr: [
      "شرح نموذج الحزم: مستودع وتوقيع وتبعية وإصدار.",
      "التمييز بين apt update وupgrade وinstall وremove وpurge.",
      "بحث وعرض معلومات حزمة قبل تثبيتها وقراءة تبعياتها.",
      "مقابلات dnf الأساسية والانتقال بين العائلتين.",
      "خطة تحديث إنتاج آمنة: نسخ وفحص وإعادة تشغيل عند الحاجة.",
    ],
    objectivesEn: [
      "Explain package model: repository, signature, dependency, version.",
      "Distinguish apt update, upgrade, install, remove, purge.",
      "Search and inspect a package before installing; read its dependencies.",
      "Basic dnf equivalents and switching families.",
      "Safe production update plan: backup, check, reboot when needed.",
    ],
    explanationAr: [
      "الحزمة ملف .deb أو .rpm فيه برنامج وبيانات وصفية: إصدار وتبعيات وسكربتات تثبيت. المستودع خادم حزم موقعة بمفاتيح التوزيعة؛ مدير الحزم يتحقق من التوقيع قبل التثبيت فيضمن أن البرنامج من مصدره ولم يُعبث به. التبعيات شجرة: تثبيت nginx يجلب مكتبات يحتاجها تلقائيًا، وإزالته تنظف ما لم يعد لازمًا بـautoremove.",
      "apt update يحدّث فهرس الحزم المتاحة فقط ولا يثبت شيئًا؛ apt upgrade يثبت التحديثات المتاحة؛ apt install اسم يثبت؛ apt remove يزيل البرنامج ويبقي إعداده؛ apt purge يزيل الإعداد أيضًا. الخلط بين update وupgrade أشهر سوء فهم: نظام «محدّث الفهرس» قد يكون مليئًا بثغرات غير مرقعة.",
      "مقابلات dnf: dnf check-update فحص، dnf upgrade تحديث، dnf install وremove وsearch وinfo. النموذج واحد والأسماء تختلف. حزم Snap وFlatpak عالم موازٍ بتحديثات مستقلة وعزل؛ مفيدة لسطح المكتب، وعلى الخوادم تفضّل حزم التوزيعة غالبًا لبساطة التدقيق.",
      "تحديث إنتاج مهنة: نسخة احتياطية أو لقطة، قراءة ما سيتغير بـapt list --upgradable، تحديث في نافذة صيانة، فحص خدمات بعدها، وإعادة تشغيل إن طُلبت (نواة جديدة وملف /var/run/reboot-required). تحديثات أمنية تلقائية unattended-upgrades خيار مدروس لخوادم كثيرة. وحزمة .deb من موقع عشوائي تتجاوز التوقيع والتحديث معًا — دين أمني لا يُقبل إلا بتحقق بصمة ومصدر موثوق.",
    ],
    explanationEn: [
      "A package is a .deb or .rpm file with program and metadata: version, dependencies, install scripts. A repository is a server of packages signed with distribution keys; the manager verifies signature before installing, guaranteeing origin and integrity. Dependencies are a tree: installing nginx fetches needed libraries automatically; removing cleans no-longer-needed via autoremove.",
      "apt update refreshes the available-package index only, installing nothing; apt upgrade installs available updates; apt install name installs; apt remove removes program keeping config; apt purge removes config too. Confusing update and upgrade is the famous misunderstanding: an 'index-updated' system may be full of unpatched holes.",
      "dnf equivalents: dnf check-update, dnf upgrade, dnf install, remove, search, info. One model, different names. Snap and Flatpak are a parallel world with independent updates and sandboxing; useful on desktop, while servers usually prefer distribution packages for audit simplicity.",
      "Production updating is a profession: backup or snapshot, read what changes via apt list --upgradable, update in a maintenance window, check services after, reboot if requested (new kernel, /var/run/reboot-required file). Automatic security updates via unattended-upgrades are a deliberate option for many servers. A random .deb from a website bypasses signature and updates together—security debt accepted only with checksum verification and trusted source.",
    ],
    sections: [
      {
        title: {
          ar: "فحص قبل تثبيت: بحث ومعلومات وتبعيات",
          en: "Inspect before install: search, info, dependencies",
        },
        paragraphs: {
          ar: [
            "قبل تثبيت أي حزمة: apt search للعثور، apt show للوصف والإصدار والحجم، apt-cache depends للتبعيات. على خادم إنتاج كل حزمة سطح هجوم ومسؤولية تحديث؛ اسأل هل أحتاجها فعلًا وهل هي في مستودع رسمي.",
            "dpkg -l يسرد المثبت وdpkg -S يخبر أي حزمة تملك ملفًا — تشخيص ملف غريب على خادم يبدأ من مالكه الحزمي.",
          ],
          en: [
            "Before installing any package: apt search to find, apt show for description/version/size, apt-cache depends for dependencies. On a production server every package is attack surface and update responsibility; ask whether you truly need it and whether it is in an official repository.",
            "dpkg -l lists installed; dpkg -S tells which package owns a file—diagnosing a strange file on a server starts from its package owner.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# افحص حزمًا دون تغيير أي شيء\napt-cache policy bash | head -5\napt show bash 2>/dev/null | grep -E '^(Package|Version|Size):'\ndpkg -S /bin/bash\napt list --upgradable 2>/dev/null | head -5",
          explanation: {
            ar: "إصدار مثبت ومتاح ومالك ملف وتحديثات معلقة.",
            en: "Installed and available versions, file owner, pending updates.",
          },
          expectedOutput:
            "bash:\n  Installed: 5.2.21-2ubuntu4\n/bin/bash: bash",
        },
        table: {
          title: {
            ar: "قرار: أمر حزم لأي مهمة؟",
            en: "Decision: package command for which task?",
          },
          headers: { ar: ["المهمة", "apt", "dnf"], en: ["Task", "apt", "dnf"] },
          rows: [
            {
              cellsAr: ["تحديث فهرس/فحص", "apt update", "dnf check-update"],
              cellsEn: [
                "Refresh index/check",
                "apt update",
                "dnf check-update",
              ],
            },
            {
              cellsAr: ["ترقية مثبت", "apt upgrade", "dnf upgrade"],
              cellsEn: ["Upgrade installed", "apt upgrade", "dnf upgrade"],
            },
            {
              cellsAr: ["بحث ومعلومات", "apt search/show", "dnf search/info"],
              cellsEn: [
                "Search and info",
                "apt search/show",
                "dnf search/info",
              ],
            },
            {
              cellsAr: [
                "إزالة مع إعداد",
                "apt purge",
                "dnf remove (+ تنظيف يدوي)",
              ],
              cellsEn: [
                "Remove with config",
                "apt purge",
                "dnf remove (+ manual cleanup)",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: update فهرس وupgrade تثبيت",
            en: "Note: update is index, upgrade is install",
          },
          body: {
            ar: "apt update وحده لا يرقع ثغرة واحدة؛ الترقية خطوة ثانية واعية.",
            en: "apt update alone patches no hole; upgrading is a second deliberate step.",
          },
        },
      },
      {
        title: { ar: "تحديث آمن خطوة بخطوة", en: "Safe updating step by step" },
        paragraphs: {
          ar: [
            "تسلسل مهني: sudo apt update، قراءة upgradable، sudo apt upgrade مع قراءة ما سيزال أو يثبت قبل تأكيد، فحص خدمات أساسية، تحقق reboot-required. على خادم حساس محاكاة أولًا apt upgrade --dry-run لعرض الخطة بلا تنفيذ.",
            "تثبيت إصدار محدد وتثبيته apt-mark hold قرار واعٍ عند كسر توافق، مع توثيق سبب وموعد مراجعة؛ hold منسي يعني ثغرات منسية.",
          ],
          en: [
            "Professional sequence: sudo apt update, read upgradable, sudo apt upgrade reading what will be removed or installed before confirming, check core services, verify reboot-required. On a sensitive server simulate first: apt upgrade --dry-run shows the plan without executing.",
            "Installing and holding a specific version with apt-mark hold is a deliberate decision on compatibility break, with documented reason and review date; a forgotten hold means forgotten holes.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# تمرين تحديث آمن (تشغيل جاف لا يغير شيئًا)\nsudo apt update\napt list --upgradable 2>/dev/null | wc -l\nsudo apt upgrade --dry-run 2>/dev/null | tail -5\nls /var/run/reboot-required 2>/dev/null || echo 'no reboot required'",
          explanation: {
            ar: "محاكاة كاملة قبل لمس نظام إنتاج.",
            en: "Full rehearsal before touching a production system.",
          },
          expectedOutput: "no reboot required",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: اقرأ قائمة الإزالة قبل تأكيد upgrade",
            en: "Warning: read the removal list before confirming upgrade",
          },
          body: {
            ar: "ترقية قد تزيل حزمة تعتمد عليها خدمتك؛ التأكيد الأعمى على إنتاج مغامرة.",
            en: "An upgrade may remove a package your service depends on; blind confirmation on production is gambling.",
          },
        },
      },
      {
        title: {
          ar: "مستودعات خارجية بوعي أمني",
          en: "Third-party repositories with security awareness",
        },
        paragraphs: {
          ar: [
            "إضافة مستودع خارجي تعني ثقة بمفتاح توقيعه وتحديثاته إلى الأبد تقريبًا. أضف فقط من بائع رسمي موثق، بمفتاح في /etc/apt/keyrings لا apt-key القديم، ووثق سبب الإضافة. كل مستودع إضافي سطح ثقة إضافي.",
            "بناء من مصدر أو سكربت curl | bash يتجاوز مدير الحزم كليًا: لا توقيع ولا تحديث ولا إزالة نظيفة. إن اضطررت، اقرأ السكربت ووثق الإصدار وخطة تحديث يدوية.",
          ],
          en: [
            "Adding a third-party repository means trusting its signing key and updates almost forever. Add only from a documented official vendor, key in /etc/apt/keyrings not legacy apt-key, document the reason. Every extra repository is extra trust surface.",
            "Building from source or curl | bash bypasses the package manager entirely: no signature, updates, or clean removal. If forced, read the script and document version and manual update plan.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# دقّق سطح ثقتك\nls /etc/apt/sources.list.d/ 2>/dev/null\n grep -rh '^deb ' /etc/apt/sources.list /etc/apt/sources.list.d/ 2>/dev/null | head -5\nls /etc/apt/keyrings/ 2>/dev/null || echo 'no extra keyrings'",
          explanation: {
            ar: "مستودعاتك ومفاتيحها: سطح ثقتك معروضًا.",
            en: "Your repositories and keys: trust surface displayed.",
          },
          expectedOutput: "ubuntu.sources (example)",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: curl | bash تنفيذ أعمى من الإنترنت",
            en: "Security: curl | bash is blind execution from the internet",
          },
          body: {
            ar: "سكربت يتغير على الخادم بين قراءتك وتشغيلك؛ حمّل واقرأ وتحقق بصمة ثم شغّل.",
            en: "A script can change on the server between reading and running; download, read, verify checksum, then run.",
          },
        },
      },
      {
        "title": {
          "ar": "سيناريو سهل أولًا: تحديثات أمنية بلا مفاجآت — CVE وunattended-upgrades وneedrestart (Security Updates)",
          "en": "Easy scenario first: security updates without surprises — CVE, unattended-upgrades, needrestart"
        },
        "paragraphs": {
          "ar": [
            "خادم واحد في مختبرك عليه تحديث أمني واحد معلّق لثغرة معروفة CVE (Common Vulnerabilities and Exposures). الأسئلة المهنية ثلاثة: ما الذي سيتغير؟ هل يحتاج إعادة تشغيل خدمة أو نظام؟ ومتى؟ apt list --upgradable يجيب الأول، وneedrestart يخبرك بالخدمات التي تستخدم مكتبات قديمة بعد التحديث، وملف /var/run/reboot-required يعلن حاجة إعادة إقلاع النواة.",
            "شرح سطرًا سطرًا: (1) apt update يحدّث الفهارس فقط ولا يثبّت شيئًا. (2) apt list --upgradable يعرض المعلّق. (3) unattended-upgrades --dry-run يحاكي التحديث الأمني التلقائي دون تنفيذ. (4) needrestart -b يعرض الخدمات المحتاجة إعادة تشغيل بصيغة قابلة للبرمجة. في مختبرك فعّل التحديثات الأمنية التلقائية واترك تحديثات الميزات لقرارك المجدول.",
            "ثم توسّع: تابع إعلانات أمن توزيعتك (USN لأوبونتو وDSA لديبيان)، واختبر التحديثات على نسخة مختبر قبل الإنتاج، وجدول إعادة الإقلاع في نافذة صيانة. خادم محدّث بلا خطة إعادة تشغيل نصف محدّث."
          ],
          "en": [
            "One lab server has one pending security update for a known CVE. Three professional questions: what will change, does a service or the system need restart, and when? apt list --upgradable answers the first, needrestart tells which services still use old libraries after updating, and /var/run/reboot-required announces a kernel reboot need.",
            "Line by line: (1) apt update refreshes indexes only, installs nothing. (2) apt list --upgradable shows pending updates. (3) unattended-upgrades --dry-run simulates automatic security updates without applying. (4) needrestart -b lists services needing restart in scriptable form. In your lab, enable automatic security updates and leave feature updates to your scheduled decision.",
            "Then expand: follow your distribution's security announcements (USN for Ubuntu, DSA for Debian), test updates on a lab copy before production, and schedule reboots in a maintenance window. An updated server with no restart plan is half updated."
          ]
        },
        "code": {
          "language": "bash",
          "snippet": "sudo apt update\napt list --upgradable 2>/dev/null\n# محاكاة تحديث أمني تلقائي دون تنفيذ\nsudo unattended-upgrades --dry-run --debug 2>&1 | head -n 5\n# ما الذي يحتاج إعادة تشغيل بعد التحديث؟\nneedrestart -b\ntest -f /var/run/reboot-required && echo REBOOT-REQUIRED || echo no-reboot",
          "explanation": {
            "ar": "تحديث أمني واحد معلّق، وخدمتان تحتاجان إعادة تشغيل بعده، ولا إعادة إقلاع نظام.",
            "en": "One pending security update, two services to restart after it, and no system reboot."
          },
          "expectedOutput": "Listing... Done\nopenssl/noble-security 3.0.13-0ubuntu3.4 amd64 [upgradable from: 3.0.13-0ubuntu3.3]\nNEEDRESTART-SVC: nginx.service\nNEEDRESTART-SVC: ssh.service\nno-reboot"
        },
        "callout": {
          "kind": "security",
          "title": {
            "ar": "زاوية الأمن — مختبرك أو خادمك المصرح فقط (Security Angle — Your Lab or Authorized Server Only)",
            "en": "Security angle — your lab or authorized server only"
          },
          "body": {
            "ar": "سطح الهجوم: ثغرة معروفة بلا تصحيح دعوة مفتوحة، وتحديث بلا إعادة تشغيل خدمة يبقي الكود القديم حيًا في الذاكرة. الدفاع: تحديث أمني تلقائي وneedrestart ونوافذ صيانة موثقة على أنظمتك المصرحة.",
            "en": "Attack surface: a known unpatched vulnerability is an open invitation, and updating without restarting services keeps old code alive in memory. Defense: automatic security updates, needrestart, documented maintenance windows on your authorized systems."
          }
        }
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: apt update واعتباره ترقية أمنية",
          en: "Mistake: apt update considered a security upgrade",
        },
        body: {
          ar: "الفهرس جديد والثغرات باقية؛ upgrade هي الترقية الفعلية.",
          en: "Index new, holes remain; upgrade is the actual patching.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تثبيت .deb عشوائي بلا تحقق",
          en: "Mistake: installing a random .deb unverified",
        },
        body: {
          ar: "لا توقيع مستودع ولا تحديث مستقبلي؛ بصمة ومصدر رسمي أو لا تثبيت.",
          en: "No repository signature or future updates; checksum and official source or no install.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تأجيل تحديثات أمنية شهورًا على خادم مكشوف",
          en: "Mistake: delaying security updates months on an exposed server",
        },
        body: {
          ar: "ثغرات معروفة بأدوات استغلال جاهزة؛ نافذة صيانة منتظمة أو تحديث أمني تلقائي.",
          en: "Known holes with ready exploits; regular maintenance window or automatic security updates.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تدقيق حزم نظامك",
          en: "Exercise: audit your system's packages",
        },
        prompt: {
          ar: "اعرض عدد الحزم المثبتة، والتحديثات المعلقة، والمستودعات الخارجية، وهل إعادة تشغيل مطلوبة — تقرير بلا تغيير.",
          en: "Show installed package count, pending updates, third-party repositories, and whether reboot is required—a no-change report.",
        },
        requirements: {
          ar: ["قراءة فقط بلا تثبيت أو ترقية.", "تفسير كل رقم في سطر."],
          en: [
            "Read-only, no install or upgrade.",
            "Interpret each number in a line.",
          ],
        },
        hint: {
          ar: "dpkg -l وapt list --upgradable وsources.list.d.",
          en: "dpkg -l, apt list --upgradable, sources.list.d.",
        },
        solution: {
          language: "bash",
          code: "dpkg -l | grep -c '^ii'\napt list --upgradable 2>/dev/null | tail -n +2 | wc -l\nls /etc/apt/sources.list.d/ 2>/dev/null\nls /var/run/reboot-required 2>/dev/null || echo 'no reboot required'",
          explanation: {
            ar: "تدقيق سطح ثقة وتحديث بلا لمس النظام.",
            en: "Trust and update audit without touching the system.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة ترقية إنتاج مكتوبة",
          en: "Exercise: written production upgrade plan",
        },
        prompt: {
          ar: "اكتب خطة ترقية خادم ويب: نسخ احتياطي، محاكاة، نافذة، ترقية، فحص خدمات، إعادة تشغيل، رجوع عند فشل.",
          en: "Write a web-server upgrade plan: backup, simulation, window, upgrade, service check, reboot, rollback on failure.",
        },
        requirements: {
          ar: ["خطوات مرتبة بأوامر حقيقية.", "شرط رجوع واضح لا أمل غامض."],
          en: [
            "Ordered steps with real commands.",
            "Clear rollback condition, not vague hope.",
          ],
        },
        hint: {
          ar: "dry-run قبل، وsystemctl فحص بعد، ولقطة قبل كل شيء.",
          en: "dry-run before, systemctl check after, snapshot before everything.",
        },
        solution: {
          language: "bash",
          code: "cat > ~/linux-lab/upgrade-plan.txt <<'EOF'\n1. Snapshot/backup verified restorable\n2. apt update; apt list --upgradable (read removals)\n3. apt upgrade --dry-run reviewed\n4. Maintenance window: apt upgrade\n5. systemctl status nginx; curl -I localhost\n6. reboot if /var/run/reboot-required; recheck\n7. Rollback: restore snapshot if service checks fail\nEOF\ncat ~/linux-lab/upgrade-plan.txt",
          explanation: {
            ar: "خطة مكتوبة برجوع واضح هي فرق مهندس عن مقامر.",
            en: "A written plan with clear rollback separates engineer from gambler.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مستودعات موقعة وتبعيات تلقائية وإزالة نظيفة نموذج الحزم.",
      "update فهرس وupgrade ترقية وpurge إزالة مع إعداد.",
      "افحص حزمة وتبعياتها قبل تثبيتها على إنتاج.",
      "apt وdnf وجهان لنموذج واحد؛ انتقل بثقة.",
      "ترقية إنتاج: نسخ ومحاكاة ونافذة وفحص ورجوع موثق.",
    ],
    takeawaysEn: [
      "Signed repositories, automatic dependencies, clean removal: the package model.",
      "update index, upgrade patching, purge remove with config.",
      "Inspect a package and dependencies before installing on production.",
      "apt and dnf are two faces of one model; switch confidently.",
      "Production upgrade: backup, simulation, window, check, documented rollback.",
    ],
    glossary: [
      {
        term: "Repository",
        definition: {
          ar: "خادم حزم موقعة يثق به مدير الحزم.",
          en: "Signed package server the manager trusts.",
        },
      },
      {
        term: "Dependency",
        definition: {
          ar: "حزمة يحتاجها برنامج ليعمل وتثبت تلقائيًا.",
          en: "Package a program needs, installed automatically.",
        },
      },
      {
        term: "apt update",
        definition: {
          ar: "تحديث فهرس الحزم المتاحة فقط.",
          en: "Refresh available-package index only.",
        },
      },
      {
        term: "purge",
        definition: {
          ar: "إزالة حزمة مع ملفات إعدادها.",
          en: "Remove package with its config files.",
        },
      },
      {
        term: "Dry run",
        definition: {
          ar: "محاكاة تعرض الخطة بلا تنفيذ.",
          en: "Simulation showing the plan without executing.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أكاديمية سند — عرض Linux: تدقيق حزم\napt-cache policy bash | head -4\ndpkg -S /bin/bash\napt list --upgradable 2>/dev/null | head -3",
    quiz: [
      {
        questionAr: "شغّلت apt update فقط واعتبرت الخادم مرقعًا أمنيًا. الخطأ؟",
        questionEn:
          "You ran only apt update and considered the server security-patched. Error?",
        optionsAr: [
          "لا خطأ، update يكفي",
          "update يحدّث الفهرس؛ upgrade يثبت الترقيعات فعلًا",
          "يجب حذف apt",
          "الترقية تحتاج إعادة تثبيت نظام",
        ],
        optionsEn: [
          "No error, update suffices",
          "update refreshes index; upgrade actually installs patches",
          "apt must be deleted",
          "Patching needs OS reinstall",
        ],
        answer: 1,
        explanationAr: "فهرس جديد لا يغلق ثغرة واحدة.",
        explanationEn: "A new index closes no hole.",
      },
      {
        questionAr: "ترقية إنتاج حساسة تريد رؤية خطتها قبل التنفيذ. الأداة؟",
        questionEn:
          "A sensitive production upgrade; you want its plan before executing. Tool?",
        optionsAr: [
          "apt purge الكل",
          "حذف المستودعات",
          "apt upgrade --dry-run وقراءة الإزالات",
          "تشغيل بلا قراءة",
        ],
        optionsEn: [
          "apt purge everything",
          "Delete repositories",
          "apt upgrade --dry-run and read removals",
          "Run without reading",
        ],
        answer: 2,
        explanationAr: "المحاكاة تكشف إزالات خطيرة قبل وقوعها.",
        explanationEn:
          "Simulation exposes dangerous removals before they happen.",
      },
      {
        questionAr:
          "بائع يطلب curl | bash لتثبيت أداته على خادم إنتاج. الموقف المهني؟",
        questionEn:
          "A vendor asks curl | bash to install its tool on production. Professional stance?",
        optionsAr: [
          "تنفيذ فورًا بثقة",
          "تنفيذ كـroot أسرع",
          "إخفاء الأمر في cron",
          "رفض التنفيذ الأعمى: تحميل وقراءة وتحقق بصمة أو حزمة موقعة",
        ],
        optionsEn: [
          "Execute immediately in trust",
          "Execute as root, faster",
          "Hide it in cron",
          "Refuse blind execution: download, read, verify checksum, or signed package",
        ],
        answer: 3,
        explanationAr: "تنفيذ كود متغير من الإنترنت بلا تحقق مخاطرة قصوى.",
        explanationEn:
          "Executing changing internet code unverified is extreme risk.",
      },
      {
        questionAr:
          "بعد ترقية نواة ظهر /var/run/reboot-required. المعنى والفعل؟",
        questionEn:
          "After a kernel upgrade /var/run/reboot-required appeared. Meaning and action?",
        optionsAr: [
          "نواة جديدة تنتظر إقلاعًا؛ جدولة إعادة تشغيل وفحص بعدها",
          "تجاهله دائمًا",
          "حذف الملف يلغي الحاجة",
          "إعادة تثبيت apt",
        ],
        optionsEn: [
          "New kernel awaits boot; schedule reboot and check after",
          "Ignore forever",
          "Deleting the file cancels need",
          "Reinstall apt",
        ],
        answer: 0,
        explanationAr: "النواة العاملة قديمة حتى إعادة التشغيل.",
        explanationEn: "Running kernel stays old until reboot.",
      },
    ],
  },
  {
    slug: "systemd-services",
    titleAr: "خدمات systemd: وحدات وحالات وسجلات وإقلاع منضبط",
    titleEn: "systemd services: units, states, logs, disciplined boot",
    summaryAr:
      "systemd أول عملية PID 1 ومدير خدمات لينكس الحديث: وحدات (Units) تصف خدمات وأهداف إقلاع ومؤقتات، وsystemctl يشغّل ويوقف ويمكّن، وjournalctl يقرأ سجلات مركزية. كتابة وحدة خدمة لتطبيقك بمستخدم مقيد وإعادة تشغيل تلقائية وقيود حماية هي لحظة انتقاله من سكربت شخصي إلى خدمة إنتاج.",
    summaryEn:
      "systemd is PID 1 and modern Linux's service manager: units describe services, boot targets, and timers; systemctl starts, stops, enables; journalctl reads centralized logs. Writing a service unit for your app with restricted user, automatic restart, and sandboxing is the moment it graduates from personal script to production service.",
    duration: "80 دقيقة",
    source:
      "https://www.freedesktop.org/software/systemd/man/systemd.service.html",
    prerequisitesAr: [
      "الدروس السابقة: عمليات وإشارات وصلاحيات وحزم.",
      "فهم PID 1 من درس العمليات.",
      "لن نوقف خدمات نظام حقيقية في التمارين.",
    ],
    prerequisitesEn: [
      "Previous lessons: processes, signals, permissions, packages.",
      "PID 1 understood from processes lesson.",
      "We stop no real system services in exercises.",
    ],
    objectivesAr: [
      "شرح وحدات systemd وأنواعها وأهداف الإقلاع Targets.",
      "استخدام systemctl: status وstart وstop وrestart وenable وdisable.",
      "قراءة سجلات journalctl بمرشحات وحدة وزمن وأولوية.",
      "كتابة وحدة خدمة لتطبيق بمستخدم مقيد وإعادة تشغيل.",
      "تشخيص خدمة فاشلة: حالة وسجل ووحدة وتبعيات بترتيب.",
    ],
    objectivesEn: [
      "Explain systemd units, types, and boot targets.",
      "Use systemctl: status, start, stop, restart, enable, disable.",
      "Read journalctl logs filtered by unit, time, priority.",
      "Write a service unit for an app with restricted user and restart.",
      "Diagnose a failed service: status, log, unit, dependencies in order.",
    ],
    explanationAr: [
      "الوحدة ملف نصي في /lib/systemd/system لحزم التوزيعة أو /etc/systemd/system لتخصيصك الذي يغلب. خدمة .service، هدف .target يجمع وحدات لمرحلة إقلاع كـmulti-user.target، مؤقت .timer، تركيب .mount. أقسام الوحدة: [Unit] وصف وتبعيات After وWants، [Service] أمر التشغيل ExecStart ومستخدم User وإعادة Restart، [Install] WantedBy هدف التمكين.",
      "enable وstart فرق جوهري: start يشغّل الآن، enable يربط للإقلاع القادم، وخدمة مشغّلة غير ممكنة تختفي بعد إعادة تشغيل، وممكنة غير مشغّلة تبدأ في الإقلاع التالي فقط. status يعرض حالة وPID وآخر سطور سجل ورمز خروج — أول أمر عند أي خدمة مريضة، يليه journalctl -u اسم -n 50.",
      "journal سجل مركزي ثنائي مفهرس: journalctl -u nginx -f متابعة حية، --since '1 hour ago' زمن، -p err أولوية أخطاء، -b إقلاع حالي. تطبيقات تكتب stdout وstderr فيلتقطها journal تلقائيًا؛ لا حاجة لملفات سجل خاصة وتدوير يدوي لخدمات systemd.",
      "وحدة تطبيقك المهنية: User مخصص بلا دخول، WorkingDirectory، ExecStart مسار مطلق، Restart=on-failure مع RestartSec، وقيود حماية NoNewPrivileges وProtectSystem وPrivateTmp. daemon-reload بعد تعديل وحدة ليعيد systemd قراءتها. خدمة تعمل كـroot بلا قيود دين أمني؛ وحدة مقيدة تحصر اختراق التطبيق في صندوق ضيق.",
    ],
    explanationEn: [
      "A unit is a text file in /lib/systemd/system for distribution packages or /etc/systemd/system for your overrides, which win. Service .service, target .target grouping units for a boot stage like multi-user.target, timer .timer, mount .mount. Unit sections: [Unit] description and After/Wants dependencies, [Service] ExecStart command, User, Restart, [Install] WantedBy enable target.",
      "enable vs start is fundamental: start runs now, enable links for next boot; a running un-enabled service vanishes after reboot, an enabled un-started one begins only next boot. status shows state, PID, last log lines, exit code—first command for any sick service, followed by journalctl -u name -n 50.",
      "The journal is a centralized indexed binary log: journalctl -u nginx -f live follow, --since '1 hour ago' time, -p err error priority, -b current boot. Apps writing stdout/stderr are captured automatically; no private log files or manual rotation needed for systemd services.",
      "Your app's professional unit: dedicated no-login User, WorkingDirectory, absolute ExecStart, Restart=on-failure with RestartSec, sandboxing NoNewPrivileges, ProtectSystem, PrivateTmp. daemon-reload after editing a unit so systemd rereads it. A root service without restrictions is security debt; a restricted unit confines app compromise in a narrow box.",
    ],
    sections: [
      {
        title: {
          ar: "حالة الخدمات وقراءة وحداتها",
          en: "Service status and reading units",
        },
        paragraphs: {
          ar: [
            "systemctl status خدمة يعرض نشطة أم فاشلة ومنذ متى وPID ورمز خروج وآخر سجل. systemctl cat يعرض ملف وحدتها كما يراه systemd بتجاوزاته. systemctl list-units --failed يسرد فاشلات النظام كله — فحص صحة إقلاع سريع.",
            "systemctl is-enabled وis-active أسئلة برمجية برموز خروج تصلح للسكربتات والمراقبة.",
          ],
          en: [
            "systemctl status service shows active or failed, since when, PID, exit code, last log. systemctl cat shows its unit file as systemd sees it with overrides. systemctl list-units --failed lists all failed units—a quick boot health check.",
            "systemctl is-enabled and is-active are programmatic questions with exit codes fit for scripts and monitoring.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# افحص خدمات قراءة فقط\nsystemctl --version | head -1\nsystemctl is-system-running || true\nsystemctl list-units --failed --no-legend | head -5\necho "---"; systemctl status cron --no-pager -l 2>/dev/null | head -8 || systemctl status systemd-journald --no-pager | head -8',
          explanation: {
            ar: "حالة نظام وفاشلاته وخدمة نموذجية.",
            en: "System state, its failures, a sample service.",
          },
          expectedOutput: "systemd 255\nrunning",
        },
        table: {
          title: {
            ar: "قرار: أمر systemctl لأي حاجة؟",
            en: "Decision: systemctl command for which need?",
          },
          headers: {
            ar: ["الحاجة", "الأمر", "ملاحظة"],
            en: ["Need", "Command", "Note"],
          },
          rows: [
            {
              cellsAr: ["تشغيل الآن", "start", "لا يضمن إقلاعًا قادمًا"],
              cellsEn: ["Run now", "start", "No next-boot guarantee"],
            },
            {
              cellsAr: ["تشغيل عند كل إقلاع", "enable", "يربط بهدف"],
              cellsEn: ["Run every boot", "enable", "Links to target"],
            },
            {
              cellsAr: ["الاثنان معًا", "enable --now", "تشغيل وتمكين"],
              cellsEn: ["Both together", "enable --now", "Start and enable"],
            },
            {
              cellsAr: [
                "بعد تعديل وحدة",
                "daemon-reload",
                "إعادة قراءة الوحدات",
              ],
              cellsEn: [
                "After editing a unit",
                "daemon-reload",
                "Reread units",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: enable للإقلاع وstart للآن",
            en: "Note: enable is for boot, start for now",
          },
          body: {
            ar: "خدمة تعمل الآن وتختفي بعد إقلاع نسيت enable غالبًا.",
            en: "A service working now, vanishing after boot, usually forgot enable.",
          },
        },
      },
      {
        title: {
          ar: "سجلات journal بمرشحات دقيقة",
          en: "Journal logs with precise filters",
        },
        paragraphs: {
          ar: [
            "journalctl -u وحدة --since '10 min ago' -p warning يضيق آلاف الأسطر لما يهم. -f متابعة أثناء إعادة تشغيل خدمة لترى إقلاعها حيًا. -b -1 سجل الإقلاع السابق لتشخيص انهيار أمس.",
            "أولويات syslog من emerg إلى debug؛ -p err يعرض أخطاء فأعلى. سجل مركز واحد بزمن موحد يهزم ملفات متناثرة بصيغ مختلفة عند حادث.",
          ],
          en: [
            "journalctl -u unit --since '10 min ago' -p warning narrows thousands of lines to what matters. -f follows during a service restart to watch its boot live. -b -1 is previous boot's log for diagnosing yesterday's crash.",
            "Syslog priorities from emerg to debug; -p err shows errors and above. One centralized log with unified time beats scattered files in differing formats during an incident.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# تدريب ترشيح مجلة\njournalctl --disk-usage 2>/dev/null || true\njournalctl -p err -n 5 --no-pager 2>/dev/null | tail -5\njournalctl --list-boots --no-pager 2>/dev/null | tail -3",
          explanation: {
            ar: "حجم سجل وآخر أخطاء وإقلاعات مسجلة.",
            en: "Log size, latest errors, recorded boots.",
          },
          expectedOutput: "Archived and active journals take up 64M (example)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: journalctl -u خدمة -f أثناء restart",
            en: "Tip: journalctl -u service -f during restart",
          },
          body: {
            ar: "ترى الإقلاع أو الفشل لحظة بلحظة بدل تخمين بعدها.",
            en: "Watch boot or failure moment by moment instead of guessing after.",
          },
        },
      },
      {
        title: {
          ar: "كتابة وحدة خدمة لتطبيقك",
          en: "Writing a service unit for your app",
        },
        paragraphs: {
          ar: [
            "وحدة نموذجية لتطبيق ويب: مستخدم www-data أو مخصص، مجلد عمل، أمر مطلق، إعادة عند فشل، قيود حماية. ضعها في /etc/systemd/system/myapp.service ثم daemon-reload وenable --now يشغّل ويمكّن معًا.",
            "اختبر فشلها عمدًا في بيئة تدريب: أوقف العملية ولاحظ إعادة التشغيل، واكسر إعدادًا واقرأ status وjournal. خدمة لم تختبر فشلها خدمة لم تعرفها.",
          ],
          en: [
            "A model web-app unit: www-data or dedicated user, working directory, absolute command, restart on failure, sandboxing. Place in /etc/systemd/system/myapp.service, then daemon-reload and enable --now starts and enables together.",
            "Test its failure deliberately in training: kill the process and watch restart; break a config and read status and journal. A service whose failure you never tested is a service you do not know.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# وحدة نموذج (اكتب لمختبر، راجع قبل أي تثبيت حقيقي)\ncat > ~/linux-lab/myapp.service <<'EOF'\n[Unit]\nDescription=My App Service\nAfter=network.target\n\n[Service]\nUser=www-data\nWorkingDirectory=/srv/myapp\nExecStart=/usr/bin/python3 /srv/myapp/app.py\nRestart=on-failure\nRestartSec=5\nNoNewPrivileges=true\nProtectSystem=strict\nPrivateTmp=true\n\n[Install]\nWantedBy=multi-user.target\nEOF\ncat ~/linux-lab/myapp.service\nsystemd-analyze verify ~/linux-lab/myapp.service 2>&1 | head -3 || true",
          explanation: {
            ar: "وحدة مقيدة بإعادة تشغيل وحماية، مدققة قبل تثبيت.",
            en: "Restricted unit with restart and sandboxing, verified before install.",
          },
          expectedOutput: "[Unit]\nDescription=My App Service",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: خدمة تطبيق كـroot بلا قيود دين",
            en: "Security: app service as root unrestricted is debt",
          },
          body: {
            ar: "اختراق التطبيق يصبح سيطرة نظام؛ User مخصص وProtectSystem وNoNewPrivileges حد أدنى مهني.",
            en: "App compromise becomes system control; dedicated User, ProtectSystem, NoNewPrivileges are professional minimum.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: start دون enable لخدمة إنتاج",
          en: "Mistake: start without enable for production service",
        },
        body: {
          ar: "تعمل حتى أول إعادة تشغيل ثم تختفي في أسوأ وقت؛ enable --now عادة.",
          en: "Works until first reboot then vanishes at worst time; enable --now habit.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعديل وحدة دون daemon-reload",
          en: "Mistake: editing a unit without daemon-reload",
        },
        body: {
          ar: "systemd يعمل بالنسخة القديمة وتحتار لماذا لا يتغير شيء.",
          en: "systemd runs the old version; you wonder why nothing changes.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: ExecStart بمسار نسبي أو صدفة ضمنية",
          en: "Mistake: ExecStart with relative path or implicit shell",
        },
        body: {
          ar: "systemd لا يشغّل صدفة؛ مسار مطلق ووسائط صريحة، وسكربت وسيط عند حاجة صدفة.",
          en: "systemd runs no shell; absolute path, explicit arguments, wrapper script when shell needed.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تشخيص خدمة فاشلة منهجيًا",
          en: "Exercise: methodical failed-service diagnosis",
        },
        prompt: {
          ar: "اكتب خطوات تشخيص خدمة لا تبدأ بترتيب: حالة، سجل، وحدة، تبعيات، صلاحيات، منفذ — مع أمر لكل خطوة.",
          en: "Write ordered steps to diagnose a service that will not start: status, log, unit, dependencies, permissions, port—with a command per step.",
        },
        requirements: {
          ar: ["ترتيب من الأعراض إلى الأسباب.", "أمر حقيقي لكل خطوة."],
          en: ["Order from symptoms to causes.", "A real command per step."],
        },
        hint: {
          ar: "status ثم journalctl -u ثم cat ثم ss للمنفذ.",
          en: "status, then journalctl -u, then cat, then ss for port.",
        },
        solution: {
          language: "bash",
          code: "cat > ~/linux-lab/service-diagnosis.txt <<'EOF'\n1. systemctl status <svc> --no-pager -l\n2. journalctl -u <svc> -n 50 --no-pager\n3. systemctl cat <svc>\n4. systemctl list-dependencies <svc>\n5. ls -l config/data paths; id <service-user>\n6. ss -tlnp | grep <port>\nEOF\ncat ~/linux-lab/service-diagnosis.txt",
          explanation: {
            ar: "منهج ثابت يهزم التخمين عند حادث ليلي.",
            en: "Fixed method beats guessing during a night incident.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: وحدة خدمة مقيدة كاملة",
          en: "Exercise: complete restricted service unit",
        },
        prompt: {
          ar: "اكتب وحدة لتطبيق Node أو Python بمستخدم مخصص وإعادة فشل وقيود حماية وهدف إقلاع، ودققها بـsystemd-analyze verify.",
          en: "Write a unit for a Node or Python app with dedicated user, failure restart, sandboxing, boot target; verify with systemd-analyze verify.",
        },
        requirements: {
          ar: [
            "أقسام Unit وService وInstall كاملة.",
            "مسارات مطلقة وقيود حماية مذكورة.",
          ],
          en: [
            "Complete Unit, Service, Install sections.",
            "Absolute paths and stated sandboxing.",
          ],
        },
        hint: {
          ar: "النموذج في الدرس أساس؛ خصص الاسم والأمر.",
          en: "Lesson model is base; customize name and command.",
        },
        solution: {
          language: "bash",
          code: "sed 's/My App/My Node App/; s|/usr/bin/python3 /srv/myapp/app.py|/usr/bin/node /srv/myapp/server.js|' ~/linux-lab/myapp.service > ~/linux-lab/mynode.service\ncat ~/linux-lab/mynode.service\nsystemd-analyze verify ~/linux-lab/mynode.service 2>&1 | head -3 || true",
          explanation: {
            ar: "وحدة جاهزة للمراجعة قبل أي تثبيت حقيقي بsudo.",
            en: "Unit ready for review before any real sudo install.",
          },
        },
      },
    ],
    takeawaysAr: [
      "systemd PID 1 ووحدات نصية لخدمات وأهداف ومؤقتات.",
      "start للآن وenable للإقلاع وenable --now للاثنين.",
      "status أولًا ثم journalctl -u بمرشحات زمن وأولوية.",
      "وحدة مهنية: مستخدم مقيد وإعادة فشل وقيود حماية ومسارات مطلقة.",
      "daemon-reload بعد كل تعديل وحدة.",
    ],
    takeawaysEn: [
      "systemd is PID 1; text units for services, targets, timers.",
      "start for now, enable for boot, enable --now both.",
      "status first, then journalctl -u with time/priority filters.",
      "Professional unit: restricted user, failure restart, sandboxing, absolute paths.",
      "daemon-reload after every unit edit.",
    ],
    glossary: [
      {
        term: "Unit",
        definition: {
          ar: "ملف وصف خدمة أو هدف أو مؤقت في systemd.",
          en: "Description file for a service, target, or timer in systemd.",
        },
      },
      {
        term: "Target",
        definition: {
          ar: "هدف إقلاع يجمع وحدات مرحلة تشغيل.",
          en: "Boot target grouping a run stage's units.",
        },
      },
      {
        term: "journalctl",
        definition: {
          ar: "أداة قراءة سجل systemd المركزي بمرشحات.",
          en: "Tool reading systemd's central log with filters.",
        },
      },
      {
        term: "daemon-reload",
        definition: {
          ar: "إعادة قراءة systemd لملفات الوحدات بعد تعديل.",
          en: "systemd rereading unit files after edit.",
        },
      },
      {
        term: "Sandboxing",
        definition: {
          ar: "قيود تحصر خدمة في صلاحيات ومسارات دنيا.",
          en: "Restrictions confining a service to minimum privileges and paths.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أكاديمية سند — عرض Linux: systemd\nsystemctl is-system-running || true\nsystemctl list-units --failed --no-legend | head -3\njournalctl -p err -n 3 --no-pager 2>/dev/null | tail -3",
    quiz: [
      {
        questionAr:
          "خدمة تعمل بعد start وتختفي بعد إعادة تشغيل الخادم. السبب الأرجح؟",
        questionEn:
          "A service works after start, vanishes after server reboot. Likeliest cause?",
        optionsAr: [
          "النواة تحذفها",
          "journal ممتلئ",
          "لم تُمكن enable للإقلاع",
          "PATH قصير",
        ],
        optionsEn: [
          "Kernel deletes it",
          "Journal is full",
          "It was never enabled for boot",
          "PATH is short",
        ],
        answer: 2,
        explanationAr: "start للآن فقط؛ enable يربطها بهدف الإقلاع.",
        explanationEn: "start is now only; enable links it to boot target.",
      },
      {
        questionAr: "عدّلت وحدة خدمة ولا يتغير سلوكها. خطوة منسية؟",
        questionEn:
          "You edited a service unit; behavior unchanged. Forgotten step?",
        optionsAr: [
          "حذف journal",
          "chmod 777 للوحدة",
          "إعادة تثبيت systemd",
          "systemctl daemon-reload قبل restart",
        ],
        optionsEn: [
          "Delete journal",
          "chmod 777 the unit",
          "Reinstall systemd",
          "systemctl daemon-reload before restart",
        ],
        answer: 3,
        explanationAr: "systemd يحتفظ بنسخته حتى إعادة القراءة.",
        explanationEn: "systemd keeps its copy until reread.",
      },
      {
        questionAr: "خدمة فاشلة تريد سببها بسرعة ومنهج. أول أمران؟",
        questionEn:
          "A failed service; you want its cause quickly and methodically. First two commands?",
        optionsAr: [
          "systemctl status ثم journalctl -u للوحدة",
          "rm وحدة الخدمة",
          "reboot فورًا",
          "chmod -R 777",
        ],
        optionsEn: [
          "systemctl status then journalctl -u for the unit",
          "rm the service unit",
          "Reboot immediately",
          "chmod -R 777",
        ],
        answer: 0,
        explanationAr: "الحالة تلخص والسجل يفصل؛ منهج قبل عبث.",
        explanationEn:
          "Status summarizes, log details; method before tinkering.",
      },
      {
        questionAr: "تطبيق ويب جديد على إنتاج. وحدة مهنية تعني؟",
        questionEn: "New web app on production. A professional unit means?",
        optionsAr: [
          "root بلا قيود لسهولة",
          "مستخدم مخصص وإعادة عند فشل وقيود حماية ومسار مطلق",
          "nohup من طرفية",
          "cron كل دقيقة يشغّله",
        ],
        optionsEn: [
          "Root unrestricted for ease",
          "Dedicated user, failure restart, sandboxing, absolute path",
          "nohup from terminal",
          "cron starts it every minute",
        ],
        answer: 1,
        explanationAr: "أقل امتياز ومراقبة وإعادة تلقائية تعريف خدمة إنتاج.",
        explanationEn:
          "Least privilege, supervision, auto-restart define a production service.",
      },
    ],
  },
];
