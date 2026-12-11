# Rabi's Label — MERN Stack (JS & JSX)

Converted to a pure JavaScript / JSX **MERN** stack (**MongoDB + Express.js + React + Node.js**):

- `backend/` — Express.js REST API (`server.js`), Mongoose models, JWT cookie auth, and Cloudinary/base64 media helpers (`.js`).
- `frontend/` — React + Vite + React Router + Tailwind CSS storefront and admin dashboard (`.jsx` / `.js`).

## Architecture

Browser → React + Vite Frontend (port `3000`) → `/api/*` Vite proxy → Express Backend (port `4000`) → MongoDB / Cloudinary.

## Setup

Requirements: Node.js 18.17+ (Node 20 LTS recommended) and npm.

### 1. Configure & start backend

```bash
cd backend
npm install
```

Copy `backend/.env.example` to `backend/.env.local` (or `backend/.env`) and set:
- `MONGODB_URI`
- `JWT_SECRET`
- `FRONTEND_URL=http://localhost:3000`
- Optional Cloudinary credentials

Start the backend:

```bash
npm run dev
```

Backend runs at `http://localhost:4000`.
- Health check: `http://localhost:4000/api/health`
- DB connection check: `http://localhost:4000/api/debug`
- Seed default admin (`admin@rabislabel.com` / `RabiAdmin@2024`): `http://localhost:4000/api/setup`

### 2. Configure & start frontend

In another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000` (Admin login at `http://localhost:3000/admin/login`).
