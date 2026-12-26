import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC6ntGdnppvfM8IRhcfrPWShTWym9KnKu4",
  authDomain: "list-am-aa612.firebaseapp.com",
  projectId: "list-am-aa612",
  storageBucket: "list-am-aa612.firebasestorage.app",
  messagingSenderId: "33209366137",
  appId: "1:33209366137:web:ecfee25e64443fc3d586a8",
  measurementId: "G-DWJBDG5TQM"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
