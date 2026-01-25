const test = require("node:test");
const assert = require("node:assert/strict");
const { kitchen } = require("../hours");

const at = (day, hour, minute = 0) => kitchen(new Date(2026, 1, day, hour, minute)); // 2 February 2026 is a Monday

test("knows the opening hours on weekdays and on the weekend", () => {
  assert.deepEqual(at(2, 11, 59), { open: false, text: "Closed now, opens at 12:00" });
  assert.deepEqual(at(2, 12), { open: true, text: "Open now until 22:00" });
  assert.deepEqual(at(2, 22), { open: false, text: "Closed now, opens tomorrow at 12:00" });
  assert.equal(at(6, 21).text, "Open now until 23:00");
});

test("warns in the last hour", () => {
  assert.equal(at(2, 21, 30).text, "Open, but the kitchen closes in 30 minutes");
});
