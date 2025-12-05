import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyA8Hs0aKxS9IM2Z9aB-2GMIxGGAGHu4wGA",
  authDomain: "keettia-dev-jefr.firebaseapp.com",
  projectId: "keettia-dev-jefr",
  storageBucket: "keettia-dev-jefr.appspot.com",
  messagingSenderId: "594959146564",
  appId: "1:594959146564:web:e4c27514a601509a2b5358"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
