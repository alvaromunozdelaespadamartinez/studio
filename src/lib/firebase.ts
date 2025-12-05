import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// =================================================================================
// PASTE YOUR FIREBASE CONFIGURATION OBJECT HERE
//
// 1. Go to your Firebase project settings (click the gear icon ⚙️ in the console).
// 2. In the "Your apps" card, select your web app.
// 3. Under "SDK setup and configuration", find the 'firebaseConfig' object.
// 4. Copy the entire object and paste it below, completely replacing the placeholder.
// =================================================================================
const firebaseConfig = {
  apiKey: "PASTE_YOUR_API_KEY_HERE",
  authDomain: "PASTE_YOUR_AUTH_DOMAIN_HERE",
  projectId: "PASTE_YOUR_PROJECT_ID_HERE",
  storageBucket: "PASTE_YOUR_STORAGE_BUCKET_HERE",
  messagingSenderId: "PASTE_YOUR_MESSAGING_SENDER_ID_HERE",
  appId: "PASTE_YOUR_APP_ID_HERE",
};

// --- DO NOT EDIT BELOW THIS LINE ---

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
