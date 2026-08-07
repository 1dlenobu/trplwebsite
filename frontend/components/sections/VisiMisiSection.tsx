// ── Types ─────────────────────────────────────────────────────────────────────

interface VisiMisiSectionProps {
  vision: string;
  mission: string[];
}

// ── Component ─────────────────────────────────────────────────────────────────

/**
 * Vision & Mission section.
 *
 * Displays the program vision as a prominent blockquote / heading,
 * and the mission points as a styled ordered list.
 *
 * Requirements: 6.2, 18.2, 18.3
 */
export default function VisiMisiSection({ vision, mission }: VisiMisiSectionProps) {
  return (
    <section className="section-spacing bg-neutral-50 dark:bg-neutral-900/50">
      <div className="container-padded">
        <div className="mx-auto max-w-3xl">
          {/* Section heading */}
          <h2 className="heading-2 mb-8 text-center text-neutral-900 dark:text-neutral-50">
            Visi &amp; Misi
          </h2>

          {/* Vision */}
          <div className="mb-10">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary-600 dark:text-primary-400">
              Visi
            </h3>
            <blockquote className="border-l-4 border-primary-500 pl-6">
              <p className="font-heading text-xl font-semibold leading-relaxed text-neutral-900 dark:text-neutral-50 md:text-2xl">
                {vision}
              </p>
            </blockquote>
          </div>

          {/* Mission */}
          {mission.length > 0 && (
            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary-600 dark:text-primary-400">
                Misi
              </h3>
              <ol className="space-y-4">
                {mission.map((item, index) => (
                  <li key={index} className="flex gap-4">
                    {/* Numbered marker */}
                    <span
                      aria-hidden="true"
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-100 text-sm font-bold text-primary-700 dark:bg-primary-900/50 dark:text-primary-300"
                    >
                      {index + 1}
                    </span>
                    <p className="pt-0.5 text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
                      {item}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
