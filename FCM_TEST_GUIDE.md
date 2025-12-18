# Panduan Test FCM Notification

## Checklist Sebelum Test
- [ ] Service worker sudah ter-register
- [ ] Permission notification sudah "granted"
- [ ] FCM token sudah tersimpan di database
- [ ] Backend test endpoint berjalan di http://127.0.0.1:3000

## Langkah-Langkah Test

### 1. Buka Halaman Test FCM
```
http://localhost:5173/fcm-test
```

### 2. Request Permission (jika belum granted)
- Klik tombol "Request Permission"
- Browser akan meminta izin notifikasi
- Pastikan pilih "Allow"

### 3. Get FCM Token
- Klik "Get FCM Token"
- Token akan muncul di halaman
- Klik "Copy Token" untuk copy ke clipboard

### 4. Save Token to Server
- Klik "Save to Server"
- Pastikan response sukses

### 5. Test Notification
Buka tab baru dan hit endpoint test:
```bash
curl -X POST http://127.0.0.1:3000/api/fcm/test \
  -H "Content-Type: application/json" \
  -d '{
    "token": "YOUR_FCM_TOKEN_HERE",
    "title": "Test Notification",
    "body": "This is a test notification from the server"
  }'
```

Atau buka di browser:
```
http://127.0.0.1:3000/api/fcm/test
```

### 6. Verifikasi
**Yang Harus Terlihat:**
- ✅ Toast notification muncul di browser (karena app dalam foreground)
- ✅ Console log menampilkan message received
- ✅ Notification title dan body tampil dengan benar

**Jika App di Background/Tab Tertutup:**
- ✅ Browser notification muncul (handled by service worker)

## Troubleshooting

### Notifikasi Tidak Muncul

#### 1. Cek Permission
```javascript
// Di browser console
console.log(Notification.permission);
// Harus: "granted"
```

#### 2. Cek Service Worker
```javascript
// Di browser console
navigator.serviceWorker.getRegistrations().then(regs => {
  console.log('Service Workers:', regs);
});
```

#### 3. Cek Console Logs
Buka DevTools (F12) dan cek:
- Tab Console untuk logs FCM
- Tab Application > Service Workers untuk status SW
- Tab Application > Storage > Local Storage untuk saved tokens

#### 4. Cek Token di Database
Pastikan token yang disave match dengan token di browser

#### 5. Cek Backend Response
```bash
# Response sukses dari backend
{
  "error": false,
  "message": "FCM test notification sent successfully",
  "data": {
    "token": "...",
    "title": "Test Notification",
    "body": "This is a test notification from the server"
  }
}
```

### Error Common

| Error | Penyebab | Solusi |
|-------|----------|---------|
| Permission denied | User block notification | Reset site settings dan request ulang |
| Service worker not found | SW belum register | Reload page, cek file `firebase-messaging-sw.js` ada di public folder |
| Token null | Firebase config salah | Cek `firebaseconfig.ts` dan VAPID key |
| Message not received | Token tidak match | Get token baru dan save ulang |

## Struktur Code

### App.tsx - Foreground Messages
Handles notifikasi saat app aktif (tab terbuka):
```typescript
onMessage(messagingApp, (payload) => {
  // Show toast notification
  setShow(true);
  setNotif({
    title: payload?.notification?.title,
    message: messageText
  });
});
```

### firebase-messaging-sw.js - Background Messages
Handles notifikasi saat app tidak aktif:
```javascript
messaging.onBackgroundMessage(function (payload) {
  self.registration.showNotification(
    payload.notification.title,
    { body: payload.notification.body }
  );
});
```

## Console Logs yang Diharapkan

Saat test berhasil, di console akan muncul:
```
🔔 Starting FCM token retrieval...
✅ Notification permission granted, getting messaging instance...
✅ Messaging app initialized
✅ FCM Token received: d2yeXHikgxCvHkX...
👂 Setting up message listener...
✅ Message listener set up successfully
📨 Message received: { notification: { title: "...", body: "..." } }
✅ Using plain text message: This is a test notification from the server
✅ Notification set: { title: "Test Notification", message: "..." }
```
