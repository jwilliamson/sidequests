# Side-Quest Parking Lot (GitHub Pages + Firebase Spark)

A fast, zero-build-step Progressive Web App for capturing side-quest ideas, enforcing a strict WIP cap of 1, and running a 20-minute circuit breaker across all your devices—hosted completely free on **GitHub Pages** with **Firebase Spark** real-time sync.

## Repository Layout

```text
.
├── .gitignore                      # Keeps firestore.rules (your real email) & .firebaserc out of Git
├── .firebaserc.example             # Optional Firebase CLI project alias template
├── firebase.json                   # Optional Firebase CLI config for deploying rules
├── firestore.rules.example         # Single-user email-locked (or UID-locked) Firestore security rules
├── README.md
└── docs/                           # GitHub Pages static site root
    ├── .nojekyll                   # Disables Jekyll for faster, raw static deploys
    ├── index.html                  # Complete app (instant localStorage paint + Firebase sync)
    ├── firebase-config.example.js  # Example Firebase web config with placeholders
    ├── firebase-config.js          # Active config loaded by the app (edit with your project values)
    ├── manifest.json               # PWA manifest (relative paths for subpath hosting)
    ├── sw.js                       # Service Worker (offline shell + network-first config)
    ├── icon.svg                    # Vector app icon
    ├── icon-192.png                # 192x192 PWA icon
    └── icon-512.png                # 512x512 PWA icon
```

---

## 5-Minute Deployment Guide

### 1. Create Your Firebase Project (Free Spark Tier)
1. Go to [console.firebase.google.com](https://console.firebase.google.com) → **Create a project** (you can disable Google Analytics).
2. **Enable Google Sign-In:** **Build → Authentication → Sign-in method → Google → Enable**.
3. **Create Firestore Database:** **Build → Firestore Database → Create database** → choose a nearby region (e.g., `europe-west2`) → start in **Production mode**.
4. **Register a Web App:** **Project Settings → Your apps → Web (`</>`)** → register the app and copy the `firebaseConfig` values.

### 2. Configure the App (No Personal Email in Git)
1. Paste your Firebase Web App values into `docs/firebase-config.js` (replacing all `YOUR_*` placeholders).
   - *Why is committing `docs/firebase-config.js` safe?* Firebase Web API keys identify your project to browsers; they do not grant database access. Data privacy is enforced by `firestore.rules`, and Step 5 locks the API key to your GitHub Pages domain.
2. **Do not commit your real email:** Copy `firestore.rules.example` directly into **Firebase Console → Firestore Database → Rules**, replace `your.email@gmail.com` with your Google address in **all lowercase**, and click **Publish**.
   - *(Optional CLI route:* copy `firestore.rules.example` → `firestore.rules` and `.firebaserc.example` → `.firebaserc`, edit both locally—both are gitignored—and run `firebase deploy --only firestore:rules`.)*

### 3. Push to a Public GitHub Repository & Enable Pages
```bash
git init -b main
git add .
git commit -m "Initial commit: Side-Quest Parking Lot PWA"
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```
Then on GitHub:
1. Open **Settings → Pages**.
2. Under **Build and deployment**, choose:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` and folder `/docs`
3. Click **Save**, wait ~60 seconds for your `https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPO_NAME/` URL to appear, and ensure **Enforce HTTPS** is checked.

### 4. Authorize Your GitHub Pages Domain in Firebase
1. In Firebase Console, go to **Authentication → Settings → Authorized domains**.
2. Click **Add domain** and enter `YOUR_GITHUB_USERNAME.github.io` (domain only—no `https://` and no repo path).

### 5. Restrict Your Browser API Key (Recommended)
1. Open [console.cloud.google.com](https://console.cloud.google.com), select your Firebase project, and go to **APIs & Services → Credentials**.
2. Open the auto-generated **Browser key**.
3. Under **Application restrictions**, select **Websites** and add:
   - `https://YOUR_GITHUB_USERNAME.github.io/*`
   - *(Optional for local testing:* `http://localhost:*`)*
4. Click **Save**.

### 6. Install as a PWA
Visit your live GitHub Pages URL, click **Sign in with Google**, and install it:
- **Android (Chrome):** Menu → **Add to Home screen** → **Install**
- **iOS (Safari):** Share → **Add to Home Screen**
- **macOS / Desktop:** Address-bar **Install** icon (or Safari **File → Add to Dock**)
