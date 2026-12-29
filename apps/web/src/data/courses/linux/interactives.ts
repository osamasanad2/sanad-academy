import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for key Linux security/operations processes (permissions/sudo, systemd, SSH, firewall, log anomaly, backup restore, signals), keyed by lesson slug. */
export const linuxLessonInteractives: Record<string, LessonInteractive> = {
  "linux/permissions-users-sudo": {
    "title": {
      "ar": "محاكاة: من يملك الملف ومن يستطيع ماذا؟ (Permissions & sudo)",
      "en": "Simulation: who owns the file and who may do what?"
    },
    "intro": {
      "ar": "أذونات مالك ومجموعة وآخرين، ثم sudo كجسر مراقب إلى root.",
      "en": "Owner/group/other permissions, then sudo as an audited bridge to root."
    },
    "layout": "flow",
    "nodes": [
      {
        "id": "file",
        "label": {
          "ar": "ملف حساس (Sensitive File)",
          "en": "Sensitive file"
        },
        "role": {
          "ar": "640: مالك ومجموعة فقط",
          "en": "640: owner and group only"
        },
        "detail": {
          "ar": "المالك يقرأ ويكتب، المجموعة تقرأ، الآخرون لا شيء؛ أقل امتياز ممكن لعمل حقيقي.",
          "en": "Owner reads/writes, group reads, others nothing; least privilege for real work."
        },
        "examples": [
          "-rw-r-----",
          "chmod 640"
        ],
        "hue": 200,
        "icon": "server"
      },
      {
        "id": "user",
        "label": {
          "ar": "مستخدم عادي (Regular User)",
          "en": "Regular user"
        },
        "role": {
          "ar": "يعمل بلا امتياز يوميًا",
          "en": "Works unprivileged daily"
        },
        "detail": {
          "ar": "حسابك اليومي بلا root؛ خطأ أو برنامج ضار يرث حدودك لا حدود النظام كله.",
          "en": "Your daily account has no root; a mistake or malware inherits your limits, not the whole system's."
        },
        "examples": [
          "id",
          "whoami"
        ],
        "hue": 175,
        "icon": "pc"
      },
      {
        "id": "sudo",
        "label": {
          "ar": "بوابة sudo",
          "en": "The sudo gate"
        },
        "role": {
          "ar": "كلمة مرور وسجل وتدقيق",
          "en": "Password, policy, and audit log"
        },
        "detail": {
          "ar": "sudo يتحقق من سياسة sudoers ويطلب كلمتك ويسجّل الأمر؛ امتياز لحظي لأمر واحد لا جلسة root دائمة.",
          "en": "sudo checks sudoers policy, asks your password, and logs the command; momentary privilege for one command, not a permanent root session."
        },
        "examples": [
          "sudo -l",
          "visudo"
        ],
        "hue": 150,
        "icon": "router"
      },
      {
        "id": "root",
        "label": {
          "ar": "root لحظة واحدة (Root for a Moment)",
          "en": "Root for a moment"
        },
        "role": {
          "ar": "تنفيذ ثم عودة",
          "en": "Execute, then return"
        },
        "detail": {
          "ar": "ينفّذ الأمر بامتياز كامل ثم تعود مستخدمًا عاديًا؛ راجع السجل لترى من فعل ماذا ومتى.",
          "en": "The command runs fully privileged, then you are a regular user again; check the log to see who did what and when."
        },
        "examples": [
          "journalctl _COMM=sudo"
        ],
        "hue": 125,
        "icon": "server"
      }
    ],
    "steps": [
      {
        "title": {
          "ar": "1 · 640: مالك ومجموعة فقط",
          "en": "1 · 640: owner and group only"
        },
        "body": {
          "ar": "المالك يقرأ ويكتب، المجموعة تقرأ، الآخرون لا شيء؛ أقل امتياز ممكن لعمل حقيقي.",
          "en": "Owner reads/writes, group reads, others nothing; least privilege for real work."
        },
        "nodeIndex": 0,
        "payload": "-rw-r-----"
      },
      {
        "title": {
          "ar": "2 · يعمل بلا امتياز يوميًا",
          "en": "2 · Works unprivileged daily"
        },
        "body": {
          "ar": "حسابك اليومي بلا root؛ خطأ أو برنامج ضار يرث حدودك لا حدود النظام كله.",
          "en": "Your daily account has no root; a mistake or malware inherits your limits, not the whole system's."
        },
        "nodeIndex": 1,
        "payload": "id"
      },
      {
        "title": {
          "ar": "3 · كلمة مرور وسجل وتدقيق",
          "en": "3 · Password, policy, and audit log"
        },
        "body": {
          "ar": "sudo يتحقق من سياسة sudoers ويطلب كلمتك ويسجّل الأمر؛ امتياز لحظي لأمر واحد لا جلسة root دائمة.",
          "en": "sudo checks sudoers policy, asks your password, and logs the command; momentary privilege for one command, not a permanent root session."
        },
        "nodeIndex": 2,
        "payload": "sudo -l"
      },
      {
        "title": {
          "ar": "4 · تنفيذ ثم عودة",
          "en": "4 · Execute, then return"
        },
        "body": {
          "ar": "ينفّذ الأمر بامتياز كامل ثم تعود مستخدمًا عاديًا؛ راجع السجل لترى من فعل ماذا ومتى.",
          "en": "The command runs fully privileged, then you are a regular user again; check the log to see who did what and when."
        },
        "nodeIndex": 3,
        "payload": "journalctl _COMM=sudo"
      }
    ]
  },
  "linux/systemd-services": {
    "title": {
      "ar": "محاكاة: حياة خدمة systemd (systemd Service Lifecycle)",
      "en": "Simulation: the life of a systemd service"
    },
    "intro": {
      "ar": "من ملف وحدة إلى عملية مراقبة تعود بعد السقوط وإعادة الإقلاع.",
      "en": "From a unit file to a supervised process that returns after crashes and reboots."
    },
    "layout": "flow",
    "nodes": [
      {
        "id": "unit",
        "label": {
          "ar": "ملف الوحدة (Unit File)",
          "en": "Unit file"
        },
        "role": {
          "ar": "وصفة التشغيل المعلنة",
          "en": "The declared run recipe"
        },
        "detail": {
          "ar": "ExecStart والمستخدم والاعتماديات وسياسة إعادة التشغيل مكتوبة في ملف واحد قابل للمراجعة.",
          "en": "ExecStart, user, dependencies, and restart policy written in one reviewable file."
        },
        "examples": [
          "systemctl cat nginx"
        ],
        "hue": 200,
        "icon": "server"
      },
      {
        "id": "start",
        "label": {
          "ar": "التشغيل والمراقبة (Start & Supervise)",
          "en": "Start and supervise"
        },
        "role": {
          "ar": "PID 1 يراقب العملية",
          "en": "PID 1 watches the process"
        },
        "detail": {
          "ar": "systemd يشغّل الخدمة بمستخدمها المحدود ويراقب خروجها؛ Restart=on-failure يعيدها عند سقوط غير متوقع.",
          "en": "systemd starts the service as its limited user and watches its exit; Restart=on-failure revives it after unexpected crashes."
        },
        "examples": [
          "systemctl status"
        ],
        "hue": 175,
        "icon": "router"
      },
      {
        "id": "logs",
        "label": {
          "ar": "السجلات الموحدة (Journal)",
          "en": "Unified journal"
        },
        "role": {
          "ar": "stdout/stderr في journald",
          "en": "stdout/stderr into journald"
        },
        "detail": {
          "ar": "مخرجات الخدمة وأخطاؤها في مكان واحد بختم زمني؛ journalctl -u يقرأ قصتها كاملة.",
          "en": "Service output and errors in one timestamped place; journalctl -u reads its whole story."
        },
        "examples": [
          "journalctl -u nginx -f"
        ],
        "hue": 150,
        "icon": "server"
      },
      {
        "id": "enable",
        "label": {
          "ar": "التفعيل عند الإقلاع (Enable at Boot)",
          "en": "Enable at boot"
        },
        "role": {
          "ar": "رابط رمزي لهدف الإقلاع",
          "en": "Symlink into the boot target"
        },
        "detail": {
          "ar": "enable يربط الوحدة بهدف multi-user فتعود وحدها بعد إعادة الإقلاع؛ start وحده لا يكفي للإنتاج.",
          "en": "enable links the unit into the multi-user target so it returns after reboot; start alone is not production."
        },
        "examples": [
          "systemctl enable --now"
        ],
        "hue": 125,
        "icon": "server"
      }
    ],
    "steps": [
      {
        "title": {
          "ar": "1 · وصفة التشغيل المعلنة",
          "en": "1 · The declared run recipe"
        },
        "body": {
          "ar": "ExecStart والمستخدم والاعتماديات وسياسة إعادة التشغيل مكتوبة في ملف واحد قابل للمراجعة.",
          "en": "ExecStart, user, dependencies, and restart policy written in one reviewable file."
        },
        "nodeIndex": 0,
        "payload": "systemctl cat nginx"
      },
      {
        "title": {
          "ar": "2 · PID 1 يراقب العملية",
          "en": "2 · PID 1 watches the process"
        },
        "body": {
          "ar": "systemd يشغّل الخدمة بمستخدمها المحدود ويراقب خروجها؛ Restart=on-failure يعيدها عند سقوط غير متوقع.",
          "en": "systemd starts the service as its limited user and watches its exit; Restart=on-failure revives it after unexpected crashes."
        },
        "nodeIndex": 1,
        "payload": "systemctl status"
      },
      {
        "title": {
          "ar": "3 · stdout/stderr في journald",
          "en": "3 · stdout/stderr into journald"
        },
        "body": {
          "ar": "مخرجات الخدمة وأخطاؤها في مكان واحد بختم زمني؛ journalctl -u يقرأ قصتها كاملة.",
          "en": "Service output and errors in one timestamped place; journalctl -u reads its whole story."
        },
        "nodeIndex": 2,
        "payload": "journalctl -u nginx -f"
      },
      {
        "title": {
          "ar": "4 · رابط رمزي لهدف الإقلاع",
          "en": "4 · Symlink into the boot target"
        },
        "body": {
          "ar": "enable يربط الوحدة بهدف multi-user فتعود وحدها بعد إعادة الإقلاع؛ start وحده لا يكفي للإنتاج.",
          "en": "enable links the unit into the multi-user target so it returns after reboot; start alone is not production."
        },
        "nodeIndex": 3,
        "payload": "systemctl enable --now"
      }
    ]
  },
  "linux/ssh-secure-access": {
    "title": {
      "ar": "محاكاة: دخول SSH آمن بمفتاح (Secure SSH Key Login)",
      "en": "Simulation: secure SSH login with a key"
    },
    "intro": {
      "ar": "مفتاح خاص لا يغادر جهازك يفتح خادمًا يرفض كلمات المرور.",
      "en": "A private key that never leaves your machine opens a server that refuses passwords."
    },
    "layout": "flow",
    "nodes": [
      {
        "id": "keypair",
        "label": {
          "ar": "زوج المفاتيح (Key Pair)",
          "en": "Key pair"
        },
        "role": {
          "ar": "خاص عندك وعام على الخادم",
          "en": "Private with you, public on server"
        },
        "detail": {
          "ar": "المفتاح الخاص يوقّع التحدي محليًا ولا يسافر؛ العام وحده يوضع في authorized_keys.",
          "en": "The private key signs the challenge locally and never travels; only the public key goes into authorized_keys."
        },
        "examples": [
          "ssh-keygen -t ed25519"
        ],
        "hue": 200,
        "icon": "pc"
      },
      {
        "id": "handshake",
        "label": {
          "ar": "مصافحة SSH",
          "en": "SSH handshake"
        },
        "role": {
          "ar": "تحقق من بصمة الخادم",
          "en": "Verify the server fingerprint"
        },
        "detail": {
          "ar": "يقارن العميل مفتاح مضيف الخادم بما يعرفه؛ تغيّر البصمة إنذار توقّف وتحقق لا تجاوز أعمى.",
          "en": "The client compares the server host key with what it knows; a changed fingerprint means stop and verify, not blindly accept."
        },
        "examples": [
          "known_hosts"
        ],
        "hue": 175,
        "icon": "router"
      },
      {
        "id": "auth",
        "label": {
          "ar": "المصادقة بالمفتاح (Key Auth)",
          "en": "Key authentication"
        },
        "role": {
          "ar": "توقيع لا كلمة مرور",
          "en": "Signature, not password"
        },
        "detail": {
          "ar": "يثبت العميل ملكية الخاص بتوقيع؛ الخادم المحصّن يرفض PasswordAuthentication وPermitRootLogin.",
          "en": "The client proves private-key ownership by signature; the hardened server refuses password auth and root login."
        },
        "examples": [
          "PasswordAuthentication no"
        ],
        "hue": 150,
        "icon": "server"
      },
      {
        "id": "session",
        "label": {
          "ar": "جلسة مشفرة ومسجلة (Encrypted Session)",
          "en": "Encrypted, logged session"
        },
        "role": {
          "ar": "كل شيء مشفر ومدقّق",
          "en": "Everything encrypted and audited"
        },
        "detail": {
          "ar": "الجلسة مشفرة من الطرف للطرف والدخول مسجل في سجل المصادقة؛ fail2ban يصدّ محاولات التخمين المتكررة.",
          "en": "The session is end-to-end encrypted and the login is in the auth log; fail2ban blocks repeated guessing."
        },
        "examples": [
          "last",
          "fail2ban-client status"
        ],
        "hue": 125,
        "icon": "server"
      }
    ],
    "steps": [
      {
        "title": {
          "ar": "1 · خاص عندك وعام على الخادم",
          "en": "1 · Private with you, public on server"
        },
        "body": {
          "ar": "المفتاح الخاص يوقّع التحدي محليًا ولا يسافر؛ العام وحده يوضع في authorized_keys.",
          "en": "The private key signs the challenge locally and never travels; only the public key goes into authorized_keys."
        },
        "nodeIndex": 0,
        "payload": "ssh-keygen -t ed25519"
      },
      {
        "title": {
          "ar": "2 · تحقق من بصمة الخادم",
          "en": "2 · Verify the server fingerprint"
        },
        "body": {
          "ar": "يقارن العميل مفتاح مضيف الخادم بما يعرفه؛ تغيّر البصمة إنذار توقّف وتحقق لا تجاوز أعمى.",
          "en": "The client compares the server host key with what it knows; a changed fingerprint means stop and verify, not blindly accept."
        },
        "nodeIndex": 1,
        "payload": "known_hosts"
      },
      {
        "title": {
          "ar": "3 · توقيع لا كلمة مرور",
          "en": "3 · Signature, not password"
        },
        "body": {
          "ar": "يثبت العميل ملكية الخاص بتوقيع؛ الخادم المحصّن يرفض PasswordAuthentication وPermitRootLogin.",
          "en": "The client proves private-key ownership by signature; the hardened server refuses password auth and root login."
        },
        "nodeIndex": 2,
        "payload": "PasswordAuthentication no"
      },
      {
        "title": {
          "ar": "4 · كل شيء مشفر ومدقّق",
          "en": "4 · Everything encrypted and audited"
        },
        "body": {
          "ar": "الجلسة مشفرة من الطرف للطرف والدخول مسجل في سجل المصادقة؛ fail2ban يصدّ محاولات التخمين المتكررة.",
          "en": "The session is end-to-end encrypted and the login is in the auth log; fail2ban blocks repeated guessing."
        },
        "nodeIndex": 3,
        "payload": "last"
      }
    ]
  },
  "linux/security-hardening": {
    "title": {
      "ar": "محاكاة: حزمة تمر عبر جدار ناري (Firewall Packet Path)",
      "en": "Simulation: a packet crossing a firewall"
    },
    "intro": {
      "ar": "من واجهة الشبكة إلى قرار قبول أو إسقاط موثّق.",
      "en": "From the network interface to a documented accept or drop decision."
    },
    "layout": "flow",
    "nodes": [
      {
        "id": "packet",
        "label": {
          "ar": "حزمة واردة (Incoming Packet)",
          "en": "Incoming packet"
        },
        "role": {
          "ar": "منفذ 443 من الإنترنت",
          "en": "Port 443 from the Internet"
        },
        "detail": {
          "ar": "تصل حزمة إلى منفذ ويب منشور عمدًا؛ كل منفذ آخر غير معلن يجب أن يموت عند الجدار.",
          "en": "A packet arrives at a deliberately published web port; every undeclared port must die at the firewall."
        },
        "examples": [
          "ss -tlnp"
        ],
        "hue": 200,
        "icon": "cloud"
      },
      {
        "id": "rules",
        "label": {
          "ar": "قواعد nftables/UFW",
          "en": "nftables/UFW rules"
        },
        "role": {
          "ar": "أول قاعدة مطابقة تحسم",
          "en": "First matching rule decides"
        },
        "detail": {
          "ar": "تُقيّم القواعد بالترتيب: قبول 443، قبول SSH من شبكة الإدارة فقط، ثم سياسة إسقاط افتراضية.",
          "en": "Rules evaluate in order: accept 443, accept SSH from the admin network only, then default drop policy."
        },
        "examples": [
          "ufw status verbose",
          "nft list ruleset"
        ],
        "hue": 175,
        "icon": "router"
      },
      {
        "id": "conntrack",
        "label": {
          "ar": "تتبع الاتصال (Connection Tracking)",
          "en": "Connection tracking"
        },
        "role": {
          "ar": "ردود الجلسات القائمة تمر",
          "en": "Replies to established sessions pass"
        },
        "detail": {
          "ar": "رد خادمك على طلب صادر يُعرف كجزء من جلسة قائمة فيمر دون فتح منافذ واردة واسعة.",
          "en": "Your server's reply to an outbound request is recognized as established and passes without opening wide inbound ports."
        },
        "examples": [
          "ct state established"
        ],
        "hue": 150,
        "icon": "router"
      },
      {
        "id": "drop",
        "label": {
          "ar": "الإسقاط والتسجيل (Drop & Log)",
          "en": "Drop and log"
        },
        "role": {
          "ar": "الصمت مع أثر في السجل",
          "en": "Silence with a log trace"
        },
        "detail": {
          "ar": "حزمة لمنفذ مغلق تُسقط وتُسجّل بمعدل محدود؛ السجل يحوّل المسح الصامت إلى دليل قابل للتحليل.",
          "en": "A packet to a closed port is dropped and rate-limited-logged; the log turns silent scanning into analyzable evidence."
        },
        "examples": [
          "journalctl -k"
        ],
        "hue": 125,
        "icon": "server"
      }
    ],
    "steps": [
      {
        "title": {
          "ar": "1 · منفذ 443 من الإنترنت",
          "en": "1 · Port 443 from the Internet"
        },
        "body": {
          "ar": "تصل حزمة إلى منفذ ويب منشور عمدًا؛ كل منفذ آخر غير معلن يجب أن يموت عند الجدار.",
          "en": "A packet arrives at a deliberately published web port; every undeclared port must die at the firewall."
        },
        "nodeIndex": 0,
        "payload": "ss -tlnp"
      },
      {
        "title": {
          "ar": "2 · أول قاعدة مطابقة تحسم",
          "en": "2 · First matching rule decides"
        },
        "body": {
          "ar": "تُقيّم القواعد بالترتيب: قبول 443، قبول SSH من شبكة الإدارة فقط، ثم سياسة إسقاط افتراضية.",
          "en": "Rules evaluate in order: accept 443, accept SSH from the admin network only, then default drop policy."
        },
        "nodeIndex": 1,
        "payload": "ufw status verbose"
      },
      {
        "title": {
          "ar": "3 · ردود الجلسات القائمة تمر",
          "en": "3 · Replies to established sessions pass"
        },
        "body": {
          "ar": "رد خادمك على طلب صادر يُعرف كجزء من جلسة قائمة فيمر دون فتح منافذ واردة واسعة.",
          "en": "Your server's reply to an outbound request is recognized as established and passes without opening wide inbound ports."
        },
        "nodeIndex": 2,
        "payload": "ct state established"
      },
      {
        "title": {
          "ar": "4 · الصمت مع أثر في السجل",
          "en": "4 · Silence with a log trace"
        },
        "body": {
          "ar": "حزمة لمنفذ مغلق تُسقط وتُسجّل بمعدل محدود؛ السجل يحوّل المسح الصامت إلى دليل قابل للتحليل.",
          "en": "A packet to a closed port is dropped and rate-limited-logged; the log turns silent scanning into analyzable evidence."
        },
        "nodeIndex": 3,
        "payload": "journalctl -k"
      }
    ]
  },
  "linux/logs-monitoring": {
    "title": {
      "ar": "محاكاة: من سجل خام إلى إنذار شذوذ (Log Anomaly Pipeline)",
      "en": "Simulation: from raw log to anomaly alert"
    },
    "intro": {
      "ar": "أحداث مصادقة تتجمع وتُعدّ وتقارن بخط أساس.",
      "en": "Authentication events are collected, counted, and compared to a baseline."
    },
    "layout": "flow",
    "nodes": [
      {
        "id": "events",
        "label": {
          "ar": "أحداث المصادقة (Auth Events)",
          "en": "Auth events"
        },
        "role": {
          "ar": "نجاح وفشل في auth.log",
          "en": "Success and failure in auth.log"
        },
        "detail": {
          "ar": "كل محاولة SSH تُكتب بختم زمني ومصدر؛ بلا سجل لا تحقيق ولا إنذار.",
          "en": "Every SSH attempt is written with timestamp and source; without logs, no investigation and no alert."
        },
        "examples": [
          "/var/log/auth.log"
        ],
        "hue": 200,
        "icon": "server"
      },
      {
        "id": "collect",
        "label": {
          "ar": "التجميع المركزي (Central Collection)",
          "en": "Central collection"
        },
        "role": {
          "ar": "journald وrsyslog",
          "en": "journald and rsyslog"
        },
        "detail": {
          "ar": "تُحفظ السجلات محليًا بدوام (persistent journal) وتُرسل لجامع مركزي بعيد عن يد المهاجم.",
          "en": "Logs persist locally and ship to a central collector beyond an attacker's reach."
        },
        "examples": [
          "journalctl --disk-usage"
        ],
        "hue": 175,
        "icon": "server"
      },
      {
        "id": "count",
        "label": {
          "ar": "العدّ والتلخيص (Counting)",
          "en": "Counting and summarizing"
        },
        "role": {
          "ar": "فشل لكل مصدر في الساعة",
          "en": "Failures per source per hour"
        },
        "detail": {
          "ar": "grep وawk يعدّان الفشل لكل عنوان؛ الرقم وحده لا يكفي بل مقارنته بعادة الخادم.",
          "en": "grep and awk count failures per address; the number matters only against the server's normal baseline."
        },
        "examples": [
          "awk '{print $11}'"
        ],
        "hue": 150,
        "icon": "router"
      },
      {
        "id": "alert",
        "label": {
          "ar": "الإنذار والاستجابة (Alert & Respond)",
          "en": "Alert and respond"
        },
        "role": {
          "ar": "عتبة تتجاوز خط الأساس",
          "en": "Threshold above baseline"
        },
        "detail": {
          "ar": "مئتا فشل من مصدر واحد في ساعة على خادم عادته خمسة = إنذار؛ حقّق، احظر، وراجع نجاحات المصدر نفسه.",
          "en": "Two hundred failures from one source in an hour on a server whose normal is five means alert; investigate, block, and check that source's successes."
        },
        "examples": [
          "fail2ban"
        ],
        "hue": 125,
        "icon": "pc"
      }
    ],
    "steps": [
      {
        "title": {
          "ar": "1 · نجاح وفشل في auth.log",
          "en": "1 · Success and failure in auth.log"
        },
        "body": {
          "ar": "كل محاولة SSH تُكتب بختم زمني ومصدر؛ بلا سجل لا تحقيق ولا إنذار.",
          "en": "Every SSH attempt is written with timestamp and source; without logs, no investigation and no alert."
        },
        "nodeIndex": 0,
        "payload": "/var/log/auth.log"
      },
      {
        "title": {
          "ar": "2 · journald وrsyslog",
          "en": "2 · journald and rsyslog"
        },
        "body": {
          "ar": "تُحفظ السجلات محليًا بدوام (persistent journal) وتُرسل لجامع مركزي بعيد عن يد المهاجم.",
          "en": "Logs persist locally and ship to a central collector beyond an attacker's reach."
        },
        "nodeIndex": 1,
        "payload": "journalctl --disk-usage"
      },
      {
        "title": {
          "ar": "3 · فشل لكل مصدر في الساعة",
          "en": "3 · Failures per source per hour"
        },
        "body": {
          "ar": "grep وawk يعدّان الفشل لكل عنوان؛ الرقم وحده لا يكفي بل مقارنته بعادة الخادم.",
          "en": "grep and awk count failures per address; the number matters only against the server's normal baseline."
        },
        "nodeIndex": 2,
        "payload": "awk '{print $11}'"
      },
      {
        "title": {
          "ar": "4 · عتبة تتجاوز خط الأساس",
          "en": "4 · Threshold above baseline"
        },
        "body": {
          "ar": "مئتا فشل من مصدر واحد في ساعة على خادم عادته خمسة = إنذار؛ حقّق، احظر، وراجع نجاحات المصدر نفسه.",
          "en": "Two hundred failures from one source in an hour on a server whose normal is five means alert; investigate, block, and check that source's successes."
        },
        "nodeIndex": 3,
        "payload": "fail2ban"
      }
    ]
  },
  "linux/backup-recovery-rsync": {
    "title": {
      "ar": "محاكاة: نسخ احتياطي يُستعاد فعلًا (Backup That Restores)",
      "en": "Simulation: a backup that actually restores"
    },
    "intro": {
      "ar": "نسخ تزايدي بـrsync ثم اختبار استعادة لا افتراض نجاح.",
      "en": "Incremental rsync copy, then a restore test instead of assumed success."
    },
    "layout": "flow",
    "nodes": [
      {
        "id": "source",
        "label": {
          "ar": "المصدر الحي (Live Source)",
          "en": "Live source"
        },
        "role": {
          "ar": "بيانات وإعدادات مهمة",
          "en": "Important data and config"
        },
        "detail": {
          "ar": "حدّد ما لا تستطيع إعادة بنائه: بيانات، إعدادات، مفاتيح؛ الباقي يعاد تثبيته.",
          "en": "Identify what you cannot rebuild: data, configuration, keys; the rest can be reinstalled."
        },
        "examples": [
          "du -sh /srv"
        ],
        "hue": 200,
        "icon": "server"
      },
      {
        "id": "rsync",
        "label": {
          "ar": "نسخ تزايدي (Incremental rsync)",
          "en": "Incremental rsync"
        },
        "role": {
          "ar": "المتغير فقط يسافر",
          "en": "Only changes travel"
        },
        "detail": {
          "ar": "rsync يقارن ويحوّل الفروق مشفرة عبر SSH مع --delete مرآة دقيقة؛ لقطات مؤرخة تحمي من حذف يُنسخ فورًا.",
          "en": "rsync compares and transfers differences encrypted over SSH; dated snapshots protect against a deletion instantly mirrored."
        },
        "examples": [
          "rsync -a --link-dest"
        ],
        "hue": 175,
        "icon": "router"
      },
      {
        "id": "verify",
        "label": {
          "ar": "التحقق (Verification)",
          "en": "Verification"
        },
        "role": {
          "ar": "مجاميع وعدد ملفات",
          "en": "Checksums and file counts"
        },
        "detail": {
          "ar": "تحقق آلي بعد كل نسخ: نجاح الأمر لا يعني سلامة البيانات؛ المجموع الاختباري شاهد مستقل.",
          "en": "Automated verification after each copy: command success does not prove data integrity; checksums are an independent witness."
        },
        "examples": [
          "sha256sum -c"
        ],
        "hue": 150,
        "icon": "server"
      },
      {
        "id": "restore",
        "label": {
          "ar": "اختبار الاستعادة (Restore Test)",
          "en": "Restore test"
        },
        "role": {
          "ar": "استعد ملفًا وخادمًا",
          "en": "Restore a file and a server"
        },
        "detail": {
          "ar": "استعادة مجرّبة دوريًا إلى بيئة نظيفة هي الفرق بين نسخ احتياطي ووهْم نسخ احتياطي.",
          "en": "A periodically tested restore to a clean environment is the difference between a backup and the illusion of one."
        },
        "examples": [
          "restore drill"
        ],
        "hue": 125,
        "icon": "pc"
      }
    ],
    "steps": [
      {
        "title": {
          "ar": "1 · بيانات وإعدادات مهمة",
          "en": "1 · Important data and config"
        },
        "body": {
          "ar": "حدّد ما لا تستطيع إعادة بنائه: بيانات، إعدادات، مفاتيح؛ الباقي يعاد تثبيته.",
          "en": "Identify what you cannot rebuild: data, configuration, keys; the rest can be reinstalled."
        },
        "nodeIndex": 0,
        "payload": "du -sh /srv"
      },
      {
        "title": {
          "ar": "2 · المتغير فقط يسافر",
          "en": "2 · Only changes travel"
        },
        "body": {
          "ar": "rsync يقارن ويحوّل الفروق مشفرة عبر SSH مع --delete مرآة دقيقة؛ لقطات مؤرخة تحمي من حذف يُنسخ فورًا.",
          "en": "rsync compares and transfers differences encrypted over SSH; dated snapshots protect against a deletion instantly mirrored."
        },
        "nodeIndex": 1,
        "payload": "rsync -a --link-dest"
      },
      {
        "title": {
          "ar": "3 · مجاميع وعدد ملفات",
          "en": "3 · Checksums and file counts"
        },
        "body": {
          "ar": "تحقق آلي بعد كل نسخ: نجاح الأمر لا يعني سلامة البيانات؛ المجموع الاختباري شاهد مستقل.",
          "en": "Automated verification after each copy: command success does not prove data integrity; checksums are an independent witness."
        },
        "nodeIndex": 2,
        "payload": "sha256sum -c"
      },
      {
        "title": {
          "ar": "4 · استعد ملفًا وخادمًا",
          "en": "4 · Restore a file and a server"
        },
        "body": {
          "ar": "استعادة مجرّبة دوريًا إلى بيئة نظيفة هي الفرق بين نسخ احتياطي ووهْم نسخ احتياطي.",
          "en": "A periodically tested restore to a clean environment is the difference between a backup and the illusion of one."
        },
        "nodeIndex": 3,
        "payload": "restore drill"
      }
    ]
  },
  "linux/processes-signals-jobs": {
    "title": {
      "ar": "محاكاة: إشارات تنهي عملية بأدب أو بقوة (Process Signals)",
      "en": "Simulation: signals ending a process politely or by force"
    },
    "intro": {
      "ar": "SIGTERM يطلب الإغلاق النظيف وSIGKILL لا يقبل نقاشًا.",
      "en": "SIGTERM requests clean shutdown; SIGKILL accepts no discussion."
    },
    "layout": "flow",
    "nodes": [
      {
        "id": "proc",
        "label": {
          "ar": "عملية تعمل (Running Process)",
          "en": "Running process"
        },
        "role": {
          "ar": "PID وحالة ومالك",
          "en": "PID, state, and owner"
        },
        "detail": {
          "ar": "كل برنامج حي عملية برقم PID ومالك وحالة؛ ps وtop يريانها قبل أي قرار.",
          "en": "Every live program is a process with a PID, owner, and state; ps and top show it before any decision."
        },
        "examples": [
          "ps aux",
          "top"
        ],
        "hue": 200,
        "icon": "server"
      },
      {
        "id": "term",
        "label": {
          "ar": "SIGTERM مهذبة",
          "en": "Polite SIGTERM"
        },
        "role": {
          "ar": "أغلق نظيفًا واحفظ عملك",
          "en": "Shut down cleanly, save your work"
        },
        "detail": {
          "ar": "تطلب من العملية إنهاء نفسها: تغلق ملفاتها وتحرر منافذها وتخرج؛ systemd يبدأ بها دائمًا.",
          "en": "Asks the process to end itself: close files, release ports, exit; systemd always starts with it."
        },
        "examples": [
          "kill -TERM <pid>"
        ],
        "hue": 175,
        "icon": "router"
      },
      {
        "id": "wait",
        "label": {
          "ar": "مهلة ومراقبة (Grace Period)",
          "en": "Grace period and watch"
        },
        "role": {
          "ar": "هل خرجت فعلًا؟",
          "en": "Did it actually exit?"
        },
        "detail": {
          "ar": "انتظر وراقب: عملية تتجاهل TERM قد تكون عالقة في إدخال/إخراج أو معطلة؛ التشخيص قبل التصعيد.",
          "en": "Wait and watch: a process ignoring TERM may be stuck in I/O or broken; diagnose before escalating."
        },
        "examples": [
          "ps -p <pid>"
        ],
        "hue": 150,
        "icon": "server"
      },
      {
        "id": "kill",
        "label": {
          "ar": "SIGKILL أخيرًا",
          "en": "SIGKILL last"
        },
        "role": {
          "ar": "النواة تنهي فورًا",
          "en": "The kernel ends it instantly"
        },
        "detail": {
          "ar": "لا فرصة تنظيف ولا حفظ؛ بيانات غير مكتوبة تضيع، لذا KILL آخر حل لا أوله.",
          "en": "No cleanup, no saving; unwritten data is lost, so KILL is the last resort, not the first."
        },
        "examples": [
          "kill -KILL <pid>"
        ],
        "hue": 125,
        "icon": "server"
      }
    ],
    "steps": [
      {
        "title": {
          "ar": "1 · PID وحالة ومالك",
          "en": "1 · PID, state, and owner"
        },
        "body": {
          "ar": "كل برنامج حي عملية برقم PID ومالك وحالة؛ ps وtop يريانها قبل أي قرار.",
          "en": "Every live program is a process with a PID, owner, and state; ps and top show it before any decision."
        },
        "nodeIndex": 0,
        "payload": "ps aux"
      },
      {
        "title": {
          "ar": "2 · أغلق نظيفًا واحفظ عملك",
          "en": "2 · Shut down cleanly, save your work"
        },
        "body": {
          "ar": "تطلب من العملية إنهاء نفسها: تغلق ملفاتها وتحرر منافذها وتخرج؛ systemd يبدأ بها دائمًا.",
          "en": "Asks the process to end itself: close files, release ports, exit; systemd always starts with it."
        },
        "nodeIndex": 1,
        "payload": "kill -TERM <pid>"
      },
      {
        "title": {
          "ar": "3 · هل خرجت فعلًا؟",
          "en": "3 · Did it actually exit?"
        },
        "body": {
          "ar": "انتظر وراقب: عملية تتجاهل TERM قد تكون عالقة في إدخال/إخراج أو معطلة؛ التشخيص قبل التصعيد.",
          "en": "Wait and watch: a process ignoring TERM may be stuck in I/O or broken; diagnose before escalating."
        },
        "nodeIndex": 2,
        "payload": "ps -p <pid>"
      },
      {
        "title": {
          "ar": "4 · النواة تنهي فورًا",
          "en": "4 · The kernel ends it instantly"
        },
        "body": {
          "ar": "لا فرصة تنظيف ولا حفظ؛ بيانات غير مكتوبة تضيع، لذا KILL آخر حل لا أوله.",
          "en": "No cleanup, no saving; unwritten data is lost, so KILL is the last resort, not the first."
        },
        "nodeIndex": 3,
        "payload": "kill -KILL <pid>"
      }
    ]
  }
};
