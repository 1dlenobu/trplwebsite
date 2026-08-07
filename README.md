# Website Program Studi TRPL

Website Program Studi Teknik Rekayasa Perangkat Lunak (TRPL) berbasis **Headless CMS architecture** menggunakan:

- **Frontend**: Next.js 13+ App Router + Tailwind CSS + TypeScript — di-deploy di [Vercel](https://vercel.com)
- **Backend**: Strapi v4+ CMS + PostgreSQL — di-deploy di VPS menggunakan Docker

---

## Prasyarat

Pastikan tools berikut sudah terinstall di sistem kamu:

| Tool | Versi Minimum | Link |
|------|---------------|------|
| Node.js | 18.x LTS | https://nodejs.org |
| npm | 9.x | (bundled bersama Node.js) |
| Docker & Docker Compose | 24.x | https://docs.docker.com/get-docker/ |
| Git | 2.x | https://git-scm.com |
| PostgreSQL (opsional, jika tidak pakai Docker) | 15.x | https://www.postgresql.org |

---

## Struktur Direktori

```
trpl-website/
├── frontend/          # Next.js 13+ App Router
├── backend/           # Strapi v4+ CMS
├── .github/
│   └── workflows/
│       └── ci-cd.yml  # GitHub Actions CI/CD pipeline
├── package.json       # Root workspaces config
├── README.md
└── CONTRIBUTING.md
```

---

## Setup Lokal

### 1. Clone repository

```bash
git clone https://github.com/your-org/trpl-website.git
cd trpl-website
```

### 2. Install semua dependencies

```bash
npm install
```

Perintah ini akan menginstall dependencies untuk `frontend/` dan `backend/` sekaligus melalui npm workspaces.

---

### 3. Setup Backend (Strapi + PostgreSQL)

#### 3a. Konfigurasi environment variables backend

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env` dan isi nilai-nilai berikut:

```env
# Database
DATABASE_CLIENT=postgres
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=trpl_db
DATABASE_USERNAME=trpl_user
DATABASE_PASSWORD=your_secure_password

# Strapi secrets (generate dengan: node -e "console.log(require('crypto').randomBytes(64).toString('hex'))")
APP_KEYS=key1,key2,key3,key4
API_TOKEN_SALT=your_api_token_salt
ADMIN_JWT_SECRET=your_admin_jwt_secret
TRANSFER_TOKEN_SALT=your_transfer_token_salt
JWT_SECRET=your_jwt_secret

# App
HOST=0.0.0.0
PORT=1337
NODE_ENV=development
```

#### 3b. Jalankan PostgreSQL

**Menggunakan Docker (direkomendasikan):**

```bash
docker run -d \
  --name trpl-postgres \
  -e POSTGRES_DB=trpl_db \
  -e POSTGRES_USER=trpl_user \
  -e POSTGRES_PASSWORD=your_secure_password \
  -p 5432:5432 \
  postgres:15-alpine
```

**Menggunakan PostgreSQL lokal:**

```sql
CREATE DATABASE trpl_db;
CREATE USER trpl_user WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE trpl_db TO trpl_user;
```

#### 3c. Jalankan Strapi backend

```bash
npm run dev --workspace=backend
```

Strapi akan berjalan di `http://localhost:1337`. Admin panel tersedia di `http://localhost:1337/admin`.

Saat pertama kali dijalankan, buat akun Super Admin melalui browser.

---

### 4. Setup Frontend (Next.js)

#### 4a. Konfigurasi environment variables frontend

```bash
cp frontend/.env.local.example frontend/.env.local
```

Edit `frontend/.env.local`:

```env
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
```

#### 4b. Jalankan Next.js frontend

```bash
npm run dev --workspace=frontend
```

Frontend akan berjalan di `http://localhost:3000`.

---

### 5. Jalankan keduanya sekaligus

```bash
npm run dev
```

Perintah ini menjalankan frontend dan backend secara bersamaan menggunakan `concurrently`.

---

## Menjalankan Tests

### Unit Tests + Property-Based Tests (Vitest)

```bash
# Semua tests
npm run test

# Frontend saja
npm run test --workspace=frontend

# Backend saja
npm run test --workspace=backend

# Watch mode
npm run test --workspace=frontend -- --watch
```

### E2E Tests (Playwright)

```bash
cd frontend
npx playwright test

# Mode UI
npx playwright test --ui
```

### Type Checking

```bash
npm run typecheck
```

### Linting

```bash
npm run lint
```

---

## Deployment

### Frontend — Vercel

1. Connect repository ke [Vercel](https://vercel.com)
2. Set **Root Directory** ke `frontend`
3. Tambahkan environment variable: `NEXT_PUBLIC_STRAPI_URL=https://admin.trpl.kampus.ac.id`
4. Deploy otomatis terjadi saat push ke `main` branch

### Backend — Docker di VPS

```bash
# Di VPS, clone repository dan jalankan
cd backend
docker compose up -d --build
```

Pastikan file `backend/.env` sudah diisi dengan nilai production sebelum menjalankan perintah di atas.

Untuk detail lebih lanjut tentang konfigurasi Nginx dan SSL, lihat `backend/docker-compose.yml` dan `backend/nginx/`.

---

## Variabel Environment

| Variabel | Scope | Keterangan |
|----------|-------|------------|
| `NEXT_PUBLIC_STRAPI_URL` | Frontend | URL Strapi API (tanpa trailing slash) |
| `DATABASE_HOST` | Backend | Host PostgreSQL |
| `DATABASE_PORT` | Backend | Port PostgreSQL (default: 5432) |
| `DATABASE_NAME` | Backend | Nama database |
| `DATABASE_USERNAME` | Backend | Username database |
| `DATABASE_PASSWORD` | Backend | Password database |
| `APP_KEYS` | Backend | Comma-separated keys untuk enkripsi session |
| `API_TOKEN_SALT` | Backend | Salt untuk API tokens |
| `ADMIN_JWT_SECRET` | Backend | Secret untuk JWT admin |
| `JWT_SECRET` | Backend | Secret untuk JWT user |

---

## Dokumentasi Tambahan

- [API Documentation](backend/API_DOCUMENTATION.md) — Daftar lengkap endpoint REST API
- [Admin Manual](ADMIN_MANUAL.md) — Panduan penggunaan Strapi admin panel (Bahasa Indonesia)
- [Contributing Guide](CONTRIBUTING.md) — Panduan kontribusi pengembangan

---

## Teknologi

- **Frontend**: Next.js 13+, React 18, Tailwind CSS, Framer Motion, TypeScript
- **Backend**: Strapi v4+, Node.js, PostgreSQL
- **Testing**: Vitest, React Testing Library, fast-check (PBT), Playwright
- **CI/CD**: GitHub Actions
- **Hosting**: Vercel (frontend), Docker + VPS (backend)
- **SSL**: Let's Encrypt

---

## Lisensi

MIT License — lihat file [LICENSE](LICENSE) untuk detail.
