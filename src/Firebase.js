// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";


// Import the functions you need from the SDKs you need
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDdZxvS32yYG_N6eWaQEG8r4DIPlqsW1Ts",
    authDomain: "chunavpracharsamagri2.firebaseapp.com",
    projectId: "chunavpracharsamagri2",
    storageBucket: "chunavpracharsamagri2.appspot.com",
    messagingSenderId: "364442152879",
    appId: "1:364442152879:web:ec0c32e895723cefe6c95a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Export services
const db = getFirestore(app);
const storage = getStorage(app);
const auth = getAuth(app);

export { app, analytics, db, storage, auth };