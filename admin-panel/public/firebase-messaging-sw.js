importScripts('https://www.gstatic.com/firebasejs/10.9.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.9.0/firebase-messaging-compat.js');

const firebaseConfig = {
  apiKey: "AIzaSyBnmZloNza09K2oflNnTfYtavC5Ka-aSsI",
  authDomain: "riyan-crackers.firebaseapp.com",
  projectId: "riyan-crackers",
  storageBucket: "riyan-crackers.firebasestorage.app",
  messagingSenderId: "1804765603",
  appId: "1:1804765603:web:6373ae0063205a12f53216",
  measurementId: "G-FLDXPSQ16C"
};

firebase.initializeApp(firebaseConfig);

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log('[firebase-messaging-sw.js] Received background message ', payload);
  
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/riyan-crackers-logo.png',
    badge: '/riyan-crackers-logo.png'
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
