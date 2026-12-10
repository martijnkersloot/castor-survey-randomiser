import test from "node:test";
import assert from "node:assert/strict";
import { handleRequest } from "../src/index.js";

const S = { "/": ["https://root.example"], "vragenlijst-1": ["https://a.example", "https://b.example"], "vragenlijst-2": ["https://c.example"] };
const req = (p) => new Request("https://vragenlijst-oralscreen.nl" + p);

test("redirects within the pool, both entries get used", () => {
  const seen = new Set();
  for (let i = 0; i < 200; i++) {
    const r = handleRequest(req("/vragenlijst-1"), S);
    assert.equal(r.status, 302);
    assert.equal(r.headers.get("Cache-Control"), "no-store");
    seen.add(r.headers.get("Location"));
  }
  assert.deepEqual([...seen].sort(), ["https://a.example", "https://b.example"]);
});

test("separate pools, trailing slash and case tolerated", () => {
  assert.equal(handleRequest(req("/Vragenlijst-2/"), S).headers.get("Location"), "https://c.example");
});

test("unknown paths and prototype keys give 404", () => {
  for (const p of ["/nope", "/constructor", "/__proto__"]) assert.equal(handleRequest(req(p), S).status, 404);
});

test("root path uses the root pool", () => {
  const r = handleRequest(req("/"), S);
  assert.equal(r.status, 302);
  assert.equal(r.headers.get("Location"), "https://root.example");
});

test("root path gives 404 when no root pool is configured", () => {
  assert.equal(handleRequest(req("/"), { a: ["https://a.example"] }).status, 404);
});
