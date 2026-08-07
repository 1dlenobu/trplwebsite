import React from 'react'
import Link from 'next/link'

// ── Types ─────────────────────────────────────────────────────────────────────

interface ContactInfo {
  address: string
  phone: string
  email: string
}

interface FooterProps {
  contactInfo?: ContactInfo
}

// ── Constants ─────────────────────────────────────────────────────────────────

const DEFAULT_CONTACT: ContactInfo = {
  address: 'Jl. Kampus Raya No. 1, Kota Pendidikan',
  phone: '+62 000 0000 0000',
  email: 'trpl@kampus.ac.id',
}

/** Navigation categories sesuai Figma design */
const LEARN_MORE_LINKS = [
  { label: 'About Us', href: '/about' },
  { label: 'Press Release', href: '/news' },
  { label: 'Environment', href: '/environment' },
  { label: 'Jobs', href: '/jobs' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Contact Us', href: '/contact' },
]

const TICKETS_BOOKIR_LINKS = [
  { label: 'Lift Tickets', href: '/tickets' },
  { label: 'Season Passes', href: '/passes' },
  { label: 'Vacation Packages', href: '/packages' },
]

const CURRENT_YEAR = new Date().getFullYear()

// ── TRPL Logo Component ───────────────────────────────────────────────────────

function TRPLFooterLogo() {
  return (
    <div className="flex items-center gap-3">
      {/* Logo Icon */}
      <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-lg flex items-center justify-center">
        <span className="text-white font-bold text-xl">T</span>
      </div>
      
      {/* Logo Text */}
      <div className="text-white">
        <div className="font-bold text-2xl tracking-tight">TRPL</div>
        <div className="text-sm text-blue-200 font-medium -mt-1">TEKNOLOGI REKAYASA PERANGKAT LUNAK</div>
      </div>
    </div>
  )
}

// ── Footer ────────────────────────────────────────────────────────────────────

/**
 * Footer sesuai desain Figma:
 * - Background dark dengan border cyan di atas dan bawah
 * - Logo TRPL di kiri
 * - 4 kolom: Learn More, Tickets & Bookir, Contact Us, Social
 * - Social media icons di kanan
 * - Copyright di bawah
 */
export default function Footer({ contactInfo }: FooterProps) {
  const contact = contactInfo ?? DEFAULT_CONTACT

  return (
    <footer
      className="bg-slate-900 text-white relative overflow-hidden"
      aria-label="Footer"
    >
      {/* Top border */}
      <div className="w-full h-1 bg-gradient-to-r from-blue-400 to-cyan-400"></div>
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 sm:py-12">
        {/* ── Main grid ── */}
        <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-5 lg:gap-12">

          {/* Logo - Spans full width on mobile, 2 columns on lg */}
          <div className="md:col-span-2 lg:col-span-2">
            <TRPLFooterLogo />
          </div>

          {/* Learn More */}
          <div className="sm:mt-0">
            <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">Learn More</h3>
            <ul className="space-y-2 sm:space-y-3" role="list">
              {LEARN_MORE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm sm:text-base min-h-[44px] flex items-center"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tickets & Bookir */}
          <div className="sm:mt-0">
            <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">Tickets & Bookir</h3>
            <ul className="space-y-2 sm:space-y-3" role="list">
              {TICKETS_BOOKIR_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm sm:text-base min-h-[44px] flex items-center"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us & Social */}
          <div className="sm:mt-0">
            <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">Contact Us</h3>
            <div className="space-y-3 mb-6">
              <div>
                <div className="text-gray-300 text-xs sm:text-sm">Phone Reservations</div>
                <a
                  href="tel:855-456-7891"
                  className="text-white hover:text-blue-300 transition-colors duration-200 font-medium text-sm sm:text-base min-h-[44px] flex items-center"
                >
                  855-456-7891
                </a>
              </div>
              <div>
                <div className="text-gray-300 text-xs sm:text-sm">Ticket Office</div>
                <a
                  href="tel:855-456-7891"
                  className="text-white hover:text-blue-300 transition-colors duration-200 font-medium text-sm sm:text-base min-h-[44px] flex items-center"
                >
                  855-456-7891
                </a>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Social</h4>
              <div className="flex gap-3 sm:gap-4">
                {/* Facebook */}
                <a
                  href="#"
                  className="w-11 h-11 min-h-[44px] bg-white/10 hover:bg-white/20 rounded flex items-center justify-center transition-colors duration-200"
                  aria-label="Facebook"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>

                {/* Instagram */}
                <a
                  href="#"
                  className="w-11 h-11 min-h-[44px] bg-white/10 hover:bg-white/20 rounded flex items-center justify-center transition-colors duration-200"
                  aria-label="Instagram"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.348-1.051-2.348-2.348s1.051-2.348 2.348-2.348 2.348 1.051 2.348 2.348-1.051 2.348-2.348 2.348zm7.718 0c-1.297 0-2.348-1.051-2.348-2.348s1.051-2.348 2.348-2.348 2.348 1.051 2.348 2.348-1.051 2.348-2.348 2.348z"/>
                  </svg>
                </a>

                {/* Twitter */}
                <a
                  href="#"
                  className="w-11 h-11 min-h-[44px] bg-white/10 hover:bg-white/20 rounded flex items-center justify-center transition-colors duration-200"
                  aria-label="Twitter"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </a>

                {/* YouTube */}
                <a
                  href="#"
                  className="w-11 h-11 min-h-[44px] bg-white/10 hover:bg-white/20 rounded flex items-center justify-center transition-colors duration-200"
                  aria-label="YouTube"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>

                {/* LinkedIn */}
                <a
                  href="#"
                  className="w-11 h-11 min-h-[44px] bg-white/10 hover:bg-white/20 rounded flex items-center justify-center transition-colors duration-200"
                  aria-label="LinkedIn"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ── Copyright line ── */}
        <div className="mt-8 sm:mt-12 pt-4 sm:pt-6 text-center border-t border-slate-700">
          <p className="text-gray-400 text-xs sm:text-sm">
            © {CURRENT_YEAR} All Works | All Rights Reserved
          </p>
        </div>
      </div>

      {/* Bottom border */}
      <div className="w-full h-1 bg-gradient-to-r from-blue-400 to-cyan-400"></div>
    </footer>
  )
}