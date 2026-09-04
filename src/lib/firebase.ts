import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  type User,
  type Auth,
} from "firebase/auth";
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  updateDoc,
  query,
  where,
  orderBy,
  Timestamp,
  type Firestore,
} from "firebase/firestore";
import { getAnalytics, isSupported as isAnalyticsSupported, type Analytics } from "firebase/analytics";
import { getMessaging, getToken, onMessage, isSupported as isMessagingSupported, type Messaging } from "firebase/messaging";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyAU6jKurdDFENfAySJOD18HwUEInAoYIvA",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "taj-re.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "taj-re",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "taj-re.firebasestorage.app",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "8787577847",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:8787577847:web:0f391c5a3bba03df07fcf2",
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || "G-FRHPNN48C4",
};

export const VAPID_KEY = process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY || "BO8pfT4EZKzof7bGmPevECF0dHw6uFLJbduip2yx51qTRuVOQ-DfCbh6XHjEx9YKUhb5_7UNmIyW5nU5mDGm3ls";

// Set up Firebase App Check debug token for test environments
if (typeof window !== "undefined") {
  const debugToken = process.env.NEXT_PUBLIC_FIREBASE_APPCHECK_DEBUG_TOKEN || "AVweKogdvTCMU0M2N8rhvhgrI4--g4zLvcBiOrtoLCxVVBxaQWj6h0A9clSne5SYFKLRMCnRWRldRzyDzl6IRzsR3o6NsJK6OP-D8Eqw7awhsM5_QFEfIUBALS5ENB3sEyVhrToLTsz8g7xTmqVAAjb4";
  if (debugToken) {
    // @ts-ignore
    self.FIREBASE_APPCHECK_DEBUG_TOKEN = debugToken;
  }
}

// Initialize Firebase (prevent duplicate initialization)
const app: FirebaseApp = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const auth: Auth = getAuth(app);
const db: Firestore = getFirestore(app);

let analytics: Analytics | null = null;
if (typeof window !== "undefined") {
  isAnalyticsSupported().then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  }).catch((err) => {
    console.warn("Analytics initialization skipped:", err);
  });
}

// Request FCM Token for Web Push Notifications
export async function requestFCMToken(): Promise<string | null> {
  if (typeof window === "undefined" || !("Notification" in window)) {
    return null;
  }

  try {
    const supported = await isMessagingSupported();
    if (!supported) return null;

    const permission = await Notification.requestPermission();
    if (permission === "granted") {
      const messaging = getMessaging(app);
      const currentToken = await getToken(messaging, {
        vapidKey: VAPID_KEY,
      });
      if (currentToken) {
        localStorage.setItem("fcm_token", currentToken);
        return currentToken;
      }
    }
  } catch (err) {
    console.warn("Error retrieving FCM Web Push token:", err);
  }

  return null;
}

// Listen for foreground push messages
export function onForegroundMessage(callback: (payload: any) => void) {
  if (typeof window === "undefined") return () => {};

  let unsubscribe = () => {};
  isMessagingSupported().then((supported) => {
    if (supported) {
      try {
        const messaging = getMessaging(app);
        unsubscribe = onMessage(messaging, callback);
      } catch (err) {
        console.warn("Error setting onMessage listener:", err);
      }
    }
  });

  return () => unsubscribe();
}

export {
  app,
  auth,
  db,
  analytics,
  GoogleAuthProvider,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  updateDoc,
  query,
  where,
  orderBy,
  Timestamp,
  type User,
};
