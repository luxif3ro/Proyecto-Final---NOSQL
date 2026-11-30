// db/init-mongo.js
db = db.getSiblingDB("pos_db");

// 1. Crear colecciones explícitamente
db.createCollection("productos");
db.createCollection("clientes");
db.createCollection("empleados");
db.createCollection("sucursales");
db.createCollection("ventas");
db.createCollection("counters");

// 2. Índices únicos para evitar IDs duplicados
db.productos.createIndex({ idProducto: 1 }, { unique: true });
db.clientes.createIndex({ id_cliente: 1 }, { unique: true });
db.empleados.createIndex({ id_empleado: 1 }, { unique: true });
db.sucursales.createIndex({ id_sucursal: 1 }, { unique: true });
db.ventas.createIndex({ idVenta: 1 }, { unique: true });

// 3. Sucursales
db.sucursales.insertMany([
  {
    id_sucursal: 1,
    nombre_sucursal: "Sucursal Centro",
    direccion_sucursal: "Av. Principal 100"
  },
  {
    id_sucursal: 2,
    nombre_sucursal: "Sucursal Norte",
    direccion_sucursal: "Blvd. Industrial 450"
  }
]);

// 4. Empleados
db.empleados.insertMany([
  {
    id_empleado: 1,
    nombre_empleado: "Ana Gómez",
    rol_empleado: "Administrador"
  },
  {
    id_empleado: 2,
    nombre_empleado: "Carlos Ruiz",
    rol_empleado: "Cajero"
  }
]);

// 5. Clientes
db.clientes.insertMany([
  {
    id_cliente: 1,
    nombre_cliente: "Público General",
    cuenta_pendiente: 0,
    cantidad_pendiente: 0
  },
  {
    id_cliente: 2,
    nombre_cliente: "Abarrotes La Esquina",
    cuenta_pendiente: 250.5,
    cantidad_pendiente: 2
  }
]);

// 6. Productos (coincide con interface Producto)
db.productos.insertMany([
  {
    idProducto: 1,
    nombreProducto: "Refresco Cola 600ml",
    costo: 11,
    precioUnitario: 18,
    precioPieza: 18,
    precioPaquete: 190,
    activo: true,
    idProveedor: 1
  },
  {
    idProducto: 2,
    nombreProducto: "Galletas Chocolate 120g",
    costo: 9.5,
    precioUnitario: 15,
    precioPieza: 15,
    precioPaquete: 165,
    activo: true,
    idProveedor: 1
  }
]);

// 7. Ventas (coincide con interface Ventas + DetalleVentaGET)
db.ventas.insertMany([
  {
    idVenta: 1,
    fecha: "2026-11-28T10:30:00.000Z",
    totalFinal: 33,
    nombreCliente: "Público General",
    nombreEmpleado: "Carlos Ruiz",
    nombreSucursal: "Sucursal Centro",
    detalles: [
      {
        nombreProducto: "Refresco Cola 600ml",
        cantidad: 1,
        subTotal: 18
      },
      {
        nombreProducto: "Galletas Chocolate 120g",
        cantidad: 1,
        subTotal: 15
      }
    ]
  }
]);

// 8. Contadores (coinciden con el mayor ID de cada colección)
db.counters.insertMany([
  { _id: "producto", seq: 2 },
  { _id: "cliente", seq: 2 },
  { _id: "empleado", seq: 2 },
  { _id: "sucursal", seq: 2 },
  { _id: "venta", seq: 1 }
]);

print("Base de datos pos_db y colección counters inicializadas correctamente.");