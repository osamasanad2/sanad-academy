import type { CourseLesson } from "@/data/course-types";

export const socUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "phishing-email-incidents",
    titleAr:
      "حوادث التصيد والبريد (Phishing Incidents): من بلاغ موظف إلى تطهير حملة كاملة",
    titleEn:
      "Phishing incidents: from employee report to purging a full campaign",
    summaryAr:
      "بلاغ موظف واحد عن بريد تصيد (Phishing) قد يكون طرف حملة وصلت مئات الصناديق. هذا الدرس يحقق دفاعيًا: تحليل ترويسات البريد (Email Headers) بأمان، بحث الحملة وتطهيرها (Purge)، تحديد الناقرين والمدخلين لبياناتهم، وتحويل البلاغ إلى حماية جماعية دون لوم المبلغ.",
    summaryEn:
      "One employee's phishing report may be the tip of a campaign reaching hundreds of inboxes. This lesson investigates defensively: safe email-header analysis, campaign search and purge, identifying clickers and credential submitters, and turning a report into collective protection without blaming the reporter.",
    duration: "55 دقيقة",
    source: "https://www.cisa.gov/",
    prerequisitesAr: [
      "حوادث اختراق الهوية وقتل الجلسات.",
      "أساسيات البريد ونطاقات الإرسال والمصادقة.",
      "منظور دفاعي فقط: كل الأمثلة بسجلات اصطناعية أو مختبر معزول تملكه؛ لا فحص أو استهداف لأنظمة لا تملك إذنًا صريحًا بها.",
    ],
    prerequisitesEn: [
      "Identity compromise incidents and session killing.",
      "Mail basics, sending domains, and authentication.",
      "Defensive only: all examples use synthetic logs or your own isolated lab; never scan or target systems without explicit permission.",
    ],
    objectivesAr: [
      "قراءة ترويسات بريد: مرسل فعلي ومسار ومصادقة SPF وDKIM وDMARC.",
      "بحث حملة تصيد عبر كل الصناديق بمؤشرات آمنة وتطهيرها.",
      "التمييز بين مستلم وناقر ومدخل بيانات اعتماد ومشغّل مرفق.",
      "احتواء كل فئة بإجراء متناسب دون إفراط أو تفريط.",
      "بناء ثقافة إبلاغ سريع بلا لوم وتغذية راجعة للمبلغ.",
    ],
    objectivesEn: [
      "Read email headers: true sender, path, and SPF/DKIM/DMARC authentication.",
      "Search a phishing campaign across all mailboxes by safe indicators and purge it.",
      "Distinguish recipient, clicker, credential submitter, and attachment opener.",
      "Contain each category with proportionate action.",
      "Build fast no-blame reporting culture with reporter feedback.",
    ],
    explanationAr: [
      "التصيد (Phishing) رسالة تنتحل جهة موثوقة لدفع مستقبلها لنقر رابط أو فتح مرفق أو إدخال بيانات اعتماد. دفاعيًا لا نفتح روابط ولا مرفقات مشبوهة على أجهزة العمل؛ نحلل الترويسات (Headers) والنص والمؤشرات في بيئة آمنة، ونستخدم بوابة البريد وسجلاتها لبحث الحملة كلها. فضول المحلل على جهاز إنتاجي قد يحول بلاغًا إلى حادثة.",
      "ترويسات البريد تحكي قصة الرسالة الحقيقية: من أرسل فعلًا، عبر أي خوادم مرت، وهل نجحت مصادقات SPF وDKIM وDMARC التي تتحقق أن المرسل مخول للنطاق. اسم عرض جميل «قسم تقنية المعلومات» قد يخفي عنوانًا غريبًا تمامًا؛ الحكم للعنوان والترويسة لا لاسم العرض.",
      "الاستجابة تتدرج بفعل المستقبل: مستلم لم ينقر يحتاج تطهيرًا وطمأنة، ناقر رابط يحتاج فحص جهاز وجلسات، مدخل بيانات اعتماد يحتاج احتواء هوية كاملًا فورًا، مشغّل مرفق يحتاج استجابة برمجية خبيثة كاملة. معاملة الكل كاختراق مؤكد إفراط مرهق، ومعاملة الكل كلا شيء تفريط خطير؛ التصنيف الدقيق هو المهارة.",
    ],
    explanationEn: [
      "Phishing impersonates a trusted party to push recipients to click, open an attachment, or enter credentials. Defensively we never open suspicious links or attachments on work machines; we analyze headers, text, and indicators in a safe environment and use the mail gateway and its logs to search the whole campaign. Analyst curiosity on a production machine can turn a report into an incident.",
      "Email headers tell the message's true story: who actually sent it, through which servers it passed, and whether SPF, DKIM, and DMARC authentication—verifying the sender is authorized for the domain—passed. A pretty display name 'IT Department' may hide a wholly strange address; judgment follows address and headers, not display name.",
      "Response graduates by recipient action: a non-clicking recipient needs purge and reassurance, a link clicker needs machine and session checks, a credential submitter needs immediate full identity containment, an attachment opener needs full malware response. Treating all as confirmed compromise is exhausting excess; treating all as nothing is dangerous neglect; precise classification is the skill.",
    ],
    sections: [
      {
        title: {
          ar: "تحليل الترويسات بأمان",
          en: "Safe header analysis",
        },
        paragraphs: {
          ar: [
            "اقرأ من الترويسات: عنوان المرسل الفعلي لا اسم العرض، مسار Received من الأسفل للأعلى، نتائج SPF وDKIM وDMARC، وعنوان الرد Reply-To المختلف عن المرسل علامة كلاسيكية. قارن نطاق الرابط الظاهر في النص بوجهته الفعلية دون نقر؛ اختلافهما انتحال معلن.",
            "احفظ الرسالة الأصلية بترويساتها الكاملة دليلًا قبل التطهير؛ حذف بلا حفظ يمحو مؤشرات بحث الحملة والتحقيق اللاحق.",
          ],
          en: [
            "Read from headers: true sender address not display name, Received path bottom to top, SPF/DKIM/DMARC results, and a Reply-To differing from sender—a classic sign. Compare the link's displayed domain with its actual destination without clicking; mismatch is declared impersonation.",
            "Preserve the original message with full headers as evidence before purging; deleting without preserving erases campaign-search indicators and later investigation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# حلّل إشارات ترويسة مفتاحية من رسالة اصطناعية\nheaders = {"From": "IT Support <help@it-secure-login.example>",\n           "Reply-To": "support@other-domain.example",\n           "SPF": "fail", "DKIM": "none", "DMARC": "fail"}\nflags = [k for k in ("SPF", "DKIM", "DMARC") if headers[k] != "pass"]\nprint("auth failures:", flags)\nprint("reply-to differs:", "other-domain" in headers["Reply-To"])',
          explanation: {
            ar: "فشل مصادقة البريد واختلاف عنوان الرد إشارتا انتحال قويتان.",
            en: "Mail authentication failures and differing reply-to are strong impersonation signals.",
          },
          expectedOutput: "auth failures: ['SPF', 'DKIM', 'DMARC']\nreply-to differs: True",
        },
        table: {
          title: {
            ar: "قرار: فعل المستقبل وإجراء الاحتواء",
            en: "Decision: recipient action and containment",
          },
          headers: {
            ar: ["فعل المستقبل", "الخطر", "الإجراء"],
            en: ["Recipient action", "Risk", "Action"],
          },
          rows: [
            {
              cellsAr: [
                "استلم ولم ينقر",
                "حملة في الصناديق",
                "تطهير شامل وشكر المبلغ",
              ],
              cellsEn: [
                "Received, did not click",
                "Campaign in mailboxes",
                "Full purge, thank reporter",
              ],
            },
            {
              cellsAr: [
                "نقر الرابط ولم يدخل بيانات",
                "جلسة أو تنزيل محتمل",
                "فحص جهاز وجلسات ومراقبة",
              ],
              cellsEn: [
                "Clicked link, entered nothing",
                "Possible session/download",
                "Machine and session check, monitoring",
              ],
            },
            {
              cellsAr: [
                "أدخل بيانات اعتماد",
                "حساب مخترق غالبًا",
                "احتواء هوية كامل فوري",
              ],
              cellsEn: [
                "Entered credentials",
                "Account likely compromised",
                "Immediate full identity containment",
              ],
            },
            {
              cellsAr: [
                "فتح وشغّل مرفقًا",
                "برمجية خبيثة محتملة",
                "استجابة جهاز كاملة وعزل",
              ],
              cellsEn: [
                "Opened and ran attachment",
                "Possible malware",
                "Full endpoint response and isolation",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تنقر رابطًا مشبوهًا «للتحقق» على جهاز عمل",
            en: "Warning: never click a suspicious link 'to check' on a work machine",
          },
          body: {
            ar: "التحقق بالترويسات والسجلات وبيئة آمنة مخصصة فقط.",
            en: "Verify via headers, logs, and a dedicated safe environment only.",
          },
        },
      },
      {
        title: {
          ar: "بحث الحملة وتطهيرها",
          en: "Campaign search and purge",
        },
        paragraphs: {
          ar: [
            "من رسالة واحدة استخرج مؤشرات بحث آمنة: نطاق مرسل، عنوان موضوع، بصمة مرفق، نطاق رابط. ابحث بوابة البريد وكل الصناديق عن نسخ الحملة، طهّرها (Purge) دفعة واحدة، واحظر المؤشرات بزمن انتهاء. تطهير صندوق المبلغ وحده يترك الحملة تعمل في بقية المنظمة.",
            "ابحث سجلات البروكسي وDNS عن من نقر فعلًا؛ إبلاغ ذاتي ناقص دائمًا، والسجلات تحسم قائمة الناقرين دون اتهام أحد بالكذب.",
          ],
          en: [
            "From one message extract safe search indicators: sender domain, subject, attachment hash, link domain. Search the mail gateway and all mailboxes for campaign copies, purge them at once, and block indicators with expiry. Purging only the reporter's mailbox leaves the campaign working across the organization.",
            "Search proxy and DNS logs for who actually clicked; self-reporting is always incomplete, and logs settle the clicker list without accusing anyone of lying.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# نطاق حملة من بحث بوابة (اصطناعي)\ncampaign = {"delivered": 214, "purged": 198, "clicked": 9,\n            "submitted_credentials": 2, "opened_attachment": 1}\nfor stage, count in campaign.items():\n    print(f"{stage:24s} {count}")',
          explanation: {
            ar: "أرقام الحملة من التسليم إلى إدخال البيانات ترسم خطة الاحتواء.",
            en: "Campaign numbers from delivery to credential submission draw the containment plan.",
          },
          expectedOutput: "delivered                214\npurged                   198\nclicked                  9\nsubmitted_credentials    2\nopened_attachment        1",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: احفظ عينة أصلية قبل التطهير الشامل",
            en: "Note: preserve an original sample before mass purge",
          },
          body: {
            ar: "دليل محفوظ ومؤشرات موثقة ثم تطهير؛ الترتيب يحمي التحقيق.",
            en: "Preserved evidence and documented indicators, then purge; order protects investigation.",
          },
        },
      },
      {
        title: {
          ar: "ثقافة الإبلاغ: المبلغ حليف لا متهم",
          en: "Reporting culture: reporter as ally, not accused",
        },
        paragraphs: {
          ar: [
            "موظف أبلغ بسرعة أنقذ المنظمة من حملة كاملة؛ اشكره وغذِّ راجعًا بما وجدت وفعّلت. موظف أدخل بياناته وأبلغ فورًا أثمن من صامت خائف؛ احتواء سريع بلا لوم يشجع الإبلاغ التالي. عقاب المبلغين يشتري صمتًا حتى الكارثة المؤكدة.",
            "زر إبلاغ تصيد (Report Phish Button) في عميل البريد يختصر الطريق من الاشتباه إلى الفريق بضغطة، ويرسل الرسالة بترويساتها كاملة تلقائيًا. سهولة الإبلاغ مقياس أمني بحد ذاته.",
          ],
          en: [
            "An employee reporting fast saved the organization from a full campaign; thank them and feed back what you found and did. An employee who entered credentials and reported immediately is worth more than a frightened silent one; fast no-blame containment encourages the next report. Punishing reporters buys silence until confirmed disaster.",
            "A Report Phish button in the mail client shortens suspicion-to-team to one click, sending the message with full headers automatically. Reporting ease is itself a security metric.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > reporter-feedback.txt <<'EOF'\nThank you for reporting quickly.\nWe found the same campaign in 214 mailboxes and purged it.\nTwo colleagues entered credentials; both accounts are secured.\nYour report protected the whole organization.\nEOF\ncat reporter-feedback.txt",
          explanation: {
            ar: "تغذية راجعة للمبلغ تبني ثقافة إبلاغ سريع مستقبلية.",
            en: "Reporter feedback builds future fast-reporting culture.",
          },
          expectedOutput: "Thank you for reporting quickly.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: قس زمن البلاغ إلى التطهير كـSLA",
            en: "Tip: measure report-to-purge time as an SLA",
          },
          body: {
            ar: "حملة تُطهّر في ساعة تختلف جذريًا عن حملة تُطهّر غدًا.",
            en: "A campaign purged in an hour differs radically from one purged tomorrow.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تطهير صندوق المبلغ وحده",
          en: "Mistake: purging only the reporter's mailbox",
        },
        body: {
          ar: "الحملة تعمل في بقية الصناديق بينما تحتفل بإغلاق البلاغ.",
          en: "The campaign works in other mailboxes while you celebrate closing the report.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: لوم من أدخل بياناته وأبلغ",
          en: "Mistake: blaming who entered credentials and reported",
        },
        body: {
          ar: "لوم اليوم صمت الغد حتى اختراق مؤكد واسع.",
          en: "Today's blame is tomorrow's silence until wide confirmed compromise.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: نقر الرابط المشبوه للتحقق على جهاز عمل",
          en: "Mistake: clicking the suspicious link to verify on a work machine",
        },
        body: {
          ar: "فضول المحلل قد يحول بلاغًا آمنًا إلى حادثة جهاز.",
          en: "Analyst curiosity can turn a safe report into an endpoint incident.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة استجابة حملة تصيد",
          en: "Exercise: phishing campaign response plan",
        },
        prompt: {
          ar: "بلاغ: رسالة «تحديث كلمة مرور» وصلت 214 صندوقًا، نقر 9، أدخل 2 بياناتهما، فتح 1 مرفقًا. اكتب خطة بمراحل: حفظ دليل، بحث وتطهير، احتواء كل فئة، حظر مؤشرات، تواصل، مع زمن ومالك.",
          en: "Report: 'password update' mail reached 214 mailboxes, 9 clicked, 2 entered credentials, 1 opened attachment. Write a phased plan: evidence preservation, search and purge, per-category containment, indicator blocking, communication, with time and owner.",
        },
        requirements: {
          ar: [
            "إجراء متمايز لكل فئة فعل من الأربع.",
            "حفظ عينة أصلية قبل التطهير.",
          ],
          en: [
            "Distinct action per each of four action categories.",
            "Original sample preserved before purge.",
          ],
        },
        hint: {
          ar: "مدخلا البيانات احتواء هوية فوري، ومشغّل المرفق استجابة جهاز.",
          en: "Credential submitters get instant identity containment; attachment opener gets endpoint response.",
        },
        solution: {
          language: "bash",
          code: "cat > campaign-plan.txt <<'EOF'\nT+0 preserve original + headers (analyst)\nT+15 gateway search + purge 214, block indicators 30d\nT+20 identity containment x2 submitters (kill sessions)\nT+30 endpoint isolation + investigation x1 attachment\nT+45 clicker checks x9 via proxy/DNS + session review\nT+60 all-staff note + reporter thanks, no blame\nEOF\ncat campaign-plan.txt",
          explanation: {
            ar: "خطة حملة بفئات متمايزة وأزمنة وملاك.",
            en: "Campaign plan with distinct categories, times, and owners.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قراءة ترويسة مشبوهة",
          en: "Exercise: read a suspicious header",
        },
        prompt: {
          ar: "ترويسة: From يعرض «البنك» بعنوان غريب، Reply-To مختلف، SPF وDMARC فاشلان، رابط نصه نطاق البنك ووجهته نطاق آخر. عدّد أربع إشارات انتحال واشرح كلًا بجملة لغير تقني.",
          en: "Header: From displays 'The Bank' with a strange address, differing Reply-To, SPF and DMARC failing, link text showing bank domain but destination another. List four impersonation signals, explaining each in one non-technical sentence.",
        },
        requirements: {
          ar: [
            "أربع إشارات متمايزة لا مكررة.",
            "شرح مبسط يفهمه موظف غير تقني.",
          ],
          en: [
            "Four distinct, non-repeated signals.",
            "Simple explanation a non-technical employee understands.",
          ],
        },
        hint: {
          ar: "اسم العرض قناع؛ العنوان والمصادقة والوجهة حقائق.",
          en: "Display name is a mask; address, authentication, destination are facts.",
        },
        solution: {
          language: "bash",
          code: "cat > signals.txt <<'EOF'\n1 Display name says bank, address is a stranger\n2 Replies would go to a different stranger\n3 Sender authentication failed: not authorized for the domain\n4 Link text lies: destination is another domain entirely\nEOF\ncat signals.txt",
          explanation: {
            ar: "إشارات انتحال بلغة يفهمها كل موظف.",
            en: "Impersonation signals in language every employee understands.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بلاغ واحد قد يكون طرف حملة كاملة؛ ابحث وطهّر الكل.",
      "الترويسات والمصادقة حقائق، واسم العرض قناع.",
      "الاستجابة تتدرج بفعل المستقبل من نقر إلى إدخال بيانات.",
      "احفظ عينة أصلية قبل التطهير الشامل.",
      "المبلغ حليف يشكر، وسرعة الإبلاغ مقياس أمني.",
    ],
    takeawaysEn: [
      "One report may tip a full campaign; search and purge all.",
      "Headers and authentication are facts; display name is a mask.",
      "Response graduates by recipient action, click to credential entry.",
      "Preserve an original sample before mass purge.",
      "The reporter is a thanked ally; reporting speed is a security metric.",
    ],
    glossary: [
      {
        term: "التصيد (Phishing)",
        definition: {
          ar: "انتحال جهة موثوقة لدفع مستقبل لنقر أو إدخال بيانات.",
          en: "Impersonating a trusted party to push clicks or credential entry.",
        },
      },
      {
        term: "ترويسات البريد (Email headers)",
        definition: {
          ar: "بيانات مسار الرسالة ومرسلها الفعلي ومصادقتها.",
          en: "Message path, true sender, and authentication data.",
        },
      },
      {
        term: "مصادقة البريد (SPF/DKIM/DMARC)",
        definition: {
          ar: "تحقق أن مرسل الرسالة مخول لنطاقه.",
          en: "Verifying a sender is authorized for its domain.",
        },
      },
      {
        term: "التطهير (Purge)",
        definition: {
          ar: "حذف كل نسخ حملة من كل الصناديق دفعة واحدة.",
          en: "Deleting all campaign copies from all mailboxes at once.",
        },
      },
      {
        term: "زر إبلاغ التصيد (Report phish button)",
        definition: {
          ar: "إبلاغ بضغطة يرسل الرسالة بترويساتها للفريق.",
          en: "One-click reporting sending the message with headers to the team.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# قمع: مسلّم -> منقور -> مقدم (حملة اصطناعية)\ndelivered, clicked, submitted = 214, 9, 2\nprint(f"click rate={clicked/delivered:.1%} submit rate={submitted/delivered:.1%}")',
    quiz: [
      {
        questionAr: "أبلغ موظف عن تصيد ولم ينقر. أول بحث واجب؟",
        questionEn:
          "An employee reported phishing without clicking. First required search?",
        optionsAr: [
          "إغلاق البلاغ لعدم النقر",
          "معاقبة المرسل الخارجي",
          "حذف بريد المبلغ كله",
          "بحث الحملة في كل الصناديق وتطهيرها",
        ],
        optionsEn: [
          "Close the report for no click",
          "Punish the external sender",
          "Delete the reporter's whole mail",
          "Search the campaign in all mailboxes and purge it",
        ],
        answer: 3,
        explanationAr: "بلاغ واحد طرف حملة غالبًا؛ الكل يُبحث ويُطهّر.",
        explanationEn:
          "One report usually tips a campaign; all is searched and purged.",
      },
      {
        questionAr:
          "اسم عرض «قسم تقنية المعلومات» وعنوان مرسل غريب ومصادقة فاشلة. الحكم؟",
        questionEn:
          "Display name 'IT Department', strange sender address, failed authentication. Verdict?",
        optionsAr: [
          "انتحال مرجح؛ الحكم للعنوان والمصادقة لا اسم العرض",
          "شرعي لأن الاسم مألوف",
          "شرعي إن كان التصميم جميلًا",
          "لا يمكن الحكم أبدًا",
        ],
        optionsEn: [
          "Likely impersonation; address and authentication rule, not display name",
          "Legitimate because the name is familiar",
          "Legitimate if design is pretty",
          "Never judgeable",
        ],
        answer: 0,
        explanationAr: "اسم العرض قناع، والترويسة حقيقة.",
        explanationEn: "Display name is a mask; headers are fact.",
      },
      {
        questionAr:
          "موظف أدخل بيانات اعتماده في صفحة تصيد وأبلغ فورًا. الإجراء؟",
        questionEn:
          "An employee entered credentials on a phishing page and reported immediately. Action?",
        optionsAr: [
          "لوم علني ليكون عبرة",
          "احتواء هوية كامل فوري وشكر بلا لوم",
          "انتظار دليل اختراق مؤكد أيامًا",
          "تغيير كلمة مرور فقط وترك الجلسات",
        ],
        optionsEn: [
          "Public blame as a lesson",
          "Immediate full identity containment and no-blame thanks",
          "Wait days for confirmed compromise proof",
          "Password change only, leave sessions",
        ],
        answer: 1,
        explanationAr: "إدخال بيانات يعني حسابًا مخترقًا غالبًا؛ سرعة وبلا لوم.",
        explanationEn:
          "Credential entry likely means compromised account; speed, no blame.",
      },
      {
        questionAr: "لماذا تحفظ عينة أصلية قبل تطهير الحملة؟",
        questionEn: "Why preserve an original sample before campaign purge?",
        optionsAr: [
          "لإعادة إرسالها للموظفين",
          "لتوفير مساحة البريد",
          "مؤشرات بحث وتحقيق لاحق تسكن الترويسات الكاملة",
          "لا سبب، الحذف الفوري أفضل دائمًا",
        ],
        optionsEn: [
          "To resend it to employees",
          "To save mail space",
          "Search indicators and later investigation live in full headers",
          "No reason; instant deletion always better",
        ],
        answer: 2,
        explanationAr: "حذف بلا حفظ يمحو دليل الحملة.",
        explanationEn: "Deleting without preserving erases campaign evidence.",
      },
    ],
  },
  {
    slug: "network-incidents-c2-exfiltration",
    titleAr:
      "حوادث الشبكة: قيادة وتحكم وتسريب بيانات (Network Incidents: C2 & Exfiltration)",
    titleEn: "Network incidents: command-and-control and data exfiltration",
    summaryAr:
      "بعض الحوادث تتكلم عبر الشبكة: اتصالات دورية منتظمة لوجهة غريبة قد تكون قيادة وتحكم (Command and Control - C2)، ورفع ضخم مفاجئ قد يكون تسريب بيانات (Exfiltration). هذا الدرس يقرأ إشارات DNS وبروكسي وحجم الحركة دفاعيًا، ويحتوي بتجزئة وحظر مدروس دون قطع شرايين العمل.",
    summaryEn:
      "Some incidents speak through the network: regular periodic connections to a strange destination may be command and control (C2); a sudden huge upload may be data exfiltration. This lesson reads DNS, proxy, and traffic-volume signals defensively, containing with segmentation and considered blocking without cutting work's arteries.",
    duration: "60 دقيقة",
    source: "https://attack.mitre.org/",
    prerequisitesAr: [
      "مصادر سجلات الشبكة: DNS وبروكسي وجدار ناري.",
      "تحقيق ونطاق ومحاور بحث عبر العناوين.",
      "منظور دفاعي فقط: كل الأمثلة بسجلات اصطناعية أو مختبر معزول تملكه؛ لا فحص أو استهداف لأنظمة لا تملك إذنًا صريحًا بها.",
    ],
    prerequisitesEn: [
      "Network log sources: DNS, proxy, firewall.",
      "Investigation, scope, and pivots across addresses.",
      "Defensive only: all examples use synthetic logs or your own isolated lab; never scan or target systems without explicit permission.",
    ],
    objectivesAr: [
      "تمييز إشارة C2: دورية وانتظام ووجهة نادرة وحجم ثابت.",
      "تمييز تسريب بيانات: حجم رفع شاذ ووجهة جديدة وتوقيت غريب.",
      "استخدام DNS وبروكسي لبناء قصة اتصال دون محتوى مشفر.",
      "احتواء شبكي متدرج: حظر وجهة وتجزئة وعزل دون شلل عمل.",
      "بحث كل من كلم وجهة مشبوهة عبر المنظمة رجعيًا.",
    ],
    objectivesEn: [
      "Recognize C2 signals: periodicity, regularity, rare destination, fixed size.",
      "Recognize exfiltration: anomalous upload volume, new destination, odd timing.",
      "Use DNS and proxy to build a connection story without encrypted content.",
      "Graduated network containment: destination block, segmentation, isolation without work paralysis.",
      "Retro-search everyone who talked to a suspicious destination organization-wide.",
    ],
    explanationAr: [
      "القيادة والتحكم (C2) قناة يتلقى عبرها جهاز مخترق تعليمات ويرسل نتائج. إشارتها السلوكية الأشهر الإيقاع (Beaconing): اتصالات صغيرة منتظمة كل دقائق لوجهة نادرة، بحجم شبه ثابت، في أوقات لا يعمل فيها المستخدم. خدمات شرعية كثيرة تتصل دوريًا أيضًا؛ السياق يفرق: وجهة جديدة غير مصنفة، جهاز بلا سبب عمل، ونشاط مصاحب مشبوه على الجهاز نفسه.",
      "تسريب البيانات (Exfiltration) خروج بيانات لجهة غير مخولة: رفع ضخم لوجهة تخزين جديدة، طلبات DNS طويلة غريبة الشكل قد تحمل بيانات مشفرة في أسماء النطاقات، أو حركة ليلية من خادم لا يرفع عادة. خط الأساس (Baseline) هو الحكم: حجم ووجهة وتوقيت مقارنة بسلوك الأصل المعتاد، لا أرقام مطلقة تصلح لكل منظمة.",
      "حتى مع تشفير المحتوى، البيانات الوصفية (Metadata) تحكي: من كلم من، متى، كم مرة، وبأي حجم واتجاه. DNS يسمي الوجهات، والبروكسي يرى طلبات الويب وحجومها، والجدار الناري يرى التدفقات. قصة اتصال متماسكة من بيانات وصفية تكفي لقرار احتواء وبحث نطاق دون قراءة محتوى خاص.",
    ],
    explanationEn: [
      "Command and control (C2) is the channel through which a compromised machine receives instructions and sends results. Its best-known behavioral signal is beaconing: small regular connections every few minutes to a rare destination, near-fixed size, at times the user is not working. Many legitimate services also connect periodically; context distinguishes: new uncategorized destination, machine with no business reason, and suspicious accompanying activity on the same machine.",
      "Data exfiltration is data leaving to an unauthorized party: huge upload to a new storage destination, long strange-shaped DNS queries possibly carrying encoded data in domain names, or night traffic from a server that never uploads. The baseline is the judge: volume, destination, and timing versus the asset's usual behavior, not absolute numbers fitting every organization.",
      "Even with encrypted content, metadata tells: who talked to whom, when, how often, what volume and direction. DNS names destinations, proxy sees web requests and sizes, firewall sees flows. A coherent connection story from metadata suffices for containment decisions and scope search without reading private content.",
    ],
    sections: [
      {
        title: {
          ar: "إيقاع C2 وقراءته بلا هلع",
          en: "C2 beaconing read without panic",
        },
        paragraphs: {
          ar: [
            "حلل الانتظام: فواصل زمنية شبه ثابتة، حجم طلبات متشابه، استمرار ليلًا وعطلات، ووجهة لا يعرفها تصنيف البروكسي ولا عمل الجهاز. قارن بخدمات تحديث شرعية معروفة الوجهة والمصنع. إيقاع + وجهة نادرة + جهاز بلا سبب = تحقيق فوري وعزل مرجح.",
            "ابحث الوجهة عبر كل الأجهزة رجعيًا؛ جهازان يكلمان الوجهة النادرة نفسها بالإيقاع نفسه قصة حملة لا مصادفة، ونطاق يبدأ من الشبكة هذه المرة.",
          ],
          en: [
            "Analyze regularity: near-fixed intervals, similar request sizes, persistence through nights and weekends, and a destination unknown to proxy categorization and machine's work. Compare with legitimate update services of known destination and vendor. Beaconing + rare destination + no business reason = immediate investigation and likely isolation.",
            "Retro-search the destination across all machines; two machines talking to the same rare destination with the same rhythm is a campaign story, not coincidence, and scope starts from the network this time.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# فحص انتظام إشارة (فواصل اتصال اصطناعية، ثوانٍ)\nintervals = [301, 298, 302, 300, 299, 301, 300]\navg = sum(intervals) / len(intervals)\nspread = max(intervals) - min(intervals)\nprint(f"avg interval={avg:.0f}s spread={spread}s",\n      "-> beacon-like" if spread < 10 else "-> human-like")',
          explanation: {
            ar: "انتظام فواصل الاتصال بصمة إيقاع آلي تستحق التحقيق.",
            en: "Regular connection intervals are a machine-rhythm fingerprint worth investigating.",
          },
          expectedOutput: "avg interval=300s spread=4s -> beacon-like",
        },
        table: {
          title: {
            ar: "قرار: إشارة شبكة وتفسير وإجراء",
            en: "Decision: network signal, meaning, action",
          },
          headers: {
            ar: ["الإشارة", "التفسير المرجح", "الإجراء الأول"],
            en: ["Signal", "Likely meaning", "First action"],
          },
          rows: [
            {
              cellsAr: [
                "اتصالات منتظمة كل 5 دقائق لوجهة نادرة",
                "قيادة وتحكم (C2) محتملة",
                "عزل جهاز وبحث وجهة شامل",
              ],
              cellsEn: [
                "Regular 5-minute connections to rare destination",
                "Possible C2",
                "Isolate machine, fleet destination search",
              ],
            },
            {
              cellsAr: [
                "رفع 40GB ليلًا من خادم ملفات لوجهة جديدة",
                "تسريب بيانات محتمل",
                "احتواء فوري وبحث بيانات ونطاق",
              ],
              cellsEn: [
                "40GB night upload from file server to new destination",
                "Possible exfiltration",
                "Immediate containment, data and scope hunt",
              ],
            },
            {
              cellsAr: [
                "طلبات DNS طويلة عشوائية الشكل كثيرة",
                "نفق DNS محتمل",
                "تحقيق جهاز وحظر نطاق مؤقت",
              ],
              cellsEn: [
                "Many long random-shaped DNS queries",
                "Possible DNS tunneling",
                "Machine investigation, temporary domain block",
              ],
            },
            {
              cellsAr: [
                "اتصالات دورية لخدمة تحديث مصنع معروف",
                "نشاط شرعي غالبًا",
                "توثيق خط أساس ومراقبة تغير",
              ],
              cellsEn: [
                "Periodic connections to known vendor update service",
                "Usually legitimate",
                "Document baseline, watch for change",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الانتظام وحده لا يدين، والسياق يحسم",
            en: "Note: regularity alone does not convict; context decides",
          },
          body: {
            ar: "وجهة وسبب عمل ونشاط مصاحب مع الإيقاع تصنع الحكم.",
            en: "Destination, business reason, and accompanying activity with rhythm make the verdict.",
          },
        },
      },
      {
        title: {
          ar: "تسريب البيانات وخط الأساس",
          en: "Exfiltration and the baseline",
        },
        paragraphs: {
          ar: [
            "ابنِ خط أساس لكل أصل حساس: حجم رفع يومي معتاد، وجهات معروفة، ساعات نشاط. تنبيه التسريب انحراف كبير عن خط الأساس لا رقم سحري عام. خادم نسخ احتياطي يرفع تيرابايت ليلًا لوجهة معروفة طبيعي؛ محطة عمل ترفع غيغابايتات لوجهة جديدة فجرًا قصة أخرى تمامًا.",
            "عند اشتباه تسريب، الزمن بيانات تخرج: احتوِ أولًا بحظر وجهة أو عزل أصل بصلاحية معلنة، ثم حقق في ما خرج فعلًا. تحقيق مثالي أثناء خروج البيانات هزيمة موثقة بعناية.",
          ],
          en: [
            "Build a baseline per sensitive asset: usual daily upload volume, known destinations, activity hours. An exfiltration alert is large deviation from baseline, not a universal magic number. A backup server uploading terabytes nightly to a known destination is normal; a workstation uploading gigabytes to a new destination at dawn is another story entirely.",
            "On suspected exfiltration, time is data leaving: contain first by blocking destination or isolating the asset under declared authority, then investigate what actually left. Perfect investigation while data exits is a carefully documented defeat.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# انحراف رفع عن أساس أصل (GB/يوم اصطناعي)\nbaseline = {"ws-accountant": 0.2, "backup-server": 800, "file-server": 5}\ntoday = {"ws-accountant": 12, "backup-server": 810, "file-server": 6}\nfor asset, base in baseline.items():\n    ratio = today[asset] / base\n    print(f"{asset:16s} {ratio:.0f}x baseline",\n          "ALERT" if ratio > 10 else "ok")',
          explanation: {
            ar: "انحراف الرفع عن خط أساس الأصل ينبه لا الرقم المطلق.",
            en: "Upload deviation from asset baseline alerts, not the absolute number.",
          },
          expectedOutput: "ws-accountant    60x baseline ALERT\nbackup-server    1x baseline ok\nfile-server      1x baseline ok",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: أثناء تسريب نشط، الاحتواء يسبق اكتمال التحقيق",
            en: "Warning: during active exfiltration, containment precedes complete investigation",
          },
          body: {
            ar: "كل دقيقة تحقيق بلا احتواء بيانات إضافية خارج الباب.",
            en: "Every investigation minute without containment is more data out the door.",
          },
        },
      },
      {
        title: {
          ar: "احتواء شبكي متدرج وتجزئة",
          en: "Graduated network containment and segmentation",
        },
        paragraphs: {
          ar: [
            "أدوات الاحتواء الشبكي متدرجة الأثر: حظر وجهة واحدة، حظر نطاق، عزل جهاز، تجزئة مقطع شبكي (Segmentation) يفصل أصولًا حساسة، وإيقاف خدمة كاملة آخر الحلول. اختر أضيق إجراء يوقف الضرر، بزمن انتهاء ومراجعة، حتى لا يتحول احتواء مؤقت إلى كسر عمل دائم منسي.",
            "التجزئة المعدة مسبقًا (Segmentation) تجعل الاحتواء جراحيًا: خوادم حساسة في مقاطع لا تصلها محطات العمل إلا بمسارات معروفة، فيُعزل مقطع دون شل المنظمة. تجزئة تُبنى وقت الحادثة تحت النار أصعب وأخطر.",
          ],
          en: [
            "Network containment tools graduate in impact: block one destination, block a domain, isolate a machine, segment a network section separating sensitive assets, stop a whole service as last resort. Choose the narrowest action stopping harm, with expiry and review, lest temporary containment become forgotten permanent work breakage.",
            "Pre-built segmentation makes containment surgical: sensitive servers in sections workstations reach only via known paths, so a section isolates without paralyzing the organization. Segmentation built during an incident under fire is harder and riskier.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > containment-ladder.txt <<'EOF'\n1 block single destination (expiry + review)\n2 block domain / category\n3 isolate endpoint via EDR\n4 segment affected network section\n5 stop service (commander + business owner only)\nEOF\ncat containment-ladder.txt",
          explanation: {
            ar: "سلم احتواء شبكي من الأضيق أثرًا إلى الأوسع.",
            en: "Network containment ladder from narrowest to widest impact.",
          },
          expectedOutput: "1 block single destination (expiry + review)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وثّق كل حظر بزمن انتهاء ومالك مراجعة",
            en: "Tip: document every block with expiry and review owner",
          },
          body: {
            ar: "حظر منسي قد يعطل خدمة شرعية بعد أشهر بلا سبب ظاهر.",
            en: "A forgotten block may break a legitimate service months later with no visible cause.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: هلع من كل اتصال دوري شرعي",
          en: "Mistake: panicking at every legitimate periodic connection",
        },
        body: {
          ar: "السياق والوجهة وسبب العمل يفرقون تحديثًا من قيادة وتحكم.",
          en: "Context, destination, and business reason separate updates from C2.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحقيق مكتمل أثناء تسريب نشط بلا احتواء",
          en: "Mistake: complete investigation during active exfiltration without containment",
        },
        body: {
          ar: "الزمن بيانات خارجة؛ احتوِ أضيق إجراء أولًا.",
          en: "Time is data leaving; contain with the narrowest action first.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: حظر واسع بلا انتهاء ومراجعة",
          en: "Mistake: broad blocking without expiry and review",
        },
        body: {
          ar: "احتواء مؤقت منسي كسر عمل دائم صامت.",
          en: "Forgotten temporary containment is silent permanent work breakage.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قراءة إشارات شبكة",
          en: "Exercise: read network signals",
        },
        prompt: {
          ar: "ثلاثة أجهزة: (أ) اتصالات كل 5 دقائق لوجهة نادرة ليلًا ونهارًا، (ب) رفع نسخ احتياطي ليلي ضخم لوجهة معروفة، (ج) طلبات DNS طويلة عشوائية آلافًا. صنّف كلًا وإجراءه الأول وبحث نطاقه.",
          en: "Three machines: (A) connections every 5 minutes to a rare destination day and night, (B) huge nightly backup upload to a known destination, (C) thousands of long random DNS queries. Classify each, first action, and scope search.",
        },
        requirements: {
          ar: [
            "تصنيف مبرر بسياق وخط أساس لكل جهاز.",
            "بحث وجهة شامل للحالات المشتبه بها.",
          ],
          en: [
            "Classification justified by context and baseline per machine.",
            "Fleet destination search for suspicious cases.",
          ],
        },
        hint: {
          ar: "الانتظام والندرة والانحراف عن الأساس مفاتيح الحكم.",
          en: "Regularity, rarity, and baseline deviation are judgment keys.",
        },
        solution: {
          language: "bash",
          code: "cat > signals.txt <<'EOF'\nA beacon-like C2 suspect: isolate, fleet search destination\nB baseline backup: document, no action, watch change\nC DNS tunnel suspect: investigate host, temp domain block,\n  hunt same pattern fleet-wide\nEOF\ncat signals.txt",
          explanation: {
            ar: "سياق وخط أساس يفرقان إشارة خطر من عمل شرعي.",
            en: "Context and baseline separate danger signals from legitimate work.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سلم احتواء تسريب نشط",
          en: "Exercise: active exfiltration containment ladder",
        },
        prompt: {
          ar: "خادم ملفات يرفع بيانات الآن لوجهة جديدة مجهولة في وقت عمل ذروة. رتب إجراءات احتواء من الأضيق للأوسع مع صلاحية كل وزمن انتهائه، ومتى تصعد درجة.",
          en: "A file server is uploading data now to a new unknown destination at peak work time. Order containment actions narrowest to widest with authority and expiry each, and when you climb a rung.",
        },
        requirements: {
          ar: ["سلم متدرج بصلاحية وانتهاء لكل درجة.", "معيار تصعيد درجة معلن."],
          en: [
            "Graduated ladder with authority and expiry per rung.",
            "Declared rung-climbing criterion.",
          ],
        },
        hint: {
          ar: "ابدأ بحظر الوجهة الواحدة قبل عزل خادم يخدم الجميع.",
          en: "Start by blocking the single destination before isolating a server serving everyone.",
        },
        solution: {
          language: "bash",
          code: "cat > ladder.txt <<'EOF'\n1 block destination (analyst, review 24h)\n2 if upload continues via new dest: isolate server (commander)\n3 if spread suspected: segment file section (commander+ops)\n4 stop service only if harm > outage (business owner)\nDocument each rung time, reason, expiry\nEOF\ncat ladder.txt",
          explanation: {
            ar: "أضيق احتواء يوقف الضرر يحفظ العمل والأدلة معًا.",
            en: "Narrowest harm-stopping containment preserves work and evidence together.",
          },
        },
      },
    ],
    takeawaysAr: [
      "إيقاع منتظم لوجهة نادرة إشارة C2 يقرؤها السياق.",
      "التسريب انحراف عن خط أساس الأصل لا رقم مطلق.",
      "بيانات وصفية تحكي قصة اتصال دون محتوى مشفر.",
      "أثناء تسريب نشط الاحتواء يسبق اكتمال التحقيق.",
      "احتواء شبكي متدرج أضيق إجراء بزمن انتهاء ومراجعة.",
    ],
    takeawaysEn: [
      "Regular rhythm to a rare destination is a C2 signal read by context.",
      "Exfiltration is deviation from asset baseline, not an absolute number.",
      "Metadata tells the connection story without encrypted content.",
      "During active exfiltration containment precedes complete investigation.",
      "Graduated network containment: narrowest action, expiry, review.",
    ],
    glossary: [
      {
        term: "القيادة والتحكم (Command and control (C2))",
        definition: {
          ar: "قناة تعليمات ونتائج بين مهاجم وجهاز مخترق.",
          en: "Instruction and results channel between attacker and compromised machine.",
        },
      },
      {
        term: "الإيقاع (Beaconing)",
        definition: {
          ar: "اتصالات آلية منتظمة الفواصل لوجهة ما.",
          en: "Regular-interval automated connections to a destination.",
        },
      },
      {
        term: "تسريب البيانات (Exfiltration)",
        definition: {
          ar: "خروج بيانات لجهة غير مخولة.",
          en: "Data leaving to an unauthorized party.",
        },
      },
      {
        term: "خط الأساس (Baseline)",
        definition: {
          ar: "سلوك الأصل المعتاد حجمًا ووجهة وتوقيتًا.",
          en: "An asset's usual behavior in volume, destination, timing.",
        },
      },
      {
        term: "التجزئة الشبكية (Segmentation)",
        definition: {
          ar: "فصل مقاطع شبكة بمسارات وصول معروفة محدودة.",
          en: "Separating network sections with limited known access paths.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# وجهة نادرة تحدثت لها مضيفات متعددة (اصطناعي)\ntalkers = {"rare-dest.example": ["ws12", "ws19"], "update.vendor.example": ["ws12", "ws19", "ws22"]}\nfor dest, hosts in talkers.items():\n    print(dest, len(hosts), "hosts")',
    quiz: [
      {
        questionAr:
          "اتصالات كل 5 دقائق بالضبط لوجهة نادرة من جهاز محاسب ليلًا ونهارًا. التفسير المرجح؟",
        questionEn:
          "Connections exactly every 5 minutes to a rare destination from an accountant machine day and night. Likely meaning?",
        optionsAr: [
          "إيقاع قيادة وتحكم محتمل يستحق عزلًا وتحقيقًا",
          "تحديث شرعي مؤكد",
          "عمل مستخدم بشري منتظم",
          "عطل ساعة الجهاز فقط",
        ],
        optionsEn: [
          "Possible C2 beaconing deserving isolation and investigation",
          "Confirmed legitimate update",
          "Regular human user work",
          "Only a machine clock fault",
        ],
        answer: 0,
        explanationAr: "انتظام وندرة وغياب سبب عمل تصنع اشتباه C2.",
        explanationEn:
          "Regularity, rarity, and no business reason make C2 suspicion.",
      },
      {
        questionAr:
          "خادم نسخ احتياطي يرفع تيرابايت ليلًا لوجهته المعروفة كالمعتاد. الحكم؟",
        questionEn:
          "A backup server uploads terabytes nightly to its known destination as usual. Verdict?",
        optionsAr: [
          "تسريب مؤكد لحجم الرفع",
          "خط أساس طبيعي يوثق ويراقب تغيره",
          "عزل فوري للخادم",
          "حظر وجهة النسخ الاحتياطي",
        ],
        optionsEn: [
          "Confirmed exfiltration by upload size",
          "Normal baseline; document and watch for change",
          "Immediate server isolation",
          "Block the backup destination",
        ],
        answer: 1,
        explanationAr: "الانحراف عن الأساس ينبه لا الحجم المطلق.",
        explanationEn: "Baseline deviation alerts, not absolute volume.",
      },
      {
        questionAr: "تسريب نشط جارٍ الآن من خادم ملفات. أولوية الإجراء؟",
        questionEn:
          "Active exfiltration ongoing now from a file server. Action priority?",
        optionsAr: [
          "تحقيق مكتمل أولًا ثم احتواء غدًا",
          "اجتماع لجنة الأسبوع المقبل",
          "أضيق احتواء يوقف الخروج ثم تحقيق كامل",
          "تجاهل حتى يتوقف وحده",
        ],
        optionsEn: [
          "Complete investigation first, containment tomorrow",
          "Committee meeting next week",
          "Narrowest containment stopping exit, then full investigation",
          "Ignore until it stops itself",
        ],
        answer: 2,
        explanationAr: "الزمن بيانات خارجة أثناء التسريب النشط.",
        explanationEn: "Time is data leaving during active exfiltration.",
      },
      {
        questionAr: "حظرت وجهة مشبوهة أثناء حادثة. ما يجب أن يرافق الحظر؟",
        questionEn:
          "You blocked a suspicious destination during an incident. What must accompany the block?",
        optionsAr: [
          "لا شيء، الحظر دائم دائمًا",
          "إخفاؤه عن الفريق",
          "مضاعفته لكل الإنترنت",
          "زمن انتهاء ومالك مراجعة وتوثيق سبب",
        ],
        optionsEn: [
          "Nothing; blocks are always permanent",
          "Hiding it from the team",
          "Extending it to the whole internet",
          "Expiry, review owner, and documented reason",
        ],
        answer: 3,
        explanationAr: "حظر منسي كسر عمل مستقبلي صامت.",
        explanationEn: "A forgotten block is silent future work breakage.",
      },
    ],
  },
  {
    slug: "cloud-saas-incidents",
    titleAr:
      "حوادث السحابة وSaaS (Cloud & SaaS Incidents): مفاتيح مسربة وصلاحيات تنفجر",
    titleEn: "Cloud and SaaS incidents: leaked keys and exploding permissions",
    summaryAr:
      "في السحابة، مفتاح وصول واحد مسرب (Access Key) قد يبني بنية كاملة أو يسرق بيانات من أي مكان في العالم عبر API. هذا الدرس يحقق دفاعيًا في حوادث سحابة وSaaS: سجلات تدقيق (Audit Logs)، إلغاء مفاتيح وجلسات، لقطات أدلة (Snapshots)، ومراجعة صلاحيات انفجرت بصمت.",
    summaryEn:
      "In the cloud, one leaked access key can build whole infrastructure or steal data from anywhere via API. This lesson investigates cloud and SaaS incidents defensively: audit logs, key and session revocation, evidence snapshots, and reviewing silently exploded permissions.",
    duration: "60 دقيقة",
    source: "https://csrc.nist.gov/",
    prerequisitesAr: [
      "حوادث هوية وقتل جلسات وبحث نطاق.",
      "فكرة عن API وصلاحيات ومفاتيح وصول.",
      "منظور دفاعي فقط: كل الأمثلة بسجلات اصطناعية أو مختبر معزول تملكه؛ لا فحص أو استهداف لأنظمة لا تملك إذنًا صريحًا بها.",
    ],
    prerequisitesEn: [
      "Identity incidents, session killing, and scope search.",
      "An idea of APIs, permissions, and access keys.",
      "Defensive only: all examples use synthetic logs or your own isolated lab; never scan or target systems without explicit permission.",
    ],
    objectivesAr: [
      "قراءة سجل تدقيق سحابة: فاعل وإجراء ومورد ونتيجة ومصدر.",
      "احتواء مفتاح مسرب: تعطيل وإلغاء وبحث استخدام رجعي.",
      "حفظ أدلة سحابية بلقطات (Snapshots) قبل أي حذف أو تعديل.",
      "مراجعة انفجار صلاحيات: أدوار واسعة وحسابات وخدمات جديدة.",
      "تحديد نطاق حادثة SaaS عبر تطبيقات مرتبطة وتفويضات.",
    ],
    objectivesEn: [
      "Read a cloud audit log: actor, action, resource, outcome, source.",
      "Contain a leaked key: disable, revoke, and retro-search its use.",
      "Preserve cloud evidence with snapshots before deletion or change.",
      "Review permission explosion: wide roles, new accounts and services.",
      "Scope a SaaS incident across linked apps and delegations.",
    ],
    explanationAr: [
      "السحابة تغير قواعد الحادثة: لا جهاز تمسكه بيدك، بل هويات ومفاتيح وAPI من أي مكان. مفتاح وصول (Access Key) مسرب في مستودع شيفرة أو رسالة قد يُستخدم خلال دقائق لبناء خوادم تعدين أو نسخ قواعد بيانات أو إنشاء حسابات ثبات. سجل التدقيق (Audit Log) هو ذاكرة كل إجراء إداري: من فعل ماذا بأي مورد ومتى ومن أي عنوان، وهو نقطة بداية كل تحقيق سحابي.",
      "احتواء مفتاح مسرب سباق زمن: عطّل المفتاح فورًا، ابحث كل استخدامه منذ إنشائه لا منذ اكتشافه، ألغِ الجلسات المرتبطة، وافحص ما بناه أو غيّره: حسابات جديدة، صلاحيات موسعة، موارد مجهولة، قواعد شبكة مفتوحة. تعطيل المفتاح دون بحث استخدامه يغلق الباب ويترك من دخل داخل البيت.",
      "أدلة السحابة تحفظ بلقطات (Snapshots) لأقراص وموارد مشبوهة قبل حذفها أو تعديلها، وبتصدير سجلات تدقيق لفترة الحادثة قبل انتهاء احتفاظها. حذف مورد مجهول متسرع قد يمحو دليلًا وينهي خدمة شرعية نسيها أحد؛ لقطة ووسم وتوثيق ثم قرار.",
    ],
    explanationEn: [
      "Cloud changes incident rules: no machine to hold, but identities, keys, and APIs from anywhere. An access key leaked in a code repository or message can be used within minutes to build mining servers, copy databases, or create persistence accounts. The audit log is memory of every administrative action: who did what to which resource, when, from which address—the starting point of every cloud investigation.",
      "Containing a leaked key is a time race: disable it immediately, search all its use since creation—not since discovery—revoke linked sessions, and inspect what it built or changed: new accounts, widened permissions, unknown resources, open network rules. Disabling a key without searching its use closes the door and leaves whoever entered inside the house.",
      "Cloud evidence is preserved with snapshots of suspect disks and resources before deletion or change, and by exporting audit logs for the incident period before retention expires. Hastily deleting an unknown resource may erase evidence and kill a legitimate forgotten service; snapshot, tag, document, then decide.",
    ],
    sections: [
      {
        title: {
          ar: "سجل التدقيق: ذاكرة السحابة الكاملة",
          en: "Audit log: the cloud's complete memory",
        },
        paragraphs: {
          ar: [
            "ابحث سجل التدقيق بمحاور: هوية مشبوهة عبر كل إجراءاتها، إجراء حساس عبر كل فاعليه (إنشاء حساب، توسيع صلاحية، فتح شبكة)، ومورد حساس عبر كل من لمسه. فشل إجراءات متكرر قد يكون استطلاع صلاحيات قبل نجاح خطير.",
            "فعّل سجلات تدقيق كل حسابات السحابة وSaaS واحتفظ بها خارج الحساب نفسه؛ مهاجم بصلاحية واسعة قد يحاول إطفاء سجلات بيته إن كانت في متناوله.",
          ],
          en: [
            "Search the audit log by pivots: suspect identity across all its actions, sensitive action across all actors (account creation, permission widening, network opening), sensitive resource across all who touched it. Repeated failed actions may be permission reconnaissance before a dangerous success.",
            "Enable audit logs for all cloud and SaaS accounts and retain them outside the account itself; a wide-privilege attacker may try to switch off logs within reach.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# محور سجل تدقيق: إجراءات حساسة بفاعل (اصطناعي)\nevents = [("key-7", "CreateUser"), ("key-7", "AttachAdminPolicy"),\n          ("sara", "ListBuckets"), ("key-7", "OpenSecurityGroup")]\nsensitive = {"CreateUser", "AttachAdminPolicy", "OpenSecurityGroup"}\nfor actor, action in events:\n    if action in sensitive:\n        print(actor, "SENSITIVE", action)',
          explanation: {
            ar: "محور إجراءات حساسة في سجل التدقيق يكشف انفجار الصلاحيات.",
            en: "Sensitive-action pivot in the audit log reveals permission explosion.",
          },
          expectedOutput: "key-7 SENSITIVE CreateUser\nkey-7 SENSITIVE AttachAdminPolicy\nkey-7 SENSITIVE OpenSecurityGroup",
        },
        table: {
          title: {
            ar: "قرار: أثر مفتاح مسرب وإجراء",
            en: "Decision: leaked-key trace and action",
          },
          headers: {
            ar: ["الأثر في سجل التدقيق", "المعنى", "الإجراء"],
            en: ["Audit trace", "Meaning", "Action"],
          },
          rows: [
            {
              cellsAr: [
                "استخدام من عنوان غريب بعد تسريب",
                "مفتاح بيد غريبة غالبًا",
                "تعطيل فوري وبحث استخدام كامل",
              ],
              cellsEn: [
                "Use from strange address after leak",
                "Key likely in foreign hands",
                "Immediate disable, full use search",
              ],
            },
            {
              cellsAr: [
                "إنشاء حساب وصلاحية مدير",
                "ثبات وانفجار صلاحيات",
                "تعطيل حساب ومراجعة كل منحه",
              ],
              cellsEn: [
                "Account and admin policy created",
                "Persistence and permission explosion",
                "Disable account, review all its grants",
              ],
            },
            {
              cellsAr: [
                "موارد مجهولة تعمل وتكلف",
                "بنية مهاجم أو خدمة منسية",
                "لقطة ووسم وتوثيق قبل حذف",
              ],
              cellsEn: [
                "Unknown resources running and costing",
                "Attacker infrastructure or forgotten service",
                "Snapshot, tag, document before deletion",
              ],
            },
            {
              cellsAr: [
                "لا استخدام للمفتاح منذ إنشائه",
                "تسريب بلا استغلال معروف",
                "تعطيل وتدوير ومراقبة، توثيق حظ",
              ],
              cellsEn: [
                "No key use since creation",
                "Leak without known exploitation",
                "Disable, rotate, monitor, document luck",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ابحث استخدام المفتاح منذ إنشائه لا اكتشافه",
            en: "Note: search key use since creation, not discovery",
          },
          body: {
            ar: "نافذة الخطر تبدأ عند التسريب المجهول لا عند بلاغك.",
            en: "The danger window starts at unknown leak time, not your report.",
          },
        },
      },
      {
        title: {
          ar: "احتواء وحفظ أدلة بلا تدمير",
          en: "Containment and evidence without destruction",
        },
        paragraphs: {
          ar: [
            "الترتيب: عطّل المفتاح والجلسات، صدّر سجلات التدقيق، خذ لقطات موارد مشبوهة، وسّمها بوسم حادثة يمنع حذفها العرضي، ثم حقق وقرر حذفًا أو إبقاء. كل خطوة بوقت وفاعل؛ بيئة سحابية تتغير بسرعة وذاكرة الفريق لا تكفي.",
            "انتبه كلفة موارد مهاجم تعمل: إيقافها يحفظ مالًا لكن قد يمحو حالة حية؛ لقطة سريعة ثم إيقاف موثق يوازن كلفة وأدلة.",
          ],
          en: [
            "Order: disable key and sessions, export audit logs, snapshot suspect resources, tag them with an incident tag preventing accidental deletion, then investigate and decide deletion or keeping. Each step with time and actor; cloud environments change fast and team memory does not suffice.",
            "Mind the cost of running attacker resources: stopping saves money but may erase live state; a quick snapshot then documented stop balances cost and evidence.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > cloud-contain.txt <<'EOF'\n1 disable leaked key + revoke sessions (now)\n2 export audit logs for incident window\n3 snapshot suspect resources, tag incident-id\n4 hunt: new accounts, policies, network openings, resources\n5 decide delete/keep per resource with owner sign-off\nEOF\ncat cloud-contain.txt",
          explanation: {
            ar: "ترتيب احتواء سحابي يحفظ أدلة ويوقف نزيف صلاحيات وكلفة.",
            en: "Cloud containment order preserving evidence, stopping permission and cost bleed.",
          },
          expectedOutput: "1 disable leaked key + revoke sessions (now)",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حذف مورد مجهول متسرع قد يمحو دليلًا وخدمة شرعية",
            en: "Warning: hasty unknown-resource deletion may erase evidence and a legitimate service",
          },
          body: {
            ar: "لقطة ووسم وتوثيق ومالك قرار قبل أي حذف.",
            en: "Snapshot, tag, document, and decision owner before any deletion.",
          },
        },
      },
      {
        title: {
          ar: "SaaS: تطبيقات مرتبطة وتفويضات صامتة",
          en: "SaaS: linked apps and silent delegations",
        },
        paragraphs: {
          ar: [
            "حساب SaaS مخترق قد يرتبط بتطبيقات خارجية موافق عليها بصلاحيات بريد وملفات، وقواعد تحويل، ومشاركات خارجية واسعة. نطاق SaaS يفحص: تطبيقات موافق عليها، مشاركات لعناوين خارجية، تفويضات، وجلسات نشطة عبر أجهزة. إلغاء كلمة مرور وحده يترك تطبيقات مرتبطة تعمل بصمت.",
            "راجع دوريًا تطبيقات موافق عليها بصلاحيات واسعة في المنظمة كلها؛ موافقة موظف واحد متسرعة قد تمنح تطبيقًا مجهولًا قراءة بريد إدارة كاملة.",
          ],
          en: [
            "A compromised SaaS account may link external consented apps with mail and file permissions, forwarding rules, and wide external shares. SaaS scope checks: consented apps, shares to external addresses, delegations, and active sessions across devices. Password reset alone leaves linked apps working silently.",
            "Periodically review widely-permissioned consented apps organization-wide; one hasty employee consent may grant an unknown app reading a whole department's mail.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# مراجعة تطبيق SaaS مرتبط (اصطناعي)\napps = [("notes-helper", "mail.read"), ("unknown-sync", "mail.read files.all"),\n        ("calendar-tool", "calendar.read")]\nfor name, scope in apps:\n    flag = "REVIEW" if "all" in scope or "unknown" in name else "ok"\n    print(f"{name:16s} {scope:22s} {flag}")',
          explanation: {
            ar: "مراجعة تطبيقات مرتبطة بصلاحيات واسعة تكشف ثباتًا صامتًا.",
            en: "Reviewing widely-permissioned linked apps reveals silent persistence.",
          },
          expectedOutput: "notes-helper     mail.read              ok\nunknown-sync     mail.read files.all    REVIEW\ncalendar-tool    calendar.read          ok",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مفاتيح قصيرة العمر وصلاحيات ضيقة تقلل انفجار التسريب",
            en: "Tip: short-lived keys and narrow permissions shrink leak blast radius",
          },
          body: {
            ar: "مفتاح يعيش ساعات بصلاحية مهمة واحدة أخطر بكثير أقل من مفتاح مدير دائم.",
            en: "A key living hours with one task permission is far less dangerous than a permanent admin key.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعطيل مفتاح دون بحث استخدامه الكامل",
          en: "Mistake: disabling a key without searching its full use",
        },
        body: {
          ar: "باب يغلق ومن دخل يبقى داخلًا بحسابات وصلاحيات جديدة.",
          en: "Door closes while whoever entered stays inside with new accounts and permissions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حذف موارد مجهولة قبل لقطة وتوثيق",
          en: "Mistake: deleting unknown resources before snapshot and documentation",
        },
        body: {
          ar: "دليل يمحى وخدمة شرعية منسية قد تموت معه.",
          en: "Evidence erases and a forgotten legitimate service may die with it.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: مفاتيح مدير دائمة واسعة بلا تدوير",
          en: "Mistake: permanent wide admin keys without rotation",
        },
        body: {
          ar: "تسريب واحد يصبح ملكية كاملة للسحابة كلها.",
          en: "One leak becomes full ownership of the whole cloud.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مفتاح مسرب في مستودع شيفرة",
          en: "Exercise: key leaked in a code repository",
        },
        prompt: {
          ar: "اكتشفت مفتاح سحابة في مستودع عام، أنشئ قبل 6 أشهر. اكتب خطة أول ساعتين: تعطيل، بحث استخدام منذ الإنشاء، فحص حسابات وصلاحيات وموارد، حفظ أدلة، تواصل، ومعيار إعلان احتواء.",
          en: "A cloud key found in a public repository, created 6 months ago. Write a first-two-hours plan: disable, use search since creation, account/permission/resource checks, evidence preservation, communication, and containment declaration criteria.",
        },
        requirements: {
          ar: [
            "بحث استخدام منذ الإنشاء لا الاكتشاف صراحة.",
            "فحص ثبات: حسابات وصلاحيات وموارد وشبكة.",
          ],
          en: [
            "Explicit use search since creation, not discovery.",
            "Persistence check: accounts, permissions, resources, network.",
          ],
        },
        hint: {
          ar: "ستة أشهر نافذة خطر كاملة حتى يثبت سجل التدقيق عكسها.",
          en: "Six months is the full danger window until audit log proves otherwise.",
        },
        solution: {
          language: "bash",
          code: "cat > key-leak.txt <<'EOF'\nT+0 disable key, revoke sessions, export audit logs\nT+20 search key use since creation (6 months)\nT+45 hunt new accounts/policies/network openings/resources\nT+75 snapshot+tag suspect resources, cost check\nT+105 comms: owner, leadership, legal if data touched\nContained when: key dead + use scope known + persistence removed\nEOF\ncat key-leak.txt",
          explanation: {
            ar: "خطة مفتاح مسرب بنافذة خطر كاملة ومعيار احتواء معلن.",
            en: "Leaked-key plan with full danger window and declared containment criteria.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مراجعة صلاحيات منفجرة",
          en: "Exercise: exploded-permissions review",
        },
        prompt: {
          ar: "سجل تدقيق يظهر: مفتاح خدمة أنشأ حسابًا، منحه مديرًا، فتح قاعدة شبكة للعالم، وأنشأ موارد مجهولة. رتب إجراءات احتواء وتحقيق بصلاحيات، وما توثقه قبل أي حذف.",
          en: "Audit log shows: a service key created an account, granted it admin, opened a network rule to the world, and created unknown resources. Order containment and investigation actions with authorities, and what you document before any deletion.",
        },
        requirements: {
          ar: [
            "ترتيب يوقف الصلاحيات قبل حذف الموارد.",
            "توثيق ولقطات قبل حذف صراحة.",
          ],
          en: [
            "Order stopping permissions before deleting resources.",
            "Explicit documentation and snapshots before deletion.",
          ],
        },
        hint: {
          ar: "عطّل هويات أولًا، احفظ أدلة، ثم نظف موارد.",
          en: "Disable identities first, preserve evidence, then clean resources.",
        },
        solution: {
          language: "bash",
          code: "cat > explosion.txt <<'EOF'\n1 disable service key + created admin account, revoke sessions\n2 export audit logs, snapshot unknown resources, tag incident\n3 close world-open network rule (document before/after)\n4 hunt data access by key/account since creation\n5 delete resources only with owner sign-off post-evidence\nEOF\ncat explosion.txt",
          explanation: {
            ar: "هويات تعطل وأدلة تحفظ قبل أي تنظيف موارد.",
            en: "Identities disabled and evidence preserved before any resource cleanup.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سجل التدقيق ذاكرة السحابة ونقطة بداية كل تحقيق.",
      "مفتاح مسرب يعطل فورًا ويبحث استخدامه منذ إنشائه.",
      "لقطات ووسم وتوثيق قبل حذف أي مورد مجهول.",
      "انفجار صلاحيات يبحث: حسابات وأدوار وشبكة وموارد.",
      "SaaS يفحص تطبيقات مرتبطة ومشاركات وتفويضات صامتة.",
    ],
    takeawaysEn: [
      "The audit log is cloud memory and every investigation's start.",
      "A leaked key is disabled immediately and its use searched since creation.",
      "Snapshots, tagging, documentation before deleting any unknown resource.",
      "Permission explosion is hunted: accounts, roles, network, resources.",
      "SaaS checks linked apps, shares, and silent delegations.",
    ],
    glossary: [
      {
        term: "مفتاح الوصول (Access key)",
        definition: {
          ar: "سر برمجي يخول API بصلاحيات حساب أو خدمة.",
          en: "Programmatic secret authorizing API with account/service permissions.",
        },
      },
      {
        term: "سجل التدقيق (Audit log)",
        definition: {
          ar: "ذاكرة كل إجراء إداري بفاعل ومورد ووقت ومصدر.",
          en: "Memory of every admin action with actor, resource, time, source.",
        },
      },
      {
        term: "اللقطة (Snapshot)",
        definition: {
          ar: "نسخة حالة مورد أو قرص تحفظ دليلًا قبل تغيير.",
          en: "Copy of resource/disk state preserving evidence before change.",
        },
      },
      {
        term: "انفجار الصلاحيات (Permission explosion)",
        definition: {
          ar: "توسع سريع خطير في حسابات وأدوار ووصول.",
          en: "Dangerous rapid expansion of accounts, roles, and access.",
        },
      },
      {
        term: "تطبيق موافق عليه (Consented app)",
        definition: {
          ar: "تطبيق خارجي منح صلاحيات حساب SaaS بموافقة مستخدم.",
          en: "External app granted SaaS account permissions by user consent.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# عمر مفتاح ونصف قطر انفجار امتياز (اصطناعي)\nkeys = [("deploy-key", 180, "admin"), ("report-key", 7, "read-only"),\n        ("backup-key", 90, "storage-write")]\nfor name, age_days, scope in keys:\n    risk = "HIGH" if age_days > 90 and scope == "admin" else "review"\n    print(f"{name:12s} age={age_days}d scope={scope:14s} {risk}")',
    quiz: [
      {
        questionAr:
          "وجدت مفتاح سحابة مسربًا أنشئ قبل 6 أشهر. نافذة بحث استخدامه؟",
        questionEn:
          "A leaked cloud key created 6 months ago. Its use-search window?",
        optionsAr: [
          "منذ اكتشافك اليوم فقط",
          "منذ إنشائه كاملة حتى يثبت السجل عكسها",
          "آخر 24 ساعة فقط",
          "لا بحث ما دام عُطّل",
        ],
        optionsEn: [
          "Only since your discovery today",
          "Since creation in full until logs prove otherwise",
          "Last 24 hours only",
          "No search once disabled",
        ],
        answer: 1,
        explanationAr: "الخطر يبدأ عند التسريب المجهول لا الاكتشاف.",
        explanationEn: "Danger starts at unknown leak, not discovery.",
      },
      {
        questionAr: "عطلت مفتاحًا مسربًا فورًا. ما الخطوة التي لا يجوز تخطيها؟",
        questionEn:
          "You disabled a leaked key immediately. Which step must not be skipped?",
        optionsAr: [
          "الاحتفال بإغلاق الحادثة",
          "حذف سجلات التدقيق",
          "بحث كل استخدامه وما بناه من حسابات وصلاحيات وموارد",
          "إنشاء مفتاح مدير دائم بديل",
        ],
        optionsEn: [
          "Celebrating incident closure",
          "Deleting audit logs",
          "Searching all its use and what it built: accounts, permissions, resources",
          "Creating a permanent admin replacement key",
        ],
        answer: 2,
        explanationAr: "إغلاق الباب لا يخرج من دخل.",
        explanationEn: "Closing the door does not expel who entered.",
      },
      {
        questionAr: "موارد سحابية مجهولة تعمل وتكلف مالًا. قبل حذفها؟",
        questionEn:
          "Unknown cloud resources running and costing money. Before deleting?",
        optionsAr: [
          "حذف فوري بلا أثر",
          "تركها تعمل للأبد",
          "نقلها لحساب آخر",
          "لقطة ووسم وتوثيق ومالك قرار",
        ],
        optionsEn: [
          "Instant deletion without trace",
          "Leave running forever",
          "Move to another account",
          "Snapshot, tag, document, decision owner",
        ],
        answer: 3,
        explanationAr: "دليل وخدمة منسية محتملة يحفظان قبل الحذف.",
        explanationEn:
          "Evidence and possible forgotten service are preserved before deletion.",
      },
      {
        questionAr:
          "أعدت كلمة مرور حساب SaaS مخترق وبقي وصول غريب للبريد. السبب المرجح؟",
        questionEn:
          "You reset a compromised SaaS password and strange mail access remained. Likely cause?",
        optionsAr: [
          "تطبيق خارجي موافق عليه بصلاحيات بريد لم يلغَ",
          "كلمة المرور الجديدة طويلة",
          "صندوق البريد ممتلئ",
          "المتصفح قديم",
        ],
        optionsEn: [
          "Consented external app with mail permissions not revoked",
          "New password too long",
          "Mailbox full",
          "Browser outdated",
        ],
        answer: 0,
        explanationAr: "تطبيقات مرتبطة تعمل بصمت بعد إعادة كلمة المرور.",
        explanationEn: "Linked apps work silently after password reset.",
      },
    ],
  },
];
