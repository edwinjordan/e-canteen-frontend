importScripts(
	'https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js'
);
importScripts(
	'https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js'
);

const config = {
	apiKey: 'AIzaSyDj9yJRzSQDkGzbuyv2pvvVvuhk86U8KoQ',
	authDomain: 'e-canteen-4b064.firebaseapp.com',
	projectId: 'e-canteen-4b064',
	storageBucket: 'e-canteen-4b064.appspot.com',
	messagingSenderId: '156562288864',
	appId: '1:156562288864:web:529d0539e531fc9b70e085',
	// For Firebase JavaScript SDK v7.20.0 and later, `measurementId` is an optional field
	measurementId: 'G-530HWCETX5',
};

firebase.initializeApp(config);
const messaging = firebase.messaging();

// listen on background message
messaging.onBackgroundMessage(function (payload) {
	const notificationTitle = payload.notification.title;
	const notificationOptions = {
		body: payload.notification?.body,
		icon: payload.notification?.icon,
	};
	self.registration.showNotification(notificationTitle, notificationOptions);
});
