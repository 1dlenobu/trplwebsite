# RBAC Setup Guide — Website TRPL Backend

Panduan ini menjelaskan cara mengkonfigurasi Role-Based Access Control (RBAC) di Strapi Admin Panel untuk Website Program Studi TRPL.

> **Catatan**: Konfigurasi Public role dikonfigurasi secara otomatis saat server pertama kali dijalankan melalui bootstrap script (`src/index.ts`). Panduan ini mencakup konfigurasi manual sebagai referensi dan untuk konfigurasi role `Content_Editor` yang harus dibuat secara manual.

---

## Daftar Isi

1. [Akses Admin Panel](#1-akses-admin-panel)
2. [Konfigurasi Role Super_Admin](#2-konfigurasi-role-super_admin)
3. [Membuat Role Content_Editor](#3-membuat-role-content_editor)
4. [Konfigurasi Public Role](#4-konfigurasi-public-role)
5. [Ringkasan Endpoint](#5-ringkasan-endpoint)
6. [Verifikasi Konfigurasi](#6-verifikasi-konfigurasi)

---

## 1. Akses Admin Panel

1. Buka browser dan navigasi ke URL Admin Panel:
   - **Lokal**: `http://localhost:1337/admin`
   - **Production**: `https://admin.trpl.kampus.ac.id/admin`
2. Login dengan akun Super Admin yang sudah dibuat saat pertama kali setup.
3. Di sidebar kiri, klik **Settings**.

---

## 2. Konfigurasi Role Super_Admin

Role `Super Admin` di Strapi sudah memiliki akses penuh ke semua fitur secara default. Tidak ada konfigurasi tambahan yang diperlukan.

**Verifikasi**:

1. Di **Settings**, pilih **Administration Panel → Roles**.
2. Klik role **Super Admin**.
3. Pastikan semua permission dalam kondisi aktif (checked).

> ⚠️ Jangan mengurangi permission Super Admin kecuali ada alasan khusus.

---

## 3. Membuat Role Content_Editor

Role `Content_Editor` adalah role kustom yang harus dibuat secara manual.

### Langkah-langkah

1. Di **Settings**, pilih **Users & Permissions Plugin → Roles**.
2. Klik tombol **+ Add new role** (pojok kanan atas).
3. Isi formulir:
   - **Name**: `Content_Editor`
   - **Description**: `Dapat membuat, membaca, dan mengupdate konten. Tidak dapat menghapus entri atau mengelola pengguna.`
4. Klik **Save**.

### Konfigurasi Permissions Content_Editor

Setelah role dibuat, klik role `Content_Editor` dan atur permissions berikut:

#### Article

| Action    | Enabled |
|-----------|---------|
| find      | ✅      |
| findOne   | ✅      |
| create    | ✅      |
| update    | ✅      |
| delete    | ❌      |

#### Faculty

| Action    | Enabled |
|-----------|---------|
| find      | ✅      |
| findOne   | ✅      |
| create    | ✅      |
| update    | ✅      |
| delete    | ❌      |

#### Student Project

| Action    | Enabled |
|-----------|---------|
| find      | ✅      |
| findOne   | ✅      |
| create    | ✅      |
| update    | ✅      |
| delete    | ❌      |

#### Facility

| Action    | Enabled |
|-----------|---------|
| find      | ✅      |
| findOne   | ✅      |
| create    | ✅      |
| update    | ✅      |
| delete    | ❌      |

#### Homepage (Single Type)

| Action    | Enabled |
|-----------|---------|
| find      | ✅      |
| findOne   | ✅      |
| update    | ✅      |
| create    | ❌      |
| delete    | ❌      |

#### Contact Form Submission

| Action    | Enabled |
|-----------|---------|
| find      | ❌      |
| findOne   | ❌      |
| create    | ❌      |
| update    | ❌      |
| delete    | ❌      |

> Content Editor tidak boleh mengakses data formulir kontak — data ini hanya untuk Super Admin.

5. Klik **Save** setelah semua permission dikonfigurasi.

### Assign User ke Role Content_Editor

1. Di **Settings**, pilih **Users & Permissions Plugin → Users**.
2. Klik pada user yang ingin ditambahkan sebagai Content Editor.
3. Di field **Role**, pilih `Content_Editor`.
4. Klik **Save**.

---

## 4. Konfigurasi Public Role

> Role Public dikonfigurasi **otomatis** oleh bootstrap script saat pertama kali server dijalankan. Ikuti panduan ini hanya jika perlu mengatur ulang secara manual.

### Langkah-langkah Manual

1. Di **Settings**, pilih **Users & Permissions Plugin → Roles**.
2. Klik role **Public**.
3. Konfigurasi permissions berikut:

#### Article — Public GET

| Action    | Enabled |
|-----------|---------|
| find      | ✅      |
| findOne   | ✅      |
| create    | ❌      |
| update    | ❌      |
| delete    | ❌      |

Endpoint yang diizinkan:
- `GET /api/articles`
- `GET /api/articles/:id`

#### Faculty — Public GET

| Action    | Enabled |
|-----------|---------|
| find      | ✅      |
| findOne   | ✅      |
| create    | ❌      |
| update    | ❌      |
| delete    | ❌      |

Endpoint yang diizinkan:
- `GET /api/faculties`
- `GET /api/faculties/:id`

#### Student Project — Public GET

| Action    | Enabled |
|-----------|---------|
| find      | ✅      |
| findOne   | ✅      |
| create    | ❌      |
| update    | ❌      |
| delete    | ❌      |

Endpoint yang diizinkan:
- `GET /api/student-projects`
- `GET /api/student-projects/:id`

#### Facility — Public GET

| Action    | Enabled |
|-----------|---------|
| find      | ✅      |
| findOne   | ✅      |
| create    | ❌      |
| update    | ❌      |
| delete    | ❌      |

Endpoint yang diizinkan:
- `GET /api/facilities`
- `GET /api/facilities/:id`

#### Homepage — Public GET

| Action    | Enabled |
|-----------|---------|
| find      | ✅      |
| findOne   | ❌      |
| create    | ❌      |
| update    | ❌      |
| delete    | ❌      |

Endpoint yang diizinkan:
- `GET /api/homepage`

#### Contact Form Submission — Public POST

| Action    | Enabled |
|-----------|---------|
| find      | ❌      |
| findOne   | ❌      |
| create    | ✅      |
| update    | ❌      |
| delete    | ❌      |

Endpoint yang diizinkan:
- `POST /api/contact-form-submissions`

4. Klik **Save** setelah semua permission dikonfigurasi.

---

## 5. Ringkasan Endpoint

### Endpoint Publik (Tanpa JWT)

| Method | Endpoint                         | Keterangan                  |
|--------|----------------------------------|-----------------------------|
| GET    | `/api/articles`                  | List semua artikel          |
| GET    | `/api/articles/:id`              | Detail artikel              |
| GET    | `/api/faculties`                 | List semua dosen            |
| GET    | `/api/faculties/:id`             | Detail profil dosen         |
| GET    | `/api/student-projects`          | List semua proyek mahasiswa |
| GET    | `/api/student-projects/:id`      | Detail proyek               |
| GET    | `/api/facilities`                | List semua fasilitas        |
| GET    | `/api/facilities/:id`            | Detail fasilitas            |
| GET    | `/api/homepage`                  | Konten homepage             |
| POST   | `/api/contact-form-submissions`  | Submit formulir kontak      |

### Endpoint Terproteksi (Memerlukan JWT)

| Method        | Endpoint                              | Role Minimum      |
|---------------|---------------------------------------|-------------------|
| POST          | `/api/articles`                       | Content_Editor    |
| PUT           | `/api/articles/:id`                   | Content_Editor    |
| DELETE        | `/api/articles/:id`                   | Super_Admin       |
| POST          | `/api/faculties`                      | Content_Editor    |
| PUT           | `/api/faculties/:id`                  | Content_Editor    |
| DELETE        | `/api/faculties/:id`                  | Super_Admin       |
| POST          | `/api/student-projects`               | Content_Editor    |
| PUT           | `/api/student-projects/:id`           | Content_Editor    |
| DELETE        | `/api/student-projects/:id`           | Super_Admin       |
| POST          | `/api/facilities`                     | Content_Editor    |
| PUT           | `/api/facilities/:id`                 | Content_Editor    |
| DELETE        | `/api/facilities/:id`                 | Super_Admin       |
| PUT           | `/api/homepage`                       | Content_Editor    |
| GET           | `/api/contact-form-submissions`       | Super_Admin       |
| GET           | `/api/contact-form-submissions/:id`   | Super_Admin       |
| DELETE        | `/api/contact-form-submissions/:id`   | Super_Admin       |
| GET           | `/api/users/me`                       | Authenticated     |
| POST          | `/api/auth/local`                     | Public (login)    |

---

## 6. Verifikasi Konfigurasi

### Test Endpoint Publik (tanpa token)

```bash
# Harus berhasil — 200 OK
curl http://localhost:1337/api/articles
curl http://localhost:1337/api/faculties
curl http://localhost:1337/api/student-projects
curl http://localhost:1337/api/facilities
curl http://localhost:1337/api/homepage

# Harus berhasil — 200 OK (POST)
curl -X POST http://localhost:1337/api/contact-form-submissions \
  -H "Content-Type: application/json" \
  -d '{"data":{"name":"Test","email":"test@test.com","subject":"Test","message":"Test message minimum 10 chars"}}'
```

### Test Endpoint Terproteksi (tanpa token, harus 401)

```bash
# Harus ditolak — 401 Unauthorized
curl -i http://localhost:1337/api/contact-form-submissions
curl -i -X DELETE http://localhost:1337/api/articles/1
curl -i -X POST http://localhost:1337/api/articles \
  -H "Content-Type: application/json" \
  -d '{"data":{"title":"Test"}}'
```

### Test dengan JWT Token

```bash
# 1. Login untuk mendapatkan token
JWT=$(curl -s -X POST http://localhost:1337/api/auth/local \
  -H "Content-Type: application/json" \
  -d '{"identifier":"admin@trpl.ac.id","password":"Password123!"}' \
  | jq -r '.jwt')

# 2. Akses endpoint terproteksi dengan token
curl -H "Authorization: Bearer $JWT" \
  http://localhost:1337/api/contact-form-submissions
```

---

## Troubleshooting

### Bootstrap script tidak berjalan

Jika permissions tidak terkonfigurasi otomatis, periksa log Strapi:

```bash
# Docker
docker compose logs strapi | grep '\[bootstrap\]'

# Local development
npm run dev 2>&1 | grep '\[bootstrap\]'
```

### Permission denied untuk endpoint yang seharusnya publik

1. Cek apakah content type sudah dipublish (bukan draft).
2. Pastikan role Public memiliki permission `find` atau `findOne` yang aktif.
3. Restart Strapi setelah mengubah permissions.

### Menghapus dan Re-seed permissions

Jika perlu menjalankan ulang bootstrap seed:

1. Di Admin Panel, buka **Settings → Users & Permissions Plugin → Roles → Public**.
2. Nonaktifkan semua permissions yang ada (atau hapus semua).
3. Simpan perubahan.
4. Restart server Strapi — bootstrap akan mendeteksi tidak ada permissions dan menjalankan seed ulang.
