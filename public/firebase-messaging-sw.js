// Firebase Cloud Messaging Service Worker for Taj Mahal Web Push
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyAU6jKurdDFENfAySJOD18HwUEInAoYIvA",
  authDomain: "taj-re.firebaseapp.com",
  projectId: "taj-re",
  storageBucket: "taj-re.firebasestorage.app",
  messagingSenderId: "8787577847",
  appId: "1:8787577847:web:0f391c5a3bba03df07fcf2",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(function(payload) {
  console.log('[firebase-messaging-sw.js] Received background message:', payload);
  const notificationTitle = payload.notification?.title || '👑 مطعم تاج محل | Taj Mahal';
  const notificationOptions = {
    body: payload.notification?.body || 'تم تحديث حالة طلبك!',
    icon: '/logo.png',
    badge: '/logo.png',
    vibrate: [200, 100, 200],
    data: {
      url: payload.data?.url || '/orders',
    },
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});

self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  const urlToOpen = event.notification.data?.url || '/orders';

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function(windowClients) {
      for (var i = 0; i < windowClients.length; i++) {
        var client = windowClients[i];
        if (client.url.includes('/orders') && 'focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(urlToOpen);
      }
    })
  );
});
