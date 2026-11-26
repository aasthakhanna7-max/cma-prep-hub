// Firebase project settings for sign-in and cloud sync.
// These values are public identifiers, not secrets; access is protected by firestore.rules.
// While this is null, the hub works without accounts and saves progress in each visitor's browser.
window.CMA_FIREBASE_CONFIG = null;
/* Replace null with the config from Firebase console → Project settings → Your apps → Web app, e.g.
window.CMA_FIREBASE_CONFIG = {
  apiKey: "...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "...",
  appId: "..."
};
*/
