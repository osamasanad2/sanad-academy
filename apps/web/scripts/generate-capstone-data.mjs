// مولّد بيانات العيّنة للمشاريع الختامية: حتمي بالكامل (بذرة ثابتة)،
// بلا أي بيانات شخصية حقيقية، وبلا ملفات ثنائية كبيرة.
// التشغيل: node scripts/generate-capstone-data.mjs
// الناتج يُحفظ في public/capstone-data ويُرفع مع المستودع كما هو.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = join(
  dirname(fileURLToPath(import.meta.url)),
  "..",
  "public",
  "capstone-data",
);
mkdirSync(outDir, { recursive: true });

// مولّد أرقام شبه عشوائية ببذرة ثابتة حتى تكون الملفات قابلة للإعادة حرفيًا.
let state = 20261231;
function rand() {
  state = (state * 1103515245 + 12345) % 2147483648;
  return state / 2147483648;
}
const pick = (arr) => arr[Math.floor(rand() * arr.length)];
const int = (min, max) => min + Math.floor(rand() * (max - min + 1));
const write = (name, content) =>
  writeFileSync(join(outDir, name), content, "utf8");

// 1) مصروفات Python: 60 صفًا، فيها 3 صفوف ناقصة مقصودة للتنظيف.
{
  const cats = ["food", "transport", "books", "bills", "health", "fun"];
  const rows = ["date,category,amount,note"];
  for (let i = 0; i < 60; i += 1) {
    const day = String(int(1, 28)).padStart(2, "0");
    const amount = i === 17 ? "" : (int(5, 400) + rand()).toFixed(2);
    const cat = i === 33 ? "" : pick(cats);
    rows.push(`2026-11-${day},${cat},${amount},sample-${i + 1}`);
  }
  write("python-expenses.csv", rows.join("\n") + "\n");
}

// 2) مبيعات فوضوية لتحليل البيانات وعلم البيانات: 80 صفًا.
{
  const products = [
    "keyboard",
    "mouse",
    "monitor",
    "cable",
    "headset",
    "chair",
  ];
  const cities = ["Cairo", "Riyadh", "Amman", "Dubai", "Casablanca"];
  const rows = ["order_id,date,product,city,quantity,unit_price"];
  for (let i = 0; i < 80; i += 1) {
    const day = String(int(1, 28)).padStart(2, "0");
    const date = i % 9 === 0 ? `${day}/11/2026` : `2026-11-${day}`; // صيغة مختلطة مقصودة
    const qty = i === 41 ? -2 : int(1, 5); // قيمة سالبة مقصودة
    const price = i === 12 ? "" : int(10, 300); // قيمة ناقصة مقصودة
    rows.push(
      `${1000 + i},${date},${pick(products)},${pick(cities)},${qty},${price}`,
    );
  }
  rows.push(rows[5]); // صف مكرر مقصود
  write("data-analysis-sales.csv", rows.join("\n") + "\n");
}

// 3) عملاء تعلّم آلي موسومون بالتسرّب: 120 صفًا متوازنة تقريبًا.
{
  const rows = [
    "customer_id,age,monthly_spend,tenure_months,support_tickets,churned",
  ];
  for (let i = 0; i < 120; i += 1) {
    const tenure = int(1, 60);
    const tickets = int(0, 8);
    const spend = int(10, 200);
    // قاعدة توليد معلنة: تسرّب أرجح مع تذاكر كثيرة ومدة قصيرة وإنفاق منخفض.
    const score = tickets * 2 - tenure / 6 - spend / 40 + rand() * 4;
    rows.push(
      `${i + 1},${int(18, 70)},${spend},${tenure},${tickets},${score > 3 ? 1 : 0}`,
    );
  }
  write("machine-learning-customers.csv", rows.join("\n") + "\n");
}

// 4) سجل مصادقة أمن سيبراني: محاولات فاشلة مركّزة من عنوان واحد.
{
  const rows = ["timestamp,user,source_ip,result"];
  for (let i = 0; i < 50; i += 1) {
    const hour = String(int(0, 23)).padStart(2, "0");
    const minute = String(int(0, 59)).padStart(2, "0");
    const suspicious = i >= 38; // 12 محاولة فاشلة متتالية من مصدر واحد
    rows.push(
      `2026-11-15T${suspicious ? "03" : hour}:${minute}:00,${suspicious ? "admin" : pick(["sara", "omar", "layla", "karim"])},${suspicious ? "203.0.113.77" : `192.0.2.${int(2, 60)}`},${suspicious || rand() < 0.15 ? "failed" : "success"}`,
    );
  }
  write("cybersecurity-auth-log.csv", rows.join("\n") + "\n");
}

// 5) مهام JavaScript وطلبات متجر React/Node بصيغة JSON.
write(
  "javascript-tasks.json",
  JSON.stringify(
    [
      { id: 1, title: "مراجعة درس HTML", done: true, priority: "high" },
      { id: 2, title: "حل تمارين CSS", done: false, priority: "medium" },
      { id: 3, title: "رفع المشروع على GitHub", done: false, priority: "high" },
      { id: 4, title: "قراءة توثيق fetch", done: false, priority: "low" },
    ],
    null,
    2,
  ) + "\n",
);
{
  const statuses = ["new", "paid", "shipped", "delivered", "cancelled"];
  const orders = Array.from({ length: 24 }, (_, i) => ({
    id: 5001 + i,
    customer: `customer-${i + 1}`,
    status: pick(statuses),
    total: int(20, 900),
    items: int(1, 6),
    createdAt: `2026-11-${String(int(1, 28)).padStart(2, "0")}`,
  }));
  write("store-orders.json", JSON.stringify(orders, null, 2) + "\n");
}

// 6) بذرات SQL نصية (تُنشئ قاعدة SQLite عند التشغيل، لا ملف ثنائي).
write(
  "sql-library-seed.sql",
  `-- بذرة مكتبة تعليمية: شغّلها في SQLite لإنشاء الجداول والبيانات.
PRAGMA foreign_keys = ON;
CREATE TABLE members (id INTEGER PRIMARY KEY, name TEXT NOT NULL, joined_on TEXT NOT NULL);
CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT NOT NULL, author TEXT NOT NULL, copies INTEGER NOT NULL CHECK (copies >= 0));
CREATE TABLE loans (
  id INTEGER PRIMARY KEY,
  member_id INTEGER NOT NULL REFERENCES members(id),
  book_id INTEGER NOT NULL REFERENCES books(id),
  borrowed_on TEXT NOT NULL,
  returned_on TEXT
);
INSERT INTO members VALUES (1,'Sara','2026-01-05'),(2,'Omar','2026-02-11'),(3,'Layla','2026-03-02'),(4,'Karim','2026-04-19');
INSERT INTO books VALUES (1,'Clean Code','Robert Martin',3),(2,'The Pragmatic Programmer','Hunt & Thomas',2),(3,'Introduction to Algorithms','Cormen et al.',1),(4,'Designing Data-Intensive Applications','Martin Kleppmann',2),(5,'Never Borrowed Tales','A. Author',1);
INSERT INTO loans VALUES
 (1,1,1,'2026-11-01','2026-11-10'),
 (2,2,1,'2026-11-03',NULL),
 (3,3,2,'2026-11-05','2026-11-20'),
 (4,1,4,'2026-11-08',NULL),
 (5,4,3,'2026-10-01',NULL);
`,
);
write(
  "postgresql-store-seed.sql",
  `-- بذرة متجر تعليمية متوافقة مع PostgreSQL وSQLite للتدريب المحلي.
CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price NUMERIC NOT NULL CHECK (price >= 0), stock INTEGER NOT NULL CHECK (stock >= 0));
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer TEXT NOT NULL, created_on TEXT NOT NULL);
CREATE TABLE order_items (
  order_id INTEGER NOT NULL REFERENCES orders(id),
  product_id INTEGER NOT NULL REFERENCES products(id),
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  PRIMARY KEY (order_id, product_id)
);
INSERT INTO products VALUES (1,'Keyboard',49,20),(2,'Mouse',25,35),(3,'Monitor',199,8),(4,'Cable',9,100);
INSERT INTO orders VALUES (1,'customer-1','2026-11-02'),(2,'customer-2','2026-11-09'),(3,'customer-3','2026-11-15');
INSERT INTO order_items VALUES (1,1,1),(1,2,1),(2,3,1),(3,4,3),(3,2,1);
`,
);
write(
  "database-clinic-seed.sql",
  `-- بذرة عيادة تعليمية في SQLite بعد التطبيع حتى 3NF.
PRAGMA foreign_keys = ON;
CREATE TABLE patients (id INTEGER PRIMARY KEY, name TEXT NOT NULL, phone TEXT NOT NULL UNIQUE);
CREATE TABLE doctors (id INTEGER PRIMARY KEY, name TEXT NOT NULL, specialty TEXT NOT NULL);
CREATE TABLE appointments (
  id INTEGER PRIMARY KEY,
  patient_id INTEGER NOT NULL REFERENCES patients(id),
  doctor_id INTEGER NOT NULL REFERENCES doctors(id),
  starts_at TEXT NOT NULL,
  UNIQUE (doctor_id, starts_at)
);
INSERT INTO patients VALUES (1,'Patient A','01000000001'),(2,'Patient B','01000000002'),(3,'Patient C','01000000003');
INSERT INTO doctors VALUES (1,'Dr. Nour','Dentistry'),(2,'Dr. Sami','Pediatrics');
INSERT INTO appointments VALUES (1,1,1,'2026-12-01T10:00'),(2,2,2,'2026-12-01T11:00'),(3,3,1,'2026-12-02T10:00');
`,
);

// 7) التقاط حزم نصي على نمط تصدير PCAP (نص لا ثنائي).
write(
  "networking-capture.txt",
  `# Text packet capture export (teaching sample, no real traffic)
# Columns: time  source -> destination  protocol  info
0.000  192.168.1.10 -> 192.168.1.1   DNS   Standard query A example.org
0.012  192.168.1.1  -> 192.168.1.10  DNS   Standard query response A 93.184.216.34
0.020  192.168.1.10 -> 93.184.216.34 TCP   SYN  Seq=0
0.045  93.184.216.34 -> 192.168.1.10 TCP   SYN, ACK  Seq=0 Ack=1
0.046  192.168.1.10 -> 93.184.216.34 TCP   ACK  Seq=1 Ack=1
0.050  192.168.1.10 -> 93.184.216.34 HTTP  GET / HTTP/1.1
0.090  93.184.216.34 -> 192.168.1.10 HTTP  HTTP/1.1 200 OK
0.120  192.168.1.10 -> 93.184.216.34 TCP   FIN, ACK
0.140  93.184.216.34 -> 192.168.1.10 TCP   FIN, ACK
`,
);

// 8) سجل تطبيق C++ وسجل وصول أمن ويب (نصيان).
{
  const levels = ["INFO", "INFO", "INFO", "WARN", "ERROR"];
  const messages = [
    "request handled",
    "cache miss",
    "db query slow",
    "user login",
    "file not found",
    "retry scheduled",
  ];
  const rows = [];
  for (let i = 0; i < 120; i += 1) {
    rows.push(
      `2026-11-15T10:${String(int(0, 59)).padStart(2, "0")}:${String(int(0, 59)).padStart(2, "0")} ${pick(levels)} ${pick(messages)}`,
    );
  }
  write("cpp-app-log.txt", rows.join("\n") + "\n");
}
write(
  "web-security-access-log.txt",
  `# Teaching access log sample (defensive analysis only, no real users)
192.0.2.10 - - [15/Nov/2026:10:01:00 +0200] "GET / HTTP/1.1" 200 512
192.0.2.11 - - [15/Nov/2026:10:02:00 +0200] "GET /courses HTTP/1.1" 200 2048
203.0.113.9 - - [15/Nov/2026:10:03:00 +0200] "GET /search?q=%3Cscript%3E HTTP/1.1" 400 128
203.0.113.9 - - [15/Nov/2026:10:03:20 +0200] "GET /login HTTP/1.1" 200 640
203.0.113.9 - - [15/Nov/2026:10:03:40 +0200] "POST /login HTTP/1.1" 401 96
192.0.2.12 - - [15/Nov/2026:10:05:00 +0200] "GET /courses/python HTTP/1.1" 200 4096
`,
);

console.log("capstone sample data written to", outDir);
