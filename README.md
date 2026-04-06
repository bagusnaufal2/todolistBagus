# To-Do List Harian (React + Express + Supabase)

Website to-do list harian dengan fitur auth, CRUD task, status selesai, filter status/prioritas, deadline, dan dashboard ringkas.

## Tech Stack

- Frontend: React.js (functional component, Vite, React Router, Axios)
- Backend: Node.js + Express.js (REST API)
- Database/Auth: Supabase (Auth + Postgres table `tasks`)

## Struktur Folder

```txt
todolist/
├─ backend/
│  ├─ src/
│  │  ├─ config/
│  │  ├─ controllers/
│  │  ├─ middleware/
│  │  ├─ routes/
│  │  ├─ utils/
│  │  ├─ validations/
│  │  ├─ app.js
│  │  └─ server.js
│  └─ .env.example
├─ frontend/
│  ├─ src/
│  │  ├─ api/
│  │  ├─ components/
│  │  ├─ context/
│  │  ├─ pages/
│  │  ├─ styles/
│  │  ├─ utils/
│  │  ├─ App.jsx
│  │  └─ main.jsx
│  └─ .env.example
└─ supabase/
   └─ schema.sql
```

## Fitur Utama

- Register dan login user
- Tambah, edit, hapus task
- Tandai task selesai/belum selesai
- Filter task berdasarkan status dan prioritas
- Deadline task
- Dashboard sederhana (summary + upcoming deadline)
- Desain modern, minimalis, responsif

## Setup Supabase

1. Buat project Supabase.
2. Buka SQL Editor, jalankan file `supabase/schema.sql`.
3. Ambil:
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`

## Setup Environment

1. Backend:
   - Copy `backend/.env.example` menjadi `backend/.env`
   - Isi semua value Supabase
2. Frontend:
   - Copy `frontend/.env.example` menjadi `frontend/.env`
   - Atur `VITE_API_BASE_URL` (default local: `http://localhost:4000/api`)

## Run Local

Dari root project:

```bash
npm install
npm run dev
```

Aplikasi:

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:4000/api`

## Endpoint REST API

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/auth/logout`

### Tasks
- `GET /api/tasks?status=pending|completed&priority=low|medium|high`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `PATCH /api/tasks/:id/toggle`
- `DELETE /api/tasks/:id`

### Dashboard
- `GET /api/dashboard`

## Deploy ke GitHub

```bash
git init
git add .
git commit -m "feat: daily todo list app"
git branch -M main
git remote add origin https://github.com/<username>/<repo>.git
git push -u origin main
```

## Deploy Public ke Vercel

### Opsi A (Disarankan): Frontend di Vercel, Backend di Render/Railway

Karena backend ini Express server terpisah, alur paling aman:

1. Deploy backend (`backend/`) ke Render atau Railway.
2. Ambil URL backend (contoh: `https://todo-api.onrender.com/api`).
3. Deploy frontend (`frontend/`) ke Vercel.
4. Set env di Vercel:
   - `VITE_API_BASE_URL=https://todo-api.onrender.com/api`

### Opsi B: Full di Vercel (perlu adaptasi serverless)

Butuh ubah backend ke Vercel serverless function (di luar scope setup ini).

## Catatan

- Backend menggunakan validasi input (`zod`) dan middleware auth token Supabase.
- Data task dipastikan terisolasi per user (`user_id`).
- Kode penting sudah diberi komentar singkat pada bagian yang krusial.
