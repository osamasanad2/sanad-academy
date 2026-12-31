import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { server } from "../server.mjs";

let base;
before(async () => {
  await new Promise((r) => server.listen(0, r));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());

async function call(method, path, body) {
  const res = await fetch(base + path, {
    method,
    headers: { "content-type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await res.text();
  return { status: res.status, json: text ? JSON.parse(text) : null };
}

test("health endpoint", async () => {
  const r = await call("GET", "/health");
  assert.equal(r.status, 200);
  assert.deepEqual(r.json, { ok: true });
});
test("create, list, complete, delete a task", async () => {
  const created = await call("POST", "/tasks", { title: "ادرس SQL" });
  assert.equal(created.status, 201);
  assert.equal(created.json.title, "ادرس SQL");
  assert.equal(created.json.done, false);
  const id = created.json.id;
  const list = await call("GET", "/tasks");
  assert.ok(list.json.some((t) => t.id === id));
  const patched = await call("PATCH", `/tasks/${id}`, { done: true });
  assert.equal(patched.status, 200);
  assert.equal(patched.json.done, true);
  const removed = await call("DELETE", `/tasks/${id}`);
  assert.equal(removed.status, 204);
  const again = await call("DELETE", `/tasks/${id}`);
  assert.equal(again.status, 404);
});
test("validation: empty title is 400, unknown task is 404", async () => {
  assert.equal((await call("POST", "/tasks", { title: "  " })).status, 400);
  assert.equal((await call("PATCH", "/tasks/999999", { done: true })).status, 404);
});
