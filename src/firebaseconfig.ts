const publicKey = import.meta.env.VITE_FIREBASE_VAPID_KEY;
const firebaseConfig = {
	apiKey: 'AIzaSyDj9yJRzSQDkGzbuyv2pvvVvuhk86U8KoQ',
	authDomain: 'e-canteen-4b064.firebaseapp.com',
	projectId: 'e-canteen-4b064',
	storageBucket: 'e-canteen-4b064.appspot.com',
	messagingSenderId: '156562288864',
	appId: '1:156562288864:web:529d0539e531fc9b70e085',
	// For Firebase JavaScript SDK v7.20.0 and later, `measurementId` is an optional field
	measurementId: 'G-530HWCETX5',
};

export { firebaseConfig, publicKey };
