# Session Order ID Implementation

## Overview
Implementasi **Session Order ID** (`temp_cart_order_id`) untuk membedakan setiap transaksi kasir yang sedang berlangsung.

## Format Session ID
```
ORDER-{USER_ID}-{TIMESTAMP}-{RANDOM}
```

**Contoh:**
```
ORDER-USER123-1700123456789-ABC7DEF
```

## Components Modified

### 1. POSContext.tsx
**Changes:**
- ✅ Tambah state `sessionOrderId`
- ✅ Generate function `generateSessionOrderId()`
- ✅ Auto-generate saat component mount
- ✅ Include di `addToCart()` request
- ✅ Include di `processCheckout()` request
- ✅ Reset (generate baru) setelah `clearCart()`
- ✅ **Filter cart items by session ID di `refreshCart()`**
- ✅ **Auto-refresh cart saat session ID berubah**

**Generate Logic:**
```typescript
const generateSessionOrderId = () => {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 9);
    const userId = localStorage.getItem('user_id') || 'guest';
    return `ORDER-${userId}-${timestamp}-${random}`.toUpperCase();
};
```

**Filter Logic:**
```typescript
const refreshCart = async () => {
    const response = await tempCartApi.getCartItems(userId);
    if (response.code === 200) {
        const allItems = response.data || [];
        // Filter items by current session order ID
        const filteredItems = allItems.filter(
            (item: CartItem) => item.temp_cart_order_id === sessionOrderId
        );
        setCartItems(filteredItems);
    }
};
```

### 2. tempCartApi.ts
**Changes:**
- ✅ Tambah optional field `temp_cart_order_id` di `addToCart()` interface

### 3. CartPanel.tsx
**Changes:**
- ✅ Display Session ID badge di header cart
- ✅ Visual identifier untuk tracking transaksi

## Lifecycle

```mermaid
graph TD
    A[User Opens POS] --> B[Generate Session ID]
    B --> C[Add Items to Cart]
    C --> D{More Items?}
    D -->|Yes| C
    D -->|No| E[Process Checkout]
    E --> F[Clear Cart]
    F --> G[Generate NEW Session ID]
    G --> H{New Transaction?}
    H -->|Yes| C
    H -->|No| I[End]
```

## Benefits

1. **Unique Transaction Tracking**
   - Setiap transaksi memiliki ID unik
   - Mudah tracking di database

2. **Multi-User Support**
   - Session ID include user_id
   - Prevent collision antar user

3. **Session Isolation**
   - Cart items di-filter berdasarkan session ID
   - Transaksi lama tidak muncul di cart baru
   - Prevent mixing items dari session berbeda

4. **Debugging & Logging**
   - Console.log include session ID
   - Easier troubleshooting

5. **Data Integrity**
   - Backend bisa filter cart items by session ID
   - Avoid mixing items dari transaksi berbeda
   - Frontend juga filter untuk extra safety

## API Integration

### Request Format (Add to Cart)
```json
{
    "temp_cart_product_varian_id": "VARIAN123",
    "temp_cart_user_id": "USER123",
    "temp_cart_qty": 2,
    "temp_cart_order_id": "ORDER-USER123-1700123456789-ABC7DEF"
}
```

### Request Format (Checkout)
```json
{
    "order_customer_id": "CUST123",
    "order_inv_number": "INV-20241117-123456",
    "order_notes": "Customer notes...",
    "temp_cart_order_id": "ORDER-USER123-1700123456789-ABC7DEF",
    ...
}
```

## Backend Requirements

Backend perlu:
1. ✅ Accept field `temp_cart_order_id` di POST `/tempcart`
2. ✅ Store `temp_cart_order_id` di temp_cart table
3. ✅ Filter cart items by `temp_cart_order_id` saat fetch
4. ✅ Include `temp_cart_order_id` di order creation

## Testing Checklist

- [ ] Session ID generated saat POS load
- [ ] Session ID displayed di CartPanel
- [ ] Session ID dikirim saat add to cart
- [ ] Session ID dikirim saat checkout
- [ ] Session ID reset setelah clear cart
- [ ] Session ID berbeda untuk setiap transaksi baru
- [ ] Multiple users memiliki session ID berbeda

## Notes

- Session ID **persistent** selama belum checkout
- Session ID **reset** otomatis setelah checkout sukses
- Session ID **unique** per user dan timestamp
- Session ID **visible** di UI untuk transparency

---

**Version:** 1.0.0  
**Last Updated:** 2024-11-17  
**Author:** GitHub Copilot
