const container = document.querySelector(".container");
const sheet = document.querySelector(".sheet");
const clear = document.querySelector(".clear");
const load = document.querySelector(".load");
const save = document.querySelector(".save");

let sheetInfo = ``;
if (!localStorage.getItem("sheet")) {
  localStorage.setItem("sheet", sheetInfo);
}

clear.addEventListener("click", (event) => {
  event.preventDefault();
  sheetInfo = ``;
  sheet.innerHTML = `${sheetInfo}`;
});

load.addEventListener("click", (event) => {
  event.preventDefault();
  sheetInfo = localStorage.getItem("sheet");
  sheet.innerHTML = `${sheetInfo}`;
});

save.addEventListener("click", (event) => {
  event.preventDefault();
  sheetInfo = sheet.innerHTML;
  localStorage.setItem("sheet", sheetInfo);
});

sheet.addEventListener("keydown", (event) => {
  event.preventDefault();
  const key = event.key;
//  sheet.innerHTML = `${sheetInfo}`;
  if (key.length === 1) {
    sheet.innerHTML += `${key}`;
  } else if (key === "Enter") {
    sheet.innerHTML += `\n`;
  } else if (key === "Tab") {
    sheet.innerHTML += `\t`;
  } else if (key === "Backspace") {
    alert("Backspace is disabled!");
  }
  sheetInfo = sheet.innerHTML;
});

