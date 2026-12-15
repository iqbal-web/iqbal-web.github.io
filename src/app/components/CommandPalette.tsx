'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { profile } from '@/contents/profile'
import { sections } from './nav'
import { useTheme } from '../context/ThemeContext'

type Command = { label: string; hint: string; run: () => void }

export default function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter()
  const { theme, toggleTheme } = useTheme()
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const commands: Command[] = useMemo(() => {
    const go = (id: string) => () => router.push(`/#${id}`)
    const ext = (url: string) => () => window.open(url, '_blank', 'noopener,noreferrer')
    return [
      ...sections.map((s, i) => ({
        label: `Go to ${s.label}`,
        hint: `0${i + 1}`,
        run: go(s.id),
      })),
      { label: `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`, hint: 'theme', run: toggleTheme },
      { label: 'Open my CV', hint: 'page', run: () => router.push(profile.resume) },
      { label: 'Open GitHub', hint: 'link', run: ext(profile.links.github) },
      { label: 'Open WordPress.org profile', hint: 'link', run: ext(profile.links.wordpress) },
      { label: 'Open LinkedIn', hint: 'link', run: ext(profile.links.linkedin) },
    ]
  }, [router, theme, toggleTheme])

  const filtered = commands.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()))

  useEffect(() => {
    if (open) {
      setQuery('')
      setActive(0)
      setTimeout(() => inputRef.current?.focus(), 20)
    }
  }, [open])

  const runAt = (i: number) => {
    const cmd = filtered[i]
    if (!cmd) return
    onClose()
    cmd.run()
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((a) => Math.min(a + 1, filtered.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((a) => Math.max(a - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      runAt(active)
    } else if (e.key === 'Escape') {
      onClose()
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-start justify-center bg-black/50 px-4 pt-[15vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl"
            initial={{ y: -12, scale: 0.98 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: -12, scale: 0.98 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <span className="font-mono text-accent-ink">/</span>
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setActive(0)
                }}
                onKeyDown={onKeyDown}
                placeholder="Type a command or search…"
                className="w-full bg-transparent py-4 text-fg outline-none placeholder:text-muted"
                aria-label="Search commands"
              />
              <kbd className="chip">esc</kbd>
            </div>
            <ul className="max-h-80 overflow-y-auto p-2" role="listbox">
              {filtered.length === 0 && <li className="px-3 py-6 text-center text-muted">No results</li>}
              {filtered.map((c, i) => (
                <li key={c.label} role="option" aria-selected={i === active}>
                  <button
                    onMouseEnter={() => setActive(i)}
                    onClick={() => runAt(i)}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left ${
                      i === active ? 'bg-accent text-on-accent' : 'text-fg'
                    }`}
                  >
                    <span>{c.label}</span>
                    <span className={`font-mono text-xs ${i === active ? 'text-on-accent/70' : 'text-muted'}`}>
                      {c.hint}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
