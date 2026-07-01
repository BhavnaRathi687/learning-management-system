import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBFSBMM0jznLpfpzzzC-8bnuBk_hjWDIno",
  authDomain: "lms-project-5b957.firebaseapp.com",
  projectId: "lms-project-5b957",
  storageBucket: "lms-project-5b957.firebasestorage.app",
  messagingSenderId: "1098051352540",
  appId: "1:1098051352540:web:4f69d459135a9192d50119",
  measurementId: "G-2HTQT5ZV4L",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);