import * as admin from 'firebase-admin';

// Check if the required environment variables are set
const hasFirebaseAdminConfig = 
  process.env.FIREBASE_PROJECT_ID &&
  process.env.FIREBASE_CLIENT_EMAIL &&
  process.env.FIREBASE_PRIVATE_KEY;

let db: admin.firestore.Firestore | undefined;
let auth: admin.auth.Auth | undefined;


// Initialize Firebase Admin SDK only if not already initialized and config is present
if (!admin.apps.length) {
    if (hasFirebaseAdminConfig) {
        try {
        admin.initializeApp({
            credential: admin.credential.cert({
                projectId: process.env.FIREBASE_PROJECT_ID,
                clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
                // The private key needs to have its newlines properly escaped
                privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
            }),
        });
        db = admin.firestore();
        auth = admin.auth();
        } catch (error) {
        console.error('Firebase admin initialization error:', error);
        }
    } else {
        // This warning will show in the server logs if the .env file is not set up
        console.warn(
            'Firebase Admin SDK environment variables are not set. ' +
            'Admin features will be disabled. Please set FIREBASE_PROJECT_ID, ' +
            'FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY in your .env file.'
        );
    }
} else {
    // If the app is already initialized, just get the instances.
    db = admin.firestore();
    auth = admin.auth();
}


// Export the initialized instances
export { db as adminDb, auth as adminAuth };
