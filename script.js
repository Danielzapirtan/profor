const container = document.querySelector(".container");
const sheet = document.querySelector(".sheet");
const save = document.querySelector(".save");
const load = document.querySelector(".load");

let sheetInfo = ``;
if (!localStorage.getItem("sheet")) {
  localStorage.setItem("sheet", sheetInfo);
}

save.addEventListener("click", (event) => {
  event.preventDefault();
  sheetInfo = sheet.innerHTML;
  localStorage.setItem("sheet", sheetInfo);
});

load.addEventListener("click", (event) => {
  event.preventDefault();
  sheetInfo = localStorage.getItem("sheet");
  sheet.innerHTML = `${sheetInfo}`;
});

sheet.addEventListener("keydown", (event) => {
  event.preventDefault();
  const key = event.key;
  if (key.length === 1) {
    sheet.innerHTML += `${key}`;
  } else if (key == 'Enter') {
    sheet.innerHTML += `\n`;
  } else if (key == 'Tab') {
    sheet.innerHTML += `\t`;
  }
});

