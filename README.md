# Velune for Windows

Velune for Windows is a small desktop client that opens YouTube Music in its own Windows application window. It keeps sign-in data in a persistent app profile and supports playback, media permissions, and the usual Windows media keys through Chromium's media session integration.

## Requirements

- Windows 10 or 11 (64-bit)
- Node.js 20 or newer

## Run from source

```powershell
npm install
npm start
```

Sign in to your YouTube Music account in the app if you want your personal library and playlists.

## Build the Windows installer

```powershell
npm install
npm run dist:win
```

The NSIS installer is written to `dist/`. It creates Start Menu and optional desktop shortcuts and lets you choose the install folder.

## Notes

- Music playback and the YouTube Music interface are provided by YouTube Music. A Google account and network connection are required for account features and streaming.
- Velune for Windows is an independent desktop wrapper and is not affiliated with Google or YouTube.
- The Android app and its native features are not bundled into this Windows client.
