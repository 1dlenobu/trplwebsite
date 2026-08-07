'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Lightbox from '@/components/ui/Lightbox';
import type { StrapiMedia } from '@/types';

// ── Types ─────────────────────────────────────────────────────────────────────

interface FacilityGalleryProps {
  photos: StrapiMedia[];
}

// ── Component ─────────────────────────────────────────────────────────────────

/**
 * Client component that renders a thumbnail grid for facility photos
 * and manages lightbox state.
 *
 * Follows the same pattern as ProjectGallery.tsx — a thin 'use client'
 * wrapper required because Lightbox uses interaction events (useState).
 *
 * Requirements: 10.4, 10.6, 10.7
 */
export default function FacilityGallery({ photos }: FacilityGalleryProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (!photos || photos.length === 0) {
    return null;
  }

  const lightboxImages = photos.map((p) => ({
    url: p.url,
    alt: p.alternativeText ?? 'Foto fasilitas',
    width: p.width ?? undefined,
    height: p.height ?? undefined,
  }));

  function openAt(index: number) {
    setSelectedIndex(index);
    setIsOpen(true);
  }

  return (
    <>
      {/* Thumbnail grid */}
      <div
        className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"
        role="list"
        aria-label="Galeri foto fasilitas"
      >
        {photos.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            role="listitem"
            onClick={() => openAt(index)}
            aria-label={`Buka foto ${index + 1} dari ${photos.length}: ${photo.alternativeText ?? 'Foto fasilitas'}`}
            className={[
              'group relative aspect-video overflow-hidden rounded-lg',
              'bg-neutral-200 dark:bg-neutral-700',
              'cursor-pointer ring-offset-2',
              'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500',
              'transition-opacity duration-150 hover:opacity-90',
            ].join(' ')}
          >
            <Image
              src={photo.url}
              alt={photo.alternativeText ?? `Foto ${index + 1}`}
              fill
              sizes="(max-width: 480px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            {/* Overlay hint */}
            <div
              className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/20 transition-colors duration-150"
              aria-hidden="true"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"
                />
              </svg>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      <Lightbox
        images={lightboxImages}
        initialIndex={selectedIndex}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
}
