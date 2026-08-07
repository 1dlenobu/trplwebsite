/**
 * Search utility for the TRPL Website.
 *
 * Provides client-side filtering of pre-fetched articles and faculty data
 * without any network round-trips, keeping search results available within
 * 500 ms as required by Requirement 12.4.
 */

import type { Article, Faculty, SearchResult } from '@/types';

// Maximum number of results returned per category
const MAX_RESULTS_PER_CATEGORY = 5;

// Minimum query length before attempting a search
const MIN_QUERY_LENGTH = 2;

/**
 * Filter articles and faculty members that match the given search query.
 *
 * Matching is **case-insensitive** and checks the following fields:
 * - Articles: `title`, `content`, `excerpt`
 * - Faculties: `name`, `expertiseArea`
 *
 * Results are grouped with articles first (max 5), then faculties (max 5).
 * Returns an empty array when `query` is empty or shorter than 2 characters.
 *
 * @param data  - Pre-fetched collection of articles and faculties
 * @param query - User-provided search string
 * @returns     Array of `SearchResult` objects, articles before faculties
 *
 * @example
 * const results = filterSearchResults({ articles, faculties }, 'machine learning');
 * // → [{ type: 'article', ... }, { type: 'faculty', ... }]
 */
export function filterSearchResults(
  data: { articles: Article[]; faculties: Faculty[] },
  query: string,
): SearchResult[] {
  const trimmed = query.trim();

  if (trimmed.length < MIN_QUERY_LENGTH) {
    return [];
  }

  const lower = trimmed.toLowerCase();

  // ── Article results ──────────────────────────────────────────────────────

  const articleResults: SearchResult[] = data.articles
    .filter((article) => {
      return (
        article.title.toLowerCase().includes(lower) ||
        article.content.toLowerCase().includes(lower) ||
        article.excerpt.toLowerCase().includes(lower)
      );
    })
    .slice(0, MAX_RESULTS_PER_CATEGORY)
    .map((article) => ({
      type: 'article' as const,
      id: article.id,
      title: article.title,
      url: `/berita/${article.slug}`,
      excerpt: article.excerpt || undefined,
    }));

  // ── Faculty results ───────────────────────────────────────────────────────

  const facultyResults: SearchResult[] = data.faculties
    .filter((faculty) => {
      return (
        faculty.name.toLowerCase().includes(lower) ||
        faculty.expertiseArea.toLowerCase().includes(lower)
      );
    })
    .slice(0, MAX_RESULTS_PER_CATEGORY)
    .map((faculty) => ({
      type: 'faculty' as const,
      id: faculty.id,
      title: faculty.name,
      url: `/dosen/${faculty.id}`,
      excerpt: faculty.expertiseArea || undefined,
    }));

  return [...articleResults, ...facultyResults];
}
