import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getFirestore, doc, getDocFromServer, Firestore } from 'firebase/firestore';
import { getAuth, Auth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyA2AzlJ-TMnfEmeGeysfVdzKqC-pR-8Vvw",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "websitee-f36c1.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "websitee-f36c1",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "websitee-f36c1.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "41606450330",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:41606450330:web:e458938ef439dc56052323",
};

// Check if configuration is populated and valid
export const isFirebaseConfigured = !!(
  firebaseConfig.apiKey &&
  firebaseConfig.apiKey.trim() !== "" &&
  !firebaseConfig.apiKey.includes("YOUR_") &&
  !firebaseConfig.apiKey.includes("MY_") &&
  firebaseConfig.projectId &&
  firebaseConfig.projectId.trim() !== "" &&
  firebaseConfig.appId &&
  firebaseConfig.appId.trim() !== ""
);

let app: FirebaseApp | null = null;
let dbInstance: Firestore | null = null;
let authInstance: Auth | null = null;

if (isFirebaseConfigured) {
  try {
    app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    dbInstance = getFirestore(app);
    authInstance = getAuth(app);
  } catch (error) {
    console.error("Firebase failed to initialize:", error);
  }
}

export const db = dbInstance as Firestore;
export const auth = authInstance as Auth;

// Connection test helper
async function testConnection() {
  if (!isFirebaseConfigured || !db) {
    console.warn("Firebase is not fully configured. Please configure your environment variables in the Secrets panel.");
    return;
  }
  try {
    // Attempt a silent read to test the connection
    await getDocFromServer(doc(db, 'test_connections', 'check'));
    console.log("Firebase connected successfully!");
  } catch (error) {
    if (error instanceof Error && error.message.includes('offline')) {
      console.error("Please check your Firebase configuration or network status.", error);
    } else {
      console.log("Firebase connection response:", error);
    }
  }
}

testConnection();

