import Image from 'next/image';
import Link from 'next/link';
import { Card, Badge } from '@/components/ui';
import type { StrapiMedia } from '@/types';

// ── Types ─────────────────────────────────────────────────────────────────────

interface ArticleCardProps {
  title: string;
  slug: string;
  coverImage: StrapiMedia | null;
  author: string;
  publishedDate: string;
  excerpt: string;
  category: string;
}

// ── Helpers ───────────────────────────────────────────────────────────────────

/**
 * Format an ISO date string to a short localised format, e.g. "15 Jan 2024".
 * Falls back to the raw string if the date is invalid.
 */
function formatDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

// ── Component ─────────────────────────────────────────────────────────────────

/**
 * Article preview card.
 *
 * The entire card is wrapped in a next/link pointing to /berita/[slug].
 * Shows a cover image (or placeholder div), category badge, truncated excerpt,
 * and author + formatted date footer.
 *
 * Requirements: 6.3, 6.6, 7.2
 */
export default function ArticleCard({
  title,
  slug,
  coverImage,
  author,
  publishedDate,
  excerpt,
  category,
}: ArticleCardProps) {
  return (
    <Link
      href={`/berita/${slug}`}
      className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-xl"
      aria-label={`Baca artikel: ${title}`}
    >
      <Card hover padding="none" className="h-full overflow-hidden">
        {/* Cover image */}
        <div className="relative aspect-video w-full overflow-hidden bg-neutral-200 dark:bg-neutral-700">
          {coverImage ? (
            <Image
              src={coverImage.url}
              alt={coverImage.alternativeText ?? title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div
              className="flex h-full w-full items-center justify-center bg-neutral-200 dark:bg-neutral-700"
              aria-hidden="true"
            >
              <svg
                className="h-12 w-12 text-neutral-400 dark:text-neutral-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
          )}
        </div>

        {/* Card body */}
        <div className="flex flex-col gap-3 p-5">
          {/* Category badge */}
          <Badge variant="primary" className="self-start capitalize">
            {category}
          </Badge>

          {/* Title */}
          <h3 className="font-heading text-lg font-semibold leading-snug text-neutral-900 group-hover:text-primary-600 dark:text-neutral-50 dark:group-hover:text-primary-400 transition-colors duration-150">
            {title}
          </h3>

          {/* Excerpt */}
          <p className="line-clamp-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
            {excerpt}
          </p>

          {/* Footer: author + date */}
          <div className="mt-auto flex items-center justify-between pt-2 text-xs text-neutral-500 dark:text-neutral-500">
            <span className="font-medium">{author}</span>
            <time dateTime={publishedDate}>{formatDate(publishedDate)}</time>
          </div>
        </div>
      </Card>
    </Link>
  );
}
