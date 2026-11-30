<div align="center">

<h1>
  <img src="https://cdn.simpleicons.org/mongodb/47A248" width="32" height="32" alt="MongoDB" />
  Database POS
</h1>

### Base de datos MongoDB del Sistema de Punto de Venta

Esquema inicial, datos semilla y control de secuencias autoincrementales.

<br/>

![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)

</div>

---

## Acerca del módulo

Este directorio contiene los scripts de inicialización automática de **MongoDB** (`pos_db`) utilizados durante el despliegue con **Docker Compose**.

Al levantar el contenedor por primera vez con un volumen limpio, MongoDB ejecuta los archivos ubicados en `/docker-entrypoint-initdb.d/` para crear las colecciones, índices únicos, registros base y los contadores de identificadores numéricos.

## Estructura

```text
db/
├── init-mongo.js    # Creación de colecciones, índices, datos semilla y counters
└── README.md

```

## Colecciones e índices

| Colección | Clave única | Descripción |
| --- | --- | --- |
| `productos` | `idProducto` | Catálogo de productos, costos, precios (unitario, pieza, paquete) y estado. |
| `clientes` | `id_cliente` | Registro de clientes, cuentas y cantidades pendientes. |
| `empleados` | `id_empleado` | Personal del punto de venta y sus roles asignados. |
| `sucursales` | `id_sucursal` | Puntos de venta físicos y direcciones. |
| `ventas` | `idVenta` | Historial de operaciones con fecha, total y arreglo embebido de `detalles`. |
| `counters` | `_id` | Secuencias atómicas para generar IDs numéricos consecutivos desde el backend. |

## Contadores iniciales (`counters`)

Para mantener compatibilidad con los identificadores numéricos del frontend sin colisiones, la colección `counters` se inicializa sincronizada con los registros semilla:

| `_id` | `seq` inicial |
| --- | --- |
| `producto` | `2` |
| `cliente` | `2` |
| `empleado` | `2` |
| `sucursal` | `2` |
| `venta` | `1` |

## Ejecución y reinicio de datos

El script `init-mongo.js` **solo se ejecuta cuando el volumen de datos está vacío**.

### Levantar base de datos desde cero

```bash
docker compose up -d mongo

```

### Reiniciar esquema y volver a ejecutar el seed

> **Advertencia:** Este comando elimina los datos persistidos en el volumen de MongoDB.

```bash
docker compose down -v
docker compose up -d

```

---