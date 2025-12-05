import * as admin from 'firebase-admin';

// TODO: Set up Firebase Admin SDK server-side configuration.
// 1. Go to your Firebase project settings > Service accounts.
// 2. Click "Generate new private key" to download a JSON file.
// 3. Set the following environment variables in your deployment environment 
//    (e.g., in a .env.local file for local development, or in your hosting provider's settings):
//    - FIREBASE_PROJECT_ID="your-project-id"
//    - FIREBASE_CLIENT_EMAIL="your-client-email"
//    - FIREBASE_PRIVATE_KEY="your-private-key"
//    Note: For FIREBASE_PRIVATE_KEY, you might need to format the newline characters correctly (e.g., replace `\n` with `\\n`).

if (!admin.apps.length) {
  try {
    // Check if the required environment variables are set before initializing
    if (process.env.FIREBASE_PROJECT_ID && process.env.FIREBASE_CLIENT_EMAIL && process.env.FIREBASE_PRIVATE_KEY) {
      admin.initializeApp({
        credential: admin.credential.cert({
          projectId: process.env.FIREBASE_PROJECT_ID,
          clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
          privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
        }),
      });
    } else {
        console.warn("Firebase Admin SDK environment variables are not set. Admin features will be disabled.");
    }
  } catch (error) {
    console.error('Firebase admin initialization error', error);
  }
}

// Conditionally export db and auth to avoid errors when not initialized
let db, auth;
if (admin.apps.length) {
    db = admin.firestore();
    auth = admin.auth();
} else {
    // Provide mock instances or handle the uninitialized case gracefully
    db = { collection: () => ({ doc: () => ({ set: () => {}, update: () => {}, delete: () => {} }) }) };
    auth = {};
}


export { db, auth };
