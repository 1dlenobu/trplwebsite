'use client'

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'
import Link from 'next/link'
import { Search } from 'lucide-react'
import { filterSearchResults } from '@/lib/search'
import type { Article, Faculty, SearchResult } from '@/types'

// ── Types ─────────────────────────────────────────────────────────────────────

interface SearchDropdownProps {
  articles: Article[]
  faculties: Faculty[]
}

// ── Helpers ───────────────────────────────────────────────────────────────────

/** Minimum query length before triggering a search / showing dropdown. */
const MIN_QUERY_LENGTH = 2

/** Debounce delay in milliseconds. */
const DEBOUNCE_MS = 300

/**
 * Wraps every occurrence of `term` in the `text` string with a
 * highlighted `<mark>` element.  The match is case-insensitive.
 * Returns an array of React nodes so it can be used inside JSX.
 */
function highlightMatch(text: string, term: string): React.ReactNode {
  if (!term || term.length < MIN_QUERY_LENGTH) return text

  const regex = new RegExp(`(${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi')
  const parts = text.split(regex)

  return parts.map((part, index) =>
    regex.test(part) ? (
      <mark
        key={index}
        className="bg-yellow-200 dark:bg-yellow-800 rounded px-0.5 not-italic"
      >
        {part}
      </mark>
    ) : (
      part
    ),
  )
}

// ── Section Header ────────────────────────────────────────────────────────────

function SectionHeader({ label }: { label: string }) {
  return (
    <li
      className="px-3 pt-2 pb-1 text-xs font-semibold uppercase tracking-wider text-secondary-400 dark:text-secondary-500 select-none"
      role="presentation"
    >
      {label}
    </li>
  )
}

// ── Result Item ───────────────────────────────────────────────────────────────

interface ResultItemProps {
  result: SearchResult
  query: string
  onSelect: () => void
}

function ResultItem({ result, query, onSelect }: ResultItemProps) {
  return (
    <li role="option" aria-selected={false}>
      <Link
        href={result.url}
        onClick={onSelect}
        className={[
          'block px-3 py-2 rounded-md mx-1',
          'text-sm text-secondary-800 dark:text-secondary-100',
          'hover:bg-primary-50 dark:hover:bg-primary-900/30',
          'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500',
          'transition-colors duration-150',
        ].join(' ')}
      >
        <span className="font-medium leading-snug">
          {highlightMatch(result.title, query)}
        </span>
        {result.excerpt && (
          <span className="block mt-0.5 text-xs text-secondary-500 dark:text-secondary-400 truncate">
            {result.excerpt}
          </span>
        )}
      </Link>
    </li>
  )
}

// ── SearchDropdown ────────────────────────────────────────────────────────────

/**
 * Client-side search dropdown for articles and faculty members.
 *
 * - Debounces the query 300 ms before calling `filterSearchResults`.
 * - Dropdown appears when query length ≥ 2.
 * - Shows up to 5 articles and 5 faculty results.
 * - Highlights matched term in result titles.
 * - Closes on outside click, Escape key, or result navigation.
 *
 * Requirements: 12.1 – 12.9
 */
export default function SearchDropdown({ articles, faculties }: SearchDropdownProps) {
  const [query, setQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const [isOpen, setIsOpen] = useState(false)

  const containerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // ── Debounce ────────────────────────────────────────────────────────────────

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query)
    }, DEBOUNCE_MS)
    return () => clearTimeout(timer)
  }, [query])

  // ── Derived search results ─────────────────────────────────────────────────

  const results: SearchResult[] =
    debouncedQuery.length >= MIN_QUERY_LENGTH
      ? filterSearchResults({ articles, faculties }, debouncedQuery)
      : []

  const articleResults = results.filter((r) => r.type === 'article')
  const facultyResults = results.filter((r) => r.type === 'faculty')

  const showDropdown = query.length >= MIN_QUERY_LENGTH
  const hasResults = results.length > 0

  // ── Open/close on query change ─────────────────────────────────────────────

  useEffect(() => {
    setIsOpen(query.length >= MIN_QUERY_LENGTH)
  }, [query])

  // ── Close on outside click ─────────────────────────────────────────────────

  useEffect(() => {
    function handleMouseDown(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleMouseDown)
    return () => document.removeEventListener('mousedown', handleMouseDown)
  }, [])

  // ── Close on Escape key ────────────────────────────────────────────────────

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false)
        inputRef.current?.blur()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  // ── Handlers ───────────────────────────────────────────────────────────────

  const handleInputChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setQuery(event.target.value)
    },
    [],
  )

  const handleSelect = useCallback(() => {
    setIsOpen(false)
    setQuery('')
    setDebouncedQuery('')
  }, [])

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <div ref={containerRef} className="relative w-full max-w-sm">
      {/* ── Search Input ── */}
      <div className="relative flex items-center">
        <Search
          size={16}
          aria-hidden="true"
          className="pointer-events-none absolute left-3 text-secondary-400 dark:text-secondary-500"
        />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={handleInputChange}
          placeholder="Cari artikel atau dosen…"
          aria-label="Cari artikel atau dosen"
          role="combobox"
          aria-expanded={isOpen && showDropdown}
          aria-autocomplete="list"
          aria-controls="search-listbox"
          aria-haspopup="listbox"
          className={[
            'w-full rounded-full border py-2 pl-9 pr-4 text-sm',
            'bg-secondary-50 dark:bg-secondary-800',
            'border-secondary-200 dark:border-secondary-700',
            'text-secondary-900 dark:text-secondary-100',
            'placeholder:text-secondary-400 dark:placeholder:text-secondary-500',
            'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500',
            'transition-colors duration-150',
          ].join(' ')}
        />
      </div>

      {/* ── Dropdown ── */}
      {showDropdown && isOpen && (
        <div
          id="search-listbox"
          role="listbox"
          aria-label="Hasil pencarian"
          className={[
            'absolute top-full left-0 z-dropdown mt-1 w-full min-w-[280px]',
            'rounded-xl border shadow-lg',
            'bg-white dark:bg-secondary-900',
            'border-secondary-200 dark:border-secondary-700',
            'overflow-hidden py-1',
          ].join(' ')}
        >
          {!hasResults && debouncedQuery.length >= MIN_QUERY_LENGTH ? (
            // ── Empty state ──
            <p className="px-4 py-3 text-sm text-secondary-500 dark:text-secondary-400">
              Tidak ada hasil ditemukan.
            </p>
          ) : (
            <ul>
              {/* ── Articles section ── */}
              {articleResults.length > 0 && (
                <>
                  <SectionHeader label="Artikel" />
                  {articleResults.map((result) => (
                    <ResultItem
                      key={`article-${result.id}`}
                      result={result}
                      query={debouncedQuery}
                      onSelect={handleSelect}
                    />
                  ))}
                </>
              )}

              {/* ── Faculty section ── */}
              {facultyResults.length > 0 && (
                <>
                  <SectionHeader label="Dosen" />
                  {facultyResults.map((result) => (
                    <ResultItem
                      key={`faculty-${result.id}`}
                      result={result}
                      query={debouncedQuery}
                      onSelect={handleSelect}
                    />
                  ))}
                </>
              )}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}
