const test = require("node:test");
const assert = require("node:assert/strict");
const { DISHES, bill, findDishes, calendarFile } = require("../menu");

test("every dish has its own name, a price and a description", () => {
  assert.equal(new Set(DISHES.map((dish) => dish.name)).size, DISHES.length);
  assert.ok(DISHES.length > 20 && DISHES.every((dish) => dish.price > 0 && dish.about));
});
test("the bill adds up with tax", () => {
  const result = bill({ Tacos: 2, Churros: 1, Unknown: 5 });
  assert.equal(result.lines.length, 2);
  assert.deepEqual([result.food, result.tax, result.total], [31, 1.55, 32.55]);
});
test("search looks at names and descriptions", () => {
  assert.deepEqual(findDishes("beef").flatMap((s) => s.dishes.map((d) => d.name)), ["Tacos", "Burrito"]);
  assert.deepEqual(findDishes("zzz"), []);
});
test("the calendar file holds the right times", () => {
  const file = calendarFile({ name: "Rao; Asha", guests: 4, start: new Date("2026-12-31T19:30:00Z") });
  assert.ok(file.includes("DTSTART:20261231T193000Z") && file.includes("DTEND:20261231T213000Z"));
  assert.ok(file.includes("Name: Rao\\; Asha"));
});
