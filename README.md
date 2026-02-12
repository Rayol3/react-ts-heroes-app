# React + TypeScript + Vite Heroes App

Esta aplicación es un buscador de superhéroes de Marvel y DC, con funcionalidades de búsqueda y autenticación simulada.

## Características

- Listado de Héroes por editorial (DC y Marvel).
- Pantalla de Héroe individual con detalles.
- Búsqueda de Héroes.
- Login y Logout (simulado con Context API).
- Rutas protegidas y públicas.

## Pasos para levantar el proyecto en desarrollo

Sigue estos pasos para configurar y ejecutar la aplicación en tu entorno local.

### 1. Clonar el repositorio

```bash
git clone <url-del-repositorio>
cd react-ts-heroes-app
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Renombra el archivo `.env.template` a `.env` y configura las variables necesarias.

```bash
cp .env.template .env
```
Contenido de `.env`:
```
VITE_API_URL=http://localhost:3000
```

### 4. Levantar el Backend (JSON Server)

Este proyecto utiliza `json-server` para simular una API REST. Es necesario ejecutarlo en una terminal aparte para servir los datos y las imágenes.

```bash
npm run backend
```
> El servidor correrá en `http://localhost:3000`

### 5. Levantar el Frontend (Vite)

En otra terminal, ejecuta la aplicación de React:

```bash
npm run dev
```
> La aplicación correrá en `http://localhost:5173`

---
**Nota:** Asegúrate de tener ambos procesos (`npm run backend` y `npm run dev`) corriendo simultáneamente para que la aplicación funcione correctamente.
