import { MapPin, Phone, Mail } from 'lucide-react';
import { getHomepage } from '@/lib/api';
import ContactForm from '@/components/sections/ContactForm';

// ISR — revalidate every hour
export const revalidate = 3600;

// ── Page ─────────────────────────────────────────────────────────────────────

/**
 * Contact page (Server Component, ISR).
 *
 * Two-column layout on md+ screens:
 * - Left:  contact information (address, phone, email)
 * - Right: <ContactForm> client component
 *
 * Requirements: 14.1, 14.4, 14.6, 14.7, 14.8
 */
export default async function KontakPage() {
  const { data: homepage } = await getHomepage();
  const contactInfo = homepage?.contactInfo ?? null;

  return (
    <div className="section-spacing container-padded">
      {/* ── Page Header ──────────────────────────────────────────── */}
      <header className="mb-12">
        <h1 className="heading-1 text-neutral-900 dark:text-neutral-50">
          Hubungi Kami
        </h1>
        <p className="mt-3 body-large max-w-xl">
          Ada pertanyaan atau ingin berkolaborasi? Kirim pesan kepada kami dan
          kami akan segera menghubungi Anda.
        </p>
      </header>

      {/* ── Two-column layout ─────────────────────────────────────── */}
      <div className="grid gap-12 md:grid-cols-2 lg:gap-16">
        {/* ── Left: Contact info ───────────────────────────────────── */}
        <aside>
          <h2 className="mb-6 text-xl font-semibold text-neutral-900 dark:text-neutral-50">
            Informasi Kontak
          </h2>

          {contactInfo ? (
            <ul className="space-y-6">
              {/* Address */}
              {contactInfo.address && (
                <li className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-50 dark:bg-primary-900/30"
                  >
                    <MapPin
                      size={20}
                      className="text-primary-600 dark:text-primary-400"
                    />
                  </span>
                  <div>
                    <p className="mb-0.5 text-sm font-medium text-neutral-700 dark:text-neutral-300">
                      Alamat
                    </p>
                    <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {contactInfo.address}
                    </p>
                  </div>
                </li>
              )}

              {/* Phone */}
              {contactInfo.phone && (
                <li className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-50 dark:bg-primary-900/30"
                  >
                    <Phone
                      size={20}
                      className="text-primary-600 dark:text-primary-400"
                    />
                  </span>
                  <div>
                    <p className="mb-0.5 text-sm font-medium text-neutral-700 dark:text-neutral-300">
                      Telepon
                    </p>
                    <a
                      href={`tel:${contactInfo.phone.replace(/\s/g, '')}`}
                      className="text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 transition-colors duration-150"
                    >
                      {contactInfo.phone}
                    </a>
                  </div>
                </li>
              )}

              {/* Email */}
              {contactInfo.email && (
                <li className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-50 dark:bg-primary-900/30"
                  >
                    <Mail
                      size={20}
                      className="text-primary-600 dark:text-primary-400"
                    />
                  </span>
                  <div>
                    <p className="mb-0.5 text-sm font-medium text-neutral-700 dark:text-neutral-300">
                      Email
                    </p>
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 transition-colors duration-150"
                    >
                      {contactInfo.email}
                    </a>
                  </div>
                </li>
              )}
            </ul>
          ) : (
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              Informasi kontak tidak tersedia.
            </p>
          )}
        </aside>

        {/* ── Right: Contact form ───────────────────────────────────── */}
        <section aria-labelledby="form-heading">
          <h2
            id="form-heading"
            className="mb-6 text-xl font-semibold text-neutral-900 dark:text-neutral-50"
          >
            Kirim Pesan
          </h2>
          <ContactForm />
        </section>
      </div>
    </div>
  );
}
