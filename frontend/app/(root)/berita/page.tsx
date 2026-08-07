import Link from 'next/link';
import { getArticles } from '@/lib/api';
import ArticleCard from '@/components/sections/ArticleCard';

// SSR — always fetch fresh data (pagination + filter must be up-to-date)
export const dynamic = 'force-dynamic';

// ── Types ─────────────────────────────────────────────────────────────────────

interface BeritaPageProps {
  searchParams: {
    page?: string;
    category?: string;
  };
}

// ── Category filter config ────────────────────────────────────────────────────

const CATEGORIES = [
  { label: 'Semua', value: '' },
  { label: 'Berita', value: 'berita' },
  { label: 'Artikel', value: 'artikel' },
  { label: 'Pengumuman', value: 'pengumuman' },
] as const;

// ── Helpers ───────────────────────────────────────────────────────────────────

/**
 * Build a query-string with updated `page` param, preserving `category`.
 */
function pageHref(page: number, category: string): string {
  const params = new URLSearchParams();
  if (category) params.set('category', category);
  if (page > 1) params.set('page', String(page));
  const qs = params.toString();
  return `/berita${qs ? `?${qs}` : ''}`;
}

/**
 * Build a query-string for a category tab (resets page to 1).
 */
function categoryHref(value: string): string {
  if (!value) return '/berita';
  return `/berita?category=${value}`;
}

/** Clamp a numeric page value between 1 and pageCount. */
function clampPage(raw: string | undefined, pageCount: number): number {
  const parsed = parseInt(raw ?? '1', 10);
  if (isNaN(parsed) || parsed < 1) return 1;
  if (parsed > pageCount && pageCount > 0) return pageCount;
  return parsed;
}

/** Generate an array of page numbers around the current page (max 5 shown). */
function getPageNumbers(currentPage: number, pageCount: number): number[] {
  if (pageCount <= 5) {
    return Array.from({ length: pageCount }, (_, i) => i + 1);
  }
  // Always show 5 numbers; slide the window around current page
  let start = currentPage - 2;
  let end = currentPage + 2;

  if (start < 1) {
    start = 1;
    end = 5;
  }
  if (end > pageCount) {
    end = pageCount;
    start = pageCount - 4;
  }

  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

// ── Page ─────────────────────────────────────────────────────────────────────

/**
 * Berita & Artikel list page (Server Component).
 *
 * Displays a paginated, category-filtered grid of articles.
 * Category tabs and pagination are plain <Link> elements so they
 * work without JavaScript (progressive enhancement).
 *
 * Requirements: 7.1, 7.2, 7.3, 7.4
 */
export default async function BeritaPage({ searchParams }: BeritaPageProps) {
  const currentCategory = searchParams.category ?? '';

  // First fetch to discover pageCount so we can clamp the requested page
  const pageSize = 10;
  const rawPage = searchParams.page;

  // Fetch the requested page (we clamp after getting pageCount; do a preliminary
  // fetch at the raw page value — Strapi safely returns empty data for out-of-range pages)
  const requestedPage = parseInt(rawPage ?? '1', 10);
  const safePage = isNaN(requestedPage) || requestedPage < 1 ? 1 : requestedPage;

  const result = await getArticles({
    page: safePage,
    pageSize,
    category: currentCategory || undefined,
    sort: 'publishedDate:desc',
  });

  const articles = result.data?.data ?? [];
  const pagination = result.data?.meta?.pagination ?? {
    page: safePage,
    pageSize,
    pageCount: 0,
    total: 0,
  };

  const { pageCount, total } = pagination;
  const currentPage = clampPage(rawPage, pageCount || 1);
  const pageNumbers = getPageNumbers(currentPage, pageCount);

  const isFirstPage = currentPage <= 1;
  const isLastPage = currentPage >= pageCount || pageCount === 0;

  return (
    <div className="section-spacing container-padded">
      {/* ── Page Header ──────────────────────────────────────────── */}
      <header className="mb-8">
        <h1 className="heading-1 text-neutral-900 dark:text-neutral-50">
          Berita &amp; Artikel
        </h1>
        {total > 0 && (
          <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
            {total} artikel ditemukan
          </p>
        )}
      </header>

      {/* ── Category Filter Tabs ──────────────────────────────────── */}
      <nav
        aria-label="Filter kategori artikel"
        className="mb-8 flex flex-wrap gap-2"
      >
        {CATEGORIES.map(({ label, value }) => {
          const isActive = currentCategory === value;
          return (
            <Link
              key={value || 'semua'}
              href={categoryHref(value)}
              aria-current={isActive ? 'page' : undefined}
              className={[
                'rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500',
                isActive
                  ? 'bg-primary-600 text-white dark:bg-primary-500 dark:text-white'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700',
              ].join(' ')}
            >
              {label}
            </Link>
          );
        })}
      </nav>

      {/* ── Error State ──────────────────────────────────────────── */}
      {result.error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/40 dark:text-red-400"
        >
          Gagal memuat artikel. Silakan coba lagi nanti.
        </div>
      )}

      {/* ── Article Grid ─────────────────────────────────────────── */}
      {!result.error && articles.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map(({ id, attributes }) => (
            <ArticleCard
              key={id}
              title={attributes.title}
              slug={attributes.slug}
              coverImage={attributes.coverImage}
              author={attributes.author}
              publishedDate={attributes.publishedDate}
              excerpt={attributes.excerpt}
              category={attributes.category}
            />
          ))}
        </div>
      ) : (
        !result.error && (
          <div className="flex min-h-48 flex-col items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 py-16 text-center dark:border-neutral-700 dark:bg-neutral-800/40">
            <p className="text-neutral-500 dark:text-neutral-400">
              Belum ada artikel yang tersedia.
            </p>
          </div>
        )
      )}

      {/* ── Pagination ───────────────────────────────────────────── */}
      {pageCount > 1 && (
        <nav
          aria-label="Navigasi halaman artikel"
          className="mt-10 flex flex-wrap items-center justify-center gap-1"
        >
          {/* Previous */}
          {isFirstPage ? (
            <span
              aria-disabled="true"
              className="inline-flex h-9 min-w-9 cursor-not-allowed items-center justify-center rounded-lg px-3 text-sm font-medium text-neutral-300 dark:text-neutral-600"
            >
              ← Sebelumnya
            </span>
          ) : (
            <Link
              href={pageHref(currentPage - 1, currentCategory)}
              aria-label="Halaman sebelumnya"
              className="inline-flex h-9 min-w-9 items-center justify-center rounded-lg px-3 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
            >
              ← Sebelumnya
            </Link>
          )}

          {/* Page numbers */}
          <div className="flex gap-1">
            {/* Leading ellipsis */}
            {pageNumbers[0] > 1 && (
              <>
                <Link
                  href={pageHref(1, currentCategory)}
                  aria-label="Halaman 1"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
                >
                  1
                </Link>
                {pageNumbers[0] > 2 && (
                  <span className="inline-flex h-9 w-9 items-center justify-center text-sm text-neutral-400 dark:text-neutral-500">
                    …
                  </span>
                )}
              </>
            )}

            {pageNumbers.map((n) => {
              const isCurrentPage = n === currentPage;
              return (
                <Link
                  key={n}
                  href={pageHref(n, currentCategory)}
                  aria-label={`Halaman ${n}`}
                  aria-current={isCurrentPage ? 'page' : undefined}
                  className={[
                    'inline-flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium transition-colors',
                    isCurrentPage
                      ? 'bg-primary-600 text-white dark:bg-primary-500 dark:text-white'
                      : 'text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800',
                  ].join(' ')}
                >
                  {n}
                </Link>
              );
            })}

            {/* Trailing ellipsis */}
            {pageNumbers[pageNumbers.length - 1] < pageCount && (
              <>
                {pageNumbers[pageNumbers.length - 1] < pageCount - 1 && (
                  <span className="inline-flex h-9 w-9 items-center justify-center text-sm text-neutral-400 dark:text-neutral-500">
                    …
                  </span>
                )}
                <Link
                  href={pageHref(pageCount, currentCategory)}
                  aria-label={`Halaman ${pageCount}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
                >
                  {pageCount}
                </Link>
              </>
            )}
          </div>

          {/* Next */}
          {isLastPage ? (
            <span
              aria-disabled="true"
              className="inline-flex h-9 min-w-9 cursor-not-allowed items-center justify-center rounded-lg px-3 text-sm font-medium text-neutral-300 dark:text-neutral-600"
            >
              Berikutnya →
            </span>
          ) : (
            <Link
              href={pageHref(currentPage + 1, currentCategory)}
              aria-label="Halaman berikutnya"
              className="inline-flex h-9 min-w-9 items-center justify-center rounded-lg px-3 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
            >
              Berikutnya →
            </Link>
          )}
        </nav>
      )}
    </div>
  );
}
