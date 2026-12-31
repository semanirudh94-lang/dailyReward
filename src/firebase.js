// Firebase Web SDK identifiers are public browser configuration, not server credentials.
// IMPORTANT: Keep this key restricted to Firebase-related APIs; never add private keys here.
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

export const publicFirebaseConfig = {
  apiKey: 'AIzaSyDlzV5R_2rhtk8Jya0Yna69kYwUoiVXaIk',
  authDomain: 'dailyrewards-91da7.firebaseapp.com',
  projectId: 'dailyrewards-91da7',
  appId: '1:432617048051:web:5aa2183544022d31027486',
};

// The default demo project works without .env.local. Opt in to overrides for staging.
const config = import.meta.env.VITE_FIREBASE_USE_CUSTOM_CONFIG === 'true' ? {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
} : publicFirebaseConfig;
export const firebaseConfigured = Object.values(config).every(v => typeof v === 'string' && v.trim() && !v.startsWith('YOUR_'));
const app = firebaseConfigured ? (getApps().length ? getApp() : initializeApp(config)) : null;
export const auth = app ? getAuth(app) : null;
export const db = app ? getFirestore(app) : null;
