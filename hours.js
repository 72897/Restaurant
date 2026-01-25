// The kitchen is open from 12:00 to 22:00, on Friday and Saturday until 23:00.
const OPEN = 12;
const closesAt = (day) => (day === 5 || day === 6 ? 23 : 22);

function kitchen(now = new Date()) {
  const hour = now.getHours() + now.getMinutes() / 60;
  const close = closesAt(now.getDay());
  if (hour < OPEN) return { open: false, text: `Closed now, opens at ${OPEN}:00` };
  if (hour >= close) return { open: false, text: `Closed now, opens tomorrow at ${OPEN}:00` };
  const minutes = Math.round((close - hour) * 60);
  return { open: true, text: minutes <= 60 ? `Open, but the kitchen closes in ${minutes} minutes` : `Open now until ${close}:00` };
}

if (typeof module !== "undefined") module.exports = { kitchen };
