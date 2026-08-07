import React from 'react'

// ── Types ─────────────────────────────────────────────────────────────────────

type BadgeVariant = 'default' | 'primary' | 'secondary' | 'accent' | 'success'

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
}

// ── Style map ─────────────────────────────────────────────────────────────────

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  /** Neutral — general purpose */
  default: [
    'bg-neutral-100 text-neutral-700',
    'dark:bg-neutral-800 dark:text-neutral-300',
  ].join(' '),

  /** Indigo — article categories, nav labels */
  primary: [
    'bg-primary-100 text-primary-700',
    'dark:bg-primary-900/60 dark:text-primary-300',
  ].join(' '),

  /** Slate — secondary labels */
  secondary: [
    'bg-secondary-100 text-secondary-700',
    'dark:bg-secondary-900/60 dark:text-secondary-300',
  ].join(' '),

  /** Amber — technology tags on student projects */
  accent: [
    'bg-accent-100 text-accent-700',
    'dark:bg-accent-900/40 dark:text-accent-300',
  ].join(' '),

  /** Green — status / success indicators */
  success: [
    'bg-green-100 text-green-700',
    'dark:bg-green-900/40 dark:text-green-300',
  ].join(' '),
}

// ── Component ─────────────────────────────────────────────────────────────────

/**
 * Inline badge / pill component.
 *
 * Variants:
 *  - default  → neutral
 *  - primary  → indigo  (article categories)
 *  - secondary → slate
 *  - accent   → amber   (technology tags)
 *  - success  → green
 */
export default function Badge({
  variant = 'default',
  className = '',
  children,
  ...rest
}: BadgeProps) {
  const classes = [
    'inline-flex items-center rounded-full px-2.5 py-0.5',
    'text-xs font-medium leading-none',
    VARIANT_CLASSES[variant],
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <span className={classes} {...rest}>
      {children}
    </span>
  )
}
