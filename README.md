# 🛍️ Ecommerce — Frontend (Next.js + Tailwind CSS)

Interfaz web para gestionar productos del ecommerce. Construida con **Next.js 14 (App Router)** y **Tailwind CSS**. Consume la API REST del backend (Express + PostgreSQL).

> Parte de la **Práctica Calificada N°03** — Diseño de Aplicaciones Web Avanzado (TECSUP).
> Backend (Express + PostgreSQL): repositorio aparte.

---

## ✨ Funcionalidades

- Listado de productos en tarjetas (imagen, precio, stock)
- Crear producto (imagen automática si no se indica una)
- Editar y eliminar producto
- Manejo de estados de carga y errores

---

## 🧰 Tecnologías

- Next.js 14 (App Router) + React 18
- Tailwind CSS
- Fetch API hacia el backend

---

## 📂 Estructura

```
frontend/
├── app/
│   ├── layout.js          # Layout raíz
│   ├── page.js            # Página principal (lista + CRUD)
│   └── globals.css        # Estilos Tailwind
├── components/
│   ├── ProductForm.js     # Formulario crear/editar
│   └── ProductCard.js     # Tarjeta de producto
└── lib/api.js             # Cliente HTTP hacia el backend
```

---

## 🚀 Instalación local

Requisitos: Node.js 18+ y el **backend corriendo** (local o en Render).

```bash
git clone https://github.com/<tu-usuario>/ecommerce-frontend.git
cd ecommerce-frontend
npm install

cp .env.example .env.local   # Windows: copy .env.example .env.local
```

`.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```
> En producción, apunta a tu backend en Render: `https://<tu-api>.onrender.com`

```bash
npm run dev
```
App en **http://localhost:3000**

---

## ☁️ Despliegue en Vercel

1. **Add New → Project** → importa este repo.
2. Variable de entorno:
   - `NEXT_PUBLIC_API_URL` = `https://<tu-api>.onrender.com`
3. Deploy.

> Importante: una vez tengas la URL de Vercel, ponla en la variable `CORS_ORIGIN` del backend (Render) y redeploya, o el navegador bloqueará las peticiones por CORS.

URL del frontend en línea: `https://<completar>.vercel.app`
