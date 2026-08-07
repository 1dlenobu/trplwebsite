'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { Sun, Moon, Menu } from 'lucide-react'
import { useTheme } from '@/components/providers/ThemeProvider'
import { useReducedMotion } from '@/components/providers/AnimationProvider'
import MobileMenu from './MobileMenu'

// ── Types ─────────────────────────────────────────────────────────────────────

interface NavLink {
  label: string
  href: string
}

// ── Constants ─────────────────────────────────────────────────────────────────

const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Lecturer', href: '/dosen' },
  { label: 'Workshop', href: '/workshop' },
  { label: 'News', href: '/berita' },
]

// ── Dark Mode Toggle Icon ─────────────────────────────────────────────────────

interface DarkModeToggleProps {
  isDark: boolean
  onClick: () => void
  reducedMotion: boolean
}

function DarkModeToggle({ isDark, onClick, reducedMotion }: DarkModeToggleProps) {
  return (
    <button
      onClick={onClick}
      aria-label="Toggle theme"
      className={[
        'relative flex items-center justify-center',
        'w-10 h-10 rounded-full',
        'text-gray-600 dark:text-gray-300',
        'hover:bg-gray-100 dark:hover:bg-gray-800',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
        'transition-colors duration-200',
      ].join(' ')}
    >
      {reducedMotion ? (
        // Static icon swap — no animation for users who prefer reduced motion
        isDark ? (
          <Sun size={20} aria-hidden="true" />
        ) : (
          <Moon size={20} aria-hidden="true" />
        )
      ) : (
        // Animated rotate transition
        <motion.span
          key={isDark ? 'sun' : 'moon'}
          initial={{ rotate: -90, opacity: 0, scale: 0.8 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 90, opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="flex items-center justify-center"
        >
          {isDark ? (
            <Sun size={20} aria-hidden="true" />
          ) : (
            <Moon size={20} aria-hidden="true" />
          )}
        </motion.span>
      )}
    </button>
  )
}

// ── Desktop Nav Link ──────────────────────────────────────────────────────────

interface NavLinkItemProps {
  href: string
  label: string
  isActive: boolean
}

function NavLinkItem({ href, label, isActive }: NavLinkItemProps) {
  return (
    <Link
      href={href}
      className={[
        'relative text-sm font-medium px-4 py-2',
        'transition-colors duration-150',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded',
        isActive
          ? 'text-blue-600 dark:text-blue-400'
          : 'text-white hover:text-blue-300',
      ].join(' ')}
      aria-current={isActive ? 'page' : undefined}
    >
      {label}
      {/* Active underline indicator */}
      {isActive && (
        <span
          className="absolute bottom-0 left-0 w-full h-0.5 rounded-full bg-blue-400"
          aria-hidden="true"
        />
      )}
    </Link>
  )
}

// ── TRPL Logo Component ───────────────────────────────────────────────────────

function TRPLLogo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-3 hover:opacity-90 transition-opacity duration-150"
      aria-label="TRPL — Halaman Beranda"
    >
      <div className="flex items-center gap-2">
        {/* Logo Icon */}
        <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-lg">T</span>
        </div>
        
        {/* Logo Text */}
        <div className="text-white">
          <div className="font-bold text-xl tracking-tight">TRPL</div>
          <div className="text-xs text-blue-200 font-medium -mt-1">TEKNOLOGI REKAYASA PERANGKAT LUNAK</div>
        </div>
      </div>
    </Link>
  )
}

// ── Navbar ────────────────────────────────────────────────────────────────────

/**
 * Navigation bar sesuai desain Figma:
 * - Background dark dengan logo TRPL di kiri
 * - Menu navigation: Home, About, Lecturer, Workshop, News
 * - Button "Join Now" di kanan
 * - Dark mode toggle
 */
export default function Navbar() {
  const pathname = usePathname()
  const { resolvedTheme, setTheme } = useTheme()
  const reducedMotion = useReducedMotion()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const isDark = resolvedTheme === 'dark'

  function toggleTheme() {
    setTheme(isDark ? 'light' : 'dark')
  }

  function closeMobileMenu() {
    setMobileMenuOpen(false)
  }

  /**
   * Determines whether a nav link is active.
   * The root path "/" is only active when the pathname is exactly "/".
   */
  function isActive(href: string): boolean {
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(href + '/')
  }

  return (
    <>
      <header
        className={[
          'absolute top-0 left-0 right-0 z-50 w-full',
          'bg-slate-900/90 backdrop-blur-md',
          'border-b border-slate-700/50',
        ].join(' ')}
      >
        <nav
          className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4"
          aria-label="Main navigation"
        >
          {/* ── Logo ── */}
          <TRPLLogo />

          {/* ── Desktop Navigation Links ── */}
          <ul
            className="hidden md:flex items-center gap-8"
            role="list"
            aria-label="Navigation links"
          >
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <NavLinkItem
                  href={link.href}
                  label={link.label}
                  isActive={isActive(link.href)}
                />
              </li>
            ))}
          </ul>

          {/* ── Right Controls ── */}
          <div className="flex items-center gap-4">
            {/* Dark mode toggle */}
            <DarkModeToggle
              isDark={isDark}
              onClick={toggleTheme}
              reducedMotion={reducedMotion}
            />

            {/* Join Now Button - Desktop */}
            <Link
              href="/kontak"
              className="hidden md:inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-6 py-2 rounded-full font-medium transition-all duration-300 transform hover:scale-105"
            >
              Join Now
            </Link>

            {/* Hamburger — mobile only */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className={[
                'md:hidden flex items-center justify-center',
                'w-10 h-10 rounded-full',
                'text-white hover:bg-white/10',
                'focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
                'transition-colors duration-200',
              ].join(' ')}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
            >
              <Menu size={22} aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      {/* ── Mobile Menu ── */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={closeMobileMenu}
      />
    </>
  )
}
