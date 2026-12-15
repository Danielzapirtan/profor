const sheet = document.querySelector(".sheet");
const clear = document.querySelector(".clear");
const load = document.querySelector(".load");
const save = document.querySelector(".save");

let sheetInfo = ``;
sheet.value = sheetInfo;
if (!localStorage.getItem("sheet")) {
  localStorage.setItem("sheet", sheetInfo);
}

const renderSheet = () => {
  sheet.value = sheetInfo;
  sheet.setSelectionRange(sheetInfo.length, sheetInfo.length);
  sheet.scrollTop = sheet.scrollHeight;
};

const syncSheet = () => {
  if (sheet.value.startsWith(sheetInfo)) {
    sheetInfo = sheet.value;
    sheet.scrollTop = sheet.scrollHeight;
  } else {
    if (sheet.value.length < sheetInfo.length) {
      alert("Backspace is disabled!");
    }
    renderSheet();
  }
};

let composing = false;

clear.addEventListener("click", (event) => {
  event.preventDefault();
  sheetInfo = ``;
  renderSheet();
});

load.addEventListener("click", (event) => {
  event.preventDefault();
  sheetInfo = localStorage.getItem("sheet");
  renderSheet();
});

save.addEventListener("click", (event) => {
  event.preventDefault();
  sheetInfo = sheet.value;
  localStorage.setItem("sheet", sheetInfo);
});

sheet.addEventListener("keydown", (event) => {
  const key = event.key;
  if (key === "Backspace") {
    event.preventDefault();
    alert("Backspace is disabled!");
  } else if (key === "Tab") {
    event.preventDefault();
    sheetInfo += `\t`;
    renderSheet();
  } else if (!composing) {
    sheet.setSelectionRange(sheetInfo.length, sheetInfo.length);
  }
});

sheet.addEventListener("beforeinput", (event) => {
  if (event.inputType.startsWith("delete")) {
    event.preventDefault();
    if (event.inputType === "deleteContentBackward") {
      alert("Backspace is disabled!");
    }
  } else if (!composing) {
    sheet.setSelectionRange(sheetInfo.length, sheetInfo.length);
  }
});

sheet.addEventListener("compositionstart", () => {
  composing = true;
  sheet.setSelectionRange(sheetInfo.length, sheetInfo.length);
});

sheet.addEventListener("compositionend", () => {
  composing = false;
  syncSheet();
});

sheet.addEventListener("input", () => {
  if (!composing) {
    syncSheet();
  }
});

