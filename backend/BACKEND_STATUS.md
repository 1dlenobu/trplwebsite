# Backend Status Report — Website Program Studi TRPL

> **Checkpoint 4 — Verifikasi Backend**  
> Tanggal: Dibuat otomatis oleh Kiro Spec Agent  
> Scope: Strapi v4+ dengan PostgreSQL, sebelum integrasi frontend

---

## Ringkasan Eksekutif

Seluruh file backend telah diverifikasi secara manual. Struktur kode, konfigurasi, schema, middleware, dan RBAC sudah lengkap dan sesuai dengan spesifikasi desain. Backend siap untuk dijalankan setelah setup environment.

---

## Status Content Types

| Content Type | Kind | Collection Name | File Schema | Field Wajib | Status |
|---|---|---|---|---|---|
| **Article** | collectionType | `articles` | ✅ Ada | title, slug (uid), author, category | ✅ Lengkap |
| **Faculty** | collectionType | `faculties` | ✅ Ada | name, nidn (unique), email (unique) | ✅ Lengkap |
| **Student Project** | collectionType | `student_projects` | ✅ Ada | title, year | ✅ Lengkap |
| **Facility** | collectionType | `facilities` | ✅ Ada | name, description, location, capacity | ✅ Lengkap |
| **Homepage** | **singleType** | `homepages` | ✅ Ada | heroTitle, heroDescription, vision | ✅ Lengkap |
| **Contact Form Submission** | collectionType | `contact_form_submissions` | ✅ Ada | name, email, subject, message (min 10) | ✅ Lengkap |

### Detail Verifikasi Schema

#### Article (`schema.json`)
- `kind`: `collectionType` ✅
- `collectionName`: `articles` ✅
- Atribut: `title` (string, required, max 255), `slug` (uid, unique), `content` (richtext), `coverImage` (media), `author` (string, required), `publishedDate` (date), `category` (enum: berita/artikel/pengumuman, required), `excerpt` (text, max 500) ✅
- Draft & Publish: **diaktifkan** ✅

#### Faculty (`schema.json`)
- `kind`: `collectionType` ✅
- `collectionName`: `faculties` ✅
- Atribut: `name` (required), `nidn` (unique, min/max 10), `expertiseArea`, `photo` (media), `email` (email, required, unique), `phone` (nullable), `researchInterests` (json) ✅

#### Student Project (`schema.json`)
- `kind`: `collectionType` ✅
- `collectionName`: `student_projects` ✅
- Atribut: `title` (required), `description` (richtext), `teamMembers` (json), `technologies` (json), `screenshots` (media, multiple), `githubLink`, `demoLink`, `year` (integer, required, min 2000 max 2099) ✅

#### Facility (`schema.json`)
- `kind`: `collectionType` ✅
- `collectionName`: `facilities` ✅
- Atribut: `name` (required), `description` (richtext, required), `location` (required), `capacity` (integer, required, min 0), `equipmentList` (json), `photoGallery` (media, multiple) ✅

#### Homepage (`schema.json`)
- `kind`: `singleType` ✅
- `collectionName`: `homepages` ✅
- Atribut: `heroTitle` (required), `heroDescription` (required), `vision` (required), `mission` (json), `contactInfo` (json) ✅

#### Contact Form Submission (`schema.json`)
- `kind`: `collectionType` ✅
- `collectionName`: `contact_form_submissions` ✅
- Atribut: `name` (required), `email` (email, required), `subject` (required), `message` (text, required, min 10), `submissionDate` (datetime) ✅

---

## Status Konfigurasi Inti

### `config/database.ts` ✅ Terkonfigurasi

- Client default: `postgres` (bisa di-override via `DATABASE_CLIENT` env var)
- Fallback ke SQLite jika `DATABASE_CLIENT` != `postgres` (berguna untuk dev cepat)
- Mendukung SSL dengan `DATABASE_SSL` + `DATABASE_SSL_SELF_SIGNED`
- Connection pool: min 2, max 10 (configurable via env)
- Timeout: 60 detik (configurable via `DATABASE_CONNECTION_TIMEOUT`)

### `config/middlewares.ts` ✅ Terkonfigurasi

| Middleware | Status | Catatan |
|---|---|---|
| `strapi::logger` | ✅ | Request logging bawaan |
| `strapi::errors` | ✅ | Global error handler bawaan |
| `strapi::security` | ✅ | CSP headers dikonfigurasi |
| `strapi::cors` | ✅ | Origin diset via `FRONTEND_URL` env var |
| `strapi::poweredBy` | ✅ | Menyembunyikan header X-Powered-By |
| `strapi::body` + `strapi::query` | ✅ | Body & query parsing |
| `global::sanitize-input` | ✅ | Strip HTML dari semua string di request body |
| `global::error-logger` | ✅ | Logging semua 5xx responses dengan IP audit |

### `config/plugins.ts` ✅ Terkonfigurasi

| Plugin | Status | Catatan |
|---|---|---|
| `users-permissions` | ✅ | JWT secret + expiry via env vars |
| `i18n` | ✅ | Dinonaktifkan (tidak diperlukan untuk proyek ini) |
| `upload` | ✅ | Local storage default, dapat dikonfigurasi ke S3 |
| `rate-limiter` | ✅ | 100 req/menit per IP, delay 3 detik saat terlampaui |

### `config/server.ts` ✅ Terkonfigurasi

- Host: `0.0.0.0` (configurable)
- Port: `1337` (configurable)
- Public URL: via `PUBLIC_URL` env var
- APP_KEYS: wajib diisi di env (array)

### `config/admin.ts` ✅ Terkonfigurasi

- Admin JWT secret via `ADMIN_JWT_SECRET`
- API token salt via `API_TOKEN_SALT`
- Transfer token salt via `TRANSFER_TOKEN_SALT`

### `config/rbac.ts` ✅ Terkonfigurasi

Mendefinisikan 3 role:

| Role | Permissions |
|---|---|
| **Super_Admin** | Full CRUD semua content type |
| **Content_Editor** | find, findOne, create, update (tanpa delete; tanpa akses ke contact-form-submissions) |
| **Public** | GET article/faculty/student-project/facility/homepage; POST contact-form-submission |

---

## Status RBAC Bootstrap

### `src/index.ts` ✅ Terkonfigurasi

- Fungsi `bootstrap()` berjalan saat Strapi start
- **Idempotent**: tidak menimpa permission yang sudah dikonfigurasi manual
- Auto-seed Public role permissions ke database saat pertama kali dijalankan
- Endpoint publik yang di-seed:
  - `GET /api/articles` dan `GET /api/articles/:id`
  - `GET /api/faculties` dan `GET /api/faculties/:id`
  - `GET /api/student-projects` dan `GET /api/student-projects/:id`
  - `GET /api/facilities` dan `GET /api/facilities/:id`
  - `GET /api/homepage`
  - `POST /api/contact-form-submissions`

---

## Status Middleware Kustom

### `src/middlewares/sanitize-input.ts` ✅

- Strip HTML tags (`<[^>]*>`) dari semua string di request body
- Bekerja rekursif pada nested objects dan arrays
- Log debug saat ada field yang di-sanitize

### `src/middlewares/error-logger.ts` ✅

- Log semua HTTP 5xx responses
- Menyertakan: timestamp ISO, method, path, status code, error message, client IP
- Mendukung header `X-Forwarded-For` dan `X-Real-IP` untuk deployments di belakang Nginx/proxy

### `src/middlewares/set-permissions.ts` ✅

- Early-exit guard untuk protected endpoints tanpa JWT → return 401 langsung
- Audit log untuk setiap 401/403 response
- Menggunakan `config/rbac.ts` sebagai referensi daftar endpoint

---

## Status Dokumentasi API

### `backend/API_DOCUMENTATION.md` ✅ Lengkap

Mencakup:
- Tabel semua endpoint + method + auth requirement
- Referensi query parameter: `?sort`, `?filters`, `?pagination`, `?populate`, `?fields`
- Contoh request & response JSON untuk setiap endpoint
- Format error response standar Strapi
- Panduan autentikasi (login + penggunaan Bearer JWT)

### `backend/RBAC_SETUP.md` ✅ Ada

Dokumen panduan setup manual role Content_Editor di Strapi Admin Panel.

### `backend/.env.example` ✅ Lengkap

Semua environment variable terdokumentasi:

| Variabel | Wajib | Keterangan |
|---|---|---|
| `NODE_ENV` | Ya | `development` / `production` |
| `HOST` / `PORT` | Ya | Default `0.0.0.0:1337` |
| `PUBLIC_URL` | Ya | URL publik Strapi |
| `FRONTEND_URL` | Ya | URL frontend Next.js (untuk CORS) |
| `APP_KEYS` | Ya | Comma-separated, min 2 nilai |
| `JWT_SECRET` | Ya | Secret signing JWT user |
| `JWT_EXPIRES_IN` | Ya | Default `30d` |
| `ADMIN_JWT_SECRET` | Ya | Secret JWT admin panel |
| `API_TOKEN_SALT` | Ya | Salt untuk API tokens |
| `TRANSFER_TOKEN_SALT` | Ya | Salt untuk data transfer tokens |
| `DATABASE_CLIENT` | Ya | `postgres` |
| `DATABASE_HOST` | Ya | Default `127.0.0.1` |
| `DATABASE_PORT` | Ya | Default `5432` |
| `DATABASE_NAME` | Ya | Default `trpl_website` |
| `DATABASE_USERNAME` | Ya | Default `strapi` |
| `DATABASE_PASSWORD` | Ya | **Wajib diisi** |
| `DATABASE_SSL` | Tidak | Default `false` |
| `DATABASE_POOL_MIN/MAX` | Tidak | Default `2/10` |
| `UPLOAD_PROVIDER` | Tidak | Default `local` |

---

## Apa yang Perlu Dilakukan Secara Manual

### 1. Setup Environment

```bash
cd backend
cp .env.example .env
# Edit .env dan isi semua nilai yang wajib (terutama secrets dan database password)
```

Generate secrets:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
# Jalankan 4x: untuk APP_KEYS (2 nilai), JWT_SECRET, ADMIN_JWT_SECRET, API_TOKEN_SALT, TRANSFER_TOKEN_SALT
```

### 2. Setup PostgreSQL

Pastikan PostgreSQL 14+ sudah berjalan, lalu:

```sql
-- Di psql sebagai superuser (postgres)
CREATE USER strapi WITH PASSWORD 'isi-password-kuat-di-sini';
CREATE DATABASE trpl_website OWNER strapi;
GRANT ALL PRIVILEGES ON DATABASE trpl_website TO strapi;
```

### 3. Install Dependencies

```bash
cd backend
npm install
```

> **Node.js requirement**: Node.js versi 18.x - 20.x (sesuai `engines` di `package.json`)

### 4. Jalankan Strapi Lokal

```bash
# Mode development (hot reload, admin panel)
npm run develop

# Mode production
npm run build
npm run start
```

Strapi akan otomatis:
- Membuat tabel database berdasarkan schema.json
- Menjalankan bootstrap untuk seed Public role permissions

### 5. Setup Content_Editor Role (Opsional, untuk Admin non-Super)

Ikuti instruksi di `backend/RBAC_SETUP.md` untuk membuat role Content_Editor di Strapi Admin Panel.

---

## Cara Mengakses Setelah Running

| Interface | URL |
|---|---|
| Admin Panel | `http://localhost:1337/admin` |
| API Base | `http://localhost:1337/api` |
| Upload Media | `http://localhost:1337/uploads/<filename>` |

Saat pertama kali buka Admin Panel, Strapi akan meminta membuat akun Super Admin.

---

## Checklist Status Keseluruhan

- [x] **Content Type: Article** — schema lengkap, draft & publish aktif
- [x] **Content Type: Faculty** — schema lengkap, validasi NIDN (10 digit unique)
- [x] **Content Type: Student Project** — schema lengkap, filter tahun & teknologi siap
- [x] **Content Type: Facility** — schema lengkap, photo gallery support
- [x] **Content Type: Homepage** (Single Type) — schema lengkap
- [x] **Content Type: Contact Form Submission** — schema lengkap, validasi email & min length
- [x] **Database config** — PostgreSQL dengan SSL support, connection pool
- [x] **CORS middleware** — dikonfigurasi via `FRONTEND_URL` env var
- [x] **Sanitize input middleware** — strip HTML, rekursif, dengan debug logging
- [x] **Error logger middleware** — 5xx logging dengan IP audit trail
- [x] **Rate limiter** — 100 req/menit per IP via `strapi-plugin-rate-limiter`
- [x] **RBAC bootstrap** — Public permissions di-seed otomatis saat startup (idempotent)
- [x] **RBAC config** — 3 roles terdefinisi (Super_Admin, Content_Editor, Public)
- [x] **Set permissions middleware** — early-exit guard + audit log 401/403
- [x] **API Documentation** — lengkap dengan contoh request/response semua endpoint
- [x] **RBAC Setup Guide** (`RBAC_SETUP.md`) — panduan manual setup Content_Editor
- [x] **`.env.example`** — semua env vars terdokumentasi
- [x] **`package.json`** — Strapi 4.25.0, pg 8.11.3, rate-limiter, Jest, TypeScript
- [x] **Controllers, Routes, Services** — semua content type punya file standar Strapi

### Yang Belum Ada / Perlu Tindakan Manual

- [ ] File `.env` aktual (harus dibuat dari `.env.example` — jangan pernah di-commit)
- [ ] Database PostgreSQL terinstall dan berjalan
- [ ] `npm install` belum dijalankan
- [ ] `node_modules/` belum ada
- [ ] Akun Super Admin belum dibuat (dibuat saat pertama kali buka Admin Panel)
- [ ] Role Content_Editor belum dibuat di Admin Panel (opsional untuk tahap ini)
- [ ] Data awal (seed content) belum ada — perlu diisi manual atau via import

---

## Catatan untuk Tahap Berikutnya (Frontend)

Backend sudah siap untuk diintegrasikan dengan frontend Next.js. Pastikan:

1. `.env.local` di folder `frontend/` sudah berisi:
   ```
   NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
   ```
2. Strapi sudah berjalan di `http://localhost:1337` sebelum menjalankan `npm run dev` di frontend
3. Public role permissions sudah aktif (otomatis saat Strapi pertama kali start)

Endpoint yang akan dikonsumsi frontend:

| Halaman | Endpoint |
|---|---|
| Homepage | `GET /api/homepage` |
| Berita/Artikel | `GET /api/articles?sort=publishedDate:desc&populate=coverImage` |
| Detail Artikel | `GET /api/articles?filters[slug][$eq]=:slug&populate=*` |
| Dosen | `GET /api/faculties?sort=name:asc&populate=photo` |
| Portofolio | `GET /api/student-projects?sort=year:desc&populate=screenshots` |
| Fasilitas | `GET /api/facilities?populate=photoGallery` |
| Kontak | `POST /api/contact-form-submissions` |
