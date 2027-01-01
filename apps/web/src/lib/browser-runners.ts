/**
 * مشغّلات شيفرة داخل المتصفح فقط (In-browser code runners).
 *
 * لا يُنفَّذ أي كود على الخادم: Python يعمل عبر Pyodide (WebAssembly)،
 * وSQL عبر SQL.js (SQLite WebAssembly)، وTypeScript يُحوَّل (transpile)
 * في المتصفح ثم يعمل داخل iframe المعزول الموجود أصلًا.
 *
 * قرار التبعية (Dependency decision — يُعتمد بدمج هذا التغيير):
 * لا توجد أي تبعية جديدة في package.json. تُحمَّل المكتبات كسولًا
 * (lazy) من CDN فقط عند أول ضغطة على زر التشغيل، مع بصمة SRI
 * (Subresource Integrity) وبديل CDN ثانٍ بنفس البصمة:
 * - Pyodide 0.27.7 — MPL-2.0 — ملف التحميل ~15KB ثم WebAssembly
 *   وstdlib بضعة MB تُجلب مرة واحدة وتُخزَّن في ذاكرة المتصفح.
 * - SQL.js 1.13.0 — MIT — ملف التحميل ~49KB + sql-wasm.wasm.
 * - TypeScript 6.0.3 — Apache-2.0 — ~9.1MB غير مضغوط؛ وهو نفس
 *   إصدار devDependency الموجود أصلًا، لكنه لا يدخل حزمة العميل
 *   (client bundle) لأنه يُحمَّل من CDN عند التشغيل فقط.
 * إن فشل التحميل (لا شبكة مثلًا) تظهر رسالة خطأ واضحة ويبقى
 * المحرر قابلًا للتحرير والنسخ والتشغيل المحلي.
 */

export type RunnerEntry = {
  level: "log" | "warn" | "error";
  text: string;
};

type CdnSource = { url: string; integrity: string };

const PYODIDE_SOURCES: CdnSource[] = [
  {
    url: "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js",
    integrity:
      "sha384-90so5tCKvl0xs9agU29IMKlAVzhfzFX7QO//YxQkRhJG58bBZrFN+2ZTRB026X5X",
  },
  {
    url: "https://unpkg.com/pyodide@0.27.7/pyodide.js",
    integrity:
      "sha384-90so5tCKvl0xs9agU29IMKlAVzhfzFX7QO//YxQkRhJG58bBZrFN+2ZTRB026X5X",
  },
];
const PYODIDE_INDEX = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/";

const SQLJS_SOURCES: CdnSource[] = [
  {
    url: "https://cdn.jsdelivr.net/npm/sql.js@1.13.0/dist/sql-wasm.js",
    integrity:
      "sha384-DJiKBv+LC78e5InEB+MvFIAH079ynMK/ERTtFUCpDzXhH1Bht7aVfpg3yOVsuYl9",
  },
  {
    url: "https://unpkg.com/sql.js@1.13.0/dist/sql-wasm.js",
    integrity:
      "sha384-DJiKBv+LC78e5InEB+MvFIAH079ynMK/ERTtFUCpDzXhH1Bht7aVfpg3yOVsuYl9",
  },
];
const SQLJS_WASM_BASE = "https://cdn.jsdelivr.net/npm/sql.js@1.13.0/dist/";

const TYPESCRIPT_SOURCES: CdnSource[] = [
  {
    url: "https://cdn.jsdelivr.net/npm/typescript@6.0.3/lib/typescript.js",
    integrity:
      "sha384-hLq9xq2/tlk0vqCTYY2KECZxYi9UuHw/GLg6biud4KQQhLlq4x/OouQB+CusnUN3",
  },
  {
    url: "https://unpkg.com/typescript@6.0.3/lib/typescript.js",
    integrity:
      "sha384-hLq9xq2/tlk0vqCTYY2KECZxYi9UuHw/GLg6biud4KQQhLlq4x/OouQB+CusnUN3",
  },
];

const LOAD_TIMEOUT_MS = 60_000;

function loadScriptOnce(source: CdnSource): Promise<void> {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = source.url;
    script.integrity = source.integrity;
    script.crossOrigin = "anonymous";
    const timer = window.setTimeout(() => {
      script.remove();
      reject(new Error(`Timed out loading ${source.url}`));
    }, LOAD_TIMEOUT_MS);
    script.onload = () => {
      window.clearTimeout(timer);
      resolve();
    };
    script.onerror = () => {
      window.clearTimeout(timer);
      script.remove();
      reject(new Error(`Failed to load ${source.url}`));
    };
    document.head.appendChild(script);
  });
}

/** يجرّب المصدر الأول ثم البديل؛ يرمي خطأً واضحًا إن فشلا معًا. */
async function loadFromCdn(sources: CdnSource[]): Promise<void> {
  let lastError: unknown = null;
  for (const source of sources) {
    try {
      await loadScriptOnce(source);
      return;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError instanceof Error
    ? lastError
    : new Error("Could not load the in-browser runtime from the CDN.");
}

/* ---------------- Python (Pyodide) ---------------- */

type PyodideLike = {
  runPythonAsync: (
    code: string,
    options?: { globals?: unknown },
  ) => Promise<unknown>;
  loadPackagesFromImports: (code: string) => Promise<void>;
  setStdout: (options: { batched: (text: string) => void }) => void;
  setStderr: (options: { batched: (text: string) => void }) => void;
  globals: { get: (name: string) => unknown };
};

let pyodidePromise: Promise<PyodideLike> | null = null;

async function loadPyodideRuntime(): Promise<PyodideLike> {
  if (!pyodidePromise) {
    pyodidePromise = (async () => {
      await loadFromCdn(PYODIDE_SOURCES);
      const loadPyodide = (
        window as unknown as {
          loadPyodide?: (options: { indexURL: string }) => Promise<PyodideLike>;
        }
      ).loadPyodide;
      if (!loadPyodide) throw new Error("Pyodide loader did not initialise.");
      return loadPyodide({ indexURL: PYODIDE_INDEX });
    })();
    // لا نحتفظ بوعد فاشل: المحاولة التالية تعيد التحميل من جديد.
    pyodidePromise.catch(() => {
      pyodidePromise = null;
    });
  }
  return pyodidePromise;
}

/**
 * يشغّل كود Python حقيقيًا في المتصفح ويعيد stdout/stderr الحقيقيين.
 * كل تشغيل يبدأ بمساحة أسماء (namespace) جديدة حتى لا تتسرب متغيرات
 * تشغيل سابق إلى التالي.
 */
export async function runPythonInBrowser(
  code: string,
  onPhase?: (phase: "loading" | "running") => void,
): Promise<RunnerEntry[]> {
  onPhase?.("loading");
  const pyodide = await loadPyodideRuntime();
  onPhase?.("running");
  const entries: RunnerEntry[] = [];
  pyodide.setStdout({
    batched: (text) => entries.push({ level: "log", text }),
  });
  pyodide.setStderr({
    batched: (text) => entries.push({ level: "error", text }),
  });
  try {
    // مكتبات مثل numpy/pandas/scikit-learn تُجلب عند الحاجة فقط.
    try {
      await pyodide.loadPackagesFromImports(code);
    } catch {
      // حزمة غير متاحة في Pyodide: نترك import نفسه يرمي خطأه الحقيقي.
    }
    const dictFactory = pyodide.globals.get("dict") as
      (() => { destroy?: () => void }) | undefined;
    const namespace = dictFactory ? dictFactory() : undefined;
    try {
      await pyodide.runPythonAsync(code, { globals: namespace });
    } finally {
      namespace?.destroy?.();
    }
  } catch (error) {
    entries.push({
      level: "error",
      text: error instanceof Error ? error.message : String(error),
    });
  }
  if (entries.length === 0) {
    entries.push({
      level: "log",
      text: "(ran with no output — جرّب print() لترى نتيجة)",
    });
  }
  return entries;
}

/* ---------------- SQL (SQL.js / SQLite) ---------------- */

type SqlJsDatabase = {
  exec: (sql: string) => {
    columns: string[];
    values: (string | number | null | Uint8Array)[][];
  }[];
  run: (sql: string) => void;
  getRowsModified: () => number;
  create_function: (name: string, fn: (...args: unknown[]) => unknown) => void;
  close: () => void;
};

type SqlJsStatic = { Database: new () => SqlJsDatabase };

let sqlJsPromise: Promise<SqlJsStatic> | null = null;

async function loadSqlJsRuntime(): Promise<SqlJsStatic> {
  if (!sqlJsPromise) {
    sqlJsPromise = (async () => {
      await loadFromCdn(SQLJS_SOURCES);
      const initSqlJs = (
        window as unknown as {
          initSqlJs?: (options: {
            locateFile: (file: string) => string;
          }) => Promise<SqlJsStatic>;
        }
      ).initSqlJs;
      if (!initSqlJs) throw new Error("SQL.js loader did not initialise.");
      return initSqlJs({ locateFile: (file) => `${SQLJS_WASM_BASE}${file}` });
    })();
    sqlJsPromise.catch(() => {
      sqlJsPromise = null;
    });
  }
  return sqlJsPromise;
}

/**
 * قاعدة تعليمية جاهزة: نفس مخطط قاعدة المتجر في دروس SQL
 * (customers/products/orders...) مع جدول employees لتمارين
 * الربط الذاتي (self-join). تُبنى من جديد في كل تشغيل، فتعديلات
 * INSERT/UPDATE/DELETE لا تفسد التشغيل التالي.
 */
export const TEACHING_DB_SEED = `
CREATE TABLE categories (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE customers (
  id INTEGER PRIMARY KEY, name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE, city TEXT
);
CREATE TABLE products (
  id INTEGER PRIMARY KEY, name TEXT NOT NULL,
  category_id INTEGER REFERENCES categories(id),
  price REAL NOT NULL, stock INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE orders (
  id INTEGER PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES customers(id),
  status TEXT NOT NULL DEFAULT 'paid', ordered_at TEXT NOT NULL
);
CREATE TABLE order_items (
  order_id INTEGER NOT NULL REFERENCES orders(id),
  product_id INTEGER NOT NULL REFERENCES products(id),
  quantity INTEGER NOT NULL, unit_price REAL NOT NULL,
  PRIMARY KEY (order_id, product_id)
);
CREATE TABLE employees (
  id INTEGER PRIMARY KEY, name TEXT NOT NULL,
  manager_id INTEGER REFERENCES employees(id), salary REAL NOT NULL
);
INSERT INTO categories VALUES (1, 'Books'), (2, 'Electronics');
INSERT INTO customers VALUES
  (1, 'Sara Ahmed', 'sara@example.com', 'Cairo'),
  (2, 'Omar Khaled', 'omar@example.com', 'Riyadh'),
  (3, 'Lina Haddad', 'lina@example.com', 'Cairo'),
  (4, 'Yusuf Nasser', 'yusuf@example.com', NULL);
INSERT INTO products VALUES
  (1, 'Python Book', 1, 39.0, 40),
  (2, 'SQL Book', 1, 45.0, 8),
  (3, 'Mechanical Keyboard', 2, 89.0, 25),
  (4, 'Mouse', 2, 25.0, 5),
  (5, 'Desk Lamp', 2, 27.5, 60);
INSERT INTO orders VALUES
  (1, 1, 'paid', '2026-01-05'),
  (2, 2, 'paid', '2026-01-07'),
  (3, 1, 'pending', '2026-01-09');
INSERT INTO order_items VALUES
  (1, 1, 2, 39.0), (1, 4, 1, 25.0), (2, 3, 1, 89.0), (3, 2, 1, 45.0);
INSERT INTO employees VALUES
  (1, 'Mona Manager', NULL, 3000),
  (2, 'Ali Dev', 1, 1800),
  (3, 'Nour Dev', 1, 1900),
  (4, 'Karim Intern', 2, 700);
`;

/**
 * تحويلات لهجة معلنة (documented dialect shim): محرك المتصفح هو
 * SQLite، فتُترجم صياغات PostgreSQL الشائعة في الدروس ترجمة سطحية
 * حتى تعمل الأمثلة الأساسية. صياغات PostgreSQL الخاصة فعلًا
 * (pg_stat_* وJSONB وPL/pgSQL) ستظهر خطأً حقيقيًا هنا وتحتاج
 * PostgreSQL محليًا — وتقول ملاحظة المحرر ذلك صراحة.
 */
export function adaptSqlForSqlite(sql: string): string {
  return sql
    .replace(/CREATE SCHEMA[^;]*;/gi, "")
    .replace(/\bapp\./g, "")
    .replace(/\bBIGSERIAL\b|\bSERIAL\b/gi, "INTEGER")
    .replace(
      /\b(bigint|integer|int)\s+GENERATED (ALWAYS|BY DEFAULT) AS IDENTITY/gi,
      "INTEGER",
    )
    .replace(/GENERATED (ALWAYS|BY DEFAULT) AS IDENTITY/gi, "")
    .replace(/\bILIKE\b/gi, "LIKE")
    .replace(/CREATE INDEX CONCURRENTLY/gi, "CREATE INDEX")
    .replace(/EXPLAIN \(ANALYZE[^)]*\)/gi, "EXPLAIN QUERY PLAN")
    .replace(/::[a-zA-Z_][\w ]*(\[\])?/g, "");
}

function formatResultTable(
  columns: string[],
  values: (string | number | null | Uint8Array)[][],
): string {
  const cell = (value: string | number | null | Uint8Array): string =>
    value === null
      ? "NULL"
      : value instanceof Uint8Array
        ? `<blob ${value.length} bytes>`
        : String(value);
  const rows = values.map((row) => row.map(cell));
  const widths = columns.map((column, index) =>
    Math.max(column.length, ...rows.map((row) => row[index].length)),
  );
  const line = (cells: string[]) =>
    cells.map((text, index) => text.padEnd(widths[index])).join(" | ");
  const separator = widths.map((width) => "-".repeat(width)).join("-+-");
  return [line(columns), separator, ...rows.map(line)].join("\n");
}

/**
 * يشغّل SQL حقيقيًا على قاعدة SQLite داخل المتصفح.
 * إن كان الكود نفسه ينشئ جداوله (CREATE TABLE) نبدأ بقاعدة فارغة
 * حتى لا يصطدم بجداول القاعدة التعليمية الجاهزة.
 */
export async function runSqlInBrowser(
  code: string,
  onPhase?: (phase: "loading" | "running") => void,
): Promise<RunnerEntry[]> {
  onPhase?.("loading");
  const SQL = await loadSqlJsRuntime();
  onPhase?.("running");
  const db = new SQL.Database();
  try {
    // دالة PostgreSQL شائعة في الدروس؛ نعرّف مقابلًا بسيطًا لها.
    db.create_function("gen_random_uuid", () =>
      "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ch) => {
        const random = Math.floor(Math.random() * 16);
        const value = ch === "x" ? random : (random & 0x3) | 0x8;
        return value.toString(16);
      }),
    );
    if (!/CREATE TABLE/i.test(code)) {
      db.run(TEACHING_DB_SEED);
    }
    const results = db.exec(adaptSqlForSqlite(code));
    if (results.length === 0) {
      return [
        {
          level: "log",
          text: `OK — rows modified: ${db.getRowsModified()}`,
        },
      ];
    }
    return results.map((result) => ({
      level: "log" as const,
      text: `${formatResultTable(result.columns, result.values)}\n(${result.values.length} row${result.values.length === 1 ? "" : "s"})`,
    }));
  } catch (error) {
    return [
      {
        level: "error",
        text: error instanceof Error ? error.message : String(error),
      },
    ];
  } finally {
    db.close();
  }
}

/* ---------------- TypeScript (transpile in browser) ---------------- */

type TypeScriptLike = {
  transpileModule: (
    input: string,
    options: {
      compilerOptions: { target: number; module: number };
      reportDiagnostics: boolean;
    },
  ) => {
    outputText: string;
    diagnostics?: {
      messageText: { messageText: string } | string;
      start?: number;
    }[];
  };
  ScriptTarget: { ES2022: number };
  ModuleKind: { CommonJS: number };
  flattenDiagnosticMessageText: (
    messageText: { messageText: string } | string,
    newLine: string,
  ) => string;
};

let typeScriptPromise: Promise<TypeScriptLike> | null = null;

async function loadTypeScriptRuntime(): Promise<TypeScriptLike> {
  if (!typeScriptPromise) {
    typeScriptPromise = (async () => {
      await loadFromCdn(TYPESCRIPT_SOURCES);
      const ts = (window as unknown as { ts?: TypeScriptLike }).ts;
      if (!ts) throw new Error("TypeScript compiler did not initialise.");
      return ts;
    })();
    typeScriptPromise.catch(() => {
      typeScriptPromise = null;
    });
  }
  return typeScriptPromise;
}

/**
 * يحوّل TypeScript إلى JavaScript بمترجم TypeScript الرسمي نفسه
 * داخل المتصفح. يعيد الشيفرة المحوّلة لتعمل داخل iframe المعزول،
 * أو أخطاء الترجمة الحقيقية إن وُجدت.
 */
export async function transpileTypeScriptInBrowser(
  code: string,
  onPhase?: (phase: "loading" | "running") => void,
): Promise<{ js: string | null; entries: RunnerEntry[] }> {
  onPhase?.("loading");
  const ts = await loadTypeScriptRuntime();
  onPhase?.("running");
  const result = ts.transpileModule(code, {
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.CommonJS,
    },
    reportDiagnostics: true,
  });
  const diagnostics = result.diagnostics ?? [];
  if (diagnostics.length > 0) {
    return {
      js: null,
      entries: diagnostics.map((diagnostic) => ({
        level: "error" as const,
        text: ts.flattenDiagnosticMessageText(diagnostic.messageText, "\n"),
      })),
    };
  }
  // دروس TypeScript تستخدم export أحيانًا؛ نوفّر exports/module
  // حتى يعمل الناتج داخل iframe دون خطأ وهمي.
  return {
    js: `var exports = {}; var module = { exports: exports };\n${result.outputText}`,
    entries: [],
  };
}
