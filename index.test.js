const { test } = require("node:test");
const assert = require("node:assert");
const greet = require("./index");

test("greets a valid name", () => {
  assert.strictEqual(greet("Amanda"), "Hello, Amanda!");
});

test("rejects an empty name", () => {
  assert.throws(() => greet(""), /Name must be a valid string/);
});