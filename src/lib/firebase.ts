// src/lib/firebase.ts

import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';

// 1. Definición de la Configuración de Firebase
// Usamos process.env con el prefijo NEXT_PUBLIC_ para cargar las variables del .env.local
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

let app: FirebaseApp;
let auth: Auth;
let db: Firestore;

// 2. Patrón Singleton: Prevenir la inicialización duplicada (soluciona muchos errores de login)
if (!getApps().length) {
  // Si no hay aplicaciones inicializadas, inicializa la nuestra
  app = initializeApp(firebaseConfig);
} else {
  // Si ya existe, obtiene la instancia existente
  app = getApp();
}

// 3. Inicialización de Servicios
// Obtiene las instancias de Auth y Firestore para que puedan ser exportadas y usadas
auth = getAuth(app);
db = getFirestore(app);

// Exporta los servicios para usarlos en el resto de la aplicación (e.g., en los componentes de login)
export { app, auth, db };