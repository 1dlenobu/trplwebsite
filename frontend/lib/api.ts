/**
 * Centralized Strapi API client for the TRPL Website frontend.
 *
 * All data fetching from Strapi goes through this module to ensure
 * consistent error handling, caching, and retry behaviour.
 */

import type {
  Article,
  ApiResponse,
  ContactFormData,
  Facility,
  Faculty,
  Homepage,
  StrapiCollectionResponse,
  StudentProject,
} from '@/types';

// ── Base URL ──────────────────────────────────────────────────────────────────

const STRAPI_BASE_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

// ── Core fetch helper ─────────────────────────────────────────────────────────

/**
 * Low-level fetch wrapper that talks to the Strapi REST API.
 *
 * Handles:
 * - Default ISR revalidation (1 hour)
 * - 404 treated as an empty success (no error thrown)
 * - 429 with exponential backoff retry (max 3 retries: 1 s → 2 s → 4 s)
 * - 5xx errors returned as `{ data: null, error: 'API Error: <status>' }`
 * - Network / fetch errors returned as `{ data: null, error: 'Network error. Please try again.' }`
 *
 * @param endpoint - Path relative to the Strapi base URL, e.g. `/api/articles`
 * @param options  - Standard `RequestInit` options (method, body, headers, cache, next, …)
 * @returns        `ApiResponse<T>` — never throws
 */
export async function fetchFromStrapi<T>(
  endpoint: string,
  options?: RequestInit,
): Promise<ApiResponse<T>> {
  const url = `${STRAPI_BASE_URL}${endpoint}`;

  const defaultNext: RequestInit['next'] = { revalidate: 3600 };

  const fetchOptions: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    // Allow callers to override `next` (e.g. `cache: 'no-store'` for POST)
    next: (options as RequestInit & { next?: RequestInit['next'] })?.next ?? defaultNext,
    ...options,
  };

  const MAX_RETRIES = 3;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    try {
      const res = await fetch(url, fetchOptions);

      // 404 — resource not found, treat as empty data (not an error)
      if (res.status === 404) {
        return { data: null, error: null };
      }

      // 429 — rate limited: retry with exponential backoff
      if (res.status === 429) {
        if (attempt < MAX_RETRIES) {
          const delayMs = Math.pow(2, attempt) * 1000; // 1s, 2s, 4s
          await new Promise((resolve) => setTimeout(resolve, delayMs));
          continue;
        }
        // Exhausted retries
        return { data: null, error: `API Error: ${res.status}` };
      }

      // 5xx server errors
      if (res.status >= 500) {
        return { data: null, error: `API Error: ${res.status}` };
      }

      // Any other non-ok status
      if (!res.ok) {
        return { data: null, error: `API Error: ${res.status}` };
      }

      const json = (await res.json()) as { data: T };
      return { data: json.data, error: null };
    } catch {
      // Network / DNS / CORS errors — no retry
      return { data: null, error: 'Network error. Please try again.' };
    }
  }

  // Should be unreachable, but TypeScript requires a return
  return { data: null, error: 'Network error. Please try again.' };
}

// ── Articles ──────────────────────────────────────────────────────────────────

/**
 * Fetch a paginated, optionally filtered list of articles.
 *
 * @param params.page      - 1-based page number (default: 1)
 * @param params.pageSize  - Items per page (default: 10)
 * @param params.category  - Filter by category (`berita` | `artikel` | `pengumuman`)
 * @param params.sort      - Sort string, e.g. `publishedDate:desc`
 */
export async function getArticles(params?: {
  page?: number;
  pageSize?: number;
  category?: string;
  sort?: string;
}): Promise<ApiResponse<StrapiCollectionResponse<Article>>> {
  const query = new URLSearchParams();

  if (params?.page !== undefined)
    query.set('pagination[page]', String(params.page));
  if (params?.pageSize !== undefined)
    query.set('pagination[pageSize]', String(params.pageSize));
  if (params?.category)
    query.set('filters[category][$eq]', params.category);
  if (params?.sort) query.set('sort', params.sort);

  const qs = query.toString();
  return fetchFromStrapi<StrapiCollectionResponse<Article>>(
    `/api/articles${qs ? `?${qs}` : ''}`,
  );
}

/**
 * Fetch a single article by its URL slug.
 *
 * Returns `{ data: null, error: null }` when no article matches the slug.
 *
 * @param slug - The article's unique slug string
 */
export async function getArticleBySlug(
  slug: string,
): Promise<ApiResponse<Article | null>> {
  const query = new URLSearchParams({
    'filters[slug][$eq]': slug,
    'pagination[pageSize]': '1',
  });

  type CollectionResult = StrapiCollectionResponse<Article>;
  const result = await fetchFromStrapi<CollectionResult>(
    `/api/articles?${query.toString()}`,
  );

  if (result.error !== null) return { data: null, error: result.error };

  const items = result.data?.data;
  if (!items || items.length === 0) return { data: null, error: null };

  // Merge id into attributes for convenience
  const { id, attributes } = items[0];
  return { data: { id, ...attributes } as unknown as Article, error: null };
}

/**
 * Fetch a single article by its numeric Strapi ID.
 *
 * @param id - The article's numeric ID
 */
export async function getArticleById(
  id: number,
): Promise<ApiResponse<Article | null>> {
  type SingleResult = { id: number; attributes: Omit<Article, 'id'> };
  const result = await fetchFromStrapi<SingleResult>(`/api/articles/${id}`);

  if (result.error !== null) return { data: null, error: result.error };
  if (!result.data) return { data: null, error: null };

  const { id: articleId, attributes } = result.data;
  return {
    data: { id: articleId, ...attributes } as unknown as Article,
    error: null,
  };
}

// ── Faculties ─────────────────────────────────────────────────────────────────

/**
 * Fetch a list of faculty members.
 *
 * @param params.sort     - Sort string, e.g. `name:asc`
 * @param params.populate - Comma-separated relations/media to populate (e.g. `photo`)
 */
export async function getFaculties(params?: {
  sort?: string;
  populate?: string;
}): Promise<ApiResponse<StrapiCollectionResponse<Faculty>>> {
  const query = new URLSearchParams();

  if (params?.sort) query.set('sort', params.sort);
  if (params?.populate) query.set('populate', params.populate);

  const qs = query.toString();
  return fetchFromStrapi<StrapiCollectionResponse<Faculty>>(
    `/api/faculties${qs ? `?${qs}` : ''}`,
  );
}

/**
 * Fetch a single faculty member by their numeric Strapi ID.
 *
 * @param id - The faculty member's numeric ID
 */
export async function getFacultyById(
  id: number,
): Promise<ApiResponse<Faculty | null>> {
  type SingleResult = { id: number; attributes: Omit<Faculty, 'id'> };
  const result = await fetchFromStrapi<SingleResult>(`/api/faculties/${id}`);

  if (result.error !== null) return { data: null, error: result.error };
  if (!result.data) return { data: null, error: null };

  const { id: facultyId, attributes } = result.data;
  return {
    data: { id: facultyId, ...attributes } as unknown as Faculty,
    error: null,
  };
}

// ── Student Projects ──────────────────────────────────────────────────────────

/**
 * Fetch a paginated, optionally filtered list of student projects.
 *
 * @param params.page      - 1-based page number
 * @param params.pageSize  - Items per page
 * @param params.year      - Filter by project year (4-digit number)
 */
export async function getStudentProjects(params?: {
  page?: number;
  pageSize?: number;
  year?: number;
}): Promise<ApiResponse<StrapiCollectionResponse<StudentProject>>> {
  const query = new URLSearchParams();

  if (params?.page !== undefined)
    query.set('pagination[page]', String(params.page));
  if (params?.pageSize !== undefined)
    query.set('pagination[pageSize]', String(params.pageSize));
  if (params?.year !== undefined)
    query.set('filters[year][$eq]', String(params.year));

  const qs = query.toString();
  return fetchFromStrapi<StrapiCollectionResponse<StudentProject>>(
    `/api/student-projects${qs ? `?${qs}` : ''}`,
  );
}

/**
 * Fetch a single student project by its numeric Strapi ID.
 *
 * @param id - The student project's numeric ID
 */
export async function getStudentProjectById(
  id: number,
): Promise<ApiResponse<StudentProject | null>> {
  type SingleResult = { id: number; attributes: Omit<StudentProject, 'id'> };
  const result = await fetchFromStrapi<SingleResult>(
    `/api/student-projects/${id}`,
  );

  if (result.error !== null) return { data: null, error: result.error };
  if (!result.data) return { data: null, error: null };

  const { id: projectId, attributes } = result.data;
  return {
    data: { id: projectId, ...attributes } as unknown as StudentProject,
    error: null,
  };
}

// ── Facilities ────────────────────────────────────────────────────────────────

/**
 * Fetch a list of all facilities (labs, rooms, equipment, etc.).
 */
export async function getFacilities(): Promise<
  ApiResponse<StrapiCollectionResponse<Facility>>
> {
  return fetchFromStrapi<StrapiCollectionResponse<Facility>>('/api/facilities');
}

/**
 * Fetch a single facility by its numeric Strapi ID.
 *
 * @param id - The facility's numeric ID
 */
export async function getFacilityById(
  id: number,
): Promise<ApiResponse<Facility | null>> {
  type SingleResult = { id: number; attributes: Omit<Facility, 'id'> };
  const result = await fetchFromStrapi<SingleResult>(`/api/facilities/${id}`);

  if (result.error !== null) return { data: null, error: result.error };
  if (!result.data) return { data: null, error: null };

  const { id: facilityId, attributes } = result.data;
  return {
    data: { id: facilityId, ...attributes } as unknown as Facility,
    error: null,
  };
}

// ── Homepage ──────────────────────────────────────────────────────────────────

/**
 * Fetch the Homepage Single Type content (hero, vision, mission, contact info).
 *
 * Returns `{ data: null, error: null }` if the homepage has not been published yet.
 */
export async function getHomepage(): Promise<ApiResponse<Homepage | null>> {
  return fetchFromStrapi<Homepage>('/api/homepage');
}

// ── Contact Form ──────────────────────────────────────────────────────────────

/**
 * Submit a contact form to the Strapi API.
 *
 * Uses `cache: 'no-store'` and the POST method — the response is never cached.
 * Returns `{ success: true, error: null }` on success, or
 * `{ success: false, error: '<message>' }` on failure.
 *
 * @param data - Contact form payload (name, email, subject, message)
 */
export async function submitContactForm(
  data: ContactFormData,
): Promise<{ success: boolean; error: string | null }> {
  const result = await fetchFromStrapi<unknown>(
    '/api/contact-form-submissions',
    {
      method: 'POST',
      cache: 'no-store',
      body: JSON.stringify({ data }),
    },
  );

  if (result.error !== null) {
    return { success: false, error: result.error };
  }

  return { success: true, error: null };
}
