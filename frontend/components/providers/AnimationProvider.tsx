'use client';

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

// ── Types ─────────────────────────────────────────────────────────────────────

interface AnimationContextValue {
  /** True when the user has enabled "prefers-reduced-motion" in their OS. */
  reducedMotion: boolean;
}

// ── Helpers ───────────────────────────────────────────────────────────────────

/**
 * Reads the current reduced-motion preference from the OS.
 * SSR-safe: returns `false` (animations on) when `window` is unavailable.
 */
function getReducedMotionPreference(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// ── Context ───────────────────────────────────────────────────────────────────

const AnimationContext = createContext<AnimationContextValue>({
  reducedMotion: false,
});

// ── Provider ──────────────────────────────────────────────────────────────────

/**
 * Provides reduced-motion state to all child components.
 *
 * - Reads `window.matchMedia('(prefers-reduced-motion: reduce)')` on mount.
 * - Subscribes to OS-level changes dynamically.
 * - SSR-safe: defaults to `false` (animations enabled) during server render.
 *
 * Requirements: 19.6, 19.7
 */
export function AnimationProvider({ children }: { children: React.ReactNode }) {
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    // Set initial value from the current OS preference
    setReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return (
    <AnimationContext.Provider value={{ reducedMotion }}>
      {children}
    </AnimationContext.Provider>
  );
}

// ── Hook ──────────────────────────────────────────────────────────────────────

/**
 * Returns `true` when the user prefers reduced motion; `false` otherwise.
 *
 * Can be used standalone — it does NOT throw outside a provider,
 * falling back to the default context value (`reducedMotion: false`).
 *
 * @example
 * const reducedMotion = useReducedMotion();
 * if (reducedMotion) return <StaticFallback />;
 */
export function useReducedMotion(): boolean {
  return useContext(AnimationContext).reducedMotion;
}

// ── Utility ───────────────────────────────────────────────────────────────────

/**
 * Returns the given Framer Motion variant props when `reducedMotion` is false,
 * or an empty object when `reducedMotion` is true — effectively disabling
 * decorative animations for users who prefer reduced motion.
 *
 * @param variants  - Framer Motion props (e.g. `{ initial, animate, exit, transition }`)
 * @param reducedMotion - Whether the user prefers reduced motion
 *
 * @example
 * const reducedMotion = useReducedMotion();
 * <motion.div {...getAnimationProps({ initial: { opacity: 0 }, animate: { opacity: 1 } }, reducedMotion)} />
 */
export function getAnimationProps<T extends Record<string, unknown>>(
  variants: T,
  reducedMotion: boolean
): T | Record<string, never> {
  return reducedMotion ? {} : variants;
}

export default AnimationProvider;
