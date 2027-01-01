import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { addTask, toggleTask, filterTasks, taskStats } from "../src/lib/tasks.js";

test("addTask appends with unique id and trims title", () => {
  const a = addTask([], "  ادرس React  ");
  assert.equal(a.length, 1);
  assert.equal(a[0].title, "ادرس React");
  assert.equal(a[0].done, false);
  const b = addTask(a, "انشر المشروع");
  assert.notEqual(a[0].id, b[1].id);
});
test("addTask rejects empty titles without mutating input", () => {
  const before = [{ id: 1, title: "x", done: false }];
  assert.deepEqual(addTask(before, "   "), before);
  assert.equal(before.length, 1);
});
test("toggleTask flips only the target and does not mutate", () => {
  const before = [
    { id: 1, title: "a", done: false },
    { id: 2, title: "b", done: false },
  ];
  const after = toggleTask(before, 2);
  assert.deepEqual(after.map((t) => t.done), [false, true]);
  assert.deepEqual(before.map((t) => t.done), [false, false]);
});
test("filterTasks: all/active/done", () => {
  const tasks = [
    { id: 1, title: "a", done: true },
    { id: 2, title: "b", done: false },
  ];
  assert.equal(filterTasks(tasks, "all").length, 2);
  assert.deepEqual(filterTasks(tasks, "active").map((t) => t.id), [2]);
  assert.deepEqual(filterTasks(tasks, "done").map((t) => t.id), [1]);
});
test("taskStats counts total/done/active", () => {
  assert.deepEqual(
    taskStats([{ done: true }, { done: false }, { done: false }]),
    { total: 3, done: 1, active: 2 },
  );
  assert.deepEqual(taskStats([]), { total: 0, done: 0, active: 0 });
});
test("Next page wires the logic with accessible form and list", () => {
  const page = readFileSync(new URL("../app/page.jsx", import.meta.url), "utf8");
  assert.match(page, /tasks\.js|from ["'].*lib\/tasks/);
  assert.match(page, /<label/);
  assert.match(page, /<ul/);
  assert.match(page, /useState|useReducer/);
});
