'use client'

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react'

// ── Types ─────────────────────────────────────────────────────────────────────

export type Theme = 'light' | 'dark' | 'system'
export type ResolvedTheme = 'light' | 'dark'

interface ThemeContextValue {
  /** The value the user explicitly selected ('light' | 'dark' | 'system'). */
  theme: Theme
  /** The actual theme currently applied to the document. */
  resolvedTheme: ResolvedTheme
  /** Change the active theme and persist the choice. */
  setTheme: (theme: Theme) => void
}

// ── Constants ─────────────────────────────────────────────────────────────────

const STORAGE_KEY = 'trpl-theme'

// ── Context ───────────────────────────────────────────────────────────────────

const ThemeContext = createContext<ThemeContextValue | null>(null)

// ── Helpers ───────────────────────────────────────────────────────────────────

/**
 * Reads the system color-scheme preference.
 * Returns 'dark' if the user's OS prefers dark mode, 'light' otherwise.
 * Safe to call in SSR — falls back to 'light' when `window` is unavailable.
 */
function getSystemPreference(): ResolvedTheme {
  if (typeof window === 'undefined') return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

/**
 * Resolves a `Theme` value to a concrete `ResolvedTheme`.
 * 'system' is resolved by checking the OS preference.
 */
function resolveTheme(theme: Theme): ResolvedTheme {
  if (theme === 'system') return getSystemPreference()
  return theme
}

/**
 * Applies or removes the `dark` class on `<html>` based on the resolved theme.
 */
function applyThemeToDocument(resolved: ResolvedTheme) {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  if (resolved === 'dark') {
    root.classList.add('dark')
  } else {
    root.classList.remove('dark')
  }
}

// ── Provider ──────────────────────────────────────────────────────────────────

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Initialise with a safe SSR default; the real value is read from
  // localStorage on the client inside the effect below.
  const [theme, setThemeState] = useState<Theme>('system')
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>('light')

  // ── Bootstrap: read localStorage on first client render ───────────────────
  useEffect(() => {
    const stored = (localStorage.getItem(STORAGE_KEY) as Theme | null) ?? 'system'
    const resolved = resolveTheme(stored)
    setThemeState(stored)
    setResolvedTheme(resolved)
    applyThemeToDocument(resolved)
  }, [])

  // ── Listen for OS preference changes when theme === 'system' ──────────────
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (theme !== 'system') return

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

    const handleChange = (e: MediaQueryListEvent) => {
      const resolved: ResolvedTheme = e.matches ? 'dark' : 'light'
      setResolvedTheme(resolved)
      applyThemeToDocument(resolved)
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [theme])

  // ── Public setter ─────────────────────────────────────────────────────────
  const setTheme = useCallback((newTheme: Theme) => {
    const resolved = resolveTheme(newTheme)
    setThemeState(newTheme)
    setResolvedTheme(resolved)
    applyThemeToDocument(resolved)
    localStorage.setItem(STORAGE_KEY, newTheme)
  }, [])

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

// ── Hook ──────────────────────────────────────────────────────────────────────

/**
 * Returns the current theme state and a setter function.
 *
 * Must be used inside a `<ThemeProvider>`.
 *
 * @example
 * const { theme, resolvedTheme, setTheme } = useTheme()
 */
export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext)
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return ctx
}

export default ThemeProvider
