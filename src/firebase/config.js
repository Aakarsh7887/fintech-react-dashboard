import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyClpcHt8yuJES_8wYF5NfCziHBzDkGSoCI",
  authDomain: "finance-tracker-902d5.firebaseapp.com",
  projectId: "finance-tracker-902d5",
  storageBucket: "finance-tracker-902d5.firebasestorage.app",
  messagingSenderId: "887062635149",
  appId: "1:887062635149:web:7bcf0395558a8229c978c4",
  measurementId: "G-PKPLERV82C",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
