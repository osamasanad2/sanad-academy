import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { formatPrice, filterProducts, cartTotal } from "../app.js";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const css = readFileSync(new URL("../styles.css", import.meta.url), "utf8");

test("semantic landmarks: header, nav, main, footer", () => {
  for (const tag of ["header", "nav", "main", "footer"]) {
    assert.match(html, new RegExp(`<${tag}[\\s>]`), `missing <${tag}>`);
  }
});
test("responsive viewport and Arabic RTL document", () => {
  assert.match(html, /name="viewport"/);
  assert.match(html, /lang="ar"/);
  assert.match(html, /dir="rtl"/);
});
test("at least 3 products with alt text", () => {
  const alts = [...html.matchAll(/<img[^>]+alt="[^"]+"/g)];
  assert.ok(alts.length >= 3, `found ${alts.length} images with alt`);
});
test("form field has an associated label", () => {
  const forId = html.match(/<label[^>]+for="([^"]+)"/)?.[1];
  assert.ok(forId, "label with for= is required");
  assert.match(html, new RegExp(`id="${forId}"`));
});
test("CSS is responsive (media query or fluid grid)", () => {
  assert.match(css, /@media|auto-fit|auto-fill|minmax/);
});
test("formatPrice formats with two decimals and currency", () => {
  assert.equal(formatPrice(12.5), "12.50 ر.س");
  assert.equal(formatPrice(0), "0.00 ر.س");
});
test("filterProducts matches case-insensitively, empty query returns all", () => {
  const products = [{ name: "Apple" }, { name: "banana" }, { name: "Apricot" }];
  assert.deepEqual(filterProducts(products, "ap").map((p) => p.name), ["Apple", "Apricot"]);
  assert.equal(filterProducts(products, "").length, 3);
  assert.equal(filterProducts(products, "zzz").length, 0);
});
test("cartTotal sums price*qty and handles empty cart", () => {
  assert.equal(cartTotal([{ price: 10, qty: 2 }, { price: 2.5, qty: 4 }]), 30);
  assert.equal(cartTotal([]), 0);
});
