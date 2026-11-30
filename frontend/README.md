<div align="center">

<h1>
  <img src="https://cdn.simpleicons.org/react/61DAFB" width="32" height="32" alt="React" />
  Frontend
</h1>

### Sistema de Punto de Venta

Aplicación web para la gestión de ventas, productos e inventario.

<br/>

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)

</div>

---

## Acerca del proyecto

Frontend del sistema **POS (Point of Sale)**, desarrollado con **Next.js**, **React** y **TypeScript** para proporcionar una interfaz web enfocada en la administración de operaciones comerciales.

Contempla la gestión de productos, registro de ventas, consulta de historial, reportes y administración de catálogo/inventario.

## Funcionalidades

- **Almacén:** Consulta y gestión de productos.
- **Punto de venta:** Interfaz para el registro de ventas.
- **Registro:** Visualización e historial de operaciones.
- **Reportes:** Consulta de métricas, información y resultados.
- **Componentes reutilizables:** Arquitectura modular y tipada con TypeScript.

## Tecnologías

| Tecnología | Uso |
| :--- | :--- |
| <img src="https://cdn.simpleicons.org/nextdotjs/white" width="18" height="18" alt="Next.js" /> **Next.js** | Framework web sobre React |
| <img src="https://cdn.simpleicons.org/react/61DAFB" width="18" height="18" alt="React" /> **React** | Construcción de interfaces de usuario |
| <img src="https://cdn.simpleicons.org/typescript/3178C6" width="18" height="18" alt="TypeScript" /> **TypeScript** | Tipado estático e interfaces del dominio |
| <img src="https://cdn.simpleicons.org/css/1572B6" width="18" height="18" alt="CSS" /> **CSS** | Estilos y presentación |
| <img src="https://cdn.simpleicons.org/npm/CB3837" width="18" height="18" alt="npm" /> **npm** | Gestión de dependencias y scripts |

## Estructura del proyecto

```text
frontend-pos/
│
├── actions/             # Acciones de productos y ventas
│
├── app/                 # Rutas y páginas (App Router)
│   ├── almacen/
│   ├── reportes/
│   ├── layout.tsx
│   └── page.tsx
│
├── components/          # Componentes reutilizables
│   └── views/           # Vistas principales
│
├── styles/              # Estilos globales
│
├── types/               # Interfaces y tipos del POS
│
├── Dockerfile           # Imagen para ejecutar el build ya compilado
├── package.json
└── tsconfig.json
```

## Variables de entorno

| Variable | Descripción | Ejemplo |
| --- | --- | --- |
| `API_URL` | URL base del backend en tiempo de ejecución | `http://backend-pos:4000/api` |

## Instalación y ejecución local

### 1. Clonar el repositorio

```bash
git clone URL_DEL_REPOSITORIO

```

### 2. Acceder al proyecto

```bash
cd frontend-pos

```

### 3. Instalar dependencias

```bash
npm install

```

### 4. Iniciar servidor de desarrollo

```bash
npm run dev

```

Abrir en el navegador: [http://localhost:3000](http://localhost:3000)

## Compilación y ejecución en producción

Generar la versión de producción:

```bash
npm run build

```

Ejecutar la aplicación compilada:

```bash
npm run start

```

## Ejecución con Docker Compose

Este servicio forma parte del `docker-compose.yml` general junto con `mongo` y el backend:

```bash
docker compose up -d --build

```

## Estado del proyecto

Actualmente en desarrollo. Las funcionalidades, rutas y contratos con el backend pueden estar sujetos a cambios.

---

Desarrollado con **Next.js** y **TypeScript**