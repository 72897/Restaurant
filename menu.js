// Prices in dollars
const MENU = [
  {
    name: "Drinks",
    note: "Spirits, wine and beer",
    dishes: [
      { name: "Vodka 1oz", price: 6, about: "Vodka and choice of juice or soda." },
      { name: "Rum 1oz", price: 6, about: "Rum and choice of juice or soda." },
      { name: "Whisky 1oz", price: 6, about: "Whisky and choice of juice or soda." },
      { name: "Tequila 1oz", price: 6, about: "Tequila served with juice or soda." },
      { name: "Red wine", price: 8, about: "8oz Red wine, ask server for our wine selection." },
      { name: "White wine", price: 8, about: "8oz white wine, ask server for our wine selection." },
      { name: "Sparkling wine", price: 12, about: "8oz Sparkling wine glass of your choice." },
      { name: "Domestic and foreign beer", price: 6, about: "Domestic and foreign beer of your choice" },
    ],
  },
  {
    name: "Food",
    note: "Starters and mains",
    dishes: [
      { name: "Nachos", price: 12, about: "Cheese, onions, tomatoes." },
      { name: "Tacos", price: 12, about: "Chicken or beef with your choice of side." },
      { name: "Chicken rice bowl", price: 16, about: "Brown rice, and veggies, served with choice of sauce" },
      { name: "Grilled chicken", price: 15, about: "Juicy grilled chicken served with choice of sauce." },
      { name: "Steak and refried beans", price: 15, about: "Steak and your choice of side." },
      { name: "Burrito", price: 12, about: "Your choice of beef or chicken." },
    ],
  },
  {
    name: "Desserts",
    note: "Something sweet",
    dishes: [
      { name: "Chocolate cake", price: 7, about: "Loaded Chocolate cake with fudge topping." },
      { name: "NY cheesecake", price: 12, about: "NY cheesecake topped with strawberry topping." },
      { name: "Apple pie", price: 6, about: "Warm apple pie topped with ice cream." },
      { name: "Churros", price: 7, about: "Pancake mix, water, oil, sugar, cinnamon." },
      { name: "Sopaipillas", price: 7, about: "Light, crispy pastry puffs, sopaipillas are a sweet way to round out a spicy meal." },
      { name: "Creamy Caramel Flan", price: 12, about: "A small slice of this impressively rich, creamy, caramel flan dessert goes a long way." },
      { name: "Shortcut Tres Leches Cake", price: 12, about: "My mom's favorite cake is tres leches, a butter cake soaked in three kinds of milk." },
      { name: "Pressure-Cooker Pumpkin Flans", price: 14, about: "This silky, smooth dessert captures the essence and elegance of fall." },
    ],
  },
];
const TAX = 0.05;
const DISHES = MENU.flatMap((section) => section.dishes);

function bill(order) {
  const lines = DISHES.filter((dish) => order[dish.name] > 0).map((dish) => ({
    name: dish.name,
    amount: order[dish.name],
    price: dish.price * order[dish.name],
  }));
  const food = lines.reduce((sum, line) => sum + line.price, 0);
  const tax = Math.round(food * TAX * 100) / 100;
  return { lines, food, tax, total: food + tax };
}

function findDishes(text, maxPrice = Infinity) {
  const words = text.toLowerCase().split(/\s+/).filter(Boolean);
  return MENU.map((section) => ({
    ...section,
    dishes: section.dishes.filter((dish) => dish.price <= maxPrice && words.every((word) => `${dish.name} ${dish.about}`.toLowerCase().includes(word))),
  })).filter((section) => section.dishes.length > 0);
}

/** One drink, one dish and one dessert that cost at most the budget, tax included. */
function suggestMeal(budget, random = Math.random) {
  const [drinks, food, desserts] = MENU.map((section) => section.dishes);
  const meals = drinks
    .flatMap((drink) => food.flatMap((dish) => desserts.map((dessert) => [drink, dish, dessert])))
    .filter((meal) => bill(Object.fromEntries(meal.map(({ name }) => [name, 1]))).total <= budget);
  return meals.length ? meals[Math.floor(random() * meals.length)] : null;
}

/** A calendar file for a table booked for two hours. */
function calendarFile({ name, guests, start }, now = new Date()) {
  const stamp = (date) => date.toISOString().replace(/[-:]|\.\d{3}/g, "");
  const safe = name.replace(/[\\;,]/g, "\\$&").replace(/\s+/g, " ");
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Garcia Tavern//Table//EN",
    "BEGIN:VEVENT",
    `UID:${start.getTime()}-${now.getTime()}@garcia-tavern`,
    `DTSTAMP:${stamp(now)}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(new Date(start.getTime() + 2 * 60 * 60 * 1000))}`,
    `SUMMARY:Garcia Tavern\\, table for ${guests}`,
    `DESCRIPTION:Name: ${safe}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}

if (typeof module !== "undefined") module.exports = { MENU, DISHES, bill, findDishes, suggestMeal, calendarFile };
