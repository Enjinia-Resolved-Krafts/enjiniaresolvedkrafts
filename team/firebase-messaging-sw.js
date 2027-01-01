/* ERK Team – background notifications (Firebase Cloud Messaging). Must sit next to index.html in /team/. */
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({
  apiKey: 'AIzaSyAd-vDBU4hksGfy79uf9-txxNrIkKOY07M', authDomain: 'erk-team.firebaseapp.com', projectId: 'erk-team',
  storageBucket: 'erk-team.firebasestorage.app', messagingSenderId: '599561240742', appId: '1:599561240742:web:cb2ca06e5669915cdb3467'
});
firebase.messaging();   // shows notifications sent while the app is closed
