'use client'

import React, { useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { useReducedMotion } from '@/components/providers/AnimationProvider'

// ── Types ─────────────────────────────────────────────────────────────────────

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

// ── Constants ─────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Lecturer', href: '/dosen' },
  { label: 'Workshop', href: '/workshop' },
  { label: 'News', href: '/berita' },
]

// ── Animation Variants ────────────────────────────────────────────────────────

const drawerVariants = {
  initial: { x: '100%' },
  animate: { x: 0 },
  exit: { x: '100%' },
}

const backdropVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
}

const transition = { type: 'tween', duration: 0.28, ease: 'easeInOut' }

// ── Component ─────────────────────────────────────────────────────────────────

/**
 * Slide-from-right mobile navigation menu.
 *
 * - Respects `useReducedMotion()` — skips slide animation when true.
 * - Closes on Esc key, backdrop click, or link click.
 * - Full dark mode support.
 *
 * Requirements: 13.5, 19.2, 19.6, 19.7
 */
export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname()
  const reducedMotion = useReducedMotion()

  // ── Close on Esc key ───────────────────────────────────────────────────────
  useEffect(() => {
    if (!isOpen) return

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  // ── Prevent background scroll when open ───────────────────────────────────
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  // ── Helpers ────────────────────────────────────────────────────────────────

  function isActive(href: string): boolean {
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(href + '/')
  }

  // ── Animation props (respects reduced motion) ──────────────────────────────
  const drawerMotionProps = reducedMotion
    ? { initial: false as const, animate: {}, exit: {} }
    : { ...drawerVariants, transition }

  const backdropMotionProps = reducedMotion
    ? { initial: false as const, animate: {}, exit: {} }
    : { ...backdropVariants, transition: { duration: 0.2 } }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* ── Dark overlay backdrop ── */}
          <motion.div
            key="mobile-menu-backdrop"
            {...backdropMotionProps}
            className="fixed inset-0 z-overlay bg-black/50"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* ── Drawer panel ── */}
          <motion.div
            id="mobile-menu"
            key="mobile-menu-drawer"
            {...drawerMotionProps}
            className={[
              'fixed top-0 right-0 z-modal',
              'h-full w-4/5 max-w-sm',
              'bg-white dark:bg-neutral-900',
              'shadow-2xl',
              'flex flex-col',
            ].join(' ')}
            aria-label="Menu navigasi mobile"
            role="dialog"
            aria-modal="true"
          >
            {/* ── Header row ── */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-200 dark:border-neutral-700">
              <span className="font-heading font-bold text-lg text-primary-600 dark:text-primary-400">
                TRPL
              </span>

              <button
                onClick={onClose}
                aria-label="Tutup menu navigasi"
                className={[
                  'flex items-center justify-center',
                  'w-10 h-10 rounded-full',
                  'text-neutral-600 dark:text-neutral-300',
                  'hover:bg-neutral-100 dark:hover:bg-neutral-800',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500',
                  'transition-colors duration-150',
                ].join(' ')}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            {/* ── Nav links ── */}
            <nav aria-label="Menu navigasi mobile" className="flex-1 overflow-y-auto py-4">
              <ul role="list" className="flex flex-col px-3">
                {NAV_LINKS.map((link) => {
                  const active = isActive(link.href)
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={onClose}
                        aria-current={active ? 'page' : undefined}
                        className={[
                          'flex items-center px-4 py-3 rounded-lg text-sm font-medium',
                          'transition-colors duration-150',
                          'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500',
                          active
                            ? 'bg-primary-50 text-primary-600 dark:bg-primary-950 dark:text-primary-400'
                            : 'text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800',
                        ].join(' ')}
                      >
                        {link.label}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
