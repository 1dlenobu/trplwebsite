import React from 'react'

// ── Types ─────────────────────────────────────────────────────────────────────

type SpinnerSize = 'sm' | 'md' | 'lg'

interface SpinnerProps {
  size?: SpinnerSize
  className?: string
  label?: string
}

// ── Size map ──────────────────────────────────────────────────────────────────

const SIZE_MAP: Record<SpinnerSize, { px: number; cls: string }> = {
  sm: { px: 16, cls: 'w-4 h-4' },
  md: { px: 24, cls: 'w-6 h-6' },
  lg: { px: 40, cls: 'w-10 h-10' },
}

// ── Component ─────────────────────────────────────────────────────────────────

/**
 * Animated SVG spinner.
 * Uses `currentColor` so it inherits the text color of its parent.
 *
 * Sizes:
 *  - sm → 16 px
 *  - md → 24 px (default)
 *  - lg → 40 px
 */
export default function Spinner({
  size = 'md',
  className = '',
  label = 'Memuat...',
}: SpinnerProps) {
  const { px, cls } = SIZE_MAP[size]

  return (
    <svg
      role="status"
      aria-label={label}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      width={px}
      height={px}
      className={[
        cls,
        'animate-spin',
        className,
      ].filter(Boolean).join(' ')}
    >
      {/* Background track */}
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="3"
        className="opacity-20"
      />
      {/* Spinning arc */}
      <path
        d="M12 2a10 10 0 0 1 10 10"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  )
}
