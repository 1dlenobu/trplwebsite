import Link from 'next/link';
import { MapPin, Users } from 'lucide-react';
import { getFacilities } from '@/lib/api';

// ISR — revalidate every hour
export const revalidate = 3600;

// ── Page ─────────────────────────────────────────────────────────────────────

/**
 * Facilities list page (Server Component, ISR).
 *
 * Displays all labs and facilities in a responsive card grid.
 * Each card links to the facility detail page.
 *
 * Requirements: 10.1, 10.2
 */
export default async function FasilitasPage() {
  const result = await getFacilities();

  const facilities = result.data?.data ?? [];

  return (
    <div className="section-spacing container-padded">
      {/* ── Page Header ──────────────────────────────────────────── */}
      <header className="mb-10">
        <h1 className="heading-1 text-neutral-900 dark:text-neutral-50">
          Fasilitas &amp; Laboratorium
        </h1>
        {facilities.length > 0 && (
          <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
            {facilities.length} fasilitas tersedia
          </p>
        )}
      </header>

      {/* ── Error State ──────────────────────────────────────────── */}
      {result.error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/40 dark:text-red-400"
        >
          Gagal memuat data fasilitas. Silakan coba lagi nanti.
        </div>
      )}

      {/* ── Facilities Grid ───────────────────────────────────────── */}
      {!result.error && facilities.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map(({ id, attributes }) => (
            <Link
              key={id}
              href={`/fasilitas/${id}`}
              className={[
                'group flex flex-col rounded-xl border border-neutral-200 bg-white shadow-sm',
                'dark:border-neutral-700 dark:bg-neutral-900',
                'hover:shadow-md hover:border-primary-300 dark:hover:border-primary-700',
                'transition-all duration-200',
                'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
              ].join(' ')}
            >
              <div className="flex flex-1 flex-col p-6">
                {/* Name */}
                <h3 className="heading-3 mb-3 text-neutral-900 dark:text-neutral-50 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-150">
                  {attributes.name}
                </h3>

                {/* Description — truncated to 3 lines */}
                <p className="mb-4 flex-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300 line-clamp-3">
                  {attributes.description}
                </p>

                {/* Meta — location + capacity */}
                <div className="mt-auto flex flex-col gap-2 pt-4 border-t border-neutral-100 dark:border-neutral-800">
                  {/* Location */}
                  <div className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
                    <MapPin
                      size={14}
                      className="shrink-0 text-primary-500 dark:text-primary-400"
                      aria-hidden="true"
                    />
                    <span className="truncate">{attributes.location}</span>
                  </div>

                  {/* Capacity */}
                  <div className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
                    <Users
                      size={14}
                      className="shrink-0 text-primary-500 dark:text-primary-400"
                      aria-hidden="true"
                    />
                    <span>Kapasitas: {attributes.capacity} orang</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        !result.error && (
          <div className="flex min-h-48 flex-col items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 py-16 text-center dark:border-neutral-700 dark:bg-neutral-800/40">
            <p className="text-neutral-500 dark:text-neutral-400">
              Belum ada data fasilitas yang tersedia.
            </p>
          </div>
        )
      )}
    </div>
  );
}
