import { initializeApp } from "firebase/app";
import { getMessaging, getToken, onMessage } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyBnmZloNza09K2oflNnTfYtavC5Ka-aSsI",
  authDomain: "riyan-crackers.firebaseapp.com",
  projectId: "riyan-crackers",
  storageBucket: "riyan-crackers.firebasestorage.app",
  messagingSenderId: "1804765603",
  appId: "1:1804765603:web:6373ae0063205a12f53216",
  measurementId: "G-FLDXPSQ16C"
};

const DEFAULT_VAPID_KEY = "BFaAAau13GT4vEbDjgyLFfQH1T1y69rtps9TOxFCrSr5dgV7JmX19R_oVlpIi3aw0VFcUn7qeCuybNXXEFBPsRQ";

const app = initializeApp(firebaseConfig);
const messaging = typeof window !== 'undefined' && 'serviceWorker' in navigator ? getMessaging(app) : null;

export const requestFirebaseToken = async (vapidKey = DEFAULT_VAPID_KEY) => {
  if (!messaging) return null;
  try {
    const currentToken = await getToken(messaging, { vapidKey });
    if (currentToken) {
      return currentToken;
    } else {
      console.log('No registration token available.');
      return null;
    }
  } catch (err) {
    console.error('An error occurred while retrieving token.', err);
    return null;
  }
};

export const onMessageListener = () =>
  new Promise((resolve) => {
    if (!messaging) return;
    onMessage(messaging, (payload) => {
      resolve(payload);
    });
  });

export { app, messaging };
