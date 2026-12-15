# Speak Flow Website

Product landing page and direct Android APK distribution site for **Speak Flow** (`com.speakflow`), a system-wide hands-free voice dictation capsule for Android 8.1+ (API 27–36).

## Project Structure

```text
Speakflow_Website/
├── index.html                  # Main semantic landing page
├── run.bat                     # Double-click launcher to start local server and open browser
├── README.md                   # Project structure and usage guide
├── scripts/
│   └── server.js               # Zero-dependency Node.js static file & APK server
├── assets/
│   ├── icons/
│   │   └── favicon.svg         # Fallback waveform SVG favicon
│   └── images/
│       ├── logo.png            # Original high-resolution Speak Flow logo (2048×2048)
│       └── logo-256.png        # Web-optimized logo icon used across the UI (256×256, ~61 KB)
├── css/
│   ├── tokens.css              # Design tokens, base reset, typography, shared buttons
│   ├── layout.css              # Sticky navbar, mobile drawer, hero layout, sections, footer
│   └── components.css          # Interactive phone capsule, capability grid, cleanup tabs, engines, install card, FAQ, modal, toast
├── js/
│   ├── demo.js                 # Interactive hero phone & floating capsule simulation
│   ├── cleanup.js              # Raw speech vs. cleaned text comparison tabs
│   └── main.js                 # Scroll reveal, mobile nav, ADB copy, FAQ accordion, APK download modal
└── downloads/
    └── app-debug.apk           # Android APK connected to all website download buttons (13.1 MB)
```

## Local Preview

Double-click `run.bat` (or run `.\run.bat` in PowerShell / Command Prompt). It starts a local static server on `http://127.0.0.1:8080` and opens the site in your default browser.

You can also pass a custom port:

```powershell
.\run.bat 3000
```

## APK Verification

- File: `downloads/app-debug.apk`
- Size: `13,721,939` bytes (`13.1 MB`)
- SHA-256: `FE107F4EAC210B62FCAED7AD58701F1D347A7507A09A355B65191F5BF3D5B584`
