import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDj0EVYvUhjRjPUDRb1MvbjVOdMI7l2ujc",
  authDomain: "pronostic-2026-da73f.firebaseapp.com",
  projectId: "pronostic-2026-da73f",
  storageBucket: "pronostic-2026-da73f.firebasestorage.app",
  messagingSenderId: "858998833933",
  appId: "1:858998833933:web:be191b373de1f9daf32644",
  measurementId: "G-17YXRMXE4W",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
