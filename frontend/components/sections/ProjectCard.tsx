import Image from 'next/image';
import Link from 'next/link';
import { Card, Badge } from '@/components/ui';
import type { StrapiMedia } from '@/types';

// ── Types ─────────────────────────────────────────────────────────────────────

interface ProjectCardProps {
  id: number;
  title: string;
  screenshot: StrapiMedia | null;
  teamMembers: string[];
  technologies: string[];
  year: number;
}

// ── Component ─────────────────────────────────────────────────────────────────

/**
 * Student project preview card.
 *
 * The entire card links to /portofolio/[id].
 * Shows screenshot (or placeholder), technology badges (max 3 + overflow count),
 * team member names (first 2 + overflow count), and year badge.
 *
 * Requirements: 6.4, 9.2, 9.5
 */
export default function ProjectCard({
  id,
  title,
  screenshot,
  teamMembers,
  technologies,
  year,
}: ProjectCardProps) {
  const MAX_TECH = 3;
  const MAX_MEMBERS = 2;

  const visibleTech = technologies.slice(0, MAX_TECH);
  const extraTech = technologies.length - MAX_TECH;

  const visibleMembers = teamMembers.slice(0, MAX_MEMBERS);
  const extraMembers = teamMembers.length - MAX_MEMBERS;

  return (
    <Link
      href={`/portofolio/${id}`}
      className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-xl"
      aria-label={`Lihat proyek: ${title}`}
    >
      <Card hover padding="none" className="h-full overflow-hidden">
        {/* Screenshot */}
        <div className="relative aspect-video w-full overflow-hidden bg-neutral-200 dark:bg-neutral-700">
          {screenshot ? (
            <Image
              src={screenshot.url}
              alt={screenshot.alternativeText ?? title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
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
                  d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
          )}

          {/* Year badge — overlaid on the image */}
          <div className="absolute right-3 top-3">
            <Badge variant="default" className="bg-white/90 text-neutral-800 dark:bg-neutral-900/90 dark:text-neutral-200">
              {year}
            </Badge>
          </div>
        </div>

        {/* Card body */}
        <div className="flex flex-col gap-3 p-5">
          {/* Title */}
          <h3 className="font-heading text-lg font-semibold leading-snug text-neutral-900 group-hover:text-primary-600 dark:text-neutral-50 dark:group-hover:text-primary-400 transition-colors duration-150">
            {title}
          </h3>

          {/* Technology badges */}
          {technologies.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {visibleTech.map((tech) => (
                <Badge key={tech} variant="accent">
                  {tech}
                </Badge>
              ))}
              {extraTech > 0 && (
                <Badge variant="default">+{extraTech} lagi</Badge>
              )}
            </div>
          )}

          {/* Team members */}
          {teamMembers.length > 0 && (
            <p className="text-xs text-neutral-500 dark:text-neutral-500">
              <span className="font-medium text-neutral-700 dark:text-neutral-300">
                Tim:{' '}
              </span>
              {visibleMembers.join(', ')}
              {extraMembers > 0 && (
                <span className="text-neutral-400 dark:text-neutral-600">
                  {' '}+{extraMembers} lagi
                </span>
              )}
            </p>
          )}
        </div>
      </Card>
    </Link>
  );
}
