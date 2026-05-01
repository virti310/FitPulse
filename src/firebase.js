import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCuGhq6rmqLqHYJacqYfcpty7AegSUukf8",
  authDomain: "fitnesstracker-f2227.firebaseapp.com",
  projectId: "fitnesstracker-f2227",
  storageBucket: "fitnesstracker-f2227.firebasestorage.app",
  messagingSenderId: "607183046763",
  appId: "1:607183046763:web:1d9244cdd3a5560630092e",
  measurementId: "G-6J6R3BJM91"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
