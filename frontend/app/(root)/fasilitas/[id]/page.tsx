import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MapPin, Users } from 'lucide-react';
import { getFacilityById } from '@/lib/api';
import FacilityGallery from '@/components/sections/FacilityGallery';

// ISR — revalidate every hour
export const revalidate = 3600;

// ── Types ─────────────────────────────────────────────────────────────────────

interface FasilitasDetailPageProps {
  params: { id: string };
}

// ── Page ─────────────────────────────────────────────────────────────────────

/**
 * Facility detail page (Server Component, ISR).
 *
 * Displays full facility info: name, description (HTML), location,
 * capacity, equipment list, and a photo gallery via FacilityGallery.
 *
 * Requirements: 10.3, 10.4, 10.5
 */
export default async function FasilitasDetailPage({
  params,
}: FasilitasDetailPageProps) {
  const id = Number(params.id);

  if (isNaN(id)) {
    notFound();
  }

  const { data: facility, error } = await getFacilityById(id);

  if (error || !facility) {
    notFound();
  }

  return (
    <div className="section-spacing container-padded">
      {/* ── Back link ──────────────────────────────────────────────── */}
      <div className="mb-8">
        <Link
          href="/fasilitas"
          className={[
            'inline-flex items-center gap-1.5 text-sm font-medium',
            'text-primary-600 hover:text-primary-700',
            'dark:text-primary-400 dark:hover:text-primary-300',
            'transition-colors duration-150',
            'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded',
          ].join(' ')}
        >
          ← Kembali ke Fasilitas
        </Link>
      </div>

      {/* ── Facility detail article ───────────────────────────────── */}
      <article className="mx-auto max-w-4xl">
        {/* ── Header ────────────────────────────────────────────── */}
        <header className="mb-8">
          <h1 className="heading-1 text-neutral-900 dark:text-neutral-50 mb-6">
            {facility.name}
          </h1>

          {/* Meta — location + capacity */}
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
              <MapPin
                size={16}
                className="shrink-0 text-primary-500 dark:text-primary-400"
                aria-hidden="true"
              />
              <span>{facility.location}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
              <Users
                size={16}
                className="shrink-0 text-primary-500 dark:text-primary-400"
                aria-hidden="true"
              />
              <span>Kapasitas: {facility.capacity} orang</span>
            </div>
          </div>
        </header>

        {/* ── Description ───────────────────────────────────────── */}
        {facility.description && (
          <section aria-labelledby="desc-heading" className="mb-10">
            <h2
              id="desc-heading"
              className="text-lg font-semibold text-neutral-900 dark:text-neutral-50 mb-3"
            >
              Deskripsi
            </h2>
            <div
              // Strapi returns sanitised HTML content for rich-text fields
              // eslint-disable-next-line react/no-danger
              dangerouslySetInnerHTML={{ __html: facility.description }}
              className="prose prose-neutral dark:prose-invert max-w-none"
            />
          </section>
        )}

        {/* ── Equipment List ─────────────────────────────────────── */}
        {facility.equipmentList && facility.equipmentList.length > 0 && (
          <section aria-labelledby="equipment-heading" className="mb-10">
            <h2
              id="equipment-heading"
              className="text-lg font-semibold text-neutral-900 dark:text-neutral-50 mb-3"
            >
              Daftar Peralatan
            </h2>
            <ul className="list-disc list-inside space-y-1.5">
              {facility.equipmentList.map((item, index) => (
                <li
                  key={index}
                  className="text-sm text-neutral-700 dark:text-neutral-300"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* ── Photo Gallery ──────────────────────────────────────── */}
        {facility.photoGallery && facility.photoGallery.length > 0 && (
          <section aria-labelledby="gallery-heading" className="mb-10">
            <h2
              id="gallery-heading"
              className="text-lg font-semibold text-neutral-900 dark:text-neutral-50 mb-4"
            >
              Galeri Foto
            </h2>
            <FacilityGallery photos={facility.photoGallery} />
          </section>
        )}
      </article>
    </div>
  );
}
