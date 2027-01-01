/* ERK Team – background notifications (Firebase Cloud Messaging). Must sit next to index.html in /team/. */
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({
  apiKey: 'AIzaSyAd-vDBU4hksGfy79uf9-txxNrIkKOY07M', authDomain: 'erk-team.firebaseapp.com', projectId: 'erk-team',
  storageBucket: 'erk-team.firebasestorage.app', messagingSenderId: '599561240742', appId: '1:599561240742:web:cb2ca06e5669915cdb3467'
});
firebase.messaging();   // shows notifications sent while the app is closed

// Tapping a notification the app showed itself (while it was open): go back to the app.
self.addEventListener('notificationclick', function(e){
  var d = e.notification.data || {};
  if (d.FCM_MSG || !d.link) return;   // Firebase handles its own notifications
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function(list){
    for (var i = 0; i < list.length; i++) if (list[i].url.indexOf('/team/') >= 0 && 'focus' in list[i]) return list[i].focus();
    return clients.openWindow(d.link);
  }));
});
