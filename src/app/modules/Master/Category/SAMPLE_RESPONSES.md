# Contoh Response API untuk Testing

## 1. GET /categories (List Categories)

### Request
```
GET http://localhost:3000/api/categories?page=1&item=10&search=&sort=
```

### Response Success
```json
{
    "error": false,
    "message": "Berhasil mendapatkan data",
    "data": [
        {
            "category_id": "ec33ec81-c11e-11f0-9feb-482ae3a0bcc9",
            "category_name": "Makanan Berat"
        },
        {
            "category_id": "fc44fc92-d22f-22f1-afec-593bf4b1cdd0",
            "category_name": "Minuman"
        },
        {
            "category_id": "ad55ad03-e33g-33g2-bgfd-604cg5c2dee1",
            "category_name": "Makanan Ringan"
        },
        {
            "category_id": "be66be14-f44h-44h3-chge-715dh6d3eef2",
            "category_name": "Dessert"
        },
        {
            "category_id": "cf77cf25-g55i-55i4-dihf-826ei7e4ffg3",
            "category_name": "Appetizer"
        }
    ],
    "page": {
        "currentPage": 1,
        "perPage": 10,
        "total": 5,
        "totalPages": 1
    }
}
```

## 2. GET /categories/:id (Detail Category)

### Request
```
GET http://localhost:3000/api/categories/ec33ec81-c11e-11f0-9feb-482ae3a0bcc9
```

### Response Success
```json
{
    "error": false,
    "message": "Berhasil mendapatkan data",
    "data": {
        "category_id": "ec33ec81-c11e-11f0-9feb-482ae3a0bcc9",
        "category_name": "Makanan Berat",
        "created_at": "2024-01-15T10:30:00.000Z",
        "updated_at": "2024-01-15T10:30:00.000Z"
    }
}
```

## 3. POST /categories (Create Category)

### Request
```
POST http://localhost:3000/api/categories
Content-Type: multipart/form-data

{
    "category_name": "Seafood"
}
```

### Response Success
```json
{
    "error": false,
    "message": "Berhasil menambahkan data",
    "data": {
        "category_id": "dg88dg36-h66j-66j5-ejkg-937fj8f5ggh4",
        "category_name": "Seafood",
        "created_at": "2024-01-16T08:45:00.000Z",
        "updated_at": "2024-01-16T08:45:00.000Z"
    }
}
```

### Response Error (Validation)
```json
{
    "error": true,
    "message": "Category name is required",
    "data": null
}
```

## 4. PUT /categories/:id (Update Category)

### Request
```
PUT http://localhost:3000/api/categories/ec33ec81-c11e-11f0-9feb-482ae3a0bcc9
Content-Type: multipart/form-data

{
    "category_name": "Makanan Berat Premium"
}
```

### Response Success
```json
{
    "error": false,
    "message": "Berhasil mengupdate data",
    "data": {
        "category_id": "ec33ec81-c11e-11f0-9feb-482ae3a0bcc9",
        "category_name": "Makanan Berat Premium",
        "created_at": "2024-01-15T10:30:00.000Z",
        "updated_at": "2024-01-16T09:15:00.000Z"
    }
}
```

### Response Error (Not Found)
```json
{
    "error": true,
    "message": "Data tidak ditemukan",
    "data": null
}
```

## 5. DELETE /categories/:id (Delete Category)

### Request
```
DELETE http://localhost:3000/api/categories/ec33ec81-c11e-11f0-9feb-482ae3a0bcc9
```

### Response Success
```json
{
    "error": false,
    "message": "Berhasil menghapus data",
    "data": null
}
```

### Response Error (Not Found)
```json
{
    "error": true,
    "message": "Data tidak ditemukan",
    "data": null
}
```

### Response Error (In Use / Foreign Key Constraint)
```json
{
    "error": true,
    "message": "Data tidak dapat dihapus karena masih digunakan",
    "data": null
}
```

## 6. GET /categories (dengan Search)

### Request
```
GET http://localhost:3000/api/categories?page=1&item=10&search=makanan
```

### Response Success
```json
{
    "error": false,
    "message": "Berhasil mendapatkan data",
    "data": [
        {
            "category_id": "ec33ec81-c11e-11f0-9feb-482ae3a0bcc9",
            "category_name": "Makanan Berat"
        },
        {
            "category_id": "ad55ad03-e33g-33g2-bgfd-604cg5c2dee1",
            "category_name": "Makanan Ringan"
        }
    ],
    "page": {
        "currentPage": 1,
        "perPage": 10,
        "total": 2,
        "totalPages": 1
    }
}
```

## 7. GET /categories (dengan Pagination)

### Request
```
GET http://localhost:3000/api/categories?page=2&item=3
```

### Response Success
```json
{
    "error": false,
    "message": "Berhasil mendapatkan data",
    "data": [
        {
            "category_id": "be66be14-f44h-44h3-chge-715dh6d3eef2",
            "category_name": "Dessert"
        },
        {
            "category_id": "cf77cf25-g55i-55i4-dihf-826ei7e4ffg3",
            "category_name": "Appetizer"
        }
    ],
    "page": {
        "currentPage": 2,
        "perPage": 3,
        "total": 5,
        "totalPages": 2
    }
}
```

## Notes untuk Backend Developer

### Query Parameters:
- `page` (optional): Current page number (default: 1)
- `item` (optional): Items per page (default: 10, max: 100)
- `search` (optional): Search keyword untuk category_name
- `sort` (optional): Sort order (asc/desc)

### Headers Required:
```
Content-Type: application/json
Authorization: Bearer {access_token}
```

### Status Codes:
- 200: Success
- 201: Created
- 400: Bad Request (validation error)
- 401: Unauthorized
- 404: Not Found
- 500: Internal Server Error

### Database Schema Suggestion:
```sql
CREATE TABLE categories (
    category_id VARCHAR(36) PRIMARY KEY,
    category_name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL
);
```
