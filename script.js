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
    rowEl.appendChild(cell);
    cell.addEventListener("keydown", (event), {
      event.preventDefault();
      cell.innerHTML = `${event.key}`;
    });
  }
  sheet.appendChild(rowEl);
}

