import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getAuth, GoogleAuthProvider, FacebookAuthProvider} from "firebase/auth";

const APIKEY = import.meta.env.VITE_FIREBASE_API_KEY;
const AUTHDOMAIN = import.meta.env.VITE_FIREBASE_AUTH_DOMAIN;
const PROJECTID = import.meta.env.VITE_FIREBASE_PROJECT_ID;
const STORAGEBUCKET = import.meta.env.VITE_FIREBASE_STORAGE_BUCKET;
const MESSAGINGSENDERID = import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID;
const APPID = import.meta.env.VITE_FIREBASE_APP_ID;
const MEASUREMENTID = import.meta.env.VITE_FIREBASE_MEASUREMENT_ID;

const firebaseConfig = {
  apiKey: APIKEY,
  authDomain: AUTHDOMAIN,
  projectId: PROJECTID,
  storageBucket: STORAGEBUCKET,
  messagingSenderId: MESSAGINGSENDERID,
  appId: APPID,
  measurementId: MEASUREMENTID
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

const auth = getAuth(app)
const googleProvider = new GoogleAuthProvider();
const fbProvider = new FacebookAuthProvider();

export { auth, googleProvider, fbProvider }