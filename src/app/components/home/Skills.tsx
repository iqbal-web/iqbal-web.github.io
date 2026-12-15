'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline'
import { services, skills, type SkillGroup } from '@/contents/profile'
import { Block, SectionHeading, reveal } from './Block'

const groups: ('All' | SkillGroup)[] = ['All', 'Frontend', 'Backend', 'Tooling & QA', 'WordPress']
const serviceIcons = ['◧', '◈', '✓', '▦']

export default function Skills() {
  const [group, setGroup] = useState<(typeof groups)[number]>('All')
  const [query, setQuery] = useState('')

  const shown = skills.filter(
    (s) => (group === 'All' || s.group === group) && s.name.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <Block id="skills" name="iqbal/skills" className="bg-surface-2/40">
      <div className="container">
        <SectionHeading
          index="03"
          kicker="what I do"
          title="A front-end stack, as blocks you can insert."
          intro="Four things I am hired for, plus my core stack. Search it like the block inserter."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <motion.article
              key={s.title}
              className="group relative flex flex-col rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent"
              {...reveal}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <span className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-accent text-xl text-on-accent transition-transform group-hover:-rotate-6">
                {serviceIcons[i]}
              </span>
              <h3 className="text-xl font-bold">{s.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.text}</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {s.tags.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Block-inserter style skill browser */}
        <motion.div className="mt-10 overflow-hidden rounded-2xl border border-line bg-surface" {...reveal}>
          <div className="flex flex-col gap-3 border-b border-line p-4 md:flex-row md:items-center md:justify-between">
            <label className="flex flex-1 items-center gap-2 rounded-xl bg-surface-2 px-3 md:max-w-xs">
              <MagnifyingGlassIcon className="h-4 w-4 text-muted" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search skills"
                aria-label="Search skills"
                className="w-full bg-transparent py-2.5 text-sm outline-none placeholder:text-muted"
              />
            </label>
            <div className="flex flex-wrap gap-1" role="tablist" aria-label="Skill groups">
              {groups.map((g) => (
                <button
                  key={g}
                  role="tab"
                  aria-selected={group === g}
                  onClick={() => setGroup(g)}
                  className={`relative rounded-full px-4 py-1.5 text-sm transition-colors ${
                    group === g ? 'text-on-accent' : 'text-muted hover:text-fg'
                  }`}
                >
                  {group === g && (
                    <motion.span layoutId="skill-tab" className="absolute inset-0 rounded-full bg-accent" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
                  )}
                  <span className="relative">{g}</span>
                </button>
              ))}
            </div>
          </div>
          <motion.ul layout className="grid min-h-[180px] grid-cols-2 gap-2 p-4 sm:grid-cols-4 lg:grid-cols-7">
            <AnimatePresence mode="popLayout">
              {shown.map((s) => (
                <motion.li
                  key={s.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col items-center justify-center gap-2 rounded-xl border border-transparent px-2 py-4 text-center hover:border-line hover:bg-surface-2"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-lg border border-line font-mono text-xs font-bold text-accent-ink">
                    {s.name.replace(/[^A-Za-z]/g, '').slice(0, 2)}
                  </span>
                  <span className="text-sm">{s.name}</span>
                </motion.li>
              ))}
            </AnimatePresence>
            {shown.length === 0 && <li className="col-span-full py-10 text-center text-muted">No skills match “{query}”.</li>}
          </motion.ul>
        </motion.div>
      </div>
    </Block>
  )
}
