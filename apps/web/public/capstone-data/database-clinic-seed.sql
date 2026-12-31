-- بذرة عيادة تعليمية في SQLite بعد التطبيع حتى 3NF.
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
