// firebase.js

import { initializeApp } from "firebase/app";

// Import services from correct packages
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDT4_...",
  authDomain: "artarch-faccf.firebaseapp.com",
  projectId: "artarch-faccf",
  storageBucket: "artarch-faccf.firebasestorage.app",
  messagingSenderId: "810928014709",
  appId: "1:810928014709:web:e2366554a86499bbcdbf3c",
  measurementId: "G-4SZMXEXCBD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export services
export const db = getFirestore(app);   // Firestore DB
// export const auth = getAuth(app);      // Authentication
export const storage = getStorage(app); // File Storage