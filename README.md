# Formular programare (profor)

A one-way vintage coder's form sheet — append-only, no corrections, by design, like filling in a paper coding form ("Formular programare" is the sheet's printed title). Implemented twice: as a static web page and as a native Android app. Both show a single monospace sheet with **Clear**, **Load**, and **Save** buttons. Typing only ever appends at the end — Backspace is disabled and shows a "Backspace is disabled!" warning instead of deleting.

## Web version

`index.html`, `script.js`, and `style.css` at the repository root, with no dependencies or build step. Open `index.html` in a browser, or serve the repository:

```sh
python3 -m http.server 8000
```

Then use `http://localhost:8000/`. The sheet is stored in the browser's `localStorage` under the key `sheet`: **Save** writes it, **Load** reads it back, and **Clear** empties the sheet on screen. A GitHub Actions workflow (`.github/workflows/static.yml`) deploys the static site to GitHub Pages on pushes to `main`.

## Android version

A native Java app in `android/` (package `ro.profor.formular`, compile/target SDK 35, min SDK 23, Android Gradle Plugin 8.7.3, Gradle 8.9 wrapper). The UI is built programmatically in `MainActivity.java` — there are no layout XML files. It follows the same one-way idea, including the disabled Backspace — though enforcement still differs from the web version in places (for example around hardware keyboards) — and stores the sheet in the activity's private preferences under the key `sheet`.

Build with Android Studio, or from the command line:

```sh
cd android
./gradlew assembleDebug
```

## Structure

- `index.html`, `script.js`, `style.css` — the web sheet
- `android/` — the Android app (single activity, `MainActivity.java`)
- `.github/workflows/static.yml` — GitHub Pages deployment for the web version
