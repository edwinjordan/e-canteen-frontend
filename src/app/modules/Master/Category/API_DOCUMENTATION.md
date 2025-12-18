# Category API Documentation

## Endpoint: GET /categories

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
        }
    ],
    "page": {
        "currentPage": 1,
        "perPage": 10,
        "total": 3,
        "totalPages": 1
    }
}
```

### Response Error
```json
{
    "error": true,
    "message": "Gagal mendapatkan data",
    "data": null
}
```

## Endpoint: GET /categories/:id

### Response Success
```json
{
    "error": false,
    "message": "Berhasil mendapatkan data",
    "data": {
        "category_id": "ec33ec81-c11e-11f0-9feb-482ae3a0bcc9",
        "category_name": "Makanan Berat"
    }
}
```

## Endpoint: POST /categories

### Request Body
```json
{
    "category_name": "Makanan Berat"
}
```

### Response Success
```json
{
    "error": false,
    "message": "Berhasil menambahkan data",
    "data": {
        "category_id": "ec33ec81-c11e-11f0-9feb-482ae3a0bcc9",
        "category_name": "Makanan Berat"
    }
}
```

## Endpoint: PUT /categories/:id

### Request Body
```json
{
    "category_name": "Makanan Berat Updated"
}
```

### Response Success
```json
{
    "error": false,
    "message": "Berhasil mengupdate data",
    "data": {
        "category_id": "ec33ec81-c11e-11f0-9feb-482ae3a0bcc9",
        "category_name": "Makanan Berat Updated"
    }
}
```

## Endpoint: DELETE /categories/:id

### Response Success
```json
{
    "error": false,
    "message": "Berhasil menghapus data"
}
```
