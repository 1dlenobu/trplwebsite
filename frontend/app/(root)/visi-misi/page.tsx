import type { Metadata } from 'next';
import { getHomepage } from '@/lib/api';
import VisiMisiSection from '@/components/sections/VisiMisiSection';

// ISR — revalidate every hour
export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Visi & Misi',
};

// ── Page ─────────────────────────────────────────────────────────────────────

/**
 * Vision & Mission dedicated page (Server Component, ISR).
 *
 * Fetches vision + mission data from the homepage Single Type and
 * delegates rendering to the shared <VisiMisiSection> component.
 * Includes a decorative gradient illustration above the section.
 *
 * Requirements: 18.1, 18.2, 18.3, 18.5, 18.6
 */
export default async function VisiMisiPage() {
  const { data: homepage } = await getHomepage();

  return (
    <div className="section-spacing container-padded">
      {/* ── Decorative gradient illustration ─────────────────────── */}
      <div
        aria-hidden="true"
        className={[
          'mx-auto mb-12 max-w-3xl h-2 rounded-full',
          'bg-gradient-to-r from-primary-400 via-secondary-400 to-accent-400',
          'dark:from-primary-600 dark:via-secondary-600 dark:to-accent-600',
          'opacity-60',
        ].join(' ')}
      />

      {/* ── Content ──────────────────────────────────────────────── */}
      {homepage ? (
        <VisiMisiSection
          vision={homepage.vision}
          mission={homepage.mission}
        />
      ) : (
        <p className="text-neutral-500 dark:text-neutral-400 text-center">
          Konten tidak tersedia.
        </p>
      )}
    </div>
  );
}
