// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDHsBeFeavB9zCUQr2Pr4hbCccwJdoO0Ms",
  authDomain: "project-02-web-app-mason-gang.firebaseapp.com",
  projectId: "project-02-web-app-mason-gang",
  storageBucket: "project-02-web-app-mason-gang.firebasestorage.app",
  messagingSenderId: "294713518106",
  appId: "1:294713518106:web:f6308ab445719f66d849a3",
  measurementId: "G-S86EW2K7Z3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);  // 👈 Needed for Firestore


