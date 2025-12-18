# Menu Kasir POS - Dokumentasi

## Deskripsi
Sistem Point of Sale (POS) untuk kasir yang terintegrasi dengan sistem order dan inventory management. Dibangun berdasarkan dokumentasi ORDER.MD dengan fitur lengkap untuk mengelola transaksi penjualan.

## Struktur Folder

```
src/app/modules/Kasir/
├── POS/
│   ├── index.tsx              # Main POS component
│   ├── POSContext.tsx          # Context untuk state management
│   ├── ProductSelection.tsx    # Komponen pilih produk
│   ├── CartPanel.tsx          # Panel keranjang belanja
│   ├── CheckoutModal.tsx      # Modal checkout
│   └── style.css              # Styling untuk POS
│
├── OrderManagement/
│   ├── index.tsx              # Main order management component
│   ├── OrderList.tsx          # Daftar order
│   ├── OrderDetail.tsx        # Detail order
│   └── style.css              # Styling untuk order management
│
└── Helper/services/api/
    ├── orderApi.ts            # API service untuk order
    └── tempCartApi.ts         # API service untuk cart
```

## Fitur Utama

### 1. POS Kasir (`/kasir/pos`)
- **Product Selection**: Menampilkan daftar produk dengan varian
- **Search & Filter**: Pencarian produk dan filter berdasarkan kategori
- **Shopping Cart**: Keranjang belanja real-time dengan temp_cart
- **Quantity Management**: Tambah/kurangi jumlah item
- **Checkout**: Proses checkout dengan customer dan delivery info

#### Fitur Detail:
- ✅ Add to cart (POST /api/tempcart)
- ✅ Update cart quantity (PUT /api/tempcart/{productVarianId}/{userId})
- ✅ Remove from cart (DELETE /api/tempcart/{productVarianId}/{userId})
- ✅ Clear cart
- ✅ Checkout dan buat order (POST /api/order)
- ✅ Pilih customer
- ✅ Pilih tipe delivery (pickup/delivery)
- ✅ Pilih alamat pengiriman (untuk delivery)
- ✅ Tambah catatan order

### 2. Order Management (`/kasir/orders`)
- **Order List**: Daftar semua order dengan filter status
- **Order Detail**: Detail lengkap order termasuk items dan timeline
- **Order Processing**: Proses order dari pending ke processing
- **Order Completion**: Selesaikan order yang sedang diproses
- **Order Cancellation**: Batalkan order dengan alasan

#### Status Order:
- `1` = Completed (Selesai)
- `2` = Processing (Diproses)
- `3` = Cancelled (Dibatalkan)
- `4` = Pending (Menunggu)

#### Fitur Detail:
- ✅ View all orders (GET /api/order)
- ✅ Filter by status
- ✅ Search by invoice/customer
- ✅ View order details (GET /api/order/{orderId})
- ✅ Process order (PUT /api/kasir/order_processed/{orderId})
- ✅ Complete order (PUT /api/kasir/order_finished/{orderId})
- ✅ Cancel order (PUT /api/order_canceled/{orderId})
- ✅ Order timeline

## API Services

### OrderApi (`orderApi.ts`)
```typescript
- getOrders(status?, limit?, offset?) // Get all orders
- getOrderById(orderId) // Get order detail
- createOrder(data) // Create new order
- getOrderDetails() // Get all order details
- cancelOrder(orderId, cancelNotes) // Cancel order
- processOrder(orderId) // Process order (kasir only)
- finishOrder(orderId) // Complete order (kasir only)
```

### TempCartApi (`tempCartApi.ts`)
```typescript
- getCartItems(userId) // Get cart items
- addToCart(data) // Add item to cart
- updateCartItem(productVarianId, userId, qty) // Update quantity
- removeFromCart(productVarianId, userId) // Remove item
- clearCart(userId) // Clear all items
```

## Cara Penggunaan

### 1. Menambahkan Route
Tambahkan route berikut ke routing configuration:

```typescript
import POSKasir from './modules/Kasir/POS';
import OrderManagement from './modules/Kasir/OrderManagement';

// Di dalam routing
<Route path="/kasir/pos" element={<POSKasir />} />
<Route path="/kasir/orders" element={<OrderManagement />} />
```

### 2. Menambahkan Menu Navigation
Tambahkan menu di sidebar:

```typescript
{
  title: 'Kasir',
  icon: 'bi-calculator',
  children: [
    {
      title: 'POS',
      to: '/kasir/pos',
      icon: 'bi-cart'
    },
    {
      title: 'Order Management',
      to: '/kasir/orders',
      icon: 'bi-list-ul'
    }
  ]
}
```

### 3. Flow Penggunaan POS

#### A. Membuat Transaksi Baru
1. Buka halaman `/kasir/pos`
2. Cari dan pilih produk
3. Klik tombol + untuk menambahkan ke cart
4. Atur quantity di cart panel
5. Klik "Checkout"
6. Pilih customer
7. Pilih tipe pengiriman (pickup/delivery)
8. Jika delivery, pilih alamat
9. Tambah catatan jika perlu
10. Klik "Confirm Order"

#### B. Mengelola Order
1. Buka halaman `/kasir/orders`
2. Lihat daftar order dengan status
3. Filter order berdasarkan status (All/Pending/Processing/Completed)
4. Klik order untuk melihat detail
5. Proses order:
   - Pending → Klik "Process Order" → Processing
   - Processing → Klik "Complete Order" → Completed
   - Atau Klik "Cancel Order" untuk membatalkan

## Business Logic

### 1. Cart Flow
```
1. Customer memilih produk → Add to temp_cart
2. Update quantity atau remove item di temp_cart
3. Checkout → Create order dari temp_cart
4. Setelah order berhasil → Cart dikosongkan otomatis
```

### 2. Order Processing Flow
```
1. Order dibuat → Status: Pending (4)
2. Kasir proses order → Status: Processing (2)
3. Order selesai → Status: Completed (1)

Alternative:
- Order dapat dibatalkan → Status: Cancelled (3)
```

### 3. Invoice Generation
Format: `ORN-DDMMYY-XXX`
- ORN = Order Number prefix
- DDMMYY = Tanggal (contoh: 161125 untuk 16 November 2025)
- XXX = Nomor urut per hari (001, 002, dst.)

## Dependencies

Pastikan package berikut terinstall:
```json
{
  "react": "^18.x",
  "formik": "^2.x",
  "yup": "^1.x",
  "axios": "^1.x",
  "react-toastify": "^9.x",
  "bootstrap-icons": "^1.x"
}
```

## Environment Variables

Pastikan BASE_URL sudah dikonfigurasi di `services/utils/index.ts`:
```typescript
export const getBaseUrl = () => {
  return process.env.REACT_APP_API_BASE_URL || 'http://localhost:3000/api';
};
```

## Authorization

Semua endpoint memerlukan Bearer token:
```typescript
headers: {
  'Authorization': `Bearer ${token}`,
  'Content-Type': 'application/json'
}
```

Endpoint `/api/kasir/*` hanya dapat diakses oleh role kasir.

## Validasi

### Cart Validation:
- Quantity harus > 0
- Product varian harus tersedia (stock > 0)
- User ID harus valid

### Order Validation:
- Customer harus dipilih
- Minimal 1 item di cart
- Untuk delivery, address harus dipilih
- Cart tidak boleh kosong saat checkout

## Error Handling

Semua error ditangani dengan toast notification:
- Success: Toast hijau
- Error: Toast merah
- Warning: Toast kuning

## Styling

Menggunakan Bootstrap 5 dengan custom CSS untuk:
- Hover effects pada product cards
- Sticky cart panel
- Timeline untuk order history
- Badge untuk status
- Responsive design

## Tips Development

1. **Testing**: Test dengan berbagai status order
2. **Stock Management**: Pastikan stock produk cukup
3. **Customer Data**: Pastikan customer memiliki alamat untuk delivery
4. **Invoice**: Cek format invoice number sudah sesuai
5. **Authorization**: Pastikan token kasir valid

## Troubleshooting

### Cart tidak muncul
- Cek user_id di localStorage
- Pastikan API tempCartApi.getCartItems() berjalan

### Order gagal dibuat
- Cek validasi customer dan address
- Pastikan cart tidak kosong
- Cek network request di browser console

### Status order tidak update
- Cek role kasir di backend
- Pastikan endpoint kasir accessible
- Refresh halaman setelah update

## Contact & Support

Untuk pertanyaan atau masalah, hubungi tim development.

---

**Generated with Claude Code**
**Documentation Version: 1.0**
**Last Updated: November 2025**
