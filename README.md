# S. Vetrivel — Full-Stack Mechanical Engineering Portfolio

Full-stack portfolio web application built with **React + Vite + Tailwind CSS + Framer Motion** on the frontend and **Node.js + Express + MongoDB + Mongoose** on the backend, including a protected **Admin Dashboard** at `/admin`.

## Folder Architecture
- `src/` — React frontend (preserves the `#2B000D` / `#7C0A2A` / `#D9476D` theme)
  - `src/context/PortfolioContext.tsx` — Hydrates portfolio content from `GET /api/portfolio` with fallback defaults
  - `src/components/admin/AdminDashboard.tsx` — Protected owner dashboard at `/admin`
- `backend/` — Node.js + Express + Mongoose REST API
  - `src/models/` — `Admin`, `Profile`, `Skill`, `Education`, `Experience`, `MediaAsset`, `ContactMessage`
  - `src/controllers/` & `src/routes/` — Auth, public portfolio, admin CRUD, contact submissions, image optimization
  - `src/middleware/` — JWT `HttpOnly` cookie auth, Zod validation, NoSQL operator sanitization, rate limiters, Multer + magic-byte validation
  - `src/utils/imageService.js` — `sharp` EXIF stripping & WebP optimization with Cloudinary or MongoDB binary storage
  - `tests/api.test.js` — Full MongoDB integration tests via Node test runner + Supertest + `mongodb-memory-server`
- `vercel.json` — SPA routing rewrite for Vercel (`/admin` and `/`)
- `render.yaml` — Render Web Service blueprint for `backend/`

## Local Development Setup

### 1. Backend (`backend/`)
Copy `backend/.env.example` to `backend/.env` and set your `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` (for local testing without Atlas, set `USE_IN_MEMORY_DB=true`):
```powershell
cd backend
npm install
npm run seed
npm run dev
```

### 2. Frontend (root)
Copy `.env.example` to `.env` if using a custom API URL (defaults to `http://127.0.0.1:8000`):
```powershell
npm install
npm run dev
```
Visit:
- Public Portfolio: `http://localhost:5173/`
- Admin Dashboard: `http://localhost:5173/admin`

## Testing & Production Build
```powershell
cd backend
npm test
cd ..
npm run build
```

## Production Deployment

### 1. MongoDB Atlas
1. Create a free M0 cluster in MongoDB Atlas.
2. Create a database user and allow Render's outbound IPs (or `0.0.0.0/0` with strong credentials + TLS).
3. Copy the SRV connection string into `MONGODB_URI`.

### 2. Backend on Render
1. Deploy via `render.yaml` (Root Directory: `backend`, Build: `npm install`, Start: `npm start`, Health Check: `/api/health`).
2. Set environment variables in Render Dashboard:
   - `NODE_ENV=production`
   - `MONGODB_URI=<your MongoDB Atlas URI>`
   - `JWT_SECRET=<32+ char random secret>`
   - `ADMIN_EMAIL=<owner email>`
   - `ADMIN_PASSWORD=<strong password>`
   - `CORS_ORIGINS=https://your-vercel-domain.vercel.app`
   - `COOKIE_SECURE=true`
   - `COOKIE_SAME_SITE=none`
   - Optional Cloudinary (`CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`) for cloud-hosted portrait uploads.
3. Run `npm run seed` once in Render Shell (or auto-seeded on first boot when `ADMIN_EMAIL` / `ADMIN_PASSWORD` are set).

### 3. Frontend on Vercel
1. Import the repository into Vercel (Framework Preset: Vite, Build Command: `npm run build`, Output Directory: `dist`).
2. Set `VITE_API_URL=https://your-render-backend.onrender.com`.
3. `vercel.json` ensures `/admin` routes cleanly to the React app.
