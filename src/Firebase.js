// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager } from "firebase/firestore";

const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const missingFirebaseVars = Object.entries(firebaseConfig)
    .filter(([, value]) => !value)
    .map(([key]) => key);

if (missingFirebaseVars.length > 0) {
    throw new Error(
        `Missing required Firebase environment configuration (${missingFirebaseVars.join(", ")}). Check your .env file.`
    );
}

const app = initializeApp(firebaseConfig);

// Enable persistent multi-tab local Firestore cache to reduce repeat reads
const db = initializeFirestore(app, {
    localCache: persistentLocalCache({
        tabManager: persistentMultipleTabManager(),
    }),
});

let authInstancePromise = null;

/**
 * Lazily loads `firebase/auth` only when admin routes or signed uploads run,
 * keeping Firebase Auth SDK out of the public storefront initial JS bundle.
 */
async function getFirebaseAuth() {
    if (!authInstancePromise) {
        authInstancePromise = import("firebase/auth").then(({ getAuth }) => getAuth(app));
    }
    return authInstancePromise;
}

export { app, db, getFirebaseAuth };