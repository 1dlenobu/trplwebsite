import Link from 'next/link';
import { getStudentProjects } from '@/lib/api';
import ProjectCard from '@/components/sections/ProjectCard';

// Always fetch fresh data so year filter chips reflect latest content
export const dynamic = 'force-dynamic';

// ── Types ─────────────────────────────────────────────────────────────────────

interface PortofolioPageProps {
  searchParams: {
    year?: string;
  };
}

// ── Helpers ───────────────────────────────────────────────────────────────────

/**
 * Build a URL with the given year param (or clear it for "Semua").
 */
function yearHref(year: string | undefined): string {
  if (!year) return '/portofolio';
  return `/portofolio?year=${year}`;
}

// ── Page ─────────────────────────────────────────────────────────────────────

/**
 * Student portfolio list page (Server Component).
 *
 * Fetches all projects in a single request (pageSize: 100) and filters
 * by year client-side via URL search params.
 *
 * Technology filter requires a Client Component wrapper — for now all
 * projects are shown without a technology filter.
 * TODO: add a <TechFilterClient> wrapper component for technology filtering.
 *
 * Requirements: 9.1, 9.2, 9.8, 9.9
 */
export default async function PortofolioPage({ searchParams }: PortofolioPageProps) {
  const selectedYear = searchParams.year ?? '';

  const result = await getStudentProjects({ pageSize: 100 });

  // Extract all projects from the Strapi collection response
  const allProjects = result.data?.data ?? [];

  // Extract unique years, sorted descending (most recent first)
  const years = Array.from(
    new Set(allProjects.map(({ attributes }) => String(attributes.year)))
  ).sort((a, b) => Number(b) - Number(a));

  // Filter by selected year (client-side from already-fetched data)
  const filteredProjects = selectedYear
    ? allProjects.filter(({ attributes }) => String(attributes.year) === selectedYear)
    : allProjects;

  return (
    <div className="section-spacing container-padded">
      {/* ── Page Header ──────────────────────────────────────────── */}
      <header className="mb-8">
        <h1 className="heading-1 text-neutral-900 dark:text-neutral-50">
          Portofolio Mahasiswa
        </h1>
        {allProjects.length > 0 && (
          <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
            {filteredProjects.length} proyek{selectedYear ? ` pada tahun ${selectedYear}` : ' ditemukan'}
          </p>
        )}
      </header>

      {/* ── Year Filter Chips ─────────────────────────────────────── */}
      {years.length > 0 && (
        <nav
          aria-label="Filter tahun proyek"
          className="mb-8 flex flex-wrap gap-2"
        >
          {/* "Semua" chip */}
          <Link
            href={yearHref(undefined)}
            aria-current={!selectedYear ? 'page' : undefined}
            className={[
              'rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-150',
              'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500',
              !selectedYear
                ? 'bg-primary-600 text-white dark:bg-primary-500 dark:text-white'
                : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700',
            ].join(' ')}
          >
            Semua
          </Link>

          {/* Year chips */}
          {years.map((year) => {
            const isActive = selectedYear === year;
            return (
              <Link
                key={year}
                href={yearHref(year)}
                aria-current={isActive ? 'page' : undefined}
                className={[
                  'rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-150',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500',
                  isActive
                    ? 'bg-primary-600 text-white dark:bg-primary-500 dark:text-white'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700',
                ].join(' ')}
              >
                {year}
              </Link>
            );
          })}
        </nav>
      )}

      {/* ── Error state ───────────────────────────────────────────── */}
      {result.error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/40 dark:text-red-400"
        >
          Gagal memuat portofolio. Silakan coba lagi nanti.
        </div>
      )}

      {/* ── Project grid ─────────────────────────────────────────── */}
      {!result.error && filteredProjects.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProjects.map(({ id, attributes }) => (
            <ProjectCard
              key={id}
              id={id}
              title={attributes.title}
              screenshot={attributes.screenshots?.[0] ?? null}
              teamMembers={attributes.teamMembers}
              technologies={attributes.technologies}
              year={attributes.year}
            />
          ))}
        </div>
      ) : (
        !result.error && (
          <div className="flex min-h-48 flex-col items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 py-16 text-center dark:border-neutral-700 dark:bg-neutral-800/40">
            <p className="text-neutral-500 dark:text-neutral-400">
              {selectedYear
                ? `Belum ada proyek untuk tahun ${selectedYear}.`
                : 'Belum ada portofolio yang tersedia.'}
            </p>
            {selectedYear && (
              <Link
                href="/portofolio"
                className="mt-4 text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 transition-colors duration-150"
              >
                Lihat semua proyek
              </Link>
            )}
          </div>
        )
      )}
    </div>
  );
}
