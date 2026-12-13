const container = document.querySelector(".container");
const sheet = document.querySelector(".sheet");

for (let row = 0; row < 24; row++) {
  const rowEl = document.createElement("input[text]");
  rowEl.classList.add("row");
  sheet.appendChild(rowEl);
}

