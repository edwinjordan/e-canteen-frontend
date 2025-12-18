import React, { Suspense, useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { I18nProvider } from '../_metronic/i18n/i18nProvider';
import { LayoutProvider, LayoutSplashScreen } from '../_metronic/layout/core';
import { MasterInit } from '../_metronic/layout/MasterInit';
import { AuthInit, useAuth } from './modules/auth';
import ToastNotifFcm from './modules/Helper/Toast/ToastNotifFcm';
import { onMessage, getToken } from 'firebase/messaging';
import { publicKey } from '../firebaseconfig';
import notificationApi from './modules/Helper/services/api/notificationApi';
import { messaging } from '../firebase';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';

const App = () => {
	const { currentUser } = useAuth();
	const [show, setShow] = useState(false);
	const [notificationPermission, setNotificationPermission] =
		useState<NotificationPermission>('default');
	const [notif, setNotif] = useState<NotificationType>({
		title: '',
		message: '',
	});

	//  request permission notification browser
	if ('Notification' in window) {
		Notification.requestPermission().then((permission) => {
			setNotificationPermission(permission);
		});
	} else {
		console.log('This browser does not support notifications!');
	}

	const getTokenClient = async () => {
		try {
			console.log('🔔 Starting FCM token retrieval...');
			console.log('Permission status:', Notification.permission);

			if (Notification.permission !== 'granted') {
				console.warn('⚠️ Notification permission not granted');
				return;
			}

			console.log('✅ Notification permission granted, getting messaging instance...');
			const messagingApp = await messaging();

			if (!messagingApp) {
				console.error('❌ Messaging app not supported or failed to initialize');
				return;
			}

			console.log('✅ Messaging app initialized, checking service worker...');
			const swRegistration = await navigator.serviceWorker.ready;
			console.log('✅ Service worker ready');

			// get FCM token client
			console.log('🔑 Requesting FCM token...');
			const getFcmTokenClient = await getToken(messagingApp, {
				vapidKey: publicKey,
				serviceWorkerRegistration: swRegistration,
			});

			console.log('✅ FCM Token received:', getFcmTokenClient);

			if (currentUser && getFcmTokenClient) {
				console.log('💾 Saving token to database for user:', currentUser?.data?.user_id);
				// save token client to database
				const response = await notificationApi.setTokenFcm(
					currentUser?.data?.user_id,
					getFcmTokenClient
				);
				console.log('✅ Token saved successfully:', response);
			} else {
				if (!currentUser) {
					console.warn('⚠️ No current user found');
				}
				if (!getFcmTokenClient) {
					console.error('❌ Failed to get FCM token');
				}
			}


			// Listen to messages when your app is in the foreground
			console.log('👂 Setting up message listener...');
			console.log('📱 Messaging instance:', messagingApp);
			console.log('📱 Messaging instance type:', typeof messagingApp);
			console.log('📱 Is messaging valid:', !!messagingApp);

			try {
				const unsubscribe = onMessage(messagingApp, (payload) => {
					console.log('�🔔🔔 ===== FCM MESSAGE RECEIVED ===== 🔔🔔🔔');
					console.log('📨 Full payload:', JSON.stringify(payload, null, 2));
					console.log('📨 Payload type:', typeof payload);
					console.log('📨 Has notification?', !!payload?.notification);
					console.log('📨 Has data?', !!payload?.data);

					if (payload?.notification) {
						console.log('✅ Processing notification message');
						setShow(true);

						// Handle both JSON and plain text notification bodies
						let messageText = '';
						const notificationBody = payload?.notification?.body || '';

						try {
							// Try to parse as JSON first
							const parsedMessage = JSON.parse(notificationBody);
							messageText = parsedMessage?.message || notificationBody;
							console.log('✅ Parsed JSON message:', messageText);
						} catch (error) {
							// If parsing fails, use the body as plain text
							messageText = notificationBody;
							console.log('✅ Using plain text message:', messageText);
						}

						setNotif({
							title: payload?.notification?.title || 'Notification',
							message: messageText,
						});
						console.log('✅ Notification set:', { title: payload?.notification?.title, message: messageText });
					} else if (payload?.data) {
						console.log('⚠️ Received data-only message (not notification)');
						console.log('📦 Data payload:', payload.data);
						// Handle data-only messages
						setShow(true);
						setNotif({
							title: payload?.data?.title || 'Notification',
							message: payload?.data?.body || 'No message',
						});
						console.log('✅ Data message displayed');
					} else {
						console.log('❌ No notification or data in payload');
						setShow(false);
					}
				});
				console.log('✅ Message listener set up successfully');
				console.log('✅ Unsubscribe function:', typeof unsubscribe);
			} catch (error) {
				console.error('❌ Error setting up message listener:', error);
			}
		} catch (error) {
			console.error('❌ Error in getTokenClient:', error);
			if (error instanceof Error) {
				console.error('Error message:', error.message);
				console.error('Error stack:', error.stack);
			}
		}
	};

	useEffect(() => {
		// Only call getTokenClient if user is authenticated
		if (currentUser) {
			console.log('🔄 User authenticated, initializing FCM...');
			getTokenClient();
		} else {
			console.log('⏳ Waiting for user authentication...');
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [notificationPermission, currentUser]);

	return (
		<Suspense fallback={<LayoutSplashScreen />}>
			<I18nProvider>
				<LayoutProvider>
					<AuthInit>
						<ToastNotifFcm
							active={show}
							close={setShow}
							dataNotif={notif}
						/>
						<ToastContainer
							position="top-right"
							autoClose={3000}
							hideProgressBar={false}
							newestOnTop={false}
							closeOnClick
							rtl={false}
							pauseOnFocusLoss
							draggable
							pauseOnHover
							theme="light"
						/>
						<Outlet />
						<MasterInit />
					</AuthInit>
				</LayoutProvider>
			</I18nProvider>
		</Suspense>
	);
};

export { App };
