const $ = (id) => document.getElementById(id);

/* A rising sun made of dots. */
const NS = "http://www.w3.org/2000/svg";
for (let ring = 0; ring < 15; ring++) {
  const radius = 30 + ring * 18, count = Math.round((Math.PI * radius) / 17);
  for (let i = 0; i <= count; i++) {
    const angle = Math.PI * (i / count), dot = document.createElementNS(NS, "circle");
    dot.setAttribute("cx", 300 - Math.cos(angle) * radius); dot.setAttribute("cy", 300 - Math.sin(angle) * radius); dot.setAttribute("r", (7.6 - ring * 0.44).toFixed(2));
    $("rays").append(dot);
  }
}

const MESSAGES = [
  { name: "Time", text: "The bus leaves at 7:12. Your breakfast can too.", title: "Bsissa, now in a bar", why: "Speaks to the hurry. Probably the easiest to understand, and the easiest for others to copy." },
  { name: "Memory", text: "Your grandmother’s bsissa. She would only complain about the wrapper.", title: "The taste you grew up with", why: "Speaks to home. No imported bar can say it, but it may sound old to the youngest buyers." },
  { name: "Swap", text: "Same price as your croissant. You know this one.", title: "Try one week without the croissant", why: "Speaks to a daily habit. It only works if the price is really the same, so check that first." },
];
function choose(i) {
  const m = MESSAGES[i];
  [...$("choices").children].forEach((b, n) => b.setAttribute("aria-pressed", n === i));
  $("ad-text").textContent = m.text; $("ad-title").textContent = m.title; $("reason").textContent = m.why;
}
MESSAGES.forEach((m, i) => { const b = document.createElement("button"); b.type = "button"; b.textContent = m.name; b.addEventListener("click", () => choose(i)); $("choices").append(b); });
choose(0);

const number = (n, d = 0) => n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
function simulate() {
  const inputs = [...$("budget").querySelectorAll("input")];
  inputs.forEach((i) => { i.previousElementSibling.textContent = number(+i.value, +(i.dataset.d || 0)) + i.dataset.unit; });
  const r = Launch.forecast(Object.fromEntries(inputs.map((i) => [i.name, +i.value])));
  $("verdict").textContent = r.pays ? "Yes, on the first order." : "Not on the first order.";
  $("verdict").parentElement.classList.toggle("yes", r.pays);
  $("visits").textContent = number(r.visits); $("orders").textContent = number(r.orders);
  $("per").textContent = `${number(r.perOrder, 2)} DT`; $("keep").textContent = `${number(r.keep, 2)} DT`;
  $("even").textContent = `With these prices, ${number(r.breakEven, 1)}% of visitors must order for the ads to pay for themselves.${r.pays ? "" : " Below that, the plan depends on people ordering again."}`;
}
$("budget").addEventListener("input", simulate); $("budget").addEventListener("reset", () => setTimeout(simulate)); // the sliders move just after this event
 simulate();
