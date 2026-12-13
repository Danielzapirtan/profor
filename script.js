const container = document.querySelector(".container");
const sheet = document.querySelector(".sheet");

for (let row = 0; row < 24; row++) {
  const rowEl = document.createElement("div");
  rowEl.classList.add("row");
  rowEl.innerHTML = ``;
  for (let fld = 0; fld < 80; fld++) {
    const cell = document.createElement("span");
    cell.classList.add("cell");
    cell.innerHTML = ` `;
    cell.addEventListener("click", (event) => {
      document.querySelectorAll("cell").forEach(cell1 => { cell1.removeEventListener("keydown", ()); });
      const inputEl = document.createElement("input[text]");
      inputEl.addEventListener("keydown", (event) => {
        cell.innerHTML = `${event.key}`;
      });
      cell.appendChild(inputEl);
    });
    rowEl.appendChild(cell);
  }
  sheet.appendChild(rowEl);
}

