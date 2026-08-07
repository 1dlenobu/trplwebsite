import React from 'react'

// ── Types ─────────────────────────────────────────────────────────────────────

type CardPadding = 'none' | 'sm' | 'md' | 'lg'

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Adds a hover shadow transition effect when true */
  hover?: boolean
  /** Inner padding preset */
  padding?: CardPadding
}

// ── Style maps ────────────────────────────────────────────────────────────────

const PADDING_CLASSES: Record<CardPadding, string> = {
  none: '',
  sm:   'p-3',
  md:   'p-5',
  lg:   'p-8',
}

// ── Component ─────────────────────────────────────────────────────────────────

/**
 * Surface card component.
 *
 * Props:
 *  - hover   → enables shadow elevation on hover
 *  - padding → 'none' | 'sm' | 'md' | 'lg'
 *
 * All extra props (including `className`) are forwarded to the underlying div.
 */
const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ hover = false, padding = 'md', className = '', children, ...rest }, ref) => {
    const classes = [
      // Base card appearance
      'rounded-xl border border-neutral-200 bg-white shadow-card',
      'dark:border-neutral-700 dark:bg-neutral-900',
      // Optional hover shadow
      hover
        ? 'transition-shadow duration-200 hover:shadow-card-hover'
        : '',
      // Padding
      PADDING_CLASSES[padding],
      // Caller overrides
      className,
    ]
      .filter(Boolean)
      .join(' ')

    return (
      <div ref={ref} className={classes} {...rest}>
        {children}
      </div>
    )
  },
)

Card.displayName = 'Card'

export default Card
