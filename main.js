const KEY = "garcia-order";
const $ = (id) => document.getElementById(id);
const dollars = (value) => `$${value.toFixed(2)}`;

let order = {};
try {
  const saved = JSON.parse(localStorage.getItem(KEY)) ?? {};
  order = Object.fromEntries(DISHES.map((dish) => [dish.name, Number(saved[dish.name]) || 0]));
} catch {
  // start a new order when the saved one cannot be read
}

function make(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function add(name, by) {
  order[name] = Math.min(20, Math.max(0, (order[name] || 0) + by));
  localStorage.setItem(KEY, JSON.stringify(order));
  drawOrder();
}

function drawMenu() {
  const sections = findDishes($("search").value, Number($("max-price").value) || Infinity);
  $("menu-list").replaceChildren(
    ...sections.map((section) =>
      make(
        "section",
        { className: "card" },
        make("h3", { textContent: section.name }),
        make("p", { textContent: section.note }),
        make(
          "ul",
          {},
          ...section.dishes.map((dish) =>
            make(
              "li",
              {},
              make("strong", { textContent: dish.name }),
              make("span", { textContent: dollars(dish.price) }),
              make("em", { textContent: dish.about }),
              make("button", { type: "button", textContent: "Add", ariaLabel: `Add ${dish.name}`, onclick: () => add(dish.name, 1) })
            )
          )
        )
      )
    )
  );
  $("no-dish").hidden = sections.length > 0;
}

function drawOrder() {
  const { lines, food, tax, total } = bill(order);
  $("order-lines").replaceChildren(
    ...lines.map((line) =>
      make(
        "li",
        {},
        make("span", { textContent: `${line.amount} x ${line.name}` }),
        make("button", { type: "button", textContent: "-", ariaLabel: `One less ${line.name}`, onclick: () => add(line.name, -1) }),
        make("button", { type: "button", textContent: "+", ariaLabel: `One more ${line.name}`, onclick: () => add(line.name, 1) }),
        make("span", { textContent: dollars(line.price) })
      )
    )
  );
  $("order-total").textContent = lines.length ? `Food ${dollars(food)}, tax ${dollars(tax)}, total ${dollars(total)}` : "Nothing chosen yet.";
  $("clear").hidden = lines.length === 0;
}

$("search").addEventListener("input", drawMenu);
$("max-price").addEventListener("input", drawMenu);
$("clear").addEventListener("click", () => {
  order = {};
  localStorage.removeItem(KEY);
  drawOrder();
});

$("table-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = Object.fromEntries(new FormData(event.target));
  const start = new Date(`${form.date}T${form.time}`);
  if (start < new Date()) {
    $("table-note").textContent = "Choose a time in the future.";
    return;
  }
  const link = make("a", {
    href: URL.createObjectURL(new Blob([calendarFile({ ...form, start })], { type: "text/calendar" })),
    download: "garcia-tavern.ics",
  });
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  $("table-note").textContent = "The visit was saved as a calendar file. Please call us to confirm the table.";
});

$("menu-button").addEventListener("click", () => {
  const open = $("links").classList.toggle("open");
  $("menu-button").setAttribute("aria-expanded", open);
});
$("links").addEventListener("click", () => {
  $("links").classList.remove("open");
  $("menu-button").setAttribute("aria-expanded", false);
});

drawMenu();
drawOrder();
