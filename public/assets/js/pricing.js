(function () {
  const buttons = document.querySelectorAll("[data-period]");
  if (!buttons.length) return;
  const prices = document.querySelectorAll("[data-month]");
  const notes = document.querySelectorAll("[data-year-note]");
  const setPeriod = (period) => {
    for (const button of buttons) {
      const active = button.dataset.period === period;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    }
    for (const price of prices) price.innerHTML = price.dataset[period];
    for (const note of notes) note.hidden = period !== "year";
  };
  for (const button of buttons) {
    button.addEventListener("click", () => setPeriod(button.dataset.period));
  }
})();
