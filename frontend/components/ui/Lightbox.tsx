'use client'

import React, { useCallback, useEffect } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useReducedMotion } from '@/components/providers/AnimationProvider'

// ── Types ─────────────────────────────────────────────────────────────────────

interface LightboxImage {
  url: string
  alt: string
  width?: number
  height?: number
}

interface LightboxProps {
  images: LightboxImage[]
  initialIndex?: number
  isOpen: boolean
  onClose: () => void
}

// ── Lightbox ──────────────────────────────────────────────────────────────────

/**
 * Full-screen photo lightbox with Framer Motion fade animation,
 * keyboard navigation, and reduced-motion support.
 *
 * Requirements: 10.6, 10.7
 */
export default function Lightbox({
  images,
  initialIndex = 0,
  isOpen,
  onClose,
}: LightboxProps) {
  const reducedMotion = useReducedMotion()

  const [currentIndex, setCurrentIndex] = React.useState(initialIndex)

  // Sync index when the lightbox opens with a new initialIndex
  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(initialIndex)
    }
  }, [isOpen, initialIndex])

  const total = images.length
  const current = images[currentIndex]

  // ── Navigation ─────────────────────────────────────────────────────────────

  const goPrev = useCallback(() => {
    setCurrentIndex((i) => (i - 1 + total) % total)
  }, [total])

  const goNext = useCallback(() => {
    setCurrentIndex((i) => (i + 1) % total)
  }, [total])

  // ── Keyboard handler ───────────────────────────────────────────────────────

  useEffect(() => {
    if (!isOpen) return

    function handleKeyDown(event: KeyboardEvent) {
      switch (event.key) {
        case 'Escape':
          onClose()
          break
        case 'ArrowLeft':
          goPrev()
          break
        case 'ArrowRight':
          goNext()
          break
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose, goPrev, goNext])

  // ── Scroll lock ────────────────────────────────────────────────────────────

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

  // ── Animation variants ─────────────────────────────────────────────────────

  const backdropVariants = reducedMotion
    ? {}
    : {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
      }

  const panelVariants = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, scale: 0.97 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.97 },
      }

  const transition = { duration: 0.2, ease: 'easeOut' }

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <AnimatePresence>
      {isOpen && current && (
        /* ── Backdrop ── */
        <motion.div
          key="lightbox-backdrop"
          {...backdropVariants}
          transition={transition}
          className={[
            'fixed inset-0 z-lightbox',
            'flex items-center justify-center',
            'bg-black/85 backdrop-blur-sm',
            'p-4',
          ].join(' ')}
          role="dialog"
          aria-modal="true"
          aria-label="Galeri foto"
          // Close on backdrop click
          onClick={onClose}
        >
          {/* ── Panel — stops propagation so image clicks don't close ── */}
          <motion.div
            key="lightbox-panel"
            {...panelVariants}
            transition={transition}
            className="relative flex flex-col items-center max-w-5xl w-full max-h-[90vh]"
            // Prevent backdrop click from firing when clicking the panel
            onClick={(e) => e.stopPropagation()}
          >
            {/* ── Top bar: close button (top-right) ── */}
            <div className="flex w-full items-center justify-end mb-3 px-1">
              {/* Close button */}
              <button
                onClick={onClose}
                aria-label="Tutup galeri"
                className={[
                  'flex items-center justify-center',
                  'w-9 h-9 rounded-full',
                  'bg-white/10 hover:bg-white/20',
                  'text-white',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-white',
                  'transition-colors duration-150',
                ].join(' ')}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            {/* ── Image container ── */}
            <div className="relative w-full flex-1 min-h-0 flex items-center justify-center">
              {/* Prev button */}
              {total > 1 && (
                <button
                  onClick={goPrev}
                  aria-label="Foto sebelumnya"
                  className={[
                    'absolute left-2 z-10',
                    'flex items-center justify-center',
                    'w-10 h-10 rounded-full',
                    'bg-black/40 hover:bg-black/60',
                    'text-white',
                    'focus:outline-none focus-visible:ring-2 focus-visible:ring-white',
                    'transition-colors duration-150',
                  ].join(' ')}
                >
                  <ChevronLeft size={22} aria-hidden="true" />
                </button>
              )}

              {/* Image */}
              <div className="relative w-full" style={{ maxHeight: '75vh' }}>
                {current.width && current.height ? (
                  <Image
                    src={current.url}
                    alt={current.alt}
                    width={current.width}
                    height={current.height}
                    className="mx-auto max-h-[75vh] w-auto rounded-lg object-contain shadow-2xl"
                    priority
                  />
                ) : (
                  <div className="relative w-full h-[60vh]">
                    <Image
                      src={current.url}
                      alt={current.alt}
                      fill
                      className="rounded-lg object-contain shadow-2xl"
                      priority
                    />
                  </div>
                )}
              </div>

              {/* Next button */}
              {total > 1 && (
                <button
                  onClick={goNext}
                  aria-label="Foto berikutnya"
                  className={[
                    'absolute right-2 z-10',
                    'flex items-center justify-center',
                    'w-10 h-10 rounded-full',
                    'bg-black/40 hover:bg-black/60',
                    'text-white',
                    'focus:outline-none focus-visible:ring-2 focus-visible:ring-white',
                    'transition-colors duration-150',
                  ].join(' ')}
                >
                  <ChevronRight size={22} aria-hidden="true" />
                </button>
              )}
            </div>

            {/* ── Alt text caption ── */}
            {current.alt && (
              <p className="mt-3 text-center text-sm text-white/70 select-none max-w-lg">
                {current.alt}
              </p>
            )}

            {/* ── Counter ── */}
            <span className="mt-2 text-white/80 text-sm font-medium select-none">
              {currentIndex + 1} / {total}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
