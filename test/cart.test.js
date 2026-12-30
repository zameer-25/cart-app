const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculateTotal } = require("../src/cart");

test("Total without discount", () => {
  assert.equal(calculateTotal([100, 200]), 300);
});

test("Total with discount", () => {
  assert.equal(calculateTotal([100, 200], 10), 270);
});

test("Empty cart", () => {
  assert.equal(calculateTotal([]), 0);
});
