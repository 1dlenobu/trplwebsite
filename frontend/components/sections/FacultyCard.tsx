import Image from 'next/image';
import Link from 'next/link';
import { Card } from '@/components/ui';
import type { StrapiMedia } from '@/types';

// ── Types ─────────────────────────────────────────────────────────────────────

interface FacultyCardProps {
  id: number;
  name: string;
  nidn: string;
  expertiseArea: string;
  photo: StrapiMedia | null;
}

// ── Component ─────────────────────────────────────────────────────────────────

/**
 * Faculty profile card.
 *
 * Links to /dosen/[id]. Displays a circular photo (or placeholder), name,
 * NIDN, and expertise area. Hover effect lifts the card shadow.
 *
 * Requirements: 8.1, 8.2, 8.7, 8.8
 */
export default function FacultyCard({
  id,
  name,
  nidn,
  expertiseArea,
  photo,
}: FacultyCardProps) {
  return (
    <Link
      href={`/dosen/${id}`}
      className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-xl"
      aria-label={`Lihat profil dosen: ${name}`}
    >
      <Card hover padding="md" className="flex h-full flex-col items-center text-center">
        {/* ── Photo ─────────────────────────────────────────────── */}
        <div className="relative mb-4 h-24 w-24 flex-shrink-0 overflow-hidden rounded-full ring-2 ring-neutral-200 dark:ring-neutral-700 group-hover:ring-primary-400 dark:group-hover:ring-primary-500 transition-all duration-200">
          {photo ? (
            <Image
              src={photo.url}
              alt={photo.alternativeText ?? name}
              fill
              sizes="96px"
              className="object-cover"
            />
          ) : (
            /* Placeholder: grey circle with SVG person icon */
            <div
              className="flex h-full w-full items-center justify-center bg-neutral-200 dark:bg-neutral-700"
              aria-hidden="true"
            >
              <svg
                className="h-12 w-12 text-neutral-400 dark:text-neutral-500"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          )}
        </div>

        {/* ── Info ──────────────────────────────────────────────── */}
        <div className="flex flex-col gap-1">
          {/* Name */}
          <h3 className="font-heading text-base font-semibold leading-snug text-neutral-900 group-hover:text-primary-600 dark:text-neutral-50 dark:group-hover:text-primary-400 transition-colors duration-150">
            {name}
          </h3>

          {/* NIDN */}
          <p className="text-xs text-neutral-400 dark:text-neutral-500">
            NIDN: {nidn}
          </p>

          {/* Expertise area */}
          <p className="mt-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 line-clamp-2">
            {expertiseArea}
          </p>
        </div>
      </Card>
    </Link>
  );
}
