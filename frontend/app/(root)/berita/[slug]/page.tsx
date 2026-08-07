import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getArticleBySlug, getArticles } from '@/lib/api';
import { Badge } from '@/components/ui';
import ArticleCard from '@/components/sections/ArticleCard';

// ISR — revalidate every hour
export const revalidate = 3600;

// ── Types ─────────────────────────────────────────────────────────────────────

interface ArticleDetailPageProps {
  params: { slug: string };
}

// ── Static Params ─────────────────────────────────────────────────────────────

/**
 * Pre-generate all article slugs at build time (SSG).
 *
 * Fetches a large page of slugs from Strapi. Any slug not pre-generated
 * will still be rendered on-demand via ISR.
 */
export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const result = await getArticles({ pageSize: 1000, sort: 'publishedDate:desc' });
  const items = result.data?.data ?? [];
  return items.map(({ attributes }) => ({ slug: attributes.slug }));
}

// ── Helpers ───────────────────────────────────────────────────────────────────

/**
 * Format an ISO date string to a readable Indonesian format, e.g. "15 Januari 2024".
 */
function formatDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

// ── Social Share URLs ─────────────────────────────────────────────────────────

function getShareUrls(slug: string, title: string) {
  // Use a relative URL for share — works both in dev and production
  const pageUrl = `${process.env.NEXT_PUBLIC_SITE_URL ?? ''}/berita/${slug}`;
  const encodedUrl = encodeURIComponent(pageUrl);
  const encodedTitle = encodeURIComponent(title);

  return {
    twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    whatsapp: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
  };
}

// ── Page ─────────────────────────────────────────────────────────────────────

/**
 * Article detail page (Server Component, ISR).
 *
 * Fetches article by slug and renders:
 * - Cover image, category badge, title, author/date
 * - Article HTML content in a prose container
 * - Social sharing links (Twitter, Facebook, WhatsApp)
 * - Related articles grid (max 3, same category)
 *
 * Requirements: 7.5, 7.6, 7.7, 7.8
 */
export default async function ArticleDetailPage({ params }: ArticleDetailPageProps) {
  const { slug } = params;

  // Fetch the article
  const { data: article, error } = await getArticleBySlug(slug);

  // Show 404 if not found or error
  if (error || !article) {
    notFound();
  }

  // Fetch related articles (same category, filter out current)
  const relatedResult = await getArticles({
    category: article.category,
    pageSize: 4,
    sort: 'publishedDate:desc',
  });

  const relatedArticles = (relatedResult.data?.data ?? [])
    .filter(({ attributes }) => attributes.slug !== slug)
    .slice(0, 3);

  const shareUrls = getShareUrls(slug, article.title);
  const coverUrl = article.coverImage?.url ?? null;
  const coverAlt = article.coverImage?.alternativeText ?? article.title;

  return (
    <article className="section-spacing container-padded">
      {/* ── Back link ───────────────────────────────────────────── */}
      <div className="mb-6">
        <Link
          href="/berita"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 hover:text-primary-600 dark:text-neutral-400 dark:hover:text-primary-400 transition-colors duration-150"
          aria-label="Kembali ke halaman Berita"
        >
          ← Kembali ke Berita
        </Link>
      </div>

      {/* ── Breadcrumb ──────────────────────────────────────────── */}
      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400"
      >
        <Link
          href="/"
          className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
        >
          Beranda
        </Link>
        <span aria-hidden="true">›</span>
        <Link
          href="/berita"
          className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
        >
          Berita &amp; Artikel
        </Link>
        <span aria-hidden="true">›</span>
        <span className="text-neutral-700 dark:text-neutral-300 line-clamp-1">
          {article.title}
        </span>
      </nav>

      {/* ── Cover Image ─────────────────────────────────────────── */}
      <div className="relative mb-8 aspect-video w-full overflow-hidden rounded-2xl bg-neutral-200 dark:bg-neutral-800">
        {coverUrl ? (
          <Image
            src={coverUrl}
            alt={coverAlt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 90vw, 1200px"
            className="object-cover"
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center"
            aria-hidden="true"
          >
            <svg
              className="h-16 w-16 text-neutral-400 dark:text-neutral-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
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

      {/* ── Article Header ───────────────────────────────────────── */}
      <header className="mx-auto mb-8 max-w-3xl">
        {/* Category badge */}
        <Badge variant="primary" className="mb-4 capitalize">
          {article.category}
        </Badge>

        {/* Title */}
        <h1 className="heading-1 mb-6 text-neutral-900 dark:text-neutral-50">
          {article.title}
        </h1>

        {/* Author + date */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-neutral-500 dark:text-neutral-400">
          <span className="flex items-center gap-1.5">
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
            <span className="font-medium text-neutral-700 dark:text-neutral-300">
              {article.author}
            </span>
          </span>
          <span aria-hidden="true">·</span>
          <time dateTime={article.publishedDate}>
            {formatDate(article.publishedDate)}
          </time>
        </div>
      </header>

      {/* ── Article Content ──────────────────────────────────────── */}
      <div className="mx-auto max-w-3xl">
        <div
          className="prose prose-neutral max-w-none dark:prose-invert prose-headings:font-heading prose-a:text-primary-600 dark:prose-a:text-primary-400 prose-img:rounded-xl"
          // Strapi returns sanitized HTML content
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        {/* ── Social Sharing ───────────────────────────────────── */}
        <div className="mt-10 border-t border-neutral-200 pt-8 dark:border-neutral-700">
          <p className="mb-4 text-sm font-medium text-neutral-600 dark:text-neutral-400">
            Bagikan artikel ini:
          </p>
          <div className="flex flex-wrap gap-3">
            {/* Twitter / X */}
            <a
              href={shareUrls.twitter}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Bagikan ke Twitter"
              className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700"
            >
              {/* Twitter/X icon */}
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              Twitter
            </a>

            {/* Facebook */}
            <a
              href={shareUrls.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Bagikan ke Facebook"
              className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700"
            >
              {/* Facebook icon */}
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              Facebook
            </a>

            {/* WhatsApp */}
            <a
              href={shareUrls.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Bagikan ke WhatsApp"
              className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700"
            >
              {/* WhatsApp icon */}
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* ── Related Articles ─────────────────────────────────────── */}
      {relatedArticles.length > 0 && (
        <section
          aria-labelledby="related-articles-heading"
          className="mx-auto mt-16 max-w-5xl border-t border-neutral-200 pt-12 dark:border-neutral-700"
        >
          <h2
            id="related-articles-heading"
            className="heading-2 mb-8 text-neutral-900 dark:text-neutral-50"
          >
            Artikel Terkait
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedArticles.map(({ id, attributes }) => (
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
        </section>
      )}
    </article>
  );
}
