'use client'

import Link from 'next/link'
import { SunIcon, MoonIcon, Bars3Icon, XMarkIcon, CommandLineIcon } from '@heroicons/react/24/outline'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useTheme } from '../context/ThemeContext'
import { profile } from '@/contents/profile'
import { sections } from './nav'
import CommandPalette from './CommandPalette'

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((o) => !o)
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <>
      <a href="#about" className="print:hidden sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] btn-primary">
        Skip to content
      </a>
      <nav
        className={`print:hidden fixed inset-x-0 top-0 z-50 transition-all ${
          scrolled ? 'border-b border-line bg-bg/80 backdrop-blur-md' : 'border-b border-transparent'
        }`}
      >
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="group flex items-center gap-2 font-bold" aria-label={`${profile.name}, home`}>
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent font-mono text-on-accent transition-transform group-hover:rotate-6">
              iq
            </span>
            <span className="hidden sm:inline">{profile.shortName}<span className="text-accent-ink">.</span></span>
          </Link>

          <div className="hidden items-center gap-0.5 xl:flex">
            {sections.map((s, i) => (
              <Link key={s.id} href={`/#${s.id}`} className="rounded-md px-3 py-2 text-sm text-muted hover:text-fg">
                <span className="mr-1 font-mono text-xs text-accent-ink">0{i + 1}.</span>
                {s.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setPaletteOpen(true)}
              className="hidden items-center gap-2 rounded-full border border-line px-3 py-1.5 text-sm text-muted hover:border-accent hover:text-fg md:flex"
              aria-label="Open command palette"
            >
              <CommandLineIcon className="h-4 w-4" />
              <kbd className="font-mono text-xs">Ctrl K</kbd>
            </button>
            <button
              onClick={toggleTheme}
              className="rounded-full p-2 text-muted hover:bg-surface-2 hover:text-fg"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
            </button>
            <Link href={profile.resume} className="btn-ghost hidden px-4! py-1.5! text-sm sm:inline-flex">
              CV
            </Link>
            <button
              className="rounded-full p-2 xl:hidden"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-b border-line bg-bg xl:hidden"
            >
              <div className="container space-y-1 py-4">
                {sections.map((s, i) => (
                  <Link
                    key={s.id}
                    href={`/#${s.id}`}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-lg px-3 py-3 text-lg hover:bg-surface-2"
                  >
                    <span className="mr-2 font-mono text-sm text-accent-ink">0{i + 1}.</span>
                    {s.label}
                  </Link>
                ))}
                <Link href={profile.resume} onClick={() => setMenuOpen(false)} className="btn-primary mt-3 w-full justify-center">
                  View my CV
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  )
}
