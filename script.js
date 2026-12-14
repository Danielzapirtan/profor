const sheet = document.querySelector(".sheet");
const clear = document.querySelector(".clear");
const load = document.querySelector(".load");
const save = document.querySelector(".save");

let sheetInfo = ``;
sheet.innerHTML = `${sheetInfo}`;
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
  if (key.length === 1) {
    sheetInfo += `${key}`;
  } else if (key === "Enter") {
    sheetInfo += `\n`;
  } else if (key === "Tab") {
    sheetInfo += `\t`;
  } else if (key === "Backspace") {
    alert("Backspace is disabled!");
  }
  sheet.innerHTML = `${sheetInfo}`;
  sheet.setSelectionRange(sheetInfo.length, sheetInfo.length);
  sheet.scrollTop = sheet.scrollHeight;
});

