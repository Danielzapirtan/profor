# Repository guide

## Project shape

This repository provides two implementations of the same append-only Romanian coding sheet:

- The web app is the dependency-free site at the repository root: `index.html`, `script.js`, and `style.css`.
- The native app is in `android/`; it is a single-activity Java app whose UI is constructed in `android/app/src/main/java/ro/profor/formular/MainActivity.java`.

The web app and Android app should preserve matching behavior, labels, storage semantics, colors, and append-only restrictions. The README is also the source of the basic user-facing behavior.

## Commands

### Web

There is no package manager, dependency installation, build step, or lint configuration.

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/`.

Deployments happen through `.github/workflows/static.yml`: pushes to `main` and manual workflow runs upload the repository root to GitHub Pages.

### Android

Run Gradle from the Android project:

```sh
cd android
./gradlew assembleDebug
```

To install on a connected device/emulator:

```sh
cd android
./gradlew installDebug
```

Android lint:

```sh
cd android
./gradlew lintDebug
```

The Android build requires Android SDK 35 and a configured SDK location (`ANDROID_HOME`, `ANDROID_SDK_ROOT`, or `android/local.properties` with `sdk.dir`). `android/local.properties` is ignored. The project uses Java 17-compatible tooling, Android Gradle Plugin 8.7.3, and the Gradle 8.9 wrapper.

There are currently no unit-test or instrumented-test source sets, test dependencies, or test configuration.

## Architecture and state

### Web

`index.html` provides only a container with three buttons and a `<textarea>`. `script.js` owns the in-memory sheet in `sheetInfo` and synchronizes it to the textarea by updating `sheet.innerHTML`, resetting selection to the end, and scrolling to the bottom.

Persistence uses `window.localStorage` with the key `sheet`:

- `Save` stores the current sheet.
- `Load` reads the saved sheet.
- `Clear` clears the in-memory and visible sheet but does not write to storage.

`keydown` is handled on the textarea. Printable characters, Enter, and Tab are appended manually; Backspace warns and is prevented. Keep this handler as the central append-only mechanism when changing text editing behavior.

### Android

`MainActivity` builds the entire layout with Android widgets and dp-based dimensions; there are no layout XML files. It also contains private `AppendingEditText` and `FrameLayoutWithBorder` helpers.

The private preferences file is `formular`, and the sheet key is `sheet`. `Clear`, `Load`, and `Save` map to the same operations and labels as the web app.

`AppendingEditText` is the append-only implementation. It intercepts hard-key Backspace, Tab behavior, soft keyboard text commits, composing text, and surrounding-text deletion to keep the cursor at the end and prevent deletion. Changes to editing behavior belong here rather than in the manifest or resource files.

On Android 11 and newer, `MainActivity` uses edge-to-edge window handling and applies system-bar and IME insets as padding on the root layout. Preserve this inset listener when changing layout hierarchy or keyboard behavior so the textarea remains visible above the virtual keyboard and navigation bar.

## Code conventions

- Preserve the exact visible action labels (`Clear`, `Load`, `Save`) and warning text (`Backspace is disabled!`) across both implementations.
- When changing sheet behavior, update both implementations unless a platform-only constraint requires otherwise.
- Store the sheet under the key `sheet` in both implementations: `localStorage["sheet"]` in the web app and private preferences `SHEET_KEY` in Android.
- The sheet is monospace, horizontally scrollable, and append-only. New input should remain at the end.
- Keep Android UI construction in `MainActivity` unless the project is deliberately converted away from its programmatic, single-activity structure.
- Android resources are limited to `strings.xml`, `styles.xml`, the manifest, and app icons/assets when present. No layout XML is currently used.
