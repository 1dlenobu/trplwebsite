# Panduan Kontribusi — Website TRPL

Terima kasih sudah tertarik untuk berkontribusi! Dokumen ini menjelaskan standar dan alur kerja pengembangan yang harus diikuti oleh semua kontributor.

---

## Daftar Isi

1. [Code of Conduct](#code-of-conduct)
2. [Cara Berkontribusi](#cara-berkontribusi)
3. [Setup Lingkungan Pengembangan](#setup-lingkungan-pengembangan)
4. [Branching Strategy](#branching-strategy)
5. [Commit Message Convention](#commit-message-convention)
6. [Pull Request Process](#pull-request-process)
7. [Coding Standards](#coding-standards)
8. [Testing Guidelines](#testing-guidelines)
9. [Struktur Direktori](#struktur-direktori)
10. [Review Checklist](#review-checklist)

---

## Code of Conduct

Semua kontributor diharapkan untuk:

- Berkomunikasi dengan sopan dan konstruktif
- Menghargai perbedaan pendapat dan sudut pandang
- Fokus pada kualitas kode dan pengalaman pengguna
- Memberikan feedback yang spesifik dan actionable saat code review

---

## Cara Berkontribusi

### Melaporkan Bug

1. Cek apakah bug sudah dilaporkan di [GitHub Issues](https://github.com/your-org/trpl-website/issues)
2. Jika belum ada, buat issue baru dengan label `bug`
3. Sertakan langkah reproduksi yang jelas, expected behavior, dan actual behavior
4. Tambahkan screenshot atau log error jika relevan

### Mengusulkan Fitur

1. Buat issue baru dengan label `enhancement`
2. Jelaskan use case, manfaat, dan implementasi yang diusulkan
3. Tunggu diskusi dan persetujuan dari maintainer sebelum mulai coding

### Mengerjakan Issue

1. Assign issue ke dirimu sendiri sebelum mulai
2. Buat branch baru sesuai konvensi yang tercantum di bawah
3. Implementasikan perubahan dengan tests yang memadai
4. Buat Pull Request ke branch `dev`

---

## Setup Lingkungan Pengembangan

Ikuti instruksi lengkap di [README.md](README.md). Ringkasan singkat:

```bash
# Clone dan install
git clone https://github.com/your-org/trpl-website.git
cd trpl-website
npm install

# Setup env vars
cp frontend/.env.local.example frontend/.env.local
cp backend/.env.example backend/.env
# Edit kedua file tersebut sesuai konfigurasi lokal

# Jalankan development server
npm run dev
```

---

## Branching Strategy

Proyek ini menggunakan model **GitFlow** yang disederhanakan:

| Branch | Tujuan |
|--------|--------|
| `main` | Production-ready code. Hanya di-merge melalui PR yang sudah di-review dan lulus CI. |
| `dev` | Integration branch untuk fitur-fitur yang sedang dikembangkan. |
| `feature/<nama>` | Branch untuk fitur baru. Dibuat dari `dev`. |
| `fix/<nama>` | Branch untuk bug fixes. Dibuat dari `dev` (atau `main` untuk hotfix kritis). |
| `chore/<nama>` | Branch untuk perubahan non-fungsional (config, docs, refactor). |

**Contoh penamaan branch:**

```
feature/faculty-profile-page
fix/contact-form-validation
chore/update-dependencies
```

---

## Commit Message Convention

Proyek ini mengikuti [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <deskripsi singkat>

[body opsional — penjelasan lebih detail]

[footer opsional — breaking changes, issue references]
```

### Tipe Commit

| Tipe | Digunakan untuk |
|------|-----------------|
| `feat` | Fitur baru |
| `fix` | Bug fix |
| `docs` | Perubahan dokumentasi |
| `style` | Perubahan formatting (bukan logika) |
| `refactor` | Refactoring kode tanpa perubahan behavior |
| `test` | Menambah atau memperbaiki tests |
| `chore` | Maintenance, update deps, config |
| `perf` | Optimasi performa |
| `ci` | Perubahan CI/CD pipeline |

### Contoh Commit Message

```
feat(frontend): tambahkan dark mode toggle di Navbar

Implementasi ThemeProvider dengan localStorage persistence
dan fallback ke system preference (prefers-color-scheme).

Closes #42
```

```
fix(backend): perbaiki validasi email di ContactFormSubmission

Email dengan karakter khusus (+, .) sebelumnya gagal validasi Strapi.
Perbarui regex validator di schema.json.

Fixes #38
```

---

## Pull Request Process

1. **Pastikan branch kamu up-to-date** dengan `dev` sebelum membuat PR:
   ```bash
   git fetch origin
   git rebase origin/dev
   ```

2. **Jalankan seluruh checks secara lokal** sebelum push:
   ```bash
   npm run lint
   npm run typecheck
   npm run test
   ```

3. **Buat PR ke branch `dev`** (bukan ke `main`)

4. **Isi PR template** dengan:
   - Ringkasan perubahan
   - Issue yang diselesaikan (gunakan `Closes #<nomor>`)
   - Cara testing manual yang dilakukan
   - Screenshot (jika ada perubahan UI)

5. **Minimal 1 reviewer** harus menyetujui PR sebelum di-merge

6. **Squash and merge** digunakan untuk menjaga history yang bersih

7. Hapus branch setelah PR di-merge

---

## Coding Standards

### Umum

- Semua kode menggunakan **TypeScript** — hindari penggunaan `any`
- Gunakan **ESLint** dan **Prettier** yang sudah dikonfigurasi di project
- Ikuti konvensi penamaan yang sudah ada di codebase:
  - **Komponen React**: PascalCase (`ArticleCard.tsx`)
  - **Fungsi dan variabel**: camelCase (`fetchFromStrapi`)
  - **Konstanta global**: SCREAMING_SNAKE_CASE (`MAX_PAGE_SIZE`)
  - **File non-komponen**: kebab-case atau camelCase (`lib/api.ts`, `lib/validation.ts`)
  - **CSS classes**: Tailwind utility classes (hindari CSS custom kecuali diperlukan)

### Frontend (Next.js)

- Gunakan **App Router** — jangan buat file di dalam `pages/`
- Bedakan **Server Components** (default) dan **Client Components** (`"use client"`)
- Gunakan `next/image` untuk semua gambar, **jangan** gunakan `<img>` biasa
- Gunakan `next/link` untuk navigasi internal
- Implementasikan **error boundary** (`error.tsx`) di setiap route segment yang fetch data
- Gunakan **ISR** (`revalidate`) untuk content pages, bukan `no-store`
- Semua warna dan spacing menggunakan **Tailwind design tokens** yang terdefinisi di `tailwind.config.ts`

### Backend (Strapi)

- Jangan modifikasi file yang di-generate Strapi secara langsung kecuali diperlukan
- Konfigurasi Content Types melalui **Strapi Admin Panel** atau skema JSON
- Middleware kustom ditempatkan di `backend/src/middlewares/`
- Jangan hardcode nilai sensitif — selalu gunakan **environment variables**

---

## Testing Guidelines

Setiap perubahan kode harus disertai tests yang sesuai.

### Unit Tests (Vitest)

- Tulis unit test untuk semua fungsi utilitas (`lib/`)
- Tulis unit test untuk semua komponen UI (`components/ui/`)
- Test file ditempatkan berdekatan dengan source file dengan suffix `.test.ts` atau `.test.tsx`
- Gunakan **React Testing Library** untuk test komponen (query by role/label, bukan implementation details)

```bash
# Jalankan unit tests
npm run test --workspace=frontend

# Watch mode
npm run test --workspace=frontend -- --watch
```

### Property-Based Tests (fast-check)

- Digunakan untuk memverifikasi **correctness properties** yang tercantum di `design.md`
- Minimum **100 iterasi** per property (`numRuns: 100`)
- Format tag: `Feature: trpl-website, Property N: <nama property>`
- Gunakan generator yang **smart** — constrain input space sesuai domain problem

```typescript
import * as fc from 'fast-check';
import { describe, it } from 'vitest';

describe('Feature: trpl-website, Property 1: Search Returns Only Matching Results', () => {
  it('all results contain the query term', () => {
    fc.assert(
      fc.property(/* generators */, (input) => {
        // property assertion
      }),
      { numRuns: 100 }
    );
  });
});
```

### E2E Tests (Playwright)

- Tulis E2E test hanya untuk **critical user journeys** (tidak setiap halaman)
- Test file ditempatkan di `frontend/tests/e2e/`
- Gunakan **locators berbasis accessibility** (role, label) bukan CSS selectors

```bash
# Jalankan E2E tests
cd frontend && npx playwright test

# Mode UI
npx playwright test --ui
```

### Coverage Target

| Layer | Target |
|-------|--------|
| Utility functions (`lib/`) | ≥ 80% |
| UI Components (`components/ui/`) | ≥ 70% |
| Page components | Smoke test (renders without error) |
| E2E | 6 critical journeys |

---

## Struktur Direktori

```
trpl-website/
├── frontend/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx
│   │   ├── error.tsx
│   │   ├── not-found.tsx
│   │   └── (root)/
│   │       ├── page.tsx        # Homepage
│   │       ├── berita/
│   │       ├── dosen/
│   │       ├── portofolio/
│   │       ├── fasilitas/
│   │       ├── visi-misi/
│   │       └── kontak/
│   ├── components/
│   │   ├── layout/             # Navbar, Footer, MobileMenu
│   │   ├── ui/                 # Button, Badge, Card, Lightbox, dll.
│   │   ├── sections/           # HeroSection, ArticleCard, ContactForm, dll.
│   │   └── providers/          # ThemeProvider, AnimationProvider
│   ├── lib/
│   │   ├── api.ts              # Centralized Strapi API client
│   │   ├── search.ts           # Search logic
│   │   └── validation.ts       # Form validation
│   ├── types/                  # Shared TypeScript types
│   ├── tests/
│   │   └── e2e/                # Playwright E2E tests
│   ├── .env.local.example
│   ├── next.config.js
│   ├── tailwind.config.ts
│   └── tsconfig.json
│
├── backend/
│   ├── src/
│   │   ├── api/                # Content Type controllers, routes, services
│   │   ├── components/         # Strapi reusable components
│   │   └── middlewares/        # Custom middleware (sanitization, logging)
│   ├── config/
│   │   ├── database.ts
│   │   ├── middlewares.ts
│   │   └── plugins.ts
│   ├── .env.example
│   ├── Dockerfile
│   ├── docker-compose.yml
│   └── API_DOCUMENTATION.md
│
├── .github/
│   └── workflows/
│       └── ci-cd.yml           # GitHub Actions pipeline
│
├── package.json                # Root workspaces
├── README.md
├── CONTRIBUTING.md
└── ADMIN_MANUAL.md
```

---

## Review Checklist

Sebelum mengajukan PR, pastikan semua item berikut terpenuhi:

### Kode

- [ ] Tidak ada `console.log` atau debug code yang tertinggal
- [ ] Tidak ada `any` TypeScript type yang bisa dihindari
- [ ] Tidak ada hardcoded URL, secret, atau credential
- [ ] Semua fungsi baru memiliki JSDoc comment untuk parameter dan return value yang non-trivial
- [ ] Naming conventions konsisten dengan codebase yang ada

### Tests

- [ ] Unit tests ditulis untuk fungsi/komponen baru
- [ ] Semua tests lulus: `npm run test`
- [ ] Type check lulus: `npm run typecheck`
- [ ] Lint lulus: `npm run lint`

### UI/UX (jika ada perubahan frontend)

- [ ] Tampilan dicek di mobile (< 768px), tablet (768-1024px), dan desktop (> 1024px)
- [ ] Dark mode berfungsi dengan benar
- [ ] Semua elemen interaktif memiliki `aria-label` yang sesuai
- [ ] Tidak ada horizontal scrolling yang tidak diinginkan
- [ ] Gambar menggunakan `next/image`

### Backend (jika ada perubahan backend)

- [ ] Environment variables baru didokumentasikan di `.env.example`
- [ ] Endpoint baru didokumentasikan di `API_DOCUMENTATION.md`
- [ ] RBAC permissions dikonfigurasi dengan benar

---

Pertanyaan? Buka diskusi di GitHub Issues atau hubungi maintainer proyek.
