// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import {signInWithEmailAndPassword } from "firebase/auth";



// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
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
export const auth = getAuth(app);

