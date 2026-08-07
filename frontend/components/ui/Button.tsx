import React from 'react'
import Spinner from './Spinner'

// ── Types ─────────────────────────────────────────────────────────────────────

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  /** Shows an inline spinner and disables the button while true */
  isLoading?: boolean
}

// ── Style maps ────────────────────────────────────────────────────────────────

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: [
    'bg-primary-600 text-white',
    'hover:bg-primary-700 active:bg-primary-800',
    'focus-visible:outline-primary-600',
    'dark:bg-primary-500 dark:hover:bg-primary-400 dark:active:bg-primary-300',
  ].join(' '),

  secondary: [
    'bg-neutral-100 text-neutral-900',
    'hover:bg-neutral-200 active:bg-neutral-300',
    'focus-visible:outline-neutral-500',
    'dark:bg-neutral-800 dark:text-neutral-100',
    'dark:hover:bg-neutral-700 dark:active:bg-neutral-600',
  ].join(' '),

  ghost: [
    'bg-transparent text-neutral-700',
    'hover:bg-neutral-100 active:bg-neutral-200',
    'focus-visible:outline-neutral-400',
    'dark:text-neutral-200',
    'dark:hover:bg-neutral-800 dark:active:bg-neutral-700',
  ].join(' '),

  outline: [
    'border border-neutral-300 bg-transparent text-neutral-700',
    'hover:bg-neutral-50 active:bg-neutral-100',
    'focus-visible:outline-neutral-400',
    'dark:border-neutral-600 dark:text-neutral-200',
    'dark:hover:bg-neutral-800 dark:active:bg-neutral-700',
  ].join(' '),
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-9 min-h-[36px] px-3 text-xs gap-1.5',
  md: 'h-10 min-h-[40px] px-4 text-sm gap-2',
  lg: 'h-12 min-h-[48px] px-6 text-base gap-2',
}

/**
 * On mobile viewports (below `sm` breakpoint) enforce the 44 px minimum touch
 * target height required by Requirement 13.7.
 */
const MOBILE_MIN_HEIGHT = 'min-h-11' // 44 px via Tailwind (h-11 = 2.75 rem = 44 px)

// ── Component ─────────────────────────────────────────────────────────────────

/**
 * Reusable button component.
 *
 * Variants: primary | secondary | ghost | outline
 * Sizes:    sm | md (default) | lg
 *
 * When `isLoading` is true the button renders an inline Spinner, sets
 * `aria-busy`, and becomes non-interactive (disabled + pointer-events-none).
 */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      isLoading = false,
      disabled,
      className = '',
      children,
      ...rest
    },
    ref,
  ) => {
    const isDisabled = disabled || isLoading

    const classes = [
      // Base
      'inline-flex items-center justify-center font-medium rounded-lg',
      'transition-colors duration-150',
      'focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
      'disabled:cursor-not-allowed disabled:opacity-60',
      // Mobile touch target
      MOBILE_MIN_HEIGHT,
      // Variant + size
      VARIANT_CLASSES[variant],
      SIZE_CLASSES[size],
      // Caller overrides
      className,
    ]
      .filter(Boolean)
      .join(' ')

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        aria-busy={isLoading || undefined}
        className={classes}
        {...rest}
      >
        {isLoading && (
          <Spinner
            size="sm"
            label="Memuat..."
            className="shrink-0"
          />
        )}
        {children}
      </button>
    )
  },
)

Button.displayName = 'Button'

export default Button
