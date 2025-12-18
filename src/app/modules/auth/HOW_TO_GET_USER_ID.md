# How to Get User ID After Login

The issue was that `user_id` was returning `null` because only the auth token was being saved to localStorage, not the full user data.

## Solution Implemented

I've updated the authentication system to save user data to localStorage.

## How to Access User ID

### Method 1: Using useAuth Hook (Recommended)

```tsx
import { useAuth } from './modules/auth/core/Auth';

function YourComponent() {
  const { currentUser } = useAuth();

  // Access user_id
  const userId = currentUser?.data?.user_id;
  const userName = currentUser?.data?.user_name;
  const userEmail = currentUser?.data?.user_email;

  console.log('User ID:', userId);

  return (
    <div>
      <p>User ID: {userId}</p>
      <p>User Name: {userName}</p>
    </div>
  );
}
```

### Method 2: Directly from localStorage

```tsx
import { getUser } from './modules/auth/core/AuthHelpers';

function YourComponent() {
  const user = getUser();

  // Access user_id
  const userId = user?.data?.user_id;

  console.log('User ID from localStorage:', userId);
}
```

### Method 3: Raw localStorage Access

```tsx
function YourComponent() {
  const userString = localStorage.getItem('kt-user-react-v');

  if (userString) {
    const user = JSON.parse(userString);
    const userId = user?.data?.user_id;
    console.log('User ID:', userId);
  }
}
```

## User Data Structure

The user object stored in localStorage has this structure:

```typescript
{
  error: boolean;
  message: string;
  data: {
    has_access_cashier: number;
    pegawai: {
      pegawai_code: string;
      pegawai_gender: string;
      pegawai_id: string;
      pegawai_name: string;
      pegawai_phonenumber: string;
    };
    user_email: string;
    user_id: string;      // <- This is what you need
    user_name: string;
  };
}
```

## Changes Made

1. **AuthHelpers.ts**: Added `getUser()`, `setUser()`, and `removeUser()` functions
2. **Auth.tsx**:
   - Modified `AuthProvider` to load user from localStorage on init
   - Added `saveCurrentUser()` function that saves to both state and localStorage
   - Updated `logout()` to clear user data from localStorage
   - Updated `AuthInit` to save user data after fetching
3. User data is now persisted in localStorage with key `'kt-user-react-v'`

## Testing

After login, you can check localStorage in your browser's DevTools:
- Application tab → Local Storage → your domain
- Look for key: `kt-user-react-v`
- You should see the full user object with `user_id` inside
