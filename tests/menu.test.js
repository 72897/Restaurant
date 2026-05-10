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

test("the menu can be limited to a price", () => {
  const dishes = findDishes("", 7).flatMap((section) => section.dishes);
  assert.ok(dishes.length > 3 && dishes.every((dish) => dish.price <= 7));
  assert.deepEqual(findDishes("cake", 7).flatMap((section) => section.dishes.map((dish) => dish.name)), ["Chocolate cake", "Churros"]); // made with pancake mix
  assert.deepEqual(findDishes("", 1), []);
});

test("a suggested meal has three courses and stays in the budget", () => {
  const { suggestMeal } = require("../menu");
  for (let i = 0; i < 100; i++) {
    const meal = suggestMeal(30);
    assert.equal(meal.length, 3);
    assert.ok(bill(Object.fromEntries(meal.map((dish) => [dish.name, 1]))).total <= 30);
  }
  assert.equal(suggestMeal(10), null);
});
