# Rabi's Label Backend (Express.js + MongoDB)

REST API service built with Node.js, Express.js, Mongoose, and JWT cookie authentication.

```bash
npm install
# Copy .env.example to .env.local (or .env) and configure MONGODB_URI + JWT_SECRET
npm run dev
```

Runs on port `4000`. Health check: `GET /api/health`. DB check: `GET /api/debug`.
