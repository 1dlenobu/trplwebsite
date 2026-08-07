import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getStudentProjectById } from '@/lib/api';
import { Badge } from '@/components/ui';
import ProjectGallery from '@/components/sections/ProjectGallery';

// ISR — revalidate every hour
export const revalidate = 3600;

// ── Types ─────────────────────────────────────────────────────────────────────

interface PortofolioDetailPageProps {
  params: { id: string };
}

// ── Page ─────────────────────────────────────────────────────────────────────

/**
 * Student project detail page (Server Component, ISR).
 *
 * Displays full project info: title, year badge, technologies, description
 * (HTML), team members, GitHub/demo links, and a screenshot gallery
 * managed by the <ProjectGallery> client component.
 *
 * Requirements: 9.3, 9.4, 9.5, 9.6, 9.7
 */
export default async function PortofolioDetailPage({
  params,
}: PortofolioDetailPageProps) {
  const id = Number(params.id);

  if (isNaN(id)) {
    notFound();
  }

  const { data: project, error } = await getStudentProjectById(id);

  if (error || !project) {
    notFound();
  }

  return (
    <div className="section-spacing container-padded">
      {/* ── Back link ──────────────────────────────────────────────── */}
      <div className="mb-8">
        <Link
          href="/portofolio"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded"
        >
          ← Kembali ke Portofolio
        </Link>
      </div>

      {/* ── Project detail article ─────────────────────────────────── */}
      <article className="mx-auto max-w-4xl">
        {/* ── Title + Year ──────────────────────────────────────── */}
        <header className="mb-8">
          <div className="flex flex-wrap items-start gap-3 mb-3">
            <h1 className="heading-1 text-neutral-900 dark:text-neutral-50 flex-1 min-w-0">
              {project.title}
            </h1>
            <Badge variant="secondary" className="shrink-0 mt-1">
              {project.year}
            </Badge>
          </div>

          {/* Technologies */}
          {project.technologies && project.technologies.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4" aria-label="Teknologi yang digunakan">
              {project.technologies.map((tech) => (
                <Badge key={tech} variant="accent">
                  {tech}
                </Badge>
              ))}
            </div>
          )}
        </header>

        {/* ── Description ───────────────────────────────────────── */}
        {project.description && (
          <section aria-labelledby="desc-heading" className="mb-10">
            <h2
              id="desc-heading"
              className="text-lg font-semibold text-neutral-900 dark:text-neutral-50 mb-3"
            >
              Deskripsi Proyek
            </h2>
            <div
              // Strapi returns sanitised HTML content for rich-text fields
              // eslint-disable-next-line react/no-danger
              dangerouslySetInnerHTML={{ __html: project.description }}
              className="prose prose-neutral dark:prose-invert max-w-none"
            />
          </section>
        )}

        {/* ── Team Members ──────────────────────────────────────── */}
        {project.teamMembers && project.teamMembers.length > 0 && (
          <section aria-labelledby="team-heading" className="mb-10">
            <h2
              id="team-heading"
              className="text-lg font-semibold text-neutral-900 dark:text-neutral-50 mb-3"
            >
              Anggota Tim
            </h2>
            <ul className="list-disc list-inside space-y-1">
              {project.teamMembers.map((member, index) => (
                <li
                  key={index}
                  className="text-sm text-neutral-700 dark:text-neutral-300"
                >
                  {member}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* ── Action Links ──────────────────────────────────────── */}
        {(project.githubLink || project.demoLink) && (
          <div className="mb-10 flex flex-wrap gap-3">
            {/* GitHub — outline style */}
            {project.githubLink && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className={[
                  'inline-flex items-center gap-2 rounded-lg px-5 py-2.5',
                  'border border-neutral-300 bg-transparent text-neutral-800',
                  'hover:bg-neutral-100 dark:border-neutral-600 dark:text-neutral-200',
                  'dark:hover:bg-neutral-800',
                  'text-sm font-medium transition-colors duration-150',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500',
                ].join(' ')}
              >
                {/* GitHub icon */}
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
                GitHub
              </a>
            )}

            {/* Demo — primary style */}
            {project.demoLink && (
              <a
                href={project.demoLink}
                target="_blank"
                rel="noopener noreferrer"
                className={[
                  'inline-flex items-center gap-2 rounded-lg px-5 py-2.5',
                  'bg-primary-600 text-white hover:bg-primary-700',
                  'dark:bg-primary-500 dark:hover:bg-primary-600',
                  'text-sm font-medium transition-colors duration-150',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
                ].join(' ')}
              >
                {/* External link icon */}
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
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
                Demo
              </a>
            )}
          </div>
        )}

        {/* ── Screenshots Gallery ────────────────────────────────── */}
        {project.screenshots && project.screenshots.length > 0 && (
          <section aria-labelledby="gallery-heading" className="mb-10">
            <h2
              id="gallery-heading"
              className="text-lg font-semibold text-neutral-900 dark:text-neutral-50 mb-4"
            >
              Galeri Screenshot
            </h2>
            <ProjectGallery screenshots={project.screenshots} />
          </section>
        )}
      </article>
    </div>
  );
}
