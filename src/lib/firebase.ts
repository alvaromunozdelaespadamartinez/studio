import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Check if all required environment variables are present
const missingVars = Object.entries(firebaseConfig)
  .filter(([key, value]) => !value)
  .map(([key]) => key);

let app;

if (missingVars.length > 0) {
  console.warn(
    `Firebase is not configured. Missing environment variables: ${missingVars.join(
      ', '
    )}. Using a mock implementation.`
  );
  // Provide a mock implementation or a dummy app if Firebase is not configured
  const mockApp = {
    name: 'mock',
    options: {},
    automaticDataCollectionEnabled: false,
  };
  app = mockApp as any;
} else {
  app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
}


let auth, db;

if (app.name !== 'mock') {
    auth = getAuth(app);
    db = getFirestore(app);
} else {
    // Mock Firebase services
    auth = {
        onAuthStateChanged: (callback: (user: any) => void) => {
            console.warn("Firebase Auth is mocked. Returning a mock user.");
            setTimeout(() => callback({ uid: 'mock-user-uid', isAnonymous: true, displayName: 'Guest', email: null }), 100);
            return () => {};
        },
        signInAnonymously: () => Promise.resolve({ user: { uid: 'mock-user-uid', isAnonymous: true } }),
        signOut: () => Promise.resolve(),
    } as any;
    db = {} as any;
}


export { auth, db };
