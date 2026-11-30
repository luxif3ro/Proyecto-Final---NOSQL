<div align="center">

<h1>
  <img src="https://cdn.simpleicons.org/express/white" width="32" height="32" alt="Express" />
  Backend
</h1>

### API del Sistema de Punto de Venta

Servicio backend desarrollado con **NestJS** (sobre Express), **TypeScript** y **MongoDB**.

<br/>

![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)

</div>

---

## Acerca del servicio

API backend del sistema **POS (Point of Sale)** encargada de exponer los endpoints para productos, ventas, clientes, empleados y sucursales, conectándose a **MongoDB** (`pos_db`) y generando identificadores numéricos correlativos mediante la colección `counters`.

## Tecnologías

| Tecnología | Uso |
| :--- | :--- |
| <img src="https://cdn.simpleicons.org/nestjs/E0234E" width="18" height="18" alt="NestJS" /> **NestJS** | Framework backend modular |
|  <img src="https://cdn.simpleicons.org/express/white" width="18" height="18" alt="Express" /> **Express** | Motor HTTP subyacente utilizado por NestJS |
| <img src="https://cdn.simpleicons.org/typescript/3178C6" width="18" height="18" alt="TypeScript" /> **TypeScript** | Tipado estático e interfaces compartidas con el frontend |
| <img src="https://cdn.simpleicons.org/mongodb/47A248" width="18" height="18" alt="MongoDB" /> **MongoDB** | Base de datos NoSQL y control de secuencias (`counters`) |
| <img src="https://cdn.simpleicons.org/npm/CB3837" width="18" height="18" alt="npm" /> **npm** | Gestión de dependencias y scripts |

## Estructura del proyecto

```text
backend-pos/
│
├── src/
│   ├── database/        # Conexión a MongoDB y servicio de contadores
│   ├── productos/       # Módulo, controlador y servicio de productos
│   ├── app.module.ts
│   └── main.ts
│
├── Dockerfile           # Build multi-etapa para producción
├── nest-cli.json
├── package.json
└── tsconfig.json

```

## Variables de entorno

| Variable | Descripción | Ejemplo |
| --- | --- | --- |
| `PORT` | Puerto en el que escucha la API | `4000` |
| `MONGO_URI` | Cadena de conexión a MongoDB | `mongodb://admin:adminpassword@mongo:27017/pos_db?authSource=admin` |
| `DB_NAME` | Nombre de la base de datos | `pos_db` |

## Instalación y ejecución local

### 1. Instalar dependencias

```bash
npm install

```

### 2. Ejecutar en modo desarrollo

```bash
npm run start:dev

```

La API quedará disponible en [http://localhost:4000](http://localhost:4000).

### 3. Compilar y ejecutar versión de producción

```bash
npm run build
npm run start:prod

```

## Ejecución con Docker Compose

Este servicio se levanta desde el `docker-compose.yml` raíz junto con `mongo` y `frontend-pos`:

```bash
docker compose up -d --build

```

---

Desarrollado con **NestJS**, **TypeScript** y **MongoDB**