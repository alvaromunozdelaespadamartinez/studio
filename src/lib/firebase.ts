import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// =================================================================================
// CRITICAL: PASTE YOUR FIREBASE CONFIGURATION OBJECT HERE
// =================================================================================
// The error 'auth/api-key-not-valid' is happening because the project is not
// configured correctly. Please follow these steps:
//
// 1. Link a Firebase project to this workspace if you haven't already.
//
// 2. Go to your Firebase project settings:
//    - Open the Firebase Console: https://console.firebase.google.com/
//    - Select your linked project.
//    - Click the gear icon ⚙️ in the top-left and select "Project settings".
//
// 3. In the "Your apps" card, select your web app.
//
// 4. Under "SDK setup and configuration", find the 'firebaseConfig' object.
//
// 5. Copy the entire object and paste it below, completely replacing this one.
// =================================================================================
const firebaseConfig = {
  apiKey: "AIzaSyA8Hs0aKxS9IM2Z9aB-2GMIxGGAGHu4wGA",
  authDomain: "keettia-dev-jefr.firebaseapp.com",
  projectId: "keettia-dev-jefr",
  storageBucket: "keettia-dev-jefr.appspot.com",
  messagingSenderId: "594959146564",
  appId: "1:594959146564:web:e4c27514a601509a2b5358"
};

// --- DO NOT EDIT BELOW THIS LINE ---

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

const auth = getAuth(app);
const db = getFirestore(app);

// IMPORTANT: After pasting your config, you MUST restart your development server
// for the changes to take effect.
// (e.g., stop the 'npm run dev' command and run it again).

export { auth, db };
