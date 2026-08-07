import { getFaculties } from '@/lib/api';
import FacultyCard from '@/components/sections/FacultyCard';

// ISR — revalidate every hour
export const revalidate = 3600;

// ── Page ─────────────────────────────────────────────────────────────────────

/**
 * Dosen (faculty) list page (Server Component, ISR).
 *
 * Fetches all faculty members sorted alphabetically by name and renders
 * them in a responsive grid of FacultyCard components.
 *
 * Requirements: 8.1, 8.2, 8.7, 8.8
 */
export default async function DosenPage() {
  const result = await getFaculties({ sort: 'name:asc', populate: 'photo' });

  const faculties = result.data?.data ?? [];

  return (
    <div className="section-spacing container-padded">
      {/* ── Page Header ──────────────────────────────────────────── */}
      <header className="mb-10">
        <h1 className="heading-1 text-neutral-900 dark:text-neutral-50">
          Profil Dosen
        </h1>
        {faculties.length > 0 && (
          <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
            {faculties.length} dosen terdaftar
          </p>
        )}
      </header>

      {/* ── Error State ──────────────────────────────────────────── */}
      {result.error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/40 dark:text-red-400"
        >
          Gagal memuat data dosen. Silakan coba lagi nanti.
        </div>
      )}

      {/* ── Faculty Grid ─────────────────────────────────────────── */}
      {!result.error && faculties.length > 0 ? (
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {faculties.map(({ id, attributes }) => (
            <FacultyCard
              key={id}
              id={id}
              name={attributes.name}
              nidn={attributes.nidn}
              expertiseArea={attributes.expertiseArea}
              photo={attributes.photo}
            />
          ))}
        </div>
      ) : (
        !result.error && (
          <div className="flex min-h-48 flex-col items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 py-16 text-center dark:border-neutral-700 dark:bg-neutral-800/40">
            <p className="text-neutral-500 dark:text-neutral-400">
              Belum ada data dosen yang tersedia.
            </p>
          </div>
        )
      )}
    </div>
  );
}
