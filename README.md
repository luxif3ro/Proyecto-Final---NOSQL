<div align="center">

<h1>
  <img src="https://cdn.simpleicons.org/mongodb/47A248" width="32" height="32" alt="MongoDB" />
  Sistema de Punto de Venta (POS)
</h1>

### Gestión de Ventas e Inventario — Proyecto Final NoSQL

Aplicación web full-stack tipo **POS (Point of Sale)** desarrollada con arquitectura desacoplada sobre **MongoDB**, **NestJS (Express)** y **Next.js (React)**.

<br/>

![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)

</div>

---

## Acerca del proyecto

Sistema web **POS (Point of Sale)** diseñado para digitalizar el registro de ventas y la administración del catálogo de productos en tiempo real mediante una base de datos orientada a documentos (**MongoDB**).

- **Autor:** Jesús Salvador García López
- **Repositorio:** [github.com/luxif3ro/Proyecto-Final---NOSQL](https://github.com/luxif3ro/Proyecto-Final---NOSQL)

## Arquitectura y módulos

El proyecto está organizado en tres componentes independientes orquestados mediante **Docker Compose**, cada uno con su propia documentación técnica:

| Módulo | Carpeta | Descripción | Documentación |
| :--- | :--- | :--- | :--- |
| <img src="https://cdn.simpleicons.org/mongodb/47A248" width="18" height="18" alt="MongoDB" /> **Base de Datos** | `bd/` | Script de inicialización, creación de colecciones, índices y carga de datos semilla en MongoDB. | [`bd/README.md`](./bd/README.md) |
| <img src="https://cdn.simpleicons.org/nestjs/E0234E" width="18" height="18" alt="NestJS" /> **Backend (API REST)** | `backend/` | Servidor API construido con Node.js, NestJS (sobre Express.js) y Mongoose para operaciones CRUD. | [`backend/README.md`](./backend/README.md) |
| <img src="https://cdn.simpleicons.org/react/61DAFB" width="18" height="18" alt="React" /> **Frontend (Web POS)** | `frontend/` | Interfaz gráfica desarrollada con Next.js, React y TypeScript para operar almacén, ventas y reportes. | [`frontend/README.md`](./frontend/README.md) |

## Funcionalidades principales

- **Almacén / Productos (CRUD):** Creación, consulta general, consulta por ID, búsqueda por nombre, actualización y eliminación de productos en MongoDB.
- **Punto de venta:** Registro de ventas con validación de estructura y almacenamiento de detalle de productos vendidos.
- **Historial y reportes:** Visualización de operaciones registradas y consulta de métricas del sistema.
- **Contenedorización completa:** Despliegue unificado de base de datos, API y frontend con un solo comando.

## Stack tecnológico

| Tecnología | Capa | Uso |
| :--- | :--- | :--- |
| <img src="https://cdn.simpleicons.org/mongodb/47A248" width="18" height="18" alt="MongoDB" /> **MongoDB** | Persistencia | Almacenamiento NoSQL orientado a documentos e índices únicos |
| <img src="https://cdn.simpleicons.org/nodedotjs/339933" width="18" height="18" alt="Node.js" /> **Node.js** | Runtime | Entorno de ejecución del servidor backend |
| <img src="https://cdn.simpleicons.org/nestjs/E0234E" width="18" height="18" alt="NestJS" /> **NestJS / Express** | Backend | Controladores REST, validación DTO, Mongoose y CORS |
| <img src="https://cdn.simpleicons.org/nextdotjs/white" width="18" height="18" alt="Next.js" /> **Next.js / React** | Frontend | Interfaz de usuario modular y consumo de API |
| <img src="https://cdn.simpleicons.org/typescript/3178C6" width="18" height="18" alt="TypeScript" /> **TypeScript** | Lenguaje | Tipado estático end-to-end en backend y frontend |
| <img src="https://cdn.simpleicons.org/docker/2496ED" width="18" height="18" alt="Docker" /> **Docker Compose** | Infraestructura | Orquestación de servicios y red interna de contenedores |

## Estructura del repositorio

```text
Proyecto-Final---NOSQL/
│
├── bd/                       # Inicialización de MongoDB y datos de prueba
│   ├── init.js
│   └── README.md
│
├── backend/                  # API REST (NestJS + Express + Mongoose)
│   ├── src/
│   ├── Dockerfile
│   ├── package.json
│   └── README.md
│
├── frontend/                 # Aplicación web (Next.js + React + TypeScript)
│   ├── actions/
│   ├── app/
│   ├── components/
│   ├── styles/
│   ├── types/
│   ├── Dockerfile
│   ├── package.json
│   └── README.md
│
├── docker-compose.yml        # Orquestación global de servicios
└── README.md                 # Documentación general del proyecto
```

## Ejecución con Docker Compose (Recomendada)

### 1. Clonar el repositorio

```bash
git clone https://github.com/luxif3ro/Proyecto-Final---NOSQL.git
cd Proyecto-Final---NOSQL
```

### 2. Construir y levantar los contenedores

```bash
docker compose up -d --build
```

### 3. Acceder a los servicios

| Servicio | URL / Puerto |
| :--- | :--- |
| **Frontend (Interfaz POS)** | [http://localhost:3000](http://localhost:3000) |
| **Backend (API REST)** | [http://localhost:4000/api](http://localhost:4000/api) |
| **MongoDB** | `localhost:27017` |

### 4. Detener los contenedores

```bash
docker compose down
```

## Ejecución local (sin Docker)

> **Nota:** Por seguridad, los archivos `.env` no se incluyen en el repositorio. Al ejecutar fuera de Docker, define las variables de entorno en tu sistema o en archivos `.env` / `.env.local`.

| Servicio | Variable | Ejemplo local |
| :--- | :--- | :--- |
| **Backend** | `MONGO_URI` / `PORT` | `mongodb://localhost:27017/pos` / `4000` |
| **Frontend** | `API_URL` | `http://localhost:4000/api` |

1. **Base de datos:** Inicia MongoDB localmente y ejecuta el script de `bd/` (ver [`bd/README.md`](./bd/README.md)).
2. **Backend:** Entra a `backend/`, instala dependencias con `npm install`, compila con `npm run build` y ejecuta `npm run start:dev`.
3. **Frontend:** Entra a `frontend/`, define `API_URL=http://localhost:4000/api`, instala dependencias con `npm install` y ejecuta `npm run dev`.

## Endpoints principales de la API

### Productos (`/api/productos`)

| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| `GET` | `/api/productos` | Lista todos los productos registrados |
| `GET` | `/api/productos/:id` | Obtiene un producto por identificador |
| `GET` | `/api/productos/buscar?nombre=...` | Busca productos por nombre |
| `POST` | `/api/productos` | Crea un nuevo producto |
| `PATCH` | `/api/productos/:id` | Actualiza un producto existente |
| `DELETE` | `/api/productos/:id` | Elimina un producto |

### Ventas (`/api/ventas`)

| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| `GET` | `/api/ventas` | Lista el historial de ventas registradas |
| `POST` | `/api/ventas` | Registra una nueva venta |
| `DELETE` | `/api/ventas/:id` | Elimina un registro de venta |

---

Desarrollado por **Jesús Salvador García López** — Proyecto Final de Bases de Datos NoSQL