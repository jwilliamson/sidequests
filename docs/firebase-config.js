// Copy this file to `docs/firebase-config.js` (or edit `docs/firebase-config.js` directly)
// and paste your Firebase Web App config from:
//   Firebase Console -> Project Settings -> Your apps -> Web app -> SDK setup and configuration
//
// NOTE FOR PUBLIC GITHUB REPOS:
// Firebase Web API keys are public client identifiers by design—not secrets.
// Access to your data is enforced by Firebase Auth + Firestore Security Rules (`firestore.rules`),
// and you should also restrict the Browser API key by HTTP referrer in Google Cloud Console
// to `https://<your-github-username>.github.io/*`.

export const firebaseConfig = {
  apiKey: "AIzaSyB96Zw-BA58ug5RwnGpDupNiTt_hgEhPFQ",
  authDomain: "sidequests-85ba1.firebaseapp.com",
  projectId: "sidequests-85ba1",
  storageBucket: "sidequests-85ba1.firebasestorage.app",
  messagingSenderId: "776106395291",
  appId: "1:776106395291:web:69b6ba9fc28ed22724683e"
};

export function isFirebaseConfigured() {
  return Boolean(
    firebaseConfig.apiKey &&
    !firebaseConfig.apiKey.startsWith("YOUR_") &&
    !firebaseConfig.apiKey.startsWith("PASTE_") &&
    firebaseConfig.projectId &&
    !firebaseConfig.projectId.startsWith("YOUR_") &&
    !firebaseConfig.projectId.startsWith("PASTE_")
  );
}
