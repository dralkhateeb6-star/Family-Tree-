# Android app (Capacitor wrapper) — شجرة العائلات

Wraps the repo-root `index.html` + `config.js` into the Android app **شجرة العائلات**
(`com.athargames.familytree`). `scripts/sync-web.sh` copies them into `www/` with bundled fonts;
`OfflineAssetsWebViewClient` serves the Google Fonts CSS from those copies. Firebase is still loaded
from gstatic (the app needs internet for its data anyway).

Inside the app only (`IN_APP` in index.html), two things differ from the website:
- Google sign-in uses the native Credential Manager (`@capgo/capacitor-social-login`) and hands the
  ID token to Firebase (`signInWithCredential`). Needs `GOOGLE_WEB_CLIENT_ID` in `config.js` and an
  Android app in the Firebase project with this package name and the SHA-1 of each signing key.
- "Download backup" writes the JSON to the app cache and opens the share sheet.

Back button: closes an open dialog, else goes back in the page's history, else a second press sends
the app to the background. CI: `.github/workflows/android.yml` (same as the other apps).
