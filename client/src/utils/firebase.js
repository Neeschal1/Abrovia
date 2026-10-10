import { initializeApp, getApps, getApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getAuth, GoogleAuthProvider, FacebookAuthProvider} from "firebase/auth";

const APIKEY = import.meta.env.VITE_FIREBASE_API_KEY;
const AUTHDOMAIN = import.meta.env.VITE_FIREBASE_AUTH_DOMAIN;
const PROJECTID = import.meta.env.VITE_FIREBASE_PROJECT_ID;
const STORAGEBUCKET = import.meta.env.VITE_FIREBASE_STORAGE_BUCKET;
const MESSAGINGSENDERID = import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID;
const APPID = import.meta.env.VITE_FIREBASE_APP_ID;
const MEASUREMENTID = import.meta.env.VITE_FIREBASE_MEASUREMENT_ID;

// Initialized lazily-safe: a missing Firebase config must never crash the
// whole app at import time. When misconfigured, `auth` stays null and the
// Google button explains instead of throwing.
let auth = null;
let googleProvider = null;
let fbProvider = null;
let firebaseError = null;

try {
  if (!APIKEY || !AUTHDOMAIN || !PROJECTID) {
    throw new Error("Missing Firebase configuration (check VITE_FIREBASE_* env vars).");
  }
  const app = getApps().length ? getApp() : initializeApp({
    apiKey: APIKEY,
    authDomain: AUTHDOMAIN,
    projectId: PROJECTID,
    storageBucket: STORAGEBUCKET,
    messagingSenderId: MESSAGINGSENDERID,
    appId: APPID,
    measurementId: MEASUREMENTID
  });
  try {
    getAnalytics(app);
  } catch {
    /* analytics unsupported here — auth still works */
  }
  auth = getAuth(app);
  googleProvider = new GoogleAuthProvider();
  fbProvider = new FacebookAuthProvider();
} catch (err) {
  firebaseError = err;
  console.error("Firebase setup failed:", err?.message || err);
}

export const isFirebaseReady = () => auth !== null && googleProvider !== null;

export { auth, googleProvider, fbProvider, firebaseError }
