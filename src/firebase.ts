import { initializeApp } from 'firebase/app';
import { getMessaging, isSupported, getToken } from 'firebase/messaging';
import { firebaseConfig } from './firebaseconfig';

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);

// initialize messaging
export const messaging = async () =>
	(await isSupported()) && getMessaging(firebaseApp);

export default firebaseApp;
