# Thunder Client API Documentation

## Collection: Proyecto Final - NOSQL

**Base URL:** `http://localhost:4000`

### Folder: PRODUCTOS

### GET /api/productos
- **Name**: Productos


---

### POST /api/productos
- **Name**: Productos

**Request Body** (json):

```json
{
  "nombreProducto": "jitomate",
  "costo": 20,
  "precioUnitario": 25,
  "precioPieza": 0,
  "precioPaquete": 0,
  "activo": true,
  "idProveedor": 1
}
```

---

### GET /api/productos/buscar
- **Name**: por nombre
- **Query Params**:
  - `nombre`: `Refresco Cola 600ml`


---

### PATCH /api/productos/5
- **Name**: Productos

**Request Body** (json):

```json
{
  "nombreProducto": "Banana",
  "costo": 18,
  "precioUnitario": 23,
  "precioPieza": 0,
  "precioPaquete": 0,
  "activo": true,
  "idProveedor": 1
}
```

---

### DELETE /api/productos/6
- **Name**: Productos

**Request Body** (json):

```json
{
  "nombreProducto": "Banana",
  "costo": 18,
  "precioUnitario": 23,
  "precioPieza": 0,
  "precioPaquete": 0,
  "activo": true,
  "idProveedor": 1
}
```

---

### GET /api/productos/5
- **Name**: un solo producto


---

### Folder: VENTAS

### GET /api/ventas
- **Name**: Ventas


---

### POST /api/ventas
- **Name**: Ventas

**Request Body** (json):

```json
{
        "idCliente": 1,
        "idEmpleado": 1,
        "idSucursal": 1,
        "productos": [{
          "idProducto": 1,
          "cantidad": 1
        }]
}
```

---

### DELETE /api/ventas/5
- **Name**: Ventas


---

