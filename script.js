const container = document.querySelector(".container");
const sheet = document.querySelector(".sheet");
const save = document.querySelector(".save");

let sheetInfo;

save.addEventListener("click", (event) => {
  event.preventDefault();
  sheetInfo = sheet.innerHTML;
});

