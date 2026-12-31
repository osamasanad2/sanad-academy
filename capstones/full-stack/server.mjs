import { createServer } from "node:http";

// واجهة مهام REST بلا تبعيات: أكمل النقاط حتى تنجح الاختبارات.
// GET /health => { ok: true }
// POST /tasks { title } => 201 { id, title, done:false } و400 عند عنوان فارغ
// GET /tasks => قائمة المهام
// PATCH /tasks/:id { done } => المهمة المحدثة، و404 عند غيابها
// DELETE /tasks/:id => 204، و404 عند غيابها
const tasks = [];
let nextId = 1;

function send(res, status, body) {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
  res.end(body === undefined ? "" : JSON.stringify(body));
}

export const server = createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  if (req.method === "GET" && url.pathname === "/health") {
    return send(res, 200, { ok: true });
  }
  // TODO: نفّذ نقاط /tasks أعلاه مع التحقق من المدخلات
  return send(res, 501, { error: "not implemented" });
});

if (import.meta.url === `file://${process.argv[1]}`) {
  server.listen(process.env.PORT || 3000);
}
