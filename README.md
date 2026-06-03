# 🛍️ Ecommerce — Frontend (Next.js + Tailwind CSS)

Interfaz web para gestionar productos del ecommerce. Construida con **Next.js 14 (App Router)** y **Tailwind CSS**. Consume la API REST del backend (Express + PostgreSQL).

> Parte de la **Práctica Calificada N°03** — Diseño de Aplicaciones Web Avanzado (TECSUP).
> Backend (Express + PostgreSQL): repositorio aparte.

---

## ✨ Funcionalidades

Diseño **"Palma"**: minimalista y elegante, con tipografías Newsreader + Hanken Grotesk y paleta en `oklch`. Dos vistas:

- **Tienda** (`/`) — escaparate público renderizado en el **servidor (SSR)** para mejor SEO. La grilla de productos se obtiene en el servidor y se transmite con **React Suspense (streaming)**: el hero y el resto de la página llegan al instante, y los productos se inyectan al terminar la consulta (con un esqueleto de carga mientras tanto). La interactividad puntual (chips de filtro, imágenes con fallback, newsletter) está aislada en Client Components.
- **Admin** (`/admin`) — panel de gestión: estadísticas en vivo, tabla de productos con búsqueda/filtros y formulario lateral para **crear, editar y eliminar** (CRUD completo contra la API).

---

## 🧰 Tecnologías

- Next.js 14 (App Router) + React 18
- Tailwind CSS (tokens de diseño en `tailwind.config.js` + `globals.css`)
- `next/font` (Newsreader + Hanken Grotesk)
- Fetch API hacia el backend

---

## 📂 Estructura

```
frontend/
├── app/
│   ├── layout.js              # Layout raíz + fuentes
│   ├── globals.css            # Sistema de diseño Palma (tokens, base, componentes)
│   ├── page.js                # Tienda (escaparate público)
│   └── admin/page.js          # Panel de administración (CRUD)
├── components/
│   ├── icons.js               # Iconos SVG compartidos
│   ├── store/                 # Header, Footer, ProductCard (tienda)
│   └── admin/                 # Sidebar, ProductTable, ProductFormPanel
└── lib/
    ├── api.js                 # Cliente HTTP hacia el backend
    └── format.js              # Formato de precios
```

---

## 🚀 Instalación local

Requisitos: Node.js 18+ y el **backend corriendo** (local o en Render).

```bash
git clone https://github.com/Valen89hh/practica-calificada-03-frontend.git
cd practica-calificada-03-frontend
npm install

cp .env.example .env.local   # Windows: copy .env.example .env.local
```

`.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```
> En producción, apunta a tu backend en Render: `https://practica-calificada-03-backend.onrender.com`

```bash
npm run dev
```
App en **http://localhost:3000**

---

## ☁️ Despliegue en Vercel

1. **Add New → Project** → importa este repo.
2. Variable de entorno:
   - `NEXT_PUBLIC_API_URL` = `https://practica-calificada-03-backend.onrender.com`
3. Deploy.

> Importante: una vez tengas la URL de Vercel, ponla en la variable `CORS_ORIGIN` del backend (Render) y redeploya, o el navegador bloqueará las peticiones por CORS.

URL del frontend en línea: `https://practica-calificada-03-frontend.vercel.app`
