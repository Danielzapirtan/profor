const sheet = document.querySelector(".sheet");
const clear = document.querySelector(".clear");
const load = document.querySelector(".load");
const save = document.querySelector(".save");

// The sheet is a plain string, rendered through the textarea's value.
// (innerHTML is the textarea's *default* value: it parses entities such
// as &amp; and stops updating the display once the value is dirty.)
let sheetInfo = ``;

// IME composition (mobile keyboards) is allowed to run natively at the
// end of the sheet and is reconciled into sheetInfo when it commits, so
// composed text is neither lost nor appended twice.
let composing = false;
let compositionBase = ``;
let lastCompositionCommit = null;

function render() {
  if (sheet.value !== sheetInfo) {
    sheet.value = sheetInfo;
  }
  sheet.setSelectionRange(sheetInfo.length, sheetInfo.length);
  sheet.scrollTop = sheet.scrollHeight;
}

function append(text) {
  sheetInfo += text;
  render();
}

function storageGet() {
  try {
    return localStorage.getItem("sheet") ?? ``;
  } catch {
    return ``;
  }
}

function storageSet(text) {
  try {
    localStorage.setItem("sheet", text);
  } catch {
    // Storage unavailable (blocked, private mode, quota): keep typing.
  }
}

try {
  if (localStorage.getItem("sheet") === null) {
    storageSet(sheetInfo);
  }
} catch {
  // Same as above: an inert sheet would be worse than an unsaved one.
}
render();

clear.addEventListener("click", (event) => {
  event.preventDefault();
  sheetInfo = ``;
  render();
});

load.addEventListener("click", (event) => {
  event.preventDefault();
  sheetInfo = storageGet();
  render();
});

save.addEventListener("click", (event) => {
  event.preventDefault();
  storageSet(sheetInfo);
});

// Enforce the one-way rule at beforeinput, the layer every input source
// passes through: physical keyboards, mobile virtual keyboards and IME
// composition, context menus, drag-and-drop, and spellcheck. (keydown
// alone misses most mobile input, which often reports
// key: "Unidentified" and delivers text via composition instead.)
sheet.addEventListener("beforeinput", (event) => {
  const type = event.inputType;

  if (type === "insertCompositionText" || event.isComposing) {
    // Let the IME compose natively at the end of the sheet;
    // compositionend reconciles the committed text into sheetInfo.
    return;
  }

  if (
    type === "insertText" ||
    type === "insertLineBreak" ||
    type === "insertParagraph"
  ) {
    event.preventDefault();
    const text =
      type === "insertText" ? (event.data ?? ``) : `\n`;
    // Some browsers follow compositionend with an insertText repeating
    // the text that composition already committed; don't append it twice.
    if (
      lastCompositionCommit &&
      text !== `` &&
      text === lastCompositionCommit.text &&
      Date.now() - lastCompositionCommit.at < 50
    ) {
      lastCompositionCommit = null;
      return;
    }
    if (text !== ``) {
      append(text);
    }
    return;
  }

  // Everything else edits history: deletions (deleteContentBackward,
  // deleteContentForward, deleteWordBackward, deleteByCut, deleteByDrag,
  // ...), block insertions (insertFromPaste, insertFromDrop,
  // insertFromYank, insertReplacementText, ...), and undo/redo
  // (historyUndo, historyRedo). A form sheet allows none of them.
  event.preventDefault();
  if (type.startsWith("delete") && type.includes("Backward")) {
    alert("Backspace is disabled!");
  }
});

sheet.addEventListener("compositionstart", () => {
  composing = true;
  compositionBase = sheetInfo;
  // Composition must start at the end of the sheet, never mid-history.
  render();
});

sheet.addEventListener("compositionend", (event) => {
  composing = false;
  if (sheet.value.startsWith(compositionBase)) {
    // The committed text is already in the value; adopt it as-is.
    const committed = sheet.value.slice(compositionBase.length);
    sheetInfo = sheet.value;
    lastCompositionCommit = committed
      ? { text: committed, at: Date.now() }
      : null;
  } else if (event.data) {
    sheetInfo = compositionBase + event.data;
    lastCompositionCommit = null;
  } else {
    sheetInfo = compositionBase;
    lastCompositionCommit = null;
  }
  render();
});

// Safety net: any native edit that slipped past beforeinput (spellcheck,
// autofill, ...) is reverted to the model instead of desyncing from it.
sheet.addEventListener("input", (event) => {
  if (!composing && !event.isComposing && sheet.value !== sheetInfo) {
    render();
  }
});

// Belt and braces for the context-menu / drag paths.
for (const type of ["cut", "paste", "drop"]) {
  sheet.addEventListener(type, (event) => {
    event.preventDefault();
  });
}

sheet.addEventListener("keydown", (event) => {
  // Shortcuts (copy, select all, reload, ...) pass through untouched;
  // cut/paste/undo are still blocked at beforeinput above.
  if (event.ctrlKey || event.metaKey || event.altKey) {
    return;
  }
  if (event.key === "Tab") {
    // Tab is sheet content, not focus navigation. It produces no
    // beforeinput, so it is handled here.
    event.preventDefault();
    append(`\t`);
  } else if (!("onbeforeinput" in sheet)) {
    // Fallback for browsers without beforeinput: the original
    // keydown-only enforcement, but rendering through value.
    if (event.key.length === 1) {
      event.preventDefault();
      append(event.key);
    } else if (event.key === "Enter") {
      event.preventDefault();
      append(`\n`);
    } else if (event.key === "Backspace") {
      event.preventDefault();
      alert("Backspace is disabled!");
    } else if (event.key === "Delete") {
      event.preventDefault();
    }
  }
  // With beforeinput available, printable keys, Enter, Backspace and
  // Delete are left alone here so the beforeinput handler above is the
  // single place that appends or blocks them (no double handling).
});
