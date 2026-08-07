import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getFacultyById } from '@/lib/api';

// ISR — revalidate every hour
export const revalidate = 3600;

// ── Types ─────────────────────────────────────────────────────────────────────

interface DosenDetailPageProps {
  params: { id: string };
}

// ── Page ─────────────────────────────────────────────────────────────────────

/**
 * Faculty detail page (Server Component).
 *
 * Displays full profile: circular photo, name, NIDN, expertise area,
 * clickable email and phone, and a list of research interests.
 *
 * Requirements: 8.3, 8.4, 8.5, 8.6, 8.8
 */
export default async function DosenDetailPage({ params }: DosenDetailPageProps) {
  const id = Number(params.id);

  if (isNaN(id)) {
    notFound();
  }

  const { data: faculty, error } = await getFacultyById(id);

  if (error || !faculty) {
    notFound();
  }

  return (
    <div className="section-spacing container-padded">
      {/* ── Back link ──────────────────────────────────────────────── */}
      <div className="mb-8">
        <Link
          href="/dosen"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded"
        >
          ← Kembali ke Dosen
        </Link>
      </div>

      {/* ── Profile card ───────────────────────────────────────────── */}
      <article className="mx-auto max-w-3xl">
        {/* Header: photo + name + NIDN */}
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start sm:gap-8 mb-10">
          {/* Circular photo */}
          <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-700 ring-4 ring-white dark:ring-neutral-800 shadow-lg">
            {faculty.photo ? (
              <Image
                src={faculty.photo.url}
                alt={faculty.photo.alternativeText ?? faculty.name}
                fill
                sizes="128px"
                className="object-cover"
                priority
              />
            ) : (
              /* Placeholder avatar */
              <div
                className="flex h-full w-full items-center justify-center"
                aria-hidden="true"
              >
                <svg
                  className="h-14 w-14 text-neutral-400 dark:text-neutral-500"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                </svg>
              </div>
            )}
          </div>

          {/* Name + NIDN + expertise area */}
          <div className="text-center sm:text-left">
            <h1 className="heading-1 text-neutral-900 dark:text-neutral-50">
              {faculty.name}
            </h1>
            <p className="mt-2 text-base font-medium text-neutral-500 dark:text-neutral-400">
              NIDN: <span className="text-neutral-700 dark:text-neutral-300">{faculty.nidn}</span>
            </p>
            <p className="mt-1 text-base text-neutral-600 dark:text-neutral-300">
              {faculty.expertiseArea}
            </p>
          </div>
        </div>

        {/* ── Detail fields ───────────────────────────────────────── */}
        <div className="rounded-xl border border-neutral-200 bg-white shadow-card dark:border-neutral-700 dark:bg-neutral-900 divide-y divide-neutral-100 dark:divide-neutral-800">

          {/* Email */}
          <div className="flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-center sm:gap-4">
            <dt className="w-36 shrink-0 text-sm font-semibold text-neutral-500 dark:text-neutral-400">
              Email
            </dt>
            <dd className="text-sm text-neutral-900 dark:text-neutral-50">
              <a
                href={`mailto:${faculty.email}`}
                className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 underline underline-offset-2 transition-colors duration-150"
              >
                {faculty.email}
              </a>
            </dd>
          </div>

          {/* Phone — only rendered if provided */}
          {faculty.phone && (
            <div className="flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-center sm:gap-4">
              <dt className="w-36 shrink-0 text-sm font-semibold text-neutral-500 dark:text-neutral-400">
                Telepon
              </dt>
              <dd className="text-sm text-neutral-900 dark:text-neutral-50">
                <a
                  href={`tel:${faculty.phone}`}
                  className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 underline underline-offset-2 transition-colors duration-150"
                >
                  {faculty.phone}
                </a>
              </dd>
            </div>
          )}

          {/* Research interests */}
          {faculty.researchInterests && faculty.researchInterests.length > 0 && (
            <div className="flex flex-col gap-2 px-6 py-4 sm:flex-row sm:gap-4">
              <dt className="w-36 shrink-0 text-sm font-semibold text-neutral-500 dark:text-neutral-400">
                Minat Riset
              </dt>
              <dd>
                <ul className="list-disc list-inside space-y-1">
                  {faculty.researchInterests.map((interest, index) => (
                    <li
                      key={index}
                      className="text-sm text-neutral-700 dark:text-neutral-300"
                    >
                      {interest}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          )}
        </div>
      </article>
    </div>
  );
}
