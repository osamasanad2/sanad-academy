-- بذرة مكتبة تعليمية: شغّلها في SQLite لإنشاء الجداول والبيانات.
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
