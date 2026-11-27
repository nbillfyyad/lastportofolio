import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
   apiKey: "AIzaSyAKvCNwwmrlRANsuYvJEH7Z2qtBUT117G8",
  authDomain: "portofolio-c7772.firebaseapp.com",
  projectId: "portofolio-c7772",
  storageBucket: "portofolio-c7772.firebasestorage.app",
  messagingSenderId: "680905118946",
  appId: "1:680905118946:web:5f4f0e00d08b9b0ce37abb",
  measurementId: "G-ZCQQ2JBCLL"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const db = getFirestore(app);