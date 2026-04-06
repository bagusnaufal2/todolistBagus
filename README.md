# To-Do List Harian (Single App)

Project ini sekarang berjalan sebagai satu aplikasi:
- React build diserve langsung oleh Express
- API tetap di prefix `/api`
- Frontend dan backend bisa memakai satu domain yang sama

## Stack

- React + Vite
- Node.js + Express (REST API)
- Supabase (Auth + Postgres)

## Struktur

```txt
todolist/
|- api/                    # entry Vercel (single deployment)
|- backend/
|  |- src/
|  |- .env.example
|- frontend/
|  |- src/
|  |- .env.example
|- supabase/
|  |- schema.sql
|- vercel.json             # config deploy single app
```

## Setup Supabase

1. Buat project Supabase.
2. Jalankan `supabase/schema.sql` di SQL Editor.
3. Ambil 3 key:
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

## Environment

Copy `backend/.env.example` jadi `backend/.env`, lalu isi value Supabase.

Untuk mode single domain, frontend default pakai `/api` sehingga biasanya tidak perlu set `frontend/.env`.

## Local Development

```bash
npm install
npm run dev
```

- Frontend dev: `http://localhost:5173`
- Backend dev: `http://localhost:4000`

Vite sudah diproxy ke backend untuk route `/api`.

## Single Deploy ke Vercel

Deploy dari root project (bukan folder frontend/backend):

```bash
npx vercel --prod
```

Set environment variable di project Vercel:
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `CORS_ORIGIN=https://<domain-kamu>`

Health check:

`https://<domain-kamu>/api/health`

## Domain todolistbagus

Kalau mau domain default Vercel jadi `todolistbagus.vercel.app`:
1. Pakai nama project Vercel: `todolistbagus`.
2. Atau tambahkan alias domain di Vercel Dashboard > Domains.

Kalau pakai custom domain pribadi, tambahkan domain di Vercel lalu arahkan DNS.
