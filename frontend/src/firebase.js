
// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA6yJiOIoZpDGK0mmdowIt2MrWszAhJvDU",
  authDomain: "ai-interview-assistant-5f7d2.firebaseapp.com",
  projectId: "ai-interview-assistant-5f7d2",
  storageBucket: "ai-interview-assistant-5f7d2.firebasestorage.app",
  messagingSenderId: "500991139771",
  appId: "1:500991139771:web:ed1f672f9de54f7f4fae9e",
  measurementId: "G-WZT1RWSJ67"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider(); // <-- Make sure this line exists
export const db = getFirestore(app);
