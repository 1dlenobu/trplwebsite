// ── Media Types ───────────────────────────────────────────────────────────────

export interface StrapiMediaFormat {
  url: string;
  width: number;
  height: number;
  size: number; // in KB
}

export interface StrapiMedia {
  id: number;
  url: string;
  alternativeText: string | null;
  width: number | null;
  height: number | null;
  formats: {
    thumbnail?: StrapiMediaFormat;
    small?: StrapiMediaFormat;
    medium?: StrapiMediaFormat;
    large?: StrapiMediaFormat;
  };
}

// ── Content Types ─────────────────────────────────────────────────────────────

export interface Article {
  id: number;
  title: string;
  slug: string;
  content: string;
  coverImage: StrapiMedia | null;
  author: string;
  publishedDate: string; // ISO date string
  category: 'berita' | 'artikel' | 'pengumuman';
  excerpt: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
}

export interface Faculty {
  id: number;
  name: string;
  nidn: string;
  expertiseArea: string;
  photo: StrapiMedia | null;
  email: string;
  phone: string | null;
  researchInterests: string[];
  createdAt: string;
  updatedAt: string;
}

export interface StudentProject {
  id: number;
  title: string;
  description: string;
  teamMembers: string[];
  technologies: string[];
  screenshots: StrapiMedia[];
  githubLink: string | null;
  demoLink: string | null;
  year: number;
  createdAt: string;
  updatedAt: string;
}

export interface Facility {
  id: number;
  name: string;
  description: string;
  location: string;
  capacity: number;
  equipmentList: string[];
  photoGallery: StrapiMedia[];
  createdAt: string;
  updatedAt: string;
}

export interface Homepage {
  heroTitle: string;
  heroDescription: string;
  vision: string;
  mission: string[];
  contactInfo: {
    address: string;
    phone: string;
    email: string;
    mapEmbedUrl?: string;
  };
}

export interface ContactFormSubmission {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  submissionDate: string;
  createdAt: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// ── Strapi Response Wrappers ───────────────────────────────────────────────────

export interface StrapiPagination {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export type StrapiSingleResponse<T> = {
  data: {
    id: number;
    attributes: T;
  };
  meta: Record<string, unknown>;
};

export type StrapiCollectionResponse<T> = {
  data: Array<{
    id: number;
    attributes: T;
  }>;
  meta: {
    pagination: StrapiPagination;
  };
};

// ── Utility Types ─────────────────────────────────────────────────────────────

export interface SearchResult {
  type: 'article' | 'faculty';
  id: string | number;
  title: string;
  url: string;
  excerpt?: string;
}

export type ApiResponse<T> = {
  data: T | null;
  error: string | null;
};
