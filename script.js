// Tip & Split Calculator — plain JavaScript, no dependencies.

const billInput = document.getElementById("bill");
const customTip = document.getElementById("customTip");
const peopleInput = document.getElementById("people");
const tipGrid = document.getElementById("tipGrid");
const tipButtons = [...document.querySelectorAll(".tip-btn")];

const tipTotalEl = document.getElementById("tipTotal");
const grandTotalEl = document.getElementById("grandTotal");
const perPersonEl = document.getElementById("perPerson");
const peopleCountEl = document.getElementById("peopleCount");

const minusBtn = document.getElementById("minus");
const plusBtn = document.getElementById("plus");
const resetBtn = document.getElementById("reset");

const money = (n) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD" });

// Returns the active tip percentage. A custom value, if present, wins.
function getTipPercent() {
  const custom = parseFloat(customTip.value);
  if (!Number.isNaN(custom) && custom >= 0) return custom;
  const active = tipButtons.find((b) => b.classList.contains("is-active"));
  return active ? parseFloat(active.dataset.tip) : 0;
}

function calculate() {
  const bill = Math.max(parseFloat(billInput.value) || 0, 0);
  const people = Math.max(parseInt(peopleInput.value, 10) || 1, 1);
  const tipPercent = getTipPercent();

  const tipTotal = bill * (tipPercent / 100);
  const grandTotal = bill + tipTotal;
  const perPerson = grandTotal / people;

  tipTotalEl.textContent = money(tipTotal);
  grandTotalEl.textContent = money(grandTotal);
  perPersonEl.textContent = money(perPerson);
  peopleCountEl.textContent = people;
}

// Tip preset buttons
tipGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".tip-btn");
  if (!btn) return;
  tipButtons.forEach((b) => b.classList.remove("is-active"));
  btn.classList.add("is-active");
  customTip.value = "";
  calculate();
});

// Typing a custom tip clears the preset selection
customTip.addEventListener("input", () => {
  if (customTip.value !== "") {
    tipButtons.forEach((b) => b.classList.remove("is-active"));
  }
  calculate();
});

// People stepper
function setPeople(n) {
  peopleInput.value = Math.max(n, 1);
  calculate();
}
minusBtn.addEventListener("click", () =>
  setPeople((parseInt(peopleInput.value, 10) || 1) - 1)
);
plusBtn.addEventListener("click", () =>
  setPeople((parseInt(peopleInput.value, 10) || 1) + 1)
);

billInput.addEventListener("input", calculate);
peopleInput.addEventListener("input", calculate);

resetBtn.addEventListener("click", () => {
  billInput.value = "";
  customTip.value = "";
  peopleInput.value = 1;
  tipButtons.forEach((b) => b.classList.remove("is-active"));
  document.querySelector('.tip-btn[data-tip="15"]').classList.add("is-active");
  calculate();
});

calculate();
