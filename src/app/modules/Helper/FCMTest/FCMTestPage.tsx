import React, { useState, useEffect } from 'react';
import { getToken } from 'firebase/messaging';
import { messaging } from '../../../../firebase';
import { publicKey } from '../../../../firebaseconfig';
import { useAuth } from '../../auth';
import notificationApi from '../services/api/notificationApi';

const FCMTestPage: React.FC = () => {
    const { currentUser } = useAuth();
    const [fcmToken, setFcmToken] = useState<string>('');
    const [permission, setPermission] = useState<NotificationPermission>('default');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<string>('');
    const [messagingApp, setMessagingApp] = useState<any>(null);

    useEffect(() => {
        setPermission(Notification.permission);
        initializeMessaging();
    }, []);

    const initializeMessaging = async () => {
        try {
            const app = await messaging();
            setMessagingApp(app);
            console.log('✅ Messaging initialized');
        } catch (error) {
            console.error('❌ Failed to initialize messaging:', error);
            setMessage('Failed to initialize messaging: ' + (error as Error).message);
        }
    };

    const requestPermission = async () => {
        try {
            const result = await Notification.requestPermission();
            setPermission(result);
            setMessage(`Permission ${result}`);
        } catch (error) {
            setMessage('Error requesting permission: ' + (error as Error).message);
        }
    };

    const getFCMToken = async () => {
        setLoading(true);
        setMessage('');
        try {
            if (!messagingApp) {
                throw new Error('Messaging not initialized');
            }

            if (permission !== 'granted') {
                throw new Error('Notification permission not granted');
            }

            const swRegistration = await navigator.serviceWorker.ready;
            const token = await getToken(messagingApp, {
                vapidKey: publicKey,
                serviceWorkerRegistration: swRegistration,
            });

            if (token) {
                setFcmToken(token);
                setMessage('✅ Token retrieved successfully!');
                console.log('FCM Token:', token);
            } else {
                setMessage('❌ No token received');
            }
        } catch (error) {
            console.error('Error getting token:', error);
            setMessage('❌ Error: ' + (error as Error).message);
        } finally {
            setLoading(false);
        }
    };

    const saveTokenToServer = async () => {
        if (!fcmToken || !currentUser) {
            setMessage('❌ No token or user');
            return;
        }

        setLoading(true);
        try {
            const response = await notificationApi.setTokenFcm(
                currentUser.data.user_id,
                fcmToken
            );
            setMessage('✅ Token saved to server: ' + JSON.stringify(response));
        } catch (error) {
            setMessage('❌ Error saving token: ' + (error as Error).message);
        } finally {
            setLoading(false);
        }
    };

    const copyToken = () => {
        if (fcmToken) {
            navigator.clipboard.writeText(fcmToken);
            setMessage('✅ Token copied to clipboard!');
        }
    };

    return (
        <div className="container py-10">
            <div className="card">
                <div className="card-header">
                    <h3 className="card-title">FCM Test Page</h3>
                </div>
                <div className="card-body">
                    {/* Permission Status */}
                    <div className="mb-5">
                        <h4>Notification Permission</h4>
                        <div className="d-flex align-items-center gap-3">
                            <span className={`badge badge-${permission === 'granted' ? 'success' :
                                    permission === 'denied' ? 'danger' : 'warning'
                                }`}>
                                {permission.toUpperCase()}
                            </span>
                            {permission !== 'granted' && (
                                <button
                                    className="btn btn-sm btn-primary"
                                    onClick={requestPermission}
                                >
                                    Request Permission
                                </button>
                            )}
                        </div>
                    </div>

                    {/* User Info */}
                    <div className="mb-5">
                        <h4>Current User</h4>
                        <p className="mb-0">
                            User ID: <code>{currentUser?.data?.user_id || 'Not logged in'}</code>
                        </p>
                        <p className="mb-0">
                            Username: <code>{currentUser?.data?.user_name || 'N/A'}</code>
                        </p>
                    </div>

                    {/* FCM Token */}
                    <div className="mb-5">
                        <h4>FCM Token</h4>
                        <button
                            className="btn btn-primary mb-3"
                            onClick={getFCMToken}
                            disabled={loading || permission !== 'granted'}
                        >
                            {loading ? 'Loading...' : 'Get FCM Token'}
                        </button>

                        {fcmToken && (
                            <>
                                <div className="p-3 bg-light border rounded mb-3">
                                    <small className="font-monospace text-break">
                                        {fcmToken}
                                    </small>
                                </div>
                                <div className="d-flex gap-2">
                                    <button
                                        className="btn btn-sm btn-secondary"
                                        onClick={copyToken}
                                    >
                                        Copy Token
                                    </button>
                                    <button
                                        className="btn btn-sm btn-success"
                                        onClick={saveTokenToServer}
                                        disabled={loading}
                                    >
                                        Save to Server
                                    </button>
                                </div>
                            </>
                        )}
                    </div>

                    {/* Test Instructions */}
                    <div className="mb-5">
                        <h4>Test Instructions</h4>
                        <ol>
                            <li>Ensure notification permission is granted</li>
                            <li>Click "Get FCM Token" to retrieve your token</li>
                            <li>Click "Save to Server" to store the token in the database</li>
                            <li>Open a new tab and hit the test endpoint:
                                <code className="d-block my-2 p-2 bg-light">
                                    http://127.0.0.1:3000/api/fcm/test
                                </code>
                            </li>
                            <li>You should see a toast notification appear in this tab</li>
                            <li>Check the browser console for detailed logs</li>
                        </ol>
                    </div>

                    {/* Status Messages */}
                    {message && (
                        <div className={`alert ${message.includes('✅') ? 'alert-success' :
                                message.includes('❌') ? 'alert-danger' :
                                    'alert-info'
                            }`}>
                            {message}
                        </div>
                    )}

                    {/* Console Tip */}
                    <div className="alert alert-info">
                        <i className="bi bi-info-circle me-2"></i>
                        <strong>Tip:</strong> Open the browser console (F12) to see detailed FCM logs
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FCMTestPage;
