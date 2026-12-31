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
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "YOUR_FIREBASE_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_FIREBASE_PROJECT_ID",
  storageBucket: "YOUR_FIREBASE_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_FIREBASE_APP_ID"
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
