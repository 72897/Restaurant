/**
 * Splits a bill in cents, so the parts always add up to the total.
 * 10.00 for three people is 3.34, 3.33 and 3.33.
 */
function splitBill(total, tipPercent, people) {
  if (!(total >= 0) || !(tipPercent >= 0) || !Number.isInteger(people) || people < 1) return null;
  const cents = Math.round(total * 100);
  const tip = Math.round((cents * tipPercent) / 100);
  const all = cents + tip;
  const each = Math.floor(all / people);
  const more = all - each * people; // this many people pay one cent more
  return { tip: tip / 100, total: all / 100, shares: Array.from({ length: people }, (_, i) => (each + (i < more ? 1 : 0)) / 100) };
}

if (typeof module !== "undefined") module.exports = { splitBill };
