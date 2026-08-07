# API Documentation — Website Program Studi TRPL

## Daftar Isi

1. [Overview](#overview)
2. [Autentikasi](#autentikasi)
3. [Referensi Query Parameter](#referensi-query-parameter)
4. [Tabel Endpoint](#tabel-endpoint)
5. [Contoh Request & Response](#contoh-request--response)
   - [GET /api/articles](#get-apiarticles)
   - [GET /api/articles/:id](#get-apiarticlesid)
   - [GET /api/faculties](#get-apifaculties)
   - [GET /api/faculties/:id](#get-apifacultiesid)
   - [GET /api/student-projects](#get-apistudent-projects)
   - [GET /api/student-projects/:id](#get-apistudent-projectsid)
   - [GET /api/facilities](#get-apifacilities)
   - [GET /api/facilities/:id](#get-apifacilitiesid)
   - [GET /api/homepage](#get-apihomepage)
   - [POST /api/contact-form-submissions](#post-apicontact-form-submissions)
6. [Contoh Filter & Sort](#contoh-filter--sort)
7. [Format Error Response](#format-error-response)
8. [Panduan Autentikasi](#panduan-autentikasi)

---

## Overview

| Item | Nilai |
|---|---|
| **Base URL (Development)** | `http://localhost:1337` |
| **Base URL (Production)** | `https://admin.trpl.kampus.ac.id` |
| **Format** | `Content-Type: application/json` |
| **Auth Method** | Bearer JWT — `Authorization: Bearer <token>` |
| **Versi Strapi** | v4+ |
| **API Style** | REST (Strapi REST API conventions) |

Semua response mengikuti amplop standar Strapi:

```json
{
  "data": { ... },
  "meta": { "pagination": { ... } }
}
```

Untuk collection type, `data` berupa array. Untuk single type, `data` berupa objek tunggal.

---

## Autentikasi

Endpoint yang bersifat **Authenticated** memerlukan token JWT yang diperoleh melalui
`POST /api/auth/local`. Sertakan token di header setiap request terproteksi:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

Endpoint **Public** dapat diakses tanpa token. Konfigurasi ini diatur melalui
**Settings → Roles → Public** di Strapi Admin Panel.

---

## Referensi Query Parameter

Strapi REST API mendukung query parameter standar berikut untuk semua **collection type**:

### `?sort`

Urutkan hasil berdasarkan field tertentu. Gunakan format `field:asc` atau `field:desc`.

```
GET /api/articles?sort=publishedDate:desc
GET /api/faculties?sort=name:asc
```

Untuk multiple sort:

```
GET /api/articles?sort[0]=category:asc&sort[1]=publishedDate:desc
```

### `?filters`

Filter hasil berdasarkan kondisi field. Strapi menggunakan operator seperti `$eq`, `$ne`, `$in`, `$contains`, dll.

**Contoh:**

```
GET /api/articles?filters[category][$eq]=berita
GET /api/student-projects?filters[year][$gte]=2020
GET /api/articles?filters[title][$contains]=mahasiswa
GET /api/articles?filters[slug][$eq]=berita-terbaru-2024
```

**Operator umum:**
- `$eq` — equal
- `$ne` — not equal
- `$lt` — less than
- `$lte` — less than or equal
- `$gt` — greater than
- `$gte` — greater than or equal
- `$in` — in array
- `$notIn` — not in array
- `$contains` — substring contains
- `$notContains` — substring not contains
- `$startsWith` — starts with
- `$endsWith` — ends with

### `?pagination`

Kontrol pagination untuk hasil collection.

```
GET /api/articles?pagination[page]=2&pagination[pageSize]=10
```

**Default:**
- `page`: 1
- `pageSize`: 25
- `start`: 0 (offset)
- `limit`: 25

**Response meta:**

```json
"meta": {
  "pagination": {
    "page": 2,
    "pageSize": 10,
    "pageCount": 5,
    "total": 48
  }
}
```

### `?populate`

Muat relasi dan media files. Gunakan `*` untuk semua field atau sebutkan field spesifik.

```
GET /api/articles?populate=*
GET /api/articles?populate=coverImage,author
GET /api/faculties?populate=photo
```

### `?fields`

Pilih field spesifik untuk dikembalikan (projection).

```
GET /api/articles?fields[0]=title&fields[1]=slug&fields[2]=publishedDate
```

---

## Tabel Endpoint

| Endpoint | Method | Auth | Deskripsi |
|----------|--------|------|-----------|
| `/api/articles` | GET | Public | Daftar semua artikel (support filter, sort, pagination, populate) |
| `/api/articles/:id` | GET | Public | Detail artikel berdasarkan ID |
| `/api/articles?filters[slug][$eq]=:slug` | GET | Public | Detail artikel berdasarkan slug |
| `/api/articles` | POST | Authenticated | Buat artikel baru (admin only) |
| `/api/articles/:id` | PUT | Authenticated | Update artikel (admin only) |
| `/api/articles/:id` | DELETE | Authenticated | Hapus artikel (admin only) |
| `/api/faculties` | GET | Public | Daftar semua dosen (support filter, sort, pagination, populate) |
| `/api/faculties/:id` | GET | Public | Detail dosen berdasarkan ID |
| `/api/faculties` | POST | Authenticated | Buat profil dosen baru (admin only) |
| `/api/faculties/:id` | PUT | Authenticated | Update profil dosen (admin only) |
| `/api/faculties/:id` | DELETE | Authenticated | Hapus profil dosen (admin only) |
| `/api/student-projects` | GET | Public | Daftar semua proyek mahasiswa (support filter, sort, pagination, populate) |
| `/api/student-projects/:id` | GET | Public | Detail proyek mahasiswa berdasarkan ID |
| `/api/student-projects` | POST | Authenticated | Buat proyek baru (admin only) |
| `/api/student-projects/:id` | PUT | Authenticated | Update proyek (admin only) |
| `/api/student-projects/:id` | DELETE | Authenticated | Hapus proyek (admin only) |
| `/api/facilities` | GET | Public | Daftar semua fasilitas (support filter, sort, pagination, populate) |
| `/api/facilities/:id` | GET | Public | Detail fasilitas berdasarkan ID |
| `/api/facilities` | POST | Authenticated | Buat fasilitas baru (admin only) |
| `/api/facilities/:id` | PUT | Authenticated | Update fasilitas (admin only) |
| `/api/facilities/:id` | DELETE | Authenticated | Hapus fasilitas (admin only) |
| `/api/homepage` | GET | Public | Konten halaman utama (Single Type) |
| `/api/homepage` | PUT | Authenticated | Update konten homepage (admin only) |
| `/api/contact-form-submissions` | GET | Authenticated | Daftar semua submission form kontak (admin only) |
| `/api/contact-form-submissions` | POST | Public | Submit form kontak dari pengunjung |
| `/api/contact-form-submissions/:id` | DELETE | Authenticated | Hapus submission (admin only) |
| `/api/auth/local` | POST | Public | Login admin — dapatkan JWT token |
| `/api/auth/local/register` | POST | Disabled | Registrasi (disabled untuk keamanan) |
| `/api/users/me` | GET | Authenticated | Info user yang sedang login |

**Catatan:**
- **Public**: Dapat diakses tanpa autentikasi
- **Authenticated**: Memerlukan Bearer JWT token di header `Authorization`
- Semua endpoint yang memerlukan autentikasi akan mengembalikan **401 Unauthorized** jika token tidak ada atau **403 Forbidden** jika permission tidak cukup

---

## Contoh Request & Response

### GET /api/articles

**Deskripsi:** Daftar semua artikel dengan support pagination, sorting, dan filtering.

**Request:**

```http
GET /api/articles?sort=publishedDate:desc&pagination[page]=1&pagination[pageSize]=10&populate=*
Content-Type: application/json
```

**Response (200 OK):**

```json
{
  "data": [
    {
      "id": 1,
      "attributes": {
        "title": "Peluncuran Program Magang Industri 2024",
        "slug": "peluncuran-program-magang-industri-2024",
        "content": "<p>Program Studi TRPL dengan bangga mengumumkan peluncuran program magang industri untuk tahun 2024. Program ini dirancang untuk memberikan pengalaman praktis kepada mahasiswa di perusahaan teknologi terkemuka.</p><p>Mahasiswa akan mendapatkan kesempatan untuk bekerja pada proyek nyata, belajar dari praktisi industri, dan membangun jaringan profesional yang kuat.</p>",
        "author": "Dr. Budi Santoso, M.Kom",
        "publishedDate": "2024-01-15",
        "category": "berita",
        "excerpt": "Program Studi TRPL meluncurkan program magang industri 2024 untuk memberikan pengalaman praktis kepada mahasiswa di perusahaan teknologi terkemuka.",
        "createdAt": "2024-01-10T08:30:00.000Z",
        "updatedAt": "2024-01-14T10:15:00.000Z",
        "publishedAt": "2024-01-15T07:00:00.000Z",
        "coverImage": {
          "data": {
            "id": 3,
            "attributes": {
              "name": "magang-industri-2024.jpg",
              "alternativeText": "Mahasiswa TRPL sedang melakukan presentasi",
              "url": "/uploads/magang_industri_2024_a1b2c3d4e5.jpg",
              "width": 1920,
              "height": 1080,
              "formats": {
                "large": {
                  "url": "/uploads/large_magang_industri_2024_a1b2c3d4e5.jpg",
                  "width": 1000,
                  "height": 563
                },
                "medium": {
                  "url": "/uploads/medium_magang_industri_2024_a1b2c3d4e5.jpg",
                  "width": 750,
                  "height": 422
                },
                "small": {
                  "url": "/uploads/small_magang_industri_2024_a1b2c3d4e5.jpg",
                  "width": 500,
                  "height": 281
                },
                "thumbnail": {
                  "url": "/uploads/thumbnail_magang_industri_2024_a1b2c3d4e5.jpg",
                  "width": 245,
                  "height": 138
                }
              }
            }
          }
        }
      }
    },
    {
      "id": 2,
      "attributes": {
        "title": "Seminar Nasional Teknologi Rekayasa Perangkat Lunak",
        "slug": "seminar-nasional-teknologi-rekayasa-perangkat-lunak",
        "content": "<p>Prodi TRPL akan menyelenggarakan Seminar Nasional Teknologi Rekayasa Perangkat Lunak pada tanggal 20 Februari 2024.</p>",
        "author": "Prof. Dr. Siti Aminah, M.T.",
        "publishedDate": "2024-01-12",
        "category": "pengumuman",
        "excerpt": "Prodi TRPL akan menyelenggarakan Seminar Nasional Teknologi Rekayasa Perangkat Lunak pada tanggal 20 Februari 2024.",
        "createdAt": "2024-01-08T14:20:00.000Z",
        "updatedAt": "2024-01-11T16:45:00.000Z",
        "publishedAt": "2024-01-12T09:00:00.000Z",
        "coverImage": {
          "data": null
        }
      }
    }
  ],
  "meta": {
    "pagination": {
      "page": 1,
      "pageSize": 10,
      "pageCount": 3,
      "total": 24
    }
  }
}
```

---

### GET /api/articles/:id

**Deskripsi:** Detail satu artikel berdasarkan ID numerik.

**Request:**

```http
GET /api/articles/1?populate=*
Content-Type: application/json
```

**Response (200 OK):**

```json
{
  "data": {
    "id": 1,
    "attributes": {
      "title": "Peluncuran Program Magang Industri 2024",
      "slug": "peluncuran-program-magang-industri-2024",
      "content": "<p>Program Studi TRPL dengan bangga mengumumkan peluncuran program magang industri untuk tahun 2024...</p>",
      "author": "Dr. Budi Santoso, M.Kom",
      "publishedDate": "2024-01-15",
      "category": "berita",
      "excerpt": "Program Studi TRPL meluncurkan program magang industri 2024 untuk memberikan pengalaman praktis kepada mahasiswa.",
      "createdAt": "2024-01-10T08:30:00.000Z",
      "updatedAt": "2024-01-14T10:15:00.000Z",
      "publishedAt": "2024-01-15T07:00:00.000Z",
      "coverImage": {
        "data": {
          "id": 3,
          "attributes": {
            "name": "magang-industri-2024.jpg",
            "alternativeText": "Mahasiswa TRPL sedang melakukan presentasi",
            "url": "/uploads/magang_industri_2024_a1b2c3d4e5.jpg",
            "width": 1920,
            "height": 1080,
            "formats": {
              "large": { "url": "/uploads/large_magang_industri_2024.jpg", "width": 1000, "height": 563 },
              "medium": { "url": "/uploads/medium_magang_industri_2024.jpg", "width": 750, "height": 422 },
              "small": { "url": "/uploads/small_magang_industri_2024.jpg", "width": 500, "height": 281 },
              "thumbnail": { "url": "/uploads/thumbnail_magang_industri_2024.jpg", "width": 245, "height": 138 }
            }
          }
        }
      }
    }
  },
  "meta": {}
}
```

**Request berdasarkan slug:**

```http
GET /api/articles?filters[slug][$eq]=peluncuran-program-magang-industri-2024&populate=*
```

**Response (404 — ID tidak ditemukan):**

```json
{
  "data": null,
  "error": {
    "status": 404,
    "name": "NotFoundError",
    "message": "Not Found",
    "details": {}
  }
}
```

---

### GET /api/faculties

**Deskripsi:** Daftar semua profil dosen, dapat diurutkan berdasarkan nama.

**Request:**

```http
GET /api/faculties?sort=name:asc&populate=*
Content-Type: application/json
```

**Response (200 OK):**

```json
{
  "data": [
    {
      "id": 1,
      "attributes": {
        "name": "Dr. Budi Santoso, M.Kom",
        "nidn": "0112078501",
        "expertiseArea": "Rekayasa Perangkat Lunak",
        "email": "budi.santoso@kampus.ac.id",
        "phone": "+6281234567890",
        "researchInterests": [
          "Software Architecture",
          "Agile Development",
          "Cloud Computing"
        ],
        "createdAt": "2023-08-01T00:00:00.000Z",
        "updatedAt": "2024-01-05T12:00:00.000Z",
        "photo": {
          "data": {
            "id": 10,
            "attributes": {
              "name": "budi-santoso.jpg",
              "alternativeText": "Foto Dr. Budi Santoso",
              "url": "/uploads/budi_santoso_f1a2b3c4d5.jpg",
              "width": 400,
              "height": 400,
              "formats": {
                "thumbnail": {
                  "url": "/uploads/thumbnail_budi_santoso_f1a2b3c4d5.jpg",
                  "width": 156,
                  "height": 156
                }
              }
            }
          }
        }
      }
    },
    {
      "id": 2,
      "attributes": {
        "name": "Prof. Dr. Siti Aminah, M.T.",
        "nidn": "0205067801",
        "expertiseArea": "Kecerdasan Buatan dan Machine Learning",
        "email": "siti.aminah@kampus.ac.id",
        "phone": null,
        "researchInterests": [
          "Machine Learning",
          "Computer Vision",
          "Natural Language Processing"
        ],
        "createdAt": "2023-08-01T00:00:00.000Z",
        "updatedAt": "2023-12-20T09:30:00.000Z",
        "photo": {
          "data": null
        }
      }
    }
  ],
  "meta": {
    "pagination": {
      "page": 1,
      "pageSize": 25,
      "pageCount": 1,
      "total": 8
    }
  }
}
```

---

### GET /api/faculties/:id

**Deskripsi:** Detail satu profil dosen berdasarkan ID numerik.

**Request:**

```http
GET /api/faculties/1?populate=*
Content-Type: application/json
```

**Response (200 OK):**

```json
{
  "data": {
    "id": 1,
    "attributes": {
      "name": "Dr. Budi Santoso, M.Kom",
      "nidn": "0112078501",
      "expertiseArea": "Rekayasa Perangkat Lunak",
      "email": "budi.santoso@kampus.ac.id",
      "phone": "+6281234567890",
      "researchInterests": [
        "Software Architecture",
        "Agile Development",
        "Cloud Computing",
        "DevOps"
      ],
      "createdAt": "2023-08-01T00:00:00.000Z",
      "updatedAt": "2024-01-05T12:00:00.000Z",
      "photo": {
        "data": {
          "id": 10,
          "attributes": {
            "name": "budi-santoso.jpg",
            "alternativeText": "Foto Dr. Budi Santoso",
            "url": "/uploads/budi_santoso_f1a2b3c4d5.jpg",
            "width": 400,
            "height": 400,
            "formats": {
              "thumbnail": { "url": "/uploads/thumbnail_budi_santoso.jpg", "width": 156, "height": 156 },
              "small": { "url": "/uploads/small_budi_santoso.jpg", "width": 400, "height": 400 }
            }
          }
        }
      }
    }
  },
  "meta": {}
}
```

---

### GET /api/student-projects

**Deskripsi:** Daftar semua proyek mahasiswa, dapat difilter berdasarkan tahun atau teknologi.

**Request:**

```http
GET /api/student-projects?sort=year:desc&pagination[pageSize]=12&populate=*
Content-Type: application/json
```

**Response (200 OK):**

```json
{
  "data": [
    {
      "id": 1,
      "attributes": {
        "title": "SiAkad — Sistem Informasi Akademik Berbasis Web",
        "description": "<p>Aplikasi web untuk mengelola data akademik mahasiswa, mencakup pendaftaran mata kuliah, pengelolaan nilai, dan pelaporan transkrip akademik secara online.</p>",
        "teamMembers": [
          "Ahmad Fauzi Rahman",
          "Dewi Kartikasari",
          "Muhammad Reza Pratama"
        ],
        "technologies": [
          "Next.js",
          "PostgreSQL",
          "Prisma ORM",
          "Tailwind CSS",
          "REST API"
        ],
        "githubLink": "https://github.com/trpl-kampus/siakad",
        "demoLink": "https://siakad-demo.trpl.kampus.ac.id",
        "year": 2024,
        "createdAt": "2024-01-20T10:00:00.000Z",
        "updatedAt": "2024-01-20T10:00:00.000Z",
        "screenshots": {
          "data": [
            {
              "id": 20,
              "attributes": {
                "name": "siakad-dashboard.png",
                "alternativeText": "Tampilan dashboard SiAkad",
                "url": "/uploads/siakad_dashboard_x1y2z3.png",
                "width": 1366,
                "height": 768,
                "formats": {
                  "large": { "url": "/uploads/large_siakad_dashboard.png", "width": 1000, "height": 563 },
                  "medium": { "url": "/uploads/medium_siakad_dashboard.png", "width": 750, "height": 422 },
                  "thumbnail": { "url": "/uploads/thumbnail_siakad_dashboard.png", "width": 245, "height": 138 }
                }
              }
            }
          ]
        }
      }
    },
    {
      "id": 2,
      "attributes": {
        "title": "TaniPintar — Aplikasi Monitoring Pertanian Berbasis IoT",
        "description": "<p>Sistem monitoring pertanian berbasis IoT yang memungkinkan petani untuk memantau kondisi lahan secara real-time melalui dashboard web dan notifikasi mobile.</p>",
        "teamMembers": [
          "Nur Hidayah",
          "Bagas Setiawan",
          "Yusuf Aditya"
        ],
        "technologies": ["React", "Node.js", "MQTT", "MongoDB", "Arduino"],
        "githubLink": "https://github.com/trpl-kampus/tani-pintar",
        "demoLink": null,
        "year": 2023,
        "createdAt": "2023-10-15T09:00:00.000Z",
        "updatedAt": "2023-10-15T09:00:00.000Z",
        "screenshots": { "data": [] }
      }
    }
  ],
  "meta": {
    "pagination": {
      "page": 1,
      "pageSize": 12,
      "pageCount": 2,
      "total": 18
    }
  }
}
```

---

### GET /api/student-projects/:id

**Deskripsi:** Detail satu proyek mahasiswa berdasarkan ID numerik.

**Request:**

```http
GET /api/student-projects/1?populate=*
Content-Type: application/json
```

**Response (200 OK):**

```json
{
  "data": {
    "id": 1,
    "attributes": {
      "title": "SiAkad — Sistem Informasi Akademik Berbasis Web",
      "description": "<p>Aplikasi web untuk mengelola data akademik mahasiswa, mencakup pendaftaran mata kuliah, pengelolaan nilai, dan pelaporan transkrip akademik secara online.</p><p>Sistem ini dibangun dengan Next.js untuk frontend dan menggunakan PostgreSQL sebagai database dengan ORM Prisma.</p>",
      "teamMembers": [
        "Ahmad Fauzi Rahman",
        "Dewi Kartikasari",
        "Muhammad Reza Pratama"
      ],
      "technologies": [
        "Next.js",
        "PostgreSQL",
        "Prisma ORM",
        "Tailwind CSS",
        "REST API"
      ],
      "githubLink": "https://github.com/trpl-kampus/siakad",
      "demoLink": "https://siakad-demo.trpl.kampus.ac.id",
      "year": 2024,
      "createdAt": "2024-01-20T10:00:00.000Z",
      "updatedAt": "2024-01-20T10:00:00.000Z",
      "screenshots": {
        "data": [
          {
            "id": 20,
            "attributes": {
              "name": "siakad-dashboard.png",
              "alternativeText": "Tampilan dashboard SiAkad",
              "url": "/uploads/siakad_dashboard_x1y2z3.png",
              "width": 1366,
              "height": 768
            }
          }
        ]
      }
    }
  },
  "meta": {}
}
```

---

### GET /api/facilities

**Deskripsi:** Daftar semua fasilitas dan laboratorium program studi.

**Request:**

```http
GET /api/facilities?populate=*
Content-Type: application/json
```

**Response (200 OK):**

```json
{
  "data": [
    {
      "id": 1,
      "attributes": {
        "name": "Laboratorium Rekayasa Perangkat Lunak",
        "description": "<p>Laboratorium RPL dilengkapi dengan 40 unit komputer spesifikasi tinggi untuk kegiatan praktikum pengembangan aplikasi, testing, dan deployment.</p>",
        "location": "Gedung Informatika Lt. 3 Ruang 301",
        "capacity": 40,
        "equipmentList": [
          "40 unit PC (Core i7, 16GB RAM, SSD 512GB)",
          "Proyektor dan Screen",
          "Whiteboard interaktif",
          "AC central",
          "Koneksi internet fiber 100 Mbps"
        ],
        "createdAt": "2023-09-01T00:00:00.000Z",
        "updatedAt": "2024-01-10T08:00:00.000Z",
        "photoGallery": {
          "data": [
            {
              "id": 30,
              "attributes": {
                "name": "lab-rpl-view1.jpg",
                "alternativeText": "Tampilan laboratorium RPL dari depan",
                "url": "/uploads/lab_rpl_view1_a1b2c3.jpg",
                "width": 1920,
                "height": 1080,
                "formats": {
                  "large": { "url": "/uploads/large_lab_rpl_view1.jpg", "width": 1000, "height": 563 },
                  "medium": { "url": "/uploads/medium_lab_rpl_view1.jpg", "width": 750, "height": 422 },
                  "thumbnail": { "url": "/uploads/thumbnail_lab_rpl_view1.jpg", "width": 245, "height": 138 }
                }
              }
            }
          ]
        }
      }
    },
    {
      "id": 2,
      "attributes": {
        "name": "Laboratorium IoT dan Embedded Systems",
        "description": "<p>Laboratorium khusus untuk praktikum Internet of Things, embedded systems, dan robotika dengan berbagai kit mikrokontroler.</p>",
        "location": "Gedung Informatika Lt. 2 Ruang 205",
        "capacity": 30,
        "equipmentList": [
          "30 kit Arduino Uno + sensor",
          "20 kit ESP32 development board",
          "15 kit Raspberry Pi 4",
          "Peralatan elektronik (multimeter, osiloskop, solder)",
          "Meja kerja untuk assembly"
        ],
        "createdAt": "2023-09-01T00:00:00.000Z",
        "updatedAt": "2023-12-15T14:00:00.000Z",
        "photoGallery": { "data": [] }
      }
    }
  ],
  "meta": {
    "pagination": {
      "page": 1,
      "pageSize": 25,
      "pageCount": 1,
      "total": 5
    }
  }
}
```

---

### GET /api/facilities/:id

**Deskripsi:** Detail satu fasilitas berdasarkan ID numerik.

**Request:**

```http
GET /api/facilities/1?populate=*
Content-Type: application/json
```

**Response (200 OK):**

```json
{
  "data": {
    "id": 1,
    "attributes": {
      "name": "Laboratorium Rekayasa Perangkat Lunak",
      "description": "<p>Laboratorium RPL dilengkapi dengan 40 unit komputer spesifikasi tinggi untuk kegiatan praktikum pengembangan aplikasi, testing, dan deployment.</p>",
      "location": "Gedung Informatika Lt. 3 Ruang 301",
      "capacity": 40,
      "equipmentList": [
        "40 unit PC (Core i7, 16GB RAM, SSD 512GB)",
        "Proyektor dan Screen",
        "Whiteboard interaktif",
        "AC central",
        "Koneksi internet fiber 100 Mbps"
      ],
      "createdAt": "2023-09-01T00:00:00.000Z",
      "updatedAt": "2024-01-10T08:00:00.000Z",
      "photoGallery": {
        "data": [
          {
            "id": 30,
            "attributes": {
              "name": "lab-rpl-view1.jpg",
              "alternativeText": "Tampilan laboratorium RPL dari depan",
              "url": "/uploads/lab_rpl_view1_a1b2c3.jpg",
              "width": 1920,
              "height": 1080,
              "formats": {
                "large": { "url": "/uploads/large_lab_rpl_view1.jpg", "width": 1000, "height": 563 },
                "medium": { "url": "/uploads/medium_lab_rpl_view1.jpg", "width": 750, "height": 422 },
                "thumbnail": { "url": "/uploads/thumbnail_lab_rpl_view1.jpg", "width": 245, "height": 138 }
              }
            }
          }
        ]
      }
    }
  },
  "meta": {}
}
```

---

### GET /api/homepage

**Deskripsi:** Konten halaman utama website (Single Type — hanya ada satu entry).

**Request:**

```http
GET /api/homepage
Content-Type: application/json
```

**Response (200 OK):**

```json
{
  "data": {
    "id": 1,
    "attributes": {
      "heroTitle": "Program Studi Teknik Rekayasa Perangkat Lunak",
      "heroDescription": "Menjadi Program Studi unggulan dalam menghasilkan lulusan yang kompeten di bidang rekayasa perangkat lunak dengan standar internasional.",
      "vision": "Menjadi Program Studi Teknik Rekayasa Perangkat Lunak yang unggul, inovatif, dan berdaya saing global pada tahun 2030.",
      "mission": [
        "Menyelenggarakan pendidikan berkualitas tinggi di bidang rekayasa perangkat lunak yang berorientasi pada perkembangan industri.",
        "Melaksanakan penelitian dan pengembangan teknologi perangkat lunak untuk memberikan solusi terhadap permasalahan masyarakat dan industri.",
        "Menyelenggarakan pengabdian kepada masyarakat melalui penerapan teknologi rekayasa perangkat lunak.",
        "Menjalin kerjasama dengan institusi pendidikan, industri, dan pemerintah baik nasional maupun internasional.",
        "Mengembangkan budaya akademik yang mendukung kreativitas, inovasi, dan kewirausahaan."
      ],
      "contactInfo": {
        "address": "Jl. Raya Kampus No. 123, Bandung, Jawa Barat 40132",
        "phone": "+62 22 1234567",
        "email": "info.trpl@kampus.ac.id",
        "mapEmbedUrl": "https://www.google.com/maps/embed?pb=..."
      },
      "createdAt": "2023-08-01T00:00:00.000Z",
      "updatedAt": "2024-01-15T11:30:00.000Z"
    }
  },
  "meta": {}
}
```

---

### POST /api/contact-form-submissions

**Deskripsi:** Submit form kontak dari pengunjung website. Endpoint ini bersifat Public.

**Request:**

```http
POST /api/contact-form-submissions
Content-Type: application/json

{
  "data": {
    "name": "Andi Prasetyo",
    "email": "andi.prasetyo@email.com",
    "subject": "Pertanyaan tentang Pendaftaran Program Studi TRPL",
    "message": "Selamat siang, saya ingin menanyakan informasi mengenai persyaratan pendaftaran mahasiswa baru Program Studi TRPL untuk tahun akademik 2024/2025. Apakah ada jalur undangan khusus? Terima kasih.",
    "submissionDate": "2024-02-01T09:30:00.000Z"
  }
}
```

**Catatan:** Field `submissionDate` bersifat opsional — jika tidak disertakan, server akan mengisi otomatis dengan waktu sekarang.

**Response (200 OK):**

```json
{
  "data": {
    "id": 42,
    "attributes": {
      "name": "Andi Prasetyo",
      "email": "andi.prasetyo@email.com",
      "subject": "Pertanyaan tentang Pendaftaran Program Studi TRPL",
      "message": "Selamat siang, saya ingin menanyakan informasi mengenai persyaratan pendaftaran mahasiswa baru Program Studi TRPL untuk tahun akademik 2024/2025. Apakah ada jalur undangan khusus? Terima kasih.",
      "submissionDate": "2024-02-01T09:30:00.000Z",
      "createdAt": "2024-02-01T09:30:05.000Z",
      "updatedAt": "2024-02-01T09:30:05.000Z"
    }
  },
  "meta": {}
}
```

**Response (400 Bad Request — Validasi Gagal):**

```json
{
  "data": null,
  "error": {
    "status": 400,
    "name": "ValidationError",
    "message": "2 errors occurred",
    "details": {
      "errors": [
        {
          "path": ["email"],
          "message": "email must be a valid email",
          "name": "ValidationError"
        },
        {
          "path": ["message"],
          "message": "message must be at least 10 characters",
          "name": "ValidationError"
        }
      ]
    }
  }
}
```

**Field yang diperlukan (required):**

| Field | Tipe | Validasi |
|---|---|---|
| `name` | string | Required |
| `email` | string | Required, format email valid |
| `subject` | string | Required |
| `message` | text | Required, minimal 10 karakter |
| `submissionDate` | datetime | Opsional, auto-filled jika tidak diisi |

---

## Contoh Filter & Sort

### Filter Artikel berdasarkan Category

Tampilkan hanya artikel dengan category "berita":

```http
GET /api/articles?filters[category][$eq]=berita&populate=coverImage
```

Tampilkan artikel dari category "pengumuman" atau "berita":

```http
GET /api/articles?filters[category][$in][0]=pengumuman&filters[category][$in][1]=berita
```

### Sort Artikel berdasarkan Tanggal (terbaru ke terlama)

```http
GET /api/articles?sort=publishedDate:desc&pagination[page]=1&pagination[pageSize]=10
```

### Pagination Halaman 2

Ambil halaman ke-2 dari daftar artikel, 10 artikel per halaman:

```http
GET /api/articles?sort=publishedDate:desc&pagination[page]=2&pagination[pageSize]=10&populate=coverImage
```

**Response meta akan menunjukkan:**

```json
"meta": {
  "pagination": {
    "page": 2,
    "pageSize": 10,
    "pageCount": 5,
    "total": 48
  }
}
```

### Filter Proyek Mahasiswa berdasarkan Tahun

Tampilkan proyek dari tahun 2023:

```http
GET /api/student-projects?filters[year][$eq]=2023&populate=screenshots
```

Tampilkan proyek dari tahun 2022 ke atas:

```http
GET /api/student-projects?filters[year][$gte]=2022&sort=year:desc
```

### Filter Dosen berdasarkan Bidang Keahlian

Cari dosen dengan bidang keahlian yang mengandung kata "Machine Learning":

```http
GET /api/faculties?filters[expertiseArea][$containsi]=machine+learning&populate=photo
```

### Kombinasi Sort, Filter, dan Pagination

Ambil 5 artikel terbaru dari kategori "artikel", halaman 1, dengan cover image:

```http
GET /api/articles
  ?filters[category][$eq]=artikel
  &sort=publishedDate:desc
  &pagination[page]=1
  &pagination[pageSize]=5
  &populate=coverImage
```

### Seleksi Field Spesifik (mengurangi payload)

Ambil hanya title, slug, dan tanggal dari artikel:

```http
GET /api/articles?fields[0]=title&fields[1]=slug&fields[2]=publishedDate&fields[3]=category
```

### Populate Field Selektif

Populate hanya media field tanpa semua relasi:

```http
GET /api/faculties?populate[photo][fields][0]=url&populate[photo][fields][1]=alternativeText
```

---

## Format Error Response

Semua error dari Strapi mengikuti format amplop yang konsisten:

```json
{
  "data": null,
  "error": {
    "status": <HTTP status code>,
    "name": "<Error class name>",
    "message": "<Human-readable message>",
    "details": {}
  }
}
```

### Daftar Error Umum

| Status | Name | Deskripsi | Contoh Penyebab |
|--------|------|-----------|-----------------|
| 400 | `ValidationError` | Data input tidak memenuhi validasi | Email tidak valid, field required kosong, string terlalu pendek |
| 401 | `UnauthorizedError` | Request tidak memiliki token autentikasi | Akses endpoint terproteksi tanpa Bearer token |
| 403 | `ForbiddenError` | Token valid tapi tidak memiliki permission | Role Public mencoba akses endpoint admin |
| 404 | `NotFoundError` | Resource yang diminta tidak ditemukan | ID tidak ada di database |
| 429 | `TooManyRequestsError` | Melebihi rate limit | Terlalu banyak request dalam waktu singkat |
| 500 | `InternalServerError` | Kesalahan internal server | Database error, konfigurasi salah |

### Contoh Error 422 — Validasi Data

```json
{
  "data": null,
  "error": {
    "status": 422,
    "name": "ValidationError",
    "message": "email must be a valid email address",
    "details": {
      "errors": [
        {
          "path": ["email"],
          "message": "email must be a valid email address",
          "name": "ValidationError"
        }
      ]
    }
  }
}
```

### Contoh Error 401 — Tidak Terautentikasi

```json
{
  "data": null,
  "error": {
    "status": 401,
    "name": "UnauthorizedError",
    "message": "Missing or invalid credentials",
    "details": {}
  }
}
```

### Contoh Error 403 — Akses Ditolak

```json
{
  "data": null,
  "error": {
    "status": 403,
    "name": "ForbiddenError",
    "message": "You are not allowed to perform this action",
    "details": {}
  }
}
```

### Contoh Error 404 — Tidak Ditemukan

```json
{
  "data": null,
  "error": {
    "status": 404,
    "name": "NotFoundError",
    "message": "Not Found",
    "details": {}
  }
}
```

---

## Panduan Autentikasi

### Langkah 1: Login dan Dapatkan JWT Token

Kirim kredensial admin ke endpoint login:

**Request:**

```http
POST /api/auth/local
Content-Type: application/json

{
  "identifier": "admin@kampus.ac.id",
  "password": "PasswordRahasia123!"
}
```

**Response (200 OK):**

```json
{
  "jwt": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiaWF0IjoxNzA2NzY3NjAwLCJleHAiOjE3MDkzNTk2MDB9.abcdefghijklmnopqrstuvwxyz",
  "user": {
    "id": 1,
    "username": "admintrpl",
    "email": "admin@kampus.ac.id",
    "provider": "local",
    "confirmed": true,
    "blocked": false,
    "role": {
      "id": 1,
      "name": "Super Admin",
      "type": "super_admin"
    },
    "createdAt": "2023-08-01T00:00:00.000Z",
    "updatedAt": "2024-01-15T08:00:00.000Z"
  }
}
```

**Response (400 — Kredensial Salah):**

```json
{
  "data": null,
  "error": {
    "status": 400,
    "name": "ValidationError",
    "message": "Invalid identifier or password",
    "details": {
      "errors": [
        {
          "path": [],
          "message": "Invalid identifier or password",
          "name": "ValidationError"
        }
      ]
    }
  }
}
```

---

### Langkah 2: Gunakan JWT Token di Subsequent Requests

Sertakan token di header `Authorization` untuk mengakses endpoint yang memerlukan autentikasi:

```http
GET /api/users/me
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json
```

**Response /api/users/me (200 OK):**

```json
{
  "id": 1,
  "username": "admintrpl",
  "email": "admin@kampus.ac.id",
  "provider": "local",
  "confirmed": true,
  "blocked": false,
  "createdAt": "2023-08-01T00:00:00.000Z",
  "updatedAt": "2024-01-15T08:00:00.000Z"
}
```

---

### Langkah 3: Contoh Request Terautentikasi (Create Article)

Menggunakan token untuk membuat artikel baru:

```http
POST /api/articles
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "data": {
    "title": "Prestasi Mahasiswa TRPL di Kompetisi Nasional",
    "slug": "prestasi-mahasiswa-trpl-kompetisi-nasional-2024",
    "content": "<p>Tim mahasiswa Program Studi TRPL berhasil meraih juara pertama dalam Kompetisi Pengembangan Aplikasi Nasional 2024 yang diselenggarakan di Jakarta.</p>",
    "author": "Dr. Budi Santoso, M.Kom",
    "publishedDate": "2024-02-01",
    "category": "berita",
    "excerpt": "Tim mahasiswa TRPL meraih juara pertama dalam Kompetisi Pengembangan Aplikasi Nasional 2024."
  }
}
```

**Response (200 OK):**

```json
{
  "data": {
    "id": 25,
    "attributes": {
      "title": "Prestasi Mahasiswa TRPL di Kompetisi Nasional",
      "slug": "prestasi-mahasiswa-trpl-kompetisi-nasional-2024",
      "author": "Dr. Budi Santoso, M.Kom",
      "publishedDate": "2024-02-01",
      "category": "berita",
      "excerpt": "Tim mahasiswa TRPL meraih juara pertama dalam Kompetisi Pengembangan Aplikasi Nasional 2024.",
      "createdAt": "2024-02-01T10:00:00.000Z",
      "updatedAt": "2024-02-01T10:00:00.000Z",
      "publishedAt": null
    }
  },
  "meta": {}
}
```

---

### Informasi Token

| Item | Nilai |
|---|---|
| **Algoritma** | HS256 (HMAC-SHA256) |
| **Masa Berlaku Default** | 30 hari |
| **Lokasi Penyimpanan (Frontend)** | `localStorage` atau `sessionStorage` (sesuai kebutuhan) |
| **Format Header** | `Authorization: Bearer <token>` |

> **Catatan Keamanan:** Jangan menyimpan JWT token di dalam kode sumber atau version control. Gunakan environment variables untuk menyimpan secrets. JWT token bersifat stateless — jika token bocor, tidak dapat dibatalkan tanpa mereset secret key Strapi.

---

## Catatan Implementasi Frontend

Contoh penggunaan API dari frontend Next.js (menggunakan `fetch`):

```typescript
// lib/api.ts
const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

export async function getArticles(page = 1, pageSize = 10, category?: string) {
  let url = `${STRAPI_URL}/api/articles?populate=coverImage&sort=publishedDate:desc&pagination[page]=${page}&pagination[pageSize]=${pageSize}`;

  if (category) {
    url += `&filters[category][$eq]=${category}`;
  }

  const res = await fetch(url, {
    next: { revalidate: 3600 }, // ISR: revalidate setiap 1 jam
  });

  if (!res.ok) throw new Error(`API Error: ${res.status}`);
  return res.json();
}

export async function getArticleBySlug(slug: string) {
  const url = `${STRAPI_URL}/api/articles?filters[slug][$eq]=${slug}&populate=*`;

  const res = await fetch(url, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) throw new Error(`API Error: ${res.status}`);
  const data = await res.json();
  return data.data?.[0] ?? null; // Ambil item pertama dari array
}

export async function submitContactForm(formData: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  const res = await fetch(`${STRAPI_URL}/api/contact-form-submissions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ data: formData }),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error?.message || 'Submission failed');
  }

  return res.json();
}
```

---

*Dokumen ini diperbarui terakhir: Februari 2024. Untuk pertanyaan teknis, hubungi tim pengembang di dev@trpl.kampus.ac.id.*
