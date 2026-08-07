import { MapPin, Phone, Mail } from 'lucide-react';

// ── Types ─────────────────────────────────────────────────────────────────────

interface ContactSectionProps {
  contactInfo: {
    address: string;
    phone: string;
    email: string;
  };
}

// ── Component ─────────────────────────────────────────────────────────────────

/**
 * Contact information section.
 *
 * Displays address (plain text), phone (tel: link), and email (mailto: link),
 * each with a corresponding lucide-react icon.
 *
 * Requirements: 6.5, 14.1
 */
export default function ContactSection({ contactInfo }: ContactSectionProps) {
  const { address, phone, email } = contactInfo;

  return (
    <section className="section-spacing">
      <div className="container-padded">
        <div className="mx-auto max-w-3xl">
          {/* Section heading */}
          <h2 className="heading-2 mb-8 text-center text-neutral-900 dark:text-neutral-50">
            Kontak
          </h2>

          {/* Contact items grid */}
          <div className="grid gap-6 sm:grid-cols-3">
            {/* Address */}
            <div className="flex flex-col items-center gap-3 text-center sm:items-start sm:text-left">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-100 text-primary-600 dark:bg-primary-900/50 dark:text-primary-400">
                <MapPin size={20} aria-hidden="true" />
              </div>
              <div>
                <p className="mb-1 text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                  Alamat
                </p>
                <address className="not-italic text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {address}
                </address>
              </div>
            </div>

            {/* Phone */}
            <div className="flex flex-col items-center gap-3 text-center sm:items-start sm:text-left">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-100 text-primary-600 dark:bg-primary-900/50 dark:text-primary-400">
                <Phone size={20} aria-hidden="true" />
              </div>
              <div>
                <p className="mb-1 text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                  Telepon
                </p>
                <a
                  href={`tel:${phone.replace(/\s+/g, '')}`}
                  className="text-sm text-primary-600 hover:text-primary-700 hover:underline dark:text-primary-400 dark:hover:text-primary-300 transition-colors duration-150"
                >
                  {phone}
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex flex-col items-center gap-3 text-center sm:items-start sm:text-left">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-100 text-primary-600 dark:bg-primary-900/50 dark:text-primary-400">
                <Mail size={20} aria-hidden="true" />
              </div>
              <div>
                <p className="mb-1 text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                  Email
                </p>
                <a
                  href={`mailto:${email}`}
                  className="text-sm text-primary-600 hover:text-primary-700 hover:underline dark:text-primary-400 dark:hover:text-primary-300 transition-colors duration-150 break-all"
                >
                  {email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
