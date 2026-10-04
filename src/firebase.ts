// src/firebase.ts
import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported } from 'firebase/analytics';

// Your web app's Firebase configuration (read securely from environment variables)
export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'gymrat-club.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'gymrat-club',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'gymrat-club.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '947365364658',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:947365364658:web:d49288f5017bc7baeb9aab',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-M61FB1H9GR'
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

// Initialize Analytics conditionally (only supported in browser environments)
export let analytics: any = null;
if (typeof window !== 'undefined') {
  isSupported().then(yes => {
    if (yes) {
      analytics = getAnalytics(app);
    }
  });
}
