const test = require("node:test");
const assert = require("node:assert/strict");
const { splitBill } = require("../split");

test("the shares add up to the cent", () => {
  assert.deepEqual(splitBill(10, 0, 3).shares, [3.34, 3.33, 3.33]);
  for (let people = 1; people <= 20; people++) {
    const { total, shares } = splitBill(87.35, 12.5, people);
    const cents = shares.reduce((sum, share) => sum + Math.round(share * 100), 0);
    assert.equal(cents, Math.round(total * 100));
    assert.ok(Math.max(...shares) - Math.min(...shares) < 0.011);
  }
});

test("the tip is added to the total", () => {
  assert.deepEqual(splitBill(50, 10, 2), { tip: 5, total: 55, shares: [27.5, 27.5] });
});

test("needs real numbers", () => {
  assert.equal(splitBill(50, -1, 2), null);
  assert.equal(splitBill(50, 10, 0), null);
  assert.equal(splitBill(NaN, 10, 2), null);
});
